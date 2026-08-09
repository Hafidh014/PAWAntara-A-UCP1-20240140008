// data/products.js
// Data produk dummy Toko Sembako Ariesta.
// Sprint 1: dipakai untuk render EJS & endpoint GET /api/products (read-only).
// Sprint 2: sumber data ini "naik level" jadi array in-memory yang bisa
// diubah lewat REST API CRUD (POST/PUT/DELETE) yang dilindungi login.
//
// Field `image` berisi path ke file gambar di /public/images/products/.
// Sekarang masih pakai placeholder (inisial produk)

const products = [
  {
    id: 1,
    name: "Beras Pandan Wangi 5kg",
    category: "beras",
    price: 65000,
    stock: 20,
    unit: "karung",
    image: "/images/products/beras-pandan-wangi.svg",
    description:
      "Beras pandan wangi kualitas premium, pulen dan wangi alami. Cocok untuk kebutuhan sehari-hari keluarga.",
  },
  {
    id: 2,
    name: "Minyak Goreng Kemasan 2L",
    category: "minyak",
    price: 34000,
    stock: 15,
    unit: "jerigen",
    image: "/images/products/minyak-goreng.svg",
    description:
      "Minyak goreng kemasan jernih, hasil penyaringan berlapis, aman untuk menggoreng maupun menumis.",
  },
  {
    id: 3,
    name: "Gula Pasir Lokal 1kg",
    category: "gula",
    price: 16000,
    stock: 30,
    unit: "kg",
    image: "/images/products/gula-pasir.svg",
    description:
      "Gula pasir putih bersih dari petani lokal, butiran halus dan mudah larut.",
  },
  {
    id: 4,
    name: "Telur Ayam Negeri 1kg",
    category: "telur",
    price: 28000,
    stock: 25,
    unit: "kg",
    image: "/images/products/telur-ayam.svg",
    description:
      "Telur ayam negeri segar, ukuran sedang-besar, dikirim langsung dari peternakan mitra.",
  },
  {
    id: 5,
    name: "Tepung Terigu Segitiga 1kg",
    category: "sembako",
    price: 13000,
    stock: 18,
    unit: "bungkus",
    image: "/images/products/tepung-terigu.svg",
    description:
      "Tepung terigu serbaguna untuk gorengan, kue, maupun keperluan dapur lainnya.",
  },
  {
    id: 6,
    name: "Kecap Manis Botol 600ml",
    category: "bumbu",
    price: 21000,
    stock: 22,
    unit: "botol",
    image: "/images/products/kecap-manis.svg",
    description:
      "Kecap manis kental, rasa gurih-manis pas untuk masakan rumahan sehari-hari.",
  },
  {
    id: 7,
    name: "Sabun Cuci Piring 800ml",
    category: "rumah-tangga",
    price: 15500,
    stock: 12,
    unit: "botol",
    image: "/images/products/sabun-cuci-piring.svg",
    description:
      "Sabun cuci piring cair, formula ampuh mengangkat lemak dengan aroma jeruk segar.",
  },
  {
    id: 8,
    name: "Kopi Bubuk Sachet (isi 10)",
    category: "minuman",
    price: 12000,
    stock: 40,
    unit: "renceng",
    image: "/images/products/kopi-bubuk.svg",
    description:
      "Kopi bubuk sachet praktis, cocok untuk stok dapur atau dijual eceran.",
  },
];

module.exports = products;
