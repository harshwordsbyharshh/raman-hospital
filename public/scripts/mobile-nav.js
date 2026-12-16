(() => {
  const toggleBtn = document.getElementById("mobile-menu-toggle");
  const closeBtn = document.getElementById("mobile-menu-close");
  const panel = document.getElementById("mobile-nav-panel");
  const mainEl = document.getElementById("main-content");
  const footerEl = document.querySelector("footer");
  const mobileBarEl = document.getElementById("mobile-contact-bar");

  if (!toggleBtn || !closeBtn || !panel) return;

  const getFocusableElements = () =>
    Array.from(
      panel.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    );

  const setBackgroundInert = (isInert) => {
    if (mainEl) mainEl.inert = isInert;
    if (footerEl) footerEl.inert = isInert;
    if (mobileBarEl) mobileBarEl.inert = isInert;
    document.body.style.overflow = isInert ? "hidden" : "";
  };

  const openMenu = () => {
    panel.classList.remove("hidden");
    toggleBtn.setAttribute("aria-expanded", "true");
    setBackgroundInert(true);
    closeBtn.focus();
  };

  const closeMenu = (restoreFocus = true) => {
    panel.classList.add("hidden");
    toggleBtn.setAttribute("aria-expanded", "false");
    setBackgroundInert(false);
    if (restoreFocus) {
      toggleBtn.focus();
    }
  };

  toggleBtn.addEventListener("click", () => {
    const isOpen = toggleBtn.getAttribute("aria-expanded") === "true";
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  closeBtn.addEventListener("click", () => closeMenu());

  panel.addEventListener("click", (event) => {
    if (event.target === panel) {
      closeMenu();
    }
  });

  panel.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => closeMenu(false));
  });

  document.addEventListener("keydown", (event) => {
    if (toggleBtn.getAttribute("aria-expanded") !== "true") return;

    if (event.key === "Escape") {
      closeMenu();
      return;
    }

    if (event.key === "Tab") {
      const focusable = getFocusableElements();
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  const desktopMedia = window.matchMedia("(min-width: 1024px)");
  desktopMedia.addEventListener("change", (event) => {
    if (event.matches && toggleBtn.getAttribute("aria-expanded") === "true") {
      closeMenu(false);
    }
  });
})();
