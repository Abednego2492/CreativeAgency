/**
 * PAYMENT MODULE
 * ============================================
 * Handles payment processing dan order completion
 */

const PaymentModule = (() => {
    const paymentMethods = [
        { id: 'card', name: 'Credit/Debit Card', icon: '💳' },
        { id: 'bank', name: 'Bank Transfer', icon: '🏦' },
        { id: 'ewallet', name: 'E-Wallet', icon: '📱' }
    ];

    const render = (route) => {
        const container = document.querySelector('#app');
        const order = StateStore.getState('order');
        const cart = StateStore.getState('cart');
        const totalAmount = (cart.total || 0) * 1.1;

        container.innerHTML = `
            <div class="min-h-screen bg-black py-8 px-4">
                <div class="max-w-4xl mx-auto">
                    <!-- Header -->
                    <div class="mb-8">
                        <button onclick="AppRouter.goBack()" class="mb-4 flex items-center gap-2 text-gray-400 hover:text-purple-400">
                            <i class="ph ph-arrow-left"></i> Kembali
                        </button>
                        <h1 class="text-4xl font-bold mb-2">Pembayaran</h1>
                        <p class="text-gray-400">Pilih metode pembayaran untuk menyelesaikan pesanan</p>
                    </div>

                    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <!-- Payment Form -->
                        <div class="lg:col-span-2">
                            <form id="paymentForm" class="space-y-6">
                                <!-- Payment Method Selection -->
                                <div class="card">
                                    <div class="card-header">
                                        <h3 class="font-semibold">Pilih Metode Pembayaran</h3>
                                    </div>
                                    <div class="space-y-3">
                                        ${paymentMethods.map(method => `
                                            <label class="cursor-pointer">
                                                <input type="radio" name="paymentMethod" value="${method.id}" 
                                                    onchange="PaymentModule.updatePaymentForm()" class="hidden">
                                                <div class="p-4 border border-gray-600 rounded-lg hover:border-purple-500 transition flex items-center gap-3">
                                                    <div class="text-2xl">${method.icon}</div>
                                                    <div>
                                                        <div class="font-semibold">${method.name}</div>
                                                    </div>
                                                    <div class="ml-auto">
                                                        <input type="radio" name="paymentMethod" value="${method.id}" class="w-4 h-4">
                                                    </div>
                                                </div>
                                            </label>
                                        `).join('')}
                                    </div>
                                </div>

                                <!-- Payment Details -->
                                <div id="paymentDetails" class="card">
                                    <!-- Will be filled by updatePaymentForm -->
                                </div>

                                <!-- Billing Information -->
                                <div class="card">
                                    <div class="card-header">
                                        <h3 class="font-semibold">Informasi Pembayaran</h3>
                                    </div>
                                    <div class="space-y-4">
                                        <div class="form-group">
                                            <label for="fullName" class="font-semibold">Nama Lengkap</label>
                                            <input type="text" id="fullName" name="fullName" 
                                                placeholder="Nama lengkap pemesan" class="w-full rounded-lg">
                                        </div>

                                        <div class="form-group">
                                            <label for="email" class="font-semibold">Email</label>
                                            <input type="email" id="email" name="email" 
                                                placeholder="email@example.com" class="w-full rounded-lg">
                                        </div>

                                        <div class="form-group">
                                            <label for="phone" class="font-semibold">No. Telepon</label>
                                            <input type="tel" id="phone" name="phone" 
                                                placeholder="0812345678" class="w-full rounded-lg">
                                        </div>

                                        <div class="form-group">
                                            <label>
                                                <input type="checkbox" id="agreeTerms" class="mr-2">
                                                <span>Saya setuju dengan syarat dan ketentuan</span>
                                            </label>
                                        </div>
                                    </div>
                                </div>

                                <!-- Submit Button -->
                                <button type="submit" class="btn btn-primary w-full py-3">
                                    <i class="ph ph-lock"></i> Proses Pembayaran
                                </button>
                            </form>
                        </div>

                        <!-- Order Summary -->
                        <div class="lg:col-span-1">
                            <div class="card sticky top-8">
                                <div class="card-header">
                                    <h3 class="font-semibold">Ringkasan Pembayaran</h3>
                                </div>

                                <div class="space-y-4 mb-6">
                                    <div class="flex justify-between">
                                        <span class="text-gray-400">Subtotal:</span>
                                        <span>${new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(cart.total || 0)}</span>
                                    </div>

                                    <div class="flex justify-between">
                                        <span class="text-gray-400">Platform Fee (10%):</span>
                                        <span>${new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format((cart.total || 0) * 0.1)}</span>
                                    </div>

                                    <div class="border-t border-gray-700 pt-4">
                                        <div class="flex justify-between text-lg font-bold">
                                            <span>Total Bayar:</span>
                                            <span class="text-purple-400">
                                                ${new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(totalAmount)}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <!-- Influencer Recap -->
                                <div class="mb-6 p-4 bg-gray-900 rounded-lg">
                                    <h4 class="font-semibold text-sm mb-3">Konten Akan Dibuat Oleh:</h4>
                                    <div class="space-y-2">
                                        ${(order.influencers || []).map(inf => `
                                            <div class="text-sm">${inf.name}</div>
                                        `).join('')}
                                    </div>
                                </div>

                                <!-- Security Badge -->
                                <div class="p-3 bg-green-900/20 border border-green-600/30 rounded text-center text-sm">
                                    <i class="ph ph-lock-key"></i> Pembayaran Aman & Terenkripsi
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        setupEventListeners();
        PaymentModule.updatePaymentForm();
    };

    const updatePaymentForm = () => {
        const method = document.querySelector('input[name="paymentMethod"]:checked')?.value;
        const detailsContainer = document.getElementById('paymentDetails');

        if (!method) {
            detailsContainer.innerHTML = '<p class="text-gray-400 text-center py-4">Pilih metode pembayaran terlebih dahulu</p>';
            return;
        }

        let form = '';

        if (method === 'card') {
            form = `
                <div class="card-header">
                    <h3 class="font-semibold">Detail Kartu Kredit</h3>
                </div>
                <div class="space-y-4">
                    <div class="form-group">
                        <label for="cardNumber" class="font-semibold">Nomor Kartu</label>
                        <input type="text" id="cardNumber" placeholder="4111 1111 1111 1111" 
                            maxlength="19" class="w-full rounded-lg font-mono">
                    </div>

                    <div class="grid grid-cols-2 gap-4">
                        <div class="form-group">
                            <label for="expiry" class="font-semibold">Exp Date</label>
                            <input type="text" id="expiry" placeholder="MM/YY" maxlength="5" class="w-full rounded-lg font-mono">
                        </div>
                        <div class="form-group">
                            <label for="cvv" class="font-semibold">CVV</label>
                            <input type="text" id="cvv" placeholder="123" maxlength="4" class="w-full rounded-lg font-mono">
                        </div>
                    </div>

                    <div class="form-group">
                        <label for="cardName" class="font-semibold">Nama di Kartu</label>
                        <input type="text" id="cardName" placeholder="JOHN DOE" class="w-full rounded-lg uppercase">
                    </div>
                </div>
            `;
        } else if (method === 'bank') {
            form = `
                <div class="card-header">
                    <h3 class="font-semibold">Transfer Bank</h3>
                </div>
                <div class="p-4 bg-gray-900 rounded-lg">
                    <p class="text-sm text-gray-400 mb-3">Lakukan transfer ke rekening berikut:</p>
                    <div class="p-3 bg-black rounded border border-gray-700">
                        <div class="mb-2">
                            <span class="text-gray-400">Bank:</span>
                            <span class="font-bold"> BCA</span>
                        </div>
                        <div class="mb-2">
                            <span class="text-gray-400">Nomor:</span>
                            <span class="font-bold font-mono"> 1234567890</span>
                        </div>
                        <div>
                            <span class="text-gray-400">Atas Nama:</span>
                            <span class="font-bold"> PT. YOUGENCY</span>
                        </div>
                    </div>
                </div>
            `;
        } else if (method === 'ewallet') {
            form = `
                <div class="card-header">
                    <h3 class="font-semibold">Pilih E-Wallet</h3>
                </div>
                <div class="space-y-3">
                    ${['GCash', 'GrabPay', 'OVO', 'Dana'].map(wallet => `
                        <label class="cursor-pointer">
                            <input type="radio" name="ewalletProvider" value="${wallet}" class="hidden">
                            <div class="p-3 border border-gray-600 rounded hover:border-purple-500 transition">
                                <div class="font-semibold">${wallet}</div>
                            </div>
                        </label>
                    `).join('')}
                </div>
            `;
        }

        detailsContainer.innerHTML = form;
    };

    const setupEventListeners = () => {
        const form = document.getElementById('paymentForm');
        
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            await handlePaymentSubmit();
        });

        // Format card number
        const cardNumber = document.getElementById('cardNumber');
        if (cardNumber) {
            cardNumber.addEventListener('input', (e) => {
                e.target.value = e.target.value.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim();
            });
        }

        // Format expiry
        const expiry = document.getElementById('expiry');
        if (expiry) {
            expiry.addEventListener('input', (e) => {
                let value = e.target.value.replace(/\D/g, '');
                if (value.length >= 2) {
                    value = value.substring(0, 2) + '/' + value.substring(2, 4);
                }
                e.target.value = value;
            });
        }
    };

    const handlePaymentSubmit = async () => {
        const formData = new FormData(document.getElementById('paymentForm'));
        const method = formData.get('paymentMethod');
        const fullName = formData.get('fullName');
        const email = formData.get('email');
        const phone = formData.get('phone');
        const agreeTerms = document.getElementById('agreeTerms').checked;

        if (!method) {
            showToast('Pilih metode pembayaran', 'error');
            return;
        }

        if (!fullName || !email || !phone) {
            showToast('Lengkapi data pembayaran', 'error');
            return;
        }

        if (!agreeTerms) {
            showToast('Setujui syarat dan ketentuan', 'error');
            return;
        }

        // Process payment
        showToast('Memproses pembayaran...', 'info');

        // Simulate payment processing
        setTimeout(() => {
            const transactionId = 'TRX' + Date.now();
            
            StateStore.updateState('payment', {
                status: 'completed',
                method: method,
                transactionId: transactionId
            });

            // Save order
            const order = StateStore.getState();
            const completeOrder = {
                ...order,
                createdAt: new Date().toISOString(),
                status: 'pending_delivery'
            };

            Storage.setLocal('last_order', completeOrder);

            showToast('Pembayaran berhasil!', 'success');
            AppRouter.navigate('/order-success');
        }, 2000);
    };

    return {
        render,
        updatePaymentForm
    };
})();
