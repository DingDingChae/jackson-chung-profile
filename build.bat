@echo off
setlocal EnableExtensions
set "ROOT=%~dp0"
set "SILENT_MODE=0"
if /I "%~1"=="/s" set "SILENT_MODE=1"
if /I "%~1"=="--silent" set "SILENT_MODE=1"
if /I "%SILENT%"=="1" set "SILENT_MODE=1"
call "%ROOT%download-dependencies.bat" /s
if errorlevel 1 exit /b 1
call npm run check:features
if errorlevel 1 exit /b 1
call npm run check:vocabulary
if errorlevel 1 exit /b 1
call npm run build
if errorlevel 1 exit /b 1
echo [build] Production build complete.
if "%SILENT_MODE%"=="1" exit /b 0
choice /C YN /N /M "Run the local preview now? [Y/N] "
if errorlevel 2 exit /b 0
call npm run preview
exit /b %ERRORLEVEL%

