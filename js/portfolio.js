/* Portfolio filtering — loaded only on portfolio.html */
document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".portfolio-filter");
  const portfolioItems = document.querySelectorAll(".portfolio-item");
  const portfolioEmpty = document.getElementById("portfolio-empty");
  if (!filterButtons.length) return;

  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      filterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;
      let visibleCount = 0;
      portfolioItems.forEach(item => {
        const match = filter === "all" || item.dataset.category === filter;
        item.classList.toggle("hidden-item", !match);
        if (match) visibleCount++;
      });
      if (portfolioEmpty) portfolioEmpty.classList.toggle("hidden", visibleCount > 0);
    });
  });
});
