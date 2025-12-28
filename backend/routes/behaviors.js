const express = require('express');
const router = express.Router();
const database = require('../models/database');
const Behavior = require('../models/Behavior');

// POST /api/behaviors - 新增每日紀錄
router.post('/', (req, res, next) => {
  try {
    const { date, activities } = req.body;
    
    // 驗證輸入
    if (!date || !activities || !Array.isArray(activities)) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: '日期和活動列表為必填項目'
        }
      });
    }

    // 創建行為記錄
    const behavior = new Behavior(date, activities);
    
    // 保存到數據庫
    const saved = database.saveBehavior(behavior.toJSON());
    
    if (!saved) {
      throw new Error('保存失敗');
    }

    res.status(201).json({
      success: true,
      data: behavior.toJSON()
    });
    
  } catch (error) {
    next(error);
  }
});

// GET /api/behaviors?days=N - 取得最近 N 天資料
router.get('/', (req, res, next) => {
  try {
    const days = parseInt(req.query.days) || 7;
    
    if (days < 1 || days > 365) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: '天數必須在 1-365 之間'
        }
      });
    }

    const records = database.getBehaviors(days);
    const summary = Behavior.calculateSummary(records);
    
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(endDate.getDate() - days + 1);

    res.json({
      success: true,
      data: {
        period: {
          days: days,
          startDate: startDate.toISOString().split('T')[0],
          endDate: endDate.toISOString().split('T')[0]
        },
        records: records,
        summary: summary
      }
    });
    
  } catch (error) {
    next(error);
  }
});

module.exports = router;