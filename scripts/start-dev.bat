@echo off
echo ========================================
echo    節奏型行為追蹤 - 開發環境啟動
echo ========================================

echo 檢查環境...
node --version >nul 2>&1
if errorlevel 1 (
    echo [錯誤] Node.js 未安裝，請先安裝 Node.js
    pause
    exit /b 1
)

python --version >nul 2>&1
if errorlevel 1 (
    echo [錯誤] Python 未安裝，請先安裝 Python
    pause
    exit /b 1
)

echo [✓] 環境檢查通過

echo.
echo 安裝後端依賴...
cd backend
if not exist node_modules (
    npm install
)
cd ..

echo.
echo 啟動後端服務器 (端口 3000)...
start "Backend Server" cmd /k "cd backend && npm start"

echo.
echo 等待後端啟動...
timeout /t 3 /nobreak >nul

echo.
echo 啟動前端服務器 (端口 8080)...
start "Frontend Server" cmd /k "cd frontend && python -m http.server 8080"

echo.
echo ========================================
echo 服務已啟動！
echo 前端: http://localhost:8080
echo 後端: http://localhost:3000
echo ========================================
echo.
echo 按任意鍵開啟瀏覽器...
pause >nul
start http://localhost:8080

echo.
echo 按任意鍵關閉所有服務...
pause >nul
taskkill /f /im node.exe 2>nul
taskkill /f /im python.exe 2>nul
echo 服務已關閉