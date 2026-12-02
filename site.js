/* ==========================================================================
   ARTA SOLAR v2.0 — 60fps Interactive Solar Physics & Application Engine
   ========================================================================== */

(() => {
  const locale = window.artaLocale;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const mixRGB = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));

  /* ------------------------------------------------------------------------
     1. DATA & CONTENT (100% Parity with v1)
     ------------------------------------------------------------------------ */
  const reportHTML = `
    <div class="modal-content report-modal-layout">
      <div class="report-modal-copy">
        <p class="kicker">ILLUSTRATIVE REPORT PREVIEW</p>
        <h2 id="modal-title">Clarity, on paper.</h2>
        <p>A real report follows your selected scope and the information you provide. This sample shows the structure, not a client result.</p>
        <ul>
          <li>What was reviewed</li>
          <li>Key technical assumptions</li>
          <li>Production and financial reasoning</li>
          <li>Findings, limitations, and next steps</li>
        </ul>
        <p class="modal-service-scope">No numbers, savings or outcomes on this page represent a real project.</p>
      </div>
      <div class="sample-page" aria-label="Illustrative report page">
        <header><span class="mini-brand">ARTA <b>SOLAR</b></span><span>INDEPENDENT REVIEW / SAMPLE</span></header>
        <h3>Solar Proposal<br>Assessment<span style="color:#f47b20">.</span></h3>
        <p>A structured review of the assumptions behind a proposed rooftop PV system.</p>
        <div class="sample-table">
          <div><span>01 / System overview</span><b>REVIEW AREA</b></div>
          <div><span>02 / Production assumptions</span><b>REVIEW AREA</b></div>
          <div><span>03 / Financial outlook</span><b>REVIEW AREA</b></div>
        </div>
        <div class="sample-chart" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>
        <footer>ILLUSTRATIVE REPORT PREVIEW — NOT AN ACTUAL CLIENT PROJECT</footer>
      </div>
    </div>`;

  const services = {
    verify: {
      name: 'ARTA Verify',
      title: 'Know what you’re buying.',
      price: 'From $74.50',
      intro: 'An independent technical and financial review of one solar proposal, before you sign.',
      scope: 'One property. One proposal. Standard grid-connected PV up to 15 kWp.',
      items: [
        'System sizing against your consumption and objectives',
        'Independent production estimate and comparison with installer claims',
        'Orientation, shading, losses and DC/AC assumptions',
        'Savings and payback assumptions using available tariff inputs',
        'Practical recommendations and questions for your installer'
      ],
      output: 'Approximately 5–8 page PDF',
      time: 'Target: 3–5 business days after complete inputs.',
      exclusions: 'Electrical-code certification, structural verification, legal contract review, guaranteed returns, and comprehensive battery assessment are outside the standard scope.'
    },
    plan: {
      name: 'ARTA Plan',
      title: 'Start with a considered plan.',
      price: 'From $124.50',
      intro: 'Independent preliminary sizing and solar modelling, before you approach installers.',
      scope: 'One property. Preliminary grid-connected solar planning up to 15 kWp.',
      items: [
        'Solar potential from location and available site information',
        'Preliminary capacity range based on your consumption',
        'Two feasible size scenarios where inputs support them',
        'Monthly and annual generation, losses and assumptions',
        'Indicative savings, payback scenarios and an installer discussion brief'
      ],
      output: 'Approximately 6–10 page PDF',
      time: 'Target: 4–6 business days after complete inputs.',
      exclusions: 'Stamped or permit-ready drawings, structural approval, procurement specifications and construction authorisation are outside scope. A conceptual roof visual may be included when suitable information is available.'
    },
    custom: {
      name: 'ARTA Custom',
      title: 'Your question. A tailored scope.',
      price: 'By quotation',
      intro: 'For projects that need a different kind of independent assessment.',
      scope: 'Deliverables, fees and timing are agreed after reviewing your request and available information.',
      items: [
        'Performance review using monitoring records',
        'Solar yield modelling and design alternatives',
        'Financial and payback scenarios',
        'Preliminary battery and self-consumption studies, subject to data and scope review',
        'Comparison of multiple installer proposals',
        'Conceptual rooftop visualisation',
        'Selected small-commercial feasibility assessments, subject to capability review'
      ],
      output: 'A report tailored to your agreed scope',
      time: 'Delivery schedule confirmed in your quotation.',
      exclusions: 'Licensed engineering, electrical or structural certification, and physical inspections require appropriately qualified professionals.'
    }
  };

  const pricingRules = {
    verify: { base: 74.5, capacity: 30, expanded: 37.5, extraQuote: 29.5 },
    plan: { base: 124.5, capacity: 50, expanded: 62.5, extraQuote: 0 }
  };

  const perspectives = {
    sizing: {
      title: 'Right-sized.<br><em>For your life.</em>',
      description: 'A solar system shaped around your home, consumption and goals.',
      caption: 'CONSUMPTION · CAPACITY · FIT'
    },
    yield: {
      title: 'Beyond watts.<br><em>A fuller picture.</em>',
      description: 'Orientation, shading and losses. The details behind the generation estimate.',
      caption: 'SOLAR RESOURCE · SITE · LOSSES'
    },
    finance: {
      title: 'Every return.<br><em>Has assumptions.</em>',
      description: 'Understand the costs, tariffs and usage behind a projected payback.',
      caption: 'COSTS · TARIFFS · SCENARIOS'
    },
    independence: {
      title: 'Your project.<br><em>Your interests.</em>',
      description: 'Independent advice. No installer or equipment sales commissions.',
      caption: 'EVIDENCE · CLARITY · CONFIDENCE'
    }
  };

  const aboutPanels = {
    background: {
      title: 'Indonesian roots.<br><em>A wider perspective.</em>',
      description: 'Our founders work across solar and wind, with consulting experience at a Beijing-based renewable energy consultancy of around 200 people.',
      points: [
        ['Solar + wind', 'Experience across two renewable technologies.'],
        ['Consulting background', 'Technical analysis, with a practical perspective.']
      ],
      image: './about-beijing.jpg',
      alt: 'A real photograph of the western Beijing skyline',
      caption: 'Beijing, China · reference photograph',
      credit: 'Picrazy2 · CC BY-SA 4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Skyline_of_western_Beijing.jpg',
      license: 'https://creativecommons.org/licenses/by-sa/4.0/',
      step: 'BACKGROUND'
    },
    method: {
      title: 'Evidence first.<br><em>Decisions made clearer.</em>',
      description: 'We connect your documents, site information and energy use to clearly stated technical and financial assumptions.',
      points: [
        ['Review the inputs', 'Your proposal, electricity use and site information.'],
        ['Test the assumptions', 'Generation, losses, tariffs and payback scenarios.'],
        ['Explain the next step', 'A report with findings, limitations and practical questions.']
      ],
      image: './about-solar.jpg',
      alt: 'A real photograph of rooftop solar panels',
      caption: 'Rooftop solar · reference photograph',
      credit: 'Markus Spiske · Unsplash',
      source: 'https://unsplash.com/photos/a-solar-panel-on-a-roof-rN9BTsKUc1E',
      license: 'https://unsplash.com/license',
      step: 'OUR APPROACH'
    }
  };

  // Preload illustrations & reference photography
  Object.keys(perspectives).forEach(k => { const i = new Image(); i.src = `./topic-${k}.svg`; });
  Object.values(aboutPanels).forEach(p => { const i = new Image(); i.src = p.image; });

  /* ------------------------------------------------------------------------
     2. HERO DUAL-FOCUS HELIOSTAT ENGINE + LIVING SUN ZOOM + CANVAS MOTES
     ------------------------------------------------------------------------ */
  const hero = document.querySelector('#hero');
  const heroStage = document.querySelector('#hero-stage');
  const heroCore = document.querySelector('#heliostat-core');
  const heroTelemetry = document.querySelector('#hero-telemetry');
  const focusSwitches = [...document.querySelectorAll('[data-focus-pick]')];

  const heroPhysics = {
    tx: 0, ty: 0, tz: 1,
    cx: 0, cy: 0, cz: 1,
    zoomLocked: false,
    focusMode: 'neutral',
    raf: 0
  };

  function setHeroFocusUI(mode) {
    if (heroPhysics.focusMode === mode) return;
    heroPhysics.focusMode = mode;
    hero.dataset.focus = mode;
    focusSwitches.forEach(btn => {
      const target = btn.dataset.focusPick;
      const active = (mode === 'left' && target === 'left') ||
                     (mode === 'right' && target === 'right') ||
                     (mode === 'neutral' && target === 'center');
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function stepHeroPhysics() {
    const ease = reduce ? 1 : 0.155;
    heroPhysics.cx = lerp(heroPhysics.cx, heroPhysics.tx, ease);
    heroPhysics.cy = lerp(heroPhysics.cy, heroPhysics.ty, ease);
    heroPhysics.cz = lerp(heroPhysics.cz, heroPhysics.tz, reduce ? 1 : 0.14);

    const x = heroPhysics.cx; // -1 (left Verify) .. +1 (right Plan)
    const y = heroPhysics.cy;
    const z = heroPhysics.cz; // 1.00 .. 1.34

    // Compute crisp focus & atmospheric softening for Verify (left) vs Plan (right)
    const leftWeight = clamp(0.76 - x * 0.64, 0.22, 1);
    const rightWeight = clamp(0.76 + x * 0.64, 0.22, 1);
    const leftBlur = clamp((x - 0.1) * 3.4, 0, 3);
    const rightBlur = clamp((-x - 0.1) * 3.4, 0, 3);
    const leftScale = 1 + clamp(-x, -0.5, 1) * 0.055;
    const rightScale = 1 + clamp(x, -0.5, 1) * 0.055;

    // Directional spotlight beams
    const beamLeft = clamp(0.14 + Math.max(0, -x) * 0.74, 0.06, 0.9);
    const beamRight = clamp(0.14 + Math.max(0, x) * 0.74, 0.06, 0.9);

    // 3D gimbal rotation (playful responsive swivel!)
    const gimbalRy = x * 32;
    const gimbalRx = 22 - y * 9 - (z - 1) * 26;
    const gimbalRz = x * 7;

    hero.style.setProperty('--look-x', x.toFixed(4));
    hero.style.setProperty('--look-y', y.toFixed(4));
    hero.style.setProperty('--left-focus', leftWeight.toFixed(3));
    hero.style.setProperty('--right-focus', rightWeight.toFixed(3));
    hero.style.setProperty('--left-blur', `${leftBlur.toFixed(2)}px`);
    hero.style.setProperty('--right-blur', `${rightBlur.toFixed(2)}px`);
    hero.style.setProperty('--left-scale', leftScale.toFixed(4));
    hero.style.setProperty('--right-scale', rightScale.toFixed(4));
    hero.style.setProperty('--sun-zoom', z.toFixed(4));
    hero.style.setProperty('--sun-glow', clamp(0.52 + (z - 1) * 1.4, 0.5, 1).toFixed(3));
    hero.style.setProperty('--gimbal-ry', `${gimbalRy.toFixed(2)}deg`);
    hero.style.setProperty('--gimbal-rx', `${gimbalRx.toFixed(2)}deg`);
    hero.style.setProperty('--gimbal-rz', `${gimbalRz.toFixed(2)}deg`);
    hero.style.setProperty('--beam-left-op', beamLeft.toFixed(3));
    hero.style.setProperty('--beam-right-op', beamRight.toFixed(3));

    if (x < -0.14) setHeroFocusUI('left');
    else if (x > 0.14) setHeroFocusUI('right');
    else setHeroFocusUI('neutral');

    if (heroTelemetry) {
      const az = Math.round(180 + x * 48);
      heroTelemetry.textContent = `AZ ${az}° · ${z.toFixed(2)}×`;
    }

    const delta = Math.abs(heroPhysics.tx - heroPhysics.cx) +
                  Math.abs(heroPhysics.ty - heroPhysics.cy) +
                  Math.abs(heroPhysics.tz - heroPhysics.cz);

    if (delta > 0.0008) {
      heroPhysics.raf = requestAnimationFrame(stepHeroPhysics);
    } else {
      heroPhysics.raf = 0;
    }
  }

  function wakeHeroPhysics() {
    if (!heroPhysics.raf) heroPhysics.raf = requestAnimationFrame(stepHeroPhysics);
  }

  if (finePointer && !reduce) {
    hero.addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      const rect = hero.getBoundingClientRect();
      const nx = clamp(((e.clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
      const ny = clamp(((e.clientY - rect.top) / rect.height) * 2 - 1, -1, 1);
      heroPhysics.tx = nx;
      heroPhysics.ty = ny;

      // Measure distance to Solar Core for smooth proximity Sun Zoom-In/Zoom-Out
      const coreRect = heroCore.getBoundingClientRect();
      const cx = coreRect.left + coreRect.width * 0.5;
      const cy = coreRect.top + coreRect.height * 0.38;
      const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
      const radius = Math.max(coreRect.width * 0.72, 220);
      const prox = clamp(1 - dist / radius, 0, 1);
      heroPhysics.tz = heroPhysics.zoomLocked ? 1.32 : 1 + prox * prox * 0.34;
      wakeHeroPhysics();
    }, { passive: true });

    hero.addEventListener('pointerleave', () => {
      heroPhysics.tx = 0;
      heroPhysics.ty = 0;
      heroPhysics.tz = heroPhysics.zoomLocked ? 1.3 : 1;
      wakeHeroPhysics();
    });
  }

  // Click / Tap Solar Core to toggle crisp Sun Zoom-In / Zoom-Out
  heroCore?.addEventListener('click', () => {
    heroPhysics.zoomLocked = !heroPhysics.zoomLocked;
    heroPhysics.tx = 0;
    heroPhysics.ty = 0;
    heroPhysics.tz = heroPhysics.zoomLocked ? 1.32 : 1;
    wakeHeroPhysics();
  });

  heroCore?.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      heroCore.click();
    }
  });

  // Touch horizontal swipe / drag across hero stage for phone delight
  let touchStartX = null;
  heroStage?.addEventListener('touchstart', e => {
    if (e.touches.length === 1) touchStartX = e.touches[0].clientX;
  }, { passive: true });

  heroStage?.addEventListener('touchmove', e => {
    if (touchStartX === null || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - touchStartX;
    heroPhysics.tx = clamp(dx / 120, -1, 1);
    wakeHeroPhysics();
  }, { passive: true });

  heroStage?.addEventListener('touchend', () => {
    if (touchStartX === null) return;
    touchStartX = null;
    if (heroPhysics.tx < -0.25) heroPhysics.tx = -0.88;
    else if (heroPhysics.tx > 0.25) heroPhysics.tx = 0.88;
    else heroPhysics.tx = 0;
    wakeHeroPhysics();
  });

  // Mobile segmented focus buttons (01 Verify | Solar Core | 02 Plan)
  focusSwitches.forEach(btn => {
    btn.addEventListener('click', () => {
      const pick = btn.dataset.focusPick;
      if (pick === 'left') {
        heroPhysics.zoomLocked = false;
        heroPhysics.tx = -0.92;
        heroPhysics.tz = 1.02;
      } else if (pick === 'right') {
        heroPhysics.zoomLocked = false;
        heroPhysics.tx = 0.92;
        heroPhysics.tz = 1.02;
      } else {
        heroPhysics.zoomLocked = !heroPhysics.zoomLocked;
        heroPhysics.tx = 0;
        heroPhysics.tz = heroPhysics.zoomLocked ? 1.3 : 1.08;
      }
      wakeHeroPhysics();
    });
  });

  /* Subtle 60fps Solar Dust Particle Canvas inside Hero (auto-pauses off-screen) */
  const heroCanvas = document.querySelector('#hero-canvas');
  if (heroCanvas && !reduce) {
    const ctx = heroCanvas.getContext('2d');
    let cw = 0, ch = 0, heroVisible = true, particles = [];

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = hero.clientWidth;
      ch = hero.clientHeight;
      heroCanvas.width = cw * dpr;
      heroCanvas.height = ch * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = cw < 760 ? 22 : 44;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * cw,
        y: Math.random() * ch,
        r: 0.7 + Math.random() * 1.9,
        vx: (Math.random() - 0.5) * 0.24,
        vy: -0.1 - Math.random() * 0.26,
        a: 0.12 + Math.random() * 0.36,
        warm: Math.random() > 0.32
      }));
    }

    resizeCanvas();
    addEventListener('resize', resizeCanvas);

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(entries => {
        heroVisible = entries[0].isIntersecting;
      }, { threshold: 0.02 }).observe(hero);
    }

    function drawParticles() {
      if (heroVisible) {
        ctx.clearRect(0, 0, cw, ch);
        const drift = heroPhysics.cx * 0.55;
        for (const p of particles) {
          p.x += p.vx + drift;
          p.y += p.vy;
          if (p.y < -12) { p.y = ch + 12; p.x = Math.random() * cw; }
          if (p.x < -12) p.x = cw + 12;
          if (p.x > cw + 12) p.x = -12;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * (0.85 + heroPhysics.cz * 0.2), 0, Math.PI * 2);
          ctx.fillStyle = p.warm
            ? `rgba(255, 198, 128, ${p.a})`
            : `rgba(144, 224, 208, ${p.a * 0.85})`;
          ctx.fill();
        }
      }
      requestAnimationFrame(drawParticles);
    }
    requestAnimationFrame(drawParticles);
  }

  /* ------------------------------------------------------------------------
     3. GLOBAL CURSOR SOLAR HALO & MAGNETIC BUTTONS & 3D TILT CARDS
     ------------------------------------------------------------------------ */
  const cursorGlow = document.querySelector('#cursor-glow');
  if (finePointer && !reduce && cursorGlow) {
    let gx = -500, gy = -500, tgx = -500, tgy = -500, glowRaf = 0;
    const renderGlow = () => {
      gx = lerp(gx, tgx, 0.14);
      gy = lerp(gy, tgy, 0.14);
      cursorGlow.style.transform = `translate3d(${(gx - 220).toFixed(1)}px, ${(gy - 220).toFixed(1)}px, 0)`;
      if (Math.hypot(tgx - gx, tgy - gy) > 0.5) glowRaf = requestAnimationFrame(renderGlow);
      else glowRaf = 0;
    };
    addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      tgx = e.clientX; tgy = e.clientY;
      cursorGlow.style.opacity = '1';
      if (!glowRaf) glowRaf = requestAnimationFrame(renderGlow);
    }, { passive: true });
    document.addEventListener('pointerleave', () => { cursorGlow.style.opacity = '0'; });

    // Subtle magnetic attraction on primary CTA pills
    document.querySelectorAll('.magnetic').forEach(el => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        const mx = (e.clientX - (r.left + r.width / 2)) * 0.16;
        const my = (e.clientY - (r.top + r.height / 2)) * 0.2;
        el.style.transform = `translate3d(${mx.toFixed(2)}px, ${my.toFixed(2)}px, 0)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });

    // 3D Tilt + Cursor Specular Sheen on Service & Credential Cards
    document.querySelectorAll('.tilt-card').forEach(card => {
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const ry = (px - 0.5) * 9;
        const rx = (0.5 - py) * 9;
        card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
        card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translate3d(0, -6px, 0)`;
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });

    // 3D Interactive Fanned Report Stack
    const stack = document.querySelector('#report-stack');
    if (stack) {
      stack.addEventListener('pointermove', e => {
        const r = stack.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        stack.style.setProperty('--ry', `${(px * 11).toFixed(2)}deg`);
        stack.style.setProperty('--rx', `${(-py * 9).toFixed(2)}deg`);
        stack.style.setProperty('--fan', '1');
      });
      stack.addEventListener('pointerleave', () => {
        stack.style.setProperty('--ry', '0deg');
        stack.style.setProperty('--rx', '0deg');
        stack.style.setProperty('--fan', '0');
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. SCROLL PROGRESS, ADAPTIVE HEADER, AND LIVING SOLAR DAY + SUN ZOOM
     ------------------------------------------------------------------------ */
  const progressBar = document.querySelector('#progress');
  const header = document.querySelector('.header');
  const daySection = document.querySelector('.solar-day');
  const dayStage = document.querySelector('#service-stage');
  const daySun = document.querySelector('#day-sun');
  const trackerLabel = document.querySelector('#tracker-angle-label');

  let dayCurrent = 0, dayTarget = 0, daySunZoom = 1, daySunTargetZoom = 1, dayFrame = 0;

  function renderDay() {
    dayCurrent += reduce ? dayTarget - dayCurrent : (dayTarget - dayCurrent) * 0.085;
    daySunZoom += reduce ? daySunTargetZoom - daySunZoom : (daySunTargetZoom - daySunZoom) * 0.095;

    const t = dayCurrent;
    const blend = t < 0.5 ? t * 2 : (t - 0.5) * 2;
    const top = t < 0.5
      ? mixRGB([227, 206, 192], [156, 152, 184], blend)
      : mixRGB([156, 152, 184], [76, 66, 102], blend);
    const bottom = t < 0.5
      ? mixRGB([248, 229, 206], [216, 192, 192], blend)
      : mixRGB([216, 192, 192], [190, 134, 138], blend);

    const trackerDeg = -28 + t * 56;
    const scrollBreath = 1 + Math.sin(t * Math.PI) * 0.14;
    const finalSunScale = scrollBreath * daySunZoom;

    dayStage.style.setProperty('--sky-top', `rgb(${top.join(',')})`);
    dayStage.style.setProperty('--sky-bottom', `rgb(${bottom.join(',')})`);
    dayStage.style.setProperty('--sun-x', `${14 + t * 72}%`);
    dayStage.style.setProperty('--sun-y', `${22 + 18 * t - Math.sin(t * Math.PI) * 18}%`);
    dayStage.style.setProperty('--sun-scale', finalSunScale.toFixed(4));
    dayStage.style.setProperty('--sun-tint', `${(t * -18).toFixed(1)}deg`);
    dayStage.style.setProperty('--tracker-angle', `${trackerDeg.toFixed(2)}deg`);
    dayStage.style.setProperty('--shadow-x', `${(38 - t * 76).toFixed(1)}px`);
    dayStage.style.setProperty('--glass', `${(0.76 + t * 0.16).toFixed(3)}`);
    dayStage.style.setProperty('--sun-opacity', `${(1 - Math.max(0, t - 0.88) * 2.2).toFixed(3)}`);

    if (trackerLabel) {
      const sign = trackerDeg >= 0 ? '+' : '';
      trackerLabel.textContent = `${sign}${Math.round(trackerDeg)}°`;
    }

    if (Math.abs(dayTarget - dayCurrent) > 0.0006 || Math.abs(daySunTargetZoom - daySunZoom) > 0.001) {
      dayFrame = requestAnimationFrame(renderDay);
    } else {
      dayFrame = 0;
    }
  }

  function wakeDay() {
    if (!dayFrame) dayFrame = requestAnimationFrame(renderDay);
  }

  // Hovering near or over the Services Day Sun zooms it in & out!
  if (!reduce && dayStage) {
    dayStage.addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      const sunRect = daySun.getBoundingClientRect();
      const dist = Math.hypot(
        e.clientX - (sunRect.left + sunRect.width / 2),
        e.clientY - (sunRect.top + sunRect.height / 2)
      );
      const prox = clamp(1 - dist / 280, 0, 1);
      daySunTargetZoom = 1 + prox * prox * 0.34;
      wakeDay();
    }, { passive: true });
    dayStage.addEventListener('pointerleave', () => {
      daySunTargetZoom = 1;
      wakeDay();
    });
  }

  let scrollQueued = false;
  function onScroll() {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - innerHeight;
      progressBar.style.transform = `scaleX(${max ? clamp(scrollY / max) : 0})`;
      header.classList.toggle('scrolled', scrollY > 24);

      const heroBottom = hero.getBoundingClientRect().bottom;
      const aboutRect = document.querySelector('#about').getBoundingClientRect();
      const contactRect = document.querySelector('#contact').getBoundingClientRect();
      const overDark = heroBottom > 72 ||
                       (aboutRect.top < 72 && aboutRect.bottom > 72) ||
                       contactRect.top < 72;
      header.classList.toggle('is-light', !overDark);

      const r = daySection.getBoundingClientRect();
      dayTarget = reduce ? 0.45 : clamp((innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.55));
      wakeDay();

      scrollQueued = false;
    });
  }

  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  /* ------------------------------------------------------------------------
     5. INTERSECTION REVEALS & REPORT STACK ENTRANCE
     ------------------------------------------------------------------------ */
  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('js');
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));

    const reportStack = document.querySelector('.report-stack');
    if (reportStack && !reduce) {
      reportStack.classList.add('report-armed');
      const finish = () => reportStack.classList.remove('report-armed', 'report-arriving');
      const ro = new IntersectionObserver(entries => {
        if (!entries.some(e => e.isIntersecting)) return;
        ro.disconnect();
        reportStack.addEventListener('animationend', ev => { if (ev.animationName === 'reportFront') finish(); });
        reportStack.addEventListener('animationcancel', finish, { once: true });
        reportStack.classList.add('report-arriving');
      }, { threshold: 0.16 });
      ro.observe(reportStack);
    }
  }

  /* ------------------------------------------------------------------------
     6. SMOOTH HEIGHT-ANIMATED ACCORDIONS (#process & #faq)
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.smooth-accordion').forEach(details => {
    const summary = details.querySelector('summary');
    const body = details.querySelector('.accordion-body');
    if (!summary || !body || reduce) return;

    let anim = null;
    summary.addEventListener('click', e => {
      e.preventDefault();
      if (anim) anim.cancel();

      if (details.open) {
        const startH = body.offsetHeight;
        anim = body.animate(
          [{ height: `${startH}px`, opacity: 1 }, { height: '0px', opacity: 0 }],
          { duration: 320, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
        );
        anim.onfinish = () => { details.open = false; anim = null; };
      } else {
        details.open = true;
        const endH = body.scrollHeight;
        anim = body.animate(
          [{ height: '0px', opacity: 0 }, { height: `${endH}px`, opacity: 1 }],
          { duration: 380, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
        );
        anim.onfinish = () => { anim = null; };
      }
    });
  });

  /* ------------------------------------------------------------------------
     7. PERSPECTIVE TOPICS SWITCHER (#why)
     ------------------------------------------------------------------------ */
  let perspectiveRevision = 0;
  let activePerspective = 'credentials';

  function selectPerspectiveInline(key) {
    const entry = perspectives[key];
    if (key !== 'credentials' && !entry) return;
    const revision = ++perspectiveRevision;
    const resetting = key === 'credentials' || activePerspective === key;
    activePerspective = resetting ? 'credentials' : key;

    const section = document.querySelector('#why');
    const intro = document.querySelector('.perspective-intro');
    const image = document.querySelector('#inline-perspective-image');

    document.querySelectorAll('[data-perspective-detail]').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.perspectiveDetail === activePerspective));
    });

    const update = () => {
      if (revision !== perspectiveRevision) return;
      document.querySelector('#inline-perspective-title').innerHTML = resetting
        ? 'A significant investment.<br><em>A clearer understanding.</em>'
        : entry.title;
      document.querySelector('#inline-perspective-description').textContent = resetting ? '' : entry.description;
      if (!resetting) {
        image.src = `./topic-${key}.svg`;
        document.querySelector('#inline-perspective-caption').textContent = entry.caption;
      }
      section.classList.toggle('has-topic', !resetting);
      document.querySelector('.credential-band').setAttribute('aria-hidden', String(!resetting));
      locale.translate(intro);
      locale.translate(document.querySelector('#inline-perspective-caption'));

      if (!reduce) {
        intro.animate(
          [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: 420, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
        );
        if (!resetting) {
          image.animate(
            [{ opacity: 0, transform: 'translateY(16px) scale(0.96)' }, { opacity: 1, transform: 'translateY(0) scale(1)' }],
            { duration: 600, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
          );
        }
      }
    };

    if (reduce) update();
    else {
      intro.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120 });
      setTimeout(update, 115);
    }
  }

  /* ------------------------------------------------------------------------
     8. ABOUT TABS (#about)
     ------------------------------------------------------------------------ */
  let activeAbout = 'background';
  let aboutRevision = 0;

  function selectAbout(key, animate = true) {
    const panel = aboutPanels[key];
    if (!panel) return;
    activeAbout = key;
    const revision = ++aboutRevision;

    const tabsWrap = document.querySelector('.about-tabs');
    if (tabsWrap) tabsWrap.dataset.active = key;

    document.querySelectorAll('[data-about-panel]').forEach(btn => {
      btn.setAttribute('aria-selected', String(btn.dataset.aboutPanel === key));
    });

    const copy = document.querySelector('#about-copy');
    const photo = document.querySelector('#about-photo-image');

    const update = () => {
      if (revision !== aboutRevision) return;
      document.querySelector('#about-title').innerHTML = panel.title;
      document.querySelector('#about-description').textContent = panel.description;
      document.querySelector('#about-points').innerHTML = panel.points
        .map(([title, description]) => `<div><strong>${title}</strong><span>${description}</span></div>`)
        .join('');
      photo.src = panel.image;
      photo.alt = panel.alt;
      document.querySelector('#about-photo-caption').textContent = panel.caption;
      const credit = document.querySelector('#about-photo-credit');
      credit.textContent = panel.credit;
      credit.href = panel.source;
      document.querySelector('#about-photo-license').href = panel.license;
      document.querySelector('#about-panel-label').textContent = panel.step;
      copy.setAttribute('aria-labelledby', `about-tab-${key}`);
      locale.translate(document.querySelector('#about'));

      if (!reduce && animate) {
        copy.animate(
          [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: 520, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
        );
        photo.animate(
          [{ opacity: 0.3, transform: 'scale(1.05)' }, { opacity: 1, transform: 'scale(1)' }],
          { duration: 780, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
        );
      }
    };

    if (reduce || !animate) update();
    else {
      copy.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 130 });
      setTimeout(update, 125);
    }
  }

  /* ------------------------------------------------------------------------
     9. MODALS, FEE CALCULATOR & ENQUIRY BRIEF DOWNLOAD
     ------------------------------------------------------------------------ */
  const modal = document.querySelector('#detail-modal');
  const modalBody = document.querySelector('#modal-body');
  let previousFocus;
  let savedPageScroll = 0;

  function showModal(html) {
    if (!modal.classList.contains('open')) {
      previousFocus = document.activeElement;
      savedPageScroll = scrollY;
      document.body.style.setProperty('--locked-scroll', `${-savedPageScroll}px`);
    }
    modalBody.innerHTML = html;
    locale.translate(modalBody);
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    document.querySelector('main').inert = true;
    document.querySelector('.header').inert = true;
    document.querySelector('.footer').inert = true;
    modal.querySelector('.modal-dialog').scrollTop = 0;
    modal.querySelector('.modal-close').focus();
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    document.querySelectorAll('main,.header,.footer').forEach(el => { el.inert = false; });
    window.scrollTo({ top: savedPageScroll, behavior: 'instant' });
    previousFocus?.focus({ preventScroll: true });
  }

  function openProduct(key) {
    const baseService = services[key];
    if (!baseService) return;
    const s = {
      ...baseService,
      price: key === 'custom' ? 'By quotation' : `<span>From</span> ${locale.money(pricingRules[key].base)}`
    };
    showModal(`
      <div class="modal-content">
        <p class="kicker">${s.name}</p>
        <h2 id="modal-title">${s.title}</h2>
        <p class="modal-intro">${s.intro}</p>
        <div class="region-service-context">
          <p class="kicker">${locale.state.market === 'ID' ? 'INDONESIA PROJECT CONTEXT' : 'US PROJECT CONTEXT'}</p>
          <p>${locale.regionContext(key)}</p>
        </div>
        <div class="product-detail">
          <div>
            <h3>What we assess</h3>
            <ul>${s.items.map(i => `<li>${i}</li>`).join('')}</ul>
          </div>
          <aside>
            <strong class="detail-price">${s.price}</strong>
            <p>${s.scope}</p>
            <h3>Your deliverable</h3>
            <p>${s.output}</p>
            <p>${s.time}</p>
          </aside>
        </div>
        <details class="scope-detail">
          <summary>Scope, pricing &amp; limitations</summary>
          <p>${s.exclusions}</p>
          <p>${locale.state.market === 'ID'
            ? 'We review supplied documents; we do not issue NIDI or SLO, provide statutory inspections, or replace authorised local professionals.'
            : 'We review supplied documents; we do not issue permits, certify code compliance, or replace licensed local professionals.'}</p>
          <p>Final fixed price confirmed after a free scope check. Larger residential systems and expanded analysis are scoped separately. Verify and Plan include one round of factual corrections within seven days; new simulations or changed requirements are separately scoped.</p>
        </details>
        <div class="modal-cta-row">
          <button class="button button-orange" type="button" data-enquire="${key}">Request ${s.name.replace('ARTA ', '')}</button>
          ${key !== 'custom' ? `<button type="button" class="button button-outline" data-calculate="${key}">Price calculator</button>` : ''}
        </div>
      </div>`);
  }

  function openEnquiry(key) {
    showModal(`
      <div class="modal-content enquiry">
        <p class="kicker">FREE SCOPE CHECK</p>
        <h2 id="modal-title">Tell us the essentials.</h2>
        <p class="modal-intro">Prepare your project brief. A call is optional.</p>
        <form id="enquiry-form">
          <div class="form-grid">
            <label>Full name<input name="name" autocomplete="name" required></label>
            <label>Email<input type="email" name="email" autocomplete="email" required></label>
            <label>Country<select name="country" autocomplete="country-name" required>
              <option value="US" ${locale.state.market === 'US' ? 'selected' : ''}>United States</option>
              <option value="ID" ${locale.state.market === 'ID' ? 'selected' : ''}>Indonesia</option>
            </select></label>
            <input type="hidden" name="language" value="${locale.state.language}">
            <input type="hidden" name="currency" value="${locale.state.market === 'ID' ? 'IDR' : 'USD'}">
            <label>State or region<input name="region" autocomplete="address-level1"></label>
            <label>Service<select name="service">${Object.entries(services).map(([k, s]) => `<option value="${k}" ${k === key ? 'selected' : ''}>${s.name}</option>`).join('')}</select></label>
            <label>System size, if known<input name="capacity" placeholder="e.g. 8 kWp"></label>
            <label>Solar quotation available?<select name="quote"><option>Yes</option><option>No</option></select></label>
            <label>Battery involved?<select name="battery"><option>No</option><option>Yes</option><option>Considering one</option></select></label>
            ${locale.state.market === 'ID'
              ? `<label>NIDI available?<select name="nidi"><option>Not sure</option><option>Yes</option><option>Not yet</option></select></label>
                 <label>SLO available?<select name="slo"><option>Not sure</option><option>Yes</option><option>Not yet</option></select></label>`
              : `<label>Permit / interconnection status<select name="permit"><option>Not sure</option><option>Available</option><option>Not started</option></select></label>`}
          </div>
          <label>Your project<textarea name="project" rows="3" required placeholder="What would you like to understand?"></textarea></label>
          <p class="modal-note">Enquiry delivery is not connected in this preview. You can download your brief; nothing is sent or stored by ARTA.</p>
          <button class="button button-dark modal-cta" type="submit">Download enquiry brief</button>
          <p id="form-status" role="status"></p>
        </form>
      </div>`);
  }

  let calculatorState = { service: 'verify', capacity: 'small', depth: 'unsure', quotes: '1' };

  function calculateEstimate(service, capacity, depth, quotes = 1) {
    const rule = pricingRules[service];
    if (capacity === 'custom') return { custom: true };
    const size = capacity === 'large' ? rule.capacity : 0;
    const extra = service === 'verify' ? Math.max(0, Number(quotes) - 1) * rule.extraQuote : 0;
    const base = rule.base + size + extra;
    return {
      custom: false,
      min: base + (depth === 'expanded' ? rule.expanded : 0),
      max: base + (depth !== 'standard' ? rule.expanded : 0),
      base: rule.base,
      size,
      extra
    };
  }

  function renderCalculator() {
    const s = calculatorState;
    showModal(`
      <div class="modal-content calculator">
        <p class="kicker">A CLEARER STARTING POINT</p>
        <h2 id="modal-title">Estimate your fee.</h2>
        <div class="calculator-tabs" role="tablist" aria-label="Choose service">
          ${['verify', 'plan'].map(k => `<button type="button" role="tab" id="calc-tab-${k}" aria-controls="calculator-panel" aria-selected="${s.service === k}" tabindex="${s.service === k ? '0' : '-1'}" data-calc-tab="${k}">ARTA ${k === 'verify' ? 'Verify' : 'Plan'}</button>`).join('')}
        </div>
        <div id="calculator-panel" role="tabpanel" aria-labelledby="calc-tab-${s.service}">
          <div class="calculator-fields">
            <label>System capacity
              <select id="calc-capacity">
                <option value="small" ${s.capacity === 'small' ? 'selected' : ''}>Up to 15 kWp</option>
                <option value="large" ${s.capacity === 'large' ? 'selected' : ''}>Above 15 to 30 kWp</option>
                <option value="custom" ${s.capacity === 'custom' ? 'selected' : ''}>Above 30 kWp / commercial</option>
              </select>
            </label>
            <label>Assessment scope
              <select id="calc-depth">
                <option value="unsure" ${s.depth === 'unsure' ? 'selected' : ''}>Help me choose</option>
                <option value="standard" ${s.depth === 'standard' ? 'selected' : ''}>Standard review</option>
                <option value="expanded" ${s.depth === 'expanded' ? 'selected' : ''}>Expanded analysis</option>
              </select>
            </label>
            ${s.service === 'verify' ? `
              <label>Installer proposals
                <select id="calc-quotes">
                  <option value="1" ${s.quotes === '1' ? 'selected' : ''}>One proposal</option>
                  <option value="2" ${s.quotes === '2' ? 'selected' : ''}>Two proposals · same property</option>
                  <option value="3" ${s.quotes === '3' ? 'selected' : ''}>Three proposals · same property</option>
                </select>
              </label>` : ''}
          </div>
          <div class="estimate-result">
            <span><span>INDICATIVE FEE</span> · ${locale.state.market === 'ID' ? 'IDR' : 'USD'}</span>
            <output id="calc-result" aria-live="polite"></output>
            <p id="calc-explanation"></p>
          </div>
          <details class="calculator-scope">
            <summary>What affects the estimate?</summary>
            <p>Standard means complete documents and a straightforward grid-connected system. Expanded analysis covers additional supported scenarios within the agreed scope. Batteries, complex financing, significant shading uncertainty or missing information may need an individual quotation.</p>
            <p>Capacity refers to DC nameplate capacity. This calculator estimates the advisory fee, not installation costs, savings or solar returns.</p>
            ${locale.state.market === 'ID' ? `<p class="rate-reference">${locale.rateNote()} <a href="${locale.rate.source}" target="_blank" rel="noopener noreferrer">Rate reference</a></p>` : ''}
          </details>
          <div class="calculator-footer">
            <button type="button" class="button button-orange" data-enquire="${s.service}">Request ${s.service === 'verify' ? 'Verify' : 'Plan'}</button>
            <span>Final fee confirmed after a free scope check.</span>
          </div>
        </div>
      </div>`);
    updateCalculator();
  }

  function updateCalculator() {
    const s = calculatorState;
    const r = calculateEstimate(s.service, s.capacity, s.depth, s.quotes);
    const out = document.querySelector('#calc-result');
    const note = document.querySelector('#calc-explanation');
    if (!out || !note) return;

    out.textContent = r.custom
      ? locale.t('Let’s scope it')
      : r.min === r.max ? locale.money(r.min) : `${locale.money(r.min)} – ${locale.money(r.max)}`;
    out.setAttribute('data-range', String(!r.custom && r.min !== r.max));
    note.textContent = r.custom
      ? locale.t('Larger or commercial projects receive a tailored quotation.')
      : s.depth === 'unsure'
        ? locale.t('Standard to expanded scope. We’ll help you choose.')
        : `${locale.t(s.depth === 'standard' ? 'Standard scope' : 'Expanded analysis')}${r.size ? ' · ' + locale.t('capacity adjustment included') : ''}${r.extra ? ' · ' + locale.t('additional proposals included') : ''}.`;

    if (!reduce) {
      out.animate(
        [{ opacity: 0.3, transform: 'translateY(6px)' }, { opacity: 1, transform: 'translateY(0)' }],
        { duration: 300, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
      );
    }
  }

  /* ------------------------------------------------------------------------
     10. EVENT DELEGATION, MOBILE MENU & LOCALE SYNC
     ------------------------------------------------------------------------ */
  const menu = document.querySelector('.menu-button');
  const nav = document.querySelector('.nav');

  function collapseNav() {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', locale.t('Open menu'));
  }

  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', open);
    menu.setAttribute('aria-label', locale.t(open ? 'Close menu' : 'Open menu'));
    nav.classList.toggle('open', open);
  });

  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', collapseNav));
  addEventListener('resize', () => { if (innerWidth > 960) collapseNav(); });

  document.addEventListener('click', e => {
    if (nav.classList.contains('open') && !e.target.closest('.header')) collapseNav();

    const closeBtn = e.target.closest('[data-close]');
    if (closeBtn) { closeModal(); return; }

    const ask = e.target.closest('[data-enquire]');
    if (ask) { openEnquiry(ask.dataset.enquire); return; }

    const calc = e.target.closest('[data-calculate]');
    if (calc) { calculatorState.service = calc.dataset.calculate === 'plan' ? 'plan' : 'verify'; renderCalculator(); return; }

    const calcTab = e.target.closest('[data-calc-tab]');
    if (calcTab) {
      calculatorState.service = calcTab.dataset.calcTab;
      renderCalculator();
      document.querySelector(`#calc-tab-${calculatorState.service}`)?.focus();
      return;
    }

    const serviceCard = e.target.closest('[data-service]');
    if (serviceCard) { openProduct(serviceCard.dataset.service); return; }

    const openReport = e.target.closest('[data-open="report"]');
    if (openReport) { showModal(reportHTML); return; }

    const topicBtn = e.target.closest('[data-perspective-detail]');
    if (topicBtn) { selectPerspectiveInline(topicBtn.dataset.perspectiveDetail); return; }

    const marketBtn = e.target.closest('[data-market]');
    if (marketBtn) { locale.choose({ market: marketBtn.dataset.market }); refreshLocale(); return; }

    const aboutBtn = e.target.closest('[data-about-panel]');
    if (aboutBtn && aboutBtn.dataset.aboutPanel !== activeAbout) {
      selectAbout(aboutBtn.dataset.aboutPanel);
    }
  });

  document.addEventListener('change', e => {
    if (e.target.id === 'language-choice') {
      locale.choose({ language: e.target.value });
      refreshLocale();
    } else if (e.target.id === 'calc-capacity') {
      calculatorState.capacity = e.target.value;
      updateCalculator();
    } else if (e.target.id === 'calc-depth') {
      calculatorState.depth = e.target.value;
      updateCalculator();
    } else if (e.target.id === 'calc-quotes') {
      calculatorState.quotes = e.target.value;
      updateCalculator();
    }
  });

  document.addEventListener('submit', e => {
    if (e.target.id !== 'enquiry-form') return;
    e.preventDefault();
    const data = new FormData(e.target);
    const text = locale.t('ARTA SOLAR — ENQUIRY BRIEF') + '\n\n' + [...data].map(([k, v]) => `${k}: ${v}`).join('\n');
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'ARTA-project-brief.txt';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    const status = document.querySelector('#form-status');
    if (status) status.textContent = locale.t('Your brief is ready to download. It has not been sent to ARTA.');
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { collapseNav(); menu.focus(); }

    if (modal.classList.contains('open')) {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'Tab') {
        const list = [...modal.querySelectorAll('button,a[href],input,select,textarea,summary')].filter(el => el.getClientRects().length);
        const first = list[0], last = list.at(-1);
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
      return;
    }

    if (e.target.matches('[data-calc-tab]') && ['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) {
      e.preventDefault();
      calculatorState.service = e.key === 'Home' ? 'verify' : e.key === 'End' ? 'plan' : calculatorState.service === 'verify' ? 'plan' : 'verify';
      renderCalculator();
      document.querySelector(`#calc-tab-${calculatorState.service}`)?.focus();
    }

    if (e.target.matches('[data-about-panel]') && ['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) {
      e.preventDefault();
      const key = e.key === 'Home' ? 'background' : e.key === 'End' ? 'method' : activeAbout === 'background' ? 'method' : 'background';
      selectAbout(key);
      document.querySelector(`#about-tab-${key}`)?.focus();
    }
  });

  document.querySelectorAll('.service-card[data-service]').forEach(card => {
    card.addEventListener('keydown', e => {
      if (e.target === card && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        openProduct(card.dataset.service);
      }
    });
  });

  function refreshLocale() {
    document.documentElement.lang = locale.state.language;
    document.body.dataset.market = locale.state.market;
    document.querySelector('#language-choice').value = locale.state.language;
    document.querySelectorAll('[data-market]').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.market === locale.state.market));
    });

    const verifyCardDesc = document.querySelector('[data-service="verify"] .service-bottom p');
    if (verifyCardDesc) {
      verifyCardDesc.textContent = locale.state.market === 'ID'
        ? 'Have a rooftop solar design or proposal?'
        : 'A second opinion on your installer’s proposal.';
    }

    for (const key of ['verify', 'plan']) {
      const priceText = locale.money(pricingRules[key].base);
      const cardStrong = document.querySelector(`[data-service="${key}"] .starting strong`);
      if (cardStrong) cardStrong.textContent = priceText;
      const heroPrice = document.querySelector(`#hero-${key}-price`);
      if (heroPrice) heroPrice.textContent = priceText;
    }

    const footnote = document.querySelector('.service-footnote');
    if (footnote) {
      footnote.textContent = locale.state.market === 'ID'
        ? 'Starting prices in IDR. Final fixed price confirmed after a free scope check.'
        : 'Starting prices in USD. Final fixed price confirmed after a free scope check.';
    }

    const regional = document.querySelector('#market-context');
    if (regional) regional.textContent = locale.regionContext('verify');

    const current = perspectives[activePerspective];
    document.querySelector('#inline-perspective-title').innerHTML = current
      ? current.title
      : 'A significant investment.<br><em>A clearer understanding.</em>';
    document.querySelector('#inline-perspective-description').textContent = current ? current.description : '';
    if (current) document.querySelector('#inline-perspective-caption').textContent = current.caption;

    if (document.querySelector('#calc-result')) updateCalculator();
    locale.translate(document.body);
    document.title = locale.t('ARTA Solar — Know before you go solar.');
    document.querySelector('meta[name="description"]').setAttribute('content',
      locale.t('ARTA Solar provides independent solar proposal reviews, preliminary design advice, and performance assessments for homeowners.')
    );
  }

  document.querySelector('#year').textContent = new Date().getFullYear();
  selectAbout('background', false);
  refreshLocale();
})();
