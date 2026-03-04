/**
 * WEB APP CONFIGURATION
 * ============================================
 * Centralized settings and credentials
 */

const CONFIG = {
    // SUPABASE CONFIGURATION
    // Replace these with your actual Supabase project credentials
    SUPABASE_URL: 'https://your-project-id.supabase.co',
    SUPABASE_ANON_KEY: 'your-anon-public-key',

    // APP SETTINGS
    APP_NAME: 'YOUGENCY',
    DEBUG_MODE: true,
    BASE_URL: window.location.origin + (window.location.pathname.includes('order-form') ? '/order-form' : ''),

    // API CONFIG (OLD - FOR REFERENCE)
    BASE_API_URL: 'http://localhost:3000/api'
};

// Export to global scope
window.APP_CONFIG = CONFIG;
