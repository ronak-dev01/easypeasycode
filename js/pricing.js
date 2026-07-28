/* Pricing plan toggle — loaded only on pricing.html */
document.addEventListener("DOMContentLoaded", () => {
  const toggleCourses = document.getElementById("pricing-toggle-courses");
  const toggleServices = document.getElementById("pricing-toggle-services");
  const panelCourses = document.getElementById("pricing-panel-courses");
  const panelServices = document.getElementById("pricing-panel-services");
  if (!toggleCourses || !toggleServices) return;

  function showPricingPanel(which) {
    const showCourses = which === "courses";
    panelCourses.classList.toggle("hidden", !showCourses);
    panelServices.classList.toggle("hidden", showCourses);
    toggleCourses.classList.toggle("active", showCourses);
    toggleServices.classList.toggle("active", !showCourses);
  }
  toggleCourses.addEventListener("click", () => showPricingPanel("courses"));
  toggleServices.addEventListener("click", () => showPricingPanel("services"));
});
