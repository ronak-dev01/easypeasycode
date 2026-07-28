/* =========================================================
   EasyPeasyCode — Shared site behavior
   Included on every page. Each block checks that its elements
   exist before running, so this file is safe everywhere.
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Scroll-triggered fade-in ---------- */
  const fadeEls = document.querySelectorAll(".fade-in-up");
  if (fadeEls.length) {
    const fadeObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, { root: null, rootMargin: "0px", threshold: 0.1 });
    fadeEls.forEach(el => fadeObserver.observe(el));
  }

  /* ---------- Count-up stats (data-count-target="5000") ---------- */
  const statEls = document.querySelectorAll("[data-count-target]");
  if (statEls.length) {
    function countUp(el, target, duration = 1500) {
      const start = performance.now();
      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target).toLocaleString() + "+";
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }
    const statObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          countUp(el, parseInt(el.dataset.countTarget, 10));
          obs.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    statEls.forEach(el => statObserver.observe(el));
  }

  /* ---------- Mobile / tablet menu ---------- */
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  if (menuToggle && mobileMenu) {
    function closeMenu() {
      mobileMenu.classList.remove("open");
      menuToggle.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
    function openMenu() {
      mobileMenu.classList.add("open");
      menuToggle.classList.add("open");
      menuToggle.setAttribute("aria-expanded", "true");
    }
    menuToggle.addEventListener("click", () => {
      mobileMenu.classList.contains("open") ? closeMenu() : openMenu();
    });
    mobileMenu.querySelectorAll("a, button").forEach(el => el.addEventListener("click", closeMenu));
  }

  /* ---------- Smooth scroll within a page (data-scroll + hash href) ---------- */
  const nav = document.getElementById("main-nav");
  function scrollToTarget(hash) {
    const target = document.querySelector(hash);
    if (!target || !nav) return;
    const offset = nav.offsetHeight;
    const top = target.getBoundingClientRect().top + window.pageYOffset - offset + 1;
    window.scrollTo({ top, behavior: "smooth" });
  }
  document.querySelectorAll('a[data-scroll]').forEach(link => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (!href || !href.startsWith("#")) return; // links to other pages fall through normally
      if (href === "#top") {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        history.pushState(null, "", " ");
        return;
      }
      if (document.querySelector(href)) {
        e.preventDefault();
        scrollToTarget(href);
        history.pushState(null, "", href);
      }
    });
  });
  document.querySelectorAll("[data-target]").forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.target;
      if (target && target.startsWith("#") && document.querySelector(target)) {
        scrollToTarget(target);
      } else if (target) {
        window.location.href = target;
      }
    });
  });

  /* ---------- Navbar shrink + shadow on scroll ---------- */
  if (nav) {
    function handleNavScroll() {
      if (window.scrollY > 40) nav.classList.add("scrolled");
      else nav.classList.remove("scrolled");
    }
    window.addEventListener("scroll", handleNavScroll, { passive: true });
    handleNavScroll();
  }

  /* ---------- Active nav-link highlighting while scrolling a long page ---------- */
  const spySectionIds = ["services", "courses", "portfolio", "internships", "success", "pricing", "contact"];
  const spySections = spySectionIds.map(id => document.getElementById(id)).filter(Boolean);
  if (spySections.length) {
    const navLinks = document.querySelectorAll(".nav-link");
    function setActiveLink(id) {
      navLinks.forEach(link => {
        const href = link.getAttribute("href");
        link.classList.toggle("active", href === "#" + id);
      });
    }
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActiveLink(entry.target.id);
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    spySections.forEach(sec => sectionObserver.observe(sec));
  }

  /* ---------- Back to top ---------- */
  const backToTop = document.getElementById("back-to-top");
  if (backToTop) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 600) {
        backToTop.classList.remove("opacity-0", "pointer-events-none", "translate-y-4");
      } else {
        backToTop.classList.add("opacity-0", "pointer-events-none", "translate-y-4");
      }
    }, { passive: true });
    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  /* ---------- WebGL aurora shader background (hero only) ---------- */
  (function () {
    const canvas = document.getElementById("shader-canvas");
    if (!canvas) return;

    function syncSize() {
      const w = canvas.clientWidth || 1280;
      const h = canvas.clientHeight || 720;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    }
    if (typeof ResizeObserver !== "undefined") new ResizeObserver(syncSize).observe(canvas);
    syncSize();

    const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    if (!gl) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const vs = `attribute vec2 a_position;
      varying vec2 v_texCoord;
      void main() {
        v_texCoord = a_position * 0.5 + 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }`;
    const fs = `precision highp float;
      varying vec2 v_texCoord;
      uniform float u_time;
      void main() {
        vec2 uv = v_texCoord;
        float noise1 = sin(uv.x * 2.0 + u_time * 0.5) * 0.5 + 0.5;
        float noise2 = cos(uv.y * 3.0 - u_time * 0.3) * 0.5 + 0.5;
        vec3 mint = vec3(0.65, 0.95, 0.81);
        vec3 blue = vec3(0.73, 0.90, 0.99);
        vec3 white = vec3(0.97, 0.98, 1.0);
        float mixFactor = (noise1 + noise2 + uv.x + uv.y) * 0.25;
        vec3 color = mix(mint, blue, mixFactor);
        color = mix(color, white, 0.7);
        gl_FragColor = vec4(color, 1.0);
      }`;

    function compile(type, src) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    }
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vs));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const pos = gl.getAttribLocation(prog, "a_position");
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);
    const uTime = gl.getUniformLocation(prog, "u_time");

    function render(t) {
      if (typeof ResizeObserver === "undefined") syncSize();
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (uTime) gl.uniform1f(uTime, t * 0.001);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (!prefersReducedMotion) requestAnimationFrame(render);
    }
    render(0);
  })();

});
