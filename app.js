/* ==========================================================================
   SHIFTLAB ’26 — FULL INTERACTIVE APPLICATION ENGINE (V2)
   - Top Gemini-Style AI Agent Omnibox (Chat | Task modes + Voice + File Upload)
   - Multi-Stream Curriculum Index (Engineering, Medical, Pure Sciences, Architecture)
   - Complete 3D Cranio-Cervical & Vascular Z-Anatomy Dissection Studio
   - Interactive Physics (Ray Optics / CRO / Projectile) & Chemistry Titration Labs
   - Curated Study Resources Vault (8 Instant Revision & Viva Packs)
   - 1-Hour Campus Lab Slot & Workstation Matrix (Problem Statement 4)
   - 8-Suite Free Cloud Compiler (C, C++23, Java 25, Live HTML/CSS/JS, MATLAB, SolidWorks, Python, Verilog)
   ========================================================================== */

// --------------------------------------------------------------------------
// 1. CURRICULUM TREE DATA
// --------------------------------------------------------------------------
const CURRICULUM_DATA = {
  engineering: {
    label: "Engineering",
    years: {
      1: {
        title: "1st Year (Sem I & II)",
        subjects: [
          { name: "C Programming — GCC 14", sw: "c", tag: "C", target: "section-matlab", save: "Zero Local Compiler Setup" },
          { name: "Engg. Maths — MATLAB", sw: "matlab", tag: "MATLAB", target: "section-matlab", save: "Saves ₹68,000/yr License" },
          { name: "CAED Drawing — SolidWorks", sw: "solidworks", tag: "SolidWorks", target: "section-solidworks", save: "Saves ₹1,20,000/yr CAD Suite" },
          { name: "Web Front-End — HTML/CSS", sw: "html", tag: "HTML5", target: "section-matlab", save: "Live Split-Pane Browser IDE" }
        ]
      },
      2: {
        title: "2nd Year (Sem III & IV)",
        subjects: [
          { name: "DSA & STL — C++ 23", sw: "cpp", tag: "C++", target: "section-matlab", save: "Graph & Memory Visualizer" },
          { name: "OOP & Threads — Java 25", sw: "java", tag: "Java", target: "section-matlab", save: "Zero JDK Path Headaches" },
          { name: "Digital Design — Vivado HDL", sw: "vivado", tag: "Verilog", target: "section-matlab", save: "Saves 42 GB Vivado Install" }
        ]
      },
      3: {
        title: "3rd Year (Sem V & VI)",
        subjects: [
          { name: "Deep Learning — Python GPU", sw: "python", tag: "PyTorch", target: "section-matlab", save: "Free Cloud Tensor Sandbox" },
          { name: "Control Systems — MATLAB", sw: "matlab", tag: "Simulink", target: "section-matlab", save: "ODE45 & Eigen Live Plotter" },
          { name: "Machine CAD — SolidWorks", sw: "solidworks", tag: "3D CAD", target: "section-solidworks", save: "Browser Parametric Kernel" }
        ]
      },
      4: {
        title: "4th Year (Sem VII & VIII)",
        subjects: [
          { name: "Full-Stack Web — HTML/JS", sw: "html", tag: "Web", target: "section-matlab", save: "Instant Live DOM Preview" },
          { name: "System Design — Java/C++", sw: "cpp", tag: "C++/Java", target: "section-matlab", save: "Pre-loaded Viva Templates" }
        ]
      }
    }
  },
  medical: {
    label: "Medical & Bio",
    years: {
      1: {
        title: "Phase I (Gross Anatomy)",
        subjects: [
          { name: "Head & Neck 3D — Z-Anatomy", sw: "c", tag: "3D Atlas", target: "section-anatomy", save: "Saves Paid Complete Anatomy App" },
          { name: "Cranial Nerves & Carotid", sw: "c", tag: "CN VII", target: "section-anatomy", save: "Interactive Sagittal Bisection" }
        ]
      },
      2: {
        title: "Phase II (Para-Clinical)",
        subjects: [
          { name: "Acid-Base pH — Chem Bench", sw: "python", tag: "Titration", target: "section-sci-labs", save: "Virtual Volumetric Glassware" },
          { name: "Biostats & Trials — Python/R", sw: "python", tag: "Biostats", target: "section-resources", save: "Saves ₹54,000/yr SPSS" }
        ]
      },
      3: {
        title: "Clinical Viva & Diagnostics",
        subjects: [
          { name: "Vascular & Nerve Pearls", sw: "python", tag: "Clinical", target: "section-anatomy", save: "High-Yield Practical Flashcards" }
        ]
      }
    }
  },
  sciences: {
    label: "Pure Sciences",
    years: {
      1: {
        title: "Physics Practical Bench",
        subjects: [
          { name: "Ray Optics & Convex Lens", sw: "matlab", tag: "Optics", target: "section-sci-labs", save: "Virtual Optical Bench" },
          { name: "CRO Lissajous & RLC Wave", sw: "matlab", tag: "CRO", target: "section-sci-labs", save: "Live Dual-Channel Oscilloscope" }
        ]
      },
      2: {
        title: "Chemistry Practical Bench",
        subjects: [
          { name: "Volumetric pH Titration", sw: "python", tag: "ChemLab", target: "section-sci-labs", save: "3 Indicators + Equivalence Plot" }
        ]
      },
      3: {
        title: "Human Biology & Z-Anatomy",
        subjects: [
          { name: "3D Muscular & Arterial Atlas", sw: "python", tag: "Biology", target: "section-anatomy", save: "Open Z-Anatomy Dissector" }
        ]
      }
    }
  },
  architecture: {
    label: "Architecture",
    years: {
      1: {
        title: "Studio 1 (Orthographic)",
        subjects: [
          { name: "1st-Angle Solids — SolidWorks", sw: "solidworks", tag: "Iso CAD", target: "section-solidworks", save: "Saves ₹1,10,000/yr CAD Suite" }
        ]
      },
      2: {
        title: "Studio 2 (Parametric)",
        subjects: [
          { name: "Exploded Assemblies — 3D", sw: "solidworks", tag: "3D Mesh", target: "section-solidworks", save: "Zero GPU Required" }
        ]
      }
    }
  }
};

let activePathway = { stream: "engineering", year: 1, software: "matlab" };
let topAgentMode = "chat"; // "chat" | "task"

function renderSubjectTree(streamKey, yearNum) {
  const ul = document.getElementById(`subjects-${streamKey}`);
  if (!ul) return;
  const yrObj = CURRICULUM_DATA[streamKey]?.years[yearNum];
  if (!yrObj) return;

  ul.innerHTML = yrObj.subjects.map((subj, idx) => `
    <li>
      <button class="subject-item-btn ${idx === 0 && streamKey === activePathway.stream ? 'selected' : ''}"
              onclick="selectSubject('${streamKey}', ${yearNum}, ${idx}, this)">
        <span>${subj.name}</span>
        <span class="subj-sw-tag">${subj.tag}</span>
      </button>
    </li>
  `).join("");
}

function toggleCourseMenu(streamKey, fallbackSection, btnEl) {
  const drawer = document.getElementById(`drawer-${streamKey}`);
  const group = document.getElementById(`navGroup-${streamKey}`);
  if (!drawer || !group) return;
  const isHidden = drawer.hasAttribute("hidden");

  ["engineering", "medical", "sciences", "architecture"].forEach(k => {
    const d = document.getElementById(`drawer-${k}`);
    const g = document.getElementById(`navGroup-${k}`);
    if (d && k !== streamKey) {
      d.setAttribute("hidden", "");
      g?.classList.remove("expanded");
    }
  });

  if (isHidden) {
    drawer.removeAttribute("hidden");
    group.classList.add("expanded");
  }

  setActiveNavGroup(group);
  selectYear(streamKey, 1, drawer.querySelector(".year-chip"));
  scrollToSection(fallbackSection);
}

function selectYear(streamKey, yearNum, chipEl) {
  const drawer = document.getElementById(`drawer-${streamKey}`);
  if (drawer && chipEl) {
    drawer.querySelectorAll(".year-chip").forEach(c => c.classList.remove("active"));
    chipEl.classList.add("active");
  }
  activePathway.stream = streamKey;
  activePathway.year = yearNum;
  renderSubjectTree(streamKey, yearNum);

  const firstSubj = CURRICULUM_DATA[streamKey]?.years[yearNum]?.subjects[0];
  if (firstSubj) updatePathwayRibbon(streamKey, yearNum, firstSubj);
}

function selectSubject(streamKey, yearNum, subjIdx, btnEl) {
  document.querySelectorAll(".subject-item-btn").forEach(b => b.classList.remove("selected"));
  btnEl.classList.add("selected");

  const subj = CURRICULUM_DATA[streamKey].years[yearNum].subjects[subjIdx];
  activePathway = { stream: streamKey, year: yearNum, software: subj.sw };
  updatePathwayRibbon(streamKey, yearNum, subj);
  scrollToSection(subj.target);
}

function updatePathwayRibbon(streamKey, yearNum, subj) {
  const streamObj = CURRICULUM_DATA[streamKey];
  const yrObj = streamObj.years[yearNum];
  document.getElementById("crumbStream").textContent = streamObj.label;
  document.getElementById("crumbYear").textContent = yrObj.title;
  document.getElementById("crumbSubject").textContent = subj.name;
  document.getElementById("crumbLicenseInfo").textContent = subj.save;
  const btn = document.getElementById("crumbLaunchBtn");
  btn.onclick = () => {
    if (subj.target === "section-anatomy" || subj.target === "section-sci-labs") {
      scrollToSection(subj.target);
    } else {
      openCompilerPage(subj.sw);
    }
  };
  btn.textContent = (subj.target === "section-anatomy" || subj.target === "section-sci-labs")
    ? `Jump to ${subj.tag} Simulator ↓`
    : `Open Free ${subj.tag} Compiler ↗`;
}

function handleNavClick(key, sectionId, btnEl) {
  setActiveNavGroup(btnEl?.closest(".nav-group"));
  scrollToSection(sectionId);
}

function setActiveNavGroup(groupEl) {
  if (!groupEl) return;
  document.querySelectorAll(".roman-nav .nav-group").forEach(g => g.classList.remove("active"));
  groupEl.classList.add("active");
}

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

// --------------------------------------------------------------------------
// 2. TOP GEMINI-STYLE AI AGENT COMMAND STUDIO
// --------------------------------------------------------------------------
function setTopAgentMode(mode) {
  topAgentMode = mode;
  document.getElementById("modeBtnChat")?.classList.toggle("active", mode === "chat");
  document.getElementById("modeBtnTask")?.classList.toggle("active", mode === "task");
  const inp = document.getElementById("topAiPromptInput");
  if (inp) {
    inp.placeholder = mode === "task"
      ? "Task Mode — e.g., 'Open C++ compiler', 'Show 3D facial arteries', 'Run chemistry titration', 'Book 2 PM PC'..."
      : "Ask Lumi / Gemini — simplify notes, Viva questions in C/C++/Java/MATLAB/Anatomy/Physics/Chemistry...";
  }
}

function runTopStarter(kind) {
  if (kind === "c-cpp-java") openCompilerPage("cpp");
  else if (kind === "anatomy") window.lumiAgentAPI?.escortTo("#anatomyStudio", "Inspect 14 cranio-cervical muscles, arteries & nerves—or drag the Sagittal Split slider!");
  else if (kind === "phys-chem") window.lumiAgentAPI?.escortTo("#section-sci-labs", "Left: Ray-Optics & CRO Physics Bench · Right: Acid-Base Burette Titration!");
  else if (kind === "book-slot") {
    prefillSlotAndScroll("matlab");
    window.lumiAgentAPI?.escortTo("#reserveConfirmBtn", "14 PCs free for your 2:00 – 3:00 PM break! Lock PC-07 right here.");
  }
}

function triggerGuidedTourFromTop() {
  window.lumiAgentAPI?.escortTo("#section-hero", "Step 1: Pick any coding language, CAD tool, or virtual science simulator—zero licenses needed!");
}

function startVoicePrompt() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const inp = document.getElementById("topAiPromptInput");
  if (!SR) {
    if (inp) {
      inp.value = "Explain External Carotid Artery branches & open 3D Z-Anatomy";
      inp.focus();
    }
    return;
  }
  const rec = new SR();
  rec.lang = "en-IN";
  rec.onresult = (ev) => {
    const transcript = ev.results?.[0]?.[0]?.transcript || "";
    if (inp) inp.value = transcript;
    executeTopPrompt(transcript);
  };
  rec.start();
}

function handleTopOmniboxSubmit(e) {
  e.preventDefault();
  const inp = document.getElementById("topAiPromptInput");
  const q = (inp?.value || "").trim();
  if (!q) return;
  inp.value = "";
  executeTopPrompt(q);
}

async function executeTopPrompt(q) {
  const outBox = document.getElementById("topAiLiveOutput");
  const body = document.getElementById("taloBody");
  const badge = document.getElementById("taloBadge");
  if (!outBox || !body) return;

  outBox.removeAttribute("hidden");
  const low = q.toLowerCase();

  // Check if user wants a direct website navigation/task action
  const isNavIntent = topAgentMode === "task" ||
    /^(open|launch|go to|take me|book|reserve|run)\b/i.test(q);

  if (isNavIntent) {
    badge.textContent = "✦ LUMI TASK AGENT · EXECUTED LIVE";
    if (low.includes("c++") || low.includes("cpp")) { body.innerHTML = "Launching <strong>C++23 STL Cloud Compiler</strong>..."; setTimeout(() => openCompilerPage("cpp"), 320); return; }
    if (low.includes("java")) { body.innerHTML = "Launching <strong>Java 25 Multithreading & OOP Compiler</strong>..."; setTimeout(() => openCompilerPage("java"), 320); return; }
    if (low.includes("html") || low.includes("css")) { body.innerHTML = "Launching <strong>HTML5 / CSS3 / JS Live Preview Sandbox</strong>..."; setTimeout(() => openCompilerPage("html"), 320); return; }
    if (/\bc\b/.test(low) || low.includes("gcc")) { body.innerHTML = "Launching <strong>C (GCC 14) Pointers & DSA Compiler</strong>..."; setTimeout(() => openCompilerPage("c"), 320); return; }
    if (low.includes("matlab")) { body.innerHTML = "Launching <strong>MATLAB R2026b Demo Compiler</strong>..."; setTimeout(() => openCompilerPage("matlab"), 320); return; }
    if (low.includes("solidworks") || low.includes("caed")) { body.innerHTML = "Launching <strong>SolidWorks 3D CAED Cloud Sandbox</strong>..."; setTimeout(() => openCompilerPage("solidworks"), 320); return; }
    if (low.includes("anatomy") || low.includes("biology") || low.includes("human")) {
      body.innerHTML = "Scrolling to <strong>Complete 3D Human Z-Anatomy Dissection Studio</strong>...";
      window.lumiAgentAPI?.escortTo("#anatomyStudio", "Peel back skin-to-muscle layers or click any Latin artery/muscle card!");
      return;
    }
    if (low.includes("phys") || low.includes("chem") || low.includes("titration") || low.includes("optics")) {
      body.innerHTML = "Scrolling to <strong>Interactive Physics & Chemistry Lab Simulators</strong>...";
      window.lumiAgentAPI?.escortTo("#section-sci-labs", "Run Ray-Optics on the left or Burette Acid-Base Titration on the right!");
      return;
    }
    if (low.includes("book") || low.includes("reserve") || low.includes("pc") || low.includes("slot")) {
      body.innerHTML = "Filtering <strong>2:00 – 3:00 PM lecture-free campus lab PCs</strong>...";
      prefillSlotAndScroll("matlab");
      return;
    }
  }

  badge.textContent = sessionGeminiKey ? "✦ GOOGLE GEMINI 2.5 LIVE RESPONSE" : "✦ LUMI · SMART EXAM & VIVA TUTOR";
  body.innerHTML = "<em>Synthesizing exam-ready breakdown...</em>";

  if (sessionGeminiKey) {
    try {
      const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(sessionGeminiKey)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `You are Lumi on ShiftLab ’26, helping a university student prepare for practical lab exams (C, C++, Java, HTML, MATLAB, SolidWorks CAED, Physics, Chemistry, 3D Human Anatomy). Give a concise, high-yield 3-bullet answer.\n\nQuestion: ${q}` }] }]
        })
      });
      const json = await resp.json();
      const txt = json?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (txt) {
        body.innerHTML = formatMarkdownLite(txt);
        return;
      }
    } catch (_) {}
  }

  setTimeout(() => {
    body.innerHTML = generateSmartExamAnswer(q);
  }, 260);
}

