/* ==========================================================================
   COMPACT SKILLS STAR MAP CONSTELLATION ENGINE (SVG)
   - 15 glowing twinkling stars across AI/GenAI, ML, Data/BI & Engineering
   - Hover: displays skill name | Click/Enter: highlights links & shows tooltip
   ========================================================================== */

(function () {
  "use strict";

  var SVG_NS = "http://www.w3.org/2000/svg";

  var STARS = [
    // Cluster 1: Core Data & Analytics
    { id: "python", label: "Python", x: 58, y: 88, r: 4.2, desc: "Primary language across AI systems, ML training pipelines, FastAPI backends & EDA." },
    { id: "sql", label: "SQL", x: 26, y: 132, r: 3.4, desc: "Relational data querying, schema modeling, PostgreSQL stores & parameterized SQLite." },
    { id: "powerbi", label: "Power BI", x: 54, y: 168, r: 3.6, desc: "Executive DAX dashboards built for Blinkit Sales & Uber Trip Analytics." },
    { id: "excel", label: "Excel", x: 102, y: 162, r: 3.1, desc: "Spreadsheet data cleaning, pivot profiling & financial/retail KPI preparation." },

    // Cluster 2: Machine Learning & NLP Core
    { id: "ml", label: "Machine Learning", x: 134, y: 66, r: 4.1, desc: "Supervised classification, regression baselines, evaluation & feature engineering." },
    { id: "sklearn", label: "Scikit-learn", x: 112, y: 114, r: 3.3, desc: "Classical ML modeling, pipelines, metrics & cross-validation workflows." },
    { id: "nlp", label: "NLP", x: 178, y: 104, r: 3.5, desc: "Natural language understanding, semantic embeddings & multilingual text processing." },

    // Cluster 3: Generative AI & LLM Stack
    { id: "genai", label: "Generative AI", x: 238, y: 46, r: 4.3, desc: "End-to-end generative AI applications, NVIDIA GenAI & IBM SkillsBuild certified." },
    { id: "llms", label: "LLMs", x: 222, y: 88, r: 3.8, desc: "Gemini & Groq LLM orchestration, prompt engineering & streaming SSE responses." },
    { id: "rag", label: "RAG", x: 274, y: 112, r: 3.9, desc: "Retrieval-Augmented Generation with semantic vector retrieval & grounded citations." },
    { id: "langchain", label: "LangChain", x: 316, y: 74, r: 3.4, desc: "Composable LLM chains, document loaders & tool-augmented workflows." },

    // Cluster 4: Engineering & Deployment
    { id: "fastapi", label: "FastAPI", x: 204, y: 150, r: 3.6, desc: "High-speed async Python REST & SSE backends powering VaaniFlow AI & IntelliInsight." },
    { id: "streamlit", label: "Streamlit", x: 154, y: 164, r: 3.2, desc: "Rapid interactive ML dashboards and data web interfaces." },
    { id: "git", label: "Git", x: 286, y: 160, r: 3.2, desc: "Version control, branching workflows & collaborative development." },
    { id: "github", label: "GitHub", x: 334, y: 146, r: 3.5, desc: "Open repositories, project documentation & CI-verified codebase (@Samrudhi-J07)." }
  ];

  // Clean semantic constellation connections
  var EDGES = [
    ["python", "ml"],
    ["python", "sklearn"],
    ["python", "sql"],
    ["python", "fastapi"],
    ["sql", "powerbi"],
    ["powerbi", "excel"],
    ["ml", "sklearn"],
    ["ml", "nlp"],
    ["ml", "genai"],
    ["nlp", "llms"],
    ["genai", "llms"],
    ["genai", "langchain"],
    ["llms", "rag"],
    ["rag", "langchain"],
    ["rag", "fastapi"],
    ["fastapi", "streamlit"],
    ["fastapi", "git"],
    ["git", "github"],
    ["streamlit", "excel"]
  ];

  function createSvgEl(tag, attrs) {
    var el = document.createElementNS(SVG_NS, tag);
    Object.keys(attrs).forEach(function (k) {
      el.setAttribute(k, String(attrs[k]));
    });
    return el;
  }

  function initSkillsStarMap() {
    var widget = document.getElementById("skillsStarMapWidget");
    var svg = document.getElementById("skillsStarMapSvg");
    var tooltip = document.getElementById("skillsStarTooltip");
    if (!widget || !svg || !tooltip) return;

    var starMap = {};
    STARS.forEach(function (s) {
      starMap[s.id] = s;
    });

    svg.innerHTML = "";

    // Faint decorative background dust stars (8 tiny non-interactive specks)
    var dustCoords = [
      [42, 34], [94, 28], [168, 28], [292, 30], [344, 52], [24, 68], [250, 174], [342, 182]
    ];
    dustCoords.forEach(function (pt) {
      svg.appendChild(
        createSvgEl("circle", {
          cx: pt[0],
          cy: pt[1],
          r: 1.0,
          fill: "rgba(154, 174, 173, 0.35)"
        })
      );
    });

    // Draw constellation lines
    var edgeGroup = createSvgEl("g", { class: "ssm-edges" });
    var lineElements = [];
    EDGES.forEach(function (pair) {
      var a = starMap[pair[0]];
      var b = starMap[pair[1]];
      if (!a || !b) return;
      var line = createSvgEl("line", {
        x1: a.x,
        y1: a.y,
        x2: b.x,
        y2: b.y,
        class: "ssm-link",
        "data-from": a.id,
        "data-to": b.id
      });
      edgeGroup.appendChild(line);
      lineElements.push(line);
    });
    svg.appendChild(edgeGroup);

    // Draw 15 interactive skill stars
    var starGroup = createSvgEl("g", { class: "ssm-stars" });
    var starElements = [];

    function selectStar(starObj, btnEl) {
      starElements.forEach(function (el) {
        el.classList.remove("is-selected");
      });
      btnEl.classList.add("is-selected");

      lineElements.forEach(function (line) {
        var lit =
          line.getAttribute("data-from") === starObj.id ||
          line.getAttribute("data-to") === starObj.id;
        line.classList.toggle("is-lit", lit);
      });

      tooltip.innerHTML =
        "<span><strong>" + starObj.label + ":</strong> " + starObj.desc + "</span>";
    }

    STARS.forEach(function (star, idx) {
      var g = createSvgEl("g", {
        class: "ssm-star-btn",
        tabindex: "0",
        role: "button",
        "aria-label": star.label + " — click for description",
        "data-star-id": star.id
      });
      g.style.setProperty("--tw-dur", (3.6 + (idx % 4) * 0.65).toFixed(2) + "s");
      g.style.setProperty("--tw-delay", (-0.55 * idx).toFixed(2) + "s");

      var halo = createSvgEl("circle", {
        cx: star.x,
        cy: star.y,
        r: star.r + 6,
        class: "ssm-star-halo"
      });

      var core = createSvgEl("circle", {
        cx: star.x,
        cy: star.y,
        r: star.r,
        class: "ssm-star-core"
      });

      // Keep label cleanly inside SVG edges
      var anchor = star.x > 280 ? "end" : star.x < 65 ? "start" : "middle";
      var labelX = anchor === "end" ? star.x - 6 : anchor === "start" ? star.x + 6 : star.x;
      var labelY = star.y < 52 ? star.y + 14 : star.y - 9;

      var text = createSvgEl("text", {
        x: labelX,
        y: labelY,
        "text-anchor": anchor,
        class: "ssm-star-label"
      });
      text.textContent = star.label;

      g.appendChild(halo);
      g.appendChild(core);
      g.appendChild(text);

      g.addEventListener("click", function () {
        selectStar(star, g);
      });
      g.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectStar(star, g);
        }
      });

      starGroup.appendChild(g);
      starElements.push(g);
    });
    svg.appendChild(starGroup);

    // Highlight Python initially so tooltip & constellation are immediately informative
    if (starElements[0]) {
      selectStar(STARS[0], starElements[0]);
    }

    // Pause star twinkle when off-screen
    if ("IntersectionObserver" in window) {
      var obs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            widget.classList.toggle("is-offscreen", !entry.isIntersecting);
          });
        },
        { rootMargin: "100px 0px" }
      );
      obs.observe(widget);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSkillsStarMap);
  } else {
    initSkillsStarMap();
  }
})();
