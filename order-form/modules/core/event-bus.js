/**
 * EVENT BUS
 * ============================================
 * Centralized event management untuk komunikasi antar module
 * Pattern: Pub/Sub
 */

class EventBus {
    constructor() {
        this.events = {};
    }

    /**
     * Subscribe to event
     */
    on(eventName, callback) {
        if (!this.events[eventName]) {
            this.events[eventName] = [];
        }
        this.events[eventName].push(callback);

        // Return unsubscribe function
        return () => {
            this.events[eventName] = this.events[eventName].filter(cb => cb !== callback);
        };
    }

    /**
     * Subscribe to event once
     */
    once(eventName, callback) {
        const unsubscribe = this.on(eventName, (...args) => {
            callback(...args);
            unsubscribe();
        });
        return unsubscribe;
    }

    /**
     * Emit event
     */
    emit(eventName, data = null) {
        if (this.events[eventName]) {
            this.events[eventName].forEach(callback => {
                callback(data);
            });
        }
    }

    /**
     * Remove all listeners for event
     */
    off(eventName) {
        delete this.events[eventName];
    }

    /**
     * Get all listeners
     */
    listeners(eventName) {
        return this.events[eventName] || [];
    }
}

// Global event bus instance
const EventBusInstance = new EventBus();

// Predefined events
const Events = {
    // Order events
    ORDER_CREATED: 'order:created',
    ORDER_UPDATED: 'order:updated',
    ORDER_SUBMITTED: 'order:submitted',
    ORDER_COMPLETED: 'order:completed',
    
    // Cart events
    CART_UPDATED: 'cart:updated',
    CART_CLEARED: 'cart:cleared',
    ITEM_ADDED: 'item:added',
    ITEM_REMOVED: 'item:removed',
    
    // Payment events
    PAYMENT_INITIATED: 'payment:initiated',
    PAYMENT_COMPLETED: 'payment:completed',
    PAYMENT_FAILED: 'payment:failed',
    
    // Influencer events
    INFLUENCER_SELECTED: 'influencer:selected',
    INFLUENCER_REMOVED: 'influencer:removed',
    
    // UI events
    MODAL_OPENED: 'modal:opened',
    MODAL_CLOSED: 'modal:closed',
    NAVIGATION_CHANGED: 'navigation:changed',
    
    // Error events
    ERROR_OCCURRED: 'error:occurred',
    SUCCESS: 'success'
};
