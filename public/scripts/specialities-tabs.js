(() => {
  const listEl = document.querySelector("[data-specialities]");
  const panel = document.getElementById("speciality-panel");
  const titleEl = document.getElementById("spec-panel-title");
  const titleLinkEl = document.getElementById("spec-panel-title-link");
  const leadEl = document.getElementById("spec-panel-lead");
  const descEl = document.getElementById("spec-panel-desc");
  const counterEl = document.getElementById("spec-panel-counter");
  const photoImgEl = document.getElementById("spec-panel-img");
  const photoFallbackEl = document.getElementById("spec-panel-fallback");
  const photoLabelEl = document.getElementById("spec-panel-photo-label");
  const linkEl = document.getElementById("spec-panel-link");

  if (!listEl || !panel || !titleEl || !leadEl || !descEl || !counterEl) {
    return;
  }

  const items = JSON.parse(listEl.dataset.specialities ?? "[]");
  const cards = Array.from(listEl.querySelectorAll(".spec-tab"));

  const selectSpeciality = (idx) => {
    const item = items[idx];
    if (!item) return;

    titleEl.textContent = item.name;
    leadEl.textContent = item.specialist;
    descEl.textContent = item.shortDescription;
    counterEl.textContent = item.counter;

    if (photoImgEl instanceof HTMLImageElement && photoFallbackEl) {
      if (item.photoUrl) {
        photoImgEl.src = item.photoUrl;
        photoImgEl.alt = item.photoAlt ?? item.name;
        photoImgEl.classList.remove("hidden");
        photoFallbackEl.classList.add("hidden");
      } else {
        photoImgEl.classList.add("hidden");
        photoFallbackEl.classList.remove("hidden");
      }
    }
    if (photoLabelEl) {
      photoLabelEl.textContent = `${item.name} — Specialist Consultation`;
    }

    const targetHref = `/specialities/#${item.id}`;
    if (titleLinkEl instanceof HTMLAnchorElement) {
      titleLinkEl.href = targetHref;
    }
    if (linkEl instanceof HTMLAnchorElement) {
      linkEl.href = targetHref;
    }

    cards.forEach((card, i) => {
      const active = i === idx;
      card.classList.toggle("border-primary", active);
      card.classList.toggle("bg-primary", active);
      card.classList.toggle("text-action-text", active);
      card.classList.toggle("border-border", !active);
      card.classList.toggle("bg-surface", !active);
      card.classList.toggle("text-text", !active);
      card.classList.toggle("hover:border-primary/40", !active);
      card.classList.toggle("hover:bg-surface-tint/50", !active);

      const sub = card.querySelector(".spec-tab-sub");
      const icon = card.querySelector(".spec-tab-icon");
      if (sub) {
        sub.classList.toggle("text-white/85", active);
        sub.classList.toggle("text-text-muted", !active);
      }
      if (icon) {
        icon.classList.toggle("text-white", active);
        icon.classList.toggle("text-text-muted", !active);
      }
    });
  };

  cards.forEach((card) => {
    const idx = Number(card.dataset.specIndex ?? 0);
    card.addEventListener("mouseenter", () => selectSpeciality(idx));
    card.addEventListener("focus", () => selectSpeciality(idx));
  });
})();
