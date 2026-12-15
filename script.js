/* =========================================================
   WALEED RAJPOOT // CYBERNETIC STUDIO LOGIC ENGINE
   ========================================================= */

// 1. DATA FOR THE 8 LIVE CLUSTERS (CONNECTED TO YOUR FOLDERS)
const systemsData = [
    {
        title: "OmniText & Media Intelligence Studio",
        category: "tools",
        folder: "OmniText_Media_Studio",
        desc: "Complete 12-tool client-side suite: Tesseract AI OCR, vector QR code generator & PNG downloader, content sanitizer, and Base64 engines.",
        tags: ["12 Tools", "AI OCR", "Vector QR", "Text Sanitizer", "Zero-Latency"]
    },
    {
        title: "DevCalc & Logic Utility Engine",
        category: "tools",
        folder: "DevCalc_Utility_Engine",
        desc: "Complete 12-calculator suite: Cryptographic entropy password vault, multi-currency USD to PKR FX rates, age chronology, and JSON formatters.",
        tags: ["12 Engines", "Security Vault", "Currency FX", "JSON Parser", "Pure Math"]
    },
    {
        title: "ShopEase Global Retail Platform",
        category: "ecommerce",
        folder: "Ecommerce_Project",
        desc: "Enterprise shopping platform featuring persistent cart drawers, product filters, flash sale countdown timers, and customer review matrix.",
        tags: ["E-Commerce", "Cart Drawer", "Product Filters", "Flash Sale", "State Engine"]
    },
    {
        title: "Vogue & Trend Fashion Boutique",
        category: "ecommerce",
        folder: "Fashan web project",
        desc: "High-fashion lookbook storefront designed with fluid responsive layouts, rapid quick-add workflows, and modern apparel aesthetics.",
        tags: ["Fashion Retail", "Lookbook Grid", "Fluid Viewports", "Fast Checkout"]
    },
    {
        title: "Nexa B2B SaaS & Tech Agency",
        category: "saas",
        folder: "Nexa web Project",
        desc: "Cybernetic dark-mode SaaS portal featuring multi-tiered pricing matrices, interactive conversion funnels, and enterprise components.",
        tags: ["SaaS Platform", "B2B Funnels", "Conversion CRO", "Dark Modern UI"]
    },
    {
        title: "Gourmet Bistro Dining & Reservation",
        category: "hospitality",
        folder: "Resturant web project",
        desc: "Full-service hospitality platform featuring seasonal chef menus, categorized courses, and automated customer table booking flows.",
        tags: ["Hospitality", "Interactive Menu", "Table Booking", "Reviews Matrix"]
    },
    {
        title: "Waleed Rajpoot Developer Lab",
        category: "portfolio",
        folder: "My Portfolio",
        desc: "Signature personal engineering portfolio verifying core technical proficiencies, client deliverables, and verified capabilities.",
        tags: ["Portfolio", "Code Architecture", "Glassmorphic UI", "Engineering Hub"]
    },
    {
        title: "Living Digital Universe (3D Portal)",
        category: "portfolio",
        folder: "Portfolio",
        desc: "Spatial 3D digital physics environment demonstrating advanced creative frontend web capabilities and interactive physics.",
        tags: ["3D Physics", "Creative Engineering", "Living Universe", "Signature Lab"]
    }
];

