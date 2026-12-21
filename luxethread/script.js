/* ========== PRODUCT DATA ========== */
const PRODUCTS = [
  { id:1, name:"Merino Wool Coat", price:289, category:"women", rating:4.8, reviews:124, seed:"luxe-coat", badge:"New", desc:"A timeless coat crafted from 100% Australian merino wool. Tailored to perfection with a relaxed, oversized fit." },
  { id:2, name:"Classic Oxford Shirt", price:79, category:"men", rating:4.6, reviews:89, seed:"luxe-shirt", desc:"Crisp, breathable cotton Oxford with a modern slim fit. Perfect for the office or a weekend brunch." },
  { id:3, name:"Leather Tote Bag", price:159, category:"accessories", rating:4.9, reviews:203, seed:"luxe-bag", badge:"Best Seller", desc:"Full-grain Italian leather tote with hand-stitched detailing. Fits a 15-inch laptop and all your daily essentials." },
  { id:4, name:"Cashmere Sweater", price:149, category:"women", rating:4.7, reviews:156, seed:"luxe-sweater", desc:"Ultra-soft cashmere knit for the cooler months. A piece you'll reach for every single day." },
  { id:5, name:"Slim Fit Jeans", price:89, category:"men", rating:4.5, reviews:234, seed:"luxe-jeans", desc:"Premium Japanese denim with a hint of stretch. Fits like a glove, breaks in beautifully." },
  { id:6, name:"Silk Scarf", price:59, category:"accessories", rating:4.8, reviews:78, seed:"luxe-scarf", desc:"Hand-rolled 100% silk scarf. A pop of color for any outfit." },
  { id:7, name:"Linen Blazer", price:199, category:"women", rating:4.6, reviews:112, seed:"luxe-blazer", desc:"Breezy Italian linen blazer. Structured shoulders, relaxed body — perfect for warmer days." },
  { id:8, name:"Cotton Polo", price:49, category:"men", rating:4.4, reviews:189, seed:"luxe-polo", desc:"Pima cotton polo with a tailored fit. A wardrobe staple done right." },
  { id:9, name:"Designer Sunglasses", price:129, category:"accessories", rating:4.7, reviews:145, seed:"luxe-glasses", badge:"New", desc:"Acetate frames with polarized lenses. UV400 protection, timeless silhouette." },
  { id:10, name:"Pleated Midi Skirt", price:119, category:"women", rating:4.5, reviews:67, seed:"luxe-skirt", desc:"Flowy pleated midi with an elastic waistband. Easy to dress up or down." },
  { id:11, name:"Denim Jacket", price:139, category:"men", rating:4.7, reviews:198, seed:"luxe-jacket", desc:"Vintage-washed denim jacket. Gets better with every wear." },
  { id:12, name:"Minimalist Watch", price:249, category:"accessories", rating:4.9, reviews:312, seed:"luxe-watch", badge:"Best Seller", desc:"Sapphire crystal glass, stainless steel case, Japanese quartz movement. Minimalism at its finest." }
];

/* ========== STATE ========== */
let cart = JSON.parse(localStorage.getItem('luxe_cart')) || [];
let activeFilter = 'all';

/* ========== DOM REFS ========== */
const $ = (sel) => document.querySelector(sel);
const productsGrid = $('#productsGrid');
const cartSidebar = $('#cartSidebar');
const cartOverlay = $('#cartOverlay');
const cartItems = $('#cartItems');
const cartCount = $('#cartCount');
const cartTotal = $('#cartTotal');
const modalOverlay = $('#modalOverlay');
const productModal = $('#productModal');
const toast = $('#toast');

