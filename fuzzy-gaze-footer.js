/* ==========================================================================
   SHIFTLAB FUZZY GAZE ENGINE (HOME PLUSH LUMI + FUZZY GAZE FOOTER)
   - Reusable 60fps cursor-tracking heavy-lidded eyes with 3D spherical squash
   - Natural random blinking, manual happy blink/bounce on click, idle wander
   - SVG turbulence mist dissolve & re-form on hovering/focusing "ShiftLab"
   ========================================================================== */

(function () {
  const GAZE = {
    reach: (52 * Math.PI) / 180,
    travel: 0.86,
    falloff: 1.4,
    pupil: 0.47,
    lift: 0.1,
    lid: 0.47,
    lidOpen: 0.09,
    lidDroop: 0.01,
    ease: 0.11
  };

  const MIST = { rise: 500, hold: 1300, fall: 600 };

  function ease(t) {
    return t * t * (3 - 2 * t);
  }

  function gazeFor(dx, dy, d) {
    const dist = Math.hypot(dx, dy);
    if (dist < 0.001 || d <= 0) return { x: 0, y: 0 };
    const m = 1 - Math.exp(-dist / (GAZE.falloff * d));
    return { x: (dx / dist) * m, y: (dy / dist) * m };
  }

  function pupilPose(gx, gy) {
    const length = Math.hypot(gx, gy);
    const full = (GAZE.travel * 50) / GAZE.pupil;
    const reach = length < 0.0001 ? 0 : (full * Math.sin(Math.min(1, length) * GAZE.reach)) / length;
    const x = gx * reach;
    const y = gy * reach * (gy < 0 ? GAZE.lift : 1);
    const turned = Math.min(1, Math.hypot(x, y) / full);
    return { x, y, angle: Math.atan2(y, x), squash: Math.sqrt(1 - turned * turned) };
  }

  function lidFor(gy, blink) {
    const open = GAZE.lid - Math.min(1, Math.max(-1, gy)) * (gy > 0 ? GAZE.lidOpen : GAZE.lidDroop);
    return open + (1.04 - open) * Math.min(1, Math.max(0, blink));
  }

  function blinkAt(t) {
    if (t <= 0 || t >= 270) return 0;
    if (t < 80) return ease(t / 80);
    if (t < 120) return 1;
    return 1 - ease((t - 120) / 150);
  }

  function mistAt(amount, fontSize) {
    const a = ease(Math.min(1, Math.max(0, amount)));
    const unit = fontSize / 76;
    return {
      push: 24 * a * unit,
      blur: 4.4 * a * unit,
      k1: 1.6 * a,
      k2: 1 - 0.96 * a,
      opacity: 1 - 0.5 * a
    };
  }

  // Shared live cursor position across both Home Fuzzy Lumi and Footer Fuzzy Creature
  const sharedPointer = { x: 0, y: 0, at: -1e9 };
  const onGlobalMove = (e) => {
    sharedPointer.x = e.clientX;
    sharedPointer.y = e.clientY;
    sharedPointer.at = performance.now();
  };

  function attachFuzzyGaze(observeEl, artEl, imgEl, eyesConfig, reducedMotion) {
    if (!observeEl || !artEl || !imgEl) return null;

    const markReady = () => artEl.setAttribute("data-ready", "");
    if (imgEl.complete && imgEl.naturalWidth > 0) {
      markReady();
    } else {
      imgEl.addEventListener("load", markReady, { once: true });
    }

    if (reducedMotion) return { triggerBlink: () => {} };

    const eyeEls = Array.from(artEl.querySelectorAll(".fgf-eye"));
    const pupils = eyeEls.map((el) => el.querySelector(".fgf-pupil"));
    const look = eyeEls.map(() => ({ x: 0, y: 0.12 }));
    let wander = { x: 0, y: 0, until: 0 };
    let blinkStart = performance.now() + 1400 + Math.random() * 2200;
    let onScreen = false;
    let raf = 0;
    let last = performance.now();

    function frameEyes(now) {
      raf = 0;
      if (!onScreen || document.hidden) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const box = artEl.getBoundingClientRect();
      if (box.width > 10) {
        const idle = now - sharedPointer.at > 2600;
        if (idle && now > wander.until) {
          wander = {
            x: (Math.random() - 0.5) * box.width * 0.9,
            y: (Math.random() - 0.35) * box.height * 0.5,
            until: now + 1300 + Math.random() * 2200
          };
        }
        if (now - blinkStart > 270) blinkStart = now + 2400 + Math.random() * 3800;
        const blink = blinkAt(now - blinkStart);
        const k = 1 - Math.exp(-dt / GAZE.ease);

        for (let i = 0; i < eyeEls.length; i++) {
          const eye = eyesConfig[i];
          if (!eye || !pupils[i]) continue;
          const cx = box.left + eye.x * box.width;
          const cy = box.top + eye.y * box.height;
          const want = gazeFor(
            (idle ? cx + wander.x : sharedPointer.x) - cx,
            (idle ? cy + wander.y : sharedPointer.y) - cy,
            eye.r * 2 * box.width
          );
          const s = look[i];
          s.x += (want.x - s.x) * k;
          s.y += (want.y - s.y) * k;
          const p = pupilPose(s.x, s.y);
          pupils[i].style.transform =
            `translate(${p.x.toFixed(2)}%,${p.y.toFixed(2)}%) rotate(${p.angle.toFixed(3)}rad) scaleX(${p.squash.toFixed(3)})`;
          eyeEls[i].style.setProperty("--fgf-lid", `${(lidFor(s.y, blink) * 100).toFixed(2)}%`);
        }
      }
      raf = requestAnimationFrame(frameEyes);
    }

    const wakeEyes = () => {
      if (onScreen && !document.hidden && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(frameEyes);
      }
    };

    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      wakeEyes();
    }, { threshold: 0.02 });
    io.observe(observeEl);
    document.addEventListener("visibilitychange", wakeEyes);

    return {
      triggerBlink() {
        blinkStart = performance.now();
        wakeEyes();
      }
    };
  }

  function initShiftLabFuzzyMascots() {
    window.addEventListener("pointermove", onGlobalMove, { passive: true });
    window.addEventListener("pointerdown", onGlobalMove, { passive: true });

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 1. HOME PAGE PLUSH FUZZY LUMI
    const homeSec = document.getElementById("section-home");
    const homeFuzzy = document.getElementById("homeFuzzyLumi");
    const homeImg = document.getElementById("homeFuzzyImg");
    const homeController = attachFuzzyGaze(
      homeSec,
      homeFuzzy,
      homeImg,
      [
        { x: 0.435, y: 0.56, r: 0.049 },
        { x: 0.565, y: 0.56, r: 0.049 }
      ],
      reducedMotion
    );

    window.pulseHomeFuzzyLumi = function () {
      homeController?.triggerBlink();
      if (!homeFuzzy) return;
      homeFuzzy.classList.remove("is-bouncing");
      void homeFuzzy.offsetWidth;
      homeFuzzy.classList.add("is-bouncing");
    };

    // 1b. BOTTOM-LEFT ARMCHAIR PLUSH FUZZY LUMI (#lgBall)
    const armchairGreeter = document.getElementById("lgGreeter");
    const armchairBall = document.getElementById("lgBall");
    const armchairImg = document.getElementById("lgFuzzyOrbImg");
    const armchairController = attachFuzzyGaze(
      armchairGreeter,
      armchairBall,
      armchairImg,
      [
        { x: 0.365, y: 0.49, r: 0.13 },
        { x: 0.635, y: 0.49, r: 0.13 }
      ],
      reducedMotion
    );

    window.pulseArmchairFuzzyLumi = function () {
      armchairController?.triggerBlink();
    };

    // 2. FOOTER PLUSH FUZZY CREATURE + WORDMARK MIST
    const root = document.getElementById("shiftlabFooter");
    const art = document.getElementById("fgfArt");
    const img = document.getElementById("fgfCreatureImg");
    const word = document.getElementById("fgfWordmark");
    const logoLink = document.getElementById("fgfLogoLink");
    const filter = document.getElementById("fgf-mist-shiftlab");
    if (!root || !art || !img) return;

    attachFuzzyGaze(
      root,
      art,
      img,
      [
        { x: 0.435, y: 0.54, r: 0.048 },
        { x: 0.565, y: 0.54, r: 0.048 }
      ],
      reducedMotion
    );

    // Hide floating top-left brand mark smoothly only when the visible full-screen footer is in view
    const syncFooterScrollClass = () => {
      const rect = root.getBoundingClientRect();
      const footerDominates = rect.height > 20 && rect.top < window.innerHeight * 0.36;
      document.body.classList.toggle("in-fuzzy-footer", footerDominates);
    };
    window.addEventListener("scroll", syncFooterScrollClass, { passive: true });
    window.addEventListener("resize", syncFooterScrollClass, { passive: true });
    syncFooterScrollClass();

    if (reducedMotion || !word || !logoLink || !filter) return;

    const push = filter.querySelector("feDisplacementMap");
    const blur = filter.querySelector("feGaussianBlur");
    const mix = filter.querySelector("feComposite");
    let amount = 0;
    let goal = 0;
    let holdUntil = 0;
    let mistRaf = 0;
    let mistLast = 0;

    const paintMist = () => {
      if (amount <= 0.001) {
        word.style.filter = "";
        word.style.opacity = "";
        return;
      }
      const m = mistAt(amount, parseFloat(getComputedStyle(word).fontSize) || 76);
      push?.setAttribute("scale", m.push.toFixed(2));
      blur?.setAttribute("stdDeviation", m.blur.toFixed(2));
      mix?.setAttribute("k1", m.k1.toFixed(3));
      mix?.setAttribute("k2", m.k2.toFixed(3));
      word.style.filter = "url(#fgf-mist-shiftlab)";
      word.style.opacity = m.opacity.toFixed(3);
    };

    const frameMist = (now) => {
      const dt = Math.min(50, now - mistLast);
      mistLast = now;
      if (goal === 1 && amount >= 1 && now >= holdUntil) goal = 0;
      amount = goal === 1
        ? Math.min(1, amount + dt / MIST.rise)
        : Math.max(0, amount - dt / MIST.fall);
      paintMist();
      mistRaf = amount > 0 || goal === 1 ? requestAnimationFrame(frameMist) : 0;
    };

    const startMist = () => {
      goal = 1;
      holdUntil = performance.now() + MIST.hold;
      if (!mistRaf) {
        mistLast = performance.now();
        mistRaf = requestAnimationFrame(frameMist);
      }
    };

    logoLink.addEventListener("pointerenter", startMist);
    logoLink.addEventListener("focus", startMist);
  }

  window.addEventListener("DOMContentLoaded", initShiftLabFuzzyMascots);
})();
