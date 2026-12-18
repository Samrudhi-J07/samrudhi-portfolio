/* ==========================================================================
   Samrudhi Jadhav — Art-Directed Editorial Motion & Interactions
   ========================================================================== */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const isFinePointer = window.matchMedia("(pointer: fine)").matches;

  const CASE_STUDIES = {
    "vaaniflow-ai": {
      title: "VaaniFlow AI",
      year: "2026",
      category: "Voice-First Multilingual AI · Three.js · FastAPI",
      image: "assets/images/thumbs/portfolio-two-thumb1.jpg",
      tagline:
        "Speak naturally. Know instantly — in English, Hindi, Marathi & Hinglish.",
      summary:
        "Full-stack voice-first multilingual assistant with an audio-reactive Three.js 3D VoiceOrb, Groq Whisper STT, streaming Gemini LLM with automatic 503 fallback, incremental Edge-TTS playback with barge-in interruption, Tavily + DDG grounded web citations, Gemini Image Studio, Google OAuth 2.0, conversation search/pin/export, and server-verified Razorpay INR billing.",
      deliverables: [
        "Real-time 3D VoiceOrb & Editable Live Transcript Studio",
        "12-Table SQLite Schema + 8 Modular FastAPI Routers",
        "Swappable Provider Protocols (STT, LLM, TTS, Search, ImageGen)",
      ],
      impact:
        "66/66 Backend Pytest & 8/8 Frontend Vitest verified · Live on Vercel + Render.",
      stack:
        "React 19 · TypeScript · Three.js · FastAPI · Gemini · Groq Whisper · Edge-TTS · SQLite",
      liveUrl: "https://vaani-flow-ai.vercel.app",
      githubUrl: "https://github.com/Samrudhi0710",
    },
    "intelli-insight": {
      title: "IntelliInsight AI Platform",
      year: "2026",
      category: "Decision Intelligence · RAG & LLMs",
      image: "assets/images/thumbs/portfolio-three-thumb1.jpg",
      tagline: "Natural language business analytics powered by RAG and LLMs.",
      summary:
        "Developed an AI-powered decision intelligence platform combining Retrieval-Augmented Generation (RAG) and Large Language Models so teams can query business metrics in plain language.",
      deliverables: [
        "RAG Semantic Search & Document Indexing Pipeline",
        "Interactive Forecasting & Analytics Dashboards",
        "FastAPI REST Endpoints & PostgreSQL Persistence",
      ],
      impact:
        "Automated insight generation and semantic search for data-driven decisions.",
      stack: "React · FastAPI · Python · PostgreSQL · RAG · LLM",
      githubUrl: "https://github.com/Samrudhi0710",
    },
    "ai-calling": {
      title: "AI Calling Platform",
      year: "2026",
      category: "Real-Time Voice AI · Enterprise Automation",
      image: "assets/images/thumbs/portfolio-three-thumb3.jpg",
      tagline:
        "Low-latency conversational voice workflows built on LiveKit & Groq.",
      summary:
        "Built a real-time AI voice assistant powered by Groq LLM, Deepgram Speech-to-Text, and LiveKit WebRTC rooms, backed by Retrieval-Augmented Generation (RAG) for enterprise automation.",
      deliverables: [
        "LiveKit Real-Time Voice Pipeline & Deepgram STT",
        "Groq LLM Conversational Agent with RAG Grounding",
        "FastAPI Orchestration & Enterprise Workflow APIs",
      ],
      impact:
        "Sub-second voice turn latency for automated enterprise calling workflows.",
      stack: "Python · FastAPI · LiveKit · Groq · Deepgram · RAG",
      githubUrl: "https://github.com/Samrudhi0710",
    },
    "blinkit-dashboard": {
      title: "Blinkit Sales Analysis Dashboard",
      year: "2025",
      category: "Business Intelligence · Power BI & DAX",
      image: "assets/images/thumbs/portfolio-three-thumb2.jpg",
      tagline:
        "Interactive retail analytics across sales, revenue & product trends.",
      summary:
        "Designed an interactive Power BI dashboard to analyze Blinkit retail sales, revenue velocity, customer purchasing trends, and outlet-level product performance.",
      deliverables: [
        "Custom DAX Measures & Executive KPI Cards",
        "Interactive Slicers & Category Drill-Downs",
        "Cleaned Excel Data Model & Visual Storytelling",
      ],
      impact:
        "Surfaced top-performing categories and regional revenue drivers at a glance.",
      stack: "Power BI · DAX · MS Excel · Data Modeling",
      githubUrl: "https://github.com/Samrudhi0710",
    },
    "uber-dashboard": {
      title: "Uber Trip Analysis Dashboard",
      year: "2025",
      category: "Operations BI · Power BI & DAX",
      image: "assets/images/thumbs/portfolio-three-thumb4.jpg",
      tagline: "Mapping booking trends, peak demand, and trip revenue.",
      summary:
        "Built an interactive Power BI analytics suite examining ride booking trends, hourly trip demand, payment mix, and operational efficiency across locations.",
      deliverables: [
        "Time-Series Demand & Booking Trend Analysis",
        "DAX Revenue & Utilization Metrics",
        "Drill-Through Reports & Dynamic Page Filters",
      ],
      impact:
        "Identified peak-hour demand windows and route-level performance opportunities.",
      stack: "Power BI · DAX · MS Excel · Drill-Through Reports",
      githubUrl: "https://github.com/Samrudhi0710",
    },
    "brain-tumor": {
      title: "Brain Tumor Detection",
      year: "2025",
      category: "Deep Learning · Computer Vision",
      image: "assets/images/thumbs/portfolio-two-thumb2.jpg",
      tagline: "CNN-based medical imaging classification from brain MRI scans.",
      summary:
        "Developed a Convolutional Neural Network (CNN) pipeline using TensorFlow, Keras, and OpenCV for automated brain tumor classification from MRI imagery.",
      deliverables: [
        "OpenCV MRI Preprocessing & Augmentation Pipeline",
        "Custom CNN Architecture & Training Evaluation",
        "Optimizer Benchmark (Adam, RMSprop, SGD)",
      ],
      impact:
        "Improved validation accuracy and convergence stability via optimizer tuning.",
      stack: "Python · TensorFlow · Keras · OpenCV · CNN",
      githubUrl: "https://github.com/Samrudhi0710",
    },
    "secure-crud": {
      title: "Secure CRUD Application",
      year: "2025",
      category: "Application Security · Python & SQLite",
      image: "assets/images/thumbs/portfolio-two-thumb3.jpg",
      tagline:
        "SQL-injection resistant data management with interactive analytics.",
      summary:
        "Engineered a secure CRUD web application in Python and Streamlit enforcing parameterized SQL queries, input validation, and clean visual reporting on SQLite.",
      deliverables: [
        "Parameterized SQLite Queries Preventing SQL Injection",
        "Strict Schema & Input Validation Layer",
        "Interactive Streamlit Management & Visual UI",
      ],
      impact:
        "Zero-trust query handling paired with intuitive data operations.",
      stack: "Python · Streamlit · SQLite · Security",
      githubUrl: "https://github.com/Samrudhi0710",
    },
  };

  function showToast(message) {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const toast = document.createElement("div");
    toast.textContent = message;
    Object.assign(toast.style, {
      position: "fixed",
      bottom: "28px",
      right: "28px",
      zIndex: "9999",
      background: "#0f1013",
      color: "#f5f1e8",
      padding: "12px 20px",
      borderRadius: "999px",
      fontFamily: "var(--ed-mono, monospace)",
      fontSize: "0.74rem",
      letterSpacing: "0.08em",
      boxShadow: "0 16px 36px rgba(0,0,0,0.24)",
      opacity: "0",
      transform: "translateY(12px)",
      transition: "opacity 0.3s ease, transform 0.3s ease",
    });
    container.appendChild(toast);
    requestAnimationFrame(() => {
      toast.style.opacity = "1";
      toast.style.transform = "translateY(0)";
    });
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(10px)";
      setTimeout(() => toast.remove(), 350);
    }, 2800);
  }

  function scrollToSection(selector) {
    const target = document.querySelector(selector);
    if (!target) return;
    if (
      window.__edScrollSmoother &&
      typeof window.__edScrollSmoother.scrollTo === "function"
    ) {
      window.__edScrollSmoother.scrollTo(target, true, "top 72px");
    } else {
      const y = target.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  }

  function initScrollProgressAndNav() {
    const bar = document.getElementById("edScrollProgress");
    const updateProgress = () => {
      if (!bar) return;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      bar.style.width = `${Math.min(100, Math.max(0, pct)).toFixed(2)}%`;
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();

    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      const href = link.getAttribute("href");
      if (!href || href === "#" || href.length < 2) return;
      link.addEventListener("click", (e) => {
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        document
          .querySelector(".tw-offcanvas-2-area")
          ?.classList.remove("opened");
        scrollToSection(href);
      });
    });

    const navLinks = Array.from(
      document.querySelectorAll(".ed-nav-links a[href^='#']")
    );
    const sections = navLinks
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    if (sections.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = "#" + entry.target.id;
              navLinks.forEach((a) =>
                a.classList.toggle("is-active", a.getAttribute("href") === id)
              );
            }
          });
        },
        { rootMargin: "-36% 0px -48% 0px" }
      );
      sections.forEach((sec) => observer.observe(sec));
    }
  }

  function initHeroAnimations() {
    const handwritten = document.querySelector(".ed-handwritten-text");
    const underlinePath = document.querySelector(
      ".ed-handwritten-svg-underline path"
    );

    if (prefersReducedMotion || typeof gsap === "undefined") {
      handwritten?.classList.add("is-revealed");
      if (underlinePath) underlinePath.style.strokeDashoffset = "0";
      return;
    }

    const startHeroSequence = () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".ed-hero-meta-bar", {
        y: 16,
        opacity: 0,
        duration: 0.55,
      })
        .from(
          ".ed-hero-line--serif",
          {
            y: 36,
            opacity: 0,
            duration: 0.72,
          },
          "-=0.3"
        )
        .add(() => {
          handwritten?.classList.add("is-revealed");
        }, "-=0.3")
        .to(
          underlinePath,
          {
            strokeDashoffset: 0,
            duration: 1.05,
            ease: "power2.inOut",
          },
          "-=0.15"
        )
        .from(
          ".ed-hero-line--italic",
          {
            y: 32,
            opacity: 0,
            duration: 0.72,
          },
          "-=0.82"
        )
        .from(
          ".ed-hero-lead, .ed-skill-pills, .ed-hero-actions",
          {
            y: 20,
            opacity: 0,
            stagger: 0.08,
            duration: 0.6,
          },
          "-=0.45"
        )
        .from(
          ".ed-hero .ed-badge-stage",
          {
            y: -36,
            rotation: -3,
            opacity: 0,
            duration: 0.92,
            ease: "back.out(1.2)",
          },
          "-=0.72"
        );
    };

    setTimeout(startHeroSequence, 1450);

    // Mouse-responsive floating elements & return smoothly on leave
    if (isFinePointer) {
      const hero = document.getElementById("hero");
      const floaters = document.querySelectorAll(".ed-floater[data-depth]");
      const orbitSys = document.querySelector(".ed-hero-orbit-system");
      if (hero && (floaters.length || orbitSys)) {
        hero.addEventListener("mousemove", (e) => {
          const rect = hero.getBoundingClientRect();
          const cx = (e.clientX - rect.left) / rect.width - 0.5;
          const cy = (e.clientY - rect.top) / rect.height - 0.5;
          floaters.forEach((f) => {
            const depth = parseFloat(f.dataset.depth || "20");
            gsap.to(f, {
              x: cx * depth,
              y: cy * depth,
              duration: 0.9,
              ease: "power2.out",
            });
          });
          if (orbitSys) {
            gsap.to(orbitSys, {
              x: cx * -18,
              y: cy * -14,
              duration: 1,
              ease: "power2.out",
            });
          }
        });
        hero.addEventListener("mouseleave", () => {
          floaters.forEach((f) => {
            gsap.to(f, { x: 0, y: 0, duration: 1.1, ease: "power3.out" });
          });
          if (orbitSys) {
            gsap.to(orbitSys, { x: 0, y: 0, duration: 1.1, ease: "power3.out" });
          }
        });
      }
    }
  }

  /* ------------------------------------------------------------------------
     Interactive 3D Canvas Environment (Spheres, Orbital Rings, Waves & Dust)
     ------------------------------------------------------------------------ */
  function initHero3DCanvas() {
    const canvas = document.getElementById("hero3dCanvas");
    const hero = document.getElementById("hero");
    if (!canvas || !hero) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;
    let isVisible = true;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let mouseX = 0;
    let mouseY = 0;

    const particles = Array.from({ length: 44 }, (_, i) => ({
      x: ((i * 73) % 100) / 100 - 0.5,
      y: ((i * 41) % 100) / 100 - 0.5,
      z: 0.25 + ((i * 29) % 75) / 100,
      size: 1.1 + (i % 3) * 0.65,
      vx: ((i % 2 === 0 ? 1 : -1) * (0.00018 + (i % 5) * 0.00004)),
      vy: ((i % 3 === 0 ? -1 : 1) * (0.00014 + (i % 4) * 0.00003)),
      color:
        i % 3 === 0
          ? "rgba(30, 68, 196, 0.34)"
          : i % 3 === 1
          ? "rgba(180, 166, 226, 0.55)"
          : "rgba(18, 19, 22, 0.16)",
    }));

    const spheres = [
      { x: 0.78, y: 0.26, r: 92, depth: 34, phase: 0.2, tone: "lavender" },
      { x: 0.22, y: 0.76, r: 64, depth: 22, phase: 1.7, tone: "cobalt" },
      { x: 0.58, y: 0.68, r: 42, depth: 42, phase: 3.1, tone: "cream" },
      { x: 0.88, y: 0.78, r: 54, depth: 28, phase: 4.4, tone: "lavender" },
    ];

    function resize() {
      const rect = hero.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawSphere(sx, sy, radius, tone) {
      const grad = ctx.createRadialGradient(
        sx - radius * 0.3,
        sy - radius * 0.32,
        radius * 0.1,
        sx,
        sy,
        radius
      );
      if (tone === "cobalt") {
        grad.addColorStop(0, "rgba(255, 255, 255, 0.62)");
        grad.addColorStop(0.38, "rgba(30, 68, 196, 0.18)");
        grad.addColorStop(1, "rgba(30, 68, 196, 0.02)");
      } else if (tone === "lavender") {
        grad.addColorStop(0, "rgba(255, 255, 255, 0.78)");
        grad.addColorStop(0.45, "rgba(180, 166, 226, 0.28)");
        grad.addColorStop(1, "rgba(229, 223, 246, 0.02)");
      } else {
        grad.addColorStop(0, "rgba(255, 255, 255, 0.86)");
        grad.addColorStop(0.55, "rgba(232, 225, 211, 0.32)");
        grad.addColorStop(1, "rgba(245, 241, 232, 0.02)");
      }
      ctx.beginPath();
      ctx.arc(sx, sy, radius, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.lineWidth = 0.8;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.42)";
      ctx.stroke();
    }

    function drawWaves(time) {
      const baseY = height * 0.84;
      for (let w = 0; w < 2; w++) {
        ctx.beginPath();
        for (let x = 0; x <= width; x += 24) {
          const y =
            baseY +
            w * 18 +
            Math.sin(x * 0.0045 + time * 0.0008 + w * 1.4) * (16 + mouseY * 14) +
            Math.cos(x * 0.002 + time * 0.0005) * 8;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle =
          w === 0 ? "rgba(30, 68, 196, 0.1)" : "rgba(180, 166, 226, 0.24)";
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }
    }

    function drawOrbitalEllipses(time) {
      const cx = width * 0.72 + mouseX * 16;
      const cy = height * 0.48 + mouseY * 12;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.28 + Math.sin(time * 0.0003) * 0.04);
      ctx.beginPath();
      ctx.ellipse(0, 0, Math.min(270, width * 0.24), 76, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(30, 68, 196, 0.12)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    }

    function render(time) {
      ctx.clearRect(0, 0, width, height);

      mouseX += (targetMouseX - mouseX) * 0.07;
      mouseY += (targetMouseY - mouseY) * 0.07;

      drawWaves(time);
      drawOrbitalEllipses(time);

      // 3D Spheres
      spheres.forEach((sp) => {
        const floatY = Math.sin(time * 0.0009 + sp.phase) * 10;
        const sx = sp.x * width + mouseX * sp.depth;
        const sy = sp.y * height + floatY + mouseY * sp.depth;
        drawSphere(sx, sy, sp.r, sp.tone);
      });

      // 3D-projected drifting particles
      particles.forEach((p) => {
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x > 0.55) p.x = -0.55;
          if (p.x < -0.55) p.x = 0.55;
          if (p.y > 0.55) p.y = -0.55;
          if (p.y < -0.55) p.y = 0.55;
        }
        const px = (0.5 + p.x) * width + mouseX * (38 * p.z);
        const py = (0.5 + p.y) * height + mouseY * (32 * p.z);
        ctx.beginPath();
        ctx.arc(px, py, p.size * (0.75 + p.z * 0.6), 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      });

      if (!prefersReducedMotion && isVisible && !document.hidden) {
        rafId = requestAnimationFrame(render);
      } else {
        rafId = null;
      }
    }

    resize();
    window.addEventListener("resize", resize, { passive: true });

    if (isFinePointer && !prefersReducedMotion) {
      hero.addEventListener(
        "mousemove",
        (e) => {
          const rect = hero.getBoundingClientRect();
          targetMouseX = (e.clientX - rect.left) / rect.width - 0.5;
          targetMouseY = (e.clientY - rect.top) / rect.height - 0.5;
        },
        { passive: true }
      );
      hero.addEventListener("mouseleave", () => {
        targetMouseX = 0;
        targetMouseY = 0;
      });
    }

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
          if (isVisible && !rafId && !prefersReducedMotion) {
            rafId = requestAnimationFrame(render);
          }
        },
        { threshold: 0.05 }
      );
      obs.observe(hero);
    }

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && isVisible && !rafId && !prefersReducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    });

    rafId = requestAnimationFrame(render);
  }

  function initMagneticButtons() {
    if (prefersReducedMotion || !isFinePointer || typeof gsap === "undefined")
      return;

    document.querySelectorAll(".ed-magnetic").forEach((wrap) => {
      wrap.addEventListener("mousemove", (e) => {
        const rect = wrap.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.28;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.28;
        gsap.to(wrap, { x, y, duration: 0.45, ease: "power2.out" });
      });
      wrap.addEventListener("mouseleave", () => {
        gsap.to(wrap, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.4)" });
      });
    });
  }

  function init3DTilt() {
    if (prefersReducedMotion || !isFinePointer) return;

    document.querySelectorAll("[data-tilt-card]").forEach((el) => {
      const maxTilt = parseFloat(el.dataset.tiltMax || "9");
      let targetRX = 0;
      let targetRY = 0;
      let currentRX = 0;
      let currentRY = 0;
      let rafId = null;
      let hovering = false;

      function animateTilt() {
        currentRX += (targetRX - currentRX) * 0.12;
        currentRY += (targetRY - currentRY) * 0.12;

        el.style.transform = hovering
          ? `perspective(1100px) rotateX(${currentRX.toFixed(
              2
            )}deg) rotateY(${currentRY.toFixed(2)}deg) scale3d(1.018, 1.018, 1.018)`
          : "";

        if (
          hovering ||
          Math.abs(currentRX) > 0.05 ||
          Math.abs(currentRY) > 0.05
        ) {
          rafId = requestAnimationFrame(animateTilt);
        } else {
          el.style.transform = "";
          rafId = null;
        }
      }

      el.addEventListener("mouseenter", () => {
        hovering = true;
        el.classList.add("is-hovered");
        if (!rafId) rafId = requestAnimationFrame(animateTilt);
      });

      el.addEventListener("mousemove", (e) => {
        const rect = el.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;

        targetRY = (px - 0.5) * (maxTilt * 2);
        targetRX = (0.5 - py) * (maxTilt * 2);

        el.style.setProperty("--glare-x", `${(px * 100).toFixed(1)}%`);
        el.style.setProperty("--glare-y", `${(py * 100).toFixed(1)}%`);
        el.style.setProperty(
          "--holo-angle",
          `${(105 + (px - 0.5) * 80).toFixed(1)}deg`
        );
        el.style.setProperty(
          "--shadow-x",
          `${((0.5 - px) * 28).toFixed(1)}px`
        );
        el.style.setProperty(
          "--shadow-y",
          `${(28 + (0.5 - py) * 16).toFixed(1)}px`
        );
      });

      el.addEventListener("mouseleave", () => {
        hovering = false;
        el.classList.remove("is-hovered");
        targetRX = 0;
        targetRY = 0;
        el.style.setProperty("--shadow-x", "0px");
        el.style.setProperty("--shadow-y", "32px");
      });
    });

    const flipper = document.getElementById("heroBadgeFlipper");
    if (flipper) {
      flipper.addEventListener("click", (e) => {
        if (e.target.closest("a")) return;
        flipper.classList.toggle("is-flipped");
      });
    }
  }

  function initProjectCarousel() {
    const container = document.querySelector(".ed-work-swiper");
    if (!container || typeof Swiper === "undefined") return;

    const counterEl = document.getElementById("workSlideCounter");
    const totalSlides = container.querySelectorAll(".swiper-slide").length;

    const updateCounter = (realIndex) => {
      if (!counterEl) return;
      const cur = String(realIndex + 1).padStart(2, "0");
      const tot = String(totalSlides).padStart(2, "0");
      counterEl.textContent = `[ ${cur} / ${tot} ]`;
    };

    const animateActiveSlideTitle = (sw) => {
      if (prefersReducedMotion || typeof gsap === "undefined") return;
      const active = sw.slides?.[sw.activeIndex];
      const title = active?.querySelector(".ed-project-headline");
      if (title) {
        gsap.fromTo(
          title,
          { y: 18, opacity: 0.45 },
          { y: 0, opacity: 1, duration: 0.65, ease: "power3.out" }
        );
      }
    };

    window.__edWorkSwiper = new Swiper(".ed-work-swiper", {
      slidesPerView: "auto",
      centeredSlides: true,
      spaceBetween: 36,
      speed: 840,
      loop: true,
      grabCursor: true,
      keyboard: {
        enabled: true,
        onlyInViewport: true,
      },
      navigation: {
        nextEl: ".ed-work-next",
        prevEl: ".ed-work-prev",
      },
      pagination: {
        el: ".ed-carousel-pagination",
        clickable: true,
      },
      breakpoints: {
        0: { spaceBetween: 18 },
        768: { spaceBetween: 30 },
        1200: { spaceBetween: 44 },
      },
      on: {
        init(sw) {
          updateCounter(sw.realIndex);
        },
        slideChange(sw) {
          updateCounter(sw.realIndex);
          animateActiveSlideTitle(sw);
        },
      },
    });
  }

  function initScrollAnimations() {
    if (prefersReducedMotion || typeof gsap === "undefined") return;
    if (typeof ScrollTrigger !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
    }

    gsap.utils.toArray(".ed-reveal-up").forEach((el) => {
      gsap.from(el, {
        y: 34,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 86%",
          once: true,
        },
      });
    });

    // Vertical Experience Timeline Scrub Progress
    const timelineProgress = document.getElementById("edTimelineProgress");
    if (timelineProgress && typeof ScrollTrigger !== "undefined") {
      gsap.to(timelineProgress, {
        height: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: ".ed-timeline-wrap",
          start: "top 72%",
          end: "bottom 65%",
          scrub: 0.6,
        },
      });
    }

    // Spotlight subtle parallax
    const spotlightImg = document.querySelector(".ed-spotlight-frame img");
    if (spotlightImg && typeof ScrollTrigger !== "undefined") {
      gsap.to(spotlightImg, {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: ".ed-spotlight",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    }

    // Supported real stats count-up
    document.querySelectorAll("[data-count-target]").forEach((el) => {
      const target = parseFloat(el.dataset.countTarget);
      const decimals = parseInt(el.dataset.countDecimals || "0", 10);
      const suffix = el.dataset.countSuffix || "";
      if (Number.isNaN(target) || typeof ScrollTrigger === "undefined") return;
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 1.4,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
        onUpdate: () => {
          el.textContent = obj.val.toFixed(decimals) + suffix;
        },
      });
    });
  }

  function initSkillFilters() {
    const tabs = document.querySelectorAll(".ed-filter-tab");
    const cards = document.querySelectorAll(".ed-skill-card[data-skill-cat]");
    if (!tabs.length || !cards.length) return;

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const filter = tab.dataset.skillFilter;
        tabs.forEach((t) => t.classList.toggle("is-active", t === tab));
        cards.forEach((card) => {
          const match =
            filter === "all" || card.dataset.skillCat === filter;
          card.classList.toggle("is-dimmed", !match);
        });
      });
    });
  }

  function initModals() {
    const projectModal = document.getElementById("projectDetailModal");
    const cvModal = document.getElementById("cvPreviewModal");

    function openModal(modal) {
      if (!modal) return;
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
    }

    function closeModal(modal) {
      if (!modal) return;
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
    }

    document.querySelectorAll("[data-project-id]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = btn.dataset.projectId;
        const data = CASE_STUDIES[id];
        if (!data || !projectModal) return;

        document.getElementById("modalProjectCategory").textContent =
          `${data.category} · ${data.year}`;
        document.getElementById("modalProjectTitle").textContent = data.title;
        document.getElementById("modalProjectTagline").textContent =
          data.tagline;
        document.getElementById("modalProjectSummary").textContent =
          data.summary;
        document.getElementById("modalProjectImpact").textContent = data.impact;
        document.getElementById("modalProjectStack").textContent = data.stack;
        const imgEl = document.getElementById("modalProjectImage");
        imgEl.src = data.image;
        imgEl.alt = data.title;

        const listEl = document.getElementById("modalProjectDeliverables");
        listEl.innerHTML = "";
        data.deliverables.forEach((item) => {
          const li = document.createElement("li");
          li.textContent = item;
          listEl.appendChild(li);
        });

        const liveLink = document.getElementById("modalProjectLiveLink");
        if (liveLink) {
          if (data.liveUrl) {
            liveLink.href = data.liveUrl;
            liveLink.classList.remove("d-none");
          } else {
            liveLink.classList.add("d-none");
          }
        }

        const githubLink = document.getElementById("modalProjectGithubLink");
        if (githubLink && data.githubUrl) {
          githubLink.href = data.githubUrl;
        }

        openModal(projectModal);
      });
    });

    document.querySelectorAll("[data-open-cv]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        openModal(cvModal);
      });
    });

    document.querySelectorAll(".ed-modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop || e.target.closest(".ed-modal-close")) {
          closeModal(backdrop);
        }
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document
          .querySelectorAll(".ed-modal-backdrop.is-open")
          .forEach(closeModal);
      }
    });

    document
      .getElementById("modalStartSimilarBtn")
      ?.addEventListener("click", () => {
        closeModal(projectModal);
        scrollToSection("#contact");
      });

    document.getElementById("printCvBtn")?.addEventListener("click", () => {
      window.print();
    });
  }

  function initContactInteractions() {
    document.querySelectorAll("[data-copy-email]").forEach((el) => {
      el.addEventListener("click", (e) => {
        if (el.classList.contains("ed-email-copy-banner")) {
          e.preventDefault();
        }
        const email = el.dataset.copyEmail;
        if (!email) return;
        const chip = el.querySelector(".ed-email-copy-chip");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(() => {
            showToast(`Copied ${email} to clipboard`);
            if (chip) {
              chip.textContent = "Copied ✓";
              setTimeout(() => (chip.textContent = "Click to copy"), 2200);
            }
          });
        } else {
          showToast(`Email: ${email}`);
        }
      });
    });

    const form = document.getElementById("edContactForm");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = form.querySelector('[name="name"]')?.value.trim();
        const email = form.querySelector('[name="email"]')?.value.trim();
        const message = form.querySelector('[name="message"]')?.value.trim();

        if (!name || !email || !message) {
          showToast("Please complete your name, email, and project message.");
          return;
        }

        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = "Inquiry Sent ✓";
        submitBtn.disabled = true;
        showToast(`Thank you, ${name}! Your message has been received.`);

        setTimeout(() => {
          form.reset();
          submitBtn.textContent = originalText;
          submitBtn.disabled = false;
        }, 2600);
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initScrollProgressAndNav();
    initHero3DCanvas();
    initHeroAnimations();
    initMagneticButtons();
    init3DTilt();
    initProjectCarousel();
    initScrollAnimations();
    initSkillFilters();
    initModals();
    initContactInteractions();
  });
})();