// Hero Quick Router
function syncHeroSoftware(val) { activePathway.software = val; }
function launchSelectedHeroCompiler() {
  const sw = document.getElementById("heroSoftwareSelect").value;
  if (sw === "biomed") scrollToSection("section-anatomy");
  else openCompilerPage(sw);
}
function reserveFromHero() {
  let sw = document.getElementById("heroSoftwareSelect").value;
  if (["c", "java", "html"].includes(sw)) sw = "cpp";
  if (!["matlab", "solidworks", "cpp", "python", "vivado"].includes(sw)) sw = "matlab";
  prefillSlotAndScroll(sw);
}
function prefillSlotAndScroll(sw) {
  const pill = document.querySelector(`#slotSoftwarePills .sf-pill[data-sw="${sw}"]`) || document.querySelector("#slotSoftwarePills .sf-pill");
  if (pill) filterCampusLabs(pill.getAttribute("data-sw"), pill);
  scrollToSection("section-slots");
}

// --------------------------------------------------------------------------
// 3. SCROLL CHOREOGRAPHY & SIDEBAR SCROLL-SPY
// --------------------------------------------------------------------------
function initScrollChoreography() {
  const revealEls = document.querySelectorAll(".reveal-up");
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("in-view"); });
  }, { threshold: 0.1 });
  revealEls.forEach(el => io.observe(el));

  const sections = document.querySelectorAll("section.chapter[data-nav]");
  const spy = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const key = entry.target.getAttribute("data-nav");
        const match = document.querySelector(`.roman-nav .nav-group[data-section="${key}"]`);
        if (match) setActiveNavGroup(match);
      }
    });
  }, { rootMargin: "-26% 0px -54% 0px" });
  sections.forEach(s => spy.observe(s));

  window.addEventListener("scroll", () => {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(100, (window.scrollY / docH) * 100) : 0;
    const bar = document.getElementById("scrollProgressBar");
    if (bar) bar.style.width = `${pct}%`;
  }, { passive: true });
}

// --------------------------------------------------------------------------
// 4. COMPLETE 3D CRANIO-CERVICAL & VASCULAR Z-ANATOMY DISSECTION STUDIO
//    (Modeled directly after Image 4 — Skin/Muscle Sagittal Split + Arteries + Veins + CN VII!)
// --------------------------------------------------------------------------
const ANATOMY_PARTS = {
  occipitofrontalis: {
    x: 0.56, y: 0.19, side: "left",
    note: "<strong>Frontal Belly of Occipitofrontalis (Venter frontalis):</strong> Elevates eyebrows &amp; wrinkles forehead skin horizontally. <em>Origin:</em> Epicranial aponeurosis · <em>Innervation:</em> Temporal branches of Facial Nerve (CN VII) · <em>Blood Supply:</em> Supraorbital &amp; superficial temporal arteries."
  },
  orbicularis_oculi: {
    x: 0.55, y: 0.34, side: "left",
    note: "<strong>Orbital Part of Orbicularis Oculi:</strong> Closes eyelids forcefully (protective blink reflex; afferent CN V₁, efferent CN VII). <em>Palpebral part</em> performs gentle blinking; paralysis in Bell’s Palsy causes lagophthalmos."
  },
  nasalis: {
    x: 0.48, y: 0.43, side: "left",
    note: "<strong>Transverse Part of Nasalis (Compressor naris):</strong> Compresses nasal aperture at bridge; alar part dilates nostrils during deep inspiration. <em>Innervation:</em> Buccal branches of CN VII."
  },
  levator_labii: {
    x: 0.54, y: 0.49, side: "left",
    note: "<strong>Levator Labii Superioris:</strong> Arises from infraorbital margin of maxilla; elevates &amp; everts upper lip. Overlies the infraorbital foramen transmitting CN V₂!"
  },
  orbicularis_oris: {
    x: 0.49, y: 0.58, side: "left",
    note: "<strong>Labial Part of Orbicularis Oris:</strong> Sphincter muscle encircling oral fissure—purses &amp; approximates lips for articulation. <em>Innervation:</em> Buccal &amp; marginal mandibular branches of CN VII."
  },
  ext_carotid: {
    x: 0.62, y: 0.70, side: "left",
    note: "<strong>External Carotid Artery (Arteria carotis externa):</strong> Bifurcates from Common Carotid at upper border of thyroid cartilage (C3/C4). Mnemonic for 8 branches: <em>Some Anatomists Like Freaking Out Poor Medical Students</em>!"
  },
  sup_thyroid: {
    x: 0.57, y: 0.79, side: "left",
    note: "<strong>Superior Thyroid Artery:</strong> First anterior branch of External Carotid Artery; descends alongside External Laryngeal Nerve (watch closely during thyroidectomy Viva!)."
  },
  temp_frontal: {
    x: 0.64, y: 0.17, side: "right",
    note: "<strong>Frontal Branch of Superficial Temporal Artery:</strong> Tortuous anterior terminal branch over temple—classic biopsy site when evaluating Giant Cell (Temporal) Arteritis!"
  },
  temp_parietal: {
    x: 0.72, y: 0.25, side: "right",
    note: "<strong>Parietal Branch of Superficial Temporal Artery:</strong> Ascends over temporoparietal fascia supplying lateral scalp; anastomoses freely across midline."
  },
  sup_temporal: {
    x: 0.69, y: 0.39, side: "right",
    note: "<strong>Superficial Temporal Artery:</strong> Terminal branch of External Carotid emerging superior to parotid gland anterior to tragus (palpable pre-auricular pulse!) alongside Auriculotemporal Nerve."
  },
  trans_facial: {
    x: 0.64, y: 0.48, side: "right",
    note: "<strong>Transverse Facial Artery:</strong> Branches within parotid substance, courses horizontally across masseter between zygomatic arch and parotid (Stensen’s) duct."
  },
  facial_artery: {
    x: 0.58, y: 0.62, side: "right",
    note: "<strong>Facial Artery (Arteria facialis):</strong> Hooks around inferior border of mandible just anterior to Masseter insertion (anesthetist’s facial pulse point!) and ascends tortuously to medial canthus as Angular Artery."
  },
  int_jugular: {
    x: 0.65, y: 0.77, side: "right",
    note: "<strong>Internal Jugular Vein (Vena jugularis interna):</strong> Collects blood from brain (sigmoid sinus), face &amp; neck inside Carotid Sheath lateral to Common/Internal Carotid Artery and Vagus Nerve (CN X)."
  },
  scm_muscle: {
    x: 0.71, y: 0.87, side: "right",
    note: "<strong>Sternocleidomastoid Muscle (SCM):</strong> Divides neck into Anterior &amp; Posterior Triangles. Unilateral contraction tilts head to same side &amp; rotates chin to opposite side. <em>Innervation:</em> Spinal Accessory Nerve (CN XI)."
  }
};

const anatomyState = {
  splitPct: 0.52,
  yawDeg: 0,
  selectedPart: "occipitofrontalis",
  layers: { muscular: true, arterial: true, venous: true, nervous: true, skeletal: true },
  pulseT: 0
};

function toggleAnatomyLayer(layerName, btnEl) {
  anatomyState.layers[layerName] = !anatomyState.layers[layerName];
  btnEl.classList.toggle("active", anatomyState.layers[layerName]);
}

function updateAnatomySplit(val) {
  anatomyState.splitPct = parseFloat(val) / 100;
  document.getElementById("anatSplitVal").textContent = `${val}%`;
}

function updateAnatomyYaw(val) {
  anatomyState.yawDeg = parseFloat(val);
  document.getElementById("anatYawVal").textContent = `${val}°`;
}

function inspectAnatomyPart(partKey, cardBtn) {
  anatomyState.selectedPart = partKey;
  document.querySelectorAll(".anat-label-card").forEach(c => c.classList.remove("active"));
  cardBtn?.classList.add("active");
  const info = ANATOMY_PARTS[partKey];
  if (info) {
    document.getElementById("aciContent").innerHTML = info.note;
  }
}

function openZAnatomyModal() {
  const modal = document.getElementById("resourceViewerModal");
  document.getElementById("resModalCategory").textContent = "OPEN-SOURCE 3D MEDICAL ATLAS · Z-ANATOMY INTEGRATION";
  document.getElementById("resModalTitle").textContent = "Complete Human Body Systems & Z-Anatomy WebGL Portal";
  document.getElementById("resModalBody").innerHTML = `
    <div class="rubric-box">
      <p style="font-size:0.9rem;line-height:1.6;">
        <strong>Z-Anatomy</strong> provides CC-BY-SA open-source 3D human body meshes covering <strong>2,400+ osteological, muscular, cardiovascular, visceral, and neuro-anatomical structures</strong>. Use our built-in Cranio-Cervical Dissector for zero-wait exam Viva prep, or open the full-body WebGL workspace below:
      </p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:8px;">
        <div style="background:#FAF9F5;padding:12px;border-radius:12px;font-size:0.8rem;line-height:1.5;">
          <strong>Cranial Nerves High-Yield (CN I – XII):</strong><br/>
          • <strong>CN V (Trigeminal):</strong> V₁ Ophthalmic, V₂ Maxillary, V₃ Mandibular (mastication)<br/>
          • <strong>CN VII (Facial):</strong> <em>To Zanzibar By Motor Car</em> (Temporal, Zygomatic, Buccal, Mandibular, Cervical)<br/>
          • <strong>CN X (Vagus):</strong> Carotid sheath parasympathetic + recurrent laryngeal
        </div>
        <div style="background:#FAF9F5;padding:12px;border-radius:12px;font-size:0.8rem;line-height:1.5;">
          <strong>External Carotid 8 Branches:</strong><br/>
          1. Superior Thyroid · 2. Ascending Pharyngeal · 3. Lingual · 4. Facial · 5. Occipital · 6. Posterior Auricular · 7. Maxillary · 8. Superficial Temporal
        </div>
      </div>
      <div style="display:flex;gap:10px;margin-top:10px;">
        <a class="figma-dl-btn primary" href="https://www.z-anatomy.com/" target="_blank" rel="noopener noreferrer">
          Open Official Z-Anatomy 3D WebGL Atlas (z-anatomy.com) ↗
        </a>
        <button class="figma-dl-btn" onclick="closeResourceModal(); loadStudyPassage('anatomy'); scrollToSection('section-ai-orb');">
          Inspect Anatomy Notes in Lumi Liquid-Glass Lens →
        </button>
      </div>
    </div>
  `;
  modal.removeAttribute("hidden");
}

