/**
 * INFLUENCER SELECTOR MODULE
 * ============================================
 * Handles influencer selection dan additional add-ons
 */

const InfluencerSelectorModule = (() => {
    // Mock data influencers
    const mockInfluencers = [
        {
            id: 1,
            name: 'Sarah Johnson',
            niche: 'Fashion & Lifestyle',
            followers: 350000,
            engagement: 4.8,
            platforms: ['instagram', 'tiktok'],
            rate: 2500000,
            bio: 'Fashion enthusiast & lifestyle content creator',
            avatar: 'SJ',
            availability: true,
            reviews: 4.9
        },
        {
            id: 2,
            name: 'Budi Santoso',
            niche: 'Technology & Gaming',
            followers: 520000,
            engagement: 5.2,
            platforms: ['youtube', 'tiktok', 'instagram'],
            rate: 4000000,
            bio: 'Tech reviewer & gaming enthusiast',
            avatar: 'BS',
            availability: true,
            reviews: 4.7
        },
        {
            id: 3,
            name: 'Maya Putri',
            niche: 'Beauty & Wellness',
            followers: 280000,
            engagement: 6.1,
            platforms: ['instagram', 'youtube'],
            rate: 3500000,
            bio: 'Beauty expert & wellness coach',
            avatar: 'MP',
            availability: false,
            reviews: 4.8
        },
        {
            id: 4,
            name: 'Rido Nofrian',
            niche: 'Travel & Adventure',
            followers: 420000,
            engagement: 5.5,
            platforms: ['instagram', 'tiktok', 'youtube'],
            rate: 3800000,
            bio: 'Adventure seeker & travel content creator',
            avatar: 'RN',
            availability: true,
            reviews: 4.9
        },
        {
            id: 5,
            name: 'Eka Firmansyah',
            niche: 'Food & Culinary',
            followers: 180000,
            engagement: 7.2,
            platforms: ['instagram', 'tiktok'],
            rate: 2800000,
            bio: 'Food blogger & culinary expert',
            avatar: 'EF',
            availability: true,
            reviews: 4.8
        }
    ];

    const addOns = [
        { id: 'script', name: 'Script Writing', price: 500000, description: 'Professional script untuk konten Anda' },
        { id: 'editing', name: 'Video Editing', price: 800000, description: 'Editing profesional dengan effects' },
        { id: 'reels', name: 'Multiple Reels (3x)', price: 1500000, description: 'Konten reel tambahan hingga 3x' },
        { id: 'analytics', name: 'Analytics Report', price: 300000, description: 'Laporan performa konten detail' },
        { id: 'revisions', name: 'Unlimited Revisions', price: 1000000, description: 'Revisi konten tanpa batas' }
    ];

    const render = (route) => {
        const container = document.querySelector('#app');
        const order = StateStore.getState('order');
        const selectedInfluencers = StateStore.getState('order.influencers') || [];
        const selectedAddOns = StateStore.getState('cart.influencerAddOns') || [];

        container.innerHTML = `
            <div class="min-h-screen bg-black py-8 px-4">
                <div class="max-w-6xl mx-auto">
                    <!-- Header -->
                    <div class="mb-8">
                        <button onclick="AppRouter.goBack()" class="mb-4 flex items-center gap-2 text-gray-400 hover:text-purple-400">
                            <i class="ph ph-arrow-left"></i> Kembali
                        </button>
                        <h1 class="text-4xl font-bold mb-2">Pilih Influencer</h1>
                        <p class="text-gray-400">Budget Anda: ${new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(order.budget)}</p>
                    </div>

                    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <!-- Influencer List -->
                        <div class="lg:col-span-2">
                            <div id="influencerList" class="space-y-4">
                                ${renderInfluencerCards(selectedInfluencers, order.budget)}
                            </div>
                        </div>

                        <!-- Summary Sidebar -->
                        <div class="lg:col-span-1">
                            <div class="card sticky top-8">
                                <div class="card-header">
                                    <h3 class="font-semibold">Ringkasan Pilihan</h3>
                                </div>

                                <!-- Selected Influencers -->
                                <div class="mb-4">
                                    <h4 class="font-semibold text-sm mb-3">Influencer Terpilih (${selectedInfluencers.length})</h4>
                                    <div id="selectedList" class="space-y-2 max-h-64 overflow-y-auto">
                                        ${selectedInfluencers.length === 0 ? 
                                            '<p class="text-gray-400 text-sm">Tidak ada influencer terpilih</p>' :
                                            selectedInfluencers.map(inf => `
                                                <div class="flex justify-between items-center p-2 bg-gray-900 rounded">
                                                    <span class="font-semibold text-sm">${inf.name}</span>
                                                    <button onclick="InfluencerSelectorModule.removeInfluencer(${inf.id})" 
                                                        class="text-red-400 hover:text-red-500 text-sm">
                                                        <i class="ph ph-x"></i>
                                                    </button>
                                                </div>
                                            `).join('')
                                        }
                                    </div>
                                </div>

                                <!-- Cost Breakdown -->
                                <div class="p-3 bg-gray-900 rounded-lg mb-4 text-sm">
                                    <div class="flex justify-between mb-2">
                                        <span class="text-gray-400">Influencer:</span>
                                        <span id="influencerCost" class="font-semibold">Rp 0</span>
                                    </div>
                                    <div class="flex justify-between border-t border-gray-700 pt-2">
                                        <span class="font-semibold">Total:</span>
                                        <span id="totalCost" class="font-bold text-purple-400">Rp 0</span>
                                    </div>
                                </div>

                                <!-- Budget Status -->
                                <div id="budgetStatus" class="p-3 bg-yellow-900/20 border border-yellow-600/30 rounded mb-4 text-sm">
                                    <span class="text-yellow-300">Remaining budget available</span>
                                </div>

                                <!-- Action Buttons -->
                                <div class="flex gap-2">
                                    <button onclick="AppRouter.navigate('/order')" class="btn btn-secondary flex-1">Ubah Order</button>
                                    <button onclick="InfluencerSelectorModule.nextStep()" class="btn btn-primary flex-1">Lanjut</button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Add-ons Section -->
                    <div class="mt-12 card">
                        <div class="card-header">
                            <h3 class="text-lg font-semibold">Tambahkan Layanan Tambahan</h3>
                        </div>
                        <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
                            ${addOns.map(addon => `
                                <label class="cursor-pointer">
                                    <input type="checkbox" value="${addon.id}" 
                                        ${selectedAddOns.includes(addon.id) ? 'checked' : ''}
                                        onchange="InfluencerSelectorModule.toggleAddOn('${addon.id}', ${addon.price})"
                                        class="hidden">
                                    <div class="p-4 border border-gray-600 rounded-lg hover:border-purple-500 transition text-center ${
                                        selectedAddOns.includes(addon.id) ? 'border-purple-500 bg-purple-500/10' : ''
                                    }">
                                        <div class="font-semibold text-sm mb-1">${addon.name}</div>
                                        <div class="text-xs text-gray-400 mb-2">${addon.description}</div>
                                        <div class="text-purple-400 font-bold">${new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(addon.price)}</div>
                                    </div>
                                </label>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>

            <style>
                .influencer-selected {
                    border-color: #a78bfa;
                    background-color: rgba(167, 139, 250, 0.05);
                }
            </style>
        `;

        updateSummary();
        setupEventListeners();
    };

    const renderInfluencerCards = (selectedInfluencers, budget) => {
        return mockInfluencers.map(influencer => {
            const isSelected = selectedInfluencers.find(i => i.id === influencer.id);
            const isAffordable = influencer.rate <= budget;

            return `
                <div class="card cursor-pointer transition ${isSelected ? 'influencer-selected' : ''} 
                    ${!influencer.availability ? 'opacity-50 pointer-events-none' : ''}"
                    onclick="InfluencerSelectorModule.toggleInfluencer(${influencer.id})">
                    
                    <div class="flex items-start gap-4">
                        <div class="influencer-avatar flex-shrink-0">${influencer.avatar}</div>
                        
                        <div class="flex-1">
                            <div class="flex justify-between items-start mb-2">
                                <div>
                                    <h4 class="font-semibold text-lg">${influencer.name}</h4>
                                    <p class="text-gray-400 text-sm">${influencer.niche}</p>
                                </div>
                                <input type="checkbox" ${isSelected ? 'checked' : ''} class="w-5 h-5 cursor-pointer">
                            </div>

                            <p class="text-sm text-gray-300 mb-3">${influencer.bio}</p>

                            <div class="grid grid-cols-4 gap-4 mb-4 text-sm">
                                <div>
                                    <div class="text-gray-400">Followers</div>
                                    <div class="font-semibold">${(influencer.followers / 1000).toFixed(0)}K</div>
                                </div>
                                <div>
                                    <div class="text-gray-400">Engagement</div>
                                    <div class="font-semibold">${influencer.engagement.toFixed(1)}%</div>
                                </div>
                                <div>
                                    <div class="text-gray-400">Rating</div>
                                    <div class="font-semibold">⭐ ${influencer.reviews}</div>
                                </div>
                                <div>
                                    <div class="text-gray-400">Status</div>
                                    <div class="font-semibold ${influencer.availability ? 'text-green-400' : 'text-red-400'}">
                                        ${influencer.availability ? 'Tersedia' : 'Penuh'}
                                    </div>
                                </div>
                            </div>

                            <div class="flex items-center justify-between">
                                <div class="flex gap-2">
                                    ${influencer.platforms.map(p => {
                                        const icons = { instagram: '📷', tiktok: '🎵', youtube: '📹', twitter: '𝕏' };
                                        return `<span title="${p}">${icons[p] || p}</span>`;
                                    }).join('')}
                                </div>
                                <div class="text-right">
                                    <div class="text-gray-400 text-sm">Rate per konten</div>
                                    <div class="text-xl font-bold text-purple-400">
                                        ${new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(influencer.rate)}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    };

    const toggleInfluencer = (influencerId) => {
        const influencer = mockInfluencers.find(i => i.id === influencerId);
        const selected = StateStore.getState('order.influencers');
        const isSelected = selected.find(i => i.id === influencerId);

        let updated;
        if (isSelected) {
            updated = selected.filter(i => i.id !== influencerId);
        } else {
            updated = [...selected, influencer];
        }

        StateStore.setState('order.influencers', updated);
        updateSummary();
    };

    const removeInfluencer = (influencerId) => {
        const selected = StateStore.getState('order.influencers');
        const updated = selected.filter(i => i.id !== influencerId);
        StateStore.setState('order.influencers', updated);
        updateSummary();
    };

    const toggleAddOn = (addonId, price) => {
        const selected = StateStore.getState('cart.influencerAddOns') || [];
        const updated = selected.includes(addonId) ?
            selected.filter(id => id !== addonId) :
            [...selected, addonId];
        
        StateStore.setState('cart.influencerAddOns', updated);
        updateSummary();
    };

    const updateSummary = () => {
        const influencers = StateStore.getState('order.influencers');
        const order = StateStore.getState('order');
        const addOns = StateStore.getState('cart.influencerAddOns') || [];

        let influencerCost = 0;
        influencers.forEach(inf => {
            influencerCost += inf.rate || 0;
        });

        let addOnsCost = 0;
        addOns.forEach(addonId => {
            const addon = addOns.find(a => a.id === addonId);
            if (addon) addOnsCost += addon.price;
        });

        // Update display
        const influencerCostEl = document.getElementById('influencerCost');
        const totalCostEl = document.getElementById('totalCost');
        const budgetStatusEl = document.getElementById('budgetStatus');

        if (influencerCostEl) {
            influencerCostEl.textContent = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(influencerCost);
        }

        const total = influencerCost + addOnsCost;
        if (totalCostEl) {
            totalCostEl.textContent = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(total);
        }

        // Budget status
        const remaining = order.budget - total;
        if (budgetStatusEl) {
            if (remaining < 0) {
                budgetStatusEl.className = 'p-3 bg-red-900/20 border border-red-600/30 rounded mb-4 text-sm';
                budgetStatusEl.innerHTML = `<span class="text-red-300">Exceeding budget by ${new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(Math.abs(remaining))}</span>`;
            } else {
                budgetStatusEl.className = 'p-3 bg-green-900/20 border border-green-600/30 rounded mb-4 text-sm';
                budgetStatusEl.innerHTML = `<span class="text-green-300">Remaining: ${new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(remaining)}</span>`;
            }
        }

        // Update state
        StateStore.updateState('cart', {
            influencerCost,
            addOnsCost,
            total
        });
    };

    const nextStep = () => {
        const influencers = StateStore.getState('order.influencers');
        
        if (influencers.length === 0) {
            showToast('Pilih minimal satu influencer', 'error');
            return;
        }

        AppRouter.navigate('/pricing-cart');
    };

    const setupEventListeners = () => {
        // Auto update summary
        setInterval(updateSummary, 500);
    };

    return {
        render,
        toggleInfluencer,
        removeInfluencer,
        toggleAddOn,
        nextStep
    };
})();
