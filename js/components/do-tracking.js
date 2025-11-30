Vue.component('do-tracking', {
  template: '#tpl-do-tracking',
  props: ['trackingdata'],
  data: function() {
    return {
      noDOPencarian: '',
      hasilTracking: false,
      tidakDitemukan: false,
      trackingData: {},
      keteranganBaru: ''
    };
  },
  methods: {
    cariTracking: function() {
      var noDO = this.noDOPencarian.trim();
      var ditemukan = false;
      
      for (var key in this.trackingdata) {
        if (key === noDO || this.trackingdata[key].nim === noDO) {
          this.trackingData = this.trackingdata[key];
          this.hasilTracking = true;
          this.tidakDitemukan = false;
          ditemukan = true;
          break;
        }
      }
      
      if (!ditemukan) {
        this.hasilTracking = false;
        this.tidakDitemukan = true;
      }
    },
    resetPencarian: function() {
      this.noDOPencarian = '';
      this.hasilTracking = false;
      this.tidakDitemukan = false;
      this.trackingData = {};
    },
    formatTanggal: function(tanggal) {
      if (!tanggal) return '';
      var date = new Date(tanggal);
      var bulan = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
      return date.getDate() + ' ' + bulan[date.getMonth()] + ' ' + date.getFullYear();
    },
    formatCurrency: function(harga) {
      if (!harga) return 'Rp 0';
      return 'Rp ' + harga.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    },
    getStatusClass: function(status) {
      if (status === 'Dikirim') {
        return 'status-terkirim';
      } else if (status === 'Dalam Perjalanan') {
        return 'status-dalam-pengiriman';
      }
      return 'status-diproses';
    },
    tambahPerjalanan: function() {
      if (!this.trackingData.noDO || !this.keteranganBaru.trim()) {
        alert('Masukkan keterangan perjalanan');
        return;
      }
      var now = new Date();
      var waktu = now.getFullYear() + '-' + 
                  String(now.getMonth() + 1).padStart(2, '0') + '-' + 
                  String(now.getDate()).padStart(2, '0') + ' ' +
                  String(now.getHours()).padStart(2, '0') + ':' +
                  String(now.getMinutes()).padStart(2, '0') + ':' +
                  String(now.getSeconds()).padStart(2, '0');
      
      var perjalananBaru = {
        waktu: waktu,
        keterangan: this.keteranganBaru
      };
      
      if (!this.trackingData.perjalanan) {
        this.trackingData.perjalanan = [];
      }
      this.trackingData.perjalanan.push(perjalananBaru);
      this.$emit('tambah-perjalanan', this.trackingData.noDO, perjalananBaru);
      this.keteranganBaru = '';
      alert('Status perjalanan berhasil ditambahkan');
    }
  }
});

