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

  function initStage() {
    const tabs = [...document.querySelectorAll(".genre")];
    const show = key => {
      tabs.forEach(t => {
        const on = t.dataset.genre === key;
        t.classList.toggle("is-on", on);
        t.setAttribute("aria-pressed", String(on));
      });
      document.querySelectorAll(".slide").forEach(s => s.classList.toggle("is-on", s.dataset.genre === key));
    };
    tabs.forEach(t => {
      t.addEventListener("click", () => show(t.dataset.genre));
      t.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") show(t.dataset.genre); });
    });
  }

  function initGallery() {
    const buttons = [...document.querySelectorAll(".filter-btn[data-filter]")];
    const items = [...document.querySelectorAll(".gallery-item[data-category]")];
    const empty = document.querySelector(".gallery-empty");
    if (!buttons.length) return;
    const apply = selected => {
      buttons.forEach(b => {
        const active = b.dataset.filter === selected;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      items.forEach(i => { i.hidden = selected !== "all" && i.dataset.category !== selected; });
      if (empty) empty.hidden = items.some(i => !i.hidden);
    };
    buttons.forEach(b => b.addEventListener("click", () => apply(b.dataset.filter)));
    const fromHash = () => {
      const key = location.hash.slice(1);
      if (buttons.some(b => b.dataset.filter === key)) apply(key);
    };
    window.addEventListener("hashchange", fromHash);
    fromHash();
  }

  function initLightbox() {
    const box = document.querySelector(".lightbox");
    if (!box) return;
    const preview = box.querySelector("img");
    const close = box.querySelector(".lightbox-close");
    let list = [], index = 0, opener = null;
    const show = n => {
      index = (n + list.length) % list.length;
      preview.src = list[index].dataset.full;
      preview.alt = list[index].querySelector("img").alt;
    };
    const closeBox = () => {
      box.classList.remove("open");
      preview.removeAttribute("src");
      document.body.style.overflow = "";
      opener?.focus();
    };
    document.querySelectorAll(".gallery-item button").forEach(button => {
      button.addEventListener("click", () => {
        list = [...document.querySelectorAll(".gallery-item:not([hidden]) button")];
        opener = button;
        show(list.indexOf(button));
        box.classList.add("open");
        document.body.style.overflow = "hidden";
        close.focus();
      });
    });
    close.addEventListener("click", closeBox);
    box.querySelector(".lightbox-prev").addEventListener("click", () => show(index - 1));
    box.querySelector(".lightbox-next").addEventListener("click", () => show(index + 1));
    box.addEventListener("click", e => { if (e.target === box) closeBox(); });
    document.addEventListener("keydown", e => {
      if (!box.classList.contains("open")) return;
      if (e.key === "Escape") closeBox();
      if (e.key === "ArrowLeft") show(index - 1);
      if (e.key === "ArrowRight") show(index + 1);
    });
  }

  function init() {
    initMenu();
    initStage();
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
