// Login script untuk login.html
// Hanya berisi fungsi login, modal, dan forgot/register

document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('loginForm')) {
        initLogin();
    }
});

function initLogin() {
    var passwordInput = document.getElementById('password');
    var passwordWarning = document.getElementById('passwordWarning');
    
    if (passwordInput && passwordWarning) {
        // Tampilkan warning saat password kosong atau saat focus
        passwordInput.addEventListener('focus', function() {
            if (this.value === '') {
                passwordWarning.classList.remove('hidden');
            }
        });
        
        passwordInput.addEventListener('input', function() {
            if (this.value !== '') {
                passwordWarning.classList.add('hidden');
            } else {
                passwordWarning.classList.remove('hidden');
            }
        });
        
        passwordInput.addEventListener('blur', function() {
            if (this.value !== '') {
                passwordWarning.classList.add('hidden');
            } else {
                passwordWarning.classList.remove('hidden');
            }
        });
        
        // Tampilkan warning awal jika password kosong (default: visible)
        if (passwordInput.value === '') {
            passwordWarning.classList.remove('hidden');
        }
    }
    
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        var email = document.getElementById('email').value.trim();
        var password = document.getElementById('password').value;
        
        if (!email || !password) {
            alert('Email dan password harus diisi!');
            return;
        }
        
        // Pastikan DataService tersedia
        if (typeof DataService === 'undefined') {
            alert('Error: DataService tidak ditemukan. Pastikan script api.js sudah di-load.');
            return;
        }
        
        // Hapus cache untuk memastikan data fresh
        DataService._dataCache = null;
        
        // Ambil data dengan paksa refresh
        DataService.fetchData(true).then(function(data) {
            // Validasi data
            if (!data) {
                alert('Gagal memuat data dari server. Silakan refresh halaman dan coba lagi.');
                return;
            }
            
            if (!data.dataPengguna || !Array.isArray(data.dataPengguna) || data.dataPengguna.length === 0) {
                alert('Data pengguna tidak ditemukan. Silakan refresh halaman.');
                return;
            }
            
            // Normalisasi email input (tidak case-sensitive)
            var inputEmail = email.toLowerCase().trim();
            var userFound = false;
            var userData = null;
            
            // Perulangan melalui semua user untuk mencari yang sesuai
            for (var i = 0; i < data.dataPengguna.length; i++) {
                var user = data.dataPengguna[i];
                
                // Lewati jika user tidak valid
                if (!user || typeof user.email !== 'string' || typeof user.password !== 'string') {
                    continue;
                }
                
                // Normalisasi email dari data
                var userEmail = user.email.toLowerCase().trim();
                var userPassword = user.password;
                
                // Cek kecocokan (email tidak case-sensitive, password case-sensitive)
                if (userEmail === inputEmail && userPassword === password) {
                    userFound = true;
                    userData = user;
                    break;
                }
            }
            
            // Jika user ditemukan, simpan login dan redirect
            if (userFound && userData) {
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('userEmail', email);
                localStorage.setItem('userName', userData.nama || email);
                window.location.href = 'index.html';
            } else {
                alert('Email atau password salah!\n\nPastikan email dan password yang Anda masukkan sudah benar.');
            }
        }).catch(function(error) {
            console.error('Error saat login:', error);
            alert('Terjadi kesalahan saat login.\n\nSilakan refresh halaman dan coba lagi.\n\nError: ' + (error.message || 'Kesalahan tidak diketahui'));
        });
    });

    document.getElementById('forgotForm').addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Link reset password telah dikirim ke email Anda!');
        closeModal('forgotModal');
    });

    document.getElementById('registerForm').addEventListener('submit', function(e) {
        e.preventDefault();
        var password = document.getElementById('regPassword').value;
        var confirmPassword = document.getElementById('regConfirmPassword').value;
        
        if (password !== confirmPassword) {
            alert('Password dan konfirmasi password tidak sama!');
            return;
        }
        
        alert('Akun berhasil didaftarkan!');
        closeModal('registerModal');
    });
}

function openModal(modalId) {
    document.getElementById(modalId).style.display = 'flex';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

window.onclick = function(event) {
    if (event.target.className === 'modal') {
        event.target.style.display = 'none';
    }
}

function togglePasswordVisibility() {
    var passwordInput = document.getElementById('password');
    var toggleIcon = document.getElementById('toggleIcon');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.textContent = '🙈';
        toggleIcon.title = 'Sembunyikan Password';
    } else {
        passwordInput.type = 'password';
        toggleIcon.textContent = '👁️';
        toggleIcon.title = 'Tampilkan Password';
    }
}
