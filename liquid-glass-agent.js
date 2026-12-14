/* ==========================================================================
   LUMI GREETER & LIQUID GLASS AI WEBSITE ASSISTANT
   Faithful replication of Irakli Lolashvili's (lolashvili.design) WebGL
   Liquid Glass Orb Companion + Illustrated Sidebar Room + Flower/Heart Canvas
   + Expandable Optical Liquid-Glass AI Website Helper & Navigator
   ========================================================================== */

(function () {
  // ------------------------------------------------------------------------
  // 1. WEBGL GLSL LIQUID GLASS SHADER (Matches lolashvili.design optical lens)
  //    - 12-tap Golden-Angle Vogel Spiral frost blur
  //    - Radial spherical lens bend: f = 1.0 - kBend*(0.17*(1-r^4) + 0.88*edge^1.5)
  //    - #ea562e glass thickness tint + FBM iridescent caustic sweep (#6600ff -> #e1ff00)
  //    - Top-left specular glint + bottom-right warm bounce + jelly rim wobble
  // ------------------------------------------------------------------------
  const VERT_SRC = `
    attribute vec2 a_pos;
    varying vec2 v_uv;
    void main() {
      v_uv = a_pos * 0.5 + 0.5;
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  const FRAG_SRC = `
    precision highp float;
    varying vec2 v_uv;
    uniform sampler2D u_back;
    uniform float u_time;
    uniform float u_wave;
    uniform vec2 u_squish;
    uniform float u_wobble;
    uniform vec2 u_look;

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

    void main() {
      // 160x160 canvas overscans a 120x120 sphere (radius = 60/80 = 0.75 in NDC)
      vec2 p = (v_uv - 0.5) * 2.0;
      p.y = -p.y; // top-down screen space

      // Apply squash/stretch & organic rim wobble
      p.x /= (1.0 + u_squish.x);
      p.y /= (1.0 + u_squish.y);

      float ang = atan(p.y, p.x);
      float wob = sin(ang * 3.0 + u_time * 4.2) * 0.018 * u_wobble
                + cos(ang * 5.0 - u_time * 5.6) * 0.011 * u_wobble;

      float sphereRad = 0.75 + wob;
      vec2 d = p / sphereRad;
      float r = length(d);

      // Anti-aliased alpha outside glass sphere
      float alpha = 1.0 - smoothstep(0.982, 1.012, r);
      if (alpha <= 0.002) {
        gl_FragColor = vec4(0.0);
        return;
      }

      float rc = min(r, 1.0);
      float edge = smoothstep(0.32, 1.0, rc);

      // Radial lens bend (magnifies center + strongly refracts rim)
      float kBend = 1.85;
      float f = 1.0 - kBend * (0.17 * (1.0 - pow(rc, 4.0)) + 0.72 * pow(edge, 1.5));
      vec2 refracted = d * f;

      // Map refracted [-1..1] into u_back [0..1] (200px backdrop window)
      vec2 baseUV = vec2(0.5 + refracted.x * 0.36, 0.5 + refracted.y * 0.36);

      // 12-tap Golden-Angle (2.39996 rad) Vogel Spiral Frost Blur
      float kFrost = 0.022 * (0.45 + 0.75 * edge);
      vec3 backCol = vec3(0.0);
      for (int i = 0; i < 12; i++) {
        float fi = float(i);
        float rad = sqrt((fi + 0.5) / 12.0) * kFrost;
        float theta = fi * 2.39996323;
        vec2 off = vec2(cos(theta), sin(theta)) * rad;
        backCol += texture2D(u_back, clamp(baseUV + off, 0.02, 0.98)).rgb;
      }
      backCol /= 12.0;

      // Base warm tangelo-orange glass body (#ea562e -> warm gold core)
      vec3 kColor = vec3(0.918, 0.337, 0.180);     // #ea562e
      vec3 warmCore = vec3(1.0, 0.91, 0.52);       // warm luminous golden-amber
      vec3 lilacCrown = vec3(0.95, 0.64, 0.85);    // soft iridescent crown

      // Mix refracted backdrop with warm glass thickness
      float thick = smoothstep(0.12, 0.98, rc);
      vec3 glassTint = mix(warmCore, kColor, smoothstep(0.08, 0.88, rc));
      glassTint = mix(glassTint, lilacCrown, smoothstep(0.35, -0.85, d.y) * 0.42);

      // Preserve refracted dark text contrast inside center lens while glowing warm
      float luma = dot(backCol, vec3(0.299, 0.587, 0.114));
      vec3 col = mix(backCol * vec3(1.04, 0.96, 0.78), glassTint, 0.46 + 0.42 * thick);
      col = mix(col * 0.68, col, smoothstep(0.18, 0.85, luma));

      // Animated FBM Iridescent Caustic Sweep (#6600ff -> #e1ff00 -> #ff5238)
      if (u_wave > 0.001) {
        float n = fbm(d * 2.4 + vec2(u_time * 0.7, -u_time * 0.5));
        float sweepPos = mix(-1.35, 1.45, u_wave);
        float band = 1.0 - smoothstep(0.0, 0.52, abs((d.x * 0.7 + d.y * 0.5 + n * 0.45) - sweepPos));
        vec3 kLead = vec3(0.40, 0.0, 1.0);   // #6600ff
        vec3 kMid  = vec3(0.88, 1.0, 0.0);   // #e1ff00
        vec3 waveCol = mix(kLead, kMid, smoothstep(-0.2, 0.35, d.x - sweepPos));
        col += waveCol * band * 0.36 * sin(u_wave * 3.14159);
      }

      // Inner Rim Depth & Coral Dispersion
      float rim = smoothstep(0.72, 1.0, rc);
      float diag = clamp((-d.x * 0.65 - d.y * 0.75) * 0.5 + 0.5, 0.0, 1.0);
      col = mix(col, vec3(0.76, 0.21, 0.07), rim * (1.0 - diag) * 0.52);
      col += vec3(1.0, 0.48, 0.32) * pow(rim, 2.2) * 0.38;

      // Crisp 1px Diagonal Specular Rim Highlight
      float crispRim = smoothstep(0.93, 0.985, rc) * (1.0 - smoothstep(0.985, 1.01, rc));
      col += vec3(1.0, 0.97, 0.92) * crispRim * (0.35 + 0.65 * diag);

      // Sharp Top-Left Specular Glint + Bottom-Right Warm Bounce Glint
      float glintTL = exp(-dot(d - vec2(-0.34, -0.46), d - vec2(-0.34, -0.46)) * 18.0);
      float glintBR = exp(-dot(d - vec2(0.22, 0.66), d - vec2(0.22, 0.66)) * 11.0);
      col += vec3(1.0, 0.99, 0.96) * glintTL * 0.58;
      col += vec3(1.0, 0.74, 0.38) * glintBR * 0.32;

      gl_FragColor = vec4(clamp(col, 0.0, 1.0), alpha);
    }
  `;

  // ------------------------------------------------------------------------
  // 2. AGENT STATE & PHYSICS
  // ------------------------------------------------------------------------
  const agent = {
    mode: "home",          // "home" | "roaming" | "escort"
    x: 90,
    y: 520,
    vx: 0,
    vy: 0,
    targetX: 90,
    targetY: 520,
    scale: 0.56,           // ~67px resting in chair, ~76px when roaming/chatting
    targetScale: 0.56,
    squishX: 0,
    squishY: 0,
    wobble: 0.25,
    waveProgress: 0,
    waveActive: false,
    pointerX: window.innerWidth * 0.5,
    pointerY: window.innerHeight * 0.4,
    lastPointerMove: performance.now(),
    idleRingDrawn: false,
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
    "Hi there! I'm Lumi, ShiftLab's little Liquid Glass agent.",
    "Flowers for you! 🌸 Need a free MATLAB or SolidWorks PC?",
    "Click '✦ Ask AI' below me—I can jump to any lab or run code for you!",
    "Only 1 free hour between lectures? BSN Lab 304 has 14 PCs open 2–3 PM!",
    "Try rubbing me with your cursor—or press '/' anywhere to chat!"
  ];

  // ------------------------------------------------------------------------
  // 3. INJECT DOM: TOYS CANVAS + SIDEBAR ILLUSTRATED ROOM + FIXED ORB + LIQUID GLASS CHAT
  // ------------------------------------------------------------------------
  function mountAgentDOM() {
    // A. Full-screen Celebratory Flowers / Hearts / Marker Ring Canvas
    const toysCanvas = document.createElement("canvas");
    toysCanvas.id = "lgToysCanvas";
    toysCanvas.className = "lg-toys-canvas";
    toysCanvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(toysCanvas);

    // B. Illustrated Living Room inside Left Transparent Sidebar (above footer)
    const sidebarFooter = document.querySelector(".sidebar-footer");
    if (sidebarFooter) {
      const roomWrap = document.createElement("div");
      roomWrap.className = "lg-agent-room";
      roomWrap.id = "lgAgentRoom";
      roomWrap.setAttribute("data-home", "true");
      roomWrap.title = "Lumi's Cozy Study Corner (Click to call Lumi home)";
      roomWrap.innerHTML = `
        <svg class="lg-room-svg" viewBox="0 0 192 124" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <!-- Warm Ambient Floor Lamp Halo (illuminates when data-home="true") -->
          <circle class="lg-lamp-halo" cx="148" cy="46" r="36" fill="#FFD66E" opacity="0.25" />

          <!-- Framed Wall Mountain Picture (Top-Left) -->
          <rect x="14" y="16" width="28" height="21" rx="2.5" stroke="#8C8C84" stroke-width="1.3" fill="#FAF9F4"/>
          <path d="M18 33 L25 24 L30 30 L34 26 L39 33 Z" stroke="#8C8C84" stroke-width="1.1" fill="rgba(232,93,42,0.14)"/>
          <circle cx="33" cy="21.5" r="2" fill="#E85D2A" opacity="0.65"/>

          <!-- Soft Oval Floor Rug -->
          <ellipse cx="83" cy="108" rx="58" ry="8.5" fill="rgba(20,20,19,0.045)" stroke="rgba(140,140,132,0.35)" stroke-width="1" stroke-dasharray="3 3"/>

          <!-- Potted Sprout Plant (Bottom-Left) -->
          <g class="lg-room-plant">
            <path d="M20 94 H32 L30 108 H22 Z" stroke="#7A7972" stroke-width="1.3" fill="#EFECE3"/>
            <path d="M26 94 V80" stroke="#5A7D5A" stroke-width="1.4" stroke-linecap="round"/>
            <path d="M26 86 C20 84 18 79 22 77 C25 76 26 82 26 86 Z" fill="rgba(14,159,110,0.28)" stroke="#4E7A52" stroke-width="1.1"/>
            <path d="M26 83 C32 81 34 76 30 74 C27 73 26 79 26 83 Z" fill="rgba(14,159,110,0.28)" stroke="#4E7A52" stroke-width="1.1"/>
          </g>

          <!-- Cozy Rounded Armchair (Center Seat for Lumi!) -->
          <rect x="52" y="42" width="60" height="48" rx="18" fill="#F4F2EA" stroke="#7D7C74" stroke-width="1.4"/>
          <!-- Left & Right Armrests -->
          <rect x="44" y="64" width="16" height="32" rx="8" fill="#FAF8F2" stroke="#7D7C74" stroke-width="1.4"/>
          <rect x="104" y="64" width="16" height="32" rx="8" fill="#FAF8F2" stroke="#7D7C74" stroke-width="1.4"/>
          <!-- Seat Cushion -->
          <rect x="54" y="78" width="56" height="17" rx="7.5" fill="#FFFFFF" stroke="#7D7C74" stroke-width="1.4"/>
          <!-- Chair Wooden Legs -->
          <line x1="56" y1="96" x2="53" y2="107" stroke="#6E6D66" stroke-width="1.8" stroke-linecap="round"/>
          <line x1="108" y1="96" x2="111" y2="107" stroke="#6E6D66" stroke-width="1.8" stroke-linecap="round"/>

          <!-- Floor Lamp (Right) -->
          <line x1="148" y1="54" x2="148" y2="107" stroke="#7D7C74" stroke-width="1.6"/>
          <path d="M138 107 H158" stroke="#7D7C74" stroke-width="2" stroke-linecap="round"/>
          <!-- Warm Glowing Bulb & Shade -->
          <circle class="lg-lamp-bulb" cx="148" cy="53" r="4.5" fill="#FFC93C"/>
          <path class="lg-lamp-shade" d="M136 53 L141 36 H155 L160 53 Z" fill="#FFF3CF" stroke="#7D7C74" stroke-width="1.4" stroke-linejoin="round"/>
        </svg>
        <div class="lg-room-seat" id="lgRoomSeat" data-agent-seat="true"></div>
        <span class="lg-room-recall">Call Lumi Home</span>
      `;
      roomWrap.addEventListener("click", () => {
        if (agent.mode !== "home") {
          returnAgentHome("Back in my cozy chair! Lamp on ✨");
        } else {
          onOrbClicked();
        }
      });
      sidebarFooter.parentNode.insertBefore(roomWrap, sidebarFooter);
    }

    // C. SVG Optical Liquid-Glass Filter for the Interactive Chat Capsule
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

    // D. Fixed Physics-Driven Liquid Glass Greeter Orb + Dark Speech Bubble + Expandable Liquid Glass AI Chatbot
    const greeter = document.createElement("div");
    greeter.id = "lgGreeter";
    greeter.className = "lg-greeter";
    greeter.setAttribute("data-side", "right");
    greeter.innerHTML = `
      <!-- Floating Dark Typewriter Speech Bubble (lolashvili.design exact style) -->
      <div class="lg-bubble" id="lgSpeechBubble" role="status" aria-live="polite">
        <div class="lg-dots" id="lgTypingDots" hidden>
          <span></span><span></span><span></span>
        </div>
        <div class="lg-bubble-text-wrap" id="lgBubbleTextWrap">
          <span id="lgBubbleText"></span><span class="lg-caret" id="lgBubbleCaret"></span>
        </div>
      </div>

      <!-- Mini Liquid-Glass Action Pill right beneath the Orb -->
      <button type="button" class="lg-ask-trigger" id="lgAskTrigger" title="Open Liquid Glass AI Website Assistant (Shortcut: /)">
        <span class="lg-ask-spark">✦</span>
        <span>Ask AI</span>
      </button>

      <!-- The 120x120 Scaled WebGL Liquid Glass Sphere + 3 Gaussian Specular Highlights + Pill Eyes -->
      <button type="button" class="lg-orb-btn" id="lgOrbBtn" aria-label="Interact with Lumi Liquid Glass AI Agent">
        <div class="lg-ball" id="lgBall">
          <canvas class="lg-glass-canvas" id="lgGlassCanvas" width="160" height="160"></canvas>
          <div class="lg-inside">
            <!-- 3 Soft Gaussian-Blurred Specular Highlight Layers (ellipse10, 11, 12) -->
            <svg class="lg-lit lg-lit-10" viewBox="0 0 90 90" aria-hidden="true">
              <defs><filter id="lgBlur10"><feGaussianBlur stdDeviation="12"/></filter></defs>
              <circle cx="45" cy="45" r="15" fill="#FFFFFF" opacity="0.75" filter="url(#lgBlur10)"/>
            </svg>
            <svg class="lg-lit lg-lit-12" viewBox="0 0 80 90" aria-hidden="true">
              <defs><filter id="lgBlur12"><feGaussianBlur stdDeviation="6"/></filter></defs>
              <path d="M36 8 C62 16 72 42 62 72 C67 44 55 22 36 8 Z" fill="#FFFFFF" opacity="0.62" filter="url(#lgBlur12)"/>
            </svg>

            <!-- Expressive Animated White Rounded-Rectangle Eyes -->
            <svg class="lg-face" id="lgFaceSvg" viewBox="-36 -36 72 72" aria-hidden="true">
              <g id="lgEyesNormal">
                <rect id="lgEyeL" x="-16" y="-11" width="10.5" height="22" rx="5.2" fill="#FFFFFF"/>
                <rect id="lgEyeR" x="5.5" y="-11" width="10.5" height="22" rx="5.2" fill="#FFFFFF"/>
              </g>
              <g id="lgEyesHappy" style="display:none">
                <path d="M-18 -1 Q-11 -11 -4 -1" stroke="#FFFFFF" stroke-width="4.8" stroke-linecap="round" fill="none"/>
                <path d="M4 -1 Q11 -11 18 -1" stroke="#FFFFFF" stroke-width="4.8" stroke-linecap="round" fill="none"/>
              </g>
            </svg>
          </div>
        </div>
      </button>

      <!-- EXPANDABLE TRUE LIQUID-GLASS INTERACTIVE AI WEBSITE HELPER DRAWER -->
      <div class="lg-chat-capsule" id="lgChatCapsule" hidden>
        <div class="lg-capsule-refract-bg"></div>
        <div class="lg-capsule-sheen" id="lgCapsuleSheen"></div>

        <div class="lg-capsule-content">
          <div class="lg-cap-header">
            <div class="lg-cap-title">
              <span class="lg-cap-live-dot"></span>
              <div>
                <strong>Lumi · Liquid Glass Website AI</strong>
                <small>Navigates sections · Books 1-hr labs · Runs compilers</small>
              </div>
            </div>
            <div class="lg-cap-header-btns">
              <button type="button" class="lg-cap-mini-btn" id="lgHomeBtn" title="Send Lumi back to armchair">🏠 Chair</button>
              <button type="button" class="lg-cap-close" id="lgCapClose" aria-label="Close AI helper">✕</button>
            </div>
          </div>

          <div class="lg-cap-messages" id="lgCapMessages">
            <div class="lg-msg ai">
              Hi! I’m your Liquid Glass guide. Ask me anything about <strong>ShiftLab</strong>—I can scroll you to any course/software, reserve a <strong>2:00–3:00 PM campus lab PC</strong>, launch a <strong>free demo compiler</strong>, or solve exam Viva doubts!
            </div>
          </div>

          <div class="lg-cap-chips">
            <button type="button" data-cmd="tour">🧭 Guided Tour</button>
            <button type="button" data-cmd="book-pc">🪑 Book 2–3 PM PC</button>
            <button type="button" data-cmd="run-matlab">⚡ MATLAB Demo</button>
            <button type="button" data-cmd="open-caed">📐 SolidWorks 3D</button>
          </div>

          <form class="lg-cap-form" id="lgCapForm">
            <input type="text" id="lgCapInput" placeholder="Ask about the site, labs, or tomorrow's exam..." autocomplete="off" />
            <button type="submit" aria-label="Send message">↑</button>
          </form>
        </div>
      </div>
    `;
    document.body.appendChild(greeter);

    bindAgentEvents();
  }

  // ------------------------------------------------------------------------
  // 4. WEBGL SHADER + LIVE DOM BACKDROP TEXTURE INITIALIZER
  // ------------------------------------------------------------------------
  let gl = null;
  let glProg = null;
  let glBackTex = null;
  let glUniforms = {};
  const backSnapCanvas = document.createElement("canvas");
  backSnapCanvas.width = 200;
  backSnapCanvas.height = 200;
  const backSnapCtx = backSnapCanvas.getContext("2d");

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
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        console.warn("LiquidGlass shader compile warning:", gl.getShaderInfoLog(s));
        return null;
      }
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
      u_look: gl.getUniformLocation(glProg, "u_look")
    };
  }

  // Captures live DOM backdrop colors, grid dots, armchair lines & visible text behind the orb!
  function updateBackdropSnapshot() {
    const ctx = backSnapCtx;
    const w = 200, h = 200;
    const compilerOpen = !document.getElementById("compilerPage")?.hasAttribute("hidden");

    // 1. Base page background under orb
    ctx.fillStyle = compilerOpen ? "#111622" : "#F5F4EE";
    ctx.fillRect(0, 0, w, h);

    // 2. Subtle architectural dot grid so lens refraction is visibly bending geometry even over blank space
    ctx.fillStyle = compilerOpen ? "rgba(130, 175, 255, 0.22)" : "rgba(20, 20, 19, 0.14)";
    const ox = -(agent.x % 24);
    const oy = -(agent.y % 24);
    for (let gx = ox; gx < w; gx += 24) {
      for (let gy = oy; gy < h; gy += 24) {
        ctx.fillRect(gx, gy, 2.2, 2.2);
      }
    }

    // 3. If seated in armchair, paint chair cushion & warm lamp glow behind sphere for true glass refraction
    if (agent.mode === "home" && !compilerOpen) {
      const grad = ctx.createRadialGradient(135, 75, 5, 135, 75, 90);
      grad.addColorStop(0, "rgba(255, 205, 75, 0.65)");
      grad.addColorStop(1, "rgba(255, 205, 75, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = "#5C5B54";
      ctx.lineWidth = 3;
      ctx.strokeRect(52, 62, 96, 72);
    }

    // 4. Sample nearby visible text/cards intersecting the 200x200 window around (agent.x, agent.y)
    const cx = agent.x + 36;
    const cy = agent.y + 36;
    const left = cx - 100;
    const top = cy - 100;

    const candidates = document.querySelectorAll("h1, h2, h3, p, .nav-label, .clc-name, .lumi-hl, .btn-primary-kinetic");
    ctx.font = "bold 15px 'Plus Jakarta Sans', monospace";
    let drawn = 0;
    for (let i = 0; i < candidates.length && drawn < 6; i++) {
      const el = candidates[i];
      const r = el.getBoundingClientRect();
      if (r.bottom < top || r.top > top + 200 || r.right < left || r.left > left + 200) continue;

      const bg = window.getComputedStyle(el).backgroundColor;
      if (bg && bg !== "rgba(0, 0, 0, 0)" && bg !== "transparent") {
        ctx.fillStyle = bg;
        ctx.fillRect(r.left - left, r.top - top, r.width, r.height);
      }

      const txt = (el.textContent || "").trim().slice(0, 42);
      if (txt) {
        ctx.fillStyle = compilerOpen ? "#E2E8F8" : "#181816";
        ctx.fillText(txt, r.left - left, r.top - top + 18);
        drawn++;
      }
    }
  }

  // ------------------------------------------------------------------------
  // 5. SPEECH BUBBLE TYPEWRITER (3 Bouncing Dots -> 34ms/char + #ff8a4d Caret)
  // ------------------------------------------------------------------------
  function speakInBubble(message, holdMs = null) {
    const bubble = document.getElementById("lgSpeechBubble");
    const dots = document.getElementById("lgTypingDots");
    const textWrap = document.getElementById("lgBubbleTextWrap");
    const textEl = document.getElementById("lgBubbleText");
    const caret = document.getElementById("lgBubbleCaret");
    if (!bubble) return;

    clearTimeout(agent.typingTimer);
    clearTimeout(agent.bubbleHideTimer);

    // Flip side if orb is on the right half of viewport
    const greeter = document.getElementById("lgGreeter");
    const side = agent.x > window.innerWidth * 0.58 ? "left" : "right";
    greeter.setAttribute("data-side", side);

    bubble.classList.add("open");
    dots.removeAttribute("hidden");
    textWrap.setAttribute("hidden", "");
    textEl.textContent = "";
    caret.style.opacity = "1";

    // Trigger iridescent glass wave sweep!
    triggerCausticWave();

    // Show 3 bouncing dots for 340ms, then stream characters at 30ms/char
    agent.typingTimer = setTimeout(() => {
      dots.setAttribute("hidden", "");
      textWrap.removeAttribute("hidden");
      let idx = 0;

      function stepChar() {
        if (idx < message.length) {
          const ch = message[idx++];
          textEl.textContent += ch;
          const delay = ch === "\n" ? 240 : 26;
          agent.typingTimer = setTimeout(stepChar, delay);
        } else {
          caret.style.opacity = "0";
          const duration = holdMs || Math.min(7200, 2200 + message.length * 62);
          agent.bubbleHideTimer = setTimeout(() => {
            if (!agent.chatOpen) bubble.classList.remove("open");
          }, duration);
        }
      }
      stepChar();
    }, 340);
  }

  function triggerCausticWave() {
    agent.waveActive = true;
    agent.waveProgress = 0;
  }

  // ------------------------------------------------------------------------
  // 6. CELEBRATORY FLOWERS, HEARTS, SPARKS & HAND-DRAWN CURSOR RING
  // ------------------------------------------------------------------------
  function spawnCelebrationBurst(cx, cy, countFlowers = 9, countSparks = 14) {
    const flowerColors = ["#FF8A4D", "#8B5CF6", "#FFD23F", "#FF6BB5", "#34D399"];
    for (let i = 0; i < countFlowers; i++) {
      const ang = (i / countFlowers) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
      const spd = 2.4 + Math.random() * 3.6;
      agent.particles.push({
        kind: i % 3 === 0 ? "heart" : "flower",
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 2.2,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.12,
        size: 9 + Math.random() * 6,
        color: flowerColors[i % flowerColors.length],
        life: 1.0,
        decay: 0.011 + Math.random() * 0.006
      });
    }
    for (let j = 0; j < countSparks; j++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 3.2 + Math.random() * 4.8;
      agent.particles.push({
        kind: "spark",
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 1.5,
        size: 2.5 + Math.random() * 2.5,
        color: j % 2 === 0 ? "#EA562E" : "#FFD23F",
        life: 1.0,
        decay: 0.022 + Math.random() * 0.01
      });
    }
  }

  function spawnSingleHeart(cx, cy) {
    agent.particles.push({
      kind: "heart",
      x: cx + (Math.random() - 0.5) * 28,
      y: cy - 10,
      vx: (Math.random() - 0.5) * 1.4,
      vy: -1.8 - Math.random() * 1.4,
      rot: (Math.random() - 0.5) * 0.3,
      vrot: 0.02,
      size: 8 + Math.random() * 4,
      color: Math.random() > 0.5 ? "#FF6B8B" : "#FF8A4D",
      life: 1.0,
      decay: 0.016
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

    // 1. Hand-drawn wobbly orange marker rings (#ea562e)
    for (let i = agent.markerRings.length - 1; i >= 0; i--) {
      const mr = agent.markerRings[i];
      mr.progress = Math.min(1, mr.progress + 0.045);
      if (mr.progress >= 1) mr.alpha -= 0.008;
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

    // 2. Flowers, Hearts & Sparks
    for (let i = agent.particles.length - 1; i >= 0; i--) {
      const pt = agent.particles[i];
      pt.x += pt.vx;
      pt.y += pt.vy;
      pt.vy += 0.09; // gentle gravity
      pt.vx *= 0.985;
      pt.life -= pt.decay;
      if (pt.rot !== undefined) pt.rot += pt.vrot;

      if (pt.life <= 0) {
        agent.particles.splice(i, 1);
        continue;
      }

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
        ctx.beginPath();
        ctx.arc(0, 0, pt.size * 0.3, 0, Math.PI * 2);
        ctx.fill();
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
        ctx.beginPath();
        ctx.arc(0, 0, pt.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  // ------------------------------------------------------------------------
  // 7. INTERACTIONS, ROAMING ESCORT & LIQUID-GLASS AI WEBSITE CO-PILOT
  // ------------------------------------------------------------------------
  function onOrbClicked() {
    const cx = agent.x + 36;
    const cy = agent.y + 36;
    spawnCelebrationBurst(cx, cy);

    // Joyful hop & squint
    agent.vy -= 5.5;
    agent.squishX = 0.16;
    agent.squishY = -0.14;
    agent.wobble = 1.4;
    agent.happySquintUntil = performance.now() + 1100;

    const msg = CLICK_GREETINGS[agent.greetIndex % CLICK_GREETINGS.length];
    agent.greetIndex++;
    speakInBubble(msg);
  }

  function returnAgentHome(customMessage = null) {
    agent.mode = "home";
    agent.targetScale = 0.56;
    document.getElementById("lgAgentRoom")?.setAttribute("data-home", "true");
    if (customMessage) speakInBubble(customMessage);
  }

  function escortAgentToElement(selectorOrEl, speechText, markSpot = true) {
    const el = typeof selectorOrEl === "string" ? document.querySelector(selectorOrEl) : selectorOrEl;
    if (!el) {
      if (speechText) speakInBubble(speechText);
      return;
    }

    el.scrollIntoView({ behavior: "smooth", block: "center" });

    setTimeout(() => {
      const r = el.getBoundingClientRect();
      agent.mode = "escort";
      agent.targetScale = 0.64;
      document.getElementById("lgAgentRoom")?.setAttribute("data-home", "false");

      // Park Lumi right beside the target UI element!
      agent.targetX = Math.max(36, Math.min(window.innerWidth - 130, r.left - 84));
      agent.targetY = Math.max(80, Math.min(window.innerHeight - 130, r.top + r.height * 0.25));
      agent.wobble = 1.1;

      if (markSpot) {
        drawMarkerRingAround(r.left + Math.min(80, r.width * 0.5), r.top + Math.min(30, r.height * 0.5));
      }
      spawnCelebrationBurst(agent.targetX + 36, agent.targetY + 36, 5, 8);
      if (speechText) speakInBubble(speechText, 5600);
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

  // Intelligent Website Navigator + Exam Helper (Controls real site features + calls Gemini if connected!)
  async function handleAssistantCommand(rawQuery) {
    const q = rawQuery.trim();
    if (!q) return;
    appendCapsuleMessage("user", q.replace(/</g, "&lt;"));
    const low = q.toLowerCase();

    // 1. Guided Website Tour Command
    if (low === "tour" || low.includes("tour") || low.includes("how to use") || low.includes("what can this website")) {
      const reply = "Taking you on a quick tour! 1️⃣ Pick your Course & Year in the transparent left index, 2️⃣ Try live 3D MATLAB & SolidWorks sandboxes, 3️⃣ Lock a 2–3 PM campus PC or launch the 0-install Cloud Compiler!";
      appendCapsuleMessage("ai", reply);
      escortAgentToElement("#heroSoftwareSelect", "Start here: pick any paid exam software -> run Free Cloud Demo or lock a 2–3 PM Campus PC!");
      return;
    }

    // 2. Book / Reserve 1-Hour Campus Lab Slot (Problem Statement 4!)
    if (low.includes("book") || low.includes("reserve") || low.includes("slot") || low.includes("campus") || low.includes("pc") || low.includes("2 pm") || low.includes("2–3") || low.includes("free hour")) {
      let sw = "matlab";
      if (low.includes("solidworks") || low.includes("caed") || low.includes("cad")) sw = "solidworks";
      else if (low.includes("python") || low.includes("aiml")) sw = "python";
      else if (low.includes("vivado") || low.includes("vlsi") || low.includes("verilog")) sw = "vivado";
      else if (low.includes("autocad")) sw = "autocad";

      if (typeof window.prefillSlotAndScroll === "function") {
        window.prefillSlotAndScroll(sw);
      }
      const reply = `I filtered the <strong>2:00 – 3:00 PM</strong> break window for <strong>${sw.toUpperCase()}</strong> and scrolled to the open campus workstations! Click <strong>Reserve 1-Hr Slot →</strong> to lock PC-07.`;
      appendCapsuleMessage("ai", reply);
      escortAgentToElement("#reserveConfirmBtn", `Found open ${sw.toUpperCase()} PCs for your 2–3 PM free hour! Click here to lock your seat.`);
      return;
    }

    // 3. Open Free Online Cloud Compiler
    if (low.includes("compiler") || low.includes("run") || (low.includes("open") && (low.includes("matlab") || low.includes("python") || low.includes("verilog") || low.includes("demo")))) {
      let suite = "matlab";
      if (low.includes("solidworks") || low.includes("caed")) suite = "solidworks";
      else if (low.includes("python")) suite = "python";
      else if (low.includes("verilog") || low.includes("vivado")) suite = "vivado";
      else if (low.includes("biomed") || low.includes("medical")) suite = "biomed";
      else if (low.includes("autocad")) suite = "autocad";

      const reply = `Launching the zero-install <strong>${suite.toUpperCase()} Free Cloud Compiler</strong> right now! Hit <strong>▶ Run</strong> or press <code>Ctrl+Enter</code>.`;
      appendCapsuleMessage("ai", reply);
      speakInBubble(`Opening free ${suite.toUpperCase()} Cloud Compiler! ⚡`);
      if (typeof window.openCompilerPage === "function") {
        setTimeout(() => window.openCompilerPage(suite), 360);
      }
      return;
    }

    // 4. Navigate to SolidWorks CAED 3D Studio
    if (low.includes("solidworks") || low.includes("caed") || low.includes("3d cad") || low.includes("orthographic")) {
      appendCapsuleMessage("ai", "Gliding down to the <strong>SolidWorks 3D CAD & Orthographic Simulator</strong>! Drag the viewport to orbit or slide the Exploded Assembly bar.");
      escortAgentToElement("#solidworksCanvas", "Drag to orbit the 3D flange assembly—or switch Front (VP) & Top (HP) projections!");
      return;
    }

    // 5. Navigate to Medical / Architecture / Engineering Years
    if (low.includes("medical") || low.includes("architecture") || low.includes("2nd") || low.includes("3rd")) {
      if (low.includes("medical") && typeof window.toggleCourseMenu === "function") {
        window.toggleCourseMenu("medical", "section-streams");
      } else if (low.includes("architecture") && typeof window.toggleCourseMenu === "function") {
        window.toggleCourseMenu("architecture", "section-streams");
      }
      appendCapsuleMessage("ai", "Updated your Curriculum Index pathway and scrolled to the multi-disciplinary cloud sandboxes!");
      escortAgentToElement("#section-streams", "Every degree stream has free browser demo sandboxes right here!");
      return;
    }

    // 6. General AI Doubt / Website Q&A (Uses live Gemini 2.5 Flash if key saved, else built-in Smart Tutor)
    const thinking = appendCapsuleMessage("ai", "<em>Refracting answer through Liquid Glass...</em>");
    if (typeof sessionGeminiKey === "string" && sessionGeminiKey.length > 8) {
      try {
        const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(sessionGeminiKey)}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: `You are Lumi, the playful Liquid Glass orb assistant on ShiftLab ’26 (an SDG-4 student exam prep hub with zero-install MATLAB/SolidWorks/Python/Vivado demo compilers and a 1-hour campus lab PC slot finder). Answer concisely in 2-3 friendly sentences.\n\nUser: ${q}`
              }]
            }]
          })
        });
        const data = await resp.json();
        const ans = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (ans) {
          thinking.innerHTML = ans.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br/>");
          speakInBubble(ans.slice(0, 130) + (ans.length > 130 ? "..." : ""));
          return;
        }
      } catch (_) {}
    }

    const fallbackHtml = typeof window.generateSmartExamAnswer === "function"
      ? window.generateSmartExamAnswer(q)
      : `I can jump you to <strong>MATLAB 3D</strong>, <strong>SolidWorks CAED</strong>, <strong>1-Hr Campus Lab Slots (2–3 PM)</strong>, or open the <strong>Free Cloud Compiler</strong>—just name the software or paste your syllabus topic!`;

    setTimeout(() => {
      thinking.innerHTML = fallbackHtml;
      speakInBubble("Answered in our Liquid Glass chat! ✨");
    }, 320);
  }

  function bindAgentEvents() {
    const orbBtn = document.getElementById("lgOrbBtn");
    const askTrigger = document.getElementById("lgAskTrigger");
    const capClose = document.getElementById("lgCapClose");
    const homeBtn = document.getElementById("lgHomeBtn");
    const form = document.getElementById("lgCapForm");
    const capsule = document.getElementById("lgChatCapsule");

    orbBtn?.addEventListener("click", onOrbClicked);
    askTrigger?.addEventListener("click", () => toggleLiquidGlassChat());
    capClose?.addEventListener("click", () => toggleLiquidGlassChat(false));
    homeBtn?.addEventListener("click", () => returnAgentHome("Snuggled back into my armchair! Lamp warm 🛋️"));

    // Petting / rubbing the Liquid Glass Orb!
    orbBtn?.addEventListener("pointermove", (e) => {
      agent.petDistance += Math.hypot(e.movementX || 2, e.movementY || 2);
      agent.wobble = Math.min(1.5, agent.wobble + 0.14);
      if (agent.petDistance > 85) {
        agent.petDistance = 0;
        agent.happySquintUntil = performance.now() + 950;
        const now = performance.now();
        if (now - agent.lastPetHeartAt > 220) {
          agent.lastPetHeartAt = now;
          spawnSingleHeart(agent.x + 36, agent.y + 22);
        }
      }
    });

    // Dynamic Liquid-Glass specular caustic tracking inside Chat Capsule
    capsule?.addEventListener("pointermove", (e) => {
      const r = capsule.getBoundingClientRect();
      const mx = ((e.clientX - r.left) / r.width) * 100;
      const my = ((e.clientY - r.top) / r.height) * 100;
      capsule.style.setProperty("--mx", `${mx.toFixed(1)}%`);
      capsule.style.setProperty("--my", `${my.toFixed(1)}%`);
    });

    // Quick Action Chips
    document.querySelectorAll(".lg-cap-chips button").forEach(btn => {
      btn.addEventListener("click", () => {
        const cmd = btn.getAttribute("data-cmd");
        if (cmd === "tour") handleAssistantCommand("Give me a guided tour of the website");
        if (cmd === "book-pc") handleAssistantCommand("Book a 2–3 PM campus lab PC");
        if (cmd === "run-matlab") handleAssistantCommand("Open the free MATLAB compiler");
        if (cmd === "open-caed") handleAssistantCommand("Show me SolidWorks 3D CAED studio");
      });
    });

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const inp = document.getElementById("lgCapInput");
      const val = inp.value;
      inp.value = "";
      handleAssistantCommand(val);
    });

    // Global pointer tracker + '/' shortcut to open Liquid Glass AI helper
    window.addEventListener("pointermove", (e) => {
      agent.pointerX = e.clientX;
      agent.pointerY = e.clientY;
      agent.lastPointerMove = performance.now();
      agent.idleRingDrawn = false;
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
  // 8. MAIN 60FPS ANIMATION LOOP (Spring Seat Tracking, WebGL Shader, Eyes, Toys)
  // ------------------------------------------------------------------------
  function tickAgent(now) {
    const seat = document.getElementById("lgRoomSeat");
    const compilerOpen = !document.getElementById("compilerPage")?.hasAttribute("hidden");

    // Determine target anchor
    if (compilerOpen) {
      // Follow student onto Page 2 (Cloud Compiler) in bottom-left dock!
      agent.targetX = 28;
      agent.targetY = window.innerHeight - 108;
      agent.targetScale = 0.58;
    } else if (agent.mode === "home") {
      const seatRect = seat?.getBoundingClientRect();
      if (seatRect && seatRect.width > 10 && window.innerWidth > 780) {
        agent.targetX = seatRect.left + seatRect.width * 0.5 - 36;
        agent.targetY = seatRect.top + seatRect.height * 0.5 - 38;
        agent.targetScale = 0.56;
      } else {
        agent.targetX = window.innerWidth - 96;
        agent.targetY = window.innerHeight - 98;
        agent.targetScale = 0.6;
      }

      // Autonomous playful idle cursor visit (>10s idle on main hub)
      if (now - agent.lastPointerMove > 10500 && !agent.idleRingDrawn && !agent.chatOpen) {
        agent.idleRingDrawn = true;
        agent.mode = "roaming";
        document.getElementById("lgAgentRoom")?.setAttribute("data-home", "false");
        agent.targetX = Math.max(40, Math.min(window.innerWidth - 140, agent.pointerX - 78));
        agent.targetY = Math.max(80, Math.min(window.innerHeight - 130, agent.pointerY - 36));
        agent.targetScale = 0.62;
        setTimeout(() => {
          if (agent.mode === "roaming") {
            drawMarkerRingAround(agent.pointerX, agent.pointerY);
            speakInBubble("I'll mark your cursor spot! Need help finding a free lab PC or compiler?");
          }
        }, 720);
        // Auto-return to cozy armchair after 6.5s if untouched
        setTimeout(() => {
          if (agent.mode === "roaming" && !agent.chatOpen) {
            returnAgentHome();
          }
        }, 7400);
      }
    }

    // Spring-damper physics toward target
    const stiffness = agent.mode === "home" ? 0.16 : 0.085;
    const damping = agent.mode === "home" ? 0.72 : 0.80;
    const ax = (agent.targetX - agent.x) * stiffness;
    const ay = (agent.targetY - agent.y) * stiffness;
    agent.vx = (agent.vx + ax) * damping;
    agent.vy = (agent.vy + ay) * damping;
    agent.x += agent.vx;
    agent.y += agent.vy;
    agent.scale += (agent.targetScale - agent.scale) * 0.12;

    // Velocity-driven squash & jelly wobble decay
    const speed = Math.hypot(agent.vx, agent.vy);
    const targetSqX = Math.max(-0.14, Math.min(0.16, (Math.abs(agent.vx) - Math.abs(agent.vy)) * 0.012));
    const targetSqY = -targetSqX;
    agent.squishX += (targetSqX - agent.squishX) * 0.18;
    agent.squishY += (targetSqY - agent.squishY) * 0.18;
    agent.wobble = Math.max(0.22, agent.wobble * 0.94 + Math.min(0.8, speed * 0.03));

    // Periodic ambient caustic wave every ~9.5s
    if (!agent.waveActive && Math.sin(now * 0.00065) > 0.996) {
      triggerCausticWave();
    }
    if (agent.waveActive) {
      agent.waveProgress += 0.016;
      if (agent.waveProgress >= 1.0) {
        agent.waveActive = false;
        agent.waveProgress = 0;
      }
    }

    // Position fixed Greeter wrapper
    const greeter = document.getElementById("lgGreeter");
    if (greeter) {
      greeter.style.setProperty("--k", agent.scale.toFixed(3));
      greeter.style.transform = `translate3d(${agent.x.toFixed(1)}px, ${agent.y.toFixed(1)}px, 0)`;
    }

    // Animate Expressive Pill Eyes (Cursor tracking + Organic Blink + Happy Squint)
    const face = document.getElementById("lgFaceSvg");
    const eyesNormal = document.getElementById("lgEyesNormal");
    const eyesHappy = document.getElementById("lgEyesHappy");
    if (face && eyesNormal && eyesHappy) {
      const lookDx = Math.max(-1, Math.min(1, (agent.pointerX - (agent.x + 36)) / 240));
      const lookDy = Math.max(-1, Math.min(1, (agent.pointerY - (agent.y + 36)) / 240));
      const breatheY = Math.sin(now * 0.0032) * 1.4;

      if (now < agent.happySquintUntil) {
        eyesNormal.style.display = "none";
        eyesHappy.style.display = "block";
      } else {
        eyesNormal.style.display = "block";
        eyesHappy.style.display = "none";

        if (now > agent.nextBlinkAt) {
          agent.blinkUntil = now + 135;
          agent.nextBlinkAt = now + 2800 + Math.random() * 2600;
        }
        const scaleY = now < agent.blinkUntil ? 0.12 : 1.0;
        eyesNormal.setAttribute("transform", `scale(1, ${scaleY})`);
      }
      face.style.transform = `translate(${(lookDx * 7.5).toFixed(1)}px, ${(lookDy * 6.0 + breatheY).toFixed(1)}px)`;
    }

    // Render WebGL Liquid Glass Shader
    if (gl && glProg) {
      updateBackdropSnapshot();
      gl.viewport(0, 0, 160, 160);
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

      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }

    // Render celebratory flowers / hearts / cursor rings
    renderToysCanvas();

    requestAnimationFrame(tickAgent);
  }

  // ------------------------------------------------------------------------
  // 9. BOOTSTRAP GREETER & WELCOME BUBBLE
  // ------------------------------------------------------------------------
  window.addEventListener("DOMContentLoaded", () => {
    mountAgentDOM();
    initWebGLGlass();

    // Snap initial position to sidebar armchair seat immediately
    const seat = document.getElementById("lgRoomSeat");
    if (seat) {
      const r = seat.getBoundingClientRect();
      if (r.width > 0) {
        agent.x = r.left + r.width * 0.5 - 36;
        agent.y = r.top + r.height * 0.5 - 38;
      }
    }

    requestAnimationFrame(tickAgent);

    // Arrival greeting after 900ms (just like lolashvili.design!)
    setTimeout(() => {
      const hr = new Date().getHours();
      const salutation = hr < 12 ? "Good morning!" : (hr < 17 ? "Good afternoon!" : "Good evening!");
      speakInBubble(`${salutation} I'm Lumi, ShiftLab's Liquid Glass agent.\nClick me or '✦ Ask AI' for a live tour!`);
    }, 950);
  });
})();
