@echo off
echo ========================================
echo    節奏型行為追蹤 - 快速啟動
echo ========================================
echo.

echo 1. 啟動後端服務器...
start "Backend API Server" cmd /k "cd backend && set PATH=%%PATH%%;C:\Program Files\nodejs\ && npm start"

echo.
echo 2. 等待後端啟動...
ping 127.0.0.1 -n 4 > nul

echo 3. 啟動前端服務器...
start "Frontend Web Server" cmd /k "cd frontend && python -m http.server 8080"

echo.
echo ========================================
echo 服務已啟動！
echo ========================================
echo 前端網址: http://localhost:8080
echo 後端 API: http://localhost:3000
echo 健康檢查: http://localhost:3000/health
echo ========================================
echo.
echo 按任意鍵開啟瀏覽器...
pause > nul
start http://localhost:8080

echo.
echo 按任意鍵關閉所有服務...
pause > nul
taskkill /f /im node.exe 2>nul
taskkill /f /im python.exe 2>nul
echo 服務已關閉