/**
 * VALIDATION SERVICE
 * ============================================
 * Centralized validation logic untuk form dan data
 */

class ValidationService {
    /**
     * Validate email
     */
    static isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    /**
     * Validate phone
     */
    static isValidPhone(phone) {
        const phoneRegex = /^(\+62|0)[0-9]{9,12}$/;
        return phoneRegex.test(phone.replace(/\s/g, ''));
    }

    /**
     * Validate URL
     */
    static isValidURL(url) {
        try {
            new URL(url);
            return true;
        } catch {
            return false;
        }
    }

    /**
     * Validate minimum length
     */
    static minLength(value, length) {
        return value && value.toString().length >= length;
    }

    /**
     * Validate maximum length
     */
    static maxLength(value, length) {
        return value && value.toString().length <= length;
    }

    /**
     * Validate required field
     */
    static isRequired(value) {
        if (typeof value === 'string') {
            return value.trim().length > 0;
        }
        return value !== null && value !== undefined;
    }

    /**
     * Validate number range
     */
    static isInRange(value, min, max) {
        const num = parseFloat(value);
        return num >= min && num <= max;
    }

    /**
     * Validate order data
     */
    static validateOrder(order) {
        const errors = {};

        if (!this.isRequired(order.contentType)) {
            errors.contentType = 'Content type is required';
        }

        if (!this.isRequired(order.description)) {
            errors.description = 'Description is required';
        }

        if (!this.minLength(order.description, 20)) {
            errors.description = 'Description must be at least 20 characters';
        }

        if (!order.platforms || order.platforms.length === 0) {
            errors.platforms = 'At least one platform must be selected';
        }

        if (!this.isInRange(order.budget, 100000, 100000000)) {
            errors.budget = 'Budget must be between Rp 100.000 - Rp 100.000.000';
        }

        if (!this.isRequired(order.startDate)) {
            errors.startDate = 'Start date is required';
        }

        return {
            isValid: Object.keys(errors).length === 0,
            errors
        };
    }

    /**
     * Validate influencer selection
     */
    static validateInfluencerSelection(influencers, budget) {
        const errors = {};

        if (!influencers || influencers.length === 0) {
            errors.influencers = 'At least one influencer must be selected';
        }

        let totalCost = 0;
        influencers.forEach(inf => {
            totalCost += inf.rate || 0;
        });

        if (totalCost > budget) {
            errors.budget = `Total influencer cost (Rp ${totalCost}) exceeds budget`;
        }

        return {
            isValid: Object.keys(errors).length === 0,
            errors
        };
    }

    /**
     * Validate payment data
     */
    static validatePayment(payment) {
        const errors = {};

        if (!this.isRequired(payment.method)) {
            errors.method = 'Payment method is required';
        }

        if (payment.method === 'card') {
            if (!this.isRequired(payment.cardNumber)) {
                errors.cardNumber = 'Card number is required';
            }

            if (!/^\d{16}$/.test(payment.cardNumber?.replace(/\s/g, ''))) {
                errors.cardNumber = 'Invalid card number';
            }

            if (!this.isRequired(payment.cvv)) {
                errors.cvv = 'CVV is required';
            }

            if (!/^\d{3,4}$/.test(payment.cvv)) {
                errors.cvv = 'Invalid CVV';
            }
        }

        if (!this.isRequired(payment.holderName)) {
            errors.holderName = 'Cardholder name is required';
        }

        return {
            isValid: Object.keys(errors).length === 0,
            errors
        };
    }

    /**
     * Validate form fields
     */
    static validateForm(formData, rules) {
        const errors = {};

        Object.keys(rules).forEach(field => {
            const value = formData[field];
            const fieldRules = Array.isArray(rules[field]) ? rules[field] : [rules[field]];

            fieldRules.forEach(rule => {
                if (rule.type === 'required' && !this.isRequired(value)) {
                    errors[field] = rule.message || `${field} is required`;
                }

                if (rule.type === 'email' && value && !this.isValidEmail(value)) {
                    errors[field] = rule.message || 'Invalid email format';
                }

                if (rule.type === 'phone' && value && !this.isValidPhone(value)) {
                    errors[field] = rule.message || 'Invalid phone format';
                }

                if (rule.type === 'minLength' && !this.minLength(value, rule.value)) {
                    errors[field] = rule.message || `Minimum length is ${rule.value}`;
                }

                if (rule.type === 'maxLength' && !this.maxLength(value, rule.value)) {
                    errors[field] = rule.message || `Maximum length is ${rule.value}`;
                }

                if (rule.type === 'pattern' && value && !rule.value.test(value)) {
                    errors[field] = rule.message || 'Invalid format';
                }

                if (rule.type === 'custom' && value && !rule.value(value)) {
                    errors[field] = rule.message || 'Invalid value';
                }
            });
        });

        return {
            isValid: Object.keys(errors).length === 0,
            errors
        };
    }

    /**
     * Sanitize input
     */
    static sanitize(input) {
        const div = document.createElement('div');
        div.textContent = input;
        return div.innerHTML;
    }

    /**
     * Format phone for storage
     */
    static formatPhone(phone) {
        return phone.replace(/\D/g, '').substring(0, 12);
    }

    /**
     * Validate price format
     */
    static formatPrice(price) {
        return Math.round(parseFloat(price));
    }
}