// 2. DATA FOR 44 REAL WEBSITE LANDING PAGE UI BLUEPRINTS (PICS/1.JPG TO PICS/44.JPG)
const blueprintsData = [
    // --- CATEGORY 1: AI & SAAS DASHBOARDS (Pics/1.jpg to Pics/11.jpg) ---
    { title: "Cognitive AI Agent SaaS Platform", cat: "saas", img: "Pics/1.jpg" },
    { title: "CyberWatch Cloud Security Dashboard", cat: "saas", img: "Pics/2.jpg" },
    { title: "DevFlow Real-Time Analytics UI", cat: "saas", img: "Pics/3.jpg" },
    { title: "Synthesia Neural AI Voice Console", cat: "saas", img: "Pics/4.jpg" },
    { title: "HyperScale Kubernetes Cluster Hub", cat: "saas", img: "Pics/5.jpg" },
    { title: "TaskGrid Agile Sprint Manager", cat: "saas", img: "Pics/6.jpg" },
    { title: "BioSync Health Telemetry Portal", cat: "saas", img: "Pics/7.jpg" },
    { title: "CryptoLedger Automated Trading Desk", cat: "saas", img: "Pics/8.jpg" },
    { title: "Vortex Big Data Streaming Pipeline", cat: "saas", img: "Pics/9.jpg" },
    { title: "OmniCRM Customer Lifecycle Manager", cat: "saas", img: "Pics/10.jpg" },
    { title: "NexusPay Global Billing Gateway", cat: "saas", img: "Pics/11.jpg" },

    // --- CATEGORY 2: E-COMMERCE & RETAIL STORES (Pics/12.jpg to Pics/22.jpg) ---
    { title: "Velvet Luxe Haute Couture Store", cat: "ecom", img: "Pics/12.jpg" },
    { title: "AeroSprint Performance Sneaker Hub", cat: "ecom", img: "Pics/13.jpg" },
    { title: "Nordic Minimalist Furniture Studio", cat: "ecom", img: "Pics/14.jpg" },
    { title: "Geneva Chrono Luxury Watch Store", cat: "ecom", img: "Pics/15.jpg" },
    { title: "PureBotanics Organic Skincare Lab", cat: "ecom", img: "Pics/16.jpg" },
    { title: "VoltRide Smart Electric Bicycle Web", cat: "ecom", img: "Pics/17.jpg" },
    { title: "Solitaire Fine Diamond Boutique", cat: "ecom", img: "Pics/18.jpg" },
    { title: "BrewArtisan Single-Origin Coffee Hub", cat: "ecom", img: "Pics/19.jpg" },
    { title: "Acoustix High-Res Audiophile Audio", cat: "ecom", img: "Pics/20.jpg" },
    { title: "UrbanEdge Streetwear Collection", cat: "ecom", img: "Pics/21.jpg" },
    { title: "Vanguard Tactical Outdoor Gear", cat: "ecom", img: "Pics/22.jpg" },

    // --- CATEGORY 3: AGENCY & CORPORATE PORTALS (Pics/23.jpg to Pics/33.jpg) ---
    { title: "Apex Horizon Corporate Advisory", cat: "agency", img: "Pics/23.jpg" },
    { title: "Atelier Vanguard Architecture Firm", cat: "agency", img: "Pics/24.jpg" },
    { title: "Blackstone Venture Capital Fund", cat: "agency", img: "Pics/25.jpg" },
    { title: "Sterling Legal Counsel & Litigation", cat: "agency", img: "Pics/26.jpg" },
    { title: "Belgravia Luxury Real Estate Estates", cat: "agency", img: "Pics/27.jpg" },
    { title: "PulseMedia Digital Growth Agency", cat: "agency", img: "Pics/28.jpg" },
    { title: "Polaris Supply Chain Logistics", cat: "agency", img: "Pics/29.jpg" },
    { title: "Helios Renewable Solar Energy Co", cat: "agency", img: "Pics/30.jpg" },
    { title: "McKinley Management Consulting Group", cat: "agency", img: "Pics/31.jpg" },
    { title: "CyberSec Defense & Penetration Lab", cat: "agency", img: "Pics/32.jpg" },
    { title: "Krypton Web3 Blockchain Foundation", cat: "agency", img: "Pics/33.jpg" },

    // --- CATEGORY 4: SPECIALIZED VERTICALS (Pics/34.jpg to Pics/44.jpg) ---
    { title: "PrimeDry Aged Steakhouse & Grill", cat: "services", img: "Pics/34.jpg" },
    { title: "Ginza Omakase Private Dining Lounge", cat: "services", img: "Pics/35.jpg" },
    { title: "Trattoria Romana Wood-Fired Pizza", cat: "services", img: "Pics/36.jpg" },
    { title: "Kyoto Zen Organic Matcha Tearoom", cat: "services", img: "Pics/37.jpg" },
    { title: "IronDistrict Craft Brewery & Taproom", cat: "services", img: "Pics/38.jpg" },
    { title: "Le Croissant French Artisan Bakery", cat: "services", img: "Pics/39.jpg" },
    { title: "Aura Dental Implantology Clinic", cat: "services", img: "Pics/40.jpg" },
    { title: "Silverstone Exotic Car Hire VIP", cat: "services", img: "Pics/41.jpg" },
    { title: "Azure Coast Resort & Spa Sanctuary", cat: "services", img: "Pics/42.jpg" },
    { title: "Horizon Yacht Charter Mediterranean", cat: "services", img: "Pics/43.jpg" },
    { title: "Equinox Fitness & Martial Arts Club", cat: "services", img: "Pics/44.jpg" }
];

/* =========================================================
   RENDER 8 LIVE SYSTEMS INTO SANDBOX CARDS
   ========================================================= */
const systemsGrid = document.getElementById("systems-grid");

