/* ========================================================
   象拍房 XiangPaiFang — Interactive Layer
   - Aurora 极光画布 (white-themed flowing color)
   - 3D Sphere of listing cards
   - GSAP ScrollTrigger reveals + CountUp + bar grow
   - Nav scrolled toggle
   ======================================================== */

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = window.matchMedia('(max-width: 768px)').matches;

/* ============== 1. Aurora canvas (Hero background) ============== */
(function aurora() {
  if (reduceMotion) return;
  const canvas = document.getElementById('aurora');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  const palette = [
    { c: '#FFB5C5', x: 0.18, y: 0.22, r: 0.55, sx: 0.00040, sy: 0.00033, ph: 0.0 },
    { c: '#A8E0FF', x: 0.78, y: 0.30, r: 0.60, sx: 0.00031, sy: 0.00041, ph: 1.3 },
    { c: '#C9F5D9', x: 0.50, y: 0.80, r: 0.65, sx: 0.00036, sy: 0.00029, ph: 2.6 },
    { c: '#E0CCFF', x: 0.30, y: 0.62, r: 0.50, sx: 0.00029, sy: 0.00037, ph: 4.1 },
    { c: '#FFE5A8', x: 0.72, y: 0.72, r: 0.55, sx: 0.00033, sy: 0.00031, ph: 5.5 },
  ];

  let w = 0, h = 0, raf = null, running = false, t = 0;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    w = canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    h = canvas.height = Math.max(1, Math.floor(rect.height * dpr));
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    // white base wash
    ctx.fillStyle = 'rgba(255,255,255,1)';
    ctx.fillRect(0, 0, w, h);

    ctx.globalCompositeOperation = 'multiply';
    palette.forEach((p) => {
      const cx = w * (p.x + 0.18 * Math.sin(t * p.sx + p.ph));
      const cy = h * (p.y + 0.18 * Math.cos(t * p.sy + p.ph * 0.7));
      const radius = Math.max(w, h) * p.r;
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
      g.addColorStop(0, p.c + 'CC');     // ~80%
      g.addColorStop(0.55, p.c + '33');  // ~20%
      g.addColorStop(1, p.c + '00');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    });
    ctx.globalCompositeOperation = 'source-over';

    t += 16;
    raf = requestAnimationFrame(draw);
  }

  function start() {
    if (running) return;
    running = true;
    raf = requestAnimationFrame(draw);
  }
  function stop() {
    running = false;
    if (raf) cancelAnimationFrame(raf);
    raf = null;
  }

  resize();
  start();
  window.addEventListener('resize', () => { resize(); }, { passive: true });

  // Pause when out of viewport
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) start();
      else stop();
    });
  }, { threshold: 0.02 });
  io.observe(canvas);

  // Pause when tab hidden
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else start();
  });
})();

