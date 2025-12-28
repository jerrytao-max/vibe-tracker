# 使用官方 Node.js 運行時作為基礎映像
FROM node:18-slim

# 設定工作目錄
WORKDIR /app

# 複製 package.json 和 package-lock.json
COPY package*.json ./

# 安裝依賴
RUN npm ci --only=production

# 複製應用程式代碼
COPY . .

# 創建數據目錄
RUN mkdir -p /app/data

# 暴露端口
EXPOSE 8080

# 設定環境變數
ENV PORT=8080
ENV NODE_ENV=production

# 啟動應用程式
CMD ["npm", "start"]