function renderLiveSystems(data){
    systemsGrid.innerHTML = "";
    data.forEach(sys => {
        const safeUrl = encodeURI(`./${sys.folder}/index.html`);
        const card = document.createElement("article");
        card.className = "system-card";
        card.innerHTML = `
            <div>
                <div class="sys-header">
                    <span class="sys-cat">${sys.category}</span>
                    <span class="sys-live">LIVE VERIFIED</span>
                </div>
                <h3>${sys.title}</h3>
                <p>${sys.desc}</p>
                <div class="tag-box">
                    ${sys.tags.map(t => `<span class="tech-tag">${t}</span>`).join("")}
                </div>
            </div>
            <div class="card-actions">
                <button class="btn btn-primary" onclick="launchSandbox('${safeUrl}', '${sys.title}')">
                    <i class="fa-solid fa-play"></i> Live Sandbox
                </button>
                <a href="${safeUrl}" target="_blank" class="btn btn-secondary">
                    <i class="fa-solid fa-arrow-up-right-from-square"></i> Open
                </a>
            </div>
        `;
        systemsGrid.appendChild(card);
    });
}

// Category filter for 8 Systems
const sysPills = document.querySelectorAll("#system-pills .pill");
sysPills.forEach(pill => {
    pill.addEventListener("click", () => {
        sysPills.forEach(p => p.classList.remove("active"));
        pill.classList.add("active");
        const cat = pill.dataset.cat;
        renderLiveSystems(cat === "all" ? systemsData : systemsData.filter(s => s.category === cat));
    });
});

// Search input for 8 Systems
document.getElementById("system-query").addEventListener("input", (e) => {
    const q = e.target.value.toLowerCase();
    renderLiveSystems(systemsData.filter(s => 
        s.title.toLowerCase().includes(q) || 
        s.desc.toLowerCase().includes(q) ||
        s.tags.some(t => t.toLowerCase().includes(q))
    ));
});

/* =========================================================
   RENDER 44 REAL LANDING PAGE BLUEPRINTS GALLERY
   ========================================================= */
const galleryGrid = document.getElementById("gallery-grid");

function renderBlueprints(data){
    galleryGrid.innerHTML = "";
    data.forEach(item => {
        const card = document.createElement("div");
        card.className = "gallery-card";
        card.onclick = () => openLightbox(item.img, item.title);
        card.innerHTML = `
            <img class="gallery-thumb" src="${item.img}" alt="${item.title}" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80';">
            <div class="gallery-info">
                <span>${item.cat.toUpperCase()}</span>
                <h4>${item.title}</h4>
            </div>
        `;
        galleryGrid.appendChild(card);
    });
}

// Category filter for 44 Gallery
const gTabs = document.querySelectorAll("#gallery-tabs .g-tab");
gTabs.forEach(tab => {
    tab.addEventListener("click", () => {
        gTabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        const f = tab.dataset.filter;
        renderBlueprints(f === "all" ? blueprintsData : blueprintsData.filter(b => b.cat === f));
    });
});

// Lightbox controller
const lbModal = document.getElementById("lightbox-modal");
const lbImg = document.getElementById("lightbox-img");
const lbCap = document.getElementById("lightbox-caption");

function openLightbox(src, title){
    lbImg.src = src;
    lbCap.textContent = title;
    lbModal.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeLightbox(){
    lbModal.classList.remove("active");
    document.body.style.overflow = "";
}

/* =========================================================
   IN-BROWSER DEVICE SANDBOX RUNNER
   ========================================================= */
const sbModal = document.getElementById("sandbox-modal");
const sbFrame = document.getElementById("sb-frame");
const sbShell = document.getElementById("sandbox-shell");
const sbViewport = document.getElementById("sb-viewport");
const sbUrl = document.getElementById("sb-url");
const sbExt = document.getElementById("sb-ext");

function launchSandbox(url, title){
    sbFrame.src = url;
    sbUrl.textContent = `https://waleed-rajpoot.dev/${url.replace("./","")}`;
    sbExt.href = url;
    sbModal.classList.add("active");
    document.body.style.overflow = "hidden";
}

document.getElementById("sb-close").onclick = () => {
    sbModal.classList.remove("active");
    sbFrame.src = "";
    document.body.style.overflow = "";
};
document.getElementById("sandbox-backdrop").onclick = document.getElementById("sb-close").onclick;

document.getElementById("sb-reload").onclick = () => { if(sbFrame.src) sbFrame.src = sbFrame.src; };
document.getElementById("sb-max").onclick = () => sbShell.classList.toggle("fullscreen");

document.querySelectorAll(".sb-dev-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".sb-dev-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const dev = btn.dataset.dev;
        sbViewport.className = `sandbox-viewport ${dev}`;
    });
});

/* =========================================================
   1-CLICK WHATSAPP PACKAGE ORDER DISPATCHER (REALISTIC RATES)
   ========================================================= */
const WALEED_WHATSAPP = "923094686025";

function orderPackage(pkgName, usdPrice, pkrPrice){
    const msg = `Hello Waleed Rajpoot,%0A%0AI want to book the *${pkgName}* package from your digital studio:%0A- Package Price: $${usdPrice} USD (~ PKR ${pkrPrice.toLocaleString()})%0A- Status: Ready to discuss timeline & requirements%0A%0APlease let me know the next steps to start!`;
    window.open(`https://wa.me/${WALEED_WHATSAPP}?text=${msg}`, '_blank');
}

