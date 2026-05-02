const products = [
  {
    id: 'bay-tee-1',
    name: 'Alani Bay Coastal Tee',
    description: 'Soft cotton tee with a relaxed coastal fit and signature logo.',
    price: 28.0,
    size: 'S / M / L / XL',
    stock: 1,
    image: 'images/IMG_E2188.JPG',
  },
  {
    id: 'bay-tee-2',
    name: 'Alani Bay Coastal Tee',
    description: 'Soft cotton tee with a relaxed coastal fit and signature logo.',
    price: 28.0,
    size: 'S / M / L / XL',
    stock: 1,
    image: 'images/IMG_E2189.JPG',
  },
  {
    id: 'bay-tee-3',
    name: 'Alani Bay Coastal Tee',
    description: 'Soft cotton tee with a relaxed coastal fit and signature logo.',
    price: 28.0,
    size: 'S / M / L / XL',
    stock: 1,
    image: 'images/IMG_E2190.JPG',
  },
  {
    id: 'bay-hoodie-1',
    name: 'Alani Bay Cozy Hoodie',
    description: 'Plush hoodie with a premium fleece interior and clean embroidered detail.',
    price: 54.0,
    size: 'S / M / L / XL',
    stock: 1,
    image: 'images/IMG_E2184.JPG',
  },
  {
    id: 'bay-hoodie-2',
    name: 'Alani Bay Cozy Hoodie',
    description: 'Plush hoodie with a premium fleece interior and clean embroidered detail.',
    price: 54.0,
    size: 'S / M / L / XL',
    stock: 1,
    image: 'images/IMG_E2187.JPG',
  },
  {
    id: 'bay-hoodie-3',
    name: 'Alani Bay Cozy Hoodie',
    description: 'Plush hoodie with a premium fleece interior and clean embroidered detail.',
    price: 54.0,
    size: 'S / M / L / XL',
    stock: 1,
    image: 'images/IMG_E2183.JPG',
  },
  {
    id: 'bay-hoodie-4',
    name: 'Alani Bay Cozy Hoodie',
    description: 'Plush hoodie with a premium fleece interior and clean embroidered detail.',
    price: 54.0,
    size: 'S / M / L / XL',
    stock: 1,
    image: 'images/IMG_E2186.JPG',
  },
  {
    id: 'bay-hoodie-5',
    name: 'Alani Bay Cozy Hoodie',
    description: 'Plush hoodie with a premium fleece interior and clean embroidered detail.',
    price: 54.0,
    size: 'S / M / L / XL',
    stock: 1,
    image: 'images/IMG_E2185.JPG',
  },
];

const cart = new Map();
const productGrid = document.getElementById('productGrid');
const cartPanel = document.getElementById('cartPanel');
const cartToggle = document.getElementById('cartToggle');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');

function formatPrice(value) {
  return new Intl.NumberFormat('de-CH', {
    style: 'currency',
    currency: 'CHF',
    minimumFractionDigits: 2,
  }).format(value);
}

function stockRemaining(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return 0;
  const cartItem = cart.get(productId);
  return product.stock - (cartItem?.quantity || 0);
}

function renderProducts() {
  productGrid.innerHTML = products
    .map(
      (product) => {
        const remaining = stockRemaining(product.id);
        const disabled = remaining <= 0 ? 'disabled' : '';
        return `
          <article class="product-card">
            <div class="product-image">
              <img src="${product.image}" alt="${product.name}" onerror="this.onerror=null;this.src='images/placeholder.svg'" />
            </div>
            <div>
              <h3 class="product-title">${product.name}</h3>
              <p class="product-desc">${product.description}</p>
              <p class="product-size">Sizes: ${product.size}</p>
              <p class="product-stock">In stock: ${remaining}</p>
            </div>
            <div class="product-meta">
              <span class="product-price">${formatPrice(product.price)}</span>
              <button class="add-button" data-product-id="${product.id}" ${disabled}>Add to Cart</button>
            </div>
          </article>
        `;
      },
    )
    .join('');
}

function updateCartSummary() {
  let total = 0;
  let quantity = 0;
  cart.forEach((item) => {
    total += item.price * item.quantity;
    quantity += item.quantity;
  });
  cartCount.textContent = quantity.toString();
  cartTotal.textContent = formatPrice(total);
}

function renderCartItems() {
  if (cart.size === 0) {
    cartItems.innerHTML = '<p>Your cart is empty. Add a shirt or hoodie to get started.</p>';
    return;
  }

  cartItems.innerHTML = Array.from(cart.values())
    .map(
      (item) => `
        <div class="cart-item">
          <img class="cart-item-image" src="${item.image}" alt="${item.name}" onerror="this.onerror=null;this.src='images/placeholder.svg'" />
          <div class="cart-item-info">
            <p class="cart-item-title">${item.name}</p>
            <p>${item.quantity} × ${formatPrice(item.price)}</p>
          </div>
          <div class="cart-item-controls">
            <button class="qty-button" data-action="decrease" data-product-id="${item.id}">–</button>
            <button class="qty-button" data-action="increase" data-product-id="${item.id}">+</button>
            <button class="remove-button" data-action="remove" data-product-id="${item.id}" aria-label="Remove ${item.name}">×</button>
          </div>
        </div>
      `,
    )
    .join('');
}

function addItemToCart(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  const remaining = stockRemaining(productId);
  if (remaining <= 0) {
    alert('Sorry, this product is out of stock.');
    return;
  }

  if (cart.has(productId)) {
    const cartItem = cart.get(productId);
    cartItem.quantity += 1;
  } else {
    cart.set(productId, { ...product, quantity: 1 });
  }
  renderCart();
  renderProducts();
}

function updateCartItem(productId, action) {
  const cartItem = cart.get(productId);
  if (!cartItem) return;

  if (action === 'increase') {
    const remaining = stockRemaining(productId);
    if (remaining <= 0) {
      alert('You have reached the available stock for this product.');
      return;
    }
    cartItem.quantity += 1;
  } else if (action === 'decrease') {
    cartItem.quantity -= 1;
  } else if (action === 'remove') {
    cart.delete(productId);
  }

  if (cartItem && cartItem.quantity <= 0) {
    cart.delete(productId);
  }
  renderCart();
  renderProducts();
}

function renderCart() {
  updateCartSummary();
  renderCartItems();
}

function toggleCartPanel(open) {
  cartPanel.classList.toggle('hidden', !open);
  cartPanel.setAttribute('aria-hidden', (!open).toString());
}

productGrid.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-product-id]');
  if (!button) return;
  addItemToCart(button.dataset.productId);
});

cartItems.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  updateCartItem(button.dataset.productId, button.dataset.action);
});

cartToggle.addEventListener('click', () => toggleCartPanel(true));
closeCart.addEventListener('click', () => toggleCartPanel(false));
renderProducts();
renderCart();
