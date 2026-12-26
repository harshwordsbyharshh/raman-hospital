(() => {
  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  ) {
    return;
  }

  const targets = Array.from(document.querySelectorAll("[data-reveal]"));
  if (targets.length === 0) return;

  const viewportThreshold = window.innerHeight * 0.92;
  const toObserve = [];

  targets.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top > viewportThreshold) {
      el.setAttribute("data-reveal", "pending");
      toObserve.push(el);
    } else {
      el.setAttribute("data-reveal", "visible");
    }
  });

  if (toObserve.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.setAttribute("data-reveal", "visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -32px 0px" },
  );

  toObserve.forEach((el) => observer.observe(el));
})();
