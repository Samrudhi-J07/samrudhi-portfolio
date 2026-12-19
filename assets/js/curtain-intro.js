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

    // 1. Canvas 2D Vertical Data Streams, Slow Teal Light Beams & Floating Cyan Particles
    var streams = [];
    var particles = [];
    var beams = [];
    var ctx = canvas ? canvas.getContext("2d", { alpha: true }) : null;
    var w = 0;
    var h = 0;
    var mouseParallaxX = 0;
    var mouseParallaxY = 0;

    function initStreams() {
      if (!canvas || !ctx) return;
      var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      var count = w < 640 ? 26 : 56;
      streams = [];
      for (var i = 0; i < count; i++) {
        var dir = i % 4 === 0 ? -1 : 1; // downward & upward luminous telemetry streaks
        var len = 76 + (i % 6) * 44;
        streams.push({
          x: ((i + 0.5) / count) * w + ((i % 3) - 1) * 7,
          y: Math.random() * (h + len) - len,
          len: len,
          speed: (1.05 + (i % 6) * 0.52) * dir,
          width: i % 5 === 0 ? 1.8 : 0.95,
          alpha: 0.14 + (i % 5) * 0.11,
          dashed: i % 3 === 0,
          color: i % 2 === 0 ? "0, 229, 212" : i % 3 === 0 ? "75, 255, 241" : "0, 127, 120"
        });
      }

      var pCount = w < 640 ? 14 : 30;
      particles = [];
      for (i = 0; i < pCount; i++) {
        var pDepth = 0.35 + Math.random() * 0.65;
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.25 * pDepth,
          vy: (-0.12 - Math.random() * 0.26) * pDepth,
          r: 0.7 + pDepth * 1.3,
          depth: pDepth,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.2 + pDepth * 0.42
        });
      }

      beams = [
        { xRatio: 0.22, width: 140, speed: 0.00025, phase: 0.4, alpha: 0.045 },
        { xRatio: 0.78, width: 170, speed: -0.0002, phase: 2.1, alpha: 0.04 }
      ];
    }

    function drawStreams(now) {
      if (finished || !ctx) {
        rafId = 0;
        return;
      }

      var ts = now || performance.now();
      ctx.clearRect(0, 0, w, h);

      // Slow-moving translucent teal vertical light beams
      for (var b = 0; b < beams.length; b++) {
        var bm = beams[b];
        var bx = bm.xRatio * w + Math.sin(ts * bm.speed + bm.phase) * Math.min(90, w * 0.08) + mouseParallaxX * 0.6;
        var beamGrad = ctx.createLinearGradient(bx - bm.width, 0, bx + bm.width, 0);
        beamGrad.addColorStop(0, "rgba(0, 229, 212, 0)");
        beamGrad.addColorStop(0.5, "rgba(0, 229, 212, " + bm.alpha + ")");
        beamGrad.addColorStop(1, "rgba(0, 229, 212, 0)");
        ctx.fillStyle = beamGrad;
        ctx.fillRect(bx - bm.width, 0, bm.width * 2, h);
      }

      // Luminous vertical light streaks & telemetry lines
      for (var i = 0; i < streams.length; i++) {
        var s = streams[i];
        s.y += s.speed * speedMult;

        if (s.speed > 0 && s.y > h + 40) {
          s.y = -s.len - Math.random() * 60;
        } else if (s.speed < 0 && s.y < -s.len - 40) {
          s.y = h + Math.random() * 60;
        }

        var sx = s.x + mouseParallaxX * (s.width > 1.2 ? 0.45 : 0.25);
        var grad = ctx.createLinearGradient(sx, s.y, sx, s.y + s.len);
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
        ctx.moveTo(sx, s.y);
        ctx.lineTo(sx, s.y + s.len);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Floating tiny glowing cyan & soft-white particles
      for (i = 0; i < particles.length; i++) {
        var pt = particles[i];
        pt.x += pt.vx * speedMult;
        pt.y += pt.vy * speedMult;

        if (pt.x < -8) pt.x = w + 8;
        else if (pt.x > w + 8) pt.x = -8;
        if (pt.y < -8) pt.y = h + 8;
        else if (pt.y > h + 8) pt.y = -8;

        var px = pt.x + mouseParallaxX * pt.depth;
        var py = pt.y + mouseParallaxY * pt.depth;
        var twinkle = 0.65 + 0.35 * Math.sin(ts * 0.002 + pt.phase);
        var pAlpha = pt.alpha * twinkle;

        ctx.fillStyle = "rgba(75, 255, 241, " + (pAlpha * 0.28).toFixed(3) + ")";
        ctx.beginPath();
        ctx.arc(px, py, pt.r * 2.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "rgba(234, 246, 255, " + pAlpha.toFixed(3) + ")";
        ctx.beginPath();
        ctx.arc(px, py, pt.r, 0, Math.PI * 2);
        ctx.fill();
      }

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

    // Subtle desktop cursor parallax, background parallax + mouse-following light glow
    function onPointerMove(e) {
      if (IS_TOUCH || REDUCED_MOTION || finished) return;
      var pxPct = (e.clientX / Math.max(1, window.innerWidth)) * 100;
      var pyPct = (e.clientY / Math.max(1, window.innerHeight)) * 100;
      var nx = e.clientX / Math.max(1, window.innerWidth) - 0.5;
      var ny = e.clientY / Math.max(1, window.innerHeight) - 0.5;
      mouseParallaxX = nx * 16;
      mouseParallaxY = ny * 12;
      overlay.style.setProperty("--intro-px", (nx * -16).toFixed(1) + "px");
      overlay.style.setProperty("--intro-py", (ny * -12).toFixed(1) + "px");
      overlay.style.setProperty("--intro-rx", (ny * -5).toFixed(2) + "deg");
      overlay.style.setProperty("--intro-ry", (nx * 5.5).toFixed(2) + "deg");
      overlay.style.setProperty("--intro-mx", pxPct.toFixed(1) + "%");
      overlay.style.setProperty("--intro-my", pyPct.toFixed(1) + "%");
    }
    function onPointerLeave() {
      mouseParallaxX = 0;
      mouseParallaxY = 0;
      overlay.style.setProperty("--intro-px", "0px");
      overlay.style.setProperty("--intro-py", "0px");
      overlay.style.setProperty("--intro-rx", "0deg");
      overlay.style.setProperty("--intro-ry", "0deg");
      overlay.style.setProperty("--intro-mx", "50%");
      overlay.style.setProperty("--intro-my", "45%");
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
