import { getProductById } from "./api.js";
import { Product } from "./models.js";
import { renderHeader, updateCartIcon } from "./common.js";

async function renderProduct() {
  const container = document.getElementById("product-detail");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  if (!id) return;

  const data = await getProductById(id);
  const p = new Product(
    data.id,
    data.title,
    data.price,
    data.description,
    data.image,
    data.category,
  );

  container.innerHTML = `
        <img src="${p.image}" alt="${p.title}">
        <div>
            <h2>${p.title}</h2>
            <p class="price">$${p.price}</p>
            <p style="margin: 15px 0; line-height: 1.5;">${p.description}</p>
            <button id="add-to-cart-detail" class="btn-main">Добавить в корзину</button>
            <a href="index.html" class="btn-secondary">В каталог</a>
        </div>
    `;

  document
    .getElementById("add-to-cart-detail")
    .addEventListener("click", () => {
      let cart = JSON.parse(localStorage.getItem("cart")) || { items: [] };
      const found = cart.items.find((item) => item.product.id === p.id);
      if (found) {
        found.quantity++;
      } else {
        cart.items.push({ product: data, quantity: 1 });
      }
      localStorage.setItem("cart", JSON.stringify(cart));
      updateCartIcon();
    });
}

document.addEventListener("DOMContentLoaded", renderProduct);
