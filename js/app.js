// ================== Product data ==================
const products = [
  { title: "فستان مشجر طويل",        price: 259, rating: 84,  img: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800&auto=format&fit=crop" },
  { title: "عباية سوداء كلاسيكية",   price: 229, rating: 112, img: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?q=80&w=800&auto=format&fit=crop" },
  { title: "فستان زهري ناعم",        price: 219, rating: 76,  img: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=800&auto=format&fit=crop" },
  { title: "عباية مفتوحة أنيقة",      price: 279, rating: 98,  img: "https://images.unsplash.com/photo-1590650046871-92c887180603?q=80&w=800&auto=format&fit=crop" },
  { title: "فستان ناعم بربطة خصر",    price: 249, rating: 125, img: "https://images.unsplash.com/photo-1554568218-0f1715e72254?q=80&w=800&auto=format&fit=crop" }
];

function renderProducts() {
  const grid = document.getElementById('productGrid');
  if (!grid) return;
  grid.innerHTML = products.map(p => `
    <div class="product-card">
      <div class="product-img">
        <img src="${p.img}" alt="${p.title}" loading="lazy">
        <button class="fav-btn" aria-label="إضافة للمفضلة">
          <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.6l-1-1a5.5 5.5 0 10-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 000-7.8z"/></svg>
        </button>
      </div>
      <div class="product-title">${p.title}</div>
      <div class="product-meta">
        <span class="price">${p.price} ر.س</span>
        <span class="rating"><span class="stars">★★★★★</span>(${p.rating})</span>
      </div>
    </div>
  `).join('');
}

// ================== Mobile top-nav toggle ==================
function initMobileNav() {
  const navToggle = document.getElementById('navToggle');
  const mainnav = document.querySelector('nav.mainnav');
  if (!navToggle || !mainnav) return;

  navToggle.addEventListener('click', () => {
    mainnav.classList.toggle('open');
  });
}

// ================== "المتجر" mega menu dropdown ==================
function initMegaMenu() {
  const storeItem = document.getElementById('storeItem');
  const storeBtn = document.getElementById('storeBtn');
  if (!storeItem || !storeBtn) return;

  const isMobile = () => window.innerWidth <= 900;

  function open() {
    storeItem.classList.add('open');
    storeBtn.setAttribute('aria-expanded', 'true');
  }
  function close() {
    storeItem.classList.remove('open');
    storeBtn.setAttribute('aria-expanded', 'false');
  }
  function toggle() {
    storeItem.classList.contains('open') ? close() : open();
  }

  // Desktop: open on hover, close when mouse leaves
  storeItem.addEventListener('mouseenter', () => { if (!isMobile()) open(); });
  storeItem.addEventListener('mouseleave', () => { if (!isMobile()) close(); });

  // Click/tap: toggle (works for both desktop click and mobile tap)
  storeBtn.addEventListener('click', (e) => {
    e.preventDefault();
    toggle();
  });

  // Close when clicking outside
  document.addEventListener('click', (e) => {
    if (!storeItem.contains(e.target)) close();
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
}

// ================== Chat widget ==================
function initChatWidget() {
  const chatWidget = document.getElementById('chatWidget');
  const chatLauncher = document.getElementById('chatLauncher');
  const chatClose = document.getElementById('chatClose');
  const chatMinimize = document.getElementById('chatMinimize');
  if (!chatWidget || !chatLauncher) return;

  function closeChat() {
    chatWidget.classList.add('hidden');
    chatLauncher.classList.add('show');
  }
  function openChat() {
    chatWidget.classList.remove('hidden');
    chatLauncher.classList.remove('show');
  }

  chatClose?.addEventListener('click', closeChat);
  chatMinimize?.addEventListener('click', closeChat);
  chatLauncher.addEventListener('click', openChat);
}

// ================== Promo dots auto-rotate ==================
function initPromoDots() {
  const dots = document.querySelectorAll('.promo-dots span');
  if (!dots.length) return;
  let dotIndex = 0;
  setInterval(() => {
    dots.forEach(d => d.classList.remove('on'));
    dotIndex = (dotIndex + 1) % dots.length;
    dots[dotIndex].classList.add('on');
  }, 3500);
}

// ================== Init ==================
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  initMobileNav();
  initMegaMenu();
  initChatWidget();
  initPromoDots();
});