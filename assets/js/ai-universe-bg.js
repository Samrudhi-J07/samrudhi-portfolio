/* ==========================================================================
   PERSISTENT FLOATING DIGITAL UNIVERSE & DYNAMIC GRAPH NETWORK SYSTEM
   Strict Rule: Zero opaque background fills; strictly Canvas 2D transparency
   layered above preserved backgrounds and strictly behind foreground content.

   Layers (Multi-Depth + Mouse Parallax):
   1. Slowly Moving Teal / Cyan Aurora Light Waves
   2. Twinkling Stars & Floating Cyan / Teal Depth Particles
   3. Sparse Floating Geometric Rings & Wireframe Cubes
   4. 3–5 Independent Rotating & Drifting Neural Graph Clusters:
      - Distributed across upper, lower, left & right viewport margins
      - Keeps central hero text & portrait unobstructed
      - Dynamic distance-based irregular edges with smooth opacity transitions
      - Tiny hexagonal connection points & highlighted glowing hub nodes
      - Travelling data transmission pulses & sequential node illumination
   5. Restrained Desktop Cursor-Reactive Glow (disabled on touch)
   ========================================================================== */

(function () {
  "use strict";

  if (window.__AI_UNIVERSE_MOUNTED) return;

  var motionMQ = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  var touchMQ = window.matchMedia ? window.matchMedia("(pointer: coarse)") : null;

  var REDUCED_MOTION = Boolean(motionMQ && motionMQ.matches);
  var IS_TOUCH = Boolean(touchMQ && touchMQ.matches);

  function initAIUniverseBackground() {
    if (window.__AI_UNIVERSE_MOUNTED) return;

    var canvas = document.getElementById("otAmbientParticlesCanvas");
    var domCursorGlow = document.getElementById("otCursorGlow");
    var domOuterEnv = document.getElementById("aiOuterEnv");
    if (!canvas) return;

    var ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    window.__AI_UNIVERSE_MOUNTED = true;
    canvas.dataset.aiUniverseMounted = "1";

    var width = 0;
    var height = 0;
    var dpr = 1;
    var rafId = 0;
    var resizeTimer = 0;
    var lastFrameTime = 0;
    var isDestroyed = false;

    var stars = [];
    var particles = [];
    var shapes = [];
    var clusters = [];
    var wireGlobes = [];
    var bgSnippets = [];
    var lightStreaks = [];

    var pointer = {
      x: window.innerWidth * 0.5,
      y: window.innerHeight * 0.4,
      nx: 0,
      ny: 0,
      active: false
    };
    var lerpPointer = {
      x: pointer.x,
      y: pointer.y,
      nx: 0,
      ny: 0
    };

    var STAR_COLORS = [
      "234, 246, 255",
      "75, 255, 241",
      "0, 229, 212",
      "96, 165, 250",
      "56, 189, 248"
    ];

    function getPerfTier() {
      if (window.OT_PERF && typeof window.OT_PERF.getTier === "function") {
        return window.OT_PERF.getTier();
      }
      if (window.innerWidth <= 767 || IS_TOUCH) return "mid";
      return "high";
    }

    function getConfig() {
      var tier = getPerfTier();
      var isMobile = window.innerWidth <= 767;
      if (REDUCED_MOTION) {
        return {
          disabled: true,
          stars: 0,
          particles: 0,
          shapes: 0,
          clusterCount: 0,
          auroras: 0,
          fpsMs: 40
        };
      }
      if (isMobile || tier === "mid" || tier === "low") {
        return {
          disabled: false,
          stars: tier === "low" ? 20 : 28,
          particles: tier === "low" ? 6 : 8,
          shapes: 1,
          clusterCount: 2,
          nodeScale: 0.72,
          auroras: 1,
          fpsMs: tier === "low" ? 38 : 32
        };
      }
      return {
        disabled: false,
        stars: 42,
        particles: 12,
        shapes: 2,
        clusterCount: 2,
        nodeScale: 0.85,
        auroras: 2,
        fpsMs: 30
      };
    }

    var cfg = getConfig();

    /* Build an irregular, slowly rotating & drifting graph cluster */
    function buildCluster(spec, scaleFactor, w, h) {
      var nodeCount = Math.max(5, Math.round(spec.baseNodes * scaleFactor));
      var nodes = [];
      var rx = Math.min(w, h) * spec.rxScale;
      var ry = Math.min(w, h) * spec.ryScale;

      for (var i = 0; i < nodeCount; i++) {
        // Irregular asymmetric radial distribution around cluster origin
        var frac = i / Math.max(1, nodeCount);
        var theta = frac * Math.PI * 2 + (Math.random() - 0.5) * 0.65;
        var rad = (i === 0 ? 0.14 : 0.42 + Math.random() * 0.62);

        var lx = Math.cos(theta) * rx * rad;
        var ly = Math.sin(theta) * ry * rad;

        var isHex = i === 0 || i === 3 || i === 7;
        var isHighlightCandidate = isHex || i % 4 === 2;

        nodes.push({
          lx: lx,
          ly: ly,
          x: spec.cx * w + lx,
          y: spec.cy * h + ly,
          orbitRx: (6 + Math.random() * 11) * spec.depth,
          orbitRy: (6 + Math.random() * 11) * spec.depth,
          freqA: 0.00042 + Math.random() * 0.00058,
          freqB: 0.00038 + Math.random() * 0.00052,
          phaseA: Math.random() * Math.PI * 2,
          phaseB: Math.random() * Math.PI * 2,
          pulseSpeed: 0.0014 + Math.random() * 0.0022,
          pulsePhase: Math.random() * Math.PI * 2,
          r: (isHex ? 3.2 : 1.55 + Math.random() * 1.45) * (0.76 + spec.depth * 0.28),
          baseAlpha: (isHex ? 0.64 : 0.36 + Math.random() * 0.28) * (0.72 + spec.depth * 0.28),
          isHex: isHex,
          isHighlightCandidate: isHighlightCandidate,
          isTeal: i % 3 === 1,
          illumination: isHex ? 0.28 : 0
        });
      }

      return {
        cxNorm: spec.cx,
        cyNorm: spec.cy,
        cx: spec.cx * w,
        cy: spec.cy * h,
        depth: spec.depth,
        parallax: spec.parallax,
        blurred: spec.blurred,
        linkDist: Math.max(82, Math.min(w, h) * spec.linkRatio),
        maxEdgesPerNode: 3,
        angle: spec.initAngle,
        rotSpeed: spec.rotSpeed,
        driftPhase: Math.random() * Math.PI * 2,
        driftSpeed: 0.00024 + Math.random() * 0.00018,
        driftAmpX: 16 * spec.depth,
        driftAmpY: 13 * spec.depth,
        nodes: nodes,
        edgeStates: {}, // smoothed opacity per (i-j) pair
        activeEdges: [],
        pulses: [],
        nextPulseAt: 500 + Math.random() * 1200,
        nextHighlightAt: 1200 + Math.random() * 1800
      };
    }

    var CODE_POOL = [
      { text: "model.fit(X_train, y_train)", tone: "75, 255, 241" },
      { text: "prediction = model.predict(X_test)", tone: "94, 234, 212" },
      { text: "NEURAL_NETWORK.initialize()", tone: "0, 229, 212" },
      { text: "MODEL_ACCURACY = 97.8%", tone: "74, 222, 128" },
      { text: "TRAINING_EPOCH = 150", tone: "96, 165, 250" },
      { text: "df.groupby('category').mean()", tone: "75, 255, 241" },
      { text: "SELECT * FROM dataset;", tone: "74, 222, 128" },
      { text: "data.visualize()", tone: "0, 229, 212" },
      { text: "from sklearn.ensemble import RandomForestClassifier", tone: "94, 234, 212" }
    ];

    function buildWireGlobe(cxNorm, cyNorm, radius, ptCount, depth, parallax) {
      var pts = [];
      var goldenAngle = Math.PI * (3 - Math.sqrt(5));
      for (var i = 0; i < ptCount; i++) {
        var y = 1 - (i / Math.max(1, ptCount - 1)) * 2;
        var rSlice = Math.sqrt(Math.max(0, 1 - y * y));
        var theta = goldenAngle * i;
        pts.push({
          ox: Math.cos(theta) * rSlice * radius,
          oy: y * radius,
          oz: Math.sin(theta) * rSlice * radius
        });
      }
      var links = [];
      for (var a = 0; a < ptCount; a++) {
        for (var b = a + 1; b < ptCount; b++) {
          var dx = pts[a].ox - pts[b].ox;
          var dy = pts[a].oy - pts[b].oy;
          var dz = pts[a].oz - pts[b].oz;
          if (dx * dx + dy * dy + dz * dz < radius * radius * 0.72) {
            links.push([a, b]);
          }
        }
      }
      return {
        cxNorm: cxNorm,
        cyNorm: cyNorm,
        radius: radius,
        pts: pts,
        links: links,
        rotY: Math.random() * Math.PI * 2,
        rotX: 0.28 + Math.random() * 0.22,
        speedY: (cxNorm < 0.5 ? 1 : -1) * 0.0022,
        depth: depth,
        parallax: parallax
      };
    }

    function seedScene() {
      stars = [];
      particles = [];
      shapes = [];
      clusters = [];
      wireGlobes = [];
      bgSnippets = [];
      lightStreaks = [];
      cfg = getConfig();
      if (cfg.disabled || width <= 0 || height <= 0) return;

      var i;
      // 1. Subtle Twinkling stars
      for (i = 0; i < cfg.stars; i++) {
        var starDepth = 0.25 + Math.random() * 0.55;
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.022 * starDepth,
          vy: (-0.008 - Math.random() * 0.014) * starDepth,
          r: 0.5 + Math.random() * 0.75,
          depth: starDepth,
          baseAlpha: 0.09 + Math.random() * 0.16,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.0008 + Math.random() * 0.0014,
          color: STAR_COLORS[i % STAR_COLORS.length]
        });
      }

      // 2. Subtle floating cyan & teal depth particles
      for (i = 0; i < cfg.particles; i++) {
        var pDepth = 0.35 + Math.random() * 0.55;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.14 * pDepth,
          vy: (-0.04 - Math.random() * 0.1) * pDepth,
          r: 0.75 + pDepth * 0.85,
          depth: pDepth,
          alpha: 0.1 + pDepth * 0.14,
          isTeal: i % 3 === 0
        });
      }

      // 3. Minimal sparse geometric accents (strictly outer margins)
      var shapeZones = [
        { x: 0.06, y: 0.62, kind: "ring" },
        { x: 0.94, y: 0.42, kind: "cube" }
      ];
      for (i = 0; i < cfg.shapes; i++) {
        var zone = shapeZones[i % shapeZones.length];
        var sDepth = 0.42 + (i % 2) * 0.2;
        shapes.push({
          kind: zone.kind,
          bx: width * zone.x,
          by: height * zone.y,
          size: (zone.kind === "ring" ? 13 : 10) + (i % 2) * 4,
          depth: sDepth,
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (i % 2 === 0 ? 1 : -1) * 0.0014,
          floatPhase: Math.random() * Math.PI * 2,
          alpha: 0.045 + sDepth * 0.035
        });
      }

      // 4. One Left + One Right Subtle Outer Neural Network Cluster (Central hero 100% clear)
      var clusterSpecs = [
        {
          cx: 0.088, cy: 0.36, rxScale: 0.095, ryScale: 0.105, linkRatio: 0.105,
          depth: 0.82, parallax: 10, blurred: false, baseNodes: 8,
          initAngle: 0.25, rotSpeed: 0.00028
        },
        {
          cx: 0.912, cy: 0.64, rxScale: 0.095, ryScale: 0.105, linkRatio: 0.105,
          depth: 0.86, parallax: 12, blurred: false, baseNodes: 8,
          initAngle: 1.2, rotSpeed: -0.00026
        }
      ];

      for (i = 0; i < cfg.clusterCount; i++) {
        clusters.push(buildCluster(clusterSpecs[i], cfg.nodeScale, width, height));
      }

      // 5. Subtle 3D Neural Wireframe Accents integrated inside the Left & Right Networks (Wide Desktop Only)
      if (width >= 1240) {
        var globeR = Math.min(44, Math.max(32, (width - 980) * 0.12));
        wireGlobes.push(buildWireGlobe(0.088, 0.36, globeR, 22, 0.82, 10));
        wireGlobes.push(buildWireGlobe(0.912, 0.64, globeR, 24, 0.86, 12));
      }

      // 6. Strictly 3 Sparse Low-Opacity Code Snippets in Outer Margins
      var sparseSnippets = [
        { text: "model.fit(X_train, y_train)", left: true, xFrac: 0.015, yFrac: 0.22 },
        { text: "NEURAL_NETWORK.initialize()", left: false, xFrac: 0.855, yFrac: 0.48 },
        { text: "SELECT * FROM dataset;", left: true, xFrac: 0.018, yFrac: 0.66 }
      ];
      if (width >= 1240) {
        for (i = 0; i < sparseSnippets.length; i++) {
          var sp = sparseSnippets[i];
          var shellHalf = Math.min(980, width * 0.72) * 0.5;
          var shellRight = width * 0.5 + shellHalf;
          var gutterLeftMax = Math.max(16, width * 0.5 - shellHalf - 165);
          var zoneX = sp.left
            ? Math.min(gutterLeftMax, width * sp.xFrac)
            : Math.max(shellRight + 14, Math.min(width - 168, width * sp.xFrac));
          bgSnippets.push({
            text: sp.text,
            tone: i === 2 ? "74, 222, 128" : "75, 255, 241",
            x: zoneX,
            y: height * sp.yFrac,
            vy: -0.075 - i * 0.012,
            vx: (sp.left ? 0.012 : -0.012),
            alpha: 0.11 + (i % 2) * 0.025,
            size: 9,
            depth: 0.6,
            phase: i * 1.9
          });
        }
      }

      // 7. 3 Ultra-Soft Slow Teal Light Streaks
      var streakCount = width >= 1180 ? 3 : 2;
      for (i = 0; i < streakCount; i++) {
        lightStreaks.push({
          x: Math.random() * width,
          y: Math.random() * height,
          len: 28 + Math.random() * 34,
          vx: (i % 2 === 0 ? 1 : -1) * (0.14 + Math.random() * 0.14),
          vy: -0.04 - Math.random() * 0.06,
          alpha: 0.055 + Math.random() * 0.04
        });
      }
    }

    function resize() {
      var prevW = width || window.innerWidth;
      var prevH = height || window.innerHeight;
      var tier = getPerfTier();
      dpr = Math.min(window.devicePixelRatio || 1, tier === "high" ? 1.5 : 1);
      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      var nextCfg = getConfig();
      if (stars.length === 0 || nextCfg.stars !== cfg.stars || nextCfg.clusterCount !== cfg.clusterCount) {
        seedScene();
      } else {
        var sx = width / Math.max(1, prevW);
        var sy = height / Math.max(1, prevH);
        var i, j;
        for (i = 0; i < stars.length; i++) { stars[i].x *= sx; stars[i].y *= sy; }
        for (i = 0; i < particles.length; i++) { particles[i].x *= sx; particles[i].y *= sy; }
        for (i = 0; i < shapes.length; i++) { shapes[i].bx *= sx; shapes[i].by *= sy; }
        for (i = 0; i < bgSnippets.length; i++) { bgSnippets[i].x *= sx; bgSnippets[i].y *= sy; }
        for (i = 0; i < lightStreaks.length; i++) { lightStreaks[i].x *= sx; lightStreaks[i].y *= sy; }
        if ((width >= 1240 && wireGlobes.length === 0) || (width < 1240 && wireGlobes.length > 0)) {
          seedScene();
        }
        for (i = 0; i < clusters.length; i++) {
          var cl = clusters[i];
          cl.cx = cl.cxNorm * width;
          cl.cy = cl.cyNorm * height;
          for (j = 0; j < cl.nodes.length; j++) {
            cl.nodes[j].lx *= sx;
            cl.nodes[j].ly *= sy;
          }
        }
      }
    }

    function clearCanvasOnly() {
      ctx.clearRect(0, 0, width || canvas.width, height || canvas.height);
    }

    function drawHexagon(cx, cy, r) {
      ctx.beginPath();
      for (var k = 0; k < 6; k++) {
        var a = (Math.PI / 3) * k - Math.PI / 6;
        var hx = cx + Math.cos(a) * r;
        var hy = cy + Math.sin(a) * r;
        if (k === 0) ctx.moveTo(hx, hy);
        else ctx.lineTo(hx, hy);
      }
      ctx.closePath();
    }

    function drawAuroraWaves(now) {
      if (cfg.auroras <= 0) return;
      for (var wv = 0; wv < cfg.auroras; wv++) {
        var baseY = wv === 0 ? height * 0.25 : height * 0.74;
        var speed = wv === 0 ? 0.00028 : -0.00022;
        var amp = Math.min(54, height * 0.06);

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, baseY);
        var step = Math.max(48, Math.floor(width / 12));
        for (var x = 0; x <= width + step; x += step) {
          var wave =
            Math.sin(x * 0.0024 + now * speed + wv * 1.7) * amp +
            Math.cos(x * 0.0012 - now * speed * 0.7) * (amp * 0.45);
          ctx.lineTo(x, baseY + wave);
        }
        var grad = ctx.createLinearGradient(0, baseY - amp, width, baseY + amp);
        grad.addColorStop(0, "rgba(0, 127, 120, 0)");
        grad.addColorStop(0.28, wv === 0 ? "rgba(0, 229, 212, 0.036)" : "rgba(0, 127, 120, 0.042)");
        grad.addColorStop(0.72, "rgba(75, 255, 241, 0.026)");
        grad.addColorStop(1, "rgba(0, 229, 212, 0)");

        ctx.strokeStyle = grad;
        ctx.lineWidth = wv === 0 ? 52 : 64;
        ctx.lineCap = "round";
        ctx.stroke();
        ctx.restore();
      }
    }

    function drawGeometricShapes(now, dt, pxNorm, pyNorm) {
      for (var i = 0; i < shapes.length; i++) {
        var sh = shapes[i];
        sh.rot += sh.rotSpeed * dt;
        var fx = Math.sin(now * 0.00045 + sh.floatPhase) * 9 * sh.depth;
        var fy = Math.cos(now * 0.00038 + sh.floatPhase) * 11 * sh.depth;
        var x = sh.bx + fx + pxNorm * sh.depth * 14;
        var y = sh.by + fy + pyNorm * sh.depth * 14;

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(sh.rot);
        ctx.strokeStyle = "rgba(0, 229, 212, " + sh.alpha.toFixed(3) + ")";
        ctx.lineWidth = 0.85;

        if (sh.kind === "ring") {
          ctx.beginPath();
          ctx.arc(0, 0, sh.size, 0, Math.PI * 2);
          ctx.stroke();
          ctx.strokeStyle = "rgba(75, 255, 241, " + (sh.alpha * 0.55).toFixed(3) + ")";
          ctx.beginPath();
          ctx.ellipse(0, 0, sh.size * 1.35, sh.size * 0.48, 0.4, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          var r = sh.size;
          var ox = r * 0.38;
          var oy = -r * 0.32;
          ctx.strokeRect(-r * 0.5, -r * 0.5, r, r);
          ctx.strokeRect(-r * 0.5 + ox, -r * 0.5 + oy, r, r);
          ctx.beginPath();
          ctx.moveTo(-r * 0.5, -r * 0.5);
          ctx.lineTo(-r * 0.5 + ox, -r * 0.5 + oy);
          ctx.moveTo(r * 0.5, -r * 0.5);
          ctx.lineTo(r * 0.5 + ox, -r * 0.5 + oy);
          ctx.moveTo(-r * 0.5, r * 0.5);
          ctx.lineTo(-r * 0.5 + ox, r * 0.5 + oy);
          ctx.moveTo(r * 0.5, r * 0.5);
          ctx.lineTo(r * 0.5 + ox, r * 0.5 + oy);
          ctx.stroke();
        }
        ctx.restore();
      }
    }

    function drawWireGlobes(now, dt, pxNorm, pyNorm) {
      if (!wireGlobes.length) return;
      for (var gIdx = 0; gIdx < wireGlobes.length; gIdx++) {
        var g = wireGlobes[gIdx];
        g.rotY += g.speedY * dt;
        var cx = g.cxNorm * width + pxNorm * g.parallax;
        var cy = g.cyNorm * height + pyNorm * g.parallax + Math.sin(now * 0.0007 + gIdx * 2) * 7;

        var cosY = Math.cos(g.rotY);
        var sinY = Math.sin(g.rotY);
        var cosX = Math.cos(g.rotX);
        var sinX = Math.sin(g.rotX);

        var proj = [];
        var i;
        for (i = 0; i < g.pts.length; i++) {
          var p = g.pts[i];
          var x1 = p.ox * cosY - p.oz * sinY;
          var z1 = p.ox * sinY + p.oz * cosY;
          var y2 = p.oy * cosX - z1 * sinX;
          var z2 = p.oy * sinX + z1 * cosX;
          var fov = 260 / Math.max(80, 260 - z2);
          proj.push({
            x: cx + x1 * fov,
            y: cy + y2 * fov,
            z: z2,
            front: (z2 + g.radius) / (g.radius * 2)
          });
        }

        // Soft outer halo (~45% reduced intensity for calm minimal luxury)
        var gHalo = ctx.createRadialGradient(cx, cy, g.radius * 0.1, cx, cy, g.radius * 1.4);
        gHalo.addColorStop(0, "rgba(0, 229, 212, 0.085)");
        gHalo.addColorStop(0.55, "rgba(0, 127, 120, 0.035)");
        gHalo.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = gHalo;
        ctx.beginPath();
        ctx.arc(cx, cy, g.radius * 1.4, 0, Math.PI * 2);
        ctx.fill();

        // Delicate neural wireframe edges
        ctx.lineWidth = 0.68;
        for (i = 0; i < g.links.length; i++) {
          var lk = g.links[i];
          var pa = proj[lk[0]];
          var pb = proj[lk[1]];
          var avgFront = (pa.front + pb.front) * 0.5;
          ctx.strokeStyle = "rgba(75, 255, 241, " + (0.09 + avgFront * 0.2).toFixed(3) + ")";
          ctx.beginPath();
          ctx.moveTo(pa.x, pa.y);
          ctx.lineTo(pb.x, pb.y);
          ctx.stroke();
        }

        // Restrained glowing surface nodes
        for (i = 0; i < proj.length; i++) {
          var nd = proj[i];
          var alpha = 0.18 + nd.front * 0.34;
          ctx.fillStyle = nd.front > 0.6
            ? "rgba(234, 246, 255, " + alpha.toFixed(3) + ")"
            : "rgba(0, 229, 212, " + (alpha * 0.85).toFixed(3) + ")";
          ctx.beginPath();
          ctx.arc(nd.x, nd.y, 1.05 + nd.front * 1.05, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    function drawBackgroundSnippets(now, dt, pxNorm, pyNorm) {
      if (!bgSnippets.length) return;
      ctx.save();
      ctx.textBaseline = "middle";
      for (var i = 0; i < bgSnippets.length; i++) {
        var sn = bgSnippets[i];
        sn.y += sn.vy * dt;
        sn.x += sn.vx * dt;
        if (sn.y < -28) {
          sn.y = height + 24;
        }
        var sx = sn.x + pxNorm * sn.depth * 10;
        var sy = sn.y + pyNorm * sn.depth * 8;
        ctx.font = "400 " + sn.size + "px \"IBM Plex Mono\", monospace";
        ctx.fillStyle = "rgba(" + sn.tone + ", " + sn.alpha.toFixed(3) + ")";
        ctx.fillText(sn.text, sx, sy);
      }
      ctx.restore();
    }

    function drawLightStreaks(dt) {
      if (!lightStreaks.length) return;
      ctx.save();
      ctx.lineCap = "round";
      for (var i = 0; i < lightStreaks.length; i++) {
        var st = lightStreaks[i];
        st.x += st.vx * dt;
        st.y += st.vy * dt;
        if (st.x < -90) st.x = width + 70;
        else if (st.x > width + 90) st.x = -70;
        if (st.y < -90) st.y = height + 70;

        var grad = ctx.createLinearGradient(st.x, st.y, st.x - st.vx * st.len, st.y - st.vy * st.len);
        grad.addColorStop(0, "rgba(75, 255, 241, " + st.alpha.toFixed(3) + ")");
        grad.addColorStop(1, "rgba(0, 229, 212, 0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.15;
        ctx.beginPath();
        ctx.moveTo(st.x, st.y);
        ctx.lineTo(st.x - st.vx * st.len, st.y - st.vy * st.len);
        ctx.stroke();
      }
      ctx.restore();
    }

    function launchPulse(cl) {
      if (!cl.activeEdges.length || cl.pulses.length >= 3) return;
      var pick = cl.activeEdges[Math.floor(Math.random() * cl.activeEdges.length)];
      var forward = Math.random() > 0.5;
      var src = forward ? pick.a : pick.b;
      var dst = forward ? pick.b : pick.a;
      cl.nodes[src].illumination = Math.max(cl.nodes[src].illumination, 0.85);
      cl.pulses.push({
        from: src,
        to: dst,
        t: 0,
        hopsLeft: 1,
        speed: 0.015 + Math.random() * 0.011
      });
    }

    function drawFloatingGraphClusters(now, dt, pxNorm, pyNorm) {
      for (var cIdx = 0; cIdx < clusters.length; cIdx++) {
        var cl = clusters[cIdx];

        // Continuous cluster drift + gentle orbital rotation + depth parallax
        cl.angle += cl.rotSpeed * dt;
        var cosA = Math.cos(cl.angle);
        var sinA = Math.sin(cl.angle);

        var centerX =
          cl.cx +
          Math.sin(now * cl.driftSpeed + cl.driftPhase) * cl.driftAmpX +
          pxNorm * cl.parallax;
        var centerY =
          cl.cy +
          Math.cos(now * cl.driftSpeed * 0.86 + cl.driftPhase) * cl.driftAmpY +
          pyNorm * cl.parallax;

        var nodes = cl.nodes;
        var nCount = nodes.length;

        // 1. Update each node's drifting position around rotating cluster center
        var i, j;
        for (i = 0; i < nCount; i++) {
          var nd = nodes[i];
          var rx = nd.lx + Math.sin(now * nd.freqA + nd.phaseA) * nd.orbitRx;
          var ry = nd.ly + Math.cos(now * nd.freqB + nd.phaseB) * nd.orbitRy;

          nd.x = centerX + rx * cosA - ry * sinA;
          nd.y = centerY + rx * sinA + ry * cosA;

          if (nd.illumination > 0) {
            nd.illumination = Math.max(0, nd.illumination - 0.015 * dt);
          }

          // Subtle cursor proximity ignition (soft, zero jarring filaments)
          if (pointer.active && !IS_TOUCH) {
            var cdx = lerpPointer.x - nd.x;
            var cdy = lerpPointer.y - nd.y;
            var cd2 = cdx * cdx + cdy * cdy;
            if (cd2 < 22500) { // 150px soft cursor radius
              var cDist = Math.sqrt(cd2);
              var cProx = 1 - cDist / 150;
              nd.illumination = Math.max(nd.illumination, cProx * 0.52);
              if (cDist > 18) {
                ctx.strokeStyle = "rgba(75, 255, 241, " + (cProx * 0.09).toFixed(3) + ")";
                ctx.lineWidth = 0.55;
                ctx.beginPath();
                ctx.moveTo(nd.x, nd.y);
                ctx.lineTo(lerpPointer.x, lerpPointer.y);
                ctx.stroke();
              }
            }
          }
        }

        // Occasional highlighted node ignition + travelling edge pulse
        if (now >= cl.nextHighlightAt) {
          var candIdx = Math.floor(Math.random() * nCount);
          if (nodes[candIdx].isHighlightCandidate || Math.random() > 0.45) {
            nodes[candIdx].illumination = 1;
          }
          cl.nextHighlightAt = now + 1300 + Math.random() * 1700;
        }
        if (now >= cl.nextPulseAt) {
          launchPulse(cl);
          cl.nextPulseAt = now + 950 + Math.random() * 1250;
        }

        // 2. Dynamic irregular proximity connections with degree cap & smooth fade transitions
        var deg = [];
        for (i = 0; i < nCount; i++) deg[i] = 0;

        var maxDist = cl.linkDist;
        var maxDistSq = maxDist * maxDist;
        var edgeList = [];

        for (i = 0; i < nCount; i++) {
          for (j = i + 1; j < nCount; j++) {
            var key = i + "-" + j;
            var dx = nodes[j].x - nodes[i].x;
            var dy = nodes[j].y - nodes[i].y;
            var d2 = dx * dx + dy * dy;

            var targetAlpha = 0;
            if (d2 <= maxDistSq && deg[i] < cl.maxEdgesPerNode && deg[j] < cl.maxEdgesPerNode) {
              var prox = 1 - Math.sqrt(d2) / maxDist;
              targetAlpha = Math.min(1, prox * 1.25);
              deg[i]++;
              deg[j]++;
            }

            // Smooth line-opacity transition instead of popping abruptly
            var cur = cl.edgeStates[key] || 0;
            cur += (targetAlpha - cur) * Math.min(0.18, 0.07 * dt);
            if (cur < 0.008) {
              delete cl.edgeStates[key];
              continue;
            }
            cl.edgeStates[key] = cur;

            var baseLineAlpha = (cl.blurred ? 0.08 : 0.16) * cur;
            var illumBoost = Math.max(nodes[i].illumination, nodes[j].illumination) * 0.1;
            var finalAlpha = Math.min(0.26, baseLineAlpha + illumBoost);

            edgeList.push({ a: i, b: j, alpha: finalAlpha, isTeal: (i + j) % 2 === 1 });
          }
        }
        cl.activeEdges = edgeList;

        // 3. Draw delicate graph lines (~40% softer opacity)
        ctx.lineWidth = cl.blurred ? 0.58 : 0.72;
        for (var e = 0; e < edgeList.length; e++) {
          var ed = edgeList[e];
          var na = nodes[ed.a];
          var nb = nodes[ed.b];
          ctx.strokeStyle = ed.isTeal
            ? "rgba(0, 229, 212, " + ed.alpha.toFixed(3) + ")"
            : "rgba(75, 255, 241, " + (ed.alpha * 0.9).toFixed(3) + ")";
          ctx.beginPath();
          ctx.moveTo(na.x, na.y);
          ctx.lineTo(nb.x, nb.y);
          ctx.stroke();
        }

        // 4. Draw glowing data transmission pulses along edges
        for (var p = cl.pulses.length - 1; p >= 0; p--) {
          var sig = cl.pulses[p];
          var nf = nodes[sig.from];
          var nt = nodes[sig.to];
          if (!nf || !nt) {
            cl.pulses.splice(p, 1);
            continue;
          }
          sig.t += sig.speed * dt;
          if (sig.t >= 1) {
            nt.illumination = 1;
            if (sig.hopsLeft > 0 && edgeList.length > 0) {
              var hopCandidates = [];
              for (var k = 0; k < edgeList.length; k++) {
                var ce = edgeList[k];
                if (ce.a === sig.to && ce.b !== sig.from) hopCandidates.push(ce.b);
                else if (ce.b === sig.to && ce.a !== sig.from) hopCandidates.push(ce.a);
              }
              if (hopCandidates.length > 0) {
                sig.from = sig.to;
                sig.to = hopCandidates[Math.floor(Math.random() * hopCandidates.length)];
                sig.t = 0;
                sig.hopsLeft--;
                continue;
              }
            }
            cl.pulses.splice(p, 1);
            continue;
          }

          var px = nf.x + (nt.x - nf.x) * sig.t;
          var py = nf.y + (nt.y - nf.y) * sig.t;
          var pAlpha = Math.sin(sig.t * Math.PI);

          ctx.fillStyle = "rgba(0, 229, 212, " + (pAlpha * 0.34).toFixed(3) + ")";
          ctx.beginPath();
          ctx.arc(px, py, cl.blurred ? 4.8 : 4.2, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "rgba(245, 255, 255, " + (pAlpha * 0.92).toFixed(3) + ")";
          ctx.beginPath();
          ctx.arc(px, py, cl.blurred ? 1.5 : 1.9, 0, Math.PI * 2);
          ctx.fill();
        }

        // 5. Draw subtle glowing nodes (~40% softer brightness)
        for (i = 0; i < nCount; i++) {
          nd = nodes[i];
          var pulse = 0.78 + 0.22 * Math.sin(now * nd.pulseSpeed + nd.pulsePhase);
          var nAlpha = Math.min(0.58, (nd.baseAlpha * 0.62) * pulse + nd.illumination * 0.22);
          var glowRadius = nd.r * (cl.blurred ? 3.2 : 2.3) + nd.illumination * 2.5;

          ctx.fillStyle = nd.isTeal
            ? "rgba(0, 229, 212, " + (nAlpha * 0.15).toFixed(3) + ")"
            : "rgba(75, 255, 241, " + (nAlpha * 0.16).toFixed(3) + ")";
          ctx.beginPath();
          ctx.arc(nd.x, nd.y, glowRadius, 0, Math.PI * 2);
          ctx.fill();

          if (nd.isHex) {
            ctx.strokeStyle = "rgba(75, 255, 241, " + Math.min(0.54, nAlpha).toFixed(3) + ")";
            ctx.lineWidth = 0.85;
            drawHexagon(nd.x, nd.y, nd.r + 1.1);
            ctx.stroke();

            ctx.fillStyle = "rgba(0, 229, 212, " + (nAlpha * 0.68).toFixed(3) + ")";
            drawHexagon(nd.x, nd.y, nd.r * 0.68);
            ctx.fill();
          } else {
            ctx.fillStyle = nd.isTeal
              ? "rgba(0, 229, 212, " + nAlpha.toFixed(3) + ")"
              : "rgba(75, 255, 241, " + nAlpha.toFixed(3) + ")";
            ctx.beginPath();
            ctx.arc(nd.x, nd.y, nd.r * 0.85, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }

    function tick(now) {
      if (isDestroyed) return;
      rafId = requestAnimationFrame(tick);

      cfg = getConfig();
      if (cfg.disabled) {
        clearCanvasOnly();
        return;
      }

      if (document.hidden || document.body.classList.contains("is-tx-active")) {
        return;
      }

      if (lastFrameTime && now - lastFrameTime < cfg.fpsMs) {
        return;
      }
      var dt = lastFrameTime ? Math.min(48, now - lastFrameTime) / 16.67 : 1;
      lastFrameTime = now;

      ctx.clearRect(0, 0, width, height);

      if (!IS_TOUCH) {
        lerpPointer.x += (pointer.x - lerpPointer.x) * 0.12;
        lerpPointer.y += (pointer.y - lerpPointer.y) * 0.12;
        lerpPointer.nx += (pointer.nx - lerpPointer.nx) * 0.08;
        lerpPointer.ny += (pointer.ny - lerpPointer.ny) * 0.08;

        if (domCursorGlow && pointer.active) {
          domCursorGlow.style.transform =
            "translate3d(" + lerpPointer.x.toFixed(1) + "px, " + lerpPointer.y.toFixed(1) + "px, 0)";
        }

        if (domOuterEnv) {
          domOuterEnv.style.setProperty("--ai-px", (lerpPointer.nx * 14).toFixed(1) + "px");
          domOuterEnv.style.setProperty("--ai-py", (lerpPointer.ny * 10).toFixed(1) + "px");
        }

        if (pointer.active) {
          var auraRadius = 175;
          var aura = ctx.createRadialGradient(
            lerpPointer.x,
            lerpPointer.y,
            0,
            lerpPointer.x,
            lerpPointer.y,
            auraRadius
          );
          aura.addColorStop(0, "rgba(0, 229, 212, 0.025)");
          aura.addColorStop(0.45, "rgba(56, 189, 248, 0.01)");
          aura.addColorStop(1, "rgba(0, 0, 0, 0)");
          ctx.fillStyle = aura;
          ctx.beginPath();
          ctx.arc(lerpPointer.x, lerpPointer.y, auraRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Layer 1: Slowly moving aurora light waves & drifting light streaks
      drawAuroraWaves(now);
      drawLightStreaks(dt);

      // Layer 2: Distant twinkling stars + floating sparse outer-margin AI code snippets
      var i;
      drawBackgroundSnippets(now, dt, lerpPointer.nx, lerpPointer.ny);
      for (i = 0; i < stars.length; i++) {
        var s = stars[i];
        s.x += s.vx * dt;
        s.y += s.vy * dt;

        if (s.x < -6) s.x = width + 6;
        else if (s.x > width + 6) s.x = -6;
        if (s.y < -6) s.y = height + 6;
        else if (s.y > height + 6) s.y = -6;

        var twinkle = 0.55 + 0.45 * Math.sin(now * s.twinkleSpeed + s.phase);
        var sxPos = s.x + lerpPointer.nx * s.depth * 6;
        var syPos = s.y + lerpPointer.ny * s.depth * 6;

        ctx.fillStyle = "rgba(" + s.color + ", " + (s.baseAlpha * twinkle).toFixed(3) + ")";
        ctx.beginPath();
        ctx.arc(sxPos, syPos, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Layer 3: Sparse geometric rings & wireframe cubes
      drawGeometricShapes(now, dt, lerpPointer.nx, lerpPointer.ny);

      // Layer 4: 3D Holographic Neural Spheres + Floating Rotating Graph Networks & Pulses
      drawWireGlobes(now, dt, lerpPointer.nx, lerpPointer.ny);
      drawFloatingGraphClusters(now, dt, lerpPointer.nx, lerpPointer.ny);

      // Layer 5: Floating cyan & teal depth particles (subtle pointer reaction)
      for (i = 0; i < particles.length; i++) {
        var pt = particles[i];
        if (pointer.active && !IS_TOUCH) {
          var pdx = pt.x - lerpPointer.x;
          var pdy = pt.y - lerpPointer.y;
          var pd2 = pdx * pdx + pdy * pdy;
          if (pd2 < 14400 && pd2 > 4) { // 120px cursor halo push
            var pd = Math.sqrt(pd2);
            var deflect = (1 - pd / 120) * 0.16 * pt.depth * dt;
            pt.vx += (pdx / pd) * deflect;
            pt.vy += (pdy / pd) * deflect;
          }
        }
        pt.vx *= Math.pow(0.985, dt);
        pt.vy = pt.vy * Math.pow(0.985, dt) - 0.0018 * pt.depth * dt;

        if (Math.abs(pt.vx) < 0.04) pt.vx += (Math.random() - 0.5) * 0.008;
        if (pt.vy > -0.05) pt.vy -= 0.006 * pt.depth;

        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;

        if (pt.x < -12) pt.x = width + 12;
        else if (pt.x > width + 12) pt.x = -12;
        if (pt.y < -12) pt.y = height + 12;
        else if (pt.y > height + 12) pt.y = -12;

        var pxPos = pt.x + lerpPointer.nx * pt.depth * 18;
        var pyPos = pt.y + lerpPointer.ny * pt.depth * 18;

        ctx.fillStyle = pt.isTeal
          ? "rgba(0, 229, 212, " + pt.alpha.toFixed(3) + ")"
          : "rgba(75, 255, 241, " + pt.alpha.toFixed(3) + ")";
        ctx.beginPath();
        ctx.arc(pxPos, pyPos, pt.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function onResize() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 90);
    }

    function onMouseMove(e) {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.nx = e.clientX / Math.max(1, width) - 0.5;
      pointer.ny = e.clientY / Math.max(1, height) - 0.5;
      pointer.active = true;
      if (domCursorGlow) domCursorGlow.classList.add("is-visible");
    }

    function onMouseLeave() {
      pointer.active = false;
      pointer.nx = 0;
      pointer.ny = 0;
      if (domCursorGlow) domCursorGlow.classList.remove("is-visible");
    }

    function onPointerDown(e) {
      if (REDUCED_MOTION) return;
      for (var i = 0; i < particles.length; i++) {
        var pt = particles[i];
        var dx = pt.x - e.clientX;
        var dy = pt.y - e.clientY;
        var d2 = dx * dx + dy * dy;
        if (d2 < 25600 && d2 > 1) {
          var d = Math.sqrt(d2);
          var push = (1 - d / 160) * 1.9 * pt.depth;
          pt.vx += (dx / d) * push;
          pt.vy += (dy / d) * push;
        }
      }
    }

    function onVisibilityChange() {
      if (!document.hidden) {
        lastFrameTime = performance.now();
      }
    }

    function onMotionChange(e) {
      REDUCED_MOTION = Boolean(e && e.matches);
      if (REDUCED_MOTION) {
        clearCanvasOnly();
        if (domCursorGlow) domCursorGlow.classList.remove("is-visible");
      } else {
        resize();
        lastFrameTime = performance.now();
      }
    }

    function destroy() {
      if (isDestroyed) return;
      isDestroyed = true;
      cancelAnimationFrame(rafId);
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      if (!IS_TOUCH) {
        window.removeEventListener("mousemove", onMouseMove);
        document.removeEventListener("mouseleave", onMouseLeave);
      }
      if (motionMQ && typeof motionMQ.removeEventListener === "function") {
        motionMQ.removeEventListener("change", onMotionChange);
      }
      window.removeEventListener("pagehide", destroy);
    }

    resize();
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    if (!IS_TOUCH) {
      window.addEventListener("mousemove", onMouseMove, { passive: true });
      document.addEventListener("mouseleave", onMouseLeave);
    }

    if (motionMQ && typeof motionMQ.addEventListener === "function") {
      motionMQ.addEventListener("change", onMotionChange);
    }

    if (window.OT_PERF && typeof window.OT_PERF.onChange === "function") {
      window.OT_PERF.onChange(function () {
        resize();
      });
    }

    window.addEventListener("pagehide", destroy);

    if (!REDUCED_MOTION) {
      rafId = requestAnimationFrame(tick);
    } else {
      clearCanvasOnly();
    }
  }

  window.initAIUniverseBackground = initAIUniverseBackground;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAIUniverseBackground, { once: true });
  } else {
    initAIUniverseBackground();
  }
})();
