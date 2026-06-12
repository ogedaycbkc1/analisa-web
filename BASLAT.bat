@echo off
echo Analisa Baslatiliyor...
start /min node backend/server.js
timeout /t 2 >nul
start http://localhost:3000
exit
