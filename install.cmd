@echo off
cd /d "%~dp0"
set "NODE=%USERPROFILE%\tools\node\node.exe"
if not exist "%NODE%" set "NODE=node"
"%NODE%" patch.cjs install
pause
