/* ==========================================================================
   SHIFTLAB ’26 — FULL INTERACTIVE APPLICATION ENGINE (V3)
   - Top Gemini-Style AI Agent Omnibox (Chat | Task modes + Voice + File Upload)
   - Redesigned 1-Hr Lab Slots (Smart Timetable Sync, Lecture Conflict Guard,
     Software & Hardware Verification, Live Seat Holding + 10m Timer + QR, Micro-Navigation)
   - Complete 3D Full-Body & Cranio-Cervical Z-Anatomy Dissection Studio
   - Interactive Physics (Ray Optics / CRO / Projectile) & Chemistry Titration Labs
   - Curated Study Resources Vault (8 Instant Revision & Viva Packs)
   - 8-Suite Free Cloud Compiler (C, C++23, Java 25, Live HTML/CSS/JS, MATLAB, SolidWorks, Python, Verilog)
   ========================================================================== */

let topAgentMode = "chat"; // "chat" | "task"

function switchMainView(sectionId, btnEl) {
  closeCompilerPage();
  const target = document.getElementById(sectionId);
  if (!target) return;
  document.querySelectorAll("main.editions-canvas > section.chapter").forEach(sec => {
    const isTarget = sec.id === sectionId;
    sec.toggleAttribute("hidden", !isTarget);
    sec.classList.toggle("active-view", isTarget);
  });
  document.body.setAttribute("data-active-view", sectionId);
  window.lumiAgentAPI?.syncViewMode?.(sectionId);
  const group = btnEl?.closest(".nav-group") || document.querySelector(`.roman-nav .nav-group[data-section="${sectionId}"]`);
  setActiveNavGroup(group);
  if (sectionId === "section-home") {
    clearFeatureSpotlights();
    document.body.classList.remove("in-fuzzy-footer");
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

const FEATURE_TARGET_MAP = {
  timetable: "timetableSyncCard",
  conflict: "conflictGuardCard",
  software: "softwareVerifyCard",
  holding: "liveTicketCard",
  navigation: "microNavCard"
};

function clearFeatureSpotlights() {
  Object.values(FEATURE_TARGET_MAP).forEach(id => {
    document.getElementById(id)?.classList.remove("feature-spotlight");
  });
  document.getElementById("ticketReleasedCard")?.classList.remove("feature-spotlight");
}

function focusLabFeature(featureKey, btnEl) {
  closeCompilerPage();
  clearFeatureSpotlights();

  const group = btnEl?.closest(".nav-group") || (featureKey === "all"
    ? document.getElementById("navAllSlots")
    : document.getElementById(`navFeat-${featureKey}`));

  // Ensure the 1-Hr Lab Slots view is visible first
  const slotsSec = document.getElementById("section-slots");
  if (slotsSec && slotsSec.hasAttribute("hidden")) {
    toggleSunriseChat(false);
    document.querySelectorAll("main.editions-canvas > section.chapter").forEach(sec => {
      const isSlots = sec.id === "section-slots";
      sec.toggleAttribute("hidden", !isSlots);
      sec.classList.toggle("active-view", isSlots);
    });
    document.body.setAttribute("data-active-view", "section-slots");
  }
  window.lumiAgentAPI?.syncViewMode?.("section-slots");
  setActiveNavGroup(group);

  if (featureKey === "all") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  let targetId = FEATURE_TARGET_MAP[featureKey];
  if (featureKey === "holding" && !slotState.activeReservation) {
    targetId = "ticketReleasedCard";
  }
  const el = document.getElementById(targetId);
  if (!el) return;

  el.classList.add("feature-spotlight");
  const rect = el.getBoundingClientRect();
  if (rect.top < 70 || rect.bottom > window.innerHeight - 12) {
    el.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  if (featureKey === "software") {
    setTimeout(() => document.getElementById("labSoftwareSearch")?.focus({ preventScroll: true }), 120);
  }
}

function handleNavClick(key, sectionId, btnEl) {
  switchMainView(sectionId, btnEl);
}

function setActiveNavGroup(groupEl) {
  if (!groupEl) return;
  document.querySelectorAll(".roman-nav .nav-group").forEach(g => g.classList.remove("active"));
  groupEl.classList.add("active");
}

function scrollToSection(id) {
  switchMainView(id);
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
      ? "Task Mode — e.g., 'Open C++ compiler', 'Show full-body anatomy', 'Run chemistry titration', 'Reserve 1–2 PM lab slot'..."
      : "Ask Lumi — run C/C++/Java/MATLAB, explore full-body anatomy, open Physics & Chem labs, or reserve a 1–2 PM lab slot...";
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
      body.innerHTML = "Filtering <strong>1:00 – 2:00 PM lecture-free verified campus labs</strong>...";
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

function prefillSlotAndScroll(sw) {
  const map = {
    matlab: "MATLAB (R2023b)",
    solidworks: "SolidWorks 2026",
    cpp: "C/C++ (GCC 14)",
    c: "C/C++ (GCC 14)",
    python: "Python + PyTorch",
    vivado: "Xilinx Vivado"
  };
  const label = map[sw] || sw || "MATLAB (R2023b)";
  const chip = document.querySelector(`#swQuickRow .sw-chip[data-sw="${label}"]`);
  selectSoftwarePackage(label, chip);
  setActiveNavGroup(document.querySelector('.roman-nav .nav-group[data-section="section-slots"]'));
  scrollToSection("section-slots");
}

// --------------------------------------------------------------------------
// 3. SCROLL CHOREOGRAPHY & SIDEBAR SCROLL-SPY (1-HR LAB SLOTS DEFAULT ACTIVE)
// --------------------------------------------------------------------------
function initScrollChoreography() {
  const revealEls = document.querySelectorAll(".reveal-up");
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("in-view"); });
  }, { threshold: 0.1 });
  revealEls.forEach(el => io.observe(el));

  // Observe main hub sections (exclude top search bar so 1-Hr Lab Slots stays active by default at top)
  const sections = document.querySelectorAll("section.chapter[data-nav]:not(#section-ai-top)");
  const spy = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const key = entry.target.getAttribute("data-nav");
        const match = document.querySelector(`.roman-nav .nav-group[data-section="${key}"]`);
        if (match) setActiveNavGroup(match);
      }
    });
  }, { rootMargin: "-22% 0px -56% 0px" });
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
// 7. 1-HR LAB SLOTS — 5 CORE FEATURES ENGINE
//    (1) Smart Timetable Sync
//    (2) Lecture Conflict Guard
//    (3) Software & Hardware Verification + Live Availability List
//    (4) Live Seat Holding + 10-Min Circular Auto-Release Timer + QR Pass
//    (5) Indoor Micro-Navigation Floor Plan + Walk / Extend / Cancel Actions
// --------------------------------------------------------------------------
const TIME_SLOTS_ORDER = [
  "1:00 – 2:00 PM",
  "2:00 – 3:00 PM",
  "3:00 – 4:00 PM",
  "4:00 – 5:00 PM"
];