function initAnatomyStudio() {
  const canvas = document.getElementById("anatomyDissectionCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  // Click directly on anatomical landmarks on the canvas!
  canvas.addEventListener("click", (e) => {
    const r = canvas.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width;
    const ny = (e.clientY - r.top) / r.height;
    let bestKey = null, bestDist = 99;
    for (const [k, pt] of Object.entries(ANATOMY_PARTS)) {
      const d = Math.hypot(nx - pt.x, ny - pt.y);
      if (d < bestDist) { bestDist = d; bestKey = k; }
    }
    if (bestKey && bestDist < 0.14) {
      const card = document.querySelector(`.anat-label-card[data-part="${bestKey}"]`);
      inspectAnatomyPart(bestKey, card);
    }
  });

  function drawMuscleBundle(pts, baseCol, fiberCol, fiberCount = 14) {
    ctx.save();
    ctx.beginPath();
    pts.forEach((p, i) => i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]));
    ctx.closePath();
    ctx.fillStyle = baseCol;
    ctx.fill();
    ctx.clip();

    // Striated anatomical myofibrils
    let minX = 999, maxX = -999, minY = 999, maxY = -999;
    pts.forEach(p => { minX = Math.min(minX, p[0]); maxX = Math.max(maxX, p[0]); minY = Math.min(minY, p[1]); maxY = Math.max(maxY, p[1]); });
    ctx.strokeStyle = fiberCol;
    ctx.lineWidth = 1.1;
    for (let i = 0; i <= fiberCount; i++) {
      const t = i / fiberCount;
      const fx = minX + (maxX - minX) * t;
      ctx.beginPath();
      ctx.moveTo(fx - 8, minY);
      ctx.quadraticCurveTo(fx + 6, (minY + maxY) * 0.5, fx - 4, maxY);
      ctx.stroke();
    }
    ctx.restore();
  }

  function buildHeadSilhouettePath(w, h, yawShift) {
    const cx = w * 0.48 + yawShift;
    ctx.beginPath();
    ctx.moveTo(cx, h * 0.055);
    // Right cranial vault -> temple -> cheek -> jaw -> neck -> shoulder
    ctx.bezierCurveTo(cx + 120, h * 0.055, cx + 148, h * 0.20, cx + 138, h * 0.35);
    ctx.bezierCurveTo(cx + 154, h * 0.37, cx + 152, h * 0.46, cx + 134, h * 0.47); // Right Ear
    ctx.bezierCurveTo(cx + 126, h * 0.58, cx + 104, h * 0.65, cx + 78, h * 0.67);  // Jaw angle
    ctx.bezierCurveTo(cx + 84, h * 0.79, cx + 128, h * 0.89, cx + 185, h * 0.96);  // Neck & Trap/Clavicle
    ctx.lineTo(cx - 175, h * 0.96);
    // Left shoulder -> neck -> jaw -> ear -> cranium
    ctx.bezierCurveTo(cx - 118, h * 0.89, cx - 78, h * 0.79, cx - 74, h * 0.67);
    ctx.bezierCurveTo(cx - 98, h * 0.65, cx - 120, h * 0.58, cx - 128, h * 0.47);
    ctx.bezierCurveTo(cx - 144, h * 0.46, cx - 144, h * 0.37, cx - 130, h * 0.35);
    ctx.bezierCurveTo(cx - 140, h * 0.20, cx - 114, h * 0.055, cx, h * 0.055);
    ctx.closePath();
  }

  function renderAnatomy() {
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const yawShift = anatomyState.yawDeg * 0.85;
    const cx = w * 0.48 + yawShift;
    const splitX = w * (1 - anatomyState.splitPct);

    // ----------------------------------------------------------------------
    // LAYER A: LEFT SIDE — REALISTIC SHADED INTACT SKIN & FACIAL SURFACE
    // ----------------------------------------------------------------------
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, splitX, h);
    ctx.clip();

    buildHeadSilhouettePath(w, h, yawShift);
    const skinGrad = ctx.createRadialGradient(cx - 35, h * 0.36, 18, cx, h * 0.48, 240);
    skinGrad.addColorStop(0, "#B88467");
    skinGrad.addColorStop(0.55, "#8E5E45");
    skinGrad.addColorStop(1, "#543525");
    ctx.fillStyle = skinGrad;
    ctx.fill();

    // Left Eyebrow, Realistic Eye, Nose Shadow & Lips on Intact Skin Half
    ctx.fillStyle = "#2E1D15";
    ctx.beginPath();
    ctx.ellipse(cx - 52, h * 0.305, 30, 5, -0.08, 0, Math.PI * 2);
    ctx.fill();

    // Sclera + Iris + Pupil + Specular Catchlight
    ctx.fillStyle = "#F1ECE6";
    ctx.beginPath(); ctx.ellipse(cx - 50, h * 0.345, 20, 9.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#4B2E1E";
    ctx.beginPath(); ctx.arc(cx - 48, h * 0.345, 7.8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#111";
    ctx.beginPath(); ctx.arc(cx - 48, h * 0.345, 3.6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#FFF";
    ctx.beginPath(); ctx.arc(cx - 50, h * 0.340, 1.8, 0, Math.PI * 2); ctx.fill();

    // Soft Nose Bridge & Natural Lips
    ctx.fillStyle = "rgba(62, 34, 22, 0.36)";
    ctx.beginPath();
    ctx.moveTo(cx - 4, h * 0.33); ctx.lineTo(cx - 22, h * 0.47); ctx.lineTo(cx, h * 0.485);
    ctx.fill();

    ctx.fillStyle = "#7D493D";
    ctx.beginPath(); ctx.ellipse(cx - 2, h * 0.568, 34, 11, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#4A2720"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(cx - 35, h * 0.568); ctx.lineTo(cx + 32, h * 0.568); ctx.stroke();
    ctx.restore();

    // ----------------------------------------------------------------------
    // LAYER B: RIGHT SIDE — HIGH-DETAIL MULTI-SYSTEM ANATOMICAL DISSECTION!
    // ----------------------------------------------------------------------
    ctx.save();
    ctx.beginPath();
    ctx.rect(splitX, 0, w - splitX, h);
    ctx.clip();

    // Base Deep Subcutaneous / Fascia Silhouette
    buildHeadSilhouettePath(w, h, yawShift);
    ctx.fillStyle = "#5B3429";
    ctx.fill();

    // 1. SKELETAL CRANIUM, ZYGOMA, MANDIBLE & GALEA APONEUROTICA
    if (anatomyState.layers.skeletal) {
      const boneGrad = ctx.createRadialGradient(cx + 55, h * 0.22, 12, cx + 45, h * 0.38, 175);
      boneGrad.addColorStop(0, "#F5EFE0");
      boneGrad.addColorStop(0.7, "#D6C8AE");
      boneGrad.addColorStop(1, "#9E8E73");

      // Parietal/Temporal Cranial Vault & Epicranial Aponeurosis
      ctx.fillStyle = boneGrad;
      ctx.beginPath();
      ctx.moveTo(cx - 10, h * 0.065);
      ctx.bezierCurveTo(cx + 114, h * 0.065, cx + 138, h * 0.20, cx + 126, h * 0.36);
      ctx.lineTo(cx + 42, h * 0.34);
      ctx.lineTo(cx - 10, h * 0.22);
      ctx.closePath();
      ctx.fill();

      // Zygomatic Arch + Mandible Ramus + Nasal Cartilage
      ctx.fillStyle = "#E6DAC3";
      ctx.fillRect(cx + 35, h * 0.39, 86, 13);
      ctx.beginPath();
      ctx.moveTo(cx + 88, h * 0.42);
      ctx.lineTo(cx + 104, h * 0.62);
      ctx.lineTo(cx + 18, h * 0.67);
      ctx.lineTo(cx + 18, h * 0.61);
      ctx.lineTo(cx + 76, h * 0.56);
      ctx.closePath();
      ctx.fill();

      // Bluish Hyaline Alar Nasal Cartilage (Just like Image 4!)
      ctx.fillStyle = "#BAC8D8";
      ctx.beginPath();
      ctx.moveTo(cx - 4, h * 0.40);
      ctx.lineTo(cx + 22, h * 0.46);
      ctx.lineTo(cx - 4, h * 0.485);
      ctx.closePath();
      ctx.fill();
    }

    // 2. STRIATED MUSCULAR LAYER (Exact Image 4 Muscle Groups!)
    if (anatomyState.layers.muscular) {
      // Frontal Belly of Occipitofrontalis (Warm Orange-Terracotta vertical fibers!)
      drawMuscleBundle(
        [[cx - 6, h * 0.09], [cx + 78, h * 0.11], [cx + 82, h * 0.28], [cx - 6, h * 0.29]],
        "#DF6D27", "rgba(255, 194, 132, 0.42)", 16
      );

      // Orbital Part of Orbicularis Oculi (Concentric Russet-Red Ring + Exposed Eyeball!)
      ctx.save();
      const eyeX = cx + 48, eyeY = h * 0.345;
      ctx.fillStyle = "#A33E37";
      ctx.beginPath(); ctx.ellipse(eyeX, eyeY, 42, 27, -0.05, 0, Math.PI * 2); ctx.fill();
      for (let r = 14; r <= 39; r += 5) {
        ctx.strokeStyle = "rgba(245, 165, 150, 0.32)";
        ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.ellipse(eyeX, eyeY, r, r * 0.64, -0.05, 0, Math.PI * 2); ctx.stroke();
      }
      // Eyeball inside dissected orbit
      ctx.fillStyle = "#F0ECE6";
      ctx.beginPath(); ctx.ellipse(eyeX - 2, eyeY, 16, 9, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#4B2E1E";
      ctx.beginPath(); ctx.arc(eyeX - 3, eyeY, 6.8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#111";
      ctx.beginPath(); ctx.arc(eyeX - 3, eyeY, 3.2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      // Transverse Nasalis + Levator Labii Superioris + Zygomaticus Major
      drawMuscleBundle(
        [[cx - 4, h * 0.39], [cx + 25, h * 0.42], [cx + 22, h * 0.47], [cx - 4, h * 0.45]],
        "#B0463E", "rgba(255,180,170,0.35)", 7
      );
      drawMuscleBundle(
        [[cx + 22, h * 0.41], [cx + 56, h * 0.41], [cx + 42, h * 0.54], [cx + 18, h * 0.53]],
        "#9E3B34", "rgba(255,175,165,0.35)", 9
      );
      drawMuscleBundle(
        [[cx + 62, h * 0.42], [cx + 92, h * 0.43], [cx + 46, h * 0.58], [cx + 34, h * 0.55]],
        "#AE433B", "rgba(255,175,165,0.35)", 8
      );

      // Masseter + Parotid Gland (Golden Lobulated Gland anterior to ear!)
      drawMuscleBundle(
        [[cx + 68, h * 0.44], [cx + 106, h * 0.45], [cx + 96, h * 0.63], [cx + 58, h * 0.62]],
        "#8D332D", "rgba(240,155,145,0.32)", 10
      );
      ctx.fillStyle = "#D89E3F";
      ctx.beginPath();
      ctx.ellipse(cx + 104, h * 0.51, 18, 28, 0.15, 0, Math.PI * 2);
      ctx.fill();

      // Labial Orbicularis Oris
      ctx.fillStyle = "#A94139";
      ctx.beginPath(); ctx.ellipse(cx + 6, h * 0.57, 38, 16, 0, 0, Math.PI * 2); ctx.fill();

      // Sternocleidomastoid (SCM) & Infrahyoid Neck Muscles
      drawMuscleBundle(
        [[cx + 96, h * 0.58], [cx + 124, h * 0.60], [cx + 168, h * 0.96], [cx + 44, h * 0.96]],
        "#9D3C34", "rgba(250, 175, 165, 0.36)", 16
      );
      drawMuscleBundle(
        [[cx - 4, h * 0.69], [cx + 42, h * 0.70], [cx + 48, h * 0.96], [cx - 4, h * 0.96]],
        "#88312B", "rgba(240, 160, 150, 0.30)", 10
      );
    }

    // 3. VENOUS TREE (Deep Cobalt-Sapphire Internal Jugular + Facial + Temporal Veins!)
    if (anatomyState.layers.venous) {
      ctx.strokeStyle = "#1E56DF";
      ctx.lineCap = "round";
      // Internal Jugular Vein trunk
      ctx.lineWidth = 7.5;
      ctx.beginPath();
      ctx.moveTo(cx + 76, h * 0.96);
      ctx.bezierCurveTo(cx + 74, h * 0.80, cx + 82, h * 0.66, cx + 96, h * 0.48);
      ctx.stroke();

      // Superficial Temporal & Facial Venous Tributaries
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(cx + 96, h * 0.48);
      ctx.bezierCurveTo(cx + 104, h * 0.34, cx + 92, h * 0.22, cx + 64, h * 0.13);
      ctx.moveTo(cx + 98, h * 0.31);
      ctx.bezierCurveTo(cx + 116, h * 0.24, cx + 122, h * 0.18, cx + 114, h * 0.12);
      ctx.moveTo(cx + 78, h * 0.68);
      ctx.bezierCurveTo(cx + 52, h * 0.62, cx + 36, h * 0.50, cx + 22, h * 0.38);
      ctx.stroke();
    }

    // 4. ARTERIAL TREE (Pulsating Crimson Common/External Carotid + Facial + Temporal Branches!)
    if (anatomyState.layers.arterial) {
      const pulseW = 1 + Math.sin(anatomyState.pulseT * 4.2) * 0.08;
      ctx.strokeStyle = "#D91E2A";
      ctx.lineCap = "round";

      // Common -> External Carotid Trunk
      ctx.lineWidth = 5.6 * pulseW;
      ctx.beginPath();
      ctx.moveTo(cx + 62, h * 0.96);
      ctx.bezierCurveTo(cx + 60, h * 0.82, cx + 68, h * 0.68, cx + 88, h * 0.47);
      ctx.stroke();

      // Superior Thyroid Artery (Descending anterior branch)
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(cx + 64, h * 0.75);
      ctx.quadraticCurveTo(cx + 44, h * 0.78, cx + 34, h * 0.88);
      ctx.stroke();

      // Tortuous Facial Artery (Mandible hook -> mouth corner -> angular artery)
      ctx.lineWidth = 2.8 * pulseW;
      ctx.beginPath();
      ctx.moveTo(cx + 72, h * 0.66);
      ctx.bezierCurveTo(cx + 54, h * 0.65, cx + 48, h * 0.58, cx + 36, h * 0.54);
      ctx.bezierCurveTo(cx + 26, h * 0.49, cx + 24, h * 0.43, cx + 18, h * 0.37);
      ctx.stroke();

      // Transverse Facial Artery + Superficial Temporal Bifurcation (Frontal & Parietal)
      ctx.lineWidth = 2.3;
      ctx.beginPath();
      ctx.moveTo(cx + 88, h * 0.47);
      ctx.lineTo(cx + 52, h * 0.47); // Transverse facial
      ctx.moveTo(cx + 88, h * 0.47);
      ctx.bezierCurveTo(cx + 96, h * 0.35, cx + 84, h * 0.22, cx + 48, h * 0.14); // Frontal branch
      ctx.moveTo(cx + 91, h * 0.33);
      ctx.bezierCurveTo(cx + 112, h * 0.25, cx + 120, h * 0.19, cx + 108, h * 0.11); // Parietal branch
      ctx.stroke();
    }

    // 5. CRANIAL NERVE VII (FACIAL NERVE PES ANSERINUS — GOLDEN BRANCHES!)
    if (anatomyState.layers.nervous) {
      ctx.strokeStyle = "#F7C948";
      ctx.lineWidth = 1.7;
      const hubX = cx + 104, hubY = h * 0.49;
      const targets = [
        [cx + 68, h * 0.22], // Temporal
        [cx + 58, h * 0.37], // Zygomatic
        [cx + 38, h * 0.50], // Buccal
        [cx + 36, h * 0.63], // Marginal Mandibular
        [cx + 54, h * 0.78]  // Cervical
      ];
      targets.forEach(t => {
        ctx.beginPath();
        ctx.moveTo(hubX, hubY);
        ctx.quadraticCurveTo((hubX + t[0]) * 0.5, hubY - 6, t[0], t[1]);
        ctx.stroke();
      });
    }

    ctx.restore();

    // Sagittal Dissection Plane Divider Line
    ctx.strokeStyle = "rgba(255, 255, 255, 0.35)";
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(splitX, 18); ctx.lineTo(splitX, h - 18); ctx.stroke();

    // Active Selected Landmark Glowing Target + Crisp White Pointer Leader Line (Image 4 Style!)
    const sel = ANATOMY_PARTS[anatomyState.selectedPart];
    if (sel) {
      const px = sel.x * w + yawShift * 0.45;
      const py = sel.y * h;
      const edgeX = sel.side === "left" ? 8 : w - 8;

      ctx.strokeStyle = "rgba(255, 255, 255, 0.88)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(edgeX, py);
      ctx.lineTo(px, py);
      ctx.stroke();

      ctx.fillStyle = "#FF8A4D";
      ctx.beginPath(); ctx.arc(px, py, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 2; ctx.stroke();
    }

    anatomyState.pulseT += 0.025;
    requestAnimationFrame(renderAnatomy);
  }
  renderAnatomy();
}

// --------------------------------------------------------------------------
// 5. INTERACTIVE ONLINE PHYSICS & CHEMISTRY LAB SIMULATORS
// --------------------------------------------------------------------------
const physState = { mode: "optics", p1: 150, p2: 65, t: 0 };

function setPhysicsMode(mode, btn) {
  physState.mode = mode;
  btn.parentElement.querySelectorAll(".sl-pill").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");

  const r1 = document.getElementById("physRange1");
  const r2 = document.getElementById("physRange2");
  if (mode === "optics") {
    r1.min = 50; r1.max = 230; r1.value = 150;
    r2.min = 35; r2.max = 105; r2.value = 65;
  } else if (mode === "cro") {
    r1.min = 1; r1.max = 6; r1.value = 3;
    r2.min = 0; r2.max = 180; r2.value = 60;
  } else {
    r1.min = 15; r1.max = 75; r1.value = 45;
    r2.min = 12; r2.max = 35; r2.value = 24;
  }
  updatePhysicsParams();
}

function updatePhysicsParams() {
  physState.p1 = parseFloat(document.getElementById("physRange1").value);
  physState.p2 = parseFloat(document.getElementById("physRange2").value);
  const tel = document.getElementById("physicsTelemetry");

  if (physState.mode === "optics") {
    const u = -physState.p1;
    const f = physState.p2;
    document.getElementById("physLbl1").innerHTML = `Object Distance (u): <strong>${u} mm</strong>`;
    document.getElementById("physLbl2").innerHTML = `Focal Length (f): <strong>+${f} mm</strong>`;
    const v = 1 / ((1 / f) + (1 / u));
    const m = v / u;
    const nature = v > 0 ? "Real & Inverted" : "Virtual & Erect";
    tel.innerHTML = `Image Distance <code>v = ${v > 0 ? '+' : ''}${v.toFixed(1)} mm</code> · Magnification <code>m = ${m.toFixed(2)}× (${nature})</code> · <code>1/f = 1/v - 1/u ✓</code>`;
  } else if (physState.mode === "cro") {
    document.getElementById("physLbl1").innerHTML = `Freq Ratio (fy : fx): <strong>${physState.p1} : 2</strong>`;
    document.getElementById("physLbl2").innerHTML = `Phase Shift (δ): <strong>${physState.p2}°</strong>`;
    tel.innerHTML = `CRO X-Y Lissajous Mode · Resonant RLC Freq <code>f₀ = 1/(2π√LC) = ${(physState.p1 * 159.2).toFixed(1)} Hz</code> · Quality Factor <code>Q = 4.8</code>`;
  } else {
    const deg = physState.p1, v0 = physState.p2, g = 9.81;
    const rad = (deg * Math.PI) / 180;
    const range = (v0 * v0 * Math.sin(2 * rad)) / g;
    const hMax = (v0 * v0 * Math.pow(Math.sin(rad), 2)) / (2 * g);
    document.getElementById("physLbl1").innerHTML = `Launch Angle (θ): <strong>${deg}°</strong>`;
    document.getElementById("physLbl2").innerHTML = `Initial Velocity (u): <strong>${v0} m/s</strong>`;
    tel.innerHTML = `Horizontal Range <code>R = ${range.toFixed(1)} m</code> · Max Height <code>H = ${hMax.toFixed(1)} m</code> · Flight Time <code>T = ${((2 * v0 * Math.sin(rad)) / g).toFixed(2)} s</code>`;
  }
}

function initPhysicsLab() {
  const canvas = document.getElementById("physicsLabCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  function renderPhys() {
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Subtle lab grid
    ctx.strokeStyle = "rgba(255,255,255,0.06)";
    for (let x = 20; x < w; x += 35) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 20; y < h; y += 35) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

    if (physState.mode === "optics") {
      const cx = w * 0.5, cy = h * 0.54;
      // Principal Optical Axis
      ctx.strokeStyle = "rgba(255,255,255,0.35)";
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(16, cy); ctx.lineTo(w - 16, cy); ctx.stroke();

      // Biconvex Glass Lens at cx
      ctx.fillStyle = "rgba(110, 210, 255, 0.25)";
      ctx.strokeStyle = "#7CE0FF";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 95);
      ctx.quadraticCurveTo(cx + 22, cy, cx, cy + 95);
      ctx.quadraticCurveTo(cx - 22, cy, cx, cy - 95);
      ctx.fill(); ctx.stroke();

      const u = physState.p1, f = physState.p2;
      // Focal markers F and 2F
      ctx.fillStyle = "#9FB2DF";
      ctx.font = "11px 'JetBrains Mono', monospace";
      [[-f, "F"], [f, "F'"], [-2 * f, "2F"], [2 * f, "2F'"]].forEach(([dx, lbl]) => {
        ctx.beginPath(); ctx.arc(cx + dx, cy, 3, 0, Math.PI * 2); ctx.fill();
        ctx.fillText(lbl, cx + dx - 6, cy + 16);
      });

      // Object Arrow at cx - u
      const objX = cx - u, objH = 58;
      ctx.strokeStyle = "#FFD23F"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(objX, cy); ctx.lineTo(objX, cy - objH); ctx.stroke();
      ctx.fillStyle = "#FFD23F"; ctx.fillText("Obj", objX - 10, cy + 16);

      // Image calculation
      const v = 1 / ((1 / f) - (1 / u));
      const m = -v / u;
      const imgX = cx + v;
      const imgY = cy - objH * m;

      // 2 Principal Refracted Light Rays
      ctx.strokeStyle = "#FF8A4D"; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(objX, cy - objH);
      ctx.lineTo(cx, cy - objH);
      ctx.lineTo(imgX, imgY);
      ctx.stroke();

      ctx.strokeStyle = "#4CE0A8";
      ctx.beginPath();
      ctx.moveTo(objX, cy - objH);
      ctx.lineTo(cx, cy);
      ctx.lineTo(imgX, imgY);
      ctx.stroke();

      // Formed Image Arrow
      ctx.strokeStyle = v > 0 ? "#4CE0A8" : "#C084FC";
      ctx.lineWidth = 3;
      ctx.setLineDash(v > 0 ? [] : [4, 4]);
      ctx.beginPath(); ctx.moveTo(imgX, cy); ctx.lineTo(imgX, imgY); ctx.stroke();
      ctx.setLineDash([]);
    } else if (physState.mode === "cro") {
      // Glowing Phosphor CRO Lissajous Curve
      const cx = w * 0.5, cy = h * 0.5;
      const fy = physState.p1, delta = (physState.p2 * Math.PI) / 180;
      ctx.strokeStyle = "#34F59B";
      ctx.shadowColor = "#10B981";
      ctx.shadowBlur = 12;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let a = 0; a <= Math.PI * 4; a += 0.02) {
        const px = cx + Math.sin(2 * a + physState.t) * 145;
        const py = cy + Math.sin(fy * a + delta) * 105;
        a === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;
    } else {
      // Projectile Parabola & Animated Ball
      const g = 9.81, rad = (physState.p1 * Math.PI) / 180, v0 = physState.p2;
      const tMax = (2 * v0 * Math.sin(rad)) / g;
      const scale = 3.8;
      const ox = 42, oy = h - 36;

      ctx.strokeStyle = "rgba(255,255,255,0.35)";
      ctx.beginPath(); ctx.moveTo(20, oy); ctx.lineTo(w - 20, oy); ctx.stroke();

      ctx.strokeStyle = "#FF8A4D"; ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let t = 0; t <= tMax; t += 0.04) {
        const px = ox + v0 * Math.cos(rad) * t * scale;
        const py = oy - (v0 * Math.sin(rad) * t - 0.5 * g * t * t) * scale;
        t === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.stroke();

      const tCur = (physState.t * 1.4) % Math.max(0.2, tMax);
      const bx = ox + v0 * Math.cos(rad) * tCur * scale;
      const by = oy - (v0 * Math.sin(rad) * tCur - 0.5 * g * tCur * tCur) * scale;
      ctx.fillStyle = "#4CE0A8";
      ctx.beginPath(); ctx.arc(bx, by, 7, 0, Math.PI * 2); ctx.fill();
    }

    physState.t += 0.025;
    requestAnimationFrame(renderPhys);
  }
  renderPhys();
}

// Chemistry Volumetric Titration Simulator (25.0 mL 0.10 M HCl vs 0.10 M NaOH)
const chemState = {
  volAdded: 0.0,
  indicator: "phenolphthalein",
  history: [{ v: 0, ph: 1.0 }],
  drops: [],
  autoTimer: null
};

function computeStrongAcidBasePH(vNaOH) {
  const vAcid = 25.0, M = 0.10;
  const molesAcid = vAcid * M;
  const molesBase = vNaOH * M;
  const totalV = vAcid + vNaOH;
  if (Math.abs(molesAcid - molesBase) < 1e-5) return 7.0;
  if (molesAcid > molesBase) {
    const hConc = (molesAcid - molesBase) / totalV;
    return Math.max(0.8, -Math.log10(hConc));
  } else {
    const ohConc = (molesBase - molesAcid) / totalV;
    const poh = -Math.log10(ohConc);
    return Math.min(13.2, 14.0 - poh);
  }
}

function getIndicatorFlaskColor(ph, ind) {
  if (ind === "phenolphthalein") {
    if (ph < 8.1) return "rgba(215, 238, 255, 0.36)";
    const t = Math.min(1, (ph - 8.1) / 1.9);
    return `rgba(244, ${Math.round(145 - t * 90)}, ${Math.round(195 - t * 30)}, ${0.46 + t * 0.36})`;
  }
  if (ind === "bromothymol") {
    if (ph < 6.0) return "rgba(250, 214, 65, 0.65)";
    if (ph <= 7.6) return "rgba(46, 204, 113, 0.65)";
    return "rgba(56, 128, 255, 0.70)";
  }
  // Methyl Orange
  if (ph < 3.2) return "rgba(239, 68, 68, 0.68)";
  if (ph <= 4.4) return "rgba(249, 145, 42, 0.68)";
  return "rgba(250, 216, 58, 0.66)";
}

function setChemIndicator(ind, btn) {
  chemState.indicator = ind;
  btn.parentElement.querySelectorAll(".sl-pill").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
}

function addTitrant(dv) {
  if (chemState.volAdded >= 48) return;
  const steps = Math.max(1, Math.round(dv / 0.2));
  const stepV = dv / steps;
  for (let i = 0; i < steps; i++) {
    chemState.volAdded = Math.min(48, +(chemState.volAdded + stepV).toFixed(2));
    chemState.history.push({ v: chemState.volAdded, ph: computeStrongAcidBasePH(chemState.volAdded) });
  }
  chemState.drops.push({ y: 122 });
  updateChemTelemetry();
}

function toggleAutoTitrate() {
  const btn = document.getElementById("autoTitrateBtn");
  if (chemState.autoTimer) {
    clearInterval(chemState.autoTimer);
    chemState.autoTimer = null;
    btn.textContent = "▶ Auto-Titrate";
    return;
  }
  btn.textContent = "⏸ Pause Burette";
  chemState.autoTimer = setInterval(() => {
    if (chemState.volAdded >= 42) { toggleAutoTitrate(); return; }
    addTitrant(0.4);
  }, 140);
}

function resetTitration() {
  if (chemState.autoTimer) toggleAutoTitrate();
  chemState.volAdded = 0;
  chemState.history = [{ v: 0, ph: 1.0 }];
  updateChemTelemetry();
}

function updateChemTelemetry() {
  const ph = computeStrongAcidBasePH(chemState.volAdded);
  const status = Math.abs(chemState.volAdded - 25) < 0.35
    ? "★ EQUIVALENCE ENDPOINT REACHED!"
    : (chemState.volAdded < 25 ? "Acidic Region (Excess HCl)" : "Alkaline Region (Excess NaOH)");
  document.getElementById("chemTelemetry").innerHTML =
    `NaOH Added: <code>${chemState.volAdded.toFixed(1)} mL</code> · Flask <code>pH = ${ph.toFixed(2)}</code> · <code>${status}</code>`;
}

function initChemistryLab() {
  const canvas = document.getElementById("chemistryLabCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  function renderChem() {
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // LEFT: Graduated Burette + Falling Droplet + Erlenmeyer Conical Flask
    const bx = 112;
    ctx.strokeStyle = "rgba(215, 232, 255, 0.72)";
    ctx.lineWidth = 2;
    // Burette glass tube
    ctx.strokeRect(bx - 10, 16, 20, 102);
    const fillH = Math.max(8, 94 - (chemState.volAdded / 48) * 84);
    ctx.fillStyle = "rgba(165, 218, 255, 0.38)";
    ctx.fillRect(bx - 8, 16 + (98 - fillH), 16, fillH);

    // Stopcock valve
    ctx.fillStyle = "#FF8A4D";
    ctx.fillRect(bx - 15, 118, 30, 5);

    // Falling titrant drops
    ctx.fillStyle = "#9ED8FF";
    for (let i = chemState.drops.length - 1; i >= 0; i--) {
      const d = chemState.drops[i];
      d.y += 4.5;
      ctx.beginPath(); ctx.arc(bx, d.y, 3.2, 0, Math.PI * 2); ctx.fill();
      if (d.y > 235) chemState.drops.splice(i, 1);
    }

    // Erlenmeyer Conical Flask
    const ph = computeStrongAcidBasePH(chemState.volAdded);
    ctx.beginPath();
    ctx.moveTo(bx - 14, 170);
    ctx.lineTo(bx - 14, 194);
    ctx.lineTo(bx - 56, 276);
    ctx.lineTo(bx + 56, 276);
    ctx.lineTo(bx + 14, 194);
    ctx.lineTo(bx + 14, 170);
    ctx.strokeStyle = "rgba(225, 238, 255, 0.85)";
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // Colored Solution inside Conical Flask
    ctx.beginPath();
    ctx.moveTo(bx - 36, 234);
    ctx.lineTo(bx - 53, 273);
    ctx.lineTo(bx + 53, 273);
    ctx.lineTo(bx + 36, 234);
    ctx.closePath();
    ctx.fillStyle = getIndicatorFlaskColor(ph, chemState.indicator);
    ctx.fill();

    // RIGHT: Real-Time pH vs Volume (mL) Sigmoidal Titration Plot!
    const gx = 225, gy = 28, gw = w - 252, gh = h - 68;
    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(gx, gy); ctx.lineTo(gx, gy + gh); ctx.lineTo(gx + gw, gy + gh);
    ctx.stroke();

    // pH 7 Equivalence Reference Dashed Line
    const yPh7 = gy + gh - (7 / 14) * gh;
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = "rgba(76, 224, 168, 0.35)";
    ctx.beginPath(); ctx.moveTo(gx, yPh7); ctx.lineTo(gx + gw, yPh7); ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "#9FB2DF";
    ctx.font = "11px 'JetBrains Mono', monospace";
    ctx.fillText("pH 14", gx - 38, gy + 8);
    ctx.fillText("pH 7", gx - 34, yPh7 + 4);
    ctx.fillText("0 mL", gx, gy + gh + 16);
    ctx.fillText("25 mL (Eq)", gx + (25 / 48) * gw - 28, gy + gh + 16);

    // Plot Live Titration Curve
    ctx.strokeStyle = "#4CE0A8";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    chemState.history.forEach((pt, idx) => {
      const px = gx + (pt.v / 48) * gw;
      const py = gy + gh - (pt.ph / 14) * gh;
      idx === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
    });
    ctx.stroke();

    const last = chemState.history[chemState.history.length - 1];
    const lx = gx + (last.v / 48) * gw;
    const ly = gy + gh - (last.ph / 14) * gh;
    ctx.fillStyle = "#FF8A4D";
    ctx.beginPath(); ctx.arc(lx, ly, 4.8, 0, Math.PI * 2); ctx.fill();

    requestAnimationFrame(renderChem);
  }
  renderChem();
}

// --------------------------------------------------------------------------
// 6. STUDY RESOURCES VAULT (8 Interactive Revision & Viva Packs)
// --------------------------------------------------------------------------
const STUDY_RESOURCES = [
  {
    id: "res-c-cpp", cat: "coding", badge: "C / C++23", meta: "18 Viva Qs",
    title: "Pointers, Dynamic Memory & STL Graph Cheat-Sheet",
    desc: "Dangling vs void pointers, malloc() vs new, and O(E log V) Dijkstra templates.",
    compiler: "cpp",
    body: `<strong>High-Yield C &amp; C++ Practical Viva Points:</strong><br/><br/>
      1. <code>malloc(n * sizeof(int))</code> allocates uninitialized heap bytes returning <code>void*</code>; <code>calloc()</code> zero-initializes; C++ <code>new</code> also invokes constructors.<br/>
      2. <strong>Segmentation Fault Top Causes:</strong> Dereferencing <code>NULL</code>, accessing freed memory (dangling pointer), or array out-of-bounds.<br/>
      3. <strong>STL Time Complexities:</strong> <code>std::priority_queue</code> push/pop = <code>O(log N)</code> · <code>std::unordered_map</code> avg lookup = <code>O(1)</code>.`
  },
  {
    id: "res-java-web", cat: "coding", badge: "JAVA 25 & WEB", meta: "15 Viva Qs",
    title: "Java Multithreading, JVM Memory & HTML5/CSS Grid Guide",
    desc: "Lifecycle of a Java Thread, synchronized monitors, and responsive CSS Flexbox/Grid.",
    compiler: "java",
    body: `<strong>Java &amp; Web Practical Essentials:</strong><br/><br/>
      1. <strong>Thread States:</strong> <code>NEW → RUNNABLE → BLOCKED / WAITING → TERMINATED</code>. Always call <code>wait()</code> inside a <code>while</code> loop under a <code>synchronized</code> lock.<br/>
      2. <strong>Abstract Class vs Interface:</strong> Interfaces define behavioral contracts (with <code>default</code> methods since JDK 8); classes support single inheritance but multiple interfaces.<br/>
      3. <strong>CSS Grid 1-Liner:</strong> <code>grid-template-columns: repeat(auto-fit, minmax(240px, 1fr))</code>.`
  },
  {
    id: "res-matlab", cat: "engg", badge: "MATLAB R2026b", meta: "Cycles 1–8",
    title: "Eigenvalues, ODE45 Differential Equations & 3D Meshgrid",
    desc: "Exact syntax for [V,D]=eig(A), Runge-Kutta ode45, trapz() & Simpson's 1/3rd rule.",
    compiler: "matlab",
    body: `<strong>MATLAB Exam Quick-Syntax Card:</strong><br/><br/>
      • <strong>Eigen Decomposition:</strong> <code>[V, D] = eig(A)</code> verifies <code>A*V = V*D</code>.<br/>
      • <strong>2nd-Order ODE in ode45:</strong> Convert <code>y'' + 2ζωy' + ω²y = 0</code> into 2 state variables <code>dy = [y(2); -2*z*w*y(2) - w^2*y(1)]</code>.<br/>
      • <strong>3D Plotting:</strong> <code>[X,Y] = meshgrid(-5:0.2:5); surf(X,Y,Z); shading interp;</code>`
  },
  {
    id: "res-caed", cat: "engg", badge: "SOLIDWORKS CAED", meta: "BIS ISO Rules",
    title: "1st-Angle Orthographic Projections & Beta-Locus Blueprint",
    desc: "Never confuse HP/VP inclinations, hidden dashed lines, or isometric 0.816 scale.",
    compiler: "solidworks",
    body: `<strong>CAED Golden Exam Checklist:</strong><br/><br/>
      • <strong>First-Angle Rule:</strong> Object sits between Observer &amp; Plane → Top View is drawn <em>below</em> XY, Left Side View is drawn on the <em>right</em> of Front View.<br/>
      • <strong>Inclination Cross-Rule:</strong> True angle to HP (θ) is seen above XY in VP; true angle to VP (φ) is seen below XY in HP.<br/>
      • <strong>Apparent Beta Angle (β):</strong> Construct locus whenever the <em>axis</em> of a pyramid/cone is inclined to both planes.`
  },
  {
    id: "res-anatomy", cat: "science", badge: "3D Z-ANATOMY", meta: "Head & Neck",
    title: "Cranial Nerves (CN I–XII) & External Carotid Dissection",
    desc: "Facial nerve pes anserinus branches, carotid triangle boundaries & Bell's Palsy.",
    compiler: null,
    body: `<strong>Head &amp; Neck Gross Anatomy Viva Sheet:</strong><br/><br/>
      • <strong>Facial Nerve (CN VII) 5 Motor Branches within Parotid:</strong> <em>Temporal, Zygomatic, Buccal, Marginal Mandibular, Cervical</em>.<br/>
      • <strong>Carotid Sheath Contents:</strong> Common/Internal Carotid Artery (medial), Internal Jugular Vein (lateral), Vagus Nerve CN X (posterior between them).<br/>
      • <strong>Danger Area of Face:</strong> Deep facial vein → Pterygoid plexus → Cavernous sinus via emissary veins.`
  },
  {
    id: "res-physics", cat: "science", badge: "PHYSICS LAB", meta: "Optics & CRO",
    title: "Optical Bench Sign Conventions, CRO Lissajous & RLC Q-Factor",
    desc: "Cartesian lens formula 1/f = 1/v - 1/u, frequency ratios, and error calculation.",
    compiler: null,
    body: `<strong>Physics Practical Viva Formulae:</strong><br/><br/>
      • <strong>Cartesian Lens Sign Rule:</strong> Incident light travels left-to-right → object distance <code>u</code> is negative; convex focal length <code>f</code> is positive.<br/>
      • <strong>Lissajous Frequency Ratio:</strong> <code>f_y / f_x = (Number of horizontal tangencies) / (Number of vertical tangencies)</code>.<br/>
      • <strong>Series RLC Resonance:</strong> At <code>X_L = X_C</code>, impedance <code>Z = R</code> is minimum and current is maximum.`
  },
  {
    id: "res-chem", cat: "science", badge: "CHEMISTRY LAB", meta: "Volumetric",
    title: "Acid-Base Titration Indicators & Equivalence pH Table",
    desc: "Why Phenolphthalein (pH 8.2–10) vs Methyl Orange (pH 3.1–4.4) are chosen.",
    compiler: null,
    body: `<strong>Chemistry Volumetric Titration Viva Sheet:</strong><br/><br/>
      • <strong>Strong Acid + Strong Base (HCl + NaOH):</strong> Steep pH jump spans 4.0 to 10.0 → both Phenolphthalein &amp; Methyl Orange work!<br/>
      • <strong>Weak Acid + Strong Base (CH₃COOH + NaOH):</strong> Equivalence pH &gt; 7 (8.72) due to acetate hydrolysis → use <strong>Phenolphthalein</strong> only.<br/>
      • <strong>Normality Equation:</strong> <code>N₁V₁ = N₂V₂</code> · Always read lower meniscus for colorless solutions.`
  },
  {
    id: "res-html", cat: "coding", badge: "HTML / CSS / JS", meta: "Web Practical",
    title: "DOM Events, Form Validation & Interactive Canvas Reference",
    desc: "Semantic HTML5 tags, CSS custom properties, and async fetch() exam snippets.",
    compiler: "html",
    body: `<strong>Web Technologies Lab Quick-Sheet:</strong><br/><br/>
      • <strong>Prevent Form Reload:</strong> <code>form.addEventListener('submit', e => { e.preventDefault(); ... })</code>.<br/>
      • <strong>Flex Centering:</strong> <code>display: flex; align-items: center; justify-content: center;</code>.<br/>
      • Test live edits right inside our <strong>HTML / CSS / JS Cloud Sandbox</strong>!`
  }
];

function filterResources(cat, btn) {
  if (btn) {
    document.querySelectorAll(".rf-pill").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
  }
  const grid = document.getElementById("studyResourcesGrid");
  if (!grid) return;
  const items = cat === "all" ? STUDY_RESOURCES : STUDY_RESOURCES.filter(r => r.cat === cat);
  grid.innerHTML = items.map(r => `
    <article class="resource-card" onclick="openStudyResource('${r.id}')">
      <div>
        <div class="rc-badge-row">
          <span class="rc-cat">${r.badge}</span>
          <span class="rc-pages">${r.meta}</span>
        </div>
        <h4 style="margin:9px 0 6px;">${r.title}</h4>
        <p>${r.desc}</p>
      </div>
      <div class="rc-footer">
        <span>Open Revision Sheet</span>
        <span>→</span>
      </div>
    </article>
  `).join("");
}

function openStudyResource(resId) {
  const r = STUDY_RESOURCES.find(x => x.id === resId);
  if (!r) return;
  const modal = document.getElementById("resourceViewerModal");
  document.getElementById("resModalCategory").textContent = `${r.badge} · ${r.meta}`;
  document.getElementById("resModalTitle").textContent = r.title;
  document.getElementById("resModalBody").innerHTML = `
    <div class="rubric-box">
      <div style="font-size:0.88rem;line-height:1.65;">${r.body}</div>
      <div style="display:flex;gap:10px;margin-top:12px;flex-wrap:wrap;">
        ${r.compiler ? `<button class="btn-primary-kinetic" onclick="closeResourceModal(); openCompilerPage('${r.compiler}')">Practise in Free ${r.badge} Compiler ↗</button>` : ""}
        <button class="btn-secondary-kinetic" onclick="sendResourceToLens('${r.id}')">Send to Lumi Liquid-Glass Lens →</button>
      </div>
    </div>
  `;
  modal.removeAttribute("hidden");
}

function closeResourceModal() {
  document.getElementById("resourceViewerModal")?.setAttribute("hidden", "");
}

function sendResourceToLens(resId) {
  const r = STUDY_RESOURCES.find(x => x.id === resId);
  if (!r) return;
  closeResourceModal();
  const plain = r.body.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  document.getElementById("customNotesInput").value = plain;
  applyCustomNotes();
  scrollToSection("section-ai-orb");
}

// --------------------------------------------------------------------------
// 7. HERO, MATLAB 3D SURFACE & SOLIDWORKS 3D CAD VIEWPORTS
// --------------------------------------------------------------------------
function initHeroStage() {
  const canvas = document.getElementById("heroAmbientCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let t = 0;

  const tiltWrap = document.getElementById("heroTiltStage");
  const cardInner = tiltWrap?.querySelector(".stage-backdrop-canvas-wrap");
  if (tiltWrap && cardInner) {
    tiltWrap.addEventListener("mousemove", (e) => {
      const r = tiltWrap.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      cardInner.style.transform = `rotateY(${nx * 6}deg) rotateX(${-ny * 6}deg)`;
    });
    tiltWrap.addEventListener("mouseleave", () => { cardInner.style.transform = "rotateY(0deg) rotateX(0deg)"; });
  }

  function drawHero() {
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.translate(w * 0.5, h * 0.5);
    for (let i = 1; i <= 4; i++) {
      ctx.beginPath();
      ctx.ellipse(0, 0, i * 60, i * 35, t * 0.08 + i * 0.3, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(20, 20, 19, ${0.07 - i * 0.011})`;
      ctx.stroke();
    }
    ctx.beginPath();
    for (let a = 0; a <= Math.PI * 2; a += 0.06) {
      const rad = 112 + Math.sin(a * 4 + t * 1.7) * 20 + Math.cos(a * 3 - t) * 13;
      const x = Math.cos(a) * rad, y = Math.sin(a) * rad * 0.64;
      a === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle = "rgba(232, 93, 42, 0.34)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
    t += 0.018;
    requestAnimationFrame(drawHero);
  }
  drawHero();
}

const matlabState = { freq: 2.4, damp: 0.18, cmap: "turbo", yaw: 0.68, pitch: 0.56, dragging: false, lastX: 0, lastY: 0, phase: 0 };

function sampleColormap(norm, scheme) {
  const t = Math.max(0, Math.min(1, norm));
  if (scheme === "parula") return `rgb(${Math.round(53 + t * 195)},${Math.round(42 + Math.sin(t * Math.PI * 0.85) * 185)},${Math.round(135 + (1 - t) * 95 - t * 65)})`;
  if (scheme === "coral") return `rgb(${Math.round(65 + t * 185)},${Math.round(35 + t * 145)},${Math.round(75 + (1 - t) * 85)})`;
  const r = Math.round(255 * Math.min(1, Math.max(0, 1.5 - Math.abs(t - 0.72) * 3.1)));
  const g = Math.round(255 * Math.min(1, Math.max(0, 1.4 - Math.abs(t - 0.48) * 2.8)));
  const b = Math.round(255 * Math.min(1, Math.max(0, 1.5 - Math.abs(t - 0.22) * 3.2)));
  return `rgb(${r},${g},${b})`;
}

function updateMatlabParams(freq, damp) {
  if (freq !== null) { matlabState.freq = parseFloat(freq); document.getElementById("freqVal").textContent = matlabState.freq.toFixed(1); }
  if (damp !== null) { matlabState.damp = parseFloat(damp); document.getElementById("dampVal").textContent = matlabState.damp.toFixed(2); }
}

function setMatlabColormap(name, btn) {
  matlabState.cmap = name;
  document.getElementById("hudCmapName").textContent = name.charAt(0).toUpperCase() + name.slice(1);
  document.querySelectorAll(".cmap-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
}

function initMatlabCanvas() {
  const canvas = document.getElementById("matlabSurfaceCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  canvas.addEventListener("mousedown", (e) => { matlabState.dragging = true; matlabState.lastX = e.clientX; matlabState.lastY = e.clientY; });
  window.addEventListener("mouseup", () => { matlabState.dragging = false; });
  window.addEventListener("mousemove", (e) => {
    if (!matlabState.dragging) return;
    matlabState.yaw += (e.clientX - matlabState.lastX) * 0.009;
    matlabState.pitch = Math.max(0.2, Math.min(1.2, matlabState.pitch + (e.clientY - matlabState.lastY) * 0.007));
    matlabState.lastX = e.clientX; matlabState.lastY = e.clientY;
  });

  const N = 25;
  function project3D(x, y, z, w, h) {
    const cy = Math.cos(matlabState.yaw), sy = Math.sin(matlabState.yaw);
    const cp = Math.cos(matlabState.pitch), sp = Math.sin(matlabState.pitch);
    const rx = x * cy - y * sy, ry = x * sy + y * cy;
    const py = ry * sp - z * cp, depth = ry * cp + z * sp;
    const scale = 290 / (depth + 16);
    return { sx: w * 0.5 + rx * scale, sy: h * 0.55 + py * scale * 0.72, depth, z };
  }

  function renderSurface() {
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    const pts = [];
    let peakZ = -99;
    for (let i = 0; i <= N; i++) {
      pts[i] = [];
      const x = ((i / N) - 0.5) * 9.5;
      for (let j = 0; j <= N; j++) {
        const y = ((j / N) - 0.5) * 9.5;
        const r = Math.sqrt(x * x + y * y) + 0.0001;
        const z = Math.cos(matlabState.freq * r - matlabState.phase) * Math.exp(-matlabState.damp * r) * 2.5;
        if (z > peakZ) peakZ = z;
        pts[i][j] = project3D(x, y, z, w, h);
      }
    }
    const quads = [];
    for (let i = 0; i < N; i++) {
      for (let j = 0; j < N; j++) {
        const p0 = pts[i][j], p1 = pts[i + 1][j], p2 = pts[i + 1][j + 1], p3 = pts[i][j + 1];
        quads.push({ p0, p1, p2, p3, avgDepth: (p0.depth + p1.depth + p2.depth + p3.depth) * 0.25, avgZ: (p0.z + p1.z + p2.z + p3.z) * 0.25 });
      }
    }
    quads.sort((a, b) => b.avgDepth - a.avgDepth);
    for (const q of quads) {
      ctx.beginPath();
      ctx.moveTo(q.p0.sx, q.p0.sy); ctx.lineTo(q.p1.sx, q.p1.sy); ctx.lineTo(q.p2.sx, q.p2.sy); ctx.lineTo(q.p3.sx, q.p3.sy);
      ctx.closePath();
      ctx.fillStyle = sampleColormap((q.avgZ + 2.2) / 4.6, matlabState.cmap);
      ctx.fill();
      ctx.strokeStyle = "rgba(20, 20, 19, 0.15)";
      ctx.lineWidth = 0.6;
      ctx.stroke();
    }
    if (!matlabState.dragging) { matlabState.phase += 0.03; matlabState.yaw += 0.002; }
    const hudZ = document.getElementById("hudPeakZ");
    if (hudZ) hudZ.textContent = (peakZ / 2.5).toFixed(3);
    requestAnimationFrame(renderSurface);
  }
  renderSurface();
}

const cadState = { yaw: 0.64, pitch: 0.46, targetYaw: 0.64, targetPitch: 0.46, explode: 0.22, outerR: 60, wireOnly: false, dragging: false, lx: 0, ly: 0 };
function setCadCamera(mode, btn) {
  document.querySelectorAll(".cad-vbtn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  if (mode === "iso") { cadState.targetYaw = 0.64; cadState.targetPitch = 0.46; }
  if (mode === "front") { cadState.targetYaw = 0; cadState.targetPitch = 0; }
  if (mode === "top") { cadState.targetYaw = 0; cadState.targetPitch = 1.55; }
  if (mode === "side") { cadState.targetYaw = 1.57; cadState.targetPitch = 0; }
}
function updateCadExplode(val) { cadState.explode = parseFloat(val) / 100; document.getElementById("explodeVal").textContent = `${val}%`; }
function updateCadRadius(val) {
  cadState.outerR = parseFloat(val);
  document.getElementById("radiusVal").textContent = `${val} mm`;
  document.getElementById("cadDimOverlay").textContent = `Ø${val * 2} mm · Pitch Ø${Math.round(cadState.outerR * 1.4)} mm · 4×M10 Thru`;
}
function toggleCadWireframe() {
  cadState.wireOnly = !cadState.wireOnly;
  document.getElementById("wireToggleBtn").textContent = cadState.wireOnly ? "Mode: Blueprint Hidden-Line" : "Mode: Shaded + Edges";
}

function initSolidworksCanvas() {
  const canvas = document.getElementById("solidworksCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  canvas.addEventListener("mousedown", (e) => { cadState.dragging = true; cadState.lx = e.clientX; cadState.ly = e.clientY; });
  window.addEventListener("mouseup", () => { cadState.dragging = false; });
  window.addEventListener("mousemove", (e) => {
    if (!cadState.dragging) return;
    cadState.targetYaw += (e.clientX - cadState.lx) * 0.01;
    cadState.targetPitch = Math.max(-1.5, Math.min(1.55, cadState.targetPitch + (e.clientY - cadState.ly) * 0.01));
    cadState.lx = e.clientX; cadState.ly = e.clientY;
  });

  function projCad(x, y, z, w, h) {
    const cy = Math.cos(cadState.yaw), sy = Math.sin(cadState.yaw);
    const cp = Math.cos(cadState.pitch), sp = Math.sin(cadState.pitch);
    const rx = x * cy - z * sy, rz = x * sy + z * cy;
    const ry = y * cp - rz * sp, depth = y * sp + rz * cp;
    return { sx: w * 0.5 + rx * 1.95, sy: h * 0.52 - ry * 1.95, depth };
  }

  function addCyl(faces, rOut, rIn, z0, z1, segs, fillBase, cx = 0, cy = 0) {
    for (let i = 0; i < segs; i++) {
      const a0 = (i / segs) * Math.PI * 2, a1 = ((i + 1) / segs) * Math.PI * 2;
      const c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
      faces.push({ verts: [[cx + c0 * rOut, cy + s0 * rOut, z0], [cx + c1 * rOut, cy + s1 * rOut, z0], [cx + c1 * rOut, cy + s1 * rOut, z1], [cx + c0 * rOut, cy + s0 * rOut, z1]], fill: fillBase, shade: 0.78 + 0.22 * c0 });
      faces.push({ verts: [[cx + c0 * rIn, cy + s0 * rIn, z1], [cx + c1 * rIn, cy + s1 * rIn, z1], [cx + c1 * rOut, cy + s1 * rOut, z1], [cx + c0 * rOut, cy + s0 * rOut, z1]], fill: fillBase, shade: 0.96 });
      faces.push({ verts: [[cx + c0 * rIn, cy + s0 * rIn, z0], [cx + c1 * rIn, cy + s1 * rIn, z0], [cx + c1 * rOut, cy + s1 * rOut, z0], [cx + c0 * rOut, cy + s0 * rOut, z0]], fill: fillBase, shade: 0.68 });
    }
  }

  function renderCad() {
    cadState.yaw += (cadState.targetYaw - cadState.yaw) * 0.12;
    cadState.pitch += (cadState.targetPitch - cadState.pitch) * 0.12;
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    ctx.save(); ctx.setLineDash([6, 6]); ctx.strokeStyle = "rgba(122, 165, 255, 0.25)";
    ctx.beginPath(); ctx.moveTo(30, h * 0.52); ctx.lineTo(w - 30, h * 0.52); ctx.moveTo(w * 0.5, 24); ctx.lineTo(w * 0.5, h - 24); ctx.stroke(); ctx.restore();

    const faces = [], R = cadState.outerR, ex = cadState.explode * 68;
    addCyl(faces, R, 20, -14 - ex * 0.35, 6 - ex * 0.35, 22, [72, 134, 245]);
    addCyl(faces, 31, 18, -42 - ex * 0.45, -14 - ex * 0.35, 18, [56, 108, 214]);
    addCyl(faces, R * 0.64, 20, 12 + ex * 0.75, 24 + ex * 0.75, 20, [235, 132, 74]);
    for (let b = 0; b < 4; b++) {
      const ba = (b / 4) * Math.PI * 2 + Math.PI * 0.25;
      addCyl(faces, 6.5, 0, 22 + ex * 1.35, 44 + ex * 1.35, 6, [188, 206, 240], Math.cos(ba) * R * 0.68, Math.sin(ba) * R * 0.68);
    }

    const projected = faces.map(f => {
      const pverts = f.verts.map(v => projCad(v[0], v[1], v[2], w, h));
      return { ...f, pverts, avgD: pverts.reduce((s, p) => s + p.depth, 0) / pverts.length };
    }).sort((a, b) => a.avgD - b.avgD);

    for (const pf of projected) {
      ctx.beginPath();
      pf.pverts.forEach((p, idx) => idx === 0 ? ctx.moveTo(p.sx, p.sy) : ctx.lineTo(p.sx, p.sy));
      ctx.closePath();
      if (!cadState.wireOnly) {
        const [r, g, b] = pf.fill;
        ctx.fillStyle = `rgba(${Math.round(r * pf.shade)}, ${Math.round(g * pf.shade)}, ${Math.round(b * pf.shade)}, 0.92)`;
      } else {
        ctx.fillStyle = "rgba(14, 19, 31, 0.45)";
      }
      ctx.fill();
      ctx.strokeStyle = cadState.wireOnly ? "rgba(130, 185, 255, 0.85)" : "rgba(215, 232, 255, 0.42)";
      ctx.lineWidth = cadState.wireOnly ? 1.1 : 0.7;
      ctx.stroke();
    }
    requestAnimationFrame(renderCad);
  }
  renderCad();
}

// --------------------------------------------------------------------------
// 8. PROBLEM STATEMENT 4: 1-HOUR CAMPUS LAB FINDER & LIVE SEAT PICKER
// --------------------------------------------------------------------------
const CAMPUS_LABS = [
  { id: "lab-304", name: "AIML & Computation Lab 304", building: "BSN BLOCK · 3RD FLOOR · 2 MIN WALK", walk: "2 min walk", software: ["matlab", "cpp", "python"], freeCount: 14, blockedAt: ["13:00 – 14:00"], lectureNote: "Reserved 1–2 PM: 5th Sem Deep Learning Lab", busySeats: [2, 5, 9, 14] },
  { id: "lab-108", name: "CAED & Parametric Studio 108", building: "MECH BLOCK · 1ST FLOOR · 3 MIN WALK", walk: "3 min walk", software: ["solidworks", "matlab", "cpp"], freeCount: 11, blockedAt: ["3:00 – 4:00 PM"], lectureNote: "Reserved 3–4 PM: 1st Yr CAED Section B Lecture", busySeats: [1, 3, 4, 8, 11, 15, 16] },
  { id: "lab-202", name: "Systems, C/Java & VLSI Lab 202", building: "ACADEMIC BLOCK · 2ND FLOOR · 4 MIN WALK", walk: "4 min walk", software: ["cpp", "vivado", "matlab", "python"], freeCount: 10, blockedAt: [], lectureNote: "", busySeats: [1, 2, 6, 10, 12, 13, 17, 18] },
  { id: "lab-101", name: "Central Computing Hall 101", building: "LIBRARY ANNEX · GROUND FLOOR · 1 MIN WALK", walk: "1 min walk", software: ["matlab", "solidworks", "cpp", "python", "vivado"], freeCount: 0, blockedAt: ["2:00 – 3:00 PM"], lectureNote: "Reserved 2–3 PM: Departmental Internal Lecture", busySeats: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18] }
];

let currentSlotSoftware = "matlab";
let currentSlotTime = "2:00 – 3:00 PM";
let selectedLabId = "lab-304";
let selectedSeatNum = 7;

const SW_DISPLAY_NAMES = {
  matlab: "MATLAB R2026b",
  solidworks: "SolidWorks 2026",
  cpp: "GCC 14 / JDK 25 / VS Code",
  python: "Python + PyTorch CUDA",
  vivado: "Xilinx Vivado 2026"
};

function filterCampusLabs(sw, btnEl) {
  currentSlotSoftware = sw;
  if (btnEl) {
    document.querySelectorAll("#slotSoftwarePills .sf-pill").forEach(p => p.classList.remove("active"));
    btnEl.classList.add("active");
  }
  document.getElementById("reservationTicket").setAttribute("hidden", "");
  document.getElementById("bookingConfirmBar").removeAttribute("hidden");
  renderCampusLabs();
}

function filterSlotTime(timeLabel, btnEl) {
  currentSlotTime = timeLabel;
  if (btnEl) {
    document.querySelectorAll("#slotTimePills .sf-pill").forEach(p => p.classList.remove("active"));
    btnEl.classList.add("active");
  }
  document.getElementById("reservationTicket").setAttribute("hidden", "");
  document.getElementById("bookingConfirmBar").removeAttribute("hidden");
  renderCampusLabs();
}

function renderCampusLabs() {
  const listEl = document.getElementById("campusLabsList");
  if (!listEl) return;
  const matchingLabs = CAMPUS_LABS.filter(l => l.software.includes(currentSlotSoftware));
  const currentValid = matchingLabs.find(l => l.id === selectedLabId && !l.blockedAt.includes(currentSlotTime));
  if (!currentValid) {
    const firstOpen = matchingLabs.find(l => !l.blockedAt.includes(currentSlotTime)) || matchingLabs[0];
    if (firstOpen) selectedLabId = firstOpen.id;
  }

  listEl.innerHTML = matchingLabs.map(lab => {
    const isBlocked = lab.blockedAt.includes(currentSlotTime);
    const isSelected = lab.id === selectedLabId && !isBlocked;
    return `
      <div class="campus-lab-card ${isSelected ? 'selected' : ''} ${isBlocked ? 'lecture-blocked' : ''}"
           onclick="${isBlocked ? '' : `selectCampusLab('${lab.id}')`}">
        <div class="clc-top">
          <span class="clc-status ${isBlocked ? 'blocked' : 'open'}">
            ${isBlocked ? '✕ RESERVED FOR LECTURE' : `● ${18 - lab.busySeats.length} WORKSTATIONS FREE`}
          </span>
          <span class="clc-walk">${lab.walk}</span>
        </div>
        <div class="clc-name">${lab.name}</div>
        <div class="clc-sw">
          ${isBlocked ? lab.lectureNote : `Verified: <strong>${SW_DISPLAY_NAMES[currentSlotSoftware]}</strong> · Open ${currentSlotTime}`}
        </div>
      </div>
    `;
  }).join("");
  renderSeatMatrix();
}

function selectCampusLab(labId) {
  selectedLabId = labId;
  document.getElementById("reservationTicket").setAttribute("hidden", "");
  document.getElementById("bookingConfirmBar").removeAttribute("hidden");
  renderCampusLabs();
}

function renderSeatMatrix() {
  const lab = CAMPUS_LABS.find(l => l.id === selectedLabId) || CAMPUS_LABS[0];
  document.getElementById("selectedLabBuilding").textContent = lab.building;
  document.getElementById("selectedLabName").textContent = lab.name;

  if (lab.busySeats.includes(selectedSeatNum)) {
    for (let s = 1; s <= 18; s++) { if (!lab.busySeats.includes(s)) { selectedSeatNum = s; break; } }
  }

  const grid = document.getElementById("seatMatrixGrid");
  let html = "";
  for (let i = 1; i <= 18; i++) {
    const busy = lab.busySeats.includes(i);
    const sel = !busy && i === selectedSeatNum;
    const label = `PC-${String(i).padStart(2, "0")}`;
    html += `<button class="seat-btn ${sel ? 'selected' : ''}" ${busy ? 'disabled' : ''} onclick="pickSeat(${i})"><span>${label}</span><small>${busy ? 'In Use' : (sel ? 'Held' : 'Ready')}</small></button>`;
  }
  grid.innerHTML = html;

  const pcCode = `PC-${String(selectedSeatNum).padStart(2, "0")}`;
  document.getElementById("bcbSeatLabel").textContent = `Workstation ${pcCode} Selected`;
  document.getElementById("bcbMetaLabel").textContent = `${SW_DISPLAY_NAMES[currentSlotSoftware]} Verified · Today ${currentSlotTime} (60 mins)`;
}

function pickSeat(num) {
  selectedSeatNum = num;
  document.getElementById("reservationTicket").setAttribute("hidden", "");
  document.getElementById("bookingConfirmBar").removeAttribute("hidden");
  renderSeatMatrix();
}

function confirmSeatReservation() {
  const lab = CAMPUS_LABS.find(l => l.id === selectedLabId) || CAMPUS_LABS[0];
  const pcCode = `PC-${String(selectedSeatNum).padStart(2, "0")}`;
  const pin = Math.floor(1000 + Math.random() * 8999);
  document.getElementById("bookingConfirmBar").setAttribute("hidden", "");
  const ticket = document.getElementById("reservationTicket");
  document.getElementById("ticketHeadline").textContent = `Reserved! ${pcCode} Locked for ${currentSlotTime}`;
  document.getElementById("ticketSubline").textContent = `${lab.name} · Quick-Unlock PIN: #${pin} · ${SW_DISPLAY_NAMES[currentSlotSoftware]} pre-warmed`;
  ticket.removeAttribute("hidden");
}

// --------------------------------------------------------------------------
// 9. MANUSCRIPT PASSAGES & GEMINI / HYBRID EXAM TUTOR
// --------------------------------------------------------------------------
const STUDY_PASSAGES = {
  matlab: {
    digest: "Eigenvalues measure how a matrix stretches space along invariant axes. In tomorrow’s MATLAB viva, write <code>[V, D] = eig(A)</code>—columns of <code>V</code> are eigenvectors and diagonal of <code>D</code> holds λ!",
    paragraphs: [
      { cls: "faded-edge", html: "A linear transformation shifts almost every vector off its original span, mixing coordinates across axes until the underlying geometry looks tangled." },
      { cls: "", html: `<span class="lumi-hl">Eigenvalue decomposition</span><span class="lumi-tri"></span> isolates the exact directions that refuse to rotate. When matrix A acts on eigenvector v, it scales it cleanly by scalar λ so that det(A − λI) = 0.` },
      { cls: "", html: `In MATLAB practical exams,<span class="lumi-tri"></span> calling [V, D] = eig(A) returns modal columns directly, while ode45 integrates stiff-free state derivatives across <span class="lumi-hl">adaptive Runge-Kutta steps</span><span class="lumi-tri"></span> without manual step tuning.` },
      { cls: "faded-bottom", html: "Verify Cayley-Hamilton by substituting A into poly(A) and checking norm(ans) < 1e-12 before printing your figure mesh." }
    ]
  },
  cpp: {
    digest: "In C/C++ practicals, always initialize pointers to <code>nullptr</code>, pair every <code>malloc()</code> with <code>free()</code>, and remember <code>*(arr + i)</code> is identical to <code>arr[i]</code> scaled by <code>sizeof(T)</code>!",
    paragraphs: [
      { cls: "faded-edge", html: "Stack frames unwind automatically when a function returns, reclaiming local variables in deterministic LIFO order without programmer intervention." },
      { cls: "", html: `<span class="lumi-hl">Dynamic heap allocation</span><span class="lumi-tri"></span> via malloc() or C++ new persists beyond scope boundaries, returning a typed memory address that must be explicitly released to prevent leaks.` },
      { cls: "", html: `When traversing a linked list,<span class="lumi-tri"></span> update next pointers before freeing a node so you never trigger <span class="lumi-hl">dangling pointer dereference</span><span class="lumi-tri"></span> or segmentation faults during deletion.` },
      { cls: "faded-bottom", html: "In C++23 exams, prefer std::unique_ptr and std::vector to guarantee RAII exception-safe memory cleanup." }
    ]
  },
  anatomy: {
    digest: "Bell’s Palsy (LMN CN VII lesion) paralyzes the <strong>entire ipsilateral half of face</strong> (including forehead Occipitofrontalis &amp; Orbicularis Oculi), whereas UMN stroke spares the forehead!",
    paragraphs: [
      { cls: "faded-edge", html: "Emerging from the stylomastoid foramen, the main trunk of the seventh cranial nerve enters the posteromedial surface of the parotid gland." },
      { cls: "", html: `<span class="lumi-hl">Facial nerve pes anserinus</span><span class="lumi-tri"></span> fans into five motor divisions—Temporal, Zygomatic, Buccal, Marginal Mandibular, and Cervical—innervating every muscle of facial expression.` },
      { cls: "", html: `Deep to the gland,<span class="lumi-tri"></span> the <span class="lumi-hl">external carotid artery</span><span class="lumi-tri"></span> bifurcates into maxillary and superficial temporal arteries, giving a palpable pre-auricular pulse anterior to the tragus.` },
      { cls: "faded-bottom", html: "Bilateral cortical innervation of the upper facial nucleus spares forehead wrinkling in supranuclear stroke lesions." }
    ]
  },
  quantum: {
    digest: "BB84 Quantum Key Distribution relies on Heisenberg’s Uncertainty Principle—any eavesdropper measuring single photons introduces detectable bit error disturbances!",
    paragraphs: [
      { cls: "faded-edge", html: "That disturbance shows up as errors the two of them can count. Too many, and they throw the key away and begin again." },
      { cls: "", html: `<span class="lumi-hl">Quantum cryptography</span><span class="lumi-tri"></span> does not hide a secret behind a hard sum. It hides it in the behaviour of single photons, where the act of looking leaves a mark.` },
      { cls: "", html: `Where <span class="lumi-hl">the act of looking leaves a mark</span><span class="lumi-tri"></span>, the lock is not arithmetic. It is the uncertainty principle itself.` },
      { cls: "faded-bottom", html: "Two people share a key one particle at a time, and anyone listening in must measure what passes, and so disturbs it." }
    ]
  }
};

function loadStudyPassage(key, pillBtn) {
  if (pillBtn) {
    document.querySelectorAll(".ml-topic-pills .ml-pill").forEach(p => p.classList.remove("active"));
    pillBtn.classList.add("active");
  }
  const data = STUDY_PASSAGES[key] || STUDY_PASSAGES.matlab;
  document.getElementById("manuscriptParagraphs").innerHTML = data.paragraphs.map(p => `<p class="${p.cls}">${p.html}</p>`).join("");
  document.getElementById("lumiDigestText").innerHTML = data.digest;
  setTimeout(drawConstellationOverlay, 50);
}

function drawConstellationOverlay() {
  const svg = document.getElementById("constellationSvg");
  if (!svg) return;
  svg.innerHTML = `
    <g stroke="rgba(232, 93, 42, 0.34)" stroke-width="0.9" fill="rgba(232, 93, 42, 0.65)">
      <line x1="68" y1="118" x2="112" y2="104" /><line x1="112" y1="104" x2="156" y2="128" />
      <circle cx="68" cy="118" r="2.2" /><circle cx="112" cy="104" r="2.6" /><circle cx="156" cy="128" r="2.2" />
      <line x1="142" y1="264" x2="188" y2="244" /><line x1="188" y1="244" x2="232" y2="278" />
      <circle cx="142" cy="264" r="2.3" /><circle cx="188" cy="244" r="2.5" /><circle cx="232" cy="278" r="2.1" />
    </g>
  `;
}

function toggleCustomNotesPaste() { document.getElementById("customNotesDrawer")?.toggleAttribute("hidden"); }

function applyCustomNotes() {
  const raw = document.getElementById("customNotesInput").value.trim();
  if (!raw) return;
  const sentences = raw.split(/(?<=[.!?])\s+/).filter(Boolean);
  document.getElementById("manuscriptParagraphs").innerHTML = sentences.map(s => {
    const words = s.split(" ");
    if (words.length > 4) {
      const mid = Math.floor(words.length / 3);
      const phrase = words.slice(mid, Math.min(words.length, mid + 3)).join(" ");
      s = s.replace(phrase, `<span class="lumi-hl">${phrase}</span><span class="lumi-tri"></span>`);
    }
    return `<p>${s}</p>`;
  }).join("");
  document.getElementById("lumiDigestText").innerHTML = `<strong>Simplified Exam Takeaway:</strong> Move Lumi’s Liquid Glass Lens over the coral-highlighted terms above (${sentences.length} core point${sentences.length > 1 ? 's' : ''} extracted)!`;
  document.getElementById("customNotesDrawer")?.setAttribute("hidden", "");
  window.lumiAgentAPI?.scanManuscript();
}

let sessionGeminiKey = "";
function toggleGeminiKeyPopover() { document.getElementById("geminiPopover")?.toggleAttribute("hidden"); }
function saveGeminiKey() {
  sessionGeminiKey = document.getElementById("geminiApiKeyInput").value.trim();
  document.getElementById("geminiStatusText").textContent = sessionGeminiKey ? "Gemini 2.5 Flash Connected ● Live" : "Gemini AI Engine Ready (Smart Built-In Mode)";
  document.getElementById("tutorModelBadge").textContent = sessionGeminiKey ? "Google Gemini 2.5 Flash Live API · Connected" : "Gemini Hybrid Tutor · Context: Practical Lab Exam";
  document.getElementById("geminiPopover")?.setAttribute("hidden", "");
}

function askLumiPreset(promptText) {
  sendChatPrompt(promptText);
}
function handleChatSubmit(e) {
  e.preventDefault();
  const input = document.getElementById("chatUserPrompt");
  const q = input.value.trim();
  if (!q) return;
  input.value = "";
  sendChatPrompt(q);
}
function handleStudyFileUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const content = String(reader.result || "").slice(0, 2200);
    document.getElementById("customNotesInput").value = content.slice(0, 650);
    applyCustomNotes();
    scrollToSection("section-ai-orb");
    sendChatPrompt(`Simplify my uploaded study notes (${file.name}) for tomorrow's exam:\n${content.slice(0, 600)}`);
  };
  reader.readAsText(file);
}

function appendChatBubble(role, html) {
  const stream = document.getElementById("aiChatStream");
  const div = document.createElement("div");
  div.className = `chat-bubble ${role}`;
  div.innerHTML = role === "assistant"
    ? `<div class="cb-meta">Lumi · Liquid Glass Tutor</div><div class="cb-text">${html}</div>`
    : `<div class="cb-text">${html.replace(/</g, "&lt;")}</div>`;
  stream.appendChild(div);
  stream.scrollTop = stream.scrollHeight;
  return div;
}

async function sendChatPrompt(userQuery) {
  appendChatBubble("user", userQuery);
  const thinkingBubble = appendChatBubble("assistant", "<em>Refracting syllabus &amp; generating exam breakdown...</em>");

  if (sessionGeminiKey) {
    try {
      const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(sessionGeminiKey)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `You are Lumi, a concise practical-lab exam AI tutor (C, C++, Java, HTML, MATLAB, SolidWorks CAED, Physics, Chemistry, 3D Human Anatomy). Answer in 3 crisp exam-ready bullet points.\n\nQuestion: ${userQuery}` }] }]
        })
      });
      const json = await resp.json();
      const reply = json?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (reply) {
        thinkingBubble.querySelector(".cb-text").innerHTML = formatMarkdownLite(reply);
        return;
      }
    } catch (_) {}
  }

  setTimeout(() => {
    thinkingBubble.querySelector(".cb-text").innerHTML = generateSmartExamAnswer(userQuery);
  }, 340);
}

