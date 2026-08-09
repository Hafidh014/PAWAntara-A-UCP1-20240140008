// middleware/auth.js
// Middleware auth (FR-12): melindungi halaman dashboard & endpoint mutasi produk.
// Dua varian karena perlakuan "belum login" beda untuk halaman vs API:
//  - halaman  -> redirect ke /login
//  - endpoint API -> response 401 JSON (kontrak di PRD Bagian 7)

function isLoggedIn(req) {
  return Boolean(req.session && req.session.isAuthenticated);
}

function requireAuthPage(req, res, next) {
  if (isLoggedIn(req)) return next();
  return res.redirect("/login");
}

function requireAuthApi(req, res, next) {
  if (isLoggedIn(req)) return next();
  return res.status(401).json({
    status: "error",
    message: "Unauthorized, silakan login terlebih dahulu",
  });
}

module.exports = { requireAuthPage, requireAuthApi, isLoggedIn };
