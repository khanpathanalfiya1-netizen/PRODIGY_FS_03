// FreshBasket Product Catalog
const products = [
  {
    id: 1,
    name: "Fresh Mandarins (1 kg)",
    category: "Fruits",
    price: 120,
    rating: "4.9 ★ (142 reviews)",
    desc: "Farm-fresh sweet and juicy mandarins picked daily.",
    img: "https://static.vecteezy.com/system/resources/previews/079/902/118/non_2x/fresh-mandarins-and-peeled-mandarins-free-photo.jpg"
  },
  {
    id: 2,
    name: "Traditional Spice Mix (250g)",
    category: "Groceries",
    price: 180,
    rating: "4.8 ★ (98 reviews)",
    desc: "Authentic roasted regional spice blend for rich curries.",
    img: "https://img.freepik.com/premium-photo/closeup-traditional-indian-spice-blend_167857-54260.jpg?w=826"
  },
  {
    id: 3,
    name: "Classic Orange Burfi Box (500g)",
    category: "Snacks",
    price: 340,
    rating: "4.9 ★ (210 reviews)",
    desc: "Artisanal sweet made with real mandarin pulp and khoya.",
    img: "https://rukminim2.flixcart.com/image/416/416/xif0q/sweet-mithai/f/c/p/-original-imaguaaznhazf7fz.jpeg?q=70&crop=false"
  },
  {
    id: 4,
    name: "Organic Forest Honey (500g)",
    category: "Groceries",
    price: 290,
    rating: "4.7 ★ (64 reviews)",
    desc: "Pure, unprocessed raw honey sourced from local farms.",
    img: "https://tse2.mm.bing.net/th/id/OIP.vLlk5OXnIPn9iQ8FRm6u-AHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
  },
  {
    id: 5,
    name: "Roasted Chivda Namkeen (400g)",
    category: "Snacks",
    price: 140,
    rating: "4.6 ★ (85 reviews)",
    desc: "Crunchy, low-oil flattened rice snack with peanuts and curry leaves.",
    img: "https://5.imimg.com/data5/SELLER/Default/2022/12/DJ/KG/UW/71691553/roasted-poha-chivda-namkeen-1000x1000.jpg"
  },
  {
    id: 6,
    name: "Fresh Alphonso Mangoes (1 Dozen)",
    category: "Fruits",
    price: 650,
    rating: "4.9 ★ (115 reviews)",
    desc: "Naturally ripened, chemical-free sweet seasonal mangoes.",
    img: "https://img1.exportersindia.com/product_images/bc-full/2023/3/7345490/fresh-alphonso-mangoes-1678869032-6803600.jpeg"
  }
];

let cart = JSON.parse(localStorage.getItem("freshBasketCart")) || [];

// DOM Elements
const productGrid = document.getElementById("product-grid");
const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const sortSelect = document.getElementById("sort-select");
const cartCount = document.getElementById("cart-count");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotalEl = document.getElementById("cart-total");

