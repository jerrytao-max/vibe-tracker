// API 通信類
class API {
    constructor() {
        this.baseURL = API_CONFIG.BASE_URL;
    }

    // 通用請求方法
    async request(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;
        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        };

        try {
            const response = await fetch(url, config);
            const data = await response.json();
            
            if (!response.ok) {
                throw new Error(data.error?.message || `HTTP ${response.status}`);
            }
            
            return data;
        } catch (error) {
            console.error('API 請求失敗:', error);
            throw error;
        }
    }

    // 新增每日紀錄
    async createBehavior(behaviorData) {
        return await this.request(API_CONFIG.ENDPOINTS.BEHAVIORS, {
            method: 'POST',
            body: JSON.stringify(behaviorData)
        });
    }

    // 取得最近 N 天資料
    async getBehaviors(days = 7) {
        const endpoint = `${API_CONFIG.ENDPOINTS.BEHAVIORS}?days=${days}`;
        return await this.request(endpoint, {
            method: 'GET'
        });
    }

    // 健康檢查
    async healthCheck() {
        try {
            const response = await fetch(`${this.baseURL.replace('/api', '')}/health`);
            return response.ok;
        } catch (error) {
            return false;
        }
    }
}

// 創建全域 API 實例
const api = new API();