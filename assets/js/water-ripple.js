/* ==========================================================================
   PREMIUM INTERACTIVE WATER DROP RIPPLE ENGINE (Canvas 2D)
   - Click / tap triggers: droplet compression -> center cyan flash ->
     primary & secondary distorted concentric waves -> subtle micro-splash
   - Desktop cursor: soft liquid blue aura (no ripples on mousemove)
   - Performance: on-demand rAF (0% CPU when idle), max ripple cap, DPR capped
   ========================================================================== */

(function () {
  "use strict";

  var REDUCED_MOTION =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (REDUCED_MOTION) return;

  var IS_TOUCH = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;

  function initWaterRipple() {
    var canvas = document.getElementById("waterRippleCanvas");
    if (!canvas) return;

    var ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    var width = 0;
    var height = 0;
    var dpr = 1;
    var ripples = [];
    var rafId = 0;

    var cursor = {
      x: -9999,
      y: -9999,
      tx: -9999,
      ty: -9999,
      active: false,
      alpha: 0
    };

    function getPerfTier() {
      if (window.OT_PERF && typeof window.OT_PERF.getTier === "function") {
        return window.OT_PERF.getTier();
      }
      return IS_TOUCH ? "mid" : "high";
    }

    function resizeCanvas() {
      var tier = getPerfTier();
      var maxDpr = tier === "high" ? 1.5 : 1;
      dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resizeCanvas();

    function spawnRipple(x, y) {
      var tier = getPerfTier();
      if (tier === "low" && IS_TOUCH) return;

      var maxRipples = tier === "high" ? 5 : 3;
      if (ripples.length >= maxRipples) {
        ripples.shift();
      }

      var waveCount = tier === "high" ? 4 : tier === "mid" ? 3 : 2;
      var waves = [];
      for (var i = 0; i < waveCount; i++) {
        waves.push({
          delay: 95 + i * 115,
          duration: 1350 + i * 240,
          maxRadius: (IS_TOUCH ? 120 : 185) + i * 36,
          lineWidth: Math.max(0.8, 2.2 - i * 0.42),
          color: i === 0 ? "0, 217, 255" : i === 1 ? "22, 119, 255" : "0, 91, 255",
          phase: Math.random() * Math.PI * 2,
          freq: 5 + i * 2
        });
      }

      var splashCount = tier === "high" ? 5 : 0;
      var splashes = [];
      for (var s = 0; s < splashCount; s++) {
        var ang = (Math.PI * 2 * s) / splashCount + (Math.random() - 0.5) * 0.5;
        splashes.push({
          angle: ang,
          dist: 14 + Math.random() * 22,
          size: 1.2 + Math.random() * 1.1
        });
      }

      ripples.push({
        x: x,
        y: y,
        start: performance.now(),
        life: 1950,
        waves: waves,
        splashes: splashes
      });

      ensureLoop();
    }

    function drawDistortedRing(cx, cy, radius, amp, freq, phase, alpha, rgb, lineWidth) {
      if (radius <= 1 || alpha <= 0.005) return;
      var steps = 56;
      ctx.beginPath();
      for (var i = 0; i <= steps; i++) {
        var theta = (i / steps) * Math.PI * 2;
        var wobble = Math.sin(theta * freq + phase) * amp + Math.cos(theta * (freq - 2) - phase * 0.7) * (amp * 0.45);
        var r = Math.max(1, radius + wobble);
        var px = cx + Math.cos(theta) * r;
        var py = cy + Math.sin(theta) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.strokeStyle = "rgba(" + rgb + ", " + alpha.toFixed(3) + ")";
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }

    function renderFrame(now) {
      rafId = 0;
      if (document.hidden || document.body.classList.contains("is-tx-active")) {
        if (ripples.length) {
          rafId = requestAnimationFrame(renderFrame);
        }
        return;
      }

      ctx.clearRect(0, 0, width, height);

      // Subtle desktop cursor liquid aura (no ripples on mousemove)
      if (!IS_TOUCH && cursor.active) {
        cursor.x += (cursor.tx - cursor.x) * 0.16;
        cursor.y += (cursor.ty - cursor.y) * 0.16;
        cursor.alpha += (1 - cursor.alpha) * 0.12;
      } else {
        cursor.alpha *= 0.88;
      }

      if (!IS_TOUCH && cursor.alpha > 0.02) {
        var cGrad = ctx.createRadialGradient(cursor.x, cursor.y, 0, cursor.x, cursor.y, 92);
        cGrad.addColorStop(0, "rgba(0, 217, 255, " + (0.09 * cursor.alpha).toFixed(3) + ")");
        cGrad.addColorStop(0.45, "rgba(0, 91, 255, " + (0.05 * cursor.alpha).toFixed(3) + ")");
        cGrad.addColorStop(1, "rgba(2, 8, 23, 0)");
        ctx.fillStyle = cGrad;
        ctx.beginPath();
        ctx.arc(cursor.x, cursor.y, 92, 0, Math.PI * 2);
        ctx.fill();
      }

      // Render active water drop ripples
      for (var rIdx = ripples.length - 1; rIdx >= 0; rIdx--) {
        var rp = ripples[rIdx];
        var elapsed = now - rp.start;

        if (elapsed >= rp.life) {
          ripples.splice(rIdx, 1);
          continue;
        }

        // Phase 1: Tiny falling / compressing droplet (0..145ms)
        if (elapsed < 145) {
          var dt = elapsed / 145;
          var dropY = rp.y - (1 - dt) * 14;
          var scaleX = 1 + dt * 0.55;
          var scaleY = 1 - dt * 0.35;
          var dAlpha = 1 - dt * 0.3;

          ctx.save();
          ctx.translate(rp.x, dropY);
          ctx.scale(scaleX, scaleY);
          ctx.beginPath();
          ctx.arc(0, 0, 4.2, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(0, 217, 255, " + dAlpha.toFixed(3) + ")";
          ctx.fill();
          ctx.restore();
        }

        // Phase 2: Soft liquid distortion halo & center cyan highlight
        if (elapsed >= 70 && elapsed < 780) {
          var hProg = (elapsed - 70) / 710;
          var hEase = 1 - Math.pow(1 - hProg, 3);
          var hRad = 18 + hEase * 125;
          var hAlpha = (1 - hProg) * 0.24;

          var halo = ctx.createRadialGradient(rp.x, rp.y, hRad * 0.15, rp.x, rp.y, hRad);
          halo.addColorStop(0, "rgba(0, 217, 255, " + (hAlpha * 0.9).toFixed(3) + ")");
          halo.addColorStop(0.45, "rgba(22, 119, 255, " + (hAlpha * 0.55).toFixed(3) + ")");
          halo.addColorStop(0.78, "rgba(0, 91, 255, " + (hAlpha * 0.22).toFixed(3) + ")");
          halo.addColorStop(1, "rgba(2, 8, 23, 0)");

          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, hRad, 0, Math.PI * 2);
          ctx.fill();
        }

        // Phase 3: Concentric distorted water waves
        for (var wIdx = 0; wIdx < rp.waves.length; wIdx++) {
          var w = rp.waves[wIdx];
          var wElapsed = elapsed - w.delay;
          if (wElapsed <= 0 || wElapsed >= w.duration) continue;

          var p = wElapsed / w.duration;
          var easeOut = 1 - Math.pow(1 - p, 2.6);
          var rad = 6 + easeOut * w.maxRadius;
          var alpha = Math.pow(1 - p, 1.55) * (wIdx === 0 ? 0.68 : 0.44);
          var amp = (1 - p) * (wIdx === 0 ? 2.6 : 1.9);

          drawDistortedRing(
            rp.x,
            rp.y,
            rad,
            amp,
            w.freq,
            w.phase + p * 2.4,
            alpha,
            w.color,
            w.lineWidth
          );

          // Subtle specular highlight arc on the primary wave
          if (wIdx === 0 && alpha > 0.08) {
            ctx.beginPath();
            ctx.arc(rp.x, rp.y, rad, -Math.PI * 0.72, -Math.PI * 0.22);
            ctx.strokeStyle = "rgba(234, 246, 255, " + (alpha * 0.52).toFixed(3) + ")";
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }
        }

        // Phase 4: Subtle micro-splash droplets (0..480ms)
        if (rp.splashes.length && elapsed > 80 && elapsed < 520) {
          var sp = (elapsed - 80) / 440;
          var spEase = 1 - Math.pow(1 - sp, 2);
          var spAlpha = (1 - sp) * 0.75;
          for (var sIdx = 0; sIdx < rp.splashes.length; sIdx++) {
            var spItem = rp.splashes[sIdx];
            var sx = rp.x + Math.cos(spItem.angle) * (spItem.dist * spEase);
            var sy = rp.y + Math.sin(spItem.angle) * (spItem.dist * spEase) - Math.sin(sp * Math.PI) * 8;
            ctx.beginPath();
            ctx.arc(sx, sy, spItem.size * (1 - sp * 0.4), 0, Math.PI * 2);
            ctx.fillStyle = "rgba(0, 217, 255, " + spAlpha.toFixed(3) + ")";
            ctx.fill();
          }
        }
      }

      if (ripples.length > 0 || (!IS_TOUCH && (cursor.active || cursor.alpha > 0.02))) {
        rafId = requestAnimationFrame(renderFrame);
      }
    }

    function ensureLoop() {
      if (!rafId) {
        rafId = requestAnimationFrame(renderFrame);
      }
    }

    function onPointerDown(e) {
      if (e.button && e.button !== 0) return;
      var target = e.target;
      // Do not trigger on text inputs or terminal controls so UX stays crisp
      if (target && target.closest && target.closest("input, textarea, select, option")) {
        return;
      }
      spawnRipple(e.clientX, e.clientY);
    }

    function onPointerMove(e) {
      if (IS_TOUCH) return;
      cursor.tx = e.clientX;
      cursor.ty = e.clientY;
      cursor.active = true;
      ensureLoop();
    }

    function onPointerLeave() {
      cursor.active = false;
    }

    window.addEventListener("resize", resizeCanvas, { passive: true });
    document.addEventListener("pointerdown", onPointerDown, { passive: true });
    if (!IS_TOUCH) {
      document.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("pointerleave", onPointerLeave, { passive: true });
    }

    window.addEventListener(
      "pagehide",
      function () {
        if (rafId) cancelAnimationFrame(rafId);
        window.removeEventListener("resize", resizeCanvas);
        document.removeEventListener("pointerdown", onPointerDown);
        document.removeEventListener("pointermove", onPointerMove);
        document.removeEventListener("pointerleave", onPointerLeave);
      },
      { once: true }
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initWaterRipple);
  } else {
    initWaterRipple();
  }
})();
