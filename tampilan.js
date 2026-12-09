#INI HANYA GAMBARAN SAJA, MASIH MENUNGGU UPDATE DARI HTML DAN CSSNYA. TERIMAKASIH HEHEHE

'use strict';

const destinations = [
  {
    id: 'pantai-kuta',
    name: 'Pantai Kuta',
    location: 'Bali',
    category: 'pantai',
    image: 'images/pantai-kuta.svg',
    description: 'Pantai berpasir lembut yang terkenal dengan ombak untuk berselancar dan pemandangan matahari terbenam.'
  },
  {
    id: 'pantai-pink',
    name: 'Pantai Pink',
    location: 'Labuan Bajo, Nusa Tenggara Timur',
    category: 'pantai',
    image: 'images/pantai-pink.svg',
    description: 'Pantai dengan pasir berwarna merah muda dan air laut jernih, cocok untuk snorkeling.'
  },
  {
    id: 'gunung-bromo',
    name: 'Gunung Bromo',
    location: 'Jawa Timur',
    category: 'alam',
    image: 'images/gunung-bromo.svg',
    description: 'Gunung berapi aktif dengan lautan pasir luas. Favorit untuk menyaksikan matahari terbit.'
  },
  {
    id: 'danau-toba',
    name: 'Danau Toba',
    location: 'Sumatera Utara',
    category: 'alam',
    image: 'images/danau-toba.svg',
    description: 'Danau vulkanik terbesar di Asia Tenggara dengan Pulau Samosir di tengahnya.'
  },
  {
    id: 'raja-ampat',
    name: 'Raja Ampat',
    location: 'Papua Barat Daya',
    category: 'alam',
    image: 'images/raja-ampat.svg',
    description: 'Gugusan pulau karang dengan kekayaan bawah laut yang termasuk paling beragam di dunia.'
  },
  {
    id: 'candi-borobudur',
    name: 'Candi Borobudur',
    location: 'Magelang, Jawa Tengah',
    category: 'sejarah',
    image: 'images/candi-borobudur.svg',
    description: 'Candi Buddha abad ke-9 yang megah dengan ribuan relief dan deretan stupa.'
  },
  {
    id: 'benteng-rotterdam',
    name: 'Benteng Rotterdam',
    location: 'Makassar, Sulawesi Selatan',
    category: 'sejarah',
    image: 'images/benteng-rotterdam.svg',
    description: 'Benteng peninggalan masa lalu di tepi pantai Makassar, kini menjadi pusat budaya dan museum.'
  },
  {
    id: 'keraton-yogyakarta',
    name: 'Keraton Yogyakarta',
    location: 'Daerah Istimewa Yogyakarta',
    category: 'budaya',
    image: 'images/keraton-yogyakarta.svg',
    description: 'Istana sultan yang masih berfungsi, tempat melihat gamelan, tari, dan tradisi Jawa.'
  },
  {
    id: 'desa-penglipuran',
    name: 'Desa Penglipuran',
    location: 'Bangli, Bali',
    category: 'budaya',
    image: 'images/desa-penglipuran.svg',
    description: 'Desa adat yang bersih dan tertata, dengan rumah-rumah tradisional Bali dan hutan bambu.'
  },
  {
    id: 'kuliner-malioboro',
    name: 'Kuliner Malioboro',
    location: 'Yogyakarta',
    category: 'kuliner',
    image: 'images/kuliner-malioboro.svg',
    description: 'Jajanan dan makan malam lesehan di sepanjang jalan paling ramai di Yogyakarta.'
  },
  {
    id: 'kuliner-pasar-gede',
    name: 'Kuliner Pasar Gede',
    location: 'Surakarta, Jawa Tengah',
    category: 'kuliner',
    image: 'images/kuliner-pasar-gede.svg',
    description: 'Pasar tradisional dengan aneka makanan khas Solo, dari dawet sampai nasi liwet.'
  }
];

