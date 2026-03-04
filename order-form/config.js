/**
 * WEB APP CONFIGURATION
 * ============================================
 * Centralized settings and credentials
 */

const CONFIG = {
    // SUPABASE CONFIGURATION
    // Replace these with your actual Supabase project credentials
    SUPABASE_URL: 'https://groprlkrtezadqejtdvm.supabase.co',
    SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdyb3BybGtydGV6YWRxZWp0ZHZtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIyNjYyMjUsImV4cCI6MjA4Nzg0MjIyNX0.aRwzzZECv7CMdarq1Jz-MM7_KnSUxyiIVKJNUFwrChQ',

    // APP SETTINGS
    APP_NAME: 'YOUGENCY',
    DEBUG_MODE: true,
    BASE_URL: window.location.origin + (window.location.pathname.includes('order-form') ? '/order-form' : ''),

    // API CONFIG (OLD - FOR REFERENCE)
    BASE_API_URL: 'http://localhost:3000/api'
};

// Export to global scope
window.APP_CONFIG = CONFIG;
