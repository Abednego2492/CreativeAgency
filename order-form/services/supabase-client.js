/**
 * SUPABASE CLIENT INITIALIZATION
 * ============================================
 * Handles connection to Supabase project
 */

// Project credentials from config.js
const SUPABASE_URL = window.APP_CONFIG.SUPABASE_URL;
const SUPABASE_ANON_KEY = window.APP_CONFIG.SUPABASE_ANON_KEY;

// Initialize the Supabase client
if (typeof supabase !== 'undefined') {
    window.supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
} else {
    console.error('Supabase library not loaded. Ensure the CDN script is included.');
}

/**
 * DATABASE WORKFLOW HELPERS
 * ============================================
 */

const SupabaseService = {
    /**
     * AUTHENTICATION
     */
    async signUp(email, password, metadata = {}) {
        const { data, error } = await window.supabaseClient.auth.signUp({
            email,
            password,
            options: { data: metadata }
        });
        return { data, error };
    },

    async signIn(email, password) {
        const { data, error } = await window.supabaseClient.auth.signInWithPassword({
            email,
            password
        });
        return { data, error };
    },

    async signInWithGoogle() {
        const { data, error } = await window.supabaseClient.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: window.location.origin + '/order-form/auth-callback.html'
            }
        });
        return { data, error };
    },

    async signOut() {
        const { error } = await window.supabaseClient.auth.signOut();
        return { error };
    },

    async getCurrentUser() {
        const { data: { user } } = await window.supabaseClient.auth.getUser();
        return user;
    },

    async getUserProfile() {
        const user = await this.getCurrentUser();
        if (!user) return null;
        const { data, error } = await window.supabaseClient
            .from('users')
            .select('*')
            .eq('id', user.id)
            .maybeSingle();
        if (error) {
            console.error('getUserProfile error', error);
            return null;
        }
        return data;
    },

    async getUserRole() {
        const profile = await this.getUserProfile();
        return profile ? profile.role : null;
    },

    /**
     * DATA OPERATIONS
     */

    // Generic select
    async getAll(table, query = {}) {
        let request = window.supabaseClient.from(table).select('*');

        // Optional filters
        if (query.filter) {
            Object.keys(query.filter).forEach(key => {
                request = request.eq(key, query.filter[key]);
            });
        }

        if (query.order) {
            request = request.order(query.order.column, { ascending: query.order.ascending });
        }

        const { data, error } = await request;
        return { data, error };
    },

    // Generic insert
    async insert(table, row) {
        const { data, error } = await window.supabaseClient
            .from(table)
            .insert([row])
            .select();
        return { data, error };
    },

    // Generic update
    async update(table, id, updates) {
        const { data, error } = await window.supabaseClient
            .from(table)
            .update(updates)
            .eq('id', id)
            .select();
        return { data, error };
    },

    // Generic delete
    async delete(table, id) {
        const { error } = await window.supabaseClient
            .from(table)
            .delete()
            .eq('id', id);
        return { error };
    },

    /**
     * STORAGE OPERATIONS
     */
    async uploadFile(bucket, path, file) {
        const { data, error } = await window.supabaseClient.storage
            .from(bucket)
            .upload(path, file);
        return { data, error };
    },

    getPublicUrl(bucket, path) {
        const { data } = window.supabaseClient.storage
            .from(bucket)
            .getPublicUrl(path);
        return data.publicUrl;
    }
};

// Export to global scope for easy access in our vanilla JS app
window.Supabase = SupabaseService;
window.supabaseClient = window.supabaseClient;
