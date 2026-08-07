// public/js/main.js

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

  // Tutup menu otomatis kalau link di dalamnya diklik
  menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      menu.classList.add("hidden");
      menu.classList.remove("flex");
      btn.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
    });
  });
})();

// ---- Tanya AI: interaksi tampilan sementara (Sprint 1) ----
// Sprint 2 bakal ganti bagian ini dengan fetch('/api/chat', { method: 'POST', ... })
// beserta validasi input sebelum request dikirim.
(function setupChatPlaceholder() {
  const form = document.getElementById("chat-form");
  const log = document.getElementById("chat-log");
  const input = document.getElementById("chat-input");
  if (!form || !log || !input) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const message = input.value.trim();
    if (!message) return; // validasi dasar: cegah submit kosong

    const userBubble = document.createElement("div");
    userBubble.className = "chat-bubble chat-bubble--user";
    userBubble.textContent = message;
    log.appendChild(userBubble);

    const aiBubble = document.createElement("div");
    aiBubble.className = "chat-bubble chat-bubble--ai";
    aiBubble.innerHTML =
      "Logika balasan AI dummy belum aktif di Sprint 1. " +
      "<em class='text-xs text-ink/50'>(Menyusul di Sprint 2 lewat POST /api/chat.)</em>";
    log.appendChild(aiBubble);

    log.scrollTop = log.scrollHeight;
    input.value = "";
  });
})();
