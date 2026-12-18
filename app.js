/* ════════════════════════════════════════════════
   CAS PORTFOLIO · interacciones
   (no necesitas tocar este archivo: edita datos.js)
   ════════════════════════════════════════════════ */
(() => {
"use strict";
const D = window.DATOS;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const FINE = matchMedia("(hover:hover) and (pointer:fine)").matches;

/* ───────── utilidades de datos ───────── */
const AREA = {
  C: { n: "Creatividad", v: "var(--C)" },
  A: { n: "Actividad", v: "var(--A)" },
  S: { n: "Servicio", v: "var(--S)" },
};
const MES = ["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"];
const pd = s => { if (!s) return null; const [y, m, d] = s.split("-").map(Number); return new Date(y, (m || 1) - 1, d || 1); };
const fMonth = s => { const d = pd(s); return d ? `${MES[d.getMonth()]} ${d.getFullYear()}` : "—"; };
const fDay = s => { const d = pd(s); return d ? `${d.getDate()} ${MES[d.getMonth()]} ${d.getFullYear()}` : "—"; };
const dur = (a, b) => {
  const A = pd(a), B = pd(b); if (!A || !B) return "—";
  const days = Math.round((B - A) / 864e5);
  if (days < 60) return `${Math.max(1, Math.round(days / 7))} semanas`;
  const m = Math.round(days / 30.4); return `${m} meses`;
};
const pad2 = n => String(n).padStart(2, "0");
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const lastEm = t => { const w = esc(t).split(" "); if (w.length < 2) return `<em>${w[0]}</em>`; const l = w.pop(); return `${w.join(" ")} <em>${l}</em>`; };
const seeded = seed => { let s = (seed * 9301 + 49297) % 233280 || 1; return () => (s = (s * 9301 + 49297) % 233280) / 233280; };
const hash = str => [...String(str)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);

const EXPS = D.experiencias.map((e, i) => ({ ...e, _i: i }));
const PROJ = { ...D.proyecto, _proj: true, _i: EXPS.length };
const ALL = [...EXPS, PROJ];
const PAL = ["var(--main)", "var(--lila)", "var(--soft)", "var(--paper)", "var(--deep)"];

/* ───────── imágenes / huecos ───────── */
const GRADS = [
  "linear-gradient(140deg,var(--main),var(--deep))",
  "linear-gradient(160deg,var(--lila),var(--soft))",
  "linear-gradient(120deg,var(--soft),var(--main))",
  "linear-gradient(200deg,var(--deep),var(--lila))",
  "radial-gradient(circle at 30% 30%,var(--paper),var(--soft) 55%,var(--main))",
  "linear-gradient(135deg,var(--surf2),var(--lila))",
];
const IC = {
  foto: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="6" width="18" height="14" rx="2"/><circle cx="12" cy="13" r="3.5"/><path d="M8 6l1.5-2h5L16 6"/></svg>',
  video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/></svg>',
  audio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/></svg>',
  enlace: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/></svg>',
  certificado: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="9" r="5"/><path d="M9 13l-2 8 5-3 5 3-2-8"/></svg>',
  cartel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="5" y="3" width="14" height="18" rx="1"/><path d="M8 8h8M8 12h5"/></svg>',
  boceto: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 20l4-1L19 8l-3-3L5 16l-1 4zM14 7l3 3"/></svg>',
  diario: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3V4zM9 8h6M9 12h6"/></svg>',
};
const isVid = s => /\.(mp4|webm|mov|m4v)(\?|$)/i.test(s || "");
const ytId = s => { const m = String(s || "").match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{6,})/); return m ? m[1] : null; };
function ph(src, label, seed = 0, icon = "foto") {
  const g = GRADS[Math.abs(seed) % GRADS.length];
  let inner = "";
  if (src && isVid(src)) inner = `<video src="${esc(src)}" muted loop playsinline autoplay></video>`;
  else if (src && !ytId(src)) inner = `<img src="${esc(src)}" alt="${esc(label)}" loading="lazy">`;
  else inner = `<span>${IC[icon] || IC.foto}${esc(label || "tu foto aquí")}</span>`;
  return `<div class="ph" style="--g:${g}">${inner}</div>`;
}

/* ───────── sonido (opcional) ───────── */
let SOUND = false, actx = null;
function blip(f = 660, d = 0.07, type = "sine", vol = 0.05) {
  if (!SOUND) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, actx.currentTime);
    o.frequency.exponentialRampToValueAtTime(f * 1.5, actx.currentTime + d);
    g.gain.setValueAtTime(vol, actx.currentTime); g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + d + 0.05);
    o.connect(g).connect(actx.destination); o.start(); o.stop(actx.currentTime + d + 0.06);
  } catch (e) {}
}
$("#sound").addEventListener("click", () => {
  SOUND = !SOUND; $("#sound").classList.toggle("off", !SOUND);
  toast(SOUND ? "sonido activado ♪" : "sonido apagado"); blip(880, .1);
});

/* ───────── toast ───────── */
let tT;
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(tT); tT = setTimeout(() => t.classList.remove("on"), 2400); }

/* ───────── confeti ───────── */
function confetti(x = innerWidth / 2, y = innerHeight / 2, n = 140) {
  const cs = getComputedStyle(document.documentElement);
  const cols = ["--main", "--lila", "--soft", "--paper", "--deep"].map(v => cs.getPropertyValue(v).trim());
  const ps = [];
  for (let i = 0; i < n; i++) {
    const el = document.createElement("div"); el.className = "confetti";
    el.style.background = cols[i % cols.length];
    if (i % 3 === 0) el.style.borderRadius = "50%";
    document.body.appendChild(el);
    const a = Math.random() * Math.PI * 2, s = 6 + Math.random() * 12;
    ps.push({ el, x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 8, r: Math.random() * 360, vr: (Math.random() - .5) * 20, life: 0 });
  }
  blip(520, .08); setTimeout(() => blip(780, .08), 90); setTimeout(() => blip(1040, .12), 180);
  (function tick() {
    let alive = 0;
    ps.forEach(p => {
      if (p.life > 140) { p.el.remove(); return; }
      alive++; p.life++; p.vy += .35; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      p.el.style.transform = `translate(${p.x}px,${p.y}px) rotate(${p.r}deg)`; p.el.style.opacity = 1 - p.life / 140;
    });
    if (alive) requestAnimationFrame(tick);
  })();
}

/* ───────── tooltip ───────── */
const tip = $("#tip");
function showTip(html, e) { tip.innerHTML = html; tip.classList.add("on"); moveTip(e); }
function moveTip(e) {
  const w = tip.offsetWidth, h = tip.offsetHeight;
  let x = e.clientX + 18, y = e.clientY + 18;
  if (x + w > innerWidth - 10) x = e.clientX - w - 18;
  if (y + h > innerHeight - 10) y = e.clientY - h - 18;
  tip.style.left = x + "px"; tip.style.top = y + "px";
}
const hideTip = () => tip.classList.remove("on");

/* ───────── arrastrar con inercia ───────── */
let Z = 20;
function draggable(el, { onTap } = {}) {
  const st = { x: 0, y: 0, r: parseFloat(el.dataset.r || 0), t: 0, vx: 0, vy: 0, raf: 0 };
  el.style.touchAction = "none";
  const apply = () => { el.style.transform = `translate(${st.x}px,${st.y}px) rotate(${st.r + st.t}deg)`; };
  const bounds = () => {
    const p = el.offsetParent || el.parentElement;
    return { x0: -el.offsetLeft, x1: p.clientWidth - el.offsetLeft - el.offsetWidth, y0: -el.offsetTop, y1: p.clientHeight - el.offsetTop - el.offsetHeight };
  };
  let down = false, moved = false, sx, sy, ox, oy, lx, ly, lt, b;
  apply();
  el.addEventListener("pointerdown", e => {
    if (e.button > 0) return;
    e.preventDefault(); e.stopPropagation();
    down = true; moved = false; cancelAnimationFrame(st.raf);
    try { el.setPointerCapture(e.pointerId); } catch (_) {}
    sx = e.clientX; sy = e.clientY; ox = st.x; oy = st.y; lx = sx; ly = sy; lt = performance.now();
    b = bounds(); el.style.zIndex = ++Z;
  });
  el.addEventListener("pointermove", e => {
    if (!down) return;
    if (!moved && Math.hypot(e.clientX - sx, e.clientY - sy) < 5) return;
    if (!moved) { moved = true; el.classList.add("dragging"); blip(300, .05, "triangle", .03); }
    const now = performance.now(), dt = Math.max(1, now - lt);
    st.vx = (e.clientX - lx) / dt * 16; st.vy = (e.clientY - ly) / dt * 16;
    lx = e.clientX; ly = e.clientY; lt = now;
    st.x = clamp(ox + e.clientX - sx, b.x0 - 40, b.x1 + 40);
    st.y = clamp(oy + e.clientY - sy, b.y0 - 40, b.y1 + 40);
    st.t = clamp(st.vx * 1.4, -22, 22);
    apply();
  });
  const up = e => {
    if (!down) return; down = false; el.classList.remove("dragging");
    if (!moved) { onTap && onTap(e); return; }
    fling();
  };
  el.addEventListener("pointerup", up);
  el.addEventListener("pointercancel", up);
  function fling() {
    const step = () => {
      st.x += st.vx; st.y += st.vy; st.vx *= .92; st.vy *= .92; st.t *= .88;
      if (st.x < b.x0) { st.x = b.x0; st.vx *= -.6; } if (st.x > b.x1) { st.x = b.x1; st.vx *= -.6; }
      if (st.y < b.y0) { st.y = b.y0; st.vy *= -.6; } if (st.y > b.y1) { st.y = b.y1; st.vy *= -.6; }
      apply();
      if (Math.abs(st.vx) + Math.abs(st.vy) > .25 || Math.abs(st.t) > .2) st.raf = requestAnimationFrame(step);
    };
    st.raf = requestAnimationFrame(step);
  }
  el._fling = (vx, vy) => { b = bounds(); st.vx = vx; st.vy = vy; cancelAnimationFrame(st.raf); fling(); };
  return el;
}

