(() => {
  const tablist = document.querySelector('[role="tablist"][data-specialities]');
  const panel = document.getElementById("speciality-panel");
  const titleEl = document.getElementById("spec-panel-title");
  const leadEl = document.getElementById("spec-panel-lead");
  const descEl = document.getElementById("spec-panel-desc");
  const counterEl = document.getElementById("spec-panel-counter");
  const photoLabelEl = document.getElementById("spec-panel-photo-label");
  const linkEl = document.getElementById("spec-panel-link");

  if (!tablist || !panel || !titleEl || !leadEl || !descEl || !counterEl) {
    return;
  }

  const items = JSON.parse(tablist.dataset.specialities ?? "[]");
  const tabs = Array.from(tablist.querySelectorAll(".spec-tab"));

  const selectTab = (idx, moveFocus = false) => {
    const item = items[idx];
    if (!item) return;

    titleEl.textContent = item.name;
    leadEl.textContent = item.specialist;
    descEl.textContent = item.shortDescription;
    counterEl.textContent = item.counter;
    if (photoLabelEl) {
      photoLabelEl.textContent = `${item.name} — Clinical Consultation (Preview Placeholder)`;
    }
    if (linkEl instanceof HTMLAnchorElement) {
      linkEl.href = `/specialities/#${item.id}`;
    }
    panel.setAttribute("aria-labelledby", `spec-tab-${item.id}`);

    tabs.forEach((tab, i) => {
      const active = i === idx;
      tab.setAttribute("aria-selected", active ? "true" : "false");
      tab.setAttribute("tabindex", active ? "0" : "-1");
      tab.classList.toggle("border-primary", active);
      tab.classList.toggle("bg-primary", active);
      tab.classList.toggle("text-action-text", active);
      tab.classList.toggle("border-border", !active);
      tab.classList.toggle("bg-surface", !active);
      tab.classList.toggle("text-text", !active);
      tab.classList.toggle("hover:border-primary/40", !active);
      tab.classList.toggle("hover:bg-surface-tint/50", !active);

      const sub = tab.querySelector(".spec-tab-sub");
      const icon = tab.querySelector(".spec-tab-icon");
      if (sub) {
        sub.classList.toggle("text-white/85", active);
        sub.classList.toggle("text-text-muted", !active);
      }
      if (icon) {
        icon.classList.toggle("text-white", active);
        icon.classList.toggle("text-text-muted", !active);
      }
    });

    if (moveFocus) {
      tabs[idx]?.focus();
    }
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const idx = Number(tab.dataset.specIndex ?? 0);
      selectTab(idx);
    });

    tab.addEventListener("keydown", (event) => {
      const current = Number(tab.dataset.specIndex ?? 0);
      if (event.key === "ArrowDown" || event.key === "ArrowRight") {
        event.preventDefault();
        selectTab((current + 1) % tabs.length, true);
      } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
        event.preventDefault();
        selectTab((current - 1 + tabs.length) % tabs.length, true);
      } else if (event.key === "Home") {
        event.preventDefault();
        selectTab(0, true);
      } else if (event.key === "End") {
        event.preventDefault();
        selectTab(tabs.length - 1, true);
      }
    });
  });
})();
