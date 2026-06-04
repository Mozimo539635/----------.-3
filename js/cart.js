import { Cart, CartItem } from './models.js';
import { renderHeader, updateCartIcon } from './common.js';

function getCart() {
    const raw = localStorage.getItem('cart');
    if (!raw) return new Cart();
    
    const parsed = JSON.parse(raw);
    const cart = new Cart();
    parsed.items.forEach(i => {
        cart.items.push(new CartItem(i.product, i.quantity));
    });
    return cart;
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function renderCart() {
    const container = document.getElementById('cart-items-container');
    if (!container) return;

    const cart = getCart();

    if (cart.items.length === 0) {
        container.innerHTML = '<p>Корзина пуста.</p>';
        calculateTotal(cart);
        return;
    }

    container.innerHTML = cart.items.map(item => `
        <div class="cart-item" data-id="${item.product.id}">
            <img src="${item.product.image}" alt="${item.product.title}">
            <div style="flex:1; margin-left:20px;">
                <h4>${item.product.title}</h4>
                <p>$${item.product.price}</p>
            </div>
            <div style="display: flex; align-items: center; gap: 10px; margin-right: 20px;">
                <button class="btn-secondary btn-qty" data-id="${item.product.id}" data-action="decrease" style="width:30px; padding:5px; margin:0;">-</button>
                <span style="font-weight:600; font-size:16px; min-width:20px; text-align:center;">${item.quantity}</span>
                <button class="btn-secondary btn-qty" data-id="${item.product.id}" data-action="increase" style="width:30px; padding:5px; margin:0;">+</button>
            </div>
            <button class="btn-secondary btn-remove" data-id="${item.product.id}">Удалить</button>
        </div>
    `).join('');

    setupCartActions();
    calculateTotal(cart);
}

function setupCartActions() {
    document.querySelectorAll('.btn-remove').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.dataset.id);
            removeFromCart(id);
        });
    });

    document.querySelectorAll('.btn-qty').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.dataset.id);
            const action = e.target.dataset.action;
            updateQuantity(id, action);
        });
    });
}

function updateQuantity(id, action) {
    const cart = getCart();
    const found = cart.items.find(item => item.product.id === id);
    
    if (found) {
        if (action === 'increase') {
            found.quantity++;
        } else if (action === 'decrease') {
            found.quantity--;
        }

        if (found.quantity <= 0) {
            cart.removeProduct(id);
        }
        
        saveCart(cart);
        renderCart();
        updateCartIcon();
    }
}

function removeFromCart(id) {
    const cart = getCart();
    cart.removeProduct(id);
    saveCart(cart);
    renderCart();
    updateCartIcon();
}

function calculateTotal(cart) {
    const totalEl = document.getElementById('cart-total-price');
    if (totalEl) {
        totalEl.textContent = `$${cart.getTotal().toFixed(2)}`;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    renderCart();
    const checkoutBtn = document.getElementById('btn-checkout');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            alert('Заказ оформлен!');
            const cart = getCart();
            cart.clear();
            saveCart(cart);
            renderCart();
            updateCartIcon();
        });
    }
});