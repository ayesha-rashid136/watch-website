// RADO Horology Showcase — Interactive JavaScript (12 Watches)

const WATCHES = [
  {
    id: 'cc-ceramic',
    name: 'Captain Cook High-Tech Ceramic',
    category: 'Diver',
    pricePKR: 845000,
    caseSize: '43 mm',
    movement: 'R734 Automatic (80h)',
    waterResistance: '300 m',
    strap: 'Plasma High-Tech Ceramic',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'ts-skeleton',
    name: 'True Square Open Heart',
    category: 'Square',
    pricePKR: 760000,
    caseSize: '38 mm',
    movement: 'R734 Skeleton Automatic',
    waterResistance: '50 m',
    strap: 'Matte Black Ceramic',
    image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'diastar-orig',
    name: 'DiaStar Original 60-Year',
    category: 'Classic',
    pricePKR: 590000,
    caseSize: '38 mm',
    movement: 'C07.611 Automatic',
    waterResistance: '100 m',
    strap: 'Stainless Steel & Ceramos™',
    image: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'centrix-gold',
    name: 'Centrix Automatic Diamonds',
    category: 'Luxury',
    pricePKR: 920000,
    caseSize: '39.5 mm',
    movement: 'Swiss Automatic',
    waterResistance: '50 m',
    strap: 'Gold-Tone PVD & Ceramic',
    image: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'cc-bronze',
    name: 'Captain Cook Bronze Edition',
    category: 'Diver',
    pricePKR: 685000,
    caseSize: '42 mm',
    movement: 'R763 Automatic (80h)',
    waterResistance: '300 m',
    strap: 'Rich Brown Leather',
    image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'florence-classic',
    name: 'Florence Classic Chronograph',
    category: 'Classic',
    pricePKR: 435000,
    caseSize: '38 mm',
    movement: 'Precision Swiss Quartz',
    waterResistance: '50 m',
    strap: 'Brushed Steel Link',
    image: 'https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'cc-chrono-auto',
    name: 'Captain Cook Chronograph Automatic',
    category: 'Chronograph',
    pricePKR: 1120000,
    caseSize: '43 mm',
    movement: 'R801 Automatic Chrono (59h)',
    waterResistance: '300 m',
    strap: 'Stainless Steel Rice-Grain',
    image: 'https://images.unsplash.com/photo-1614164185128-e4aa99c43673?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'ts-ceramic-white',
    name: 'True Square Cushion White',
    category: 'Square',
    pricePKR: 640000,
    caseSize: '41 mm',
    movement: 'R734 Automatic',
    waterResistance: '50 m',
    strap: 'White High-Tech Ceramic',
    image: 'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'hyperchrome-chrono',
    name: 'HyperChrome Tachymeter Chrono',
    category: 'Chronograph',
    pricePKR: 890000,
    caseSize: '45 mm',
    movement: 'Swiss Chronograph Quartz',
    waterResistance: '100 m',
    strap: 'Black Rubber & Ceramic',
    image: 'https://images.unsplash.com/photo-1526045431048-f857369baa09?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'centrix-open-heart',
    name: 'Centrix Open Heart Rose Gold',
    category: 'Luxury',
    pricePKR: 795000,
    caseSize: '35 mm',
    movement: 'R734 Automatic',
    waterResistance: '50 m',
    strap: 'Rose Gold PVD & Ceramic',
    image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'coupole-classic',
    name: 'Coupole Classic Automatic',
    category: 'Classic',
    pricePKR: 485000,
    caseSize: '41 mm',
    movement: 'C07.611 Automatic (80h)',
    waterResistance: '50 m',
    strap: 'Embossed Dark Leather',
    image: 'https://images.unsplash.com/photo-1594576722512-582bcd46fba3?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'cc-diver-300m',
    name: 'Captain Cook 300m Blue Sunburst',
    category: 'Diver',
    pricePKR: 730000,
    caseSize: '42 mm',
    movement: 'R763 Automatic (80h)',
    waterResistance: '300 m',
    strap: 'Steel Mesh Bracelet',
    image: 'https://images.unsplash.com/photo-1622434641406-a158123450f9?auto=format&fit=crop&w=800&q=80',
  },
];

const FALLBACK_IMG = 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80';

let state = {
  category: 'All',
  search: '',
  sort: 'featured',
  bag: [],
  wishlist: [],
  discountRate: 0,
  activeDrawerTab: 'bag',
};

const formatPKR = (amount) => 'PKR ' + Number(amount).toLocaleString('en-PK');

function showToast(text) {
  const toast = document.getElementById('toast');
  toast.textContent = text;
  toast.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.add('hidden'), 2400);
}