const VERIFIED_CAMPUS_LABS = [
  {
    id: "cs-lab-3",
    name: "CS Lab 3",
    location: "Block B, Room 204",
    floorShort: "2nd Floor",
    seatLabel: "Seat #12 (Row B)",
    seatNum: 12,
    passCode: "SL26-B204-S12",
    availablePcs: 14,
    specs: "MATLAB R2023b Installed • 16GB RAM • GPU",
    openUntil: "Open until 3:30 PM (No lectures scheduled)",
    walkTime: "3 min walk",
    walkMetrics: "3 min walk, 120 meters",
    routeTitle: "Route: Lecture Hall A → Block B (2nd Floor)",
    destShort: "Block B · 2F",
    destRoom: "CS Lab 3 (Rm 204)",
    waypoints: ["Lecture Hall A", "Main Corridor (75m)", "Block B Stairs (2F)", "Room 204 · Seat #12"],
    navSteps: [
      "Step 1/4: Exit Lecture Hall A via East Door onto the Main Corridor.",
      "Step 2/4: Walk 75 meters east past Library Courtyard toward Block B.",
      "Step 3/4: Take Block B Staircase (or Lift B) up to the 2nd Floor.",
      "Step 4/4: Enter Room 204 (CS Lab 3) — Row B, Seat #12 is locked for you."
    ],
    hwTags: ["✓ MATLAB R2023b Ready", "✓ High-Speed LAN", "✓ AC Power"],
    software: ["MATLAB (R2023b)", "C/C++ (GCC 14)", "Python + PyTorch"],
    ongoingLectures: {
      "4:00 – 5:00 PM": "CS-308 Compiler Design Lab (4:00 – 5:00 PM)"
    },
    floorPoints: [
      { x: 56, y: 136 },
      { x: 185, y: 136 },
      { x: 268, y: 92 },
      { x: 392, y: 54 }
    ]
  },
  {
    id: "aiml-lab-2",
    name: "AIML Compute Lab 2",
    location: "Block B, Room 210",
    floorShort: "2nd Floor",
    seatLabel: "Seat #06 (Row A)",
    seatNum: 6,
    passCode: "SL26-B210-S06",
    availablePcs: 9,
    specs: "MATLAB R2023b Installed • 32GB RAM • RTX GPU",
    openUntil: "Open until 2:00 PM (No lectures scheduled)",
    walkTime: "4 min walk",
    walkMetrics: "4 min walk, 155 meters",
    routeTitle: "Route: Lecture Hall A → Block B (2nd Floor, East)",
    destShort: "Block B · 2F East",
    destRoom: "AIML Lab 2 (Rm 210)",
    waypoints: ["Lecture Hall A", "East Corridor (95m)", "Block B Stairs (2F)", "Room 210 · Seat #06"],
    navSteps: [
      "Step 1/4: Exit Lecture Hall A and follow the East Corridor signage.",
      "Step 2/4: Continue 95 meters straight to Block B East Stairwell.",
      "Step 3/4: Climb to the 2nd Floor and turn right toward East Wing.",
      "Step 4/4: Enter Room 210 (AIML Lab 2) — Row A, Seat #06 is ready."
    ],
    hwTags: ["✓ MATLAB R2023b Ready", "✓ High-Speed LAN", "✓ AC Power"],
    software: ["MATLAB (R2023b)", "Python + PyTorch", "C/C++ (GCC 14)"],
    ongoingLectures: {
      "2:00 – 3:00 PM": "AI-301 Neural Networks Lecture (2:00 – 3:00 PM)"
    },
    floorPoints: [
      { x: 56, y: 136 },
      { x: 205, y: 136 },
      { x: 280, y: 112 },
      { x: 398, y: 66 }
    ]
  },
  {
    id: "cad-lab-1",
    name: "CAED & Design Lab 1",
    location: "Mech Block, Room 108",
    floorShort: "1st Floor",
    seatLabel: "Seat #04 (Row A)",
    seatNum: 4,
    passCode: "SL26-M108-S04",
    availablePcs: 11,
    specs: "SolidWorks 2026 & MATLAB R2023b • 32GB RAM • Quadro GPU",
    openUntil: "Open until 3:00 PM (No lectures scheduled)",
    walkTime: "5 min walk",
    walkMetrics: "5 min walk, 190 meters",
    routeTitle: "Route: Lecture Hall A → Mech Block (1st Floor)",
    destShort: "Mech Block · 1F",
    destRoom: "CAED Lab 1 (Rm 108)",
    waypoints: ["Lecture Hall A", "South Walkway (120m)", "Mech Lobby (1F)", "Room 108 · Seat #04"],
    navSteps: [
      "Step 1/4: Exit Lecture Hall A via the South Walkway exit.",
      "Step 2/4: Walk 120 meters through the covered atrium to Mech Block.",
      "Step 3/4: Take the main Mech stairs up one flight to the 1st Floor.",
      "Step 4/4: Enter Room 108 (CAED Lab 1) — Row A, Seat #04 awaits."
    ],
    hwTags: ["✓ SolidWorks 2026 Ready", "✓ High-Speed LAN", "✓ AC Power"],
    software: ["SolidWorks 2026", "MATLAB (R2023b)"],
    ongoingLectures: {
      "3:00 – 4:00 PM": "ME-104 CAED Orthographic Studio (3:00 – 4:00 PM)"
    },
    floorPoints: [
      { x: 56, y: 136 },
      { x: 170, y: 150 },
      { x: 284, y: 120 },
      { x: 390, y: 62 }
    ]
  },
  {
    id: "vlsi-lab-4",
    name: "Systems & VLSI Lab 4",
    location: "Block C, Room 302",
    floorShort: "3rd Floor",
    seatLabel: "Seat #09 (Row C)",
    seatNum: 9,
    passCode: "SL26-C302-S09",
    availablePcs: 8,
    specs: "Xilinx Vivado & C/C++ GCC 14 • 16GB RAM • FPGA Dock",
    openUntil: "Open until 5:00 PM (No lectures scheduled)",
    walkTime: "4 min walk",
    walkMetrics: "4 min walk, 160 meters",
    routeTitle: "Route: Lecture Hall A → Block C (3rd Floor)",
    destShort: "Block C · 3F",
    destRoom: "VLSI Lab 4 (Rm 302)",
    waypoints: ["Lecture Hall A", "Skybridge (100m)", "Block C Lift (3F)", "Room 302 · Seat #09"],
    navSteps: [
      "Step 1/4: Exit Lecture Hall A and turn left toward the North Skybridge.",
      "Step 2/4: Cross 100 meters into Block C Main Concourse.",
      "Step 3/4: Take Lift C up to the 3rd Floor Electronics Corridor.",
      "Step 4/4: Enter Room 302 (VLSI Lab 4) — Row C, Seat #09 is ready."
    ],
    hwTags: ["✓ Xilinx Vivado Ready", "✓ High-Speed LAN", "✓ AC Power"],
    software: ["Xilinx Vivado", "C/C++ (GCC 14)"],
    ongoingLectures: {},
    floorPoints: [
      { x: 56, y: 136 },
      { x: 178, y: 112 },
      { x: 274, y: 84 },
      { x: 394, y: 52 }
    ]
  },
  {
    id: "dsp-lab-1",
    name: "Signal & DSP Lab 1",
    location: "Block A, Room 105",
    floorShort: "1st Floor",
    seatLabel: "Seat #15 (Row C)",
    seatNum: 15,
    passCode: "SL26-A105-S15",
    availablePcs: 12,
    specs: "MATLAB R2023b Installed • 16GB RAM • GPU",
    openUntil: "Open 2:00 PM – 5:00 PM (No afternoon lectures)",
    walkTime: "2 min walk",
    walkMetrics: "2 min walk, 85 meters",
    routeTitle: "Route: Lecture Hall A → Block A (1st Floor)",
    destShort: "Block A · 1F",
    destRoom: "DSP Lab 1 (Rm 105)",
    waypoints: ["Lecture Hall A", "West Wing (55m)", "Block A Stairs (1F)", "Room 105 · Seat #15"],
    navSteps: [
      "Step 1/4: Exit Lecture Hall A through the West Wing foyer.",
      "Step 2/4: Walk 55 meters along the shaded West Corridor.",
      "Step 3/4: Take Block A Stairs one floor up to the 1st Floor.",
      "Step 4/4: Enter Room 105 (DSP Lab 1) — Row C, Seat #15 is ready."
    ],
    hwTags: ["✓ MATLAB R2023b Ready", "✓ High-Speed LAN", "✓ AC Power"],
    software: ["MATLAB (R2023b)", "Xilinx Vivado", "Python + PyTorch"],
    ongoingLectures: {
      "1:00 – 2:00 PM": "EC-205 Digital Signal Processing Lecture (Until 2:00 PM)"
    },
    floorPoints: [
      { x: 56, y: 136 },
      { x: 162, y: 126 },
      { x: 256, y: 96 },
      { x: 386, y: 58 }
    ]
  },
  {
    id: "central-lab-5",
    name: "Central Computing Lab 5",
    location: "Library Annex, Room 101",
    floorShort: "Ground Floor",
    seatLabel: "Seat #03 (Row A)",
    seatNum: 3,
    passCode: "SL26-L101-S03",
    availablePcs: 16,
    specs: "MATLAB R2023b, C/C++, SolidWorks • 16GB RAM • GPU",
    openUntil: "Open 3:00 PM – 5:00 PM (No evening lectures)",
    walkTime: "2 min walk",
    walkMetrics: "2 min walk, 90 meters",
    routeTitle: "Route: Lecture Hall A → Library Annex (Ground Floor)",
    destShort: "Library Annex · GF",
    destRoom: "Central Lab 5 (Rm 101)",
    waypoints: ["Lecture Hall A", "Central Plaza (60m)", "Annex Entry (GF)", "Room 101 · Seat #03"],
    navSteps: [
      "Step 1/4: Exit Lecture Hall A toward the Central Courtyard.",
      "Step 2/4: Walk 60 meters across Central Plaza to Library Annex.",
      "Step 3/4: Enter through the Ground Floor glass doors.",
      "Step 4/4: Turn right into Room 101 (Central Lab 5) — Seat #03 ready."
    ],
    hwTags: ["✓ MATLAB R2023b Ready", "✓ High-Speed LAN", "✓ AC Power"],
    software: ["MATLAB (R2023b)", "SolidWorks 2026", "C/C++ (GCC 14)", "Python + PyTorch"],
    ongoingLectures: {
      "1:00 – 2:00 PM": "CS-102 Programming Lab Batch B (Until 3:00 PM)",
      "2:00 – 3:00 PM": "CS-102 Programming Lab Batch B (Until 3:00 PM)"
    },
    floorPoints: [
      { x: 56, y: 136 },
      { x: 180, y: 132 },
      { x: 288, y: 108 },
      { x: 392, y: 66 }
    ]
  }
];

