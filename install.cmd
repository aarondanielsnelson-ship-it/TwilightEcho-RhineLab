@echo off
setlocal
cd /d "%~dp0" || exit /b 1
set "NODE=%~dp0node.exe"
if exist "%NODE%" goto run
set "NODE=%USERPROFILE%\tools\node\node.exe"
if exist "%NODE%" goto run
where.exe node.exe >nul 2>&1 || (echo Node.js 18+ is required. & pause & exit /b 1)
set "NODE=node.exe"
:run
"%NODE%" -e "process.exit(Number(process.versions.node.split('.')[0]) >= 18 ? 0 : 1)" || (echo Node.js 18+ is required. & pause & exit /b 1)
"%NODE%" "%~dp0patch.cjs" install
set "rc=%errorlevel%"
pause
exit /b %rc%
