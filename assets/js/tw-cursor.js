/* ==========================================================================
   Premium Dual-Ring Custom Cursor (Dot + Trailing Ring + Contextual Labels)
   Disabled automatically on touch devices and prefers-reduced-motion
   ========================================================================== */

(function () {
  "use strict";

  const isFinePointer = window.matchMedia("(pointer: fine)").matches;
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (!isFinePointer || prefersReducedMotion) return;

  document.addEventListener("DOMContentLoaded", () => {
    const dot = document.getElementById("edCursorDot");
    const ring = document.getElementById("edCursorRing");
    const label = document.getElementById("edCursorLabel");
    if (!dot || !ring || !label) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let rafId = null;

    function tick() {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      ring.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(
        2
      )}px, 0)`;

      if (visible) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    document.addEventListener(
      "mousemove",
      (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (!visible) {
          visible = true;
          ringX = mouseX;
          ringY = mouseY;
          dot.style.opacity = "1";
          ring.style.opacity = "1";
          if (!rafId) rafId = requestAnimationFrame(tick);
        }
      },
      { passive: true }
    );

    document.addEventListener("mouseleave", () => {
      visible = false;
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    });

    function setHoverState(isHover, text) {
      if (text) {
        label.textContent = text;
        ring.classList.add("has-label");
        ring.classList.remove("is-hovering");
        dot.style.opacity = "0";
      } else if (isHover) {
        ring.classList.add("is-hovering");
        ring.classList.remove("has-label");
        dot.style.opacity = visible ? "1" : "0";
      } else {
        ring.classList.remove("is-hovering", "has-label");
        dot.style.opacity = visible ? "1" : "0";
      }
    }

    document.addEventListener(
      "mouseover",
      (e) => {
        const labeled = e.target.closest("[data-cursor]");
        if (labeled) {
          setHoverState(true, labeled.getAttribute("data-cursor"));
          return;
        }
        const interactive = e.target.closest(
          "a, button, .ed-filter-tab, .ed-carousel-arrow, .ed-skill-pill"
        );
        if (interactive) {
          setHoverState(true, null);
        }
      },
      { passive: true }
    );

    document.addEventListener(
      "mouseout",
      (e) => {
        const related = e.relatedTarget;
        if (related && related.closest && related.closest("[data-cursor]")) {
          const nextLabeled = related.closest("[data-cursor]");
          setHoverState(true, nextLabeled.getAttribute("data-cursor"));
          return;
        }
        if (
          related &&
          related.closest &&
          related.closest(
            "a, button, .ed-filter-tab, .ed-carousel-arrow, .ed-skill-pill"
          )
        ) {
          setHoverState(true, null);
          return;
        }
        setHoverState(false, null);
      },
      { passive: true }
    );
  });
})();
