async function syncLiveCatalog() {
    if (
      typeof SHOP_CONFIG === 'undefined' ||
      !SHOP_CONFIG.apiUrl ||
      !SHOP_CONFIG.apiUrl.startsWith('http')
    ) {
      return;
    }
    try {
      const res = await fetch(SHOP_CONFIG.apiUrl);
      const data = await res.json();
      if (data.ok && Array.isArray(data.items)) {
        const liveMap = new Map(data.items.map((row) => [row.id, row]));
        BATIK_PRODUCTS.forEach((prod) => {
          const live = liveMap.get(prod.id);
          if (live) {
            if (live.sku) prod.sku = live.sku;
            if (live.harga) {
              prod.price = Number(live.harga);
              prod.priceLabel = formatRupiah(prod.price);
            }
            if (live.stok) prod.stok = live.stok;
          }
        });
      }
    } catch (_) {
      // Tetap gunakan data bawaan jika offline
    }
  }
  
document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Nav Toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
      });
    });
  }

  // 2. Marketplace Catalog & WhatsApp / Instagram Ordering
  const catalogGrid = document.getElementById('shopCatalogGrid');
  const filterPills = document.querySelectorAll('#shopFilters .filter-pill');

  const modal = document.getElementById('productModal');
  const modalCloseBtn = document.getElementById('prodModalCloseBtn');
  const modalImage = document.getElementById('prodModalImage');
  const modalCategory = document.getElementById('prodModalCategory');
  const modalTitle = document.getElementById('prodModalTitle');
  const modalPrice = document.getElementById('prodModalPrice');
  const modalPhilosophy = document.getElementById('prodModalPhilosophy');
  const modalSpecs = document.getElementById('prodModalSpecs');

  const qtyMinusBtn = document.getElementById('qtyMinusBtn');
  const qtyPlusBtn = document.getElementById('qtyPlusBtn');
  const qtyInput = document.getElementById('prodQtyInput');
  const subtotalEl = document.getElementById('prodSubtotal');
  const waBtn = document.getElementById('prodWaBtn');
  const igBtn = document.getElementById('prodIgBtn');
  const igCopyHint = document.getElementById('igCopyHint');

  let activeProduct = null;

  function formatRupiah(amount) {
    return 'Rp ' + amount.toLocaleString('id-ID');
  }

  function buildOrderMessage(product, qty) {
    const total = formatRupiah(product.price * qty);
    return (
      `Halo Griya Batik Zakia, saya ingin memesan produk berikut:\n` +
      `• Motif: ${product.name}\n` +
      `• Harga Satuan: ${product.priceLabel}\n` +
      `• Jumlah: ${qty} lembar\n` +
      `• Estimasi Total: ${total}\n\n` +
      `Mohon informasi ketersediaan stok dan pengiriman. Terima kasih.`
    );
  }

  function updateOrderLinks() {
    if (!activeProduct || !qtyInput) return;
    const qty = Math.max(1, Number(qtyInput.value) || 1);
    const total = activeProduct.price * qty;

    if (subtotalEl) {
      subtotalEl.textContent = `Total: ${formatRupiah(total)}`;
    }

    const waNumber = typeof SHOP_CONFIG !== 'undefined' ? SHOP_CONFIG.whatsappNumber : '6285791279747';
    const message = encodeURIComponent(buildOrderMessage(activeProduct, qty));
    if (waBtn) {
      waBtn.href = `https://wa.me/${waNumber}?text=${message}`;
    }
    if (igBtn && typeof SHOP_CONFIG !== 'undefined') {
      igBtn.href = SHOP_CONFIG.instagramUrl;
    }
  }

  function openProductModal(product) {
    if (!modal) return;
    activeProduct = product;
    modalImage.src = product.image;
    modalImage.alt = product.name;
    modalCategory.textContent = product.categoryLabel;
    modalTitle.textContent = product.name;
    modalPrice.textContent = product.priceLabel;
    modalPhilosophy.textContent = product.philosophy;
    modalSpecs.textContent = product.specs;

    if (qtyInput) qtyInput.value = '1';
    if (igCopyHint) {
      igCopyHint.textContent =
        'Klik tombol Instagram untuk menyalin format pesanan otomatis & membuka profil Instagram Batik Zakia.';
    }

    updateOrderLinks();

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProductModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (qtyMinusBtn && qtyInput) {
    qtyMinusBtn.addEventListener('click', () => {
      const current = Number(qtyInput.value) || 1;
      if (current > 1) {
        qtyInput.value = String(current - 1);
        updateOrderLinks();
      }
    });
  }

  if (qtyPlusBtn && qtyInput) {
    qtyPlusBtn.addEventListener('click', () => {
      const current = Number(qtyInput.value) || 1;
      if (current < 50) {
        qtyInput.value = String(current + 1);
        updateOrderLinks();
      }
    });
  }

  if (igBtn) {
    igBtn.addEventListener('click', () => {
      if (!activeProduct || !qtyInput) return;
      const qty = Math.max(1, Number(qtyInput.value) || 1);
      const text = buildOrderMessage(activeProduct, qty);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(() => {});
      }
      if (igCopyHint) {
        igCopyHint.textContent = 'Format pesanan disalin! Silakan tempel (Paste) di DM Instagram Batik Zakia.';
      }
    });
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProductModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProductModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProductModal();
  });

  function renderProducts(filter = 'all') {
    if (!catalogGrid || typeof BATIK_PRODUCTS === 'undefined') return;

    const list =
      filter === 'all'
        ? BATIK_PRODUCTS
        : BATIK_PRODUCTS.filter((item) => item.category === filter);

    catalogGrid.innerHTML = '';

    const waNumber = typeof SHOP_CONFIG !== 'undefined' ? SHOP_CONFIG.whatsappNumber : '6285791279747';

    list.forEach((product) => {
      const quickWaMsg = encodeURIComponent(buildOrderMessage(product, 1));
      const card = document.createElement('article');
      card.className = 'product-card';
      card.innerHTML = `
        <div class="product-thumb">
          <img src="${product.image}" alt="${product.name}" loading="lazy" />
          <span class="product-price-tag">${product.priceLabel}</span>
        </div>
        <div class="product-body">
          <div class="product-cat">${product.categoryLabel}</div>
          <h3 class="product-title">${product.name}</h3>
          <p class="product-desc">${product.shortDesc}</p>
          <div class="product-actions">
            <button type="button" class="btn-prod-detail">Detail</button>
            <a href="https://wa.me/${waNumber}?text=${quickWaMsg}" target="_blank" rel="noopener" class="btn-prod-wa">
              Pesan WA
            </a>
          </div>
        </div>
      `;

      card.querySelector('.product-thumb').addEventListener('click', () => openProductModal(product));
      card.querySelector('.btn-prod-detail').addEventListener('click', () => openProductModal(product));

      catalogGrid.appendChild(card);
    });

    filterPills.forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.filter === filter);
    });
  }

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      renderProducts(pill.dataset.filter);
    });
  });

  renderProducts('all');
});