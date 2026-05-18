(() => {
  // Footer year
  const yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = `© ${new Date().getFullYear()} Luca Berton`;

  const els = document.querySelectorAll("[data-reveal]");

  // Apply per-element delay from data attribute
  els.forEach((el) => {
    const d = el.getAttribute("data-reveal-delay");
    if (d) el.style.setProperty("--reveal-delay", `${d}ms`);
  });

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (prefersReduced || !("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  // Hero elements reveal on load (they're above the fold)
  const hero = document.querySelector(".hero");
  if (hero) {
    requestAnimationFrame(() => {
      hero
        .querySelectorAll("[data-reveal]")
        .forEach((el) => el.classList.add("is-visible"));
    });
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
  );

  els.forEach((el) => {
    if (hero && hero.contains(el)) return;
    io.observe(el);
  });
})();
