// public/js/dashboard.js
// FR-09/FR-16/FR-17: CRUD produk lewat Fetch API (async/await), tanpa reload
// halaman, dengan validasi input dasar sebelum request dikirim.

(function setupDashboard() {
  const tableBody = document.getElementById("product-table-body");
  const productCount = document.getElementById("product-count");
  const addForm = document.getElementById("add-product-form");
  const addBtn = document.getElementById("add-product-btn");
  const addErrorBox = document.getElementById("add-product-error");
  const addSuccessBox = document.getElementById("add-product-success");
  if (!tableBody || !addForm) return;

  function formatRupiah(number) {
    return "Rp" + (Number(number) || 0).toLocaleString("id-ID");
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  async function handleUnauthorized(res) {
    if (res.status === 401) {
      window.location.href = "/login";
      return true;
    }
    return false;
  }

  // ---- Render tabel produk (view mode) ----
  function renderRow(product) {
    const tr = document.createElement("tr");
    tr.dataset.id = product.id;
    tr.innerHTML =
      '<td class="px-4 py-3">' +
        '<div class="flex items-center gap-2.5">' +
          '<img src="' + escapeHtml(product.image || "/images/products/placeholder.svg") + '" alt="" class="w-9 h-9 rounded-lg object-cover bg-kraft-100 shrink-0" />' +
          '<span class="font-semibold">' + escapeHtml(product.name) + '</span>' +
        '</div>' +
      '</td>' +
      '<td class="px-4 py-3 text-ink/70">' + escapeHtml(product.category) + '</td>' +
      '<td class="px-4 py-3">' + formatRupiah(product.price) + '</td>' +
      '<td class="px-4 py-3">' + escapeHtml(String(product.stock)) + '</td>' +
      '<td class="px-4 py-3 text-ink/70">' + escapeHtml(product.unit) + '</td>' +
      '<td class="px-4 py-3 text-right whitespace-nowrap">' +
        '<button type="button" data-action="edit" class="text-leaf font-semibold hover:underline mr-3">Edit</button>' +
        '<button type="button" data-action="delete" class="text-chili font-semibold hover:underline">Hapus</button>' +
      '</td>';
    return tr;
  }

  // ---- Render baris jadi form edit inline ----
  function renderEditRow(product) {
    const tr = document.createElement("tr");
    tr.dataset.id = product.id;
    tr.className = "bg-kraft-100";
    tr.innerHTML =
      '<td class="px-4 py-2"><input type="text" data-field="name" value="' + escapeHtml(product.name) + '" class="w-full border-2 border-kraft-300 rounded px-2 py-1 font-body text-sm" /></td>' +
      '<td class="px-4 py-2"><input type="text" data-field="category" value="' + escapeHtml(product.category) + '" class="w-full border-2 border-kraft-300 rounded px-2 py-1 font-body text-sm" /></td>' +
      '<td class="px-4 py-2"><input type="number" min="0" data-field="price" value="' + product.price + '" class="w-24 border-2 border-kraft-300 rounded px-2 py-1 font-body text-sm" /></td>' +
      '<td class="px-4 py-2"><input type="number" min="0" data-field="stock" value="' + product.stock + '" class="w-20 border-2 border-kraft-300 rounded px-2 py-1 font-body text-sm" /></td>' +
      '<td class="px-4 py-2"><input type="text" data-field="unit" value="' + escapeHtml(product.unit) + '" class="w-20 border-2 border-kraft-300 rounded px-2 py-1 font-body text-sm" /></td>' +
      '<td class="px-4 py-2 text-right whitespace-nowrap">' +
        '<button type="button" data-action="save" class="text-leaf font-semibold hover:underline mr-3">Simpan</button>' +
        '<button type="button" data-action="cancel" class="text-ink/60 font-semibold hover:underline">Batal</button>' +
      '</td>';
    return tr;
  }

  let currentProducts = [];

  function renderTable(products) {
    currentProducts = products;
    tableBody.innerHTML = "";

    if (products.length === 0) {
      tableBody.innerHTML =
        '<tr><td colspan="6" class="px-4 py-8 text-center text-ink/50">Belum ada produk. Tambahkan lewat form di atas.</td></tr>';
    } else {
      products.forEach(function (product) {
        tableBody.appendChild(renderRow(product));
      });
    }

    productCount.textContent = products.length + " produk";
  }

  // ---- Ambil data produk dari server ----
  async function loadProducts() {
    try {
      const res = await fetch("/api/products");
      const data = await res.json();
      if (res.ok && data.status === "success") {
        renderTable(data.data);
      } else {
        tableBody.innerHTML =
          '<tr><td colspan="6" class="px-4 py-8 text-center text-chili">Gagal memuat produk.</td></tr>';
      }
    } catch (err) {
      tableBody.innerHTML =
        '<tr><td colspan="6" class="px-4 py-8 text-center text-chili">Tidak bisa terhubung ke server.</td></tr>';
    }
  }

  // ---- Tambah produk ----
  addForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    addErrorBox.classList.add("hidden");
    addSuccessBox.classList.add("hidden");

    const name = document.getElementById("p-name").value.trim();
    const category = document.getElementById("p-category").value.trim();
    const price = document.getElementById("p-price").value;
    const stock = document.getElementById("p-stock").value;
    const unit = document.getElementById("p-unit").value.trim();
    const image = document.getElementById("p-image").value.trim();
    const description = document.getElementById("p-description").value.trim();

    // Validasi dasar sebelum request dikirim (FR-17)
    if (!name || !category || price === "" || stock === "") {
      addErrorBox.textContent = "Nama, kategori, harga, dan stok wajib diisi.";
      addErrorBox.classList.remove("hidden");
      return;
    }
    if (Number(price) < 0 || Number(stock) < 0) {
      addErrorBox.textContent = "Harga dan stok tidak boleh negatif.";
      addErrorBox.classList.remove("hidden");
      return;
    }

    addBtn.disabled = true;
    addBtn.textContent = "Menyimpan…";

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, category, price, stock, unit, image, description }),
      });

      if (await handleUnauthorized(res)) return;

      const data = await res.json();

      if (res.ok && data.status === "success") {
        addSuccessBox.textContent = "Produk \"" + data.data.name + "\" berhasil ditambahkan.";
        addSuccessBox.classList.remove("hidden");
        addForm.reset();
        loadProducts();
      } else {
        addErrorBox.textContent = data.message || "Gagal menambah produk.";
        addErrorBox.classList.remove("hidden");
      }
    } catch (err) {
      addErrorBox.textContent = "Tidak bisa terhubung ke server. Coba lagi.";
      addErrorBox.classList.remove("hidden");
    } finally {
      addBtn.disabled = false;
      addBtn.textContent = "+ Tambah Produk";
    }
  });

  // ---- Aksi tabel: edit / simpan / batal / hapus (event delegation) ----
  tableBody.addEventListener("click", async function (event) {
    const btn = event.target.closest("button[data-action]");
    if (!btn) return;

    const tr = btn.closest("tr");
    const id = Number(tr.dataset.id);
    const action = btn.dataset.action;

    if (action === "edit") {
      const product = currentProducts.find((p) => p.id === id);
      if (!product) return;
      tr.replaceWith(renderEditRow(product));
      return;
    }

    if (action === "cancel") {
      const product = currentProducts.find((p) => p.id === id);
      if (!product) return;
      tr.replaceWith(renderRow(product));
      return;
    }

    if (action === "save") {
      const name = tr.querySelector('[data-field="name"]').value.trim();
      const category = tr.querySelector('[data-field="category"]').value.trim();
      const price = tr.querySelector('[data-field="price"]').value;
      const stock = tr.querySelector('[data-field="stock"]').value;
      const unit = tr.querySelector('[data-field="unit"]').value.trim();

      if (!name || !category || price === "" || stock === "" || Number(price) < 0 || Number(stock) < 0) {
        alert("Nama, kategori, harga, dan stok wajib diisi dengan benar.");
        return;
      }

      btn.disabled = true;
      btn.textContent = "Menyimpan…";

      try {
        const res = await fetch("/api/products/" + id, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, category, price, stock, unit }),
        });

        if (await handleUnauthorized(res)) return;

        const data = await res.json();
        if (res.ok && data.status === "success") {
          loadProducts();
        } else {
          alert(data.message || "Gagal menyimpan perubahan.");
          btn.disabled = false;
          btn.textContent = "Simpan";
        }
      } catch (err) {
        alert("Tidak bisa terhubung ke server. Coba lagi.");
        btn.disabled = false;
        btn.textContent = "Simpan";
      }
      return;
    }

    if (action === "delete") {
      const product = currentProducts.find((p) => p.id === id);
      if (!product) return;
      const confirmed = confirm('Hapus produk "' + product.name + '"? Tindakan ini tidak bisa dibatalkan.');
      if (!confirmed) return;

      btn.disabled = true;
      btn.textContent = "Menghapus…";

      try {
        const res = await fetch("/api/products/" + id, { method: "DELETE" });
        if (await handleUnauthorized(res)) return;

        const data = await res.json();
        if (res.ok && data.status === "success") {
          loadProducts();
        } else {
          alert(data.message || "Gagal menghapus produk.");
          btn.disabled = false;
          btn.textContent = "Hapus";
        }
      } catch (err) {
        alert("Tidak bisa terhubung ke server. Coba lagi.");
        btn.disabled = false;
        btn.textContent = "Hapus";
      }
    }
  });

  loadProducts();
})();