/* =========================================================
   INTERACTIVE QUOTE ESTIMATOR & WHATSAPP GENERATOR
   (Landing Page starting at PKR 25,000 / E-Com at PKR 60,000)
   ========================================================= */
let totalQuoteUSD = 90;
let totalQuotePKR = 25000;

function updateLiveQuote(){
    const select = document.getElementById("calc-category");
    const baseOption = select.options[select.selectedIndex];
    
    // Baseline mapped to professional market rates
    let baseUSD = 90;
    let basePKR = 25000;

    const val = baseOption.value;
    if(val === "landing") { baseUSD = 90; basePKR = 25000; }
    else if(val === "bug_minor") { baseUSD = 20; basePKR = 5500; }
    else if(val === "bug_deep") { baseUSD = 36; basePKR = 10000; }
    else if(val === "ecommerce") { baseUSD = 215; basePKR = 60000; }
    else if(val === "saas") { baseUSD = 450; basePKR = 125000; }
    else if(val === "custom") { baseUSD = 650; basePKR = 180000; }

    let addonsUSD = 0;
    let addonsPKR = 0;

    if(document.getElementById("mod-ai").checked) { addonsUSD += 50; addonsPKR += 14000; }
    if(document.getElementById("mod-wa").checked) { addonsUSD += 15; addonsPKR += 4000; }
    if(document.getElementById("mod-cart").checked) { addonsUSD += 30; addonsPKR += 8500; }
    if(document.getElementById("mod-speed").checked) { addonsUSD += 20; addonsPKR += 5500; }
    if(document.getElementById("mod-theme").checked) { addonsUSD += 15; addonsPKR += 4000; }
    if(document.getElementById("mod-seo").checked) { addonsUSD += 25; addonsPKR += 7000; }

    totalQuoteUSD = baseUSD + addonsUSD;
    totalQuotePKR = basePKR + addonsPKR;

    document.getElementById("quote-usd").innerText = `$${totalQuoteUSD} USD`;
    document.getElementById("quote-pkr").innerText = `(~ PKR ${totalQuotePKR.toLocaleString()})`;
}

function dispatchQuoteToWhatsApp(){
    const select = document.getElementById("calc-category");
    const objName = select.options[select.selectedIndex].text;

    let selectedAddons = [];
    if(document.getElementById("mod-ai").checked) selectedAddons.push("AI Workflow Integration");
    if(document.getElementById("mod-wa").checked) selectedAddons.push("WhatsApp Direct Checkout");
    if(document.getElementById("mod-cart").checked) selectedAddons.push("Slide-over Cart & Filters");
    if(document.getElementById("mod-speed").checked) selectedAddons.push("95+ PageSpeed Optimization");
    if(document.getElementById("mod-theme").checked) selectedAddons.push("Dark/Light Mode Theme");
    if(document.getElementById("mod-seo").checked) selectedAddons.push("Technical SEO Architecture");

    const addonsText = selectedAddons.length > 0 ? selectedAddons.join(", ") : "Standard Core Setup";

    const message = `Hello Waleed Rajpoot,%0A%0AI configured an automated project proposal on your digital studio:%0A- Requirement: ${objName}%0A- Selected Modules: ${addonsText}%0A- Estimated Investment: $${totalQuoteUSD} USD (PKR ${totalQuotePKR.toLocaleString()})%0A%0AI want to start this project with you directly.`;
    window.open(`https://wa.me/${WALEED_WHATSAPP}?text=${message}`, '_blank');
}

/* =========================================================
   CONTACT TERMINAL DISPATCHER TO WHATSAPP
   ========================================================= */
function handleFormDispatch(e){
    e.preventDefault();
    const name = document.getElementById("c-name").value.trim();
    const contact = document.getElementById("c-contact").value.trim();
    const service = document.getElementById("c-service").value;
    const notes = document.getElementById("c-message").value.trim();

    if(!name || !contact || !notes){
        alert("Please complete all required fields.");
        return;
    }

    const payload = `Hello Waleed Rajpoot,%0A%0A*New Project Brief from your Studio:*%0A- Client Name: ${name}%0A- Contact Info: ${contact}%0A- Service Required: ${service}%0A- Project Challenge: ${notes}%0A%0APlease review and connect back with me!`;
    window.open(`https://wa.me/${WALEED_WHATSAPP}?text=${payload}`, '_blank');
}

/* =========================================================
   INITIALIZATION
   ========================================================= */
renderLiveSystems(systemsData);
renderBlueprints(blueprintsData);
updateLiveQuote();