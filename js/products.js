function formatRupiah(amount) {
  return 'Rp ' + Number(amount || 0).toLocaleString('id-ID');
}

document.addEventListener('DOMContentLoaded', () => {
  const gridEl = document.getElementById('productGrid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const modal = document.getElementById('productModal');
  const modalBody = document.getElementById('modalBody');
  const closeModalBtn = document.getElementById('closeModalBtn');

  let currentFilter = 'all';

  const CATEGORY_LABELS = {
    'cakra-palah': 'SERI CAKRA PALAH • IKON BLITAR',
    'khas-jugo': 'VARIASI KHAS DESA JUGO',
    'batik-komisi': 'BATIK KOMISI EKSKLUSIF'
  };

  function buildOrderMessage(product, qty) {
    const total = formatRupiah(product.price * qty);
    return (
      `Halo Griya Batik Zakia, saya ingin memesan produk berikut:\n` +
      `• Motif: ${product.name} (${product.sku || '-'})\n` +
      `• Harga Satuan: ${product.priceLabel}\n` +
      `• Jumlah: ${qty} lembar\n` +
      `• Estimasi Total: ${total}\n\n` +
      `Mohon informasi ketersediaan stok dan pengiriman. Terima kasih.`
    );
  }

  function buildWhatsAppUrl(message) {
    return `https://wa.me/${SHOP_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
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
      const isOut = (product.stok || '').toLowerCase() === 'habis';
      const isLow = (product.stok || '').toLowerCase() === 'stok menipis';
      const waLink = buildWhatsAppUrl(buildOrderMessage(product, 1));

      const stokBadgeColor = isOut
        ? 'background:#3a1818;color:#ff8a80;'
        : isLow
        ? 'background:#3a2e14;color:#ffd54f;'
        : 'background:#163020;color:#81c784;';

      const card = document.createElement('article');
      card.className = 'product-card';
      card.innerHTML = `
        <div class="product-img-wrap" data-id="${product.id}">
          <img src="${product.image}" alt="${product.name}" loading="lazy" />
          <span class="product-badge" style="${stokBadgeColor}">${product.stok || 'Tersedia'}</span>
        </div>
        <div class="product-body">
          <span class="product-cat">${product.categoryLabel} • ${product.sku || ''}</span>
          <h3 class="product-title">${product.name}</h3>
          <p class="product-desc">${product.shortDesc}</p>
          <div class="product-footer">
            <div>
              <span class="price-label">Harga Kain</span>
              <div class="product-price">${product.priceLabel}</div>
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

  function openProductModal(productId) {
    const product = BATIK_PRODUCTS.find((p) => p.id === productId);
    if (!product || !modal || !modalBody) return;

    let qty = 1;
    const isOut = (product.stok || '').toLowerCase() === 'habis';

    modalBody.innerHTML = `
      <div class="modal-grid">
        <div class="modal-img">
          <img src="${product.image}" alt="${product.name}" />
        </div>
        <div class="modal-info">
          <span class="product-cat">${product.categoryLabel} • SKU: ${product.sku || '-'}</span>
          <h3>${product.name}</h3>
          <div class="modal-price">${product.priceLabel} <small style="font-size:0.85rem;color:#aaa;">(${product.stok || 'Tersedia'})</small></div>
          <p class="modal-philosophy">${product.philosophy}</p>
          <p class="modal-specs">${product.specs}</p>

          <div class="qty-row">
            <label for="modalQty">Jumlah (lembar):</label>
            <input type="number" id="modalQty" min="1" max="100" value="1" />
          </div>

          <div class="modal-cta-group">
            <a id="modalWaBtn" href="${buildWhatsAppUrl(buildOrderMessage(product, 1))}" target="_blank" rel="noopener" class="btn-buy" ${
              isOut ? 'style="opacity:0.5;pointer-events:none;"' : ''
            }>
              ${isOut ? 'Stok Habis' : 'Pesan via WhatsApp'}
            </a>
            <a href="${SHOP_CONFIG.instagramUrl}" target="_blank" rel="noopener" class="btn-detail">
              DM Instagram
            </a>
          </div>
        </div>
      </div>
    `;

    const qtyInput = document.getElementById('modalQty');
    const waBtn = document.getElementById('modalWaBtn');
    if (qtyInput && waBtn) {
      qtyInput.addEventListener('input', () => {
        qty = Math.max(1, parseInt(qtyInput.value, 10) || 1);
        waBtn.href = buildWhatsAppUrl(buildOrderMessage(product, qty));
      });
    }

    modal.classList.add('open');
  }

  if (closeModalBtn && modal) {
    closeModalBtn.addEventListener('click', () => modal.classList.remove('open'));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('open');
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
        const existingMap = new Map(BATIK_PRODUCTS.map((p) => [p.id, p]));
        data.items.forEach((live) => {
          if (existingMap.has(live.id)) {
            const prod = existingMap.get(live.id);
            if (live.sku) prod.sku = live.sku;
            if (live.harga) {
              prod.price = Number(live.harga);
              prod.priceLabel = formatRupiah(prod.price);
            }
            if (live.stok) prod.stok = live.stok;
          } else if (live.nama) {
            const priceNum = Number(live.harga) || 175000;
            BATIK_PRODUCTS.unshift({
              id: live.id,
              sku: live.sku || 'BZ-NEW',
              stok: live.stok || 'Tersedia',
              name: live.nama,
              category: live.kategori || 'khas-jugo',
              categoryLabel: CATEGORY_LABELS[live.kategori] || 'KOLEKSI BATIK ZAKIA',
              price: priceNum,
              priceLabel: formatRupiah(priceNum),
              image: live.gambar || 'assets/images/batik/Cakra Palah.jpeg',
              shortDesc: live.deskripsi || 'Koleksi batik khas Griya Batik Zakia Desa Jugo, Kabupaten Blitar.',
              philosophy: live.filosofi || 'Karya perajin perempuan Desa Jugo, Kecamatan Kesamben, Kabupaten Blitar.',
              specs: 'Ukuran ± 200 cm × 115 cm • Bahan Katun Primisima Halus • Produksi Griya Batik Zakia'
            });
          }
        });
      }
    } catch (_) {
      // Tetap gunakan data bawaan jika offline
    }
  }

  renderProducts('all');
  syncLiveCatalog().then(() => renderProducts(currentFilter));
});