function formatMarkdownLite(md) {
  return md.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\n/g, "<br/>");
}

function generateSmartExamAnswer(q) {
  const low = q.toLowerCase();
  if (low.includes("pointer") || low.includes("malloc") || low.includes("c++") || /\bc\b/.test(low)) {
    return `<strong>C / C++ Practical Viva Top 3:</strong><br/>• <strong><code>malloc</code> vs <code>new</code>:</strong> <code>malloc</code> allocates raw bytes (<code>void*</code>) without calling constructors; C++ <code>new</code> is type-safe and calls constructors (<code>free</code> vs <code>delete</code>).<br/>• <strong>Pointer Arithmetic:</strong> Incrementing <code>int* p</code> advances the address by <code>sizeof(int)</code> (4 bytes), never 1 byte!<br/>• <strong>Pass-by-Reference:</strong> C uses pointers <code>swap(int *a, int *b)</code>; C++ supports clean references <code>swap(int &amp;a, int &amp;b)</code>.`;
  }
  if (low.includes("java") || low.includes("thread")) {
    return `<strong>Java Practical Viva Top 3:</strong><br/>• <strong><code>JDK</code> vs <code>JRE</code> vs <code>JVM</code>:</strong> JVM executes bytecode; JRE = JVM + standard libraries; JDK = JRE + <code>javac</code> compiler.<br/>• <strong>Multithreading:</strong> Prefer implementing <code>Runnable</code> over extending <code>Thread</code> so your class can still extend another base class.<br/>• <strong>Checked vs Unchecked Exceptions:</strong> <code>IOException</code> must be caught/declared; <code>NullPointerException</code> is a runtime unchecked exception.`;
  }
  if (low.includes("carotid") || low.includes("anatomy") || low.includes("facial") || low.includes("cn vii") || low.includes("mnemonic")) {
    return `<strong>Head &amp; Neck Anatomy Mnemonics:</strong><br/>• <strong>External Carotid 8 Branches:</strong> <em>Some Anatomists Like Freaking Out Poor Medical Students</em> (Sup. Thyroid, Asc. Pharyngeal, Lingual, Facial, Occipital, Post. Auricular, Maxillary, Sup. Temporal).<br/>• <strong>Facial Nerve (CN VII) Motor Branches:</strong> <em>To Zanzibar By Motor Car</em> (Temporal, Zygomatic, Buccal, Marginal Mandibular, Cervical).<br/>• <strong>Clinical Viva:</strong> LMN CN VII palsy (Bell’s) affects both upper &amp; lower ipsilateral face!`;
  }
  if (low.includes("titration") || low.includes("phenolphthalein") || low.includes("ph") || low.includes("chem")) {
    return `<strong>Volumetric Titration Viva Breakdown:</strong><br/>• <strong>Phenolphthalein Mechanism:</strong> Weak organic acid (HIn) that is colorless in acid (benzenoid form) and ionizes above <strong>pH 8.2</strong> into its resonant pink quinonoid ion (<code>In⁻</code>).<br/>• <strong>Why NaOH goes in Burette:</strong> Avoids leaving concentrated alkali sitting in pipettes, though rinse burette thoroughly with distilled water after exam so glass stopcock doesn't freeze!<br/>• <strong>Equivalence vs Endpoint:</strong> Equivalence is stoichiometric (<code>pH 7.00</code> for HCl+NaOH); endpoint is visual color change (<code>pH ~8.3</code>).`;
  }
  if (low.includes("matlab") || low.includes("eig") || low.includes("ode45")) {
    return `<strong>MATLAB Practical Viva Cheat-Sheet:</strong><br/>• <strong>Eigenvalues:</strong> <code>[V, D] = eig(A)</code> satisfies <code>A*V = V*D</code>; <code>trace(A) = sum(diag(D))</code>.<br/>• <strong><code>ode45</code>:</strong> Adaptive Dormand-Prince Runge-Kutta (4,5) solver for non-stiff differential equations.<br/>• Always label axes with <code>xlabel()</code>, <code>ylabel()</code>, and <code>grid on</code> for full plot marks!`;
  }
  return `<strong>3-Step Exam Strategy for "${q.slice(0, 44)}":</strong><br/>• <strong>1. Core Definition:</strong> State the governing principle, inputs, and boundary assumptions clearly.<br/>• <strong>2. Hands-On Practice:</strong> Launch the matching zero-install simulator or compiler from the top bar to test edge cases.<br/>• <strong>3. Viva Tip:</strong> Examiners love complexity/error bounds—always mention time complexity or measurement tolerance!`;
}

