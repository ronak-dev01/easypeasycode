/* Testimonial carousel — loaded only on success-stories.html */
document.addEventListener("DOMContentLoaded", () => {
  const track = document.getElementById("testimonial-slides");
  if (!track) return;

  const slides = Array.from(track.children);
  const dotsWrap = document.getElementById("testimonial-dots");
  const prevBtn = document.getElementById("testimonial-prev");
  const nextBtn = document.getElementById("testimonial-next");
  let currentSlide = 0;
  let autoplayTimer;

  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.className = "testimonial-dot" + (i === 0 ? " active" : "");
    dot.setAttribute("aria-label", "Go to testimonial " + (i + 1));
    dot.addEventListener("click", () => goToSlide(i));
    dotsWrap.appendChild(dot);
  });
  const dots = Array.from(dotsWrap.children);

  function goToSlide(i) {
    currentSlide = (i + slides.length) % slides.length;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    dots.forEach((d, idx) => d.classList.toggle("active", idx === currentSlide));
    resetAutoplay();
  }
  function resetAutoplay() {
    clearInterval(autoplayTimer);
    autoplayTimer = setInterval(() => goToSlide(currentSlide + 1), 6000);
  }
  prevBtn.addEventListener("click", () => goToSlide(currentSlide - 1));
  nextBtn.addEventListener("click", () => goToSlide(currentSlide + 1));
  resetAutoplay();
});
