class ShoppingCart {
    constructor() {
        this.items = [];
    }

    // Menambahkan item ke keranjang
    addItem(item) {
        if (!item || !item.name || item.price == null) {
            throw new Error('Invalid item');
        }

        if (item.price < 0) {
            throw new Error('Price cannot be negative');
        }

        const existing = this.items.find((i) => i.name === item.name);

        if (existing) {
            existing.quantity += item.quantity || 1;
        } else {
            this.items.push({
                ...item,
                quantity: item.quantity || 1,
            });
        }
    }

    // Menghapus item berdasarkan nama
    removeItem(name) {
        const index = this.items.findIndex((i) => i.name === name);

        if (index === -1) {
            throw new Error('Item not found');
        }

        this.items.splice(index, 1);
    }

    // Menghitung subtotal seluruh item
    calculateSubtotal() {
        return this.items.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
        );
    }

    // Menghitung total setelah diskon dan pajak
    calculateTotal(discountRate = 0, taxRate = 0) {
        if (discountRate < 0 || discountRate > 1) {
            throw new Error('Invalid discount rate');
        }

        if (taxRate < 0 || taxRate > 1) {
            throw new Error('Invalid tax rate');
        }

        const subtotal = this.calculateSubtotal();
        const afterDiscount = subtotal * (1 - discountRate);

        return Math.round(afterDiscount * (1 + taxRate));
    }

    // Menghitung jumlah seluruh item
    getItemCount() {
        return this.items.reduce((sum, item) => sum + item.quantity, 0);
    }

    // Mengosongkan keranjang
    clear() {
        this.items = [];
    }
}

module.exports = ShoppingCart;