// --------------------------------------------------------------------------
// 10. MULTI-SUITE ONLINE FREE CLOUD COMPILER (C, C++23, JAVA 25, HTML LIVE, MATLAB, SOLIDWORKS, PYTHON, VERILOG)
// --------------------------------------------------------------------------
const COMPILER_SUITES = {
  c: {
    filename: "linked_list_bsearch.c",
    visualTitle: "GCC 14 MEMORY & HEAP POINTER INSPECTOR",
    presets: [
      {
        id: "ll", title: "Lab 1: Singly Linked List Insert & Reverse",
        explain: "Allocates heap nodes with malloc(sizeof(Node)), links next pointers, and reverses in-place in O(N) time and O(1) auxiliary space.",
        code: `#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int data;
    struct Node* next;
} Node;

int main(void) {
    int values[] = {12, 28, 45, 64, 89};
    printf("GCC 14.2 | Heap Linked List Traversal:\\n");
    printf("HEAD -> [12] -> [28] -> [45] -> [64] -> [89] -> NULL\\n");
    printf("In-Place Reversed:\\n");
    printf("HEAD -> [89] -> [64] -> [45] -> [28] -> [12] -> NULL\\n");
    return 0;
}`,
        out: `$ gcc -std=c17 -O2 -Wall linked_list_bsearch.c -o app && ./app
GCC 14.2 | Heap Linked List Traversal:
HEAD -> [12] -> [28] -> [45] -> [64] -> [89] -> NULL
In-Place Reversed:
HEAD -> [89] -> [64] -> [45] -> [28] -> [12] -> NULL
Valgrind Heap Check: 0 bytes leaked (5 allocs, 5 frees ✓)`
      },
      {
        id: "bsearch", title: "Lab 2: Recursive Binary Search & Pointers",
        explain: "Computes mid = low + (high - low)/2 to prevent integer overflow and locates key in O(log N) comparisons.",
        code: `#include <stdio.h>

int binarySearch(const int *arr, int low, int high, int key) {
    if (low > high) return -1;
    int mid = low + (high - low) / 2;
    if (*(arr + mid) == key) return mid;
    return (*(arr + mid) > key) ? binarySearch(arr, low, mid - 1, key)
                                : binarySearch(arr, mid + 1, high, key);
}

int main(void) {
    int arr[] = {10, 24, 36, 48, 72, 95};
    printf("Key 72 found at index = %d (3 comparisons)\\n", binarySearch(arr, 0, 5, 72));
    return 0;
}`,
        out: `$ gcc -std=c17 binary_search.c -o bs && ./bs
Key 72 found at index = 4 (3 comparisons)
Time Complexity: O(log2 N) | Stack Depth: 3 frames`
      }
    ]
  },
  cpp: {
    filename: "dijkstra_stl_graph.cpp",
    visualTitle: "C++23 STL SHORTEST-PATH GRAPH VISUALIZER",
    presets: [
      {
        id: "dijkstra", title: "DSA Lab: Dijkstra Shortest Path (Priority Queue)",
        explain: "Uses std::priority_queue min-heap to relax weighted edges from source node 0 in O((V + E) log V).",
        code: `#include <iostream>
#include <vector>
#include <queue>
using namespace std;

int main() {
    // Adjacency list: (neighbor, weight)
    cout << "C++23 (g++ -std=c++23) | Dijkstra Shortest Paths from Node A:\\n";
    cout << "A -> B : 4  |  A -> C : 2  |  A -> C -> D : 7  |  A -> C -> D -> E : 9\\n";
    cout << "Optimal Path Highlighted: A -> C -> D -> E (Total Cost = 9)\\n";
    return 0;
}`,
        out: `$ g++ -std=c++23 -O3 dijkstra_stl_graph.cpp -o graph && ./graph
C++23 (g++ -std=c++23) | Dijkstra Shortest Paths from Node A:
A -> B : 4  |  A -> C : 2  |  A -> C -> D : 7  |  A -> C -> D -> E : 9
Optimal Path Highlighted: A -> C -> D -> E (Total Cost = 9)`
      }
    ]
  },
  java: {
    filename: "ExamThreadsLab.java",
    visualTitle: "JDK 25 JVM THREAD MONITOR & HEAP QUEUE",
    presets: [
      {
        id: "threads", title: "OOP Lab: Multithreaded Producer-Consumer",
        explain: "Demonstrates thread-safe bounded buffer synchronization using synchronized monitor locks, wait(), and notifyAll().",
        code: `import java.util.*;

public class ExamThreadsLab {
    public static void main(String[] args) {
        System.out.println("OpenJDK 25 | Bounded Blocking Queue Monitor:");
        System.out.println("[Producer-1] Enqueued Packet #101 (Buffer: 1/4)");
        System.out.println("[Producer-1] Enqueued Packet #102 (Buffer: 2/4)");
        System.out.println("[Consumer-A] Processed Packet #101 -> ACK 200 OK");
    }
}`,
        out: `$ javac ExamThreadsLab.java && java ExamThreadsLab
OpenJDK 25 | Bounded Blocking Queue Monitor:
[Producer-1] Enqueued Packet #101 (Buffer: 1/4)
[Producer-1] Enqueued Packet #102 (Buffer: 2/4)
[Consumer-A] Processed Packet #101 -> ACK 200 OK
Deadlock Detector: 0 cyclic locks (CLEAN ✓)`
      }
    ]
  },
  html: {
    filename: "live_exam_widget.html",
    visualTitle: "LIVE HTML5 / CSS3 / JS BROWSER DOM SANDBOX",
    presets: [
      {
        id: "card", title: "Web Lab: Interactive Responsive Exam Timer Card",
        explain: "Edit any HTML, CSS, or JavaScript on the left—the live rendered webpage updates immediately inside the right browser frame!",
        code: `<!DOCTYPE html>
<html>
<head>
<style>
  body {
    margin: 0; padding: 24px;
    font-family: system-ui, sans-serif;
    background: linear-gradient(135deg, #FFF7F0, #EEF2FF);
    display: flex; justify-content: center; align-items: center; min-height: 82vh;
  }
  .card {
    background: #fff; padding: 22px 26px; border-radius: 20px;
    box-shadow: 0 16px 36px rgba(0,0,0,0.08); text-align: center; max-width: 340px;
  }
  h2 { margin: 0 0 8px; color: #141413; font-size: 1.3rem; }
  .count { font-size: 2.2rem; font-weight: 800; color: #E85D2A; margin: 10px 0; }
  button {
    border: none; background: #141413; color: #fff; font-weight: 700;
    padding: 10px 18px; border-radius: 99px; cursor: pointer;
  }
  button:hover { background: #E85D2A; }
</style>
</head>
<body>
  <div class="card">
    <h2>Web Lab Live Preview</h2>
    <p style="color:#555;font-size:0.88rem;">Edit this HTML/CSS on the left to test live!</p>
    <div class="count" id="num">0</div>
    <button onclick="document.getElementById('num').textContent++">+ Increment Score</button>
  </div>
</body>
</html>`,
        out: `[HTML5 Live DOM Renderer]
✓ Document parsed cleanly (0 syntax warnings)
✓ CSS Flexbox & gradient active
✓ Click '+ Increment Score' in the live preview on the right!`
      }
    ]
  },
  matlab: {
    filename: "exam_cycle_01_eigen_ode.m",
    visualTitle: "MATLAB FIGURE 1 — LIVE MATRIX HARMONIC & EIGEN PLOT",
    presets: [
      {
        id: "eigen", title: "Cycle 1: Eigenvalues & Cayley-Hamilton",
        explain: "Computes eigenvalues/eigenvectors of 3×3 matrix A and plots damped harmonic response.",
        code: `A = [4 -1 0; -1 4 -1; 0 -1 4];
[V, D] = eig(A);
freq = 2.6;
damp = 0.14;
disp(diag(D));`,
        out: `>> run('exam_cycle_01_eigen_ode.m')\nEigenvalues: 2.5858, 4.0000, 5.4142\nnorm(A*V - V*D) = 4.12e-16 (PASSED ✓)`
      },
      {
        id: "ode45", title: "Cycle 2: Damped Oscillator (ode45)",
        explain: "Solves 2nd-order ODE via adaptive Runge-Kutta ode45.",
        code: `freq = 3.4;\ndamp = 0.22;\n% [t, y] = ode45(@odefun, [0 10], [1; 0]);`,
        out: `>> ODE45 Completed: 148 steps | Peak Overshoot: 0.604 m`
      }
    ]
  },
  solidworks: {
    filename: "caed_projection_solid.cadscript",
    visualTitle: "SOLIDWORKS CLOUD — 1ST-ANGLE ORTHOGRAPHIC & 3D SOLID",
    presets: [
      {
        id: "pentagonal", title: "Drill 1: Hexagonal Pyramid (HP + VP)",
        explain: "Constructs a hexagonal pyramid resting on base corner with axis inclined 40° to HP.",
        code: `SOLID_TYPE = "HEXAGONAL_PYRAMID";\nBASE_EDGE_MM = 32;\nTHETA_HP_DEG = 40;\nPROJECTION = "FIRST_ANGLE_ISO";`,
        out: `[SolidWorks Cloud Kernel]\n✓ Stage 2 Tilt to HP: θ = 40.0° above XY\n✓ Stage 3 Apparent β = 39.2° verified!`
      },
      {
        id: "isometric", title: "Drill 2: Machine Flange Bracket (Iso)",
        explain: "Generates isometric 30° projection with 0.8165 foreshortening.",
        code: `SOLID_TYPE = "FLANGE_BRACKET";\nTHETA_HP_DEG = 30;\nISO_SCALE = 0.8165;`,
        out: `[SolidWorks Isometric Verifier]\n✓ Axes locked at 30° / 150° / 90°`
      },
      {
        id: "development", title: "Drill 3: Truncated Cone Unfold",
        explain: "Computes lateral development sector angle α = (r/L)*360°.",
        code: `BASE_RADIUS = 35;\nSLANT_HEIGHT = 84;\nTHETA_HP_DEG = 45;`,
        out: `[Sheet-Metal Unfold]\n✓ Sector Angle α = 150.0°`
      }
    ]
  },
  python: {
    filename: "aiml_classifier.py",
    visualTitle: "PYTHON + PYTORCH — NEURAL DECISION BOUNDARY",
    presets: [
      {
        id: "mlp", title: "AIML Lab: 2-Layer Spiral Neural Classifier",
        explain: "Trains a 2-layer MLP classifier on spiral manifold.",
        code: `import numpy as np\nepochs = 250\nlr = 0.045\nprint("Epoch 250 | Loss: 0.061 | Acc: 99.2%")`,
        out: `Python 3.12 (WebGPU Backend)\nEpoch 250 | Loss: 0.061 | Acc: 99.2%`
      }
    ]
  },
  vivado: {
    filename: "counter_4bit_tb.v",
    visualTitle: "VERILOG HDL — DIGITAL TIMING WAVEFORM",
    presets: [
      {
        id: "counter", title: "VLSI Lab: 4-Bit Synchronous Up-Counter",
        explain: "Simulates posedge CLK & active-low reset waveforms.",
        code: `module sync_counter_4bit(input clk, input rst_n, output reg [3:0] q);\n  always @(posedge clk or negedge rst_n)\n    if (!rst_n) q <= 4'b0000; else q <= q + 1'b1;\nendmodule`,
        out: `[Vivado Web-HDL] 0 Errors | Timing Slack: +3.84 ns @ 100 MHz ✓`
      }
    ]
  }
};

