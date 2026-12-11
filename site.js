(() => {
  "use strict";

  function initMenu() {
    const toggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".nav-links");
    if (!toggle || !nav) return;

    toggle.setAttribute("aria-controls", "main-navigation");
    nav.id = "main-navigation";

    const closeMenu = () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "☰";
    };

    toggle.addEventListener("click", () => {
      const isOpen = !nav.classList.contains("open");
      nav.classList.toggle("open", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.textContent = isOpen ? "×" : "☰";
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 800) closeMenu();
    });
  }

  function initGallery() {
    const buttons = [...document.querySelectorAll(".filter-btn[data-filter]")];
    const items = [...document.querySelectorAll(".gallery-item[data-category]")];
    if (!buttons.length || !items.length) return;

    buttons.forEach(button => {
      button.addEventListener("click", () => {
        const selected = button.dataset.filter;
        buttons.forEach(item => {
          const active = item === button;
          item.classList.toggle("active", active);
          item.setAttribute("aria-pressed", String(active));
        });
        items.forEach(item => {
          item.hidden = selected !== "all" && item.dataset.category !== selected;
        });
      });
    });
  }

  function initLightbox() {
    const lightbox = document.querySelector(".lightbox");
    const preview = lightbox?.querySelector("img");
    const close = lightbox?.querySelector(".lightbox-close");
    if (!lightbox || !preview) return;

    const closeBox = () => {
      lightbox.classList.remove("open");
      preview.removeAttribute("src");
      document.body.style.overflow = "";
    };

    document.querySelectorAll(".gallery-item img").forEach(image => {
      image.addEventListener("click", () => {
        preview.src = image.currentSrc || image.src;
        preview.alt = image.alt || "Fotografia z portfólia";
        lightbox.classList.add("open");
        document.body.style.overflow = "hidden";
        close?.focus();
      });
    });

    close?.addEventListener("click", closeBox);
    lightbox.addEventListener("click", event => {
      if (event.target === lightbox) closeBox();
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeBox();
    });
  }

  function init() {
    initMenu();
    initGallery();
    initLightbox();
    document.querySelectorAll("[data-year]").forEach(node => {
      node.textContent = String(new Date().getFullYear());
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