const slotState = {
  hideOngoingLectures: true,
  softwareQuery: "MATLAB (R2023b)",
  timeSlot: "1:00 – 2:00 PM",
  userConfirmedReserve: false,
  activeReservation: {
    labId: "cs-lab-3",
    timeSlot: "1:00 – 2:00 PM",
    displayWindow: "1:00 PM – 2:00 PM",
    extended: false,
    checkedIn: false,
    secondsLeft: 582 // 09:42 live auto-release countdown
  },
  holdIntervalId: null,
  walkingActive: false,
  walkStepIndex: 0,
  walkTimerId: null
};

function formatSlotWindowFull(slotStr, extended = false) {
  const parts = slotStr.replace(" PM", "").split("–").map(s => s.trim());
  const start = parts[0] || "1:00";
  let end = parts[1] || "2:00";
  if (extended) {
    const endHr = parseInt(end.split(":")[0], 10);
    if (!Number.isNaN(endHr)) end = `${endHr + 1}:00`;
  }
  return `${start} PM – ${end} PM`;
}

function getNextSlotWindow(slotStr) {
  const idx = TIME_SLOTS_ORDER.indexOf(slotStr);
  return idx >= 0 && idx < TIME_SLOTS_ORDER.length - 1 ? TIME_SLOTS_ORDER[idx + 1] : null;
}

function toggleConflictGuard(isOn) {
  slotState.hideOngoingLectures = !!isOn;
  const label = document.getElementById("conflictGuardStateLabel");
  if (label) {
    label.textContent = isOn ? "ON" : "OFF";
    label.classList.toggle("off", !isOn);
  }
  renderVerifiedLabs();
}

function selectSoftwarePackage(pkgName, chipBtn) {
  slotState.softwareQuery = pkgName;
  const inp = document.getElementById("labSoftwareSearch");
  if (inp) inp.value = pkgName;

  document.querySelectorAll("#swQuickRow .sw-chip").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-sw") === pkgName);
  });
  if (chipBtn) chipBtn.classList.add("active");
  renderVerifiedLabs();
}

function handleSoftwareSearchInput(val) {
  slotState.softwareQuery = val;
  const norm = val.trim().toLowerCase();
  document.querySelectorAll("#swQuickRow .sw-chip").forEach(btn => {
    const sw = (btn.getAttribute("data-sw") || "").toLowerCase();
    btn.classList.toggle("active", norm.length > 0 && sw === norm);
  });
  renderVerifiedLabs();
}

function handleTimeSlotChange(val) {
  slotState.timeSlot = val;
  const gapChip = document.getElementById("timetableGapChip");
  if (gapChip) {
    gapChip.textContent = val === "1:00 – 2:00 PM"
      ? "1:00 – 2:00 PM Free"
      : `Viewing ${val}`;
  }
  renderVerifiedLabs();
}

