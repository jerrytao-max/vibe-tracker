const express = require('express');
const router = express.Router();

// 預留統計分析功能
router.get('/summary', (req, res) => {
  res.json({
    success: true,
    message: '統計分析功能開發中'
  });
});

module.exports = router;