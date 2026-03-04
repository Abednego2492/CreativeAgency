/**
 * ORDER SUCCESS PAGE
 * ============================================
 * Halaman konfirmasi sukses setelah pembayaran
 */

const OrderSuccessPage = (() => {
    const render = (route) => {
        const container = document.querySelector('#app');
        const state = StateStore.getState();
        const order = state.order;
        const payment = state.payment;

        container.innerHTML = `
            <div class="min-h-screen bg-black flex items-center justify-center py-8 px-4">
                <div class="max-w-2xl w-full">
                    <!-- Success Animation -->
                    <div class="text-center mb-8 animate-fadeIn">
                        <div class="inline-block mb-6">
                            <div class="w-24 h-24 rounded-full bg-green-500/20 flex items-center justify-center mx-auto">
                                <i class="ph ph-check text-6xl text-green-400"></i>
                            </div>
                        </div>
                        <h1 class="text-4xl font-bold mb-2">Pesanan Berhasil Dibuat!</h1>
                        <p class="text-gray-400">Terima kasih telah menggunakan layanan kami</p>
                    </div>

                    <!-- Order Confirmation Card -->
                    <div class="card mb-6 border border-green-500/20">
                        <div class="card-header border-b border-gray-700">
                            <h3 class="font-semibold flex items-center gap-2">
                                <i class="ph ph-info"></i>
                                Informasi Pesanan
                            </h3>
                        </div>

                        <div class="grid grid-cols-2 gap-4 mb-6">
                            <div>
                                <p class="text-gray-400 text-sm mb-1">Order ID</p>
                                <p class="font-bold text-lg">${payment?.transactionId || 'TRX-' + Date.now()}</p>
                            </div>
                            <div>
                                <p class="text-gray-400 text-sm mb-1">Tanggal Pesanan</p>
                                <p class="font-bold text-lg">${new Date().toLocaleDateString('id-ID')}</p>
                            </div>
                            <div>
                                <p class="text-gray-400 text-sm mb-1">Status</p>
                                <p class="font-bold text-lg">
                                    <span class="badge success">Pembayaran Sukses</span>
                                </p>
                            </div>
                            <div>
                                <p class="text-gray-400 text-sm mb-1">Total Pembayaran</p>
                                <p class="font-bold text-lg text-purple-400">
                                    Rp ${new Intl.NumberFormat('id-ID').format(order?.totalBudget || 0)}
                                </p>
                            </div>
                        </div>
                    </div>

                    <!-- Order Details -->
                    <div class="card mb-6">
                        <div class="card-header border-b border-gray-700">
                            <h3 class="font-semibold">Detail Pesanan</h3>
                        </div>

                        <div class="space-y-4">
                            <div>
                                <p class="text-gray-400 text-sm mb-2">Tipe Konten</p>
                                <p class="flex flex-wrap gap-2">
                                    ${(order?.contentTypes || []).map(type => `
                                        <span class="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm">
                                            ${type}
                                        </span>
                                    `).join('')}
                                </p>
                            </div>

                            <div>
                                <p class="text-gray-400 text-sm mb-2">Platform</p>
                                <p class="flex flex-wrap gap-2">
                                    ${(order?.platforms || []).map(plat => `
                                        <span class="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm">
                                            ${plat}
                                        </span>
                                    `).join('')}
                                </p>
                            </div>

                            <div>
                                <p class="text-gray-400 text-sm mb-2">Deskripsi</p>
                                <p class="text-gray-300">${order?.description || 'Tidak ada deskripsi'}</p>
                            </div>

                            <div class="grid grid-cols-2 gap-4">
                                <div>
                                    <p class="text-gray-400 text-sm mb-1">Mulai</p>
                                    <p class="font-semibold">${order?.startDate || '-'}</p>
                                </div>
                                <div>
                                    <p class="text-gray-400 text-sm mb-1">Selesai</p>
                                    <p class="font-semibold">${order?.endDate || '-'}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Influencers Summary -->
                    ${state.cart?.influencers?.length > 0 ? `
                        <div class="card mb-6">
                            <div class="card-header border-b border-gray-700">
                                <h3 class="font-semibold">Influencer Terpilih (${state.cart?.influencers?.length})</h3>
                            </div>

                            <div class="space-y-3">
                                ${state.cart?.influencers?.map((inf, idx) => `
                                    <div class="flex items-center justify-between p-3 bg-gray-900 rounded-lg">
                                        <div>
                                            <p class="font-semibold">${inf.name}</p>
                                            <p class="text-sm text-gray-400">${inf.niche} • ${inf.followers}</p>
                                        </div>
                                        <p class="font-bold text-purple-400">Rp ${new Intl.NumberFormat('id-ID').format(inf.rate)}</p>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    ` : ''}

                    <!-- Next Steps -->
                    <div class="card bg-purple-500/10 border border-purple-500/20 mb-6">
                        <div class="flex items-start gap-4">
                            <i class="ph ph-timer text-2xl text-purple-400 flex-shrink-0"></i>
                            <div>
                                <h4 class="font-semibold mb-2">Apa yang Selanjutnya?</h4>
                                <ol class="space-y-2 text-sm text-gray-300">
                                    <li>1. Kami akan menghubungi influencer yang dipilih</li>
                                    <li>2. Negosiasi konten dan jadwal posting</li>
                                    <li>3. Influencer membuat konten sesuai brief</li>
                                    <li>4. Review dan approval sebelum posting</li>
                                    <li>5. Konten live di semua platform yang dipilih</li>
                                </ol>
                            </div>
                        </div>
                    </div>

                    <!-- Actions -->
                    <div class="flex flex-col sm:flex-row gap-4">
                        <button onclick="AppRouter.navigate('/dashboard')" class="flex-1 btn btn-primary">
                            <i class="ph ph-arrow-left"></i> Kembali ke Dashboard
                        </button>
                        <button onclick="AppRouter.navigate('/order')" class="flex-1 btn btn-secondary">
                            <i class="ph ph-plus"></i> Buat Pesanan Baru
                        </button>
                    </div>

                    <!-- Support Contact -->
                    <div class="mt-8 text-center text-gray-400 text-sm">
                        <p>Punya pertanyaan? Hubungi tim support kami</p>
                        <p class="font-semibold text-gray-300 mt-1">📧 support@orderinfluencer.com • 📞 +62-800-1234-5678</p>
                    </div>
                </div>
            </div>
        `;
    };

    return { render };
})();
