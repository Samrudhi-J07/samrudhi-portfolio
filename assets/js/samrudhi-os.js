/* ==========================================================================
   SAMRUDHI.OS v1.0 — INTERACTIVE AI COMMAND CENTER ENGINE
   - Viewport-triggered cinematic boot sequence + one-shot glitch logo reveal
   - 16 core commands + interactive Skill Explorer + Project Launcher + Easter eggs
   - Autocomplete, Tab completion, Up/Down history, Minimize/Maximize, Copy Email
   - Performance-first: CSS-var cursor glow via rAF, no touch/reduced-motion bloat
   ========================================================================== */

(function () {
  "use strict";

  var REDUCED_MOTION =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var IS_TOUCH = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;

  var PROFILE = {
    name: "Samrudhi Jadhav",
    role: "AI & Data Science Engineer",
    degree: "B.E. Artificial Intelligence & Data Science · MMIT, SPPU Pune (Expected 2027)",
    cgpa: "9.71 / 10 CGPA",
    email: "samrudhi.jadhav071023@gmail.com",
    github: "https://github.com/Samrudhi-J07",
    kaggle: "https://www.kaggle.com/samrudhi1016",
    linkedin: "https://www.linkedin.com/in/samrudhi-jadhav-87962b3a2",
    resume: "assets/Samrudhi_Jadhav_Resume.pdf",
    portrait: "assets/images/thumbs/samrudhi-portrait.webp",
    bio: "B.E. AI & Data Science student passionate about Machine Learning, Generative AI, Retrieval-Augmented Generation (RAG), voice-first AI agents, and data analytics."
  };

  var SKILL_TREE = [
    {
      category: "Generative AI & Voice Agents",
      items: [
        { name: "LLMs & Prompt Engineering", detail: "Applied in VaaniFlow AI (Gemini LLM), IntelliInsight AI, and verified via IBM SkillsBuild (MDL-298)." },
        { name: "RAG Pipelines", detail: "Built semantic document chunking, vector retrieval, and grounded citation synthesis in IntelliInsight AI & AI Calling Platform." },
        { name: "Groq Whisper / Edge-TTS", detail: "Engineered multilingual speech-to-text & full-duplex voice output with instant barge-in in VaaniFlow AI." },
        { name: "LiveKit & Deepgram", detail: "Built low-latency WebRTC conversational telephony streaming in AI Calling Platform." }
      ]
    },
    {
      category: "Machine Learning & Deep Learning",
      items: [
        { name: "Python", detail: "Core language across VaaniFlow AI, IntelliInsight AI, Brain Tumor CNN, and Globe Creater / SparkIIT internships." },
        { name: "TensorFlow & Keras", detail: "Trained Convolutional Neural Networks (CNN) on brain MRI scans with ROC & confusion matrix diagnostics." },
        { name: "OpenCV & NumPy", detail: "Implemented MRI skull-cropping, intensity normalization, and image augmentation pipelines." },
        { name: "Scikit-learn", detail: "Applied in predictive modeling, feature engineering, and Unstop ML Verse / Data Science workflows." }
      ]
    },
    {
      category: "Backend & Interactive Frontend",
      items: [
        { name: "FastAPI", detail: "Built async REST & streaming SSE backends for VaaniFlow AI, IntelliInsight AI, and AI Calling Platform." },
        { name: "React & TypeScript", detail: "Built responsive AI workspaces with 8/8 Vitest coverage in VaaniFlow AI." },
        { name: "Three.js", detail: "Engineered the voice-reactive 3D VoiceOrb in VaaniFlow AI." },
        { name: "PostgreSQL & SQLite", detail: "Designed relational metadata stores for IntelliInsight AI and parameterized SQLite persistence in Secure CRUD." }
      ]
    },
    {
      category: "Data & Business Intelligence",
      items: [
        { name: "Power BI & DAX", detail: "Built executive KPI suites for Blinkit Sales Analysis and Uber Trip Demand Intelligence." },
        { name: "SQL & Power Query", detail: "Cleaned, modeled, and queried multi-attribute retail and mobility datasets." },
        { name: "Excel", detail: "Data profiling, pivot modeling, and preprocessing for BI dashboards." }
      ]
    }
  ];

  var PROJECTS = [
    {
      category: "Featured Flagship · 2026",
      title: "VaaniFlow AI",
      desc: "Multilingual voice-first AI workspace (English, Hindi, Marathi, Hinglish/Minglish) with Three.js VoiceOrb, Groq Whisper, Gemini LLM, Edge-TTS, and 74/74 automated tests.",
      live: "https://vaani-flow-ai.vercel.app",
      github: "https://github.com/Samrudhi-J07/VaaniFlow-AI"
    },
    {
      category: "Generative AI & RAG · 2026",
      title: "IntelliInsight AI Platform",
      desc: "End-to-end RAG document intelligence platform with semantic vector retrieval, FastAPI async backend, and PostgreSQL metadata store.",
      live: "",
      github: "https://github.com/Samrudhi-J07/intelliinsight-ai"
    },
    {
      category: "Real-Time Voice AI · 2026",
      title: "AI Calling Platform",
      desc: "Low-latency conversational voice agent uniting LiveKit WebRTC streaming, Deepgram STT, Groq inference, and RAG context memory.",
      live: "",
      github: "https://github.com/Samrudhi-J07"
    },
    {
      category: "Business Intelligence · 2025",
      title: "Blinkit Sales Analysis",
      desc: "Interactive Power BI & DAX executive suite dissecting outlet performance, product tiers, and sales growth.",
      live: "",
      github: "https://github.com/Samrudhi-J07"
    },
    {
      category: "Mobility Analytics · 2025",
      title: "Uber Trip Analysis",
      desc: "Power BI mobility intelligence dashboard uncovering peak-hour demand spikes and fleet utilization metrics.",
      live: "",
      github: "https://github.com/Samrudhi-J07"
    },
    {
      category: "Deep Learning · 2025",
      title: "Brain Tumor Detection (CNN)",
      desc: "MRI diagnostic image classifier built with TensorFlow, Keras, and OpenCV preprocessing.",
      live: "",
      github: "https://github.com/Samrudhi-J07/Brain-Tumor-Detection-in-MRI-Images-using-CNN-with-Optimization-Algorithm-Comparison"
    },
    {
      category: "Full-Stack Security · 2025",
      title: "Secure CRUD Application",
      desc: "Authenticated Streamlit & parameterized SQLite web app with input sanitization and role-gated workflows.",
      live: "",
      github: "https://github.com/Samrudhi-J07"
    }
  ];

  var EXPERIENCE = [
    {
      role: "Data Science & Machine Learning Intern",
      org: "Globe Creater Services LLP",
      period: "Industry Internship",
      detail: "Worked on applied data preprocessing, exploratory analysis, and machine learning model development."
    },
    {
      role: "Data Science Intern",
      org: "SparkIIT (Powered by Wipro DICE ID)",
      period: "Internship & Growth Operations",
      detail: "Applied Python analytics, data workflows, and industry-ready cloud/data operations practices."
    }
  ];

  var CERTIFICATIONS = [
    "NVIDIA — Building & Scaling Generative AI",
    "Honeywell & BharatCares — 80-Hour Future Skills Edge Program on Artificial Intelligence (2026)",
    "ISRO / IIRS Dehradun — AI/ML for Hydroinformatics & Remote Sensing",
    "IBM SkillsBuild — Generative AI, Prompt Engineering (MDL-298) & Applied AI (4 Credentials)",
    "C-DAC — Augmented & Virtual Reality (AR/VR) Workshop",
    "Deloitte — Data Analytics Job Simulation",
    "SparkIIT × AWS — Growth & Operation Certificate (2026)"
  ];

  var ACHIEVEMENTS = [
    "Smart India Hackathon (SIH) — 2024 & 2025 Participant",
    "Unstop ML Verse — Machine Learning Competition",
    "9.71 / 10 CGPA — B.E. Artificial Intelligence & Data Science (MMIT Pune)",
    "MMIT Anubhuti 2K26 — Table Tennis Runner-Up (Trophy & Certificate)"
  ];

  var COMMAND_DEFS = [
    { cmd: "help", desc: "List all available SAMRUDHI.OS commands" },
    { cmd: "about", desc: "Introduction & AI/ML engineering focus" },
    { cmd: "skills", desc: "Interactive skill explorer & linked projects" },
    { cmd: "projects", desc: "Launch featured AI, ML & BI projects" },
    { cmd: "experience", desc: "Industry internship timeline" },
    { cmd: "education", desc: "Academic degree & 9.71 CGPA record" },
    { cmd: "certifications", desc: "Verified technical certifications" },
    { cmd: "achievements", desc: "Hackathons, honors & competitions" },
    { cmd: "github", desc: "Open Samrudhi's GitHub profile" },
    { cmd: "kaggle", desc: "Open Samrudhi's Kaggle profile" },
    { cmd: "linkedin", desc: "Open Samrudhi's LinkedIn profile" },
    { cmd: "resume", desc: "Preview & download Resume PDF" },
    { cmd: "contact", desc: "Email & direct recruiter links" },
    { cmd: "whoami", desc: "Compact personal identity card" },
    { cmd: "neofetch", desc: "System-style profile summary" },
    { cmd: "date", desc: "Current local timestamp & uptime" },
    { cmd: "clear", desc: "Clear terminal output log" }
  ];

  var EASTER_EGGS = ["matrix", "coffee", "sudo"];

  function initSamrudhiOS() {
    var section = document.getElementById("samrudhi-os");
    var termShell = document.getElementById("sosTerminalShell");
    var output = document.getElementById("sosOutput");
    var form = document.getElementById("sosForm");
    var input = document.getElementById("sosInput");
    var acBox = document.getElementById("sosAutocomplete");
    var shortcuts = document.getElementById("sosShortcuts");
    var minBtn = document.getElementById("sosMinBtn");
    var maxBtn = document.getElementById("sosMaxBtn");
    var replayBtn = document.getElementById("sosReplayBootBtn");
    var glitchLogo = document.getElementById("sosGlitchLogo");

    if (!section || !termShell || !output || !form || !input) return;

    var bootTime = Date.now();
    var hasBooted = false;
    var bootTimers = [];
    var cmdHistory = [];
    var historyIdx = -1;
    var acMatches = [];
    var acIdx = -1;
    var isProcessing = false;

    function esc(str) {
      return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function scrollOutput() {
      output.scrollTop = output.scrollHeight;
    }

    function appendLine(text, cls) {
      var div = document.createElement("div");
      div.className = "sos-line" + (cls ? " " + cls : "");
      div.textContent = text;
      output.appendChild(div);
      scrollOutput();
      return div;
    }

    function appendHtml(html) {
      var wrap = document.createElement("div");
      wrap.innerHTML = html;
      while (wrap.firstChild) {
        output.appendChild(wrap.firstChild);
      }
      scrollOutput();
    }

    function clearTimers() {
      bootTimers.forEach(function (t) {
        clearTimeout(t);
      });
      bootTimers = [];
    }

    function runBootSequence() {
      clearTimers();
      output.innerHTML = "";
      section.classList.remove("is-booting", "is-assembled");
      if (glitchLogo) glitchLogo.classList.remove("is-glitching");

      if (REDUCED_MOTION) {
        section.classList.add("is-assembled");
        appendLine("INITIALIZING SAMRUDHI.OS... OK", "sos-line--boot");
        appendLine("SYSTEM READY. Type 'help' or click a shortcut below.", "sos-line--muted");
        return;
      }

      // Trigger ring + terminal assembly
      void section.offsetWidth;
      section.classList.add("is-booting");

      bootTimers.push(
        setTimeout(function () {
          section.classList.add("is-assembled");
          if (glitchLogo) {
            glitchLogo.classList.add("is-glitching");
            bootTimers.push(
              setTimeout(function () {
                glitchLogo.classList.remove("is-glitching");
              }, 380)
            );
          }
        }, 320)
      );

      var bootSteps = [
        { delay: 420, text: "INITIALIZING SAMRUDHI.OS..." },
        { delay: 780, text: "LOADING PERSONAL PROFILE..." },
        { delay: 1140, text: "CONNECTING KNOWLEDGE MODULES..." },
        { delay: 1480, text: "SYSTEM READY." }
      ];

      bootSteps.forEach(function (step) {
        bootTimers.push(
          setTimeout(function () {
            appendLine(step.text, "sos-line--boot");
          }, step.delay)
        );
      });

      bootTimers.push(
        setTimeout(function () {
          appendLine(
            "Welcome to SAMRUDHI.OS v1.0. Type 'help' to explore commands or click any shortcut pill below.",
            "sos-line--muted"
          );
        }, 1780)
      );
    }

    // Viewport-triggered boot + animation pause when off-screen
    if ("IntersectionObserver" in window) {
      var obs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            section.classList.toggle("is-out-of-view", !entry.isIntersecting);
            if (entry.isIntersecting && !hasBooted) {
              hasBooted = true;
              runBootSequence();
            }
          });
        },
        { threshold: 0.18 }
      );
      obs.observe(section);
    } else {
      hasBooted = true;
      runBootSequence();
    }

    // Command Renderers
    function renderHelp() {
      var items = COMMAND_DEFS.map(function (c) {
        return (
          '<div class="sos-help-item">' +
          '  <span class="sos-help-cmd" data-run-cmd="' + c.cmd + '">' + c.cmd + "</span>" +
          '  <span class="sos-line--muted">' + esc(c.desc) + "</span>" +
          "</div>"
        );
      }).join("");
      appendHtml(
        '<div class="sos-block">' +
        '  <div class="sos-block-title">SAMRUDHI.OS // AVAILABLE COMMANDS (click any to run)</div>' +
        '  <div class="sos-help-grid">' + items + "</div>" +
        '  <div class="sos-line--muted" style="margin-top:10px;font-size:0.72rem;">Tip: Try Tab to autocomplete, Up/Down for history, or easter eggs: matrix, coffee, sudo.</div>' +
        "</div>"
      );
    }

    function renderAbout() {
      appendHtml(
        '<div class="sos-block">' +
        '  <div class="sos-block-title">IDENTITY // ABOUT SAMRUDHI JADHAV</div>' +
        "  <p style='margin:0 0 8px;'>" + esc(PROFILE.bio) + "</p>" +
        "  <div class='sos-line--muted'>Focus: Voice-First AI · Retrieval-Augmented Generation (RAG) · Machine Learning · Power BI Analytics</div>" +
        "</div>"
      );
    }

    function renderSkills() {
      var catsHtml = SKILL_TREE.map(function (cat, cIdx) {
        var chips = cat.items
          .map(function (sk, sIdx) {
            return (
              '<button type="button" class="sos-skill-chip" data-skill-cat="' +
              cIdx +
              '" data-skill-idx="' +
              sIdx +
              '">' +
              esc(sk.name) +
              "</button>"
            );
          })
          .join("");
        return (
          "<div>" +
          '  <div class="sos-skill-cat-label">' + esc(cat.category) + "</div>" +
          '  <div class="sos-skill-chips">' + chips + "</div>" +
          "</div>"
        );
      }).join("");

      appendHtml(
        '<div class="sos-block sos-skills-explorer">' +
        '  <div class="sos-block-title">INTERACTIVE SKILL EXPLORER (click a skill to inspect usage)</div>' +
        '  <div class="sos-skill-cats">' + catsHtml + "</div>" +
        '  <div class="sos-skill-detail" data-skill-detail>Select any technology chip above to see linked projects and credentials.</div>' +
        "</div>"
      );
    }

    function renderProjects() {
      var cardsHtml = PROJECTS.map(function (p) {
        var links =
          '<a href="' + esc(p.github) + '" target="_blank" rel="noopener noreferrer" class="sos-inline-link"><i class="ph ph-github-logo"></i> GitHub</a>';
        if (p.live) {
          links =
            '<a href="' + esc(p.live) + '" target="_blank" rel="noopener noreferrer" class="sos-inline-link"><i class="ph ph-arrow-up-right"></i> Live Demo</a>' +
            links;
        }
        return (
          '<article class="sos-proj-card">' +
          "  <div>" +
          '    <div class="sos-proj-cat">' + esc(p.category) + "</div>" +
          '    <div class="sos-proj-name">' + esc(p.title) + "</div>" +
          '    <div class="sos-proj-desc">' + esc(p.desc) + "</div>" +
          "  </div>" +
          '  <div class="sos-proj-links">' + links + "</div>" +
          "</article>"
        );
      }).join("");

      appendHtml(
        '<div class="sos-block">' +
        '  <div class="sos-block-title">PROJECT LAUNCHER // FEATURED BUILDS</div>' +
        '  <div class="sos-proj-grid">' + cardsHtml + "</div>" +
        "</div>"
      );
    }

    function renderExperience() {
      var rows = EXPERIENCE.map(function (e) {
        return (
          "<div style='margin-bottom:10px;'>" +
          "  <div style='color:#00d9ff;font-weight:600;'>" + esc(e.role) + " — " + esc(e.org) + "</div>" +
          "  <div class='sos-line--muted' style='font-size:0.74rem;'>" + esc(e.period) + "</div>" +
          "  <div style='font-size:0.78rem;margin-top:2px;'>" + esc(e.detail) + "</div>" +
          "</div>"
        );
      }).join("");
      appendHtml(
        '<div class="sos-block"><div class="sos-block-title">EXPERIENCE // INDUSTRY INTERNSHIPS</div>' +
        rows +
        "</div>"
      );
    }

    function renderEducation() {
      appendHtml(
        '<div class="sos-block">' +
        '  <div class="sos-block-title">EDUCATION // ACADEMIC PROFILE</div>' +
        "  <div style='color:#00d9ff;font-weight:600;'>" + esc(PROFILE.degree) + "</div>" +
        "  <div style='margin-top:4px;'>Academic Standing: <b>" + esc(PROFILE.cgpa) + "</b></div>" +
        "  <div class='sos-line--muted' style='margin-top:4px;'>Coursework: Artificial Intelligence, Machine Learning, Deep Learning, Data Science, DBMS, Computer Vision.</div>" +
        "</div>"
      );
    }

    function renderListBlock(title, items) {
      var list = items
        .map(function (it) {
          return "<li style='margin-bottom:5px;'>" + esc(it) + "</li>";
        })
        .join("");
      appendHtml(
        '<div class="sos-block">' +
        '  <div class="sos-block-title">' + esc(title) + "</div>" +
        '  <ul style="margin:0;padding-left:18px;">' + list + "</ul>" +
        "</div>"
      );
    }

    function renderNeofetch() {
      appendHtml(
        '<div class="sos-block">' +
        '  <div class="sos-block-title">NEOFETCH // SAMRUDHI.OS SYSTEM SPEC</div>' +
        '  <div class="sos-neofetch">' +
        '    <img src="' + esc(PROFILE.portrait) + '" alt="Samrudhi Jadhav" class="sos-neo-img" />' +
        '    <div class="sos-neo-rows">' +
        "      <span><b>USER:</b> " + esc(PROFILE.name) + "</span>" +
        "      <span><b>OS:</b> SAMRUDHI.OS v1.0 (AI Lab Edition)</span>" +
        "      <span><b>DEGREE:</b> " + esc(PROFILE.degree) + "</span>" +
        "      <span><b>CGPA:</b> " + esc(PROFILE.cgpa) + "</span>" +
        "      <span><b>STACK:</b> Python · FastAPI · LLMs · RAG · TensorFlow · Power BI</span>" +
        '      <span><b>GITHUB:</b> <a href="' + esc(PROFILE.github) + '" target="_blank" rel="noopener noreferrer" class="sos-inline-link">github.com/Samrudhi-J07</a></span>' +
        "    </div>" +
        "  </div>" +
        "</div>"
      );
    }

    function renderResume() {
      appendHtml(
        '<div class="sos-block">' +
        '  <div class="sos-block-title">RESUME // DOCUMENT ACCESS</div>' +
        "  <p style='margin:0 0 10px;'>Samrudhi Jadhav — Junior AI &amp; ML Engineer Resume (PDF)</p>" +
        '  <div class="sos-proj-links">' +
        '    <a href="' + esc(PROFILE.resume) + '" target="_blank" rel="noopener noreferrer" class="sos-inline-link"><i class="ph ph-eye"></i> Open Resume PDF</a>' +
        '    <a href="' + esc(PROFILE.resume) + '" download="Samrudhi_Jadhav_Resume.pdf" class="sos-inline-link"><i class="ph-bold ph-download-simple"></i> Download Resume</a>' +
        "  </div>" +
        "</div>"
      );
    }

    function renderContact() {
      appendHtml(
        '<div class="sos-block">' +
        '  <div class="sos-block-title">COMMUNICATION // DIRECT CHANNELS</div>' +
        "  <div style='margin-bottom:8px;'>Email: <b style='color:#00d9ff;'>" + esc(PROFILE.email) + "</b></div>" +
        '  <div class="sos-proj-links">' +
        '    <button type="button" class="sos-inline-link" data-copy-email="' + esc(PROFILE.email) + '"><i class="ph ph-copy"></i> Copy Email</button>' +
        '    <a href="' + esc(PROFILE.linkedin) + '" target="_blank" rel="noopener noreferrer" class="sos-inline-link"><i class="ph ph-linkedin-logo"></i> LinkedIn</a>' +
        '    <a href="' + esc(PROFILE.github) + '" target="_blank" rel="noopener noreferrer" class="sos-inline-link"><i class="ph ph-github-logo"></i> GitHub</a>' +
        '    <a href="' + esc(PROFILE.kaggle) + '" target="_blank" rel="noopener noreferrer" class="sos-inline-link"><i class="ph ph-chart-line-up"></i> Kaggle</a>' +
        "  </div>" +
        "</div>"
      );
    }

    function renderExternalLaunch(label, url) {
      window.open(url, "_blank", "noopener,noreferrer");
      appendHtml(
        '<div class="sos-block">' +
        '  <div class="sos-block-title">EXTERNAL LINK // ' + esc(label) + "</div>" +
        '  <div style="margin-bottom:8px;">Opening ' + esc(label) + " in a new tab. If blocked by pop-up settings, use the link below:</div>" +
        '  <a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer" class="sos-inline-link"><i class="ph ph-arrow-up-right"></i> ' + esc(url) + "</a>" +
        "</div>"
      );
    }

    function suggestClosest(raw) {
      var all = COMMAND_DEFS.map(function (c) { return c.cmd; }).concat(EASTER_EGGS);
      var prefix = all.filter(function (c) {
        return c.indexOf(raw) === 0 || raw.indexOf(c) === 0 || c.indexOf(raw.slice(0, 2)) === 0;
      });
      return prefix.length ? prefix.slice(0, 3) : ["help", "projects", "skills"];
    }

    function executeCommand(rawInput) {
      var cmd = rawInput.trim().toLowerCase();
      if (!cmd || isProcessing) return;

      cmdHistory.unshift(cmd);
      if (cmdHistory.length > 30) cmdHistory.pop();
      historyIdx = -1;
      hideAutocomplete();

      appendHtml(
        '<div class="sos-line sos-line--cmd"><span class="sos-echo-prompt">visitor@samrudhi.os:~ &#10095;</span>' +
        esc(cmd) +
        "</div>"
      );

      if (cmd === "clear") {
        output.innerHTML = "";
        appendLine("Terminal cleared. Type 'help' to see available commands.", "sos-line--muted");
        return;
      }

      isProcessing = true;
      var proc = document.createElement("div");
      proc.className = "sos-processing";
      proc.innerHTML = '<span class="sos-spinner" aria-hidden="true"></span><span>Processing module...</span>';
      output.appendChild(proc);
      scrollOutput();

      var delay = REDUCED_MOTION ? 20 : 180;
      setTimeout(function () {
        if (proc.parentNode) proc.parentNode.removeChild(proc);
        isProcessing = false;

        switch (cmd) {
          case "help":
            renderHelp();
            break;
          case "about":
            renderAbout();
            break;
          case "skills":
            renderSkills();
            break;
          case "projects":
            renderProjects();
            break;
          case "experience":
            renderExperience();
            break;
          case "education":
            renderEducation();
            break;
          case "certifications":
            renderListBlock("CERTIFICATIONS // VERIFIED CREDENTIALS", CERTIFICATIONS);
            break;
          case "achievements":
            renderListBlock("ACHIEVEMENTS // HACKATHONS & HONORS", ACHIEVEMENTS);
            break;
          case "github":
            renderExternalLaunch("GitHub (@Samrudhi-J07)", PROFILE.github);
            break;
          case "kaggle":
            renderExternalLaunch("Kaggle (@samrudhi1016)", PROFILE.kaggle);
            break;
          case "linkedin":
            renderExternalLaunch("LinkedIn (Samrudhi Jadhav)", PROFILE.linkedin);
            break;
          case "resume":
            renderResume();
            break;
          case "contact":
            renderContact();
            break;
          case "whoami":
            appendHtml(
              '<div class="sos-block">' +
              "  <div><b style='color:#00d9ff;'>Samrudhi Jadhav</b> — AI &amp; Data Science Engineer (MMIT Pune · 9.71 CGPA)</div>" +
              "  <div class='sos-line--muted'>Building voice-first AI systems, RAG architectures, and BI dashboards.</div>" +
              "</div>"
            );
            break;
          case "neofetch":
            renderNeofetch();
            break;
          case "date":
            var upSec = Math.floor((Date.now() - bootTime) / 1000);
            appendLine(new Date().toString() + " | Session uptime: " + upSec + "s", "sos-line--boot");
            break;
          case "matrix":
            appendHtml(
              '<div class="sos-block sos-matrix-stream">' +
              "01010011 01000001 01001101 01010010 01010101 01000100 01001000 01001001<br/>" +
              "NEURAL MATRIX SYNCED :: AI/ML KERNEL ACTIVE :: VAANIFLOW NODE ONLINE" +
              "</div>"
            );
            break;
          case "coffee":
            appendLine("Brewing espresso_shot.py... [OK] Ready to train models & ship AI apps.", "sos-line--boot");
            break;
          case "sudo":
            appendLine("Permission note: Visitor session is read-only. Try 'projects' or 'resume' for full recruiter access!", "sos-line--muted");
            break;
          default:
            var sug = suggestClosest(cmd);
            appendLine(
              "Command not found: '" + cmd + "'. Try: " + sug.join(", ") + " (or type 'help').",
              "sos-line--err"
            );
        }
      }, delay);
    }

    // Autocomplete Logic
    function hideAutocomplete() {
      acMatches = [];
      acIdx = -1;
      if (acBox) {
        acBox.hidden = true;
        acBox.innerHTML = "";
      }
    }

    function updateAutocomplete(val) {
      if (!acBox) return;
      var q = val.trim().toLowerCase();
      if (!q) {
        hideAutocomplete();
        return;
      }
      acMatches = COMMAND_DEFS.filter(function (c) {
        return c.cmd.indexOf(q) === 0 && c.cmd !== q;
      });
      if (!acMatches.length) {
        hideAutocomplete();
        return;
      }
      acIdx = 0;
      renderAutocomplete();
    }

    function renderAutocomplete() {
      acBox.innerHTML = acMatches
        .map(function (m, i) {
          return (
            '<button type="button" class="sos-ac-item' +
            (i === acIdx ? " is-selected" : "") +
            '" data-ac-cmd="' +
            m.cmd +
            '">' +
            "  <span>" + m.cmd + "</span>" +
            '  <span class="sos-ac-desc">' + esc(m.desc) + "</span>" +
            "</button>"
          );
        })
        .join("");
      acBox.hidden = false;
    }

    // Event Listeners
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var val = input.value;
      input.value = "";
      executeCommand(val);
    });

    input.addEventListener("input", function () {
      updateAutocomplete(input.value);
    });

    input.addEventListener("keydown", function (e) {
      if (e.key === "Tab" && acMatches.length) {
        e.preventDefault();
        var chosen = acMatches[Math.max(0, acIdx)];
        input.value = chosen.cmd;
        hideAutocomplete();
      } else if (e.key === "ArrowDown") {
        if (!acBox.hidden && acMatches.length) {
          e.preventDefault();
          acIdx = (acIdx + 1) % acMatches.length;
          renderAutocomplete();
        } else if (cmdHistory.length) {
          e.preventDefault();
          historyIdx = Math.max(-1, historyIdx - 1);
          input.value = historyIdx === -1 ? "" : cmdHistory[historyIdx];
        }
      } else if (e.key === "ArrowUp") {
        if (!acBox.hidden && acMatches.length) {
          e.preventDefault();
          acIdx = (acIdx - 1 + acMatches.length) % acMatches.length;
          renderAutocomplete();
        } else if (cmdHistory.length) {
          e.preventDefault();
          historyIdx = Math.min(cmdHistory.length - 1, historyIdx + 1);
          input.value = cmdHistory[historyIdx];
        }
      } else if (e.key === "Escape") {
        hideAutocomplete();
      }
    });

    if (acBox) {
      acBox.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-ac-cmd]");
        if (!btn) return;
        input.value = "";
        executeCommand(btn.getAttribute("data-ac-cmd"));
        input.focus();
      });
    }

    if (shortcuts) {
      shortcuts.addEventListener("click", function (e) {
        var chip = e.target.closest("[data-cmd]");
        if (!chip) return;
        executeCommand(chip.getAttribute("data-cmd"));
        input.focus();
      });
    }

    // Delegated clicks inside terminal output (help commands, skill explorer, copy email)
    output.addEventListener("click", function (e) {
      var runBtn = e.target.closest("[data-run-cmd]");
      if (runBtn) {
        executeCommand(runBtn.getAttribute("data-run-cmd"));
        return;
      }

      var skillBtn = e.target.closest("[data-skill-cat]");
      if (skillBtn) {
        var explorer = skillBtn.closest(".sos-skills-explorer");
        if (!explorer) return;
        explorer.querySelectorAll(".sos-skill-chip").forEach(function (c) {
          c.classList.remove("is-active");
        });
        skillBtn.classList.add("is-active");
        var cIdx = Number(skillBtn.getAttribute("data-skill-cat"));
        var sIdx = Number(skillBtn.getAttribute("data-skill-idx"));
        var skillObj = SKILL_TREE[cIdx] && SKILL_TREE[cIdx].items[sIdx];
        var detailBox = explorer.querySelector("[data-skill-detail]");
        if (skillObj && detailBox) {
          detailBox.innerHTML =
            '<strong style="color:#00d9ff;">' + esc(skillObj.name) + ":</strong> " + esc(skillObj.detail);
        }
        return;
      }

      var copyBtn = e.target.closest("[data-copy-email]");
      if (copyBtn && navigator.clipboard) {
        var email = copyBtn.getAttribute("data-copy-email");
        navigator.clipboard.writeText(email).then(function () {
          copyBtn.innerHTML = '<i class="ph ph-check"></i> Copied!';
          setTimeout(function () {
            copyBtn.innerHTML = '<i class="ph ph-copy"></i> Copy Email';
          }, 1800);
        });
      }
    });

    // Window Controls (Minimize / Maximize / Replay Boot)
    if (minBtn) {
      minBtn.addEventListener("click", function () {
        termShell.classList.remove("is-maximized");
        termShell.classList.toggle("is-minimized");
      });
    }

    if (maxBtn) {
      maxBtn.addEventListener("click", function () {
        termShell.classList.remove("is-minimized");
        termShell.classList.toggle("is-maximized");
      });
    }

    if (replayBtn) {
      replayBtn.addEventListener("click", function () {
        termShell.classList.remove("is-minimized");
        runBootSequence();
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && termShell.classList.contains("is-maximized")) {
        termShell.classList.remove("is-maximized");
      }
    });

    // Subtle Cursor-Following Radial Ambient Light (Desktop only, rAF-throttled)
    if (!IS_TOUCH && !REDUCED_MOTION) {
      var pendingPtr = null;
      var ptrRaf = 0;

      section.addEventListener("pointerenter", function () {
        section.classList.add("has-pointer");
      });
      section.addEventListener("pointerleave", function () {
        section.classList.remove("has-pointer");
      });
      section.addEventListener(
        "pointermove",
        function (e) {
          pendingPtr = { x: e.clientX, y: e.clientY };
          if (!ptrRaf) {
            ptrRaf = requestAnimationFrame(function () {
              ptrRaf = 0;
              if (!pendingPtr) return;
              var rect = section.getBoundingClientRect();
              section.style.setProperty("--sos-mx", (pendingPtr.x - rect.left).toFixed(1) + "px");
              section.style.setProperty("--sos-my", (pendingPtr.y - rect.top).toFixed(1) + "px");
            });
          }
        },
        { passive: true }
      );
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSamrudhiOS);
  } else {
    initSamrudhiOS();
  }
})();
