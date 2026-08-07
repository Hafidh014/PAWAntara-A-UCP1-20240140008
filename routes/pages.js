// routes/pages.js
const express = require("express");
const router = express.Router();
const products = require("../data/products");

// Label kategori yang enak dibaca untuk dropdown filter
const CATEGORY_LABELS = {
  beras: "Beras",
  minyak: "Minyak Goreng",
  gula: "Gula",
  telur: "Telur",
  sembako: "Sembako Lain",
  bumbu: "Bumbu Dapur",
  "rumah-tangga": "Rumah Tangga",
  minuman: "Minuman",
};

function formatRupiah(number) {
  return "Rp" + number.toLocaleString("id-ID");
}

// GET / — Beranda
router.get("/", (req, res) => {
  const featured = products.slice(0, 3);
  res.render("beranda", {
    title: "Toko Sembako Ariesta — Belanja Kebutuhan Pokok Jadi Gampang",
    activePage: "beranda",
    featured,
    formatRupiah,
  });
});

// GET /produk — daftar produk + filter kategori/search lewat query string (FR-06)
router.get("/produk", (req, res) => {
  const { kategori, search } = req.query;
  let filtered = products;

  if (kategori) {
    filtered = filtered.filter(
      (p) => p.category.toLowerCase() === String(kategori).toLowerCase()
    );
  }

  if (search) {
    const term = String(search).toLowerCase().trim();
    filtered = filtered.filter((p) => p.name.toLowerCase().includes(term));
  }

  const categories = [...new Set(products.map((p) => p.category))];

  res.render("produk", {
    title: "Daftar Produk — Toko Sembako Ariesta",
    activePage: "produk",
    products: filtered,
    categories,
    categoryLabels: CATEGORY_LABELS,
    selectedCategory: kategori || "",
    searchTerm: search || "",
    formatRupiah,
  });
});

// GET /produk/:id — detail produk, route dinamis (FR-05)
router.get("/produk/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);

  if (!Number.isInteger(id) || !product) {
    return res.status(404).render("produk-detail", {
      title: "Produk Tidak Ditemukan — Toko Sembako Ariesta",
      activePage: "produk",
      product: null,
      formatRupiah,
    });
  }

  res.render("produk-detail", {
    title: `${product.name} — Toko Sembako Ariesta`,
    activePage: "produk",
    product,
    formatRupiah,
  });
});

// GET /tanya-ai — tampilan chat (logic balasan menyusul di Sprint 2)
router.get("/tanya-ai", (req, res) => {
  res.render("tanya-ai", {
    title: "Tanya AI — Toko Sembako Ariesta",
    activePage: "tanya-ai",
  });
});

module.exports = router;
