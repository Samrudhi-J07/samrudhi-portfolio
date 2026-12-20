/* ==========================================================================
   OCEAN TEAL / BLACK / CYAN PORTFOLIO INTERACTIONS
   Samrudhi Jadhav — AI & Data Science Engineer
   ========================================================================== */

(function () {
  "use strict";

  var REDUCED_MOTION = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var IS_TOUCH = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;

  function detectPerfTier() {
    if (REDUCED_MOTION) return "low";
    var cores = navigator.hardwareConcurrency || 8;
    var mem = navigator.deviceMemory || 8;
    if ((IS_TOUCH && window.innerWidth <= 767) || cores <= 2 || mem <= 2) {
      return "low";
    }
    if (window.innerWidth <= 1024 || cores <= 6 || mem <= 4 || IS_TOUCH) {
      return "mid";
    }
    return "high";
  }

  var PERF_TIER = detectPerfTier();
  document.documentElement.setAttribute("data-perf-tier", PERF_TIER);

  var PERF_LISTENERS = [];
  window.OT_PERF = {
    getTier: function () {
      return PERF_TIER;
    },
    setTier: function (nextTier) {
      if (nextTier !== "low" && nextTier !== "mid" && nextTier !== "high") return;
      if (PERF_TIER === nextTier) return;
      PERF_TIER = nextTier;
      document.documentElement.setAttribute("data-perf-tier", PERF_TIER);
      PERF_LISTENERS.forEach(function (fn) {
        try {
          fn(PERF_TIER);
        } catch (e) {}
      });
    },
    onChange: function (fn) {
      if (typeof fn === "function") PERF_LISTENERS.push(fn);
    }
  };

  /* ------------------------------------------------------------------------
     0. LIGHTWEIGHT PRELOADER & OFFCANVAS MENU (NO JQUERY / LEGACY BLOAT)
     ------------------------------------------------------------------------ */
  function initPreloaderAndOffcanvas() {
    var preloader = document.querySelector(".preloader");
    if (preloader) {
      function dismissPreloader() {
        if (typeof gsap !== "undefined" && !REDUCED_MOTION) {
          gsap.to(".preloader-heading .load-text, .preloader-heading .cont", {
            y: -40,
            opacity: 0,
            duration: 0.25,
            ease: "power2.out"
          });
          gsap.to(preloader, {
            y: "-115%",
            opacity: 0,
            duration: 0.42,
            delay: 0.12,
            ease: "power3.inOut",
            onComplete: function () {
              preloader.style.display = "none";
              preloader.style.zIndex = "-1";
            }
          });
        } else {
          preloader.style.display = "none";
          preloader.style.zIndex = "-1";
        }
      }
      setTimeout(dismissPreloader, REDUCED_MOTION ? 0 : 120);
    }

    var offcanvas = document.querySelector(".tw-offcanvas-2-area");
    var openBtns = document.querySelectorAll(".tw-offcanvas-open-btn");
    var closeBtns = document.querySelectorAll(".tw-offcanvas-2-close-btn");
    if (offcanvas) {
      function openMobileMenu() {
        offcanvas.classList.add("opened");
        document.documentElement.classList.add("is-menu-open");
        document.body.classList.add("is-menu-open");
        var words = offcanvas.querySelectorAll(".tw-text-hover-effect-word");
        words.forEach(function (w) {
          w.classList.add("animated-text");
        });
      }

      function closeMobileMenu() {
        offcanvas.classList.remove("opened");
        document.documentElement.classList.remove("is-menu-open");
        document.body.classList.remove("is-menu-open");
        var words = offcanvas.querySelectorAll(".tw-text-hover-effect-word");
        words.forEach(function (w) {
          w.classList.remove("animated-text");
        });
      }

      openBtns.forEach(function (btn) {
        btn.addEventListener("click", openMobileMenu);
      });
      closeBtns.forEach(function (btn) {
        btn.addEventListener("click", closeMobileMenu);
      });
      offcanvas.querySelectorAll(".tw-main-menu-mobile a, .tw-main-menu-mobile [data-open-cv]").forEach(function (item) {
        item.addEventListener("click", function () {
          closeMobileMenu();
        });
      });
      offcanvas.addEventListener("click", function (e) {
        if (e.target === offcanvas) closeMobileMenu();
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && offcanvas.classList.contains("opened")) {
          closeMobileMenu();
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     VERIFIED CASE STUDIES DATA (Resume & VaaniFlow Verified Only)
     ------------------------------------------------------------------------ */
  var CASE_STUDIES = {
    vaaniflow: {
      category: "Featured Flagship · 2026",
      title: "VaaniFlow AI",
      subtitle: "Multilingual Voice-First AI Conversation & Citations Platform",
      image: "assets/images/thumbs/portfolio-three-thumb1.jpg",
      summary:
        "Architected a full-stack voice-first multilingual AI workspace supporting English, Hindi, Marathi, and Hinglish/Minglish code-switched speech. Engineered an interactive Three.js 3D VoiceOrb, full-duplex Edge-TTS audio playback with instant barge-in interruption, and live grounded web citations via Tavily and DuckDuckGo.",
      highlights: [
        "Groq Whisper STT + Gemini LLM orchestration with streaming SSE responses",
        "Voice-reactive 3D Three.js VoiceOrb visualizing listening, thinking, and speaking states",
        "Razorpay INR subscription & billing integration with usage-limit enforcement",
        "66/66 backend pytest and 8/8 frontend Vitest suite verified passing"
      ],
      metrics: [
        { value: "4", label: "Languages + Mixed" },
        { value: "74/74", label: "Automated Tests" },
        { value: "3D Orb", label: "Three.js Voice UI" }
      ],
      stack: ["React", "TypeScript", "Three.js", "FastAPI", "Python", "Groq Whisper", "Gemini LLM", "Edge-TTS", "Razorpay"],
      liveUrl: "https://vaani-flow-ai.vercel.app",
      githubUrl: "https://github.com/Samrudhi-J07/VaaniFlow-AI"
    },
    intelliinsight: {
      category: "Generative AI & RAG · 2026",
      title: "IntelliInsight AI Platform",
      subtitle: "Intelligent Document Analysis & Enterprise Knowledge Assistant",
      image: "assets/images/thumbs/portfolio-three-thumb2.jpg",
      summary:
        "Designed an end-to-end Retrieval-Augmented Generation (RAG) platform enabling semantic indexing, multi-document querying, and grounded answer synthesis with contextual document citations.",
      highlights: [
        "Document chunking, vector embeddings, and semantic retrieval pipeline",
        "FastAPI async backend backed by PostgreSQL relational metadata store",
        "Structured prompt guardrails reducing hallucinations on technical queries"
      ],
      metrics: [
        { value: "RAG", label: "Pipeline Architecture" },
        { value: "FastAPI", label: "Async REST API" },
        { value: "PostgreSQL", label: "Persistent Store" }
      ],
      stack: ["React", "FastAPI", "Python", "PostgreSQL", "RAG", "LLMs"],
      liveUrl: "",
      githubUrl: "https://github.com/Samrudhi-J07/intelliinsight-ai"
    },
    aicalling: {
      category: "Real-Time Voice AI · 2026",
      title: "AI Calling Platform",
      subtitle: "Low-Latency Conversational Voice Agent Architecture",
      image: "assets/images/thumbs/portfolio-three-thumb3.jpg",
      summary:
        "Built a real-time conversational telephony agent pipeline uniting LiveKit WebRTC streaming, Deepgram speech recognition, Groq inference, and RAG-backed domain knowledge.",
      highlights: [
        "Real-time WebRTC audio transport via LiveKit rooms",
        "Streaming Deepgram STT paired with ultra-fast Groq LLM inference",
        "RAG context injection for dynamic factual responses during live calls"
      ],
      metrics: [
        { value: "WebRTC", label: "LiveKit Stream" },
        { value: "STT+LLM", label: "Deepgram & Groq" },
        { value: "RAG", label: "Domain Memory" }
      ],
      stack: ["Python", "FastAPI", "LiveKit", "Groq", "Deepgram", "RAG"],
      liveUrl: "",
      githubUrl: "https://github.com/Samrudhi-J07"
    },
    blinkit: {
      category: "Business Intelligence · 2025",
      title: "Blinkit Sales Analysis",
      subtitle: "Interactive Quick-Commerce Revenue & Outlet KPI Dashboard",
      image: "assets/images/thumbs/portfolio-two-thumb1.jpg",
      summary:
        "Engineered an executive Power BI analytics suite dissecting quick-commerce outlet performance, fat-content product segmentation, item-type sales share, and year-over-year outlet growth.",
      highlights: [
        "Custom DAX measures for Total Sales, Average Rating, Item Count, and outlet tier benchmarks",
        "Interactive cross-filtering across outlet size, location tier, and product category",
        "Cleaned and modeled multi-attribute retail CSV datasets in Power Query & Excel"
      ],
      metrics: [
        { value: "Power BI", label: "Interactive Views" },
        { value: "DAX", label: "Dynamic KPIs" },
        { value: "100%", label: "Drill-Down Ready" }
      ],
      stack: ["Power BI", "DAX", "Power Query", "Excel", "Data Modeling"],
      liveUrl: "",
      githubUrl: "https://github.com/Samrudhi-J07"
    },
    uber: {
      category: "Mobility Analytics · 2025",
      title: "Uber Trip Analysis",
      subtitle: "Ride Demand, Peak-Hour & Fleet Utilization Intelligence",
      image: "assets/images/thumbs/portfolio-two-thumb2.jpg",
      summary:
        "Constructed a visual mobility dashboard uncovering temporal booking demand spikes, vehicle-category revenue distributions, and location-based fulfillment bottlenecks.",
      highlights: [
        "Hourly, daily, and monthly trip demand heatmaps and trend curves",
        "Vehicle-type comparison across total bookings, trip distance, and fare revenue",
        "Dynamic slicers enabling rapid operational drill-downs for fleet planning"
      ],
      metrics: [
        { value: "BI", label: "Demand Forecasting" },
        { value: "DAX", label: "Time Intelligence" },
        { value: "KPI", label: "Fleet Utilization" }
      ],
      stack: ["Power BI", "DAX", "Excel", "Data Visualization"],
      liveUrl: "",
      githubUrl: "https://github.com/Samrudhi-J07"
    },
    braintumor: {
      category: "Computer Vision & Deep Learning · 2025",
      title: "Brain Tumor Detection",
      subtitle: "CNN-Powered MRI Diagnostic Image Classification",
      image: "assets/images/thumbs/portfolio-three-thumb4.jpg",
      summary:
        "Developed a Convolutional Neural Network classifier trained on brain MRI scans to assist automated tumor screening, integrating OpenCV preprocessing and Keras/TensorFlow evaluation.",
      highlights: [
        "OpenCV skull-cropping, intensity normalization, and data augmentation pipeline",
        "Deep CNN architecture trained and validated with confusion matrix and ROC diagnostics",
        "Modular inference script built for clinical screening exploration"
      ],
      metrics: [
        { value: "CNN", label: "Vision Backbone" },
        { value: "OpenCV", label: "MRI Preprocessing" },
        { value: "Keras", label: "TensorFlow Stack" }
      ],
      stack: ["Python", "TensorFlow", "Keras", "OpenCV", "NumPy"],
      liveUrl: "",
      githubUrl: "https://github.com/Samrudhi-J07/Brain-Tumor-Detection-in-MRI-Images-using-CNN-with-Optimization-Algorithm-Comparison"
    },
    securecrud: {
      category: "Full-Stack Security · 2025",
      title: "Secure CRUD Application",
      subtitle: "Authenticated Record Management with SQLite Persistence",
      image: "assets/images/thumbs/portfolio-two-thumb3.jpg",
      summary:
        "Created a structured data-management web app featuring parameterized SQLite queries, input sanitization, session-aware authentication, and clean record lifecycle operations.",
      highlights: [
        "Parameterized SQL queries preventing SQL injection vulnerabilities",
        "Role-gated Create, Read, Update, and Delete workflows with validation",
        "Rapid, lightweight Streamlit UI backed by local SQLite persistence"
      ],
      metrics: [
        { value: "CRUD", label: "Full Lifecycle" },
        { value: "SQLite", label: "Relational Engine" },
        { value: "Safe", label: "Input Validation" }
      ],
      stack: ["Python", "Streamlit", "SQLite", "Input Sanitization"],
      liveUrl: "",
      githubUrl: "https://github.com/Samrudhi-J07"
    }
  };

  /* ------------------------------------------------------------------------
     TOAST NOTIFICATION HELPER
     ------------------------------------------------------------------------ */
  function showToast(message) {
    var container = document.getElementById("toast-container");
    if (!container) return;
    var toast = document.createElement("div");
    toast.className = "ot-toast";
    toast.innerHTML = '<i class="ph-bold ph-check-circle"></i><span></span>';
    toast.querySelector("span").textContent = message;
    container.appendChild(toast);
    setTimeout(function () {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "opacity 0.25s ease, transform 0.25s ease";
      setTimeout(function () {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 280);
    }, 3000);
  }

  /* ------------------------------------------------------------------------
     1. VOLUMETRIC WEBGL TEAL INK SMOKE SHADER + 2D FALLBACK
     ------------------------------------------------------------------------ */
  function initWebGLSmoke() {
    var canvas = document.getElementById("webglSmokeCanvas");
    if (!canvas) return;

    var targetMouse = { x: 0.5, y: 0.5 };
    var currentMouse = { x: 0.5, y: 0.5 };

    if (!IS_TOUCH && !REDUCED_MOTION) {
      window.addEventListener(
        "mousemove",
        function (e) {
          targetMouse.x = e.clientX / Math.max(1, window.innerWidth);
          targetMouse.y = 1.0 - e.clientY / Math.max(1, window.innerHeight);
        },
        { passive: true }
      );
    }

    var gl = null;
    try {
      gl =
        canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" }) ||
        canvas.getContext("experimental-webgl", { alpha: false, antialias: false });
    } catch (err) {
      gl = null;
    }

    if (!gl) {
      init2DSmokeFallback(canvas, targetMouse, currentMouse);
      return;
    }

    var vertSrc = [
      "attribute vec2 a_pos;",
      "void main() {",
      "  gl_Position = vec4(a_pos, 0.0, 1.0);",
      "}"
    ].join("\n");

    var fragSrc = [
      "precision mediump float;",
      "uniform vec2 u_res;",
      "uniform float u_time;",
      "uniform vec2 u_mouse;",
      "uniform float u_scroll;",
      "uniform vec3 u_ripple;",
      "",
      "float hash(vec2 p) {",
      "  p = fract(p * vec2(123.34, 456.21));",
      "  p += dot(p, p + 45.32);",
      "  return fract(p.x * p.y);",
      "}",
      "",
      "float noise(vec2 p) {",
      "  vec2 i = floor(p);",
      "  vec2 f = fract(p);",
      "  vec2 u = f * f * (3.0 - 2.0 * f);",
      "  float a = hash(i);",
      "  float b = hash(i + vec2(1.0, 0.0));",
      "  float c = hash(i + vec2(0.0, 1.0));",
      "  float d = hash(i + vec2(1.0, 1.0));",
      "  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);",
      "}",
      "",
      "float fbm(vec2 p) {",
      "  float v = 0.0;",
      "  float a = 0.52;",
      "  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);",
      "  for (int i = 0; i < 5; i++) {",
      "    v += a * noise(p);",
      "    p = rot * p * 2.04 + vec2(1.7, 9.2);",
      "    a *= 0.5;",
      "  }",
      "  return v;",
      "}",
      "",
      "void main() {",
      "  vec2 uv = gl_FragCoord.xy / u_res.xy;",
      "  float aspect = u_res.x / max(1.0, u_res.y);",
      "  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5 + u_scroll * 0.28);",
      "  vec2 mOffset = (u_mouse - 0.5) * 0.16;",
      "  float t = u_time * 0.18;",
      "",
      "  // Interactive expanding click ripple in shader coordinates",
      "  float rippleWave = 0.0;",
      "  if (u_ripple.z > 0.0 && u_ripple.z < 1.8) {",
      "    float d = length((uv - u_ripple.xy) * vec2(aspect, 1.0));",
      "    float ring = smoothstep(0.08, 0.0, abs(d - u_ripple.z * 0.55));",
      "    rippleWave = ring * (1.0 - u_ripple.z / 1.8);",
      "    p += normalize(uv - u_ripple.xy + 0.0001) * rippleWave * 0.04;",
      "  }",
      "",
      "  // Domain warping for volumetric underwater ink folds",
      "  vec2 q = vec2(",
      "    fbm(p * 1.45 + vec2(0.0, t * 0.45) + mOffset),",
      "    fbm(p * 1.45 + vec2(5.2, 1.3 - t * 0.35))",
      "  );",
      "  vec2 r = vec2(",
      "    fbm(p * 2.1 + 1.85 * q + vec2(1.7, 9.2) + 0.15 * t),",
      "    fbm(p * 2.1 + 1.85 * q + vec2(8.3, 2.8) - 0.12 * t)",
      "  );",
      "  float f = fbm(p * 2.25 + 2.1 * r);",
      "",
      "  // Spatial masks: left ink curtain + bottom curl + subtle right aura",
      "  float leftMask = smoothstep(0.68, 0.02, uv.x + q.x * 0.14);",
      "  float bottomMask = smoothstep(0.58, 0.0, uv.y + r.y * 0.15) * smoothstep(0.85, 0.12, uv.x);",
      "  float rightMask = smoothstep(0.55, 1.0, uv.x) * smoothstep(0.85, 0.15, uv.y) * 0.38;",
      "  float plumeMask = clamp(leftMask * 0.95 + bottomMask * 0.95 + rightMask, 0.0, 1.25);",
      "",
      "  // Sculpt ink folds with sharp organic contrast",
      "  float ink = smoothstep(0.28, 0.86, f) * plumeMask;",
      "  float fold = pow(clamp(dot(q, r) * 1.15, 0.0, 1.0), 1.6) * plumeMask;",
      "  float highlight = smoothstep(0.60, 0.94, f + fold * 0.28) * plumeMask;",
      "",
      "  vec3 bg = vec3(0.008, 0.012, 0.014);",
      "  vec3 deepTeal = vec3(0.0, 0.38, 0.36);",
      "  vec3 midTeal = vec3(0.0, 0.74, 0.69);",
      "  vec3 brightCyan = vec3(0.29, 1.0, 0.94);",
      "",
      "  vec3 col = bg;",
      "  col = mix(col, deepTeal, ink * 0.9);",
      "  col = mix(col, midTeal, clamp(fold * 1.15, 0.0, 1.0) * 0.75);",
      "  col += brightCyan * (highlight * 0.25 + rippleWave * 0.32);",
      "",
      "  // Keep center presentation region quiet and legible",
      "  float centerCalm = smoothstep(0.15, 0.55, length((uv - vec2(0.52, 0.52)) * vec2(1.1, 1.25)));",
      "  col = mix(bg + deepTeal * 0.05, col, mix(0.45, 1.0, centerCalm));",
      "",
      "  // Subtle bioluminescent specks in outer smoke",
      "  vec2 grid = uv * vec2(26.0 * aspect, 26.0) + vec2(t * 0.4, -t * 0.6);",
      "  vec2 gid = floor(grid);",
      "  vec2 gf = fract(grid) - 0.5;",
      "  float rnd = hash(gid);",
      "  float particle = step(0.955, rnd) * smoothstep(0.22, 0.02, length(gf));",
      "  col += brightCyan * particle * plumeMask * 0.42;",
      "",
      "  gl_FragColor = vec4(col, 1.0);",
      "}"
    ].join("\n");

    function compile(type, src) {
      var s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        return null;
      }
      return s;
    }

    var vs = compile(gl.VERTEX_SHADER, vertSrc);
    var fs = compile(gl.FRAGMENT_SHADER, fragSrc);
    if (!vs || !fs) {
      init2DSmokeFallback(canvas, targetMouse, currentMouse);
      return;
    }

    var prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      init2DSmokeFallback(canvas, targetMouse, currentMouse);
      return;
    }

    gl.useProgram(prog);

    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);

    var posLoc = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    var uRes = gl.getUniformLocation(prog, "u_res");
    var uTime = gl.getUniformLocation(prog, "u_time");
    var uMouse = gl.getUniformLocation(prog, "u_mouse");
    var uScroll = gl.getUniformLocation(prog, "u_scroll");
    var uRipple = gl.getUniformLocation(prog, "u_ripple");

    var ripple = { x: 0.5, y: 0.5, age: 9.0 };
    var currentScroll = 0;

    if (!REDUCED_MOTION) {
      window.addEventListener("pointerdown", function (e) {
        ripple.x = e.clientX / Math.max(1, window.innerWidth);
        ripple.y = 1.0 - e.clientY / Math.max(1, window.innerHeight);
        ripple.age = 0.01;
      });
    }

    function resize() {
      var scale = PERF_TIER === "high" ? 0.65 : PERF_TIER === "mid" ? 0.5 : 0.35;
      canvas.width = Math.max(1, Math.floor(window.innerWidth * scale));
      canvas.height = Math.max(1, Math.floor(window.innerHeight * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
    }

    resize();
    window.addEventListener("resize", resize);

    var startTime = performance.now();
    var lastFrame = startTime;
    var lastDraw = 0;
    var slowStreak = 0;

    function drawStaticSmoke(tVal) {
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, tVal);
      gl.uniform2f(uMouse, 0.5, 0.5);
      if (uScroll) gl.uniform1f(uScroll, 0);
      if (uRipple) gl.uniform3f(uRipple, 0.5, 0.5, 9.0);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }

    function render(now) {
      if (REDUCED_MOTION || PERF_TIER === "low") {
        return;
      }

      if (document.hidden || document.body.classList.contains("is-tx-active")) {
        lastDraw = now;
        requestAnimationFrame(render);
        return;
      }

      var minInterval = PERF_TIER === "mid" ? 42 : 33; // ~24-30fps soft fluid motion
      if (now - lastDraw < minInterval) {
        requestAnimationFrame(render);
        return;
      }

      var frameDelta = lastDraw > 0 ? now - lastDraw : minInterval;
      lastDraw = now;

      // Runtime adaptive FPS watchdog: downshift to static glow if hardware struggles
      if (frameDelta > 75 && now - startTime > 1200) {
        slowStreak++;
        if (slowStreak >= 6) {
          window.OT_PERF.setTier("low");
          drawStaticSmoke((now - startTime) * 0.001);
          return;
        }
      } else {
        slowStreak = Math.max(0, slowStreak - 1);
      }

      var dt = Math.min(0.05, (now - lastFrame) * 0.001);
      lastFrame = now;

      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.05;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.05;

      var docH = document.documentElement.scrollHeight - window.innerHeight;
      var targetScroll = docH > 0 ? window.scrollY / docH : 0;
      currentScroll += (targetScroll - currentScroll) * 0.08;

      if (ripple.age < 2.2) ripple.age += dt;

      var elapsed = (now - startTime) * 0.001;
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uMouse, currentMouse.x, currentMouse.y);
      if (uScroll) gl.uniform1f(uScroll, currentScroll);
      if (uRipple) gl.uniform3f(uRipple, ripple.x, ripple.y, ripple.age);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      requestAnimationFrame(render);
    }

    if (REDUCED_MOTION || PERF_TIER === "low") {
      drawStaticSmoke(2.4);
    } else {
      requestAnimationFrame(render);
    }
  }

  function init2DSmokeFallback(canvas, targetMouse, currentMouse) {
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    function resize() {
      canvas.width = Math.max(1, Math.floor(window.innerWidth * 0.6));
      canvas.height = Math.max(1, Math.floor(window.innerHeight * 0.6));
    }
    resize();
    window.addEventListener("resize", resize);

    function drawStatic() {
      var w = canvas.width;
      var h = canvas.height;
      ctx.fillStyle = "#020303";
      ctx.fillRect(0, 0, w, h);
      var plumes = [
        { x: w * 0.08, y: h * 0.35, r: Math.max(w, h) * 0.42, c: "rgba(0, 229, 212, 0.22)" },
        { x: w * 0.22, y: h * 0.88, r: Math.max(w, h) * 0.45, c: "rgba(0, 127, 120, 0.30)" },
        { x: w * 0.92, y: h * 0.62, r: Math.max(w, h) * 0.32, c: "rgba(75, 255, 241, 0.11)" }
      ];
      for (var i = 0; i < plumes.length; i++) {
        var p = plumes[i];
        var grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        grad.addColorStop(0, p.c);
        grad.addColorStop(1, "rgba(2, 3, 3, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }
    }

    drawStatic();
  }

  /* ------------------------------------------------------------------------
     1B. LIVING PARTICLE CONSTELLATION BACKDROP, CLICK RIPPLES & CURSOR GLOW
     ------------------------------------------------------------------------ */
  function initAmbientParticlesAndGlow() {
    if (typeof window.initAIUniverseBackground === "function") {
      window.initAIUniverseBackground();
      return;
    }

    var pCanvas = document.getElementById("otAmbientParticlesCanvas");
    var glow = document.getElementById("otCursorGlow");
    if (!pCanvas || REDUCED_MOTION || PERF_TIER === "low") return;

    var ctx = pCanvas.getContext("2d");
    if (!ctx) return;

    var count = PERF_TIER === "mid" ? 12 : 22;
    var nodes = [];
    var pointer = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.4, active: false };
    var glowLerp = { x: pointer.x, y: pointer.y };
    var lastTick = 0;

    function resize() {
      pCanvas.width = window.innerWidth;
      pCanvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    for (var i = 0; i < count; i++) {
      var depth = 0.35 + Math.random() * 0.65;
      nodes.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.32 * depth,
        vy: (-0.12 - Math.random() * 0.22) * depth,
        r: 1.0 + depth * 1.4,
        depth: depth,
        alpha: 0.16 + depth * 0.3
      });
    }

    if (!IS_TOUCH) {
      window.addEventListener(
        "mousemove",
        function (e) {
          pointer.x = e.clientX;
          pointer.y = e.clientY;
          pointer.active = true;
          if (glow) glow.classList.add("is-visible");
        },
        { passive: true }
      );

      document.addEventListener("mouseleave", function () {
        pointer.active = false;
        if (glow) glow.classList.remove("is-visible");
      });
    }

    window.addEventListener("pointerdown", function (e) {
      for (var i = 0; i < nodes.length; i++) {
        var nd = nodes[i];
        var dx = nd.x - e.clientX;
        var dy = nd.y - e.clientY;
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 160 && dist > 1) {
          var force = (1 - dist / 160) * 3.2 * nd.depth;
          nd.vx += (dx / dist) * force;
          nd.vy += (dy / dist) * force;
        }
      }
    });

    function tick(now) {
      if (PERF_TIER === "low") {
        ctx.clearRect(0, 0, pCanvas.width, pCanvas.height);
        return;
      }

      if (!document.hidden && !document.body.classList.contains("is-tx-active") && now - lastTick >= 33) {
        lastTick = now;
        var w = pCanvas.width;
        var h = pCanvas.height;
        ctx.clearRect(0, 0, w, h);

        glowLerp.x += (pointer.x - glowLerp.x) * 0.14;
        glowLerp.y += (pointer.y - glowLerp.y) * 0.14;

        if (glow && pointer.active && !IS_TOUCH) {
          glow.style.transform =
            "translate3d(" + glowLerp.x.toFixed(1) + "px, " + glowLerp.y.toFixed(1) + "px, 0)";
        }

        for (var i = 0; i < nodes.length; i++) {
          var a = nodes[i];
          a.vx *= 0.985;
          a.vy = a.vy * 0.985 - 0.002 * a.depth;

          a.x += a.vx;
          a.y += a.vy;

          if (a.x < -12) a.x = w + 12;
          if (a.x > w + 12) a.x = -12;
          if (a.y < -12) a.y = h + 12;
          if (a.y > h + 12) a.y = -12;

          ctx.fillStyle = "rgba(75, 255, 241, " + a.alpha.toFixed(2) + ")";
          ctx.beginPath();
          ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------------------
     2. CONTINUOUS LIVING 3D PROFILE CARD, FRAME PARALLAX & MAGNETIC BUTTONS
     ------------------------------------------------------------------------ */
  function initParallaxAndTilt() {
    // Removed full-document #otFrameShell mousemove transform to eliminate page-wide composite lag.
    // Continuous living 3D motion + cursor tilt for hero profile card (viewport-gated)
    var flipper = document.getElementById("heroBadgeFlipper");
    var stageEl = document.getElementById("otProfileStage");
    var bioStatus = document.getElementById("otBioStatus");
    var bioStatusText = document.getElementById("otBioStatusText");
    var isStageVisible = true;

    if (flipper) {
      flipper.addEventListener("click", function () {
        flipper.classList.toggle("is-flipped");
      });
      flipper.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          flipper.classList.toggle("is-flipped");
        }
      });

      // Viewport observer pauses nonessential CSS & visual scanning animations off-screen
      if ("IntersectionObserver" in window && stageEl) {
        var stageObs = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              isStageVisible = entry.isIntersecting;
              stageEl.classList.toggle("is-offscreen", !isStageVisible);
            });
          },
          { rootMargin: "100px 0px" }
        );
        stageObs.observe(stageEl);
      }

      // Periodic Visual Scanning Readout (visual design effect only, 9s cycle aligned with beam)
      if (!REDUCED_MOTION && bioStatus && bioStatusText) {
        var bioTimers = [];
        var bioInterval = 0;

        function clearBioTimers() {
          bioTimers.forEach(function (id) {
            clearTimeout(id);
          });
          bioTimers = [];
        }

        function runBioPulse() {
          if (!isStageVisible || document.hidden) return;
          clearBioTimers();
          bioStatusText.textContent = "SCANNING PROFILE...";
          bioStatus.classList.remove("is-verified");
          bioStatus.classList.add("is-scanning");

          bioTimers.push(
            setTimeout(function () {
              bioStatusText.textContent = "IDENTITY VERIFIED";
              bioStatus.classList.remove("is-scanning");
              bioStatus.classList.add("is-verified");
            }, 3400)
          );

          bioTimers.push(
            setTimeout(function () {
              bioStatus.classList.remove("is-scanning", "is-verified");
            }, 6400)
          );
        }

        bioTimers.push(setTimeout(runBioPulse, 650));
        bioInterval = setInterval(runBioPulse, 9000);
        window.addEventListener(
          "pagehide",
          function () {
            clearBioTimers();
            clearInterval(bioInterval);
          },
          { once: true }
        );
      }

      if (!REDUCED_MOTION && !IS_TOUCH && PERF_TIER !== "low") {
        var hoverState = { over: false, rx: 0, ry: 0, tx: 0, ty: 0, s: 1 };
        var cur = { rx: 0, ry: 0, tx: 0, ty: 0, s: 1 };
        var cardRaf = false;

        function ensureCardSpring() {
          if (!cardRaf) {
            cardRaf = true;
            requestAnimationFrame(tickProfileCard);
          }
        }

        flipper.addEventListener("mouseenter", function () {
          hoverState.over = true;
          hoverState.s = 1.015;
          flipper.classList.add("is-hovered");
          ensureCardSpring();
        });

        flipper.addEventListener("mousemove", function (e) {
          var rect = flipper.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          var x = (e.clientX - rect.left) / rect.width;
          var y = (e.clientY - rect.top) / rect.height;
          // Subtle 2-4 deg tilt and 3-5px cursor displacement
          hoverState.rx = (0.5 - y) * 6.4;
          hoverState.ry = (x - 0.5) * 7.2;
          hoverState.tx = (x - 0.5) * 8;
          hoverState.ty = (y - 0.5) * 6;
          flipper.style.setProperty("--glare-x", (x * 100).toFixed(1) + "%");
          flipper.style.setProperty("--glare-y", (y * 100).toFixed(1) + "%");

          // Brighten nearest HUD corner bracket & apply subtle outer label parallax
          var nearCorner = (y < 0.5 ? "t" : "b") + (x < 0.5 ? "l" : "r");
          flipper.setAttribute("data-near-corner", nearCorner);
          if (stageEl) {
            stageEl.style.setProperty("--holo-px", ((x - 0.5) * -8).toFixed(1) + "px");
            stageEl.style.setProperty("--holo-py", ((y - 0.5) * -6).toFixed(1) + "px");
          }
          ensureCardSpring();
        });

        flipper.addEventListener("mouseleave", function () {
          hoverState.over = false;
          hoverState.rx = 0;
          hoverState.ry = 0;
          hoverState.tx = 0;
          hoverState.ty = 0;
          hoverState.s = 1;
          flipper.classList.remove("is-hovered");
          flipper.removeAttribute("data-near-corner");
          if (stageEl) {
            stageEl.style.setProperty("--holo-px", "0px");
            stageEl.style.setProperty("--holo-py", "0px");
          }
          ensureCardSpring();
        });

        function tickProfileCard() {
          if (document.hidden || PERF_TIER === "low") {
            cardRaf = false;
            return;
          }
          if (!document.body.classList.contains("is-tx-active")) {
            cur.rx += (hoverState.rx - cur.rx) * 0.12;
            cur.ry += (hoverState.ry - cur.ry) * 0.12;
            cur.tx += (hoverState.tx - cur.tx) * 0.12;
            cur.ty += (hoverState.ty - cur.ty) * 0.12;
            cur.s += (hoverState.s - cur.s) * 0.12;

            flipper.style.transform =
              "perspective(1000px) translate3d(" +
              cur.tx.toFixed(2) +
              "px, " +
              cur.ty.toFixed(2) +
              "px, 0px) rotateX(" +
              cur.rx.toFixed(2) +
              "deg) rotateY(" +
              cur.ry.toFixed(2) +
              "deg) scale(" +
              cur.s.toFixed(4) +
              ")";
          }

          var settled =
            !hoverState.over &&
            Math.abs(cur.rx) < 0.02 &&
            Math.abs(cur.ry) < 0.02 &&
            Math.abs(cur.tx) < 0.02 &&
            Math.abs(cur.ty) < 0.02 &&
            Math.abs(cur.s - 1) < 0.0005;

          if (settled) {
            flipper.style.transform = "";
            cardRaf = false;
            return;
          }
          requestAnimationFrame(tickProfileCard);
        }
      }
    }

    // Magnetic CTA buttons (.ot-magnetic) on capable desktop only
    if (!IS_TOUCH && !REDUCED_MOTION && PERF_TIER !== "low") {
      document.querySelectorAll(".ot-magnetic").forEach(function (btn) {
        btn.addEventListener("mousemove", function (e) {
          var rect = btn.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          var dx = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
          var dy = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
          btn.style.transform = "translate3d(" + dx.toFixed(1) + "px, " + dy.toFixed(1) + "px, 0)";
        });
        btn.addEventListener("mouseleave", function () {
          btn.style.transform = "";
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     2B. DYNAMIC PROFESSIONAL ROLE ROTATOR + 3D DOMAIN VISUALIZER
     ------------------------------------------------------------------------ */
  function initHeroRoleRotator() {
    var dock = document.getElementById("otRoleDock");
    var titleEl = document.getElementById("otRoleTitle");
    var counterEl = document.getElementById("otRoleCounter");
    var stateEl = document.getElementById("otRoleState");
    var dotsEl = document.getElementById("otRoleDots");
    var prevBtn = document.getElementById("otRolePrev");
    var nextBtn = document.getElementById("otRoleNext");
    var cycleFill = document.getElementById("otRoleCycleFill");
    var holoStage = document.getElementById("otRoleHoloStage");

    if (!dock || !titleEl) return;

    var ROLES = [
      { title: "AI Engineer", accent: "#00D9FF", accent2: "#005BFF", viz: "ai" },
      { title: "Data Scientist", accent: "#38BDF8", accent2: "#005BFF", viz: "datasci" },
      { title: "Data Analyst", accent: "#00D9FF", accent2: "#1677FF", viz: "analyst" },
      { title: "Machine Learning Engineer", accent: "#00E5D4", accent2: "#005BFF", viz: "ml" },
      { title: "Deep Learning Engineer", accent: "#818CF8", accent2: "#005BFF", viz: "dl" },
      { title: "Generative AI Engineer", accent: "#00D9FF", accent2: "#6366F1", viz: "genai" },
      { title: "Neural Network Engineer", accent: "#38BDF8", accent2: "#3825A8", viz: "nn" },
      { title: "NLP Engineer", accent: "#34D399", accent2: "#005BFF", viz: "nlp" },
      { title: "Computer Vision Engineer", accent: "#60A5FA", accent2: "#00D9FF", viz: "cv" },
      { title: "LLM Engineer", accent: "#22D3EE", accent2: "#005BFF", viz: "llm" },
      { title: "Data Engineer", accent: "#2DD4BF", accent2: "#1677FF", viz: "dataeng" },
      { title: "MLOps Engineer", accent: "#00D9FF", accent2: "#005BFF", viz: "mlops" },
      { title: "Business Intelligence Analyst", accent: "#38BDF8", accent2: "#005BFF", viz: "bi" }
    ];

    var ROLE_SVGS = {
      ai: '<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="22" stroke="#005BFF" stroke-width="1.4" class="rv-dash"/><circle cx="32" cy="32" r="9" fill="rgba(0,217,255,0.18)" stroke="#00D9FF" stroke-width="1.8" class="rv-pulse"/><g class="rv-spin"><circle cx="32" cy="10" r="2.6" fill="#EAF6FF"/><circle cx="54" cy="32" r="2.6" fill="#00D9FF"/><circle cx="32" cy="54" r="2.6" fill="#005BFF"/><circle cx="10" cy="32" r="2.6" fill="#00D9FF"/></g><path d="M23 32h18M32 23v18" stroke="#EAF6FF" stroke-width="1.3" opacity="0.7"/></svg>',
      datasci: '<svg viewBox="0 0 64 64" fill="none"><path d="M10 50H54M10 14V50" stroke="#005BFF" stroke-width="1.5" stroke-linecap="round"/><path d="M14 42L24 31L35 35L49 18" stroke="#00D9FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="rv-dash"/><circle cx="24" cy="31" r="3" fill="#EAF6FF" class="rv-pulse"/><circle cx="35" cy="35" r="3" fill="#00D9FF" class="rv-pulse"/><circle cx="49" cy="18" r="3.4" fill="#00D9FF" class="rv-pulse"/></svg>',
      analyst: '<svg viewBox="0 0 64 64" fill="none"><path d="M10 52H54" stroke="#005BFF" stroke-width="1.6" stroke-linecap="round"/><rect x="14" y="34" width="6" height="16" rx="2" fill="#005BFF" class="rv-bar-1"/><rect x="24" y="24" width="6" height="26" rx="2" fill="#1677FF" class="rv-bar-2"/><rect x="34" y="29" width="6" height="21" rx="2" fill="#00D9FF" class="rv-bar-3"/><rect x="44" y="16" width="6" height="34" rx="2" fill="#EAF6FF" class="rv-bar-4"/></svg>',
      ml: '<svg viewBox="0 0 64 64" fill="none"><path d="M14 20L32 14L50 24L32 34L14 44L32 50L50 40" stroke="#005BFF" stroke-width="1.5" class="rv-dash"/><path d="M14 20L32 34L50 24M14 44L32 14M32 50L50 24" stroke="#00D9FF" stroke-width="1.2" opacity="0.75"/><circle cx="14" cy="20" r="3.2" fill="#00D9FF"/><circle cx="14" cy="44" r="3.2" fill="#005BFF"/><circle cx="32" cy="14" r="3.5" fill="#EAF6FF" class="rv-pulse"/><circle cx="32" cy="34" r="3.8" fill="#00D9FF" class="rv-pulse"/><circle cx="32" cy="50" r="3.2" fill="#005BFF"/><circle cx="50" cy="24" r="3.2" fill="#EAF6FF"/><circle cx="50" cy="40" r="3.2" fill="#00D9FF"/></svg>',
      dl: '<svg viewBox="0 0 64 64" fill="none"><path d="M14 16L32 14L50 20M14 32L32 32L50 32M14 48L32 50L50 44M14 16L32 32L50 44M14 48L32 32L50 20" stroke="#005BFF" stroke-width="1.3" class="rv-dash"/><circle cx="14" cy="16" r="3" fill="#00D9FF"/><circle cx="14" cy="32" r="3" fill="#00D9FF"/><circle cx="14" cy="48" r="3" fill="#00D9FF"/><circle cx="32" cy="14" r="3.2" fill="#EAF6FF" class="rv-pulse"/><circle cx="32" cy="32" r="3.6" fill="#00D9FF" class="rv-pulse"/><circle cx="32" cy="50" r="3.2" fill="#EAF6FF" class="rv-pulse"/><circle cx="50" cy="20" r="3" fill="#005BFF"/><circle cx="50" cy="32" r="3" fill="#00D9FF"/><circle cx="50" cy="44" r="3" fill="#005BFF"/></svg>',
      genai: '<svg viewBox="0 0 64 64" fill="none"><path d="M32 11L36.5 27.5L53 32L36.5 36.5L32 53L27.5 36.5L11 32L27.5 27.5Z" fill="rgba(0,217,255,0.2)" stroke="#00D9FF" stroke-width="1.7" class="rv-pulse"/><g class="rv-spin"><circle cx="16" cy="16" r="2.4" fill="#EAF6FF"/><circle cx="49" cy="17" r="2.2" fill="#00D9FF"/><circle cx="48" cy="48" r="2.6" fill="#005BFF"/><circle cx="15" cy="47" r="2.1" fill="#00D9FF"/></g></svg>',
      nn: '<svg viewBox="0 0 64 64" fill="none"><polygon points="32,10 51,21 51,43 32,54 13,43 13,21" stroke="#005BFF" stroke-width="1.5" class="rv-dash"/><path d="M32 10V54M13 21L51 43M51 21L13 43" stroke="#00D9FF" stroke-width="1.2" opacity="0.72"/><circle cx="32" cy="32" r="4.2" fill="#EAF6FF" class="rv-pulse"/><circle cx="32" cy="10" r="2.6" fill="#00D9FF"/><circle cx="51" cy="21" r="2.6" fill="#00D9FF"/><circle cx="51" cy="43" r="2.6" fill="#005BFF"/><circle cx="32" cy="54" r="2.6" fill="#00D9FF"/><circle cx="13" cy="43" r="2.6" fill="#005BFF"/><circle cx="13" cy="21" r="2.6" fill="#00D9FF"/></svg>',
      nlp: '<svg viewBox="0 0 64 64" fill="none"><rect x="10" y="14" width="28" height="10" rx="4" stroke="#00D9FF" stroke-width="1.5"/><rect x="26" y="28" width="28" height="10" rx="4" stroke="#005BFF" stroke-width="1.5"/><rect x="12" y="42" width="24" height="10" rx="4" stroke="#00D9FF" stroke-width="1.5"/><path d="M16 19H30M32 33H46M18 47H28" stroke="#EAF6FF" stroke-width="1.6" stroke-linecap="round" class="rv-pulse"/><path d="M38 19C46 19 46 33 54 33" stroke="#00D9FF" stroke-width="1.2" class="rv-dash"/></svg>',
      cv: '<svg viewBox="0 0 64 64" fill="none"><path d="M14 22V14H22M42 14H50V22M50 42V50H42M22 50H14V42" stroke="#00D9FF" stroke-width="2" stroke-linecap="round"/><path d="M14 32C19 23 25 19 32 19C39 19 45 23 50 32C45 41 39 45 32 45C25 45 19 41 14 32Z" stroke="#005BFF" stroke-width="1.6"/><circle cx="32" cy="32" r="5.5" fill="rgba(0,217,255,0.22)" stroke="#00D9FF" stroke-width="1.8" class="rv-pulse"/><line x1="16" y1="32" x2="48" y2="32" stroke="#EAF6FF" stroke-width="1.4" class="rv-scan"/></svg>',
      llm: '<svg viewBox="0 0 64 64" fill="none"><rect x="11" y="14" width="12" height="12" rx="3" fill="rgba(0,217,255,0.16)" stroke="#00D9FF" stroke-width="1.5"/><rect x="26" y="14" width="12" height="12" rx="3" fill="rgba(0,91,255,0.2)" stroke="#005BFF" stroke-width="1.5"/><rect x="41" y="14" width="12" height="12" rx="3" fill="rgba(0,217,255,0.16)" stroke="#00D9FF" stroke-width="1.5"/><rect x="18" y="38" width="12" height="12" rx="3" fill="rgba(0,91,255,0.2)" stroke="#005BFF" stroke-width="1.5"/><rect x="34" y="38" width="12" height="12" rx="3" fill="rgba(0,217,255,0.24)" stroke="#EAF6FF" stroke-width="1.6" class="rv-pulse"/><path d="M17 26L24 38M32 26L24 38M32 26L40 38M47 26L40 38" stroke="#00D9FF" stroke-width="1.3" class="rv-dash"/></svg>',
      dataeng: '<svg viewBox="0 0 64 64" fill="none"><rect x="10" y="25" width="11" height="14" rx="3" stroke="#00D9FF" stroke-width="1.6"/><rect x="26.5" y="14" width="11" height="14" rx="3" stroke="#005BFF" stroke-width="1.6"/><rect x="26.5" y="36" width="11" height="14" rx="3" stroke="#005BFF" stroke-width="1.6"/><rect x="43" y="25" width="11" height="14" rx="3" stroke="#00D9FF" stroke-width="1.6" class="rv-pulse"/><path d="M21 32H26.5M21 28L26.5 21M21 36L26.5 43M37.5 21L43 29M37.5 43L43 35" stroke="#EAF6FF" stroke-width="1.4" class="rv-dash"/></svg>',
      mlops: '<svg viewBox="0 0 64 64" fill="none"><g class="rv-spin"><circle cx="32" cy="32" r="18" stroke="#005BFF" stroke-width="2" stroke-dasharray="7 5"/><circle cx="32" cy="14" r="3" fill="#00D9FF"/><circle cx="50" cy="32" r="3" fill="#EAF6FF"/><circle cx="32" cy="50" r="3" fill="#00D9FF"/><circle cx="14" cy="32" r="3" fill="#005BFF"/></g><path d="M26 32L30 36L39 27" stroke="#00D9FF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="rv-pulse"/></svg>',
      bi: '<svg viewBox="0 0 64 64" fill="none"><circle cx="24" cy="36" r="13" stroke="#005BFF" stroke-width="2"/><path d="M24 23V36H37" stroke="#00D9FF" stroke-width="2" stroke-linecap="round"/><path d="M36 22L43 16L48 20L54 13" stroke="#EAF6FF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="rv-dash"/><circle cx="54" cy="13" r="2.6" fill="#00D9FF" class="rv-pulse"/></svg>'
    };

    var CYCLE_MS = 3000;
    var currentIndex = 0;
    var intervalId = null;
    var transitionTimerId = null;
    var dotButtons = [];
    var isPaused = false;

    // Build interactive indicator pills
    if (dotsEl) {
      dotsEl.innerHTML = "";
      ROLES.forEach(function (role, idx) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "ot-role-dot" + (idx === 0 ? " is-active" : "");
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", idx === 0 ? "true" : "false");
        btn.setAttribute("aria-label", role.title);
        btn.title = role.title;
        btn.addEventListener("click", function () {
          setRole(idx, true, true);
        });
        dotsEl.appendChild(btn);
        dotButtons.push(btn);
      });
    }

    function restartCycleBar() {
      if (!cycleFill) return;
      cycleFill.style.transition = "none";
      cycleFill.style.transform = "scaleX(0)";
      if (REDUCED_MOTION) {
        cycleFill.style.transform = "scaleX(1)";
        return;
      }
      // Force layout reflow so next 2.5s linear sweep runs cleanly
      void cycleFill.offsetWidth;
      cycleFill.style.transition = "transform " + CYCLE_MS + "ms linear";
      cycleFill.style.transform = "scaleX(1)";
    }

    function swapHoloVisual(vizKey) {
      if (!holoStage) return;
      var svgMarkup = ROLE_SVGS[vizKey] || ROLE_SVGS.ai;

      var prevLayers = holoStage.querySelectorAll(".ot-role-viz");
      prevLayers.forEach(function (el) {
        el.classList.remove("is-active");
        el.classList.add("is-exiting");
        setTimeout(function () {
          if (el.parentNode) el.parentNode.removeChild(el);
        }, 360);
      });

      var nextLayer = document.createElement("div");
      nextLayer.className = "ot-role-viz";
      nextLayer.innerHTML = svgMarkup;
      holoStage.appendChild(nextLayer);

      if (REDUCED_MOTION) {
        nextLayer.classList.add("is-active");
      } else {
        requestAnimationFrame(function () {
          nextLayer.classList.add("is-active");
        });
      }
    }

    function animateRoleTransition(roleTitle, animateOut) {
      clearTimeout(transitionTimerId);

      function renderIncoming() {
        titleEl.textContent = roleTitle;
        if (REDUCED_MOTION || typeof gsap === "undefined") {
          titleEl.style.opacity = "1";
          return;
        }
        gsap.killTweensOf(titleEl);
        gsap.fromTo(
          titleEl,
          { opacity: 0, y: 12, filter: "blur(3px)" },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.36,
            ease: "power2.out",
            clearProps: "transform,filter"
          }
        );
      }

      if (animateOut && !REDUCED_MOTION && typeof gsap !== "undefined") {
        gsap.killTweensOf(titleEl);
        gsap.to(titleEl, {
          opacity: 0,
          y: -10,
          filter: "blur(3px)",
          duration: 0.18,
          ease: "power2.in",
          onComplete: renderIncoming
        });
        return;
      }

      renderIncoming();
    }

    function setRole(idx, animateOut, restartLoop) {
      currentIndex = ((idx % ROLES.length) + ROLES.length) % ROLES.length;
      var role = ROLES[currentIndex];

      dock.style.setProperty("--role-accent", role.accent);
      dock.style.setProperty("--role-accent-2", role.accent2);

      var numStr = (currentIndex + 1 < 10 ? "0" : "") + (currentIndex + 1);
      if (counterEl) counterEl.textContent = numStr + " / " + ROLES.length;

      dotButtons.forEach(function (dot, dIdx) {
        var active = dIdx === currentIndex;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-selected", active ? "true" : "false");
      });

      swapHoloVisual(role.viz);
      animateRoleTransition(role.title, animateOut);
      restartCycleBar();

      if (restartLoop) {
        startAutoLoop();
      }
    }

    function updateStateBadge() {
      if (!stateEl) return;
      var labelSpan = stateEl.querySelector("span:last-child");
      if (labelSpan) labelSpan.textContent = isPaused ? "PAUSED" : "CYCLING";
    }

    function startAutoLoop() {
      clearInterval(intervalId);
      if (REDUCED_MOTION) return;
      intervalId = setInterval(function () {
        if (!document.hidden && !isPaused) {
          setRole(currentIndex + 1, true, false);
        }
      }, CYCLE_MS);
    }

    dock.addEventListener("mouseenter", function () {
      isPaused = true;
      updateStateBadge();
    });
    dock.addEventListener("mouseleave", function () {
      isPaused = false;
      updateStateBadge();
      restartCycleBar();
    });

    window.addEventListener("pagehide", function () {
      clearInterval(intervalId);
      clearTimeout(transitionTimerId);
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        setRole(currentIndex - 1, true, true);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        setRole(currentIndex + 1, true, true);
      });
    }

    dock.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setRole(currentIndex - 1, true, true);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setRole(currentIndex + 1, true, true);
      }
    });

    // Boot continuous 3s auto-rotation immediately on load
    setRole(0, false, true);
  }

  /* ------------------------------------------------------------------------
     3. CINEMATIC 3D SPATIAL PROJECT GALLERY (Coverflow Stack + Spatial Arc)
     ------------------------------------------------------------------------ */
  function init3DProjectGallery() {
    var stage = document.getElementById("otGalleryStage");
    var viewport = document.getElementById("otGalleryViewport");
    var deck = document.getElementById("otGalleryDeck");
    var dotsEl = document.getElementById("otGalleryDots");
    var spotlightBg = document.getElementById("otGallerySpotlight");
    var particleCanvas = document.getElementById("otProjectParticles");
    var prevBtn = document.getElementById("otGalleryPrev");
    var nextBtn = document.getElementById("otGalleryNext");
    var orbitToggleBtn = document.getElementById("otOrbitToggle");
    var modeBtns = document.querySelectorAll("[data-gallery-mode]");

    var spotTag = document.getElementById("otSpotTag");
    var spotTitle = document.getElementById("otSpotTitle");
    var spotDesc = document.getElementById("otSpotDesc");
    var spotStack = document.getElementById("otSpotStack");
    var spotInspectBtn = document.getElementById("otSpotInspectBtn");
    var spotLiveBtn = document.getElementById("otSpotLiveBtn");
    var spotGithubBtn = document.getElementById("otSpotGithubBtn");

    if (!stage || !viewport || !deck) return;

    var PROJECT_KEYS = [
      "vaaniflow",
      "intelliinsight",
      "aicalling",
      "blinkit",
      "uber",
      "braintumor",
      "securecrud"
    ];

    var ACCENT_GLOWS = {
      vaaniflow: "rgba(0, 229, 212, 0.28)",
      intelliinsight: "rgba(56, 246, 232, 0.25)",
      aicalling: "rgba(0, 184, 196, 0.26)",
      blinkit: "rgba(45, 226, 184, 0.24)",
      uber: "rgba(75, 255, 241, 0.24)",
      braintumor: "rgba(14, 165, 160, 0.28)",
      securecrud: "rgba(32, 211, 194, 0.24)"
    };

    var N = PROJECT_KEYS.length;
    var mode = "coverflow"; // "coverflow" | "arc"
    var currentPos = 0;
    var targetPos = 0;
    var vel = 0;
    var activeIdx = 0;
    var isDragging = false;
    var dragStartX = 0;
    var dragStartTarget = 0;
    var dragDist = 0;
    var isHoveringStage = false;
    var autoOrbit = !REDUCED_MOTION;
    var lastCoverStep = performance.now();

    var pointerTarget = { x: 0, y: 0, over: false };
    var pointerLerp = { x: 0, y: 0 };

    function mod(n, m) {
      return ((n % m) + m) % m;
    }

    function shortestOffset(diff, count) {
      var wrapped = mod(diff, count);
      if (wrapped > count / 2) wrapped -= count;
      return wrapped;
    }

    // Build Cards + Pagination Dots once from single CASE_STUDIES source
    var cards = [];
    var dots = [];
    deck.innerHTML = "";
    if (dotsEl) dotsEl.innerHTML = "";

    PROJECT_KEYS.forEach(function (key, idx) {
      var item = CASE_STUDIES[key];
      if (!item) return;

      var numStr = (idx + 1 < 10 ? "0" : "") + (idx + 1);
      var card = document.createElement("article");
      card.className = "ot-3d-card";
      card.setAttribute("data-card-index", String(idx));
      card.setAttribute("data-float-variant", ["a", "b", "c"][idx % 3]);
      card.style.setProperty("--float-dur", (4.5 + (idx % 4) * 0.55).toFixed(2) + "s");
      card.style.setProperty("--float-delay", (-0.65 - idx * 0.95).toFixed(2) + "s");
      card.setAttribute("data-cursor", idx === 0 ? "VIEW PROJECT" : "FOCUS");
      card.setAttribute("aria-label", item.title);

      var chipsHtml = item.stack
        .slice(0, 3)
        .map(function (t) {
          return '<span class="ot-card-chip">' + t + "</span>";
        })
        .join("");

      card.innerHTML =
        '<div class="ot-card-floor-glow" aria-hidden="true"></div>' +
        '<div class="ot-3d-card-float">' +
        '  <div class="ot-3d-card-content">' +
        '    <div class="ot-card-media">' +
        '      <img src="' + item.image + '" alt="' + item.title + ' preview" loading="lazy" decoding="async" draggable="false" />' +
        "    </div>" +
        '    <div class="ot-card-scrim"></div>' +
        '    <div class="ot-3d-card-glare" aria-hidden="true"></div>' +
        '    <div class="ot-card-active-shimmer" aria-hidden="true"></div>' +
        '    <div class="ot-card-top-bar">' +
        '      <span class="ot-card-num">' + numStr + "</span>" +
        '      <span class="ot-card-cat-pill">' + item.category + "</span>" +
        "    </div>" +
        '    <div class="ot-card-body">' +
        '      <h3 class="ot-card-title">' + item.title + "</h3>" +
        '      <p class="ot-card-snippet">' + item.subtitle + "</p>" +
        '      <div class="ot-card-chips">' + chipsHtml + "</div>" +
        "    </div>" +
        "  </div>" +
        "</div>";

      card.addEventListener("click", function () {
        if (dragDist > 8) return;
        var nearest = mod(Math.round(targetPos), N);
        if (idx === nearest) {
          if (spotInspectBtn) spotInspectBtn.click();
        } else {
          goToIndex(idx);
        }
      });

      deck.appendChild(card);
      cards.push(card);

      if (dotsEl) {
        var dot = document.createElement("button");
        dot.type = "button";
        dot.className = "ot-dot-btn" + (idx === 0 ? " is-active" : "");
        dot.setAttribute("aria-label", "Focus " + item.title);
        dot.addEventListener("click", function () {
          goToIndex(idx);
        });
        dotsEl.appendChild(dot);
        dots.push(dot);
      }
    });

    // Particle Trail System on #otProjectParticles
    var pCtx = particleCanvas ? particleCanvas.getContext("2d") : null;
    var particles = [];

    function resizeParticleCanvas() {
      if (!particleCanvas || !pCtx) return;
      particleCanvas.width = stage.clientWidth || 800;
      particleCanvas.height = stage.clientHeight || 480;
    }
    resizeParticleCanvas();
    window.addEventListener("resize", resizeParticleCanvas);

    // Seed gentle ambient ocean dust particles
    for (var s = 0; s < 18; s++) {
      particles.push({
        x: Math.random() * (stage.clientWidth || 800),
        y: Math.random() * (stage.clientHeight || 460),
        vx: (Math.random() - 0.5) * 0.25,
        vy: -0.15 - Math.random() * 0.3,
        r: 1 + Math.random() * 1.8,
        alpha: 0.2 + Math.random() * 0.35,
        life: -1 // persistent ambient
      });
    }

    function emitTransitionBurst(dir) {
      if (REDUCED_MOTION || !particleCanvas) return;
      var cx = particleCanvas.width * 0.5;
      var cy = particleCanvas.height * 0.48;
      for (var k = 0; k < 14; k++) {
        particles.push({
          x: cx + (Math.random() - 0.5) * 140,
          y: cy + (Math.random() - 0.5) * 180,
          vx: dir * (1.2 + Math.random() * 2.4) + (Math.random() - 0.5) * 0.8,
          vy: (Math.random() - 0.5) * 1.4,
          r: 1.5 + Math.random() * 2.2,
          alpha: 0.85,
          life: 1.0
        });
      }
      if (particles.length > 64) {
        particles = particles.slice(particles.length - 64);
      }
    }

    function tickParticles() {
      if (!pCtx || !particleCanvas || REDUCED_MOTION) return;
      var w = particleCanvas.width;
      var h = particleCanvas.height;
      pCtx.clearRect(0, 0, w, h);

      for (var i = particles.length - 1; i >= 0; i--) {
        var pt = particles[i];
        pt.x += pt.vx;
        pt.y += pt.vy;

        if (pt.life === -1) {
          if (pt.y < -10) pt.y = h + 10;
          if (pt.x < -10) pt.x = w + 10;
          if (pt.x > w + 10) pt.x = -10;
          pCtx.fillStyle = "rgba(75, 255, 241, " + pt.alpha.toFixed(2) + ")";
          pCtx.beginPath();
          pCtx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
          pCtx.fill();
        } else {
          pt.life -= 0.028;
          pt.vx *= 0.96;
          pt.vy *= 0.96;
          if (pt.life <= 0) {
            particles.splice(i, 1);
            continue;
          }
          pCtx.fillStyle = "rgba(0, 229, 212, " + (pt.alpha * pt.life).toFixed(2) + ")";
          pCtx.beginPath();
          pCtx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
          pCtx.fill();
        }
      }
    }

    function updateSpotlight(index, animateText) {
      var key = PROJECT_KEYS[index];
      var data = CASE_STUDIES[key];
      if (!data) return;

      var numStr = (index + 1 < 10 ? "0" : "") + (index + 1);
      var totalStr = (N < 10 ? "0" : "") + N;

      if (spotlightBg) {
        spotlightBg.style.setProperty("--gallery-accent", ACCENT_GLOWS[key] || "rgba(0, 229, 212, 0.25)");
      }

      if (spotTag) spotTag.textContent = "PROJECT " + numStr + " / " + totalStr + " · " + data.category.toUpperCase();
      if (spotTitle) spotTitle.textContent = data.title;
      if (spotDesc) spotDesc.textContent = data.summary;

      if (spotStack) {
        spotStack.innerHTML = "";
        data.stack.forEach(function (tech) {
          var chip = document.createElement("span");
          chip.className = "ot-project-tech";
          chip.textContent = tech;
          spotStack.appendChild(chip);
        });
      }

      if (spotInspectBtn) {
        spotInspectBtn.setAttribute("data-project-id", key);
      }

      if (spotLiveBtn) {
        if (data.liveUrl) {
          spotLiveBtn.href = data.liveUrl;
          spotLiveBtn.style.display = "inline-flex";
        } else {
          spotLiveBtn.style.display = "none";
        }
      }

      if (spotGithubBtn) {
        spotGithubBtn.href = data.githubUrl || "https://github.com/Samrudhi-J07";
      }

      dots.forEach(function (d, dIdx) {
        d.classList.toggle("is-active", dIdx === index);
      });

      cards.forEach(function (c, cIdx) {
        var isCenter = cIdx === index;
        c.classList.toggle("is-center", isCenter);
        c.setAttribute("data-cursor", isCenter ? "OPEN CASE STUDY" : "FOCUS");
      });

      if (animateText && !REDUCED_MOTION && typeof gsap !== "undefined") {
        if (spotTitle) {
          gsap.fromTo(spotTitle, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.42, ease: "power3.out" });
        }
        if (spotDesc) {
          gsap.fromTo(spotDesc, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.45, delay: 0.06, ease: "power2.out" });
        }
        if (spotStack) {
          gsap.fromTo(spotStack, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4, delay: 0.12, ease: "power2.out" });
        }
      }
    }

    function goToIndex(idx) {
      var currentRounded = mod(Math.round(targetPos), N);
      var delta = shortestOffset(idx - currentRounded, N);
      if (delta === 0) delta = shortestOffset(idx - mod(targetPos, N), N);
      targetPos += delta;
      emitTransitionBurst(delta >= 0 ? -1 : 1);
      lastCoverStep = performance.now();
    }

    function stepGallery(dir) {
      targetPos = Math.round(targetPos) + dir;
      emitTransitionBurst(dir > 0 ? -1 : 1);
      lastCoverStep = performance.now();
    }

    // Arrows
    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        stepGallery(-1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        stepGallery(1);
      });
    }

    // Mode Switcher (Coverflow Stack vs Spatial Orbit Arc)
    modeBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var nextMode = btn.getAttribute("data-gallery-mode");
        if (!nextMode || nextMode === mode) return;
        mode = nextMode;
        modeBtns.forEach(function (b) {
          var active = b.getAttribute("data-gallery-mode") === mode;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
        // Enable gentle auto-orbit automatically when switching into Spatial Orbit Arc
        if (mode === "arc" && !autoOrbit && !REDUCED_MOTION) {
          setAutoOrbit(true);
        } else if (mode === "coverflow") {
          targetPos = Math.round(targetPos);
        }
        emitTransitionBurst(1);
      });
    });

    function setAutoOrbit(enabled) {
      autoOrbit = enabled;
      if (orbitToggleBtn) {
        orbitToggleBtn.classList.toggle("is-playing", autoOrbit);
        orbitToggleBtn.setAttribute("aria-pressed", autoOrbit ? "true" : "false");
        orbitToggleBtn.innerHTML = autoOrbit
          ? '<i class="ph ph-pause"></i><span>Pause Orbit</span>'
          : '<i class="ph ph-play"></i><span>Auto-Orbit</span>';
      }
    }

    if (orbitToggleBtn) {
      setAutoOrbit(autoOrbit);
      orbitToggleBtn.addEventListener("click", function () {
        setAutoOrbit(!autoOrbit);
        lastCoverStep = performance.now();
      });
    }

    // Pointer Drag & Touch Swipe + Cursor Parallax Tracking
    viewport.addEventListener("pointerdown", function (e) {
      if (e.button && e.button !== 0) return;
      isDragging = true;
      dragStartX = e.clientX;
      dragStartTarget = targetPos;
      dragDist = 0;
      vel = 0;
      viewport.classList.add("is-dragging");
    });

    window.addEventListener(
      "pointermove",
      function (e) {
        if (!isDragging) return;
        var dx = e.clientX - dragStartX;
        dragDist = Math.max(dragDist, Math.abs(dx));
        var sensitivity = Math.max(150, (viewport.clientWidth || 720) * 0.25);
        targetPos = dragStartTarget - dx / sensitivity;
        currentPos += (targetPos - currentPos) * 0.35;
      },
      { passive: true }
    );

    window.addEventListener("pointerup", function () {
      if (!isDragging) return;
      isDragging = false;
      viewport.classList.remove("is-dragging");
      targetPos = Math.round(targetPos);
      if (dragDist > 24) emitTransitionBurst(0);
      lastCoverStep = performance.now();
    });

    stage.addEventListener("mouseenter", function () {
      isHoveringStage = true;
    });
    stage.addEventListener("mouseleave", function () {
      isHoveringStage = false;
      pointerTarget.over = false;
      pointerTarget.x = 0;
      pointerTarget.y = 0;
    });

    if (!IS_TOUCH && !REDUCED_MOTION) {
      viewport.addEventListener(
        "mousemove",
        function (e) {
          var rect = viewport.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          pointerTarget.over = true;
          pointerTarget.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
          pointerTarget.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        },
        { passive: true }
      );
    }

    // Keyboard Arrow Navigation when gallery stage is focused
    stage.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepGallery(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stepGallery(1);
      } else if (e.key === "Enter" || e.key === " ") {
        if (document.activeElement === stage && spotInspectBtn) {
          e.preventDefault();
          spotInspectBtn.click();
        }
      }
    });

    // Main 3D Layout Physics Render Loop (Viewport-Gated + Sleep-Aware)
    var galleryVisible = true;
    var lastGalleryFrame = 0;

    function renderGallery(now) {
      if (!galleryVisible) {
        return;
      }

      var minGap = PERF_TIER === "high" ? 16 : 33;
      if (!document.hidden && !document.body.classList.contains("is-tx-active") && now - lastGalleryFrame >= minGap) {
        lastGalleryFrame = now;

        if (autoOrbit && !isDragging && !isHoveringStage && !REDUCED_MOTION) {
          if (mode === "arc") {
            targetPos += 0.0032;
          } else if (now - lastCoverStep > 4200) {
            targetPos = Math.round(targetPos) + 1;
            emitTransitionBurst(-1);
            lastCoverStep = now;
          }
        }

        if (REDUCED_MOTION || PERF_TIER === "low") {
          currentPos = targetPos;
        } else if (!isDragging) {
          vel = (vel + (targetPos - currentPos) * 0.16) * 0.72;
          currentPos += vel;
        }

        pointerLerp.x += (pointerTarget.x - pointerLerp.x) * 0.12;
        pointerLerp.y += (pointerTarget.y - pointerLerp.y) * 0.12;

        var nearestIdx = mod(Math.round(currentPos), N);
        if (nearestIdx !== activeIdx) {
          activeIdx = nearestIdx;
          updateSpotlight(activeIdx, true);
        }

        var w = viewport.clientWidth || 900;
        var isMobile = w < 640;

        for (var i = 0; i < cards.length; i++) {
          var card = cards[i];
          var offset = shortestOffset(i - currentPos, N);
          var absOff = Math.abs(offset);
          var x = 0;
          var y = 0;
          var z = 0;
          var rotY = 0;
          var rotX = 0;
          var rotZ = 0;
          var scale = 1;
          var opacity = 1;

          if (mode === "coverflow") {
            var stepX = isMobile ? w * 0.41 : Math.min(275, w * 0.25);
            var curveSign = offset === 0 ? 0 : offset > 0 ? 1 : -1;
            var clampOff = Math.min(absOff, 3.2);

            if (absOff < 1.2) {
              x = offset * stepX;
            } else {
              x = curveSign * (stepX + (absOff - 1) * (stepX * 0.56));
            }

            z = (isMobile ? 95 : 135) - Math.pow(clampOff, 0.92) * (isMobile ? 165 : 195);
            y = clampOff * (isMobile ? 10 : 14) - (absOff < 0.5 ? 6 : 0);
            rotY = Math.max(-50, Math.min(50, -offset * (isMobile ? 25 : 29)));
            rotZ = Math.max(-4, Math.min(4, offset * 1.3));
            scale = Math.max(0.56, (isMobile ? 1.0 : 1.05) - clampOff * 0.18);
            opacity = Math.max(0, 1 - Math.max(0, absOff - 1.35) * 0.46);
          } else {
            var theta = offset * 0.54;
            var radX = isMobile ? w * 0.46 : Math.min(410, w * 0.36);
            var radY = isMobile ? 48 : 88;
            x = Math.sin(theta) * radX + (Math.cos(theta) - 1) * -40;
            y = (Math.cos(theta) - 1) * -radY - offset * 10 - (absOff < 0.5 ? 5 : 0);
            z = (Math.cos(theta) - 0.25) * 230;
            rotY = (-theta * 180) / Math.PI * 0.52;
            rotX = (1 - Math.cos(theta)) * 8;
            rotZ = Math.sin(theta) * -8;
            scale = Math.max(0.48, 0.72 + Math.cos(theta) * 0.34);
            opacity = Math.max(0.08, 0.42 + Math.cos(theta) * 0.65);
          }

          if (absOff < 0.45 && !IS_TOUCH && !REDUCED_MOTION && PERF_TIER !== "low") {
            var centerFactor = 1 - absOff / 0.45;
            rotY += pointerLerp.x * 7.5 * centerFactor;
            rotX += -pointerLerp.y * 6.5 * centerFactor;
            if (pointerTarget.over) {
              z += 28 * centerFactor;
              card.style.setProperty("--glare-x", (50 + pointerLerp.x * 38).toFixed(1) + "%");
              card.style.setProperty("--glare-y", (35 + pointerLerp.y * 38).toFixed(1) + "%");
              card.style.setProperty("--img-px", (-pointerLerp.x * 7).toFixed(1) + "px");
              card.style.setProperty("--img-py", (-pointerLerp.y * 7).toFixed(1) + "px");
            }
          }

          card.style.opacity = opacity.toFixed(3);
          card.style.zIndex = String(Math.round(500 - absOff * 40));
          card.style.pointerEvents = opacity < 0.14 ? "none" : "auto";
          card.style.transform =
            "translate3d(" +
            x.toFixed(1) +
            "px, " +
            y.toFixed(1) +
            "px, " +
            z.toFixed(1) +
            "px) rotateY(" +
            rotY.toFixed(2) +
            "deg) rotateX(" +
            rotX.toFixed(2) +
            "deg) rotateZ(" +
            rotZ.toFixed(2) +
            "deg) scale(" +
            scale.toFixed(3) +
            ")";
        }

        if (PERF_TIER !== "low") {
          tickParticles();
        }
      }

      requestAnimationFrame(renderGallery);
    }

    updateSpotlight(0, false);

    if ("IntersectionObserver" in window) {
      var galObs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            var prev = galleryVisible;
            galleryVisible = entry.isIntersecting;
            stage.classList.toggle("is-out-of-view", !galleryVisible);
            if (galleryVisible && !prev) {
              lastCoverStep = performance.now();
              requestAnimationFrame(renderGallery);
            }
          });
        },
        { rootMargin: "140px 0px" }
      );
      galObs.observe(stage);
      galleryVisible = true;
      requestAnimationFrame(renderGallery);
    } else {
      requestAnimationFrame(renderGallery);
    }
  }

  /* ------------------------------------------------------------------------
     4. SCROLL PROGRESS, SMOOTH NAV & GSAP REVEALS
     ------------------------------------------------------------------------ */
  function initScrollAndNav() {
    var progressBar = document.getElementById("otScrollProgress");
    var navLinks = document.querySelectorAll(".ot-nav-link[href^='#']");
    var offcanvas = document.querySelector(".tw-offcanvas-2-area");
    var offcanvasClose = document.querySelector(".tw-offcanvas-2-close-btn");

    var scrollRaf = false;
    function updateScrollProgress() {
      scrollRaf = false;
      if (!progressBar) return;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      progressBar.style.width = Math.min(100, Math.max(0, pct)).toFixed(2) + "%";
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!scrollRaf) {
          scrollRaf = true;
          requestAnimationFrame(updateScrollProgress);
        }
      },
      { passive: true }
    );
    updateScrollProgress();

    // Smooth scroll links
    document.querySelectorAll("a[href^='#'], [data-scroll-to]").forEach(function (el) {
      el.addEventListener("click", function (e) {
        var targetSelector = el.getAttribute("data-scroll-to") || el.getAttribute("href");
        if (!targetSelector || targetSelector === "#") return;
        var target = document.querySelector(targetSelector);
        if (!target) return;
        e.preventDefault();
        if (offcanvas && offcanvas.classList.contains("opened") && offcanvasClose) {
          offcanvasClose.click();
        }
        target.scrollIntoView({ behavior: REDUCED_MOTION ? "auto" : "smooth", block: "start" });
      });
    });

    // Active section indicator in top navigation
    var sections = document.querySelectorAll("section[id]");
    if ("IntersectionObserver" in window && sections.length) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            var id = entry.target.getAttribute("id");
            navLinks.forEach(function (link) {
              if (link.getAttribute("href") === "#" + id) {
                link.classList.add("is-active");
              } else {
                link.classList.remove("is-active");
              }
            });
          });
        },
        { rootMargin: "-35% 0px -50% 0px" }
      );
      sections.forEach(function (sec) {
        observer.observe(sec);
      });
    }

    // GSAP ScrollTrigger animations
    if (!REDUCED_MOTION && typeof gsap !== "undefined") {
      if (typeof ScrollTrigger !== "undefined") {
        gsap.registerPlugin(ScrollTrigger);
      }

      // Hero reveal synced to curtain separation so letters/cards never render half-clipped behind curtain
      var heroHeadline = document.getElementById("otHeroHeadline");
      if (heroHeadline) {
        heroHeadline.querySelectorAll(".ot-split-line").forEach(function (line) {
          var text = line.textContent;
          line.textContent = "";
          for (var c = 0; c < text.length; c++) {
            var span = document.createElement("span");
            span.className = "ot-char";
            span.textContent = text[c] === " " ? "\u00A0" : text[c];
            line.appendChild(span);
          }
        });
      }

      var heroEntranceRan = false;
      function runHeroEntrance() {
        if (heroEntranceRan) return;
        heroEntranceRan = true;

        if (heroHeadline) {
          gsap.fromTo(
            "#otHeroHeadline .ot-char",
            { y: 14, opacity: 0.25 },
            {
              y: 0,
              opacity: 1,
              duration: 0.52,
              stagger: 0.016,
              ease: "power2.out",
              clearProps: "transform,opacity"
            }
          );
        }

        gsap.fromTo(
          ".ot-hero-reveal",
          { y: 16, opacity: 0.25 },
          {
            y: 0,
            opacity: 1,
            duration: 0.62,
            stagger: 0.06,
            delay: 0.08,
            ease: "power2.out",
            clearProps: "transform,opacity"
          }
        );
      }

      var curtainEl = document.getElementById("introCurtain");
      if (!curtainEl || curtainEl.classList.contains("is-done") || curtainEl.classList.contains("is-parting")) {
        runHeroEntrance();
      } else {
        window.addEventListener("ot:curtain-parting", runHeroEntrance, { once: true });
        window.addEventListener("ot:curtain-done", runHeroEntrance, { once: true });
      }

      // Cinematic Section Mask / Depth Reveals
      if (typeof ScrollTrigger !== "undefined") {
        gsap.utils.toArray(".ot-reveal").forEach(function (item) {
          gsap.from(item, {
            y: 24,
            opacity: 0,
            scale: 0.98,
            duration: 0.75,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: item,
              start: "top 88%",
              once: true
            }
          });
        });
      }
    }
  }

  /* ------------------------------------------------------------------------
     4A. CINEMATIC 3D ABOUT ME (NEURAL CANVAS, WORD REVEAL, METRICS & HOLO CARD)
     ------------------------------------------------------------------------ */
  function initAbout3DExperience() {
    var section = document.getElementById("about");
    var canvas = document.getElementById("otAboutNeuralCanvas");
    var heading = document.getElementById("otAboutHeading");
    var underline = document.getElementById("otAboutUnderline");
    var clips = document.querySelectorAll(".ot-about-clip");
    var statCards = document.querySelectorAll("[data-about-stat]");
    var cardStage = document.getElementById("otAboutCardStage");
    var holoCard = document.getElementById("otAboutHoloCard");
    var storyCol = document.getElementById("otAboutStory");

    if (!section) return;

    // Split heading words cleanly for staggered 3D word reveal
    if (heading) {
      heading.querySelectorAll(".ot-about-word-group, .ot-about-highlight").forEach(function (group) {
        var words = group.textContent.trim().split(/\s+/);
        group.textContent = "";
        words.forEach(function (word) {
          var span = document.createElement("span");
          span.className = "ot-about-word";
          span.textContent = word;
          group.appendChild(span);
        });
      });
    }

    function fillRadialMetrics(animateNumbers) {
      statCards.forEach(function (card) {
        var ring = card.querySelector(".ot-stat-ring-fill");
        var display = card.querySelector("[data-stat-display]");
        var target = parseFloat(card.getAttribute("data-stat-target") || "0");
        var decimals = parseInt(card.getAttribute("data-stat-decimals") || "0", 10);
        var suffix = card.getAttribute("data-stat-suffix") || "";

        if (ring) {
          var pct = parseFloat(ring.getAttribute("data-ring-pct") || "100");
          ring.style.strokeDashoffset = String(151 * (1 - pct / 100));
        }

        if (display) {
          if (!animateNumbers || REDUCED_MOTION || typeof gsap === "undefined") {
            display.innerHTML = target.toFixed(decimals) + suffix;
          } else {
            var counter = { val: 0 };
            gsap.to(counter, {
              val: target,
              duration: 1.35,
              ease: "power2.out",
              onUpdate: function () {
                display.innerHTML = counter.val.toFixed(decimals) + suffix;
              }
            });
          }
        }
      });
    }

    if (REDUCED_MOTION) {
      fillRadialMetrics(false);
      return;
    }

    // 1. Viewport-Gated Neural Filaments & 3D Floating Wireframe Geometry Canvas
    var isAboutVisible = false;
    var rafActive = false;
    var pointer = { x: 0.5, y: 0.5 };

    if (canvas) {
      var ctx = canvas.getContext("2d");
      var nodes = [];

      function resizeAboutCanvas() {
        canvas.width = section.clientWidth || 900;
        canvas.height = section.clientHeight || 520;
      }
      resizeAboutCanvas();
      window.addEventListener("resize", resizeAboutCanvas);

      for (var i = 0; i < 20; i++) {
        nodes.push({
          x: Math.random() * (canvas.width || 900),
          y: Math.random() * (canvas.height || 520),
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.28,
          r: 1.4 + Math.random() * 1.6
        });
      }

      if (!IS_TOUCH) {
        section.addEventListener(
          "mousemove",
          function (e) {
            var rect = section.getBoundingClientRect();
            if (!rect.width || !rect.height) return;
            pointer.x = (e.clientX - rect.left) / rect.width;
            pointer.y = (e.clientY - rect.top) / rect.height;
          },
          { passive: true }
        );
      }

      function projOcta(x, y, z, rx, ry, cx, cy, size) {
        var x1 = x * Math.cos(ry) - z * Math.sin(ry);
        var z1 = x * Math.sin(ry) + z * Math.cos(ry);
        var y2 = y * Math.cos(rx) - z1 * Math.sin(rx);
        var z2 = y * Math.sin(rx) + z1 * Math.cos(rx);
        var p = 3.4 / (3.4 - z2);
        return { x: cx + x1 * size * p, y: cy + y2 * size * p };
      }

      function tickAboutBg(now) {
        if (!isAboutVisible || document.hidden || !ctx) {
          rafActive = false;
          return;
        }

        var w = canvas.width;
        var h = canvas.height;
        var t = (now || 0) * 0.0008;
        var pxOff = (pointer.x - 0.5) * 28;
        var pyOff = (pointer.y - 0.5) * 22;

        ctx.clearRect(0, 0, w, h);

        // Draw subtle rotating 3D geometric octahedron in deep background
        var octaVerts = [
          [0, -1, 0], [1, 0, 0], [0, 0, 1], [-1, 0, 0], [0, 0, -1], [0, 1, 0]
        ];
        var octaEdges = [
          [0, 1], [0, 2], [0, 3], [0, 4],
          [5, 1], [5, 2], [5, 3], [5, 4],
          [1, 2], [2, 3], [3, 4], [4, 1]
        ];
        var ocx = w * 0.72 + pxOff * 0.6;
        var ocy = h * 0.45 + pyOff * 0.6;
        var projected = octaVerts.map(function (v) {
          return projOcta(v[0], v[1], v[2], 0.35 + pyOff * 0.01, t, ocx, ocy, 115);
        });
        ctx.strokeStyle = "rgba(0, 229, 212, 0.14)";
        ctx.lineWidth = 1.1;
        octaEdges.forEach(function (e) {
          ctx.beginPath();
          ctx.moveTo(projected[e[0]].x, projected[e[0]].y);
          ctx.lineTo(projected[e[1]].x, projected[e[1]].y);
          ctx.stroke();
        });

        // Update and link neural particles
        for (var a = 0; a < nodes.length; a++) {
          var na = nodes[a];
          na.x += na.vx;
          na.y += na.vy;
          if (na.x < 0 || na.x > w) na.vx *= -1;
          if (na.y < 0 || na.y > h) na.vy *= -1;

          var drawX = na.x - pxOff * 0.4;
          var drawY = na.y - pyOff * 0.4;

          ctx.fillStyle = "rgba(75, 255, 241, 0.42)";
          ctx.beginPath();
          ctx.arc(drawX, drawY, na.r, 0, Math.PI * 2);
          ctx.fill();

          for (var b = a + 1; b < nodes.length; b++) {
            var nb = nodes[b];
            var nbX = nb.x - pxOff * 0.4;
            var nbY = nb.y - pyOff * 0.4;
            var d = Math.hypot(drawX - nbX, drawY - nbY);
            if (d < 155) {
              ctx.strokeStyle = "rgba(0, 229, 212, " + ((1 - d / 155) * 0.16).toFixed(2) + ")";
              ctx.lineWidth = 0.85;
              ctx.beginPath();
              ctx.moveTo(drawX, drawY);
              ctx.lineTo(nbX, nbY);
              ctx.stroke();
            }
          }
        }

        requestAnimationFrame(tickAboutBg);
      }

      if ("IntersectionObserver" in window) {
        var bgObs = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              isAboutVisible = entry.isIntersecting;
              if (isAboutVisible && !rafActive) {
                rafActive = true;
                requestAnimationFrame(tickAboutBg);
              }
            });
          },
          { rootMargin: "100px 0px" }
        );
        bgObs.observe(section);
      }
    }

    // 2. GSAP ScrollTrigger Word Reveal, Clipping Copy, Count-Up & Parallax
    if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
      if (heading) {
        gsap.fromTo(
          "#otAboutHeading .ot-about-word",
          { opacity: 0, y: 18, rotateX: -28 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.6,
            stagger: 0.05,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: heading, start: "top 86%", once: true }
          }
        );
      }

      if (underline) {
        gsap.fromTo(
          underline,
          { scaleX: 0, opacity: 0 },
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.85,
            delay: 0.25,
            ease: "power3.out",
            scrollTrigger: { trigger: heading || section, start: "top 86%", once: true }
          }
        );
      }

      if (clips.length) {
        gsap.fromTo(
          clips,
          { opacity: 0, clipPath: "inset(0 0 100% 0)", y: 16 },
          {
            opacity: 1,
            clipPath: "inset(0 0 0% 0)",
            y: 0,
            duration: 0.75,
            stagger: 0.14,
            ease: "power2.out",
            clearProps: "clipPath,transform",
            scrollTrigger: { trigger: storyCol || section, start: "top 82%", once: true }
          }
        );
      }

      if (statCards.length) {
        gsap.fromTo(
          statCards,
          { opacity: 0, y: 28, scale: 0.92 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: "#otAboutStatsGrid",
              start: "top 86%",
              once: true,
              onEnter: function () {
                fillRadialMetrics(true);
              }
            }
          }
        );
      }

      if (cardStage) {
        gsap.fromTo(
          cardStage,
          { opacity: 0, z: -130, scale: 0.9, rotateY: 10, y: 32 },
          {
            opacity: 1,
            z: 0,
            scale: 1,
            rotateY: 0,
            y: 0,
            duration: 0.95,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: cardStage, start: "top 84%", once: true }
          }
        );

        // Subtle foreground-background parallax scrubbed gently on scroll
        gsap.to(cardStage, {
          y: -18,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8
          }
        });
      }
    } else {
      fillRadialMetrics(false);
    }

    // 3. Interactive 3D Tilt on Metric Cards
    if (!IS_TOUCH) {
      statCards.forEach(function (card) {
        card.addEventListener("mousemove", function (e) {
          var rect = card.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          var x = (e.clientX - rect.left) / rect.width;
          var y = (e.clientY - rect.top) / rect.height;
          card.style.setProperty("--glare-x", (x * 100).toFixed(1) + "%");
          card.style.setProperty("--glare-y", (y * 100).toFixed(1) + "%");
          card.style.transform =
            "perspective(700px) rotateX(" + ((0.5 - y) * 11).toFixed(2) + "deg) rotateY(" + ((x - 0.5) * 12).toFixed(2) + "deg) translateY(-4px)";
        });
        card.addEventListener("mouseleave", function () {
          card.style.transform = "";
        });
      });
    }

    // 4. Floating Holographic Academic Card Ambient Float + Spring Magnetic Tilt
    if (holoCard && cardStage) {
      var hover = { over: false, rx: 0, ry: 0, tx: 0, ty: 0 };
      var spring = { rx: 0, ry: 0, tx: 0, ty: 0, z: 0 };
      var cardVisible = false;
      var cardRaf = false;

      if (!IS_TOUCH) {
        cardStage.addEventListener("mouseenter", function () {
          hover.over = true;
          holoCard.classList.add("is-active");
        });
        cardStage.addEventListener("mousemove", function (e) {
          var rect = cardStage.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          var x = (e.clientX - rect.left) / rect.width;
          var y = (e.clientY - rect.top) / rect.height;
          hover.rx = (0.5 - y) * 10;
          hover.ry = (x - 0.5) * 12;
          hover.tx = (x - 0.5) * 10;
          hover.ty = (y - 0.5) * 8;
          holoCard.style.setProperty("--glare-x", (x * 100).toFixed(1) + "%");
          holoCard.style.setProperty("--glare-y", (y * 100).toFixed(1) + "%");
        });
        cardStage.addEventListener("mouseleave", function () {
          hover.over = false;
          holoCard.classList.remove("is-active");
        });
      }

      function tickHoloCard(now) {
        if (!cardVisible || document.hidden) {
          cardRaf = false;
          return;
        }
        var t = (now || 0) * 0.0011;
        var idleY = Math.sin(t) * 6;
        var idleRx = Math.cos(t * 0.8) * 1.8;
        var idleRy = Math.sin(t * 0.6) * 3.2;

        spring.rx += ((hover.over ? hover.rx : idleRx) - spring.rx) * 0.1;
        spring.ry += ((hover.over ? hover.ry : idleRy) - spring.ry) * 0.1;
        spring.tx += ((hover.over ? hover.tx : 0) - spring.tx) * 0.1;
        spring.ty += ((hover.over ? hover.ty - 4 : idleY) - spring.ty) * 0.1;
        spring.z += ((hover.over ? 22 : 0) - spring.z) * 0.1;

        holoCard.style.transform =
          "perspective(1100px) translate3d(" +
          spring.tx.toFixed(2) +
          "px, " +
          spring.ty.toFixed(2) +
          "px, " +
          spring.z.toFixed(1) +
          "px) rotateX(" +
          spring.rx.toFixed(2) +
          "deg) rotateY(" +
          spring.ry.toFixed(2) +
          "deg)";

        requestAnimationFrame(tickHoloCard);
      }

      if ("IntersectionObserver" in window) {
        var cardObs = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              cardVisible = entry.isIntersecting;
              if (cardVisible && !cardRaf) {
                cardRaf = true;
                requestAnimationFrame(tickHoloCard);
              }
            });
          },
          { rootMargin: "100px 0px" }
        );
        cardObs.observe(section);
      }
    }
  }

  /* ------------------------------------------------------------------------
     4B. CINEMATIC 3D EXPERIENCE TIMELINE, MAGNETIC HOVER & SKILLS BRIDGE
     ------------------------------------------------------------------------ */
  function initExperienceTimeline3D() {
    var stage = document.getElementById("otExpStage");
    var canvas = document.getElementById("otExpBeamCanvas");
    var progressBar = document.getElementById("otTimelineProgress");
    var expItems = document.querySelectorAll("[data-exp-card-item]");
    var magneticWraps = document.querySelectorAll("[data-exp-magnetic]");
    var expSection = document.getElementById("experience");
    var skillsSection = document.getElementById("skills");

    if (!stage) return;

    // 1. Reduced-motion safe immediate activation
    if (REDUCED_MOTION) {
      if (progressBar) progressBar.style.height = "100%";
      expItems.forEach(function (item) {
        item.classList.add("is-energized");
      });
      return;
    }

    // 2. Viewport-gated Beam Particle Stream & Skills Transition Canvas
    var ctx = canvas ? canvas.getContext("2d") : null;
    var isVisible = false;
    var rafActive = false;
    var beamParticles = [];
    var activeAttract = { active: false, x: 0, y: 0 };

    function resizeCanvas() {
      if (!canvas || !ctx) return;
      canvas.width = stage.clientWidth || 800;
      canvas.height = stage.clientHeight || 540;
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    function getBeamX() {
      if (!canvas) return 16;
      return window.innerWidth <= 1024 ? 16 : canvas.width * 0.5;
    }

    function spawnBeamParticle(yRatio, isBurst, customX, customY) {
      if (!canvas) return;
      var w = canvas.width || 800;
      var h = canvas.height || 540;
      var bx = customX !== undefined ? customX : getBeamX();
      var by = customY !== undefined ? customY : h * (yRatio !== undefined ? yRatio : Math.random());
      beamParticles.push({
        x: bx + (Math.random() - 0.5) * (isBurst ? 18 : 10),
        y: by,
        vx: isBurst ? (Math.random() - 0.5) * 2.2 : (Math.random() - 0.5) * 0.35,
        vy: isBurst ? (Math.random() - 0.25) * 1.6 : 0.75 + Math.random() * 1.15,
        r: isBurst ? 1.6 + Math.random() * 2.0 : 1.1 + Math.random() * 1.4,
        alpha: isBurst ? 0.92 : 0.55 + Math.random() * 0.3,
        life: isBurst ? 1.0 : -1
      });
    }

    for (var s = 0; s < 22; s++) {
      spawnBeamParticle(Math.random(), false);
    }

    function emitNodePulse(item) {
      if (!canvas) return;
      var node = item.querySelector(".ot-timeline-node");
      if (!node) return;
      var sRect = stage.getBoundingClientRect();
      var nRect = node.getBoundingClientRect();
      var cx = nRect.left - sRect.left + nRect.width * 0.5;
      var cy = nRect.top - sRect.top + nRect.height * 0.5;
      for (var k = 0; k < 14; k++) {
        spawnBeamParticle(0, true, cx, cy);
      }
    }

    var bgNodes = [];
    for (var b = 0; b < 14; b++) {
      bgNodes.push({
        x: Math.random() * (canvas ? canvas.width : 800),
        y: Math.random() * (canvas ? canvas.height : 540),
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.22
      });
    }

    function renderBeamParticles() {
      if (!isVisible || document.hidden || !ctx || !canvas) {
        rafActive = false;
        return;
      }

      var w = canvas.width;
      var h = canvas.height;
      var bx = getBeamX();
      ctx.clearRect(0, 0, w, h);

      // Subtle faint background neural-network web across Experience stage
      for (var n = 0; n < bgNodes.length; n++) {
        var na = bgNodes[n];
        na.x += na.vx;
        na.y += na.vy;
        if (na.x < 0 || na.x > w) na.vx *= -1;
        if (na.y < 0 || na.y > h) na.vy *= -1;

        ctx.fillStyle = "rgba(0, 229, 212, 0.22)";
        ctx.beginPath();
        ctx.arc(na.x, na.y, 1.3, 0, Math.PI * 2);
        ctx.fill();

        for (var m = n + 1; m < bgNodes.length; m++) {
          var nb = bgNodes[m];
          var d = Math.hypot(na.x - nb.x, na.y - nb.y);
          if (d < 165) {
            ctx.strokeStyle = "rgba(0, 229, 212, " + ((1 - d / 165) * 0.11).toFixed(2) + ")";
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(na.x, na.y);
            ctx.lineTo(nb.x, nb.y);
            ctx.stroke();
          }
        }
      }

      for (var i = beamParticles.length - 1; i >= 0; i--) {
        var p = beamParticles[i];

        if (activeAttract.active && p.life === -1) {
          var dx = activeAttract.x - p.x;
          var dy = activeAttract.y - p.y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 220 && dist > 8) {
            p.vx += (dx / dist) * 0.04;
          }
        }

        p.x += p.vx;
        p.y += p.vy;

        if (p.life === -1) {
          // Near the bottom bridge (lower 18%), fan particles outward down toward Technical Stack
          if (p.y > h * 0.82) {
            p.vx += (p.x - bx) * 0.008 + (Math.random() - 0.5) * 0.14;
            p.alpha *= 0.985;
          } else {
            // Pull gently back toward beam spine
            p.vx += (bx - p.x) * 0.012;
            p.vx *= 0.94;
          }

          if (p.y > h + 8 || p.alpha < 0.06) {
            p.x = bx + (Math.random() - 0.5) * 10;
            p.y = 8 + Math.random() * 24;
            p.vx = (Math.random() - 0.5) * 0.3;
            p.vy = 0.75 + Math.random() * 1.15;
            p.alpha = 0.55 + Math.random() * 0.3;
          }

          ctx.fillStyle = "rgba(75, 255, 241, " + p.alpha.toFixed(2) + ")";
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          p.life -= 0.025;
          p.vx *= 0.96;
          p.vy *= 0.96;
          if (p.life <= 0) {
            beamParticles.splice(i, 1);
            continue;
          }
          ctx.fillStyle = "rgba(0, 229, 212, " + (p.alpha * p.life).toFixed(2) + ")";
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (beamParticles.length > 68) {
        beamParticles = beamParticles.slice(beamParticles.length - 68);
      }

      requestAnimationFrame(renderBeamParticles);
    }

    if ("IntersectionObserver" in window && expSection) {
      var visObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            isVisible = entry.isIntersecting;
            if (isVisible && !rafActive) {
              rafActive = true;
              requestAnimationFrame(renderBeamParticles);
            }
          });
        },
        { rootMargin: "100px 0px" }
      );
      visObserver.observe(expSection);
    }

    // 3. GSAP ScrollTrigger Z-Axis Emergence, Glowing Energy Conduit & Skills Transition
    if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
      if (progressBar) {
        gsap.fromTo(
          progressBar,
          { height: "0%" },
          {
            height: "100%",
            ease: "none",
            scrollTrigger: {
              trigger: stage,
              start: "top 72%",
              end: "bottom 75%",
              scrub: 0.65
            }
          }
        );
      }

      var expHeading = document.getElementById("otExpHeading");
      if (expHeading) {
        gsap.fromTo(
          expHeading,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: expHeading, start: "top 88%", once: true }
          }
        );
      }

      var jumpBtns = document.querySelectorAll("[data-exp-jump]");
      var statusPill = document.getElementById("otExpMilestoneStatus");

      function setActiveMilestone(idx) {
        var numStr = "0" + (idx + 1) + " / 0" + expItems.length + " ACTIVE";
        if (statusPill) statusPill.textContent = numStr;
        jumpBtns.forEach(function (btn) {
          if (btn.classList.contains("ot-filter-btn")) {
            btn.classList.toggle("is-active", parseInt(btn.getAttribute("data-exp-jump"), 10) === idx);
          }
        });
      }

      expItems.forEach(function (item, index) {
        var wrap = item.querySelector(".ot-exp-3d-wrap");
        var staggers = item.querySelectorAll(".ot-exp-stagger");
        var fromRotateY = index % 2 === 0 ? -8 : 8;

        // Bidirectional Milestone & Node Activation ScrollTrigger
        ScrollTrigger.create({
          trigger: item,
          start: "top 78%",
          end: "bottom 22%",
          onEnter: function () {
            item.classList.add("is-energized");
            item.classList.remove("is-past");
            setActiveMilestone(index);
            emitNodePulse(item);
          },
          onEnterBack: function () {
            item.classList.add("is-energized");
            item.classList.remove("is-past");
            setActiveMilestone(index);
            emitNodePulse(item);
          },
          onLeave: function () {
            item.classList.add("is-past");
          },
          onLeaveBack: function () {
            item.classList.remove("is-energized", "is-past");
          }
        });

        if (wrap) {
          gsap.fromTo(
            wrap,
            {
              opacity: 0,
              z: -140,
              scale: 0.88,
              rotateX: 10,
              rotateY: fromRotateY,
              y: 40
            },
            {
              opacity: 1,
              z: 0,
              scale: 1,
              rotateX: 0,
              rotateY: 0,
              y: 0,
              duration: 0.9,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: item,
                start: "top 82%",
                toggleActions: "play none none reverse"
              }
            }
          );
        }

        if (staggers.length) {
          gsap.fromTo(
            staggers,
            { opacity: 0, y: 14 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              stagger: 0.08,
              delay: 0.14,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: item,
                start: "top 82%",
                toggleActions: "play none none reverse"
              }
            }
          );
        }
      });

      if (skillsSection) {
        gsap.fromTo(
          skillsSection,
          { opacity: 0.35, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: skillsSection,
              start: "top 86%",
              once: true
            }
          }
        );
      }
    } else {
      if (progressBar) progressBar.style.height = "100%";
      expItems.forEach(function (item) {
        item.classList.add("is-energized");
      });
    }

    // 4. Magnetic 3D Spring Hover & Reflection Tracking (Desktop Fine Pointer)
    if (!IS_TOUCH) {
      magneticWraps.forEach(function (wrap) {
        var card = wrap.querySelector(".ot-exp-holo-card");
        if (!card) return;

        var target = { tx: 0, ty: 0, rx: 0, ry: 0, z: 0 };
        var current = { tx: 0, ty: 0, rx: 0, ry: 0, z: 0 };
        var hovered = false;
        var animating = false;

        function tickMagnetic() {
          current.tx += (target.tx - current.tx) * 0.14;
          current.ty += (target.ty - current.ty) * 0.14;
          current.rx += (target.rx - current.rx) * 0.14;
          current.ry += (target.ry - current.ry) * 0.14;
          current.z += (target.z - current.z) * 0.14;

          card.style.transform =
            "translate3d(" +
            current.tx.toFixed(2) +
            "px, " +
            current.ty.toFixed(2) +
            "px, " +
            current.z.toFixed(2) +
            "px) rotateX(" +
            current.rx.toFixed(2) +
            "deg) rotateY(" +
            current.ry.toFixed(2) +
            "deg)";

          var settled =
            !hovered &&
            Math.abs(current.tx) < 0.05 &&
            Math.abs(current.ty) < 0.05 &&
            Math.abs(current.rx) < 0.05 &&
            Math.abs(current.ry) < 0.05 &&
            Math.abs(current.z) < 0.05;

          if (settled) {
            card.style.transform = "";
            animating = false;
            return;
          }
          requestAnimationFrame(tickMagnetic);
        }

        wrap.addEventListener("mouseenter", function () {
          hovered = true;
          wrap.classList.add("is-active");
          if (!animating) {
            animating = true;
            requestAnimationFrame(tickMagnetic);
          }
        });

        wrap.addEventListener("mousemove", function (e) {
          var rect = wrap.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          var nx = (e.clientX - rect.left) / rect.width;
          var ny = (e.clientY - rect.top) / rect.height;
          target.tx = (nx - 0.5) * 12;
          target.ty = (ny - 0.5) * 10;
          target.rx = (0.5 - ny) * 10;
          target.ry = (nx - 0.5) * 12;
          target.z = 22;

          card.style.setProperty("--glare-x", (nx * 100).toFixed(1) + "%");
          card.style.setProperty("--glare-y", (ny * 100).toFixed(1) + "%");
          card.style.setProperty("--fog-x", ((0.5 - nx) * 26).toFixed(1) + "px");
          card.style.setProperty("--fog-y", ((0.5 - ny) * 22).toFixed(1) + "px");

          var sRect = stage.getBoundingClientRect();
          activeAttract.active = true;
          activeAttract.x = e.clientX - sRect.left;
          activeAttract.y = e.clientY - sRect.top;
        });

        wrap.addEventListener("mouseleave", function () {
          hovered = false;
          wrap.classList.remove("is-active");
          activeAttract.active = false;
          target.tx = 0;
          target.ty = 0;
          target.rx = 0;
          target.ry = 0;
          target.z = 0;
        });
      });
    }

    // 5. Clickable Quick Navigation & Milestone Nodes
    document.querySelectorAll("[data-exp-jump]").forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        var idx = parseInt(trigger.getAttribute("data-exp-jump"), 10);
        var targetItem = document.getElementById("expItem" + idx);
        if (!targetItem) return;
        targetItem.scrollIntoView({ behavior: REDUCED_MOTION ? "auto" : "smooth", block: "center" });
        targetItem.classList.add("is-energized");
        emitNodePulse(targetItem);
      });
    });

    // 6. Expandable Internship Detail Drawers
    document.querySelectorAll("[data-exp-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var drawer = btn.nextElementSibling;
        if (!drawer) return;
        var open = drawer.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. INTERACTIVE 3D SKILLS CONSTELLATION (FILTER, EXPAND + NEURAL FILAMENTS)
     ------------------------------------------------------------------------ */
  function initSkillConstellation() {
    var filterBtns = document.querySelectorAll(".ot-filter-btn[data-skill-filter]");
    var skillCards = document.querySelectorAll(".ot-skill-card[data-skill-cat]");
    var stage = document.getElementById("otSkillsStage");
    var canvas = document.getElementById("otSkillsLinksCanvas");
    if (!filterBtns.length || !skillCards.length) return;

    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var filter = btn.getAttribute("data-skill-filter");
        filterBtns.forEach(function (b) {
          b.classList.remove("is-active");
        });
        btn.classList.add("is-active");

        skillCards.forEach(function (card) {
          var cat = card.getAttribute("data-skill-cat");
          if (filter === "all" || cat === filter) {
            card.classList.remove("is-dimmed");
          } else {
            card.classList.add("is-dimmed");
          }
        });
      });
    });

    // Click & Keyboard Expandable Evidence Drawer
    skillCards.forEach(function (card) {
      function toggleCard() {
        var expanded = card.classList.toggle("is-expanded");
        card.setAttribute("aria-expanded", expanded ? "true" : "false");
      }
      card.addEventListener("click", function (e) {
        if (e.target && e.target.closest(".ot-tech-chip")) return;
        toggleCard();
      });
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleCard();
        }
      });
    });

    // Live Neural Filament Constellation Lines (Viewport-gated + Cached Layout Geometry)
    if (stage && canvas && !REDUCED_MOTION && PERF_TIER !== "low") {
      var ctx = canvas.getContext("2d");
      var isSkillsVisible = false;
      var rafRunning = false;
      var cachedCenters = [];
      var lastLinksDraw = 0;

      function recomputeCenters() {
        var sRect = stage.getBoundingClientRect();
        cachedCenters = [];
        skillCards.forEach(function (card) {
          if (card.classList.contains("is-dimmed")) return;
          var r = card.getBoundingClientRect();
          cachedCenters.push({
            x: r.left - sRect.left + r.width * 0.5,
            y: r.top - sRect.top + r.height * 0.5
          });
        });
      }

      function resizeLinks() {
        canvas.width = stage.clientWidth || 720;
        canvas.height = stage.clientHeight || 420;
        recomputeCenters();
      }
      resizeLinks();
      window.addEventListener("resize", resizeLinks);

      // Recompute centers cleanly only on filter/expand interactions (not every frame!)
      stage.addEventListener("click", function () {
        setTimeout(recomputeCenters, 220);
      });
      filterBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          setTimeout(recomputeCenters, 40);
        });
      });

      function renderConstellationLinks(now) {
        if (!isSkillsVisible || document.hidden || !ctx || PERF_TIER === "low") {
          rafRunning = false;
          return;
        }
        if (now - lastLinksDraw < 33 || document.body.classList.contains("is-tx-active")) {
          requestAnimationFrame(renderConstellationLinks);
          return;
        }
        lastLinksDraw = now;

        var w = canvas.width;
        var h = canvas.height;
        ctx.clearRect(0, 0, w, h);

        var t = now * 0.0008;
        for (var i = 0; i < cachedCenters.length; i++) {
          for (var j = i + 1; j < cachedCenters.length; j++) {
            var a = cachedCenters[i];
            var b = cachedCenters[j];
            ctx.strokeStyle = "rgba(0, 229, 212, 0.22)";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();

            var progress = (t + (i + j) * 0.28) % 1;
            var px = a.x + (b.x - a.x) * progress;
            var py = a.y + (b.y - a.y) * progress;
            ctx.fillStyle = "rgba(75, 255, 241, 0.85)";
            ctx.beginPath();
            ctx.arc(px, py, 2.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        requestAnimationFrame(renderConstellationLinks);
      }

      if ("IntersectionObserver" in window) {
        var obs = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              isSkillsVisible = entry.isIntersecting;
              if (isSkillsVisible && !rafRunning && PERF_TIER !== "low") {
                recomputeCenters();
                rafRunning = true;
                requestAnimationFrame(renderConstellationLinks);
              }
            });
          },
          { rootMargin: "80px 0px" }
        );
        obs.observe(stage);
      }
    }
  }

  /* ------------------------------------------------------------------------
     5B. EDITORIAL CERTIFICATIONS & RECOGNITION GALLERY (LAIN x INSTAQUIRK)
     ------------------------------------------------------------------------ */
  function initCredentialsShowcase() {
    var section = document.getElementById("credentials");
    var spotlightEl = document.getElementById("otCredSpotlight");
    var featuredGrid = document.getElementById("otCredFeaturedGrid");
    var distinctionsEl = document.getElementById("otCredDistinctions");
    var filtersEl = document.getElementById("otCredFilters");
    var countLabelEl = document.getElementById("otCredCountLabel");

    if (!section || !featuredGrid || !spotlightEl) return;

    var CREDENTIALS = [
      {
        id: "nvidia-genai-practice",
        num: "01",
        category: "certifications",
        typeLabel: "Certification",
        featured: true,
        layout: "lead",
        issuer: "NVIDIA",
        icon: "ph ph-cpu",
        title: "AI for All: From Basics to GenAI Practice",
        dateText: "Dec 11, 2026 · Certificate of Completion",
        yearShort: "Dec 2026",
        description:
          "Completed NVIDIA's AI for All program bridging core artificial intelligence principles with practical Generative AI workflows.",
        image: "assets/images/certificates/nvidia-ai-for-all-genai.png",
        skills: ["Generative AI", "AI Foundations", "NVIDIA"]
      },
      {
        id: "mmit-anubhuti",
        num: "02",
        category: "achievements",
        typeLabel: "Achievement Triptych",
        featured: true,
        layout: "triptych",
        issuer: "MMIT Lohegaon · Anubhuti 2K26",
        icon: "ph ph-trophy",
        title: "Anubhuti 2K26 — Table Tennis (Girls-Singles) Runner-Up",
        dateText: "Academic Year 2025–26 · Certificate, Golden Trophy & On-Stage Award",
        yearShort: "Runner-Up · 2026",
        description:
          "Awarded Girls-Singles Table Tennis Runner-Up at MMIT Lohegaon's annual Anubhuti 2K26 sports fest, documented with certificate, trophy, silver medal, and stage presentation.",
        image: "assets/images/certificates/mmit-anubhuti-certificate.jpg",
        gallery: [
          {
            label: "Certificate & Medal",
            img: "assets/images/certificates/mmit-anubhuti-certificate.jpg",
            date: "Anubhuti 2K26 Certificate of Excellence & Silver Medal — Table Tennis Runner-Up"
          },
          {
            label: "Runner-Up Trophy",
            img: "assets/images/certificates/mmit-anubhuti-trophy.jpg",
            date: "MMIT Lohgaon, Pune — Anubhuti 2K26 Table Tennis (Girls-Singles) Runner-Up Trophy"
          },
          {
            label: "On-Stage Award",
            img: "assets/images/certificates/mmit-anubhuti-stage.jpg",
            date: "Receiving the Table Tennis Runner-Up Trophy & Certificate on Stage at MMIT Anubhuti 2K26"
          }
        ],
        skills: ["Table Tennis Runner-Up", "Golden Trophy", "On-Stage Award"]
      },
      {
        id: "cdac-ar-vr",
        num: "03",
        category: "workshops",
        typeLabel: "Workshop",
        featured: true,
        layout: "compact",
        issuer: "C-DAC Pune · FutureSkills PRIME",
        icon: "ph ph-cube-transparent",
        title: "Bootcamp on Augmented & Virtual Reality Acceleration",
        dateText: "30 Jan – 04 Feb 2025 (Issued Feb 06, 2025)",
        yearShort: "Feb 2025",
        credentialId: "FSP/BCMP/CDACPUNE/01/2502/1107",
        description:
          "Completed C-DAC Pune's intensive 5-day bootcamp on Augmented and Virtual Reality systems under MeitY & NASSCOM FutureSkills PRIME.",
        image: "assets/images/certificates/cdac-ar-vr-bootcamp.jpg",
        skills: ["AR / VR", "FutureSkills PRIME", "C-DAC Pune"]
      },
      {
        id: "honeywell-aiml",
        num: "04",
        category: "certifications",
        typeLabel: "Certification",
        featured: true,
        layout: "feature",
        issuer: "Honeywell · BharatCares",
        icon: "ph ph-cpu",
        title: "80-Hour Honeywell Future Skills Edge Program on AI",
        dateText: "Feb – Mar 2026 · Honeywell BharatCares Certificate + 8 ICT Badges",
        yearShort: "Mar 2026",
        description:
          "Completed an 80-hour Artificial Intelligence curriculum led by Honeywell and BharatCares alongside 8 verified ICT Academy badges.",
        image: "assets/images/certificates/honeywell-bharatcares-ai.jpg",
        gallery: [
          {
            label: "Honeywell Certificate",
            img: "assets/images/certificates/honeywell-bharatcares-ai.jpg",
            date: "Feb – Mar 2026 · 80 Hours Future Skills Edge Program on AI (BharatCares)"
          },
          {
            label: "ICT Portal (8 Badges)",
            img: "assets/images/certificates/honeywell-badges-portal.png",
            date: "Honeywell & ICT Academy Student Portal — 8 Badges + Completion Record"
          }
        ],
        skills: ["Artificial Intelligence", "80h Program", "8 ICT Badges"]
      },
      {
        id: "isro-hydroinformatics",
        num: "05",
        category: "certifications",
        typeLabel: "Certification",
        featured: true,
        layout: "archival",
        issuer: "ISRO / IIRS, Dehradun",
        icon: "ph ph-planet",
        title: "AI/ML for Hydroinformatics — Indian Institute of Remote Sensing",
        dateText: "05–09 Oct 2026 (Issued Nov 21, 2026)",
        yearShort: "Oct 2026",
        credentialId: "QoUJo2XdQE",
        verifyUrl: "https://isrolms.iirs.gov.in/mod/customcert/verify_certificate.php",
        description:
          "Completed ISRO/IIRS specialized training applying Machine Learning and AI techniques to remote sensing and hydroinformatics.",
        image: "assets/images/certificates/isro-iirs-hydroinformatics.jpg",
        skills: ["AI / ML", "Hydroinformatics", "Remote Sensing"]
      },
      {
        id: "sparkiit-growth-ops",
        num: "06",
        category: "certifications",
        typeLabel: "Certification",
        featured: true,
        layout: "archival",
        issuer: "SparkIIT · AWS · Wipro DICE",
        logoImg: "assets/images/logo/sparkiit.png",
        title: "Growth and Operation Certificate (Powered by Wipro DICE ID)",
        dateText: "30 March 2026",
        yearShort: "Mar 2026",
        description:
          "Verified Growth & Operation certification conducted by SparkIIT with AWS and Wipro DICE industry readiness credentials.",
        image: "assets/images/certificates/sparkiit-growth-operation.jpg",
        skills: ["AWS Cloud", "Growth Operations", "Industry Readiness"]
      },
      {
        id: "unstop-ml-verse",
        num: "07",
        category: "hackathons",
        typeLabel: "Hackathon",
        featured: true,
        layout: "archival",
        issuer: "Unstop · TechVerse Solutions",
        icon: "ph ph-trophy",
        title: "ML Verse: The Machine Learning Challenge",
        dateText: "MMIT Lohegaon · Verified Participation",
        yearShort: "ML Challenge",
        description:
          "Competitive Machine Learning hackathon hosted on Unstop by TechVerse Solutions focusing on applied modeling and evaluation.",
        image: "assets/images/certificates/unstop-ml-verse.jpg",
        skills: ["Machine Learning", "Model Evaluation", "Problem Solving"]
      },
      {
        id: "ibm-skillsbuild",
        num: "08",
        category: "certifications",
        typeLabel: "Certification Suite",
        featured: true,
        layout: "folio",
        issuer: "IBM SkillsBuild (4 Certs)",
        icon: "ph ph-sparkle",
        title: "IBM SkillsBuild AI, Prompting & Large Language Models Suite",
        dateText: "Sep 2024 – Jul 2025 · 4 Verified Certificates",
        yearShort: "4 Certs",
        description:
          "Four-credential IBM SkillsBuild learning suite spanning Mastering Prompting (MDL-298), LLM Basics (MDL-433), Introduction to AI (MDL-211), and official recognition.",
        image: "assets/images/certificates/ibm-prompting-mdl298.png",
        gallery: [
          {
            label: "Prompting (MDL-298)",
            img: "assets/images/certificates/ibm-prompting-mdl298.png",
            date: "Mastering the Art of Prompting (MDL-298) · 04 Jul 2025 · 1 hr"
          },
          {
            label: "LLM Basics (MDL-433)",
            img: "assets/images/certificates/ibm-llm-basics-mdl433.png",
            date: "Large Language Model Basics (MDL-433) · 04 Jul 2025 · 30 mins"
          },
          {
            label: "Intro to AI (MDL-211)",
            img: "assets/images/certificates/ibm-intro-ai-mdl211.png",
            date: "Introduction to Artificial Intelligence (MDL-211) · 03 Sep 2024 · 1h 15m"
          },
          {
            label: "SkillsBuild Recognition",
            img: "assets/images/certificates/ibm-earn-accept-share.png",
            date: "Earn it! Accept it! Share it! (URL-CC7432BB7A8A) · 04 Jul 2025"
          }
        ],
        skills: ["Prompt Engineering", "LLM Basics", "Artificial Intelligence"]
      },
      {
        id: "sih-2025",
        num: "09",
        category: "hackathons",
        typeLabel: "Hackathon",
        featured: false,
        issuer: "SIH 2025",
        icon: "ph ph-code",
        title: "Smart India Hackathon — Digital Carbon Footprint Tracker",
        dateText: "National Hackathon Track · 2025",
        yearShort: "2025",
        description:
          "Designed an AI-assisted Digital Carbon Footprint Tracker concept and sustainability metrics solution for Smart India Hackathon 2025.",
        skills: ["Sustainability AI", "Full-Stack", "Data Tracking"]
      },
      {
        id: "sih-2024",
        num: "10",
        category: "hackathons",
        typeLabel: "Hackathon",
        featured: false,
        issuer: "SIH 2024",
        icon: "ph ph-code",
        title: "Smart India Hackathon — Drug Inventory & Supply Chain Tracking",
        dateText: "Healthcare Supply Track · 2024",
        yearShort: "2024",
        description:
          "Proposed a real-time healthcare supply-chain visibility and drug inventory tracking workflow for Smart India Hackathon 2024.",
        skills: ["Supply Chain", "Healthcare Data", "System Architecture"]
      },
      {
        id: "deloitte-analytics",
        num: "11",
        category: "certifications",
        typeLabel: "Certification",
        featured: false,
        issuer: "Deloitte",
        icon: "ph ph-chart-line-up",
        title: "Data Analytics & Forensic Technology Job Simulation",
        dateText: "Virtual Industry Simulation",
        yearShort: "Certified",
        description:
          "Completed practical forensic data inspection and business insights exercises through Deloitte's virtual job simulation.",
        skills: ["Data Analytics", "Forensic Data", "Business Insights"]
      },
      {
        id: "officemaster-pbi",
        num: "12",
        category: "workshops",
        typeLabel: "Workshop",
        featured: false,
        issuer: "OfficeMaster",
        icon: "ph ph-chart-bar",
        title: "Power BI & Automated Reporting Workshop",
        dateText: "Applied BI Training",
        yearShort: "Certified",
        description:
          "Hands-on workshop covering Power BI data modeling, DAX measures, and automated executive reporting workflows.",
        skills: ["Power BI", "DAX", "Automated Reporting"]
      }
    ];

    var visualCreds = CREDENTIALS.filter(function (c) {
      return c.featured && c.image;
    });
    var indexCreds = CREDENTIALS.filter(function (c) {
      return !c.featured;
    });

    var activeCategory = "all";
    var selectedVisualId = visualCreds[0] ? visualCreds[0].id : null;
    var activeGalleryPlateIdx = 0;

    function getVisibleVisualCreds() {
      if (activeCategory === "all") return visualCreds;
      return visualCreds.filter(function (c) {
        return c.category === activeCategory;
      });
    }

    // Helper so modal Next/Prev and external links stay synchronized
    window.otGetVisibleCredentials = function () {
      var vis = getVisibleVisualCreds();
      return vis.length ? vis : visualCreds;
    };

    window.otOpenCredentialById = function (cid) {
      var found = CREDENTIALS.filter(function (c) {
        return c.id === cid;
      })[0];
      if (found && typeof window.otOpenCredentialModal === "function") {
        window.otOpenCredentialModal(found, found.id === selectedVisualId ? activeGalleryPlateIdx : 0);
      }
    };

    function renderSpotlight(cred, animateSwap) {
      if (!cred) return;
      selectedVisualId = cred.id;

      var visList = getVisibleVisualCreds();
      var posIndex = -1;
      for (var v = 0; v < visList.length; v++) {
        if (visList[v].id === cred.id) {
          posIndex = v;
          break;
        }
      }
      if (posIndex < 0) posIndex = 0;

      var plateNum = String(posIndex + 1).padStart(2, "0");
      var totalNum = String(Math.max(visList.length, 1)).padStart(2, "0");

      var galleryItems = cred.gallery && cred.gallery.length ? cred.gallery : [{ label: cred.typeLabel, img: cred.image, date: cred.dateText }];
      if (activeGalleryPlateIdx >= galleryItems.length) activeGalleryPlateIdx = 0;
      var activePlate = galleryItems[activeGalleryPlateIdx];

      function injectMarkup() {
        var thumbsHtml = "";
        if (galleryItems.length > 1) {
          thumbsHtml =
            '<div class="ot-ed-spot-thumbs">' +
            galleryItems
              .map(function (g, i) {
                return (
                  '<button type="button" class="ot-ed-spot-thumb' +
                  (i === activeGalleryPlateIdx ? " is-active" : "") +
                  '" data-spot-plate="' +
                  i +
                  '">' +
                  '<img src="' + g.img + '" alt="' + g.label + '" />' +
                  "<span>" + g.label + "</span>" +
                  "</button>"
                );
              })
              .join("") +
            "</div>";
        }

        var skillsHtml = (cred.skills || [])
          .map(function (sk) {
            return '<span class="ot-ed-skill-chip">' + sk + "</span>";
          })
          .join("");

        spotlightEl.innerHTML =
          '<div class="ot-cert-edge-runner" aria-hidden="true"></div>' +
          '<div class="ot-cert-corners" aria-hidden="true">' +
          '  <span class="ot-cert-c ot-cert-c--tl"></span><span class="ot-cert-c ot-cert-c--tr"></span>' +
          '  <span class="ot-cert-c ot-cert-c--bl"></span><span class="ot-cert-c ot-cert-c--br"></span>' +
          "</div>" +
          '<div class="ot-ed-spot-media">' +
          '  <div class="ot-ed-spot-frame" data-open-cred="' + cred.id + '" data-cursor="ZOOM">' +
          '    <img id="otSpotMainImg" src="' + activePlate.img + '" alt="' + cred.title + '" />' +
          '    <span class="ot-ed-spot-plate-tag" id="otSpotPlateTag">PLATE ' + plateNum + " &middot; " + activePlate.label + "</span>" +
          "  </div>" +
          thumbsHtml +
          "</div>" +
          '<div class="ot-ed-spot-copy">' +
          '  <div class="ot-ed-spot-nav">' +
          '    <span class="ot-ed-featured-badge"><span class="ot-ed-featured-badge-dot" aria-hidden="true"></span>FEATURED</span>' +
          '    <span class="ot-ed-spot-index">PLATE <strong>' + plateNum + "</strong> / " + totalNum + "</span>" +
          '    <div class="ot-ed-spot-arrows">' +
          '      <button type="button" class="ot-ed-circle-btn" id="otSpotPrev" aria-label="Previous featured certificate"><i class="ph ph-arrow-left"></i></button>' +
          '      <button type="button" class="ot-ed-circle-btn" id="otSpotNext" aria-label="Next featured certificate"><i class="ph ph-arrow-right"></i></button>' +
          "    </div>" +
          "  </div>" +
          '  <div class="ot-ed-spot-issuer">' + cred.issuer + " &middot; " + cred.typeLabel + "</div>" +
          '  <h3 class="ot-ed-spot-title">' + cred.title + "</h3>" +
          '  <div class="ot-ed-spot-date" id="otSpotDateText">' + activePlate.date + (cred.credentialId ? " · ID: " + cred.credentialId : "") + "</div>" +
          '  <p class="ot-ed-spot-desc">' + (cred.description || "") + "</p>" +
          '  <div class="ot-ed-spot-skills">' + skillsHtml + "</div>" +
          '  <div class="ot-ed-spot-actions">' +
          '    <button type="button" class="ot-ed-btn ot-ed-btn--primary" data-open-cred="' + cred.id + '">' +
          '      <i class="ph ph-arrows-out-simple"></i><span>View Certificate</span>' +
          "    </button>" +
          '    <a href="' + activePlate.img + '" id="otSpotDownloadLink" download class="ot-ed-btn ot-ed-btn--ghost">' +
          '      <i class="ph ph-download-simple"></i><span>Download</span>' +
          "    </a>" +
          (cred.verifyUrl
            ? '<a href="' + cred.verifyUrl + '" target="_blank" rel="noopener noreferrer" class="ot-ed-btn ot-ed-btn--ghost"><i class="ph ph-seal-check"></i><span>Verify</span></a>'
            : "") +
          "  </div>" +
          "</div>";

        // Highlight matching gallery card
        featuredGrid.querySelectorAll(".ot-ed-piece").forEach(function (piece) {
          if (piece.getAttribute("data-cred-id") === cred.id) {
            piece.classList.add("is-selected");
          } else {
            piece.classList.remove("is-selected");
          }
        });

        // Wire spotlight controls
        spotlightEl.querySelectorAll("[data-open-cred]").forEach(function (trigger) {
          trigger.addEventListener("click", function () {
            window.otOpenCredentialById(cred.id);
          });
        });

        spotlightEl.querySelectorAll("[data-spot-plate]").forEach(function (tabBtn) {
          tabBtn.addEventListener("click", function () {
            activeGalleryPlateIdx = parseInt(tabBtn.getAttribute("data-spot-plate"), 10) || 0;
            var chosen = galleryItems[activeGalleryPlateIdx];
            var img = document.getElementById("otSpotMainImg");
            var tag = document.getElementById("otSpotPlateTag");
            var dateNode = document.getElementById("otSpotDateText");
            var dlNode = document.getElementById("otSpotDownloadLink");
            if (img) img.src = chosen.img;
            if (tag) tag.innerHTML = "PLATE " + plateNum + " &middot; " + chosen.label;
            if (dateNode) dateNode.textContent = chosen.date + (cred.credentialId ? " · ID: " + cred.credentialId : "");
            if (dlNode) dlNode.href = chosen.img;
            spotlightEl.querySelectorAll("[data-spot-plate]").forEach(function (b) {
              b.classList.remove("is-active");
            });
            tabBtn.classList.add("is-active");
          });
        });

        var prevBtn = document.getElementById("otSpotPrev");
        var nextBtn = document.getElementById("otSpotNext");
        if (prevBtn) {
          prevBtn.addEventListener("click", function () {
            var list = getVisibleVisualCreds();
            if (!list.length) return;
            var nextIdx = (posIndex - 1 + list.length) % list.length;
            activeGalleryPlateIdx = 0;
            renderSpotlight(list[nextIdx], true);
          });
        }
        if (nextBtn) {
          nextBtn.addEventListener("click", function () {
            var list = getVisibleVisualCreds();
            if (!list.length) return;
            var nextIdx = (posIndex + 1) % list.length;
            activeGalleryPlateIdx = 0;
            renderSpotlight(list[nextIdx], true);
          });
        }
      }

      if (animateSwap && !REDUCED_MOTION) {
        spotlightEl.classList.add("is-switching");
        setTimeout(function () {
          injectMarkup();
          spotlightEl.classList.remove("is-switching");
        }, 160);
      } else {
        injectMarkup();
      }
    }

    // Build Curated Asymmetric Gallery
    featuredGrid.innerHTML = "";
    visualCreds.forEach(function (cred, credIdx) {
      var piece = document.createElement("article");
      var layoutCls = cred.layout ? " ot-ed-piece--" + cred.layout : "";
      piece.className = "ot-ed-piece" + layoutCls + (cred.id === selectedVisualId ? " is-selected" : "");
      piece.setAttribute("data-cred-cat", cred.category);
      piece.setAttribute("data-cred-id", cred.id);
      piece.style.setProperty("--cert-run-delay", (-0.8 * credIdx).toFixed(2) + "s");

      var visualHtml = "";
      if (cred.layout === "triptych" && cred.gallery && cred.gallery.length >= 3) {
        visualHtml =
          '<div class="ot-ed-triptych-grid">' +
          cred.gallery
            .slice(0, 3)
            .map(function (g, idx) {
              return (
                '<div class="ot-ed-triptych-slot' +
                (idx === 0 ? " ot-ed-triptych-slot--wide" : "") +
                '">' +
                '<img src="' + g.img + '" alt="' + g.label + '" />' +
                "</div>"
              );
            })
            .join("") +
          '<div class="ot-ed-hover-veil"><span class="ot-ed-hover-pill">Feature Triptych</span></div>' +
          "</div>";
      } else if (cred.layout === "folio" && cred.gallery && cred.gallery.length >= 2) {
        visualHtml =
          '<div class="ot-ed-folio-strip">' +
          cred.gallery
            .map(function (g) {
              return (
                '<div class="ot-ed-folio-item">' +
                '<img src="' + g.img + '" alt="' + g.label + '" />' +
                '<span class="ot-ed-folio-cap">' + g.label + "</span>" +
                "</div>"
              );
            })
            .join("") +
          '<div class="ot-ed-hover-veil"><span class="ot-ed-hover-pill">Feature 4-Plate Suite</span></div>' +
          "</div>";
      } else {
        visualHtml =
          '<div class="ot-ed-piece-visual">' +
          '<img src="' + cred.image + '" alt="' + cred.title + '" />' +
          '<div class="ot-ed-hover-veil"><span class="ot-ed-hover-pill">Select Plate</span></div>' +
          "</div>";
      }

      piece.innerHTML =
        '<div class="ot-cert-edge-runner" aria-hidden="true"></div>' +
        '<div class="ot-cert-corners" aria-hidden="true">' +
        '  <span class="ot-cert-c ot-cert-c--tl"></span><span class="ot-cert-c ot-cert-c--tr"></span>' +
        '  <span class="ot-cert-c ot-cert-c--bl"></span><span class="ot-cert-c ot-cert-c--br"></span>' +
        "</div>" +
        visualHtml +
        '<div class="ot-ed-piece-meta">' +
        '  <div class="ot-ed-piece-top">' +
        '    <span class="ot-ed-piece-num">' + cred.num + " / " + cred.typeLabel + "</span>" +
        "    <span>" + cred.issuer + "</span>" +
        "  </div>" +
        '  <h3 class="ot-ed-piece-title">' + cred.title + "</h3>" +
        '  <div class="ot-ed-piece-foot">' +
        '    <span class="ot-ed-piece-date">' + cred.yearShort + "</span>" +
        '    <button type="button" class="ot-ed-piece-open" data-quick-open="' + cred.id + '">' +
        '      <i class="ph ph-arrows-out-simple"></i>' +
        "      <span>" + (cred.gallery && cred.gallery.length > 1 ? "Inspect (" + cred.gallery.length + ")" : "Inspect") + "</span>" +
        "    </button>" +
        "  </div>" +
        "</div>";

      // Clicking the card elevates it into the ~60% Featured Spotlight smoothly
      piece.addEventListener("click", function (e) {
        if (e.target.closest("[data-quick-open]")) return;
        activeGalleryPlateIdx = 0;
        renderSpotlight(cred, true);
      });

      var inspectBtn = piece.querySelector("[data-quick-open]");
      if (inspectBtn) {
        inspectBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          activeGalleryPlateIdx = 0;
          renderSpotlight(cred, false);
          window.otOpenCredentialById(cred.id);
        });
      }

      featuredGrid.appendChild(piece);
    });

    // Build Minimalist Distinctions Index (Non-Image Credentials — Not a Timeline)
    if (distinctionsEl && indexCreds.length) {
      distinctionsEl.innerHTML =
        '<div class="ot-ed-dist-head">Additional Hackathons &amp; Industry Simulations</div>' +
        '<div class="ot-ed-dist-grid">' +
        indexCreds
          .map(function (c) {
            return (
              '<div class="ot-ed-dist-row" role="button" tabindex="0" data-cred-cat="' + c.category + '" data-open-cred="' + c.id + '">' +
              '  <div class="ot-cert-corners" aria-hidden="true">' +
              '    <span class="ot-cert-c ot-cert-c--tl"></span><span class="ot-cert-c ot-cert-c--tr"></span>' +
              '    <span class="ot-cert-c ot-cert-c--bl"></span><span class="ot-cert-c ot-cert-c--br"></span>' +
              "  </div>" +
              '  <div>' +
              '    <div class="ot-ed-dist-issuer">' + c.issuer + " &middot; " + c.yearShort + "</div>" +
              '    <div class="ot-ed-dist-title">' + c.title + "</div>" +
              "  </div>" +
              '  <i class="ph ph-arrow-up-right" style="color:var(--cert-hi, #00d9ff);font-size:1.05rem;"></i>' +
              "</div>"
            );
          })
          .join("") +
        "</div>";

      distinctionsEl.querySelectorAll("[data-open-cred]").forEach(function (row) {
        row.addEventListener("click", function () {
          window.otOpenCredentialById(row.getAttribute("data-open-cred"));
        });
        row.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            window.otOpenCredentialById(row.getAttribute("data-open-cred"));
          }
        });
      });
    }

    // Initial Spotlight render
    renderSpotlight(visualCreds[0], false);

    // Pause border animations when #credentials is off-screen
    if ("IntersectionObserver" in window && section) {
      var credVisObs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            section.classList.toggle("is-cred-offscreen", !entry.isIntersecting);
          });
        },
        { rootMargin: "140px 0px" }
      );
      credVisObs.observe(section);
    }

    // Editorial Category Filtering
    if (filtersEl) {
      var filterButtons = filtersEl.querySelectorAll("[data-cred-filter]");
      filterButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          activeCategory = btn.getAttribute("data-cred-filter") || "all";
          filterButtons.forEach(function (b) {
            b.classList.remove("is-active");
            b.setAttribute("aria-pressed", "false");
          });
          btn.classList.add("is-active");
          btn.setAttribute("aria-pressed", "true");

          var visiblePlates = 0;
          var visibleDist = 0;
          featuredGrid.querySelectorAll("[data-cred-cat]").forEach(function (el) {
            var match = activeCategory === "all" || el.getAttribute("data-cred-cat") === activeCategory;
            el.classList.toggle("is-hidden-filter", !match);
            if (match) visiblePlates++;
          });

          if (distinctionsEl) {
            distinctionsEl.querySelectorAll("[data-cred-cat]").forEach(function (el) {
              var match = activeCategory === "all" || el.getAttribute("data-cred-cat") === activeCategory;
              el.classList.toggle("is-hidden-filter", !match);
              if (match) visibleDist++;
            });
            distinctionsEl.style.display = visibleDist > 0 ? "block" : "none";
          }

          if (countLabelEl) {
            countLabelEl.textContent =
              "SHOWING " + visiblePlates + " VISUAL PLATE" + (visiblePlates === 1 ? "" : "S") +
              (visibleDist > 0 ? " + " + visibleDist + " INDEX RECORD" + (visibleDist === 1 ? "" : "S") : "");
          }

          // Promote first visible visual certificate into Featured Spotlight
          var nextList = getVisibleVisualCreds();
          if (nextList.length) {
            var stillVisible = nextList.some(function (c) {
              return c.id === selectedVisualId;
            });
            if (!stillVisible) {
              activeGalleryPlateIdx = 0;
              renderSpotlight(nextList[0], true);
            } else {
              var cur = nextList.filter(function (c) {
                return c.id === selectedVisualId;
              })[0];
              renderSpotlight(cur, false);
            }
          }
        });
      });
    }

    // Refined Entrance Reveals (No opacity: 0 trap)
    if (!REDUCED_MOTION && typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
      gsap.from(spotlightEl, {
        y: 22,
        duration: 0.7,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: { trigger: spotlightEl, start: "top 92%", once: true }
      });
      gsap.from(featuredGrid.querySelectorAll(".ot-ed-piece"), {
        y: 20,
        duration: 0.55,
        stagger: 0.06,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: { trigger: featuredGrid, start: "top 94%", once: true }
      });
    }
  }

  /* ------------------------------------------------------------------------
     6. MODALS (PROJECT CASE STUDY & CV PREVIEW) + CONTACT + COPY EMAIL
     ------------------------------------------------------------------------ */
  function initModalsAndContact() {
    var projectModal = document.getElementById("projectDetailModal");
    var cvModal = document.getElementById("cvPreviewModal");
    var certModal = document.getElementById("certPreviewModal");

    function closeAllModals() {
      [projectModal, cvModal, certModal].forEach(function (m) {
        if (m) {
          m.classList.remove("is-open");
          m.setAttribute("aria-hidden", "true");
        }
      });
      document.body.style.overflow = "";
    }

    var currentModalCred = null;
    var currentZoomLevel = 1;

    function applyModalZoom(zoomVal) {
      currentZoomLevel = Math.max(1, Math.min(2.2, zoomVal));
      var imgEl = document.getElementById("otCertModalImg");
      var zoomRead = document.getElementById("otCertZoomRead");
      if (imgEl) {
        imgEl.style.transform = currentZoomLevel === 1 ? "" : "scale(" + currentZoomLevel.toFixed(2) + ")";
        imgEl.classList.toggle("is-zoomed", currentZoomLevel > 1);
      }
      if (zoomRead) {
        zoomRead.textContent = Math.round(currentZoomLevel * 100) + "%";
      }
    }

    function stepModalCredential(delta) {
      if (!currentModalCred || typeof window.otGetVisibleCredentials !== "function") return;
      var list = window.otGetVisibleCredentials();
      if (!list || !list.length) return;
      var curIdx = -1;
      for (var i = 0; i < list.length; i++) {
        if (list[i].id === currentModalCred.id) {
          curIdx = i;
          break;
        }
      }
      var nextIdx = curIdx < 0 ? 0 : (curIdx + delta + list.length) % list.length;
      openCredentialModal(list[nextIdx], 0);
    }

    function openCredentialModal(cred, initialPlateIdx) {
      if (!certModal || !cred) return;
      currentModalCred = cred;
      applyModalZoom(1);

      var counterEl = document.getElementById("otCertModalCounter");
      var imgBox = document.getElementById("otCertImgBox");
      var imgEl = document.getElementById("otCertModalImg");
      var orgEl = document.getElementById("otCertModalOrg");
      var titleEl = document.getElementById("otCertModalTitle");
      var dateEl = document.getElementById("otCertModalDate");
      var descEl = document.getElementById("otCertModalDesc");
      var skillsEl = document.getElementById("otCertModalSkills");
      var tabsEl = document.getElementById("otCertGalleryTabs");
      var dlBtn = document.getElementById("otCertDownloadBtn");
      var verifyBtn = document.getElementById("otCertVerifyBtn");

      var visList = typeof window.otGetVisibleCredentials === "function" ? window.otGetVisibleCredentials() : [];
      var visPos = -1;
      for (var k = 0; k < visList.length; k++) {
        if (visList[k].id === cred.id) {
          visPos = k;
          break;
        }
      }
      if (counterEl) {
        counterEl.textContent =
          visPos >= 0
            ? "PLATE " + String(visPos + 1).padStart(2, "0") + " / " + String(visList.length).padStart(2, "0")
            : cred.num + " · ARCHIVE RECORD";
      }

      if (orgEl) orgEl.textContent = cred.issuer + " · " + cred.typeLabel;
      if (titleEl) titleEl.textContent = cred.title;
      if (dateEl) dateEl.textContent = cred.dateText + (cred.credentialId ? " · ID: " + cred.credentialId : "");
      if (descEl) descEl.textContent = cred.description || "";

      if (skillsEl) {
        skillsEl.innerHTML = "";
        (cred.skills || []).forEach(function (sk) {
          var pill = document.createElement("span");
          pill.className = "ot-ed-skill-chip";
          pill.textContent = sk;
          skillsEl.appendChild(pill);
        });
      }

      function showGalleryItem(imgUrl, subDate) {
        applyModalZoom(1);
        if (imgEl && imgBox) {
          imgEl.src = imgUrl;
          imgEl.alt = cred.title + " certificate";
          imgBox.style.display = "flex";
        }
        if (dlBtn) {
          dlBtn.href = imgUrl;
          dlBtn.style.display = "inline-flex";
        }
        if (dateEl && subDate) {
          dateEl.textContent = subDate + (cred.credentialId ? " · ID: " + cred.credentialId : "");
        }
      }

      var startIdx = typeof initialPlateIdx === "number" ? initialPlateIdx : 0;

      if (tabsEl) {
        tabsEl.innerHTML = "";
        if (cred.gallery && cred.gallery.length > 1) {
          if (startIdx >= cred.gallery.length) startIdx = 0;
          tabsEl.style.display = "flex";
          cred.gallery.forEach(function (item, idx) {
            var tab = document.createElement("button");
            tab.type = "button";
            tab.className = "ot-ed-spot-thumb" + (idx === startIdx ? " is-active" : "");
            tab.innerHTML = '<img src="' + item.img + '" alt="' + item.label + '" /><span>' + item.label + "</span>";
            tab.addEventListener("click", function () {
              tabsEl.querySelectorAll(".ot-ed-spot-thumb").forEach(function (b) {
                b.classList.remove("is-active");
              });
              tab.classList.add("is-active");
              showGalleryItem(item.img, item.date);
            });
            tabsEl.appendChild(tab);
          });
          showGalleryItem(cred.gallery[startIdx].img, cred.gallery[startIdx].date);
        } else {
          tabsEl.style.display = "none";
          if (cred.image) {
            showGalleryItem(cred.image, cred.dateText);
          } else if (imgBox) {
            imgBox.style.display = "none";
            if (dlBtn) dlBtn.style.display = "none";
          }
        }
      } else if (cred.image && imgEl && imgBox) {
        showGalleryItem(cred.image, null);
      } else if (imgBox) {
        imgBox.style.display = "none";
        if (dlBtn) dlBtn.style.display = "none";
      }

      if (verifyBtn) {
        if (cred.verifyUrl) {
          verifyBtn.href = cred.verifyUrl;
          verifyBtn.style.display = "inline-flex";
        } else {
          verifyBtn.style.display = "none";
        }
      }

      var prevBtnModal = document.getElementById("otCertPrevBtn");
      var nextBtnModal = document.getElementById("otCertNextBtn");
      var showNav = visPos >= 0 && visList.length > 1;
      if (prevBtnModal) prevBtnModal.style.display = showNav ? "inline-flex" : "none";
      if (nextBtnModal) nextBtnModal.style.display = showNav ? "inline-flex" : "none";

      certModal.classList.add("is-open");
      certModal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    window.otOpenCredentialModal = openCredentialModal;

    var modalPrevBtn = document.getElementById("otCertPrevBtn");
    var modalNextBtn = document.getElementById("otCertNextBtn");
    var modalZoomIn = document.getElementById("otCertZoomInBtn");
    var modalZoomOut = document.getElementById("otCertZoomOutBtn");
    var modalZoomReset = document.getElementById("otCertZoomResetBtn");
    var modalImgEl = document.getElementById("otCertModalImg");

    if (modalPrevBtn) modalPrevBtn.addEventListener("click", function () { stepModalCredential(-1); });
    if (modalNextBtn) modalNextBtn.addEventListener("click", function () { stepModalCredential(1); });
    if (modalZoomIn) modalZoomIn.addEventListener("click", function () { applyModalZoom(currentZoomLevel + 0.35); });
    if (modalZoomOut) modalZoomOut.addEventListener("click", function () { applyModalZoom(currentZoomLevel - 0.35); });
    if (modalZoomReset) modalZoomReset.addEventListener("click", function () { applyModalZoom(1); });
    if (modalImgEl) {
      modalImgEl.addEventListener("click", function () {
        applyModalZoom(currentZoomLevel > 1 ? 1 : 1.7);
      });
    }

    function openProjectModal(projectId) {
      var data = CASE_STUDIES[projectId];
      if (!data || !projectModal) return;

      projectModal.querySelector("[data-modal-category]").textContent = data.category;
      projectModal.querySelector("[data-modal-title]").textContent = data.title;
      projectModal.querySelector("[data-modal-subtitle]").textContent = data.subtitle;
      projectModal.querySelector("[data-modal-summary]").textContent = data.summary;

      var img = projectModal.querySelector("[data-modal-img]");
      if (img) {
        img.src = data.image;
        img.alt = data.title + " preview";
      }

      var highlightsEl = projectModal.querySelector("[data-modal-highlights]");
      if (highlightsEl) {
        highlightsEl.innerHTML = "";
        data.highlights.forEach(function (h) {
          var li = document.createElement("li");
          li.textContent = h;
          highlightsEl.appendChild(li);
        });
      }

      var metricsEl = projectModal.querySelector("[data-modal-metrics]");
      if (metricsEl) {
        metricsEl.innerHTML = "";
        data.metrics.forEach(function (m) {
          var box = document.createElement("div");
          box.className = "ot-modal-metric";
          box.innerHTML = "<strong></strong><span></span>";
          box.querySelector("strong").textContent = m.value;
          box.querySelector("span").textContent = m.label;
          metricsEl.appendChild(box);
        });
      }

      var stackEl = projectModal.querySelector("[data-modal-stack]");
      if (stackEl) {
        stackEl.innerHTML = "";
        data.stack.forEach(function (t) {
          var pill = document.createElement("span");
          pill.className = "ot-tech-pill";
          pill.textContent = t;
          stackEl.appendChild(pill);
        });
      }

      var liveBtn = projectModal.querySelector("[data-modal-live]");
      if (liveBtn) {
        if (data.liveUrl) {
          liveBtn.href = data.liveUrl;
          liveBtn.style.display = "inline-flex";
        } else {
          liveBtn.style.display = "none";
        }
      }

      var githubBtn = projectModal.querySelector("[data-modal-github]");
      if (githubBtn) {
        githubBtn.href = data.githubUrl || "https://github.com/Samrudhi-J07";
      }

      projectModal.classList.add("is-open");
      projectModal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    document.querySelectorAll("[data-project-id]").forEach(function (trigger) {
      trigger.addEventListener("click", function (e) {
        e.preventDefault();
        openProjectModal(trigger.getAttribute("data-project-id"));
      });
    });

    document.querySelectorAll("[data-open-cv]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        if (!cvModal) return;
        cvModal.classList.add("is-open");
        cvModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
      });
    });

    document.querySelectorAll("[data-close-modal]").forEach(function (btn) {
      btn.addEventListener("click", closeAllModals);
    });

    [projectModal, cvModal, certModal].forEach(function (backdrop) {
      if (!backdrop) return;
      backdrop.addEventListener("click", function (e) {
        if (e.target === backdrop) closeAllModals();
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeAllModals();
      if (certModal && certModal.classList.contains("is-open")) {
        if (e.key === "ArrowLeft") stepModalCredential(-1);
        if (e.key === "ArrowRight") stepModalCredential(1);
      }
    });

    var printBtn = document.getElementById("otPrintCvBtn");
    if (printBtn) {
      printBtn.addEventListener("click", function () {
        window.print();
      });
    }

    function copyToClipboardWithFallback(text, onDone, onFail) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(onDone, function () {
          fallbackCopy(text, onDone, onFail);
        });
      } else {
        fallbackCopy(text, onDone, onFail);
      }
    }

    function fallbackCopy(text, onDone, onFail) {
      try {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        var ok = document.execCommand("copy");
        document.body.removeChild(ta);
        if (ok) onDone();
        else onFail();
      } catch (err) {
        onFail();
      }
    }

    var copiedTimer = null;
    document.querySelectorAll("[data-copy-email]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        var email = btn.getAttribute("data-copy-email") || "samrudhi.jadhav071023@gmail.com";
        var badge = document.getElementById("otEmailCopiedBadge");
        var icon = document.getElementById("otCopyEmailIcon");

        copyToClipboardWithFallback(
          email,
          function () {
            showToast("Copied email: " + email);
            btn.classList.add("is-copied");
            setTimeout(function () {
              btn.classList.remove("is-copied");
            }, 2200);
            if (badge) {
              badge.classList.add("is-visible");
              clearTimeout(copiedTimer);
              copiedTimer = setTimeout(function () {
                badge.classList.remove("is-visible");
              }, 2600);
            }
            if (icon) {
              icon.className = "ph-bold ph-check";
              setTimeout(function () {
                icon.className = "ph ph-copy";
              }, 2200);
            }
          },
          function () {
            showToast("Email: " + email);
          }
        );
      });
    });

    initContactLab();
  }

  /* ------------------------------------------------------------------------
     6B. FUTURISTIC AI LAB CONTACT EXPERIENCE & ANIMATED FOOTER
     ------------------------------------------------------------------------ */
  function initContactLab() {
    var section = document.getElementById("contact");
    var footer = document.getElementById("otFooter");
    if (!section) return;

    var cleanups = [];

    // 1. Scroll Reveal via IntersectionObserver (once per element)
    var revealNodes = [];
    section.querySelectorAll(".ot-lab-reveal").forEach(function (n) {
      revealNodes.push(n);
    });
    if (footer && footer.classList.contains("ot-lab-reveal")) {
      revealNodes.push(footer);
    }

    if (REDUCED_MOTION || !("IntersectionObserver" in window)) {
      revealNodes.forEach(function (el) {
        el.classList.add("is-in");
      });
    } else {
      var revealObs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in");
              revealObs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealNodes.forEach(function (el, idx) {
        el.style.transitionDelay = (Math.min(idx, 3) * 0.08).toFixed(2) + "s";
        revealObs.observe(el);
      });
      cleanups.push(function () {
        revealObs.disconnect();
      });
    }

    // 1B. Smooth Rotating Availability Text
    var availRotEl = document.getElementById("otAvailRotateText");
    if (availRotEl && !REDUCED_MOTION) {
      var availRoles = [
        "AI/ML Engineering Roles",
        "Applied Data Science Internships",
        "Generative AI & RAG Collaborations"
      ];
      var availIdx = 0;
      var availTimer = setInterval(function () {
        availRotEl.classList.add("is-switching");
        setTimeout(function () {
          availIdx = (availIdx + 1) % availRoles.length;
          availRotEl.textContent = availRoles[availIdx];
          availRotEl.classList.remove("is-switching");
        }, 320);
      }, 3400);
      cleanups.push(function () {
        clearInterval(availTimer);
      });
    }

    // 2. Terminal Typing Animation
    var termEl = document.getElementById("otContactTerminalText");
    if (termEl && !REDUCED_MOTION) {
      var phrases = [
        "Initializing communication protocol...",
        "AI systems ready.",
        "Developer profile loaded.",
        "Waiting for collaboration..."
      ];
      var pIdx = 0;
      var charIdx = 0;
      var deleting = false;
      var termTimer = null;

      function stepTerminal() {
        var current = phrases[pIdx];
        if (!deleting) {
          charIdx++;
          termEl.textContent = current.slice(0, charIdx);
          if (charIdx >= current.length) {
            deleting = true;
            termTimer = setTimeout(stepTerminal, 1750);
          } else {
            termTimer = setTimeout(stepTerminal, 44);
          }
        } else {
          charIdx--;
          termEl.textContent = current.slice(0, Math.max(charIdx, 0));
          if (charIdx <= 0) {
            deleting = false;
            pIdx = (pIdx + 1) % phrases.length;
            termTimer = setTimeout(stepTerminal, 320);
          } else {
            termTimer = setTimeout(stepTerminal, 24);
          }
        }
      }

      termTimer = setTimeout(stepTerminal, 450);
      cleanups.push(function () {
        clearTimeout(termTimer);
      });
    }

    // 3. Holographic AI Orb Mouse & Form Reactivity
    var orbWrap = document.getElementById("otLabOrbWrap");
    var orbCore = document.getElementById("otLabOrbCore");
    var formCard = document.getElementById("otLabFormCard");
    if (orbWrap && formCard) {
      var onFormEnter = function () {
        orbWrap.classList.add("is-form-active");
      };
      var onFormLeave = function () {
        if (!formCard.contains(document.activeElement)) {
          orbWrap.classList.remove("is-form-active");
        }
      };
      formCard.addEventListener("mouseenter", onFormEnter);
      formCard.addEventListener("focusin", onFormEnter);
      formCard.addEventListener("mouseleave", onFormLeave);
      formCard.addEventListener("focusout", onFormLeave);
      cleanups.push(function () {
        formCard.removeEventListener("mouseenter", onFormEnter);
        formCard.removeEventListener("focusin", onFormEnter);
        formCard.removeEventListener("mouseleave", onFormLeave);
        formCard.removeEventListener("focusout", onFormLeave);
      });
    }

    if (orbWrap && orbCore && !IS_TOUCH && !REDUCED_MOTION) {
      var onSectionMove = function (e) {
        var rect = section.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        var nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        var ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        orbCore.style.transform =
          "translate3d(" +
          (nx * 8).toFixed(1) +
          "px, " +
          (ny * 8).toFixed(1) +
          "px, 0) scale(" +
          (orbWrap.classList.contains("is-form-active") ? "1.09" : "1") +
          ")";
      };
      var onSectionLeave = function () {
        orbCore.style.transform = "";
      };
      section.addEventListener("mousemove", onSectionMove);
      section.addEventListener("mouseleave", onSectionLeave);
      cleanups.push(function () {
        section.removeEventListener("mousemove", onSectionMove);
        section.removeEventListener("mouseleave", onSectionLeave);
      });
    }

    // 4. Magnetic Interactive Buttons + Click Feedback
    var magButtons = document.querySelectorAll(".ot-lab-mag-btn");
    magButtons.forEach(function (btn) {
      var onClickPulse = function () {
        btn.classList.add("is-clicked");
        setTimeout(function () {
          btn.classList.remove("is-clicked");
        }, 160);
      };
      btn.addEventListener("click", onClickPulse);
      cleanups.push(function () {
        btn.removeEventListener("click", onClickPulse);
      });

      if (!IS_TOUCH && !REDUCED_MOTION) {
        var onMagMove = function (e) {
          var r = btn.getBoundingClientRect();
          if (!r.width || !r.height) return;
          var dx = ((e.clientX - r.left) / r.width - 0.5) * 10;
          var dy = ((e.clientY - r.top) / r.height - 0.5) * 8;
          btn.style.transform = "translate3d(" + dx.toFixed(1) + "px, " + dy.toFixed(1) + "px, 0)";
        };
        var onMagLeave = function () {
          btn.style.transform = "";
        };
        btn.addEventListener("mousemove", onMagMove);
        btn.addEventListener("mouseleave", onMagLeave);
        cleanups.push(function () {
          btn.removeEventListener("mousemove", onMagMove);
          btn.removeEventListener("mouseleave", onMagLeave);
        });
      }
    });

    // 5. Interactive Neural Network Background Canvas (Viewport-Gated)
    var canvas = document.getElementById("otContactNeuralCanvas");
    if (canvas && !REDUCED_MOTION) {
      var ctx = canvas.getContext("2d");
      var isVis = false;
      var rafRunning = false;
      var rafId = 0;
      var pointer = { x: -9999, y: -9999 };
      var nodeCount = IS_TOUCH || window.innerWidth < 768 ? 16 : 30;
      var nodes = [];

      function sizeCanvas() {
        canvas.width = section.clientWidth || 900;
        canvas.height = section.clientHeight || 640;
      }
      sizeCanvas();

      for (var i = 0; i < nodeCount; i++) {
        nodes.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.42,
          vy: (Math.random() - 0.5) * 0.42,
          r: 1.4 + Math.random() * 1.4,
          pulsePhase: Math.random() * Math.PI * 2
        });
      }

      var onResize = function () {
        sizeCanvas();
      };
      var onPointerMove = function (e) {
        var r = canvas.getBoundingClientRect();
        pointer.x = e.clientX - r.left;
        pointer.y = e.clientY - r.top;
      };
      var onPointerLeave = function () {
        pointer.x = -9999;
        pointer.y = -9999;
      };

      window.addEventListener("resize", onResize);
      if (!IS_TOUCH) {
        section.addEventListener("mousemove", onPointerMove);
        section.addEventListener("mouseleave", onPointerLeave);
      }

      function renderNeural(ts) {
        if (!isVis || document.hidden || !ctx) {
          rafRunning = false;
          return;
        }
        var w = canvas.width;
        var h = canvas.height;
        ctx.clearRect(0, 0, w, h);

        for (var a = 0; a < nodes.length; a++) {
          var n = nodes[a];
          if (!IS_TOUCH && pointer.x > -1000) {
            var pdx = n.x - pointer.x;
            var pdy = n.y - pointer.y;
            var dist = Math.sqrt(pdx * pdx + pdy * pdy);
            if (dist > 0 && dist < 130) {
              var force = (130 - dist) / 130;
              n.x += (pdx / dist) * force * 0.65;
              n.y += (pdy / dist) * force * 0.65;
            }
          }

          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 10 || n.x > w - 10) n.vx *= -1;
          if (n.y < 10 || n.y > h - 10) n.vy *= -1;
          n.x = Math.max(8, Math.min(w - 8, n.x));
          n.y = Math.max(8, Math.min(h - 8, n.y));
        }

        var maxLink = IS_TOUCH ? 120 : 145;
        for (var i2 = 0; i2 < nodes.length; i2++) {
          var ni = nodes[i2];
          for (var j = i2 + 1; j < nodes.length; j++) {
            var nj = nodes[j];
            var dx = nj.x - ni.x;
            var dy = nj.y - ni.y;
            var d2 = Math.sqrt(dx * dx + dy * dy);
            if (d2 < maxLink) {
              var alpha = (1 - d2 / maxLink) * 0.24;
              ctx.strokeStyle = "rgba(0, 229, 212, " + alpha.toFixed(3) + ")";
              ctx.lineWidth = 0.9;
              ctx.beginPath();
              ctx.moveTo(ni.x, ni.y);
              ctx.lineTo(nj.x, nj.y);
              ctx.stroke();

              // Flowing cyan data pulse on selected edges
              if ((i2 + j) % 5 === 0) {
                var flowT = ((ts * 0.00045 + i2 * 0.17) % 1);
                var fx = ni.x + dx * flowT;
                var fy = ni.y + dy * flowT;
                ctx.fillStyle = "rgba(75, 255, 241, 0.55)";
                ctx.beginPath();
                ctx.arc(fx, fy, 1.35, 0, Math.PI * 2);
                ctx.fill();
              }
            }
          }

          var nodePulse = 0.65 + 0.35 * Math.sin(ts * 0.002 + ni.pulsePhase);
          if (i2 % 6 === 0) {
            ctx.strokeStyle = "rgba(0, 229, 212, " + (0.22 * nodePulse).toFixed(3) + ")";
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.arc(ni.x, ni.y, ni.r * 3.4, 0, Math.PI * 2);
            ctx.stroke();
          }

          ctx.fillStyle = "rgba(16, 185, 129, " + (0.45 + 0.25 * nodePulse).toFixed(3) + ")";
          ctx.beginPath();
          ctx.arc(ni.x, ni.y, ni.r, 0, Math.PI * 2);
          ctx.fill();
        }

        rafId = requestAnimationFrame(renderNeural);
      }

      if ("IntersectionObserver" in window) {
        var canvasObs = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              isVis = entry.isIntersecting;
              if (isVis && !rafRunning) {
                rafRunning = true;
                rafId = requestAnimationFrame(renderNeural);
              }
            });
          },
          { rootMargin: "90px 0px" }
        );
        canvasObs.observe(section);
        cleanups.push(function () {
          canvasObs.disconnect();
        });
      } else {
        isVis = true;
        rafRunning = true;
        rafId = requestAnimationFrame(renderNeural);
      }

      cleanups.push(function () {
        cancelAnimationFrame(rafId);
        window.removeEventListener("resize", onResize);
        section.removeEventListener("mousemove", onPointerMove);
        section.removeEventListener("mouseleave", onPointerLeave);
      });
    }

    // 6. Interactive Contact Options (Quick Message Intents)
    var intentChips = section.querySelectorAll("[data-intent-msg]");
    var msgField = document.getElementById("otContactMsg");
    var selectedTopic = "AI/ML Portfolio Inquiry";

    intentChips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        intentChips.forEach(function (c) {
          c.classList.remove("is-active");
        });
        chip.classList.add("is-active");
        selectedTopic = chip.getAttribute("data-intent-subject") || selectedTopic;

        if (msgField) {
          msgField.value = chip.getAttribute("data-intent-msg") || "";
          msgField.dispatchEvent(new Event("input", { bubbles: true }));
          msgField.focus();
          msgField.classList.remove("is-invalid");
          var msgErr = document.getElementById("otMsgError");
          if (msgErr) msgErr.textContent = "";
        }
      });
    });

    // 7. Form Validation, Floating Labels, Signal Beam & Honest Delivery/Mailto Handling
    var contactForm = document.getElementById("otContactForm");
    if (contactForm) {
      var nameInput = document.getElementById("otContactName");
      var emailInput = document.getElementById("otContactEmail");
      var submitBtn = document.getElementById("otContactSubmitBtn");
      var submitLabel = document.getElementById("otSubmitLabel");
      var feedbackEl = document.getElementById("otContactFeedback");
      var nameErrEl = document.getElementById("otNameError");
      var emailErrEl = document.getElementById("otEmailError");
      var msgErrEl = document.getElementById("otMsgError");
      var msgCounterEl = document.getElementById("otMsgCounter");
      var protocolHintEl = document.getElementById("otFormProtocolHint");
      var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

      function syncFieldState(input) {
        if (!input) return;
        var wrap = input.closest(".ot-lab-field--floating");
        if (wrap) {
          wrap.classList.toggle("has-value", input.value.trim().length > 0);
        }
      }

      function validateSingleField(input, errEl, kind, showErr) {
        if (!input) return true;
        var val = input.value.trim();
        var ok = true;
        var msg = "";
        if (kind === "name") {
          ok = val.length >= 2;
          msg = "Please enter your name (at least 2 characters).";
        } else if (kind === "email") {
          ok = emailRegex.test(val);
          msg = "Please enter a valid email address.";
        } else if (kind === "msg") {
          ok = val.length >= 10;
          msg = "Please enter a message (at least 10 characters).";
        }
        if (ok) {
          input.classList.remove("is-invalid");
          if (val.length > 0) input.classList.add("is-valid");
          if (errEl) errEl.textContent = "";
        } else {
          input.classList.remove("is-valid");
          if (showErr) {
            input.classList.add("is-invalid");
            if (errEl) errEl.textContent = msg;
          }
        }
        return ok;
      }

      function updateMsgCounter() {
        if (!msgField || !msgCounterEl) return;
        var len = msgField.value.trim().length;
        msgCounterEl.textContent = len + " / 10+ chars";
        msgCounterEl.classList.toggle("is-met", len >= 10);
      }

      [
        { el: nameInput, err: nameErrEl, kind: "name" },
        { el: emailInput, err: emailErrEl, kind: "email" },
        { el: msgField, err: msgErrEl, kind: "msg" }
      ].forEach(function (cfg) {
        if (!cfg.el) return;
        syncFieldState(cfg.el);
        cfg.el.addEventListener("input", function () {
          syncFieldState(cfg.el);
          if (cfg.kind === "msg") updateMsgCounter();
          if (cfg.el.classList.contains("is-invalid") || cfg.el.value.trim().length > 0) {
            validateSingleField(cfg.el, cfg.err, cfg.kind, cfg.el.classList.contains("is-invalid"));
          }
        });
        cfg.el.addEventListener("blur", function () {
          syncFieldState(cfg.el);
          if (cfg.el.value.trim().length > 0) {
            validateSingleField(cfg.el, cfg.err, cfg.kind, true);
          }
        });
      });
      updateMsgCounter();

      contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        var nameOk = validateSingleField(nameInput, nameErrEl, "name", true);
        var emailOk = validateSingleField(emailInput, emailErrEl, "email", true);
        var msgOk = validateSingleField(msgField, msgErrEl, "msg", true);
        var valid = nameOk && emailOk && msgOk;

        if (feedbackEl) {
          feedbackEl.hidden = true;
          feedbackEl.className = "ot-lab-feedback";
          feedbackEl.innerHTML = "";
        }

        if (!valid) {
          if (feedbackEl) {
            feedbackEl.hidden = false;
            feedbackEl.className = "ot-lab-feedback is-error";
            feedbackEl.innerHTML = "<span>Please fix the highlighted fields before sending.</span>";
          }
          return;
        }

        var nameVal = nameInput.value.trim();
        var emailVal = emailInput.value.trim();
        var msgVal = msgField.value.trim();

        if (formCard) formCard.classList.add("is-transmitting");
        if (protocolHintEl) protocolHintEl.textContent = "Transmitting Signal...";
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.classList.remove("is-success");
          submitBtn.classList.add("is-loading");
        }
        if (submitLabel) submitLabel.textContent = "Transmitting Signal...";

        var subject = "[" + selectedTopic + "] Message from " + nameVal;
        var body =
          "Name: " + nameVal + "\n" +
          "Reply Email: " + emailVal + "\n" +
          "Topic: " + selectedTopic + "\n\n" +
          msgVal;
        var mailtoHref =
          "mailto:samrudhi.jadhav071023@gmail.com?subject=" +
          encodeURIComponent(subject) +
          "&body=" +
          encodeURIComponent(body);
        var endpoint = contactForm.getAttribute("data-endpoint");

        function finishError(msgHtml) {
          if (formCard) formCard.classList.remove("is-transmitting");
          if (protocolHintEl) protocolHintEl.textContent = "Transmission Requires Retry";
          if (submitBtn) {
            submitBtn.classList.remove("is-loading", "is-success");
            submitBtn.disabled = false;
          }
          if (submitLabel) submitLabel.textContent = "Send Message";
          if (feedbackEl) {
            feedbackEl.hidden = false;
            feedbackEl.className = "ot-lab-feedback is-error";
            feedbackEl.innerHTML = msgHtml;
          }
        }

        if (endpoint) {
          fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ name: nameVal, email: emailVal, topic: selectedTopic, message: msgVal })
          })
            .then(function (res) {
              if (!res.ok) throw new Error("HTTP " + res.status);
              if (formCard) formCard.classList.remove("is-transmitting");
              if (protocolHintEl) protocolHintEl.textContent = "Signal Delivered";
              if (submitBtn) {
                submitBtn.classList.remove("is-loading");
                submitBtn.classList.add("is-success");
                submitBtn.disabled = false;
              }
              if (submitLabel) submitLabel.textContent = "Message Sent";
              if (feedbackEl) {
                feedbackEl.hidden = false;
                feedbackEl.className = "ot-lab-feedback is-success";
                feedbackEl.innerHTML = "<span>Message delivered to <strong>samrudhi.jadhav071023@gmail.com</strong>.</span>";
              }
              showToast("Message delivered!");
            })
            .catch(function () {
              finishError(
                '<span>Unable to deliver automatically right now. Send via <a href="' +
                  mailtoHref +
                  '">your email client</a> or copy <code>samrudhi.jadhav071023@gmail.com</code>.</span>'
              );
            });
          return;
        }

        setTimeout(function () {
          try {
            var link = document.createElement("a");
            link.href = mailtoHref;
            link.style.display = "none";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            if (formCard) formCard.classList.remove("is-transmitting");
            if (protocolHintEl) protocolHintEl.textContent = "Mail App Handoff Ready";
            if (submitBtn) {
              submitBtn.classList.remove("is-loading");
              submitBtn.classList.add("is-success");
              submitBtn.disabled = false;
            }
            if (submitLabel) submitLabel.textContent = "Mail App Opened";

            if (feedbackEl) {
              feedbackEl.hidden = false;
              feedbackEl.className = "ot-lab-feedback is-success";
              feedbackEl.innerHTML =
                "<span>Draft opened in your mail client for <strong>samrudhi.jadhav071023@gmail.com</strong> — send it there to complete delivery.</span>" +
                '<span class="ot-lab-feedback-actions">' +
                '<button type="button" class="ot-lab-copy-payload-btn" id="otCopyDraftPayloadBtn">Copy Message</button>' +
                '<a href="' + mailtoHref + '">Open Mail App Again</a>' +
                "</span>";
              var copyPayloadBtn = document.getElementById("otCopyDraftPayloadBtn");
              if (copyPayloadBtn) {
                copyPayloadBtn.addEventListener("click", function () {
                  copyToClipboardWithFallback(
                    "To: samrudhi.jadhav071023@gmail.com\nSubject: " + subject + "\n\n" + body,
                    function () {
                      copyPayloadBtn.textContent = "Copied!";
                      showToast("Message text copied to clipboard");
                    },
                    function () {
                      showToast("Please copy text from the form fields");
                    }
                  );
                });
              }
            }
            showToast("Email draft opened for samrudhi.jadhav071023@gmail.com");

            setTimeout(function () {
              if (submitBtn) submitBtn.classList.remove("is-success");
              if (submitLabel) submitLabel.textContent = "Send Message";
              if (protocolHintEl) protocolHintEl.textContent = "Direct Mail Protocol Ready";
            }, 3400);
          } catch (err) {
            finishError(
              '<span>Could not open your mail app automatically. Email <a href="' +
                mailtoHref +
                '">samrudhi.jadhav071023@gmail.com</a> directly.</span>'
            );
          }
        }, 460);
      });
    }

    // 8. Smooth Back-to-Top Button
    var backToTopBtn = document.getElementById("otBackToTop");
    if (backToTopBtn) {
      backToTopBtn.addEventListener("click", function () {
        window.scrollTo({
          top: 0,
          behavior: REDUCED_MOTION ? "auto" : "smooth"
        });
      });
    }

    // Cleanup on unload
    window.addEventListener("pagehide", function () {
      cleanups.forEach(function (fn) {
        try {
          fn();
        } catch (e) {}
      });
    });
  }

  /* ------------------------------------------------------------------------
     BOOT ALL MODULES
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", function () {
    initPreloaderAndOffcanvas();
    initWebGLSmoke();
    initAmbientParticlesAndGlow();
    initParallaxAndTilt();
    initHeroRoleRotator();
    init3DProjectGallery();
    initScrollAndNav();
    initAbout3DExperience();
    initExperienceTimeline3D();
    initSkillConstellation();
    initCredentialsShowcase();
    initModalsAndContact();
    if (typeof ScrollTrigger !== "undefined") {
      setTimeout(function () {
        ScrollTrigger.refresh();
      }, 150);
    }
  });
})();
