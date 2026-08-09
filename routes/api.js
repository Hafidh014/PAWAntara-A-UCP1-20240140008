// routes/api.js
const express = require("express");
const bcrypt = require("bcryptjs");
const router = express.Router();

const products = require("../data/products");
const admin = require("../data/admin");
const { requireAuthApi } = require("../middleware/auth");
const { getReply } = require("../utils/chatBot");

// ---------------------------------------------------------------------------
// PRODUK — GET publik, mutasi (POST/PUT/DELETE) wajib login (FR-09, FR-12)
// GET & mutasi sama-sama baca/tulis ke array `products` yang sama (data/products.js)
// jadi tidak ada dua sumber data terpisah.
// ---------------------------------------------------------------------------

// GET /api/products — publik, mendukung filter opsional ?kategori= & ?search=
// (dipakai halaman publik /produk yang sekarang ambil data lewat fetch, FR-16)
router.get("/products", (req, res) => {
  const { kategori, search } = req.query;
  let result = products;

  if (kategori) {
    result = result.filter(
      (p) => p.category.toLowerCase() === String(kategori).toLowerCase()
    );
  }
  if (search) {
    const term = String(search).toLowerCase().trim();
    result = result.filter((p) => p.name.toLowerCase().includes(term));
  }

  res.status(200).json({
    status: "success",
    message: "Data produk berhasil diambil",
    data: result,
  });
});

// GET /api/products/:id — publik
router.get("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({ status: "error", message: "Produk tidak ditemukan" });
  }

  res.status(200).json({ status: "success", message: "Data produk berhasil diambil", data: product });
});

// POST /api/products — wajib login
router.post("/products", requireAuthApi, (req, res) => {
  const { name, category, price, stock, unit, image, description } = req.body;

  if (!name || !category || price == null || stock == null) {
    return res.status(400).json({
      status: "error",
      message: "Field name, category, price, dan stock wajib diisi",
    });
  }

  const priceNum = Number(price);
  const stockNum = Number(stock);
  if (Number.isNaN(priceNum) || Number.isNaN(stockNum) || priceNum < 0 || stockNum < 0) {
    return res.status(400).json({
      status: "error",
      message: "Price dan stock harus berupa angka yang valid (tidak negatif)",
    });
  }

  const newId = products.length > 0 ? Math.max(...products.map((p) => p.id)) + 1 : 1;
  const newProduct = {
    id: newId,
    name: String(name).trim(),
    category: String(category).trim().toLowerCase(),
    price: priceNum,
    stock: stockNum,
    unit: unit ? String(unit).trim() : "pcs",
    image: image ? String(image).trim() : "/images/products/placeholder.svg",
    description: description ? String(description).trim() : "",
  };

  products.push(newProduct);

  res.status(201).json({
    status: "success",
    message: "Produk ditambahkan",
    data: newProduct,
  });
});

// PUT /api/products/:id — wajib login
router.put("/products/:id", requireAuthApi, (req, res) => {
  const id = Number(req.params.id);
  const index = products.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ status: "error", message: "Produk tidak ditemukan" });
  }

  const { name, category, price, stock, unit, image, description } = req.body;
  const current = products[index];

  if (price != null && (Number.isNaN(Number(price)) || Number(price) < 0)) {
    return res.status(400).json({ status: "error", message: "Price harus berupa angka yang valid" });
  }
  if (stock != null && (Number.isNaN(Number(stock)) || Number(stock) < 0)) {
    return res.status(400).json({ status: "error", message: "Stock harus berupa angka yang valid" });
  }

  const updated = {
    ...current,
    name: name != null && name !== "" ? String(name).trim() : current.name,
    category: category != null && category !== "" ? String(category).trim().toLowerCase() : current.category,
    price: price != null ? Number(price) : current.price,
    stock: stock != null ? Number(stock) : current.stock,
    unit: unit != null && unit !== "" ? String(unit).trim() : current.unit,
    image: image != null && image !== "" ? String(image).trim() : current.image,
    description: description != null ? String(description).trim() : current.description,
  };

  products[index] = updated;

  res.status(200).json({
    status: "success",
    message: "Produk diperbarui",
    data: updated,
  });
});

// DELETE /api/products/:id — wajib login
router.delete("/products/:id", requireAuthApi, (req, res) => {
  const id = Number(req.params.id);
  const index = products.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ status: "error", message: "Produk tidak ditemukan" });
  }

  products.splice(index, 1);

  res.status(200).json({ status: "success", message: "Produk dihapus" });
});

// ---------------------------------------------------------------------------
// AUTH — login/logout admin-kasir (FR-10, FR-11, FR-13)
// ---------------------------------------------------------------------------

// POST /api/login
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({
      status: "error",
      message: "Username dan password wajib diisi",
    });
  }

  const usernameMatches = username === admin.username;
  const passwordMatches = usernameMatches && bcrypt.compareSync(password, admin.passwordHash);

  if (!usernameMatches || !passwordMatches) {
    return res.status(401).json({
      status: "error",
      message: "Username atau password salah",
    });
  }

  req.session.isAuthenticated = true;
  req.session.username = admin.username;

  res.status(200).json({
    status: "success",
    message: "Login berhasil",
    data: { username: admin.username, name: admin.name },
  });
});

// POST /api/logout — wajib login
router.post("/logout", requireAuthApi, (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ status: "error", message: "Gagal logout, coba lagi" });
    }
    res.clearCookie("connect.sid");
    res.status(200).json({ status: "success", message: "Logout berhasil" });
  });
});

// ---------------------------------------------------------------------------
// TANYA AI — balasan dummy dari logika backend (FR-14), publik
// ---------------------------------------------------------------------------

// POST /api/chat
router.post("/chat", (req, res) => {
  const { message } = req.body;

  if (!message || !String(message).trim()) {
    return res.status(400).json({
      status: "error",
      message: "Pertanyaan tidak boleh kosong",
    });
  }

  const reply = getReply(message);

  res.status(200).json({
    status: "success",
    data: { reply },
  });
});

module.exports = router;
