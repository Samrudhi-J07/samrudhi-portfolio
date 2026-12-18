/* ==========================================================================
   GLOBAL MAGNETIC CURSOR & 3D TILT CONTROLLER
   - Delegated pointer tracking (handles static & dynamically rendered cards)
   - rAF-throttled CSS variable updates (--mag-tx, --mag-ty, --mag-rx, --mag-ry)
   - Skips touch devices, prefers-reduced-motion, and low-perf mode
   ========================================================================== */

(function () {
  "use strict";

  var REDUCED_MOTION =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var IS_TOUCH = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;

  if (REDUCED_MOTION || IS_TOUCH) return;

  var MAGNETIC_SELECTOR = [
    ".ot-nav-link",
    ".ot-cyan-btn",
    ".ot-outline-btn",
    ".ot-tech-chip",
    ".ot-filter-btn",
    ".sos-magnetic",
    ".sos-chip-cmd",
    ".sos-exec-btn",
    ".sos-btn-primary",
    ".sos-btn-ghost",
    ".sos-win-btn"
  ].join(",");

  var TILT_SELECTOR = [
    ".ot-skill-card",
    ".ot-ed-piece",
    ".ot-ed-dist-row",
    ".ot-ed-spot-frame",
    ".ot-wall-card",
    ".sos-identity-card",
    ".sos-proj-card",
    ".ot-3d-card-content"
  ].join(",");

  var COMBINED_SELECTOR = MAGNETIC_SELECTOR + "," + TILT_SELECTOR;

  function initMagneticTilt() {
    var activeEl = null;
    var activeKind = null; // "mag" | "tilt"
    var pendingEvent = null;
    var rafId = 0;

    function resetElement(el) {
      if (!el) return;
      el.classList.remove("is-mag-active");
      el.style.removeProperty("--mag-tx");
      el.style.removeProperty("--mag-ty");
      el.style.removeProperty("--mag-rx");
      el.style.removeProperty("--mag-ry");
      el.style.removeProperty("--mag-s");
      el.style.removeProperty("--mag-gx");
      el.style.removeProperty("--mag-gy");
    }

    function applyEffect() {
      rafId = 0;
      if (!pendingEvent || !activeEl) return;

      if (window.OT_PERF && window.OT_PERF.getTier() === "low") {
        resetElement(activeEl);
        return;
      }

      var rect = activeEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      var nx = (pendingEvent.clientX - rect.left) / rect.width - 0.5; // -0.5..0.5
      var ny = (pendingEvent.clientY - rect.top) / rect.height - 0.5;
      nx = Math.max(-0.5, Math.min(0.5, nx));
      ny = Math.max(-0.5, Math.min(0.5, ny));

      activeEl.classList.add("is-mag-active");

      if (activeKind === "mag") {
        var pull = activeEl.classList.contains("ot-tech-chip") ? 7 : 10;
        activeEl.style.setProperty("--mag-tx", (nx * pull).toFixed(2) + "px");
        activeEl.style.setProperty("--mag-ty", (ny * pull).toFixed(2) + "px");
      } else {
        var isCert =
          activeEl.classList.contains("ot-ed-piece") ||
          activeEl.classList.contains("ot-ed-dist-row") ||
          activeEl.classList.contains("ot-ed-spot-frame");
        var isCompact = activeEl.classList.contains("sos-proj-card") || activeEl.classList.contains("ot-wall-card");
        // Keep certificate 3D tilt crisp at ~2-3 degrees + 4px lift
        var maxTilt = isCert ? 2.6 : isCompact ? 6.0 : 4.5;
        var maxShift = isCert ? 3.5 : 5;
        activeEl.style.setProperty("--mag-tx", (nx * maxShift).toFixed(2) + "px");
        activeEl.style.setProperty("--mag-ty", (isCert ? -4 + ny * 2.5 : ny * maxShift).toFixed(2) + "px");
        activeEl.style.setProperty("--mag-rx", (-ny * maxTilt * 2).toFixed(2) + "deg");
        activeEl.style.setProperty("--mag-ry", (nx * maxTilt * 2).toFixed(2) + "deg");
        activeEl.style.setProperty("--mag-gx", ((nx + 0.5) * 100).toFixed(1) + "%");
        activeEl.style.setProperty("--mag-gy", ((ny + 0.5) * 100).toFixed(1) + "%");
      }
    }

    function onPointerMove(e) {
      var target = e.target && e.target.closest ? e.target.closest(COMBINED_SELECTOR) : null;

      if (target !== activeEl) {
        resetElement(activeEl);
        activeEl = target;
        activeKind = target ? (target.matches(TILT_SELECTOR) ? "tilt" : "mag") : null;
      }

      if (!activeEl) return;
      pendingEvent = { clientX: e.clientX, clientY: e.clientY };
      if (!rafId) {
        rafId = requestAnimationFrame(applyEffect);
      }
    }

    function onPointerLeave() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      resetElement(activeEl);
      activeEl = null;
      activeKind = null;
      pendingEvent = null;
    }

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave, { passive: true });
    window.addEventListener("blur", onPointerLeave, { passive: true });

    window.addEventListener(
      "pagehide",
      function () {
        onPointerLeave();
        document.removeEventListener("pointermove", onPointerMove);
        document.removeEventListener("pointerleave", onPointerLeave);
        window.removeEventListener("blur", onPointerLeave);
      },
      { once: true }
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMagneticTilt);
  } else {
    initMagneticTilt();
  }
})();
