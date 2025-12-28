@echo off
echo ========================================
echo    雲端後端連接測試
echo ========================================

echo 測試後端健康檢查...
powershell -Command "try { $response = Invoke-WebRequest 'https://us-central1-vibe-tracker-demo.cloudfunctions.net/api/health'; Write-Host 'Status:' $response.StatusCode; Write-Host 'Response:' $response.Content } catch { Write-Host 'Error:' $_.Exception.Message }"

echo.
echo 測試 CORS 設定...
powershell -Command "try { $response = Invoke-WebRequest 'https://us-central1-vibe-tracker-demo.cloudfunctions.net/api/behaviors?days=1'; Write-Host 'CORS Test: OK'; Write-Host 'Response:' $response.Content } catch { Write-Host 'CORS Test: Failed -' $_.Exception.Message }"

echo.
pause