/**
 * PRICING & CART MODULE
 * ============================================
 * Handles pricing calculation dan cart management
 */

const PricingCartModule = (() => {
    const render = (route) => {
        const container = document.querySelector('#app');
        const order = StateStore.getState('order');
        const influencers = order.influencers || [];
        const cart = StateStore.getState('cart');

        container.innerHTML = `
            <div class="min-h-screen bg-black py-8 px-4">
                <div class="max-w-6xl mx-auto">
                    <!-- Header -->
                    <div class="mb-8">
                        <button onclick="AppRouter.goBack()" class="mb-4 flex items-center gap-2 text-gray-400 hover:text-purple-400">
                            <i class="ph ph-arrow-left"></i> Kembali
                        </button>
                        <h1 class="text-4xl font-bold mb-2">Review & Pricing</h1>
                        <p class="text-gray-400">Verifikasi pesanan dan biaya sebelum melanjutkan ke pembayaran</p>
                    </div>

                    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <!-- Order Details -->
                        <div class="lg:col-span-2 space-y-6">
                            <!-- Order Info -->
                            <div class="card">
                                <div class="card-header">
                                    <h3 class="font-semibold">Detail Pesanan</h3>
                                </div>
                                <div class="space-y-4">
                                    <div class="flex justify-between">
                                        <span class="text-gray-400">Tipe Konten:</span>
                                        <span class="font-semibold capitalize">${order.content.type}</span>
                                    </div>
                                    <div class="flex justify-between">
                                        <span class="text-gray-400">Platform:</span>
                                        <span class="font-semibold">${order.content.platforms.join(', ')}</span>
                                    </div>
                                    <div class="border-t border-gray-700 pt-4 mt-4">
                                        <p class="text-gray-400 text-sm mb-2">Deskripsi:</p>
                                        <p class="text-sm">${order.content.description}</p>
                                    </div>
                                    <div class="border-t border-gray-700 pt-4">
                                        <div class="flex justify-between mb-2">
                                            <span class="text-gray-400">Periode:</span>
                                            <span class="font-semibold">${order.timeline.startDate} sampai ${order.timeline.endDate}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Influencer Details -->
                            <div class="card">
                                <div class="card-header">
                                    <h3 class="font-semibold">Influencer Terpilih (${influencers.length})</h3>
                                </div>
                                <div class="space-y-4">
                                    ${influencers.map((influencer, idx) => `
                                        <div class="p-4 bg-gray-900 rounded-lg">
                                            <div class="flex justify-between items-start mb-3">
                                                <div>
                                                    <h4 class="font-semibold">${influencer.name}</h4>
                                                    <p class="text-sm text-gray-400">${influencer.niche}</p>
                                                </div>
                                                <div class="text-right">
                                                    <div class="text-gray-400 text-sm">Rate</div>
                                                    <div class="font-bold text-purple-400">
                                                        ${new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(influencer.rate)}
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="flex gap-2 flex-wrap">
                                                <span class="badge success">${influencer.followers}K Followers</span>
                                                <span class="badge success">${influencer.engagement}% Engagement</span>
                                                <span class="badge success">⭐ ${influencer.reviews}</span>
                                            </div>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>

                            <!-- Add-ons -->
                            <div class="card">
                                <div class="card-header">
                                    <h3 class="font-semibold">Layanan Tambahan</h3>
                                </div>
                                ${cart.influencerAddOns && cart.influencerAddOns.length > 0 ?
                                    `<div class="space-y-3">
                                        ${cart.influencerAddOns.map(addon => `
                                            <div class="flex justify-between p-3 bg-gray-900 rounded">
                                                <span class="font-semibold">${addon.name}</span>
                                                <span class="text-purple-400">${new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(addon.price)}</span>
                                            </div>
                                        `).join('')}
                                    </div>` :
                                    '<p class="text-gray-400 text-sm">Tidak ada layanan tambahan</p>'
                                }
                            </div>
                        </div>

                        <!-- Pricing Summary -->
                        <div class="lg:col-span-1">
                            <div class="card sticky top-8">
                                <div class="card-header">
                                    <h3 class="font-semibold">Ringkasan Biaya</h3>
                                </div>

                                <div class="space-y-4 mb-6">
                                    <div class="flex justify-between">
                                        <span class="text-gray-400">Influencer (${influencers.length}):</span>
                                        <span>${new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(cart.influencerCost || 0)}</span>
                                    </div>

                                    ${cart.influencerAddOns && cart.influencerAddOns.length > 0 ?
                                        `<div class="flex justify-between">
                                            <span class="text-gray-400">Add-ons (${cart.influencerAddOns.length}):</span>
                                            <span>${new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(cart.addOnsCost || 0)}</span>
                                        </div>` : ''
                                    }

                                    <div class="border-t border-gray-700 pt-4">
                                        <div class="flex justify-between">
                                            <span class="text-gray-400">Platform Fee (10%):</span>
                                            <span>${new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format((cart.total || 0) * 0.1)}</span>
                                        </div>
                                    </div>

                                    <div class="border-t border-gray-700 pt-4">
                                        <div class="flex justify-between text-lg font-bold">
                                            <span>Total:</span>
                                            <span class="text-purple-400">
                                                ${new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format((cart.total || 0) * 1.1)}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <!-- Budget Comparison -->
                                <div class="p-4 bg-gray-900 rounded-lg mb-6">
                                    <div class="text-sm text-gray-400 mb-2">Budget Awal:</div>
                                    <div class="text-lg font-bold mb-4">
                                        ${new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(order.budget)}
                                    </div>
                                    <div class="text-sm text-gray-400 mb-2">Total Biaya:</div>
                                    <div class="text-lg font-bold text-purple-400">
                                        ${new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format((cart.total || 0) * 1.1)}
                                    </div>
                                    <div class="text-sm text-gray-400 mt-4 pt-4 border-t border-gray-700">
                                        Sisa Budget:
                                        <span class="font-bold ${order.budget >= (cart.total || 0) * 1.1 ? 'text-green-400' : 'text-red-400'}">
                                            ${new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(order.budget - ((cart.total || 0) * 1.1))}
                                        </span>
                                    </div>
                                </div>

                                <div class="flex flex-col gap-3">
                                    <button onclick="AppRouter.navigate('/influencer-selector')" class="btn btn-secondary">
                                        <i class="ph ph-pencil"></i> Edit
                                    </button>
                                    <button onclick="PricingCartModule.proceedToPayment()" class="btn btn-primary">
                                        <i class="ph ph-credit-card"></i> Lanjut ke Pembayaran
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    };

    const proceedToPayment = () => {
        const order = StateStore.getState('order');
        const cart = StateStore.getState('cart');

        if (!order.influencers || order.influencers.length === 0) {
            showToast('Pilih minimal satu influencer', 'error');
            return;
        }

        AppRouter.navigate('/payment');
    };

    return {
        render,
        proceedToPayment
    };
})();
