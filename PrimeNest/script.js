/* ========== PROPERTY DATA ========== */
const PROPERTIES = [
  { id:1, title:'Modern Glass Villa', address:'Beverly Hills, CA', price:2450000, type:'villa', tag:'For Sale', beds:5, baths:4, sqft:4200, seed:'prop-villa-1', desc:'Stunning contemporary villa with floor-to-ceiling windows, infinity pool, and panoramic city views. Features smart home automation and a private chef\'s kitchen.' },
  { id:2, title:'Downtown Loft Apartment', address:'SoHo, New York, NY', price:1150000, type:'apartment', tag:'For Sale', beds:2, baths:2, sqft:1450, seed:'prop-loft-1', desc:'Industrial-chic loft with exposed brick, high ceilings, and hardwood floors. Steps from world-class shopping and dining.' },
  { id:3, title:'Family Suburban Home', address:'Palo Alto, CA', price:1850000, type:'house', tag:'For Sale', beds:4, baths:3, sqft:2800, seed:'prop-house-1', desc:'Beautiful family home on a quiet tree-lined street. Top-rated schools, spacious backyard, and a remodeled kitchen.' },
  { id:4, title:'Oceanfront Condo', address:'Miami Beach, FL', price:3200, type:'condo', tag:'For Rent', beds:2, baths:2, sqft:1200, seed:'prop-condo-1', desc:'Fully furnished oceanfront condo with beach access, resort-style amenities, and stunning sunsets every evening.' },
  { id:5, title:'Hillside Estate', address:'Aspen, CO', price:4850000, type:'villa', tag:'For Sale', beds:6, baths:5, sqft:6800, seed:'prop-estate-1', desc:'Magnificent mountain estate with breathtaking views, ski-in/ski-out access, and a wine cellar for 500 bottles.' },
  { id:6, title:'Urban Studio Loft', address:'Brooklyn, NY', price:2200, type:'apartment', tag:'For Rent', beds:1, baths:1, sqft:750, seed:'prop-studio-1', desc:'Compact but stylish studio in a vibrant neighborhood. Perfect for young professionals and students.' },
  { id:7, title:'Craftsman Bungalow', address:'Portland, OR', price:675000, type:'house', tag:'For Sale', beds:3, baths:2, sqft:1900, seed:'prop-bungalow-1', desc:'Charming craftsman bungalow with a wraparound porch, original woodwork, and a beautifully landscaped garden.' },
  { id:8, title:'Penthouse Suite', address:'Chicago, IL', price:5200, type:'condo', tag:'For Rent', beds:3, baths:3, sqft:2600, seed:'prop-penthouse-1', desc:'Luxury penthouse with 270-degree views, private elevator access, and a spacious rooftop terrace.' },
  { id:9, title:'Countryside Farmhouse', address:'Nashville, TN', price:890000, type:'house', tag:'For Sale', beds:4, baths:3, sqft:3200, seed:'prop-farmhouse-1', desc:'Restored 1920s farmhouse on 5 acres of land. Barn, orchard, and plenty of room for a growing family.' },
  { id:10, title:'Luxury Waterfront Apartment', address:'Seattle, WA', price:1450000, type:'apartment', tag:'For Sale', beds:3, baths:2, sqft:1850, seed:'prop-waterfront-1', desc:'Panoramic Puget Sound views, modern finishes, and a private balcony. Building features a gym, pool, and concierge.' },
  { id:11, title:'Desert Modern Villa', address:'Scottsdale, AZ', price:2150000, type:'villa', tag:'For Sale', beds:4, baths:4, sqft:3800, seed:'prop-desert-1', desc:'Architectural masterpiece in the desert. Floor-to-ceiling glass, private pool, and stunning mountain views.' },
  { id:12, title:'Cozy City Condo', address:'Boston, MA', price:725000, type:'condo', tag:'For Sale', beds:2, baths:2, sqft:1100, seed:'prop-cozy-1', desc:'Updated condo in a historic brownstone. Walk to universities, hospitals, and all that Boston offers.' }
];

