/* =========================================================
   WALEED RAJPOOT DIGITAL STUDIO — INTERACTIVE LOGIC
   ========================================================= */

const WALEED_WHATSAPP = "923094686025";

// 1. LIVE WORKING PROJECTS (connected to existing repository folders)
const systemsData = [
    {
        title: "OmniText & Media Studio",
        category: "tools",
        folder: "OmniText_Media_Studio",
        desc: "Browser-based utility suite with text tools, OCR image reading, QR code generator, and media helpers.",
        tags: ["Utility Tools", "AI OCR", "QR Generator", "Fast"]
    },
    {
        title: "DevCalc Utility Engine",
        category: "tools",
        folder: "DevCalc_Utility_Engine",
        desc: "Everyday developer and business calculators: password generator, currency converter, age calculator, and JSON formatter.",
        tags: ["Calculators", "Password Tool", "Currency FX", "JSON"]
    },
    {
        title: "ShopEase Online Store",
        category: "ecommerce",
        folder: "Ecommerce_Project",
        desc: "E-commerce storefront with slide-over cart, category filters, countdown offers, and product reviews.",
        tags: ["E-Commerce", "Cart Drawer", "Filters", "Responsive"]
    },
    {
        title: "Vogue Fashion Boutique",
        category: "ecommerce",
        folder: "Fashan web project",
        desc: "Modern fashion store layout with clean product grids, quick-add flow, and mobile-friendly shopping.",
        tags: ["Fashion Store", "Lookbook", "Mobile Ready"]
    },
    {
        title: "Nexa B2B SaaS Platform",
        category: "saas",
        folder: "Nexa web Project",
        desc: "Dark-theme software and agency website featuring structured pricing tiers and clear inquiry flows.",
        tags: ["SaaS UI", "B2B", "Pricing Tiers"]
    },
    {
        title: "Gourmet Bistro Restaurant",
        category: "hospitality",
        folder: "Resturant web project",
        desc: "Restaurant website with categorized menus, highlights, and a clean table booking experience.",
        tags: ["Restaurant", "Digital Menu", "Booking"]
    },
    {
        title: "Developer Portfolio Lab",
        category: "portfolio",
        folder: "My Portfolio",
        desc: "Personal developer portfolio showcasing skills, projects, and technical experience.",
        tags: ["Portfolio", "Clean UI", "Responsive"]
    },
    {
        title: "Living Digital Universe (3D)",
        category: "portfolio",
        folder: "Portfolio",
        desc: "Interactive 3D creative portfolio demonstrating spatial layouts and visual web engineering.",
        tags: ["3D Design", "Interactive", "Creative"]
    }
];

