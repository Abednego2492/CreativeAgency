/**
 * STATE MANAGER
 * ============================================
 * Centralized state management untuk aplikasi
 * Pattern: Observer/Pub-Sub
 */

class StateManager {
    constructor() {
        this.state = {
            currentUser: null,
            order: {
                content: null,
                influencers: [],
                budget: 0,
                timeline: null,
                specifications: {}
            },
            cart: {
                items: [],
                total: 0,
                influencerAddOns: []
            },
            payment: {
                status: null,
                method: null,
                transactionId: null
            },
            orders: [],
            analytics: {
                totalRevenue: 0,
                totalOrders: 0,
                conversionRate: 0,
                orders: []
            }
        };

        this.subscribers = {};
    }

    /**
     * Subscribe to state changes
     */
    subscribe(path, callback) {
        if (!this.subscribers[path]) {
            this.subscribers[path] = [];
        }
        this.subscribers[path].push(callback);
        
        // Return unsubscribe function
        return () => {
            this.subscribers[path] = this.subscribers[path].filter(cb => cb !== callback);
        };
    }

    /**
     * Publish state changes
     */
    publish(path, newValue) {
        if (this.subscribers[path]) {
            this.subscribers[path].forEach(callback => {
                callback(newValue, this.getState(path));
            });
        }
    }

    /**
     * Get state value by path (dot notation)
     */
    getState(path = null) {
        if (!path) return this.state;
        
        return path.split('.').reduce((obj, key) => obj?.[key], this.state);
    }

    /**
     * Set state value by path (dot notation)
     */
    setState(path, value) {
        const keys = path.split('.');
        const lastKey = keys.pop();
        let obj = this.state;

        keys.forEach(key => {
            if (!obj[key]) obj[key] = {};
            obj = obj[key];
        });

        obj[lastKey] = value;
        this.publish(path, value);
    }

    /**
     * Update nested object
     */
    updateState(path, updates) {
        const current = this.getState(path);
        const updated = { ...current, ...updates };
        this.setState(path, updated);
    }

    /**
     * Get entire state for debugging
     */
    debug() {
        console.log('STATE DEBUG:', JSON.parse(JSON.stringify(this.state)));
    }

    /**
     * Reset state
     */
    reset() {
        this.state = {
            currentUser: null,
            order: {
                content: null,
                influencers: [],
                budget: 0,
                timeline: null,
                specifications: {}
            },
            cart: {
                items: [],
                total: 0,
                influencerAddOns: []
            },
            payment: {
                status: null,
                method: null,
                transactionId: null
            },
            orders: [],
            analytics: {
                totalRevenue: 0,
                totalOrders: 0,
                conversionRate: 0,
                orders: []
            }
        };
        this.publish('state', this.state);
    }
}

// Global state manager instance
const StateStore = new StateManager();
