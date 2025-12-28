class Behavior {
  constructor(date, activities) {
    this.id = date.replace(/-/g, '');
    this.date = date;
    this.activities = activities;
    this.completionRate = this.calculateCompletionRate();
    this.totalDuration = this.calculateTotalDuration();
    this.status = this.calculateStatus();
  }

  calculateCompletionRate() {
    if (this.activities.length === 0) return 0;
    const completed = this.activities.filter(activity => activity.completed).length;
    return Math.round((completed / this.activities.length) * 100) / 100;
  }

  calculateTotalDuration() {
    return this.activities.reduce((total, activity) => {
      return total + (activity.duration || 0);
    }, 0);
  }

  calculateStatus() {
    if (this.completionRate >= 0.9) return 'excellent';
    if (this.completionRate >= 0.7) return 'good';
    if (this.completionRate >= 0.5) return 'average';
    return 'poor';
  }

  toJSON() {
    return {
      id: this.id,
      date: this.date,
      activities: this.activities,
      completionRate: this.completionRate,
      totalDuration: this.totalDuration,
      status: this.status
    };
  }

  static calculateSummary(records) {
    if (records.length === 0) {
      return {
        totalRecords: 0,
        averageCompletionRate: 0,
        averageDuration: 0,
        overallStatus: 'poor',
        streak: 0
      };
    }

    const totalCompletionRate = records.reduce((sum, record) => sum + record.completionRate, 0);
    const totalDuration = records.reduce((sum, record) => sum + record.totalDuration, 0);
    const averageCompletionRate = Math.round((totalCompletionRate / records.length) * 100) / 100;
    const averageDuration = Math.round(totalDuration / records.length);

    // 計算連續天數（從最新開始）
    let streak = 0;
    for (const record of records) {
      if (record.status === 'good' || record.status === 'excellent') {
        streak++;
      } else {
        break;
      }
    }

    // 計算整體狀態
    let overallStatus = 'poor';
    if (averageCompletionRate >= 0.85 && streak >= 7) {
      overallStatus = 'excellent';
    } else if (averageCompletionRate >= 0.7 && streak >= 3) {
      overallStatus = 'good';
    } else if (averageCompletionRate >= 0.5) {
      overallStatus = 'average';
    }

    return {
      totalRecords: records.length,
      averageCompletionRate: averageCompletionRate,
      averageDuration: averageDuration,
      overallStatus: overallStatus,
      streak: streak
    };
  }
}

module.exports = Behavior;