// 2. DESIGN GALLERY (Pics/1.jpg to Pics/44.jpg)
const blueprintsData = [
    // AI & SaaS
    { title: "Cognitive AI Agent Platform", cat: "saas", img: "Pics/1.jpg" },
    { title: "CyberWatch Cloud Security", cat: "saas", img: "Pics/2.jpg" },
    { title: "DevFlow Analytics Dashboard", cat: "saas", img: "Pics/3.jpg" },
    { title: "Synthesia Voice AI Console", cat: "saas", img: "Pics/4.jpg" },
    { title: "HyperScale Cluster Hub", cat: "saas", img: "Pics/5.jpg" },
    { title: "TaskGrid Sprint Manager", cat: "saas", img: "Pics/6.jpg" },
    { title: "BioSync Health Portal", cat: "saas", img: "Pics/7.jpg" },
    { title: "CryptoLedger Trading Desk", cat: "saas", img: "Pics/8.jpg" },
    { title: "Vortex Data Pipeline", cat: "saas", img: "Pics/9.jpg" },
    { title: "OmniCRM Customer Manager", cat: "saas", img: "Pics/10.jpg" },
    { title: "NexusPay Billing Gateway", cat: "saas", img: "Pics/11.jpg" },
    // E-Commerce
    { title: "Velvet Luxe Fashion Store", cat: "ecom", img: "Pics/12.jpg" },
    { title: "AeroSprint Sneaker Store", cat: "ecom", img: "Pics/13.jpg" },
    { title: "Nordic Furniture Studio", cat: "ecom", img: "Pics/14.jpg" },
    { title: "Geneva Chrono Watch Store", cat: "ecom", img: "Pics/15.jpg" },
    { title: "PureBotanics Skincare", cat: "ecom", img: "Pics/16.jpg" },
    { title: "VoltRide Electric Bikes", cat: "ecom", img: "Pics/17.jpg" },
    { title: "Solitaire Diamond Boutique", cat: "ecom", img: "Pics/18.jpg" },
    { title: "BrewArtisan Coffee Store", cat: "ecom", img: "Pics/19.jpg" },
    { title: "Acoustix Audio Gear", cat: "ecom", img: "Pics/20.jpg" },
    { title: "UrbanEdge Streetwear", cat: "ecom", img: "Pics/21.jpg" },
    { title: "Vanguard Outdoor Gear", cat: "ecom", img: "Pics/22.jpg" },
    // Business & Agency
    { title: "Apex Horizon Advisory", cat: "agency", img: "Pics/23.jpg" },
    { title: "Atelier Vanguard Architecture", cat: "agency", img: "Pics/24.jpg" },
    { title: "Blackstone Capital Fund", cat: "agency", img: "Pics/25.jpg" },
    { title: "Sterling Legal Counsel", cat: "agency", img: "Pics/26.jpg" },
    { title: "Belgravia Real Estate", cat: "agency", img: "Pics/27.jpg" },
    { title: "PulseMedia Growth Agency", cat: "agency", img: "Pics/28.jpg" },
    { title: "Polaris Logistics", cat: "agency", img: "Pics/29.jpg" },
    { title: "Helios Solar Energy", cat: "agency", img: "Pics/30.jpg" },
    { title: "McKinley Consulting", cat: "agency", img: "Pics/31.jpg" },
    { title: "CyberSec Defense Lab", cat: "agency", img: "Pics/32.jpg" },
    { title: "Krypton Web3 Foundation", cat: "agency", img: "Pics/33.jpg" },
    // Local & Specialty
    { title: "PrimeDry Steakhouse", cat: "services", img: "Pics/34.jpg" },
    { title: "Ginza Omakase Dining", cat: "services", img: "Pics/35.jpg" },
    { title: "Trattoria Romana Pizza", cat: "services", img: "Pics/36.jpg" },
    { title: "Kyoto Zen Matcha Lounge", cat: "services", img: "Pics/37.jpg" },
    { title: "IronDistrict Taproom", cat: "services", img: "Pics/38.jpg" },
    { title: "Le Croissant Bakery", cat: "services", img: "Pics/39.jpg" },
    { title: "Aura Dental Clinic", cat: "services", img: "Pics/40.jpg" },
    { title: "Silverstone Car Hire", cat: "services", img: "Pics/41.jpg" },
    { title: "Azure Coast Resort", cat: "services", img: "Pics/42.jpg" },
    { title: "Horizon Yacht Charter", cat: "services", img: "Pics/43.jpg" },
    { title: "Equinox Fitness Club", cat: "services", img: "Pics/44.jpg" }
];

/* Helpers */
function openWhatsApp(rawText) {
    const encoded = encodeURIComponent(rawText);
    window.open(`https://wa.me/${WALEED_WHATSAPP}?text=${encoded}`, "_blank", "noopener");
}

function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, m => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[m]));
}

/* =========================================================
   RENDER LIVE PROJECTS
   ========================================================= */
const systemsGrid = document.getElementById("systems-grid");

function renderLiveSystems(data) {
    systemsGrid.innerHTML = "";
    if (!data.length) {
        systemsGrid.innerHTML = `<p class="empty-state">No projects matched your search. Try another keyword.</p>`;
        return;
    }
    data.forEach(sys => {
        const safeUrl = encodeURI(`./${sys.folder}/index.html`);
        const safeTitle = escapeHtml(sys.title);
        const card = document.createElement("article");
        card.className = "system-card";
        card.innerHTML = `
            <div>
                <div class="sys-header">
                    <span class="sys-cat">${escapeHtml(sys.category)}</span>
                    <span class="sys-live">LIVE DEMO</span>
                </div>
                <h3>${safeTitle}</h3>
                <p>${escapeHtml(sys.desc)}</p>
                <div class="tag-box">
                    ${sys.tags.map(t => `<span class="tech-tag">${escapeHtml(t)}</span>`).join("")}
                </div>
            </div>
            <div class="card-actions">
                <button class="btn btn-primary" data-preview="${safeUrl}" data-title="${safeTitle}">
                    <i class="fa-solid fa-play"></i> Preview
                </button>
                <a href="${safeUrl}" target="_blank" rel="noopener" class="btn btn-secondary">
                    <i class="fa-solid fa-arrow-up-right-from-square"></i> Open
                </a>
            </div>
        `;
        card.querySelector("[data-preview]").addEventListener("click", () => launchSandbox(safeUrl, sys.title));
        systemsGrid.appendChild(card);
    });
}

