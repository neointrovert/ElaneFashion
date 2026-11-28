/* ==========================================================================
   ÉLANÉ — Zamonaviy Ayollar Modasi
   Vanilla JavaScript ES6+ Application Logic
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Mahsulotlar Ma'lumotlar Bazasi (14 ta noyob mahsulot, UZS narxlarda)
     ------------------------------------------------------------------------ */
  const PRODUCTS = [
    {
      id: 'eln-001',
      name: '«Aurelia» Ipak Midi Ko‘ylagi',
      category: "Ko'ylaklar",
      price: 799000,
      oldPrice: 980000,
      sizes: ['XS', 'S', 'M', 'L'],
      isNew: true,
      isBestSeller: true,
      popularity: 98,
      createdAt: 14,
      image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=800&q=80',
      description: '100% tabiiy tut ipakidan tikilgan, bel qismi nafis urg‘ulangan midi ko‘ylak. Ham kunduzgi uchrashuvlar, ham kechki tadbirlar uchun mukammal tanlov.'
    },
    {
      id: 'eln-002',
      name: '«Siena» Ikki Qismli Klassik Kostyum',
      category: 'Kostyumlar',
      price: 1090000,
      oldPrice: null,
      sizes: ['S', 'M', 'L', 'XL'],
      isNew: true,
      isBestSeller: true,
      popularity: 96,
      createdAt: 13,
      image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80',
      description: 'Me’moriy yelka chizig‘iga ega jaket va keng bichimli klassik shimdan iborat ikki qismli ansambl. Yuqori sifatli viskoza va jun aralashmasidan tayyorlangan.'
    },
    {
      id: 'eln-003',
      name: '«Margaux» Junli Kuzgi Palto',
      category: 'Ustki kiyimlar',
      price: 1250000,
      oldPrice: 1490000,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      isNew: true,
      isBestSeller: false,
      popularity: 92,
      createdAt: 12,
      image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80',
      description: 'Merinos juni asosidagi iliq va yengil kuz-qish paltosi. Erkin siluet va belbog‘i yordamida istalgan obrazga nafis yakun bag‘ishlaydi.'
    },
    {
      id: 'eln-004',
      name: '«Céline» Kaşmir Aralash Sviter',
      category: 'Toplar',
      price: 459000,
      oldPrice: null,
      sizes: ['XS', 'S', 'M', 'L'],
      isNew: true,
      isBestSeller: true,
      popularity: 95,
      createdAt: 11,
      image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80',
      description: 'Mayin kaşmir va organik paxta tolalaridan to‘qilgan kundalik nafis sviter. Teriga yoqimli tegadi va shaklini uzoq vaqt saqlaydi.'
    },
    {
      id: 'eln-005',
      name: '«Valeria» Keng Bichimli Palatso Shim',
      category: 'Shimlar',
      price: 549000,
      oldPrice: 650000,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      isNew: true,
      isBestSeller: false,
      popularity: 89,
      createdAt: 10,
      image: 'https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?auto=format&fit=crop&w=800&q=80',
      description: 'Yuqori belli, oyoq chizig‘ini vizual ravishda uzaytiruvchi palatso shim. Burmali old qismi va yumshoq tushuvchi matosi bilan ajralib turadi.'
    },
    {
      id: 'eln-006',
      name: '«Noémie» Tabiiy Charm Krossbodi Sumka',
      category: 'Aksessuarlar',
      price: 690000,
      oldPrice: null,
      sizes: ['S', 'M'],
      isNew: true,
      isBestSeller: true,
      popularity: 97,
      createdAt: 9,
      image: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=800&q=80',
      description: 'Qo‘lda sayqallangan silliq tabiiy charmdan ishlangan ixcham sumka. Oltin rangli furnitura va sozlanuvchi tasmaga ega.'
    },
    {
      id: 'eln-007',
      name: '«Élodie» Bordo Atlas Kechki Ko‘ylagi',
      category: "Ko'ylaklar",
      price: 889000,
      oldPrice: 1050000,
      sizes: ['XS', 'S', 'M', 'L'],
      isNew: true,
      isBestSeller: false,
      popularity: 91,
      createdAt: 8,
      image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80',
      description: 'Chuqur bordo tusidagi zich atlas ko‘ylak. Asimmetrik yelka va mayin drape detallari obrazga joziba qo‘shadi.'
    },
    {
      id: 'eln-008',
      name: '«Claire» Ipak Bluzka va Yengil Jaket',
      category: 'Toplar',
      price: 389000,
      oldPrice: null,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      isNew: true,
      isBestSeller: false,
      popularity: 86,
      createdAt: 7,
      image: 'https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=800&q=80',
      description: 'Minimalist yoqali va yashirin tugmali nafis bluzka. Ofis uslubi hamda kundalik jinsi yoki klassik shimlar bilan oson moslashadi.'
    },
    {
      id: 'eln-009',
      name: '«Verona» Monoxrom Uchlik Kostyum',
      category: 'Kostyumlar',
      price: 1190000,
      oldPrice: 1350000,
      sizes: ['S', 'M', 'L'],
      isNew: false,
      isBestSeller: false,
      popularity: 90,
      createdAt: 6,
      image: 'https://images.unsplash.com/photo-1548624313-0396c75e4b1a?auto=format&fit=crop&w=800&q=80',
      description: 'Nimcha, klassik pidjak va to‘g‘ri bichimli shimdan iborat zamonaviy uchlik to‘plam. Ishbilarmon ayollar garderobi uchun asosiy tanlov.'
    },
    {
      id: 'eln-010',
      name: '«Camille» Klassik Gabardin Trench',
      category: 'Ustki kiyimlar',
      price: 990000,
      oldPrice: null,
      sizes: ['XS', 'S', 'M', 'L'],
      isNew: false,
      isBestSeller: false,
      popularity: 94,
      createdAt: 5,
      image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=800&q=80',
      description: 'Suv o‘tkazmaydigan paxta gabardinidan tikilgan afsonaviy trench. Mavsumlararo ob-havoda uslub va qulaylikni birlashtiradi.'
    },
    {
      id: 'eln-011',
      name: '«Amélie» Trikotaj Midi Ko‘ylak',
      category: "Ko'ylaklar",
      price: 589000,
      oldPrice: null,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      isNew: false,
      isBestSeller: false,
      popularity: 88,
      createdAt: 4,
      image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=800&q=80',
      description: 'Qomatni mayin ta’kidlovchi zich viskoza trikotajidan tayyorlangan kundalik ko‘ylak. Sovuq kunlarda botinka va palto bilan ajoyib uyg‘unlashadi.'
    },
    {
      id: 'eln-012',
      name: '«Lucia» Tekis Bichimli Jun Shim',
      category: 'Shimlar',
      price: 489000,
      oldPrice: 560000,
      sizes: ['XS', 'S', 'M', 'L'],
      isNew: false,
      isBestSeller: false,
      popularity: 85,
      createdAt: 3,
      image: 'https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?auto=format&fit=crop&w=800&q=80',
      description: 'Aniq strelka chiziqlariga ega klassik shim. Nafas oluvchi matosi kun davomida g‘ijimlanmasdan tartibli ko‘rinishni saqlaydi.'
    },
    {
      id: 'eln-013',
      name: '«Solène» Ipak Sharf va Kamar To‘plami',
      category: 'Aksessuarlar',
      price: 289000,
      oldPrice: null,
      sizes: ['S', 'M', 'L'],
      isNew: false,
      isBestSeller: false,
      popularity: 87,
      createdAt: 2,
      image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=800&q=80',
      description: 'Mualliflik naqshiga ega 100% ipak ro‘mol va ingichka tabiiy charm kamar. Har qanday bazaviy kiyimni bir zumda boyitadi.'
    },
    {
      id: 'eln-014',
      name: '«Estelle» Minimalist Atlas Top',
      category: 'Toplar',
      price: 329000,
      oldPrice: 390000,
      sizes: ['XS', 'S', 'M', 'L'],
      isNew: false,
      isBestSeller: false,
      popularity: 84,
      createdAt: 1,
      image: 'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?auto=format&fit=crop&w=800&q=80',
      description: 'Jaket ostidan yoki alohida kiyish uchun mo‘ljallangan yengil atlas top. Mayin jilosi va aniq bichimi bilan ajralib turadi.'
    }
  ];

  const FREE_SHIPPING_THRESHOLD = 700000;
  const STANDARD_SHIPPING_FEE = 35000;
  const STORAGE_KEYS = {
    CART: 'elane_uz_cart_v1',
    WISHLIST: 'elane_uz_wishlist_v1'
  };

  /* ------------------------------------------------------------------------
     2. Ilova Holati (Application State)
     ------------------------------------------------------------------------ */
  const state = {
    cart: loadStorage(STORAGE_KEYS.CART, []),
    wishlist: loadStorage(STORAGE_KEYS.WISHLIST, []),
    filters: {
      category: 'Barchasi',
      size: 'Barchasi',
      maxPrice: 1300000,
      search: '',
      sort: 'newest'
    },
    quickView: {
      productId: null,
      size: 'M',
      qty: 1
    }
  };

  /* ------------------------------------------------------------------------
     3. Yordamchi Funksiyalar (Utilities)
     ------------------------------------------------------------------------ */
  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : fallback;
    } catch (err) {
      console.warn('LocalStorage o‘qishda xatolik:', err);
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.warn('LocalStorage saqlashda xatolik:', err);
    }
  }

  function formatUZS(amount) {
    return `${Number(amount).toLocaleString('ru-RU')} so'm`;
  }

  function getProductById(id) {
    return PRODUCTS.find((item) => item.id === id) || null;
  }

  function showToast(message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast-item';
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 3000);
  }

  /* ------------------------------------------------------------------------
     4. Mahsulot Kartochkasi Generatori (Product Card Renderer)
     ------------------------------------------------------------------------ */
  function createProductCardHTML(product) {
    const isWished = state.wishlist.includes(product.id);
    const discountPercent = product.oldPrice
      ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
      : 0;

    let badgeHTML = '';
    if (product.oldPrice) {
      badgeHTML = `<span class="product-badge badge-sale">-${discountPercent}%</span>`;
    } else if (product.isNew) {
      badgeHTML = `<span class="product-badge badge-new">Yangi</span>`;
    }

    return `
      <article class="product-card" data-product-id="${product.id}">
        <div class="product-media">
          ${badgeHTML}
          <button
            type="button"
            class="wishlist-toggle-btn ${isWished ? 'active' : ''}"
            data-action="toggle-wishlist"
            data-id="${product.id}"
            aria-label="${isWished ? 'Sevimlilardan olib tashlash' : 'Sevimlilarga qo‘shish'}"
            aria-pressed="${isWished}"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>

          <img
            src="${product.image}"
            alt="${product.name}"
            loading="lazy"
            data-fallback-img="true"
          >

          <div class="product-hover-actions">
            <button type="button" class="card-action-btn card-quick-btn" data-action="quick-view" data-id="${product.id}">
              Tezkor ko'rish
            </button>
            <button type="button" class="card-action-btn card-cart-btn" data-action="quick-add" data-id="${product.id}">
              Savatga
            </button>
          </div>
        </div>

        <div class="product-info">
          <span class="product-category-label">${product.category}</span>
          <h3 class="product-title">
            <button type="button" class="product-title-btn" data-action="quick-view" data-id="${product.id}">
              ${product.name}
            </button>
          </h3>
          <span class="product-sizes-hint">O'lchamlar: ${product.sizes.join(' · ')}</span>
          <div class="product-price-row">
            <span class="product-price">${formatUZS(product.price)}</span>
            ${product.oldPrice ? `<span class="product-old-price">${formatUZS(product.oldPrice)}</span>` : ''}
          </div>
        </div>
      </article>
    `;
  }

  function attachImageFallbacks(root = document) {
    const images = root.querySelectorAll('img');
    images.forEach((img) => {
      if (img.dataset.errorBound) return;
      img.dataset.errorBound = 'true';
      img.addEventListener('error', () => {
        img.src = 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80';
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Bo'limlarni Render Qilish (New Arrivals, Best Sellers, Catalog)
     ------------------------------------------------------------------------ */
  function renderNewArrivals() {
    const grid = document.getElementById('newArrivalsGrid');
    if (!grid) return;
    const newItems = PRODUCTS.filter((p) => p.isNew).slice(0, 8);
    grid.innerHTML = newItems.map(createProductCardHTML).join('');
    attachImageFallbacks(grid);
  }

  function renderBestSellers() {
    const grid = document.getElementById('bestSellersGrid');
    if (!grid) return;
    const bestItems = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4);
    grid.innerHTML = bestItems.map(createProductCardHTML).join('');
    attachImageFallbacks(grid);
  }

  function getFilteredCatalogProducts() {
    const { category, size, maxPrice, search, sort } = state.filters;
    const query = search.trim().toLowerCase();

    const filtered = PRODUCTS.filter((product) => {
      // Kategoriya tekshiruvi ("Kundalik kiyimlar" Toplar va Shimlarni qamrab oladi)
      let matchesCategory = true;
      if (category === 'Kundalik kiyimlar') {
        matchesCategory = product.category === 'Toplar' || product.category === 'Shimlar';
      } else if (category !== 'Barchasi') {
        matchesCategory = product.category === category;
      }

      // O'lcham tekshiruvi
      const matchesSize = size === 'Barchasi' || product.sizes.includes(size);

      // Narx tekshiruvi
      const matchesPrice = product.price <= maxPrice;

      // Qidiruv matni (nomi, kategoriya yoki tavsif)
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query);

      return matchesCategory && matchesSize && matchesPrice && matchesSearch;
    });

    // Saralash
    return filtered.sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price;
      if (sort === 'price-desc') return b.price - a.price;
      if (sort === 'popular') return b.popularity - a.popularity;
      return b.createdAt - a.createdAt;
    });
  }

  function renderCatalog() {
    const grid = document.getElementById('catalogGrid');
    const countEl = document.getElementById('catalogCount');
    const emptyEl = document.getElementById('emptyCatalogState');
    if (!grid || !countEl || !emptyEl) return;

    const results = getFilteredCatalogProducts();
    countEl.textContent = `${results.length} ta mahsulot topildi`;

    if (results.length === 0) {
      grid.innerHTML = '';
      grid.classList.add('hidden');
      emptyEl.classList.remove('hidden');
    } else {
      emptyEl.classList.add('hidden');
      grid.classList.remove('hidden');
      grid.innerHTML = results.map(createProductCardHTML).join('');
      attachImageFallbacks(grid);
    }
  }

  function syncAllWishlistButtons() {
    document.querySelectorAll('[data-action="toggle-wishlist"]').forEach((btn) => {
      const id = btn.dataset.id;
      const active = state.wishlist.includes(id);
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (state.quickView.productId) {
      const qvWishBtn = document.getElementById('qvWishlistBtn');
      if (qvWishBtn) {
        qvWishBtn.classList.toggle('active', state.wishlist.includes(state.quickView.productId));
      }
    }
  }

  /* ------------------------------------------------------------------------
     6. Sevimlilar (Wishlist) Boshqaruvi
     ------------------------------------------------------------------------ */
  function toggleWishlist(productId) {
    const product = getProductById(productId);
    if (!product) return;

    const index = state.wishlist.indexOf(productId);
    if (index === -1) {
      state.wishlist.push(productId);
      showToast(`«${product.name}» sevimlilarga qo‘shildi`);
    } else {
      state.wishlist.splice(index, 1);
      showToast(`«${product.name}» sevimlilardan olib tashlandi`);
    }

    saveStorage(STORAGE_KEYS.WISHLIST, state.wishlist);
    updateWishlistUI();
    syncAllWishlistButtons();
  }

  function updateWishlistUI() {
    const badge = document.getElementById('wishlistBadge');
    const drawerCount = document.getElementById('wishlistDrawerCount');
    const container = document.getElementById('wishlistItemsContainer');

    if (badge) badge.textContent = String(state.wishlist.length);
    if (drawerCount) drawerCount.textContent = String(state.wishlist.length);
    if (!container) return;

    if (state.wishlist.length === 0) {
      container.innerHTML = `
        <div class="drawer-empty-state">
          <h3>Sevimlilar ro'yxati bo'sh</h3>
          <p>Yoqtirgan kiyimlaringizni keyinroq ko‘rish uchun yurakcha belgisini bosing.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = state.wishlist
      .map((id) => {
        const product = getProductById(id);
        if (!product) return '';
        return `
          <div class="drawer-item">
            <img src="${product.image}" alt="${product.name}">
            <div class="drawer-item-info">
              <div class="drawer-item-top">
                <h4 class="drawer-item-title">${product.name}</h4>
              </div>
              <span class="drawer-item-meta">${product.category}</span>
              <span class="drawer-item-price">${formatUZS(product.price)}</span>
              <div class="drawer-item-controls">
                <button type="button" class="btn btn-primary" style="padding: 0.45rem 0.85rem; min-height: 34px; font-size: 0.8rem;" data-wish-to-cart="${product.id}">
                  Savatga qo'shish
                </button>
                <button type="button" class="remove-item-btn" data-remove-wish="${product.id}">
                  O'chirish
                </button>
              </div>
            </div>
          </div>
        `;
      })
      .join('');
    attachImageFallbacks(container);
  }

  /* ------------------------------------------------------------------------
     7. Xarid Savati (Shopping Bag) Boshqaruvi
     ------------------------------------------------------------------------ */
  function addToCart(productId, size = null, quantity = 1) {
    const product = getProductById(productId);
    if (!product) return;

    const chosenSize = size && product.sizes.includes(size) ? size : product.sizes[0];
    const existingItem = state.cart.find(
      (item) => item.productId === productId && item.size === chosenSize
    );

    if (existingItem) {
      existingItem.qty += quantity;
    } else {
      state.cart.push({
        productId,
        size: chosenSize,
        qty: quantity
      });
    }

    saveStorage(STORAGE_KEYS.CART, state.cart);
    updateCartUI();
    showToast(`«${product.name}» (${chosenSize}) savatga qo‘shildi`);
  }

  function updateCartItemQty(productId, size, delta) {
    const idx = state.cart.findIndex(
      (item) => item.productId === productId && item.size === size
    );
    if (idx === -1) return;

    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }

    saveStorage(STORAGE_KEYS.CART, state.cart);
    updateCartUI();
  }

  function removeCartItem(productId, size) {
    state.cart = state.cart.filter(
      (item) => !(item.productId === productId && item.size === size)
    );
    saveStorage(STORAGE_KEYS.CART, state.cart);
    updateCartUI();
    showToast('Mahsulot savatdan olib tashlandi');
  }

  function getCartTotals() {
    let totalCount = 0;
    let subtotal = 0;

    state.cart.forEach((entry) => {
      const product = getProductById(entry.productId);
      if (!product) return;
      totalCount += entry.qty;
      subtotal += product.price * entry.qty;
    });

    const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
    const total = subtotal + shipping;

    return { totalCount, subtotal, shipping, total };
  }

  function updateCartUI() {
    const { totalCount, subtotal, shipping, total } = getCartTotals();

    const badge = document.getElementById('cartBadge');
    const drawerCount = document.getElementById('cartDrawerCount');
    const container = document.getElementById('cartItemsContainer');
    const footer = document.getElementById('cartDrawerFooter');
    const progressText = document.getElementById('shippingProgressText');
    const progressFill = document.getElementById('shippingProgressFill');

    if (badge) badge.textContent = String(totalCount);
    if (drawerCount) drawerCount.textContent = String(totalCount);

    // Bepul yetkazib berish progress bari
    if (progressText && progressFill) {
      if (subtotal >= FREE_SHIPPING_THRESHOLD) {
        progressText.innerHTML = 'Tabriklaymiz! Siz uchun <strong>bepul yetkazib berish</strong> faollashtirildi.';
        progressFill.style.width = '100%';
      } else {
        const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
        const pct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
        progressText.innerHTML = `Bepul yetkazib berish uchun yana <strong>${formatUZS(remaining)}</strong> xarid qiling`;
        progressFill.style.width = `${pct}%`;
      }
    }

    if (!container || !footer) return;

    if (state.cart.length === 0) {
      footer.classList.add('hidden');
      container.innerHTML = `
        <div class="drawer-empty-state">
          <h3>Savatingiz hozircha bo'sh</h3>
          <p>ÉLANÉ kolleksiyasidan o‘zingizga mos nafis kiyimlarni tanlang.</p>
          <button type="button" class="btn btn-primary" style="margin-top: 1rem;" id="emptyCartBrowseBtn">
            Kolleksiyani ko'rish
          </button>
        </div>
      `;
      const browseBtn = document.getElementById('emptyCartBrowseBtn');
      if (browseBtn) {
        browseBtn.addEventListener('click', () => {
          closeAllOverlays();
          document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
        });
      }
      return;
    }

    footer.classList.remove('hidden');
    container.innerHTML = state.cart
      .map((entry) => {
        const product = getProductById(entry.productId);
        if (!product) return '';
        return `
          <div class="drawer-item">
            <img src="${product.image}" alt="${product.name}">
            <div class="drawer-item-info">
              <div class="drawer-item-top">
                <h4 class="drawer-item-title">${product.name}</h4>
              </div>
              <span class="drawer-item-meta">O'lcham: <strong>${entry.size}</strong></span>
              <span class="drawer-item-price">${formatUZS(product.price * entry.qty)}</span>
              <div class="drawer-item-controls">
                <div class="mini-stepper">
                  <button type="button" data-cart-dec="${product.id}" data-size="${entry.size}" aria-label="Kamaytirish">&minus;</button>
                  <span>${entry.qty}</span>
                  <button type="button" data-cart-inc="${product.id}" data-size="${entry.size}" aria-label="Oshirish">+</button>
                </div>
                <button type="button" class="remove-item-btn" data-cart-rem="${product.id}" data-size="${entry.size}">
                  O'chirish
                </button>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    attachImageFallbacks(container);

    document.getElementById('cartSubtotal').textContent = formatUZS(subtotal);
    document.getElementById('cartShipping').textContent = shipping === 0 ? 'Bepul' : formatUZS(shipping);
    document.getElementById('cartTotal').textContent = formatUZS(total);
  }

  /* ------------------------------------------------------------------------
     8. Tezkor Ko'rish Modali (Product Quick View)
     ------------------------------------------------------------------------ */
  function openQuickView(productId) {
    const product = getProductById(productId);
    if (!product) return;

    state.quickView = {
      productId: product.id,
      size: product.sizes[0],
      qty: 1
    };

    document.getElementById('qvImage').src = product.image;
    document.getElementById('qvImage').alt = product.name;
    document.getElementById('qvCategory').textContent = product.category;
    document.getElementById('qvTitle').textContent = product.name;
    document.getElementById('qvPrice').textContent = formatUZS(product.price);
    document.getElementById('qvDescription').textContent = product.description;
    document.getElementById('qvSelectedSizeLabel').textContent = state.quickView.size;
    document.getElementById('qvQtyValue').textContent = '1';

    const oldPriceEl = document.getElementById('qvOldPrice');
    if (product.oldPrice) {
      oldPriceEl.textContent = formatUZS(product.oldPrice);
      oldPriceEl.classList.remove('hidden');
    } else {
      oldPriceEl.classList.add('hidden');
    }

    const badgeEl = document.getElementById('qvBadge');
    if (product.oldPrice) {
      const pct = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
      badgeEl.textContent = `-${pct}%`;
      badgeEl.className = 'product-badge badge-sale';
    } else if (product.isNew) {
      badgeEl.textContent = 'Yangi';
      badgeEl.className = 'product-badge badge-new';
    } else {
      badgeEl.className = 'product-badge hidden';
    }

    const sizesWrap = document.getElementById('qvSizesContainer');
    sizesWrap.innerHTML = product.sizes
      .map(
        (sz) => `
          <button type="button" class="qv-size-btn ${sz === state.quickView.size ? 'active' : ''}" data-qv-size="${sz}">
            ${sz}
          </button>
        `
      )
      .join('');

    const qvWishBtn = document.getElementById('qvWishlistBtn');
    qvWishBtn.classList.toggle('active', state.wishlist.includes(product.id));

    openModal('quickViewModal');
  }

  /* ------------------------------------------------------------------------
     9. Drawer va Modal Boshqaruvi (Accessibility & Backdrop)
     ------------------------------------------------------------------------ */
  function closeAllOverlays() {
    document.querySelectorAll('.side-drawer').forEach((drawer) => {
      drawer.classList.remove('open');
      setTimeout(() => {
        if (!drawer.classList.contains('open')) drawer.hidden = true;
      }, 360);
    });

    document.querySelectorAll('.modal-dialog').forEach((modal) => {
      modal.classList.remove('open');
      setTimeout(() => {
        if (!modal.classList.contains('open')) modal.hidden = true;
      }, 280);
    });

    const backdrop = document.getElementById('overlayBackdrop');
    if (backdrop) backdrop.classList.remove('active');
    document.body.style.overflow = '';

    const menuBtn = document.getElementById('openMobileMenu');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
  }

  function openDrawer(drawerId) {
    closeAllOverlays();
    const drawer = document.getElementById(drawerId);
    const backdrop = document.getElementById('overlayBackdrop');
    if (!drawer || !backdrop) return;

    drawer.hidden = false;
    backdrop.classList.add('active');
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
      drawer.classList.add('open');
    });
  }

  function openModal(modalId) {
    closeAllOverlays();
    const modal = document.getElementById(modalId);
    const backdrop = document.getElementById('overlayBackdrop');
    if (!modal || !backdrop) return;

    modal.hidden = false;
    backdrop.classList.add('active');
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
      modal.classList.add('open');
    });
  }

  /* ------------------------------------------------------------------------
     10. Katalog Filtrlarini Yangilash
     ------------------------------------------------------------------------ */
  function applyCategoryFilter(categoryName, scrollToCatalog = true) {
    state.filters.category = categoryName;

    // Katalogdagi pill tugmalarni yangilash
    const pills = document.querySelectorAll('#categoryFilterPills .pill-btn');
    pills.forEach((btn) => {
      const btnCat = btn.dataset.category;
      btn.classList.toggle('active', btnCat === categoryName);
    });

    renderCatalog();

    if (scrollToCatalog) {
      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function resetAllFilters() {
    state.filters = {
      category: 'Barchasi',
      size: 'Barchasi',
      maxPrice: 1300000,
      search: '',
      sort: 'newest'
    };

    const searchInput = document.getElementById('catalogSearchInput');
    const sortSelect = document.getElementById('catalogSortSelect');
    const priceSlider = document.getElementById('priceRangeInput');
    const priceVal = document.getElementById('priceRangeValue');

    if (searchInput) searchInput.value = '';
    if (sortSelect) sortSelect.value = 'newest';
    if (priceSlider) priceSlider.value = '1300000';
    if (priceVal) priceVal.textContent = formatUZS(1300000);

    document.querySelectorAll('#categoryFilterPills .pill-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.category === 'Barchasi');
    });

    document.querySelectorAll('#sizeFilterPills .pill-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.size === 'Barchasi');
    });

    renderCatalog();
  }

  /* ------------------------------------------------------------------------
     11. Demo Checkout (Rasmiylashtirish) Mantiqi
     ------------------------------------------------------------------------ */
  function openCheckoutModal() {
    if (state.cart.length === 0) {
      showToast('Avval savatga mahsulot qo‘shing');
      return;
    }

    const { subtotal, shipping, total } = getCartTotals();
    const listEl = document.getElementById('checkoutSummaryList');

    listEl.innerHTML = state.cart
      .map((entry) => {
        const product = getProductById(entry.productId);
        if (!product) return '';
        return `
          <li>
            <span>${product.name} (${entry.size}) &times; ${entry.qty}</span>
            <strong>${formatUZS(product.price * entry.qty)}</strong>
          </li>
        `;
      })
      .join('');

    document.getElementById('checkoutSubtotal').textContent = formatUZS(subtotal);
    document.getElementById('checkoutShipping').textContent = shipping === 0 ? 'Bepul' : formatUZS(shipping);
    document.getElementById('checkoutTotal').textContent = formatUZS(total);

    // Shaklni dastlabki holatga keltirish
    document.getElementById('checkoutFormView').classList.remove('hidden');
    document.getElementById('checkoutSuccessView').classList.add('hidden');
    document.getElementById('errFullName').textContent = '';
    document.getElementById('errPhone').textContent = '';
    document.getElementById('errAddress').textContent = '';

    openModal('checkoutModal');
  }

  function handleCheckoutSubmit(event) {
    event.preventDefault();

    const nameInput = document.getElementById('custFullName');
    const phoneInput = document.getElementById('custPhone');
    const addressInput = document.getElementById('custAddress');

    const errName = document.getElementById('errFullName');
    const errPhone = document.getElementById('errPhone');
    const errAddress = document.getElementById('errAddress');

    errName.textContent = '';
    errPhone.textContent = '';
    errAddress.textContent = '';

    let isValid = true;
    const fullName = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const address = addressInput.value.trim();

    if (fullName.length < 3) {
      errName.textContent = 'Iltimos, to‘liq ism-sharifingizni kiriting (kamida 3 ta belgi).';
      isValid = false;
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 9) {
      errPhone.textContent = 'Iltimos, to‘g‘ri telefon raqamini kiriting (masalan: +998 90 123 45 67).';
      isValid = false;
    }

    if (address.length < 8) {
      errAddress.textContent = 'Iltimos, yetkazib berish manzilini batafsil kiriting.';
      isValid = false;
    }

    if (!isValid) return;

    // Demo buyurtma yakuni
    const demoRef = `#ELN-${Math.floor(1000 + Math.random() * 9000)}`;
    document.getElementById('demoOrderNumber').textContent = `Namoyish raqami: ${demoRef}`;
    document.getElementById('successCustomerName').textContent = fullName;

    state.cart = [];
    saveStorage(STORAGE_KEYS.CART, state.cart);
    updateCartUI();

    document.getElementById('checkoutForm').reset();
    document.getElementById('checkoutFormView').classList.add('hidden');
    document.getElementById('checkoutSuccessView').classList.remove('hidden');
  }

  /* ------------------------------------------------------------------------
     12. Hodisalar Tinglovchilari (Event Listeners)
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Announcement Bar yopish
    const closeAnnBtn = document.getElementById('closeAnnouncement');
    if (closeAnnBtn) {
      closeAnnBtn.addEventListener('click', () => {
        document.getElementById('announcementBar')?.classList.add('dismissed');
      });
    }

    // Header scroll soyasi
    const header = document.getElementById('siteHeader');
    window.addEventListener(
      'scroll',
      () => {
        if (header) header.classList.toggle('scrolled', window.scrollY > 24);
      },
      { passive: true }
    );

    // Header tugmalari
    document.getElementById('headerSearchBtn')?.addEventListener('click', () => {
      const searchInput = document.getElementById('catalogSearchInput');
      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => searchInput?.focus(), 450);
    });

    document.getElementById('openWishlistBtn')?.addEventListener('click', () => {
      openDrawer('wishlistDrawer');
    });

    document.getElementById('openCartBtn')?.addEventListener('click', () => {
      openDrawer('cartDrawer');
    });

    document.getElementById('openMobileMenu')?.addEventListener('click', (e) => {
      e.currentTarget.setAttribute('aria-expanded', 'true');
      openDrawer('mobileNavDrawer');
    });

    // Navigatsiya kategoriya havolalari
    document.querySelectorAll('[data-nav-category]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const category = link.dataset.navCategory;
        if (link.hasAttribute('data-close-mobile')) {
          closeAllOverlays();
        }
        applyCategoryFilter(category, true);
      });
    });

    document.querySelectorAll('[data-close-mobile]').forEach((link) => {
      if (!link.hasAttribute('data-nav-category')) {
        link.addEventListener('click', () => closeAllOverlays());
      }
    });

    // Featured Category kartochkalari
    document.querySelectorAll('[data-category-card]').forEach((card) => {
      card.addEventListener('click', () => {
        applyCategoryFilter(card.dataset.categoryCard, true);
      });
    });

    // Kampaniya CTA tugmasi
    document.getElementById('campaignExploreBtn')?.addEventListener('click', (e) => {
      e.preventDefault();
      applyCategoryFilter("Ko'ylaklar", true);
    });

    // Katalog filtr va qidiruv boshqaruvi
    document.getElementById('catalogSearchInput')?.addEventListener('input', (e) => {
      state.filters.search = e.target.value;
      renderCatalog();
    });

    document.getElementById('catalogSortSelect')?.addEventListener('change', (e) => {
      state.filters.sort = e.target.value;
      renderCatalog();
    });

    document.getElementById('categoryFilterPills')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-category]');
      if (!btn) return;
      applyCategoryFilter(btn.dataset.category, false);
    });

    document.getElementById('sizeFilterPills')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-size]');
      if (!btn) return;
      state.filters.size = btn.dataset.size;
      document.querySelectorAll('#sizeFilterPills .pill-btn').forEach((el) => {
        el.classList.toggle('active', el === btn);
      });
      renderCatalog();
    });

    document.getElementById('priceRangeInput')?.addEventListener('input', (e) => {
      const val = Number(e.target.value);
      state.filters.maxPrice = val;
      document.getElementById('priceRangeValue').textContent = formatUZS(val);
      renderCatalog();
    });

    document.getElementById('clearFiltersBtn')?.addEventListener('click', resetAllFilters);
    document.getElementById('emptyResetBtn')?.addEventListener('click', resetAllFilters);

    // Mahsulot kartochkalari delegatsiyasi (New Arrivals, Catalog, Best Sellers)
    document.addEventListener('click', (e) => {
      const actionBtn = e.target.closest('[data-action]');
      if (!actionBtn) return;

      const action = actionBtn.dataset.action;
      const productId = actionBtn.dataset.id;

      if (action === 'toggle-wishlist') {
        toggleWishlist(productId);
      } else if (action === 'quick-view') {
        openQuickView(productId);
      } else if (action === 'quick-add') {
        addToCart(productId);
      }
    });

    // Wishlist Drawer ichidagi tugmalar
    document.getElementById('wishlistItemsContainer')?.addEventListener('click', (e) => {
      const addBtn = e.target.closest('[data-wish-to-cart]');
      if (addBtn) {
        addToCart(addBtn.dataset.wishToCart);
        return;
      }
      const remBtn = e.target.closest('[data-remove-wish]');
      if (remBtn) {
        toggleWishlist(remBtn.dataset.removeWish);
      }
    });

    // Cart Drawer ichidagi tugmalar
    document.getElementById('cartItemsContainer')?.addEventListener('click', (e) => {
      const decBtn = e.target.closest('[data-cart-dec]');
      if (decBtn) {
        updateCartItemQty(decBtn.dataset.cartDec, decBtn.dataset.size, -1);
        return;
      }
      const incBtn = e.target.closest('[data-cart-inc]');
      if (incBtn) {
        updateCartItemQty(incBtn.dataset.cartInc, incBtn.dataset.size, 1);
        return;
      }
      const remBtn = e.target.closest('[data-cart-rem]');
      if (remBtn) {
        removeCartItem(remBtn.dataset.cartRem, remBtn.dataset.size);
      }
    });

    document.getElementById('proceedCheckoutBtn')?.addEventListener('click', openCheckoutModal);

    // Quick View Modal boshqaruvi
    document.getElementById('qvSizesContainer')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-qv-size]');
      if (!btn) return;
      state.quickView.size = btn.dataset.qvSize;
      document.getElementById('qvSelectedSizeLabel').textContent = state.quickView.size;
      document.querySelectorAll('#qvSizesContainer .qv-size-btn').forEach((el) => {
        el.classList.toggle('active', el === btn);
      });
    });

    document.getElementById('qvQtyMinus')?.addEventListener('click', () => {
      if (state.quickView.qty > 1) {
        state.quickView.qty -= 1;
        document.getElementById('qvQtyValue').textContent = String(state.quickView.qty);
      }
    });

    document.getElementById('qvQtyPlus')?.addEventListener('click', () => {
      if (state.quickView.qty < 10) {
        state.quickView.qty += 1;
        document.getElementById('qvQtyValue').textContent = String(state.quickView.qty);
      }
    });

    document.getElementById('qvAddToCartBtn')?.addEventListener('click', () => {
      if (!state.quickView.productId) return;
      addToCart(state.quickView.productId, state.quickView.size, state.quickView.qty);
      closeAllOverlays();
    });

    document.getElementById('qvWishlistBtn')?.addEventListener('click', () => {
      if (state.quickView.productId) {
        toggleWishlist(state.quickView.productId);
      }
    });

    document.getElementById('qvSizeGuideTrigger')?.addEventListener('click', () => {
      openModal('sizeGuideModal');
    });

    document.getElementById('openSizeGuideBtn')?.addEventListener('click', () => {
      openModal('sizeGuideModal');
    });

    // Checkout form va tugmalar
    document.getElementById('checkoutForm')?.addEventListener('submit', handleCheckoutSubmit);
    document.getElementById('finishDemoCheckoutBtn')?.addEventListener('click', () => {
      closeAllOverlays();
      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
    });

    // Newsletter form validatsiyasi
    document.getElementById('newsletterForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('newsletterEmail');
      const feedback = document.getElementById('newsletterFeedback');
      const email = emailInput.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

      if (!emailRegex.test(email)) {
        feedback.textContent = 'Iltimos, to‘g‘ri elektron pochta manzilini kiriting.';
        feedback.className = 'form-feedback error';
        emailInput.focus();
        return;
      }

      feedback.textContent = 'Rahmat! Siz ÉLANÉ klubiga muvaffaqiyatli obuna bo‘ldingiz (10% promo-kod: ELANE10).';
      feedback.className = 'form-feedback success';
      emailInput.value = '';
      showToast('ÉLANÉ yangiliklariga obuna tasdiqlandi');
    });

    // Instagram placeholder
    document.getElementById('instagramPlaceholderLink')?.addEventListener('click', (e) => {
      e.preventDefault();
      showToast('@elane.uz — Instagram sahifasi namoyish rejimida');
    });

    // Drawer va Modal yopish tugmalari, Backdrop va Escape klavishi
    document.querySelectorAll('[data-close-drawer], [data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', closeAllOverlays);
    });

    document.getElementById('overlayBackdrop')?.addEventListener('click', closeAllOverlays);

    document.querySelectorAll('.modal-dialog').forEach((dialog) => {
      dialog.addEventListener('click', (e) => {
        if (e.target === dialog) closeAllOverlays();
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAllOverlays();
      }
    });
  }

  /* ------------------------------------------------------------------------
     13. Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     14. Ilovani Ishga Tushirish (Bootstrap)
     ------------------------------------------------------------------------ */
  function initApp() {
    renderNewArrivals();
    renderBestSellers();
    renderCatalog();
    updateCartUI();
    updateWishlistUI();
    attachImageFallbacks(document);
    bindEvents();
    initScrollReveal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();