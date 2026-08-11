// utils/chatBot.js
// "Otak" fitur Tanya AI — 100% logika buatan sendiri (keyword matching di
// backend Express), BUKAN pemanggilan API AI pihak ketiga. Sesuai ketentuan
// PRD: dilarang integrasi OpenAI/Anthropic/Gemini/dsb, tidak butuh API key.

const products = require("../data/products");

const RULES = [
  {
    keywords: ["jam buka", "buka jam", "tutup jam", "jam operasional", "buka sampai", "jam berapa"],
    reply: "Toko kami buka setiap hari, jam 07.00 - 20.00 WIB. Silakan mampir kapan saja.",
  },
  {
    keywords: ["ongkir", "antar", "kirim", "delivery", "diantar"],
    reply:
      "Bisa diantar untuk area sekitar toko dengan minimal belanja Rp50.000, gratis ongkir. Kalau di luar area itu, ongkir menyesuaikan jarak ya.",
  },
  {
    keywords: ["bayar", "pembayaran", "transfer", "qris", "cod", "tunai", "cash"],
    reply:
      "Pembayaran bisa tunai di toko, transfer bank, atau QRIS. Untuk pesan-antar, pembayaran bisa COD saat barang sampai.",
  },
  {
    keywords: ["stok", "ready", "tersedia", "ada ga", "ada gak", "ada nggak", "kosong"],
    reply:
      "Untuk cek stok produk tertentu, coba buka halaman Produk dan cari namanya ya — stok di sana selalu mengikuti data terbaru dari toko.",
  },
  {
    keywords: ["harga", "berapa harga", "berapaan"],
    reply:
      "Harga tiap produk bisa dilihat langsung di halaman Produk, tinggal cari atau saring lewat kategori. Kalau mau tanya harga produk spesifik, sebutkan nama produknya ya.",
  },
  {
    keywords: ["lokasi", "alamat", "dimana", "di mana"],
    reply: "Toko kami ada di Jl. Kebun Sayur No. 12, dekat Pasar Rakyat.",
  },
  {
    keywords: ["halo", "hai", "hi", "pagi", "siang", "sore", "malam"],
    reply: "Halo juga! Ada yang bisa dibantu soal produk, jam buka, ongkir, atau pembayaran?",
  },
  {
    keywords: ["terima kasih", "makasih", "thanks"],
    reply: "Sama-sama! Kalau ada pertanyaan lain, tinggal chat lagi ya.",
  },
];

const FALLBACK_REPLY =
  "Maaf, aku belum paham pertanyaannya. Coba tanya soal jam buka, ongkir, cara pembayaran, lokasi, atau ketersediaan stok produk.";

function normalize(text) {
  return String(text || "")
    .toLowerCase()
    .trim();
}

/**
 * Cari nama produk yang disebut di pesan, biar balasan bisa kasih info harga/stok spesifik.
 */
function findMentionedProduct(message) {
  return products.find((p) => message.includes(p.name.toLowerCase().split(" ")[0]));
}

function getReply(rawMessage) {
  const message = normalize(rawMessage);

  if (!message) {
    return "Pertanyaannya kosong nih, coba tulis dulu ya.";
  }

  // Kalau pesan menyebut nama produk + kata "harga"/"stok", kasih jawaban spesifik.
  if (message.includes("harga") || message.includes("stok")) {
    const mentioned = findMentionedProduct(message);
    if (mentioned) {
      const priceText = "Rp" + mentioned.price.toLocaleString("id-ID");
      return `${mentioned.name}: ${priceText} per ${mentioned.unit}, stok saat ini ${mentioned.stock} ${mentioned.unit}.`;
    }
  }

  for (const rule of RULES) {
    if (rule.keywords.some((keyword) => message.includes(keyword))) {
      return rule.reply;
    }
  }

  return FALLBACK_REPLY;
}

module.exports = { getReply };
