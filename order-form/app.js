/**
 * MAIN APPLICATION ORCHESTRATOR
 * ============================================
 * Entry point untuk koordinasi router dan modules
 */

const App = (() => {
    const init = async () => {
        console.log('🚀 Order Management System - Initializing...');

        // 1. Initialize state
        initializeState();

        // 2. Register routes
        registerRoutes();

        // 3. Setup error handling
        setupErrorHandling();

        // 4. Setup event listeners
        setupAppEventListeners();

        // 5. Check for existing session (Supabase or Local)
        let currentUser = null;
        if (typeof Supabase !== 'undefined') {
            const authUser = await window.Supabase.getCurrentUser();
            if (authUser) {
                console.log('👤 Existing Supabase auth session found');

                // Fetch professional profile from public.users
                try {
                    const { data: profile, error } = await window.supabaseClient
                        .from('users')
                        .select('role, full_name, avatar_url')
                        .eq('email', authUser.email)
                        .single();

                    if (profile) {
                        console.log('✅ Production profile found, role:', profile.role);
                        currentUser = { ...authUser, ...profile };
                    } else {
                        console.log('⚠️ No record in users table, using metadata or default');
                        currentUser = authUser;
                        currentUser.role = authUser.user_metadata?.role || 'customer';
                        currentUser.full_name = authUser.user_metadata?.full_name || authUser.email.split('@')[0];
                    }
                } catch (err) {
                    console.error('Error fetching profile:', err);
                    currentUser = authUser;
                    currentUser.role = authUser.user_metadata?.role || 'customer';
                }

                StateStore.setState('currentUser', currentUser);
            }
        }

        if (!currentUser) {
            currentUser = JSON.parse(localStorage.getItem('current_user'));
            if (currentUser) {
                console.log('👤 Existing local session found');
                StateStore.setState('currentUser', currentUser);
            }
        }

        // 6. Navigate to proper page based on auth
        if (currentUser) {
            const role = currentUser.role || 'customer';
            console.log('🚀 Final redirection for role:', role);
            if (role === 'owner') {
                window.location.href = 'agency-dashboard.html';
            } else {
                window.location.href = 'customer-dashboard.html';
            }
        } else {
            AppRouter.navigate('/login');
        }

        console.log('✅ Application initialized successfully');
    };

    const initializeState = () => {
        // Reset state ke initial values
        StateStore.reset();

        // Subscribe ke perubahan state utama
        StateStore.subscribe('order', (newOrder) => {
            console.log('📋 Order updated:', newOrder);
            Storage.saveDraft('current_order', newOrder);
        });

        StateStore.subscribe('cart', (newCart) => {
            console.log('🛒 Cart updated:', newCart);
            Storage.saveCart(newCart);
        });

        StateStore.subscribe('payment', (newPayment) => {
            console.log('💳 Payment updated:', newPayment);
        });
    };

    const registerRoutes = () => {
        // Login page
        AppRouter.register('/login', (route) => {
            LoginModule.render(route);
        });

        // Dashboard - Owner analytics
        AppRouter.register('/dashboard', (route) => {
            AnalyticsDashboardModule.render(route);
        });

        // Customer Dashboard
        AppRouter.register('/customer-dashboard', (route) => {
            CustomerDashboardModule.render(route);
        });

        // Order Content - Customer version
        AppRouter.register('/order-content', (route) => {
            OrderContentModule.render(route);
        });

        // Order form - Step 1
        AppRouter.register('/order', (route) => {
            OrderFormModule.render(route);
        });

        // Influencer selector - Step 2
        AppRouter.register('/influencer', (route) => {
            InfluencerSelectorModule.render(route);
        });

        // Pricing review - Step 3
        AppRouter.register('/pricing', (route) => {
            PricingCartModule.render(route);
        });

        // Payment - Step 4
        AppRouter.register('/payment', (route) => {
            PaymentModule.render(route);
        });

        // Order success - Step 5
        AppRouter.register('/order-success', (route) => {
            OrderSuccessPage.render(route);
        });

        // Orders history
        AppRouter.register('/orders', (route) => {
            OrdersHistoryModule.render(route);
        });

        // Default route
        AppRouter.register('/', (route) => {
            const user = StateStore.getState().currentUser;
            if (user) {
                if (user.role === 'customer') {
                    AppRouter.navigate('/customer-dashboard');
                } else {
                    AppRouter.navigate('/dashboard');
                }
            } else {
                AppRouter.navigate('/login');
            }
        });
    };

    const setupErrorHandling = () => {
        // Listen untuk error events
        EventBusInstance.on(Events.ERROR_VALIDATION, (data) => {
            showErrorToast(data.message || 'Validasi gagal');
        });

        EventBusInstance.on(Events.ERROR_API, (data) => {
            showErrorToast(data.message || 'API error');
        });

        EventBusInstance.on(Events.ERROR_PAYMENT, (data) => {
            showErrorToast(data.message || 'Payment error');
        });

        // Global error handler
        window.addEventListener('error', (event) => {
            console.error('❌ Global error:', event.error);
            showErrorToast('Terjadi kesalahan, silakan coba lagi');
        });

        window.addEventListener('unhandledrejection', (event) => {
            console.error('❌ Unhandled rejection:', event.reason);
            showErrorToast('Terjadi kesalahan, silakan coba lagi');
        });
    };

    const setupAppEventListeners = () => {
        // Listen untuk navigation events
        EventBusInstance.on(Events.NAVIGATION_NEXT, (data) => {
            console.log('➡️ Navigating next:', data.nextRoute);
            AppRouter.navigate(data.nextRoute);
        });

        EventBusInstance.on(Events.NAVIGATION_PREV, () => {
            console.log('⬅️ Navigating back');
            AppRouter.goBack();
        });

        // Listen untuk modal events
        EventBusInstance.on(Events.MODAL_OPEN, (data) => {
            showModal(data);
        });

        EventBusInstance.on(Events.MODAL_CLOSE, () => {
            closeModal();
        });

        // Listen untuk success events
        EventBusInstance.on(Events.PAYMENT_SUCCESS, (data) => {
            console.log('✅ Payment successful:', data.transactionId);
            showSuccessToast('Pembayaran berhasil!');
            setTimeout(() => {
                AppRouter.navigate('/order-success');
            }, 1000);
        });
    };

    const showSuccessToast = (message) => {
        const toast = document.createElement('div');
        toast.className = 'fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg flex items-center gap-2 z-50 animate-slideUp';
        toast.innerHTML = `
            <i class="ph ph-check-circle"></i>
            <span>${message}</span>
        `;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
    };

    const showErrorToast = (message) => {
        const toast = document.createElement('div');
        toast.className = 'fixed bottom-4 right-4 bg-red-500 text-white px-6 py-3 rounded-lg flex items-center gap-2 z-50 animate-slideUp';
        toast.innerHTML = `
            <i class="ph ph-warning-circle"></i>
            <span>${message}</span>
        `;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
    };

    const showModal = (data) => {
        const modal = document.querySelector('#modal-container');
        modal.innerHTML = `
            <div class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
                <div class="card max-w-md w-full mx-4">
                    <div class="flex justify-between items-center mb-4">
                        <h3 class="text-xl font-semibold">${data.title}</h3>
                        <button onclick="App.closeModal()" class="text-gray-400 hover:text-white">
                            <i class="ph ph-x text-2xl"></i>
                        </button>
                    </div>
                    <p class="text-gray-300 mb-6">${data.message}</p>
                    <div class="flex gap-4">
                        <button onclick="App.closeModal()" class="flex-1 btn btn-secondary">Cancel</button>
                        ${data.confirmText ? `<button onclick="App.handleModalConfirm()" class="flex-1 btn btn-primary">${data.confirmText}</button>` : ''}
                    </div>
                </div>
            </div>
        `;
        modal.style.display = 'block';
    };

    const closeModal = () => {
        const modal = document.querySelector('#modal-container');
        modal.innerHTML = '';
        modal.style.display = 'none';
    };

    const handleModalConfirm = () => {
        EventBusInstance.emit(Events.MODAL_CONFIRMED);
        closeModal();
    };

    return {
        init,
        closeModal,
        handleModalConfirm
    };
})();

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});

// Add logout functionality
window.logoutUser = async () => {
    if (typeof Supabase !== 'undefined') {
        await window.Supabase.signOut();
    }
    StateStore.setState('currentUser', null);
    Storage.removeLocal('auth_token');
    Storage.removeLocal('current_user');
    AppRouter.navigate('/login');
};
