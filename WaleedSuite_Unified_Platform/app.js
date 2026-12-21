(function () {
  "use strict";

  const WA = "923094686025";
  const STORAGE_KEY = "waleedsuite_cart_v1";

  /* ========== PRODUCTS WITH ONLINE IMAGES ========== */
  const PRODUCTS = [
    { id:"p-01", name:"AeroMesh Running Shoes", cat:"Footwear", pkr:14500, usd:85, desc:"Breathable knit trainers for daily road runs.", img:"https://picsum.photos/seed/ws-shoes-01/600/400" },
    { id:"p-02", name:"ChronoPulse Smart Watch", cat:"Electronics", pkr:22900, usd:130, desc:"AMOLED fitness tracker with 9-day battery.", img:"https://picsum.photos/seed/ws-watch-02/600/400" },
    { id:"p-03", name:"Nordic Linen Overshirt", cat:"Apparel", pkr:6800, usd:42, desc:"Relaxed woven overshirt in slate charcoal.", img:"https://picsum.photos/seed/ws-shirt-03/600/400" },
    { id:"p-04", name:"BrewCraft Pour-Over Set", cat:"Home & Living", pkr:9400, usd:58, desc:"Borosilicate carafe with precision gooseneck kettle.", img:"https://picsum.photos/seed/ws-coffee-04/600/400" },
    { id:"p-05", name:"Studio ANC Wireless Pods", cat:"Electronics", pkr:16200, usd:96, desc:"Low-latency earbuds with dual-mic call clarity.", img:"https://picsum.photos/seed/ws-pods-05/600/400" },
    { id:"p-06", name:"TrailVault 28L Backpack", cat:"Accessories", pkr:11800, usd:70, desc:"Water-resistant commuter pack with 16-inch sleeve.", img:"https://picsum.photos/seed/ws-backpack-06/600/400" },
    { id:"p-07", name:"Velvet Matte Hoodie", cat:"Apparel", pkr:7500, usd:48, desc:"Heavyweight 420gsm cotton fleece hoodie.", img:"https://picsum.photos/seed/ws-hoodie-07/600/400" },
    { id:"p-08", name:"LumbarMesh Ergonomic Chair", cat:"Workspace", pkr:38500, usd:220, desc:"Breathable mesh task chair with 4D armrests.", img:"https://picsum.photos/seed/ws-chair-08/600/400" },
    { id:"p-09", name:"KeyForge Mechanical Board", cat:"Electronics", pkr:19400, usd:115, desc:"Hot-swappable 75% wireless keyboard.", img:"https://picsum.photos/seed/ws-keyboard-09/600/400" },
    { id:"p-10", name:"Solis Polarized Aviators", cat:"Accessories", pkr:5900, usd:36, desc:"UV400 lightweight frames with hard case.", img:"https://picsum.photos/seed/ws-sunglasses-10/600/400" },
    { id:"p-11", name:"TerraClay Dinner Set (16pc)", cat:"Home & Living", pkr:13200, usd:78, desc:"Matte stoneware plates and bowls for 4.", img:"https://picsum.photos/seed/ws-dinner-11/600/400" },
    { id:"p-12", name:"Apex Hydration Flask 1L", cat:"Accessories", pkr:4200, usd:26, desc:"Vacuum-insulated stainless steel bottle.", img:"https://picsum.photos/seed/ws-flask-12/600/400" },
    { id:"p-13", name:"KnitWeave Polo Shirt", cat:"Apparel", pkr:5400, usd:34, desc:"Structured pique polo for smart-casual wear.", img:"https://picsum.photos/seed/ws-polo-13/600/400" },
    { id:"p-14", name:"DeskGlow Monitor Lightbar", cat:"Workspace", pkr:8900, usd:54, desc:"Asymmetric glare-free task bar with dial.", img:"https://picsum.photos/seed/ws-lightbar-14/600/400" },
    { id:"p-15", name:"StridePro Court Sneakers", cat:"Footwear", pkr:12600, usd:74, desc:"Cushioned leather-blend everyday court shoes.", img:"https://picsum.photos/seed/ws-sneakers-15/600/400" },
    { id:"p-16", name:"SafeCharge 100W GaN Hub", cat:"Electronics", pkr:10500, usd:62, desc:"4-port fast charger for laptop and phones.", img:"https://picsum.photos/seed/ws-charger-16/600/400" }
  ];

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);

  /* ========== TOAST ========== */
  let toastTimer;
  function showToast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
  }

  /* ========== TABS ========== */
  const tabs = $$(".tab");
  const views = $$(".view");
  tabs.forEach((t) => t.addEventListener("click", () => {
    tabs.forEach((x) => x.classList.remove("active"));
    views.forEach((v) => v.classList.remove("active"));
    t.classList.add("active");
    const view = document.getElementById("view-" + t.dataset.view);
    if (view) view.classList.add("active");
  }));

  /* ========== CART (persistent) ========== */
  let cart = new Map();
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    saved.forEach(({ id, qty }) => {
      const item = PRODUCTS.find((p) => p.id === id);
      if (item && qty > 0) cart.set(id, { item, qty });
    });
  } catch (e) { /* ignore */ }

  function saveCart() {
    const arr = [];
    cart.forEach(({ item, qty }) => arr.push({ id: item.id, qty }));
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(arr)); } catch (e) {}
  }

  function cartTotalQty() {
    let n = 0; cart.forEach(({ qty }) => n += qty); return n;
  }
  function cartTotalPkr() {
    let t = 0; cart.forEach(({ item, qty }) => t += item.pkr * qty); return t;
  }

  function updateCartBadge() {
    const countEl = $("#cart-count");
    if (countEl) {
      countEl.textContent = String(cartTotalQty());
      countEl.classList.remove("cart-bounce");
      void countEl.offsetWidth;
      countEl.classList.add("cart-bounce");
    }
  }

  function renderCart() {
    const body = $("#cart-items");
    const totalEl = $("#cart-total");
    const waBtn = $("#cart-wa-btn");
    if (!body) return;

    body.innerHTML = "";
    if (cart.size === 0) {
      body.innerHTML = `
        <div class="cart-empty">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
          <div><strong>Your cart is empty</strong></div>
          <div style="font-size:12px;margin-top:4px;">Add products from the store</div>
        </div>
      `;
    } else {
      const lines = [];
      cart.forEach(({ item, qty }) => {
        lines.push(`${item.name} x${qty}`);
        const row = document.createElement("div");
        row.className = "cart-row";
        row.innerHTML = `
          <img src="${item.img}" alt="${item.name}" loading="lazy" onerror="this.onerror=null;this.src='https://picsum.photos/seed/${item.id}/100/100'" />
          <div class="cart-row-info">
            <strong>${item.name}</strong>
            <small>x${qty} · PKR ${(item.pkr * qty).toLocaleString()}</small>
          </div>
        `;
        const rm = document.createElement("button");
        rm.className = "btn btn-ghost";
        rm.textContent = "×";
        rm.style.padding = "6px 12px";
        rm.title = "Remove";
        rm.addEventListener("click", () => {
          cart.delete(item.id);
          saveCart();
          renderCart();
          updateCartBadge();
          showToast(`${item.name} removed`);
        });
        row.appendChild(rm);
        body.appendChild(row);
      });
    }

    if (totalEl) totalEl.textContent = `PKR ${cartTotalPkr().toLocaleString()}`;

    if (waBtn) {
      const lines = [];
      cart.forEach(({ item, qty }) => lines.push(`${item.name} x${qty}`));
      const msg = lines.length
        ? `Order from WaleedSuite: ${lines.join(", ")} (Total PKR ${cartTotalPkr().toLocaleString()})`
        : "Hi Waleed, I want to inquire about WaleedSuite.";
      waBtn.href = `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
    }

    updateCartBadge();
  }

  function addToCart(id) {
    const item = PRODUCTS.find((p) => p.id === id);
    if (!item) return;
    const cur = cart.get(id) || { item, qty: 0 };
    cur.qty += 1;
    cart.set(id, cur);
    saveCart();
    renderCart();
    showToast(`${item.name} added to cart`);
  }

  /* ========== DRAWER ========== */
  const drawer = $("#cart-drawer");
  const drawerOverlay = $("#drawer-overlay");

  function openDrawer() {
    drawer?.classList.add("open");
    drawer?.setAttribute("aria-hidden", "false");
    drawerOverlay?.classList.add("show");
    document.body.style.overflow = "hidden";
  }
  function closeDrawer() {
    drawer?.classList.remove("open");
    drawer?.setAttribute("aria-hidden", "true");
    drawerOverlay?.classList.remove("show");
    document.body.style.overflow = "";
  }

  $("#open-cart-btn")?.addEventListener("click", openDrawer);
  $("#close-cart-btn")?.addEventListener("click", closeDrawer);
  drawerOverlay?.addEventListener("click", closeDrawer);

  /* ========== STORE ========== */
  let activeCat = "All";
  const grid = $("#product-grid");
  const search = $("#store-search");

  function drawStore() {
    if (!grid) return;
    const q = (search?.value || "").trim().toLowerCase();
    const list = PRODUCTS.filter((p) =>
      (activeCat === "All" || p.cat === activeCat) &&
      (!q || p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q))
    );

    grid.innerHTML = "";
    if (list.length === 0) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:var(--muted);">
        <strong>No products found</strong><br><small>Try a different search or category.</small>
      </div>`;
      return;
    }

    list.forEach((p) => {
      const card = document.createElement("article");
      card.className = "p-card";
      card.dataset.id = p.id;
      card.innerHTML = `
        <img src="${p.img}" alt="${p.name}" loading="lazy"
             onerror="this.onerror=null;this.src='https://picsum.photos/seed/${p.id}/600/400'" />
        <div class="p-body">
          <span class="p-cat">${p.cat}</span>
          <h4>${p.name}</h4>
          <p>${p.desc}</p>
          <div class="p-foot">
            <strong>PKR ${p.pkr.toLocaleString()}</strong>
            <button class="btn btn-accent" data-add="${p.id}">Add</button>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  grid?.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add]");
    if (addBtn) {
      e.stopPropagation();
      addToCart(addBtn.dataset.add);
      return;
    }
    const card = e.target.closest(".p-card");
    if (card) openProductModal(card.dataset.id);
  });

  $$("#store-chips .chip").forEach((ch) => ch.addEventListener("click", () => {
    $$("#store-chips .chip").forEach((x) => x.classList.remove("active"));
    ch.classList.add("active");
    activeCat = ch.dataset.cat || "All";
    drawStore();
  }));
  search?.addEventListener("input", drawStore);

  /* ========== PRODUCT MODAL ========== */
  const modalOverlay = $("#product-modal");
  const modalContent = $("#product-modal-content");

  function openProductModal(id) {
    const p = PRODUCTS.find((x) => x.id === id);
    if (!p || !modalContent) return;

    modalContent.innerHTML = `
      <img src="${p.img}" alt="${p.name}" class="modal-img"
           onerror="this.onerror=null;this.src='https://picsum.photos/seed/${p.id}-big/900/560'" />
      <div class="modal-body">
        <span class="p-cat">${p.cat}</span>
        <h2>${p.name}</h2>
        <div class="modal-price">PKR ${p.pkr.toLocaleString()} <small>~ $${p.usd}</small></div>
        <p>${p.desc}</p>
        <div class="modal-actions">
          <button class="btn btn-accent" id="modal-add-btn">Add to Cart</button>
          <button class="btn btn-ghost" id="modal-close-btn">Close</button>
        </div>
      </div>
    `;

    modalOverlay.classList.add("show");
    document.body.style.overflow = "hidden";

    $("#modal-add-btn").addEventListener("click", () => {
      addToCart(p.id);
      closeProductModal();
      openDrawer();
    });
    $("#modal-close-btn").addEventListener("click", closeProductModal);
  }

  function closeProductModal() {
    modalOverlay?.classList.remove("show");
    document.body.style.overflow = "";
  }

  modalOverlay?.addEventListener("click", (e) => {
    if (e.target === modalOverlay) closeProductModal();
  });

  /* ========== ESC KEY ========== */
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProductModal();
      closeDrawer();
    }
  });

  /* ========== SaaS EVENT SIMULATOR ========== */
  let aiRuns = 4920;
  const simulatedEvents = [
    { title: "Webhook Sync", body: "Tenant checkout & ERP stock updated." },
    { title: "Tenant Onboarded", body: "New workspace provisioned with RBAC defaults." },
    { title: "Payment Success", body: "Subscription renewed for 12 active tenants." },
    { title: "Alert Triggered", body: "Inventory threshold breached for 3 SKUs." },
    { title: "Report Generated", body: "Daily revenue digest emailed to admins." }
  ];

  $("#simulate-event-btn")?.addEventListener("click", () => {
    const feed = $("#saas-feed");
    if (!feed) return;
    const ev = simulatedEvents[Math.floor(Math.random() * simulatedEvents.length)];
    const li = document.createElement("li");
    li.innerHTML = `<strong>${ev.title}</strong> — ${ev.body}`;
    feed.prepend(li);
    aiRuns += 15;
    const el = $("#kpi-ai");
    if (el) el.textContent = aiRuns.toLocaleString();
    showToast("New event simulated");
  });

  /* ========== ERP LEDGER ========== */
  $("#erp-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const item = ($("#erp-item")?.value || "").trim();
    const qty = Math.max(1, Number($("#erp-qty")?.value || 1));
    const rate = Math.max(1, Number($("#erp-rate")?.value || 1));
    if (!item) return;

    const tbody = $("#erp-tbody");
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${escapeHtml(item)}</td>
      <td>${qty}</td>
      <td>PKR ${rate.toLocaleString()}</td>
      <td>PKR ${(qty * rate).toLocaleString()}</td>
    `;
    tbody?.prepend(tr);
    e.target.reset();
    showToast(`Added: ${item}`);
  });

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  /* ========== AI SIMULATOR ========== */
  $("#ai-run")?.addEventListener("click", () => {
    const preset = $("#ai-preset")?.value || "Quote Builder";
    const prompt = ($("#ai-prompt")?.value || "New client inquiry").trim();
    const out = $("#ai-output");
    if (!out) return;

    out.classList.remove("success");
    out.textContent = "Running workflow...";

    setTimeout(() => {
      const responses = {
        "Quote Builder": `[${preset}] Routed "${prompt}" -> Generated summary, checked stock, and queued WhatsApp handoff.`,
        "Order Tracker": `[${preset}] Looked up "${prompt}" -> Status: Dispatched, ETA 2 days, tracking link sent.`,
        "ERP Digest": `[${preset}] Compiled "${prompt}" -> 12 new orders, 3 low-stock alerts, PKR 245,000 in pending invoices.`
      };
      out.textContent = responses[preset] || `[${preset}] Processed "${prompt}" successfully.`;
      out.classList.add("success");
      showToast("Workflow completed");
    }, 500);
  });

  /* ========== TENANT SELECTOR (cosmetic) ========== */
  $("#tenant-select")?.addEventListener("change", (e) => {
    showToast(`Switched workspace: ${e.target.value}`);
  });

  /* ========== INIT ========== */
  drawStore();
  renderCart();
})();