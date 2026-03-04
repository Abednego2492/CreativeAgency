/**
 * CUSTOMER DASHBOARD MODULE
 * ============================================
 * Dashboard untuk customer monitoring order status
 */

const CustomerDashboardModule = (() => {
    // Mock customer orders dengan status journey
    const mockCustomerOrders = [
        {
            id: 'ORD-CUST-001',
            title: 'Product Launch Campaign',
            influencer: 'Sarah Johnson',
            budget: 2500000,
            status: 'approved',
            createdAt: '2024-08-15',
            deadline: '2024-09-15',
            contentType: 'reels',
            platforms: ['instagram', 'tiktok'],
            journey: {
                'cooking_idea': { completed: true, date: '2024-08-16' },
                'storyboard': { completed: true, date: '2024-08-18' },
                'production': { completed: true, date: '2024-09-05' },
                'final_result': { completed: false, date: null },
                'download_url': { completed: false, date: null }
            }
        },
        {
            id: 'ORD-CUST-002',
            title: 'Summer Collection Promotion',
            influencer: 'Budi Santoso',
            budget: 1800000,
            status: 'pending_approval',
            createdAt: '2024-08-20',
            deadline: '2024-09-20',
            contentType: 'post',
            platforms: ['instagram'],
            journey: {
                'cooking_idea': { completed: false, date: null },
                'storyboard': { completed: false, date: null },
                'production': { completed: false, date: null },
                'final_result': { completed: false, date: null },
                'download_url': { completed: false, date: null }
            }
        },
        {
            id: 'ORD-CUST-003',
            title: 'Influencer Collab',
            influencer: 'Maya Putri',
            budget: 3500000,
            status: 'approved',
            createdAt: '2024-08-18',
            deadline: '2024-09-18',
            contentType: 'youtube',
            platforms: ['youtube'],
            journey: {
                'cooking_idea': { completed: true, date: '2024-08-19' },
                'storyboard': { completed: true, date: '2024-08-22' },
                'production': { completed: true, date: '2024-09-08' },
                'final_result': { completed: true, date: '2024-09-12' },
                'download_url': { completed: true, date: '2024-09-13' }
            }
        }
    ];

    const render = (route) => {
        const container = document.querySelector('#app');
        const state = StateStore.getState();
        const user = state.currentUser;

        container.innerHTML = `
            <div class="min-h-screen bg-black py-8 px-4">
                <div class="max-w-7xl mx-auto">
                    <!-- Header -->
                    <div class="mb-8 flex justify-between items-center">
                        <div>
                            <h1 class="text-4xl font-bold mb-1">Dashboard Saya</h1>
                            <p class="text-gray-400">Selamat datang, <span class="text-purple-400">${user?.name || 'Customer'}</span></p>
                        </div>
                        <button onclick="AppRouter.navigate('/order-content')" class="btn btn-primary">
                            <i class="ph ph-plus"></i> Pesan Content Baru
                        </button>
                    </div>

                    <!-- Quick Stats -->
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div class="card">
                            <div class="flex justify-between items-start">
                                <div>
                                    <p class="text-gray-400 text-sm mb-1">Total Pesanan</p>
                                    <h3 class="text-3xl font-bold">${mockCustomerOrders.length}</h3>
                                </div>
                                <div class="text-3xl">📦</div>
                            </div>
                            <div class="text-green-400 text-sm mt-4">✅ ${mockCustomerOrders.filter(o => o.status === 'approved').length} tersetujui</div>
                        </div>

                        <div class="card">
                            <div class="flex justify-between items-start">
                                <div>
                                    <p class="text-gray-400 text-sm mb-1">Total Investasi</p>
                                    <h3 class="text-3xl font-bold">Rp ${(mockCustomerOrders.reduce((sum, o) => sum + o.budget, 0) / 1000000).toFixed(1)}M</h3>
                                </div>
                                <div class="text-3xl">💰</div>
                            </div>
                            <div class="text-blue-400 text-sm mt-4">Untuk content berkualitas</div>
                        </div>

                        <div class="card">
                            <div class="flex justify-between items-start">
                                <div>
                                    <p class="text-gray-400 text-sm mb-1">Menunggu Approval</p>
                                    <h3 class="text-3xl font-bold">${mockCustomerOrders.filter(o => o.status === 'pending_approval').length}</h3>
                                </div>
                                <div class="text-3xl">⏳</div>
                            </div>
                            <div class="text-yellow-400 text-sm mt-4">Sedang direview</div>
                        </div>
                    </div>

                    <!-- Active Orders -->
                    <div class="card mb-8">
                        <div class="card-header flex justify-between items-center mb-6">
                            <h3 class="text-xl font-bold">Status Pesanan Aktif</h3>
                            <a href="#" onclick="AppRouter.navigate('/order-history')" class="text-purple-400 hover:text-purple-300 text-sm">Lihat Semua →</a>
                        </div>

                        <div class="space-y-4">
                            ${mockCustomerOrders.map(order => renderOrderCard(order)).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
    };

    const renderOrderCard = (order) => {
        const journeySteps = [
            { key: 'cooking_idea', label: 'Ide', icon: '💡' },
            { key: 'storyboard', label: 'Storyboard', icon: '📋' },
            { key: 'production', label: 'Produksi', icon: '🎥' },
            { key: 'final_result', label: 'Final', icon: '✨' },
            { key: 'download_url', label: 'Download', icon: '⬇️' }
        ];

        const completedSteps = Object.values(order.journey).filter(step => step.completed).length;
        const progressPercent = (completedSteps / journeySteps.length) * 100;

        return `
            <div class="p-4 bg-gray-900 rounded-lg border border-gray-800 hover:border-purple-500/50 transition cursor-pointer" onclick="showOrderDetails('${order.id}')">
                <div class="flex justify-between items-start mb-4">
                    <div>
                        <h4 class="font-bold text-lg">${order.title}</h4>
                        <p class="text-gray-400 text-sm">${order.id} • ${order.influencer}</p>
                    </div>
                    <span class="badge ${getStatusBadge(order.status)}">${getStatusLabel(order.status)}</span>
                </div>

                <!-- Content Journey Progress -->
                <div class="mb-4">
                    <div class="flex justify-between items-center mb-2">
                        <p class="text-xs font-semibold">Content Journey</p>
                        <p class="text-xs text-gray-400">${completedSteps}/${journeySteps.length} selesai</p>
                    </div>
                    <div class="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                        <div class="h-full bg-gradient-to-r from-purple-500 to-blue-500 transition" style="width: ${progressPercent}%"></div>
                    </div>
                </div>

                <!-- Journey Steps -->
                <div class="flex justify-between gap-2 mb-4">
                    ${journeySteps.map(step => {
                        const completed = order.journey[step.key].completed;
                        return `
                            <div class="flex-1">
                                <div class="text-center">
                                    <div class="w-8 h-8 mx-auto rounded-full ${completed ? 'bg-green-500' : 'bg-gray-700'} flex items-center justify-center text-xs font-bold mb-1">
                                        ${completed ? '✓' : step.icon}
                                    </div>
                                    <p class="text-xs">${step.label}</p>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>

                <!-- Order Info -->
                <div class="grid grid-cols-3 gap-4 pt-4 border-t border-gray-700">
                    <div>
                        <p class="text-xs text-gray-400">Budget</p>
                        <p class="font-semibold text-purple-400">Rp ${new Intl.NumberFormat('id-ID').format(order.budget)}</p>
                    </div>
                    <div>
                        <p class="text-xs text-gray-400">Deadline</p>
                        <p class="font-semibold">${new Date(order.deadline).toLocaleDateString('id-ID')}</p>
                    </div>
                    <div>
                        <p class="text-xs text-gray-400">Konten</p>
                        <p class="font-semibold text-sm">${order.contentType}</p>
                    </div>
                </div>
            </div>
        `;
    };

    const getStatusBadge = (status) => {
        const badges = {
            'pending_approval': 'warning',
            'approved': 'success',
            'production': 'pending',
            'completed': 'success'
        };
        return badges[status] || 'info';
    };

    const getStatusLabel = (status) => {
        const labels = {
            'pending_approval': 'Menunggu Approval',
            'approved': 'Disetujui',
            'production': 'Sedang Produksi',
            'completed': 'Selesai'
        };
        return labels[status] || status;
    };

    return { render };
})();

// Global function untuk show details
window.showOrderDetails = (orderId) => {
    console.log('Show details for:', orderId);
    AppRouter.navigate(`/order-details/${orderId}`);
};
