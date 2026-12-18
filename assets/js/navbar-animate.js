/* ==========================================================================
   FLOATING DIGITAL UNIVERSE — NAVBAR SCROLL, ACTIVE SPY & MAGNETIC POLISH
   - Adds scrolled dark-teal glass state on .ot-nav-bar (scrollY > 20)
   - Synchronizes active nav item dot + center underline while scrolling
   - Enables gentle desktop magnetic follow on Resume button & tx controls
     (complementing .ot-nav-link in magnetic-tilt.js; disabled on touch)
   ========================================================================== */

(function () {
  "use strict";

  var REDUCED_MOTION =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var IS_TOUCH = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;

  function initNavbarAnimations() {
    var navBar = document.querySelector(".ot-nav-bar");
    if (!navBar) return;

    var navLinks = Array.prototype.slice.call(
      navBar.querySelectorAll(".ot-nav-link[href^='#']")
    );
    var trackedSections = Array.prototype.slice.call(
      document.querySelectorAll("#otFrameShell section[id]")
    );

    var scrollTicking = false;

    function updateScrollState() {
      scrollTicking = false;

      // 6. Scroll glassmorphism state without changing dimensions
      var isScrolled = window.scrollY > 20;
      navBar.classList.toggle("is-scrolled", isScrolled);

      // 3 & 7. Reliable viewport-based active section tracking
      if (!trackedSections.length || !navLinks.length) return;
      var probeY = window.innerHeight * 0.34;
      var activeId = "";

      for (var i = 0; i < trackedSections.length; i++) {
        var rect = trackedSections[i].getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          activeId = trackedSections[i].id;
          break;
        }
      }

      if (window.scrollY < 90 || activeId === "hero") {
        activeId = "";
      }

      navLinks.forEach(function (link) {
        var matches = activeId && link.getAttribute("href") === "#" + activeId;
        link.classList.toggle("is-active", Boolean(matches));
      });
    }

    function onScroll() {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(updateScrollState);
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    updateScrollState();

    // Update active state immediately on nav click too
    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.forEach(function (other) {
          other.classList.toggle("is-active", other === link);
        });
      });
    });

    // 4. Gentle desktop magnetic tracking on Resume button (disabled on touch)
    var resumeBtn = navBar.querySelector(".ot-nav-resume-btn");
    if (resumeBtn && !IS_TOUCH && !REDUCED_MOTION) {
      var magRaf = 0;
      var lastEv = null;

      function applyResumeMag() {
        magRaf = 0;
        if (!lastEv) return;
        var rect = resumeBtn.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        var dx = (lastEv.clientX - (rect.left + rect.width * 0.5)) / (rect.width * 0.5);
        var dy = (lastEv.clientY - (rect.top + rect.height * 0.5)) / (rect.height * 0.5);
        resumeBtn.style.setProperty("--mag-tx", (dx * 4.5).toFixed(2) + "px");
        resumeBtn.style.setProperty("--mag-ty", (dy * 2.5).toFixed(2) + "px");
      }

      resumeBtn.addEventListener("pointerenter", function () {
        resumeBtn.classList.add("is-mag-active");
      });

      resumeBtn.addEventListener(
        "pointermove",
        function (e) {
          lastEv = e;
          if (!magRaf) {
            magRaf = requestAnimationFrame(applyResumeMag);
          }
        },
        { passive: true }
      );

      resumeBtn.addEventListener("pointerleave", function () {
        lastEv = null;
        if (magRaf) {
          cancelAnimationFrame(magRaf);
          magRaf = 0;
        }
        resumeBtn.classList.remove("is-mag-active");
        resumeBtn.style.removeProperty("--mag-tx");
        resumeBtn.style.removeProperty("--mag-ty");
      });
    }

    window.addEventListener("pagehide", function () {
      window.removeEventListener("scroll", onScroll);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initNavbarAnimations, { once: true });
  } else {
    initNavbarAnimations();
  }
})();