const CATEGORY_LABELS = {
  pantai: 'Pantai',
  alam: 'Alam',
  sejarah: 'Sejarah',
  budaya: 'Budaya',
  kuliner: 'Kuliner'
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const normalizeText = (text) => text.toLowerCase().trim();

const escapeHtml = (text) =>
  String(text).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const filterState = {
  query: '',
  category: 'semua'
};

const searchEls = {
  form: $('#search-form'),
  input: $('#search-input'),
  clearButton: $('#search-clear'),
  filters: $('#filters'),
  grid: $('#destination-grid'),
  count: $('#result-count'),
  emptyState: $('#empty-state'),
  emptyMessage: $('#empty-message'),
  resetButton: $('#reset-filters')
};

function getFilteredDestinations() {
  const keyword = normalizeText(filterState.query);

  return destinations.filter((place) => {
    const matchCategory =
      filterState.category === 'semua' || place.category === filterState.category;
    const matchKeyword =
      keyword === '' ||
      normalizeText(place.name).includes(keyword) ||
      normalizeText(place.location).includes(keyword);

    return matchCategory && matchKeyword;
  });
}

function createCardHTML(place) {
  const name = escapeHtml(place.name);
  const label = escapeHtml(CATEGORY_LABELS[place.category] || place.category);

  return `
    <li class="card">
      <button type="button" class="card-media" data-gallery-id="${escapeHtml(place.id)}"
              aria-label="Perbesar foto ${name}">
        <img src="${escapeHtml(place.image)}" alt="Ilustrasi ${name}" width="1200" height="800" loading="lazy">
        <span class="badge">${label}</span>
      </button>
      <div class="card-body">
        <h3 class="card-title">${name}</h3>
        <p class="card-location">${escapeHtml(place.location)}</p>
        <p class="card-desc">${escapeHtml(place.description)}</p>
        <button type="button" class="btn btn-small" data-gallery-id="${escapeHtml(place.id)}">Lihat Foto</button>
      </div>
    </li>`;
}

function renderDestinations() {
  const results = getFilteredDestinations();
  const hasResults = results.length > 0;

  searchEls.grid.innerHTML = results.map(createCardHTML).join('');
  searchEls.grid.hidden = !hasResults;
  searchEls.emptyState.hidden = hasResults;
  searchEls.count.textContent = hasResults
    ? `Menampilkan ${results.length} dari ${destinations.length} destinasi`
    : '';

  if (!hasResults) {
    searchEls.emptyMessage.textContent = buildEmptyMessage();
  }
}

function buildEmptyMessage() {
  const keyword = filterState.query.trim();
  const categoryText =
    filterState.category !== 'semua'
      ? ` pada kategori ${CATEGORY_LABELS[filterState.category]}`
      : '';

  return keyword
    ? `Destinasi "${keyword}" tidak ditemukan${categoryText}.`
    : `Belum ada destinasi${categoryText}.`;
}

function updateClearButton() {
  searchEls.clearButton.hidden = searchEls.input.value === '';
}

function setCategory(category) {
  filterState.category = category;

  $$('.chip', searchEls.filters).forEach((chip) => {
    const isActive = chip.dataset.category === category;
    chip.classList.toggle('is-active', isActive);
    chip.setAttribute('aria-pressed', String(isActive));
  });

  renderDestinations();
}

function clearSearch({ keepFocus = true } = {}) {
  searchEls.input.value = '';
  filterState.query = '';
  updateClearButton();
  renderDestinations();
  if (keepFocus) searchEls.input.focus();
}

function initSearchAndFilter() {
  searchEls.input.addEventListener('input', () => {
    filterState.query = searchEls.input.value;
    updateClearButton();
    renderDestinations();
  });

  searchEls.form.addEventListener('submit', (event) => event.preventDefault());

  searchEls.input.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && searchEls.input.value !== '') {
      event.preventDefault();
      clearSearch();
    }
  });

  searchEls.clearButton.addEventListener('click', () => clearSearch());

  searchEls.filters.addEventListener('click', (event) => {
    const chip = event.target.closest('.chip');
    if (chip) setCategory(chip.dataset.category);
  });

  searchEls.resetButton.addEventListener('click', () => {
    clearSearch({ keepFocus: false });
    setCategory('semua');
    searchEls.input.focus();
  });

  searchEls.grid.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-gallery-id]');
    if (!trigger) return;
    const index = destinations.findIndex((place) => place.id === trigger.dataset.galleryId);
    if (index !== -1) openLightbox(index, trigger);
  });

  renderDestinations();
}

const navEls = {
  header: $('#site-header'),
  toggle: $('#nav-toggle'),
  menu: $('#nav-menu'),
  links: $$('.nav-link'),
  backToTop: $('#back-to-top')
};

