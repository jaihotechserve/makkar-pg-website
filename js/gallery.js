/**
 * ============================================================================
 * MAKKAR PG — MASONRY GALLERY & LIGHTBOX (ES6+)
 * Supports category filtering, zoom toggle, keyboard & touch swipe navigation.
 * ============================================================================
 */

(function () {
  "use strict";

  const CFG = window.MAKKAR_CONFIG || {};
  const items = CFG.gallery || [];

  let filteredItems = [...items];
  let activeIndex = 0;

  function renderGalleryGrid(container, filter = "all") {
    const limit = parseInt(container.dataset.limit || "0", 10);
    filteredItems =
      filter === "all" ? [...items] : items.filter((it) => it.category === filter);

    const displayList = limit > 0 ? filteredItems.slice(0, limit) : filteredItems;

    container.innerHTML = displayList
      .map(
        (it, idx) => `
        <figure class="gallery-tile" tabindex="0" role="button" aria-label="View ${it.caption}" data-gallery-idx="${idx}">
          <img src="${it.src}" alt="${it.caption}" loading="lazy" onerror="handleImageFallback(this)">
          <figcaption class="gallery-tile-overlay">
            <span class="text-uppercase" style="font-size:0.7rem;letter-spacing:0.14em;opacity:0.85;">${it.label}</span>
            <span class="small fw-medium">${it.caption}</span>
          </figcaption>
        </figure>`
      )
      .join("");

    container.querySelectorAll(".gallery-tile").forEach((tile) => {
      const openHandler = () => openLightbox(parseInt(tile.dataset.galleryIdx, 10));
      tile.addEventListener("click", openHandler);
      tile.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openHandler();
        }
      });
    });
  }

  function ensureLightboxDom() {
    let lb = document.getElementById("makkarLightbox");
    if (lb) return lb;

    lb = document.createElement("div");
    lb.id = "makkarLightbox";
    lb.className = "lightbox-backdrop";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-label", "Photo viewer");
    lb.innerHTML = `
      <button type="button" class="lightbox-ctrl lightbox-close" aria-label="Close viewer"><i class="bi bi-x-lg"></i></button>
      <button type="button" class="lightbox-ctrl lightbox-zoom" aria-label="Toggle zoom"><i class="bi bi-zoom-in"></i></button>
      <button type="button" class="lightbox-ctrl lightbox-prev" aria-label="Previous photo"><i class="bi bi-chevron-left"></i></button>
      <button type="button" class="lightbox-ctrl lightbox-next" aria-label="Next photo"><i class="bi bi-chevron-right"></i></button>
      <div class="lightbox-stage">
        <img id="lightboxImg" class="lightbox-img" src="" alt="">
        <div id="lightboxCaption" class="lightbox-caption"></div>
      </div>
    `;
    document.body.appendChild(lb);

    const img = lb.querySelector("#lightboxImg");
    lb.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
    lb.querySelector(".lightbox-prev").addEventListener("click", () => stepLightbox(-1));
    lb.querySelector(".lightbox-next").addEventListener("click", () => stepLightbox(1));
    lb.querySelector(".lightbox-zoom").addEventListener("click", () => img.classList.toggle("zoomed"));
    img.addEventListener("click", () => img.classList.toggle("zoomed"));

    lb.addEventListener("click", (e) => {
      if (e.target === lb) closeLightbox();
    });

    // Keyboard navigation
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    });

    // Touch swipe support
    let touchStartX = 0;
    lb.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );
    lb.addEventListener(
      "touchend",
      (e) => {
        const diff = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(diff) > 45) {
          stepLightbox(diff > 0 ? -1 : 1);
        }
      },
      { passive: true }
    );

    return lb;
  }

  function openLightbox(index) {
    if (!filteredItems.length) return;
    activeIndex = Math.max(0, Math.min(index, filteredItems.length - 1));
    const lb = ensureLightboxDom();
    updateLightboxFrame(lb);
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    const lb = document.getElementById("makkarLightbox");
    if (!lb) return;
    lb.classList.remove("open");
    lb.querySelector("#lightboxImg").classList.remove("zoomed");
    document.body.style.overflow = "";
  }

  function stepLightbox(dir) {
    const lb = document.getElementById("makkarLightbox");
    if (!lb || !filteredItems.length) return;
    activeIndex = (activeIndex + dir + filteredItems.length) % filteredItems.length;
    lb.querySelector("#lightboxImg").classList.remove("zoomed");
    updateLightboxFrame(lb);
  }

  function updateLightboxFrame(lb) {
    const item = filteredItems[activeIndex];
    const img = lb.querySelector("#lightboxImg");
    const cap = lb.querySelector("#lightboxCaption");
    img.src = item.src;
    img.alt = item.caption;
    cap.textContent = `${item.label} — ${item.caption} (${activeIndex + 1} / ${filteredItems.length})`;
  }

  document.addEventListener("DOMContentLoaded", () => {
    const grid = document.getElementById("masonryGalleryGrid");
    if (!grid) return;

    renderGalleryGrid(grid, "all");

    document.querySelectorAll("[data-gallery-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-gallery-filter]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderGalleryGrid(grid, btn.dataset.galleryFilter);
      });
    });
  });
})();