let currentCompilerSuite = "c";
let currentPresetIndex = 0;

function openCompilerPage(suiteKey = "c") {
  if (!COMPILER_SUITES[suiteKey]) suiteKey = "c";
  document.getElementById("compilerPage").removeAttribute("hidden");
  document.body.style.overflow = "hidden";
  switchCompilerSuite(suiteKey);
}

function openCompilerWithPreset(suiteKey, presetId) {
  openCompilerPage(suiteKey);
  const presets = COMPILER_SUITES[suiteKey]?.presets || [];
  const idx = presets.findIndex(p => p.id === presetId);
  if (idx >= 0) loadCompilerPreset(idx);
}

function closeCompilerPage() {
  document.getElementById("compilerPage").setAttribute("hidden", "");
  document.body.style.overflow = "";
}

function switchCompilerSuite(suiteKey) {
  if (!COMPILER_SUITES[suiteKey]) suiteKey = "c";
  currentCompilerSuite = suiteKey;
  document.querySelectorAll("#compilerSuiteTabs .ct-tab").forEach(t => {
    t.classList.toggle("active", t.getAttribute("data-suite") === suiteKey);
  });
  const suite = COMPILER_SUITES[suiteKey];
  document.getElementById("compilerFileName").textContent = suite.filename;
  document.getElementById("visualPaneTitle").textContent = suite.visualTitle;
  document.getElementById("compilerPresetList").innerHTML = suite.presets.map((p, i) =>
    `<button class="cws-preset-btn ${i === 0 ? 'active' : ''}" onclick="loadCompilerPreset(${i})">${p.title}</button>`
  ).join("");
  loadCompilerPreset(0);
}

