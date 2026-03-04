/**
 * API SERVICE
 * ============================================
 * Handles all API communication dengan backend
 * Pattern: Adapter Pattern
 */

class APIService {
    constructor() {
        this.baseURL = window.APP_CONFIG.BASE_API_URL;
        this.timeout = 10000;

        // Detect if Supabase is properly configured
        const hasUrl = window.APP_CONFIG.SUPABASE_URL && !window.APP_CONFIG.SUPABASE_URL.includes('your-project-id');
        const hasKey = window.APP_CONFIG.SUPABASE_ANON_KEY && !window.APP_CONFIG.SUPABASE_ANON_KEY.includes('your-anon-public-key');

        this.useSupabase = hasUrl && hasKey;
        this.headers = {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${this.getToken()}`
        };

        if (this.useSupabase) {
            console.log('%c🔌 Connectivity: Supabase Mode Enabled', 'color: #10b981; font-weight: bold');
        } else {
            console.log('%c⚠️ Connectivity: Mock Mode (Supabase not configured)', 'color: #f59e0b; font-weight: bold');
        }
    }

    /**
     * Get stored token
     */
    getToken() {
        return localStorage.getItem('auth_token') || '';
    }

    /**
     * Set token
     */
    setToken(token) {
        localStorage.setItem('auth_token', token);
        this.headers['Authorization'] = `Bearer ${token}`;
    }

    /**
     * Generic fetch wrapper
     */
    async request(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;
        const config = {
            method: options.method || 'GET',
            headers: this.headers,
            ...options
        };

        if (options.body && typeof options.body === 'object') {
            config.body = JSON.stringify(options.body);
        }

        try {
            const response = await fetch(url, config);

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }

            const data = await response.json();
            return { success: true, data };
        } catch (error) {
            console.error('API Error:', error);
            EventBusInstance.emit(Events.ERROR_OCCURRED, error.message);
            return { success: false, error: error.message };
        }
    }

    /**
     * GET request
     */
    get(endpoint) {
        return this.request(endpoint, { method: 'GET' });
    }

    /**
     * POST request
     */
    post(endpoint, body) {
        return this.request(endpoint, { method: 'POST', body });
    }

    /**
     * PUT request
     */
    put(endpoint, body) {
        return this.request(endpoint, { method: 'PUT', body });
    }

    /**
     * DELETE request
     */
    delete(endpoint) {
        return this.request(endpoint, { method: 'DELETE' });
    }

    /**
     * ORDERS SERVICE
     */

    async createOrder(orderData) {
        return this.post('/orders', orderData);
    }

    async getOrders(filters = {}) {
        const queryString = new URLSearchParams(filters).toString();
        return this.get(`/orders?${queryString}`);
    }

    async getOrderById(orderId) {
        return this.get(`/orders/${orderId}`);
    }

    async updateOrder(orderId, updates) {
        return this.put(`/orders/${orderId}`, updates);
    }

    async deleteOrder(orderId) {
        return this.delete(`/orders/${orderId}`);
    }

    /**
     * INFLUENCER SERVICE
     */

    async getInfluencers(filters = {}) {
        const queryString = new URLSearchParams(filters).toString();
        return this.get(`/influencers?${queryString}`);
    }

    async getInfluencerById(influencerId) {
        return this.get(`/influencers/${influencerId}`);
    }

    async getInfluencerRates(influencerId) {
        return this.get(`/influencers/${influencerId}/rates`);
    }

    async checkInfluencerAvailability(influencerId, startDate, endDate) {
        return this.get(`/influencers/${influencerId}/availability?start=${startDate}&end=${endDate}`);
    }

    /**
     * PRICING SERVICE
     */

    async calculatePrice(orderData) {
        return this.post('/pricing/calculate', orderData);
    }

    async getContentTypes() {
        return this.get('/pricing/content-types');
    }

    async getPlatforms() {
        return this.get('/pricing/platforms');
    }

    /**
     * PAYMENT SERVICE
     */

    async initiatePayment(paymentData) {
        return this.post('/payments/initiate', paymentData);
    }

    async confirmPayment(paymentId, confirmationData) {
        return this.post(`/payments/${paymentId}/confirm`, confirmationData);
    }

    async getPaymentMethods() {
        return this.get('/payments/methods');
    }

    /**
     * ANALYTICS SERVICE
     */

    async getAnalytics(filters = {}) {
        const queryString = new URLSearchParams(filters).toString();
        return this.get(`/analytics?${queryString}`);
    }

    async getSalesData(period = 'month') {
        if (this.useSupabase) {
            const { data, error } = await window.Supabase.getAll('orders', {
                order: { column: 'created_at', ascending: false }
            });
            return error ? { success: false, error: error.message } : { success: true, data };
        }
        return this.get(`/analytics/sales?period=${period}`);
    }

    async getConversionMetrics() {
        return this.get('/analytics/conversion');
    }

    /**
     * AUTH SERVICE
     */

    async login(email, password) {
        if (this.useSupabase) {
            const { data, error } = await window.Supabase.signIn(email, password);
            if (error) return { success: false, error: error.message };

            this.setToken(data.session?.access_token);
            return { success: true, data: { user: data.user, token: data.session?.access_token } };
        }

        const result = await this.post('/auth/login', { email, password });
        if (result.success && result.data.token) {
            this.setToken(result.data.token);
        }
        return result;
    }

    async register(userData) {
        if (this.useSupabase) {
            const { data, error } = await window.Supabase.signUp(userData.email, userData.password, userData);
            if (error) return { success: false, error: error.message };

            this.setToken(data.session?.access_token);
            return { success: true, data: { user: data.user, token: data.session?.access_token } };
        }

        const result = await this.post('/auth/register', userData);
        if (result.success && result.data.token) {
            this.setToken(result.data.token);
        }
        return result;
    }

    async logout() {
        await this.post('/auth/logout', {});
        localStorage.removeItem('auth_token');
        delete this.headers['Authorization'];
    }
}

// Global API service instance
const API = new APIService();
