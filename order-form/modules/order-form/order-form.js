/**
 * ORDER FORM MODULE
 * ============================================
 * Handles order creation dan editing
 */

const OrderFormModule = (() => {
    const contentTypes = [
        { id: 'reels', label: 'Instagram Reels', platforms: ['instagram'] },
        { id: 'tiktok', label: 'TikTok Video', platforms: ['tiktok'] },
        { id: 'youtube', label: 'YouTube Video', platforms: ['youtube'] },
        { id: 'post', label: 'Social Media Post', platforms: ['instagram', 'facebook', 'twitter'] },
        { id: 'story', label: 'Instagram Story', platforms: ['instagram'] },
        { id: 'carousel', label: 'Carousel Post', platforms: ['instagram', 'facebook'] },
        { id: 'podcast', label: 'Podcast Episode', platforms: ['spotify', 'apple-podcast'] }
    ];

    const platforms = [
        { id: 'instagram', name: 'Instagram', icon: '📷' },
        { id: 'tiktok', name: 'TikTok', icon: '🎵' },
        { id: 'youtube', name: 'YouTube', icon: '📹' },
        { id: 'facebook', name: 'Facebook', icon: 'f' },
        { id: 'twitter', name: 'Twitter', icon: '𝕏' },
        { id: 'linkedin', name: 'LinkedIn', icon: 'in' }
    ];

    const render = (route) => {
        const container = document.querySelector('#app');
        const draft = Storage.getDraft();

        const orderData = draft || StateStore.getState('order');

        container.innerHTML = `
            <div class="min-h-screen bg-black py-8 px-4">
                <div class="max-w-4xl mx-auto">
                    <!-- Header -->
                    <div class="mb-8">
                        <h1 class="text-4xl font-bold mb-2">Buat Order Konten</h1>
                        <p class="text-gray-400">Tentukan kebutuhan konten Anda dan pilih influencer yang sesuai</p>
                    </div>

                    <!-- Form -->
                    <form id="orderForm" class="space-y-6">
                        <!-- Content Type -->
                        <div class="card">
                            <div class="card-header">
                                <h3 class="text-lg font-semibold">Tipe Konten</h3>
                            </div>
                            <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
                                ${contentTypes.map(type => `
                                    <label class="cursor-pointer">
                                        <input type="radio" name="contentType" value="${type.id}" 
                                            ${orderData.content?.type === type.id ? 'checked' : ''} 
                                            class="hidden">
                                        <div class="p-3 border border-gray-600 rounded-lg text-center hover:border-purple-500 transition ${
                                            orderData.content?.type === type.id ? 'border-purple-500 bg-purple-500/10' : ''
                                        }">
                                            <div class="font-semibold text-sm">${type.label}</div>
                                        </div>
                                    </label>
                                `).join('')}
                            </div>
                            <p class="error-message mt-2" id="contentType-error"></p>
                        </div>

                        <!-- Platforms -->
                        <div class="card">
                            <div class="card-header">
                                <h3 class="text-lg font-semibold">Platform</h3>
                            </div>
                            <div class="grid grid-cols-2 md:grid-cols-3 gap-3">
                                ${platforms.map(platform => `
                                    <label class="cursor-pointer">
                                        <input type="checkbox" name="platforms" value="${platform.id}" 
                                            ${orderData.content?.platforms?.includes(platform.id) ? 'checked' : ''}
                                            class="hidden">
                                        <div class="p-4 border border-gray-600 rounded-lg text-center hover:border-purple-500 transition ${
                                            orderData.content?.platforms?.includes(platform.id) ? 'border-purple-500 bg-purple-500/10' : ''
                                        }">
                                            <div class="text-2xl mb-2">${platform.icon}</div>
                                            <div class="font-semibold text-sm">${platform.name}</div>
                                        </div>
                                    </label>
                                `).join('')}
                            </div>
                            <p class="error-message mt-2" id="platforms-error"></p>
                        </div>

                        <!-- Description -->
                        <div class="card form-group">
                            <label for="description" class="font-semibold block mb-2">Deskripsi Konten</label>
                            <textarea id="description" name="description" rows="5" 
                                placeholder="Jelaskan detail konten yang Anda inginkan, target audience, tone of voice, dll."
                                class="w-full rounded-lg">${orderData.content?.description || ''}</textarea>
                            <p class="text-xs text-gray-400 mt-2">Minimal 20 karakter</p>
                            <p class="error-message mt-2" id="description-error"></p>
                        </div>

                        <!-- Budget -->
                        <div class="card">
                            <label for="budget" class="font-semibold block mb-2">Budget (Rp)</label>
                            <input type="number" id="budget" name="budget" 
                                placeholder="Contoh: 5000000"
                                value="${orderData.budget || ''}"
                                class="w-full rounded-lg"
                                min="100000" step="100000">
                            <div class="mt-4 p-4 bg-gray-900 rounded-lg">
                                <div class="flex justify-between mb-2">
                                    <span class="text-gray-400">Estimasi harga:</span>
                                    <span id="budgetPreview" class="text-purple-400 font-semibold">Rp 0</span>
                                </div>
                                <div class="text-xs text-gray-500">*Harga akhir akan ditentukan setelah memilih influencer</div>
                            </div>
                            <p class="error-message mt-2" id="budget-error"></p>
                        </div>

                        <!-- Timeline -->
                        <div class="card">
                            <div class="grid grid-cols-2 gap-4">
                                <div class="form-group">
                                    <label for="startDate" class="font-semibold block mb-2">Tanggal Mulai</label>
                                    <input type="date" id="startDate" name="startDate" 
                                        value="${orderData.timeline?.startDate || ''}"
                                        class="w-full rounded-lg">
                                    <p class="error-message mt-2" id="startDate-error"></p>
                                </div>
                                <div class="form-group">
                                    <label for="endDate" class="font-semibold block mb-2">Tanggal Selesai</label>
                                    <input type="date" id="endDate" name="endDate" 
                                        value="${orderData.timeline?.endDate || ''}"
                                        class="w-full rounded-lg">
                                    <p class="error-message mt-2" id="endDate-error"></p>
                                </div>
                            </div>
                        </div>

                        <!-- Buttons -->
                        <div class="flex gap-4">
                            <button type="button" onclick="OrderFormModule.saveDraft()" class="btn btn-secondary flex-1">
                                <i class="ph ph-floppy-disk"></i> Simpan Draft
                            </button>
                            <button type="submit" class="btn btn-primary flex-1">
                                <i class="ph ph-arrow-right"></i> Lanjut ke Pemilihan Influencer
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            <style>
                .error-message {
                    color: #ef4444;
                    font-size: 0.875rem;
                    display: none;
                }
                
                .error-message.show {
                    display: block;
                }
            </style>
        `;

        setupEventListeners();
        setupAutoSave();
    };

    const setupEventListeners = () => {
        const form = document.getElementById('orderForm');
        const budgetInput = document.getElementById('budget');

        // Budget preview
        budgetInput.addEventListener('input', (e) => {
            const amount = parseInt(e.target.value) || 0;
            document.getElementById('budgetPreview').textContent = 
                new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(amount);
        });

        // Form submission
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            handleSubmit();
        });

        // Trigger initial preview
        budgetInput.dispatchEvent(new Event('input'));
    };

    const setupAutoSave = () => {
        const form = document.getElementById('orderForm');
        
        form.addEventListener('change', () => {
            const formData = new FormData(form);
            const platforms = formData.getAll('platforms');
            
            const orderData = {
                content: {
                    type: formData.get('contentType'),
                    platforms,
                    description: formData.get('description')
                },
                budget: parseInt(formData.get('budget')) || 0,
                timeline: {
                    startDate: formData.get('startDate'),
                    endDate: formData.get('endDate')
                }
            };

            Storage.saveDraft(orderData);
        });
    };

    const handleSubmit = () => {
        const form = document.getElementById('orderForm');
        const formData = new FormData(form);
        const platforms = formData.getAll('platforms');

        const orderData = {
            content: {
                type: formData.get('contentType'),
                platforms,
                description: formData.get('description')
            },
            budget: parseInt(formData.get('budget')) || 0,
            timeline: {
                startDate: formData.get('startDate'),
                endDate: formData.get('endDate')
            }
        };

        // Validate
        const validation = ValidationService.validateOrder(orderData.content);
        if (!validation.isValid) {
            Object.entries(validation.errors).forEach(([field, message]) => {
                const errorEl = document.getElementById(`${field}-error`);
                if (errorEl) {
                    errorEl.textContent = message;
                    errorEl.classList.add('show');
                }
            });
            return;
        }

        // Update state
        StateStore.setState('order', orderData);
        Storage.clearDraft();

        // Navigate
        AppRouter.navigate('/influencer-selector');
    };

    const saveDraft = () => {
        const form = document.getElementById('orderForm');
        const formData = new FormData(form);
        const platforms = formData.getAll('platforms');
        
        const draft = {
            content: {
                type: formData.get('contentType'),
                platforms,
                description: formData.get('description')
            },
            budget: parseInt(formData.get('budget')) || 0,
            timeline: {
                startDate: formData.get('startDate'),
                endDate: formData.get('endDate')
            }
        };

        Storage.saveDraft(draft);
        showToast('Draft tersimpan', 'success');
    };

    return {
        render,
        saveDraft
    };
})();
