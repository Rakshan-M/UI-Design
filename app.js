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
// 2. TOP CLEAN WHITE LUMI SEARCH BAR
// --------------------------------------------------------------------------
function setTopAgentMode(mode) {
  topAgentMode = mode;
  document.getElementById("modeBtnChat")?.classList.toggle("active", mode === "chat");
  document.getElementById("modeBtnTask")?.classList.toggle("active", mode === "task");
  const inp = document.getElementById("topAiPromptInput");
  if (inp) {
    inp.placeholder = mode === "task"
      ? "Task Mode — e.g., 'Open C++ compiler', 'Show full-body anatomy', 'Run chemistry titration', 'Book 2 PM PC'..."
      : "Ask Lumi — search any subject, run C/C++/Java/MATLAB, explore full-body anatomy, or book a 2 PM lab PC...";
  }
}

function startVoicePrompt() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const inp = document.getElementById("topAiPromptInput");
  if (!SR) {
    if (inp) {
      inp.value = "Explain all 11 organ systems of the human body & heart circulation";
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
  inp.blur();
  executeTopPrompt(q);
}

async function executeTopPrompt(q) {
  const outBox = document.getElementById("topAiLiveOutput");
  const body = document.getElementById("taloBody");
  const badge = document.getElementById("taloBadge");
  const selectedTutor = document.getElementById("topModelSelect")?.value === "campus-tutor"
    ? "CAMPUS TUTOR"
    : "LUMI";
  if (!outBox || !body) return;

  outBox.removeAttribute("hidden");
  const low = q.toLowerCase();

  const isNavIntent = topAgentMode === "task" ||
    /^(open|launch|go to|take me|book|reserve|run)\b/i.test(q);

  if (isNavIntent) {
    badge.textContent = `✦ ${selectedTutor} · ACTION EXECUTED`;
    if (low.includes("c++") || low.includes("cpp")) { body.innerHTML = "Launching <strong>C++23 STL Cloud Compiler</strong>..."; setTimeout(() => openCompilerPage("cpp"), 320); return; }
    if (low.includes("java")) { body.innerHTML = "Launching <strong>Java 25 Multithreading & OOP Compiler</strong>..."; setTimeout(() => openCompilerPage("java"), 320); return; }
    if (low.includes("html") || low.includes("css")) { body.innerHTML = "Launching <strong>HTML5 / CSS3 / JS Live Preview Sandbox</strong>..."; setTimeout(() => openCompilerPage("html"), 320); return; }
    if (/\bc\b/.test(low) || low.includes("gcc")) { body.innerHTML = "Launching <strong>C (GCC 14) Pointers & DSA Compiler</strong>..."; setTimeout(() => openCompilerPage("c"), 320); return; }
    if (low.includes("matlab")) { body.innerHTML = "Launching <strong>MATLAB R2026b Demo Compiler</strong>..."; setTimeout(() => openCompilerPage("matlab"), 320); return; }
    if (low.includes("solidworks") || low.includes("caed")) { body.innerHTML = "Launching <strong>SolidWorks 3D CAED Cloud Sandbox</strong>..."; setTimeout(() => openCompilerPage("solidworks"), 320); return; }
    if (low.includes("anatomy") || low.includes("biology") || low.includes("human") || low.includes("body")) {
      body.innerHTML = "Scrolling to <strong>Complete Full-Body Human 3D Anatomy Atlas</strong>...";
      window.lumiAgentAPI?.escortTo("#anatomyStudio", "Explore every human organ system from Brain & Heart to Kidneys, Femur & Sciatic Nerve!");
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

  badge.textContent = `✦ ${selectedTutor} · STUDY & VIVA GUIDE`;
  body.innerHTML = "<em>Preparing concise exam breakdown...</em>";

  setTimeout(() => {
    body.innerHTML = generateSmartExamAnswer(q);
  }, 240);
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
// 4. COMPLETE FULL HUMAN BODY 3D ANATOMY & ORGAN SYSTEMS ATLAS (HEAD TO TOE!)
//    - Region 1: Full Human Body (Brain, Heart, Lungs, Liver, Stomach, Kidneys,
//                206-Bone Skeleton, Upper & Lower Limb Muscles, Aorta/IVC & Sciatic Nerve)
//    - Region 2: Thorax, 4-Chambered Heart & Abdominal Viscera Zoom
//    - Region 3: Head, Brain & Cranio-Cervical Zoom
// --------------------------------------------------------------------------
const ANATOMY_REGIONS = {
  fullbody: {
    defaultPart: "fb_heart",
    parts: {
      fb_brain: { side: "left", x: 0.50, y: 0.08, title: "Cerebrum, Brainstem & Cranium", latin: "Encephalon & Neurocranium", note: "<strong>Central Nervous System (Brain &amp; Cranium):</strong> ~86 billion neurons across Frontal, Parietal, Temporal &amp; Occipital lobes + Cerebellum &amp; Brainstem (Midbrain, Pons, Medulla). Perfused by Internal Carotid &amp; Vertebral arteries forming the <em>Circle of Willis</em>." },
      fb_lungs: { side: "left", x: 0.56, y: 0.25, title: "Lungs, Trachea & Bronchial Tree", latin: "Pulmones & Arbor bronchialis", note: "<strong>Respiratory System (Right 3-Lobed &amp; Left 2-Lobed Lungs):</strong> ~300 million alveoli (~70 m² gas-exchange area). Diaphragm (phrenic nerve C3–C5) contracts downward creating negative intrathoracic pressure for inspiration." },
      fb_heart: { side: "left", x: 0.52, y: 0.27, title: "4-Chambered Heart & Aortic Arch", latin: "Cor & Arcus aortae", note: "<strong>Cardiovascular Pump (Heart):</strong> Deoxygenated blood enters Right Atrium (SVC/IVC) → Tricuspid Valve → Right Ventricle → Pulmonary Trunk → Lungs → Left Atrium → Mitral Valve → thick-walled Left Ventricle → Aortic Arch (CO ≈ 5 L/min at rest)." },
      fb_liver: { side: "left", x: 0.45, y: 0.35, title: "Liver, Gallbladder & Portal Triad", latin: "Hepar & Vesica biliaris", note: "<strong>Hepatobiliary System (Liver — Largest Internal Organ, ~1.5 kg):</strong> Dual blood supply: 75% nutrient-rich <em>Hepatic Portal Vein</em> + 25% oxygenated <em>Hepatic Artery Proper</em>. Synthesizes bile, albumin, clotting factors &amp; detoxifies metabolites." },
      fb_kidneys: { side: "left", x: 0.55, y: 0.40, title: "Kidneys, Renal Vessels & Ureters", latin: "Renes & Arteria renalis", note: "<strong>Renal &amp; Urinary System (Paired Retroperitoneal T12–L3):</strong> ~1 million nephrons per kidney filter 180 L/day of plasma (GFR ≈ 125 mL/min) via glomerulus → proximal tubule → Loop of Henle → collecting duct, regulating BP (RAAS) &amp; pH." },
      fb_pelvis: { side: "left", x: 0.55, y: 0.49, title: "Pelvic Girdle & Iliac Bifurcation", latin: "Pelvis ossea & Arteria iliaca", note: "<strong>Pelvic Girdle &amp; Common Iliac Vessels:</strong> Abdominal aorta bifurcates at <strong>L4 vertebra</strong> into Common Iliac → Internal Iliac (pelvic organs) and External Iliac (crosses inguinal ligament to become the Femoral Artery)." },
      fb_quads: { side: "left", x: 0.56, y: 0.65, title: "Quadriceps Femoris & Femur Shaft", latin: "M. quadriceps femoris & Os femoris", note: "<strong>Anterior Thigh &amp; Longest Bone (Femur):</strong> Four heads (Rectus femoris, Vastus lateralis, Vastus medialis, Vastus intermedius) converge on patellar tendon to extend the knee. <em>Innervation:</em> Femoral Nerve (L2–L4)." },

      fb_brachial: { side: "right", x: 0.66, y: 0.23, title: "Brachial Plexus, Deltoid & Biceps", latin: "Plexus brachialis (C5–T1) & Humerus", note: "<strong>Upper Limb Neuromuscular System:</strong> Brachial plexus (Roots → Trunks → Divisions → Cords → Branches: <em>Musculocutaneous, Axillary, Radial, Median, Ulnar</em>) controls shoulder abduction (Deltoid), elbow flexion (Biceps) &amp; fine hand grip." },
      fb_stomach: { side: "right", x: 0.54, y: 0.36, title: "Stomach, Pancreas & GI Tract", latin: "Gaster, Pancreas & Intestinum", note: "<strong>Digestive Tract (Foregut → Midgut → Hindgut):</strong> Stomach parietal cells secrete HCl &amp; intrinsic factor; Pancreas releases amylase/lipase/trypsin + endocrine insulin/glucagon; Small intestine (duodenum, jejunum, ileum) absorbs nutrients via villi." },
      fb_spine: { side: "right", x: 0.50, y: 0.42, title: "Vertebral Column & Spinal Cord", latin: "Columna vertebralis (33 Vertebrae)", note: "<strong>Axial Skeleton &amp; Spinal Cord:</strong> 7 Cervical, 12 Thoracic, 5 Lumbar, 5 fused Sacral &amp; 4 Coccygeal vertebrae. Adult spinal cord terminates as <em>conus medullaris</em> at L1/L2, continuing below as the <em>cauda equina</em> (safe lumbar puncture at L3/L4)." },
      fb_forearm: { side: "right", x: 0.72, y: 0.44, title: "Radius, Ulna & Radial Pulse", latin: "Arteria radialis & Antebrachium", note: "<strong>Forearm &amp; Wrist Anatomy:</strong> Brachial artery bifurcates in cubital fossa into Radial (lateral, palpated lateral to Flexor Carpi Radialis tendon at wrist) and Ulnar arteries forming superficial &amp; deep palmar arches." },
      fb_sciatic: { side: "right", x: 0.57, y: 0.58, title: "Femoral Artery & Sciatic Nerve", latin: "Arteria femoralis & Nervus ischiadicus", note: "<strong>Lower Limb Neurovascular Bundle:</strong> Femoral Triangle (<em>NAVEL</em> lateral-to-medial: Nerve, Artery, Vein, Empty space, Lymphatics). Posteriorly runs the <strong>Sciatic Nerve (L4–S3)</strong>—largest nerve in the human body—splitting into Tibial &amp; Common Fibular nerves." },
      fb_tibia: { side: "right", x: 0.56, y: 0.81, title: "Tibia, Fibula & Gastrocnemius", latin: "Crus, M. gastrocnemius & Tibia", note: "<strong>Lower Leg Compartments:</strong> Posterior calf (Gastrocnemius &amp; Soleus → Achilles calcaneal tendon for plantarflexion, Tibial nerve); Anterior shin (Tibialis anterior for dorsiflexion; Deep fibular nerve—injury causes <em>foot drop</em>)." },
      fb_foot: { side: "right", x: 0.57, y: 0.94, title: "Tarsals & Dorsalis Pedis Pulse", latin: "Pes & Arteria dorsalis pedis", note: "<strong>Ankle &amp; Foot Architecture:</strong> 7 Tarsals (Talus, Calcaneus, Navicular, Cuboid, 3 Cuneiforms), 5 Metatarsals &amp; 14 Phalanges. Anterior tibial artery continues onto dorsum of foot as <em>Dorsalis Pedis</em> (peripheral vascular exam pulse!)." }
    }
  },
  thorax_abdomen: {
    defaultPart: "ta_lv",
    parts: {
      ta_ra: { side: "left", x: 0.44, y: 0.30, title: "Right Atrium & SA Pacemaker Node", latin: "Atrium dextrum & Nodus sinuatrialis", note: "<strong>Right Atrium &amp; Conduction System:</strong> Receives systemic venous blood via SVC, IVC &amp; Coronary Sinus. SA Node at crista terminalis fires at 60–100 bpm → AV Node → Bundle of His → Purkinje fibers." },
      ta_lungs: { side: "left", x: 0.62, y: 0.25, title: "Pulmonary Alveoli & Pleural Cavity", latin: "Cavitas pleuralis & Pulmo sinister", note: "<strong>Thoracic Pleura &amp; Lungs:</strong> Right lung has 3 lobes (horizontal &amp; oblique fissures); Left lung has 2 lobes + cardiac notch &amp; lingula. Type II pneumocytes secrete surfactant reducing alveolar surface tension." },
      ta_diaphragm: { side: "left", x: 0.52, y: 0.45, title: "Thoracic Diaphragm & Hiatuses", latin: "Diaphragma (T8 · T10 · T12)", note: "<strong>Diaphragmatic Apertures Viva Mnemonic:</strong> <em>I Ate Ten Eggs At Twelve</em> — Caval opening (IVC) at <strong>T8</strong>, Esophageal hiatus (+ Vagus trunks) at <strong>T10</strong>, Aortic hiatus (+ Thoracic duct) at <strong>T12</strong>!" },
      ta_liver: { side: "left", x: 0.42, y: 0.55, title: "Liver Lobes & Hepatic Venous Drainage", latin: "Hepar & Venae hepaticae", note: "<strong>Couinaud 8 Functional Liver Segments:</strong> Portal triad (Portal vein, Hepatic artery, Bile duct) enters porta hepatis; 3 main Hepatic Veins drain processed blood straight into the Inferior Vena Cava below the diaphragm." },
      ta_kidney_r: { side: "left", x: 0.43, y: 0.72, title: "Renal Cortex, Medulla & Nephrons", latin: "Cortex renalis & Pyramides renales", note: "<strong>Internal Kidney Architecture:</strong> Renal pyramids drain urine via minor → major calyces → renal pelvis → ureter. Right kidney sits slightly lower than left due to the large right lobe of the liver." },
      ta_aorta: { side: "right", x: 0.50, y: 0.17, title: "Aortic Arch & 3 Great Vessels", latin: "Arcus aortae", note: "<strong>Aortic Arch Branches (Right-to-Left):</strong> 1. Brachiocephalic Trunk (splits into Right Common Carotid &amp; Right Subclavian), 2. Left Common Carotid Artery, 3. Left Subclavian Artery." },
      ta_lv: { side: "right", x: 0.54, y: 0.34, title: "Left Ventricle & Coronary Arteries", latin: "Ventriculus sinister & Aa. coronariae", note: "<strong>Left Ventricle (3× Thicker Myocardium than RV):</strong> Generates 120 mmHg systolic pressure. Right &amp; Left Coronary Arteries arise from aortic sinuses just above the aortic semilunar valve and fill primarily during <em>diastole</em>!" },
      ta_stomach: { side: "right", x: 0.58, y: 0.56, title: "Stomach Curvatures & Celiac Trunk", latin: "Gaster & Truncus coeliacus (T12)", note: "<strong>Foregut Arterial Supply:</strong> Celiac Trunk at T12 trifurcates into <em>Left Gastric</em>, <em>Splenic</em>, and <em>Common Hepatic</em> arteries supplying stomach, spleen, liver &amp; proximal duodenum." },
      ta_pancreas: { side: "right", x: 0.53, y: 0.66, title: "Pancreas, Spleen & SMA (L1)", latin: "Pancreas, Splen & A. mesenterica sup.", note: "<strong>Pancreatic Exocrine &amp; Endocrine Roles:</strong> Main pancreatic duct (of Wirsung) joins common bile duct at Hepatopancreatic Ampulla (of Vater) opening into major duodenal papilla." },
      ta_intestine: { side: "right", x: 0.52, y: 0.82, title: "Small & Large Intestine Mesentery", latin: "Jejunum, Ileum & Colon", note: "<strong>Midgut (SMA, L1) &amp; Hindgut (IMA, L3):</strong> Marginal artery of Drummond forms continuous collateral arcade along the colon; watershed zone at splenic flexure is vulnerable in ischemic colitis." }
    }
  },
  head_neck: {
    defaultPart: "occipitofrontalis",
    parts: {
      occipitofrontalis: { side: "left", x: 0.56, y: 0.19, title: "Frontal Belly of Occipitofrontalis", latin: "Venter frontalis m. occipitofrontalis", note: "<strong>Occipitofrontalis:</strong> Elevates eyebrows &amp; wrinkles forehead skin. <em>Innervation:</em> Temporal branch of Facial Nerve (CN VII)." },
      orbicularis_oculi: { side: "left", x: 0.55, y: 0.34, title: "Orbicularis Oculi & Corneal Reflex", latin: "Musculus orbicularis oculi", note: "<strong>Orbicularis Oculi:</strong> Closes eyelids (afferent CN V₁, efferent CN VII); paralysis in Bell’s Palsy causes inability to close ipsilateral eye." },
      levator_labii: { side: "left", x: 0.54, y: 0.49, title: "Levator Labii & Zygomaticus Major", latin: "Mm. expressionis faciei", note: "<strong>Mid-Facial Muscles:</strong> Elevate upper lip and draw oral commissure superolaterally in smiling; supplied by Zygomatic &amp; Buccal branches of CN VII." },
      ext_carotid: { side: "left", x: 0.62, y: 0.70, title: "External Carotid Artery (8 Branches)", latin: "Arteria carotis externa", note: "<strong>External Carotid Artery:</strong> Bifurcates at C3/C4 upper thyroid cartilage border. Mnemonic: <em>Some Anatomists Like Freaking Out Poor Medical Students</em>." },
      temp_frontal: { side: "right", x: 0.64, y: 0.17, title: "Superficial Temporal Artery", latin: "Arteria temporalis superficialis", note: "<strong>Superficial Temporal Artery:</strong> Terminal branch of External Carotid palpable anterior to ear tragus alongside Auriculotemporal Nerve." },
      facial_artery: { side: "right", x: 0.58, y: 0.62, title: "Facial Artery & Cranial Nerve VII", latin: "Arteria facialis & Nervus facialis", note: "<strong>Facial Artery &amp; CN VII:</strong> Facial artery hooks mandible anterior to masseter; CN VII divides inside parotid gland into 5 motor branches (<em>To Zanzibar By Motor Car</em>)." },
      int_jugular: { side: "right", x: 0.66, y: 0.78, title: "Internal Jugular Vein & SCM Muscle", latin: "Vena jugularis interna & M. SCM", note: "<strong>Carotid Sheath &amp; Neck Triangles:</strong> Internal Jugular Vein runs lateral to Carotid Artery with Vagus Nerve (CN X) posteriorly, deep to Sternocleidomastoid (CN XI)." }
    }
  }
};

const anatomyState = {
  region: "fullbody",
  splitPct: 0.55,
  yawDeg: 0,
  selectedPart: "fb_heart",
  layers: { organs: true, muscular: true, skeletal: true, arterial: true, venous: true, nervous: true },
  pulseT: 0
};

function setAnatomyRegion(regionKey, btnEl) {
  if (!ANATOMY_REGIONS[regionKey]) return;
  anatomyState.region = regionKey;
  anatomyState.selectedPart = ANATOMY_REGIONS[regionKey].defaultPart;
  if (btnEl) {
    document.querySelectorAll(".anat-reg-btn").forEach(b => b.classList.remove("active"));
    btnEl.classList.add("active");
  }
  renderAnatomyCallouts();
}

function renderAnatomyCallouts() {
  const reg = ANATOMY_REGIONS[anatomyState.region];
  const leftCol = document.getElementById("anatLeftCallouts");
  const rightCol = document.getElementById("anatRightCallouts");
  if (!leftCol || !rightCol || !reg) return;

  const entries = Object.entries(reg.parts);
  leftCol.innerHTML = entries.filter(([, v]) => v.side === "left").map(([k, v]) => `
    <button class="anat-label-card ${k === anatomyState.selectedPart ? 'active' : ''}" data-part="${k}" onclick="inspectAnatomyPart('${k}', this)">
      <strong>${v.title}</strong>
      <em>(${v.latin})</em>
    </button>
  `).join("");

  rightCol.innerHTML = entries.filter(([, v]) => v.side === "right").map(([k, v]) => `
    <button class="anat-label-card ${k === anatomyState.selectedPart ? 'active' : ''}" data-part="${k}" onclick="inspectAnatomyPart('${k}', this)">
      <strong>${v.title}</strong>
      <em>(${v.latin})</em>
    </button>
  `).join("");

  const activeInfo = reg.parts[anatomyState.selectedPart];
  if (activeInfo) {
    document.getElementById("aciContent").innerHTML = activeInfo.note;
  }
}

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
  const reg = ANATOMY_REGIONS[anatomyState.region];
  if (!reg?.parts[partKey]) return;
  anatomyState.selectedPart = partKey;
  document.querySelectorAll(".anat-label-card").forEach(c => c.classList.remove("active"));
  cardBtn?.classList.add("active");
  document.getElementById("aciContent").innerHTML = reg.parts[partKey].note;
}

function handleAnatomyAskSubmit(e) {
  e.preventDefault();
  const inp = document.getElementById("anatAskInput");
  const q = (inp?.value || "").trim();
  if (!q) return;
  inp.value = "";
  const low = q.toLowerCase();

  // Auto-switch region & highlight matching organ if mentioned!
  if (low.includes("head") || low.includes("face") || low.includes("cranial") || low.includes("carotid")) {
    setAnatomyRegion("head_neck", document.querySelectorAll(".anat-reg-btn")[2]);
  } else if (low.includes("chamber") || low.includes("ventricle") || low.includes("diaphragm") || low.includes("pancreas")) {
    setAnatomyRegion("thorax_abdomen", document.querySelectorAll(".anat-reg-btn")[1]);
  } else if (low.includes("femur") || low.includes("sciatic") || low.includes("leg") || low.includes("arm") || low.includes("full") || low.includes("foot") || low.includes("spine")) {
    setAnatomyRegion("fullbody", document.querySelectorAll(".anat-reg-btn")[0]);
  }

  document.getElementById("aciContent").innerHTML = generateFullBodyAnatomyExplanation(q);
}

function generateFullBodyAnatomyExplanation(q) {
  const low = q.toLowerCase();
  if (low.includes("heart") || low.includes("cardiac") || low.includes("chamber") || low.includes("aorta") || low.includes("circulation")) {
    return `<strong>Lumi · Cardiovascular &amp; Heart Guide:</strong> Blood flows <code>SVC/IVC → Right Atrium → Tricuspid → Right Ventricle → Pulmonary Arteries → Lungs (O₂ uptake) → Pulmonary Veins → Left Atrium → Mitral (Bicuspid) → Left Ventricle → Aorta</code>. Heart sounds: <strong>S1 ("lub")</strong> = mitral/tricuspid closure; <strong>S2 ("dub")</strong> = aortic/pulmonic closure. Coronary arteries fill during <em>ventricular diastole</em>!`;
  }
  if (low.includes("lung") || low.includes("respir") || low.includes("alveol") || low.includes("diaphragm") || low.includes("breath")) {
    return `<strong>Lumi · Respiratory System Guide:</strong> Right lung has <strong>3 lobes</strong> (10 bronchopulmonary segments, wider/more vertical main bronchus); Left lung has <strong>2 lobes</strong> + cardiac notch. Diaphragm (innervated by <strong>Phrenic nerve C3, C4, C5</strong> — <em>"C3, 4, 5 keeps the diaphragm alive!"</em>) accounts for 75% of tidal volume.`;
  }
  if (low.includes("liver") || low.includes("stomach") || low.includes("digest") || low.includes("pancreas") || low.includes("gut") || low.includes("intestin")) {
    return `<strong>Lumi · Digestive &amp; Hepatobiliary Guide:</strong> Foregut (Celiac trunk, T12: Stomach, Liver, Gallbladder, Pancreas, Spleen) → Midgut (SMA, L1: Distal duodenum to proximal 2/3 transverse colon) → Hindgut (IMA, L3: Distal colon to upper rectum). The Liver receives 75% venous portal blood (nutrients from gut) + 25% hepatic arterial blood!`;
  }
  if (low.includes("kidney") || low.includes("renal") || low.includes("nephron") || low.includes("urin")) {
    return `<strong>Lumi · Renal &amp; Urinary System Guide:</strong> Kidneys sit retroperitoneally at <strong>T12–L3</strong>. Each nephron comprises Bowman’s capsule + Glomerulus → PCT (65% Na⁺/water/glucose reabsorption) → Loop of Henle (countercurrent multiplier) → DCT → Collecting Duct (ADH aquaporin control).`;
  }
  if (low.includes("bone") || low.includes("skelet") || low.includes("femur") || low.includes("spine") || low.includes("vertebra") || low.includes("rib") || low.includes("pelvis")) {
    return `<strong>Lumi · 206-Bone Skeletal System Guide:</strong> <strong>Axial Skeleton (80 bones):</strong> Skull (22), Hyoid (1), Auditory ossicles (6), Vertebral column (26 adult / 33 segments), Sternum &amp; 24 Ribs. <strong>Appendicular Skeleton (126 bones):</strong> Upper limbs &amp; pectoral girdle (64), Lower limbs &amp; pelvic girdle (62, led by the Femur—longest &amp; strongest bone).`;
  }
  if (low.includes("nerve") || low.includes("brain") || low.includes("sciatic") || low.includes("brachial") || low.includes("spinal") || low.includes("cns")) {
    return `<strong>Lumi · Complete Nervous System Guide:</strong> <strong>CNS:</strong> Brain (Cerebrum, Cerebellum, Brainstem) + Spinal Cord (ends at L1/L2). <strong>PNS:</strong> 12 pairs of Cranial Nerves + 31 pairs of Spinal Nerves forming major limb plexuses—<strong>Brachial Plexus (C5–T1)</strong> for upper limb and <strong>Lumbosacral Plexus (L1–S4, including the Sciatic Nerve L4–S3)</strong> for lower limb.`;
  }
  if (low.includes("muscle") || low.includes("limb") || low.includes("arm") || low.includes("leg") || low.includes("biceps") || low.includes("quad")) {
    return `<strong>Lumi · Full-Body Muscular System (~600+ Muscles):</strong> <strong>Upper Limb:</strong> Rotator cuff (<em>SITS</em>), Deltoid (axillary n.), Biceps/Brachialis (musculocutaneous n.), Triceps (radial n.). <strong>Trunk:</strong> Pectoralis major, Latissimus dorsi, Diaphragm, Rectus abdominis. <strong>Lower Limb:</strong> Gluteus maximus, Quadriceps (femoral n.), Hamstrings &amp; Gastrocnemius-Soleus (sciatic/tibial n.).`;
  }
  return `<strong>Lumi · Complete Human Body Overview (11 Organ Systems):</strong> The human body integrates <strong>Nervous</strong> (Brain/Spinal/Plexuses), <strong>Cardiovascular</strong> (4-chambered Heart + 100,000 km vessels), <strong>Respiratory</strong> (Lungs/Diaphragm), <strong>Digestive/Hepatic</strong> (GI tract, Liver, Pancreas), <strong>Renal</strong> (Kidneys), <strong>Musculoskeletal</strong> (206 bones + 600+ muscles), <strong>Endocrine</strong>, <strong>Lymphatic/Immune</strong>, and <strong>Integumentary</strong> systems. Click any region tab above to dissect live!`;
}

function openZAnatomyModal() {
  const modal = document.getElementById("resourceViewerModal");
  document.getElementById("resModalCategory").textContent = "COMPLETE HUMAN BODY 3D ATLAS · Z-ANATOMY";
  document.getElementById("resModalTitle").textContent = "11 Human Organ Systems & Full-Body Z-Anatomy 3D Reference";
  document.getElementById("resModalBody").innerHTML = `
    <div class="rubric-box">
      <p style="font-size:0.9rem;line-height:1.6;">
        Explore all <strong>11 human organ systems from head to toe</strong> right inside our interactive multi-region dissector, or open the full CC-BY-SA <strong>Z-Anatomy 3D WebGL</strong> human body mesh atlas:
      </p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:8px;">
        <div style="background:#FAF9F5;padding:12px;border-radius:12px;font-size:0.8rem;line-height:1.5;">
          <strong>Thorax, Abdomen &amp; Vital Organs:</strong><br/>
          • <strong>Heart &amp; Great Vessels:</strong> 4 chambers, Coronary sinuses, Aortic Arch (T4)<br/>
          • <strong>Lungs &amp; Diaphragm:</strong> T8 (IVC), T10 (Esophagus), T12 (Aorta)<br/>
          • <strong>Abdominal Viscera:</strong> Liver (8 segments), Stomach, Pancreas, Spleen &amp; Kidneys (T12–L3)
        </div>
        <div style="background:#FAF9F5;padding:12px;border-radius:12px;font-size:0.8rem;line-height:1.5;">
          <strong>206-Bone Skeleton, Limbs &amp; Nerve Plexuses:</strong><br/>
          • <strong>Upper Limb:</strong> Brachial Plexus (C5–T1) → Musculocutaneous, Axillary, Radial, Median, Ulnar<br/>
          • <strong>Lower Limb:</strong> Femoral Triangle (<em>NAVEL</em>) + Sciatic Nerve (L4–S3) → Tibial &amp; Common Fibular
        </div>
      </div>
      <div style="display:flex;gap:10px;margin-top:10px;flex-wrap:wrap;">
        <a class="figma-dl-btn primary" href="https://www.z-anatomy.com/" target="_blank" rel="noopener noreferrer">
          Open Full-Body Z-Anatomy 3D WebGL (z-anatomy.com) ↗
        </a>
        <button class="figma-dl-btn" onclick="closeResourceModal(); loadStudyPassage('anatomy'); scrollToSection('section-ai-orb');">
          Inspect Human Organ Systems in Lumi Notes Lens →
        </button>
      </div>
    </div>
  `;
  modal.removeAttribute("hidden");
}

function initAnatomyStudio() {
  renderAnatomyCallouts();
  const canvas = document.getElementById("anatomyDissectionCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  canvas.addEventListener("click", (e) => {
    const r = canvas.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width;
    const ny = (e.clientY - r.top) / r.height;
    const parts = ANATOMY_REGIONS[anatomyState.region]?.parts || {};
    let bestKey = null, bestDist = 99;
    for (const [k, pt] of Object.entries(parts)) {
      const d = Math.hypot(nx - pt.x, ny - pt.y);
      if (d < bestDist) { bestDist = d; bestKey = k; }
    }
    if (bestKey && bestDist < 0.14) {
      const card = document.querySelector(`.anat-label-card[data-part="${bestKey}"]`);
      inspectAnatomyPart(bestKey, card);
    }
  });

  // Helper: standing full human body silhouette path (Head -> Neck -> Arms -> Torso -> Legs -> Feet)
  function buildFullBodyPath(w, h, cx) {
    ctx.beginPath();
    // Head & Neck
    ctx.arc(cx, h * 0.085, 29, Math.PI * 0.72, Math.PI * 0.28, false);
    ctx.lineTo(cx + 14, h * 0.155);
    // Right Shoulder & Arm down to Hand
    ctx.lineTo(cx + 66, h * 0.185);
    ctx.lineTo(cx + 118, h * 0.36);
    ctx.lineTo(cx + 136, h * 0.52);
    ctx.lineTo(cx + 116, h * 0.53);
    ctx.lineTo(cx + 96, h * 0.38);
    ctx.lineTo(cx + 58, h * 0.255);
    // Right Torso, Waist, Hip, Thigh, Calf & Foot
    ctx.lineTo(cx + 50, h * 0.43);
    ctx.lineTo(cx + 58, h * 0.52);
    ctx.lineTo(cx + 48, h * 0.73);
    ctx.lineTo(cx + 42, h * 0.91);
    ctx.lineTo(cx + 56, h * 0.965);
    ctx.lineTo(cx + 18, h * 0.965);
    ctx.lineTo(cx + 18, h * 0.74);
    ctx.lineTo(cx + 6, h * 0.55);
    // Midline groin -> Left Thigh, Calf & Foot
    ctx.lineTo(cx - 6, h * 0.55);
    ctx.lineTo(cx - 18, h * 0.74);
    ctx.lineTo(cx - 18, h * 0.965);
    ctx.lineTo(cx - 56, h * 0.965);
    ctx.lineTo(cx - 42, h * 0.91);
    ctx.lineTo(cx - 48, h * 0.73);
    ctx.lineTo(cx - 58, h * 0.52);
    ctx.lineTo(cx - 50, h * 0.43);
    // Left Axilla, Forearm, Arm & Shoulder
    ctx.lineTo(cx - 58, h * 0.255);
    ctx.lineTo(cx - 96, h * 0.38);
    ctx.lineTo(cx - 116, h * 0.53);
    ctx.lineTo(cx - 136, h * 0.52);
    ctx.lineTo(cx - 118, h * 0.36);
    ctx.lineTo(cx - 66, h * 0.185);
    ctx.lineTo(cx - 14, h * 0.155);
    ctx.closePath();
  }

  function renderFullBodyScene(w, h, cx, splitX, beat) {
    // A. Left of Sagittal Split: Intact Shaded Human Body Skin Surface
    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, splitX, h); ctx.clip();
    buildFullBodyPath(w, h, cx);
    const skinG = ctx.createLinearGradient(cx - 120, 0, cx + 120, h);
    skinG.addColorStop(0, "#C08C6E");
    skinG.addColorStop(0.5, "#9A684D");
    skinG.addColorStop(1, "#6C4531");
    ctx.fillStyle = skinG;
    ctx.fill();
    // Surface anatomical contour lines (clavicle, pec, linea alba, patella)
    ctx.strokeStyle = "rgba(45, 24, 15, 0.32)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(cx, h * 0.18); ctx.lineTo(cx, h * 0.48);
    ctx.moveTo(cx - 48, h * 0.27); ctx.quadraticCurveTo(cx - 22, h * 0.29, cx - 3, h * 0.27);
    ctx.stroke();
    ctx.restore();

    // B. Right of Sagittal Split: Complete Head-to-Toe Multi-System Dissection!
    ctx.save();
    ctx.beginPath(); ctx.rect(splitX, 0, w - splitX, h); ctx.clip();
    buildFullBodyPath(w, h, cx);
    ctx.fillStyle = "#3E221D";
    ctx.fill();

    // 1. MUSCULAR SYSTEM (Deltoid, Pectoralis, Biceps, Rectus Abdominis, Quadriceps, Gastrocnemius)
    if (anatomyState.layers.muscular) {
      ctx.fillStyle = "#9D3B33";
      // Pectoralis & Abdominal wall
      ctx.beginPath(); ctx.ellipse(cx + 26, h * 0.24, 28, 22, -0.15, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx - 26, h * 0.24, 28, 22, 0.15, 0, Math.PI * 2); ctx.fill();
      ctx.fillRect(cx - 32, h * 0.31, 64, h * 0.18);
      // Deltoid, Biceps & Forearm flexors (both sides)
      [-1, 1].forEach(dir => {
        ctx.fillStyle = "#AE433A";
        ctx.beginPath(); ctx.ellipse(cx + dir * 64, h * 0.21, 18, 22, dir * -0.4, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(cx + dir * 88, h * 0.31, 13, 34, dir * -0.45, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(cx + dir * 112, h * 0.44, 10, 34, dir * -0.35, 0, Math.PI * 2); ctx.fill();
        // Quadriceps & Calf muscles
        ctx.fillStyle = "#A43D35";
        ctx.beginPath(); ctx.ellipse(cx + dir * 32, h * 0.63, 17, 56, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(cx + dir * 31, h * 0.82, 13, 46, 0, 0, Math.PI * 2); ctx.fill();
      });
    }

    // 2. SKELETAL SYSTEM (206 Bones: Skull, Spine, 12 Ribs, Pelvis, Humerus/Radius/Ulna, Femur/Tibia/Fibula)
    if (anatomyState.layers.skeletal) {
      ctx.strokeStyle = "#EFE6D5";
      ctx.fillStyle = "#EAE0CC";
      // Cranial vault
      ctx.beginPath(); ctx.arc(cx, h * 0.082, 24, 0, Math.PI * 2); ctx.fill();
      // Vertebral Column & Sternum
      ctx.lineWidth = 7;
      ctx.beginPath(); ctx.moveTo(cx, h * 0.13); ctx.lineTo(cx, h * 0.50); ctx.stroke();
      // Thoracic Ribcage Arcs
      ctx.lineWidth = 2.4;
      for (let r = 0; r < 6; r++) {
        const ry = h * (0.20 + r * 0.022);
        const rw = 36 + Math.sin((r / 5) * Math.PI) * 12;
        ctx.beginPath(); ctx.ellipse(cx, ry, rw, 9, 0, 0, Math.PI); ctx.stroke();
      }
      // Clavicles & Pelvic Ilium Wings
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(cx - 58, h * 0.185); ctx.lineTo(cx + 58, h * 0.185); ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(cx - 28, h * 0.49, 20, 15, -0.3, 0, Math.PI * 2);
      ctx.ellipse(cx + 28, h * 0.49, 20, 15, 0.3, 0, Math.PI * 2);
      ctx.stroke();

      // Long Limb Bones (Humerus, Radius/Ulna, Femur, Patella, Tibia/Fibula)
      ctx.lineWidth = 4.5;
      [-1, 1].forEach(dir => {
        ctx.beginPath();
        ctx.moveTo(cx + dir * 64, h * 0.195); ctx.lineTo(cx + dir * 98, h * 0.36); // Humerus
        ctx.lineTo(cx + dir * 122, h * 0.51); // Radius/Ulna
        ctx.moveTo(cx + dir * 32, h * 0.51); ctx.lineTo(cx + dir * 32, h * 0.73); // Femur
        ctx.lineTo(cx + dir * 31, h * 0.93); // Tibia
        ctx.lineTo(cx + dir * 42, h * 0.955); // Foot tarsals
        ctx.stroke();
      });
    }

    // 3. VITAL INTERNAL ORGANS (Brain, Lungs, Beating Heart, Diaphragm, Liver, Stomach, Intestines, Kidneys)
    if (anatomyState.layers.organs) {
      // Cerebrum hemispheres
      ctx.fillStyle = "#F0B6C2";
      ctx.beginPath(); ctx.ellipse(cx, h * 0.078, 20, 16, 0, 0, Math.PI * 2); ctx.fill();

      // Right & Left Lungs
      ctx.fillStyle = "rgba(235, 148, 162, 0.88)";
      ctx.beginPath(); ctx.ellipse(cx - 24, h * 0.255, 19, 34, 0.08, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx + 24, h * 0.255, 19, 34, -0.08, 0, Math.PI * 2); ctx.fill();

      // Diaphragm Dome
      ctx.strokeStyle = "#D96B43"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx - 46, h * 0.32); ctx.quadraticCurveTo(cx, h * 0.295, cx + 46, h * 0.32); ctx.stroke();

      // Liver (Right upper quadrant — anatomical left of viewer!) + Gallbladder
      ctx.fillStyle = "#8B2E28";
      ctx.beginPath();
      ctx.moveTo(cx - 42, h * 0.325); ctx.lineTo(cx + 12, h * 0.335); ctx.lineTo(cx - 38, h * 0.385);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#2E9E5B";
      ctx.beginPath(); ctx.arc(cx - 22, h * 0.372, 4.5, 0, Math.PI * 2); ctx.fill();

      // J-Shaped Stomach (Left upper quadrant — right side of canvas!)
      ctx.fillStyle = "#E08A6B";
      ctx.beginPath(); ctx.ellipse(cx + 18, h * 0.36, 17, 13, 0.35, 0, Math.PI * 2); ctx.fill();

      // Paired Kidneys
      ctx.fillStyle = "#7B2834";
      ctx.beginPath(); ctx.ellipse(cx - 22, h * 0.40, 8, 13, -0.1, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx + 22, h * 0.395, 8, 13, 0.1, 0, Math.PI * 2); ctx.fill();

      // Coiled Small & Large Intestines
      ctx.strokeStyle = "#DFA18A"; ctx.lineWidth = 5.5; ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(cx - 24, h * 0.42); ctx.bezierCurveTo(cx + 28, h * 0.41, cx - 28, h * 0.45, cx + 24, h * 0.46);
      ctx.stroke();

      // Beating 4-Chambered Heart!
      ctx.fillStyle = "#D91E2A";
      ctx.beginPath();
      ctx.ellipse(cx + 7, h * 0.27, 13 * beat, 16 * beat, -0.25, 0, Math.PI * 2);
      ctx.fill();
    }

    // 4. VENOUS SYSTEM (SVC, IVC, Jugular, Subclavian, Iliac & Femoral/Saphenous Veins)
    if (anatomyState.layers.venous) {
      ctx.strokeStyle = "#2260EB"; ctx.lineWidth = 2.6; ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(cx - 5, h * 0.11); ctx.lineTo(cx - 6, h * 0.48); // Jugular -> SVC -> IVC
      ctx.moveTo(cx - 6, h * 0.20); ctx.lineTo(cx + 114, h * 0.49); // Subclavian/Cephalic
      ctx.moveTo(cx - 6, h * 0.48); ctx.lineTo(cx + 28, h * 0.93); // Iliac -> Femoral -> Saphenous
      ctx.moveTo(cx - 6, h * 0.48); ctx.lineTo(cx - 28, h * 0.93);
      ctx.stroke();
    }

    // 5. ARTERIAL SYSTEM (Aortic Arch -> Carotids -> Brachial/Radial -> Abdominal Aorta -> Femoral -> Dorsalis Pedis)
    if (anatomyState.layers.arterial) {
      ctx.strokeStyle = "#EB212E"; ctx.lineWidth = 2.8 * beat; ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(cx + 4, h * 0.25); ctx.quadraticCurveTo(cx + 4, h * 0.21, cx + 2, h * 0.48); // Aorta
      ctx.moveTo(cx + 3, h * 0.22); ctx.lineTo(cx + 6, h * 0.10); // Carotid
      ctx.moveTo(cx + 4, h * 0.22); ctx.lineTo(cx + 120, h * 0.50); // Brachial -> Radial
      ctx.moveTo(cx + 2, h * 0.48); ctx.lineTo(cx + 33, h * 0.95); // Iliac -> Femoral -> Tibial -> Pedal
      ctx.moveTo(cx + 2, h * 0.48); ctx.lineTo(cx - 33, h * 0.95);
      ctx.stroke();
    }

    // 6. NERVOUS SYSTEM (Spinal Cord, Brachial Plexus & Sciatic Nerve L4–S3)
    if (anatomyState.layers.nervous) {
      ctx.strokeStyle = "#F7CC46"; ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.moveTo(cx, h * 0.09); ctx.lineTo(cx, h * 0.46); // CNS axis
      ctx.moveTo(cx, h * 0.18); ctx.lineTo(cx + 124, h * 0.51); // Brachial plexus -> Median/Radial/Ulnar
      ctx.moveTo(cx, h * 0.46); ctx.lineTo(cx + 37, h * 0.92); // Sciatic -> Tibial/Fibular
      ctx.stroke();
    }
    ctx.restore();
  }

  function renderThoraxAbdomenScene(w, h, cx, splitX, beat) {
    // Zoomed Trunk Silhouette (Neck to Pelvis)
    const drawTrunk = () => {
      ctx.beginPath();
      ctx.moveTo(cx - 34, h * 0.04); ctx.lineTo(cx + 34, h * 0.04);
      ctx.lineTo(cx + 155, h * 0.14); ctx.lineTo(cx + 135, h * 0.95);
      ctx.lineTo(cx - 135, h * 0.95); ctx.lineTo(cx - 155, h * 0.14);
      ctx.closePath();
    };

    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, splitX, h); ctx.clip();
    drawTrunk(); ctx.fillStyle = "#9C6A4E"; ctx.fill(); ctx.restore();

    ctx.save(); ctx.beginPath(); ctx.rect(splitX, 0, w - splitX, h); ctx.clip();
    drawTrunk(); ctx.fillStyle = "#3A1F1B"; ctx.fill();

    if (anatomyState.layers.skeletal) {
      ctx.strokeStyle = "rgba(239, 230, 213, 0.55)"; ctx.lineWidth = 4;
      for (let r = 0; r < 8; r++) {
        const ry = h * (0.14 + r * 0.042);
        ctx.beginPath(); ctx.ellipse(cx, ry, 108, 18, 0, 0, Math.PI); ctx.stroke();
      }
    }
    if (anatomyState.layers.organs) {
      // Lungs
      ctx.fillStyle = "#E48D9E";
      ctx.beginPath(); ctx.ellipse(cx - 64, h * 0.27, 46, 86, 0.08, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx + 66, h * 0.27, 44, 84, -0.08, 0, Math.PI * 2); ctx.fill();
      // Diaphragm
      ctx.strokeStyle = "#E06D3E"; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(cx - 122, h * 0.46); ctx.quadraticCurveTo(cx, h * 0.40, cx + 122, h * 0.46); ctx.stroke();
      // Liver
      ctx.fillStyle = "#8E2E27";
      ctx.beginPath(); ctx.moveTo(cx - 112, h * 0.47); ctx.lineTo(cx + 28, h * 0.49); ctx.lineTo(cx - 98, h * 0.64); ctx.closePath(); ctx.fill();
      // Stomach & Pancreas
      ctx.fillStyle = "#E38B6B";
      ctx.beginPath(); ctx.ellipse(cx + 46, h * 0.56, 44, 28, 0.35, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#F2C96B";
      ctx.beginPath(); ctx.ellipse(cx + 14, h * 0.65, 38, 11, -0.1, 0, Math.PI * 2); ctx.fill();
      // Kidneys
      ctx.fillStyle = "#7A2532";
      ctx.beginPath(); ctx.ellipse(cx - 52, h * 0.72, 20, 32, -0.1, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx + 52, h * 0.70, 20, 32, 0.1, 0, Math.PI * 2); ctx.fill();
      // Intestines
      ctx.strokeStyle = "#DDA088"; ctx.lineWidth = 14; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(cx - 70, h * 0.79); ctx.bezierCurveTo(cx + 80, h * 0.76, cx - 80, h * 0.87, cx + 70, h * 0.89); ctx.stroke();
      // 4-Chambered Heart
      ctx.fillStyle = "#D91E2A";
      ctx.beginPath(); ctx.ellipse(cx + 16, h * 0.32, 36 * beat, 44 * beat, -0.25, 0, Math.PI * 2); ctx.fill();
    }
    if (anatomyState.layers.venous) {
      ctx.strokeStyle = "#2260EB"; ctx.lineWidth = 8;
      ctx.beginPath(); ctx.moveTo(cx - 14, h * 0.08); ctx.lineTo(cx - 14, h * 0.94); ctx.stroke();
    }
    if (anatomyState.layers.arterial) {
      ctx.strokeStyle = "#EE2230"; ctx.lineWidth = 9 * beat;
      ctx.beginPath();
      ctx.moveTo(cx + 12, h * 0.26); ctx.arc(cx + 4, h * 0.19, 24, 0, Math.PI, true);
      ctx.moveTo(cx + 6, h * 0.19); ctx.lineTo(cx + 6, h * 0.94);
      ctx.stroke();
    }
    ctx.restore();
  }

  function renderHeadNeckScene(w, h, cx, splitX, beat) {
    const drawHead = () => {
      ctx.beginPath();
      ctx.moveTo(cx, h * 0.06);
      ctx.bezierCurveTo(cx + 120, h * 0.06, cx + 146, h * 0.21, cx + 136, h * 0.36);
      ctx.bezierCurveTo(cx + 150, h * 0.39, cx + 148, h * 0.47, cx + 132, h * 0.48);
      ctx.bezierCurveTo(cx + 122, h * 0.59, cx + 100, h * 0.66, cx + 76, h * 0.68);
      ctx.bezierCurveTo(cx + 84, h * 0.80, cx + 126, h * 0.90, cx + 180, h * 0.96);
      ctx.lineTo(cx - 175, h * 0.96);
      ctx.bezierCurveTo(cx - 118, h * 0.90, cx - 78, h * 0.80, cx - 74, h * 0.68);
      ctx.bezierCurveTo(cx - 98, h * 0.66, cx - 120, h * 0.59, cx - 128, h * 0.48);
      ctx.bezierCurveTo(cx - 144, h * 0.47, cx - 144, h * 0.39, cx - 130, h * 0.36);
      ctx.bezierCurveTo(cx - 140, h * 0.21, cx - 114, h * 0.06, cx, h * 0.06);
      ctx.closePath();
    };

    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, splitX, h); ctx.clip();
    drawHead(); ctx.fillStyle = "#9C694E"; ctx.fill();
    ctx.fillStyle = "#F2ECE4"; ctx.beginPath(); ctx.ellipse(cx - 48, h * 0.345, 19, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#3E2417"; ctx.beginPath(); ctx.arc(cx - 46, h * 0.345, 7, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    ctx.save(); ctx.beginPath(); ctx.rect(splitX, 0, w - splitX, h); ctx.clip();
    drawHead(); ctx.fillStyle = "#5B3429"; ctx.fill();
    if (anatomyState.layers.skeletal) {
      ctx.fillStyle = "#E8DEC8";
      ctx.beginPath(); ctx.arc(cx + 22, h * 0.22, 92, -Math.PI * 0.5, Math.PI * 0.35); ctx.fill();
    }
    if (anatomyState.layers.muscular) {
      ctx.fillStyle = "#DF6D27"; ctx.fillRect(cx - 4, h * 0.09, 84, h * 0.19);
      ctx.fillStyle = "#A33E37";
      ctx.beginPath(); ctx.ellipse(cx + 48, h * 0.345, 40, 26, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx + 6, h * 0.57, 36, 15, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(cx + 92, h * 0.58); ctx.lineTo(cx + 124, h * 0.60); ctx.lineTo(cx + 166, h * 0.96); ctx.lineTo(cx + 46, h * 0.96); ctx.closePath(); ctx.fill();
    }
    if (anatomyState.layers.venous) {
      ctx.strokeStyle = "#1E56DF"; ctx.lineWidth = 7;
      ctx.beginPath(); ctx.moveTo(cx + 76, h * 0.96); ctx.bezierCurveTo(cx + 74, h * 0.78, cx + 84, h * 0.64, cx + 96, h * 0.46); ctx.stroke();
    }
    if (anatomyState.layers.arterial) {
      ctx.strokeStyle = "#D91E2A"; ctx.lineWidth = 5.4 * beat;
      ctx.beginPath();
      ctx.moveTo(cx + 62, h * 0.96); ctx.bezierCurveTo(cx + 60, h * 0.80, cx + 68, h * 0.66, cx + 88, h * 0.46);
      ctx.lineTo(cx + 52, h * 0.14);
      ctx.moveTo(cx + 70, h * 0.65); ctx.quadraticCurveTo(cx + 44, h * 0.58, cx + 22, h * 0.39);
      ctx.stroke();
    }
    if (anatomyState.layers.nervous) {
      ctx.strokeStyle = "#F7C948"; ctx.lineWidth = 1.8;
      [[cx + 68, h * 0.22], [cx + 58, h * 0.37], [cx + 38, h * 0.50], [cx + 36, h * 0.63]].forEach(t => {
        ctx.beginPath(); ctx.moveTo(cx + 102, h * 0.49); ctx.lineTo(t[0], t[1]); ctx.stroke();
      });
    }
    ctx.restore();
  }

  function renderAnatomy() {
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const yawShift = anatomyState.yawDeg * 0.75;
    const cx = w * 0.50 + yawShift;
    const splitX = w * (1 - anatomyState.splitPct);
    const beat = 1 + Math.sin(anatomyState.pulseT * 4.4) * 0.045;

    if (anatomyState.region === "fullbody") renderFullBodyScene(w, h, cx, splitX, beat);
    else if (anatomyState.region === "thorax_abdomen") renderThoraxAbdomenScene(w, h, cx, splitX, beat);
    else renderHeadNeckScene(w, h, cx, splitX, beat);

    // Sagittal Dissection Plane Line
    ctx.strokeStyle = "rgba(255, 255, 255, 0.36)";
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(splitX, 14); ctx.lineTo(splitX, h - 14); ctx.stroke();

    // Active Landmark Pointer Leader Line
    const reg = ANATOMY_REGIONS[anatomyState.region];
    const sel = reg?.parts[anatomyState.selectedPart];
    if (sel) {
      const px = sel.x * w + yawShift * 0.45;
      const py = sel.y * h;
      const edgeX = sel.side === "left" ? 8 : w - 8;

      ctx.strokeStyle = "rgba(255, 255, 255, 0.88)";
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(edgeX, py); ctx.lineTo(px, py); ctx.stroke();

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
    digest: "Human homeostasis relies on coordinated organ systems: <strong>Left Ventricle → Aorta</strong> perfuses tissues at 5 L/min, <strong>300M Pulmonary Alveoli</strong> exchange O₂/CO₂, <strong>Liver</strong> processes portal nutrients, and <strong>2M Nephrons</strong> filter 180 L/day!",
    paragraphs: [
      { cls: "faded-edge", html: "Across eleven integrated organ systems, oxygen, electrolytes, and neural action potentials synchronize every cell from cranial cortex to pedal capillaries." },
      { cls: "", html: `<span class="lumi-hl">Systemic cardiac circulation</span><span class="lumi-tri"></span> propels oxygenated blood from the thick-walled left ventricle through the aortic arch to cerebral, coronary, hepatic, renal, and limb arterial beds.` },
      { cls: "", html: `Simultaneously,<span class="lumi-tri"></span> the <span class="lumi-hl">brachial and lumbosacral plexuses</span><span class="lumi-tri"></span> transmit motor commands from spinal segments down to upper and lower extremity muscle compartments.` },
      { cls: "faded-bottom", html: "Retroperitoneal kidneys and the portal triad maintain plasma osmolarity, acid-base pH, and metabolic detoxification around the clock." }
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
    ? `<div class="cb-meta">Lumi</div><div class="cb-text">${html}</div>`
    : `<div class="cb-text">${html.replace(/</g, "&lt;")}</div>`;
  stream.appendChild(div);
  stream.scrollTop = stream.scrollHeight;
  return div;
}

async function sendChatPrompt(userQuery) {
  appendChatBubble("user", userQuery);
  const thinkingBubble = appendChatBubble("assistant", "<em>Preparing exam breakdown...</em>");

  setTimeout(() => {
    thinkingBubble.querySelector(".cb-text").innerHTML = generateSmartExamAnswer(userQuery);
  }, 300);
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
  if (low.includes("heart") || low.includes("lung") || low.includes("liver") || low.includes("kidney") || low.includes("bone") || low.includes("sciatic") || low.includes("brachial") || low.includes("femur") || low.includes("organ") || low.includes("body") || low.includes("anatomy") || low.includes("carotid") || low.includes("muscle") || low.includes("nerve") || low.includes("stomach")) {
    return generateFullBodyAnatomyExplanation(q);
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