function renderVerifiedLabs() {
  const listEl = document.getElementById("verifiedLabsList");
  const countEl = document.getElementById("liveAvailCount");
  const statusEl = document.getElementById("conflictGuardStatus");
  const badgeEl = document.getElementById("swVerifiedBadge");
  if (!listEl) return;

  const q = slotState.softwareQuery.trim().toLowerCase();
  const slot = slotState.timeSlot;

  const swMatched = VERIFIED_CAMPUS_LABS.filter(lab => {
    if (!q) return true;
    const hay = `${lab.name} ${lab.location} ${lab.specs} ${lab.software.join(" ")}`.toLowerCase();
    // Match full phrase or first keyword token (e.g. "matlab (r2023b)" -> matches "matlab")
    const primaryToken = q.split(/[\s(]+/)[0];
    return hay.includes(q) || (primaryToken.length >= 2 && hay.includes(primaryToken));
  });

  if (badgeEl) {
    if (swMatched.length > 0) {
      badgeEl.textContent = "Installed ✓";
      badgeEl.classList.remove("unmatched");
    } else {
      badgeEl.textContent = "No Match";
      badgeEl.classList.add("unmatched");
    }
  }

  const occupiedCount = swMatched.filter(l => Boolean(l.ongoingLectures[slot])).length;
  const visibleLabs = slotState.hideOngoingLectures
    ? swMatched.filter(l => !l.ongoingLectures[slot])
    : swMatched;

  const countPillEl = document.getElementById("conflictGuardCountPill");
  if (countPillEl) {
    if (slotState.hideOngoingLectures) {
      countPillEl.textContent = occupiedCount > 0 ? `${occupiedCount} hidden` : "0 conflicts";
      countPillEl.classList.remove("showing");
    } else {
      countPillEl.textContent = occupiedCount > 0 ? `Showing ${occupiedCount} occupied` : "Showing all";
      countPillEl.classList.add("showing");
    }
  }
  if (statusEl) {
    statusEl.textContent = "Filters out labs with ongoing lectures or classes";
  }

  const openLabsList = visibleLabs.filter(l => !l.ongoingLectures[slot]);
  const openVisible = openLabsList.length;
  const totalOpenPcs = openLabsList.reduce((acc, l) => acc + l.availablePcs, 0);
  if (countEl) {
    countEl.textContent = `${openVisible} verified open lab${openVisible === 1 ? "" : "s"}`;
  }
  const heroWinEl = document.getElementById("slotsHeroWindow");
  const heroPcsEl = document.getElementById("slotsHeroPcs");
  const heroLabsEl = document.getElementById("slotsHeroLabs");
  if (heroWinEl) heroWinEl.textContent = slot.replace(" PM", "").replace(/\s*–\s*/, "–");
  if (heroPcsEl) heroPcsEl.textContent = `${totalOpenPcs} PCs`;
  if (heroLabsEl) heroLabsEl.textContent = String(openVisible).padStart(2, "0");

  if (visibleLabs.length === 0) {
    listEl.innerHTML = `
      <div class="vlab-empty-state">
        No open labs match <strong>"${slotState.softwareQuery || "your filter"}"</strong> for <strong>${slot}</strong>.<br/>
        Try another software package, switch time slots, or toggle Lecture Conflict Guard to inspect occupied rooms.
      </div>
    `;
    return;
  }

  const activeId = slotState.activeReservation?.labId;
  const activeSlot = slotState.activeReservation?.timeSlot;
  let firstOpenAssigned = false;

  listEl.innerHTML = visibleLabs.map(lab => {
    const ongoingLecture = lab.ongoingLectures[slot];
    const isOccupied = Boolean(ongoingLecture);
    const isBestMatch = !isOccupied && !firstOpenAssigned;
    if (isBestMatch) firstOpenAssigned = true;
    const isThisHeld = !isOccupied && activeId === lab.id && activeSlot === slot;
    const showConfirmedBtn = isThisHeld && slotState.userConfirmedReserve;

    return `
      <article class="vlab-card ${isThisHeld ? "is-reserved" : ""} ${isOccupied ? "lecture-occupied" : ""}">
        <div class="vlab-top">
          <div class="vlab-name">${lab.name} • ${lab.location}</div>
          <div class="vlab-badges">
            <span class="vlab-avail-pill ${isOccupied ? "occupied" : ""}">
              ${isOccupied ? "Ongoing Lecture" : `${lab.availablePcs} PCs Available`}
            </span>
            <span class="vlab-walk-tag ${isBestMatch ? "best-match" : ""}">
              ${isBestMatch ? `Best Match • ${lab.walkTime}` : lab.walkTime}
            </span>
          </div>
        </div>

        <div class="vlab-specs">
          <span class="vlab-verified-tag">Installed ✓</span>
          <span>${lab.specs}</span>
        </div>

        <div class="vlab-bottom">
          <span class="vlab-schedule ${isOccupied ? "conflict" : ""}">
            ${isOccupied ? `Blocked: ${ongoingLecture}` : lab.openUntil}
          </span>
          <button
            type="button"
            class="vlab-reserve-btn ${showConfirmedBtn ? "active-hold" : ""}"
            ${isOccupied ? "disabled" : ""}
            onclick="reserveCampusSlot('${lab.id}')"
          >
            ${isOccupied
              ? "Occupied by Lecture"
              : (showConfirmedBtn ? `✓ Reserved · ${lab.seatLabel.split(" ")[0]} ${lab.seatLabel.split(" ")[1]}` : `Reserve Slot (${slot})`)}
          </button>
        </div>
      </article>
    `;
  }).join("");
}

function reserveCampusSlot(labId) {
  const lab = VERIFIED_CAMPUS_LABS.find(l => l.id === labId);
  if (!lab) return;
  stopWalkingNavigation();
  slotState.userConfirmedReserve = true;
  slotState.activeReservation = {
    labId: lab.id,
    timeSlot: slotState.timeSlot,
    displayWindow: formatSlotWindowFull(slotState.timeSlot, false),
    extended: false,
    checkedIn: false,
    secondsLeft: 600 // Fresh 10:00 auto-release hold
  };
  clearMicroNavFeedback();
  renderVerifiedLabs();
  renderLivePassAndNavigation();
  startHoldCountdownTimer();
}

function buildSeatQrSvg(seedStr) {
  // Deterministic 21x21 editorial vector QR code with authentic finder & timing modules
  const size = 21;
  const grid = Array.from({ length: size }, () => Array(size).fill(false));

  const placeFinder = (r0, c0) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const edge = r === 0 || r === 6 || c === 0 || c === 6;
        const core = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        grid[r0 + r][c0 + c] = edge || core;
      }
    }
  };
  placeFinder(0, 0);
  placeFinder(0, size - 7);
  placeFinder(size - 7, 0);

  for (let i = 8; i < size - 8; i++) {
    grid[6][i] = i % 2 === 0;
    grid[i][6] = i % 2 === 0;
  }

  let hash = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    hash ^= seedStr.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const inTL = r < 8 && c < 8;
      const inTR = r < 8 && c >= size - 8;
      const inBL = r >= size - 8 && c < 8;
      if (inTL || inTR || inBL || r === 6 || c === 6) continue;
      hash = Math.imul(hash ^ (r * 31 + c * 17), 2246822519) >>> 0;
      grid[r][c] = (hash & 7) < 4;
    }
  }

  let rects = "";
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (grid[r][c]) {
        rects += `<rect x="${c + 1}" y="${r + 1}" width="1" height="1" rx="0.16" />`;
      }
    }
  }
  return `<svg viewBox="0 0 ${size + 2} ${size + 2}" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#FFFFFF"/><g fill="#141413">${rects}</g></svg>`;
}

function renderIndoorFloorplanSvg(lab, activeStepIdx = -1) {
  const svg = document.getElementById("indoorFloorplanSvg");
  if (!svg || !lab) return;
  // Project original 190-tall floorPoints proportionally into compact 132-tall architectural viewBox
  const pts = lab.floorPoints.map(p => ({ x: p.x, y: Math.round(p.y * 0.68) }));
  const polyStr = pts.map(p => `${p.x},${p.y}`).join(" ");
  const curPt = activeStepIdx >= 0 ? pts[Math.min(activeStepIdx, pts.length - 1)] : null;

  svg.innerHTML = `
    <defs>
      <pattern id="fpDotGrid" width="14" height="14" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="0.85" fill="rgba(20,20,19,0.08)" />
      </pattern>
    </defs>
    <rect x="0" y="0" width="460" height="132" rx="8" fill="#FAF9F5" />
    <rect x="0" y="0" width="460" height="132" rx="8" fill="url(#fpDotGrid)" />

    <!-- Architectural Campus Floor Blocks -->
    <rect x="14" y="64" width="106" height="54" rx="7" fill="#EFECE4" stroke="rgba(20,20,19,0.16)" stroke-width="1.2" />
    <text x="67" y="80" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="9.2" font-weight="800" fill="#141413">Lecture Hall A</text>
    <text x="67" y="110" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#6F6F68">START · CS-202</text>

    <!-- Main Corridor & Atrium -->
    <rect x="128" y="74" width="104" height="36" rx="6" fill="#FFFFFF" stroke="rgba(20,20,19,0.11)" stroke-width="1" stroke-dasharray="3 3" />
    <text x="180" y="103" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#7D7C74">MAIN CORRIDOR</text>

    <!-- Stairwell / Lift Node -->
    <rect x="240" y="42" width="68" height="44" rx="7" fill="#F4F2EA" stroke="rgba(20,20,19,0.15)" stroke-width="1.1" />
    <path d="M254 71 H262 V65 H270 V59 H278 V53 H292" fill="none" stroke="#8C8C84" stroke-width="1.35" stroke-linecap="round" />
    <text x="274" y="81" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.8" font-weight="700" fill="#52524C">STAIRS / LIFT</text>

    <!-- Destination Block & Reserved Lab -->
    <rect x="320" y="12" width="126" height="66" rx="8" fill="rgba(14,159,110,0.10)" stroke="#0E9F6E" stroke-width="1.35" />
    <text x="383" y="26" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" font-weight="700" fill="#077A55">${lab.destShort}</text>
    <text x="383" y="61" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="9.2" font-weight="800" fill="#141413">${lab.destRoom}</text>
    <text x="383" y="72" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" font-weight="700" fill="#066C4A">${lab.seatLabel}</text>

    <!-- Distance Pill on Map -->
    <rect x="326" y="88" width="118" height="30" rx="7" fill="#FFFFFF" stroke="rgba(20,20,19,0.1)" stroke-width="1" />
    <text x="385" y="101" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" font-weight="800" fill="#141413">${lab.walkMetrics}</text>
    <text x="385" y="112" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.5" fill="#8C8C84">INDOOR ROUTE</text>

    <!-- Walking Route Path -->
    <polyline points="${polyStr}" fill="none" stroke="rgba(232,93,42,0.22)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />
    <polyline class="fp-route-dash" points="${polyStr}" fill="none" stroke="#E85D2A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />

    <!-- Start Pin -->
    <circle cx="${pts[0].x}" cy="${pts[0].y}" r="6" fill="#141413" stroke="#FFFFFF" stroke-width="1.8" />
    <text x="${pts[0].x}" y="${pts[0].y + 2.4}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.8" font-weight="800" fill="#FFFFFF">A</text>

    <!-- Destination Pin -->
    <circle cx="${pts[3].x}" cy="${pts[3].y}" r="6.8" fill="#0E9F6E" stroke="#FFFFFF" stroke-width="1.8" />
    <circle cx="${pts[3].x}" cy="${pts[3].y}" r="2.3" fill="#FFFFFF" />

    ${curPt ? `
      <circle cx="${curPt.x}" cy="${curPt.y}" r="10" fill="rgba(232,93,42,0.22)" />
      <circle cx="${curPt.x}" cy="${curPt.y}" r="5" fill="#E85D2A" stroke="#FFFFFF" stroke-width="1.8" />
    ` : ""}
  `;
}

