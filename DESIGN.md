# DESIGN.md — 象拍房 XiangPaiFang

> 白底极光，权威数据，理性而不冷漠 —— 一家让人放心把人生大事托付的法拍房聚合平台。

---

## 1. Visual Theme & Atmosphere

**Style**: White Aurora × Financial Editorial（白极光金融编辑风）
**Keywords**: 白色高级、极光流动、数据可信、克制留白、信息密度、专业理性、轻奢、东方权威
**Tone**: 像一家上市券商研究所的官网 —— 干净、权威、克制 — NOT 廉价、跳跃、花哨、过度装饰
**Feel**: 拉开晨雾的窗帘，光线在白瓷上流过，数据在留白中安静站立。

**Interaction Tier**: **L2-L3 混合** —— Hero 极光背景 + 3D 球面房源墙为 L3 签名时刻，其余区块 L2 滚动 reveal
**Dependencies**: GSAP + ScrollTrigger（CDN）+ 原生 Canvas 极光着色 + CSS 3D Transform 球面 + IntersectionObserver

---

## 2. Color Palette & Roles

```css
:root {
  /* Backgrounds */
  --bg: #FAFAFB;                    /* 页面底色 - 极浅冷灰 */
  --bg-pure: #FFFFFF;               /* 纯白卡片底 */
  --surface: #FFFFFF;               /* 表面/卡片 */
  --surface-alt: #F5F6F8;           /* 次级表面/交替 section */
  --surface-hover: #F0F2F5;         /* 悬停态 */
  --surface-glass: rgba(255,255,255,0.72); /* 玻璃拟态 */

  /* Borders */
  --border: #ECEEF1;                /* 默认边框 - 极浅 */
  --border-strong: #D9DCE1;         /* 强边框 */
  --border-hover: #C7CBD2;          /* 悬停边框 */

  /* Text */
  --text: #0B0E14;                  /* 标题、强文字 - 近黑墨 */
  --text-secondary: #4A4F5C;        /* 正文 */
  --text-tertiary: #8B909B;         /* 标签、辅助 */
  --text-muted: #B8BCC4;            /* 极弱信息 */

  /* Accent - 主品牌色：深邃靛蓝（信任、专业、不动产权威） */
  --accent: #2B4FE0;                /* 主强调 */
  --accent-hover: #1E3FCB;          /* hover */
  --accent-soft: #EEF2FE;           /* 浅底 chip */

  /* Aurora 极光色板（背景动效专用，浅彩高透明） */
  --aurora-1: #FFB5C5;              /* 浅樱粉 */
  --aurora-2: #A8E0FF;              /* 雾青 */
  --aurora-3: #C9F5D9;              /* 薄荷 */
  --aurora-4: #E0CCFF;              /* 淡紫 */
  --aurora-5: #FFE5A8;              /* 米黄 */

  /* Data viz - 三类房源对比专用色 */
  --data-primary: #FF8A47;          /* 一手新房 - 橙 */
  --data-secondary: #4F8DFF;        /* 二手住宅 - 蓝 */
  --data-distressed: #FF5A6A;       /* 法拍房源 - 红 */

  /* Semantic */
  --success: #10B981;
  --error: #EF4444;
  --warning: #F59E0B;
  --info: #3B82F6;

  /* RGB variants for rgba() */
  --bg-rgb: 250,250,251;
  --text-rgb: 11,14,20;
  --accent-rgb: 43,79,224;
  --border-rgb: 236,238,241;
}
```

**Color Rules:**
- 所有颜色通过 CSS 变量引用，**零硬编码 hex**
- 同一 section 内只用一个主强调色（`--accent`），数据可视化才允许多色并存
- Aurora 五彩仅用于背景层，**不得**用于文字或按钮
- 数据三色（橙/蓝/红）一一绑定一手/二手/法拍，全站统一不可换
- 文字层级最多用三色：text / secondary / tertiary，禁止第四种灰

---

## 3. Typography Rules

**Font Stack:**
```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Noto+Sans+SC:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');

:root {
  --font-display: 'Plus Jakarta Sans', 'Noto Sans SC', system-ui, sans-serif;
  --font-body: 'Inter', 'Noto Sans SC', -apple-system, BlinkMacSystemFont, 'PingFang SC', sans-serif;
  --font-cn: 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif;
  --font-mono: 'JetBrains Mono', 'SF Mono', Consolas, monospace;
}
```