/* ========== RENDER PRODUCTS ========== */
function renderProducts() {
  const filtered = activeFilter === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === activeFilter);

  productsGrid.innerHTML = filtered.map(p => `
    <div class="product-card" data-id="${p.id}">
      <div class="product-image">
        <img src="https://picsum.photos/seed/${p.seed}/600/800" alt="${p.name}" loading="lazy">
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
      </div>
      <div class="product-info">
        <div class="product-cat">${p.category}</div>
        <h3 class="product-name">${p.name}</h3>
        <div class="product-rating">
          <i class="fas fa-star"></i>
          <span>${p.rating} (${p.reviews})</span>
        </div>
        <div class="product-footer">
          <span class="product-price">$${p.price}</span>
          <button class="add-btn" data-add="${p.id}" aria-label="Add to cart">
            <i class="fas fa-plus"></i>
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

/* ========== FILTERS ========== */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.filter;
    renderProducts();
  });
});

document.querySelectorAll('.category-card').forEach(card => {
  card.addEventListener('click', (e) => {
    const filter = card.dataset.filter;
    document.querySelectorAll('.filter-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.filter === filter);
    });
    activeFilter = filter;
    renderProducts();
  });
});

/* ========== ADD TO CART ========== */
function addToCart(id) {
  const product = PRODUCTS.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveCart();
  updateCartUI();
  showToast(`${product.name} added to bag`);
}

/* ========== CART LOGIC ========== */
function saveCart() {
  localStorage.setItem('luxe_cart', JSON.stringify(cart));
}

function updateCartUI() {
  const totalQty = cart.reduce((s, i) => s + i.qty, 0);
  const totalPrice = cart.reduce((s, i) => s + i.price * i.qty, 0);

  cartCount.textContent = totalQty;
  cartTotal.textContent = `$${totalPrice.toFixed(2)}`;

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="cart-empty">
        <i class="fas fa-shopping-bag"></i>
        <p>Your bag is empty</p>
        <p style="font-size:0.85rem;margin-top:4px;">Add something you love</p>
      </div>
    `;
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item" data-id="${item.id}">
      <img src="https://picsum.photos/seed/${item.seed}/200/250" alt="${item.name}">
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">$${item.price} × ${item.qty} = $${(item.price * item.qty).toFixed(2)}</div>
        <div class="cart-qty">
          <button data-dec="${item.id}">−</button>
          <span>${item.qty}</span>
          <button data-inc="${item.id}">+</button>
        </div>
        <button class="cart-remove" data-remove="${item.id}">Remove</button>
      </div>
    </div>
  `).join('');
}

/* ========== CART EVENTS ========== */
cartItems.addEventListener('click', (e) => {
  const inc = e.target.dataset.inc;
  const dec = e.target.dataset.dec;
  const rem = e.target.dataset.remove;

  if (inc) {
    const item = cart.find(i => i.id === +inc);
    item.qty += 1;
    saveCart(); updateCartUI();
  }
  if (dec) {
    const item = cart.find(i => i.id === +dec);
    item.qty -= 1;
    if (item.qty <= 0) cart = cart.filter(i => i.id !== +dec);
    saveCart(); updateCartUI();
  }
  if (rem) {
    cart = cart.filter(i => i.id !== +rem);
    saveCart(); updateCartUI();
    showToast('Removed from bag');
  }
});

/* ========== OPEN / CLOSE CART ========== */
function openCart() {
  cartSidebar.classList.add('show');
  cartOverlay.classList.add('show');
  document.body.style.overflow = 'hidden';
}
function closeCart() {
  cartSidebar.classList.remove('show');
  cartOverlay.classList.remove('show');
  document.body.style.overflow = '';
}

$('#cartBtn').addEventListener('click', openCart);
$('#closeCart').addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

$('#checkoutBtn').addEventListener('click', () => {
  if (cart.length === 0) return showToast('Your bag is empty');
  showToast('Redirecting to checkout...');
  setTimeout(() => {
    cart = []; saveCart(); updateCartUI();
    closeCart();
    showToast('Order placed! (demo)');
  }, 1200);
});

/* ========== PRODUCT MODAL ========== */
function openModal(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;

  productModal.innerHTML = `
    <button class="modal-close" id="modalClose"><i class="fas fa-times"></i></button>
    <div class="modal-image">
      <img src="https://picsum.photos/seed/${p.seed}/700/900" alt="${p.name}">
    </div>
    <div class="modal-content">
      <div class="product-cat">${p.category}</div>
      <h2>${p.name}</h2>
      <div class="product-rating">
        <i class="fas fa-star"></i><span>${p.rating} · ${p.reviews} reviews</span>
      </div>
      <div class="modal-price">$${p.price}</div>
      <p>${p.desc}</p>
      <div class="modal-actions">
        <button class="btn btn-primary" id="modalAddBtn">Add to Bag</button>
        <button class="btn btn-ghost" id="modalCloseBtn">Close</button>
      </div>
    </div>
  `;

  modalOverlay.classList.add('show');
  document.body.style.overflow = 'hidden';

  $('#modalClose').addEventListener('click', closeModal);
  $('#modalCloseBtn').addEventListener('click', closeModal);
  $('#modalAddBtn').addEventListener('click', () => {
    addToCart(p.id);
    closeModal();
    openCart();
  });
}

function closeModal() {
  modalOverlay.classList.remove('show');
  document.body.style.overflow = '';
}

modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});

/* ========== PRODUCT CLICK ========== */
productsGrid.addEventListener('click', (e) => {
  const addBtn = e.target.closest('[data-add]');
  if (addBtn) {
    e.stopPropagation();
    addToCart(+addBtn.dataset.add);
    return;
  }
  const card = e.target.closest('.product-card');
  if (card) openModal(+card.dataset.id);
});

/* ========== TOAST ========== */
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

/* ========== ESC KEY ========== */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
    closeCart();
  }
});

/* ========== INIT ========== */
renderProducts();
updateCartUI();