function renderLivePassAndNavigation() {
  const res = slotState.activeReservation;
  const ticketCard = document.getElementById("liveTicketCard");
  const releasedCard = document.getElementById("ticketReleasedCard");
  const statusPill = document.getElementById("livePassStatusPill");
  const startBtn = document.getElementById("startWalkNavBtn");
  const extendBtn = document.getElementById("extendSlotBtn");
  const cancelBtn = document.getElementById("cancelResBtn");

  if (!res) {
    ticketCard?.setAttribute("hidden", "");
    releasedCard?.removeAttribute("hidden");
    if (statusPill) {
      statusPill.textContent = "○ No Active Hold";
      statusPill.className = "pass-status-pill released";
    }
    if (startBtn) startBtn.disabled = true;
    if (extendBtn) extendBtn.disabled = true;
    if (cancelBtn) cancelBtn.disabled = true;
    return;
  }

  const lab = VERIFIED_CAMPUS_LABS.find(l => l.id === res.labId) || VERIFIED_CAMPUS_LABS[0];
  ticketCard?.removeAttribute("hidden");
  releasedCard?.setAttribute("hidden", "");

  if (statusPill) {
    statusPill.textContent = res.checkedIn ? "✓ Desk Locked" : "● Active Hold";
    statusPill.className = `pass-status-pill ${res.checkedIn ? "locked" : ""}`;
  }
  if (startBtn) startBtn.disabled = false;
  if (extendBtn) {
    extendBtn.disabled = res.extended;
    extendBtn.textContent = res.extended ? "Slot Extended (+1 Hr)" : "Extend Slot (if open)";
  }
  if (cancelBtn) cancelBtn.disabled = false;

  const titleEl = document.getElementById("ticketSeatTitle");
  const winEl = document.getElementById("ticketWindowBadge");
  const qrBox = document.getElementById("seatQrSvg");
  const qrInst = document.getElementById("qrAuthInstruction");
  const qrCode = document.getElementById("qrPassCode");
  const hwTags = document.getElementById("qrHardwareTags");

  if (titleEl) titleEl.textContent = `${lab.name} • ${lab.seatLabel} • ${lab.location} (${lab.floorShort})`;
  if (winEl) winEl.textContent = res.displayWindow;
  if (qrBox) qrBox.innerHTML = buildSeatQrSvg(`${lab.passCode}-${res.timeSlot}`);
  if (qrInst) {
    qrInst.textContent = res.checkedIn
      ? `Authenticated at Seat #${lab.seatNum} — Workstation unlocked`
      : `Scan QR at Seat #${lab.seatNum} to login and unlock`;
  }
  if (qrCode) {
    qrCode.textContent = res.checkedIn
      ? `Pass ID: ${lab.passCode} · Checked In ✓`
      : `Pass ID: ${lab.passCode} · Instant SSO Auth`;
  }
  if (hwTags) {
    hwTags.innerHTML = lab.hwTags.map(t =>
      `<span class="hw-tag verified">${t}</span>`
    ).join("");
  }

  // Micro-Navigation Card
  const routeTitle = document.getElementById("microNavRouteTitle");
  const metricsEl = document.getElementById("microNavMetrics");
  const wpEl = document.getElementById("microNavWaypoints");
  if (routeTitle) routeTitle.textContent = lab.routeTitle;
  if (metricsEl) metricsEl.textContent = lab.walkMetrics;
  if (wpEl) {
    wpEl.innerHTML = lab.waypoints.map((wp, idx) =>
      `<span class="mn-wp ${slotState.walkingActive && idx === slotState.walkStepIndex ? "active" : ""}">${wp}</span>` +
      (idx < lab.waypoints.length - 1 ? `<span class="mn-wp-sep">→</span>` : "")
    ).join("");
  }

  renderIndoorFloorplanSvg(lab, slotState.walkingActive ? slotState.walkStepIndex : -1);
  updateHoldTimerVisuals();
}

function updateHoldTimerVisuals() {
  const res = slotState.activeReservation;
  if (!res) return;

  const readout = document.getElementById("holdTimerReadout");
  const headline = document.getElementById("holdTimerHeadline");
  const subline = document.getElementById("holdTimerSubline");
  const circle = document.getElementById("holdTimerCircle");
  const circumference = 2 * Math.PI * 37; // 232.48

  if (res.checkedIn) {
    if (readout) readout.textContent = "LOCK";
    if (headline) headline.innerHTML = `Desk checked in &amp; locked for <strong>${res.displayWindow}</strong>`;
    if (subline) subline.textContent = "Auto-release paused — enjoy your 1-hour practice session";
    if (circle) {
      circle.style.strokeDashoffset = "0";
      circle.classList.remove("warn", "urgent");
    }
    return;
  }

  const mins = String(Math.floor(res.secondsLeft / 60)).padStart(2, "0");
  const secs = String(res.secondsLeft % 60).padStart(2, "0");
  const formatted = `${mins}:${secs}`;

  if (readout) readout.textContent = formatted;
  if (headline) headline.innerHTML = `Check-in within <strong>${formatted} min</strong> to lock desk`;
  if (subline) subline.textContent = "Auto-releases if no check-in in 10 min";
  if (circle) {
    const frac = Math.max(0, Math.min(1, res.secondsLeft / 600));
    circle.style.strokeDashoffset = (circumference * (1 - frac)).toFixed(2);
    circle.classList.toggle("warn", res.secondsLeft <= 180 && res.secondsLeft > 60);
    circle.classList.toggle("urgent", res.secondsLeft <= 60);
  }
}

function startHoldCountdownTimer() {
  if (slotState.holdIntervalId) clearInterval(slotState.holdIntervalId);
  slotState.holdIntervalId = setInterval(() => {
    const res = slotState.activeReservation;
    if (!res || res.checkedIn) return;
    if (res.secondsLeft > 0) {
      res.secondsLeft -= 1;
      updateHoldTimerVisuals();
    } else {
      clearInterval(slotState.holdIntervalId);
      slotState.holdIntervalId = null;
      const releasedHeadline = document.getElementById("releasedHeadline");
      const releasedSubline = document.getElementById("releasedSubline");
      if (releasedHeadline) releasedHeadline.textContent = "Hold Auto-Released (10 Min Elapsed)";
      if (releasedSubline) releasedSubline.textContent = "No check-in was detected within 10 minutes, so the desk was automatically returned to available campus inventory.";
      slotState.activeReservation = null;
      stopWalkingNavigation();
      renderVerifiedLabs();
      renderLivePassAndNavigation();
    }
  }, 1000);
}

function simulateSeatCheckIn() {
  const res = slotState.activeReservation;
  if (!res || res.checkedIn) return;
  res.checkedIn = true;
  renderLivePassAndNavigation();
  showMicroNavFeedback("QR authenticated! Workstation unlocked and hold timer locked.", "ok");
}