// ==================== INTRO ANIMATION ====================
function playIntro(durationMs = 1900) {
  const introEl = document.getElementById('rado-intro');
  const barEl = document.getElementById('intro-progress-bar');
  const pctEl = document.getElementById('intro-percent');

  introEl.classList.remove('is-hidden');
  barEl.style.width = '0%';
  pctEl.textContent = '0%';

  const start = performance.now();
  function step(now) {
    const progress = Math.min(1, (now - start) / durationMs);
    const pct = Math.round(progress * 100);
    barEl.style.width = `${pct}%`;
    pctEl.textContent = `${pct}%`;

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      setTimeout(() => introEl.classList.add('is-hidden'), 220);
    }
  }
  requestAnimationFrame(step);
}

// ==================== RENDER WATCHES ====================
function getFilteredWatches() {
  return WATCHES
    .filter((w) => {
      const matchesCat = state.category === 'All' || w.category === state.category;
      const q = state.search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        w.name.toLowerCase().includes(q) ||
        w.category.toLowerCase().includes(q) ||
        w.strap.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    })
    .sort((a, b) => {
      if (state.sort === 'price-asc') return a.pricePKR - b.pricePKR;
      if (state.sort === 'price-desc') return b.pricePKR - a.pricePKR;
      return 0;
    });
}

function renderWatches() {
  const grid = document.getElementById('watches-grid');
  const empty = document.getElementById('empty-state');
  const list = getFilteredWatches();

  if (!list.length) {
    grid.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }

  empty.classList.add('hidden');
  grid.innerHTML = list
    .map((watch) => {
      const saved = state.wishlist.includes(watch.id);
      return `
        <article class="watch-card rounded-xl bg-charcoal overflow-hidden flex flex-col justify-between">
          <div>
            <div class="relative aspect-[4/3] bg-surface border-b border-white/10 overflow-hidden">
              <img
                src="${watch.image}"
                alt="${watch.name}"
                onerror="this.src='${FALLBACK_IMG}'"
                class="w-full h-full object-cover hover:scale-105 transition duration-500"
              />
              <span class="absolute top-3 left-3 px-2.5 py-1 text-[10px] uppercase tracking-wider rounded bg-obsidian/85 text-gold border border-gold/40">
                ${watch.category}
              </span>
              <button
                type="button"
                onclick="toggleWishlist('${watch.id}')"
                aria-label="Save watch"
                class="absolute top-3 right-3 w-8 h-8 rounded-full bg-obsidian/85 border border-white/20 hover:border-gold flex items-center justify-center text-sm ${saved ? 'text-rose-400' : 'text-champagne'}"
              >
                ${saved ? '♥' : '♡'}
              </button>
            </div>

            <div class="p-5">
              <h4 class="font-display text-lg text-champagne font-semibold">${watch.name}</h4>
              <p class="text-xs text-muted mt-1">${watch.movement} • ${watch.caseSize}</p>
              <p class="text-xs text-muted mt-0.5">${watch.strap}</p>
              <p class="font-display text-lg text-gold font-bold mt-4">${formatPKR(watch.pricePKR)}</p>
            </div>
          </div>

          <div class="px-5 pb-5 pt-2 flex items-center gap-2.5">
            <button
              type="button"
              onclick="openQuickView('${watch.id}')"
              class="flex-1 py-2 text-xs uppercase tracking-wider rounded-md bg-surface hover:bg-obsidian text-champagne hover:text-gold border border-white/15 transition"
            >
              Details
            </button>
            <button
              type="button"
              onclick="addToBag('${watch.id}')"
              class="flex-1 py-2 text-xs uppercase tracking-wider rounded-md bg-gold hover:bg-goldLight text-obsidian font-bold border border-gold transition"
            >
              Add to Bag
            </button>
          </div>
        </article>
      `;
    })
    .join('');
}

// ==================== BAG & WISHLIST ====================
function addToBag(id) {
  const watch = WATCHES.find((w) => w.id === id);
  if (!watch) return;
  const existing = state.bag.find((item) => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    state.bag.push({ ...watch, qty: 1 });
  }
  updateCounters();
  renderDrawer();
  showToast(`${watch.name} added to Bag`);
}

function changeQty(id, delta) {
  const item = state.bag.find((i) => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.bag = state.bag.filter((i) => i.id !== id);
  }
  updateCounters();
  renderDrawer();
}

function toggleWishlist(id) {
  const watch = WATCHES.find((w) => w.id === id);
  if (!watch) return;
  if (state.wishlist.includes(id)) {
    state.wishlist = state.wishlist.filter((x) => x !== id);
    showToast(`Removed ${watch.name} from Saved`);
  } else {
    state.wishlist.push(id);
    showToast(`Saved ${watch.name}`);
  }
  updateCounters();
  renderWatches();
  renderDrawer();
}

