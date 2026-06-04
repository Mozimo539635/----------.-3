import { getProducts, getCategories, getProductsByCategory } from './api.js';
import { Product } from './models.js';
import { renderHeader, updateCartIcon } from './common.js';

let localCart = JSON.parse(localStorage.getItem('cart')) || { items: [] };
let currentProducts = [];

async function renderCatalog() {
    const container = document.getElementById('catalog-container');
    if (!container) return;

    currentProducts = await getProducts();
    filterAndDisplay();
    setupCategoryFilter();
    setupSearchAndSort();
}

function displayItems(data) {
    const container = document.getElementById('catalog-container');
    container.innerHTML = data.map(item => {
        const p = new Product(item.id, item.title, item.price, item.description, item.image, item.category);
        return p.renderCard();
    }).join('');
    setupCartButtons(data);
}

function filterAndDisplay() {
    const searchInput = document.getElementById('search-input');
    const sortSelect = document.getElementById('sort-select');
    
    let query = searchInput ? searchInput.value.toLowerCase().trim() : '';
    let filtered = currentProducts.filter(p => p.title.toLowerCase().includes(query));

    let sortVal = sortSelect ? sortSelect.value : 'default';
    if (sortVal === 'price-asc') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortVal === 'price-desc') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortVal === 'title-asc') {
        filtered.sort((a, b) => a.title.localeCompare(b.title));
    }

    displayItems(filtered);
}

async function setupCategoryFilter() {
    const select = document.getElementById('category-select');
    if (!select || select.children.length > 1) return;

    const categories = await getCategories();
    categories.forEach(cat => {
        const opt = document.createElement('option');
        opt.value = cat;
        opt.textContent = cat;
        select.appendChild(opt);
    });

    select.addEventListener('change', async (e) => {
        const val = e.target.value;
        currentProducts = val === 'all' ? await getProducts() : await getProductsByCategory(val);
        filterAndDisplay();
    });
}

function setupSearchAndSort() {
    const searchInput = document.getElementById('search-input');
    const sortSelect = document.getElementById('sort-select');

    if (searchInput) {
        searchInput.addEventListener('input', filterAndDisplay);
    }
    if (sortSelect) {
        sortSelect.addEventListener('change', filterAndDisplay);
    }
}

function setupCartButtons(productsData) {
    document.querySelectorAll('.btn-add-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.dataset.id);
            const rawProd = productsData.find(p => p.id === id);
            
            const found = localCart.items.find(item => item.product.id === id);
            if (found) {
                found.quantity++;
            } else {
                localCart.items.push({ product: rawProd, quantity: 1 });
            }
            localStorage.setItem('cart', JSON.stringify(localCart));
            updateCartIcon();
        });
    });
}

document.addEventListener('DOMContentLoaded', renderCatalog);