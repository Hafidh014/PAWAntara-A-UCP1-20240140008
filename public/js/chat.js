// public/js/chat.js
// FR-14/FR-16: kirim pertanyaan lewat Fetch API (async/await) ke POST /api/chat,
// tampilkan balasan AI dummy dari server sebagai bubble chat baru di DOM.

(function setupChat() {
  const form = document.getElementById("chat-form");
  const log = document.getElementById("chat-log");
  const input = document.getElementById("chat-input");
  const sendBtn = document.getElementById("chat-send-btn");
  if (!form || !log || !input) return;

  function addBubble(text, variant) {
    const bubble = document.createElement("div");
    bubble.className = "chat-bubble chat-bubble--" + variant;
    bubble.textContent = text;
    log.appendChild(bubble);
    log.scrollTop = log.scrollHeight;
    return bubble;
  }

  function addTypingBubble() {
    const bubble = document.createElement("div");
    bubble.className = "chat-bubble chat-bubble--ai chat-bubble--typing";
    bubble.textContent = "Mengetik…";
    log.appendChild(bubble);
    log.scrollTop = log.scrollHeight;
    return bubble;
  }

  form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const message = input.value.trim();
    if (!message) {
      input.focus();
      return; // validasi dasar: cegah submit kosong
    }

    addBubble(message, "user");
    input.value = "";
    input.disabled = true;
    if (sendBtn) sendBtn.disabled = true;

    const typingBubble = addTypingBubble();

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      const data = await res.json();

      typingBubble.remove();

      if (res.ok && data.status === "success") {
        addBubble(data.data.reply, "ai");
      } else {
        addBubble(data.message || "Maaf, terjadi kesalahan. Coba lagi ya.", "ai");
      }
    } catch (err) {
      typingBubble.remove();
      addBubble("Tidak bisa terhubung ke server. Coba lagi.", "ai");
    } finally {
      input.disabled = false;
      if (sendBtn) sendBtn.disabled = false;
      input.focus();
    }
  });
})();