/* ───────── tilt 3D ───────── */
function tilt(el, target = el, max = 10) {
  if (!FINE) return;
  el.addEventListener("mousemove", e => {
    const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    target.style.transform = `rotateY(${x * max}deg) rotateX(${-y * max}deg)`;
    target.style.setProperty("--mx", (x + .5) * 100 + "%"); target.style.setProperty("--my", (y + .5) * 100 + "%");
  });
  el.addEventListener("mouseleave", () => { target.style.transform = ""; });
}

/* ───────── magnético ───────── */
function magnetic(el, k = .35) {
  if (!FINE) return;
  el.addEventListener("mousemove", e => {
    const r = el.getBoundingClientRect();
    el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * k}px,${(e.clientY - r.top - r.height / 2) * k}px)`;
  });
  el.addEventListener("mouseleave", () => { el.style.transform = ""; });
}

/* ───────── texto dividido en letras ───────── */
function splitText(root) {
  let i = 0;
  const walk = node => {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(word => {
          if (!word) return;
          if (/^\s+$/.test(word)) { frag.appendChild(document.createTextNode(" ")); return; }
          const w = document.createElement("span"); w.className = "w";
          [...word].forEach(c => {
            const s = document.createElement("span"); s.className = "ch"; s.textContent = c;
            s.style.transitionDelay = (i++ * 0.025) + "s"; w.appendChild(s);
          });
          frag.appendChild(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) walk(n);
    });
  };
  walk(root);
}

/* ═════════════════ CURSOR + BRILLO ═════════════════ */
const cur = $("#cursor"), ring = $(".ring", cur), dot = $(".dot", cur), curLab = $("span", ring);
let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my, gx = 20, gy = 10;
if (FINE) document.body.classList.add("has-cursor");
addEventListener("pointermove", e => {
  mx = e.clientX; my = e.clientY;
  dot.style.transform = `translate(${mx}px,${my}px)`;
}, { passive: true });
addEventListener("pointerdown", () => cur.classList.add("down"));
addEventListener("pointerup", () => cur.classList.remove("down"));
document.addEventListener("mouseover", e => {
  const lab = e.target.closest("[data-cursor]");
  const hov = e.target.closest("a,button,.toy,.card,.flip,.lo,.letter,.tape-c,.ev,.goals li,.snode,.barx,.chip,.vframe,.aplayer .wave");
  if (lab) { cur.classList.add("label"); curLab.textContent = lab.dataset.cursor; }
  else cur.classList.remove("label");
  cur.classList.toggle("hover", !!hov && !lab);
});
const glow = $("#glow");
(function loop() {
  rx = lerp(rx, mx, .18); ry = lerp(ry, my, .18);
  ring.style.transform = `translate(${rx}px,${ry}px)`;
  gx = lerp(gx, mx / innerWidth * 100, .04); gy = lerp(gy, my / innerHeight * 100, .04);
  glow.style.setProperty("--gx", gx + "%"); glow.style.setProperty("--gy", gy + "%");
  requestAnimationFrame(loop);
})();

/* ═════════════════ TEMA ═════════════════ */
function setTheme(t) {
  document.documentElement.dataset.pal = t;
  $$("#themes button").forEach(b => b.classList.toggle("on", b.dataset.t === t));
  try { localStorage.setItem("cas-theme", t); } catch (_) {}
}
$$("#themes button").forEach(b => b.addEventListener("click", () => { setTheme(b.dataset.t); blip(500 + Math.random() * 400, .08); }));
setTheme((() => { try { return localStorage.getItem("cas-theme") || "fusion"; } catch (_) { return "fusion"; } })());

/* ═════════════════ NAV ═════════════════ */
const nav = $("#nav"), pill = $("#pill");
$("#nav-logo").textContent = (D.perfil.nombre || "cas").toLowerCase();
let lastY = scrollY;
function movePill(a) {
  if (!a) { pill.style.opacity = 0; $$("#links a").forEach(x => x.classList.remove("on")); return; }
  pill.style.opacity = 1; pill.style.width = a.offsetWidth + "px"; pill.style.transform = `translateX(${a.offsetLeft}px)`;
  $$("#links a").forEach(x => x.classList.toggle("on", x === a));
}
let currentSec = "inicio";
function syncNav() {
  let a = null;
  if (currentSec === "experiencias") a = FILTER.area !== "all" ? $(`#links a[data-area="${FILTER.area}"]`) : null;
  else a = $(`#links a[data-sec="${currentSec}"]`);
  movePill(a);
}
$$("#links a").forEach(a => a.addEventListener("click", e => {
  if (a.dataset.area) { e.preventDefault(); setArea(a.dataset.area); $("#experiencias").scrollIntoView({ behavior: "smooth" }); }
  blip(700, .05);
}));
const secObs = new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) { currentSec = en.target.id; syncNav(); }
}), { rootMargin: "-45% 0px -50% 0px" });
["inicio", "sobre-mi", "cas", "progreso", "experiencias", "proyecto", "entrevistas"].forEach(id => secObs.observe($("#" + id)));

const prog = $("#progress");
let scrollVel = 0, lastScroll = scrollY;
addEventListener("scroll", () => {
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
  prog.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
  nav.classList.toggle("hide", y > lastY && y > 400 && !document.body.classList.contains("locked"));
  lastY = y;
}, { passive: true });

/* ═════════════════ MENÚ VINILO ═════════════════ */
const vinyl = $("#vinyl"), recWrap = $("#record-wrap"), recLab = $("#rec-label");
const VLINKS = [["inicio", "Inicio"], ["sobre-mi", "Sobre mí"], ["cas", "CAS para mí"], ["progreso", "Resultados"], ["experiencias", "Experiencias"], ["proyecto", "Proyecto CAS"], ["entrevistas", "Entrevistas"]];
$("#record-links").innerHTML = VLINKS.map(([id, t], i) => {
  const a = -90 + i * 360 / VLINKS.length, r = 36;
  const x = 50 + Math.cos(a * Math.PI / 180) * r, y = 50 + Math.sin(a * Math.PI / 180) * r;
  return `<a href="#${id}" style="left:${x}%;top:${y}%;transform:translate(-50%,-50%)" data-t="${t}"><span class="in"><sup>A${i + 1}</sup>${t}</span></a>`;
}).join("");
const openVinyl = () => { vinyl.classList.add("open"); vinyl.setAttribute("aria-hidden", "false"); document.body.classList.add("locked"); blip(330, .2, "triangle"); };
const closeVinyl = () => { vinyl.classList.remove("open"); vinyl.setAttribute("aria-hidden", "true"); document.body.classList.remove("locked"); recWrap.classList.remove("playing"); };
$("#vinyl-open").addEventListener("click", openVinyl);
$("#vinyl-close").addEventListener("click", closeVinyl);
vinyl.addEventListener("click", e => { if (e.target === vinyl) closeVinyl(); });
$$("#record-links a").forEach((a, i) => {
  a.addEventListener("mouseenter", () => { recWrap.classList.add("playing"); recLab.textContent = a.dataset.t; blip(400 + i * 80, .06); });
  a.addEventListener("mouseleave", () => { recWrap.classList.remove("playing"); recLab.textContent = "mi CAS"; });
  a.addEventListener("click", () => closeVinyl());
});

