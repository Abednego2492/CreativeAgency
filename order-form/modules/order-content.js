/**
 * ORDER CONTENT MODULE (Customer Version)
 * ============================================
 * Component untuk customer order content dengan preview
 */

const OrderContentModule = (() => {
    // Mock content catalog
    const contentCatalog = [
        {
            id: 'content-reels',
            name: 'Instagram Reels',
            description: '15-30 detik short-form video',
            price: 500000,
            duration: '15-30s',
            platforms: ['instagram', 'tiktok'],
            previewUrl: 'https://via.placeholder.com/400x600/6D28D9/ffffff?text=Instagram+Reels',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-library/sample/ForBiggerBlazes.mp4'
        },
        {
            id: 'content-tiktok',
            name: 'TikTok Video',
            description: 'Trending TikTok dengan music & effects',
            price: 450000,
            duration: '15-60s',
            platforms: ['tiktok'],
            previewUrl: 'https://via.placeholder.com/400x600/EC4899/ffffff?text=TikTok+Video',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-library/sample/ElephantsDream.mp4'
        },
        {
            id: 'content-post',
            name: 'Instagram Post',
            description: 'Static image dengan caption engaging',
            price: 300000,
            duration: 'Static',
            platforms: ['instagram', 'facebook'],
            previewUrl: 'https://via.placeholder.com/400x400/F59E0B/ffffff?text=Instagram+Post',
            videoUrl: null
        },
        {
            id: 'content-youtube',
            name: 'YouTube Video',
            description: 'Dedicated YouTube video (5-10 menit)',
            price: 1200000,
            duration: '5-10m',
            platforms: ['youtube'],
            previewUrl: 'https://via.placeholder.com/400x300/10B981/ffffff?text=YouTube+Video',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-library/sample/BigBuckBunny.mp4'
        },
        {
            id: 'content-story',
            name: 'Instagram Story',
            description: 'Rangkaian story untuk engagement',
            price: 250000,
            duration: '15s per story',
            platforms: ['instagram'],
            previewUrl: 'https://via.placeholder.com/400x600/8B5CF6/ffffff?text=Story+Series',
            videoUrl: null
        },
        {
            id: 'content-carousel',
            name: 'Carousel Post',
            description: 'Multiple slide post dengan storytelling',
            price: 400000,
            duration: '3-5 slides',
            platforms: ['instagram', 'facebook'],
            previewUrl: 'https://via.placeholder.com/400x400/3B82F6/ffffff?text=Carousel+Post',
            videoUrl: null
        }
    ];

    // Mock influencers untuk quick selection
    const mockInfluencers = [
        { id: 'inf-1', name: 'Sarah Johnson', followers: '2.5M', engagement: '8.5%' },
        { id: 'inf-2', name: 'Budi Santoso', followers: '1.8M', engagement: '7.2%' },
        { id: 'inf-3', name: 'Maya Putri', followers: '1.2M', engagement: '9.1%' },
        { id: 'inf-4', name: 'Rido Nofrian', followers: '950K', engagement: '6.8%' },
        { id: 'inf-5', name: 'Eka Firmansyah', followers: '750K', engagement: '7.5%' }
    ];

    const render = (route) => {
        const container = document.querySelector('#app');

        container.innerHTML = `
            <div class="min-h-screen bg-black py-8 px-4">
                <div class="max-w-7xl mx-auto">
                    <!-- Header -->
                    <div class="mb-8">
                        <button onclick="AppRouter.goBack()" class="text-gray-400 hover:text-white mb-4 flex items-center gap-2">
                            <i class="ph ph-arrow-left"></i> Kembali
                        </button>
                        <h1 class="text-4xl font-bold mb-2">Pesan Content</h1>
                        <p class="text-gray-400">Pilih jenis content yang Anda butuhkan</p>
                    </div>

                    <!-- Content Catalog -->
                    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                        <!-- Content Selection (Left) -->
                        <div class="lg:col-span-2">
                            <div class="mb-6">
                                <h2 class="text-xl font-bold mb-4">Pilih Jenis Content</h2>
                                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    ${contentCatalog.map(content => `
                                        <div class="p-4 bg-gray-900 border-2 border-gray-800 rounded-lg cursor-pointer hover:border-purple-500 transition" onclick="selectContent('${content.id}')">
                                            <div class="aspect-square mb-3 bg-gray-800 rounded-lg overflow-hidden">
                                                <img src="${content.previewUrl}" alt="${content.name}" class="w-full h-full object-cover">
                                            </div>
                                            <h3 class="font-bold text-sm mb-1">${content.name}</h3>
                                            <p class="text-xs text-gray-400 mb-3">${content.description}</p>
                                            <div class="flex justify-between items-center">
                                                <span class="text-purple-400 font-bold">Rp ${new Intl.NumberFormat('id-ID').format(content.price)}</span>
                                                <span class="text-xs bg-gray-800 px-2 py-1 rounded">${content.duration}</span>
                                            </div>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                        </div>

                        <!-- Content Details & Preview (Right) -->
                        <div class="lg:col-span-1">
                            <div id="content-preview" class="card sticky top-4">
                                <div class="text-center py-8 text-gray-400">
                                    <i class="ph ph-image text-4xl mb-2"></i>
                                    <p>Pilih content untuk preview</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Order Form -->
                    <div id="order-form-section" class="hidden">
                        <div class="card mb-8">
                            <h2 class="text-2xl font-bold mb-6">Detail Pesanan</h2>

                            <form id="order-form">
                                <!-- Step 1: Content Selection (done above) -->

                                <!-- Step 2: Influencer Selection -->
                                <div class="mb-8">
                                    <h3 class="text-lg font-bold mb-4">Pilih Influencer</h3>
                                    <p class="text-gray-400 text-sm mb-4">*Default: Yougency akan random select influencer terbaik</p>
                                    
                                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                        ${mockInfluencers.map((inf, idx) => `
                                            <div class="p-3 bg-gray-900 border-2 border-gray-800 rounded-lg cursor-pointer hover:border-purple-500 transition" onclick="toggleInfluencer('${inf.id}')">
                                                <div class="flex items-center gap-3">
                                                    <input type="checkbox" value="${inf.id}" name="influencers" class="influencer-checkbox">
                                                    <div>
                                                        <p class="font-bold">${inf.name}</p>
                                                        <p class="text-xs text-gray-400">${inf.followers} • ${inf.engagement} engagement</p>
                                                    </div>
                                                </div>
                                            </div>
                                        `).join('')}
                                    </div>

                                    <label class="flex items-center gap-2 p-3 bg-purple-500/10 border border-purple-500/20 rounded-lg">
                                        <input type="checkbox" id="random-select" checked> 
                                        <span class="text-sm">Biarkan Yougency random select influencer terbaik untuk campaign</span>
                                    </label>
                                </div>

                                <!-- Step 3: Requirements -->
                                <div class="mb-8">
                                    <h3 class="text-lg font-bold mb-4">Requirement & Target</h3>

                                    <div class="mb-4">
                                        <label class="block text-sm font-semibold mb-2">Target Waktu Requested</label>
                                        <input type="date" id="target-date" class="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:border-purple-500 outline-none" required>
                                    </div>

                                    <div class="mb-4">
                                        <label class="block text-sm font-semibold mb-2">Request Scope / Work Brief</label>
                                        <textarea id="work-brief" placeholder="Deskripsikan kebutuhan konten Anda, tone, style, key messages..." class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:border-purple-500 outline-none h-32" required></textarea>
                                    </div>

                                    <div class="mb-4">
                                        <label class="block text-sm font-semibold mb-2">Additional Requirements (Optional)</label>
                                        <input type="text" id="additional-req" placeholder="Misalnya: Include product demo, testimonial, etc..." class="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:border-purple-500 outline-none">
                                    </div>
                                </div>

                                <!-- Price Summary -->
                                <div class="mb-8 p-4 bg-purple-500/10 border border-purple-500/20 rounded-lg">
                                    <h3 class="font-bold mb-4">Ringkasan Harga</h3>
                                    <div class="space-y-2 mb-4">
                                        <div class="flex justify-between">
                                            <span>Content Selected</span>
                                            <span id="price-content" class="font-bold">-</span>
                                        </div>
                                        <div class="flex justify-between">
                                            <span>Influencer</span>
                                            <span id="price-influencer" class="font-bold">TBD</span>
                                        </div>
                                        <div class="border-t border-purple-500/30 pt-2 mt-2">
                                            <div class="flex justify-between text-lg font-bold">
                                                <span>Total</span>
                                                <span id="price-total" class="text-purple-400">Rp -</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <!-- Submit Button -->
                                <button type="submit" class="w-full btn btn-primary btn-lg">
                                    <i class="ph ph-paper-plane"></i> Submit Request Order
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        `;

        setupEventListeners();
    };

    const setupEventListeners = () => {
        const form = document.getElementById('order-form');
        if (form) {
            form.addEventListener('submit', handleSubmitOrder);
        }
    };

    const handleSubmitOrder = (e) => {
        e.preventDefault();

        const selectedContentId = window.selectedContentId;
        const targetDate = document.getElementById('target-date').value;
        const workBrief = document.getElementById('work-brief').value;
        const additionalReq = document.getElementById('additional-req').value;

        if (!selectedContentId || !targetDate || !workBrief) {
            showErrorToast('Silakan lengkapi semua field yang wajib');
            return;
        }

        const newOrder = {
            id: `ORD-CUST-${Date.now()}`,
            contentId: selectedContentId,
            targetDate: targetDate,
            workBrief: workBrief,
            additionalRequirements: additionalReq,
            randomInfluencer: document.getElementById('random-select').checked,
            status: 'pending_approval',
            createdAt: new Date().toISOString()
        };

        // Save to state
        StateStore.updateState('cart', (prev) => ({
            ...prev,
            currentOrder: newOrder
        }));

        Storage.setLocal('pending_order', JSON.stringify(newOrder));
        showSuccessToast('Order berhasil disubmit! Menunggu approval dari Yougency...');

        setTimeout(() => {
            AppRouter.navigate('/customer-dashboard');
        }, 1500);
    };

    const showSuccessToast = (message) => {
        const toast = document.createElement('div');
        toast.className = 'fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg flex items-center gap-2 z-50 animate-slideUp';
        toast.innerHTML = `<i class="ph ph-check-circle"></i><span>${message}</span>`;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
    };

    const showErrorToast = (message) => {
        const toast = document.createElement('div');
        toast.className = 'fixed bottom-4 right-4 bg-red-500 text-white px-6 py-3 rounded-lg flex items-center gap-2 z-50 animate-slideUp';
        toast.innerHTML = `<i class="ph ph-warning-circle"></i><span>${message}</span>`;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
    };

    return { render };
})();

// Global functions
window.selectContent = (contentId) => {
    window.selectedContentId = contentId;

    const catalog = [
        {
            id: 'content-reels',
            name: 'Instagram Reels',
            description: '15-30 detik short-form video',
            price: 500000,
            duration: '15-30s',
            platforms: ['instagram', 'tiktok'],
            previewUrl: 'https://via.placeholder.com/400x600/6D28D9/ffffff?text=Instagram+Reels',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-library/sample/ForBiggerBlazes.mp4'
        },
        {
            id: 'content-tiktok',
            name: 'TikTok Video',
            description: 'Trending TikTok dengan music & effects',
            price: 450000,
            duration: '15-60s',
            platforms: ['tiktok'],
            previewUrl: 'https://via.placeholder.com/400x600/EC4899/ffffff?text=TikTok+Video',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-library/sample/ElephantsDream.mp4'
        },
        {
            id: 'content-post',
            name: 'Instagram Post',
            description: 'Static image dengan caption engaging',
            price: 300000,
            duration: 'Static',
            platforms: ['instagram', 'facebook'],
            previewUrl: 'https://via.placeholder.com/400x400/F59E0B/ffffff?text=Instagram+Post',
            videoUrl: null
        },
        {
            id: 'content-youtube',
            name: 'YouTube Video',
            description: 'Dedicated YouTube video (5-10 menit)',
            price: 1200000,
            duration: '5-10m',
            platforms: ['youtube'],
            previewUrl: 'https://via.placeholder.com/400x300/10B981/ffffff?text=YouTube+Video',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-library/sample/BigBuckBunny.mp4'
        },
        {
            id: 'content-story',
            name: 'Instagram Story',
            description: 'Rangkaian story untuk engagement',
            price: 250000,
            duration: '15s per story',
            platforms: ['instagram'],
            previewUrl: 'https://via.placeholder.com/400x600/8B5CF6/ffffff?text=Story+Series',
            videoUrl: null
        },
        {
            id: 'content-carousel',
            name: 'Carousel Post',
            description: 'Multiple slide post dengan storytelling',
            price: 400000,
            duration: '3-5 slides',
            platforms: ['instagram', 'facebook'],
            previewUrl: 'https://via.placeholder.com/400x400/3B82F6/ffffff?text=Carousel+Post',
            videoUrl: null
        }
    ];

    const content = catalog.find(c => c.id === contentId);
    if (!content) return;

    // Show form section
    document.getElementById('order-form-section').classList.remove('hidden');

    // Update preview
    const previewDiv = document.getElementById('content-preview');
    previewDiv.innerHTML = `
        <div>
            <div class="mb-4">
                <img src="${content.previewUrl}" alt="${content.name}" class="w-full rounded-lg mb-4">
            </div>
            <h3 class="font-bold text-lg mb-2">${content.name}</h3>
            <p class="text-gray-400 text-sm mb-4">${content.description}</p>
            
            <div class="space-y-2 mb-4">
                <div class="flex items-center gap-2 text-sm">
                    <i class="ph ph-video"></i>
                    <span>${content.duration}</span>
                </div>
                <div class="flex items-center gap-2 text-sm">
                    <i class="ph ph-share-network"></i>
                    <span>${content.platforms.join(', ')}</span>
                </div>
                <div class="flex items-center gap-2 text-sm font-bold text-purple-400">
                    <i class="ph ph-tag"></i>
                    <span>Rp ${new Intl.NumberFormat('id-ID').format(content.price)}</span>
                </div>
            </div>

            ${content.videoUrl ? `
                <video class="w-full rounded-lg bg-black" controls>
                    <source src="${content.videoUrl}" type="video/mp4">
                </video>
            ` : ''}
        </div>
    `;

    // Update price
    document.getElementById('price-content').textContent = `Rp ${new Intl.NumberFormat('id-ID').format(content.price)}`;
    document.getElementById('price-total').textContent = `Rp ${new Intl.NumberFormat('id-ID').format(content.price + 500000)}`; // +500k for influencer

    // Smooth scroll
    document.getElementById('order-form-section').scrollIntoView({ behavior: 'smooth' });
};

window.toggleInfluencer = (influencerId) => {
    const checkbox = document.querySelector(`input[value="${influencerId}"]`);
    if (checkbox) {
        checkbox.checked = !checkbox.checked;
    }
};
