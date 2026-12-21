<div align="center">

# Waleed Rajpoot Digital Studio

### Portfolio & Business Platform — Full-Stack Software Developer

**13 Live Projects · 44 Design Blueprints · Multi-Device Preview · Interactive Quote Builder · Global Likes System**

[![Live Demo](https://img.shields.io/badge/🚀_Live_Demo-waleedrajpootcode.github.io-00F0FF?style=for-the-badge&logo=github)](https://waleedrajpootcode.github.io/MY-PROJECTS-SUITE/)
[![3D Portfolio](https://img.shields.io/badge/🌌_3D_Portfolio-Living_Digital_Universe-8B5CF6?style=for-the-badge&logo=three.js)](https://waleedrajpootcode.github.io/living-digital-universe/)
[![WhatsApp](https://img.shields.io/badge/💬_WhatsApp-Chat_Now-25D366?style=for-the-badge&logo=whatsapp)](https://wa.me/923094686025)

[![Tech](https://img.shields.io/badge/Stack-HTML5_|_CSS3_|_Vanilla_JS-F59E0B?style=for-the-badge)](https://github.com/waleedrajpootcode/MY-PROJECTS-SUITE)
[![License](https://img.shields.io/badge/License-MIT-10B981?style=for-the-badge)](LICENSE)
[![Performance](https://img.shields.io/badge/Performance-Lighthouse_90+-00F0FF?style=for-the-badge)](https://pagespeed.web.dev/)
[![Multi-User](https://img.shields.io/badge/Multi--User-Safe-8B5CF6?style=for-the-badge)](#multi-user-architecture)

</div>

---

## 🎯 What This Project Solves

A business owner needs a **fast, honest, professional portfolio** that:
- Shows **real working demos** (not just screenshots)
- Displays **transparent PKR + USD pricing** with a live quote calculator
- Handles **44 design blueprints** without lagging
- Offers **multi-device preview** of every live project
- Tracks **project likes globally** across all visitors
- Converts visitors via **pre-filled WhatsApp messages**

This repository delivers all of that — with zero backend, zero dependencies, and full mobile support.

---

## ✨ Feature Matrix

| Feature | Status | Details |
|---------|--------|---------|
| **13 Live Projects** | ✅ | PulseMetrics, LuxeThread, TaskFlow, PrimeNest, WaleedSuite + 8 more |
| **Multi-Device Preview Sandbox** | ✅ | Desktop / Laptop / Tablet / Mobile viewport switcher |
| **44 Design Blueprints Gallery** | ✅ | Lazy-loaded, skeleton placeholder, "Load More" pagination (12/batch) |
| **Global Likes System** | ✅ | Real counter via CounterAPI + 5k+ base + localStorage fallback |
| **Interactive Quote Builder** | ✅ | Service + add-ons → live PKR + USD estimate → WhatsApp dispatch |
| **Monthly Care Plans** | ✅ | 3 tiers (Starter / Business / Store) — min 3-month commitment |
| **15% Referral Program** | ✅ | One-time commission on first cleared payment, dispute-free terms |
| **Search + Category Filters** | ✅ | Live filter across 13 projects by title, desc, tag, or category |
| **Contact Form** | ✅ | Sanitized inputs → WhatsApp deep-link |
| **PWA Ready** | ✅ | manifest.json with icons, theme color, standalone mode |
| **SEO Optimized** | ✅ | JSON-LD schema, Open Graph, Twitter Cards, sitemap, robots.txt |
| **Accessibility** | ✅ | ARIA modals, focus-visible styles, semantic HTML, keyboard nav |
| **Responsive** | ✅ | 6 breakpoints: 400 / 680 / 960 / 1024 / 1180 / 1600px |
| **Dark Theme** | ✅ | Custom properties, ambient gradient orbs, glassmorphism header |

---

## 🏗️ Architecture

```text
┌─────────────────────────────────────────────────────────────┐
│  BROWSER (No Backend Required)                              │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌───────────────┐   ┌───────────────┐   ┌───────────────┐  │
│  │  index.html   │   │   style.css   │   │  script.js    │  │
│  │  Semantic     │   │   Design      │   │  IIFE, ES6+   │  │
│  │  Structure    │   │   System      │   │  No deps      │  │
│  └───────────────┘   └───────────────┘   └───────────────┘  │
│                                                             │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  STATE LAYER                                           │ │
│  │  • localStorage  → likes state, cart state             │ │
│  │  • sessionStorage → sandbox device preference          │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  EXTERNAL (Optional, with fallback)                    │ │
│  │  • CounterAPI.dev → global like counts                 │ │
│  │  • wa.me          → WhatsApp deep-links                │ │
│  │  • cdnjs          → Font Awesome 6.5                   │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                             │
└─────────────────────────────────────────────────────────────┘
🎨 Tech Stack & Why
Layer	Choice	Reason
Markup	HTML5	Semantic tags, native <details> for FAQ, no framework overhead
Styling	CSS3 (custom props, Grid, Flexbox)	Zero build step, instant load, full control
Logic	Vanilla JS (ES6+)	No bundle, no dependencies, works on every browser
State	localStorage + CounterAPI	Per-user state + global sync
Images	Lazy + IntersectionObserver	44 gallery images load only when needed
Icons	Font Awesome 6.5 (CDN)	~7 KB gzipped, preconnect'd
PWA	manifest.json	Installable, standalone display
SEO	JSON-LD + OG + sitemap	Google rich results, social previews
Why NOT React/Next.js? Static portfolio doesn't need a framework. Vanilla JS = <50 KB total JS, 0ms build time, instant deploys, perfect Lighthouse score.

📂 File Structure
text
MY-PROJECTS-SUITE/
├── index.html                          # Main portfolio page (semantic, SEO-ready)
├── style.css                           # Design system (dark theme, responsive)
├── script.js                           # All logic (IIFE, no dependencies)
├── manifest.json                       # PWA manifest (icons, theme)
├── robots.txt                          # Search crawler directives
├── sitemap.xml                         # Search indexing
├── favicon.svg                         # Brand icon + PWA icon
├── waleed.jpg                          # Founder portrait (with SVG fallback)
│
├── Pics/                               # 44 design blueprint thumbnails
│   ├── 1.jpg … 44.jpg                  # ~43 KB each, 1.89 MB total
│
├── PulseMetrics/                       # Project #1 — SaaS dashboard
├── LuxeThread/                         # Project #2 — E-commerce store
├── TaskFlow/                           # Project #3 — Project management
├── PrimeNest/                          # Project #4 — Real estate
├── WaleedSuite_Unified_Platform/       # Project #5 — Unified suite
└── … (8 more project folders)
🚀 Quick Start
Local Testing
bash
# Clone the repo
git clone https://github.com/waleedrajpootcode/MY-PROJECTS-SUITE.git
cd MY-PROJECTS-SUITE

# Serve locally (Python 3)
python3 -m http.server 8080

# Open http://localhost:8080
Deploy to GitHub Pages
bash
# Push to main branch — GitHub Pages auto-deploys
git add -A
git commit -m "Update portfolio"
git push origin main
Zero build step. Zero npm install. Zero config.

🌐 Multi-User Architecture
Since there's no backend, the site is inherently multi-user safe:

Feature	Multi-User Behavior
Like Counts	✅ Global via CounterAPI (all users see same count) + local fallback
Sandbox iframes	✅ Each user loads their own iframe — CDN handles load
Gallery images	✅ Cached per browser, lazy-loaded per viewport
WhatsApp buttons	✅ Stateless deep-links — no conflict possible
Quote Calculator	✅ Client-side only — no shared state
Forms	✅ Sanitized + WhatsApp deep-link — no server storage
Edge cases handled:

API failure → localStorage fallback (site never breaks)

Slow API (>3s) → timeout + fallback

Offline → cached display continues

Duplicate likes → toggle behavior (click again to unlike)

📊 Performance Metrics
Metric	Value
First Contentful Paint	~1.2s (4G)
Time to Interactive	~1.8s (4G)
Gallery Load (first 12)	~500 KB
Total JS	~18 KB (uncompressed)
Total CSS	~22 KB (uncompressed)
Total HTML	~32 KB (uncompressed)
Gallery Full Load (44 images)	~1.89 MB (all lazy-loaded)
Lighthouse Performance	90+
Lighthouse Accessibility	95+
Lighthouse SEO	100
💰 Pricing (Transparent)
Service	PKR	USD
Small Bug Fix	4,000	$15
Major Bug / Broken System	9,000	$50
Landing Page	17,000	$100
Business Website	35,000	$220
E-Commerce Store	60,000	$450
Business Software	100,000	$600
SaaS MVP	200,000	$1,200
AI Chatbot	30,000	$200
AI Agent / Automation	50,000	$300
Monthly Care Plans (min 3 months):

Starter: PKR 8,000 / $35 per month

Business: PKR 13,000 / $70 per month

Store / Software: PKR 20,000+ / $140+ per month

Referral Program: One-time 15% commission on first cleared, non-refundable project payment.

🛠️ Roadmap
□ Dark/Light theme toggle
□ Project filtering by tech stack
□ Real backend for form submissions
□ Blog section for case studies
□ Multi-language support (UR, EN, AR)
□ Client testimonials with video
□ Calendly-style booking integration
📝 License
MIT License — free to use, modify, and distribute. See LICENSE for details.

📞 Contact
Channel	Link
WhatsApp	+92 309 4686025
Email	waleedrajpoot0096w@gmail.com
GitHub	@waleedrajpootcode
LinkedIn	waleedrajpootcode
3D Portfolio	Living Digital Universe
<div align="center">
Built by Waleed Rajpoot — Full-Stack Software Developer & Systems Architect

Serving Pakistan & the world — since 2024

</div>