/* ═════════════════ HERO ═════════════════ */
const P = D.perfil;
$("#hero-sig").textContent = P.firma;
$("#hero-p").innerHTML = `<b>${esc(P.nombre)} ${esc(P.apellido)}</b> · ${esc(P.curso)}.<br>Creatividad, Actividad y Servicio: lo que he creado, lo que me ha movido y lo que he hecho por los demás.`;
$("#hero-school").textContent = `${P.colegio} · ${P.ciudad}`;
{
  const ys = ALL.map(e => pd(e.inicio)).concat(ALL.map(e => pd(e.fin))).filter(Boolean).map(d => d.getFullYear());
  $("#hero-year").textContent = `${Math.min(...ys)} — ${Math.max(...ys)}`;
}
// letras del título interactivas
$$("#hero-title .row").forEach(row => {
  const wrapChars = node => [...node.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      const f = document.createDocumentFragment();
      [...n.textContent].forEach(c => { if (c === " ") { f.appendChild(document.createTextNode(" ")); return; } const s = document.createElement("span"); s.className = "ch"; s.textContent = c; f.appendChild(s); });
      n.replaceWith(f);
    } else if (n.nodeType === 1 && !n.classList.contains("paren")) wrapChars(n);
  });
  wrapChars(row);
});
$$("#hero-title .ch").forEach((c, i) => c.addEventListener("mouseenter", () => blip(300 + (i % 9) * 60, .05, "sine", .03)));

const TOYS = [
  { html: `<figure class="polaroid" style="width:210px"><span class="tape"></span>${ph(P.foto, "tu foto aquí", 0)}<figcaption>yo, año 1</figcaption></figure>`, x: 74, y: 14, r: 6 },
  { html: `<figure class="polaroid" style="width:150px"><span class="tape o"></span>${ph("", "un recuerdo", 3)}<figcaption>primer día ✦</figcaption></figure>`, x: 60, y: 40, r: -9 },
  { html: `<div class="ticket"><b>IB Diploma</b>CAS · 18 meses</div>`, x: 40, y: 12, r: -4 },
  { html: `<div class="cap" style="--s:104px;--cc:var(--main)">CAS<br>era</div>`, x: 88, y: 62, r: -14 },
  { html: `<div class="cap" style="--s:120px;--cc:var(--lila)">reflexión<br>nº 1</div>`, x: 52, y: 66, r: 10 },
  { html: `<div class="postit">arrástrame ✦<br>y haz clic en cualquier sitio</div>`, x: 6, y: 18, r: -5 },
  { html: `<span class="star">★</span>`, x: 46, y: 30, r: 0 },
  { html: `<span class="star" style="color:var(--lila);font-size:36px">✦</span>`, x: 92, y: 10, r: 0 },
  { html: `<span class="star" style="color:var(--soft);font-size:30px">✿</span>`, x: 24, y: 8, r: 0 },
];
const pg = $("#playground");
pg.style.pointerEvents = "none"; pg.style.zIndex = 4;
TOYS.forEach(t => {
  const d = document.createElement("div");
  d.className = "toy"; d.dataset.r = t.r; d.dataset.cursor = "arrastra";
  d.style.left = t.x + "%"; d.style.top = t.y + "%"; d.style.pointerEvents = "auto";
  d.innerHTML = t.html; pg.appendChild(d);
  draggable(d, { onTap: () => { d._fling((Math.random() - .5) * 30, -10 - Math.random() * 10); } });
});
// mover los juguetes que se salen en móvil
if (innerWidth < 700) {
  const MOB = [[56, 2], [4, 30], [2, 4], [76, 62], [40, 50], null, [44, 8], [90, 50], [30, 88]];
  $$(".toy", pg).forEach((t, i) => {
    const m = MOB[i]; if (!m) { t.style.display = "none"; return; }
    t.style.left = m[0] + "%"; t.style.top = m[1] + "%"; t.style.scale = .6; t.style.transformOrigin = "0 0";
  });
}
const SPARKS = ["✦", "★", "✿", "☆", "❋", "✺"];
$("#inicio").addEventListener("click", e => {
  if (e.target.closest(".toy,a,button")) return;
  const r = $("#inicio").getBoundingClientRect();
  const s = document.createElement("span"); s.className = "spark";
  s.textContent = SPARKS[Math.random() * SPARKS.length | 0];
  s.style.left = e.clientX - r.left + "px"; s.style.top = e.clientY - r.top + "px";
  s.style.color = PAL[Math.random() * 3 | 0]; s.style.fontSize = 20 + Math.random() * 30 + "px";
  $("#inicio").appendChild(s); setTimeout(() => s.remove(), 1200);
  blip(600 + Math.random() * 600, .06);
});

/* ═════════════════ MARQUESINAS ═════════════════ */
const MQ = {
  mq1: `<span class="item">Creatividad <span class="s">✦</span> <i>Actividad</i> <span class="s">✦</span> <span class="o">Servicio</span> <span class="s">✦</span></span>`,
  mq2: `<span class="item">Aprender haciendo <span class="s">★</span> <i>equivocarse</i> <span class="s">★</span> <span class="o">reflexionar</span> <span class="s">★</span> volver a intentarlo <span class="s">★</span></span>`,
  mq3: `<span class="item">Gracias por pasarte <span class="s">✦</span> <i>${esc(P.firma)}</i> <span class="s">✦</span> <span class="o">CAS</span> <span class="s">✦</span></span>`,
};
const marquees = Object.entries(MQ).map(([id, html], k) => {
  const tr = $(`#${id} .track`); tr.innerHTML = html.repeat(6);
  return { tr, x: 0, dir: k % 2 ? 1 : -1 };
});
(function mq() {
  const v = scrollY - lastScroll; lastScroll = scrollY;
  scrollVel = lerp(scrollVel, v, .1);
  marquees.forEach(m => {
    const half = m.tr.scrollWidth / 2;
    m.x += m.dir * (0.6 + Math.abs(scrollVel) * .25);
    if (m.x < -half) m.x += half; if (m.x > 0) m.x -= half;
    m.tr.style.transform = `translateX(${m.x}px)`;
  });
  requestAnimationFrame(mq);
})();

/* ═════════════════ SOBRE MÍ ═════════════════ */
$("#ab-name").textContent = P.nombre;
$("#ab-photo").outerHTML = ph(P.foto, "tu retrato aquí", 4);
$("#ab-cap").textContent = P.firma;
$("#ab-hello").textContent = P.saludo;
$("#ab-intro").textContent = P.intro;
$("#ab-facts").innerHTML = [P.curso, P.colegio, P.ciudad].filter(Boolean).map(f => `<span>${esc(f)}</span>`).join("");
tilt($("#portrait"), $("#portrait .polaroid"), 16);

// bolsillo de intereses
const pocket = $("#pocket");
const lb2 = $(".lbl2", pocket); lb2.style.pointerEvents = "auto"; lb2.style.cursor = "pointer"; lb2.dataset.cursor = "sacudir";
function placeChips() {
  $$(".toy", pocket).forEach(x => x.remove());
  const W = pocket.clientWidth, H = pocket.clientHeight, rnd = seeded(7);
  P.intereses.forEach((t, i) => {
    const d = document.createElement("div");
    d.className = "toy"; d.dataset.r = (rnd() * 16 - 8).toFixed(1); d.dataset.cursor = "arrastra";
    const col = [PAL[0], PAL[1], PAL[2], PAL[3]][i % 4];
    d.innerHTML = `<span class="chip" style="background:${col}">${esc(t)}</span>`;
    pocket.appendChild(d);
    const cols = Math.max(2, Math.floor(W / 190));
    const cx = (i % cols) * (W / cols) + 14 + rnd() * 30;
    const cy = 44 + Math.floor(i / cols) * 58 + rnd() * 16;
    d.style.left = Math.min(cx, W - d.offsetWidth - 10) + "px"; d.style.top = Math.min(cy, H - 60) + "px";
    draggable(d, { onTap: () => d._fling((Math.random() - .5) * 26, -14) });
  });
}
placeChips();
lb2.addEventListener("click", () => { $$(".toy", pocket).forEach(t => t._fling((Math.random() - .5) * 50, (Math.random() - .5) * 50)); blip(200, .2, "sawtooth", .02); });
let rsT; addEventListener("resize", () => { clearTimeout(rsT); rsT = setTimeout(placeChips, 250); });

