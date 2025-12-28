@echo off
echo ========================================
echo    Firebase Hosting 部署助手
echo ========================================

echo 設定環境變數...
set PATH=%PATH%;C:\Program Files\nodejs\;C:\Users\USER\AppData\Roaming\npm

echo.
echo 1. 檢查 Firebase CLI...
firebase --version
if errorlevel 1 (
    echo Firebase CLI 未安裝或路徑錯誤
    pause
    exit /b 1
)

echo.
echo 2. 檢查登入狀態...
firebase projects:list
if errorlevel 1 (
    echo 需要先登入 Firebase
    echo 執行登入...
    firebase login
)

echo.
echo 3. 設定專案...
firebase use vibe-tracker-demo
if errorlevel 1 (
    echo 創建新專案...
    firebase projects:create vibe-tracker-demo --display-name="節奏型行為追蹤"
    firebase use vibe-tracker-demo
)

echo.
echo 4. 部署前端到 Firebase Hosting...
firebase deploy --only hosting

echo.
echo 5. 顯示部署結果...
echo ========================================
echo 部署完成！
echo 前端網址: https://vibe-tracker-demo.web.app
echo 後端 API: https://us-central1-vibe-tracker-demo.cloudfunctions.net/api
echo ========================================

echo.
echo 6. 測試後端連接...
powershell -Command "try { $r = Invoke-WebRequest 'https://us-central1-vibe-tracker-demo.cloudfunctions.net/api/health'; Write-Host 'Backend Status: OK' } catch { Write-Host 'Backend Status: Not Ready' }"

echo.
echo 按任意鍵開啟網站...
pause > nul
start https://vibe-tracker-demo.web.app