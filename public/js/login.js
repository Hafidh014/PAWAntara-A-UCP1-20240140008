// public/js/login.js
// FR-17: validasi input dasar sebelum request dikirim, cegah submit kosong.
// FR-11/FR-16: kirim kredensial lewat Fetch API (async/await) ke POST /api/login.

(function setupLogin() {
  const form = document.getElementById("login-form");
  if (!form) return;

  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  const submitBtn = document.getElementById("login-submit-btn");
  const errorBox = document.getElementById("login-error");

  function showFieldError(input) {
    const msg = form.querySelector('[data-error-for="' + input.id + '"]');
    if (msg) msg.classList.remove("hidden");
    input.classList.add("border-chili");
  }

  function clearFieldError(input) {
    const msg = form.querySelector('[data-error-for="' + input.id + '"]');
    if (msg) msg.classList.add("hidden");
    input.classList.remove("border-chili");
  }

  function showFormError(message) {
    errorBox.textContent = message;
    errorBox.classList.remove("hidden");
  }

  function hideFormError() {
    errorBox.classList.add("hidden");
  }

  [usernameInput, passwordInput].forEach(function (input) {
    input.addEventListener("input", function () {
      clearFieldError(input);
    });
  });

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    hideFormError();

    let hasError = false;
    if (!usernameInput.value.trim()) {
      showFieldError(usernameInput);
      hasError = true;
    }
    if (!passwordInput.value) {
      showFieldError(passwordInput);
      hasError = true;
    }
    if (hasError) return;

    submitBtn.disabled = true;
    submitBtn.textContent = "Memproses…";

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: usernameInput.value.trim(),
          password: passwordInput.value,
        }),
      });
      const data = await res.json();

      if (res.ok && data.status === "success") {
        window.location.href = "/dashboard";
        return;
      }

      showFormError(data.message || "Username atau password salah.");
    } catch (err) {
      showFormError("Tidak bisa terhubung ke server. Coba lagi.");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Masuk";
    }
  });
})();