// tarjetas que giran
const flipHTML = (arr, col) => arr.map((f, i) => `
  <div class="flip" style="--fc:${col}" tabindex="0">
    <div class="in"><div class="f"><div class="n"><span>${pad2(i + 1)}</span><span>↻</span></div><b>${esc(f.titulo)}</b></div>
    <div class="b">${esc(f.texto)}</div></div></div>`).join("");
$("#ab-str").innerHTML = flipHTML(P.fortalezas, "var(--main)");
$("#ab-imp").innerHTML = flipHTML(P.mejoras, "var(--lila)");
$$(".flip").forEach((f, i) => {
  const go = () => { f.classList.toggle("on"); blip(f.classList.contains("on") ? 720 : 520, .06); };
  f.addEventListener("click", go);
  f.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
});

// objetivos
let GOALS = new Set();
try { GOALS = new Set(JSON.parse(localStorage.getItem("cas-goals") || "[]")); } catch (_) {}
function renderGoals() {
  const n = P.objetivos.length, d = P.objetivos.filter((_, i) => GOALS.has(i)).length;
  $("#ab-goals").innerHTML = `<ul>${P.objetivos.map((g, i) => `<li class="${GOALS.has(i) ? "done" : ""}" data-i="${i}"><span class="bx"></span><span class="t">${esc(g)}</span></li>`).join("")}</ul>
    <div class="gbar"><span>${d}/${n}</span><i><b style="width:${n ? d / n * 100 : 0}%"></b></i><span>cumplidos</span></div>`;
  $$("#ab-goals li").forEach(li => li.addEventListener("click", e => {
    const i = +li.dataset.i; GOALS.has(i) ? GOALS.delete(i) : GOALS.add(i);
    try { localStorage.setItem("cas-goals", JSON.stringify([...GOALS])); } catch (_) {}
    blip(GOALS.has(i) ? 880 : 440, .07); renderGoals();
    if (GOALS.size === P.objetivos.length) { confetti(e.clientX, e.clientY); toast("¡todos los objetivos cumplidos! ✦"); }
  }));
}
renderGoals();

/* ═════════════════ CAS PARA MÍ ═════════════════ */
const hoursIn = k => ALL.filter(e => e.areas.includes(k)).reduce((s, e) => s + (+e.horas || 0), 0);
const countIn = k => ALL.filter(e => e.areas.includes(k)).length;
$("#letters").innerHTML = ["C", "A", "S"].map((k, i) => `
  <div class="letter ${i === 0 ? "on" : ""}" style="--lc:${AREA[k].v}" data-k="${k}" data-cursor="${i === 0 ? "" : "abrir"}">
    <div class="top"><span class="mono">0${i + 1} · ${AREA[k].n}</span><span class="arrow">↗</span></div>
    <div>
      <div class="word">${AREA[k].n}</div>
      <p class="body">${esc(D.letras[k])}</p>
      <div class="stats"><div><b>${countIn(k)}</b><span class="mono">experiencias</span></div><div><b>${hoursIn(k)}</b><span class="mono">horas</span></div></div>
    </div>
    <div class="big">${k}</div>
  </div>`).join("");
$$(".letter").forEach(l => {
  l.removeAttribute("data-cursor");
  const open = () => { if (l.classList.contains("on")) return; $$(".letter").forEach(x => x.classList.toggle("on", x === l)); blip(500, .1, "triangle"); };
  if (FINE) l.addEventListener("mouseenter", open);
  l.addEventListener("click", () => { if (l.classList.contains("on")) { setArea(l.dataset.k); $("#experiencias").scrollIntoView({ behavior: "smooth" }); } else open(); });
});
// cita a máquina
let typedQuote = false;
function typeQuote() {
  if (typedQuote) return; typedQuote = true;
  const el = $("#quote"), txt = D.casParaMi;
  if (REDUCED) { el.textContent = txt; return; }
  let i = 0; el.innerHTML = '<span class="t"></span><span class="caret"></span>';
  const t = $(".t", el);
  (function step() {
    i += 1 + (Math.random() < .3 ? 1 : 0);
    t.textContent = txt.slice(0, i);
    if (i % 3 === 0) blip(1200 + Math.random() * 300, .015, "square", .008);
    if (i < txt.length) setTimeout(step, 18 + Math.random() * 30);
  })();
}

/* ═════════════════ RESULTADOS DE APRENDIZAJE ═════════════════ */
const LO = D.resultados.map((r, i) => ({ ...r, col: ["var(--main)", "var(--lila)", "var(--soft)", "var(--paper)"][i % 4], items: ALL.filter(e => (e.ra || []).includes(r.n)) }));
const covered = LO.filter(l => l.items.length).length;
const loTip = l => `<b>Resultado ${l.n} · ${esc(l.corto)}</b>${esc(l.texto)}${l.items.length ? `<ul>${l.items.map(e => `<li>${esc(e.titulo)}</li>`).join("")}</ul>` : `<div style="margin-top:8px;font-style:italic;opacity:.7">Aún sin evidenciar</div>`}`;
$("#caps").innerHTML = LO.map((l, i) => `
  <div class="lo reveal ${l.items.length ? "" : "miss"}" style="transition-delay:${i * .07}s" data-n="${l.n}">
    <div class="cap" style="--cc:${l.col}"><span class="num">${l.n}</span>${l.items.length ? `<span class="cnt">×${l.items.length}</span>` : ""}</div>
    <div class="nm">${esc(l.corto)}</div>
  </div>`).join("");
$$("#caps .lo").forEach(el => {
  const l = LO.find(x => x.n == el.dataset.n);
  el.addEventListener("mouseenter", e => { showTip(loTip(l), e); blip(400 + l.n * 70, .05); });
  el.addEventListener("mousemove", moveTip);
  el.addEventListener("mouseleave", hideTip);
  el.addEventListener("click", () => { hideTip(); setLO(FILTER.lo === l.n ? null : l.n); $("#experiencias").scrollIntoView({ behavior: "smooth" }); });
});
const ringFg = $("#ring-fg"), CIRC = 2 * Math.PI * 88;
ringFg.style.strokeDasharray = CIRC; ringFg.style.strokeDashoffset = CIRC;
function animateRing() {
  ringFg.style.strokeDashoffset = CIRC * (1 - covered / LO.length);
  countUp($("#ring-n"), covered, `<i>/${LO.length}</i>`);
}
$("#ring").addEventListener("click", e => { confetti(e.clientX, e.clientY); toast(covered === LO.length ? "¡los 7 resultados cubiertos! ✦" : `llevo ${covered} de ${LO.length} · ¡a por el resto!`); });
function countUp(el, to, suffix = "", ms = 1600) {
  const t0 = performance.now();
  (function f(t) { const p = Math.min(1, (t - t0) / ms), v = Math.round(to * (1 - Math.pow(1 - p, 3))); el.innerHTML = v + suffix; if (p < 1) requestAnimationFrame(f); })(t0);
}
// horas
const totalH = ALL.reduce((s, e) => s + (+e.horas || 0), 0);
const HC = [["Total", totalH, "var(--paper)"], ["Creatividad", hoursIn("C"), "var(--C)"], ["Actividad", hoursIn("A"), "var(--A)"], ["Servicio", hoursIn("S"), "var(--S)"]];
const maxH = Math.max(...HC.slice(1).map(h => h[1]), 1);
$("#hours").innerHTML = HC.map(([n, h, c], i) => `
  <div class="hcard reveal d${i}" style="--hc:${c}">
    <div class="mono" style="color:var(--mute)"><span class="dot"></span>${n}</div>
    <div class="n"><span data-to="${h}">0</span><small> h</small></div>
    <div class="bar"><b data-w="${i === 0 ? 100 : h / maxH * 100}"></b></div>
  </div>`).join("");
