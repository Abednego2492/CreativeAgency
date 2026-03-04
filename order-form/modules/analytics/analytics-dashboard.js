/**
 * ANALYTICS DASHBOARD MODULE
 * ============================================
 * Owner dashboard untuk melihat penjualan dan analytics
 */

const AnalyticsDashboardModule = (() => {
    // Mock analytics data
    const mockAnalytics = {
        totalRevenue: 45500000,
        totalOrders: 23,
        totalInfluencers: 12,
        conversionRate: 8.5,
        monthlyRevenue: [
            { month: 'Jan', revenue: 3200000 },
            { month: 'Feb', revenue: 4100000 },
            { month: 'Mar', revenue: 3800000 },
            { month: 'Apr', revenue: 5200000 },
            { month: 'May', revenue: 4900000 },
            { month: 'Jun', revenue: 6500000 },
            { month: 'Jul', revenue: 7300000 },
            { month: 'Aug', revenue: 10500000 }
        ],
        orders: [
            {
                id: 'ORD-001',
                client: 'PT. Digital Kreatif',
                influencers: 2,
                amount: 2500000,
                status: 'completed',
                date: '2024-08-15'
            },
            {
                id: 'ORD-002',
                client: 'Startup Tech Indonesia',
                influencers: 1,
                amount: 1800000,
                status: 'in_progress',
                date: '2024-08-18'
            },
            {
                id: 'ORD-003',
                client: 'Fashion Brand X',
                influencers: 3,
                amount: 3500000,
                status: 'pending',
                date: '2024-08-20'
            },
            {
                id: 'ORD-004',
                client: 'E-Commerce Marketplace',
                influencers: 4,
                amount: 4200000,
                status: 'completed',
                date: '2024-08-22'
            }
        ],
        topInfluencers: [
            { name: 'Sarah Johnson', orders: 8, revenue: 12500000 },
            { name: 'Budi Santoso', orders: 6, revenue: 9800000 },
            { name: 'Maya Putri', orders: 5, revenue: 7200000 }
        ]
    };

    const render = (route) => {
        const container = document.querySelector('#app');

        container.innerHTML = `
            <div class="min-h-screen bg-black py-8 px-4">
                <div class="max-w-7xl mx-auto">
                    <!-- Header -->
                    <div class="mb-8 flex justify-between items-center">
                        <div>
                            <h1 class="text-4xl font-bold mb-2">Dashboard Penjualan</h1>
                            <p class="text-gray-400">Pantau performa dan analytics pesanan Anda</p>
                        </div>
                        <button onclick="AppRouter.navigate('/order')" class="btn btn-primary">
                            <i class="ph ph-plus"></i> Buat Order Baru
                        </button>
                    </div>

                    <!-- KPI Cards -->
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        <div class="card">
                            <div class="flex justify-between items-start mb-4">
                                <div>
                                    <p class="text-gray-400 text-sm mb-1">Total Revenue</p>
                                    <h3 class="text-3xl font-bold text-purple-400">
                                        Rp ${(mockAnalytics.totalRevenue / 1000000).toFixed(1)}M
                                    </h3>
                                </div>
                                <div class="text-3xl">💰</div>
                            </div>
                            <div class="text-green-400 text-sm">↑ 12% dari bulan lalu</div>
                        </div>

                        <div class="card">
                            <div class="flex justify-between items-start mb-4">
                                <div>
                                    <p class="text-gray-400 text-sm mb-1">Total Orders</p>
                                    <h3 class="text-3xl font-bold">${mockAnalytics.totalOrders}</h3>
                                </div>
                                <div class="text-3xl">📦</div>
                            </div>
                            <div class="text-green-400 text-sm">↑ 8 order baru minggu ini</div>
                        </div>

                        <div class="card">
                            <div class="flex justify-between items-start mb-4">
                                <div>
                                    <p class="text-gray-400 text-sm mb-1">Influencers Aktif</p>
                                    <h3 class="text-3xl font-bold">${mockAnalytics.totalInfluencers}</h3>
                                </div>
                                <div class="text-3xl">⭐</div>
                            </div>
                            <div class="text-blue-400 text-sm">3 influencer baru</div>
                        </div>

                        <div class="card">
                            <div class="flex justify-between items-start mb-4">
                                <div>
                                    <p class="text-gray-400 text-sm mb-1">Conversion Rate</p>
                                    <h3 class="text-3xl font-bold">${mockAnalytics.conversionRate}%</h3>
                                </div>
                                <div class="text-3xl">📈</div>
                            </div>
                            <div class="text-green-400 text-sm">↑ 2.3% dari rata-rata</div>
                        </div>
                    </div>

                    <!-- Charts Section -->
                    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                        <!-- Revenue Chart -->
                        <div class="lg:col-span-2 card">
                            <div class="card-header">
                                <h3 class="font-semibold">Revenue Trend (8 bulan terakhir)</h3>
                            </div>
                            <div class="h-64 flex items-end justify-around gap-4">
                                ${mockAnalytics.monthlyRevenue.map(item => {
                                    const maxRevenue = Math.max(...mockAnalytics.monthlyRevenue.map(m => m.revenue));
                                    const height = (item.revenue / maxRevenue) * 100;
                                    return `
                                        <div class="flex flex-col items-center gap-2 flex-1">
                                            <div class="w-full bg-purple-500/20 rounded-t" style="height: ${height}%"></div>
                                            <div class="text-xs text-gray-400">${item.month}</div>
                                            <div class="text-xs font-semibold">Rp ${(item.revenue / 1000000).toFixed(1)}M</div>
                                        </div>
                                    `;
                                }).join('')}
                            </div>
                        </div>

                        <!-- Top Influencers -->
                        <div class="card">
                            <div class="card-header">
                                <h3 class="font-semibold">Top Influencers</h3>
                            </div>
                            <div class="space-y-4">
                                ${mockAnalytics.topInfluencers.map((inf, idx) => `
                                    <div class="p-3 bg-gray-900 rounded-lg">
                                        <div class="flex items-center justify-between mb-2">
                                            <div class="flex items-center gap-2">
                                                <span class="w-6 h-6 rounded-full bg-purple-500 flex items-center justify-center font-bold text-sm">
                                                    #${idx + 1}
                                                </span>
                                                <span class="font-semibold text-sm">${inf.name}</span>
                                            </div>
                                        </div>
                                        <div class="text-xs text-gray-400">${inf.orders} orders • Rp ${(inf.revenue / 1000000).toFixed(1)}M</div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>

                    <!-- Recent Orders -->
                    <div class="card">
                        <div class="card-header flex justify-between items-center">
                            <h3 class="font-semibold">Pesanan Terbaru</h3>
                            <button onclick="AppRouter.navigate('/orders')" class="text-purple-400 hover:text-purple-300 text-sm">
                                Lihat Semua →
                            </button>
                        </div>

                        <div class="overflow-x-auto">
                            <table>
                                <thead>
                                    <tr class="border-b border-gray-700">
                                        <th class="text-left py-3 px-4">Order ID</th>
                                        <th class="text-left py-3 px-4">Client</th>
                                        <th class="text-left py-3 px-4">Influencers</th>
                                        <th class="text-right py-3 px-4">Amount</th>
                                        <th class="text-left py-3 px-4">Status</th>
                                        <th class="text-left py-3 px-4">Tanggal</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${mockAnalytics.orders.map(order => `
                                        <tr class="hover:bg-gray-900 transition">
                                            <td class="py-3 px-4 font-semibold">${order.id}</td>
                                            <td class="py-3 px-4">${order.client}</td>
                                            <td class="py-3 px-4">${order.influencers}</td>
                                            <td class="py-3 px-4 text-right">Rp ${new Intl.NumberFormat('id-ID').format(order.amount)}</td>
                                            <td class="py-3 px-4">
                                                <span class="badge ${getStatusBadgeClass(order.status)}">${getStatusLabel(order.status)}</span>
                                            </td>
                                            <td class="py-3 px-4 text-gray-400">${order.date}</td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        `;
    };

    const getStatusBadgeClass = (status) => {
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

    return {
        render
    };
})();
