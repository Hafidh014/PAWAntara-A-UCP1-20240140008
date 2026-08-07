// routes/api.js
// Sprint 1: baru GET /api/products (read-only), fondasi buat REST API CRUD penuh
// yang bakal ditambah di Sprint 2 (POST/PUT/DELETE + auth + /api/chat + /api/login).

const express = require("express");
const router = express.Router();
const products = require("../data/products");

// GET /api/products — ambil seluruh data produk (FR-07)
router.get("/products", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "Data produk berhasil diambil",
    data: products,
  });
});

// GET /api/products/:id — bonus, konsisten sama kontrak Bagian 7
// (endpoint per-ID resmi masuk kontrak Sprint 2, tapi disiapkan dari sekarang
// biar detail produk di frontend bisa gampang dipindah ke fetch nanti)
router.get("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({
      status: "error",
      message: "Produk tidak ditemukan",
    });
  }

  res.status(200).json({
    status: "success",
    message: "Data produk berhasil diambil",
    data: product,
  });
});

module.exports = router;
