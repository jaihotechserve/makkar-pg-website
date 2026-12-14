/**
 * ============================================================================
 * MAKKAR PG — INTERACTIVE 3D VIRTUAL TOUR & DOLLHOUSE ENGINE (ES6+)
 * Works seamlessly both locally (file://) and on web hosting (https://)
 * without WebGL CORS texture errors.
 * ============================================================================
 */

(function () {
  "use strict";

  const CFG = window.MAKKAR_CONFIG || {};
  const scenes = (CFG.tour3d && CFG.tour3d.scenes) || [];

  function initVirtualTour3D() {
    const root = document.getElementById("makkar3DTour");
    if (!root || !scenes.length) return;

    const viewport = root.querySelector("#tour3dViewport");
    const stage = root.querySelector("#tour3dStage");
    const backdrop = root.querySelector("#tour3dBackdrop");
    const photoFrame = root.querySelector("#tour3dPhotoFrame");
    const photoImg = root.querySelector("#tour3dImg");
    const hotspotLayer = root.querySelector("#tour3dHotspots");
    const sceneTitleEl = root.querySelector("#tour3dSceneTitle");
    const sceneSubEl = root.querySelector("#tour3dSceneSub");
    const compassEl = root.querySelector("#tour3dCompass");
    const infoCard = root.querySelector("#tour3dInfoCard");
    const infoTitle = root.querySelector("#tour3dInfoTitle");
    const infoDesc = root.querySelector("#tour3dInfoDesc");
    const infoClose = root.querySelector("#tour3dInfoClose");
    const filmstrip = root.querySelector("#tour3dFilmstrip");

    const dollhouseLayer = root.querySelector("#dollhouseLayer");
    const dollhouseScene = root.querySelector("#dollhouseScene");
    const toggleFloorBtn = root.querySelector("#tourToggleFloorplan");
    const autoOrbitBtn = root.querySelector("#tourAutoOrbit");
    const zoomInBtn = root.querySelector("#tourZoomIn");
    const zoomOutBtn = root.querySelector("#tourZoomOut");
    const resetBtn = root.querySelector("#tourResetView");
    const fullscreenBtn = root.querySelector("#tourFullscreen");

    const prefersReducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let currentSceneIdx = 0;
    let isDollhouse = false;
    let autoOrbit = !prefersReducedMotion;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;

    // 3D Camera State (Room Walkthrough)
    let targetYaw = 0;
    let targetPitch = 0;
    let currentYaw = 0;
    let currentPitch = 0;
    let targetZoom = 1.06;
    let currentZoom = 1.06;
    let orbitPhase = 0;

    // 3D Dollhouse State
    let dhTargetRotZ = -34;
    let dhTargetRotX = 58;
    let dhRotZ = -34;
    let dhRotX = 58;

    function renderFilmstrip() {
      if (!filmstrip) return;
      filmstrip.innerHTML = scenes
        .map(
          (sc, idx) => `
          <button type="button" class="tour3d-thumb ${idx === currentSceneIdx ? "active" : ""}" data-scene-idx="${idx}">
            <img src="${sc.image}" alt="${sc.title}" loading="lazy">
            <div>
              <div class="tour3d-thumb-title">${sc.shortTitle}</div>
              <div class="tour3d-thumb-sub">${sc.badge}</div>
            </div>
          </button>`
        )
        .join("");

      filmstrip.querySelectorAll("[data-scene-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          setDollhouseMode(false);
          loadScene(parseInt(btn.dataset.sceneIdx, 10));
        });
      });
    }

    function hideInfoCard() {
      if (infoCard) infoCard.classList.remove("open");
    }

    function showInfoCard(title, desc) {
      if (!infoCard) return;
      infoTitle.textContent = title;
      infoDesc.textContent = desc;
      infoCard.classList.add("open");
    }

    function loadScene(index, animate = true) {
      currentSceneIdx = (index + scenes.length) % scenes.length;
      const sc = scenes[currentSceneIdx];
      hideInfoCard();

      const apply = () => {
        if (photoImg) {
          photoImg.src = sc.image;
          photoImg.alt = sc.title;
        }
        if (backdrop) {
          backdrop.style.backgroundImage = `url('${sc.image}')`;
        }
        if (sceneTitleEl) sceneTitleEl.textContent = sc.title;
        if (sceneSubEl) sceneSubEl.textContent = sc.subtitle;

        // Render 3D spatial hotspots
        if (hotspotLayer) {
          hotspotLayer.innerHTML = (sc.hotspots || [])
            .map((hs, i) => {
              const isWalk = hs.type === "walk";
              const icon = isWalk ? "bi-arrow-up-right" : "bi-info-lg";
              return `
                <button type="button"
                  class="tour3d-hotspot ${isWalk ? "walk-pin" : ""}"
                  style="left:${hs.x}%; top:${hs.y}%;"
                  data-hs-idx="${i}">
                  <span class="tour3d-pin-dot"><i class="bi ${icon}"></i></span>
                  <span>${hs.label}</span>
                </button>`;
            })
            .join("");

          hotspotLayer.querySelectorAll("[data-hs-idx]").forEach((btn) => {
            btn.addEventListener("click", (e) => {
              e.stopPropagation();
              const hs = sc.hotspots[parseInt(btn.dataset.hsIdx, 10)];
              if (!hs) return;
              if (hs.type === "walk" && hs.targetSceneId) {
                const nextIdx = scenes.findIndex((s) => s.id === hs.targetSceneId);
                if (nextIdx !== -1) loadScene(nextIdx, true);
              } else {
                showInfoCard(hs.label, hs.detail || "");
              }
            });
          });
        }

        // Update active filmstrip & dollhouse highlight
        if (filmstrip) {
          filmstrip.querySelectorAll(".tour3d-thumb").forEach((t, idx) => {
            t.classList.toggle("active", idx === currentSceneIdx);
          });
        }
        if (dollhouseScene) {
          dollhouseScene.querySelectorAll(".dh-room").forEach((r) => {
            r.classList.toggle("current-room", r.dataset.dhTarget === sc.id);
          });
        }

        targetYaw = 0;
        targetPitch = 0;
        targetZoom = 1.06;
      };

      if (animate && stage) {
        stage.classList.add("transitioning");
        setTimeout(() => {
          apply();
          stage.classList.remove("transitioning");
        }, 210);
      } else {
        apply();
      }
    }

    function setDollhouseMode(enable) {
      isDollhouse = enable;
      if (dollhouseLayer) dollhouseLayer.classList.toggle("active", isDollhouse);
      if (toggleFloorBtn) {
        toggleFloorBtn.classList.toggle("active", isDollhouse);
        toggleFloorBtn.innerHTML = isDollhouse
          ? '<i class="bi bi-eye"></i> Inside Room'
          : '<i class="bi bi-box"></i> 3D Floorplan';
      }
      hideInfoCard();
    }

    // Pointer Dragging (Works for both Room 3D Look & Dollhouse 3D Orbit)
    viewport.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button")) return;
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      autoOrbit = false;
      if (autoOrbitBtn) autoOrbitBtn.classList.remove("active");
      viewport.setPointerCapture(e.pointerId);
    });

    viewport.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;

      if (isDollhouse) {
        dhTargetRotZ += dx * 0.45;
        dhTargetRotX = Math.max(28, Math.min(76, dhTargetRotX - dy * 0.35));
      } else {
        targetYaw = Math.max(-18, Math.min(18, targetYaw + dx * 0.085));
        targetPitch = Math.max(-11, Math.min(11, targetPitch - dy * 0.065));
      }
    });

    function endDrag() {
      isDragging = false;
    }
    viewport.addEventListener("pointerup", endDrag);
    viewport.addEventListener("pointercancel", endDrag);

    // Mouse Wheel Zoom inside Room Mode
    viewport.addEventListener(
      "wheel",
      (e) => {
        if (isDollhouse) return;
        e.preventDefault();
        const delta = e.deltaY > 0 ? -0.08 : 0.08;
        targetZoom = Math.max(1.0, Math.min(1.55, targetZoom + delta));
      },
      { passive: false }
    );

    // Toolbar Controls
    if (toggleFloorBtn) {
      toggleFloorBtn.addEventListener("click", () => setDollhouseMode(!isDollhouse));
    }

    if (autoOrbitBtn) {
      autoOrbitBtn.classList.toggle("active", autoOrbit);
      autoOrbitBtn.addEventListener("click", () => {
        autoOrbit = !autoOrbit;
        autoOrbitBtn.classList.toggle("active", autoOrbit);
      });
    }

    if (zoomInBtn) {
      zoomInBtn.addEventListener("click", () => {
        targetZoom = Math.min(1.55, targetZoom + 0.14);
      });
    }

    if (zoomOutBtn) {
      zoomOutBtn.addEventListener("click", () => {
        targetZoom = Math.max(1.0, targetZoom - 0.14);
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        targetYaw = 0;
        targetPitch = 0;
        targetZoom = 1.06;
        dhTargetRotZ = -34;
        dhTargetRotX = 58;
      });
    }

    if (fullscreenBtn) {
      fullscreenBtn.addEventListener("click", () => {
        if (!document.fullscreenElement) {
          root.requestFullscreen?.().catch(() => {});
        } else {
          document.exitFullscreen?.();
        }
      });
    }

    if (infoClose) {
      infoClose.addEventListener("click", hideInfoCard);
    }

    // Dollhouse Room Click -> Fly into that Room!
    if (dollhouseScene) {
      dollhouseScene.querySelectorAll("[data-dh-target]").forEach((roomEl) => {
        roomEl.addEventListener("click", (e) => {
          e.stopPropagation();
          const targetId = roomEl.dataset.dhTarget;
          const idx = scenes.findIndex((s) => s.id === targetId);
          if (idx !== -1) {
            setDollhouseMode(false);
            loadScene(idx, true);
          }
        });
      });
    }

    // Smooth 60fps 3D Animation Loop
    function animate() {
      if (autoOrbit && !isDragging) {
        orbitPhase += 0.008;
        if (isDollhouse) {
          dhTargetRotZ += 0.16;
        } else {
          targetYaw = Math.sin(orbitPhase) * 9.5;
          targetPitch = Math.cos(orbitPhase * 0.7) * 3.5;
        }
      }

      currentYaw += (targetYaw - currentYaw) * 0.09;
      currentPitch += (targetPitch - currentPitch) * 0.09;
      currentZoom += (targetZoom - currentZoom) * 0.1;

      if (photoFrame && !isDollhouse) {
        const shiftX = -currentYaw * 2.2;
        const shiftY = currentPitch * 1.8;
        photoFrame.style.transform = `scale(${currentZoom.toFixed(3)}) translate3d(${shiftX.toFixed(
          1
        )}px, ${shiftY.toFixed(1)}px, 0px) rotateY(${currentYaw.toFixed(2)}deg) rotateX(${currentPitch.toFixed(2)}deg)`;
      }

      if (compassEl) {
        const angle = isDollhouse ? dhRotZ : currentYaw * 3;
        compassEl.style.transform = `rotate(${angle.toFixed(1)}deg)`;
      }

      dhRotZ += (dhTargetRotZ - dhRotZ) * 0.1;
      dhRotX += (dhTargetRotX - dhRotX) * 0.1;
      if (dollhouseScene && isDollhouse) {
        dollhouseScene.style.transform = `rotateX(${dhRotX.toFixed(2)}deg) rotateZ(${dhRotZ.toFixed(2)}deg)`;
      }

      requestAnimationFrame(animate);
    }

    renderFilmstrip();
    loadScene(0, false);
    requestAnimationFrame(animate);
  }

  /* --------------------------------------------------------------------------
     Subtle 3D Depth Tilt on Hero Showcase (Desktop pointer only)
     -------------------------------------------------------------------------- */
  function initSubtle3DTilt() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia || !window.matchMedia("(hover: hover)").matches) return;

    document.querySelectorAll(".tilt-3d").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        el.style.transform = `perspective(900px) rotateY(${(x * 7).toFixed(2)}deg) rotateX(${(-y * 7).toFixed(2)}deg)`;
      });
      el.addEventListener("mouseleave", () => {
        el.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg)";
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initVirtualTour3D();
    initSubtle3DTilt();
  });
})();
