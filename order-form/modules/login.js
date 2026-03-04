/**
 * CUSTOMER LOGIN MODULE
 * ============================================
 * Login page untuk customer dan agency owner
 */

const LoginModule = (() => {
    let mode = 'login'; // 'login' or 'signup'

    const render = (route) => {
        const container = document.querySelector('#app');
        const role = window.currentLoginRole || 'customer';

        container.innerHTML = `
            <div class="min-h-screen bg-gradient-to-br from-black via-purple-900/20 to-black flex items-center justify-center px-4">
                <div class="w-full max-w-md">
                    <!-- Logo & Title -->
                    <div class="text-center mb-8">
                        <h1 class="text-4xl font-bold mb-2">YOUGENCY</h1>
                        <p class="text-gray-400">Content Order Platform</p>
                    </div>

                    <!-- Login Card -->
                    <div class="card mb-6">
                        <div class="mb-8">
                            <h2 class="text-2xl font-bold mb-4" id="form-title">${mode === 'login' ? 'Masuk ke Akun' : 'Daftar Akun Baru'}</h2>
                            
                            <!-- Role Selector (Only shown in Login mode) -->
                            <div class="flex gap-4 mb-6 ${mode === 'signup' ? 'hidden' : ''}">
                                <button id="role-customer" class="role-btn flex-1 px-4 py-2 rounded-lg border-2 ${role === 'customer' ? 'border-purple-500 bg-purple-500/20 text-purple-300' : 'border-gray-700 text-gray-400'} font-semibold transition" onclick="switchRole('customer')">
                                    <i class="ph ph-user"></i> Customer
                                </button>
                                <button id="role-owner" class="role-btn flex-1 px-4 py-2 rounded-lg border-2 ${role === 'owner' ? 'border-purple-500 bg-purple-500/20 text-purple-300' : 'border-gray-700 text-gray-400'} font-semibold transition hover:border-gray-600" onclick="switchRole('owner')">
                                    <i class="ph ph-briefcase"></i> Agency
                                </button>
                            </div>
                        </div>

                        <!-- Main Form -->
                        <form id="auth-form">
                            ${mode === 'signup' ? `
                            <div class="mb-4">
                                <label class="block text-sm font-semibold mb-2">Nama Lengkap</label>
                                <input type="text" id="full_name" placeholder="John Doe" class="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:border-purple-500 focus:outline-none transition" required>
                            </div>
                            ` : ''}
                            
                            <div class="mb-4">
                                <label class="block text-sm font-semibold mb-2">Email</label>
                                <input type="email" id="email" placeholder="your@email.com" class="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:border-purple-500 focus:outline-none transition" required>
                            </div>

                            <div class="mb-6">
                                <label class="block text-sm font-semibold mb-2">Password</label>
                                <input type="password" id="password" placeholder="••••••••" class="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:border-purple-500 focus:outline-none transition" required>
                            </div>

                            <button type="submit" class="w-full btn btn-primary mb-4" id="submit-btn" disabled>
                                <i class="ph ph-sign-in"></i> ${mode === 'login' ? 'Masuk' : 'Daftar'}
                            </button>

                            <div class="text-center text-sm text-gray-400 mb-6">
                                ${mode === 'login'
                ? (role === 'customer'
                    ? `Belum punya akun? <a href="javascript:void(0)" onclick="LoginModule.switchMode('signup')" class="text-purple-400 hover:underline">Daftar Sekarang</a>`
                    : `Halaman masuk khusus Agency Owner.`)
                : `Sudah punya akun? <a href="javascript:void(0)" onclick="LoginModule.switchMode('login')" class="text-purple-400 hover:underline">Masuk di sini</a>`
            }
                            </div>

                            <div class="relative flex items-center justify-center py-4">
                                <span class="absolute px-3 bg-[#111] text-gray-500 text-xs uppercase tracking-widest font-bold">Atau</span>
                                <div class="w-full border-t border-white/10"></div>
                            </div>

                            <button type="button" onclick="LoginModule.handleGoogleLogin()" class="w-full flex items-center justify-center gap-3 py-3 border border-white/20 rounded-lg hover:bg-white/5 transition-all font-bold text-sm uppercase tracking-widest">
                                <svg class="w-5 h-5" viewBox="0 0 24 24">
                                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
                                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                                </svg>
                                Google Login
                            </button>
                        </form>
                    </div>

                    <!-- Features Grid -->
                    <div class="grid grid-cols-2 gap-4">
                        <div class="p-4 bg-white/5 border border-white/10 rounded-xl text-center">
                            <i class="ph ph-shopping-cart text-2xl text-purple-400 mb-2"></i>
                            <p class="text-[10px] uppercase font-bold tracking-widest text-gray-400">Order Content</p>
                        </div>
                        <div class="p-4 bg-white/5 border border-white/10 rounded-xl text-center">
                            <i class="ph ph-chart-line text-2xl text-blue-400 mb-2"></i>
                            <p class="text-[10px] uppercase font-bold tracking-widest text-gray-400">Track Status</p>
                        </div>
                    </div>
                </div>
            </div>
        `;

        setupEventListeners();
        checkSupabaseReady();
    };

    const checkSupabaseReady = () => {
        const btn = document.getElementById('submit-btn');
        if (typeof Supabase !== 'undefined') {
            btn.disabled = false;
        } else {
            btn.innerText = 'Wait, System Loading...';
            setTimeout(checkSupabaseReady, 500);
        }
    };

    const setupEventListeners = () => {
        const form = document.getElementById('auth-form');
        form.addEventListener('submit', handleAuthSubmit);
    };

    const handleAuthSubmit = async (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const role = window.currentLoginRole || 'customer';

        showLoadingBtn(true);

        if (mode === 'login') {
            const { data, error } = await window.Supabase.signIn(email, password);
            if (error) {
                showErrorToast(`Login Gagal: ${error.message}`);
                showLoadingBtn(false);
            } else {
                showSuccessToast('Berhasil masuk!');
                // app.js handles the redirection via session check
                window.location.reload();
            }
        } else {
            // Customer Sign Up
            const fullName = document.getElementById('full_name').value;
            const { data, error } = await window.Supabase.signUp(email, password, { full_name: fullName, role: 'customer' });

            if (error) {
                showErrorToast(`Daftar Gagal: ${error.message}`);
                showLoadingBtn(false);
            } else {
                // Also insert into public.users for production consistency
                try {
                    await window.supabaseClient.from('users').insert([{
                        id: data.user.id,
                        email: email,
                        full_name: fullName,
                        role: 'customer'
                    }]);
                } catch (e) {
                    console.error('Failed to sync profile, but auth created.');
                }

                showSuccessToast('Akun berhasil dibuat! Silakan cek email atau masuk.');
                switchMode('login');
            }
        }
    };

    const switchMode = (newMode) => {
        mode = newMode;
        render();
    };

    const showLoadingBtn = (loading) => {
        const btn = document.getElementById('submit-btn');
        if (loading) {
            btn.innerHTML = `<i class="ph ph-circle-notch animate-spin"></i> Processing...`;
            btn.disabled = true;
        } else {
            btn.innerHTML = `<i class="ph ph-sign-in"></i> ${mode === 'login' ? 'Masuk' : 'Daftar'}`;
            btn.disabled = false;
        }
    };

    const handleGoogleLogin = async () => {
        try {
            const { error } = await window.Supabase.signInWithGoogle();
            if (error) {
                showErrorToast(`Google Login Error: ${error.message}`);
            }
        } catch (err) {
            showErrorToast('Unexpected error during Google login');
        }
    };

    const showSuccessToast = (message) => {
        const toast = document.createElement('div');
        toast.className = 'fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg flex items-center gap-2 z-50 animate-slideUp';
        toast.innerHTML = `<i class="ph ph-check-circle"></i><span class="text-xs font-bold uppercase tracking-wider">${message}</span>`;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 4000);
    };

    const showErrorToast = (message) => {
        const toast = document.createElement('div');
        toast.className = 'fixed bottom-4 right-4 bg-red-500 text-white px-6 py-3 rounded-lg flex items-center gap-2 z-50 animate-slideUp';
        toast.innerHTML = `<i class="ph ph-warning-circle"></i><span class="text-xs font-bold uppercase tracking-wider">${message}</span>`;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 4000);
    };

    return { render, handleGoogleLogin, switchMode };
})();

// Global function untuk switch role (used in Login card)
window.switchRole = (role) => {
    window.currentLoginRole = role;
    // We re-render to update the notice text
    LoginModule.render();
};

// Set default role
window.currentLoginRole = 'customer';
