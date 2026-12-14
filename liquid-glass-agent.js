/* ==========================================================================
   UNIFIED LUMI WEBGL LIQUID GLASS AGENT & REAL-TIME TEXT REFRACTION LENS
   - Single living WebGL orb across the entire website (no duplicate static bot)
   - Compact zero-waste speech bubble + zero-overlap Ask AI pill
   - Seamless Chapter XI Takeover: hops out of sidebar chair, scales to 122px,
     and refracts/magnifies live DOM words pixel-by-pixel via Snell's Law GLSL!
   ========================================================================== */

(function () {
  const VERT_SRC = `
    attribute vec2 a_pos;
    varying vec2 v_uv;
    void main() {
      v_uv = a_pos * 0.5 + 0.5;
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  // Authentic Optical Liquid Glass GLSL Fragment Shader:
  // 3D Spherical Normal + Snell Chromatic RGB Refraction + Magnifying Center + Warm Iridescent Rim
  const FRAG_SRC = `
    precision highp float;
    varying vec2 v_uv;
    uniform sampler2D u_back;
    uniform float u_time;
    uniform float u_wave;
    uniform vec2 u_squish;
    uniform float u_wobble;
    uniform float u_lensMode; // 0.0 = compact companion, 1.0 = 122px transparent text-magnifying lens

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }
    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
        u.y
      );
    }
    float fbm(vec2 p) {
      float v = 0.0;
      float a = 0.5;
      for (int i = 0; i < 4; i++) {
        v += a * noise(p);
        p *= 2.03;
        a *= 0.5;
      }
      return v;
    }

    vec3 sampleFrost(vec2 uv, float radiusBlur) {
      if (radiusBlur < 0.0015) {
        return texture2D(u_back, clamp(uv, 0.01, 0.99)).rgb;
      }
      vec3 acc = vec3(0.0);
      for (int i = 0; i < 8; i++) {
        float fi = float(i);
        float rad = sqrt((fi + 0.5) / 8.0) * radiusBlur;
        float th = fi * 2.39996323;
        acc += texture2D(u_back, clamp(uv + vec2(cos(th), sin(th)) * rad, 0.01, 0.99)).rgb;
      }
      return acc / 8.0;
    }

    void main() {
      // 160x160 canvas overscans 120x120 sphere (0.75 NDC radius)
      vec2 p = (v_uv - 0.5) * 2.0;
      p.y = -p.y;

      p.x /= (1.0 + u_squish.x);
      p.y /= (1.0 + u_squish.y);

      float ang = atan(p.y, p.x);
      float wob = sin(ang * 3.0 + u_time * 4.0) * 0.015 * u_wobble
                + cos(ang * 5.0 - u_time * 5.4) * 0.009 * u_wobble;

      float sphereRad = 0.75 + wob;
      vec2 d = p / sphereRad;
      float r = length(d);

      float alpha = 1.0 - smoothstep(0.984, 1.012, r);
      if (alpha <= 0.002) {
        gl_FragColor = vec4(0.0);
        return;
      }

      float rc = min(r, 0.999);
      float z = sqrt(max(0.001, 1.0 - rc * rc));
      vec3 N = normalize(vec3(d.x, d.y, z));
      vec3 I = vec3(0.0, 0.0, -1.0);

      // True Spherical Snell's Law Liquid-Glass Magnification + RGB Chromatic Dispersion!
      // Magnifies center (~1.42x) and bends text strongly around the curved glass meniscus!
      vec3 refR = refract(I, N, 0.66);
      vec3 refG = refract(I, N, 0.635);
      vec3 refB = refract(I, N, 0.61);

      // Sphere radius in CSS px is 60 * scale; backdrop window is 220x220 CSS px centered on sphere
      // In lensMode (scale ~1.02), sphere radius is ~61px -> 61 / 110 = 0.555 of half-window!
      float winScale = mix(0.29, 0.54, u_lensMode);

      // Project refracted ray through glass thickness onto background plane
      float thickness = mix(0.52, 0.62, u_lensMode);
      vec2 uvR = vec2(0.5) + (d * 0.58 + refR.xy * thickness) * winScale;
      vec2 uvG = vec2(0.5) + (d * 0.58 + refG.xy * thickness) * winScale;
      vec2 uvB = vec2(0.5) + (d * 0.58 + refB.xy * thickness) * winScale;

      // Crystal clear in center so live underlying characters warp sharply, soft frost only near rim
      float edge = smoothstep(0.58, 1.0, rc);
      float frostAmt = mix(0.012, 0.0025, u_lensMode) + edge * mix(0.020, 0.011, u_lensMode);

      float colR = sampleFrost(uvR, frostAmt).r;
      float colG = sampleFrost(uvG, frostAmt).g;
      float colB = sampleFrost(uvB, frostAmt).b;
      vec3 backCol = vec3(colR, colG, colB);

      // Warm Peach-Gold-Lilac-Coral Iridescent Glass Palette (matches Irakkkl & lolashvili.design)
      vec3 tangeloRim = vec3(0.918, 0.337, 0.180);   // #ea562e
      vec3 butterCore = vec3(1.0, 0.92, 0.54);       // warm butter-gold
      vec3 lilacTop   = vec3(0.95, 0.65, 0.87);      // iridescent pink-lilac crown

      vec3 glassBody = mix(butterCore, tangeloRim, smoothstep(0.10, 0.92, rc));
      glassBody = mix(glassBody, lilacTop, smoothstep(0.20, -0.88, d.y) * 0.48);

      // In Lens Mode, make center glass much more transparent (72% real refracted text!)
      // while preserving rich warm golden/lilac/coral glass tint & dark ink legibility!
      float tintStrength = mix(
        0.54 + 0.36 * smoothstep(0.15, 0.98, rc),
        0.24 + 0.52 * smoothstep(0.30, 0.99, rc),
        u_lensMode
      );

      // Multiply dark refracted ink so text beneath the liquid glass pops with high optical contrast!
      float backLuma = dot(backCol, vec3(0.299, 0.587, 0.114));
      vec3 tintedGlass = mix(backCol, glassBody, tintStrength);
      vec3 inkPreserved = tintedGlass * mix(0.38, 1.0, smoothstep(0.15, 0.78, backLuma));
      vec3 col = mix(tintedGlass, inkPreserved, mix(0.65, 0.92, u_lensMode));

      // Animated FBM Iridescent Caustic Sweep (#6600ff -> #e1ff00)
      if (u_wave > 0.001) {
        float n = fbm(d * 2.4 + vec2(u_time * 0.7, -u_time * 0.5));
        float sweepPos = mix(-1.35, 1.45, u_wave);
        float band = 1.0 - smoothstep(0.0, 0.50, abs((d.x * 0.7 + d.y * 0.5 + n * 0.45) - sweepPos));
        vec3 waveCol = mix(vec3(0.40, 0.0, 1.0), vec3(0.88, 1.0, 0.0), smoothstep(-0.2, 0.35, d.x - sweepPos));
        col += waveCol * band * 0.30 * sin(u_wave * 3.14159);
      }

      // Inner Rim Meniscus Depth & Specular Glass Highlights
      float rim = smoothstep(0.74, 1.0, rc);
      float diag = clamp((-d.x * 0.65 - d.y * 0.75) * 0.5 + 0.5, 0.0, 1.0);
      col = mix(col, vec3(0.76, 0.22, 0.07), rim * (1.0 - diag) * 0.46);
      col += vec3(1.0, 0.52, 0.34) * pow(rim, 2.4) * 0.34;

      // Crisp 1.5px Outer Glass Bevel Ring
      float crispRim = smoothstep(0.925, 0.985, rc) * (1.0 - smoothstep(0.985, 1.01, rc));
      col += vec3(1.0, 0.97, 0.92) * crispRim * (0.4 + 0.6 * diag);

      // Top-Left Specular Glint + Warm Bottom Bounce
      float glintTL = exp(-dot(d - vec2(-0.35, -0.46), d - vec2(-0.35, -0.46)) * 20.0);
      float glintBR = exp(-dot(d - vec2(0.22, 0.68), d - vec2(0.22, 0.68)) * 12.0);
      col += vec3(1.0, 0.99, 0.96) * glintTL * mix(0.55, 0.42, u_lensMode);
      col += vec3(1.0, 0.76, 0.40) * glintBR * 0.28;

      gl_FragColor = vec4(clamp(col, 0.0, 1.0), alpha);
    }
  `;

  // ------------------------------------------------------------------------
  // AGENT STATE
  // ------------------------------------------------------------------------
  const agent = {
    mode: "home",           // "home" | "lens" | "escort" | "roaming"
    inLensSection: false,   // True when Chapter XI (#section-ai-orb) is in viewport
    searchingBar: false,    // True when user focuses/types in top white search bar!
    searchOrbitT: 0,        // Continuous perimeter parameter [0..2π] around search bar
    draggingLens: false,
    lensRelX: 0.52,         // Relative [0..1] position inside #manuscriptSurface
    lensRelY: 0.52,
    x: 88,
    y: 520,
    vx: 0,
    vy: 0,
    targetX: 88,
    targetY: 520,
    scale: 0.54,            // 0.54 (~65px) in sidebar chair -> 1.02 (~122px) in Manuscript Lens!
    targetScale: 0.54,
    lensBlend: 0,           // Smooth 0..1 shader uniform for crystal-clear text magnification
    squishX: 0,
    squishY: 0,
    wobble: 0.22,
    waveProgress: 0,
    waveActive: false,
    pointerX: window.innerWidth * 0.5,
    pointerY: window.innerHeight * 0.4,
    lastPointerMove: performance.now(),
    happySquintUntil: 0,
    blinkUntil: 0,
    nextBlinkAt: performance.now() + 2600,
    petDistance: 0,
    lastPetHeartAt: 0,
    greetIndex: 0,
    chatOpen: false,
    typingTimer: null,
    bubbleHideTimer: null,
    particles: [],
    markerRings: []
  };

  const CLICK_GREETINGS = [
    "Hi! I'm Lumi, your campus lab guide.",
    "Free hour detected: 1:00 – 2:00 PM between CS-202 and EE-104!",
    "14 PCs are open in CS Lab 3 (Block B, Room 204) with MATLAB R2023b!",
    "Seat #12 hold pass is active — scan the QR when you reach Block B, 2F!"
  ];

  // Expose helper hooks so views & interactions drive this single living orb!
  window.lumiAgentAPI = {
    escortTo: escortAgentToElement,
    speak: speakInBubble,
    scanManuscript: glideLensAcrossManuscript,
    runCommand: handleAssistantCommand,
    openChat: () => toggleLiquidGlassChat(true),
    syncViewMode: syncViewMode,
    pulseHappy: (ms = 800) => {
      agent.happySquintUntil = performance.now() + ms;
      agent.wobble = Math.min(1.2, agent.wobble + 0.45);
      triggerCausticWave();
    }
  };

  // Compatibility bridge for "✦ Glide Liquid Glass Lens" button in Chapter XI
  window.triggerOrbScanAnimation = glideLensAcrossManuscript;

  // ------------------------------------------------------------------------
  // MOUNT DOM
  // ------------------------------------------------------------------------
  function mountAgentDOM() {
    const toysCanvas = document.createElement("canvas");
    toysCanvas.id = "lgToysCanvas";
    toysCanvas.className = "lg-toys-canvas";
    toysCanvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(toysCanvas);

    const roomAnchor = document.getElementById("sidebarRoomAnchor") || document.querySelector(".sidebar-footer");
    if (roomAnchor) {
      const roomWrap = document.createElement("div");
      roomWrap.className = "lg-agent-room";
      roomWrap.id = "lgAgentRoom";
      roomWrap.setAttribute("data-home", "true");
      roomWrap.title = "Lumi's Cozy Study Corner (Click to call Lumi home)";
      roomWrap.innerHTML = `
        <svg class="lg-room-svg" viewBox="0 0 192 124" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle class="lg-lamp-halo" cx="148" cy="46" r="36" fill="#FFD66E" opacity="0.26" />
          <rect x="14" y="16" width="28" height="21" rx="2.5" stroke="#8C8C84" stroke-width="1.3" fill="#FAF9F4"/>
          <path d="M18 33 L25 24 L30 30 L34 26 L39 33 Z" stroke="#8C8C84" stroke-width="1.1" fill="rgba(232,93,42,0.14)"/>
          <circle cx="33" cy="21.5" r="2" fill="#E85D2A" opacity="0.65"/>
          <ellipse cx="83" cy="108" rx="58" ry="8.5" fill="rgba(20,20,19,0.045)" stroke="rgba(140,140,132,0.35)" stroke-width="1" stroke-dasharray="3 3"/>
          <g class="lg-room-plant">
            <path d="M20 94 H32 L30 108 H22 Z" stroke="#7A7972" stroke-width="1.3" fill="#EFECE3"/>
            <path d="M26 94 V80" stroke="#5A7D5A" stroke-width="1.4" stroke-linecap="round"/>
            <path d="M26 86 C20 84 18 79 22 77 C25 76 26 82 26 86 Z" fill="rgba(14,159,110,0.28)" stroke="#4E7A52" stroke-width="1.1"/>
            <path d="M26 83 C32 81 34 76 30 74 C27 73 26 79 26 83 Z" fill="rgba(14,159,110,0.28)" stroke="#4E7A52" stroke-width="1.1"/>
          </g>
          <rect x="52" y="42" width="60" height="48" rx="18" fill="#F4F2EA" stroke="#7D7C74" stroke-width="1.4"/>
          <rect x="44" y="64" width="16" height="32" rx="8" fill="#FAF8F2" stroke="#7D7C74" stroke-width="1.4"/>
          <rect x="104" y="64" width="16" height="32" rx="8" fill="#FAF8F2" stroke="#7D7C74" stroke-width="1.4"/>
          <rect x="54" y="78" width="56" height="17" rx="7.5" fill="#FFFFFF" stroke="#7D7C74" stroke-width="1.4"/>
          <line x1="56" y1="96" x2="53" y2="107" stroke="#6E6D66" stroke-width="1.8" stroke-linecap="round"/>
          <line x1="108" y1="96" x2="111" y2="107" stroke="#6E6D66" stroke-width="1.8" stroke-linecap="round"/>
          <line x1="148" y1="54" x2="148" y2="107" stroke="#7D7C74" stroke-width="1.6"/>
          <path d="M138 107 H158" stroke="#7D7C74" stroke-width="2" stroke-linecap="round"/>
          <circle class="lg-lamp-bulb" cx="148" cy="53" r="4.5" fill="#FFC93C"/>
          <path class="lg-lamp-shade" d="M136 53 L141 36 H155 L160 53 Z" fill="#FFF3CF" stroke="#7D7C74" stroke-width="1.4" stroke-linejoin="round"/>
        </svg>
        <div class="lg-room-seat" id="lgRoomSeat" data-agent-seat="true"></div>
        <span class="lg-room-recall">Call Lumi Home</span>
      `;
      roomWrap.addEventListener("click", () => {
        if (agent.mode === "hero-home") {
          // While on Home section, Lumi stays in the Home sunrise stage; give a playful wave!
          agent.happySquintUntil = performance.now() + 850;
          agent.wobble = 1.15;
          triggerCausticWave();
        } else if (agent.mode !== "home") {
          agent.inLensSection = false;
          returnAgentHome("Back in my armchair! Lamp warm ✨");
        } else {
          onOrbClicked();
        }
      });
      if (roomAnchor.id === "sidebarRoomAnchor") {
        roomAnchor.appendChild(roomWrap);
      } else {
        roomAnchor.parentNode.insertBefore(roomWrap, roomAnchor);
      }
    }

    const svgFilterWrap = document.createElement("div");
    svgFilterWrap.style.cssText = "position:absolute;width:0;height:0;overflow:hidden;pointer-events:none;";
    svgFilterWrap.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="liquid-glass-refract" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.012 0.016" numOctaves="2" seed="11" result="liquidNoise"/>
            <feGaussianBlur in="liquidNoise" stdDeviation="1.8" result="smoothLiquid"/>
            <feDisplacementMap in="SourceGraphic" in2="smoothLiquid" scale="9" xChannelSelector="R" yChannelSelector="G" result="refracted"/>
          </filter>
        </defs>
      </svg>
    `;
    document.body.appendChild(svgFilterWrap);

    // Compact Zero-Whitespace HTML inside .lg-bubble so there is ZERO stray padding!
    const greeter = document.createElement("div");
    greeter.id = "lgGreeter";
    greeter.className = "lg-greeter";
    greeter.setAttribute("data-side", "right");
    greeter.innerHTML =
      `<div class="lg-bubble" id="lgSpeechBubble" role="status" aria-live="polite">` +
        `<div class="lg-dots" id="lgTypingDots" hidden><span></span><span></span><span></span></div>` +
        `<div class="lg-bubble-text-wrap" id="lgBubbleTextWrap"><span id="lgBubbleText"></span><span class="lg-caret" id="lgBubbleCaret"></span></div>` +
      `</div>` +
      `<button type="button" class="lg-orb-btn" id="lgOrbBtn" aria-label="Lumi Study Companion">` +
        `<div class="lg-ball lg-fuzzy-ball" id="lgBall" data-ready="">` +
          `<img class="lg-fuzzy-orb-img" id="lgFuzzyOrbImg" src="assets/shiftlab-fuzzy-orb.png" width="384" height="384" alt="" draggable="false" />` +
          `<span class="fgf-eye lg-fuzzy-eye" style="left:23.5%;top:36%;width:26%;" aria-hidden="true">` +
            `<span class="fgf-lid-base"></span>` +
            `<span class="fgf-ball"><span class="fgf-pupil"></span><span class="fgf-shade"></span></span>` +
            `<span class="fgf-rim"></span>` +
          `</span>` +
          `<span class="fgf-eye lg-fuzzy-eye" style="left:50.5%;top:36%;width:26%;" aria-hidden="true">` +
            `<span class="fgf-lid-base"></span>` +
            `<span class="fgf-ball"><span class="fgf-pupil"></span><span class="fgf-shade"></span></span>` +
            `<span class="fgf-rim"></span>` +
          `</span>` +
        `</div>` +
      `</button>` +
      `<button type="button" class="lg-ask-trigger" id="lgAskTrigger" title="Chat with Lumi (Shortcut: /)"><span class="lg-ask-spark">✦</span><span>Ask Lumi</span></button>` +
      `<div class="lg-chat-capsule" id="lgChatCapsule" hidden>` +
        `<div class="lg-capsule-refract-bg"></div>` +
        `<div class="lg-capsule-sheen" id="lgCapsuleSheen"></div>` +
        `<div class="lg-capsule-content">` +
          `<div class="lg-cap-header">` +
            `<div class="lg-cap-title"><span class="lg-cap-live-dot"></span><div><strong>Lumi · Campus Tutor</strong><small>1-Hr Lab Slots · Verified PCs · Cloud Compilers</small></div></div>` +
            `<div class="lg-cap-header-btns"><button type="button" class="lg-cap-mini-btn" id="lgHomeBtn">🏠 Chair</button><button type="button" class="lg-cap-close" id="lgCapClose">✕</button></div>` +
          `</div>` +
          `<div class="lg-cap-messages" id="lgCapMessages"><div class="lg-msg ai">Hi, I’m <strong>Lumi</strong>! Ask me to filter <strong>MATLAB / SolidWorks / Python labs</strong>, start <strong>walking navigation to Block B</strong>, or launch a <strong>Cloud Compiler</strong>!</div></div>` +
          `<div class="lg-cap-chips">` +
            `<button type="button" data-cmd="matlab-lab">🟢 MATLAB Labs</button>` +
            `<button type="button" data-cmd="solidworks-lab">📐 SolidWorks</button>` +
            `<button type="button" data-cmd="walk-nav">🧭 Walk to Seat #12</button>` +
            `<button type="button" data-cmd="c-cpp">💻 Cloud Compiler</button>` +
          `</div>` +
          `<form class="lg-cap-form" id="lgCapForm"><input type="text" id="lgCapInput" placeholder="Ask about labs, code, or exam topics..." autocomplete="off" /><button type="submit">↑</button></form>` +
        `</div>` +
      `</div>`;

    document.body.appendChild(greeter);
    bindAgentEvents();
    observeManuscriptTakeover();
  }

  // ------------------------------------------------------------------------
  // OBSERVE CHAPTER XI (#section-ai-orb) SO LUMI TAKES OVER OLD BOT'S PLACE!
  // ------------------------------------------------------------------------
  function observeManuscriptTakeover() {
    const section = document.getElementById("section-ai-orb");
    const surface = document.getElementById("manuscriptSurface");
    if (!section || !surface) return;

    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.32) {
          agent.inLensSection = true;
          agent.mode = "lens";
          agent.targetScale = 1.02; // Full 122px Manuscript Lens size!
          document.getElementById("lgAgentRoom")?.setAttribute("data-home", "false");
          document.getElementById("lgGreeter")?.setAttribute("data-lens-mode", "true");
          document.getElementById("lgSpeechBubble")?.classList.remove("open");
          triggerCausticWave();
        } else if (agent.inLensSection && !entry.isIntersecting) {
          agent.inLensSection = false;
          document.getElementById("lgGreeter")?.removeAttribute("data-lens-mode");
          returnAgentHome();
        }
      });
    }, { threshold: [0, 0.32, 0.6] });

    io.observe(section);

    // Moving or dragging inside #manuscriptSurface steers the 122px Liquid Glass Lens directly over words!
    surface.addEventListener("pointermove", (e) => {
      if (!agent.inLensSection) return;
      const r = surface.getBoundingClientRect();
      agent.lensRelX = Math.max(0.12, Math.min(0.88, (e.clientX - r.left) / r.width));
      agent.lensRelY = Math.max(0.16, Math.min(0.86, (e.clientY - r.top) / r.height));
      agent.wobble = Math.min(0.95, agent.wobble + 0.04);
    });
  }

  function glideLensAcrossManuscript() {
    const stops = [
      { rx: 0.24, ry: 0.34 },
      { rx: 0.68, ry: 0.42 },
      { rx: 0.36, ry: 0.68 },
      { rx: 0.72, ry: 0.70 },
      { rx: 0.50, ry: 0.52 }
    ];
    if (!agent.inLensSection) {
      document.getElementById("section-ai-orb")?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    triggerCausticWave();
    stops.forEach((pt, idx) => {
      setTimeout(() => {
        agent.lensRelX = pt.rx;
        agent.lensRelY = pt.ry;
      }, idx * 540);
    });
  }

  // ------------------------------------------------------------------------
  // WEBGL + PIXEL-EXACT WORD-LEVEL DOM TEXT RASTERIZER (440x440 Retina 2x!)
  // ------------------------------------------------------------------------
  let gl = null;
  let glProg = null;
  let glBackTex = null;
  let glUniforms = {};

  const WIN_CSS = 220;    // 220x220 CSS px capture window centered on orb
  const TEX_RES = 440;    // 2x Retina resolution for razor-sharp refracted characters
  const DPR_SNAP = TEX_RES / WIN_CSS;

  const backSnapCanvas = document.createElement("canvas");
  backSnapCanvas.width = TEX_RES;
  backSnapCanvas.height = TEX_RES;
  const backSnapCtx = backSnapCanvas.getContext("2d");
  const wordRange = document.createRange();

  function initWebGLGlass() {
    const canvas = document.getElementById("lgGlassCanvas");
    if (!canvas) return;
    gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: false, antialias: true });
    if (!gl) {
      canvas.setAttribute("data-fallback", "true");
      return;
    }

    function compile(type, src) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) return null;
      return s;
    }

    const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) {
      canvas.setAttribute("data-fallback", "true");
      gl = null;
      return;
    }

    glProg = gl.createProgram();
    gl.attachShader(glProg, vs);
    gl.attachShader(glProg, fs);
    gl.linkProgram(glProg);
    gl.useProgram(glProg);

    const quad = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(glProg, "a_pos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    glBackTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, glBackTex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    glUniforms = {
      u_back: gl.getUniformLocation(glProg, "u_back"),
      u_time: gl.getUniformLocation(glProg, "u_time"),
      u_wave: gl.getUniformLocation(glProg, "u_wave"),
      u_squish: gl.getUniformLocation(glProg, "u_squish"),
      u_wobble: gl.getUniformLocation(glProg, "u_wobble"),
      u_lensMode: gl.getUniformLocation(glProg, "u_lensMode")
    };
  }

  // Real-time Word-Level DOM Text & Highlight Capture behind (orbCenterX, orbCenterY)!
  function updateBackdropSnapshot() {
    const ctx = backSnapCtx;
    const radiusPx = 60 * agent.scale;
    const cx = agent.x + radiusPx;
    const cy = agent.y + radiusPx;
    const winLeft = cx - WIN_CSS * 0.5;
    const winTop = cy - WIN_CSS * 0.5;
    const winRight = winLeft + WIN_CSS;
    const winBottom = winTop + WIN_CSS;

    ctx.save();
    ctx.scale(DPR_SNAP, DPR_SNAP);

    const compilerOpen = !document.getElementById("compilerPage")?.hasAttribute("hidden");
    const msSurf = document.getElementById("manuscriptSurface");
    const msRect = msSurf?.getBoundingClientRect();
    const overManuscript = msRect && cx >= msRect.left && cx <= msRect.right && cy >= msRect.top && cy <= msRect.bottom;

    // 1. Exact Underlying Surface Background
    ctx.fillStyle = compilerOpen ? "#111622" : (overManuscript ? "#FCFBF7" : "#F5F4EE");
    ctx.fillRect(0, 0, WIN_CSS, WIN_CSS);

    // Subtle micro-grid dots when outside manuscript
    if (!overManuscript) {
      ctx.fillStyle = compilerOpen ? "rgba(130, 175, 255, 0.22)" : "rgba(20, 20, 19, 0.10)";
      const ox = -((winLeft % 26) + 26) % 26;
      const oy = -((winTop % 26) + 26) % 26;
      for (let gx = ox; gx < WIN_CSS; gx += 26) {
        for (let gy = oy; gy < WIN_CSS; gy += 26) {
          ctx.fillRect(gx, gy, 1.8, 1.8);
        }
      }
    }

    // 2. If in Home Hero sunrise stage, paint luminous warm sunrise glow behind glass orb
    if (agent.mode === "hero-home" && !compilerOpen) {
      ctx.fillStyle = "#FAF8F5";
      ctx.fillRect(0, 0, WIN_CSS, WIN_CSS);
      const sunGrad = ctx.createRadialGradient(WIN_CSS * 0.5, WIN_CSS * 0.62, 10, WIN_CSS * 0.5, WIN_CSS * 0.58, WIN_CSS * 0.62);
      sunGrad.addColorStop(0, "rgba(255, 224, 152, 0.72)");
      sunGrad.addColorStop(0.55, "rgba(255, 184, 122, 0.34)");
      sunGrad.addColorStop(1, "rgba(250, 248, 245, 0)");
      ctx.fillStyle = sunGrad;
      ctx.fillRect(0, 0, WIN_CSS, WIN_CSS);
      ctx.restore();
      return;
    }

    // 2b. If resting in armchair, draw warm lamp glow & chair lines behind sphere
    if (agent.mode === "home" && !compilerOpen) {
      const grad = ctx.createRadialGradient(148, 84, 5, 148, 84, 95);
      grad.addColorStop(0, "rgba(255, 205, 75, 0.55)");
      grad.addColorStop(1, "rgba(255, 205, 75, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, WIN_CSS, WIN_CSS);
      ctx.strokeStyle = "#6E6D65";
      ctx.lineWidth = 2;
      ctx.strokeRect(72, 74, 76, 62);
    }

    // 3. Draw Coral Highlight Spans (.lumi-hl) & Orange Indicator Triangles (.lumi-tri) at exact screen rects!
    const highlights = document.querySelectorAll(".lumi-hl");
    for (let i = 0; i < highlights.length; i++) {
      const rects = highlights[i].getClientRects();
      for (let j = 0; j < rects.length; j++) {
        const r = rects[j];
        if (r.right < winLeft || r.left > winRight || r.bottom < winTop || r.top > winBottom) continue;
        ctx.fillStyle = "rgba(242, 144, 110, 0.42)";
        ctx.fillRect(r.left - winLeft, r.top - winTop, r.width, r.height);
      }
    }

    const tris = document.querySelectorAll(".lumi-tri");
    for (let i = 0; i < tris.length; i++) {
      const r = tris[i].getBoundingClientRect();
      if (r.right < winLeft || r.left > winRight || r.bottom < winTop || r.top > winBottom) continue;
      const tx = r.left - winLeft;
      const ty = r.top - winTop;
      ctx.fillStyle = "#E66232";
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(tx + 9, ty + 5);
      ctx.lineTo(tx, ty + 11);
      ctx.closePath();
      ctx.fill();
    }

    // 4. PIXEL-EXACT WORD-BY-WORD DOM TEXT RASTERIZATION!
    // Every word intersecting the 220x220 window around Lumi is measured via Range & drawn at its true pixel position!
    const textBlocks = overManuscript
      ? document.querySelectorAll("#manuscriptParagraphs p, #lensTakeoverBadge")
      : document.querySelectorAll("#manuscriptParagraphs p, h1, h2, h3, .chapter-desc, .nav-label, .vlab-name, .lt-title, .mn-route-title, .tts-headline, .lumi-digest-strip p");

    ctx.textBaseline = "top";
    for (let b = 0; b < textBlocks.length; b++) {
      const block = textBlocks[b];
      const br = block.getBoundingClientRect();
      if (br.right < winLeft || br.left > winRight || br.bottom < winTop || br.top > winBottom) continue;

      const cs = window.getComputedStyle(block);
      ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const blockColor = cs.color || "#181816";

      // Walk all descendant text nodes inside this block
      const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT, null);
      let tNode;
      while ((tNode = walker.nextNode())) {
        const str = tNode.nodeValue;
        if (!str || !str.trim()) continue;

        // Match non-whitespace word runs and measure each word's exact live DOM bounding rect
        const re = /\S+/g;
        let match;
        while ((match = re.exec(str)) !== null) {
          wordRange.setStart(tNode, match.index);
          wordRange.setEnd(tNode, match.index + match[0].length);
          const wr = wordRange.getBoundingClientRect();
          if (wr.right < winLeft - 10 || wr.left > winRight + 10 || wr.bottom < winTop - 10 || wr.top > winBottom + 10) {
            continue;
          }
          ctx.fillStyle = blockColor;
          ctx.fillText(match[0], wr.left - winLeft, wr.top - winTop + 1);
        }
      }
    }

    ctx.restore();
  }

  // ------------------------------------------------------------------------
  // SPEECH BUBBLE TYPEWRITER
  // ------------------------------------------------------------------------
  function speakInBubble(message, holdMs = null) {
    if (agent.inLensSection) return; // Keep view unobstructed while acting as Manuscript Lens
    const bubble = document.getElementById("lgSpeechBubble");
    const dots = document.getElementById("lgTypingDots");
    const textWrap = document.getElementById("lgBubbleTextWrap");
    const textEl = document.getElementById("lgBubbleText");
    const caret = document.getElementById("lgBubbleCaret");
    if (!bubble) return;

    clearTimeout(agent.typingTimer);
    clearTimeout(agent.bubbleHideTimer);

    const greeter = document.getElementById("lgGreeter");
    const side = agent.x > window.innerWidth * 0.56 ? "left" : "right";
    greeter.setAttribute("data-side", side);

    bubble.classList.add("open");
    dots.removeAttribute("hidden");
    textWrap.setAttribute("hidden", "");
    textEl.textContent = "";
    caret.style.opacity = "1";

    triggerCausticWave();

    agent.typingTimer = setTimeout(() => {
      dots.setAttribute("hidden", "");
      textWrap.removeAttribute("hidden");
      let idx = 0;

      function stepChar() {
        if (idx < message.length) {
          const ch = message[idx++];
          textEl.textContent += ch;
          agent.typingTimer = setTimeout(stepChar, ch === "\n" ? 200 : 24);
        } else {
          caret.style.opacity = "0";
          const duration = holdMs || Math.min(6200, 2000 + message.length * 56);
          agent.bubbleHideTimer = setTimeout(() => {
            if (!agent.chatOpen) bubble.classList.remove("open");
          }, duration);
        }
      }
      stepChar();
    }, 300);
  }

  function triggerCausticWave() {
    agent.waveActive = true;
    agent.waveProgress = 0;
  }

  // ------------------------------------------------------------------------
  // CELEBRATORY FLOWERS, HEARTS & MARKER RINGS
  // ------------------------------------------------------------------------
  function spawnCelebrationBurst(cx, cy, countFlowers = 8, countSparks = 12) {
    const flowerColors = ["#FF8A4D", "#8B5CF6", "#FFD23F", "#FF6BB5", "#34D399"];
    for (let i = 0; i < countFlowers; i++) {
      const ang = (i / countFlowers) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
      const spd = 2.4 + Math.random() * 3.4;
      agent.particles.push({
        kind: i % 3 === 0 ? "heart" : "flower",
        x: cx, y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 2.2,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.12,
        size: 8.5 + Math.random() * 5,
        color: flowerColors[i % flowerColors.length],
        life: 1.0,
        decay: 0.012 + Math.random() * 0.006
      });
    }
    for (let j = 0; j < countSparks; j++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 3.0 + Math.random() * 4.4;
      agent.particles.push({
        kind: "spark",
        x: cx, y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 1.5,
        size: 2.4 + Math.random() * 2.2,
        color: j % 2 === 0 ? "#EA562E" : "#FFD23F",
        life: 1.0,
        decay: 0.024
      });
    }
  }

  function spawnSingleHeart(cx, cy) {
    agent.particles.push({
      kind: "heart",
      x: cx + (Math.random() - 0.5) * 26,
      y: cy - 8,
      vx: (Math.random() - 0.5) * 1.3,
      vy: -1.7 - Math.random() * 1.2,
      rot: (Math.random() - 0.5) * 0.3,
      vrot: 0.02,
      size: 7.5 + Math.random() * 3.5,
      color: Math.random() > 0.5 ? "#FF6B8B" : "#FF8A4D",
      life: 1.0,
      decay: 0.017
    });
  }

  function drawMarkerRingAround(x, y) {
    agent.markerRings.push({ x, y, progress: 0, alpha: 1.0 });
  }

  function renderToysCanvas() {
    const canvas = document.getElementById("lgToysCanvas");
    if (!canvas) return;
    if (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight) {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = agent.markerRings.length - 1; i >= 0; i--) {
      const mr = agent.markerRings[i];
      mr.progress = Math.min(1, mr.progress + 0.048);
      if (mr.progress >= 1) mr.alpha -= 0.009;
      if (mr.alpha <= 0) { agent.markerRings.splice(i, 1); continue; }

      ctx.save();
      ctx.strokeStyle = `rgba(234, 86, 46, ${mr.alpha * 0.85})`;
      ctx.lineWidth = 2.4;
      ctx.lineCap = "round";
      ctx.beginPath();
      const maxAng = mr.progress * Math.PI * 2.15;
      for (let a = 0; a <= maxAng; a += 0.15) {
        const rad = 26 + Math.sin(a * 3.0) * 2.5 + Math.cos(a * 5.0) * 1.8;
        const px = mr.x + Math.cos(a) * rad;
        const py = mr.y + Math.sin(a) * rad * 0.88;
        a === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();
    }

    for (let i = agent.particles.length - 1; i >= 0; i--) {
      const pt = agent.particles[i];
      pt.x += pt.vx;
      pt.y += pt.vy;
      pt.vy += 0.09;
      pt.vx *= 0.985;
      pt.life -= pt.decay;
      if (pt.rot !== undefined) pt.rot += pt.vrot;
      if (pt.life <= 0) { agent.particles.splice(i, 1); continue; }

      ctx.save();
      ctx.globalAlpha = Math.max(0, pt.life);
      ctx.translate(pt.x, pt.y);
      if (pt.rot) ctx.rotate(pt.rot);

      if (pt.kind === "flower") {
        ctx.fillStyle = pt.color;
        for (let p = 0; p < 5; p++) {
          const pa = (p / 5) * Math.PI * 2;
          ctx.beginPath();
          ctx.arc(Math.cos(pa) * pt.size * 0.55, Math.sin(pa) * pt.size * 0.55, pt.size * 0.42, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = "#FFF7CC";
        ctx.beginPath(); ctx.arc(0, 0, pt.size * 0.3, 0, Math.PI * 2); ctx.fill();
      } else if (pt.kind === "heart") {
        const s = pt.size * 0.55;
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.moveTo(0, s * 0.8);
        ctx.bezierCurveTo(-s * 1.4, -s * 0.2, -s * 0.7, -s * 1.3, 0, -s * 0.4);
        ctx.bezierCurveTo(s * 0.7, -s * 1.3, s * 1.4, -s * 0.2, 0, s * 0.8);
        ctx.fill();
      } else {
        ctx.fillStyle = pt.color;
        ctx.beginPath(); ctx.arc(0, 0, pt.size, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }
  }

  // ------------------------------------------------------------------------
  // INTERACTIONS, ESCORT & AI COMMANDS
  // ------------------------------------------------------------------------
  function onOrbClicked() {
    if (agent.draggingLens) return;
    const rPx = 60 * agent.scale;
    spawnCelebrationBurst(agent.x + rPx, agent.y + rPx);
    agent.vy -= 4.8;
    agent.squishX = 0.14;
    agent.squishY = -0.12;
    agent.wobble = 1.25;
    agent.happySquintUntil = performance.now() + 1000;
    window.pulseArmchairFuzzyLumi?.();

    if (agent.mode === "hero-home") {
      agent.wobble = 0.32;
      triggerCausticWave();
      window.toggleSunriseChat?.();
      return;
    }

    if (!agent.inLensSection) {
      const msg = CLICK_GREETINGS[agent.greetIndex % CLICK_GREETINGS.length];
      agent.greetIndex++;
      speakInBubble(msg);
    } else {
      triggerCausticWave();
    }
  }

  function syncViewMode(viewId) {
    const room = document.getElementById("lgAgentRoom");
    const greeter = document.getElementById("lgGreeter");
    const recall = room?.querySelector(".lg-room-recall");
    const bubble = document.getElementById("lgSpeechBubble");
    const cap = document.getElementById("lgChatCapsule");

    if (viewId === "section-home") {
      agent.mode = "hero-home";
      agent.inLensSection = false;
      agent.chatOpen = false;
      cap?.setAttribute("hidden", "");
      bubble?.classList.remove("open");
      room?.setAttribute("data-home", "false");
      greeter?.setAttribute("data-hero-home", "true");
      greeter?.removeAttribute("data-lens-mode");
      if (recall) recall.textContent = "Lumi is in Home";
      agent.wobble = 0.28;
      triggerCausticWave();
    } else {
      agent.mode = "home";
      agent.inLensSection = false;
      agent.targetScale = 0.54;
      room?.setAttribute("data-home", "true");
      greeter?.removeAttribute("data-hero-home");
      greeter?.removeAttribute("data-lens-mode");
      if (recall) recall.textContent = "Call Lumi Home";
      agent.wobble = 0.95;
      triggerCausticWave();
    }
  }

  function returnAgentHome(customMessage = null) {
    agent.mode = "home";
    agent.targetScale = 0.54;
    document.getElementById("lgAgentRoom")?.setAttribute("data-home", "true");
    document.getElementById("lgGreeter")?.removeAttribute("data-lens-mode");
    document.getElementById("lgGreeter")?.removeAttribute("data-hero-home");
    if (customMessage) speakInBubble(customMessage);
  }

  function escortAgentToElement(selectorOrEl, speechText, markSpot = true) {
    const el = typeof selectorOrEl === "string" ? document.querySelector(selectorOrEl) : selectorOrEl;
    if (!el) {
      if (speechText) speakInBubble(speechText);
      return;
    }
    agent.inLensSection = false;
    document.getElementById("lgGreeter")?.removeAttribute("data-lens-mode");
    el.scrollIntoView({ behavior: "smooth", block: "center" });

    setTimeout(() => {
      const r = el.getBoundingClientRect();
      agent.mode = "escort";
      agent.targetScale = 0.60;
      document.getElementById("lgAgentRoom")?.setAttribute("data-home", "false");

      agent.targetX = Math.max(32, Math.min(window.innerWidth - 130, r.left - 80));
      agent.targetY = Math.max(84, Math.min(window.innerHeight - 130, r.top + r.height * 0.2));
      agent.wobble = 1.05;

      if (markSpot) {
        drawMarkerRingAround(r.left + Math.min(80, r.width * 0.5), r.top + Math.min(30, r.height * 0.5));
      }
      spawnCelebrationBurst(agent.targetX + 36, agent.targetY + 36, 5, 8);
      if (speechText) speakInBubble(speechText, 5200);
    }, 520);
  }

  function toggleLiquidGlassChat(forceOpen = null) {
    const cap = document.getElementById("lgChatCapsule");
    if (!cap) return;
    agent.chatOpen = forceOpen !== null ? forceOpen : cap.hasAttribute("hidden");
    if (agent.chatOpen) {
      cap.removeAttribute("hidden");
      triggerCausticWave();
      setTimeout(() => document.getElementById("lgCapInput")?.focus(), 80);
    } else {
      cap.setAttribute("hidden", "");
    }
  }

  function appendCapsuleMessage(role, html) {
    const box = document.getElementById("lgCapMessages");
    if (!box) return null;
    const div = document.createElement("div");
    div.className = `lg-msg ${role}`;
    div.innerHTML = html;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
    return div;
  }

  async function handleAssistantCommand(rawQuery) {
    const q = rawQuery.trim();
    if (!q) return;
    appendCapsuleMessage("user", q.replace(/</g, "&lt;"));
    const low = q.toLowerCase();

    // 1. C / C++ / Java / HTML / MATLAB Compilers
    if (low.includes("c++") || low.includes("cpp")) {
      appendCapsuleMessage("ai", "Opening the zero-install <strong>C++23 STL Cloud Compiler</strong>!");
      window.openCompilerPage?.("cpp");
      return;
    }
    if (low.includes("java")) {
      appendCapsuleMessage("ai", "Launching the <strong>Java 25 OOP & Multithreading Cloud IDE</strong>!");
      window.openCompilerPage?.("java");
      return;
    }
    if (low.includes("html") || low.includes("css") || low.includes("web")) {
      appendCapsuleMessage("ai", "Opening the <strong>Live HTML5 / CSS3 / JS Split-Screen Preview Sandbox</strong>!");
      window.openCompilerPage?.("html");
      return;
    }
    if (/\bc\b/.test(low) || low.includes("gcc") || low.includes("pointer")) {
      appendCapsuleMessage("ai", "Opening the <strong>C (GCC 14) Pointers & Linked List Cloud Compiler</strong>!");
      window.openCompilerPage?.("c");
      return;
    }

    // 2. Micro-Navigation Walking Route
    if (low.includes("walk") || low.includes("route") || low.includes("navigate") || low.includes("direction")) {
      appendCapsuleMessage("ai", "Starting indoor walking navigation: <strong>Lecture Hall A → Block B (2nd Floor) · 3 min walk, 120 meters</strong>!");
      window.toggleWalkingNavigation?.();
      escortAgentToElement("#microNavCard", "Follow the dashed route from Lecture Hall A to Block B, Room 204!");
      return;
    }

    // 3. SolidWorks / Python / Vivado / MATLAB Lab Filtering
    if (low.includes("solidworks")) {
      window.prefillSlotAndScroll?.("solidworks");
      appendCapsuleMessage("ai", "Filtered verified <strong>SolidWorks 2026</strong> labs for your <strong>1:00 – 2:00 PM</strong> free window!");
      escortAgentToElement("#verifiedLabsList", "CAED & Design Lab 1 (Mech Block, Room 108) has 11 PCs available!");
      return;
    }

    // 4. Book 1-Hour Campus Lab PC
    if (low.includes("book") || low.includes("reserve") || low.includes("slot") || low.includes("pc") || low.includes("matlab") || low.includes("1 pm") || low.includes("1–2")) {
      window.prefillSlotAndScroll?.("matlab");
      appendCapsuleMessage("ai", "Showing verified lecture-free <strong>MATLAB (R2023b)</strong> labs for your <strong>1:00 – 2:00 PM free gap</strong>! Active pass: <strong>CS Lab 3 • Seat #12</strong>.");
      escortAgentToElement("#liveTicketCard", "14 PCs available in CS Lab 3 (Block B, Room 204) — Seat #12 hold pass is live!");
      return;
    }

    // 5. General Viva / Exam Q&A
    const thinking = appendCapsuleMessage("ai", "<em>Thinking...</em>");
    const ansHtml = typeof window.generateSmartExamAnswer === "function"
      ? window.generateSmartExamAnswer(q)
      : "I'm Lumi! I can launch C, C++, Java, HTML, MATLAB, SolidWorks, Physics, Chemistry, or Full-Body Human Anatomy—just tell me what you're studying!";
    setTimeout(() => {
      thinking.innerHTML = ansHtml;
      speakInBubble("Answered in Lumi chat! ✨");
    }, 280);
  }

  function bindAgentEvents() {
    const orbBtn = document.getElementById("lgOrbBtn");
    const askTrigger = document.getElementById("lgAskTrigger");
    const capClose = document.getElementById("lgCapClose");
    const homeBtn = document.getElementById("lgHomeBtn");
    const form = document.getElementById("lgCapForm");
    const capsule = document.getElementById("lgChatCapsule");

    // Allow dragging the orb directly anywhere inside Manuscript Lens Mode!
    let dragMoved = false;
    orbBtn?.addEventListener("pointerdown", (e) => {
      if (agent.inLensSection) {
        agent.draggingLens = true;
        dragMoved = false;
        orbBtn.setPointerCapture?.(e.pointerId);
      }
    });
    orbBtn?.addEventListener("pointermove", (e) => {
      if (agent.draggingLens && agent.inLensSection) {
        dragMoved = true;
        const surf = document.getElementById("manuscriptSurface");
        if (surf) {
          const r = surf.getBoundingClientRect();
          agent.lensRelX = Math.max(0.08, Math.min(0.92, (e.clientX - r.left) / r.width));
          agent.lensRelY = Math.max(0.10, Math.min(0.90, (e.clientY - r.top) / r.height));
        }
        return;
      }
      // Petting / rubbing interaction
      agent.petDistance += Math.hypot(e.movementX || 2, e.movementY || 2);
      agent.wobble = Math.min(1.4, agent.wobble + 0.12);
      if (agent.petDistance > 85) {
        agent.petDistance = 0;
        agent.happySquintUntil = performance.now() + 900;
        const now = performance.now();
        if (now - agent.lastPetHeartAt > 230) {
          agent.lastPetHeartAt = now;
          spawnSingleHeart(agent.x + 60 * agent.scale, agent.y + 18);
        }
      }
    });
    orbBtn?.addEventListener("pointerup", () => {
      if (agent.draggingLens) {
        agent.draggingLens = false;
        if (!dragMoved) onOrbClicked();
        return;
      }
    });
    orbBtn?.addEventListener("click", () => {
      if (!agent.inLensSection) onOrbClicked();
    });

    askTrigger?.addEventListener("click", () => toggleLiquidGlassChat());
    capClose?.addEventListener("click", () => toggleLiquidGlassChat(false));
    homeBtn?.addEventListener("click", () => {
      agent.inLensSection = false;
      returnAgentHome("Back in my cozy chair! 🛋️");
    });

    capsule?.addEventListener("pointermove", (e) => {
      const r = capsule.getBoundingClientRect();
      capsule.style.setProperty("--mx", `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
      capsule.style.setProperty("--my", `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
    });

    document.querySelectorAll(".lg-cap-chips button").forEach(btn => {
      btn.addEventListener("click", () => {
        const cmd = btn.getAttribute("data-cmd");
        if (cmd === "c-cpp") handleAssistantCommand("Open C++ compiler");
        if (cmd === "matlab-lab") handleAssistantCommand("Find MATLAB labs for 1–2 PM");
        if (cmd === "solidworks-lab") handleAssistantCommand("Find SolidWorks lab slot");
        if (cmd === "walk-nav") handleAssistantCommand("Start walking navigation route");
      });
    });

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const inp = document.getElementById("lgCapInput");
      const val = inp.value;
      inp.value = "";
      handleAssistantCommand(val);
    });

    // Orbit around the top white search bar whenever the user focuses or types in it!
    const topSearchInp = document.getElementById("topAiPromptInput");
    let searchBlurTimer = null;
    if (topSearchInp) {
      topSearchInp.addEventListener("focus", () => {
        clearTimeout(searchBlurTimer);
        agent.searchingBar = true;
        document.getElementById("lgAgentRoom")?.setAttribute("data-home", "false");
        document.getElementById("lgGreeter")?.setAttribute("data-lens-mode", "true");
        document.getElementById("lgSpeechBubble")?.classList.remove("open");
        triggerCausticWave();
      });
      topSearchInp.addEventListener("input", () => {
        clearTimeout(searchBlurTimer);
        agent.searchingBar = true;
        agent.searchOrbitT += 0.26; // Extra playful glide boost on every keystroke!
        agent.wobble = Math.min(1.15, agent.wobble + 0.16);
      });
      topSearchInp.addEventListener("blur", () => {
        searchBlurTimer = setTimeout(() => {
          agent.searchingBar = false;
          if (!agent.inLensSection && agent.mode === "home") {
            document.getElementById("lgGreeter")?.removeAttribute("data-lens-mode");
            document.getElementById("lgAgentRoom")?.setAttribute("data-home", "true");
          }
        }, 700);
      });
    }

    window.addEventListener("pointermove", (e) => {
      agent.pointerX = e.clientX;
      agent.pointerY = e.clientY;
      agent.lastPointerMove = performance.now();
    }, { passive: true });

    window.addEventListener("keydown", (e) => {
      if (e.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) {
        e.preventDefault();
        toggleLiquidGlassChat(true);
      } else if (e.key === "Escape" && agent.chatOpen) {
        toggleLiquidGlassChat(false);
      }
    });
  }

  // ------------------------------------------------------------------------
  // MAIN 60FPS LOOP
  // ------------------------------------------------------------------------
  let lastTickNow = performance.now();

  function tickAgent(now) {
    const dtMs = Math.min(50, Math.max(4, now - lastTickNow));
    lastTickNow = now;
    const subSteps = Math.max(1, Math.min(3, Math.round(dtMs / 16.67)));

    const seat = document.getElementById("lgRoomSeat");
    const compilerOpen = !document.getElementById("compilerPage")?.hasAttribute("hidden");
    const msSurface = document.getElementById("manuscriptSurface");
    const searchBox = document.getElementById("topAiOmniboxForm");

    if (compilerOpen) {
      agent.targetScale = 0.54;
      agent.targetX = 24;
      agent.targetY = window.innerHeight - 96;
    } else if (agent.mode === "hero-home") {
      const dock = document.getElementById("sunriseLumiDock");
      const dockRect = dock?.getBoundingClientRect();
      if (dockRect && dockRect.width > 10) {
        // Giant sunrise semicircle: top edge aligns cleanly with dock top (~53% rising into screen, bottom half tucked below screen edge!)
        const desiredDia = Math.min(440, Math.max(280, dockRect.width));
        agent.targetScale = desiredDia / 120;
        const rPx = 60 * agent.targetScale;
        const floatBob = Math.sin(now * 0.0020) * 4.5;
        agent.targetX = dockRect.left + dockRect.width * 0.5 - rPx;
        agent.targetY = dockRect.top + floatBob;
      }
    } else if (agent.searchingBar && searchBox) {
      // ORBIT SMOOTHLY AROUND THE WHITE SEARCH BAR PERIMETER WHILE USER SEARCHES!
      const sr = searchBox.getBoundingClientRect();
      agent.searchOrbitT += 0.022 * subSteps;
      agent.targetScale = 0.52;
      const rPx = 60 * agent.scale;
      const cx = sr.left + sr.width * 0.5;
      const cy = sr.top + sr.height * 0.5;
      const rx = sr.width * 0.5 + rPx * 0.72;
      const ry = sr.height * 0.5 + rPx * 0.65;
      // Superellipse (rounded-stadium) perimeter path hugging the white search bar cleanly!
      const ca = Math.cos(agent.searchOrbitT);
      const sa = Math.sin(agent.searchOrbitT);
      const sx = Math.sign(ca) * Math.pow(Math.abs(ca), 0.62);
      const sy = Math.sign(sa) * Math.pow(Math.abs(sa), 0.62);
      agent.targetX = cx + sx * rx - rPx;
      agent.targetY = cy + sy * ry - rPx;
    } else if (agent.inLensSection && msSurface) {
      // TAKE OVER MANUSCRIPT AT FULL 122PX SIZE!
      const mr = msSurface.getBoundingClientRect();
      agent.targetScale = 1.02;
      const rPx = 60 * agent.scale;
      agent.targetX = mr.left + mr.width * agent.lensRelX - rPx;
      agent.targetY = mr.top + mr.height * agent.lensRelY - rPx;
    } else if (agent.mode === "home") {
      const seatRect = seat?.getBoundingClientRect();
      if (seatRect && seatRect.width > 10 && window.innerWidth > 780) {
        agent.targetScale = 0.58;
        const rPx = 60 * 0.58;
        agent.targetX = seatRect.left + seatRect.width * 0.5 - rPx;
        agent.targetY = seatRect.top + seatRect.height * 0.5 - rPx - 2;
      } else {
        agent.targetScale = 0.58;
        agent.targetX = window.innerWidth - 88;
        agent.targetY = window.innerHeight - 98;
      }
    }

    // Frame-rate independent smooth spring physics!
    const stiff = agent.inLensSection ? 0.22 : (agent.mode === "hero-home" ? 0.18 : (agent.mode === "home" ? 0.18 : 0.10));
    const damp = agent.inLensSection ? 0.68 : 0.72;
    for (let s = 0; s < subSteps; s++) {
      agent.vx = (agent.vx + (agent.targetX - agent.x) * stiff) * damp;
      agent.vy = (agent.vy + (agent.targetY - agent.y) * stiff) * damp;
      agent.x += agent.vx;
      agent.y += agent.vy;
      agent.scale += (agent.targetScale - agent.scale) * 0.18;
    }

    const targetLensBlend = (agent.inLensSection && !compilerOpen) ? 1.0 : 0.28;
    agent.lensBlend += (targetLensBlend - agent.lensBlend) * 0.14;

    const speed = Math.hypot(agent.vx, agent.vy);
    const maxSquish = agent.mode === "hero-home" ? 0.035 : 0.11;
    const targetSqX = Math.max(-maxSquish, Math.min(maxSquish, (Math.abs(agent.vx) - Math.abs(agent.vy)) * 0.005));
    agent.squishX += (targetSqX - agent.squishX) * 0.20;
    agent.squishY += (-targetSqX - agent.squishY) * 0.20;

    // Properly bounded liquid wobble (silky calm dome on giant Sunrise Lumi, playful bounce when small!)
    const baseWob = agent.mode === "hero-home" ? 0.04 : 0.16;
    const maxWob = agent.mode === "hero-home" ? 0.24 : 0.95;
    agent.wobble = Math.min(maxWob, Math.max(baseWob, agent.wobble * 0.88 + Math.min(0.10, speed * 0.005)));

    if (!agent.waveActive && Math.sin(now * 0.00065) > 0.996) triggerCausticWave();
    if (agent.waveActive) {
      agent.waveProgress += 0.016;
      if (agent.waveProgress >= 1.0) { agent.waveActive = false; agent.waveProgress = 0; }
    }

    const greeter = document.getElementById("lgGreeter");
    if (greeter) {
      greeter.style.setProperty("--k", agent.scale.toFixed(3));
      greeter.style.transform = `translate3d(${agent.x.toFixed(1)}px, ${agent.y.toFixed(1)}px, 0)`;

      // On Home section, our giant Plush Fuzzy Lumi (#homeFuzzyLumi) takes center stage while the armchair stays empty!
      // On 1-Hr Lab Slots, Lumi sits in its lit bottom-left armchair and yields smoothly if scrolled down to the footer.
      let showOpacity = 1;
      if (agent.mode === "hero-home" && !compilerOpen) {
        showOpacity = 0;
      } else if (!compilerOpen) {
        const footerEl = document.getElementById("shiftlabFooter");
        if (footerEl) {
          const fr = footerEl.getBoundingClientRect();
          if (fr.top < window.innerHeight * 0.72) {
            showOpacity = Math.max(0, Math.min(1, (fr.top - window.innerHeight * 0.25) / (window.innerHeight * 0.47)));
          }
        }
      }
      greeter.style.opacity = showOpacity.toFixed(3);
      greeter.style.visibility = showOpacity <= 0.02 ? "hidden" : "visible";
    }

    // Expressive Pill Eyes (slightly softened opacity during active text magnification so words read cleanly!)
    const face = document.getElementById("lgFaceSvg");
    const eyesNormal = document.getElementById("lgEyesNormal");
    const eyesHappy = document.getElementById("lgEyesHappy");
    if (face && eyesNormal && eyesHappy) {
      const rPx = 60 * agent.scale;
      let focusX = agent.pointerX;
      let focusY = agent.pointerY;
      if (agent.searchingBar && searchBox) {
        const sr = searchBox.getBoundingClientRect();
        focusX = sr.left + sr.width * 0.45;
        focusY = sr.top + sr.height * 0.4;
      }
      const lookDx = Math.max(-1, Math.min(1, (focusX - (agent.x + rPx)) / 220));
      const lookDy = Math.max(-1, Math.min(1, (focusY - (agent.y + rPx)) / 220));
      const breatheY = Math.sin(now * 0.0032) * 1.2;

      face.style.opacity = (agent.inLensSection && speed > 0.8) ? "0.72" : "0.96";

      if (now < agent.happySquintUntil) {
        eyesNormal.style.display = "none";
        eyesHappy.style.display = "block";
      } else {
        eyesNormal.style.display = "block";
        eyesHappy.style.display = "none";
        if (now > agent.nextBlinkAt) {
          agent.blinkUntil = now + 130;
          agent.nextBlinkAt = now + 2900 + Math.random() * 2500;
        }
        eyesNormal.setAttribute("transform", `scale(1, ${now < agent.blinkUntil ? 0.12 : 1.0})`);
      }
      face.style.transform = `translate(${(lookDx * 7.5).toFixed(1)}px, ${(lookDy * 6.0 + breatheY).toFixed(1)}px)`;
    }

    // Render WebGL Liquid Glass Shader with live word-level DOM snapshot!
    if (gl && glProg) {
      updateBackdropSnapshot();
      gl.viewport(0, 0, 560, 560);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.useProgram(glProg);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, glBackTex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, backSnapCanvas);

      gl.uniform1i(glUniforms.u_back, 0);
      gl.uniform1f(glUniforms.u_time, now * 0.001);
      gl.uniform1f(glUniforms.u_wave, agent.waveProgress);
      gl.uniform2f(glUniforms.u_squish, agent.squishX, agent.squishY);
      gl.uniform1f(glUniforms.u_wobble, agent.wobble);
      gl.uniform1f(glUniforms.u_lensMode, agent.lensBlend);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }

    renderToysCanvas();
    requestAnimationFrame(tickAgent);
  }

  window.addEventListener("DOMContentLoaded", () => {
    mountAgentDOM();
    initWebGLGlass();

    const seat = document.getElementById("lgRoomSeat");
    if (seat) {
      const r = seat.getBoundingClientRect();
      if (r.width > 0) {
        const rPx = 60 * 0.54;
        agent.x = r.left + r.width * 0.5 - rPx;
        agent.y = r.top + r.height * 0.5 - rPx;
      }
    }

    requestAnimationFrame(tickAgent);

    // If landing on Home section, Lumi hops out of its armchair (lamp off!) into the Home Sunrise stage
    if (document.body.getAttribute("data-active-view") === "section-home" || !document.getElementById("section-home")?.hasAttribute("hidden")) {
      setTimeout(() => syncViewMode("section-home"), 120);
    } else {
      setTimeout(() => {
        const hr = new Date().getHours();
        const salutation = hr < 12 ? "Good morning!" : (hr < 17 ? "Good afternoon!" : "Good evening!");
        speakInBubble(`${salutation} I'm Lumi.\nClick me or '✦ Ask Lumi' to explore!`);
      }, 900);
    }
  });
})();
