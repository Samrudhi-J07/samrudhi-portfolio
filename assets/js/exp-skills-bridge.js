/* ==========================================================================
   CINEMATIC EXPERIENCE -> TECHNICAL STACK SCROLL TRANSITION ENGINE
   1. Activates existing .ot-bridge-emitter dot on approach
   2. Travels droplet downward along vertical track with cyan energy trail
   3. Expands & splits into interconnected neural-network particles
   4. Extends glowing neural tendrils into #skills cards & triggers powered glow
   - Reverse-scroll safe, jitter-smoothed, viewport-gated rAF, reduced-motion safe
   ========================================================================== */

(function () {
  "use strict";

  var REDUCED_MOTION =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var IS_TOUCH = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;

  function initExpToSkillsBridge() {
    var bridge = document.getElementById("otExpBridge");
    var emitter = bridge ? bridge.querySelector(".ot-bridge-emitter") : null;
    var skillsSection = document.getElementById("skills");
    var canvas = document.getElementById("otBridgeNeuralCanvas");
    var skillCards = Array.prototype.slice.call(
      document.querySelectorAll("#skills .ot-skill-card")
    );

    if (!bridge || !emitter || !skillsSection) return;

    if (REDUCED_MOTION) {
      bridge.classList.add("is-energized");
      skillCards.forEach(function (c) {
        c.classList.add("is-neural-powered");
      });
      return;
    }

    var ctx = canvas ? canvas.getContext("2d", { alpha: true }) : null;
    var isVisible = false;
    var rafId = 0;
    var progress = 0;
    var targetProgress = 0;
    var poweredApplied = false;

    var geometry = {
      width: 0,
      height: 0,
      dpr: 1,
      emitterX: 0,
      emitterY: 18,
      splitX: 0,
      splitY: 96,
      cardAnchors: []
    };

    // Deterministic seeded neural network nodes around the transition focal hub
    var NODE_COUNT = IS_TOUCH ? 10 : 14;
    var nodes = [];
    for (var i = 0; i < NODE_COUNT; i++) {
      var angle = (Math.PI * 2 * i) / NODE_COUNT + (i % 2 === 0 ? 0.14 : -0.14);
      var spread = 42 + (i % 3) * 34;
      nodes.push({
        ox: Math.cos(angle) * spread * 1.45,
        oy: Math.sin(angle) * spread * 0.72 + (i % 2 === 0 ? 18 : -6),
        r: 2.0 + (i % 3) * 0.75,
        phase: i * 0.78,
        speed: 0.9 + (i % 4) * 0.22
      });
    }

    function measureGeometry() {
      if (!canvas) return;
      var cRect = canvas.getBoundingClientRect();
      if (!cRect.width || !cRect.height) return;

      var tier =
        window.OT_PERF && typeof window.OT_PERF.getTier === "function"
          ? window.OT_PERF.getTier()
          : "high";
      var maxDpr = tier === "high" ? 1.5 : 1;
      var dpr = Math.min(window.devicePixelRatio || 1, maxDpr);

      geometry.width = cRect.width;
      geometry.height = cRect.height;
      geometry.dpr = dpr;

      canvas.width = Math.max(1, Math.floor(cRect.width * dpr));
      canvas.height = Math.max(1, Math.floor(cRect.height * dpr));
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      var eRect = emitter.getBoundingClientRect();
      geometry.emitterX = eRect.left - cRect.left + eRect.width * 0.5;
      geometry.emitterY = eRect.top - cRect.top + eRect.height * 0.5;
      geometry.splitX = geometry.emitterX;
      geometry.splitY = geometry.emitterY + 76;

      geometry.cardAnchors = [];
      skillCards.forEach(function (card) {
        if (card.classList.contains("is-dimmed")) return;
        var r = card.getBoundingClientRect();
        geometry.cardAnchors.push({
          x: r.left - cRect.left + r.width * 0.5,
          y: r.top - cRect.top + 18,
          cx: r.left - cRect.left + r.width * 0.5,
          cy: r.top - cRect.top + r.height * 0.45
        });
      });
    }

    function computeScrollProgress() {
      var bRect = bridge.getBoundingClientRect();
      var vh = window.innerHeight || 800;
      // Smoothly map bridge entering 84% of viewport down to passing 24% of viewport
      var startY = vh * 0.86;
      var span = Math.max(240, vh * 0.62);
      var raw = (startY - bRect.top) / span;
      return Math.max(0, Math.min(1, raw));
    }

    function drawFrame(now) {
      rafId = 0;
      if (!isVisible || document.hidden || !ctx) return;

      if (document.body.classList.contains("is-tx-active")) {
        rafId = requestAnimationFrame(drawFrame);
        return;
      }

      targetProgress = computeScrollProgress();
      // Gentle damping prevents micro-scroll jitter from snapping visuals
      progress += (targetProgress - progress) * 0.14;

      if (progress > 0.06) {
        bridge.classList.add("is-energized");
      } else {
        bridge.classList.remove("is-energized");
      }

      // Activate powered glow on skill cards cleanly when conduit reaches them
      var shouldPower = progress >= 0.52;
      if (shouldPower !== poweredApplied) {
        poweredApplied = shouldPower;
        skillCards.forEach(function (card, idx) {
          if (shouldPower) {
            setTimeout(function () {
              card.classList.add("is-neural-powered");
            }, idx * 75);
          } else {
            card.classList.remove("is-neural-powered");
          }
        });
      }

      ctx.clearRect(0, 0, geometry.width, geometry.height);

      var t = (now || 0) * 0.0014;
      var ex = geometry.emitterX;
      var ey = geometry.emitterY;
      var sx = geometry.splitX;
      var sy = geometry.splitY;

      // Stage 1: Detach & travel downward along vertical connector (0..0.38)
      var travelT = Math.max(0, Math.min(1, progress / 0.36));
      var curY = ey + (sy - ey) * travelT;

      if (progress > 0.02 && progress < 0.52) {
        var fadeTrail = progress < 0.36 ? 1 : 1 - (progress - 0.36) / 0.16;

        // Vertical cyan trail behind dot
        var trailGrad = ctx.createLinearGradient(ex, ey, sx, curY);
        trailGrad.addColorStop(0, "rgba(0, 91, 255, 0)");
        trailGrad.addColorStop(0.55, "rgba(0, 91, 255, " + (0.52 * fadeTrail).toFixed(3) + ")");
        trailGrad.addColorStop(1, "rgba(0, 217, 255, " + (0.9 * fadeTrail).toFixed(3) + ")");
        ctx.strokeStyle = trailGrad;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(ex, ey);
        ctx.lineTo(sx, curY);
        ctx.stroke();

        // Traveling glowing dot (expands slightly before split)
        var dotR = 4.5 + (progress > 0.25 ? (progress - 0.25) * 14 : 0);
        var dotHalo = ctx.createRadialGradient(sx, curY, 0, sx, curY, dotR * 3.2);
        dotHalo.addColorStop(0, "rgba(234, 246, 255, " + fadeTrail.toFixed(3) + ")");
        dotHalo.addColorStop(0.4, "rgba(0, 217, 255, " + (0.65 * fadeTrail).toFixed(3) + ")");
        dotHalo.addColorStop(1, "rgba(0, 91, 255, 0)");
        ctx.fillStyle = dotHalo;
        ctx.beginPath();
        ctx.arc(sx, curY, dotR * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Stage 2: Dot splits into expanding neural network nodes (0.28 -> 1.0)
      var splitT = Math.max(0, Math.min(1, (progress - 0.26) / 0.34));
      if (splitT > 0.01) {
        var easeSplit = 1 - Math.pow(1 - splitT, 2.5);
        var liveNodes = [];

        for (var i = 0; i < nodes.length; i++) {
          var n = nodes[i];
          var driftX = Math.cos(t * n.speed + n.phase) * 7;
          var driftY = Math.sin(t * n.speed + n.phase) * 5;
          liveNodes.push({
            x: sx + (n.ox + driftX) * easeSplit,
            y: sy + (n.oy + driftY) * easeSplit,
            r: n.r
          });
        }

        // Inter-node neural edges
        ctx.lineWidth = 1;
        for (var a = 0; a < liveNodes.length; a++) {
          for (var b = a + 1; b < liveNodes.length; b++) {
            var d = Math.hypot(liveNodes[a].x - liveNodes[b].x, liveNodes[a].y - liveNodes[b].y);
            if (d < 118) {
              var edgeAlpha = (1 - d / 118) * 0.45 * easeSplit;
              ctx.strokeStyle = "rgba(0, 217, 255, " + edgeAlpha.toFixed(3) + ")";
              ctx.beginPath();
              ctx.moveTo(liveNodes[a].x, liveNodes[a].y);
              ctx.lineTo(liveNodes[b].x, liveNodes[b].y);
              ctx.stroke();
            }
          }
        }

        // Glow nodes
        for (var k = 0; k < liveNodes.length; k++) {
          var pt = liveNodes[k];
          ctx.fillStyle = k % 3 === 0 ? "#EAF6FF" : k % 2 === 0 ? "#00D9FF" : "#1677FF";
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.r * (0.55 + 0.45 * easeSplit), 0, Math.PI * 2);
          ctx.fill();
        }

        // Stage 3: Extend glowing tendrils from neural hub into Technical Stack cards (0.45 -> 1.0)
        var extendT = Math.max(0, Math.min(1, (progress - 0.44) / 0.46));
        if (extendT > 0.01 && geometry.cardAnchors.length) {
          var easeExt = 1 - Math.pow(1 - extendT, 2.2);

          for (var c = 0; c < geometry.cardAnchors.length; c++) {
            var anchor = geometry.cardAnchors[c];
            var originNode = liveNodes[c % liveNodes.length];
            var ctrlX = (originNode.x + anchor.x) * 0.5;
            var ctrlY = originNode.y + (anchor.y - originNode.y) * 0.35;

            var curAx = originNode.x + (anchor.x - originNode.x) * easeExt;
            var curAy = originNode.y + (anchor.y - originNode.y) * easeExt;

            var lineGrad = ctx.createLinearGradient(originNode.x, originNode.y, curAx, curAy);
            lineGrad.addColorStop(0, "rgba(0, 217, 255, 0.48)");
            lineGrad.addColorStop(0.6, "rgba(0, 91, 255, 0.34)");
            lineGrad.addColorStop(1, "rgba(0, 217, 255, 0.65)");

            ctx.strokeStyle = lineGrad;
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            ctx.moveTo(originNode.x, originNode.y);
            ctx.quadraticCurveTo(
              originNode.x + (ctrlX - originNode.x) * easeExt,
              originNode.y + (ctrlY - originNode.y) * easeExt,
              curAx,
              curAy
            );
            ctx.stroke();

            // Traveling energy pulse along conduit into card anchor
            var pulsePos = ((t * 0.55 + c * 0.23) % 1) * easeExt;
            var inv = 1 - pulsePos;
            var px =
              inv * inv * originNode.x +
              2 * inv * pulsePos * ctrlX +
              pulsePos * pulsePos * anchor.x;
            var py =
              inv * inv * originNode.y +
              2 * inv * pulsePos * ctrlY +
              pulsePos * pulsePos * anchor.y;

            ctx.fillStyle = "rgba(0, 217, 255, 0.9)";
            ctx.beginPath();
            ctx.arc(px, py, 2.5, 0, Math.PI * 2);
            ctx.fill();

            // Anchor activation node at skill card top
            if (easeExt > 0.72) {
              ctx.fillStyle = "rgba(0, 217, 255, " + ((easeExt - 0.72) * 3.2).toFixed(2) + ")";
              ctx.beginPath();
              ctx.arc(anchor.x, anchor.y, 3.2, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }

      rafId = requestAnimationFrame(drawFrame);
    }

    function ensureLoop() {
      if (!rafId && isVisible) {
        rafId = requestAnimationFrame(drawFrame);
      }
    }

    measureGeometry();
    window.addEventListener("resize", measureGeometry, { passive: true });
    skillsSection.addEventListener("click", function () {
      setTimeout(measureGeometry, 240);
    });

    if ("IntersectionObserver" in window) {
      var obs = new IntersectionObserver(
        function (entries) {
          var anyVisible = false;
          entries.forEach(function (entry) {
            if (entry.isIntersecting) anyVisible = true;
          });
          isVisible = anyVisible;
          skillsSection.classList.toggle("is-bridge-out", !isVisible);
          if (isVisible) {
            measureGeometry();
            ensureLoop();
          } else if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = 0;
          }
        },
        { rootMargin: "140px 0px" }
      );
      obs.observe(bridge);
      obs.observe(skillsSection);
    } else {
      isVisible = true;
      ensureLoop();
    }

    window.addEventListener(
      "pagehide",
      function () {
        if (rafId) cancelAnimationFrame(rafId);
        window.removeEventListener("resize", measureGeometry);
      },
      { once: true }
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initExpToSkillsBridge);
  } else {
    initExpToSkillsBridge();
  }
})();
