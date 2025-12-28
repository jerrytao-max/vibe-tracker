// 環境配置管理
const CONFIG = {
    development: {
        API_BASE_URL: 'http://localhost:3000/api',
        DEBUG: true
    },
    production: {
        API_BASE_URL: 'https://us-central1-vibe-tracker-demo.cloudfunctions.net/api',
        DEBUG: false
    }
};

// 自動檢測環境
const ENV = window.location.hostname === 'localhost' ? 'development' : 'production';

// 導出配置
const API_CONFIG = {
    BASE_URL: CONFIG[ENV].API_BASE_URL,
    DEBUG: CONFIG[ENV].DEBUG,
    ENDPOINTS: {
        BEHAVIORS: '/behaviors',
        ANALYTICS: '/analytics'
    }
};

// 調試模式
if (API_CONFIG.DEBUG) {
    console.log('Environment:', ENV);
    console.log('API Base URL:', API_CONFIG.BASE_URL);
}