// public/js/produk.js
// FR-16: ambil data dari GET /api/products lewat Fetch API (async/await),
// perbarui DOM tanpa reload halaman penuh. Filter kategori/search tetap
// tercermin di URL (query string) supaya bisa di-bookmark/dibagikan.

(function setupProdukPage() {
  const grid = document.getElementById("product-grid");
  const emptyState = document.getElementById("empty-state");
  const resultCount = document.getElementById("result-count");
  const form = document.getElementById("filter-form");
  const searchInput = document.getElementById("search");
  const kategoriSelect = document.getElementById("kategori");
  const resetBtn = document.getElementById("filter-reset-btn");
  if (!grid || !form) return;

  const categoryLabels = window.__CATEGORY_LABELS__ || {};

  function formatRupiah(number) {
    return "Rp" + (Number(number) || 0).toLocaleString("id-ID");
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  function renderCard(product, index) {
    const stockDotClass = product.stock > 5 ? "bg-leaf" : "bg-turmeric";
    const categoryLabel = categoryLabels[product.category] || product.category;

    return (
      '<article class="price-tag">' +
        '<a href="/produk/' + product.id + '" class="block aspect-square rounded-xl overflow-hidden bg-kraft-100 mb-3">' +
          '<img src="' + escapeHtml(product.image || "/images/products/placeholder.svg") + '" alt="' + escapeHtml(product.name) + '" class="w-full h-full object-cover" />' +
        "</a>" +
        '<div class="price-tag__body">' +
          '<p class="font-body text-[11px] font-bold uppercase tracking-wide text-leaf mb-1">' + escapeHtml(categoryLabel) + "</p>" +
          '<h2 class="font-display font-bold text-lg leading-snug mb-1">' +
            '<a href="/produk/' + product.id + '" class="hover:text-chili">' + escapeHtml(product.name) + "</a>" +
          "</h2>" +
          '<p class="font-body text-sm text-ink/60 mb-3">per ' + escapeHtml(product.unit) + "</p>" +
          '<div class="flex items-center justify-between">' +
            '<p class="font-display font-black text-xl text-chili">' + formatRupiah(product.price) + "</p>" +
            '<p class="font-body text-xs text-ink/60 flex items-center gap-1.5">' +
              '<span class="stock-dot ' + stockDotClass + '"></span>' +
              "Stok " + Number(product.stock) +
            "</p>" +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function buildQuery() {
    const params = new URLSearchParams();
    if (searchInput.value.trim()) params.set("search", searchInput.value.trim());
    if (kategoriSelect.value) params.set("kategori", kategoriSelect.value);
    return params;
  }

  async function loadAndRender() {
    grid.innerHTML = '<p class="col-span-full text-center py-12 text-ink/50 font-body">Memuat produk…</p>';
    emptyState.classList.add("hidden");

    const params = buildQuery();

    try {
      const res = await fetch("/api/products?" + params.toString());
      const data = await res.json();

      if (!res.ok || data.status !== "success") {
        grid.innerHTML = '<p class="col-span-full text-center py-12 text-chili font-body">Gagal memuat produk.</p>';
        resultCount.textContent = "";
        return;
      }

      const products = data.data;

      if (products.length === 0) {
        grid.innerHTML = "";
        emptyState.classList.remove("hidden");
        resultCount.textContent = "";
        return;
      }

      grid.innerHTML = products.map(renderCard).join("");
      resultCount.textContent = "Menampilkan " + products.length + " produk";
    } catch (err) {
      grid.innerHTML = '<p class="col-span-full text-center py-12 text-chili font-body">Tidak bisa terhubung ke server.</p>';
      resultCount.textContent = "";
    }
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const params = buildQuery();
    const newUrl = window.location.pathname + (params.toString() ? "?" + params.toString() : "");
    window.history.pushState({}, "", newUrl);
    loadAndRender();
  });

  resetBtn.addEventListener("click", function () {
    searchInput.value = "";
    kategoriSelect.value = "";
    window.history.pushState({}, "", window.location.pathname);
    loadAndRender();
  });

  loadAndRender();
})();
