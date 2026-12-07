@echo off
chcp 65001 >nul
cd /d "%~dp0"
set "NODE_EXE="
where node >nul 2>nul && set "NODE_EXE=node"
if not defined NODE_EXE if exist "C:\Program Files\nodejs\node.exe" set "NODE_EXE=C:\Program Files\nodejs\node.exe"
if not defined NODE_EXE (
  echo Node.js not found. Please install Node.js first.
  pause
  exit /b 1
)
start "Xinshi Garden Sync" /min "%NODE_EXE%" sync-server.js
timeout /t 1 >nul
start "" "http://127.0.0.1:8787/"
echo.
echo Garden is opening. Records are auto-saved to the D drive folder.
echo Keep the minimized "Xinshi Garden Sync" window open while using the garden.
timeout /t 5 >nul