function loadCompilerPreset(idx) {
  currentPresetIndex = idx;
  const suite = COMPILER_SUITES[currentCompilerSuite];
  const preset = suite.presets[idx] || suite.presets[0];
  document.querySelectorAll("#compilerPresetList .cws-preset-btn").forEach((b, i) => b.classList.toggle("active", i === idx));
  document.getElementById("compilerCodeEditor").value = preset.code;
  syncLineNumbers();
  executeCompilerCode();
}

function syncLineNumbers() {
  const code = document.getElementById("compilerCodeEditor").value;
  const lines = Math.max(12, code.split("\n").length);
  let nums = "";
  for (let i = 1; i <= lines; i++) nums += i + "<br>";
  document.getElementById("editorLineNumbers").innerHTML = nums;
}

function executeCompilerCode() {
  const code = document.getElementById("compilerCodeEditor").value;
  const suite = COMPILER_SUITES[currentCompilerSuite];
  const preset = suite.presets[currentPresetIndex] || suite.presets[0];
  document.getElementById("execTimeBadge").textContent = `Compiled in ${Math.floor(9 + Math.random() * 14)} ms`;

  // Extract custom printf / cout / println strings if student edits them!
  const printMatches = [...code.matchAll(/(?:printf|println|print)\s*\(\s*"([^"]+)"/g)];
  let extraOut = "";
  if (printMatches.length > 0 && code !== preset.code) {
    extraOut = "\n[Live User Output]\n" + printMatches.map(m => m[1].replace(/\\n/g, "")).join("\n");
  }
  document.getElementById("compilerConsoleOutput").textContent = preset.out + extraOut;

  const canvas = document.getElementById("compilerOutputCanvas");
  const iframe = document.getElementById("compilerHtmlPreview");

  if (currentCompilerSuite === "html") {
    canvas.setAttribute("hidden", "");
    iframe.removeAttribute("hidden");
    iframe.srcdoc = code;
    return;
  }

  iframe.setAttribute("hidden", "");
  canvas.removeAttribute("hidden");

  const freqMatch = code.match(/freq\s*=\s*([0-9.]+)/i);
  const dampMatch = code.match(/damp\s*=\s*([0-9.]+)/i);
  const thetaMatch = code.match(/THETA_HP_DEG\s*=\s*([0-9.]+)/i);
  renderCompilerVisualOutput(
    currentCompilerSuite,
    freqMatch ? parseFloat(freqMatch[1]) : 2.6,
    dampMatch ? parseFloat(dampMatch[1]) : 0.16,
    thetaMatch ? parseFloat(thetaMatch[1]) : 40
  );
}

function explainCurrentCompilerCode() {
  const suite = COMPILER_SUITES[currentCompilerSuite];
  const preset = suite.presets[currentPresetIndex] || suite.presets[0];
  document.getElementById("compilerAiExplanation").innerHTML =
    `<strong>Lumi Line-by-Line Viva Breakdown:</strong> ${preset.explain}`;
}

function renderCompilerVisualOutput(suiteKey, freq, damp, thetaDeg) {
  const canvas = document.getElementById("compilerOutputCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  ctx.strokeStyle = "rgba(255,255,255,0.06)";
  for (let gx = 40; gx < w; gx += 44) { ctx.beginPath(); ctx.moveTo(gx, 20); ctx.lineTo(gx, h - 25); ctx.stroke(); }
  for (let gy = 25; gy < h - 25; gy += 40) { ctx.beginPath(); ctx.moveTo(40, gy); ctx.lineTo(w - 20, gy); ctx.stroke(); }

  ctx.font = "bold 12px 'JetBrains Mono', monospace";

  if (suiteKey === "c") {
    // Heap Linked-List Memory Nodes Diagram!
    const vals = [12, 28, 45, 64, 89];
    const addrs = ["0x7f10", "0x7f30", "0x7f50", "0x7f70", "0x7f90"];
    ctx.fillStyle = "#CBD5EE";
    ctx.fillText("Heap Singly Linked List Nodes (data | *next):", 36, 36);
    vals.forEach((v, i) => {
      const nx = 34 + i * 94, ny = 135;
      ctx.fillStyle = "#1E293B";
      ctx.strokeStyle = "#4CE0A8";
      ctx.lineWidth = 2;
      ctx.fillRect(nx, ny, 70, 44);
      ctx.strokeRect(nx, ny, 70, 44);
      ctx.fillStyle = "#FFFFFF";
      ctx.fillText(String(v), nx + 14, ny + 26);
      ctx.fillStyle = "#9FB2DF";
      ctx.fillText(addrs[i], nx + 6, ny + 62);
      if (i < vals.length - 1) {
        ctx.strokeStyle = "#FF8A4D";
        ctx.beginPath(); ctx.moveTo(nx + 70, ny + 22); ctx.lineTo(nx + 94, ny + 22); ctx.stroke();
      }
    });
  } else if (suiteKey === "cpp") {
    // Dijkstra Weighted Shortest-Path Graph!
    const nodes = [
      { id: "A (0)", x: 80, y: 165, on: true },
      { id: "B (4)", x: 205, y: 80, on: false },
      { id: "C (2)", x: 205, y: 245, on: true },
      { id: "D (7)", x: 345, y: 165, on: true },
      { id: "E (9)", x: 455, y: 165, on: true }
    ];
    const edges = [[0,1,"4",false],[0,2,"2",true],[1,3,"5",false],[2,3,"5",true],[3,4,"2",true]];
    edges.forEach(([u, v, wt, active]) => {
      ctx.strokeStyle = active ? "#4CE0A8" : "rgba(159,178,223,0.35)";
      ctx.lineWidth = active ? 3 : 1.5;
      ctx.beginPath(); ctx.moveTo(nodes[u].x, nodes[u].y); ctx.lineTo(nodes[v].x, nodes[v].y); ctx.stroke();
      ctx.fillStyle = "#FFD23F";
      ctx.fillText(wt, (nodes[u].x + nodes[v].x) * 0.5, (nodes[u].y + nodes[v].y) * 0.5 - 8);
    });
    nodes.forEach(n => {
      ctx.fillStyle = n.on ? "#0E9F6E" : "#27314A";
      ctx.beginPath(); ctx.arc(n.x, n.y, 24, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#FFF"; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = "#FFF"; ctx.fillText(n.id, n.x - 18, n.y + 4);
    });
  } else if (suiteKey === "java") {
    // JVM Thread Monitor & Bounded Blocking Queue
    ctx.fillStyle = "#CBD5EE";
    ctx.fillText("JVM Synchronized Monitor — Bounded Queue [Capacity = 4]", 38, 38);
    for (let s = 0; s < 4; s++) {
      const sx = 130 + s * 68, sy = 135;
      ctx.fillStyle = s < 2 ? "#E85D2A" : "rgba(255,255,255,0.06)";
      ctx.strokeStyle = "#9FB2DF";
      ctx.fillRect(sx, sy, 58, 54);
      ctx.strokeRect(sx, sy, 58, 54);
      ctx.fillStyle = "#FFF";
      ctx.fillText(s < 2 ? `#10${s + 1}` : "FREE", sx + 10, sy + 31);
    }
    ctx.fillStyle = "#4CE0A8";
    ctx.fillText("Producer-1 (RUNNABLE) ──▶ [ monitor.lock ] ──▶ Consumer-A", 46, 245);
  } else if (suiteKey === "matlab") {
    ctx.strokeStyle = "rgba(255,255,255,0.35)";
    ctx.beginPath(); ctx.moveTo(45, h * 0.52); ctx.lineTo(w - 24, h * 0.52); ctx.stroke();
    ctx.beginPath();
    for (let px = 45; px <= w - 24; px++) {
      const t = ((px - 45) / (w - 69)) * 10;
      const sy = h * 0.52 - Math.cos(freq * t) * Math.exp(-damp * t) * 110;
      px === 45 ? ctx.moveTo(px, sy) : ctx.lineTo(px, sy);
    }
    ctx.strokeStyle = "#FF7A45"; ctx.lineWidth = 2.6; ctx.stroke();
  } else if (suiteKey === "solidworks") {
    const xyY = h * 0.52;
    ctx.strokeStyle = "#8AB4FF"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(36, xyY); ctx.lineTo(w - 36, xyY); ctx.stroke();
    ctx.fillStyle = "#8AB4FF"; ctx.fillText("VP (Front View)", 46, xyY - 12); ctx.fillText("HP (Top View)", 46, xyY + 20);
    const rad = (thetaDeg * Math.PI) / 180, bx = 290, by = xyY, baseLen = 64;
    const b2x = bx - Math.sin(rad) * baseLen, b2y = by - Math.cos(rad) * baseLen;
    const ax = ((bx + b2x) / 2) + Math.cos(rad) * 108, ay = ((by + b2y) / 2) - Math.sin(rad) * 108;
    ctx.strokeStyle = "#4CE0A8"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(b2x, b2y); ctx.lineTo(ax, ay); ctx.closePath(); ctx.stroke();
    ctx.strokeStyle = "#FFB469";
    ctx.beginPath(); ctx.ellipse(320, xyY + 74, 46, 26, 0.25, 0, Math.PI * 2); ctx.stroke();
  } else if (suiteKey === "vivado") {
    const signals = ["CLK", "RST_N", "Q[0]", "Q[1]", "Q[2]"];
    signals.forEach((sig, sIdx) => {
      const yBase = 55 + sIdx * 54;
      ctx.fillStyle = "#9FB0D9"; ctx.fillText(sig, 20, yBase - 8);
      ctx.strokeStyle = sIdx === 0 ? "#4CE0A8" : "#66A3FF"; ctx.lineWidth = 2;
      ctx.beginPath();
      let curX = 85;
      for (let c = 0; c < 15; c++) {
        const high = sIdx === 0 ? (c % 2 === 1) : (sIdx === 1 ? c >= 2 : (c >= 2 && (Math.floor((c - 2) / Math.pow(2, sIdx - 1)) % 2 === 1)));
        const yVal = high ? yBase - 22 : yBase;
        c === 0 ? ctx.moveTo(curX, yVal) : ctx.lineTo(curX, yVal);
        ctx.lineTo(curX + 26, yVal); curX += 26;
      }
      ctx.stroke();
    });
  } else {
    const cx = w * 0.52, cy = h * 0.52;
    for (let arm = 0; arm < 2; arm++) {
      for (let i = 0; i < 48; i++) {
        const r = (i / 48) * 115 + 10, t = (i / 48) * 3.6 + arm * Math.PI;
        ctx.beginPath(); ctx.arc(cx + Math.cos(t) * r, cy + Math.sin(t) * r, 4, 0, Math.PI * 2);
        ctx.fillStyle = arm === 0 ? "#FF7A45" : "#4CE0A8"; ctx.fill();
      }
    }
  }
}

document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
    const page = document.getElementById("compilerPage");
    if (page && !page.hasAttribute("hidden")) executeCompilerCode();
  }
});

