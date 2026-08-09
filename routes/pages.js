// routes/pages.js
const express = require("express");
const router = express.Router();
const products = require("../data/products");
const categoryLabels = require("../data/categoryLabels");
const { requireAuthPage, isLoggedIn } = require("../middleware/auth");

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

// GET /produk — daftar produk publik.
// Sprint 2: data TIDAK lagi di-render langsung dari array server, tapi
// diambil browser lewat fetch ke GET /api/products (FR-16), supaya sumber
// datanya sama persis dengan yang dipakai dashboard admin untuk CRUD, dan
// perubahan admin langsung kelihatan tanpa restart server.
// Query string (?kategori=/?search=) tetap didukung sebagai nilai awal filter.
router.get("/produk", (req, res) => {
  const { kategori, search } = req.query;

  res.render("produk", {
    title: "Daftar Produk — Toko Sembako Ariesta",
    activePage: "produk",
    categoryLabels,
    selectedCategory: kategori || "",
    searchTerm: search || "",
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

// GET /tanya-ai — chat Tanya AI, balasan lewat POST /api/chat (FR-14, FR-16)
router.get("/tanya-ai", (req, res) => {
  res.render("tanya-ai", {
    title: "Tanya AI — Toko Sembako Ariesta",
    activePage: "tanya-ai",
  });
});

// GET /login — halaman login admin/kasir (FR-10)
router.get("/login", (req, res) => {
  if (isLoggedIn(req)) return res.redirect("/dashboard");
  res.render("login", {
    title: "Login Admin — Toko Sembako Ariesta",
    activePage: "login",
  });
});

// GET /dashboard — hanya bisa diakses setelah login (FR-12)
router.get("/dashboard", requireAuthPage, (req, res) => {
  res.render("dashboard", {
    title: "Dashboard Admin — Toko Sembako Ariesta",
    activePage: "dashboard",
    categoryLabels,
    adminName: req.session.username,
  });
});

module.exports = router;
