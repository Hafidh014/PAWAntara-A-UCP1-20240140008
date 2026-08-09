// public/js/main.js — dipakai di semua halaman (navbar + util bersama)

// ---- Hamburger menu (mobile navbar) ----
// FR-03: dibuka/ditutup pakai vanilla JS (addEventListener + toggle class),
// bukan cuma disembunyikan pakai CSS media query.
(function setupHamburger() {
  const btn = document.getElementById("hamburger-btn");
  const menu = document.getElementById("mobile-menu");
  if (!btn || !menu) return;

  btn.addEventListener("click", function () {
    const isOpen = menu.classList.toggle("hidden") === false;
    menu.classList.toggle("flex", isOpen);
    btn.classList.toggle("is-open", isOpen);
    btn.setAttribute("aria-expanded", String(isOpen));
  });

  menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      menu.classList.add("hidden");
      menu.classList.remove("flex");
      btn.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
    });
  });
})();

// ---- Logout (tombol muncul di navbar kalau sudah login) ----
// FR-13: hapus sesi login lewat POST /api/logout, lalu balik ke beranda.
(function setupLogout() {
  const logoutButtons = document.querySelectorAll("[data-logout-btn]");
  if (!logoutButtons.length) return;

  logoutButtons.forEach(function (btn) {
    btn.addEventListener("click", async function () {
      btn.disabled = true;
      try {
        const res = await fetch("/api/logout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
        });
        const data = await res.json();
        if (res.ok && data.status === "success") {
          window.location.href = "/";
        } else {
          alert(data.message || "Gagal logout, coba lagi.");
          btn.disabled = false;
        }
      } catch (err) {
        alert("Tidak bisa terhubung ke server. Coba lagi.");
        btn.disabled = false;
      }
    });
  });
})();

// ---- Util bersama ----
function formatRupiah(number) {
  const n = Number(number) || 0;
  return "Rp" + n.toLocaleString("id-ID");
}
