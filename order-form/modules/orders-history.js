/**
 * ORDERS HISTORY MODULE
 * ============================================
 * Halaman untuk melihat riwayat pesanan
 */

const OrdersHistoryModule = (() => {
    // Mock orders data
    const mockOrders = [
        {
            id: 'ORD-001',
            client: 'PT. Digital Kreatif',
            influencers: ['Sarah Johnson', 'Budi Santoso'],
            contentTypes: ['reels', 'tiktok'],
            platforms: ['instagram', 'tiktok'],
            amount: 2500000,
            status: 'completed',
            date: '2024-08-15',
            dueDate: '2024-08-25'
        },
        {
            id: 'ORD-002',
            client: 'Startup Tech Indonesia',
            influencers: ['Maya Putri'],
            contentTypes: ['youtube'],
            platforms: ['youtube'],
            amount: 1800000,
            status: 'in_progress',
            date: '2024-08-18',
            dueDate: '2024-08-28'
        },
        {
            id: 'ORD-003',
            client: 'Fashion Brand X',
            influencers: ['Sarah Johnson', 'Eka Firmansyah', 'Rido Nofrian'],
            contentTypes: ['post', 'carousel'],
            platforms: ['instagram', 'facebook'],
            amount: 3500000,
            status: 'pending',
            date: '2024-08-20',
            dueDate: '2024-08-30'
        },
        {
            id: 'ORD-004',
            client: 'E-Commerce Marketplace',
            influencers: ['Sarah Johnson', 'Budi Santoso', 'Maya Putri', 'Eka Firmansyah'],
            contentTypes: ['reels', 'post', 'story'],
            platforms: ['instagram', 'tiktok', 'facebook'],
            amount: 4200000,
            status: 'completed',
            date: '2024-08-22',
            dueDate: '2024-09-01'
        },
        {
            id: 'ORD-005',
            client: 'Beauty & Cosmetics Co',
            influencers: ['Maya Putri', 'Rido Nofrian'],
            contentTypes: ['reels'],
            platforms: ['instagram', 'tiktok'],
            amount: 1950000,
            status: 'completed',
            date: '2024-08-12',
            dueDate: '2024-08-22'
        }
    ];

    const render = (route) => {
        const container = document.querySelector('#app');

        container.innerHTML = `
            <div class="min-h-screen bg-black py-8 px-4">
                <div class="max-w-7xl mx-auto">
                    <!-- Header -->
                    <div class="mb-8 flex justify-between items-center">
                        <div>
                            <h1 class="text-4xl font-bold mb-2">Riwayat Pesanan</h1>
                            <p class="text-gray-400">Kelola semua pesanan Anda</p>
                        </div>
                        <button onclick="AppRouter.navigate('/order')" class="btn btn-primary">
                            <i class="ph ph-plus"></i> Pesanan Baru
                        </button>
                    </div>

                    <!-- Filter Section -->
                    <div class="mb-6 flex flex-wrap gap-2">
                        <button class="btn btn-secondary active" onclick="filterOrders('all')">
                            <i class="ph ph-list"></i> Semua (${mockOrders.length})
                        </button>
                        <button class="btn btn-secondary" onclick="filterOrders('completed')">
                            <i class="ph ph-check-circle"></i> Selesai (${mockOrders.filter(o => o.status === 'completed').length})
                        </button>
                        <button class="btn btn-secondary" onclick="filterOrders('in_progress')">
                            <i class="ph ph-hourglass"></i> Proses (${mockOrders.filter(o => o.status === 'in_progress').length})
                        </button>
                        <button class="btn btn-secondary" onclick="filterOrders('pending')">
                            <i class="ph ph-clock"></i> Menunggu (${mockOrders.filter(o => o.status === 'pending').length})
                        </button>
                    </div>

                    <!-- Orders Grid -->
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6" id="orders-grid">
                        ${renderOrderCards(mockOrders, 'all')}
                    </div>
                </div>
            </div>
        `;

        window.filterOrders = (status) => {
            const grid = document.querySelector('#orders-grid');
            grid.innerHTML = renderOrderCards(mockOrders, status);
            
            // Update button states
            document.querySelectorAll('[onclick^="filterOrders"]').forEach(btn => {
                btn.classList.remove('active');
            });
            event.target.closest('button').classList.add('active');
        };

        window.viewOrderDetails = (orderId) => {
            const order = mockOrders.find(o => o.id === orderId);
            if (order) {
                showOrderDetailsModal(order);
            }
        };
    };

    const renderOrderCards = (orders, statusFilter) => {
        const filtered = statusFilter === 'all' ? orders : orders.filter(o => o.status === statusFilter);
        
        return filtered.map(order => `
            <div class="card hover:border-purple-500/50 transition cursor-pointer" onclick="viewOrderDetails('${order.id}')">
                <div class="flex justify-between items-start mb-4">
                    <div>
                        <h3 class="font-bold text-lg">${order.id}</h3>
                        <p class="text-gray-400 text-sm">${order.client}</p>
                    </div>
                    <span class="badge ${getStatusClass(order.status)}">${getStatusLabel(order.status)}</span>
                </div>

                <div class="mb-4 space-y-2">
                    <div class="flex items-center gap-2">
                        <i class="ph ph-users text-purple-400"></i>
                        <span class="text-sm">${order.influencers.length} Influencer</span>
                    </div>
                    <div class="flex items-center gap-2">
                        <i class="ph ph-images text-blue-400"></i>
                        <span class="text-sm">${order.contentTypes.join(', ')}</span>
                    </div>
                    <div class="flex items-center gap-2">
                        <i class="ph ph-share-network text-green-400"></i>
                        <span class="text-sm">${order.platforms.join(', ')}</span>
                    </div>
                </div>

                <div class="border-t border-gray-700 pt-4 flex justify-between items-center">
                    <div>
                        <p class="text-gray-400 text-xs mb-1">Jumlah</p>
                        <p class="font-bold text-purple-400">Rp ${new Intl.NumberFormat('id-ID').format(order.amount)}</p>
                    </div>
                    <div class="text-right">
                        <p class="text-gray-400 text-xs mb-1">Deadline</p>
                        <p class="font-semibold">${new Date(order.dueDate).toLocaleDateString('id-ID')}</p>
                    </div>
                </div>
            </div>
        `).join('');
    };

    const getStatusClass = (status) => {
        const classes = {
            'completed': 'success',
            'in_progress': 'pending',
            'pending': 'warning'
        };
        return classes[status] || 'info';
    };

    const getStatusLabel = (status) => {
        const labels = {
            'completed': 'Selesai',
            'in_progress': 'Proses',
            'pending': 'Menunggu'
        };
        return labels[status] || status;
    };

    const showOrderDetailsModal = (order) => {
        const modal = document.querySelector('#modal-container');
        modal.innerHTML = `
            <div class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div class="card max-w-2xl w-full max-h-96 overflow-y-auto">
                    <div class="flex justify-between items-start mb-6">
                        <div>
                            <h3 class="text-2xl font-bold">${order.id}</h3>
                            <p class="text-gray-400">${order.client}</p>
                        </div>
                        <button onclick="document.querySelector('#modal-container').innerHTML = ''" class="text-gray-400">
                            <i class="ph ph-x text-2xl"></i>
                        </button>
                    </div>

                    <div class="grid grid-cols-2 gap-4 mb-6">
                        <div>
                            <p class="text-gray-400 text-sm mb-1">Status</p>
                            <p class="font-semibold"><span class="badge ${getStatusClass(order.status)}">${getStatusLabel(order.status)}</span></p>
                        </div>
                        <div>
                            <p class="text-gray-400 text-sm mb-1">Total Pembayaran</p>
                            <p class="font-bold text-purple-400">Rp ${new Intl.NumberFormat('id-ID').format(order.amount)}</p>
                        </div>
                        <div>
                            <p class="text-gray-400 text-sm mb-1">Tanggal Pesanan</p>
                            <p class="font-semibold">${new Date(order.date).toLocaleDateString('id-ID')}</p>
                        </div>
                        <div>
                            <p class="text-gray-400 text-sm mb-1">Deadline</p>
                            <p class="font-semibold">${new Date(order.dueDate).toLocaleDateString('id-ID')}</p>
                        </div>
                    </div>

                    <div class="border-t border-gray-700 pt-4">
                        <h4 class="font-semibold mb-3">Influencer Terpilih</h4>
                        <div class="space-y-2">
                            ${order.influencers.map(inf => `
                                <div class="p-2 bg-gray-900 rounded">
                                    <i class="ph ph-star text-yellow-400"></i> ${inf}
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <div class="mt-6 flex gap-4">
                        <button onclick="AppRouter.navigate('/dashboard')" class="flex-1 btn btn-secondary">Tutup</button>
                        <button onclick="AppRouter.navigate('/order')" class="flex-1 btn btn-primary">Buat Pesanan Baru</button>
                    </div>
                </div>
            </div>
        `;
        modal.style.display = 'block';
    };

    return { render };
})();