function animateHours() {
  $$("#hours [data-to]").forEach(s => countUp(s, +s.dataset.to));
  $$("#hours [data-w]").forEach(b => b.style.width = b.dataset.w + "%");
}
// línea de tiempo
(function timeline() {
  const starts = ALL.map(e => pd(e.inicio)).filter(Boolean), ends = ALL.map(e => pd(e.fin)).filter(Boolean);
  if (!starts.length) return;
  const a = new Date(Math.min(...starts)); a.setDate(1);
  const b = new Date(Math.max(...ends)); b.setMonth(b.getMonth() + 1, 1);
  const months = []; for (let d = new Date(a); d < b; d.setMonth(d.getMonth() + 1)) months.push(new Date(d));
  const span = b - a, pos = d => (pd(d) - a) / span * 100;
  const lanes = [];
  const sorted = [...ALL].sort((x, y) => pd(x.inicio) - pd(y.inicio));
  const bars = sorted.map(e => {
    let L = lanes.findIndex(end => end < pd(e.inicio)); if (L < 0) { L = lanes.length; lanes.push(0); }
    lanes[L] = pd(e.fin);
    const cols = e.areas.map(k => AREA[k].v);
    const bg = cols.length > 1 ? `linear-gradient(90deg,${cols.join(",")})` : cols[0];
    return `<div class="barx ${e._proj ? "proj" : ""}" data-i="${e._i}" style="left:${pos(e.inicio)}%;width:${Math.max(2, pos(e.fin) - pos(e.inicio))}%;top:${L * 38}px;--bc:${bg}" data-cursor="abrir">${e._proj ? "✦ " : ""}${esc(e.titulo)}</div>`;
  }).join("");
  const now = new Date(), tp = (now - a) / span * 100;
  $("#tl").innerHTML = `<div class="rows" style="height:${lanes.length * 38}px">${bars}${tp > 0 && tp < 100 ? `<div class="today" style="left:${tp}%"></div>` : ""}</div>
    <div class="months" style="grid-template-columns:repeat(${months.length},1fr)">${months.map(m => `<span>${MES[m.getMonth()]}${m.getMonth() === 0 || m === months[0] ? " " + String(m.getFullYear()).slice(2) : ""}</span>`).join("")}</div>`;
  $$("#tl .barx").forEach(bx => bx.addEventListener("click", () => openEntry(+bx.dataset.i)));
})();

/* ═════════════════ EXPERIENCIAS ═════════════════ */
const FILTER = { area: "all", lo: null };
const TABS = [["all", "Todas", "var(--paper)"], ["C", "Creatividad", "var(--C)"], ["A", "Actividad", "var(--A)"], ["S", "Servicio", "var(--S)"]];
$("#tabs").innerHTML = TABS.map(([k, n, c]) => `<button class="tab ${k === "all" ? "on" : ""}" data-k="${k}" style="--tc:${c}">${k !== "all" ? '<span class="d"></span>' : ""}${n}<sup>${k === "all" ? ALL.length : countIn(k)}</sup></button>`).join("");
$$("#tabs .tab").forEach(t => t.addEventListener("click", () => { setArea(t.dataset.k); blip(620, .06); }));
function setArea(k) { FILTER.area = k; $$("#tabs .tab").forEach(t => t.classList.toggle("on", t.dataset.k === k)); applyFilter(); syncNav(); }
function setLO(n) { FILTER.lo = n; $$("#caps .lo").forEach(l => l.classList.toggle("active", +l.dataset.n === n)); applyFilter(); }
const cardHTML = e => {
  const ev = (e.evidencias || []).find(x => x.tipo === "foto");
  return `
  <article class="card" data-i="${e._i}" data-cursor="abrir">
    <div class="inner">
      <span class="peek"></span>
      <div class="tabf">${e._proj ? "✦ PROYECTO CAS" : "Nº " + pad2(e._i + 1)}</div>
      <div class="cover">${ph(ev && ev.src, e.titulo, e._i + 1)}</div>
      <div class="body">
        <div class="areas">${e.areas.map(k => `<span class="atag" style="--ac:${AREA[k].v}">${AREA[k].n}</span>`).join("")}</div>
        <h3>${esc(e.titulo)}</h3>
        <p>${esc(e.resumen)}</p>
        <div class="foot">
          <div><div class="mono" style="color:var(--mute)">${fMonth(e.inicio)} → ${fMonth(e.fin)} · ${e.horas || 0} h</div>
          <div class="los" style="margin-top:8px">${D.resultados.map(r => `<span class="mini ${(e.ra || []).includes(r.n) ? "on" : ""}">${r.n}</span>`).join("")}</div></div>
          <span class="open">↗</span>
        </div>
      </div>
    </div>
  </article>`;
};
$("#grid").innerHTML = ALL.map(cardHTML).join("") + `<div class="empty" style="display:none">nada por aquí… todavía ✦</div>`;
$$("#grid .card").forEach(c => {
  c.addEventListener("click", () => openEntry(+c.dataset.i));
  tilt(c, $(".inner", c), 8);
});
const cardStyle = document.createElement("style");
cardStyle.textContent = `.card.hide{display:none}.card.pop{animation:cardin .7s var(--ease) both}@keyframes cardin{from{opacity:0;transform:translateY(30px) scale(.96)}to{opacity:1;transform:none}}`;
document.head.appendChild(cardStyle);
function applyFilter() {
  let shown = 0;
  $$("#grid .card").forEach(c => {
    const e = ALL[+c.dataset.i];
    const ok = (FILTER.area === "all" || e.areas.includes(FILTER.area)) && (!FILTER.lo || (e.ra || []).includes(FILTER.lo));
    c.classList.toggle("hide", !ok); c.classList.remove("pop");
    if (ok) { void c.offsetWidth; c.style.animationDelay = (shown++ * .06) + "s"; c.classList.add("pop"); }
  });
  $("#grid .empty").style.display = shown ? "none" : "block";
  const af = $("#active-filter");
  if (FILTER.lo) {
    const l = LO.find(x => x.n === FILTER.lo);
    af.innerHTML = `<span class="chipx">Resultado ${l.n} · ${esc(l.corto)} <button aria-label="Quitar filtro">✕</button></span>`;
    $("button", af).addEventListener("click", () => setLO(null));
  } else af.innerHTML = `<span class="mono" style="color:var(--mute)">${shown} expediente${shown === 1 ? "" : "s"}</span>`;
}
applyFilter();
$$("#view button").forEach(b => b.addEventListener("click", () => {
  $$("#view button").forEach(x => x.classList.toggle("on", x === b));
  $("#grid").classList.toggle("list", b.dataset.v === "list"); blip(560, .05);
}));

/* ═════════════════ PROYECTO CAS ═════════════════ */
const STG = [
  ["investigacion", "Investigación", "¿Qué necesidad o interés hay? ¿Qué sé y qué necesito averiguar?"],
  ["preparacion", "Preparación", "¿Qué plan, roles, recursos y calendario necesito?"],
  ["accion", "Acción", "¿Qué hice realmente? ¿Cómo tomé decisiones y resolví problemas?"],
  ["reflexion", "Reflexión", "¿Qué sentí, qué aprendí de mí y qué cambiaría?"],
  ["demostracion", "Demostración", "¿Cómo lo compartí y lo mostré a los demás?"],
];
const stg = (e, k) => { const v = (e.etapas || {})[k]; if (!v) return null; return typeof v === "string" ? { estado: "hecho", texto: v } : v; };
const stClass = s => (s || "").replace(/\s/g, "").toLowerCase();
$("#pj-title").innerHTML = lastEm(PROJ.titulo);
$("#pj-desc").textContent = PROJ.descripcion;
$("#pj-meta").innerHTML = `
  <div><span class="mono">Duración</span><b>${dur(PROJ.inicio, PROJ.fin)}</b><span class="mono" style="opacity:.6">${fMonth(PROJ.inicio)} → ${fMonth(PROJ.fin)}</span></div>
  <div><span class="mono">Horas</span><b>${PROJ.horas || 0} h</b><span class="mono" style="opacity:.6">${esc(PROJ.lugar || "")}</span></div>
  <div><span class="mono">Equipo</span><div class="team">${(PROJ.equipo || []).map((p, i) => `<i style="background:${["var(--main)", "var(--lila)", "var(--soft)", "var(--deep)"][i % 4]}" title="${esc(p)}">${esc(p[0])}</i>`).join("")}</div></div>
  <div><span class="mono">Áreas</span><b style="font-size:22px">${PROJ.areas.map(k => AREA[k].n).join(" · ")}</b></div>`;
const pjStages = STG.map(([k, n, q]) => ({ k, n, q, ...(stg(PROJ, k) || { estado: "pendiente", texto: "" }) }));
let curStage = Math.max(0, pjStages.findIndex(s => stClass(s.estado) === "encurso"));
$("#st-nodes").innerHTML = pjStages.map((s, i) => `
  <div class="snode ${stClass(s.estado)}" data-i="${i}" data-cursor="ver">
    <div class="o">${i + 1}</div><div class="nm">${s.n}</div><span class="st">${s.estado}</span>
  </div>`).join("");
