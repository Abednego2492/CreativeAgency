/**
 * Login Session Service
 * Manages user authentication state and session
 */

const LoginSessionService = (() => {
    const STORAGE_KEY = 'yougency_user';
    const SESSION_TIMEOUT = 24 * 60 * 60 * 1000; // 24 hours

    return {
        /**
         * Save user login session
         */
        setUser: function(user) {
            const userData = {
                ...user,
                loginTime: new Date().getTime()
            };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
            this.notifyListeners('login', user);
        },

        /**
         * Get current user session
         */
        getUser: function() {
            const data = localStorage.getItem(STORAGE_KEY);
            if (!data) return null;

            try {
                const user = JSON.parse(data);
                
                // Check if session expired
                if (this.isSessionExpired(user)) {
                    this.clearSession();
                    return null;
                }

                return user;
            } catch (e) {
                console.error('Failed to parse user session:', e);
                return null;
            }
        },

        /**
         * Check if user is logged in
         */
        isLoggedIn: function() {
            return this.getUser() !== null;
        },

        /**
         * Get user role (customer, admin, agency)
         */
        getUserRole: function() {
            const user = this.getUser();
            return user ? user.role : null;
        },

        /**
         * Check if session is expired
         */
        isSessionExpired: function(user) {
            if (!user.loginTime) return true;
            const now = new Date().getTime();
            return (now - user.loginTime) > SESSION_TIMEOUT;
        },

        /**
         * Logout user
         */
        logout: function() {
            const user = this.getUser();
            localStorage.removeItem(STORAGE_KEY);
            this.notifyListeners('logout', user);
        },

        /**
         * Clear session (without notifying)
         */
        clearSession: function() {
            localStorage.removeItem(STORAGE_KEY);
        },

        /**
         * Update user info
         */
        updateUser: function(updates) {
            const user = this.getUser();
            if (user) {
                const updated = { ...user, ...updates };
                this.setUser(updated);
            }
        },

        /**
         * Register listener for session changes
         */
        listeners: [],
        
        onChange: function(callback) {
            this.listeners.push(callback);
        },

        notifyListeners: function(event, user) {
            this.listeners.forEach(cb => cb(event, user));
        },

        /**
         * Get user dashboard URL based on role
         */
        getDashboardUrl: function() {
            const user = this.getUser();
            if (!user) return null;

            switch(user.role) {
                case 'customer':
                    return 'order-form/customer-dashboard.html';
                case 'admin':
                case 'agency':
                case 'owner':
                case 'super_admin':
                    return 'order-form/agency-dashboard.html';
                default:
                    return 'order-form/login.html';
            }
        },

        /**
         * Format user display name
         */
        getDisplayName: function() {
            const user = this.getUser();
            return user ? user.name || user.email : null;
        }
    };
})();
