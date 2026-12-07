@echo off
rem Silent startup for the garden sync service (no browser window, no console kept open)
cd /d "%~dp0"
set "NODE_EXE="
where node >nul 2>nul && set "NODE_EXE=node"
if not defined NODE_EXE if exist "C:\Program Files\nodejs\node.exe" set "NODE_EXE=C:\Program Files\nodejs\node.exe"
if not defined NODE_EXE exit /b 1
start "Xinshi Garden Sync" /min "%NODE_EXE%" sync-server.js
