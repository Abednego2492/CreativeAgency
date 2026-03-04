/**
 * STORAGE SERVICE
 * ============================================
 * Handles localStorage, sessionStorage, dan IndexedDB
 */

class StorageService {
    constructor() {
        this.prefix = 'yougency_';
    }

    /**
     * LOCAL STORAGE
     */

    setLocal(key, value) {
        try {
            localStorage.setItem(
                this.prefix + key,
                JSON.stringify(value)
            );
        } catch (error) {
            console.error('Storage error:', error);
        }
    }

    getLocal(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(this.prefix + key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (error) {
            console.error('Storage error:', error);
            return defaultValue;
        }
    }

    removeLocal(key) {
        localStorage.removeItem(this.prefix + key);
    }

    clearLocal() {
        const keys = Object.keys(localStorage);
        keys.forEach(key => {
            if (key.startsWith(this.prefix)) {
                localStorage.removeItem(key);
            }
        });
    }

    /**
     * SESSION STORAGE
     */

    setSession(key, value) {
        try {
            sessionStorage.setItem(
                this.prefix + key,
                JSON.stringify(value)
            );
        } catch (error) {
            console.error('Storage error:', error);
        }
    }

    getSession(key, defaultValue = null) {
        try {
            const item = sessionStorage.getItem(this.prefix + key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (error) {
            console.error('Storage error:', error);
            return defaultValue;
        }
    }

    removeSession(key) {
        sessionStorage.removeItem(this.prefix + key);
    }

    /**
     * Cache with expiration
     */

    setCache(key, value, expirationMinutes = 30) {
        const expirationTime = Date.now() + (expirationMinutes * 60 * 1000);
        this.setLocal(key, {
            value,
            expiration: expirationTime
        });
    }

    getCache(key) {
        const cached = this.getLocal(key);
        
        if (!cached) return null;
        
        if (cached.expiration && Date.now() > cached.expiration) {
            this.removeLocal(key);
            return null;
        }
        
        return cached.value;
    }

    /**
     * Cart persistence
     */

    saveCart(cart) {
        this.setLocal('cart', cart);
    }

    getCart() {
        return this.getLocal('cart', {
            items: [],
            total: 0,
            influencerAddOns: []
        });
    }

    /**
     * Order draft persistence
     */

    saveDraft(draft) {
        this.setLocal('order_draft', draft);
    }

    getDraft() {
        return this.getLocal('order_draft', null);
    }

    clearDraft() {
        this.removeLocal('order_draft');
    }

    /**
     * User preferences
     */

    setPreferences(preferences) {
        this.setLocal('preferences', preferences);
    }

    getPreferences() {
        return this.getLocal('preferences', {
            theme: 'dark',
            notifications: true,
            language: 'id'
        });
    }

    /**
     * Recent searches
     */

    addRecentSearch(query) {
        const searches = this.getLocal('recent_searches', []);
        const filtered = searches.filter(s => s !== query);
        filtered.unshift(query);
        this.setLocal('recent_searches', filtered.slice(0, 10));
    }

    getRecentSearches() {
        return this.getLocal('recent_searches', []);
    }

    /**
     * Saved items
     */

    addToSaved(type, item) {
        const key = `saved_${type}`;
        const saved = this.getLocal(key, []);
        
        if (!saved.find(s => s.id === item.id)) {
            saved.push(item);
            this.setLocal(key, saved);
        }
    }

    removeFromSaved(type, itemId) {
        const key = `saved_${type}`;
        const saved = this.getLocal(key, []);
        this.setLocal(key, saved.filter(s => s.id !== itemId));
    }

    getSaved(type) {
        return this.getLocal(`saved_${type}`, []);
    }
}

// Global storage service instance
const Storage = new StorageService();