function showStage(i) {
  curStage = i; const s = pjStages[i];
  $$(".snode").forEach((n, j) => n.classList.toggle("on", j === i));
  $("#st-panel").innerHTML = `<div class="bign">${pad2(i + 1)}</div><div class="sw"><span class="mono" style="color:var(--lila)">${esc(s.estado)} · ${esc(s.q)}</span><h4>${s.n}</h4><p>${esc(s.texto || "Por escribir…")}</p></div>`;
}
$$(".snode").forEach(n => n.addEventListener("click", () => { showStage(+n.dataset.i); blip(500 + +n.dataset.i * 90, .07); }));
showStage(curStage);
const stLineStyle = document.createElement("style");
stLineStyle.textContent = `.stages .line{left:10%;right:10%}`; document.head.appendChild(stLineStyle);
function animateStages() {
  const done = pjStages.filter(s => stClass(s.estado) === "hecho").length, cur = pjStages.some(s => stClass(s.estado) === "encurso");
  const last = Math.max(0, done - 1 + (cur ? 1 : 0));
  $("#st-line").style.width = (last / 4 * 100) + "%";
}
$("#pj-los").innerHTML = `<span class="mono" style="margin-right:6px">Resultados</span>` + D.resultados.map(r => `<span class="mini ${(PROJ.ra || []).includes(r.n) ? "on" : ""}" title="${esc(r.texto)}">${r.n}</span>`).join("");
$("#pj-open").addEventListener("click", () => openEntry(PROJ._i));

/* ═════════════════ ENTREVISTAS ═════════════════ */
const INT = D.entrevistas;
const tapeHTML = (t, i) => `
  <div class="tape-c ${t.estado === "pendiente" ? "pend" : ""}" data-i="${i}" style="--tc:${["var(--main)", "var(--lila)", "var(--soft)"][i % 3]}" data-cursor="${t.estado === "pendiente" ? "pendiente" : "play"}">
    <div class="lab"><div class="m">${pad2(i + 1)} · ${esc(t.momento)}</div><div class="t">${esc(t.titulo)}</div><div class="m">${fDay(t.fecha)}</div></div>
    <span class="side">${["A", "B", "C"][i] || "·"}</span>
    <div class="win"><span class="reel"></span><span class="reel"></span></div>
    ${t.estado === "pendiente" ? '<span class="pendlab">por grabar</span>' : ""}
  </div>`;
