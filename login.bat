@echo off
chcp 65001
echo Firebase Login Helper
echo.

echo Setting environment variables...
set PATH=%PATH%;C:\Program Files\nodejs\;%APPDATA%\npm

echo.
echo Checking Firebase CLI...
firebase --version

echo.
echo Starting Firebase login...
echo This will open browser for Google account login
echo.
firebase login

echo.
echo Login completed! Checking login status...
firebase projects:list

echo.
pause