/* ========== STATE ========== */
let activeFilter = 'all';
let favorites = JSON.parse(localStorage.getItem('primenest_favs')) || [];

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

/* ========== HELPERS ========== */
function formatPrice(p) {
  return '$' + p.toLocaleString();
}
function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

/* ========== RENDER LISTINGS ========== */
function renderListings() {
  const filtered = activeFilter === 'all'
    ? PROPERTIES
    : PROPERTIES.filter(p => p.type === activeFilter);

  const grid = $('#listingsGrid');
  grid.innerHTML = filtered.map(p => `
    <div class="property-card" data-id="${p.id}">
      <div class="property-image">
        <img src="https://picsum.photos/seed/${p.seed}/700/500" alt="${p.title}" loading="lazy">
        <span class="property-tag ${p.tag === 'For Rent' ? 'rent' : ''}">${p.tag}</span>
        <button class="property-fav ${favorites.includes(p.id) ? 'active' : ''}" data-fav="${p.id}" aria-label="Favorite">
          <i class="fas fa-heart"></i>
        </button>
      </div>
      <div class="property-info">
        <div class="property-price">${formatPrice(p.price)}${p.tag === 'For Rent' ? '<span>/month</span>' : ''}</div>
        <h3 class="property-title">${p.title}</h3>
        <div class="property-address"><i class="fas fa-location-dot"></i> ${p.address}</div>
        <div class="property-features">
          <div><i class="fas fa-bed"></i> ${p.beds} Beds</div>
          <div><i class="fas fa-bath"></i> ${p.baths} Baths</div>
          <div><i class="fas fa-ruler-combined"></i> ${p.sqft.toLocaleString()} sqft</div>
        </div>
      </div>
    </div>
  `).join('');
}

