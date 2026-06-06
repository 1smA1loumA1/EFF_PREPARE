@echo off
setlocal

set "PROJECT_DIR=%~dp0"
set "URL=http://127.0.0.1:5173/"

powershell -NoProfile -ExecutionPolicy Bypass -Command "try { Invoke-WebRequest -UseBasicParsing '%URL%' -TimeoutSec 1 | Out-Null; exit 0 } catch { exit 1 }"

if errorlevel 1 (
  start "Kiro Website Dev Server" cmd /k "cd /d ""%PROJECT_DIR%"" && npm run dev -- --host 127.0.0.1 --port 5173 --strictPort"
  timeout /t 4 /nobreak >nul
)

start "" "%URL%"
endlocal
