export class User {
  constructor(name, email, password) {
    this.name = name;
    this.email = email;
    this.password = password;
  }
  checkPassword(password) {
    return this.password === password;
  }
}

export class Product {
  constructor(id, title, price, description, image, category) {
    this.id = id;
    this.title = title;
    this.price = price;
    this.description = description;
    this.image = image;
    this.category = category;
  }
  renderCard() {
    return `
            <div class="product-card" data-id="${this.id}">
                <img src="${this.image}" alt="${this.title}">
                <h4>${this.title}</h4>
                <p class="price">$${this.price}</p>
                <a href="product.html?id=${this.id}" class="btn-detail">Подробнее</a>
                <button class="btn-add-to-cart" data-id="${this.id}">В корзину</button>
            </div>
        `;
  }
}

export class CartItem {
  constructor(product, quantity = 1) {
    this.product = product;
    this.quantity = quantity;
  }
  getTotalPrice() {
    return this.product.price * this.quantity;
  }
}

export class Cart {
  constructor() {
    this.items = [];
  }
  addProduct(product) {
    const found = this.items.find((item) => item.product.id === product.id);
    if (found) {
      found.quantity++;
    } else {
      this.items.push(new CartItem(product));
    }
  }
  removeProduct(productId) {
    this.items = this.items.filter((item) => item.product.id !== productId);
  }
  getTotal() {
    return this.items.reduce((sum, item) => sum + item.getTotalPrice(), 0);
  }
  clear() {
    this.items = [];
  }
}
