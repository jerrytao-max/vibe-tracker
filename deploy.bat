@echo off
echo 開始部署節奏型行為追蹤應用...

echo.
echo 1. 檢查 Firebase CLI...
powershell -ExecutionPolicy Bypass -Command "& {$env:PATH = [System.Environment]::GetEnvironmentVariable('PATH','Machine') + ';' + [System.Environment]::GetEnvironmentVariable('PATH','User'); firebase --version}"

echo.
echo 2. 登入 Firebase (請在瀏覽器中完成登入)...
powershell -ExecutionPolicy Bypass -Command "& {$env:PATH = [System.Environment]::GetEnvironmentVariable('PATH','Machine') + ';' + [System.Environment]::GetEnvironmentVariable('PATH','User'); firebase login}"

echo.
echo 3. 創建 Firebase 專案...
powershell -ExecutionPolicy Bypass -Command "& {$env:PATH = [System.Environment]::GetEnvironmentVariable('PATH','Machine') + ';' + [System.Environment]::GetEnvironmentVariable('PATH','User'); firebase projects:create vibe-tracker-demo --display-name='節奏型行為追蹤'}"

echo.
echo 4. 設定專案...
powershell -ExecutionPolicy Bypass -Command "& {$env:PATH = [System.Environment]::GetEnvironmentVariable('PATH','Machine') + ';' + [System.Environment]::GetEnvironmentVariable('PATH','User'); firebase use vibe-tracker-demo}"

echo.
echo 5. 部署 Functions 和 Hosting...
powershell -ExecutionPolicy Bypass -Command "& {$env:PATH = [System.Environment]::GetEnvironmentVariable('PATH','Machine') + ';' + [System.Environment]::GetEnvironmentVariable('PATH','User'); firebase deploy}"

echo.
echo 6. 顯示部署結果...
powershell -ExecutionPolicy Bypass -Command "& {$env:PATH = [System.Environment]::GetEnvironmentVariable('PATH','Machine') + ';' + [System.Environment]::GetEnvironmentVariable('PATH','User'); firebase hosting:sites:list}"

echo.
echo 部署完成！
echo 前端網址: https://vibe-tracker-demo.web.app
echo 後端 API: https://us-central1-vibe-tracker-demo.cloudfunctions.net/api
echo.
pause