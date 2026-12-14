/**
 * ============================================================================
 * MAKKAR PG — CORE INTERACTIONS & DYNAMIC RENDERING (ES6+)
 * ============================================================================
 */

(function () {
  "use strict";

  const CFG = window.MAKKAR_CONFIG || {};

  // Fallback SVG placeholder if an external image fails to load
  const FALLBACK_SVG =
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 560">
        <rect width="800" height="560" fill="#F3EEE5"/>
        <rect x="32" y="32" width="736" height="496" fill="none" stroke="#E8DFD1" stroke-width="2"/>
        <text x="400" y="275" text-anchor="middle" font-family="Georgia, serif" font-size="26" fill="#353535">Makkar PG</text>
        <text x="400" y="310" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#879078">Replace with genuine property photograph</text>
      </svg>`
    );

  window.handleImageFallback = function (imgEl) {
    if (!imgEl || imgEl.dataset.fallbackApplied) return;
    imgEl.dataset.fallbackApplied = "true";
    imgEl.src = FALLBACK_SVG;
  };

  window.showEditorialToast = function (message) {
    let toast = document.getElementById("editorialToast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "editorialToast";
      toast.className = "editorial-toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove("show"), 2800);
  };

  window.buildWhatsAppUrl = function (customText) {
    const num = (CFG.contact && CFG.contact.whatsappNumber) || "919800000000";
    const text = encodeURIComponent(
      customText || "Hello Makkar PG, I would like to enquire about room availability in Chandigarh–Mohali."
    );
    return `https://wa.me/${num}?text=${text}`;
  };

  /* --------------------------------------------------------------------------
     1. Announcement Ticker
     -------------------------------------------------------------------------- */
  function initAnnouncementBar() {
    const textEl = document.getElementById("announcementText");
    const messages = (CFG.brand && CFG.brand.announcements) || [];
    if (!textEl || messages.length === 0) return;

    let idx = 0;
    textEl.textContent = messages[0];
    if (messages.length > 1) {
      setInterval(() => {
        idx = (idx + 1) % messages.length;
        textEl.style.opacity = "0";
        setTimeout(() => {
          textEl.textContent = messages[idx];
          textEl.style.opacity = "1";
        }, 220);
      }, 4500);
    }
  }

  /* --------------------------------------------------------------------------
     2. Sticky Header & Back-to-Top
     -------------------------------------------------------------------------- */
  function initScrollChrome() {
    const header = document.getElementById("siteHeader");
    const topBtn = document.getElementById("backToTopBtn");

    function onScroll() {
      const y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle("scrolled", y > 24);
      if (topBtn) topBtn.classList.toggle("visible", y > 420);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (topBtn) {
      topBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  /* --------------------------------------------------------------------------
     3. IntersectionObserver Scroll Reveals
     -------------------------------------------------------------------------- */
  function initRevealObserver() {
    const targets = document.querySelectorAll(".reveal, .img-reveal");
    if (!targets.length) return;

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
  }

  /* --------------------------------------------------------------------------
     4. Hydrate Global Contact, WhatsApp, Social & Footer Year
     -------------------------------------------------------------------------- */
  function hydrateGlobalBindings() {
    // Dynamic copyright year
    document.querySelectorAll("[data-current-year]").forEach((el) => {
      el.textContent = new Date().getFullYear();
    });

    // WhatsApp links
    document.querySelectorAll("[data-whatsapp-link]").forEach((el) => {
      const custom = el.getAttribute("data-whatsapp-text");
      el.setAttribute("href", window.buildWhatsAppUrl(custom));
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    });

    // Phone links
    if (CFG.contact) {
      document.querySelectorAll("[data-phone-link]").forEach((el) => {
        el.setAttribute("href", CFG.contact.phoneHref);
      });
      document.querySelectorAll("[data-phone-text]").forEach((el) => {
        el.textContent = CFG.contact.phoneDisplay;
      });
      document.querySelectorAll("[data-email-link]").forEach((el) => {
        el.setAttribute("href", `mailto:${CFG.contact.email}`);
        if (!el.dataset.keepText) el.textContent = CFG.contact.email;
      });
      document.querySelectorAll("[data-address-text]").forEach((el) => {
        el.textContent = CFG.contact.address;
      });
      document.querySelectorAll("[data-maps-link]").forEach((el) => {
        el.setAttribute("href", CFG.contact.googleMapsLink);
      });
      document.querySelectorAll("[data-maps-embed]").forEach((el) => {
        el.setAttribute("src", CFG.contact.googleMapsEmbedUrl);
      });
    }

    // Hero availability badge
    const availEl = document.getElementById("heroAvailabilityBadge");
    if (availEl && CFG.hero) {
      if (CFG.hero.availabilityBadge) {
        availEl.querySelector("span").textContent = CFG.hero.availabilityBadge;
      } else {
        availEl.style.display = "none";
      }
    }

    // Social links
    if (CFG.social) {
      Object.keys(CFG.social).forEach((key) => {
        document.querySelectorAll(`[data-social="${key}"]`).forEach((el) => {
          el.setAttribute("href", CFG.social[key].url);
          el.setAttribute("title", CFG.social[key].handle);
        });
      });
    }

    // Google Reviews Link
    const reviewsBtn = document.getElementById("googleReviewsBtn");
    if (reviewsBtn && CFG.contact) {
      if (CFG.contact.googleReviewsUrl) {
        reviewsBtn.setAttribute("href", CFG.contact.googleReviewsUrl);
      } else {
        reviewsBtn.addEventListener("click", (e) => {
          e.preventDefault();
          window.showEditorialToast("Add your Google Reviews URL in js/config.js");
        });
      }
    }
  }

  /* --------------------------------------------------------------------------
     5. Rooms Showcase & Per-Card Image Carousels
     -------------------------------------------------------------------------- */
  function initRoomsShowcase() {
    const grid = document.getElementById("roomsShowcaseGrid");
    if (!grid || !CFG.rooms) return;

    function renderRooms(filter) {
      const list =
        filter === "all"
          ? CFG.rooms
          : CFG.rooms.filter((r) => r.filterKey === filter);

      grid.innerHTML = list
        .map((room, idx) => {
          const slides = room.images
            .map(
              (src, sIdx) => `
              <div class="room-carousel-slide">
                <img src="${src}" alt="${room.category} — Photo ${sIdx + 1}" loading="lazy" onerror="handleImageFallback(this)">
              </div>`
            )
            .join("");

          const facilities = room.facilities
            .map((f) => `<li>${f}</li>`)
            .join("");

          return `
          <div class="col-md-6">
            <article class="room-editorial-card h-100 d-flex flex-column" data-room-id="${room.id}">
              <div class="room-carousel-wrap">
                <span class="room-status-badge">${room.availabilityLabel}</span>
                <div class="room-carousel-track" data-slide-index="0">
                  ${slides}
                </div>
                ${
                  room.images.length > 1
                    ? `<button type="button" class="room-carousel-btn prev" aria-label="Previous room photo" data-carousel-dir="-1"><i class="bi bi-chevron-left"></i></button>
                       <button type="button" class="room-carousel-btn next" aria-label="Next room photo" data-carousel-dir="1"><i class="bi bi-chevron-right"></i></button>`
                    : ""
                }
              </div>
              <div class="room-card-body d-flex flex-column flex-grow-1">
                <div class="room-meta-line">
                  <span class="room-occupancy-tag">${room.occupancy}</span>
                  <span class="room-price-tag">${room.priceLabel}</span>
                </div>
                <h3 class="h4 mb-2">${room.category}</h3>
                <p class="text-muted-warm small mb-0">${room.description}</p>
                <ul class="room-facilities-list">${facilities}</ul>
                <div class="mt-auto d-flex flex-wrap gap-2 pt-2">
                  <button type="button" class="btn-terracotta flex-grow-1" data-enquire-room="${room.category}">
                    Enquire Now <i class="bi bi-arrow-right"></i>
                  </button>
                  <a class="btn-outline-charcoal" href="${window.buildWhatsAppUrl(
                    `Hello Makkar PG, I am interested in ${room.category} accommodation. Please share availability and tariff details.`
                  )}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp enquiry for ${room.category}">
                    <i class="bi bi-whatsapp"></i>
                  </a>
                </div>
              </div>
            </article>
          </div>`;
        })
        .join("");

      bindRoomCarousels();
      bindRoomEnquiryTriggers();
    }

    function bindRoomCarousels() {
      grid.querySelectorAll("[data-carousel-dir]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const wrap = btn.closest(".room-carousel-wrap");
          const track = wrap.querySelector(".room-carousel-track");
          const total = track.children.length;
          let current = parseInt(track.dataset.slideIndex || "0", 10);
          const dir = parseInt(btn.dataset.carouselDir, 10);
          current = (current + dir + total) % total;
          track.dataset.slideIndex = String(current);
          track.style.transform = `translateX(-${current * 100}%)`;
        });
      });
    }

    // Filter buttons
    document.querySelectorAll("[data-room-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-room-filter]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderRooms(btn.dataset.roomFilter);
      });
    });

    renderRooms("all");
  }

  /* --------------------------------------------------------------------------
     6. Room Enquiry Modal
     -------------------------------------------------------------------------- */
  function bindRoomEnquiryTriggers() {
    const modalEl = document.getElementById("roomEnquiryModal");
    const roomInput = document.getElementById("modalRoomType");
    if (!modalEl || typeof bootstrap === "undefined") return;

    const bsModal = bootstrap.Modal.getOrCreateInstance(modalEl);

    document.querySelectorAll("[data-enquire-room]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const roomName = btn.getAttribute("data-enquire-room");
        if (roomInput && roomName) {
          roomInput.value = roomName;
        }
        bsModal.show();
      });
    });
  }

  /* --------------------------------------------------------------------------
     7. Weekly Dining Menu Switcher
     -------------------------------------------------------------------------- */
  function initWeeklyMenu() {
    const tabsContainer = document.getElementById("menuDayTabs");
    const contentContainer = document.getElementById("menuDayContent");
    if (!tabsContainer || !contentContainer || !CFG.food || !CFG.food.weeklyMenu) return;

    const days = Object.keys(CFG.food.weeklyMenu);

    function renderDay(day) {
      const meals = CFG.food.weeklyMenu[day];
      contentContainer.innerHTML = Object.entries(meals)
        .map(
          ([slot, item]) => `
          <div class="meal-slot-row">
            <div class="meal-slot-name">${slot}</div>
            <div class="text-charcoal">${item}</div>
          </div>`
        )
        .join("");
    }

    tabsContainer.innerHTML = days
      .map(
        (day, i) => `
        <button type="button" class="day-tab-btn ${i === 0 ? "active" : ""}" data-menu-day="${day}">
          ${day.slice(0, 3)}
        </button>`
      )
      .join("");

    tabsContainer.querySelectorAll("[data-menu-day]").forEach((btn) => {
      btn.addEventListener("click", () => {
        tabsContainer.querySelectorAll(".day-tab-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderDay(btn.dataset.menuDay);
      });
    });

    renderDay(days[0]);
  }

  /* --------------------------------------------------------------------------
     8. Facilities Rendering (Confirmed vs. Optional)
     -------------------------------------------------------------------------- */
  function initFacilities() {
    const confirmedEl = document.getElementById("confirmedFacilitiesList");
    const optionalEl = document.getElementById("optionalFacilitiesList");
    if (!CFG.facilities) return;

    if (confirmedEl) {
      confirmedEl.innerHTML = CFG.facilities.confirmed
        .map(
          (item) => `
          <div class="facility-item">
            <i class="bi ${item.icon}" aria-hidden="true"></i>
            <div>
              <h3 class="h6 mb-1 font-sans fw-semibold">${item.title}</h3>
              <p class="small text-muted-warm mb-0">${item.desc}</p>
            </div>
          </div>`
        )
        .join("");
    }

    if (optionalEl) {
      optionalEl.innerHTML = CFG.facilities.optional
        .map(
          (item) => `
          <div class="facility-item">
            <i class="bi ${item.icon}" aria-hidden="true"></i>
            <div>
              <h3 class="h6 mb-1 font-sans fw-semibold">${item.title}</h3>
              <p class="small text-muted-warm mb-1">${item.desc}</p>
              <span class="facility-badge-note">${item.status}</span>
            </div>
          </div>`
        )
        .join("");
    }
  }

  /* --------------------------------------------------------------------------
     9. Neighbourhood, Testimonials & FAQ Accordion
     -------------------------------------------------------------------------- */
  function initNeighbourhood() {
    const container = document.getElementById("neighbourhoodList");
    if (!container || !CFG.neighbourhood) return;

    container.innerHTML = CFG.neighbourhood
      .map(
        (item) => `
        <div class="neighbourhood-item">
          <h3 class="h6 mb-1 font-sans fw-semibold">${item.title}</h3>
          <p class="small text-muted-warm mb-0">${item.detail}</p>
        </div>`
      )
      .join("");
  }

  function initTestimonials() {
    const container = document.getElementById("testimonialsGrid");
    if (!container || !CFG.testimonials) return;

    container.innerHTML = CFG.testimonials
      .map(
        (t) => `
        <div class="col-md-4">
          <div class="testimonial-card d-flex flex-column">
            <span class="section-kicker mb-2">${t.attribute}</span>
            <p class="font-serif fs-5 mb-4 flex-grow-1" style="line-height:1.5;">“${t.quote}”</p>
            <div class="pt-3 hairline-top">
              <div class="fw-semibold small">${t.author}</div>
              <div class="text-muted-warm" style="font-size:0.78rem;">${t.role}</div>
            </div>
          </div>
        </div>`
      )
      .join("");
  }

  function initFaqAccordion() {
    const container = document.getElementById("faqAccordion");
    if (!container || !CFG.faqs) return;

    container.innerHTML = CFG.faqs
      .map(
        (item, idx) => `
        <div class="faq-item-editorial">
          <button type="button" class="faq-trigger-btn" aria-expanded="${idx === 0 ? "true" : "false"}" aria-controls="faqPanel-${idx}">
            <span>${item.q}</span>
            <i class="bi bi-plus-lg" aria-hidden="true"></i>
          </button>
          <div id="faqPanel-${idx}" class="faq-answer-panel ${idx === 0 ? "open" : ""}">
            <p class="mb-0">${item.a}</p>
          </div>
        </div>`
      )
      .join("");

    container.querySelectorAll(".faq-trigger-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const expanded = btn.getAttribute("aria-expanded") === "true";
        const panel = document.getElementById(btn.getAttribute("aria-controls"));
        btn.setAttribute("aria-expanded", String(!expanded));
        if (panel) panel.classList.toggle("open", !expanded);
      });
    });
  }

  /* --------------------------------------------------------------------------
     10. Copy Address & Share Website Utilities
     -------------------------------------------------------------------------- */
  function initUtilityActions() {
    document.querySelectorAll("[data-copy-address]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const address = (CFG.contact && CFG.contact.address) || "Chandigarh – Mohali, Punjab";
        try {
          await navigator.clipboard.writeText(address);
          window.showEditorialToast("Address copied to clipboard.");
        } catch {
          window.showEditorialToast("Copy failed — please select address manually.");
        }
      });
    });

    document.querySelectorAll("[data-share-site]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const shareData = {
          title: "Makkar PG — Chandigarh & Mohali",
          text: "Check out Makkar PG for comfortable, hygienic PG accommodation in Chandigarh–Mohali.",
          url: window.location.href
        };
        if (navigator.share) {
          try {
            await navigator.share(shareData);
          } catch {
            // User cancelled share
          }
        } else if (navigator.clipboard) {
          await navigator.clipboard.writeText(window.location.href);
          window.showEditorialToast("Website link copied to share.");
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     Boot
     -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    initAnnouncementBar();
    initScrollChrome();
    hydrateGlobalBindings();
    initRoomsShowcase();
    initWeeklyMenu();
    initFacilities();
    initNeighbourhood();
    initTestimonials();
    initFaqAccordion();
    initUtilityActions();
    bindRoomEnquiryTriggers();
    initRevealObserver();
  });
})();