function updateCounters() {
  const totalQty = state.bag.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('bag-count').textContent = totalQty;
  document.getElementById('wishlist-count').textContent = state.wishlist.length;
}

function renderDrawer() {
  const content = document.getElementById('drawer-content');
  const footer = document.getElementById('bag-footer');
  const tabBag = document.getElementById('tab-bag');
  const tabWish = document.getElementById('tab-wishlist');

  if (state.activeDrawerTab === 'bag') {
    tabBag.className = 'px-3 py-1 text-xs uppercase tracking-wider rounded bg-gold text-obsidian font-bold';
    tabWish.className = 'px-3 py-1 text-xs uppercase tracking-wider rounded border border-white/15 text-muted hover:text-gold';
    footer.classList.remove('hidden');

    if (!state.bag.length) {
      content.innerHTML = `<p class="text-sm text-muted text-center py-10">Your shopping bag is empty.</p>`;
    } else {
      content.innerHTML = state.bag
        .map(
          (item) => `
          <div class="p-3.5 rounded-lg bg-obsidian border border-white/15 flex items-center gap-3">
            <img src="${item.image}" alt="${item.name}" onerror="this.src='${FALLBACK_IMG}'" class="w-16 h-16 rounded object-cover border border-white/10 shrink-0" />
            <div class="flex-1 min-w-0">
              <p class="text-sm font-semibold text-champagne truncate">${item.name}</p>
              <p class="text-xs text-gold mt-0.5">${formatPKR(item.pricePKR)}</p>
              <div class="flex items-center gap-2 mt-2">
                <button type="button" onclick="changeQty('${item.id}', -1)" class="w-6 h-6 rounded border border-white/20 text-xs hover:border-gold">-</button>
                <span class="text-xs font-semibold px-1">${item.qty}</span>
                <button type="button" onclick="changeQty('${item.id}', 1)" class="w-6 h-6 rounded border border-white/20 text-xs hover:border-gold">+</button>
              </div>
            </div>
          </div>
        `
        )
        .join('');
    }

    const subtotal = state.bag.reduce((sum, item) => sum + item.pricePKR * item.qty, 0);
    const finalTotal = Math.round(subtotal * (1 - state.discountRate));
    document.getElementById('bag-total').textContent = formatPKR(finalTotal);
  } else {
    tabWish.className = 'px-3 py-1 text-xs uppercase tracking-wider rounded bg-gold text-obsidian font-bold';
    tabBag.className = 'px-3 py-1 text-xs uppercase tracking-wider rounded border border-white/15 text-muted hover:text-gold';
    footer.classList.add('hidden');

    const savedWatches = WATCHES.filter((w) => state.wishlist.includes(w.id));
    if (!savedWatches.length) {
      content.innerHTML = `<p class="text-sm text-muted text-center py-10">No saved watches yet.</p>`;
    } else {
      content.innerHTML = savedWatches
        .map(
          (w) => `
          <div class="p-3.5 rounded-lg bg-obsidian border border-white/15 flex items-center justify-between gap-3">
            <div>
              <p class="text-sm font-semibold text-champagne">${w.name}</p>
              <p class="text-xs text-gold mt-0.5">${formatPKR(w.pricePKR)}</p>
            </div>
            <button type="button" onclick="addToBag('${w.id}'); openDrawer('bag');" class="px-3 py-1.5 text-[11px] font-bold uppercase bg-gold text-obsidian rounded">
              Add
            </button>
          </div>
        `
        )
        .join('');
    }
  }
}

function openDrawer(tab = 'bag') {
  state.activeDrawerTab = tab;
  renderDrawer();
  document.getElementById('drawer-backdrop').classList.remove('hidden');
  document.getElementById('side-drawer').classList.remove('translate-x-full');
}

function closeDrawer() {
  document.getElementById('drawer-backdrop').classList.add('hidden');
  document.getElementById('side-drawer').classList.add('translate-x-full');
}

