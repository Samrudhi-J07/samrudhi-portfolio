/* ==========================================================================
   3D ROTATING CUBE EXPERIENCE & 5-STYLE SECTION TRANSITION CONTROLLER
   - Modes: page-flip (default), cube-3d, curtain, slide, portal
   - Preserves section IDs, direct links, natural scrolling, & browser history
   - Smart device scaling: Desktop 3D / Tablet tuned / Mobile lightweight slide
   - Respects prefers-reduced-motion & prevents overlapping concurrent transitions
   ========================================================================== */

(function () {
  "use strict";

  var REDUCED_MOTION =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var IS_TOUCH = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;

  var STORAGE_KEY = "ot_portfolio_transition_mode";

  var TRANSITION_META = {
    "page-flip": { label: "3D Flip", name: "Realistic 3D Page Flip", duration: 640 },
    "cube-3d": { label: "3D Cube", name: "3D Cube Rotation", duration: 700 },
    curtain: { label: "Curtain", name: "Curtain Reveal", duration: 540 },
    slide: { label: "Slide", name: "Horizontal Slide", duration: 440 },
    portal: { label: "AI Portal", name: "Glowing AI Portal", duration: 540 }
  };

  var SECTION_CATALOG = [
    {
      id: "hero",
      kicker: "00 // Portfolio Home",
      title: "Engineering Intelligence",
      desc: "Voice-first AI, ML Engineering & Applied Data Science workspace by Samrudhi Jadhav (9.71 CGPA).",
      face: "front",
      rotX: 0,
      rotY: 0
    },
    {
      id: "projects",
      kicker: "01 // Selected Creations",
      title: "Featured Projects",
      desc: "VaaniFlow AI, IntelliInsight RAG, AI Calling Platform, Blinkit & Uber Power BI suites, Brain Tumor CNN.",
      face: "right",
      rotX: 0,
      rotY: -90
    },
    {
      id: "about",
      kicker: "02 // Academic Rigor",
      title: "About Me & Education",
      desc: "B.E. in Artificial Intelligence & Data Science at MMIT Pune (SPPU 2027) · 9.71 / 10 CGPA.",
      face: "back",
      rotX: 0,
      rotY: -180
    },
    {
      id: "experience",
      kicker: "03 // Industry Timeline",
      title: "Applied Internships",
      desc: "Data Science & ML Intern at Globe Creater Services LLP & Data Science Intern at SparkIIT.",
      face: "left",
      rotX: 0,
      rotY: 90
    },
    {
      id: "skills",
      kicker: "04 // Capability Constellation",
      title: "Technical Stack",
      desc: "Python, FastAPI, LLMs, RAG, Three.js VoiceOrb, Scikit-learn, TensorFlow, SQL & Power BI.",
      face: "top",
      rotX: -90,
      rotY: 0
    },
    {
      id: "credentials",
      kicker: "05 // Verified Archive",
      title: "Certifications & Honors",
      desc: "NVIDIA GenAI, Honeywell BharatCares, ISRO/IIRS, IBM SkillsBuild, C-DAC AR/VR & Table Tennis Runner-Up.",
      face: "right",
      rotX: 0,
      rotY: -90
    },
    {
      id: "ai-lab",
      kicker: "05B // Interactive Sandbox",
      title: "AI Systems Sandbox",
      desc: "VaaniFlow Architecture Explorer, @Samrudhi-J07 Live GitHub, Python/SQL/ML Playground & 3D Wall.",
      face: "top",
      rotX: -90,
      rotY: 0
    },
    {
      id: "samrudhi-os",
      kicker: "05C // AI Operating System",
      title: "SAMRUDHI.OS Command Center",
      desc: "Holographic interactive terminal for exploring skills, projects, credentials & resume via live commands.",
      face: "front",
      rotX: 0,
      rotY: 0
    },
    {
      id: "contact",
      kicker: "06 // Neural Comm Lab",
      title: "Start a Conversation",
      desc: "Open to AI/ML Engineering & Data Science internships — interactive comm console & quick access.",
      face: "bottom",
      rotX: 90,
      rotY: 0
    }
  ];

  // 6 Canonical Faces of the Interactive 3D Cube Object
  var CUBE_FACES = [
    { face: "front", sectionId: "hero", rotX: 0, rotY: 0 },
    { face: "right", sectionId: "projects", rotX: 0, rotY: -90 },
    { face: "back", sectionId: "about", rotX: 0, rotY: -180 },
    { face: "left", sectionId: "experience", rotX: 0, rotY: 90 },
    { face: "top", sectionId: "skills", rotX: -90, rotY: 0 },
    { face: "bottom", sectionId: "contact", rotX: 90, rotY: 0 }
  ];

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function findSectionMeta(id) {
    var clean = String(id || "").replace(/^#/, "");
    for (var i = 0; i < SECTION_CATALOG.length; i++) {
      if (SECTION_CATALOG[i].id === clean) return { meta: SECTION_CATALOG[i], index: i };
    }
    return null;
  }

  function getCurrentSectionIndex() {
    var scrollPos = window.scrollY + window.innerHeight * 0.35;
    var bestIdx = 0;
    for (var i = 0; i < SECTION_CATALOG.length; i++) {
      var el = document.getElementById(SECTION_CATALOG[i].id);
      if (el && el.offsetTop <= scrollPos) {
        bestIdx = i;
      }
    }
    return bestIdx;
  }

  function initTransitionsAndCube() {
    var modeBtn = document.getElementById("otTxModeBtn");
    var modeLabelEl = document.getElementById("otTxModeLabel");
    var dropdownEl = document.getElementById("otTxDropdown");
    var optionBtns = document.querySelectorAll("[data-tx-select]");
    var prevSecBtn = document.getElementById("otNavPrevSec");
    var nextSecBtn = document.getElementById("otNavNextSec");
    var cubeOpenBtn = document.getElementById("otCubeStageBtn");
    var mobileCubeBtn = document.getElementById("otMobileCubeBtn");

    var overlay = document.getElementById("otTxOverlay");
    var offcanvas = document.querySelector(".tw-offcanvas-2-area");
    var offcanvasClose = document.querySelector(".tw-offcanvas-2-close-btn");

    // Interactive Cube Modal nodes
    var cubeModal = document.getElementById("otCubeExplorer");
    var cubeCloseBtn = document.getElementById("otCubeCloseBtn");
    var cubeStageEl = document.getElementById("otCubeStage");
    var cubeObjEl = document.getElementById("otCubeObject");
    var cubePrevBtn = document.getElementById("otCubePrevBtn");
    var cubeNextBtn = document.getElementById("otCubeNextBtn");
    var cubeFlipUpBtn = document.getElementById("otCubeFlipUpBtn");
    var cubeFlipDownBtn = document.getElementById("otCubeFlipDownBtn");
    var cubeJumpBtn = document.getElementById("otCubeJumpBtn");
    var cubeActiveName = document.getElementById("otCubeActiveName");
    var cubeFaceBtns = document.querySelectorAll("[data-cube-face-btn]");

    if (!overlay || !modeBtn) return;

    var activeMode = "page-flip";
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && TRANSITION_META[saved]) activeMode = saved;
    } catch (e) {}

    var isTransitioning = false;
    var activeTxTimers = [];
    var activeCubeFaceIdx = 0;
    var currentRotX = 0;
    var currentRotY = 0;
    var activeTiltX = 0;
    var activeTiltY = 0;

    function getPerfTier() {
      if (window.OT_PERF && typeof window.OT_PERF.getTier === "function") {
        return window.OT_PERF.getTier();
      }
      return REDUCED_MOTION ? "low" : window.innerWidth <= 767 ? "low" : "high";
    }

    function resolveEffectiveMode(mode) {
      if (REDUCED_MOTION) return "instant";
      // Honor every user-selected transition style across desktop, tablet & mobile
      return TRANSITION_META[mode] ? mode : "page-flip";
    }

    function clearTxTimers() {
      for (var i = 0; i < activeTxTimers.length; i++) {
        clearTimeout(activeTxTimers[i]);
      }
      activeTxTimers = [];
    }

    function scheduleTx(fn, ms) {
      var id = setTimeout(fn, ms);
      activeTxTimers.push(id);
      return id;
    }

    function cancelActiveTransition() {
      clearTxTimers();
      isTransitioning = false;
      document.body.classList.remove("is-tx-active");
      overlay.classList.remove("is-active");
      var flipCard = document.getElementById("otTxFlipCard");
      var cubePrism = document.getElementById("otTxCubePrism");
      var curtainStage = document.getElementById("otTxCurtainStage");
      var portalStage = document.getElementById("otTxPortalStage");
      if (flipCard) flipCard.classList.remove("is-animating", "is-dir-back");
      if (cubePrism) cubePrism.classList.remove("is-animating");
      if (curtainStage) curtainStage.classList.remove("is-closed");
      if (portalStage) portalStage.classList.remove("is-open");
    }

    function setTransitionMode(mode) {
      if (!TRANSITION_META[mode]) return;
      activeMode = mode;
      try {
        window.localStorage.setItem(STORAGE_KEY, mode);
      } catch (e) {}

      if (modeLabelEl) {
        modeLabelEl.textContent = "FX: " + TRANSITION_META[mode].label;
      }
      optionBtns.forEach(function (btn) {
        var match = btn.getAttribute("data-tx-select") === mode;
        btn.classList.toggle("is-active", match);
        btn.setAttribute("aria-checked", match ? "true" : "false");
      });
    }

    function closeDropdown() {
      if (!dropdownEl || !modeBtn) return;
      dropdownEl.classList.remove("is-open");
      modeBtn.setAttribute("aria-expanded", "false");
    }

    modeBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      var nextOpen = !dropdownEl.classList.contains("is-open");
      dropdownEl.classList.toggle("is-open", nextOpen);
      modeBtn.setAttribute("aria-expanded", nextOpen ? "true" : "false");
    });

    document.addEventListener("click", function (e) {
      if (dropdownEl && dropdownEl.classList.contains("is-open") && !dropdownEl.contains(e.target) && e.target !== modeBtn) {
        closeDropdown();
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && dropdownEl && dropdownEl.classList.contains("is-open")) {
        closeDropdown();
        modeBtn.focus();
      }
    });

    optionBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var selected = btn.getAttribute("data-tx-select");
        setTransitionMode(selected);
        closeDropdown();
      });
    });

    function buildFaceHtml(meta, badge) {
      return (
        '<div class="ot-tx-face-inner">' +
        "  <div>" +
        '    <div class="ot-tx-face-kicker">' +
        escapeHtml(badge || meta.kicker) +
        "</div>" +
        '    <h3 class="ot-tx-face-title">' +
        escapeHtml(meta.title) +
        "</h3>" +
        '    <p class="ot-tx-face-desc">' +
        escapeHtml(meta.desc) +
        "</p>" +
        "  </div>" +
        '  <div class="ot-tx-face-foot">' +
        "    <span>#" +
        escapeHtml(meta.id) +
        "</span>" +
        "    <span>Engaging Section &rarr;</span>" +
        "  </div>" +
        "</div>"
      );
    }

    function syncActiveNavLinks(sectionId) {
      var hash = "#" + sectionId;
      document.querySelectorAll(".ot-nav-link[href^='#']").forEach(function (link) {
        link.classList.toggle("is-active", link.getAttribute("href") === hash);
      });
    }

    function scrollSectionInstant(targetEl, updateHistory, sectionId) {
      if (updateHistory && window.history && window.history.pushState) {
        try {
          window.history.pushState({ sectionId: sectionId }, "", "#" + sectionId);
        } catch (err) {}
      }
      targetEl.scrollIntoView({ behavior: "auto", block: "start" });
      syncActiveNavLinks(sectionId);
      if (typeof ScrollTrigger !== "undefined") {
        setTimeout(function () {
          ScrollTrigger.refresh();
        }, 60);
      }
    }

    function openCvModalClean() {
      var cvModal = document.getElementById("cvPreviewModal");
      if (!cvModal) return;
      cvModal.classList.add("is-open");
      cvModal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    function navigateWithTransition(targetId, options) {
      options = options || {};
      var isResumeTarget = targetId === "resume";
      var found = isResumeTarget
        ? {
            meta: {
              id: "resume",
              kicker: "CV // Curriculum Vitae",
              title: "Resume & Credentials",
              desc: "Samrudhi Jadhav — Junior AI & ML Engineer Resume PDF, internships, projects & 9.71 CGPA record."
            },
            index: SECTION_CATALOG.length
          }
        : findSectionMeta(targetId);
      var targetEl = isResumeTarget ? null : document.getElementById(targetId);
      if (!found || (!isResumeTarget && !targetEl)) return;
      if (isTransitioning) {
        if (options.forceInterrupt) {
          cancelActiveTransition();
        } else {
          return;
        }
      }

      if (offcanvas && offcanvas.classList.contains("opened") && offcanvasClose) {
        offcanvasClose.click();
      }

      var curIdx = getCurrentSectionIndex();
      var fromMeta = SECTION_CATALOG[curIdx] || SECTION_CATALOG[0];
      var toMeta = found.meta;
      var direction = found.index >= curIdx ? 1 : -1;
      var effective = options.forceMode ? options.forceMode : resolveEffectiveMode(activeMode);
      var durScale = window.innerWidth <= 767 || getPerfTier() === "mid" ? 0.84 : 1.0;

      function commitDestination() {
        if (isResumeTarget) {
          openCvModalClean();
        } else {
          scrollSectionInstant(targetEl, options.pushHistory !== false, targetId);
        }
      }

      if (effective === "instant") {
        commitDestination();
        return;
      }

      clearTxTimers();
      isTransitioning = true;
      document.body.classList.add("is-tx-active");
      overlay.setAttribute("data-tx-mode", effective);

      // Mode 1: Realistic 3D Page Flip (Hinged Spine + Dynamic Fold Shadow)
      if (effective === "page-flip") {
        var flipDur = Math.round(640 * durScale);
        var flipUnder = document.getElementById("otTxFlipUnder");
        var flipCard = document.getElementById("otTxFlipCard");
        var flipFront = document.getElementById("otTxFlipFront");
        var flipBack = document.getElementById("otTxFlipBack");
        if (flipUnder) flipUnder.innerHTML = buildFaceHtml(toMeta, "ENTERING // " + toMeta.kicker);
        if (flipFront) flipFront.innerHTML = buildFaceHtml(fromMeta, "TURNING PAGE // " + fromMeta.kicker);
        if (flipBack) flipBack.innerHTML = buildFaceHtml(toMeta, "ARRIVED // " + toMeta.kicker);
        if (flipCard) {
          flipCard.classList.toggle("is-dir-back", direction < 0);
          flipCard.classList.add("is-animating");
          flipCard.style.transition = "none";
          flipCard.style.transform = "rotateY(0deg)";
          void flipCard.offsetWidth;
          overlay.classList.add("is-active");
          requestAnimationFrame(function () {
            flipCard.style.transition = "transform " + flipDur + "ms cubic-bezier(0.22, 1, 0.36, 1)";
            flipCard.style.transform = "rotateY(" + (direction >= 0 ? -176 : 176) + "deg)";
          });
        }

        scheduleTx(commitDestination, Math.round(flipDur * 0.56));

        scheduleTx(function () {
          overlay.classList.remove("is-active");
          if (flipCard) flipCard.classList.remove("is-animating", "is-dir-back");
          scheduleTx(function () {
            document.body.classList.remove("is-tx-active");
            isTransitioning = false;
          }, 140);
        }, flipDur + 40);
      } else if (effective === "cube-3d") {
        // Mode 2: 3D Cube Rotation (Forward Rotate Left / Backward Rotate Right)
        var cubeDur = Math.round(680 * durScale);
        var cubePrism = document.getElementById("otTxCubePrism");
        var faceFront = document.getElementById("otTxCubeFront");
        var faceRight = document.getElementById("otTxCubeRight");
        var faceLeft = document.getElementById("otTxCubeLeft");

        if (faceFront) faceFront.innerHTML = buildFaceHtml(fromMeta, "ACTIVE FACE // " + fromMeta.kicker);
        if (direction >= 0 && faceRight) {
          faceRight.innerHTML = buildFaceHtml(toMeta, "ROTATING TO // " + toMeta.kicker);
        } else if (faceLeft) {
          faceLeft.innerHTML = buildFaceHtml(toMeta, "ROTATING BACK // " + toMeta.kicker);
        }

        if (cubePrism) {
          var zDist = window.innerWidth <= 767 ? "42vw" : window.innerWidth <= 1024 ? "240px" : "280px";
          cubePrism.classList.add("is-animating");
          cubePrism.style.setProperty("--cube-z", zDist);
          cubePrism.style.transition = "none";
          cubePrism.style.transform = "translateZ(-" + zDist + ") rotateX(0deg) rotateY(0deg)";
          void cubePrism.offsetWidth;
          overlay.classList.add("is-active");
          requestAnimationFrame(function () {
            cubePrism.style.transition = "transform " + cubeDur + "ms cubic-bezier(0.22, 1, 0.36, 1)";
            cubePrism.style.transform =
              "translateZ(-" +
              zDist +
              ") rotateX(" +
              (direction >= 0 ? -6 : 6) +
              "deg) rotateY(" +
              (direction >= 0 ? -90 : 90) +
              "deg)";
          });
        }

        scheduleTx(commitDestination, Math.round(cubeDur * 0.56));

        scheduleTx(function () {
          overlay.classList.remove("is-active");
          if (cubePrism) cubePrism.classList.remove("is-animating");
          scheduleTx(function () {
            document.body.classList.remove("is-tx-active");
            isTransitioning = false;
          }, 140);
        }, cubeDur + 40);
      } else if (effective === "curtain") {
        // Mode 3: Curtain Reveal (Close Seam -> Commit Destination -> Split Open From Center)
        var curtainStage = document.getElementById("otTxCurtainStage");
        var curtainLabel = document.getElementById("otTxCurtainLabel");
        if (curtainLabel) {
          curtainLabel.innerHTML =
            '<div class="ot-tx-face-kicker" style="justify-content:center;">' +
            escapeHtml(toMeta.kicker) +
            '</div><div class="ot-tx-face-title" style="font-size:1.75rem;margin-bottom:4px;">' +
            escapeHtml(toMeta.title) +
            "</div>";
        }
        if (curtainStage) curtainStage.classList.remove("is-closed");
        overlay.classList.add("is-active");

        requestAnimationFrame(function () {
          if (curtainStage) curtainStage.classList.add("is-closed");
        });

        scheduleTx(function () {
          commitDestination();
        }, 320);

        // Open curtains from center outward to reveal actual section behind them
        scheduleTx(function () {
          if (curtainStage) curtainStage.classList.remove("is-closed");
        }, 420);

        scheduleTx(function () {
          overlay.classList.remove("is-active");
          scheduleTx(function () {
            document.body.classList.remove("is-tx-active");
            isTransitioning = false;
          }, 120);
        }, 840);
      } else if (effective === "slide") {
        // Mode 4: Horizontal Slide (Dual Outgoing + Incoming Directional Panes)
        var slideOut = document.getElementById("otTxSlideOut");
        var slideIn = document.getElementById("otTxSlideTrack");
        var slideDur = Math.round(440 * durScale);

        if (slideOut && slideIn) {
          slideOut.innerHTML = buildFaceHtml(fromMeta, "LEAVING // " + fromMeta.kicker);
          slideIn.innerHTML = buildFaceHtml(toMeta, "SLIDING TO // " + toMeta.kicker);

          slideOut.style.transition = "none";
          slideOut.style.transform = "translate3d(0, 0, 0)";
          slideOut.style.opacity = "1";

          slideIn.style.transition = "none";
          slideIn.style.transform = "translate3d(" + (direction >= 0 ? "100%" : "-100%") + ", 0, 0)";
          slideIn.style.opacity = "0.85";

          void slideIn.offsetWidth;
          overlay.classList.add("is-active");
          requestAnimationFrame(function () {
            slideOut.style.transition = "transform " + slideDur + "ms cubic-bezier(0.22, 1, 0.36, 1), opacity " + slideDur + "ms ease";
            slideOut.style.transform = "translate3d(" + (direction >= 0 ? "-100%" : "100%") + ", 0, 0)";
            slideOut.style.opacity = "0.2";

            slideIn.style.transition = "transform " + slideDur + "ms cubic-bezier(0.22, 1, 0.36, 1), opacity " + slideDur + "ms ease";
            slideIn.style.transform = "translate3d(0%, 0, 0)";
            slideIn.style.opacity = "1";
          });
        }

        scheduleTx(commitDestination, Math.round(slideDur * 0.56));

        scheduleTx(function () {
          overlay.classList.remove("is-active");
          scheduleTx(function () {
            document.body.classList.remove("is-tx-active");
            isTransitioning = false;
          }, 110);
        }, slideDur + 40);
      } else if (effective === "portal") {
        // Mode 5: Glowing AI Portal (Expanding Concentric Rings + Energy Iris + Particles)
        var portalStage = document.getElementById("otTxPortalStage");
        var portalCore = document.getElementById("otTxPortalCore");
        var portalDur = Math.round(600 * durScale);

        if (portalCore) {
          portalCore.innerHTML =
            '<div class="ot-tx-face-kicker" style="justify-content:center;">' +
            escapeHtml(toMeta.kicker) +
            '</div><h3 class="ot-tx-face-title" style="font-size:1.75rem;">' +
            escapeHtml(toMeta.title) +
            '</h3><p class="ot-tx-face-desc" style="margin:0 auto;">' +
            escapeHtml(toMeta.desc) +
            "</p>";
        }
        if (portalStage) portalStage.classList.remove("is-open");
        overlay.classList.add("is-active");
        requestAnimationFrame(function () {
          if (portalStage) portalStage.classList.add("is-open");
        });

        scheduleTx(commitDestination, Math.round(portalDur * 0.52));

        scheduleTx(function () {
          overlay.classList.remove("is-active");
          if (portalStage) portalStage.classList.remove("is-open");
          scheduleTx(function () {
            document.body.classList.remove("is-tx-active");
            isTransitioning = false;
          }, 130);
        }, portalDur + 40);
      }
    }

    window.otCancelTransition = cancelActiveTransition;

    // Expose controller cleanly for debugging / quick calls
    window.otNavigateWithTransition = navigateWithTransition;
    window.otSetTransitionMode = setTransitionMode;

    // Intercept section navigation links & Resume nav controls in capture phase so selected transition runs
    document.addEventListener(
      "click",
      function (e) {
        var cvBtn = e.target.closest(".ot-nav-resume-btn, .tw-main-menu-mobile [data-open-cv]");
        if (cvBtn) {
          e.preventDefault();
          e.stopPropagation();
          navigateWithTransition("resume", { pushHistory: false });
          return;
        }

        var link = e.target.closest("a[href^='#'], [data-scroll-to]");
        if (!link) return;
        if (link.closest("#otCubeExplorer")) return;
        var rawSel = link.getAttribute("data-scroll-to") || link.getAttribute("href");
        if (!rawSel || rawSel === "#") return;
        var id = rawSel.replace(/^#/, "");
        if (!findSectionMeta(id)) return;

        e.preventDefault();
        e.stopPropagation();
        navigateWithTransition(id, { pushHistory: true });
      },
      true
    );

    // Browser Back / Forward support with active transition (interrupts any mid-flight effect cleanly)
    window.addEventListener("popstate", function () {
      var hashId = (window.location.hash || "").replace(/^#/, "") || "hero";
      if (findSectionMeta(hashId)) {
        navigateWithTransition(hashId, { pushHistory: false, forceInterrupt: true });
      }
    });

    window.addEventListener("pagehide", cancelActiveTransition);

    // Prev / Next Header Section Stepper Buttons
    if (prevSecBtn) {
      prevSecBtn.addEventListener("click", function () {
        if (isTransitioning) return;
        var cur = getCurrentSectionIndex();
        var prevIdx = (cur - 1 + SECTION_CATALOG.length) % SECTION_CATALOG.length;
        navigateWithTransition(SECTION_CATALOG[prevIdx].id, { pushHistory: true });
      });
    }
    if (nextSecBtn) {
      nextSecBtn.addEventListener("click", function () {
        if (isTransitioning) return;
        var cur = getCurrentSectionIndex();
        var nextIdx = (cur + 1) % SECTION_CATALOG.length;
        navigateWithTransition(SECTION_CATALOG[nextIdx].id, { pushHistory: true });
      });
    }

    /* ----------------------------------------------------------------------
       INTERACTIVE 6-FACE 3D CUBE EXPLORER MODAL
       ---------------------------------------------------------------------- */
    function applyCubeTransform() {
      if (!cubeObjEl) return;
      var rx = currentRotX + activeTiltX;
      var ry = currentRotY + activeTiltY;
      var half = window.innerWidth <= 767 ? 128 : 160;
      cubeObjEl.style.transform =
        "translateZ(-" + half + "px) rotateX(" + rx.toFixed(1) + "deg) rotateY(" + ry.toFixed(1) + "deg)";
    }

    function selectCubeFace(idx, allowWrap) {
      var nextIdx = allowWrap
        ? (idx + CUBE_FACES.length) % CUBE_FACES.length
        : Math.max(0, Math.min(CUBE_FACES.length - 1, idx));
      activeCubeFaceIdx = nextIdx;
      var faceCfg = CUBE_FACES[nextIdx];
      currentRotX = faceCfg.rotX;
      currentRotY = faceCfg.rotY;
      applyCubeTransform();

      var metaObj = findSectionMeta(faceCfg.sectionId);
      if (cubeActiveName && metaObj) {
        cubeActiveName.textContent = metaObj.meta.title + " (#" + metaObj.meta.id + ")";
      }

      if (cubeModal) {
        cubeModal.querySelectorAll(".ot-cube-face").forEach(function (faceEl) {
          faceEl.classList.toggle("is-active-face", faceEl.getAttribute("data-face") === faceCfg.face);
        });
      }

      cubeFaceBtns.forEach(function (btn) {
        var active = btn.getAttribute("data-cube-face-btn") === faceCfg.face;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });
    }

    function openCubeExplorer() {
      if (!cubeModal) return;
      var curId = SECTION_CATALOG[getCurrentSectionIndex()].id;
      var mappedIdx = 0;
      for (var i = 0; i < CUBE_FACES.length; i++) {
        if (CUBE_FACES[i].sectionId === curId) {
          mappedIdx = i;
          break;
        }
      }
      selectCubeFace(mappedIdx, false);
      cubeModal.classList.add("is-open");
      cubeModal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    function closeCubeExplorer() {
      if (!cubeModal) return;
      cubeModal.classList.remove("is-open");
      cubeModal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    function commitCubeDestination(sectionId) {
      closeCubeExplorer();
      navigateWithTransition(sectionId, {
        pushHistory: true,
        forceMode: resolveEffectiveMode("cube-3d")
      });
    }

    if (cubeOpenBtn) cubeOpenBtn.addEventListener("click", openCubeExplorer);
    if (mobileCubeBtn) {
      mobileCubeBtn.addEventListener("click", function () {
        if (offcanvas && offcanvas.classList.contains("opened") && offcanvasClose) offcanvasClose.click();
        openCubeExplorer();
      });
    }
    if (cubeCloseBtn) cubeCloseBtn.addEventListener("click", closeCubeExplorer);
    if (cubeModal) {
      cubeModal.addEventListener("click", function (e) {
        if (e.target === cubeModal) closeCubeExplorer();
      });
      cubeModal.querySelectorAll(".ot-cube-face").forEach(function (faceEl) {
        faceEl.addEventListener("click", function () {
          var targetSec = faceEl.getAttribute("data-cube-section");
          if (targetSec) commitCubeDestination(targetSec);
        });
      });
    }

    if (cubePrevBtn) {
      cubePrevBtn.addEventListener("click", function () {
        selectCubeFace(activeCubeFaceIdx - 1, true);
      });
    }
    if (cubeNextBtn) {
      cubeNextBtn.addEventListener("click", function () {
        selectCubeFace(activeCubeFaceIdx + 1, true);
      });
    }
    if (cubeFlipUpBtn) {
      cubeFlipUpBtn.addEventListener("click", function () {
        selectCubeFace(4, false); // top face
      });
    }
    if (cubeFlipDownBtn) {
      cubeFlipDownBtn.addEventListener("click", function () {
        selectCubeFace(5, false); // bottom face
      });
    }
    if (cubeJumpBtn) {
      cubeJumpBtn.addEventListener("click", function () {
        var faceCfg = CUBE_FACES[activeCubeFaceIdx];
        if (faceCfg) commitCubeDestination(faceCfg.sectionId);
      });
    }

    cubeFaceBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var faceKey = btn.getAttribute("data-cube-face-btn");
        for (var i = 0; i < CUBE_FACES.length; i++) {
          if (CUBE_FACES[i].face === faceKey) {
            selectCubeFace(i, false);
            break;
          }
        }
      });
    });

    // Subtle mouse-based 3D parallax tilt inside Cube Stage (Desktop)
    if (cubeStageEl && !IS_TOUCH && !REDUCED_MOTION) {
      cubeStageEl.addEventListener("mousemove", function (e) {
        var r = cubeStageEl.getBoundingClientRect();
        if (!r.width || !r.height) return;
        activeTiltY = ((e.clientX - r.left) / r.width - 0.5) * 14;
        activeTiltX = (0.5 - (e.clientY - r.top) / r.height) * 12;
        applyCubeTransform();
      });
      cubeStageEl.addEventListener("mouseleave", function () {
        activeTiltX = 0;
        activeTiltY = 0;
        applyCubeTransform();
      });
    }

    // Touch swipe rotation inside Cube Stage
    if (cubeStageEl) {
      var swipeStartX = 0;
      cubeStageEl.addEventListener(
        "touchstart",
        function (e) {
          if (e.touches && e.touches[0]) swipeStartX = e.touches[0].clientX;
        },
        { passive: true }
      );
      cubeStageEl.addEventListener(
        "touchend",
        function (e) {
          if (!e.changedTouches || !e.changedTouches[0]) return;
          var dx = e.changedTouches[0].clientX - swipeStartX;
          if (Math.abs(dx) > 40) {
            selectCubeFace(dx < 0 ? activeCubeFaceIdx + 1 : activeCubeFaceIdx - 1, true);
          }
        },
        { passive: true }
      );
    }

    // Keyboard navigation when Cube Explorer is open
    document.addEventListener("keydown", function (e) {
      if (!cubeModal || !cubeModal.classList.contains("is-open")) return;
      if (e.key === "Escape") closeCubeExplorer();
      else if (e.key === "ArrowLeft") selectCubeFace(activeCubeFaceIdx - 1, true);
      else if (e.key === "ArrowRight") selectCubeFace(activeCubeFaceIdx + 1, true);
      else if (e.key === "ArrowUp") {
        e.preventDefault();
        selectCubeFace(4, false);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        selectCubeFace(5, false);
      } else if (e.key === "Enter" && document.activeElement === document.body) {
        commitCubeDestination(CUBE_FACES[activeCubeFaceIdx].sectionId);
      }
    });

    setTransitionMode(activeMode);
  }

  document.addEventListener("DOMContentLoaded", initTransitionsAndCube);
})();
