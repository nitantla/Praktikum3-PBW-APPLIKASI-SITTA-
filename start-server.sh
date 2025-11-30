#!/bin/bash
# Script sederhana untuk menjalankan web server

PORT=8080
echo "🚀 Starting web server on http://localhost:$PORT"
echo "📂 Serving files from: $(pwd)"
echo ""
echo "👉 Buka browser dan kunjungi: http://localhost:$PORT/login.html"
echo "👉 Tekan Ctrl+C untuk menghentikan server"
echo ""

# Cek apakah port sudah digunakan
if lsof -Pi :$PORT -sTCP:LISTEN -t >/dev/null ; then
    echo "⚠️  Port $PORT sudah digunakan!"
    echo "   Menggunakan port 8081..."
    PORT=8081
fi

# Start server dengan Python (paling umum tersedia)
if command -v python3 &> /dev/null; then
    python3 -m http.server $PORT
elif command -v python &> /dev/null; then
    python -m http.server $PORT
else
    echo "❌ Python tidak ditemukan!"
    echo "   Silakan install Python atau gunakan web server lain."
    exit 1
fi

