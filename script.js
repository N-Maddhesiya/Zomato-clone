/* script.js
   - Populates restaurant data
   - Implements search & filter interactions
   - Basic carousel for Top Picks
*/

/* ---------- Sample data (use picsum as placeholder images) ---------- */
const restaurants = [
  { id:1, name:"The Spice Factory", cuisine:"North Indian", rating:4.4, delivery:25, tags:["fast"], img:"https://picsum.photos/seed/restaurant1/600/400"},
  { id:2, name:"Burger Barn", cuisine:"Fast Food", rating:4.1, delivery:20, tags:["fast","offers"], img:"https://picsum.photos/seed/restaurant2/600/400"},
  { id:3, name:"Sushi Street", cuisine:"Japanese", rating:4.7, delivery:35, tags:["top"], img:"https://picsum.photos/seed/restaurant3/600/400"},
  { id:4, name:"Green Leaf", cuisine:"Pure Veg", rating:4.3, delivery:22, tags:["pureveg","offers"], img:"https://picsum.photos/seed/restaurant4/600/400"},
  { id:5, name:"Curry House", cuisine:"South Indian", rating:4.0, delivery:28, tags:["fast"], img:"https://picsum.photos/seed/restaurant5/600/400"},
  { id:6, name:"Pasta Palace", cuisine:"Italian", rating:4.2, delivery:30, tags:["offers"], img:"https://picsum.photos/seed/restaurant6/600/400"},
  { id:7, name:"Noodle Nook", cuisine:"Chinese", rating:4.5, delivery:24, tags:["fast","top"], img:"https://picsum.photos/seed/restaurant7/600/400"},
  { id:8, name:"Sweet Tooth", cuisine:"Desserts", rating:4.6, delivery:18, tags:["top","offers"], img:"https://picsum.photos/seed/restaurant8/600/400"}
];

/* ---------- DOM refs ---------- */
const listingsEl = document.getElementById('listings');
const searchInput = document.getElementById('searchInput');
const locationSelect = document.getElementById('locationSelect');
const chips = document.querySelectorAll('.chip');
const carouselTrack = document.getElementById('carouselTrack');

/* ---------- Render Functions ---------- */
function createCard(r){
  const div = document.createElement('article');
  div.className = 'card';
  div.innerHTML = `
    <div class="thumb"><img src="${r.img}" alt="${r.name}"></div>
    <div class="body">
      <h5>${r.name}</h5>
      <div class="meta">
        <div>
          <div class="muted">${r.cuisine}</div>
          <small class="muted">${r.delivery} mins • ₹200 for two</small>
        </div>
        <div class="badge">${r.rating} ★</div>
      </div>
    </div>
  `;
  return div;
}

function renderListings(data){
  listingsEl.innerHTML = '';
  if(data.length === 0){
    listingsEl.innerHTML = `<p style="padding:16px;background:#fff;border-radius:12px;box-shadow:0 6px 18px rgba(0,0,0,0.05)">No restaurants found.</p>`;
    return;
  }
  const fragment = document.createDocumentFragment();
  data.forEach(r => fragment.appendChild(createCard(r)));
  listingsEl.appendChild(fragment);
}

/* ---------- Search & Filter logic ---------- */
function applyFilters(){
  const q = searchInput.value.trim().toLowerCase();
  const selectedChip = document.querySelector('.chip.active')?.dataset.filter || 'all';

  let results = restaurants.filter(r => {
    const matchesQ = r.name.toLowerCase().includes(q) || r.cuisine.toLowerCase().includes(q);
    let passChip = true;
    if(selectedChip === 'fast') passChip = r.tags.includes('fast');
    if(selectedChip === 'rating') passChip = r.rating >= 4.4;
    if(selectedChip === 'pureveg') passChip = /veg|pure/i.test(r.cuisine) || r.tags.includes('pureveg');
    if(selectedChip === 'offers') passChip = r.tags.includes('offers');
    return matchesQ && passChip;
  });

  // locationSelect currently only illustrative; you may implement location-based filtering later
  renderListings(results);
}

/* ---------- Event listeners ---------- */
searchInput.addEventListener('input', ()=> applyFilters());
locationSelect.addEventListener('change', ()=> {
  // Just re-render; could be used to request different dataset per location
  applyFilters();
});

chips.forEach(chip => {
  chip.addEventListener('click', ()=>{
    chips.forEach(c=>c.classList.remove('active'));
    chip.classList.add('active');
    applyFilters();
  });
});

/* ---------- Carousel (Top Picks) ---------- */
function initCarousel(){
  // Use first 5 restaurants for top picks
  const picks = restaurants.slice(0,5);
  carouselTrack.innerHTML = '';
  picks.forEach(p=>{
    const item = document.createElement('div');
    item.className = 'carousel-item';
    item.innerHTML = `<img src="${p.img}" alt="${p.name}"><div>
      <strong>${p.name}</strong>
      <div style="font-size:12px;color:#555">${p.cuisine} • ${p.delivery} mins</div>
    </div>`;
    carouselTrack.appendChild(item);
  });

  // Simple autoplay slide
  let index = 0;
  setInterval(() => {
    index = (index + 1) % Math.max(1, picks.length);
    const shift = -index * (240 + 12); // item width + gap
    carouselTrack.style.transform = `translateX(${shift}px)`;
  }, 3000);
}

/* ---------- Init ---------- */
renderListings(restaurants);
initCarousel();

/* ---------- Extra: expose for debugging in console ---------- */
window.__CLONE = {restaurants, renderListings, applyFilters};
