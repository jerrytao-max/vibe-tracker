@echo off
echo 啟動本地測試服務器...

echo.
echo 1. 啟動後端服務器 (端口 3000)...
start "Backend Server" cmd /k "cd backend && npm start"

echo.
echo 2. 等待 3 秒讓後端啟動...
timeout /t 3 /nobreak > nul

echo.
echo 3. 啟動前端服務器 (端口 8080)...
start "Frontend Server" cmd /k "cd frontend && python -m http.server 8080"

echo.
echo 服務器已啟動！
echo 前端: http://localhost:8080
echo 後端: http://localhost:3000
echo.
echo 按任意鍵關閉...
pause > nul

echo 關閉服務器...
taskkill /f /im node.exe 2>nul
taskkill /f /im python.exe 2>nul