// Render Product Cards with Search, Filter & Sort
function renderProducts() {
  const query = searchInput.value.toLowerCase();
  const category = categoryFilter.value;
  const sortType = sortSelect.value;

  let filtered = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(query) || p.desc.toLowerCase().includes(query);
    const matchesCat = category === "All" || p.category === category;
    return matchesSearch && matchesCat;
  });

  if (sortType === "low-high") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortType === "high-low") {
    filtered.sort((a, b) => b.price - a.price);
  }

  productGrid.innerHTML = "";
  if (filtered.length === 0) {
    productGrid.innerHTML = `<p>No products match your search.</p>`;
    return;
  }

  filtered.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <div>
        <img src="${product.img}" alt="${product.name}">
        <div class="product-info">
          <span class="category-tag">${product.category}</span>
          <h4>${product.name}</h4>
          <p class="product-desc">${product.desc}</p>
          <p class="rating">${product.rating}</p>
        </div>
      </div>
      <div class="price-row">
        <span class="price">₹${product.price}</span>
        <button class="btn-primary" onclick="addToCart(${product.id})">Add to Cart</button>
      </div>
    `;
    productGrid.appendChild(card);
  });
}

// Add Item to Cart
window.addToCart = function(productId) {
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    const product = products.find(p => p.id === productId);
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
};

// Change Quantity or Remove Item
window.changeQty = function(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== productId);
  }
  updateCartUI();
};

// Update Cart Drawer & LocalStorage
function updateCartUI() {
  localStorage.setItem("freshBasketCart", JSON.stringify(cart));
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCount.textContent = totalItems;
  cartTotalEl.textContent = totalPrice;
  cartItemsContainer.innerHTML = "";

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<p style="color:#64748b; margin-top:20px;">Your FreshBasket cart is empty.</p>`;
    return;
  }

  cart.forEach(item => {
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <div>
        <strong>${item.name}</strong><br>
        <span>₹${item.price} x ${item.qty}</span>
      </div>
      <div class="qty-controls">
        <button onclick="changeQty(${item.id}, -1)">-</button>
        <span>${item.qty}</span>
        <button onclick="changeQty(${item.id}, 1)">+</button>
      </div>
    `;
    cartItemsContainer.appendChild(row);
  });
}

// Place Order & Save Tracking Info
document.getElementById("checkout-btn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  const name = document.getElementById("customer-name").value.trim();
  const address = document.getElementById("customer-address").value.trim();

  if (!name || !address) {
    alert("Please enter your name and delivery address.");
    return;
  }

  const orderId = "ORD-" + Math.floor(100000 + Math.random() * 900000);
  const orders = JSON.parse(localStorage.getItem("freshBasketOrders")) || {};
  orders[orderId] = {
    customer: name,
    address: address,
    total: cartTotalEl.textContent,
    status: "Confirmed & Out for Local Delivery"
  };

  localStorage.setItem("freshBasketOrders", JSON.stringify(orders));
  cart = [];
  updateCartUI();
  document.getElementById("customer-name").value = "";
  document.getElementById("customer-address").value = "";
  document.getElementById("cart-drawer").classList.add("hidden");

  alert(`Order Placed Successfully!\nYour Order ID is: ${orderId}\n(Save this ID to track your order!)`);
});

// Track Order Modal Logic
document.getElementById("check-status-btn").addEventListener("click", () => {
  const id = document.getElementById("order-id-input").value.trim().toUpperCase();
  const orders = JSON.parse(localStorage.getItem("freshBasketOrders")) || {};
  const resultBox = document.getElementById("order-status-result");

  if (orders[id]) {
    resultBox.innerHTML = `
      <strong>Order ID:</strong> ${id}<br>
      <strong>Customer:</strong> ${orders[id].customer}<br>
      <strong>Total Paid:</strong> ₹${orders[id].total}<br>
      <strong>Status:</strong> ${orders[id].status}
    `;
  } else {
    resultBox.innerHTML = `<span style="color:#dc2626;">Order ID not found. Please place an order first.</span>`;
  }
});

// Drawer & Modal Toggle Listeners
document.getElementById("open-cart-btn").addEventListener("click", () => {
  document.getElementById("cart-drawer").classList.remove("hidden");
});
document.getElementById("close-cart-btn").addEventListener("click", () => {
  document.getElementById("cart-drawer").classList.add("hidden");
});
document.getElementById("track-order-btn").addEventListener("click", () => {
  document.getElementById("track-modal").classList.remove("hidden");
});
document.getElementById("close-track-btn").addEventListener("click", () => {
  document.getElementById("track-modal").classList.add("hidden");
});

// Search, Filter & Sort Listeners
searchInput.addEventListener("input", renderProducts);
categoryFilter.addEventListener("change", renderProducts);
sortSelect.addEventListener("change", renderProducts);

// Initial Render
renderProducts();
updateCartUI();
