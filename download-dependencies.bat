@echo off
setlocal EnableExtensions EnableDelayedExpansion
set "ROOT=%~dp0"
set "SILENT_MODE=0"
if /I "%~1"=="/s" set "SILENT_MODE=1"
if /I "%~1"=="--silent" set "SILENT_MODE=1"
if /I "%SILENT%"=="1" set "SILENT_MODE=1"
echo [dependencies] Checking declared tools...
where node >nul 2>nul
if errorlevel 1 (
  where winget >nul 2>nul
  if errorlevel 1 (
    echo [dependencies] Node.js is missing and winget is unavailable. The dependency is unobtainable through the unattended canonical route.
    exit /b 1
  )
  echo [dependencies] Node.js is missing. Bootstrapping the user-scoped LTS release through winget.
  winget install --id OpenJS.NodeJS.LTS --scope user --silent --accept-source-agreements --accept-package-agreements
  if errorlevel 1 exit /b 1
  set "PATH=%LOCALAPPDATA%\Programs\nodejs;%ProgramFiles%\nodejs;%PATH%"
  where node >nul 2>nul
  if errorlevel 1 (
    echo [dependencies] Node.js installation completed without a discoverable node.exe in the current process.
    exit /b 1
  )
)
if not exist "%ROOT%package-lock.json" (
  echo [dependencies] package-lock.json is missing.
  exit /b 1
)
echo [dependencies] Running npm ci from the lockfile.
call npm ci --no-audit --no-fund
if errorlevel 1 exit /b 1
echo [dependencies] Dependency check complete.
exit /b 0