| Role | Font | Size | Weight | Line Height | Letter Spacing |
|------|------|------|--------|-------------|----------------|
| Hero H1 (中文) | `--font-cn` | clamp(48px, 7vw, 88px) | 800 | 1.15 | -0.02em |
| Hero H1 (英文) | `--font-display` | clamp(48px, 7vw, 88px) | 800 | 1.05 | -0.03em |
| Section H2 | `--font-cn` | clamp(32px, 4vw, 48px) | 700 | 1.2 | -0.01em |
| Section eyebrow | `--font-display` | 13px | 600 | 1.4 | 0.12em (uppercase) |
| H3 | `--font-cn` | 22px | 700 | 1.3 | — |
| Body | `--font-body` | 16px | 400 | 1.7 | 0.01em |
| Label | `--font-display` | 12px | 600 | 1.4 | 0.08em (uppercase) |
| Stat 大数 | `--font-display` | 48-72px | 800 | 1 | -0.02em |
| Mono/Code | `--font-mono` | 13px | 500 | 1.5 | — |

**Typography Rules:**
- 中文字号 ≥ 15px，正文行高 ≥ 1.7，字距 0.01-0.02em（中英混排要求）
- Heading weight 必须 ≥ 700，禁止 600 以下做标题
- 数字（统计、价格、表格）一律 `font-variant-numeric: tabular-nums`，等宽对齐
- 英文 label 全部大写 + 字距 0.08em+
- **NEVER use**: Arial / 宋体 / 楷体 / Times New Roman / 系统默认 fallback 单独使用

**Text Decoration:**
- Hero H1：**保留克制**，无渐变文字，无投影 —— "法拍房源全量聚合平台" 用纯墨黑大字
- 关键数字 / Stat 大数：允许 `linear-gradient(135deg, --accent, --data-distressed)` 渐变填充，作为视觉锚点
- Section H2：无装饰
- 英文 eyebrow（"MARKET INTELLIGENCE"）：`color: var(--accent)` 纯色不渐变

---

## 4. Component Stylings

### Buttons

```css
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 14px 28px;
  border-radius: 12px;
  font-family: var(--font-cn);
  font-weight: 600;
  font-size: 15px;
  line-height: 1;
  cursor: pointer;
  transition: all .3s cubic-bezier(.4,0,.2,1);
  border: 1px solid transparent;
  white-space: nowrap;
}

/* Primary */
.btn-primary {
  background: var(--accent);
  color: #fff;
  box-shadow: 0 1px 2px rgba(var(--accent-rgb),.18), 0 8px 24px -8px rgba(var(--accent-rgb),.35);
}
.btn-primary:hover {
  background: var(--accent-hover);
  transform: translateY(-1px);
  box-shadow: 0 2px 4px rgba(var(--accent-rgb),.22), 0 16px 32px -8px rgba(var(--accent-rgb),.4);
}
.btn-primary:active { transform: translateY(0); }
.btn-primary:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.btn-primary:disabled { background: var(--text-muted); cursor: not-allowed; box-shadow: none; }

/* Ghost */
.btn-ghost {
  background: transparent;
  color: var(--text);
  border-color: var(--border-strong);
}
.btn-ghost:hover { background: var(--surface-alt); border-color: var(--border-hover); }

/* Search submit */
.btn-search {
  background: var(--text);
  color: #fff;
  padding: 12px 28px;
  border-radius: 8px;
}
.btn-search:hover { background: var(--accent); }
```

### Cards

```css
.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 28px;
  transition: all .4s cubic-bezier(.4,0,.2,1);
  position: relative;
  overflow: hidden;
}
.card:hover {
  border-color: var(--border-hover);
  transform: translateY(-2px);
  box-shadow: 0 12px 32px -12px rgba(11,14,20,.12), 0 2px 6px -2px rgba(11,14,20,.06);
}

/* Glass card on aurora bg */
.card-glass {
  background: var(--surface-glass);
  backdrop-filter: blur(12px) saturate(140%);
  -webkit-backdrop-filter: blur(12px) saturate(140%);
  border: 1px solid rgba(255,255,255,.6);
  border-radius: 999px;
  padding: 10px 20px;
  box-shadow: 0 4px 16px -4px rgba(11,14,20,.06);
}

/* Stat pill */
.stat-pill {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 10px 20px 10px 14px;
  border-radius: 999px;
  background: var(--surface-glass);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255,255,255,.55);
  box-shadow: 0 4px 14px -6px rgba(11,14,20,.08);
  font-size: 13px;
  color: var(--text-secondary);
}
.stat-pill strong {
  font-size: 16px;
  font-weight: 700;
  color: var(--text);
  font-variant-numeric: tabular-nums;
}
.stat-pill::before {
  content: '';
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--data-distressed);
  box-shadow: 0 0 0 4px rgba(255,90,106,.18);
}
```

