(function () {
    "use strict";

    const WHATSAPP_NUMBER = "923094686025";

    const RATES = {
        bug_minor: { label: "Small Bug Fix", usd: 15, pkr: 4000 },
        bug_deep: { label: "Major Bug / Broken System", usd: 50, pkr: 9000 },
        landing: { label: "Landing Page", usd: 100, pkr: 17000 },
        business: { label: "Business Website", usd: 220, pkr: 35000 },
        ecommerce: { label: "E-Commerce Store", usd: 450, pkr: 60000 },
        software: { label: "Business Software", usd: 600, pkr: 100000 },
        saas: { label: "SaaS MVP", usd: 1200, pkr: 200000 },
        ai_bot: { label: "AI Chatbot", usd: 200, pkr: 30000 },
        ai_agent: { label: "AI Agent / Automation", usd: 300, pkr: 50000 }
    };

    const ADDONS = [
        { id: "mod-ai", label: "AI Integration", usd: 50, pkr: 14000 },
        { id: "mod-wa", label: "WhatsApp Lead/Order Flow", usd: 15, pkr: 4000 },
        { id: "mod-cart", label: "Cart & Filters", usd: 30, pkr: 8500 },
        { id: "mod-speed", label: "Speed Optimization", usd: 20, pkr: 5500 },
        { id: "mod-theme", label: "Dark / Light Mode", usd: 15, pkr: 4000 },
        { id: "mod-seo", label: "Basic Technical SEO", usd: 25, pkr: 7000 }
    ];

    const SYSTEMS = [
        { id: "sys-01", title: "PulseMetrics", cat: "saas", featured: true, baseLikes: 9480, desc: "SaaS analytics dashboard with KPI telemetry, workspace filters, and conversion tracking.", tags: ["SaaS", "Analytics", "KPIs"], url: "https://waleedrajpootcode.github.io/MY-PROJECTS-SUITE/PulseMetrics/" },
        { id: "sys-02", title: "LuxeThread", cat: "ecommerce", baseLikes: 8740, desc: "Fashion and apparel e-commerce storefront with lookbook cards and cart handoff.", tags: ["E-Commerce", "Fashion", "Cart"], url: "https://waleedrajpootcode.github.io/MY-PROJECTS-SUITE/LuxeThread/" },
        { id: "sys-03", title: "TaskFlow", cat: "saas", baseLikes: 7620, desc: "Project management SaaS workspace for sprints, milestones, and team delivery.", tags: ["SaaS", "PM Tool", "Workflow"], url: "https://waleedrajpootcode.github.io/MY-PROJECTS-SUITE/TaskFlow/" },
        { id: "sys-04", title: "PrimeNest", cat: "portfolio", baseLikes: 6890, desc: "Real estate marketplace with property listings, filters, and inquiry actions.", tags: ["Real Estate", "Listings", "Search"], url: "https://waleedrajpootcode.github.io/MY-PROJECTS-SUITE/PrimeNest/" },
        { id: "sys-05", title: "WaleedSuite Unified Platform", cat: "saas", baseLikes: 11250, desc: "All-in-one suite combining SaaS analytics, 16+ store items, ERP ledger, and AI flows.", tags: ["Unified Suite", "ERP", "Store + AI"], url: "https://waleedrajpootcode.github.io/MY-PROJECTS-SUITE/WaleedSuite_Unified_Platform/" },
        { id: "sys-06", title: "OmniText Media Studio", cat: "tools", baseLikes: 5340, desc: "Browser-based OCR, QR generation, text sanitization, and Base64 utilities.", tags: ["OCR", "QR", "Utilities"], url: "https://waleedrajpootcode.github.io/MY-PROJECTS-SUITE/OmniText_Media_Studio/" },
        { id: "sys-07", title: "DevCalc Utility Engine", cat: "tools", baseLikes: 5690, desc: "Developer calculators, currency helpers, JSON validation, and everyday utilities.", tags: ["Calculators", "FX", "JSON"], url: "https://waleedrajpootcode.github.io/MY-PROJECTS-SUITE/DevCalc_Utility_Engine/" },
        { id: "sys-08", title: "ShopEase E-Commerce", cat: "ecommerce", baseLikes: 6120, desc: "Storefront flow with product filtering, cart drawer, and WhatsApp order handoff.", tags: ["Storefront", "Cart", "Filters"], url: "https://waleedrajpootcode.github.io/MY-PROJECTS-SUITE/Ecommerce_Project/" },
        { id: "sys-09", title: "Vogue Fashion Boutique", cat: "ecommerce", baseLikes: 6480, desc: "Editorial lookbook and responsive shopping experience for apparel brands.", tags: ["Lookbook", "Responsive", "Retail"], url: "https://waleedrajpootcode.github.io/MY-PROJECTS-SUITE/Fashan%20web%20project/" },
        { id: "sys-10", title: "Nexa B2B SaaS Platform", cat: "saas", baseLikes: 7180, desc: "SaaS landing and pricing architecture designed for software conversions.", tags: ["SaaS", "Landing", "Pricing"], url: "https://waleedrajpootcode.github.io/MY-PROJECTS-SUITE/Nexa%20web%20Project/" },
        { id: "sys-11", title: "Gourmet Bistro", cat: "hospitality", baseLikes: 5870, desc: "Restaurant showcase with structured menus, highlights, and booking calls.", tags: ["Hospitality", "Menus", "Booking"], url: "https://waleedrajpootcode.github.io/MY-PROJECTS-SUITE/Resturant%20web%20project/" },
        { id: "sys-12", title: "Developer Portfolio Lab", cat: "portfolio", baseLikes: 5190, desc: "Case breakdown and deliverables layout for engineering work.", tags: ["Portfolio", "Case Study", "UI"], url: "https://waleedrajpootcode.github.io/MY-PROJECTS-SUITE/My%20Portfolio/" },
        { id: "sys-13", title: "Living Digital Universe", cat: "portfolio", baseLikes: 10310, desc: "Interactive 3D portfolio and creative engineering showcase.", tags: ["3D", "WebGL", "Interactive"], url: "https://waleedrajpootcode.github.io/living-digital-universe/" }
    ];

    const GALLERY = Array.from({ length: 44 }, (_, idx) => {
        const num = idx + 1;
        let group = "services";
        let label = "Local & Specialty";
        if (num <= 11) { group = "saas"; label = "AI & SaaS"; }
        else if (num <= 22) { group = "ecom"; label = "E-Commerce"; }
        else if (num <= 33) { group = "agency"; label = "Business & Agency"; }
        return { num, group, label, title: `Blueprint #${num}`, src: `Pics/${num}.jpg` };
    });

    /* =========================================================
       LIKES SYSTEM — Global Counter + 5k+ Base + Local Fallback
       ========================================================= */
    const LIKE_STORAGE_KEY = "wr_studio_likes_v3";
    const LIKE_API_NAMESPACE = "waleedrajpoot-suite";
    const LIKE_API_BASE = "https://api.counterapi.dev/v1";
    const LIKE_API_TIMEOUT = 3000;
    const MIN_LIKES_FLOOR = 5000;

    function loadLikesState() {
        try {
            const raw = localStorage.getItem(LIKE_STORAGE_KEY);
            const parsed = raw ? JSON.parse(raw) : {};
            return parsed && typeof parsed === "object" ? parsed : {};
        } catch (_) { return {}; }
    }

    function saveLikesState(state) {
        try { localStorage.setItem(LIKE_STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
    }

    function getLikeState(key) {
        const st = loadLikesState();
        const entry = st[key] || {};
        return {
            liked: Boolean(entry.liked),
            cached: typeof entry.cached === "number" ? entry.cached : null
        };
    }

    function setLikeState(key, liked, cached) {
        const st = loadLikesState();
        st[key] = { liked: Boolean(liked), cached: typeof cached === "number" ? cached : null };
        saveLikesState(st);
    }

    async function fetchGlobalLikeCount(key) {
        try {
            const ctrl = new AbortController();
            const timer = setTimeout(() => ctrl.abort(), LIKE_API_TIMEOUT);
            const r = await fetch(`${LIKE_API_BASE}/${LIKE_API_NAMESPACE}/${key}`, {
                signal: ctrl.signal,
                cache: "no-store"
            });
            clearTimeout(timer);
            if (!r.ok) return null;
            const d = await r.json();
            return typeof d.count === "number" ? d.count : null;
        } catch (_) { return null; }
    }

    async function bumpGlobalLikeCount(key, direction) {
        try {
            const ctrl = new AbortController();
            const timer = setTimeout(() => ctrl.abort(), LIKE_API_TIMEOUT);
            const suffix = direction === "down" ? "/down" : "/up";
            const r = await fetch(`${LIKE_API_BASE}/${LIKE_API_NAMESPACE}/${key}${suffix}`, {
                signal: ctrl.signal,
                cache: "no-store"
            });
            clearTimeout(timer);
            if (!r.ok) return null;
            const d = await r.json();
            return typeof d.count === "number" ? d.count : null;
        } catch (_) { return null; }
    }

    function formatCompactLikes(count) {
        const n = Math.max(0, Number(count) || 0);
        if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k`;
        return String(n);
    }

    function renderLikeButton(btn, total, liked) {
        btn.className = liked ? "btn btn-sm btn-like liked" : "btn btn-sm btn-like";
        btn.setAttribute("aria-pressed", String(liked));
        btn.title = `Likes: ${total.toLocaleString()}`;
        btn.textContent = `♥ ${formatCompactLikes(total)}`;
    }

    function bindLikeButton(btn, key, baseCount) {
        const base = Math.max(MIN_LIKES_FLOOR, Number(baseCount) || MIN_LIKES_FLOOR);
        const state = getLikeState(key);

        // Instant render from cache
        const initialTotal = state.cached != null ? state.cached : base;
        renderLikeButton(btn, initialTotal, state.liked);

        // Background sync with global API
        fetchGlobalLikeCount(key).then((globalCount) => {
            if (globalCount === null) return;
            const total = base + Math.max(0, globalCount);
            setLikeState(key, state.liked, total);
            renderLikeButton(btn, total, state.liked);
        });

        // Click handler
        btn.addEventListener("click", async (ev) => {
            ev.stopPropagation();
            const cur = getLikeState(key);
            const wasLiked = cur.liked;
            const newLiked = !wasLiked;
            const curTotal = cur.cached != null ? cur.cached : base;
            const optimisticTotal = Math.max(base, curTotal + (newLiked ? 1 : -1));

            // Optimistic UI
            renderLikeButton(btn, optimisticTotal, newLiked);
            setLikeState(key, newLiked, optimisticTotal);

            // Sync with API
            const apiCount = await bumpGlobalLikeCount(key, newLiked ? "up" : "down");
            if (apiCount === null) return;

            const finalTotal = base + Math.max(0, apiCount);
            setLikeState(key, newLiked, finalTotal);
            renderLikeButton(btn, finalTotal, newLiked);
        });
    }

    /* =========================================================
       UTILITIES
       ========================================================= */
    function sanitizeText(value, maxLen) {
        if (typeof value !== "string") return "";
        return value.replace(/[\u0000-\u001F\u007F<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, maxLen || 300);
    }

    function openWhatsApp(text) {
        const safeText = sanitizeText(text, 1500);
        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(safeText)}`;
        window.open(url, "_blank", "noopener,noreferrer");
    }

    window.orderPackage = function (name, usd, pkr) {
        openWhatsApp(`Hello Waleed Rajpoot, I would like to book/order: ${sanitizeText(name, 80)} (PKR ${Number(pkr).toLocaleString()} / $${Number(usd)}).`);
    };

    window.orderCustom = function () {
        openWhatsApp("Hello Waleed Rajpoot, I have a custom project / product idea and would like to discuss scope and quote.");
    };

    window.orderCarePlan = function (plan, usd, pkr, cadence) {
        openWhatsApp(`Hello Waleed Rajpoot, I want to start the ${sanitizeText(plan, 80)} (PKR ${Number(pkr).toLocaleString()} / $${Number(usd)} per month, min 3 months, ${sanitizeText(cadence, 80)}).`);
    };

    /* =========================================================
       QUOTE CALCULATOR
       ========================================================= */
    function computeQuote() {
        const sel = document.getElementById("calc-category");
        const key = sel && Object.prototype.hasOwnProperty.call(RATES, sel.value) ? sel.value : "landing";
        const base = RATES[key];
        let usd = base.usd;
        let pkr = base.pkr;
        const selectedAddons = [];
        ADDONS.forEach((addon) => {
            const el = document.getElementById(addon.id);
            if (el && el.checked) {
                usd += addon.usd;
                pkr += addon.pkr;
                selectedAddons.push(addon.label);
            }
        });
        return { base, usd, pkr, selectedAddons };
    }

    window.updateLiveQuote = function () {
        const q = computeQuote();
        const usdEl = document.getElementById("quote-usd");
        const pkrEl = document.getElementById("quote-pkr");
        if (usdEl) usdEl.textContent = `$${q.usd.toLocaleString()} USD`;
        if (pkrEl) pkrEl.textContent = `(~ PKR ${q.pkr.toLocaleString()})`;
    };

    window.dispatchQuoteToWhatsApp = function () {
        const q = computeQuote();
        const addonsText = q.selectedAddons.length ? q.selectedAddons.join(", ") : "None";
        openWhatsApp(`Hello Waleed Rajpoot, Quote Estimate:\n- Base: ${q.base.label}\n- Add-ons: ${addonsText}\n- Total: $${q.usd} USD (~ PKR ${q.pkr.toLocaleString()})`);
    };

    /* =========================================================
       FORMS
       ========================================================= */
    window.handleFormDispatch = function (event) {
        event.preventDefault();
        const name = sanitizeText(document.getElementById("c-name")?.value, 100);
        const contact = sanitizeText(document.getElementById("c-contact")?.value, 120);
        const service = sanitizeText(document.getElementById("c-service")?.value, 120);
        const message = sanitizeText(document.getElementById("c-message")?.value, 900);
        if (!name || !contact || !message) return;
        openWhatsApp(`New Project Inquiry:\n- Name: ${name}\n- Contact: ${contact}\n- Service: ${service}\n- Details: ${message}`);
    };

    window.handleReferralDispatch = function (event) {
        event.preventDefault();
        if (!document.getElementById("r-terms")?.checked) return;
        const refName = sanitizeText(document.getElementById("r-name")?.value, 100);
        const refContact = sanitizeText(document.getElementById("r-contact")?.value, 120);
        const clientName = sanitizeText(document.getElementById("r-client")?.value, 120);
        const need = sanitizeText(document.getElementById("r-need")?.value, 100);
        const notes = sanitizeText(document.getElementById("r-notes")?.value, 450);
        if (!refName || !refContact || !clientName) return;
        openWhatsApp(`Client Referral Intro (15% One-Time First-Project Rule):\n- Referrer: ${refName}\n- Referrer Contact: ${refContact}\n- Client/Business: ${clientName}\n- Need: ${need}\n- Notes: ${notes || "N/A"}`);
    };

    /* =========================================================
       LIGHTBOX
       ========================================================= */
    window.openLightbox = function (src, caption) {
        const lb = document.getElementById("lightbox-modal");
        const img = document.getElementById("lightbox-img");
        const cap = document.getElementById("lightbox-caption");
        const wa = document.getElementById("lightbox-wa");
        if (img) { img.src = src; img.alt = caption || "Design Preview"; }
        if (cap) cap.textContent = caption || "Design Preview";
        if (wa) wa.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hello Waleed Rajpoot, I like this design style (${sanitizeText(caption, 80)}) and want something similar.`)}`;
        if (lb) lb.classList.add("active");
    };

    window.closeLightbox = function () {
        document.getElementById("lightbox-modal")?.classList.remove("active");
    };

    /* =========================================================
       SYSTEMS RENDER
       ========================================================= */
    function renderSystems() {
        const grid = document.getElementById("systems-grid");
        const pills = document.querySelectorAll("#system-pills .pill");
        const queryInput = document.getElementById("system-query");
        if (!grid) return;

        let activeCat = "all";

        function draw() {
            const q = sanitizeText(queryInput?.value || "", 80).toLowerCase();
            const filtered = SYSTEMS.filter((item) => {
                const catMatch = activeCat === "all" || item.cat === activeCat;
                const textMatch = !q || item.title.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q) || item.tags.some((t) => t.toLowerCase().includes(q));
                return catMatch && textMatch;
            });

            const frag = document.createDocumentFragment();
            if (!filtered.length) {
                const empty = document.createElement("div");
                empty.className = "empty-state";
                empty.textContent = "No matching projects found.";
                frag.appendChild(empty);
                grid.replaceChildren(frag);
                return;
            }

            filtered.forEach((sys) => {
                const card = document.createElement("article");
                card.className = "system-card";

                const head = document.createElement("div");
                head.className = "sys-header";
                const cat = document.createElement("span");
                cat.className = "sys-cat";
                cat.textContent = sys.featured ? `${sys.cat} • #1` : sys.cat;
                const live = document.createElement("span");
                live.className = "sys-live";
                live.textContent = "LIVE";
                head.append(cat, live);

                const h3 = document.createElement("h3");
                h3.textContent = sys.title;
                const p = document.createElement("p");
                p.textContent = sys.desc;

                const tagBox = document.createElement("div");
                tagBox.className = "tag-box";
                sys.tags.forEach((t) => {
                    const span = document.createElement("span");
                    span.className = "tech-tag";
                    span.textContent = t;
                    tagBox.appendChild(span);
                });

                const actions = document.createElement("div");
                actions.className = "card-actions card-actions-3";

                const previewBtn = document.createElement("button");
                previewBtn.className = "btn btn-sm btn-primary";
                previewBtn.textContent = "Preview";
                previewBtn.addEventListener("click", () => window.openSandbox && window.openSandbox(sys.url, sys.title));

                const openLink = document.createElement("a");
                openLink.className = "btn btn-sm btn-secondary";
                openLink.href = sys.url;
                openLink.target = "_blank";
                openLink.rel = "noopener noreferrer";
                openLink.textContent = "Open";

                const likeBtn = document.createElement("button");
                likeBtn.type = "button";
                bindLikeButton(likeBtn, sys.id, sys.baseLikes);

                actions.append(previewBtn, openLink, likeBtn);
                card.append(head, h3, p, tagBox, actions);
                frag.appendChild(card);
            });

            grid.replaceChildren(frag);
        }

        pills.forEach((pill) => {
            pill.addEventListener("click", () => {
                pills.forEach((p) => p.classList.remove("active"));
                pill.classList.add("active");
                activeCat = pill.getAttribute("data-cat") || "all";
                draw();
            });
        });

        if (queryInput) queryInput.addEventListener("input", draw);
        draw();
    }

    /* =========================================================
       GALLERY — Lazy Load + Skeleton + Pagination
       ========================================================= */
    const GALLERY_PAGE_SIZE = 12;

    function renderGallery() {
        const grid = document.getElementById("gallery-grid");
        const tabs = document.querySelectorAll("#gallery-tabs .g-tab");
        const statusEl = document.getElementById("gallery-status");
        let paginationEl = document.getElementById("gallery-pagination");
        if (!grid) return;

        // ===== DEFENSIVE: Auto-inject pagination if missing =====
        if (!paginationEl) {
            // Remove old Load More button if still present
            const oldWrap = document.querySelector(".gallery-more-wrap");
            if (oldWrap) oldWrap.remove();
            // Create pagination container
            paginationEl = document.createElement("div");
            paginationEl.id = "gallery-pagination";
            paginationEl.className = "gallery-pagination";
            const statusAnchor = document.getElementById("gallery-status");
            if (statusAnchor && statusAnchor.parentNode) {
                statusAnchor.parentNode.insertBefore(paginationEl, statusAnchor.nextSibling);
            } else {
                grid.parentNode.insertBefore(paginationEl, grid.nextSibling);
            }
        }
        // =====================================================

        let activeFilter = "all";
        let currentPage = 1;
        let observer = null;

        function getFiltered() {
            return GALLERY.filter((g) => activeFilter === "all" || g.group === activeFilter);
        }

        function createCard(item) {
            const card = document.createElement("article");
            card.className = "gallery-card";
            card.dataset.src = item.src;
            card.dataset.caption = `${item.title} — ${item.label}`;

            const skeleton = document.createElement("div");
            skeleton.className = "gallery-skeleton";

            const info = document.createElement("div");
            info.className = "gallery-info";
            const span = document.createElement("span");
            span.textContent = item.label;
            const h4 = document.createElement("h4");
            h4.textContent = item.title;
            info.append(span, h4);

            card.append(skeleton, info);
            card.addEventListener("click", () => {
                if (card.dataset.loaded === "true") {
                    window.openLightbox(item.src, `${item.title} — ${item.label}`);
                }
            });
            return card;
        }

        function loadCardImage(card) {
            if (card.dataset.loaded === "loading" || card.dataset.loaded === "true") return;
            card.dataset.loaded = "loading";

            const img = new Image();
            img.className = "gallery-thumb";
            img.alt = card.dataset.caption;
            img.decoding = "async";

            img.onload = () => {
                const skel = card.querySelector(".gallery-skeleton");
                if (skel) skel.replaceWith(img);
                else card.prepend(img);
                card.dataset.loaded = "true";
            };

            img.onerror = () => {
                const skel = card.querySelector(".gallery-skeleton");
                const placeholder = document.createElement("div");
                placeholder.className = "gallery-placeholder";
                placeholder.innerHTML = `
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                        <rect x="3" y="3" width="18" height="18" rx="2"/>
                        <circle cx="8.5" cy="8.5" r="1.5"/>
                        <polyline points="21 15 16 10 5 21"/>
                    </svg>
                    <span>Preview Unavailable</span>
                `;
                if (skel) skel.replaceWith(placeholder);
                card.dataset.loaded = "error";
            };

            img.src = card.dataset.src;
        }

        function setupObserver() {
            if (observer) observer.disconnect();

            if (!("IntersectionObserver" in window)) {
                grid.querySelectorAll(".gallery-card").forEach(loadCardImage);
                return;
            }

            observer = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        loadCardImage(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            }, { rootMargin: "150px 0px", threshold: 0.01 });

            grid.querySelectorAll(".gallery-card").forEach((card) => observer.observe(card));
        }

        function scrollToGalleryTop() {
            if (!grid) return;
            const rect = grid.getBoundingClientRect();
            const y = rect.top + window.pageYOffset - 90;
            window.scrollTo({ top: y, behavior: "smooth" });
        }

        function renderPagination(totalPages) {
            if (!paginationEl) return;
            paginationEl.innerHTML = "";

            if (totalPages <= 1) {
                paginationEl.style.display = "none";
                return;
            }
            paginationEl.style.display = "flex";

            // Prev
            const prevBtn = document.createElement("button");
            prevBtn.type = "button";
            prevBtn.className = "page-btn";
            prevBtn.setAttribute("aria-label", "Previous page");
            prevBtn.innerHTML = '<i class="fa-solid fa-chevron-left"></i>';
            prevBtn.disabled = currentPage === 1;
            prevBtn.addEventListener("click", () => {
                if (currentPage > 1) {
                    currentPage--;
                    draw();
                    scrollToGalleryTop();
                }
            });
            paginationEl.appendChild(prevBtn);

            // Page numbers
            for (let i = 1; i <= totalPages; i++) {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = i === currentPage ? "page-btn active" : "page-btn";
                btn.textContent = i;
                btn.setAttribute("aria-label", `Page ${i}`);
                if (i === currentPage) btn.setAttribute("aria-current", "page");
                btn.addEventListener("click", () => {
                    if (currentPage !== i) {
                        currentPage = i;
                        draw();
                        scrollToGalleryTop();
                    }
                });
                paginationEl.appendChild(btn);
            }

            // Next
            const nextBtn = document.createElement("button");
            nextBtn.type = "button";
            nextBtn.className = "page-btn";
            nextBtn.setAttribute("aria-label", "Next page");
            nextBtn.innerHTML = '<i class="fa-solid fa-chevron-right"></i>';
            nextBtn.disabled = currentPage === totalPages;
            nextBtn.addEventListener("click", () => {
                if (currentPage < totalPages) {
                    currentPage++;
                    draw();
                    scrollToGalleryTop();
                }
            });
            paginationEl.appendChild(nextBtn);
        }

        function draw() {
            const filtered = getFiltered();
            const totalPages = Math.max(1, Math.ceil(filtered.length / GALLERY_PAGE_SIZE));

            if (currentPage > totalPages) currentPage = totalPages;
            if (currentPage < 1) currentPage = 1;

            const start = (currentPage - 1) * GALLERY_PAGE_SIZE;
            const toShow = filtered.slice(start, start + GALLERY_PAGE_SIZE);

            grid.innerHTML = "";
            const frag = document.createDocumentFragment();
            toShow.forEach((item) => frag.appendChild(createCard(item)));
            grid.appendChild(frag);

            setupObserver();

            if (statusEl) {
                statusEl.textContent = `Page ${currentPage} of ${totalPages} · Showing ${toShow.length} of ${filtered.length} designs`;
            }

            renderPagination(totalPages);
        }

        tabs.forEach((tab) => {
            tab.addEventListener("click", () => {
                tabs.forEach((t) => t.classList.remove("active"));
                tab.classList.add("active");
                activeFilter = tab.getAttribute("data-filter") || "all";
                currentPage = 1;
                draw();
            });
        });
        draw();
    }

    /* =========================================================
       SANDBOX MODAL
       ========================================================= */
    function initSandbox() {
        const modal = document.getElementById("sandbox-modal");
        const backdrop = document.getElementById("sandbox-backdrop");
        const closeBtn = document.getElementById("sb-close");
        const reloadBtn = document.getElementById("sb-reload");
        const maxBtn = document.getElementById("sb-max");
        const shell = document.getElementById("sandbox-shell");
        const viewport = document.getElementById("sb-viewport");
        const frame = document.getElementById("sb-frame");
        const urlEl = document.getElementById("sb-url");
        const extEl = document.getElementById("sb-ext");

        function closeModal() {
            if (modal) {
                modal.classList.remove("active");
                modal.setAttribute("aria-hidden", "true");
            }
            if (frame) frame.src = "";
        }

        if (backdrop) backdrop.addEventListener("click", closeModal);
        if (closeBtn) closeBtn.addEventListener("click", closeModal);
        if (reloadBtn) reloadBtn.addEventListener("click", () => { if (frame && frame.src) frame.src = frame.src; });
        if (maxBtn && shell) maxBtn.addEventListener("click", () => shell.classList.toggle("fullscreen"));

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") {
                closeModal();
                window.closeLightbox();
            }
        });

        document.querySelectorAll(".sb-dev-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                document.querySelectorAll(".sb-dev-btn").forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");
                const dev = btn.getAttribute("data-dev") || "desktop";
                if (viewport) viewport.className = `sandbox-viewport ${dev}`;
            });
        });

        window.openSandbox = function (url, title) {
            if (!url || !/^https?:\/\//i.test(url)) return;
            if (frame) frame.src = url;
            if (urlEl) urlEl.textContent = title || url;
            if (extEl) extEl.href = url;
            if (modal) {
                modal.classList.add("active");
                modal.setAttribute("aria-hidden", "false");
            }
        };
    }

    /* =========================================================
       INIT
       ========================================================= */
    /* =========================================================
       MOBILE NAV TOGGLE
       ========================================================= */
    function initMobileNav() {
        const navToggle = document.getElementById("nav-toggle");
        const navMenu = document.querySelector(".nav-menu");
        if (!navToggle || !navMenu) return;

        const closeNav = () => {
            navMenu.classList.remove("open");
            navToggle.setAttribute("aria-expanded", "false");
            navToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
            document.body.style.overflow = "";
        };

        navToggle.addEventListener("click", () => {
            const isOpen = navMenu.classList.toggle("open");
            navToggle.setAttribute("aria-expanded", String(isOpen));
            navToggle.innerHTML = isOpen
                ? '<i class="fa-solid fa-xmark"></i>'
                : '<i class="fa-solid fa-bars"></i>';
            document.body.style.overflow = isOpen ? "hidden" : "";
        });

        // Close on link click
        navMenu.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", closeNav);
        });

        // Close on Escape
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && navMenu.classList.contains("open")) {
                closeNav();
            }
        });
    }

    document.addEventListener("DOMContentLoaded", () => {
        window.updateLiveQuote();
        renderSystems();
        renderGallery();
        initSandbox();
        initMobileNav();
    });
})();