// ==================== QUICK VIEW MODAL ====================
function openQuickView(id) {
  const w = WATCHES.find((item) => item.id === id);
  if (!w) return;
  document.getElementById('qv-title').textContent = w.name;
  document.getElementById('qv-body').innerHTML = `
    <div class="aspect-square rounded-xl bg-surface border border-white/15 overflow-hidden">
      <img src="${w.image}" alt="${w.name}" onerror="this.src='${FALLBACK_IMG}'" class="w-full h-full object-cover" />
    </div>
    <div class="space-y-3">
      <p class="text-xs uppercase tracking-widest text-gold">${w.category} Series</p>
      <p class="font-display text-2xl text-champagne font-bold">${formatPKR(w.pricePKR)}</p>
      <ul class="text-xs text-muted space-y-1.5 border-y border-white/10 py-3">
        <li><strong class="text-champagne">Movement:</strong> ${w.movement}</li>
        <li><strong class="text-champagne">Case Diameter:</strong> ${w.caseSize}</li>
        <li><strong class="text-champagne">Water Resistance:</strong> ${w.waterResistance}</li>
        <li><strong class="text-champagne">Strap / Bracelet:</strong> ${w.strap}</li>
      </ul>
      <button type="button" onclick="addToBag('${w.id}'); closeQuickView(); openDrawer('bag');" class="w-full py-2.5 bg-gold hover:bg-goldLight text-obsidian text-xs font-bold uppercase tracking-wider rounded-md">
        Add to Bag
      </button>
    </div>
  `;
  const modal = document.getElementById('quick-view-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeQuickView() {
  const modal = document.getElementById('quick-view-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

// ==================== INIT EVENTS ====================
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear();
  playIntro(1800);
  renderWatches();
  renderDrawer();

  document.getElementById('skip-intro-btn').addEventListener('click', () => {
    document.getElementById('rado-intro').classList.add('is-hidden');
  });

  document.getElementById('replay-intro-btn').addEventListener('click', () => playIntro(1600));

  document.getElementById('hero-quick-add').addEventListener('click', () => {
    addToBag('cc-ceramic');
    openDrawer('bag');
  });

  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.category = btn.dataset.category;
      renderWatches();
    });
  });

  document.getElementById('search-input').addEventListener('input', (e) => {
    state.search = e.target.value;
    renderWatches();
  });

  document.getElementById('sort-select').addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderWatches();
  });

  document.getElementById('reset-filters-btn').addEventListener('click', () => {
    state.category = 'All';
    state.search = '';
    state.sort = 'featured';
    document.getElementById('search-input').value = '';
    document.getElementById('sort-select').value = 'featured';
    document.querySelectorAll('.filter-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.category === 'All');
    });
    renderWatches();
  });

  document.getElementById('open-bag-btn').addEventListener('click', () => openDrawer('bag'));
  document.getElementById('open-wishlist-btn').addEventListener('click', () => openDrawer('wishlist'));
  document.getElementById('tab-bag').addEventListener('click', () => {
    state.activeDrawerTab = 'bag';
    renderDrawer();
  });
  document.getElementById('tab-wishlist').addEventListener('click', () => {
    state.activeDrawerTab = 'wishlist';
    renderDrawer();
  });
  document.getElementById('close-drawer-btn').addEventListener('click', closeDrawer);
  document.getElementById('drawer-backdrop').addEventListener('click', closeDrawer);
  document.getElementById('close-qv-btn').addEventListener('click', closeQuickView);

  document.getElementById('apply-promo-btn').addEventListener('click', () => {
    const code = document.getElementById('promo-input').value.trim().toUpperCase();
    const status = document.getElementById('promo-status');
    if (code === 'RADO10') {
      state.discountRate = 0.1;
      status.textContent = '10% RADO10 discount applied!';
      status.className = 'text-[11px] text-emerald-400';
      renderDrawer();
    } else {
      state.discountRate = 0;
      status.textContent = 'Invalid code. Try RADO10 for 10% off.';
      status.className = 'text-[11px] text-rose-400';
      renderDrawer();
    }
  });

  document.getElementById('checkout-btn').addEventListener('click', () => {
    const msg = document.getElementById('checkout-msg');
    if (!state.bag.length) {
      showToast('Please add a watch to your bag first.');
      return;
    }
    const orderRef = 'RD-' + Math.floor(100000 + Math.random() * 900000);
    state.bag = [];
    state.discountRate = 0;
    updateCounters();
    renderDrawer();
    msg.textContent = `Order confirmed! Reference: ${orderRef}`;
    msg.classList.remove('hidden');
  });

  // Contact Form Handler
  document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('sender-name').value.trim();
    const topic = document.getElementById('sender-topic').value;
    const feedback = document.getElementById('contact-feedback');
    feedback.innerHTML = `Shukriya <strong>${name}</strong>! Aapka message ("${topic}") receive ho gaya hai. Aap direct email bhi kar sakti hain: <span class="underline">ashuquershi342@gmail.com</span>`;
    feedback.classList.remove('hidden');
    e.target.reset();
  });

  // Copy Gmail Button
  document.getElementById('copy-email-btn').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('ashuquershi342@gmail.com');
      showToast('Gmail copied: ashuquershi342@gmail.com');
    } catch {
      showToast('ashuquershi342@gmail.com');
    }
  });

  // Intersection Observer for Scroll Animations
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll('.reveal-on-scroll').forEach((el) => observer.observe(el));
});