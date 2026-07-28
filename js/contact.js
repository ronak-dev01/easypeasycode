/* Contact form validation + simulated submit — loaded only on contact.html */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  const toast = document.getElementById("toast");
  if (!form) return;

  let toastTimer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
  }

  function toggleError(input, isValid) {
    const errorEl = input.closest("div").querySelector(".field-error");
    input.classList.toggle("field-invalid", !isValid);
    if (errorEl) errorEl.classList.toggle("hidden", isValid);
    return isValid;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nameValid = toggleError(form.name, form.name.value.trim().length > 0);
    const emailValid = toggleError(form.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.value.trim()));
    const messageValid = toggleError(form.message, form.message.value.trim().length > 0);

    if (!(nameValid && emailValid && messageValid)) return;

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    // Simulated submission — wire this up to your backend / form service.
    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
      form.reset();
      showToast("Thanks! We'll be in touch within one business day.");
    }, 900);
  });
});
