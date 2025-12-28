const fs = require('fs');
const path = require('path');
const config = require('../config');

class Database {
  constructor() {
    this.dataDir = path.dirname(config.dataFile);
    this.dataFile = config.dataFile;
    this.ensureDataDir();
  }

  ensureDataDir() {
    if (!fs.existsSync(this.dataDir)) {
      fs.mkdirSync(this.dataDir, { recursive: true });
    }
  }

  readData() {
    try {
      if (!fs.existsSync(this.dataFile)) {
        return {};
      }
      const data = fs.readFileSync(this.dataFile, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      console.error('讀取數據失敗:', error);
      return {};
    }
  }

  writeData(data) {
    try {
      fs.writeFileSync(this.dataFile, JSON.stringify(data, null, 2));
      return true;
    } catch (error) {
      console.error('寫入數據失敗:', error);
      return false;
    }
  }

  saveBehavior(behaviorData) {
    const data = this.readData();
    data[behaviorData.id] = behaviorData;
    return this.writeData(data);
  }

  getBehaviors(days = 7) {
    const data = this.readData();
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(endDate.getDate() - days + 1);

    const records = [];
    for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
      const dateStr = d.toISOString().split('T')[0];
      const id = dateStr.replace(/-/g, '');
      if (data[id]) {
        records.push(data[id]);
      }
    }

    return records.sort((a, b) => b.date.localeCompare(a.date));
  }
}

module.exports = new Database();