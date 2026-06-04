import { getCurrentUser, logoutUser } from "./auth.js";

export function renderHeader() {
  const container = document.getElementById("header-container");
  if (!container) return;

  const user = getCurrentUser();
  const cart = JSON.parse(localStorage.getItem("cart")) || { items: [] };
  const cartCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  container.innerHTML = `
        <header>
            <div class="logo"><a href="index.html" style="margin:0; font-size:20px; font-weight:bold;">FakePrice</a></div>
            <nav>
                <a href="index.html">Главная</a>
                <a href="cart.html">Корзина (<span id="cart-count">${cartCount}</span>)</a>
                ${user ? `<span>Привет, ${user.name}</span><a href="#" id="logout-link">Выйти</a>` : '<a href="auth.html">Вход / Регистрация</a>'}
            </nav>
        </header>
    `;

  const logoutLink = document.getElementById("logout-link");
  if (logoutLink) {
    logoutLink.addEventListener("click", (e) => {
      e.preventDefault();
      logoutUser();
      window.location.reload();
    });
  }
}

export function updateCartIcon() {
  const cartCountEl = document.getElementById("cart-count");
  if (!cartCountEl) return;
  const cart = JSON.parse(localStorage.getItem("cart")) || { items: [] };
  cartCountEl.textContent = cart.items.reduce(
    (sum, item) => sum + item.quantity,
    0,
  );
}

document.addEventListener("DOMContentLoaded", renderHeader);
