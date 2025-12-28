# 節奏型行為追蹤 Web App

一個幫助用戶記錄每日活動並自動分析完成狀態的全端 Web 應用程式，提供智能化的行為追蹤與趨勢分析功能。

## 🏗️ 系統架構

```
┌─────────────────┐    HTTP API    ┌─────────────────┐
│   前端 (Frontend)  │ ──────────────► │   後端 (Backend)   │
│                 │                │                 │
│ • HTML/CSS/JS   │                │ • Node.js       │
│ • 靜態網頁       │                │ • Express.js    │
│ • 響應式設計     │                │ • JSON 檔案存儲  │
└─────────────────┘                └─────────────────┘
```

**部署位置：**
- 前端：Firebase Hosting (`https://vibe-tracker-demo.web.app`)
- 後端：本地開發 (`http://localhost:3000`) 或 Cloud Run
- 資料存儲：JSON 檔案（本地檔案系統）

## 🚀 本地啟動方式

### 步驟 1：環境準備
```bash
# 確認 Node.js 已安裝
node --version
# 應顯示 v18.x.x 或更高版本
```

### 步驟 2：下載專案
```bash
# 下載或 clone 專案到本地
cd vibe-coding-week3
```

### 步驟 3：啟動後端
```bash
# 進入後端目錄
cd backend

# 安裝依賴
npm install

# 啟動後端服務器
npm start
```
後端將在 `http://localhost:3000` 啟動

### 步驟 4：啟動前端
```bash
# 開啟新的命令提示字元
cd frontend

# 使用 Python 啟動靜態服務器
python -m http.server 8080
```
前端將在 `http://localhost:8080` 啟動

### 步驟 5：驗證
- 瀏覽器開啟：`http://localhost:8080`
- 確認頁面顯示「節奏型行為追蹤」
- 嘗試新增一筆記錄測試功能

## 📋 環境需求

### 必要軟體
- **Node.js**: 18.0.0 或更高版本
- **npm**: 隨 Node.js 自動安裝
- **Python**: 3.x 版本（用於前端靜態服務器）

### 可選工具
- **Git**: 用於版本控制
- **VS Code**: 推薦的程式碼編輯器
- **Chrome**: 推薦的測試瀏覽器

### 檢查環境
```bash
node --version    # 應顯示 v18.x.x+
npm --version     # 應顯示 9.x.x+
python --version  # 應顯示 Python 3.x.x
```

## ⚙️ API Base URL 設定

### 本地開發
檔案：`frontend/js/api.js`
```javascript
const API_CONFIG = {
    BASE_URL: 'http://localhost:3000/api',
    // ...
};
```

### 雲端部署
```javascript
const API_CONFIG = {
    BASE_URL: 'https://your-cloud-run-url/api',
    // 或 Firebase Functions URL
    // ...
};
```

### 如何修改
1. 開啟 `frontend/js/api.js`
2. 找到 `BASE_URL` 設定
3. 修改為對應的後端地址
4. 重新載入前端頁面

## 🔧 常見錯誤與排查方式

### 錯誤 1：`'node' 不是內部或外部命令`
**原因：** Node.js 未安裝或未加入 PATH
**解決：**
1. 下載安裝 Node.js：https://nodejs.org/
2. 重新開啟命令提示字元
3. 執行 `node --version` 確認

### 錯誤 2：前端顯示 CORS 錯誤
**原因：** 跨域請求被阻擋
**解決：**
1. 確認後端已啟動在 `http://localhost:3000`
2. 檢查 `frontend/js/api.js` 中的 `BASE_URL` 設定
3. 確認後端有 CORS 中間件

### 錯誤 3：`Cannot GET /api/behaviors`
**原因：** 後端路由未正確設定或未啟動
**解決：**
1. 確認後端服務器正在運行
2. 瀏覽器訪問 `http://localhost:3000/health` 測試
3. 檢查後端 console 是否有錯誤訊息

### 錯誤 4：前端頁面空白
**原因：** 靜態服務器未啟動或路徑錯誤
**解決：**
1. 確認在 `frontend` 目錄下執行 `python -m http.server 8080`
2. 檢查 `index.html` 檔案是否存在
3. 查看瀏覽器 Console 是否有 JavaScript 錯誤

### 錯誤 5：提交記錄後沒有反應
**原因：** API 請求失敗或前後端連接問題
**解決：**
1. 按 F12 開啟開發者工具
2. 查看 Network 面板是否有 API 請求
3. 檢查 Console 面板是否有錯誤訊息
4. 確認後端 API 地址設定正確

## ⚠️ 目前的限制

### 資料存儲
- **限制：** 使用 JSON 檔案存儲，不支援多用戶
- **原因：** 簡化開發，避免資料庫設定複雜度
- **影響：** 所有用戶共享同一份資料

### 用戶系統
- **限制：** 沒有登入/註冊功能
- **原因：** 專注於核心功能開發
- **影響：** 無法區分不同用戶的資料

### 資料持久化
- **限制：** 重啟服務器可能遺失資料
- **原因：** 使用檔案系統而非資料庫
- **影響：** 不適合生產環境長期使用

### 即時同步
- **限制：** 不支援多裝置即時同步
- **原因：** 沒有實作 WebSocket 或推送機制
- **影響：** 需手動刷新頁面查看最新資料

### 資料驗證
- **限制：** 基礎的前端驗證，後端驗證較簡單
- **原因：** 開發時間限制
- **影響：** 可能接受不完整或錯誤的資料

### 效能最佳化
- **限制：** 沒有快取機制或資料分頁
- **原因：** 假設資料量較小
- **影響：** 資料量大時可能載入較慢

## 📞 支援

如果遇到其他問題，請檢查：
1. 所有服務是否正常啟動
2. 瀏覽器 Console 的錯誤訊息
3. 後端 Console 的日誌輸出
4. 網路連接是否正常