### Navigation

```css
.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  padding: 18px 48px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(255,255,255,.7);
  backdrop-filter: blur(14px) saturate(160%);
  -webkit-backdrop-filter: blur(14px) saturate(160%);
  border-bottom: 1px solid transparent;
  transition: all .3s ease;
}
.nav.scrolled {
  background: rgba(255,255,255,.92);
  border-bottom-color: var(--border);
}
.nav-link {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-secondary);
  padding: 8px 14px;
  border-radius: 8px;
  transition: all .25s ease;
  position: relative;
}
.nav-link:hover { color: var(--text); background: var(--surface-alt); }
.nav-link.active { color: var(--accent); }
.nav-link.active::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 50%;
  transform: translateX(-50%);
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--accent);
}
```

### Search Box

```css
.search-box {
  display: flex;
  align-items: center;
  gap: 0;
  background: #fff;
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 10px 10px 10px 24px;
  box-shadow: 0 4px 24px -8px rgba(11,14,20,.08), 0 1px 3px rgba(11,14,20,.04);
  transition: all .3s ease;
  max-width: 720px;
  margin: 0 auto;
}
.search-box:focus-within {
  border-color: var(--accent);
  box-shadow: 0 4px 24px -4px rgba(var(--accent-rgb),.18), 0 0 0 4px rgba(var(--accent-rgb),.08);
}
.search-box svg { color: var(--text-tertiary); flex-shrink: 0; }
.search-box input {
  flex: 1;
  border: 0;
  outline: 0;
  background: transparent;
  font-size: 15px;
  font-family: var(--font-body);
  color: var(--text);
  padding: 14px 16px;
}
.search-box input::placeholder { color: var(--text-tertiary); }
```

### Tags / Chips

```css
.chip {
  display: inline-flex;
  align-items: center;
  padding: 8px 14px;
  border-radius: 8px;
  background: var(--surface-alt);
  color: var(--text-secondary);
  font-size: 13px;
  font-weight: 500;
  border: 1px solid transparent;
  cursor: pointer;
  transition: all .2s ease;
}
.chip:hover { background: var(--accent-soft); color: var(--accent); }
.chip.active { background: var(--accent); color: #fff; }

.tag-trend {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.tag-trend.up   { background: rgba(16,185,129,.12); color: var(--success); }
.tag-trend.down { background: rgba(239,68,68,.10);  color: var(--error); }
```

### Data Bar Chart

```css
.bar-chart-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 24px;
}
.bar-chart-eyebrow {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.12em;
  color: var(--text-tertiary);
  text-transform: uppercase;
}
.bar-chart-bars {
  display: flex;
  align-items: flex-end;
  gap: 28px;
  height: 180px;
  padding: 16px 0;
}
.bar {
  flex: 1;
  border-radius: 12px 12px 4px 4px;
  position: relative;
  transition: transform .3s ease;
}
.bar.last  { background: linear-gradient(180deg, #E5E7EB, #D1D5DB); }
.bar.now-1 { background: linear-gradient(180deg, var(--data-primary), #FFA978); }
.bar.now-2 { background: linear-gradient(180deg, var(--data-secondary), #7AA8FF); }
.bar.now-3 { background: linear-gradient(180deg, var(--data-distressed), #FF8593); }
.bar:hover { transform: scaleY(1.04); transform-origin: bottom; }
.bar-value {
  position: absolute;
  top: -28px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 14px;
  font-weight: 700;
  color: var(--text);
  font-variant-numeric: tabular-nums;
}
```

### 3D Sphere Showcase

```css
.sphere-stage {
  position: relative;
  width: 100%;
  height: 640px;
  perspective: 1400px;
  overflow: hidden;
  background: radial-gradient(ellipse at center, #fff 0%, #F5F6F8 70%);
}
.sphere {
  position: absolute;
  top: 50%; left: 50%;
  width: 0; height: 0;
  transform-style: preserve-3d;
  animation: sphereRotate 60s linear infinite;
}
.sphere-card {
  position: absolute;
  width: 180px;
  height: 240px;
  margin: -120px 0 0 -90px;
  border-radius: 14px;
  overflow: hidden;
  background: var(--surface);
  box-shadow: 0 8px 24px -8px rgba(11,14,20,.18);
  border: 1px solid var(--border);
  transition: transform .4s ease;
}
.sphere-card:hover { transform: scale(1.08) translateZ(40px); z-index: 10; }
@keyframes sphereRotate {
  from { transform: rotateY(0deg) rotateX(-8deg); }
  to   { transform: rotateY(360deg) rotateX(-8deg); }
}
```

