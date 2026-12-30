@echo off
chcp 65001 >nul
title RuangTutor — Aplikasi Web IMK/HCI
cd /d "%~dp0"

echo ========================================================
echo   RuangTutor — Booking Mentor ^& Kelas Privat (Mobile Web)
echo ========================================================
echo.

where python >nul 2>&1
if %errorlevel%==0 (
    echo [INFO] Menjalankan server lokal di http://localhost:8080
    echo [INFO] Tutup jendela ini atau tekan Ctrl+C untuk berhenti.
    echo.
    start "" "http://localhost:8080"
    python -m http.server 8080
    goto :eof
)

where py >nul 2>&1
if %errorlevel%==0 (
    echo [INFO] Menjalankan server lokal di http://localhost:8080
    echo [INFO] Tutup jendela ini atau tekan Ctrl+C untuk berhenti.
    echo.
    start "" "http://localhost:8080"
    py -m http.server 8080
    goto :eof
)

echo [INFO] Python tidak ditemukan, membuka index.html langsung di browser...
start "" "%~dp0index.html"
pause
