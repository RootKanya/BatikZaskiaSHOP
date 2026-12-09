const LIVE_CATALOG_API =
  typeof SHOP_CONFIG !== 'undefined' && SHOP_CONFIG.apiUrl && SHOP_CONFIG.apiUrl.startsWith('http')
    ? SHOP_CONFIG.apiUrl
    : 'https://script.google.com/macros/s/AKfycbwezKCM-Occ0kuSgDksCfOE7oNoK12OUNxbb3-37QWKlVJMy6RISmzhDBTkz_PTkCyh/exec';

function formatRupiah(amount) {
  return 'Rp ' + Number(amount || 0).toLocaleString('id-ID');
}

document.addEventListener('DOMContentLoaded', () => {
  const gridEl = document.getElementById('shopCatalogGrid');
  const filterBtns = document.querySelectorAll('.filter-pill');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');

  // Modal elements matching index.html
  const modal = document.getElementById('productModal');
  const closeModalBtn = document.getElementById('prodModalCloseBtn');
  const modalImage = document.getElementById('prodModalImage');
  const modalCategory = document.getElementById('prodModalCategory');
  const modalTitle = document.getElementById('prodModalTitle');
  const modalPrice = document.getElementById('prodModalPrice');
  const modalPhilosophy = document.getElementById('prodModalPhilosophy');
  const modalSpecs = document.getElementById('prodModalSpecs');
  const qtyInput = document.getElementById('prodQtyInput');
  const qtyMinusBtn = document.getElementById('qtyMinusBtn');
  const qtyPlusBtn = document.getElementById('qtyPlusBtn');
  const prodSubtotal = document.getElementById('prodSubtotal');
  const prodWaBtn = document.getElementById('prodWaBtn');
  const prodIgBtn = document.getElementById('prodIgBtn');
  const igCopyHint = document.getElementById('igCopyHint');

  let currentFilter = 'all';
  let activeModalProduct = null;

  const CATEGORY_LABELS = {
    'cakra-palah': 'SERI CAKRA PALAH • IKON BLITAR',
    'khas-jugo': 'VARIASI KHAS DESA JUGO',
    'batik-komisi': 'BATIK KOMISI EKSKLUSIF'
  };

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  function buildOrderMessage(product, qty) {
    const total = formatRupiah(product.price * qty);
    return (
      `Halo Griya Batik Zakia, saya ingin memesan produk berikut:\n` +
      `• Motif: ${product.name} (${product.sku || '-'})\n` +
      `• Harga Satuan: ${formatRupiah(product.price)}\n` +
      `• Jumlah: ${qty} lembar\n` +
      `• Estimasi Total: ${total}\n\n` +
      `Mohon informasi ketersediaan stok dan pengiriman. Terima kasih.`
    );
  }

  function buildWhatsAppUrl(message) {
    const waNumber =
      typeof SHOP_CONFIG !== 'undefined' && SHOP_CONFIG.whatsappNumber
        ? SHOP_CONFIG.whatsappNumber
        : '6285791279747';
    return `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
  }

  function updateFilterCounts() {
    filterBtns.forEach((btn) => {
      const f = btn.dataset.filter;
      if (f === 'all') {
        btn.textContent = `Semua (${BATIK_PRODUCTS.length})`;
      } else if (f === 'cakra-palah') {
        const count = BATIK_PRODUCTS.filter((p) => p.category === 'cakra-palah').length;
        btn.textContent = `Seri Cakra Palah (${count})`;
      } else if (f === 'khas-jugo') {
        const count = BATIK_PRODUCTS.filter((p) => p.category === 'khas-jugo').length;
        btn.textContent = `Khas Desa Jugo (${count})`;
      } else if (f === 'batik-komisi') {
        const count = BATIK_PRODUCTS.filter((p) => p.category === 'batik-komisi').length;
        btn.textContent = `Batik Komisi (${count})`;
      }
    });
  }

  function renderProducts(filter) {
    currentFilter = filter;
    if (!gridEl) return;

    const list =
      filter === 'all'
        ? BATIK_PRODUCTS
        : BATIK_PRODUCTS.filter((item) => item.category === filter);

    gridEl.innerHTML = '';

    list.forEach((product) => {
      const stokText = product.stok || 'Tersedia';
      const isOut = stokText.toLowerCase() === 'habis';
      const isLow = stokText.toLowerCase() === 'stok menipis';
      const priceLabel = formatRupiah(product.price);
      const waLink = buildWhatsAppUrl(buildOrderMessage(product, 1));

      const stokBadgeStyle = isOut
        ? 'background:#fee2e2;color:#b91c1c;'
        : isLow
        ? 'background:#fef3c7;color:#b45309;'
        : 'background:#dcfce7;color:#15803d;';

      const card = document.createElement('article');
      card.className = 'product-card';
      card.innerHTML = `
        <div class="product-img-wrap" data-id="${product.id}" style="cursor:pointer;">
          <img src="${product.image}" alt="${product.name}" loading="lazy" />
          <span class="product-badge" style="${stokBadgeStyle}">${stokText}</span>
        </div>
        <div class="product-body">
          <span class="product-cat">${product.categoryLabel || CATEGORY_LABELS[product.category] || 'KOLEKSI BATIK ZAKIA'} • ${product.sku || ''}</span>
          <h3 class="product-title">${product.name}</h3>
          <p class="product-desc">${product.shortDesc || ''}</p>
          <div class="product-footer">
            <div>
              <span class="price-label">Harga Kain</span>
              <div class="product-price">${priceLabel}</div>
            </div>
            <div class="card-actions">
              <button type="button" class="btn-detail" data-id="${product.id}">Detail</button>
              <a href="${waLink}" target="_blank" rel="noopener" class="btn-buy" ${
                isOut ? 'style="opacity:0.5;pointer-events:none;"' : ''
              }>${isOut ? 'Habis' : 'Pesan WA'}</a>
            </div>
          </div>
        </div>
      `;
      gridEl.appendChild(card);
    });

    gridEl.querySelectorAll('[data-id]').forEach((el) => {
      el.addEventListener('click', () => openProductModal(el.dataset.id));
    });
  }

  function refreshModalOrderState() {
    if (!activeModalProduct || !qtyInput) return;
    const qty = Math.max(1, parseInt(qtyInput.value, 10) || 1);
    qtyInput.value = qty;

    if (prodSubtotal) {
      prodSubtotal.textContent = `Total: ${formatRupiah(activeModalProduct.price * qty)}`;
    }
    if (prodWaBtn) {
      prodWaBtn.href = buildWhatsAppUrl(buildOrderMessage(activeModalProduct, qty));
    }
  }

  function openProductModal(productId) {
    const product = BATIK_PRODUCTS.find((p) => p.id === productId);
    if (!product || !modal) return;

    activeModalProduct = product;
    const stokText = product.stok || 'Tersedia';
    const isOut = stokText.toLowerCase() === 'habis';

    if (modalImage) {
      modalImage.src = product.image;
      modalImage.alt = product.name;
    }
    if (modalCategory) {
      modalCategory.textContent = `${product.categoryLabel || CATEGORY_LABELS[product.category] || 'KOLEKSI BATIK ZAKIA'} • SKU: ${product.sku || '-'}`;
    }
    if (modalTitle) {
      modalTitle.textContent = product.name;
    }
    if (modalPrice) {
      modalPrice.textContent = `${formatRupiah(product.price)} (${stokText})`;
    }
    if (modalPhilosophy) {
      modalPhilosophy.textContent = product.philosophy || product.shortDesc || '';
    }
    if (modalSpecs) {
      modalSpecs.textContent =
        product.specs ||
        'Ukuran ± 200 cm × 115 cm • Bahan Katun Primisima Halus • Produksi Griya Batik Zakia';
    }
    if (qtyInput) {
      qtyInput.value = 1;
    }
    if (prodWaBtn) {
      prodWaBtn.style.opacity = isOut ? '0.5' : '1';
      prodWaBtn.style.pointerEvents = isOut ? 'none' : 'auto';
      prodWaBtn.textContent = isOut
        ? 'Stok Habis'
        : 'Pesan via WhatsApp (+62 857-9127-9747)';
    }

    refreshModalOrderState();
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeProductModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    activeModalProduct = null;
  }

  if (qtyMinusBtn && qtyInput) {
    qtyMinusBtn.addEventListener('click', () => {
      qtyInput.value = Math.max(1, (parseInt(qtyInput.value, 10) || 1) - 1);
      refreshModalOrderState();
    });
  }

  if (qtyPlusBtn && qtyInput) {
    qtyPlusBtn.addEventListener('click', () => {
      qtyInput.value = Math.min(50, (parseInt(qtyInput.value, 10) || 1) + 1);
      refreshModalOrderState();
    });
  }

  if (prodIgBtn) {
    prodIgBtn.addEventListener('click', () => {
      if (!activeModalProduct || !navigator.clipboard) return;
      const qty = Math.max(1, parseInt(qtyInput?.value, 10) || 1);
      navigator.clipboard.writeText(buildOrderMessage(activeModalProduct, qty)).catch(() => {});
      if (igCopyHint) {
        igCopyHint.textContent = 'Format pesanan disalin! Silakan tempel (Paste) di DM Instagram Batik Zakia.';
      }
    });
  }

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeProductModal);
  }
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProductModal();
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderProducts(btn.dataset.filter || 'all');
    });
  });

  async function syncLiveCatalog() {
    try {
      const res = await fetch(LIVE_CATALOG_API);
      const data = await res.json();
      if (data.ok && Array.isArray(data.items) && data.items.length > 0) {
        const existingMap = new Map(BATIK_PRODUCTS.map((p) => [p.id, p]));
        const syncedList = data.items.map((live) => {
          const base = existingMap.get(live.id) || {};
          const priceNum = Number(live.harga) || base.price || 175000;
          const cat = live.kategori || base.category || 'khas-jugo';
          return {
            id: live.id,
            sku: live.sku || base.sku || 'BZ-NEW',
            stok: live.stok || base.stok || 'Tersedia',
            name: live.nama || base.name || 'Batik Zakia',
            category: cat,
            categoryLabel: CATEGORY_LABELS[cat] || base.categoryLabel || 'KOLEKSI BATIK ZAKIA',
            price: priceNum,
            priceLabel: formatRupiah(priceNum),
            image: live.gambar || base.image || 'assets/images/batik/Cakra Palah.jpeg',
            shortDesc: live.deskripsi || base.shortDesc || 'Koleksi batik khas Griya Batik Zakia Desa Jugo, Blitar.',
            philosophy: live.filosofi || base.philosophy || 'Karya perajin perempuan Desa Jugo, Kecamatan Kesamben, Blitar.',
            specs: base.specs || 'Ukuran ± 200 cm × 115 cm • Bahan Katun Primisima Halus • Produksi Griya Batik Zakia'
          };
        });

        BATIK_PRODUCTS.length = 0;
        BATIK_PRODUCTS.push(...syncedList);
      }
    } catch (_) {
      // Tetap gunakan data bawaan jika offline
    }
  }

  updateFilterCounts();
  renderProducts('all');
  syncLiveCatalog().then(() => {
    updateFilterCounts();
    renderProducts(currentFilter);
  });
});