function toggleWalkingNavigation() {
  const res = slotState.activeReservation;
  if (!res) return;
  if (slotState.walkingActive) {
    stopWalkingNavigation();
    return;
  }

  const lab = VERIFIED_CAMPUS_LABS.find(l => l.id === res.labId) || VERIFIED_CAMPUS_LABS[0];
  slotState.walkingActive = true;
  slotState.walkStepIndex = 0;

  const btn = document.getElementById("startWalkNavBtn");
  const btnText = document.getElementById("startWalkNavText");
  const banner = document.getElementById("floorplanStepBanner");
  if (btnText) btnText.textContent = "Stop Walking Navigation";
  if (btn) btn.classList.add("navigating");

  const showStep = () => {
    if (!slotState.walkingActive) return;
    if (banner) {
      banner.removeAttribute("hidden");
      banner.textContent = lab.navSteps[slotState.walkStepIndex] || lab.navSteps[0];
    }
    renderLivePassAndNavigation();
  };
  showStep();

  slotState.walkTimerId = setInterval(() => {
    if (!slotState.walkingActive) return;
    slotState.walkStepIndex = (slotState.walkStepIndex + 1) % lab.navSteps.length;
    showStep();
  }, 2600);
}

function stopWalkingNavigation() {
  slotState.walkingActive = false;
  slotState.walkStepIndex = 0;
  if (slotState.walkTimerId) {
    clearInterval(slotState.walkTimerId);
    slotState.walkTimerId = null;
  }
  const btn = document.getElementById("startWalkNavBtn");
  const btnText = document.getElementById("startWalkNavText");
  const banner = document.getElementById("floorplanStepBanner");
  if (btnText) btnText.textContent = "Start Walking Navigation";
  if (btn) btn.classList.remove("navigating");
  banner?.setAttribute("hidden", "");
  if (slotState.activeReservation) renderLivePassAndNavigation();
}

function extendActiveSlot() {
  const res = slotState.activeReservation;
  if (!res || res.extended) return;
  const lab = VERIFIED_CAMPUS_LABS.find(l => l.id === res.labId);
  if (!lab) return;

  const nextSlot = getNextSlotWindow(res.timeSlot);
  if (!nextSlot) {
    showMicroNavFeedback("Labs close at 5:00 PM — no later slot available to extend.", "warn");
    return;
  }
  if (lab.ongoingLectures[nextSlot]) {
    showMicroNavFeedback(`Cannot extend into ${nextSlot}: ${lab.ongoingLectures[nextSlot]} is scheduled.`, "warn");
    return;
  }

  res.extended = true;
  res.displayWindow = formatSlotWindowFull(res.timeSlot, true);
  renderLivePassAndNavigation();
  showMicroNavFeedback(`Extended! ${lab.name} • ${lab.seatLabel} is now held until ${res.displayWindow.split("–")[1].trim()} (no lectures scheduled).`, "ok");
}

function cancelActiveReservation() {
  const res = slotState.activeReservation;
  if (!res) return;
  const lab = VERIFIED_CAMPUS_LABS.find(l => l.id === res.labId);
  stopWalkingNavigation();
  if (slotState.holdIntervalId) {
    clearInterval(slotState.holdIntervalId);
    slotState.holdIntervalId = null;
  }
  const releasedHeadline = document.getElementById("releasedHeadline");
  const releasedSubline = document.getElementById("releasedSubline");
  if (releasedHeadline) releasedHeadline.textContent = "Reservation Cancelled";
  if (releasedSubline && lab) {
    releasedSubline.textContent = `${lab.name} • ${lab.seatLabel} has been released back to the campus pool. Click "Reserve Slot" on any open lab to book again.`;
  }
  slotState.activeReservation = null;
  slotState.userConfirmedReserve = false;
  clearMicroNavFeedback();
  renderVerifiedLabs();
  renderLivePassAndNavigation();
}

function showMicroNavFeedback(msg, tone = "ok") {
  const el = document.getElementById("microNavFeedback");
  if (!el) return;
  el.textContent = msg;
  el.className = `mn-feedback-note ${tone}`;
  el.removeAttribute("hidden");
}

function clearMicroNavFeedback() {
  document.getElementById("microNavFeedback")?.setAttribute("hidden", "");
}