const sysPills = document.querySelectorAll("#system-pills .pill");
sysPills.forEach(pill => {
    pill.addEventListener("click", () => {
        sysPills.forEach(p => p.classList.remove("active"));
        pill.classList.add("active");
        const cat = pill.dataset.cat;
        renderLiveSystems(cat === "all" ? systemsData : systemsData.filter(s => s.category === cat));
    });
});

document.getElementById("system-query").addEventListener("input", (e) => {
    const q = e.target.value.trim().toLowerCase();
    renderLiveSystems(systemsData.filter(s =>
        s.title.toLowerCase().includes(q) ||
        s.desc.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.tags.some(t => t.toLowerCase().includes(q))
    ));
});

/* =========================================================
   RENDER DESIGN GALLERY
   ========================================================= */
const galleryGrid = document.getElementById("gallery-grid");

function renderBlueprints(data) {
    galleryGrid.innerHTML = "";
    data.forEach(item => {
        const card = document.createElement("div");
        card.className = "gallery-card";
        card.addEventListener("click", () => openLightbox(item.img, item.title));
        card.innerHTML = `
            <img class="gallery-thumb" src="${item.img}" alt="${escapeHtml(item.title)}" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80';">
            <div class="gallery-info">
                <span>${escapeHtml(item.cat.toUpperCase())}</span>
                <h4>${escapeHtml(item.title)}</h4>
            </div>
        `;
        galleryGrid.appendChild(card);
    });
}

const gTabs = document.querySelectorAll("#gallery-tabs .g-tab");
gTabs.forEach(tab => {
    tab.addEventListener("click", () => {
        gTabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        const f = tab.dataset.filter;
        renderBlueprints(f === "all" ? blueprintsData : blueprintsData.filter(b => b.cat === f));
    });
});

/* =========================================================
   LIGHTBOX MODAL
   ========================================================= */
const lbModal = document.getElementById("lightbox-modal");
const lbImg = document.getElementById("lightbox-img");
const lbCap = document.getElementById("lightbox-caption");
const lbWa = document.getElementById("lightbox-wa");

function openLightbox(src, title) {
    lbImg.src = src;
    lbCap.textContent = title;
    const msg = encodeURIComponent(`Hello Waleed Rajpoot, I like the "${title}" design from your gallery and would like to discuss something similar.`);
    lbWa.href = `https://wa.me/${WALEED_WHATSAPP}?text=${msg}`;
    lbModal.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeLightbox() {
    lbModal.classList.remove("active");
    document.body.style.overflow = "";
}

/* =========================================================
   MULTI-DEVICE SANDBOX PREVIEW
   ========================================================= */
const sbModal = document.getElementById("sandbox-modal");
const sbFrame = document.getElementById("sb-frame");
const sbShell = document.getElementById("sandbox-shell");
const sbViewport = document.getElementById("sb-viewport");
const sbUrl = document.getElementById("sb-url");
const sbExt = document.getElementById("sb-ext");

function launchSandbox(url, title) {
    sbFrame.src = url;
    sbUrl.textContent = title || url;
    sbExt.href = url;
    sbModal.classList.add("active");
    sbModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function closeSandbox() {
    sbModal.classList.remove("active");
    sbModal.setAttribute("aria-hidden", "true");
    sbFrame.src = "";
    document.body.style.overflow = "";
}

document.getElementById("sb-close").onclick = closeSandbox;
document.getElementById("sandbox-backdrop").onclick = closeSandbox;
document.getElementById("sb-reload").onclick = () => { if (sbFrame.src) sbFrame.src = sbFrame.src; };
document.getElementById("sb-max").onclick = () => sbShell.classList.toggle("fullscreen");

document.querySelectorAll(".sb-dev-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".sb-dev-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        sbViewport.className = `sandbox-viewport ${btn.dataset.dev}`;
    });
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        if (lbModal.classList.contains("active")) closeLightbox();
        if (sbModal.classList.contains("active")) closeSandbox();
    }
});

/* =========================================================
   PRICING & MONTHLY CARE WHATSAPP ACTIONS
   ========================================================= */
function orderPackage(pkgName, usdPrice, pkrPrice) {
    const msg =
`Hello Waleed Rajpoot,

I would like to discuss the *${pkgName}* service:
- Starting Price: PKR ${pkrPrice.toLocaleString()} ($${usdPrice} USD)

Please let me know how we can get started.`;
    openWhatsApp(msg);
}

