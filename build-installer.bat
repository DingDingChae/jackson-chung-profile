@echo off
setlocal EnableExtensions
set "ROOT=%~dp0"
call "%ROOT%build.bat" /s
if errorlevel 1 exit /b 1
if not exist "%ROOT%dist" (
  echo [installer] dist output is missing.
  exit /b 1
)
if not exist "%ROOT%output" mkdir "%ROOT%output"
set "ARCHIVE=%ROOT%output\jackson-chung-profile-static.zip"
if exist "%ARCHIVE%" del /q "%ARCHIVE%"
powershell.exe -NoProfile -Command "Compress-Archive -Path '%ROOT%dist\*' -DestinationPath '%ARCHIVE%' -Force"
if errorlevel 1 exit /b 1
for %%F in ("%ARCHIVE%") do echo [installer] Offline distributable archive: %%~fF (%%~zF bytes)
certutil -hashfile "%ARCHIVE%" SHA256
echo [installer] This static page has no native runtime installer. The archive is unsigned and contains the built Pages output.
exit /b 0
