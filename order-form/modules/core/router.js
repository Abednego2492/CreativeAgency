/**
 * ROUTER
 * ============================================
 * Client-side router untuk navigasi antar halaman
 */

class Router {
    constructor() {
        this.routes = {};
        this.currentRoute = null;
        this.history = [];
        this.appContainer = null;

        window.addEventListener('popstate', () => this.handleRouteChange());
    }

    /**
     * Register route
     */
    register(path, handler, meta = {}) {
        this.routes[path] = {
            handler,
            meta,
            pattern: this.createPattern(path)
        };
    }

    /**
     * Create regex pattern from path
     */
    createPattern(path) {
        const pattern = path
            .replace(/\//g, '\\/')
            .replace(/:\w+/g, '([^/]+)');
        return new RegExp(`^${pattern}$`);
    }

    /**
     * Extract params from path
     */
    extractParams(path, pattern) {
        const paramNames = (pattern.source.match(/:\w+/g) || [])
            .map(p => p.substring(1));
        const values = pattern.match(this.createPattern(path));
        
        const params = {};
        if (values) {
            paramNames.forEach((name, index) => {
                params[name] = values[index + 1];
            });
        }
        return params;
    }

    /**
     * Navigate to route
     */
    navigate(path, params = {}) {
        const queryString = new URLSearchParams(params).toString();
        const url = queryString ? `${path}?${queryString}` : path;

        window.history.pushState({ path, params }, '', url);
        this.handleRouteChange();
    }

    /**
     * Handle route change
     */
    handleRouteChange() {
        const path = window.location.pathname || '/order';
        const params = Object.fromEntries(new URLSearchParams(window.location.search));

        let matched = false;
        for (const [routePath, route] of Object.entries(this.routes)) {
            if (route.pattern.test(path)) {
                const extractedParams = this.extractParams(path, route.pattern);
                
                this.currentRoute = {
                    path: routePath,
                    handler: route.handler,
                    meta: route.meta,
                    params: { ...extractedParams, ...params }
                };

                EventBusInstance.emit(Events.NAVIGATION_CHANGED, this.currentRoute);
                
                if (this.appContainer) {
                    this.appContainer.innerHTML = '';
                    route.handler(this.currentRoute);
                }

                matched = true;
                break;
            }
        }

        if (!matched) {
            console.warn(`Route not found: ${path}`);
        }
    }

    /**
     * Set app container
     */
    setContainer(selector) {
        this.appContainer = document.querySelector(selector);
    }

    /**
     * Go back
     */
    goBack() {
        window.history.back();
    }

    /**
     * Get current route
     */
    getCurrentRoute() {
        return this.currentRoute;
    }
}

// Global router instance
const AppRouter = new Router();