function orderCustom() {
    const msg =
`Hello Waleed Rajpoot,

I have a custom project / product idea and would like to discuss the requirements and quote with you.`;
    openWhatsApp(msg);
}

function orderCarePlan(planName, usdPrice, pkrPrice, testingInfo) {
    const msg =
`Hello Waleed Rajpoot,

I am interested in the *${planName}* (minimum 3 months):
- Price: PKR ${pkrPrice.toLocaleString()}/month ($${usdPrice}/month)
- Includes: ${testingInfo} + minor bug fixes

Please share the next steps to start.`;
    openWhatsApp(msg);
}

/* =========================================================
   INTERACTIVE COST ESTIMATOR (EXACT UPDATED RATES)
   ========================================================= */
const BASE_PRICES = {
    bug_minor: { usd: 15, pkr: 4000 },
    bug_deep:  { usd: 50, pkr: 9000 },
    landing:   { usd: 100, pkr: 17000 },
    business:  { usd: 220, pkr: 35000 },
    ecommerce: { usd: 450, pkr: 60000 },
    software:  { usd: 600, pkr: 100000 },
    saas:      { usd: 1200, pkr: 200000 },
    ai_bot:    { usd: 200, pkr: 30000 },
    ai_agent:  { usd: 300, pkr: 50000 }
};

let totalQuoteUSD = 100;
let totalQuotePKR = 17000;

function updateLiveQuote() {
    const select = document.getElementById("calc-category");
    const base = BASE_PRICES[select.value] || BASE_PRICES.landing;

    let addonsUSD = 0;
    let addonsPKR = 0;

    if (document.getElementById("mod-ai").checked)    { addonsUSD += 50; addonsPKR += 14000; }
    if (document.getElementById("mod-wa").checked)    { addonsUSD += 15; addonsPKR += 4000; }
    if (document.getElementById("mod-cart").checked)  { addonsUSD += 30; addonsPKR += 8500; }
    if (document.getElementById("mod-speed").checked) { addonsUSD += 20; addonsPKR += 5500; }
    if (document.getElementById("mod-theme").checked) { addonsUSD += 15; addonsPKR += 4000; }
    if (document.getElementById("mod-seo").checked)   { addonsUSD += 25; addonsPKR += 7000; }

    totalQuoteUSD = base.usd + addonsUSD;
    totalQuotePKR = base.pkr + addonsPKR;

    document.getElementById("quote-usd").innerText = `$${totalQuoteUSD.toLocaleString()} USD`;
    document.getElementById("quote-pkr").innerText = `(~ PKR ${totalQuotePKR.toLocaleString()})`;
}

function dispatchQuoteToWhatsApp() {
    const select = document.getElementById("calc-category");
    const objName = select.options[select.selectedIndex].text;

    const addons = [];
    if (document.getElementById("mod-ai").checked)    addons.push("AI Integration");
    if (document.getElementById("mod-wa").checked)    addons.push("WhatsApp Lead/Order Flow");
    if (document.getElementById("mod-cart").checked)  addons.push("Cart & Filters");
    if (document.getElementById("mod-speed").checked) addons.push("Speed Optimization");
    if (document.getElementById("mod-theme").checked) addons.push("Dark / Light Mode");
    if (document.getElementById("mod-seo").checked)   addons.push("Basic Technical SEO");

    const msg =
`Hello Waleed Rajpoot,

I used the Cost Estimator on your website:
- Service: ${objName}
- Add-ons: ${addons.length ? addons.join(", ") : "None"}
- Estimated Total: PKR ${totalQuotePKR.toLocaleString()} ($${totalQuoteUSD.toLocaleString()} USD)

I would like to discuss this project with you.`;
    openWhatsApp(msg);
}

/* =========================================================
   CONTACT FORM DISPATCH
   ========================================================= */
function handleFormDispatch(e) {
    e.preventDefault();
    const name = document.getElementById("c-name").value.trim();
    const contact = document.getElementById("c-contact").value.trim();
    const service = document.getElementById("c-service").value;
    const notes = document.getElementById("c-message").value.trim();

    if (!name || !contact || !notes) {
        alert("Please fill out all required fields.");
        return;
    }

    const msg =
`Hello Waleed Rajpoot,

*New Inquiry from Your Website:*
- Name: ${name}
- Contact: ${contact}
- Service: ${service}
- Details: ${notes}

Please reply when available.`;
    openWhatsApp(msg);
}

/* =========================================================
   INITIALIZE
   ========================================================= */
renderLiveSystems(systemsData);
renderBlueprints(blueprintsData);
updateLiveQuote();