---

## 5. Layout Principles

**Container:**
- Max width: `1280px`
- Padding: `0 48px`（桌面）/ `0 20px`（移动）
- Narrow variant (文字密集): `880px`

**Spacing Scale:** 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 / 128 px
- Section padding: `120px 0`（桌面）/ `72px 0`（移动）
- Component gap: `32px`
- Card internal padding: `28px`

**Grid:**
```css
.container {
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 48px;
}
.grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}
.grid-tags {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(80px, 1fr));
  gap: 12px;
}
```

---

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| Flat | `box-shadow: none` | Section 间分隔、文字段落 |
| Subtle | `0 1px 2px rgba(11,14,20,.04)` | 默认卡片、tag |
| Floating | `0 4px 24px -8px rgba(11,14,20,.08), 0 1px 3px rgba(11,14,20,.04)` | 搜索框、Stat pill |
| Elevated | `0 12px 32px -12px rgba(11,14,20,.12), 0 2px 6px -2px rgba(11,14,20,.06)` | Card hover、模态 |
| Hero | `0 24px 60px -16px rgba(11,14,20,.15)` | 3D 球面卡片中心、CTA banner |

**Rule**: 阴影一律 **冷灰阴影**（rgba 基于 `--text-rgb`），不用纯黑也不用品牌色阴影（避免廉价感），按钮例外（用 accent-rgb 投影呼应 CTA 重要性）。

---

## 7. Animation & Interaction

**Motion Philosophy**: 数据的克制 × 极光的呼吸 —— 静止时安静，触发时优雅，从不抢戏。
**Tier**: **L2-L3 混合**

### Dependencies
```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js"></script>
```

### Base Setup
```js
gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: 'power3.out', duration: 0.9 });

// 滚动到顶部时 nav 切到 scrolled 态
ScrollTrigger.create({
  start: 'top -40',
  end: 99999,
  toggleClass: { className: 'scrolled', targets: '.nav' }
});
```

### Aurora Background（Hero 签名时刻）
```html
<canvas id="aurora" class="aurora-canvas"></canvas>
```
```css
.aurora-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  opacity: .55;
  filter: saturate(1.15) blur(40px);
  pointer-events: none;
}
.hero { position: relative; overflow: hidden; }
.hero > .container { position: relative; z-index: 2; }
```
```js
// 白底极光 - 五条彩色 ribbon 用 sin/cos 缓慢漂移
const canvas = document.getElementById('aurora');
const ctx = canvas.getContext('2d');
const COLORS = ['#FFB5C5','#A8E0FF','#C9F5D9','#E0CCFF','#FFE5A8'];
let w, h, t = 0;
function resize() {
  w = canvas.width = canvas.offsetWidth * devicePixelRatio;
  h = canvas.height = canvas.offsetHeight * devicePixelRatio;
}
resize();
window.addEventListener('resize', resize);
function draw() {
  ctx.clearRect(0,0,w,h);
  ctx.globalCompositeOperation = 'screen';
  COLORS.forEach((c, i) => {
    const grd = ctx.createRadialGradient(
      w * (0.2 + 0.6 * Math.sin(t * 0.0004 + i * 1.3)),
      h * (0.3 + 0.4 * Math.cos(t * 0.0003 + i * 0.7)),
      0,
      w/2, h/2, w * 0.6
    );
    grd.addColorStop(0, c);
    grd.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grd;
    ctx.fillRect(0,0,w,h);
  });
  t += 16;
  raf = requestAnimationFrame(draw);
}
let raf;
// IntersectionObserver 不可见时暂停（性能红线）
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) raf = requestAnimationFrame(draw);
    else cancelAnimationFrame(raf);
  });
});
io.observe(canvas);
```

### Entrance Animation
```css
.reveal { opacity: 0; transform: translateY(24px); }
.reveal.in { opacity: 1; transform: translateY(0); transition: all .9s cubic-bezier(.16,1,.3,1); }

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(32px); }
  to   { opacity: 1; transform: translateY(0); }
}
.hero h1, .hero .subtitle, .hero .search-box, .hero .stat-pill {
  animation: fadeInUp .9s cubic-bezier(.16,1,.3,1) backwards;
}
.hero .stat-pill   { animation-delay: .1s; }
.hero h1           { animation-delay: .25s; }
.hero .subtitle    { animation-delay: .4s; }
.hero .search-box  { animation-delay: .55s; }
```