/* ========== FILTERS ========== */
$$('.chip').forEach(chip => {
  chip.addEventListener('click', () => {
    $$('.chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    activeFilter = chip.dataset.filter;
    renderListings();
  });
});

/* ========== FAVORITES ========== */
$('#listingsGrid').addEventListener('click', (e) => {
  const favBtn = e.target.closest('[data-fav]');
  if (favBtn) {
    e.stopPropagation();
    const id = +favBtn.dataset.fav;
    if (favorites.includes(id)) {
      favorites = favorites.filter(x => x !== id);
    } else {
      favorites.push(id);
    }
    localStorage.setItem('primenest_favs', JSON.stringify(favorites));
    favBtn.classList.toggle('active');
    showToast(favorites.includes(id) ? 'Added to favorites' : 'Removed from favorites');
    return;
  }

  const card = e.target.closest('.property-card');
  if (card) openModal(+card.dataset.id);
});

/* ========== MODAL ========== */
function openModal(id) {
  const p = PROPERTIES.find(x => x.id === id);
  if (!p) return;

  $('#propertyModal').innerHTML = `
    <button class="modal-close" id="modalClose"><i class="fas fa-times"></i></button>
    <div class="modal-image">
      <img src="https://picsum.photos/seed/${p.seed}/1200/675" alt="${p.title}">
    </div>
    <div class="modal-body">
      <span class="modal-tag">${p.tag}</span>
      <h2>${p.title}</h2>
      <div class="modal-price">${formatPrice(p.price)}${p.tag === 'For Rent' ? '<span>/month</span>' : ''}</div>
      <div class="modal-address"><i class="fas fa-location-dot"></i> ${p.address}</div>
      <div class="modal-features">
        <div><i class="fas fa-bed"></i><strong>${p.beds}</strong><span>Bedrooms</span></div>
        <div><i class="fas fa-bath"></i><strong>${p.baths}</strong><span>Bathrooms</span></div>
        <div><i class="fas fa-ruler-combined"></i><strong>${p.sqft.toLocaleString()}</strong><span>Sq Ft</span></div>
        <div><i class="fas fa-house"></i><strong>${p.type}</strong><span>Type</span></div>
      </div>
      <p class="modal-desc">${p.desc}</p>
      <div class="modal-actions">
        <button class="btn-primary" id="contactAgentBtn">Contact Agent</button>
        <button class="btn-outline" id="scheduleBtn">Schedule Tour</button>
      </div>
    </div>
  `;

  $('#modalOverlay').classList.add('show');
  document.body.style.overflow = 'hidden';

  $('#modalClose').addEventListener('click', closeModal);
  $('#contactAgentBtn').addEventListener('click', () => {
    closeModal();
    showToast('Agent will contact you shortly');
    setTimeout(() => {
      document.getElementById('contact').scrollIntoView({ behavior:'smooth' });
    }, 300);
  });
  $('#scheduleBtn').addEventListener('click', () => {
    closeModal();
    showToast('Tour scheduled — check your email');
  });
}

function closeModal() {
  $('#modalOverlay').classList.remove('show');
  document.body.style.overflow = '';
}

$('#modalOverlay').addEventListener('click', (e) => {
  if (e.target === $('#modalOverlay')) closeModal();
});

/* ========== SEARCH ========== */
$('#searchBtn').addEventListener('click', () => {
  const location = $('#searchLocation').value.trim();
  const type = $('#searchType').value;
  const price = $('#searchPrice').value;

  let results = PROPERTIES;
  if (location) {
    results = results.filter(p =>
      p.address.toLowerCase().includes(location.toLowerCase()) ||
      p.title.toLowerCase().includes(location.toLowerCase())
    );
  }
  if (type !== 'all') results = results.filter(p => p.type === type);
  if (price === 'low') results = results.filter(p => p.price < 500000);
  else if (price === 'mid') results = results.filter(p => p.price >= 500000 && p.price <= 1000000);
  else if (price === 'high') results = results.filter(p => p.price > 1000000);

  if (results.length === 0) {
    showToast('No properties match your search');
    return;
  }

  // Filter grid
  activeFilter = 'all';
  $$('.chip').forEach(c => c.classList.remove('active'));
  $$('.chip')[0].classList.add('active');

  const grid = $('#listingsGrid');
  grid.innerHTML = results.map(p => `
    <div class="property-card" data-id="${p.id}">
      <div class="property-image">
        <img src="https://picsum.photos/seed/${p.seed}/700/500" alt="${p.title}">
        <span class="property-tag ${p.tag === 'For Rent' ? 'rent' : ''}">${p.tag}</span>
        <button class="property-fav ${favorites.includes(p.id) ? 'active' : ''}" data-fav="${p.id}">
          <i class="fas fa-heart"></i>
        </button>
      </div>
      <div class="property-info">
        <div class="property-price">${formatPrice(p.price)}${p.tag === 'For Rent' ? '<span>/month</span>' : ''}</div>
        <h3 class="property-title">${p.title}</h3>
        <div class="property-address"><i class="fas fa-location-dot"></i> ${p.address}</div>
        <div class="property-features">
          <div><i class="fas fa-bed"></i> ${p.beds} Beds</div>
          <div><i class="fas fa-bath"></i> ${p.baths} Baths</div>
          <div><i class="fas fa-ruler-combined"></i> ${p.sqft.toLocaleString()} sqft</div>
        </div>
      </div>
    </div>
  `).join('');

  showToast(`Found ${results.length} properties`);
  document.getElementById('listings').scrollIntoView({ behavior:'smooth' });
});

/* ========== CONTACT FORM ========== */
$('#contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  showToast('Message sent! We\'ll reach out within 24 hours.');
  e.target.reset();
});

/* ========== TOAST ========== */
let toastTimer;
function showToast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
}

/* ========== ESC KEY ========== */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

/* ========== INIT ========== */
renderListings();