const express = require('express');
const cors = require('cors');
const config = require('./config');
const behaviorsRouter = require('./routes/behaviors');
const analyticsRouter = require('./routes/analytics');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// 中間件
app.use(cors());
app.use(express.json());

// 路由
app.use('/api/behaviors', behaviorsRouter);
app.use('/api/analytics', analyticsRouter);

// 錯誤處理
app.use(errorHandler);

// 健康檢查
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 啟動服務器
app.listen(config.port, () => {
  console.log(`服務器運行在 http://localhost:${config.port}`);
  console.log(`API 文檔: http://localhost:${config.port}/health`);
});

module.exports = app;