// 應用程式主邏輯
class BehaviorTracker {
    constructor() {
        this.initializeElements();
        this.bindEvents();
        this.setDefaultDate();
        this.loadData();
    }

    initializeElements() {
        this.form = document.getElementById('behaviorForm');
        this.dateInput = document.getElementById('date');
        this.activitiesList = document.getElementById('activitiesList');
        this.addActivityBtn = document.getElementById('addActivity');
        this.daysSelect = document.getElementById('daysSelect');
        this.refreshBtn = document.getElementById('refreshData');
        this.loading = document.getElementById('loading');
        this.message = document.getElementById('message');
    }

    bindEvents() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        this.addActivityBtn.addEventListener('click', () => this.addActivity());
        this.refreshBtn.addEventListener('click', () => this.loadData());
        this.daysSelect.addEventListener('change', () => this.loadData());
        
        // 移除活動按鈕事件委託
        this.activitiesList.addEventListener('click', (e) => {
            if (e.target.classList.contains('remove-activity')) {
                this.removeActivity(e.target);
            }
        });
    }

    setDefaultDate() {
        const today = new Date().toISOString().split('T')[0];
        this.dateInput.value = today;
    }

    addActivity() {
        const activityHtml = `
            <div class="activity-item">
                <input type="text" placeholder="活動名稱" class="activity-name" required>
                <label>
                    <input type="checkbox" class="activity-completed"> 完成
                </label>
                <input type="number" placeholder="時間(分鐘)" class="activity-duration" min="0">
                <button type="button" class="remove-activity">移除</button>
            </div>
        `;
        this.activitiesList.insertAdjacentHTML('beforeend', activityHtml);
    }

    removeActivity(button) {
        const activityItems = this.activitiesList.querySelectorAll('.activity-item');
        if (activityItems.length > 1) {
            button.closest('.activity-item').remove();
        }
    }

    async handleSubmit(e) {
        e.preventDefault();
        
        const formData = this.collectFormData();
        if (!formData) return;

        this.showLoading(true);
        
        try {
            const response = await api.createBehavior(formData);
            this.showMessage('紀錄已成功提交！', 'success');
            this.updateTodayStatus(response.data);
            this.loadData();
        } catch (error) {
            this.showMessage(`提交失敗: ${error.message}`, 'error');
        } finally {
            this.showLoading(false);
        }
    }

    collectFormData() {
        const date = this.dateInput.value;
        const activityItems = this.activitiesList.querySelectorAll('.activity-item');
        
        if (!date) {
            this.showMessage('請選擇日期', 'error');
            return null;
        }

        const activities = [];
        for (const item of activityItems) {
            const name = item.querySelector('.activity-name').value.trim();
            const completed = item.querySelector('.activity-completed').checked;
            const duration = parseInt(item.querySelector('.activity-duration').value) || 0;
            
            if (name) {
                activities.push({ name, completed, duration });
            }
        }

        if (activities.length === 0) {
            this.showMessage('請至少新增一個活動', 'error');
            return null;
        }

        return { date, activities };
    }

    async loadData() {
        const days = parseInt(this.daysSelect.value);
        this.showLoading(true);
        
        try {
            const response = await api.getBehaviors(days);
            this.displayData(response.data);
        } catch (error) {
            this.showMessage(`載入資料失敗: ${error.message}`, 'error');
        } finally {
            this.showLoading(false);
        }
    }

    displayData(data) {
        this.displaySummary(data.summary);
        this.displayRecords(data.records);
    }

    displaySummary(summary) {
        document.getElementById('avgCompletionRate').textContent = 
            `${Math.round(summary.averageCompletionRate * 100)}%`;
        document.getElementById('streak').textContent = `${summary.streak} 天`;
        
        const overallStatusEl = document.getElementById('overallStatus');
        overallStatusEl.textContent = this.getStatusText(summary.overallStatus);
        overallStatusEl.className = `status-badge ${summary.overallStatus}`;
    }

    displayRecords(records) {
        const recordsList = document.getElementById('recordsList');
        
        if (records.length === 0) {
            recordsList.innerHTML = '<p>暫無記錄</p>';
            return;
        }

        const recordsHtml = records.map(record => `
            <div class="record-item">
                <div class="record-header">
                    <span class="record-date">${record.date}</span>
                    <span class="status-badge ${record.status}">${this.getStatusText(record.status)}</span>
                </div>
                <div class="record-info">
                    <span>完成率: ${Math.round(record.completionRate * 100)}%</span>
                    <span>總時長: ${record.totalDuration} 分鐘</span>
                </div>
                <div class="record-activities">
                    ${record.activities.map(activity => `
                        <span class="activity-tag ${activity.completed ? 'completed' : 'incomplete'}">
                            ${activity.completed ? '✓' : '✗'} ${activity.name} (${activity.duration}分)
                        </span>
                    `).join('')}
                </div>
            </div>
        `).join('');
        
        recordsList.innerHTML = recordsHtml;
    }

    updateTodayStatus(data) {
        document.getElementById('completionRate').textContent = 
            `${Math.round(data.completionRate * 100)}%`;
        document.getElementById('totalDuration').textContent = `${data.totalDuration} 分鐘`;
        
        const statusEl = document.getElementById('currentStatus');
        statusEl.textContent = this.getStatusText(data.status);
        statusEl.className = `status-badge ${data.status}`;
    }

    getStatusText(status) {
        const statusMap = {
            excellent: '優秀',
            good: '良好',
            average: '普通',
            poor: '需改善'
        };
        return statusMap[status] || status;
    }

    showLoading(show) {
        this.loading.classList.toggle('hidden', !show);
    }

    showMessage(text, type) {
        this.message.textContent = text;
        this.message.className = `message ${type}`;
        this.message.classList.remove('hidden');
        
        setTimeout(() => {
            this.message.classList.add('hidden');
        }, 3000);
    }
}

// 初始化應用程式
document.addEventListener('DOMContentLoaded', () => {
    new BehaviorTracker();
});