/* ============== 2. 3D Sphere of listing cards ============== */
(function buildSphere() {
  const stage = document.getElementById('sphereStage');
  const sphere = document.getElementById('sphere');
  if (!stage || !sphere) return;

  // Sample listings (replaceable by real data)
  const SAMPLE = [
    { tag: '一拍', title: '朝阳·望京花园 3 室', price: '628', img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&q=70' },
    { tag: '二拍', title: '海淀·万柳书院 2 室', price: '892', img: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400&q=70' },
    { tag: '一拍', title: '丰台·首开康乃馨', price: '345', img: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&q=70' },
    { tag: '变卖', title: '通州·珠江某小区', price: '215', img: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=400&q=70' },
    { tag: '一拍', title: '昌平·龙湖天璞', price: '420', img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&q=70' },
    { tag: '二拍', title: '石景山·万达广场', price: '378', img: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&q=70' },
    { tag: '一拍', title: '大兴·亦庄云尚', price: '286', img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&q=70' },
    { tag: '一拍', title: '顺义·中粮祥云', price: '512', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=70' },
    { tag: '二拍', title: '东城·东四九条', price: '1280', img: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=400&q=70' },
    { tag: '变卖', title: '西城·金融街公寓', price: '1560', img: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=400&q=70' },
    { tag: '一拍', title: '朝阳·建外SOHO', price: '720', img: 'https://images.unsplash.com/photo-1565182999561-18d7dc61c393?w=400&q=70' },
    { tag: '一拍', title: '海淀·清华园', price: '950', img: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=400&q=70' },
  ];

  // Generate 56 cards distributed on a sphere via Fibonacci spiral
  const N = 56;
  const R = 380; // sphere radius in px
  const golden = Math.PI * (3 - Math.sqrt(5));

  let hovering = null;
  const cards = [];

  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;       // -1 .. 1
    const radiusAt = Math.sqrt(1 - y * y);
    const theta = golden * i;
    const x = Math.cos(theta) * radiusAt;
    const z = Math.sin(theta) * radiusAt;

    const data = SAMPLE[i % SAMPLE.length];
    const el = document.createElement('a');
    el.href = '#';
    el.className = 'sphere-card';
    el.innerHTML = `
      <img class="sphere-card-img" src="${data.img}" alt="" loading="lazy" />
      <div class="sphere-card-body">
        <span class="sphere-card-tag">${data.tag}</span>
        <p class="sphere-card-title">${data.title}</p>
        <p class="sphere-card-price">¥${data.price}<span class="unit"> 万</span></p>
      </div>
    `;
    // Position on sphere; cards face outward (rotateY by theta + tilt)
    const tx = x * R, ty = y * R, tz = z * R;
    const ryDeg = Math.atan2(x, z) * 180 / Math.PI;
    const rxDeg = -Math.asin(y) * 180 / Math.PI;
    el.style.transform = `translate3d(${tx}px, ${ty}px, ${tz}px) rotateY(${ryDeg}deg) rotateX(${rxDeg}deg)`;
    sphere.appendChild(el);
    cards.push(el);

    el.addEventListener('mouseenter', () => {
      hovering = el;
      sphere.style.animationPlayState = 'paused';
    });
    el.addEventListener('mouseleave', () => {
      hovering = null;
      sphere.style.animationPlayState = 'running';
    });
  }

  // Mobile fallback bento
  const fallback = document.getElementById('sphereFallback');
  if (fallback) {
    fallback.innerHTML = SAMPLE.slice(0, 6).map(d => `
      <a href="#" class="listing-card">
        <img src="${d.img}" alt="" loading="lazy" />
        <div class="listing-card-body sphere-card-body">
          <span class="sphere-card-tag">${d.tag}</span>
          <p class="sphere-card-title">${d.title}</p>
          <p class="sphere-card-price">¥${d.price}<span class="unit"> 万</span></p>
        </div>
      </a>
    `).join('');
  }

  // ScrollTrigger: pin + scrub for desktop
  if (window.gsap && window.ScrollTrigger && !isMobile && !reduceMotion) {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.create({
      trigger: stage,
      start: 'top top+=72',
      end: '+=900',
      pin: true,
      scrub: 1,
      onUpdate: (self) => {
        if (hovering) return;
        const p = self.progress;
        sphere.style.animationPlayState = 'paused';
        sphere.style.transform = `rotateY(${p * 540}deg) rotateX(${-6 + p * 8}deg)`;
      },
      onLeave: () => { sphere.style.animationPlayState = 'running'; },
      onLeaveBack: () => { sphere.style.animationPlayState = 'running'; },
    });
  }
})();

/* ============== Hero mouse-follow spotlight ============== */
(function heroSpotlight() {
  if (reduceMotion) return;
  if (!window.matchMedia('(hover: hover)').matches) return;

  const hero = document.getElementById('hero');
  if (!hero) return;

  let pendingX = 50, pendingY = 40;
  let rafScheduled = false;
  let inside = false;

  function flush() {
    rafScheduled = false;
    hero.style.setProperty('--mx', pendingX + '%');
    hero.style.setProperty('--my', pendingY + '%');
  }

  function onMove(e) {
    if (!inside) return;
    const rect = hero.getBoundingClientRect();
    pendingX = ((e.clientX - rect.left) / rect.width) * 100;
    pendingY = ((e.clientY - rect.top) / rect.height) * 100;
    if (!rafScheduled) {
      rafScheduled = true;
      requestAnimationFrame(flush);
    }
  }

  hero.addEventListener('pointerenter', () => {
    inside = true;
    hero.classList.add('is-hovering');
  });
  hero.addEventListener('pointerleave', () => {
    inside = false;
    hero.classList.remove('is-hovering');
    // ease back to center
    pendingX = 50;
    pendingY = 40;
    if (!rafScheduled) {
      rafScheduled = true;
      requestAnimationFrame(flush);
    }
  });
  hero.addEventListener('pointermove', onMove, { passive: true });
})();

/* ============== 3. Nav scroll state ============== */
(function navScroll() {
  const nav = document.getElementById('nav');
  if (!nav) return;
  function update() {
    if (window.scrollY > 24) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  }
  update();
  window.addEventListener('scroll', update, { passive: true });
})();

/* ============== 4. Reveal + CountUp + Bar grow ============== */
(function scrollFx() {
  if (reduceMotion) {
    document.querySelectorAll('[data-reveal]').forEach(el => {
      el.style.opacity = 1; el.style.transform = 'none';
    });
    document.querySelectorAll('[data-count]').forEach(el => {
      el.textContent = (+el.dataset.count).toLocaleString();
    });
    document.querySelectorAll('.bar').forEach(b => {
      b.style.height = b.dataset.h || '50%';
    });
    return;
  }

  if (!(window.gsap && window.ScrollTrigger)) {
    // Fallback IntersectionObserver
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.opacity = 1;
          e.target.style.transform = 'none';
          e.target.style.transition = 'all .9s cubic-bezier(.16,1,.3,1)';
        }
      });
    }, { threshold: 0.15 });
    document.querySelectorAll('[data-reveal]').forEach(el => io.observe(el));
    document.querySelectorAll('.bar').forEach(b => { b.style.height = b.dataset.h; });
    document.querySelectorAll('[data-count]').forEach(el => {
      el.textContent = (+el.dataset.count).toLocaleString();
    });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: 'power3.out', duration: 0.9 });

  // Generic reveal
  document.querySelectorAll('[data-reveal]').forEach((el) => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' }
    });
  });

  // Bar grow
  document.querySelectorAll('.bar').forEach((b) => {
    const target = b.dataset.h || '50%';
    b.style.height = '0%';
    gsap.to(b, {
      height: target,
      duration: 1.3,
      ease: 'power3.out',
      scrollTrigger: { trigger: b, start: 'top 85%', once: true }
    });
  });

  // CountUp for stat pills (no scroll trigger — they're in Hero, count immediately)
  document.querySelectorAll('.hero [data-count]').forEach((el) => {
    const end = +el.dataset.count;
    const o = { v: 0 };
    gsap.to(o, {
      v: end,
      duration: 2.2,
      ease: 'power2.out',
      delay: 0.4,
      onUpdate: () => { el.textContent = Math.round(o.v).toLocaleString(); }
    });
  });

  // CountUp for in-section numbers (if any beyond hero)
  document.querySelectorAll('section:not(.hero) [data-count]').forEach((el) => {
    const end = +el.dataset.count;
    const o = { v: 0 };
    gsap.to(o, {
      v: end,
      duration: 2,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      onUpdate: () => { el.textContent = Math.round(o.v).toLocaleString(); }
    });
  });
})();

/* ============== 5. Mobile nav toggle (placeholder) ============== */
(function mobileNav() {
  const toggle = document.querySelector('.nav-mobile-toggle');
  const links = document.querySelector('.nav-links');
  if (!toggle || !links) return;
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    if (open) {
      links.style.display = 'flex';
      links.style.position = 'absolute';
      links.style.top = '64px';
      links.style.left = '16px';
      links.style.right = '16px';
      links.style.flexDirection = 'column';
      links.style.background = '#fff';
      links.style.border = '1px solid var(--border)';
      links.style.borderRadius = '12px';
      links.style.padding = '12px';
      links.style.boxShadow = '0 12px 32px -12px rgba(11,14,20,.12)';
    } else {
      links.removeAttribute('style');
    }
  });
})();