function setMenuOpen(isOpen) {
  navEls.menu.classList.toggle('is-open', isOpen);
  navEls.toggle.setAttribute('aria-expanded', String(isOpen));
  navEls.toggle.setAttribute('aria-label', isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi');
  document.body.classList.toggle('menu-open', isOpen);
}

const isMenuOpen = () => navEls.menu.classList.contains('is-open');

function scrollToSection(hash) {
  const target = document.getElementById(hash.replace('#', ''));
  if (!target) return;

  target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  history.pushState(null, '', hash);

  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
}

function setActiveNavLink(sectionId) {
  navEls.links.forEach((link) => {
    const isActive = link.getAttribute('href') === `#${sectionId}`;
    link.classList.toggle('is-active', isActive);
    if (isActive) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
}

function initNavigation() {
  navEls.toggle.addEventListener('click', () => setMenuOpen(!isMenuOpen()));

  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[data-scroll]');
    if (!link) return;
    event.preventDefault();
    scrollToSection(link.getAttribute('href'));
    if (isMenuOpen()) setMenuOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isMenuOpen()) {
      setMenuOpen(false);
      navEls.toggle.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (isMenuOpen() && !event.target.closest('#site-header')) setMenuOpen(false);
  });

  window.matchMedia('(min-width: 769px)').addEventListener('change', (event) => {
    if (event.matches) setMenuOpen(false);
  });

  const sections = navEls.links
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveNavLink(entry.target.id);
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );
  sections.forEach((section) => observer.observe(section));

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      navEls.header.classList.toggle('is-scrolled', window.scrollY > 10);
      navEls.backToTop.hidden = window.scrollY < 600;
      ticking = false;
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  navEls.backToTop.addEventListener('click', () => scrollToSection('#beranda'));
}

const galleryEls = {
  grid: $('#gallery-grid'),
  lightbox: $('#lightbox'),
  image: $('#lb-image'),
  caption: $('#lb-caption'),
  counter: $('#lb-counter'),
  closeButton: $('#lb-close'),
  prevButton: $('#lb-prev'),
  nextButton: $('#lb-next')
};

const lightboxState = {
  index: 0,
  lastFocused: null
};

const isLightboxOpen = () => !galleryEls.lightbox.hidden;

function renderGallery() {
  galleryEls.grid.innerHTML = destinations
    .map((place, index) => {
      const name = escapeHtml(place.name);
      return `
        <li>
          <button type="button" class="gallery-item" data-index="${index}"
                  aria-label="Lihat foto ${name} dalam ukuran besar">
            <img src="${escapeHtml(place.image)}" alt="Ilustrasi ${name}" width="1200" height="800" loading="lazy">
            <span class="gallery-caption">${name}</span>
          </button>
        </li>`;
    })
    .join('');
}

function showLightboxImage(index) {
  const total = destinations.length;
  lightboxState.index = (index + total) % total;

  const place = destinations[lightboxState.index];
  galleryEls.image.src = place.image;
  galleryEls.image.alt = `Ilustrasi ${place.name}`;
  galleryEls.caption.textContent = `${place.name}, ${place.location}`;
  galleryEls.counter.textContent = `${lightboxState.index + 1} / ${total}`;

  [lightboxState.index - 1, lightboxState.index + 1].forEach((i) => {
    new Image().src = destinations[(i + total) % total].image;
  });
}

const showNextImage = () => showLightboxImage(lightboxState.index + 1);
const showPrevImage = () => showLightboxImage(lightboxState.index - 1);

function openLightbox(index, triggerElement) {
  lightboxState.lastFocused = triggerElement || document.activeElement;
  showLightboxImage(index);
  galleryEls.lightbox.hidden = false;
  document.body.classList.add('lightbox-open');
  galleryEls.closeButton.focus();
}

function closeLightbox() {
  galleryEls.lightbox.hidden = true;
  document.body.classList.remove('lightbox-open');
  if (lightboxState.lastFocused) lightboxState.lastFocused.focus();
}

function trapFocus(event) {
  const focusable = [galleryEls.closeButton, galleryEls.prevButton, galleryEls.nextButton];
  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function initGallery() {
  renderGallery();

  galleryEls.grid.addEventListener('click', (event) => {
    const item = event.target.closest('.gallery-item');
    if (item) openLightbox(Number(item.dataset.index), item);
  });

  galleryEls.closeButton.addEventListener('click', closeLightbox);
  galleryEls.prevButton.addEventListener('click', showPrevImage);
  galleryEls.nextButton.addEventListener('click', showNextImage);

  galleryEls.lightbox.addEventListener('click', (event) => {
    if (event.target === galleryEls.lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (event) => {
    if (!isLightboxOpen()) return;

    switch (event.key) {
      case 'Escape':
        closeLightbox();
        break;
      case 'ArrowRight':
        event.preventDefault();
        showNextImage();
        break;
      case 'ArrowLeft':
        event.preventDefault();
        showPrevImage();
        break;
      case 'Tab':
        trapFocus(event);
        break;
    }
  });

  let touchStartX = 0;
  galleryEls.lightbox.addEventListener('touchstart', (event) => {
    touchStartX = event.changedTouches[0].clientX;
  }, { passive: true });
  galleryEls.lightbox.addEventListener('touchend', (event) => {
    const distance = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(distance) < 50) return;
    if (distance < 0) showNextImage();
    else showPrevImage();
  }, { passive: true });
}

function init() {
  initSearchAndFilter();
  initNavigation();
  initGallery();

  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

init();
