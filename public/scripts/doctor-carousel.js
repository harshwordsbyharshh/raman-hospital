(() => {
  const track = document.querySelector("[data-doctor-carousel]");
  const dotsWrap = document.querySelector("[data-doctor-dots]");
  if (!(track instanceof HTMLElement)) return;

  const slides = Array.from(track.querySelectorAll("[data-doctor-slide]"));
  const dots = dotsWrap
    ? Array.from(dotsWrap.querySelectorAll("[data-doctor-dot]"))
    : [];

  if (slides.length === 0) return;

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  const setActiveDot = (activeIdx) => {
    dots.forEach((dot, idx) => {
      const active = idx === activeIdx;
      dot.setAttribute("aria-current", active ? "true" : "false");
      const pill = dot.querySelector("[data-dot-pill]");
      if (pill) {
        pill.classList.toggle("w-5", active);
        pill.classList.toggle("bg-primary", active);
        pill.classList.toggle("w-2", !active);
        pill.classList.toggle("bg-border", !active);
      }
    });
  };

  const scrollToIndex = (idx) => {
    const target = slides[idx];
    if (!(target instanceof HTMLElement)) return;
    const padLeft = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    track.scrollTo({
      left: Math.max(0, target.offsetLeft - padLeft),
      behavior: prefersReduced ? "auto" : "smooth",
    });
    setActiveDot(idx);
  };

  let rafPending = false;
  track.addEventListener(
    "scroll",
    () => {
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(() => {
        rafPending = false;
        const padLeft = parseFloat(getComputedStyle(track).paddingLeft) || 0;
        const scrollPos = track.scrollLeft + padLeft;
        let closest = 0;
        let minDist = Infinity;
        slides.forEach((slide, idx) => {
          if (!(slide instanceof HTMLElement)) return;
          const dist = Math.abs(slide.offsetLeft - scrollPos);
          if (dist < minDist) {
            minDist = dist;
            closest = idx;
          }
        });
        setActiveDot(closest);
      });
    },
    { passive: true },
  );

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const idx = Number(dot.getAttribute("data-doctor-dot") ?? 0);
      scrollToIndex(idx);
    });
  });

  track.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    const current = dots.findIndex(
      (d) => d.getAttribute("aria-current") === "true",
    );
    const base = current >= 0 ? current : 0;
    const next =
      event.key === "ArrowRight"
        ? Math.min(slides.length - 1, base + 1)
        : Math.max(0, base - 1);
    if (next !== base) {
      event.preventDefault();
      scrollToIndex(next);
    }
  });
})();
