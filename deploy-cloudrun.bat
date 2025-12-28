@echo off
echo ========================================
echo    Cloud Run 部署助手
echo ========================================

echo 1. 檢查 Google Cloud CLI...
gcloud version
if errorlevel 1 (
    echo 請先安裝 Google Cloud CLI
    echo https://cloud.google.com/sdk/docs/install
    pause
    exit /b 1
)

echo.
echo 2. 登入 Google Cloud...
gcloud auth login

echo.
echo 3. 設定專案...
gcloud config set project vibe-tracker-demo

echo.
echo 4. 啟用必要的 API...
gcloud services enable run.googleapis.com
gcloud services enable cloudbuild.googleapis.com

echo.
echo 5. 建置並部署到 Cloud Run...
cd backend
gcloud run deploy vibe-tracker-api ^
  --source . ^
  --platform managed ^
  --region us-central1 ^
  --allow-unauthenticated ^
  --port 8080

echo.
echo 6. 取得服務 URL...
gcloud run services describe vibe-tracker-api --region=us-central1 --format="value(status.url)"

echo.
echo 部署完成！
pause