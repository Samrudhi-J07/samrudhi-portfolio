/* ==========================================================================
   FULLY ANIMATED CINEMATIC EDITORIAL CURTAIN INTRO ENGINE
   - Canvas 2D Vertical Cyan & Teal Luminous Data Streams + Dashed Streaks
   - Subtle Desktop Parallax on Central Monochrome Visual
   - Sequential Reveal (~3.3s hold + ~1.45s parting) -> Seamless Portfolio Reveal
   - Supports SKIP INTRO ->, EXPLORE PORTFOLIO button, Escape & Reduced Motion
   ========================================================================== */

(function () {
  "use strict";

  var REDUCED_MOTION =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var IS_TOUCH = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;

  function initCurtainIntro() {
    var overlay = document.getElementById("introCurtain");
    var canvas = document.getElementById("introDataCanvas");
    var skipBtn = document.getElementById("introSkipBtn");
    var exploreBtn = document.getElementById("introExploreBtn");
    if (!overlay) return;

    var timers = [];
    var finished = false;
    var rafId = 0;
    var speedMult = 1;

    document.body.classList.add("is-intro-locked");
    overlay.classList.remove("is-done", "is-parting");
    overlay.setAttribute("aria-hidden", "false");

    // 1. Lightweight Canvas 2D Vertical Data Streams (both directions, dashed & luminous)
    var streams = [];
    var ctx = canvas ? canvas.getContext("2d", { alpha: true }) : null;
    var w = 0;
    var h = 0;

    function initStreams() {
      if (!canvas || !ctx) return;
      var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      var count = w < 640 ? 22 : 44;
      streams = [];
      for (var i = 0; i < count; i++) {
        var dir = i % 5 === 0 ? -1 : 1; // mix of downward & upward telemetry streams
        var len = 70 + (i % 5) * 48;
        streams.push({
          x: ((i + 0.5) / count) * w + ((i % 3) - 1) * 8,
          y: Math.random() * (h + len) - len,
          len: len,
          speed: (1.1 + (i % 6) * 0.55) * dir,
          width: i % 4 === 0 ? 1.8 : 1.0,
          alpha: 0.14 + (i % 5) * 0.12,
          dashed: i % 3 === 0,
          color: i % 2 === 0 ? "0, 229, 212" : i % 3 === 0 ? "75, 255, 241" : "0, 127, 120"
        });
      }
    }

    function drawStreams() {
      if (finished || !ctx) {
        rafId = 0;
        return;
      }

      ctx.clearRect(0, 0, w, h);

      for (var i = 0; i < streams.length; i++) {
        var s = streams[i];
        s.y += s.speed * speedMult;

        if (s.speed > 0 && s.y > h + 40) {
          s.y = -s.len - Math.random() * 60;
        } else if (s.speed < 0 && s.y < -s.len - 40) {
          s.y = h + Math.random() * 60;
        }

        var grad = ctx.createLinearGradient(s.x, s.y, s.x, s.y + s.len);
        if (s.speed > 0) {
          grad.addColorStop(0, "rgba(" + s.color + ", 0)");
          grad.addColorStop(0.75, "rgba(" + s.color + ", " + s.alpha.toFixed(2) + ")");
          grad.addColorStop(1, "rgba(245, 255, 255, " + Math.min(0.85, s.alpha + 0.25).toFixed(2) + ")");
        } else {
          grad.addColorStop(0, "rgba(245, 255, 255, " + Math.min(0.85, s.alpha + 0.25).toFixed(2) + ")");
          grad.addColorStop(0.25, "rgba(" + s.color + ", " + s.alpha.toFixed(2) + ")");
          grad.addColorStop(1, "rgba(" + s.color + ", 0)");
        }

        ctx.strokeStyle = grad;
        ctx.lineWidth = s.width;
        ctx.setLineDash(s.dashed ? [6, 5, 2, 5] : []);
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x, s.y + s.len);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      if (!REDUCED_MOTION) {
        rafId = requestAnimationFrame(drawStreams);
      }
    }

    initStreams();
    window.addEventListener("resize", initStreams, { passive: true });
    if (ctx) {
      if (REDUCED_MOTION) {
        drawStreams();
      } else {
        rafId = requestAnimationFrame(drawStreams);
      }
    }

    // Subtle desktop cursor parallax + gentle tilt on monochrome portrait frame
    function onPointerMove(e) {
      if (IS_TOUCH || REDUCED_MOTION || finished) return;
      var nx = e.clientX / Math.max(1, window.innerWidth) - 0.5;
      var ny = e.clientY / Math.max(1, window.innerHeight) - 0.5;
      overlay.style.setProperty("--intro-px", (nx * -16).toFixed(1) + "px");
      overlay.style.setProperty("--intro-py", (ny * -12).toFixed(1) + "px");
      overlay.style.setProperty("--intro-rx", (ny * -4).toFixed(2) + "deg");
      overlay.style.setProperty("--intro-ry", (nx * 4.5).toFixed(2) + "deg");
    }
    function onPointerLeave() {
      overlay.style.setProperty("--intro-px", "0px");
      overlay.style.setProperty("--intro-py", "0px");
      overlay.style.setProperty("--intro-rx", "0deg");
      overlay.style.setProperty("--intro-ry", "0deg");
    }
    if (!IS_TOUCH && !REDUCED_MOTION) {
      overlay.addEventListener("pointermove", onPointerMove, { passive: true });
      overlay.addEventListener("pointerleave", onPointerLeave);
    }

    function cleanupAndRemove() {
      if (finished) return;
      finished = true;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      window.removeEventListener("resize", initStreams);
      overlay.removeEventListener("pointermove", onPointerMove);
      overlay.removeEventListener("pointerleave", onPointerLeave);
      timers.forEach(function (t) {
        clearTimeout(t);
      });
      timers = [];
      overlay.classList.add("is-done");
      overlay.setAttribute("aria-hidden", "true");
      document.body.classList.remove("is-intro-locked");
      window.dispatchEvent(new CustomEvent("ot:curtain-done"));

      if (typeof ScrollTrigger !== "undefined") {
        setTimeout(function () {
          ScrollTrigger.refresh();
        }, 60);
      }
    }

    function openCurtainsAndFinish(immediate) {
      if (finished || overlay.classList.contains("is-parting")) return;
      timers.forEach(function (t) {
        clearTimeout(t);
      });
      timers = [];

      // Brief center cyan beam luminous pulse right before curtains glide open
      var beamPreMs = REDUCED_MOTION ? 0 : immediate ? 140 : 420;
      overlay.classList.add("is-beam-charging");

      timers.push(
        setTimeout(function () {
          if (finished) return;
          // Brief data-stream acceleration as curtains part outward
          speedMult = immediate ? 3.2 : 2.6;
          overlay.classList.add("is-parting");
          window.dispatchEvent(new CustomEvent("ot:curtain-parting"));

          var waitMs = REDUCED_MOTION ? 260 : immediate ? 580 : 1480;
          timers.push(setTimeout(cleanupAndRemove, waitMs));
        }, beamPreMs)
      );
    }

    // Automatic sequence: ~3.75s showcase + ~0.42s center cyan beam charge + ~1.45s curtain split
    var holdMs = REDUCED_MOTION ? 2000 : 3750;
    timers.push(
      setTimeout(function () {
        openCurtainsAndFinish(false);
      }, holdMs)
    );

    if (skipBtn) {
      skipBtn.addEventListener("click", function () {
        openCurtainsAndFinish(true);
      });
    }

    if (exploreBtn) {
      exploreBtn.addEventListener("click", function () {
        openCurtainsAndFinish(true);
      });
    }

    document.addEventListener("keydown", function onEsc(e) {
      if (finished) {
        document.removeEventListener("keydown", onEsc);
        return;
      }
      if (e.key === "Escape") {
        openCurtainsAndFinish(true);
        document.removeEventListener("keydown", onEsc);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCurtainIntro);
  } else {
    initCurtainIntro();
  }
})();