### Scroll Behavior
```js
// 通用 reveal
document.querySelectorAll('[data-reveal]').forEach((el, i) => {
  gsap.from(el, {
    opacity: 0, y: 40, duration: .9,
    delay: i * 0.05,
    scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' }
  });
});

// 柱状图 bar 滚动到位时从 0 增长
document.querySelectorAll('.bar').forEach(b => {
  const target = b.dataset.h;
  gsap.from(b, {
    height: 0, duration: 1.2, ease: 'power3.out',
    scrollTrigger: { trigger: b, start: 'top 80%' },
    onComplete: () => { b.style.height = target; }
  });
});

// 数字 CountUp
document.querySelectorAll('[data-count]').forEach(el => {
  const end = +el.dataset.count;
  const o = { v: 0 };
  gsap.to(o, {
    v: end, duration: 2, ease: 'power2.out',
    scrollTrigger: { trigger: el, start: 'top 85%' },
    onUpdate: () => el.textContent = Math.round(o.v).toLocaleString()
  });
});

// 3D 球面：滚动 pin + 鼠标跟随微调
ScrollTrigger.create({
  trigger: '.sphere-stage',
  start: 'top top',
  end: '+=600',
  pin: true,
  scrub: 1,
  onUpdate: self => {
    const sphere = document.querySelector('.sphere');
    sphere.style.animationPlayState = 'paused';
    sphere.style.transform = `rotateY(${self.progress * 360}deg) rotateX(${-8 + self.progress * 8}deg)`;
  }
});
```

### Hover & Focus States
- 所有按钮：`transform: translateY(-1px) + shadow 加深`
- 所有卡片：`translateY(-2px) + 阴影 elevated + 边框 border-hover`
- 所有 link：`color → --accent` + 下划线 width 0→100% (`::after` transition)
- 焦点：`outline: 2px solid --accent; outline-offset: 3px;` 永远可见

### Special Effects
- **Hero 极光画布**：Canvas 五色 radial-gradient 缓慢漂移（上面代码）
- **3D 球面房源墙**：CSS transform-style preserve-3d，64 张房源卡按经纬度排布于球面，整球缓慢 rotateY，滚动驱动覆盖默认动画
- **Stat 数字 CountUp**：滚动到位 0 → 目标值
- **Bar 柱滚动生长**：高度 0 → target，ease power3
- **磁吸 CTA**：主搜索按钮 hover 时鼠标偏移引入 translate（≤ 4px）
- **关键词流光**："法拍房源全量聚合平台" 鼠标 hover "聚合" 二字时 `background-position` 慢速流动渐变

### Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  .aurora-canvas { display: none; }
  .sphere { animation: none; }
  .hero {
    background: linear-gradient(135deg,#FFF5F7 0%, #F0F7FF 50%, #F5FFF8 100%);
  }
}
```

---

## 8. Do's and Don'ts

### Do
- ✅ 用 Aurora 浅彩极光 + 大量留白构筑"白色高级感"的基调
- ✅ 数字一律 tabular-nums 等宽，确保表格、统计、价格对齐
- ✅ 三色（橙/蓝/红）绑定一手/二手/法拍，**全站不可替换**
- ✅ 中英混排时中文字族在前，英文字族作为 fallback
- ✅ Hero 极光画布必须 IntersectionObserver 不可见即暂停
- ✅ 3D 球面 hover 单张卡时整球暂停旋转
- ✅ 所有可交互元素同时具备 hover + focus-visible 态
- ✅ 表格、列表行 hover 高亮（`--surface-hover`）
- ✅ 数据源 logo 灰阶（filter: grayscale）默认，hover 复彩

### Don't
- ❌ **不要让 Aurora 太饱和** —— opacity 必须 ≤ 0.6，blur ≥ 30px，永远透着白底
- ❌ **不要在文字上加 Aurora 五色渐变**（仅允许 accent → distressed 双色，且仅限大数字）
- ❌ 不要用纯黑 `#000`，所有"黑"用 `--text` (`#0B0E14`)
- ❌ 不要用粗描边 + 大圆角（金融不动产忌讳"卡通感"），圆角统一 8/12/16，不超 16
- ❌ 不要给数据柱图加阴影（柱图清晰度优先）
- ❌ 不要在表格内用 emoji，趋势用 SVG 箭头 + `--success/--error`
- ❌ 不要使用 Arial / 宋体 / 楷体 / 系统默认 fallback 单独显示
- ❌ 不要让任何文字小于 12px
- ❌ 不要在 `filter: blur()` 元素上同时加 `transform` 动画（GPU 爆）
- ❌ 不要让 3D 球面在移动端运行（< 768px 自动降级为 2D Bento 网格）
- ❌ 不要给地区标签 chip 加 hover 弹跳，仅允许背景色变化
- ❌ 不要用 `text-shadow` 做"高级感"，所有立体由 box-shadow 和 layered surface 完成