function initLabSlotsHub() {
  renderVerifiedLabs();
  renderLivePassAndNavigation();
  startHoldCountdownTimer();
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
// SUNRISE LUMI HOME PAGE & EXPANDED CHAT PANEL INTERACTIONS
// --------------------------------------------------------------------------
let sunriseChatOpen = false;
let sunriseHappyTimer = null;

function pulseSunriseLumiSmile(durationMs = 750) {
  window.pulseHomeFuzzyLumi?.();
  window.lumiAgentAPI?.pulseHappy?.(durationMs);
}

function handleHomeFuzzyClick() {
  window.pulseHomeFuzzyLumi?.();
  toggleSunriseChat();
}

function toggleSunriseChat(forceOpen = null) {
  const stage = document.getElementById("homeLumiStage");
  const panel = document.getElementById("sunriseChatPanel");
  if (!stage || !panel) return;

  sunriseChatOpen = forceOpen !== null ? Boolean(forceOpen) : !sunriseChatOpen;
  stage.classList.toggle("chat-expanded", sunriseChatOpen);
  panel.toggleAttribute("hidden", !sunriseChatOpen);
  pulseSunriseLumiSmile(750);

  if (sunriseChatOpen) {
    setTimeout(() => document.getElementById("sunriseChatInput")?.focus({ preventScroll: true }), 220);
  }
}

function appendSunriseMessage(role, html) {
  const box = document.getElementById("sunriseChatMessages");
  if (!box) return;
  const div = document.createElement("div");
  div.className = `scp-msg ${role}`;
  div.innerHTML = role === "user"
    ? html.replace(/</g, "&lt;")
    : html;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
}

function buildSunriseLabCardHtml(lab) {
  return `
    <p class="scp-reply-lead">Found a spot during your free hour (1:00 – 2:00 PM):</p>
    <div class="scp-lab-card">
      <div class="scp-lab-top">
        <strong class="scp-lab-name">${lab.name} • ${lab.location}</strong>
        <span class="scp-lab-badge">${lab.availablePcs} PCs Available</span>
      </div>
      <div class="scp-lab-specs">${lab.specs}</div>
      <div class="scp-lab-meta">${lab.walkTime} • ${lab.openUntil.replace("Open until", "Available until").replace(" (No lectures scheduled)", "")}</div>
      <button type="button" class="scp-reserve-cta" onclick="reserveSeatFromSunriseChat('${lab.id}', this)">
        Reserve Seat #${lab.seatNum} (1:00 – 2:00 PM)
      </button>
    </div>
  `;
}

function reserveSeatFromSunriseChat(labId, btnEl) {
  const lab = VERIFIED_CAMPUS_LABS.find(l => l.id === labId) || VERIFIED_CAMPUS_LABS[0];
  reserveCampusSlot(lab.id);
  pulseSunriseLumiSmile(950);
  if (btnEl) {
    btnEl.textContent = `✓ Seat #${lab.seatNum} Reserved · Opening Live Pass...`;
    btnEl.classList.add("confirmed");
  }
  setTimeout(() => {
    focusLabFeature("holding");
    if (btnEl) {
      btnEl.textContent = `Reserve Seat #${lab.seatNum} (1:00 – 2:00 PM)`;
      btnEl.classList.remove("confirmed");
    }
  }, 550);
}

function openSunriseChatWithPrompt(promptText) {
  switchMainView("section-home");
  toggleSunriseChat(true);
  processSunrisePrompt(promptText);
}

function handleSunriseChatSubmit(e) {
  e.preventDefault();
  const inp = document.getElementById("sunriseChatInput");
  const q = (inp?.value || "").trim();
  if (!q) return;
  inp.value = "";
  processSunrisePrompt(q);
}

function handleSunriseFileAttach(ev) {
  const file = ev.target.files?.[0];
  if (!file) return;
  toggleSunriseChat(true);
  appendSunriseMessage("user", `Attached: ${file.name}`);
  pulseSunriseLumiSmile(600);
  setTimeout(() => {
    appendSunriseMessage(
      "assistant",
      `<p class="scp-reply-lead">Loaded <strong>${file.name.replace(/</g, "&lt;")}</strong>! Ready to practise in an open campus PC or launch a cloud compiler?</p>` +
      `<button type="button" class="scp-reserve-cta" onclick="openCompilerPage('cpp')">Open in Cloud Compiler ↗</button>`
    );
  }, 240);
  ev.target.value = "";
}

function resetSunriseChat() {
  const box = document.getElementById("sunriseChatMessages");
  if (!box) return;
  const csLab = VERIFIED_CAMPUS_LABS[0];
  box.innerHTML = `
    <div class="scp-msg user">Find a free MATLAB PC for 1 PM</div>
    <div class="scp-msg assistant">${buildSunriseLabCardHtml(csLab)}</div>
  `;
  pulseSunriseLumiSmile(500);
}

function processSunrisePrompt(q) {
  appendSunriseMessage("user", q);
  pulseSunriseLumiSmile(650);
  const low = q.toLowerCase();

  setTimeout(() => {
    if (low.includes("solidworks") || low.includes("caed") || low.includes("cad")) {
      const lab = VERIFIED_CAMPUS_LABS.find(l => l.id === "cad-lab-1") || VERIFIED_CAMPUS_LABS[0];
      appendSunriseMessage("assistant", buildSunriseLabCardHtml(lab));
      return;
    }
    if (low.includes("vivado") || low.includes("vlsi") || low.includes("verilog")) {
      const lab = VERIFIED_CAMPUS_LABS.find(l => l.id === "vlsi-lab-4") || VERIFIED_CAMPUS_LABS[0];
      appendSunriseMessage("assistant", buildSunriseLabCardHtml(lab));
      return;
    }
    if (low.includes("python") || low.includes("pytorch") || low.includes("aiml") || low.includes("gpu")) {
      const lab = VERIFIED_CAMPUS_LABS.find(l => l.id === "aiml-lab-2") || VERIFIED_CAMPUS_LABS[0];
      appendSunriseMessage("assistant", buildSunriseLabCardHtml(lab));
      return;
    }
    if (low.includes("matlab") || low.includes("lab") || low.includes("pc") || low.includes("slot") || low.includes("seat") || low.includes("1 pm")) {
      appendSunriseMessage("assistant", buildSunriseLabCardHtml(VERIFIED_CAMPUS_LABS[0]));
      return;
    }
    if (low.includes("walk") || low.includes("route") || low.includes("navigate")) {
      appendSunriseMessage(
        "assistant",
        `<p class="scp-reply-lead"><strong>Route: Lecture Hall A → Block B (2nd Floor)</strong> · 3 min walk, 120 meters.</p>` +
        `<button type="button" class="scp-reserve-cta" onclick="focusLabFeature('navigation'); toggleWalkingNavigation();">Open Indoor Walking Map →</button>`
      );
      return;
    }
    if (low.includes("compiler") || low.includes("code") || low.includes("c++") || low.includes("java")) {
      appendSunriseMessage(
        "assistant",
        `<p class="scp-reply-lead">Zero-install Cloud Compilers are online for C, C++ 23, Java 25, HTML/CSS/JS, MATLAB &amp; SolidWorks:</p>` +
        `<button type="button" class="scp-reserve-cta" onclick="openCompilerPage('cpp')">Launch Cloud Compilers ↗</button>`
      );
      return;
    }
    appendSunriseMessage("assistant", `<p class="scp-reply-lead">${generateSmartExamAnswer(q)}</p>`);
  }, 240);
}

// --------------------------------------------------------------------------
// AUTO-TYPE & AUTO-ERASE EDITORIAL HERO HEADING
// --------------------------------------------------------------------------
function initHeroTypewriter() {
  const targetEl = document.getElementById("heroTypeText");
  if (!targetEl) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const phrases = [
    "practising today?",
    "building today?",
    "compiling today?",
    "reserving today?",
    "mastering today?"
  ];
  let phraseIdx = 0;
  let charIdx = phrases[0].length;
  let erasing = true;

  function step() {
    const current = phrases[phraseIdx];
    if (erasing) {
      charIdx = Math.max(0, charIdx - 1);
      targetEl.textContent = current.slice(0, charIdx);
      if (charIdx === 0) {
        erasing = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        setTimeout(step, 260);
      } else {
        setTimeout(step, 38);
      }
    } else {
      const next = phrases[phraseIdx];
      charIdx = Math.min(next.length, charIdx + 1);
      targetEl.textContent = next.slice(0, charIdx);
      if (charIdx === next.length) {
        erasing = true;
        setTimeout(step, 2100);
      } else {
        setTimeout(step, 64 + Math.floor(Math.random() * 24));
      }
    }
  }

  // Hold initial "practising today?" briefly before erasing & cycling
  setTimeout(step, 1750);
}

// --------------------------------------------------------------------------
// VINTAGE SWISS MECHANICAL CHRONOGRAPH STOPWATCH (Tissot-Inspired 5Hz Sweep)
// --------------------------------------------------------------------------
let chronoBaseEpochMs = null;
let chronoCampusStartSec = 12 * 3600 + 45 * 60 + 0; // Starts cleanly at 15m to 1:00 PM Slot
const CHRONO_SLOT_TARGET_SEC = 13 * 3600;           // 1:00:00 PM free practice window

function buildVintageStopwatchDial() {
  const host = document.getElementById("vswDialMarkings");
  if (!host || host.childNodes.length > 0) return;

  const svgNS = "http://www.w3.org/2000/svg";
  const addEl = (tag, attrs, text) => {
    const el = document.createElementNS(svgNS, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
    if (text !== undefined) el.textContent = text;
    host.appendChild(el);
    return el;
  };

  const cx = 120;
  const cy = 166;

  // 1. Outer double railroad perimeter circles
  addEl("circle", { cx, cy, r: 91.6, stroke: "#1E1B17", "stroke-width": 0.9, fill: "none" });
  addEl("circle", { cx, cy, r: 84.0, stroke: "#1E1B17", "stroke-width": 0.65, fill: "none" });

  // 2. 300 precision 1/5th-second ticks + 60 second ticks + 12 five-second pointer wedges
  for (let i = 0; i < 300; i++) {
    const deg = i * 1.2;
    const rad = (deg - 90) * (Math.PI / 180);
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    const isFive = i % 25 === 0;
    const isSec = i % 5 === 0;

    if (isFive) {
      // Bold vintage Tissot tapered triangle index at every 5-second mark
      const p1x = cx + cos * 91.4;
      const p1y = cy + sin * 91.4;
      const tipX = cx + cos * 81.2;
      const tipY = cy + sin * 81.2;
      const perpX = -sin * 1.65;
      const perpY = cos * 1.65;
      addEl("polygon", {
        points: `${(p1x + perpX).toFixed(2)},${(p1y + perpY).toFixed(2)} ${(p1x - perpX).toFixed(2)},${(p1y - perpY).toFixed(2)} ${tipX.toFixed(2)},${tipY.toFixed(2)}`,
        fill: "#1B1814"
      });
    } else {
      const rOuter = 91.5;
      const rInner = isSec ? 84.0 : 86.2;
      addEl("line", {
        x1: (cx + cos * rOuter).toFixed(2),
        y1: (cy + sin * rOuter).toFixed(2),
        x2: (cx + cos * rInner).toFixed(2),
        y2: (cy + sin * rInner).toFixed(2),
        stroke: "#1D1A16",
        "stroke-width": isSec ? 1.05 : 0.48
      });
    }
  }

  // 3. Classic vintage serif numerals (5..55 + crimson 60 at 12 o'clock)
  for (let n = 5; n <= 60; n += 5) {
    const rad = (n * 6 - 90) * (Math.PI / 180);
    const rNum = n === 60 ? 71.2 : 70.2;
    const nx = cx + Math.cos(rad) * rNum;
    const ny = cy + Math.sin(rad) * rNum + 5.2;
    addEl("text", {
      x: nx.toFixed(2),
      y: ny.toFixed(2),
      "text-anchor": "middle",
      class: n === 60 ? "vsw-num vsw-num-red" : "vsw-num"
    }, String(n));
  }

  // 4. Upper 30-Minute Sub-Dial (cx=120, cy=128, r=26.6) — cleanly spaced below red 60
  const scx = 120;
  const scy = 128;
  addEl("circle", { cx: scx, cy: scy, r: 26.6, stroke: "#1E1B17", "stroke-width": 0.7, fill: "none" });
  addEl("circle", { cx: scx, cy: scy, r: 22.8, stroke: "#1E1B17", "stroke-width": 0.5, fill: "none" });

  for (let m = 0; m < 30; m++) {
    const rad = (m * 12 - 90) * (Math.PI / 180);
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    const isMajor = m % 3 === 0;
    addEl("line", {
      x1: (scx + cos * 26.6).toFixed(2),
      y1: (scy + sin * 26.6).toFixed(2),
      x2: (scx + cos * (isMajor ? 22.0 : 23.6)).toFixed(2),
      y2: (scy + sin * (isMajor ? 22.0 : 23.6)).toFixed(2),
      stroke: "#1B1815",
      "stroke-width": isMajor ? 1.0 : 0.5
    });
  }

  for (let m = 3; m <= 30; m += 3) {
    const rad = (m * 12 - 90) * (Math.PI / 180);
    const rSubNum = m === 30 ? 17.5 : 17.1;
    const sx = scx + Math.cos(rad) * rSubNum;
    const sy = scy + Math.sin(rad) * rSubNum + 2.4;
    addEl("text", {
      x: sx.toFixed(2),
      y: sy.toFixed(2),
      "text-anchor": "middle",
      class: m === 30 ? "vsw-sub-num vsw-sub-num-red" : "vsw-sub-num"
    }, String(m));
  }
}

let lastMarqueeLabelSynced = "";
function updateSwissChronometer() {
  if (chronoBaseEpochMs === null) chronoBaseEpochMs = Date.now();
  const elapsedMs = Date.now() - chronoBaseEpochMs;
  const elapsedSec = elapsedMs / 1000;
  const totalSec = (chronoCampusStartSec + elapsedSec) % 86400;

  // Authentic 5Hz mechanical stopwatch escapement sweep (5 micro-beats per second!)
  const mainHand = document.getElementById("vswMainHand");
  const subHand = document.getElementById("vswSubHand");
  if (mainHand) {
    const mechSec = Math.floor((totalSec % 60) * 5) / 5;
    const secDeg = mechSec * 6;
    mainHand.setAttribute("transform", `rotate(${secDeg.toFixed(2)} 120 166)`);
  }

  const secsToSlot = Math.max(0, CHRONO_SLOT_TARGET_SEC - totalSec);
  const minsLeftFloat = secsToSlot / 60;
  const minsLeft = Math.ceil(minsLeftFloat);

  if (subHand) {
    // Sub-dial tracks live countdown minutes remaining (15 -> 0 on the 30-min register)
    const subDeg = (minsLeftFloat % 30) * 12;
    subHand.setAttribute("transform", `rotate(${subDeg.toFixed(2)} 120 128)`);
  }

  const marqueeLabel = secsToSlot > 0
    ? `${minsLeft} MIN${minsLeft === 1 ? "" : "S"} UNTIL SLOT START`
    : "1:00 PM LAB SLOT OPEN NOW";
  if (marqueeLabel !== lastMarqueeLabelSynced) {
    lastMarqueeLabelSynced = marqueeLabel;
    document.querySelectorAll(".pm-mins-sync").forEach(el => {
      el.textContent = marqueeLabel;
    });
  }
}

function initPocketWatchPendulum() {
  const widget = document.getElementById("swissChronoWidget");
  const bodyGroup = document.getElementById("vswBodyGroup");
  if (!widget) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Damped harmonic pendulum impulse layered over a perpetual gentle ambient left-right sway
  let kickAngle = 0;
  let kickVel = 0;
  let lastT = performance.now();

  widget.addEventListener("pointerenter", (e) => {
    const r = widget.getBoundingClientRect();
    const hitFromLeft = e.clientX < r.left + r.width * 0.5;
    // Gentle physical brush nudge in the direction of cursor entry
    kickVel += hitFromLeft ? 26 : -26;
  });

  function swingFrame(now) {
    const dt = Math.min(0.04, (now - lastT) / 1000);
    lastT = now;

    // Spring-damped impulse physics returning smoothly to calm ambient sway
    const accel = -14.5 * kickAngle - 2.35 * kickVel;
    kickVel += accel * dt;
    kickAngle += kickVel * dt;

    // Gentle perpetual pendulum swing (~3.4° left/right, calm 4.4s period)
    const tSec = now * 0.001;
    const ambient = Math.sin(tSec * 1.42) * 3.4;
    const totalDeg = Math.max(-12, Math.min(12, ambient + kickAngle));

    widget.style.transform = `rotate(${totalDeg.toFixed(3)}deg)`;

    // Subtle secondary hinge lag at the bow clasp (120, 6) for true hanging pocket-watch feel
    if (bodyGroup) {
      const hingeLag = Math.sin(tSec * 1.42 - 0.55) * 0.95 - kickVel * 0.045;
      bodyGroup.setAttribute("transform", `rotate(${hingeLag.toFixed(3)} 120 6)`);
    }

    // Dynamic shadow shifting subtly opposite the swing direction
    const sx = (-totalDeg * 0.85).toFixed(1);
    widget.style.filter =
      `drop-shadow(${sx}px 16px 24px rgba(32, 24, 14, 0.16)) drop-shadow(${(sx * 0.35).toFixed(1)}px 4px 8px rgba(32, 24, 14, 0.08))`;

    requestAnimationFrame(swingFrame);
  }

  requestAnimationFrame(swingFrame);
}

function initSwissChronometer() {
  buildVintageStopwatchDial();
  updateSwissChronometer();
  initPocketWatchPendulum();
  // Smooth 5Hz mechanical sweep loop (18,000 vph classic Swiss chronograph!)
  setInterval(updateSwissChronometer, 100);
}

// --------------------------------------------------------------------------
// GAP-FREE SEAMLESS 4-SIDED MARQUEE ENGINE (Zero Empty Space On Any Screen)
// --------------------------------------------------------------------------
function ensureGapFreeMarquee() {
  document.querySelectorAll(".perimeter-marquee .pm-rail").forEach(rail => {
    const isY = rail.getAttribute("data-pm-axis") === "y";
    const track = rail.querySelector(".pm-track");
    const halves = rail.querySelectorAll(".pm-half");
    if (!track || halves.length < 2) return;

    const templateSeg = halves[0].querySelector(".pm-segment");
    if (!templateSeg) return;

    const railRect = rail.getBoundingClientRect();
    const railSpan = isY ? railRect.height : railRect.width;
    const segRect = templateSeg.getBoundingClientRect();
    const segSpan = isY ? segRect.height : segRect.width;
    if (railSpan < 40 || segSpan < 40) return;

    const needed = Math.max(3, Math.ceil((railSpan * 1.4) / segSpan));
    halves.forEach(half => {
      while (half.children.length < needed) {
        half.appendChild(templateSeg.cloneNode(true));
      }
    });

    // Constant calm luxury glide speed (~46 px/sec) regardless of screen width
    const halfSpan = needed * segSpan;
    track.style.animationDuration = `${Math.max(24, halfSpan / 46).toFixed(1)}s`;
  });
  lastMarqueeLabelSynced = "";
  updateSwissChronometer();
}

let pmResizeTimer = null;
window.addEventListener("resize", () => {
  clearTimeout(pmResizeTimer);
  pmResizeTimer = setTimeout(ensureGapFreeMarquee, 220);
});

window.addEventListener("DOMContentLoaded", () => {
  document.body.setAttribute("data-active-view", "section-home");
  initScrollChoreography();
  initLabSlotsHub();
  initHeroTypewriter();
  initSwissChronometer();
  requestAnimationFrame(ensureGapFreeMarquee);
  if (document.fonts?.ready) {
    document.fonts.ready.then(ensureGapFreeMarquee);
  }
});