$("#tapes").innerHTML = INT.map(tapeHTML).join("");
$("#vu").innerHTML = "<i></i>".repeat(16);
let curTape = -1, typing = null, vuT = null;
const player = $("#player"), lcd = $("#lcd"), ins = $("#ins");
function loadTape(i) {
  if (i < 0 || i >= INT.length) return;
  curTape = i; const t = INT[i];
  $$("#tapes .tape-c").forEach((c, j) => c.classList.toggle("on", j === i));
  ins.classList.add("hidden"); $(".empty-s", $("#slot")).style.display = "none";
  blip(180, .12, "square", .03);
  setTimeout(() => {
    ins.innerHTML = tapeHTML(t, i); ins.classList.remove("hidden"); blip(120, .08, "square", .04);
    player.classList.add("playing"); startVU();
    clearTimeout(typing);
    if (t.estado === "pendiente") {
      lcd.innerHTML = `<div class="h"><span>● cinta ${pad2(i + 1)}</span><span>vacía</span></div><h4>${esc(t.titulo)}</h4>
        <div>Cinta virgen. Esta entrevista está prevista para <b style="color:var(--paper)">${fDay(t.fecha)}</b> (${esc(t.momento)}).</div><div style="margin-top:10px;color:var(--mute)">Cuando la hagas, rellena su resumen en datos.js.<span class="caret"></span></div>`;
      setTimeout(stopPlay, 900); return;
    }
    lcd.innerHTML = `<div class="h"><span>▶ cinta ${pad2(i + 1)} · ${esc(t.momento)}</span><span>${fDay(t.fecha)}</span></div>
      <h4>${esc(t.titulo)}</h4><div class="mono" style="color:var(--mute);font-size:10px;margin-bottom:10px">con ${esc(t.coordinador)}</div>
      <div><span class="ty"></span><span class="caret"></span></div><div class="rest" style="opacity:0;transition:opacity .6s"></div>`;
    const ty = $(".ty", lcd), txt = t.resumen; let k = 0;
    const rest = $(".rest", lcd);
    rest.innerHTML = `${t.puntos.length ? `<div class="sec">Puntos clave</div><ul>${t.puntos.map(p => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
      ${t.siguientes.length ? `<div class="sec">Próximos pasos</div><ul>${t.siguientes.map(p => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}`;
    (function step() {
      k += 2; ty.textContent = txt.slice(0, k);
      if (k < txt.length) typing = setTimeout(step, REDUCED ? 0 : 16);
      else { rest.style.opacity = 1; setTimeout(stopPlay, 1200); }
    })();
  }, 450);
}
function startVU() { clearInterval(vuT); vuT = setInterval(() => $$("#vu i").forEach(b => b.style.height = (10 + Math.random() * 90) + "%"), 110); }
function stopPlay() { player.classList.remove("playing"); clearInterval(vuT); $$("#vu i").forEach(b => b.style.height = "10%"); }
$$("#tapes .tape-c").forEach(c => c.addEventListener("click", () => loadTape(+c.dataset.i)));
$("#c-play").addEventListener("click", () => loadTape(curTape < 0 ? 0 : curTape));
$("#c-prev").addEventListener("click", () => loadTape((curTape - 1 + INT.length) % INT.length));
$("#c-next").addEventListener("click", () => loadTape((curTape + 1) % INT.length));

/* ═════════════════ FOOTER ═════════════════ */
const bye = $("#bye");
bye.innerHTML = `<div>gracias</div><div><em>por pasarte</em> ✦</div>`;
$$("#bye > div").forEach(row => {
  const walk = n => [...n.childNodes].forEach(c => {
    if (c.nodeType === 3) { const f = document.createDocumentFragment(); [...c.textContent].forEach(ch => { if (ch === " ") { f.appendChild(document.createTextNode(" ")); return; } const s = document.createElement("span"); s.className = "ch"; s.textContent = ch; f.appendChild(s); }); c.replaceWith(f); }
    else walk(c);
  }); walk(row);
});
const byeCh = $$("#bye .ch");
bye.addEventListener("mousemove", e => byeCh.forEach(c => {
  const r = c.getBoundingClientRect(), d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
  const k = Math.max(0, 1 - d / 220);
  c.style.transform = `translateY(${-k * 40}px) rotate(${k * -10}deg)`; c.style.color = k > .5 ? "var(--lila)" : "";
}));
bye.addEventListener("mouseleave", () => byeCh.forEach(c => { c.style.transform = ""; c.style.color = ""; }));
$("#foot-contact").innerHTML = [P.contacto?.email && `<a href="mailto:${esc(P.contacto.email)}">${esc(P.contacto.email)}</a>`, P.contacto?.instagram && `<span>${esc(P.contacto.instagram)}</span>`].filter(Boolean).join(" &nbsp;·&nbsp; ");
$$(".btn,.top-btn,.scrolldown .c").forEach(m => magnetic(m));

/* ═════════════════ EXPEDIENTE (MODAL) ═════════════════ */
const modal = $("#modal"), mContent = $("#m-content"), mScroll = $("#m-scroll");
let curEntry = -1, stepIdx = 0, audioNow = null;
function openEntry(i) {
  curEntry = (i + ALL.length) % ALL.length;
  renderEntry(ALL[curEntry]);
  modal.classList.add("open"); modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("locked"); mScroll.scrollTop = 0; blip(300, .15, "triangle");
}
function closeEntry() {
  modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("locked"); stopAudio();
  $$("iframe,video", mContent).forEach(v => { if (v.tagName === "VIDEO") v.pause(); else v.src = "about:blank"; });
}
$("#m-close").addEventListener("click", closeEntry);
$("#scrim").addEventListener("click", closeEntry);
$("#m-prev").addEventListener("click", () => { stopAudio(); openEntry(curEntry - 1); });
$("#m-next").addEventListener("click", () => { stopAudio(); openEntry(curEntry + 1); });

function renderEntry(e) {
  $("#m-num").textContent = e._proj ? "✦ Proyecto CAS" : `Expediente Nº ${pad2(e._i + 1)} / ${pad2(EXPS.length)}`;
  const cover = (e.evidencias || []).find(x => x.tipo === "foto");
  const stages = STG.map(([k, n, q]) => ({ k, n, q, d: stg(e, k) })).filter(s => s.d);
  const refl = e.reflexiones || [], evs = e.evidencias || [];
  mContent.innerHTML = `
    <div class="x-head">
      <div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">${e.areas.map(k => `<span class="atag" style="--ac:${AREA[k].v}">${AREA[k].n}</span>`).join("")}${e._proj ? '<span class="atag" style="--ac:var(--paper)">Proyecto CAS</span>' : ""}</div>
        <h2>${lastEm(e.titulo)}</h2>
      </div>
      <div class="x-meta">
        <div><span class="mono" style="color:var(--mute)">Cuándo</span><b>${fMonth(e.inicio)} → ${fMonth(e.fin)}</b></div>
        <div><span class="mono" style="color:var(--mute)">Duración</span><b>${dur(e.inicio, e.fin)} · ${e.horas || 0} h</b></div>
        <div><span class="mono" style="color:var(--mute)">Dónde</span><b>${esc(e.lugar || "—")}</b></div>
      </div>
    </div>
    <div class="x-cover">${ph(cover && cover.src, "foto de portada", e._i + 2)}</div>

    <div class="x-sec">
      <div class="mono">Descripción y objetivos</div>
      <div class="x-two">
        <div><h3>Qué <em>hice</em></h3><p class="x-desc">${esc(e.descripcion)}</p></div>
        <div class="x-goals"><h4>Lo que me <em style="color:var(--main)">propuse</em> antes de empezar</h4>
          <ul>${(e.objetivos || []).map((o, i) => `<li><b>${pad2(i + 1)}</b><span>${esc(o)}</span></li>`).join("")}</ul></div>
      </div>
    </div>

    ${stages.length ? `
    <div class="x-sec">
      <div class="mono">Las 5 etapas de CAS</div>
      <h3>Del <em>¿y si…?</em> a enseñarlo.</h3>
      <div class="stepper" id="stepper">
        <div class="nav5">${stages.map((s, i) => `<button data-i="${i}"><span class="n">${pad2(i + 1)}${s.d.estado && s.d.estado !== "hecho" ? " · " + esc(s.d.estado) : ""}</span><span class="t">${s.n}</span></button>`).join("")}</div>
        <div class="pane" id="pane"></div>
        <div class="foot5"><button class="iconbtn" id="s-prev" aria-label="Etapa anterior">←</button><div class="prog"><b id="s-prog"></b></div><button class="iconbtn" id="s-next" aria-label="Etapa siguiente">→</button></div>
      </div>
    </div>` : ""}

    <div class="x-sec">
      <div class="mono">Resultados de aprendizaje</div>
      <h3>Lo que <em>trabajé</em>.</h3>
      <div class="lo-row">${LO.map(l => `<div class="lo ${(e.ra || []).includes(l.n) ? "" : "miss"}" data-n="${l.n}"><div class="cap" style="--cc:${l.col}"><span class="num">${l.n}</span></div><div class="nm">${esc(l.corto)}</div></div>`).join("")}</div>
    </div>

    ${refl.length ? `
    <div class="x-sec">
      <div class="mono">Reflexiones</div>
      <h3>Lo que <em>sentí</em> y aprendí.</h3>
      <div class="refl">${refl.map((r, i) => reflHTML(r, i)).join("")}</div>
    </div>` : ""}

    ${evs.length ? `
    <div class="x-sec">
      <div class="mono">Evidencias</div>
      <h3>Las <em>pruebas</em>.</h3>
      <div class="board" id="board"><span class="hint">arrastra · clic para ampliar</span>${evs.map((v, i) => evHTML(v, i)).join("")}</div>
      <p class="mono" style="color:var(--mute);margin-top:14px">✦ Cuido la privacidad: no muestro caras ni datos de otras personas sin su permiso.</p>
    </div>` : ""}

    <div class="x-sec" style="display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap;border-top:1px solid var(--line);padding-top:30px">
      <button class="btn ghost" id="x-prev"><span>← ${esc(ALL[(curEntry - 1 + ALL.length) % ALL.length].titulo)}</span></button>
      <button class="btn" id="x-next"><span>${esc(ALL[(curEntry + 1) % ALL.length].titulo)} →</span></button>
    </div>`;

  // etapas
  if (stages.length) {
    const seen = new Set();
    const show = i => {
      stepIdx = clamp(i, 0, stages.length - 1); seen.add(stepIdx);
      const s = stages[stepIdx];
      $$("#stepper .nav5 button").forEach((b, j) => { b.classList.toggle("on", j === stepIdx); b.classList.toggle("seen", seen.has(j)); });
      $("#pane").innerHTML = `<div class="ico anim">${stepIdx + 1}</div><div class="anim"><h4>${s.n}</h4><div class="q">${esc(s.q)}</div><p>${esc(s.d.texto || "Por escribir…")}</p></div>`;
      $("#s-prog").style.width = ((stepIdx + 1) / stages.length * 100) + "%";
    };
    $$("#stepper .nav5 button").forEach(b => b.addEventListener("click", () => { show(+b.dataset.i); blip(500 + +b.dataset.i * 80, .06); }));
    $("#s-prev").addEventListener("click", () => show(stepIdx - 1));
    $("#s-next").addEventListener("click", () => show(stepIdx + 1));
    show(0);
  }
  // resultados
  $$(".lo-row .lo", mContent).forEach(el => {
    const l = LO.find(x => x.n == el.dataset.n);
    el.addEventListener("mouseenter", ev => showTip(`<b>Resultado ${l.n}</b>${esc(l.texto)}`, ev));
    el.addEventListener("mousemove", moveTip); el.addEventListener("mouseleave", hideTip);
  });
  // reflexiones multimedia
  $$(".media-card.audio", mContent).forEach(card => setupAudio(card, refl[+card.dataset.i]));
  $$(".vframe", mContent).forEach(vf => vf.addEventListener("click", () => {
    const r = refl[+vf.dataset.i]; if (vf.dataset.on) return;
    if (!r.src) { toast("aquí irá tu vídeo · añádelo en datos.js"); return; }
    vf.dataset.on = 1; const id = ytId(r.src);
    vf.innerHTML = id ? `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1" allow="autoplay; encrypted-media" allowfullscreen></iframe>` : `<video src="${esc(r.src)}" controls autoplay playsinline></video>`;
  }));
  // tablero de evidencias
  const board = $("#board", mContent);
  if (board) requestAnimationFrame(() => layoutBoard(board, evs));
  $("#x-prev").addEventListener("click", () => { stopAudio(); openEntry(curEntry - 1); });
  $("#x-next").addEventListener("click", () => { stopAudio(); openEntry(curEntry + 1); });
}

function reflHTML(r, i) {
  if (r.tipo === "audio") {
    return `<div class="media-card audio" data-i="${i}"><div class="d">${fDay(r.fecha)} · nota de voz</div><h5>${esc(r.titulo)}</h5>
      <div class="cassette"><div class="lab"><span>${esc(r.titulo).slice(0, 26)}</span><span>${pad2(i + 1)}</span></div><div class="win"><span class="reel"></span><span class="tapefill"></span><span class="reel"></span></div></div>
      <div class="aplayer"><button class="pp" aria-label="Reproducir" data-cursor="play">▶</button><div class="wave">${"<i></i>".repeat(46)}</div><span class="tm">0:00 / ${esc(r.duracion || "0:30")}</span></div></div>`;
  }
  if (r.tipo === "video") {
    return `<div class="media-card"><div class="d">${fDay(r.fecha)} · vídeo-reflexión</div><h5>${esc(r.titulo)}</h5>
      <div class="vframe" data-i="${i}" data-cursor="ver">${ph("", "", i + 5, "video")}<span class="rec">REC · ${fDay(r.fecha)}</span><span class="play">▶</span></div></div>`;
  }
  return `<article class="journal"><div class="d">${fDay(r.fecha)}</div><h5>${esc(r.titulo)}</h5><p>${esc(r.texto)}</p></article>`;
}

function setupAudio(card, r) {
  const pp = $(".pp", card), wave = $(".wave", card), bars = $$(".wave i", card), tm = $(".tm", card);
  const rnd = seeded(hash(r.titulo));
  bars.forEach(b => b.style.height = (20 + rnd() * 80) + "%");
  const parseT = s => { const [m, ss] = String(s || "0:30").split(":").map(Number); return (m || 0) * 60 + (ss || 0); };
  const fmt = s => `${Math.floor(s / 60)}:${pad2(Math.floor(s % 60))}`;
  let total = parseT(r.duracion), t = 0, iv = null, audio = null, warned = false;
  if (r.src) { audio = new Audio(r.src); audio.addEventListener("loadedmetadata", () => { total = audio.duration; draw(); }); audio.addEventListener("ended", () => stop()); }
  const draw = () => { const p = t / total; bars.forEach((b, i) => b.classList.toggle("p", i / bars.length < p)); tm.textContent = `${fmt(t)} / ${fmt(total)}`; };
  const stop = () => { clearInterval(iv); iv = null; audio && audio.pause(); pp.textContent = "▶"; card.classList.remove("playing"); if (audioNow && audioNow.card === card) audioNow = null; };
  const play = () => {
    stopAudio(); audioNow = { card, stop };
    if (!r.src && !warned) { warned = true; toast("audio de ejemplo · pon tu archivo en datos.js"); }
    pp.textContent = "❚❚"; card.classList.add("playing");
    if (audio) { audio.currentTime = t; audio.play().catch(() => {}); }
    iv = setInterval(() => { t = audio ? audio.currentTime : t + .1; if (t >= total) { t = 0; stop(); } draw(); }, 100);
  };
  pp.addEventListener("click", () => iv ? stop() : play());
  wave.addEventListener("click", e => { const rc = wave.getBoundingClientRect(); t = (e.clientX - rc.left) / rc.width * total; if (audio) audio.currentTime = t; draw(); });
  draw();
}
function stopAudio() { if (audioNow) audioNow.stop(); }

function evHTML(v, i) {
  const k = v.tipo || "foto", pc = ["var(--main)", "var(--lila)", "var(--soft)", "var(--deep)"][i % 4];
  let body;
  if (k === "certificado") body = `<div class="itm"><div class="type">certificado</div><div class="ttl">${esc(v.titulo)}</div><div class="seal">✦</div></div>`;
  else if (k === "cartel") body = `<div class="itm">${v.src ? ph(v.src, v.titulo, i) : `<div class="type" style="color:var(--bg)">cartel</div><div class="big">${esc(v.titulo)}</div><div class="type" style="color:var(--bg)">✦ CAS ✦</div>`}</div>`;
  else if (k === "enlace") body = `<div class="itm"><div class="type">enlace ↗</div><div class="cap-t" style="font-size:22px">${esc(v.titulo)}</div><div class="u">${esc(v.url || "")}</div></div>`;
  else if (k === "boceto") body = `<div class="itm">${v.src ? ph(v.src, v.titulo, i) : `<svg viewBox="0 0 160 120" fill="none" stroke="var(--deep)" stroke-width="2" stroke-linecap="round"><path d="M20 90 C 40 30, 70 30, 80 60 S 120 100, 140 40"/><circle cx="50" cy="50" r="14" stroke-dasharray="4 4"/><path d="M95 85l25-25M104 60h16v16"/></svg>`}<div class="cap-t">${esc(v.titulo)}</div><div class="type">boceto</div></div>`;
  else if (k === "diario") body = `<div class="itm"><div class="type">diario</div><div class="scrib">${esc(v.titulo)}<br>~~~ ~~ ~~~~<br>~~ ~~~~~ ~</div></div>`;
  else body = `<div class="itm">${ph(v.src, "", i + 1, k === "video" ? "video" : "foto")}<div class="cap-t">${esc(v.titulo)}</div><div class="type">${k}</div></div>`;
  const cls = { certificado: "cert", cartel: "poster", enlace: "link", boceto: "sketch", diario: "diary", video: "vid" }[k] || "";
  const w = { certificado: 200, cartel: 160, enlace: 190, boceto: 190, diario: 170 }[k] || 180;
  return `<div class="ev ${cls}" data-i="${i}" style="--w:${w}px;--pc:${pc}" data-cursor="ampliar"><span class="pin"></span>${body}</div>`;
}
function layoutBoard(board, evs) {
  const W = board.clientWidth, H = board.clientHeight, items = $$(".ev", board), n = items.length;
  const cols = Math.max(2, Math.min(n, Math.floor(W / 230))), rows = Math.ceil(n / cols), rnd = seeded(n * 13 + W);
  items.forEach((el, i) => {
    const c = i % cols, r = Math.floor(i / cols);
    const cw = W / cols, rh = H / rows;
    const x = c * cw + (cw - el.offsetWidth) / 2 + (rnd() - .5) * cw * .3;
    const y = r * rh + (rh - el.offsetHeight) / 2 + (rnd() - .5) * rh * .25;
    el.style.left = clamp(x, 14, W - el.offsetWidth - 14) + "px";
    el.style.top = clamp(y, 20, H - el.offsetHeight - 14) + "px";
    el.dataset.r = ((rnd() - .5) * 14).toFixed(1);
    draggable(el, { onTap: () => openLB(evs, i) });
  });
}

/* ───────── visor (lightbox) ───────── */
const lb = $("#lightbox"); let lbList = [], lbI = 0;
function openLB(list, i) { lbList = list; lbI = i; drawLB(); lb.classList.add("open"); lb.setAttribute("aria-hidden", "false"); blip(800, .08); }
function closeLB() { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); $("#lb-media").innerHTML = ""; }
function drawLB() {
  const v = lbList[lbI], k = v.tipo || "foto"; let m;
  if (k === "enlace") m = `<div class="ph" style="--g:${GRADS[1]}"><span style="font-size:13px;color:var(--bg)">${IC.enlace}${esc(v.url || "")}<br><br><a class="btn" href="${esc(v.url || "#")}" target="_blank" rel="noopener" style="text-decoration:none"><span>Abrir enlace ↗</span></a></span></div>`;
  else if (k === "video" && v.src) { const id = ytId(v.src); m = id ? `<iframe src="https://www.youtube-nocookie.com/embed/${id}" allowfullscreen></iframe>` : `<video src="${esc(v.src)}" controls playsinline></video>`; }
  else if (v.src) m = `<img src="${esc(v.src)}" alt="${esc(v.titulo)}">`;
  else m = ph("", `aquí irá: ${v.titulo}`, lbI + 2, k);
  $("#lb-media").innerHTML = m; $("#lb-t").textContent = v.titulo; $("#lb-k").textContent = `${k} · ${lbI + 1} / ${lbList.length}`;
}
$("#lb-close").addEventListener("click", closeLB);
$("#lb-prev").addEventListener("click", () => { lbI = (lbI - 1 + lbList.length) % lbList.length; drawLB(); });
$("#lb-next").addEventListener("click", () => { lbI = (lbI + 1) % lbList.length; drawLB(); });
lb.addEventListener("click", e => { if (e.target === lb) closeLB(); });

/* ───────── teclado ───────── */
addEventListener("keydown", e => {
  if (e.key === "Escape") { if (lb.classList.contains("open")) closeLB(); else if (modal.classList.contains("open")) closeEntry(); else if (vinyl.classList.contains("open")) closeVinyl(); }
  if (lb.classList.contains("open")) { if (e.key === "ArrowLeft") $("#lb-prev").click(); if (e.key === "ArrowRight") $("#lb-next").click(); }
  else if (modal.classList.contains("open") && $("#stepper", mContent)) { if (e.key === "ArrowLeft") $("#s-prev").click(); if (e.key === "ArrowRight") $("#s-next").click(); }
});

/* ═════════════════ APARICIONES AL HACER SCROLL ═════════════════ */
$$(".split").forEach(splitText);
const HOOKS = { quote: typeQuote, ring: animateRing, hours: animateHours, stages: animateStages };
const io = new IntersectionObserver(es => es.forEach(en => {
  if (!en.isIntersecting) return;
  en.target.classList.add("in"); io.unobserve(en.target);
  const h = HOOKS[en.target.id]; h && h();
}), { threshold: .15, rootMargin: "0px 0px -6% 0px" });
$$(".reveal,.split").forEach(el => io.observe(el));
["quote", "ring", "hours", "stages"].forEach(id => io.observe($("#" + id)));

/* ═════════════════ CARGA ═════════════════ */
$("#ld-name").textContent = `${P.nombre} ${P.apellido} · CAS`;
(function loader() {
  const L = $("#loader"), n = $("#ld-n"), b = $("#ld-b"), ms = REDUCED ? 10 : 1500, t0 = performance.now();
  document.body.classList.add("locked");
  $$("#hero-title .ch").forEach((c, i) => { c.style.transform = "translateY(100%)"; c.style.opacity = 0; c.style.transition = `transform 1s ${0.3 + i * .04}s var(--ease),opacity 1s ${0.3 + i * .04}s`; });
  (function f(t) {
    const p = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - p, 2);
    n.textContent = Math.round(e * 100); b.style.width = e * 100 + "%";
    if (p < 1) return requestAnimationFrame(f);
    L.classList.add("out"); document.body.classList.remove("locked");
    $$("#hero-title .ch").forEach(c => { c.style.transform = ""; c.style.opacity = ""; });
    setTimeout(() => { $$("#hero-title .ch").forEach(c => c.style.transition = ""); L.remove(); }, 2600);
  })(t0);
})();
})();