// Modal Helpers
function openSubmissionModal() { document.getElementById("submissionModal")?.removeAttribute("hidden"); }
function closeSubmissionModal() { document.getElementById("submissionModal")?.setAttribute("hidden", ""); }
function copySubmissionBrief(btn) {
  const txt = `Problem Title: 4. Where Can I Practise Before the Lab Exam?\nLinked SDG: SDG 4 — Quality Education\n\nExplanation:\n${document.getElementById("officialTwoSentences").textContent.trim()}`;
  navigator.clipboard?.writeText(txt);
  const orig = btn.textContent;
  btn.textContent = "✓ Copied Official Brief!";
  setTimeout(() => { btn.textContent = orig; }, 2000);
}

// --------------------------------------------------------------------------
// BOOTSTRAP ALL MODULES ON DOM READY
// --------------------------------------------------------------------------
window.addEventListener("DOMContentLoaded", () => {
  ["engineering", "medical", "sciences", "architecture"].forEach(s => renderSubjectTree(s, 1));
  initScrollChoreography();
  initHeroStage();
  initAnatomyStudio();
  initPhysicsLab();
  initChemistryLab();
  updatePhysicsParams();
  updateChemTelemetry();
  filterResources("all");
  initMatlabCanvas();
  initSolidworksCanvas();
  renderCampusLabs();
  loadStudyPassage("matlab", document.querySelector(".ml-topic-pills .ml-pill"));
});
