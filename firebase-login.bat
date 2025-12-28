@echo off
echo Firebase 登入助手
echo.

echo 設定環境變數...
set PATH=%PATH%;C:\Program Files\nodejs\;%APPDATA%\npm

echo.
echo 檢查 Firebase CLI...
firebase --version

echo.
echo 開始登入 Firebase...
echo 這將開啟瀏覽器，請完成 Google 帳號登入
echo.
firebase login

echo.
echo 登入完成！檢查登入狀態...
firebase projects:list

echo.
pause