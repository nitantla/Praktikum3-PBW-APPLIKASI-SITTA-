@echo off
REM Script untuk menjalankan web server di Windows

set PORT=8080
echo Starting web server on http://localhost:%PORT%
echo.
echo Buka browser dan kunjungi: http://localhost:%PORT%/login.html
echo Tekan Ctrl+C untuk menghentikan server
echo.

REM Cek apakah Python tersedia
python --version >nul 2>&1
if %errorlevel% equ 0 (
    python -m http.server %PORT%
) else (
    python3 --version >nul 2>&1
    if %errorlevel% equ 0 (
        python3 -m http.server %PORT%
    ) else (
        echo ERROR: Python tidak ditemukan!
        echo Silakan install Python atau gunakan web server lain.
        pause
        exit /b 1
    )
)

