/* ==========================================================================
   AI LAB ADVANCED INTERACTIVE MODULES
   1. AI Portfolio Assistant (Grounded Portfolio/Resume Q&A)
   2. Skill Universe Node Evidence Linker
   3. Live GitHub Integration (@Samrudhi-J07)
   4. Project Architecture Explorer + Genuine Metrics
   5. Interactive 3D Achievement Wall
   6. Interactive Resume Viewer Tabs & Summary Copy
   7. Optional Voice Introduction (Web Speech + Waveform Canvas)
   8. Code Playground (Python RAG Cosine / SQL Window / ML Fit Canvas)
   9. Text Scrambling, SVG Line Drawing & Reveal Triggers
   ========================================================================== */

(function () {
  "use strict";

  var REDUCED_MOTION =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var IS_TOUCH = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ------------------------------------------------------------------------
     9. ADVANCED MOTION: TEXT SCRAMBLE & SVG LINE DRAW TRIGGERS
     ------------------------------------------------------------------------ */
  function scrambleElementText(el) {
    if (!el || REDUCED_MOTION || el.dataset.scrambledDone === "1") return;
    el.dataset.scrambledDone = "1";
    var original = el.textContent;
    var glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_";
    var frame = 0;
    var total = 16;

    var timer = setInterval(function () {
      frame++;
      var ratio = frame / total;
      var out = "";
      for (var i = 0; i < original.length; i++) {
        var ch = original[i];
        if (ch === " " || ch === "/" || i / original.length < ratio) {
          out += ch;
        } else {
          out += glyphs[Math.floor(Math.random() * glyphs.length)];
        }
      }
      el.textContent = out;
      if (frame >= total) {
        clearInterval(timer);
        el.textContent = original;
      }
    }, 28);
  }

  function initMotionEnhancements() {
    var scrambleEls = document.querySelectorAll(".ot-lab-scramble");
    var reveals = document.querySelectorAll("#ai-lab .ot-lab-reveal");

    if (REDUCED_MOTION || !("IntersectionObserver" in window)) {
      reveals.forEach(function (el) {
        el.classList.add("is-in");
      });
      var st = document.getElementById("otArchStage");
      if (st) st.classList.add("is-drawn");
      return;
    }

    var obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          if (entry.target.id === "otArchModule") {
            var stage = document.getElementById("otArchStage");
            if (stage) stage.classList.add("is-drawn");
          }
          if (entry.target.classList.contains("ot-lab-scramble")) {
            scrambleElementText(entry.target);
          }
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );

    reveals.forEach(function (el) {
      obs.observe(el);
    });
    scrambleEls.forEach(function (el) {
      obs.observe(el);
      el.addEventListener("mouseenter", function () {
        el.dataset.scrambledDone = "0";
        scrambleElementText(el);
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. OPTIONAL VOICE INTRODUCTION (SpeechSynthesis + Waveform Canvas)
     ------------------------------------------------------------------------ */
  function initVoiceIntro() {
    var box = document.getElementById("otVoiceIntro");
    var toggleBtn = document.getElementById("otVoiceToggleBtn");
    var playIcon = document.getElementById("otVoicePlayIcon");
    var statusEl = document.getElementById("otVoiceStatus");
    var canvas = document.getElementById("otVoiceWaveCanvas");
    var captionBtn = document.getElementById("otVoiceTranscriptBtn");
    var transcriptEl = document.getElementById("otVoiceTranscript");

    if (!box || !toggleBtn || !canvas) return;

    var ctx = canvas.getContext("2d");
    var isPlaying = false;
    var rafId = 0;
    var phase = 0;
    var simTimer = null;

    var INTRO_TEXT =
      "Hi, I am Samrudhi Jadhav, an AI and Data Science Engineering student at MMIT Pune with a 9.71 CGPA. I build multilingual voice agents like VaaniFlow AI, grounded RAG pipelines, CNN vision models, and executive Power BI analytics.";

    function drawWave(active) {
      if (!ctx) return;
      var w = canvas.width;
      var h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      var barCount = 30;
      var gap = w / barCount;
      for (var i = 0; i < barCount; i++) {
        var norm = i / barCount;
        var amp = active
          ? 0.25 + 0.72 * Math.abs(Math.sin(phase + i * 0.45) * Math.cos(phase * 0.55 + norm * 3.1))
          : 0.16 + 0.24 * Math.abs(Math.sin(i * 0.52));
        var bh = Math.max(4, amp * (h - 4));
        var y = (h - bh) * 0.5;
        ctx.fillStyle = active
          ? i % 2 === 0
            ? "#4bfff1"
            : "#10b981"
          : "rgba(0, 229, 212, 0.36)";
        ctx.beginPath();
        if (ctx.roundRect) {
          ctx.roundRect(i * gap + 1.5, y, Math.max(2, gap - 3.2), bh, 2);
        } else {
          ctx.rect(i * gap + 1.5, y, Math.max(2, gap - 3.2), bh);
        }
        ctx.fill();
      }
    }

    drawWave(false);

    function animateWave() {
      if (!isPlaying) return;
      phase += 0.16;
      drawWave(true);
      rafId = requestAnimationFrame(animateWave);
    }

    function setPlayingState(active, label) {
      isPlaying = active;
      box.classList.toggle("is-playing", active);
      toggleBtn.setAttribute("aria-pressed", active ? "true" : "false");
      if (playIcon) {
        playIcon.className = active ? "ph-bold ph-pause" : "ph-bold ph-play";
      }
      if (statusEl) {
        statusEl.textContent = label || (active ? "Speaking Audio Intro..." : "Optional Audio Brief");
      }
      cancelAnimationFrame(rafId);
      if (active && !REDUCED_MOTION) {
        rafId = requestAnimationFrame(animateWave);
      } else {
        drawWave(active);
      }
    }

    function stopIntro() {
      clearTimeout(simTimer);
      if ("speechSynthesis" in window) {
        try {
          window.speechSynthesis.cancel();
        } catch (e) {}
      }
      setPlayingState(false, "Optional Audio Brief");
    }

    toggleBtn.addEventListener("click", function () {
      if (isPlaying) {
        stopIntro();
        return;
      }

      if ("speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined") {
        try {
          window.speechSynthesis.cancel();
          var utt = new SpeechSynthesisUtterance(INTRO_TEXT);
          utt.rate = 1.0;
          utt.pitch = 1.04;
          var speakStartedAt = Date.now();
          var voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
          var preferred = voices.filter(function (v) {
            return /en/i.test(v.lang);
          })[0];
          if (preferred) utt.voice = preferred;

          utt.onend = function () {
            if (Date.now() - speakStartedAt < 1500) {
              // Silent/instant headless speechSynthesis completion: keep animated waveform brief active until timer/pause
              return;
            }
            clearTimeout(simTimer);
            setPlayingState(false, "Intro Completed");
          };
          utt.onerror = function () {
            // In environments without an active OS speech driver, continue waveform playback mode
            setPlayingState(true, "Audio Brief Active");
          };

          window.speechSynthesis.speak(utt);
          setPlayingState(true, "Playing Voice Intro...");
          simTimer = setTimeout(function () {
            if (isPlaying) {
              setPlayingState(false, "Intro Finished");
            }
          }, 9000);
          return;
        } catch (err) {}
      }

      // Clean fallback: visual waveform animation
      setPlayingState(true, "Playing Audio Brief...");
      simTimer = setTimeout(function () {
        setPlayingState(false, "Optional Audio Brief");
      }, 9000);
    });

    if (captionBtn && transcriptEl) {
      captionBtn.addEventListener("click", function () {
        var shouldOpen = transcriptEl.hasAttribute("hidden");
        if (shouldOpen) {
          transcriptEl.removeAttribute("hidden");
          captionBtn.classList.add("is-open");
          captionBtn.setAttribute("aria-expanded", "true");
        } else {
          transcriptEl.setAttribute("hidden", "");
          captionBtn.classList.remove("is-open");
          captionBtn.setAttribute("aria-expanded", "false");
        }
      });
    }

    window.addEventListener("pagehide", stopIntro);
  }

  /* ------------------------------------------------------------------------
     2. SKILL CONSTELLATION NODE EVIDENCE LINKER
     ------------------------------------------------------------------------ */
  function initSkillEvidenceLinker() {
    var grid = document.querySelector("#skills .ot-skills-grid");
    var evidenceText = document.getElementById("otSkillEvidenceText");
    var evidenceLink = document.getElementById("otSkillEvidenceLink");
    if (!grid || !evidenceText) return;

    var EVIDENCE_MAP = {
      "gemini & groq llms": { text: "Used in VaaniFlow AI (Groq Whisper + Gemini LLM SSE) & AI Calling Platform.", href: "#otArchModule" },
      "rag pipelines": { text: "Used in IntelliInsight AI & AI Calling Platform for grounded retrieval & answers.", href: "#otArchModule" },
      "groq whisper stt": { text: "Powers multilingual ASR (EN/HI/MR/Hinglish) inside VaaniFlow AI.", href: "#otArchModule" },
      deepgram: { text: "Powers real-time telephony Speech-to-Text in AI Calling Platform.", href: "#otArchModule" },
      "edge-tts": { text: "Drives streaming spoken replies with barge-in support in VaaniFlow AI.", href: "#otArchModule" },
      "livekit webrtc": { text: "Provides low-latency WebRTC audio rooms in AI Calling Platform.", href: "#otArchModule" },
      "prompt engineering": { text: "Verified via IBM SkillsBuild (MDL-298) & applied in IntelliInsight / VaaniFlow AI.", href: "#credentials" },
      python: { text: "Core stack across 9+ GitHub repos, Globe Creater LLP & SparkIIT internships, FastAPI & ML.", href: "#otGithubPanel" },
      "scikit-learn": { text: "Applied for regression/classification evaluation during both Data Science internships.", href: "#experience" },
      tensorflow: { text: "Used with Keras for Brain Tumor MRI CNN classification.", href: "#otArchModule" },
      keras: { text: "Trained CNN layer architecture for Brain Tumor MRI screening.", href: "#otArchModule" },
      "opencv cnns": { text: "Handled MRI cropping, intensity normalization & OpenCV preprocessing.", href: "#otArchModule" },
      "feature engineering": { text: "Standardized tabular features & splits during Globe Creater & SparkIIT internships.", href: "#experience" },
      fastapi: { text: "Async SSE & REST backends powering VaaniFlow AI, IntelliInsight AI & AI Calling Platform.", href: "#otArchModule" },
      react: { text: "Frontend interfaces for VaaniFlow AI and IntelliInsight AI.", href: "#projects" },
      "three.js": { text: "Renders the audio-reactive 3D VoiceOrb centerpiece inside VaaniFlow AI.", href: "#otArchModule" },
      postgresql: { text: "Relational persistence layer for IntelliInsight AI.", href: "#projects" },
      "sql & sqlite": { text: "SQLite parameterized CRUD security app + Window/CTE SQL prep on @Samrudhi-J07.", href: "#otCodePlayground" },
      streamlit: { text: "Built Secure CRUD Application & SIH 2024 Drug Inventory tracker.", href: "#projects" },
      "pytest & vitest": { text: "66 backend pytest + 8 frontend Vitest checks (74/74 passing) for VaaniFlow AI.", href: "#otArchModule" },
      "power bi": { text: "Built interactive Blinkit Sales & Uber Trip telemetry dashboards.", href: "#projects" },
      dax: { text: "Custom KPI & time-intelligence DAX measures in Blinkit & Uber Power BI suites.", href: "#otCodePlayground" },
      "power query": { text: "Shaped & normalized multi-table retail data in Blinkit Sales Analysis.", href: "#projects" },
      "pandas & numpy": { text: "Daily data cleaning, EDA & ML matrix prep across Globe Creater & SparkIIT.", href: "#experience" },
      matplotlib: { text: "Visual diagnostics & metric plots at SparkIIT & Globe Creater.", href: "#experience" },
      seaborn: { text: "Distribution & correlation visuals in SparkIIT analytical reporting.", href: "#experience" },
      "excel modeling": { text: "Workbook preprocessing feeding Blinkit & Uber BI dashboards.", href: "#projects" }
    };

    var chips = grid.querySelectorAll(".ot-tech-chip");
    chips.forEach(function (chip) {
      chip.setAttribute("tabindex", "0");
      chip.setAttribute("role", "button");
      function selectChip(e) {
        e.stopPropagation();
        chips.forEach(function (c) {
          c.classList.remove("is-node-selected");
        });
        chip.classList.add("is-node-selected");
        var key = chip.textContent.trim().toLowerCase();
        var info = EVIDENCE_MAP[key];
        if (info) {
          evidenceText.textContent = chip.textContent.trim() + " — " + info.text;
          if (evidenceLink) evidenceLink.href = info.href;
        } else {
          evidenceText.textContent = chip.textContent.trim() + " — Core engineering skill across portfolio projects.";
        }
      }
      chip.addEventListener("click", selectChip);
      chip.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectChip(e);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     4 & 9. PROJECT ARCHITECTURE EXPLORER & GENUINE METRICS
     ------------------------------------------------------------------------ */
  function initArchitectureExplorer() {
    var titleEl = document.getElementById("otArchTitle");
    var svgEl = document.getElementById("otArchSvg");
    var roleEl = document.getElementById("otArchNodeRole");
    var nameEl = document.getElementById("otArchNodeName");
    var descEl = document.getElementById("otArchNodeDesc");
    var tagsEl = document.getElementById("otArchNodeTags");
    var metricsEl = document.getElementById("otArchMetrics");
    var openCaseBtn = document.getElementById("otArchOpenCaseBtn");
    var tabBtns = document.querySelectorAll("[data-arch-key]");

    if (!svgEl || !tabBtns.length) return;

    var ARCH_MODELS = {
      vaaniflow: {
        caseId: "vaaniflow",
        headline: "VaaniFlow AI — Voice-First Multilingual Pipeline",
        metrics: [
          { val: "4 Langs", lbl: "EN / HI / MR / Mixed" },
          { val: "74 / 74", lbl: "pytest + Vitest Passed" },
          { val: "SSE + 3D", lbl: "VoiceOrb Stream" }
        ],
        nodes: [
          {
            id: "ui",
            x: 22,
            y: 34,
            w: 150,
            h: 64,
            short: "Three.js VoiceOrb",
            sub: "React + Audio I/O",
            role: "Frontend & Voice Interface",
            desc: "Captures user microphone audio in real time and animates the 3D Three.js VoiceOrb across listening, thinking, and speaking states with instant barge-in.",
            tags: ["React", "TypeScript", "Three.js", "WebAudio"]
          },
          {
            id: "api",
            x: 212,
            y: 34,
            w: 150,
            h: 64,
            short: "FastAPI Gateway",
            sub: "Async SSE + Auth",
            role: "API Orchestration Layer",
            desc: "Async Python FastAPI server streaming Server-Sent Events (SSE) between STT, Gemini synthesis, live web citations, and Razorpay INR subscription checks.",
            tags: ["FastAPI", "Python", "SSE Stream", "Razorpay"]
          },
          {
            id: "stt",
            x: 402,
            y: 34,
            w: 150,
            h: 64,
            short: "Groq Whisper + LLM",
            sub: "Gemini + Citations",
            role: "Multilingual Speech & Reasoning",
            desc: "Transcribes code-switched speech (English, Hindi, Marathi, Hinglish/Minglish) via Groq Whisper and generates cited replies with Gemini, Tavily & DuckDuckGo.",
            tags: ["Groq Whisper", "Gemini LLM", "Tavily / DDG"]
          },
          {
            id: "tts",
            x: 590,
            y: 34,
            w: 150,
            h: 64,
            short: "Edge-TTS + Tests",
            sub: "66 pytest / 8 Vitest",
            role: "Voice Synthesis & Verification",
            desc: "Delivers full-duplex multilingual Edge-TTS spoken output backed by 66 passing backend pytest checks and 8 frontend Vitest suite checks.",
            tags: ["Edge-TTS", "66 pytest", "8 Vitest"]
          }
        ]
      },
      intelliinsight: {
        caseId: "intelliinsight",
        headline: "IntelliInsight AI — Grounded RAG Document Platform",
        metrics: [
          { val: "RAG", lbl: "Grounded Retrieval" },
          { val: "FastAPI", lbl: "Async Backend" },
          { val: "PostgreSQL", lbl: "Relational Store" }
        ],
        nodes: [
          {
            id: "ingest",
            x: 22,
            y: 34,
            w: 150,
            h: 64,
            short: "Doc Ingestion",
            sub: "Chunk & Embed",
            role: "Document Preprocessing",
            desc: "Splits uploaded enterprise PDFs/documents into semantic chunks and generates dense vector embeddings for similarity matching.",
            tags: ["Python", "Embeddings", "Semantic Chunking"]
          },
          {
            id: "store",
            x: 212,
            y: 34,
            w: 150,
            h: 64,
            short: "Vector + Postgres",
            sub: "Hybrid Metadata",
            role: "Storage & Retrieval Index",
            desc: "Combines semantic vector lookup with PostgreSQL relational metadata filtering to retrieve high-relevance evidence passages.",
            tags: ["PostgreSQL", "Vector Search", "SQL"]
          },
          {
            id: "fastapi",
            x: 402,
            y: 34,
            w: 150,
            h: 64,
            short: "FastAPI RAG Core",
            sub: "Prompt Guardrails",
            role: "Context Assembly & Guardrails",
            desc: "Enforces strict source-grounded prompt templates so LLM answers cite retrieved document spans rather than hallucinating.",
            tags: ["FastAPI", "RAG Guardrails", "LLMs"]
          },
          {
            id: "react",
            x: 590,
            y: 34,
            w: 150,
            h: 64,
            short: "React Workspace",
            sub: "Natural Language BI",
            role: "Decision Intelligence UI",
            desc: "Interactive React analytics workspace presenting natural-language answers, citations, and KPI summaries cleanly.",
            tags: ["React", "REST API", "Decision BI"]
          }
        ]
      },
      aicalling: {
        caseId: "aicalling",
        headline: "AI Calling Platform — Low-Latency WebRTC Agent",
        metrics: [
          { val: "LiveKit", lbl: "WebRTC Transport" },
          { val: "Deepgram", lbl: "Streaming STT" },
          { val: "Groq+RAG", lbl: "Agent Inference" }
        ],
        nodes: [
          {
            id: "rtc",
            x: 22,
            y: 34,
            w: 150,
            h: 64,
            short: "LiveKit Room",
            sub: "WebRTC Audio",
            role: "Real-Time Media Transport",
            desc: "Establishes low-latency bidirectional WebRTC audio streams between caller and voice agent workers.",
            tags: ["LiveKit", "WebRTC", "FastAPI"]
          },
          {
            id: "dg",
            x: 212,
            y: 34,
            w: 150,
            h: 64,
            short: "Deepgram STT",
            sub: "Live Transcripts",
            role: "Streaming Speech Recognition",
            desc: "Converts incoming telephony speech chunks into low-latency partial and final transcripts.",
            tags: ["Deepgram", "Streaming ASR", "Python"]
          },
          {
            id: "groq",
            x: 402,
            y: 34,
            w: 150,
            h: 64,
            short: "Groq + RAG",
            sub: "Domain Context",
            role: "Fast Conversational Reasoning",
            desc: "Combines RAG domain retrieval with Groq LLM inference to return concise conversational answers on the call.",
            tags: ["Groq LLM", "RAG", "Prompting"]
          },
          {
            id: "reply",
            x: 590,
            y: 34,
            w: 150,
            h: 64,
            short: "Voice Dispatch",
            sub: "Automated Workflow",
            role: "Call Action & Audio Return",
            desc: "Streams synthesized audio responses back through LiveKit while logging conversational workflows.",
            tags: ["Voice Loop", "Enterprise Workflow"]
          }
        ]
      },
      braintumor: {
        caseId: "braintumor",
        headline: "Brain Tumor Detection — MRI CNN Classification",
        metrics: [
          { val: "CNN", lbl: "Deep Backbone" },
          { val: "OpenCV", lbl: "MRI Normalization" },
          { val: "TF/Keras", lbl: "Optimizer Study" }
        ],
        nodes: [
          {
            id: "mri",
            x: 22,
            y: 34,
            w: 150,
            h: 64,
            short: "MRI Input Scan",
            sub: "DICOM / Image",
            role: "Medical Imaging Input",
            desc: "Ingests brain MRI slices across diagnostic screening classes for preprocessing and evaluation.",
            tags: ["MRI Dataset", "Python", "NumPy"]
          },
          {
            id: "cv",
            x: 212,
            y: 34,
            w: 150,
            h: 64,
            short: "OpenCV Prep",
            sub: "Crop + Augment",
            role: "Image Normalization Pipeline",
            desc: "Applies contour skull-cropping, resizing, intensity scaling, and augmentation for robust generalization.",
            tags: ["OpenCV", "Normalization", "Augmentation"]
          },
          {
            id: "cnn",
            x: 402,
            y: 34,
            w: 150,
            h: 64,
            short: "Keras CNN Layers",
            sub: "Conv2D + Pooling",
            role: "Convolutional Feature Extractor",
            desc: "Multi-layer TensorFlow/Keras CNN extracting hierarchical spatial textures and boundary features.",
            tags: ["TensorFlow", "Keras", "Conv2D"]
          },
          {
            id: "eval",
            x: 590,
            y: 34,
            w: 150,
            h: 64,
            short: "Diagnostics",
            sub: "ROC & Optimizers",
            role: "Evaluation & Optimizer Comparison",
            desc: "Compares optimization algorithms (Adam/RMSprop/SGD) using confusion matrix and ROC curves.",
            tags: ["ROC Curve", "Confusion Matrix", "Screening"]
          }
        ]
      }
    };

    var currentArchKey = "vaaniflow";
    var currentNodeIdx = 0;

    function selectNode(model, idx) {
      var node = model.nodes[idx] || model.nodes[0];
      currentNodeIdx = idx;

      svgEl.querySelectorAll(".ot-arch-node-btn").forEach(function (g, i) {
        g.classList.toggle("is-active", i === idx);
      });

      if (roleEl) roleEl.textContent = node.role;
      if (nameEl) nameEl.textContent = node.short;
      if (descEl) descEl.textContent = node.desc;
      if (tagsEl) {
        tagsEl.innerHTML = node.tags
          .map(function (t) {
            return '<span class="ot-ed-skill-chip">' + escapeHtml(t) + "</span>";
          })
          .join("");
      }
    }

    function renderArchitecture(key) {
      var model = ARCH_MODELS[key] || ARCH_MODELS.vaaniflow;
      currentArchKey = key;
      if (titleEl) titleEl.textContent = model.headline;

      if (metricsEl) {
        metricsEl.innerHTML = model.metrics
          .map(function (m) {
            return (
              '<div class="ot-arch-metric-box"><strong>' +
              escapeHtml(m.val) +
              "</strong><span>" +
              escapeHtml(m.lbl) +
              "</span></div>"
            );
          })
          .join("");
      }

      var linesHtml = "";
      for (var i = 0; i < model.nodes.length - 1; i++) {
        var a = model.nodes[i];
        var b = model.nodes[i + 1];
        var x1 = a.x + a.w;
        var y1 = a.y + a.h * 0.5;
        var x2 = b.x;
        var y2 = b.y + b.h * 0.5;
        linesHtml +=
          '<line class="ot-svg-draw-line" x1="' +
          x1 +
          '" y1="' +
          y1 +
          '" x2="' +
          x2 +
          '" y2="' +
          y2 +
          '" stroke="rgba(0, 229, 212, 0.65)" stroke-width="2" />' +
          '<circle r="3.4" fill="#4bfff1" cy="' +
          y1 +
          '" cx="' +
          ((x1 + x2) * 0.5) +
          '">' +
          (REDUCED_MOTION
            ? ""
            : '<animate attributeName="cx" from="' +
              x1 +
              '" to="' +
              x2 +
              '" dur="1.7s" repeatCount="indefinite" begin="' +
              (i * 0.35).toFixed(2) +
              's" />') +
          "</circle>";
      }

      // Return feedback arc underneath pipeline
      linesHtml +=
        '<path class="ot-svg-draw-line" d="M 665 98 C 665 162, 97 162, 97 98" fill="none" stroke="rgba(16, 185, 129, 0.42)" stroke-width="1.6" stroke-dasharray="6 5" />' +
        '<text x="380" y="168" text-anchor="middle" fill="#9aaead" font-family="IBM Plex Mono, monospace" font-size="11" letter-spacing="1.4">STREAMING TELEMETRY &amp; GROUNDED FEEDBACK LOOP</text>';

      var nodesHtml = model.nodes
        .map(function (n, idx) {
          return (
            '<g class="ot-arch-node-btn' +
            (idx === 0 ? " is-active" : "") +
            '" data-node-idx="' +
            idx +
            '" role="button" tabindex="0" aria-label="Inspect ' +
            escapeHtml(n.short) +
            '">' +
            '<rect x="' +
            n.x +
            '" y="' +
            n.y +
            '" width="' +
            n.w +
            '" height="' +
            n.h +
            '" rx="12" fill="rgba(5, 18, 16, 0.92)" stroke="rgba(0, 229, 212, 0.38)" stroke-width="1.4" />' +
            '<text x="' +
            (n.x + n.w / 2) +
            '" y="' +
            (n.y + 27) +
            '" text-anchor="middle" fill="#f5ffff" font-family="Syne, sans-serif" font-size="13" font-weight="600">' +
            escapeHtml(n.short) +
            "</text>" +
            '<text x="' +
            (n.x + n.w / 2) +
            '" y="' +
            (n.y + 46) +
            '" text-anchor="middle" fill="#4bfff1" font-family="IBM Plex Mono, monospace" font-size="10.5">' +
            escapeHtml(n.sub) +
            "</text>" +
            "</g>"
          );
        })
        .join("");

      svgEl.innerHTML = linesHtml + nodesHtml;

      svgEl.querySelectorAll(".ot-arch-node-btn").forEach(function (g) {
        var idx = parseInt(g.getAttribute("data-node-idx"), 10) || 0;
        g.addEventListener("click", function () {
          selectNode(model, idx);
        });
        g.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            selectNode(model, idx);
          }
        });
      });

      selectNode(model, 0);
    }

    tabBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        tabBtns.forEach(function (b) {
          b.classList.remove("is-active");
        });
        btn.classList.add("is-active");
        renderArchitecture(btn.getAttribute("data-arch-key"));
      });
    });

    if (openCaseBtn) {
      openCaseBtn.addEventListener("click", function () {
        var targetTrigger = document.querySelector('[data-project-id="' + currentArchKey + '"]');
        if (targetTrigger) targetTrigger.click();
      });
    }

    renderArchitecture("vaaniflow");
  }

  /* ------------------------------------------------------------------------
     3. LIVE GITHUB INTEGRATION (@Samrudhi-J07)
     ------------------------------------------------------------------------ */
  function initLiveGithubPanel() {
    var statusEl = document.getElementById("otGhStatusBadge");
    var repoCountEl = document.getElementById("otGhRepoCount");
    var followerEl = document.getElementById("otGhFollowerCount");
    var topLangEl = document.getElementById("otGhTopLang");
    var langBarEl = document.getElementById("otGhLangBar");
    var langLegendEl = document.getElementById("otGhLangLegend");
    var repoListEl = document.getElementById("otGhRepoList");
    var activityEl = document.getElementById("otGhRecentActivity");
    var filterBtns = document.querySelectorAll("[data-gh-filter]");

    if (!repoListEl) return;

    var GITHUB_USER = "Samrudhi-J07";
    var LANG_COLORS = {
      Python: "#00e5d4",
      "Jupyter Notebook": "#10b981",
      TypeScript: "#38bdf8",
      JavaScript: "#fbbf24",
      HTML: "#a78bfa",
      Other: "#64748b"
    };

    var FALLBACK_REPOS = [
      {
        name: "VaaniFlow-AI",
        language: "TypeScript",
        stargazers_count: 1,
        description: "Voice-first multilingual AI assistant with Three.js VoiceOrb & FastAPI SSE.",
        html_url: "https://github.com/Samrudhi-J07/VaaniFlow-AI"
      },
      {
        name: "daily-ai-ml-tech-learning",
        language: "Jupyter Notebook",
        stargazers_count: 1,
        description: "Daily applied AI/ML experiments, Python implementations & study notes.",
        html_url: "https://github.com/Samrudhi-J07/daily-ai-ml-tech-learning"
      },
      {
        name: "machine-learning-projects",
        language: "Jupyter Notebook",
        stargazers_count: 1,
        description: "Supervised & unsupervised scikit-learn modeling workflows.",
        html_url: "https://github.com/Samrudhi-J07/machine-learning-projects"
      },
      {
        name: "Brain-Tumor-Detection-in-MRI-Images-using-CNN-with-Optimization-Algorithm-Comparison",
        language: "Python",
        stargazers_count: 1,
        description: "CNN MRI classifier built with TensorFlow, Keras, and OpenCV.",
        html_url: "https://github.com/Samrudhi-J07/Brain-Tumor-Detection-in-MRI-Images-using-CNN-with-Optimization-Algorithm-Comparison"
      },
      {
        name: "intelliinsight-ai",
        language: "HTML",
        stargazers_count: 1,
        description: "Decision intelligence & grounded RAG exploration workspace.",
        html_url: "https://github.com/Samrudhi-J07/intelliinsight-ai"
      }
    ];

    var allRepos = FALLBACK_REPOS.slice();
    var currentFilter = "all";

    function renderLanguages(repos) {
      if (!langBarEl || !langLegendEl) return;
      var counts = {};
      var totalTagged = 0;
      repos.forEach(function (r) {
        if (!r.language) return;
        counts[r.language] = (counts[r.language] || 0) + 1;
        totalTagged++;
      });

      var entries = Object.keys(counts)
        .map(function (k) {
          return { lang: k, count: counts[k] };
        })
        .sort(function (a, b) {
          return b.count - a.count;
        });

      if (!entries.length) return;
      if (topLangEl) topLangEl.textContent = entries[0].lang;

      langBarEl.innerHTML = entries
        .map(function (e) {
          var pct = ((e.count / totalTagged) * 100).toFixed(1);
          var col = LANG_COLORS[e.lang] || LANG_COLORS.Other;
          return '<span class="ot-gh-lang-seg" style="width:' + pct + "%;background:" + col + ';"></span>';
        })
        .join("");

      langLegendEl.innerHTML = entries
        .slice(0, 5)
        .map(function (e) {
          var col = LANG_COLORS[e.lang] || LANG_COLORS.Other;
          return (
            '<span><span class="ot-gh-lang-dot" style="background:' +
            col +
            ';"></span>' +
            escapeHtml(e.lang) +
            " (" +
            e.count +
            ")</span>"
          );
        })
        .join("");
    }

    function renderRepoList(filter) {
      currentFilter = filter;
      var list = allRepos.filter(function (r) {
        if (filter === "all") return true;
        if (filter === "web") {
          return r.language === "TypeScript" || r.language === "JavaScript" || r.language === "HTML";
        }
        return r.language === filter;
      });

      if (!list.length) {
        repoListEl.innerHTML =
          '<div class="ot-gh-repo-desc">No public repositories matched this language filter in recent updates.</div>';
        return;
      }

      repoListEl.innerHTML = list
        .slice(0, 5)
        .map(function (r) {
          var lang = r.language || "Docs / BI";
          var col = LANG_COLORS[r.language] || LANG_COLORS.Other;
          var desc = r.description || "Public repository by Samrudhi Jadhav on GitHub.";
          return (
            '<a class="ot-gh-repo-item" href="' +
            escapeHtml(r.html_url) +
            '" target="_blank" rel="noopener noreferrer">' +
            '<div style="min-width:0;">' +
            '<div class="ot-gh-repo-name">' +
            escapeHtml(r.name) +
            "</div>" +
            '<div class="ot-gh-repo-desc">' +
            escapeHtml(desc) +
            "</div>" +
            "</div>" +
            '<div class="ot-gh-repo-meta">' +
            '<span><span class="ot-gh-lang-dot" style="background:' +
            col +
            ';"></span>' +
            escapeHtml(lang) +
            "</span>" +
            '<span><i class="ph ph-star"></i> ' +
            (r.stargazers_count || 0) +
            "</span>" +
            '<i class="ph ph-arrow-up-right"></i>' +
            "</div>" +
            "</a>"
          );
        })
        .join("");
    }

    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        filterBtns.forEach(function (b) {
          b.classList.remove("is-active");
        });
        btn.classList.add("is-active");
        renderRepoList(btn.getAttribute("data-gh-filter") || "all");
      });
    });

    // Render cached snapshot immediately, then hydrate live via GitHub REST API
    renderLanguages(allRepos);
    renderRepoList("all");

    if (typeof fetch !== "function") return;

    Promise.all([
      fetch("https://api.github.com/users/" + GITHUB_USER).then(function (r) {
        if (!r.ok) throw new Error("user_http_" + r.status);
        return r.json();
      }),
      fetch("https://api.github.com/users/" + GITHUB_USER + "/repos?sort=updated&per_page=30").then(function (r) {
        if (!r.ok) throw new Error("repos_http_" + r.status);
        return r.json();
      }),
      fetch("https://api.github.com/users/" + GITHUB_USER + "/events/public?per_page=5")
        .then(function (r) {
          return r.ok ? r.json() : [];
        })
        .catch(function () {
          return [];
        })
    ])
      .then(function (results) {
        var profile = results[0];
        var repos = Array.isArray(results[1]) ? results[1] : FALLBACK_REPOS;
        var events = Array.isArray(results[2]) ? results[2] : [];

        if (repoCountEl && typeof profile.public_repos === "number") {
          repoCountEl.textContent = String(profile.public_repos);
        }
        if (followerEl && typeof profile.followers === "number") {
          followerEl.textContent = String(profile.followers);
        }
        if (statusEl) statusEl.textContent = "Live GitHub API";

        allRepos = repos;
        renderLanguages(allRepos);
        renderRepoList(currentFilter);

        if (activityEl) {
          if (events.length && events[0].type && events[0].repo) {
            var dt = (events[0].created_at || "").slice(0, 10);
            activityEl.textContent =
              "Latest Public Event: " + events[0].type.replace("Event", "") + " → " + events[0].repo.name + " (" + dt + ")";
          } else {
            activityEl.textContent = "Live profile synced from github.com/" + GITHUB_USER;
          }
        }
      })
      .catch(function () {
        if (statusEl) statusEl.textContent = "Verified Snapshot";
        if (activityEl) activityEl.textContent = "Offline / Rate-limited — displaying verified @Samrudhi-J07 snapshot.";
      });
  }

  /* ------------------------------------------------------------------------
     8. INTERACTIVE CODE PLAYGROUND (PYTHON RAG / SQL WINDOW / ML FIT)
     ------------------------------------------------------------------------ */
  function initCodePlayground() {
    var codeEl = document.getElementById("otPgCodeDisplay");
    var controlsEl = document.getElementById("otPgControls");
    var mlCanvas = document.getElementById("otPgMlCanvas");
    var outputEl = document.getElementById("otPgOutput");
    var tabBtns = document.querySelectorAll("[data-pg-tab]");

    if (!codeEl || !controlsEl || !outputEl) return;

    var activeTab = "python";

    // Python RAG live state
    var ragState = {
      queryFocus: "voice",
      minScore: 0.72
    };

    var RAG_DOCS = [
      { id: "VaaniFlow AI", topic: "voice", vec: [0.95, 0.25, 0.4], summary: "Groq Whisper + Gemini + Edge-TTS voice agent" },
      { id: "IntelliInsight AI", topic: "rag", vec: [0.35, 0.96, 0.3], summary: "Semantic document retrieval + FastAPI + Postgres" },
      { id: "Brain Tumor CNN", topic: "vision", vec: [0.15, 0.3, 0.97], summary: "TensorFlow Keras CNN + OpenCV MRI screening" },
      { id: "AI Calling Platform", topic: "voice", vec: [0.88, 0.65, 0.2], summary: "LiveKit WebRTC + Deepgram + Groq + RAG" }
    ];

    var QUERY_VECS = {
      voice: [1.0, 0.3, 0.15],
      rag: [0.25, 1.0, 0.2],
      vision: [0.1, 0.2, 1.0]
    };

    function cosineSim(a, b) {
      var dot = 0;
      var na = 0;
      var nb = 0;
      for (var i = 0; i < a.length; i++) {
        dot += a[i] * b[i];
        na += a[i] * a[i];
        nb += b[i] * b[i];
      }
      return dot / (Math.sqrt(na) * Math.sqrt(nb) || 1);
    }

    function renderPythonMode() {
      if (mlCanvas) mlCanvas.hidden = true;
      codeEl.textContent =
        "def cosine_retrieve(q_vec, docs, threshold=" +
        ragState.minScore.toFixed(2) +
        "):\n" +
        "    scored = [(doc.id, cosine(q_vec, doc.vec)) for doc in docs]\n" +
        "    return sorted([d for d in scored if d[1] >= threshold], key=lambda x: -x[1])";

      controlsEl.innerHTML =
        '<div class="ot-pg-control-group">' +
        '  <label for="otPgQuerySelect">Query Embedding Topic</label>' +
        '  <select id="otPgQuerySelect" class="ot-pg-select">' +
        '    <option value="voice"' + (ragState.queryFocus === "voice" ? " selected" : "") + '>Voice AI &amp; Streaming</option>' +
        '    <option value="rag"' + (ragState.queryFocus === "rag" ? " selected" : "") + '>RAG &amp; Semantic Search</option>' +
        '    <option value="vision"' + (ragState.queryFocus === "vision" ? " selected" : "") + '>Computer Vision (CNN)</option>' +
        "  </select>" +
        "</div>" +
        '<div class="ot-pg-control-group">' +
        '  <label for="otPgThreshRange">Min Similarity: <strong style="color:#4bfff1;">' + ragState.minScore.toFixed(2) + "</strong></label>" +
        '  <input id="otPgThreshRange" type="range" class="ot-pg-range" min="0.40" max="0.96" step="0.02" value="' + ragState.minScore.toFixed(2) + '" />' +
        "</div>";

      var qVec = QUERY_VECS[ragState.queryFocus];
      var matches = RAG_DOCS.map(function (d) {
        return { id: d.id, summary: d.summary, score: cosineSim(qVec, d.vec) };
      })
        .filter(function (d) {
          return d.score >= ragState.minScore;
        })
        .sort(function (a, b) {
          return b.score - a.score;
        });

      outputEl.innerHTML =
        "<strong>Live Python Vector Output (" +
        matches.length +
        " retrieved):</strong><br/>" +
        (matches.length
          ? matches
              .map(function (m, idx) {
                return "#" + (idx + 1) + " " + escapeHtml(m.id) + " (cos=" + m.score.toFixed(3) + ") — " + escapeHtml(m.summary);
              })
              .join("<br/>")
          : "No documents above threshold " + ragState.minScore.toFixed(2) + ". Lower threshold to inspect matches.");

      document.getElementById("otPgQuerySelect").addEventListener("change", function (e) {
        ragState.queryFocus = e.target.value;
        renderPythonMode();
      });
      document.getElementById("otPgThreshRange").addEventListener("input", function (e) {
        ragState.minScore = parseFloat(e.target.value) || 0.72;
        renderPythonMode();
      });
    }

    // SQL Analytics Window Function Mode
    var sqlState = { groupCol: "outlet", minSales: 40 };
    var SAMPLE_RETAIL_ROWS = [
      { outlet: "Tier-1 Superstore", category: "Dairy & Snacks", sales: 92 },
      { outlet: "Tier-2 Express", category: "Beverages", sales: 68 },
      { outlet: "Tier-1 Superstore", category: "Beverages", sales: 84 },
      { outlet: "Tier-3 Local", category: "Dairy & Snacks", sales: 36 },
      { outlet: "Tier-2 Express", category: "Produce", sales: 74 },
      { outlet: "Tier-1 Superstore", category: "Produce", sales: 110 }
    ];

    function renderSqlMode() {
      if (mlCanvas) mlCanvas.hidden = true;
      var col = sqlState.groupCol;
      codeEl.textContent =
        "WITH filtered AS (SELECT " +
        col +
        ", sales FROM retail_metrics WHERE sales >= " +
        sqlState.minSales +
        ")\n" +
        "SELECT " +
        col +
        ", SUM(sales) AS total_sales,\n" +
        "       RANK() OVER (ORDER BY SUM(sales) DESC) AS sales_rank\n" +
        "FROM filtered GROUP BY " +
        col +
        ";";

      controlsEl.innerHTML =
        '<div class="ot-pg-control-group">' +
        '  <label for="otPgSqlGroup">GROUP BY Dimension</label>' +
        '  <select id="otPgSqlGroup" class="ot-pg-select">' +
        '    <option value="outlet"' + (col === "outlet" ? " selected" : "") + '>Outlet Tier</option>' +
        '    <option value="category"' + (col === "category" ? " selected" : "") + '>Product Category</option>' +
        "  </select>" +
        "</div>" +
        '<div class="ot-pg-control-group">' +
        '  <label for="otPgSqlMin">WHERE sales &gt;= <strong style="color:#4bfff1;">' + sqlState.minSales + "</strong></label>" +
        '  <input id="otPgSqlMin" type="range" class="ot-pg-range" min="20" max="100" step="5" value="' + sqlState.minSales + '" />' +
        "</div>";

      var agg = {};
      SAMPLE_RETAIL_ROWS.filter(function (r) {
        return r.sales >= sqlState.minSales;
      }).forEach(function (r) {
        var key = r[col];
        agg[key] = (agg[key] || 0) + r.sales;
      });

      var ranked = Object.keys(agg)
        .map(function (k) {
          return { key: k, total: agg[k] };
        })
        .sort(function (a, b) {
          return b.total - a.total;
        });

      outputEl.innerHTML =
        "<strong>Live SQL Query Result (" +
        ranked.length +
        " rows):</strong><br/>" +
        (ranked.length
          ? ranked
              .map(function (row, idx) {
                return "Rank #" + (idx + 1) + " | " + escapeHtml(row.key) + " | total_sales = " + row.total;
              })
              .join("<br/>")
          : "0 rows matched WHERE sales >= " + sqlState.minSales + ".");

      document.getElementById("otPgSqlGroup").addEventListener("change", function (e) {
        sqlState.groupCol = e.target.value;
        renderSqlMode();
      });
      document.getElementById("otPgSqlMin").addEventListener("input", function (e) {
        sqlState.minSales = parseInt(e.target.value, 10) || 40;
        renderSqlMode();
      });
    }

    // ML Linear Ridge Fit Canvas Mode
    var mlState = { alpha: 0.2, noisePoints: [1.1, 2.0, 2.8, 4.3, 4.9, 6.2] };

    function renderMlMode() {
      if (mlCanvas) mlCanvas.hidden = false;
      codeEl.textContent =
        "from sklearn.linear_model import Ridge\n" +
        "model = Ridge(alpha=" +
        mlState.alpha.toFixed(1) +
        ").fit(X_train, y_train)\n" +
        "mse = mean_squared_error(y_val, model.predict(X_val))";

      controlsEl.innerHTML =
        '<div class="ot-pg-control-group">' +
        '  <label for="otPgRidgeAlpha">Ridge Regularization &alpha;: <strong style="color:#4bfff1;">' + mlState.alpha.toFixed(1) + "</strong></label>" +
        '  <input id="otPgRidgeAlpha" type="range" class="ot-pg-range" min="0.0" max="8.0" step="0.2" value="' + mlState.alpha.toFixed(1) + '" />' +
        "</div>" +
        '<button type="button" class="ot-lab-quick-btn" id="otPgSampleBtn"><i class="ph ph-shuffle"></i> Resample Points</button>';

      // Closed-form 1D Ridge fit: w = cov(x, y) / (var(x) + alpha / n)
      var xs = [1, 2, 3, 4, 5, 6];
      var ys = mlState.noisePoints;
      var n = xs.length;
      var meanX = xs.reduce(function (s, v) { return s + v; }, 0) / n;
      var meanY = ys.reduce(function (s, v) { return s + v; }, 0) / n;
      var num = 0;
      var den = 0;
      for (var i = 0; i < n; i++) {
        num += (xs[i] - meanX) * (ys[i] - meanY);
        den += (xs[i] - meanX) * (xs[i] - meanX);
      }
      var slope = num / (den + mlState.alpha);
      var intercept = meanY - slope * meanX;
      var mse = 0;
      for (var j = 0; j < n; j++) {
        var pred = slope * xs[j] + intercept;
        mse += (ys[j] - pred) * (ys[j] - pred);
      }
      mse /= n;

      if (mlCanvas) {
        var ctx = mlCanvas.getContext("2d");
        var w = mlCanvas.width;
        var h = mlCanvas.height;
        ctx.clearRect(0, 0, w, h);

        // Grid
        ctx.strokeStyle = "rgba(0, 229, 212, 0.1)";
        ctx.lineWidth = 1;
        for (var g = 1; g < 4; g++) {
          ctx.beginPath();
          ctx.moveTo(0, (h / 4) * g);
          ctx.lineTo(w, (h / 4) * g);
          ctx.stroke();
        }

        function mapX(x) { return 28 + ((x - 0.5) / 6) * (w - 56); }
        function mapY(y) { return h - 18 - (y / 7.5) * (h - 36); }

        // Fitted line
        ctx.strokeStyle = "#4bfff1";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(mapX(0.5), mapY(slope * 0.5 + intercept));
        ctx.lineTo(mapX(6.4), mapY(slope * 6.4 + intercept));
        ctx.stroke();

        // Data points
        for (var p = 0; p < n; p++) {
          ctx.fillStyle = "#10b981";
          ctx.beginPath();
          ctx.arc(mapX(xs[p]), mapY(ys[p]), 4.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      outputEl.innerHTML =
        "<strong>Computed Ridge Fit:</strong> slope = " +
        slope.toFixed(3) +
        " | intercept = " +
        intercept.toFixed(3) +
        " | MSE = " +
        mse.toFixed(4);

      document.getElementById("otPgRidgeAlpha").addEventListener("input", function (e) {
        mlState.alpha = parseFloat(e.target.value) || 0;
        renderMlMode();
      });
      document.getElementById("otPgSampleBtn").addEventListener("click", function () {
        mlState.noisePoints = [1, 2, 3, 4, 5, 6].map(function (x) {
          return Number((x * 0.96 + (Math.random() - 0.5) * 1.1).toFixed(2));
        });
        renderMlMode();
      });
    }

    function renderPlaygroundTab(tab) {
      activeTab = tab;
      if (tab === "python") renderPythonMode();
      else if (tab === "sql") renderSqlMode();
      else renderMlMode();
    }

    tabBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        tabBtns.forEach(function (b) {
          b.classList.remove("is-active");
        });
        btn.classList.add("is-active");
        renderPlaygroundTab(btn.getAttribute("data-pg-tab"));
      });
    });

    renderPlaygroundTab("python");
  }

  /* ------------------------------------------------------------------------
     5. INTERACTIVE 3D ACHIEVEMENT & MILESTONE WALL
     ------------------------------------------------------------------------ */
  function initAchievementWall() {
    var gridEl = document.getElementById("otWallGrid");
    var filterBtns = document.querySelectorAll("[data-wall-filter]");
    if (!gridEl) return;

    var MILESTONES = [
      {
        cat: "internship",
        label: "Internship · Jun–Aug 2026",
        title: "Globe Creater Services LLP — Data Science & ML Intern",
        sub: "On-Site Pune · EDA, feature engineering, Scikit-learn models & comparative diagnostics.",
        actionType: "scroll",
        target: "#experience",
        cta: "View Timeline"
      },
      {
        cat: "internship",
        label: "Internship · Jan–Apr 2026",
        title: "SparkIIT — Data Science Intern",
        sub: "Hybrid · Pandas, NumPy, Matplotlib/Seaborn visual diagnostics & predictive baselines.",
        actionType: "scroll",
        target: "#experience",
        cta: "View Timeline"
      },
      {
        cat: "certification",
        label: "NVIDIA · Dec 2026",
        title: "AI for All: From Basics to GenAI Practice",
        sub: "Verified Certificate of Completion covering AI foundations & GenAI workflows.",
        actionType: "cred",
        target: "nvidia-genai-practice",
        cta: "Inspect Certificate"
      },
      {
        cat: "certification",
        label: "Honeywell · BharatCares",
        title: "80-Hour Future Skills Edge Program on AI",
        sub: "Completed 80h AI curriculum + 8 ICT Academy badges.",
        actionType: "cred",
        target: "honeywell-aiml",
        cta: "Inspect Proof (2)"
      },
      {
        cat: "certification",
        label: "ISRO / IIRS · Oct 2026",
        title: "AI/ML for Hydroinformatics",
        sub: "Credential ID QoUJo2XdQE · Indian Institute of Remote Sensing, Dehradun.",
        actionType: "cred",
        target: "isro-hydroinformatics",
        cta: "Inspect Certificate"
      },
      {
        cat: "hackathon",
        label: "Smart India Hackathon",
        title: "SIH 2024 & SIH 2025 Contributor",
        sub: "Healthcare Drug Supply Chain (2024) & Digital Carbon Footprint Tracker (2025).",
        actionType: "cred",
        target: "sih-2025",
        cta: "View Details"
      },
      {
        cat: "hackathon",
        label: "Unstop · TechVerse",
        title: "ML Verse: Machine Learning Challenge",
        sub: "Competitive ML modeling & evaluation challenge (MMIT Lohegaon).",
        actionType: "cred",
        target: "unstop-ml-verse",
        cta: "Inspect Certificate"
      },
      {
        cat: "honor",
        label: "MMIT Anubhuti 2K26",
        title: "Table Tennis Runner-Up Trophy & Academic 9.71 CGPA",
        sub: "Girls-Singles Runner-Up Trophy, Medal & On-Stage Award + 9.71/10 SPPU CGPA.",
        actionType: "cred",
        target: "mmit-anubhuti",
        cta: "Open 3-Photo Triptych"
      }
    ];

    gridEl.innerHTML = MILESTONES.map(function (m) {
      return (
        '<article class="ot-wall-card" data-wall-cat="' +
        m.cat +
        '" tabindex="0" role="button" data-action-type="' +
        m.actionType +
        '" data-action-target="' +
        m.target +
        '">' +
        '<div class="ot-wall-cat"><span>' +
        escapeHtml(m.label) +
        '</span><i class="ph ph-cube"></i></div>' +
        '<h4 class="ot-wall-title">' +
        escapeHtml(m.title) +
        "</h4>" +
        '<p class="ot-wall-sub">' +
        escapeHtml(m.sub) +
        "</p>" +
        '<span class="ot-wall-cta"><span>' +
        escapeHtml(m.cta) +
        '</span><i class="ph ph-arrow-right"></i></span>' +
        "</article>"
      );
    }).join("");

    gridEl.querySelectorAll(".ot-wall-card").forEach(function (card) {
      function triggerCard() {
        var type = card.getAttribute("data-action-type");
        var target = card.getAttribute("data-action-target");
        if (type === "cred" && typeof window.otOpenCredentialById === "function") {
          window.otOpenCredentialById(target);
        } else if (type === "scroll" && target) {
          var dest = document.querySelector(target);
          if (dest) dest.scrollIntoView({ behavior: REDUCED_MOTION ? "auto" : "smooth" });
        }
      }

      card.addEventListener("click", triggerCard);
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          triggerCard();
        }
      });

      if (!IS_TOUCH && !REDUCED_MOTION) {
        card.addEventListener("mousemove", function (e) {
          var r = card.getBoundingClientRect();
          if (!r.width || !r.height) return;
          var x = (e.clientX - r.left) / r.width;
          var y = (e.clientY - r.top) / r.height;
          card.style.transform =
            "perspective(800px) rotateX(" +
            ((0.5 - y) * 9).toFixed(2) +
            "deg) rotateY(" +
            ((x - 0.5) * 10).toFixed(2) +
            "deg) translateY(-4px)";
        });
        card.addEventListener("mouseleave", function () {
          card.style.transform = "";
        });
      }
    });

    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var cat = btn.getAttribute("data-wall-filter");
        filterBtns.forEach(function (b) {
          b.classList.remove("is-active");
        });
        btn.classList.add("is-active");

        gridEl.querySelectorAll(".ot-wall-card").forEach(function (c) {
          c.classList.toggle("is-hidden", cat !== "all" && c.getAttribute("data-wall-cat") !== cat);
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. INTERACTIVE RESUME VIEWER UPGRADE
     ------------------------------------------------------------------------ */
  function initInteractiveResumeViewer() {
    var cvModal = document.getElementById("cvPreviewModal");
    if (!cvModal) return;

    var tabBtns = cvModal.querySelectorAll("[data-cv-tab]");
    var panels = cvModal.querySelectorAll("[data-cv-panel]");
    var copyBtn = document.getElementById("otCopyCvSummaryBtn");

    tabBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var tab = btn.getAttribute("data-cv-tab");
        tabBtns.forEach(function (b) {
          b.classList.remove("is-active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", "true");

        panels.forEach(function (p) {
          p.hidden = tab !== "all" && p.getAttribute("data-cv-panel") !== tab;
        });
      });
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var summary =
          "Samrudhi Jadhav | AI & Data Science Engineer (B.E. MMIT SPPU 2027, CGPA 9.71/10)\n" +
          "Skills: Python, Machine Learning, Generative AI, LLMs, RAG, FastAPI, Three.js, SQL, Power BI\n" +
          "Experience: Data Science & ML Intern @ Globe Creater Services LLP | Data Science Intern @ SparkIIT\n" +
          "Flagship: VaaniFlow AI (https://vaani-flow-ai.vercel.app)\n" +
          "GitHub: https://github.com/Samrudhi-J07 | Email: samrudhi.jadhav071023@gmail.com";

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(summary).then(function () {
            copyBtn.querySelector("span").textContent = "Summary Copied!";
            setTimeout(function () {
              copyBtn.querySelector("span").textContent = "Copy Summary";
            }, 2200);
          });
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     1. AI PORTFOLIO ASSISTANT CHATBOT
     ------------------------------------------------------------------------ */
  function initAiPortfolioAssistant() {
    var launcher = document.getElementById("otAiLauncher");
    var drawer = document.getElementById("otAiDrawer");
    var closeBtn = document.getElementById("otAiCloseBtn");
    var messagesEl = document.getElementById("otAiMessages");
    var formEl = document.getElementById("otAiForm");
    var inputEl = document.getElementById("otAiInput");
    var suggBtns = document.querySelectorAll("[data-ai-q]");

    if (!launcher || !drawer || !messagesEl || !formEl) return;

    var KB = [
      {
        keywords: ["vaaniflow", "voice", "orb", "whisper", "gemini", "edge-tts", "multilingual", "razorpay"],
        reply:
          "VaaniFlow AI is Samrudhi's flagship multilingual voice-first AI workspace supporting English, Hindi, Marathi, and code-switched Hinglish/Minglish. It combines a 3D Three.js VoiceOrb, FastAPI SSE streaming, Groq Whisper STT, Gemini LLM, Edge-TTS barge-in, Tavily/DuckDuckGo citations, and 74/74 passing automated tests (66 pytest + 8 Vitest).",
        actions: [
          { label: "Inspect Architecture", href: "#otArchModule" },
          { label: "Open Case Study", triggerProject: "vaaniflow" }
        ]
      },
      {
        keywords: ["project", "projects", "build", "builds", "intelliinsight", "calling", "blinkit", "uber", "tumor", "cnn", "crud"],
        reply:
          "Samrudhi has 7 featured builds: VaaniFlow AI (voice AI), IntelliInsight AI (RAG + PostgreSQL), AI Calling Platform (LiveKit + Deepgram + Groq), Brain Tumor Detection (TensorFlow/Keras CNN + OpenCV), Blinkit & Uber Power BI dashboards (DAX), and Secure CRUD Application (SQLite parameterized SQL).",
        actions: [
          { label: "Explore Projects", href: "#projects" },
          { label: "Architecture Explorer", href: "#otArchModule" }
        ]
      },
      {
        keywords: ["intern", "internship", "experience", "work", "globe", "creater", "sparkiit", "company"],
        reply:
          "Samrudhi completed 2 industry internships: (1) Data Science & ML Intern (On-Site) at Globe Creater Services LLP, Pune (Jun–Aug 2026), working on Pandas/NumPy EDA & Scikit-learn models, and (2) Data Science Intern (Hybrid) at SparkIIT (Jan–Apr 2026), focusing on data cleaning, visual diagnostics, and predictive baselines.",
        actions: [{ label: "View Experience Timeline", href: "#experience" }]
      },
      {
        keywords: ["skill", "skills", "stack", "python", "sql", "fastapi", "rag", "llm", "power bi", "ml", "tech"],
        reply:
          "Core stack: Python, SQL (Joins, Window Functions, CTEs), Machine Learning (Scikit-learn, Regression, Classification), Deep Learning (CNN, TensorFlow, Keras, OpenCV), GenAI (LLMs, RAG, Groq, Gemini, Prompt Engineering, Embeddings), FastAPI, React, Three.js, PostgreSQL, and Power BI / DAX.",
        actions: [
          { label: "Skill Constellation", href: "#skills" },
          { label: "Code Playground", href: "#otCodePlayground" }
        ]
      },
      {
        keywords: ["cgpa", "gpa", "education", "college", "degree", "mmit", "sppu", "cert", "certification", "nvidia", "isro", "honeywell", "ibm", "hackathon", "sih", "table tennis", "trophy"],
        reply:
          "Samrudhi is pursuing her B.E. in Artificial Intelligence & Data Science at MMIT, SPPU Pune (Expected 2027) with a 9.71 / 10 CGPA. Key credentials include NVIDIA GenAI, Honeywell BharatCares 80h AI, ISRO/IIRS Hydroinformatics, IBM SkillsBuild (4 certs), C-DAC AR/VR, SIH 2024 & 2025, Unstop ML Verse, Deloitte simulation, and MMIT Anubhuti 2K26 Table Tennis Runner-Up.",
        actions: [
          { label: "Certifications Gallery", href: "#credentials" },
          { label: "3D Achievement Wall", href: "#otAchievementWall" }
        ]
      },
      {
        keywords: ["github", "repo", "repos", "repository", "repositories", "code", "sandbox"],
        reply:
          "Her verified GitHub profile is @Samrudhi-J07 (27 public repositories, including VaaniFlow-AI, daily-ai-ml-tech-learning, sql-interview-prep, machine-learning-projects, and Brain Tumor MRI CNN). You can inspect live repo telemetry in the AI Lab section.",
        actions: [
          { label: "Live GitHub Panel", href: "#otGithubPanel" },
          { label: "Open GitHub", external: "https://github.com/Samrudhi-J07" }
        ]
      },
      {
        keywords: ["contact", "email", "hire", "hiring", "resume", "cv", "linkedin", "kaggle", "reach"],
        reply:
          "You can reach Samrudhi at samrudhi.jadhav071023@gmail.com or connect via LinkedIn, GitHub (@Samrudhi-J07), and Kaggle (@samrudhi1016). She is open to AI/ML Engineering and Data Analyst roles.",
        actions: [
          { label: "Open Contact Lab", href: "#contact" },
          { label: "Kaggle", external: "https://www.kaggle.com/samrudhi1016" },
          { label: "Resume PDF", openCv: true }
        ]
      }
    ];

    function appendMessage(role, text, actions) {
      var bubble = document.createElement("div");
      bubble.className = "ot-ai-msg ot-ai-msg--" + role;
      var body = document.createElement("div");
      body.textContent = text;
      bubble.appendChild(body);

      if (actions && actions.length) {
        var row = document.createElement("div");
        row.className = "ot-ai-msg-actions";
        actions.forEach(function (act) {
          var el;
          if (act.external) {
            el = document.createElement("a");
            el.href = act.external;
            el.target = "_blank";
            el.rel = "noopener noreferrer";
          } else {
            el = document.createElement("button");
            el.type = "button";
            el.addEventListener("click", function () {
              if (act.openCv) {
                var cvBtn = document.querySelector("[data-open-cv]");
                if (cvBtn) cvBtn.click();
              } else if (act.triggerProject) {
                var pBtn = document.querySelector('[data-project-id="' + act.triggerProject + '"]');
                if (pBtn) pBtn.click();
              } else if (act.href) {
                var dest = document.querySelector(act.href);
                if (dest) dest.scrollIntoView({ behavior: REDUCED_MOTION ? "auto" : "smooth" });
              }
            });
          }
          el.className = "ot-ai-action-chip";
          el.textContent = act.label;
          row.appendChild(el);
        });
        bubble.appendChild(row);
      }

      messagesEl.appendChild(bubble);
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function answerQuery(rawQ) {
      var q = String(rawQ || "").toLowerCase();
      var best = null;
      var bestScore = 0;

      KB.forEach(function (entry) {
        var score = 0;
        entry.keywords.forEach(function (kw) {
          if (q.indexOf(kw) !== -1) score += kw.length > 4 ? 2 : 1;
        });
        if (score > bestScore) {
          bestScore = score;
          best = entry;
        }
      });

      if (!best) {
        return {
          reply:
            "I can answer questions grounded in Samrudhi's portfolio: VaaniFlow AI, her 7 projects, Globe Creater LLP & SparkIIT internships, Python/RAG/FastAPI/Power BI stack, 9.71 CGPA, 12 verified credentials, or GitHub (@Samrudhi-J07). Which topic would you like to inspect?",
          actions: [
            { label: "Open Resume", openCv: true },
            { label: "Explore AI Lab", href: "#ai-lab" }
          ]
        };
      }
      return best;
    }

    function toggleDrawer(forceState) {
      var nextOpen = typeof forceState === "boolean" ? forceState : !drawer.classList.contains("is-open");
      drawer.classList.toggle("is-open", nextOpen);
      drawer.setAttribute("aria-hidden", nextOpen ? "false" : "true");
      launcher.setAttribute("aria-expanded", nextOpen ? "true" : "false");
      if (nextOpen && inputEl) {
        setTimeout(function () {
          inputEl.focus();
        }, 120);
      }
    }

    appendMessage(
      "bot",
      "Hello! I'm Samrudhi's portfolio assistant. Ask me about VaaniFlow AI, her internships, 9.71 CGPA, certifications, tech stack, or how to connect.",
      [{ label: "Open Resume PDF", openCv: true }]
    );

    launcher.addEventListener("click", function () {
      toggleDrawer();
    });
    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        toggleDrawer(false);
      });
    }

    suggBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var q = btn.getAttribute("data-ai-q");
        if (!q) return;
        appendMessage("user", q);
        var res = answerQuery(q);
        appendMessage("bot", res.reply, res.actions);
      });
    });

    formEl.addEventListener("submit", function (e) {
      e.preventDefault();
      var q = inputEl ? inputEl.value.trim() : "";
      if (!q) return;
      appendMessage("user", q);
      if (inputEl) inputEl.value = "";
      var res = answerQuery(q);
      appendMessage("bot", res.reply, res.actions);
    });
  }

  /* ------------------------------------------------------------------------
     BOOT ALL AI LAB MODULES
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", function () {
    initVoiceIntro();
    initSkillEvidenceLinker();
    initArchitectureExplorer();
    initLiveGithubPanel();
    initCodePlayground();
    initAchievementWall();
    initInteractiveResumeViewer();
    initAiPortfolioAssistant();
    initMotionEnhancements();
  });
})();