---

## 9. Responsive Behavior

**Breakpoints:**

| Name | Width | Key Changes |
|------|-------|-------------|
| Desktop XL | > 1440px | 容器 1280，三柱图横排，球面 640px |
| Desktop | 1024-1440 | 容器 padding 减至 32，正常布局 |
| Tablet | 768-1024 | 三柱图改两列（法拍单独换行），导航折叠为汉堡 |
| Mobile | < 768 | 单列，球面降级为 2x2 房源 Bento 网格，section padding 减至 72 |

**Touch Targets:** minimum **44 × 44 px**（所有按钮、链接、tag、表格行）
**Collapsing Strategy:**
- 导航 → 汉堡菜单 + 抽屉
- 三柱图卡 → 上下堆叠
- 多维对比表 → 横向 scroll，固定第一列
- 友情链接 → 两列 grid
- 3D 球面 → 8 张房源 Bento 网格（保留视觉冲击但无 3D 性能负担）

```css
@media (max-width: 1024px) {
  .nav { padding: 14px 24px; }
  .nav-links { display: none; }
  .nav-mobile-toggle { display: flex; }
  .container { padding: 0 24px; }
  section { padding: 80px 0; }
  .grid-3 { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 768px) {
  .container { padding: 0 20px; }
  section { padding: 64px 0; }
  .hero h1 { font-size: 40px; line-height: 1.2; }
  .grid-3 { grid-template-columns: 1fr; }
  .sphere-stage { display: none; }
  .sphere-stage-mobile { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .comparison-table-wrap { overflow-x: auto; }
  .comparison-table { min-width: 720px; }
}
```

---

## 10. Page Composition Map（页面区块表）

| # | Section | Height | Content | Signature Moment |
|---|---------|--------|---------|-------------------|
| 1 | **Nav** | 64px sticky | Logo · 北京▼ · 6 导航 · 登录/注册 | scrolled 玻璃态 |
| 2 | **Hero** | 100vh | 2 stat pill · 主标题 · 副标 · 搜索 · 7 数据源 logo | **Aurora 极光画布**（L3 签名 1） |
| 3 | **Market Intelligence** | auto | eyebrow · 标题"北京住宅市场深度分析" · 时间区间 · 3 柱状图卡 · 多维对比表 | bar 滚动生长 + CountUp |
| 4 | **3D Sphere Showcase** | 720px pin | 标题"全量法拍房源实时聚合" · 64 张房源卡球面排布 | **3D 旋转球面**（L3 签名 2） |
| 5 | **Hot Tags** | auto | 热门城市 · 热门区域 · 热门小区 三列 chip 网格 | chip stagger reveal |
| 6 | **Friend Links** | auto | 7 数据源 logo + 备案行 | grayscale → 复彩 |
| 7 | **CTA Footer** | 320px | 深色底 · XiangPaiFang 品牌 + slogan + 备案 + 链接列 | gradient reveal |

**Signature Moments**: 4 个（Aurora、Sphere、CountUp、Bar Grow）—— L3 标准达成。

---

## 11. Asset Strategy（占位策略）

- 房源图片：Unsplash 占位 `https://images.unsplash.com/photo-XXX?w=400&q=80`，主题 `apartment / city / interior / chinese-architecture`
- 数据源 Logo：内联 SVG 占位（文字版 logo），后期由后端替换
- 城市/区域文案：硬编码北京真实区/小区名（朝阳、海淀、丰台、通州、亦庄、中关村、望京…）
- 数据数值：按图4 还原（一手 1,189 / 二手 7,862 / 法拍 192）
- 品牌 Logo：内联 SVG 简版"象拍房" + 一个抽象图形

---

## 设计签名

> 这不是一个"花哨的房产站"，这是一个让用户在白底极光中静下心来，
> 用真实数据做决策的**法拍研究所**。
>
> 留白即权威。
