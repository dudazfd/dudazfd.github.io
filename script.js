/* =========================================================
   Duda Santos · portfólio
   ✏️  EDITE AQUI seus links.
   ========================================================= */
const CONFIG = {
  email: "mariaeduardazfd@gmail.com",
  github: "https://github.com/dudazfd",
  linkedin: "https://www.linkedin.com/in/mariaeduardaferreirasantos",

  // Formulário: crie o form em formspree.io e cole aqui o endpoint (https://formspree.io/f/xxxxxxx).
  // Troque também o action do <form> no index.html pelo mesmo endereço.
  FORMSPREE_ENDPOINT: "https://formspree.io/f/SEU_ID_AQUI",

  // Currículo em PDF (coloque o arquivo em assets/)
  cv: "assets/curriculo-maria-eduarda.pdf",

  // Código dos projetos principais
  projects: {
    ruta: "https://github.com/dudazfd/ruta",
    api: "https://github.com/dudazfd/api-cotacoes-infra",
    backup: "https://github.com/dudazfd/backup-sizing-calculator",
    rag: "https://github.com/dudazfd/assistente-ti-rag",
  },
  // Demos (opcional): o botão "Ver demo" só aparece quando a URL é preenchida
  demos: {
    ruta: "",
    api: "",
    backup: "", // ex.: link do app no Streamlit Cloud
    rag: "",
  },
  // "Também construí": o link só aparece quando a URL é real
  more: {
    clearit: "https://github.com/beandy-dev/sherlock-clearit-copilot",
    clearitDemo: "https://youtu.be/OzFgao1UyYg", // demo da POC (o widget FreshService está em https://youtu.be/pO-qKFHeRY4)
    retropixel: "https://github.com/dudazfd/REPO_RETROPIXEL",
    vidafacil: "https://github.com/dudazfd/REPO_VIDA_FACIL",
  },
  // Verificação das credenciais (Credly, LinkedIn ou página do emissor)
  certs: {
    vsp: "https://www.credly.com/badges/SEU_BADGE_VSP", // Veeam Sales Professional (VSP · 2026)
    vmts: "https://www.credly.com/badges/SEU_BADGE_VMTS", // Veeam Technical Specialist (VMTS)
    fundamentals: "https://www.credly.com/badges/SEU_BADGE_FUNDAMENTALS",
    saas: "https://www.credly.com/badges/SEU_BADGE_SAAS",
    python: "SEU_LINK_CERTIFICADO_PYTHON",
  },
};

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const hasGSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* Bit: um único desenho (template) clonado em cada lugar onde ele aparece */
{
  const tpl = $("#bit-tpl");
  $$(".bot-slot").forEach((slot) => {
    const svg = tpl.content.firstElementChild.cloneNode(true);
    svg.classList.add(`bot--${slot.dataset.bot}`);
    slot.replaceWith(svg);
  });
}

/* Duda em vetor: o mesmo desenho clonado no topo, no menu e no contato */
{
  const tpl = $("#me-tpl");
  $$(".me-slot").forEach((slot) => {
    const svg = tpl.content.firstElementChild.cloneNode(true);
    svg.classList.add(`me--${slot.dataset.me}`);
    if (slot.dataset.me === "nav") svg.setAttribute("viewBox", "88 70 184 184"); // só o rosto
    slot.replaceWith(svg);
  });
  document.documentElement.classList.add("has-me");
}

/* Um link é "real" quando não está vazio nem é um placeholder (SEU_..., REPO_...) */
const isReal = (url) => !!url && !/SEU_|REPO_|SEU-ID/i.test(url);

/* ---------------- Idioma ---------------- */
const PT = {};
$$("[data-i18n]").forEach((el) => (PT[el.dataset.i18n] = el.textContent.replace(/\s+/g, " ").trim()));
let lang = "pt";
let rotIndex = 0;
let bitIndex = 0;
{
  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch (_) {}
  lang = saved === "pt" || saved === "en" ? saved : (navigator.language || "pt").toLowerCase().startsWith("pt") ? "pt" : "en";
}
const t = (k) => (lang === "en" && I18N.en[k]) || PT[k] || "";
const m = (k) => I18N.msg[lang][k];

function applyLang(next) {
  lang = next;
  try { localStorage.setItem("lang", lang); } catch (_) {}
  document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
  document.title = m("title");
  $$("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  $$(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  $("#botBtn").setAttribute("aria-label", m("botLabel"));
  $("#meBtn").setAttribute("aria-label", m("meLabel"));
  splitTitle();
  if (hasGSAP) gsap.registerPlugin(ScrollTrigger);
  splitWords();
  rotIndex = 0;
  $("#rot .rot__word").textContent = m("rot")[0];
  bitIndex = 0;
  $("#bubbleText").textContent = m("bit")[0];
  $$(".field.has-error input, .field.has-error textarea").forEach(validate);
  if (formState) showFormStatus(formState);
  if (hasGSAP) ScrollTrigger.refresh();
}
$$(".lang button").forEach((b) => b.addEventListener("click", () => b.dataset.lang !== lang && applyLang(b.dataset.lang)));

/* Sobre: quebra o parágrafo em palavras que acendem ao rolar */
let wordsTween = null;
function splitWords() {
  $$(".words").forEach((p) => {
    const txt = p.textContent.trim();
    p.innerHTML = txt.split(/\s+/).map((w) => `<span class="w">${w.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</span>`).join(" ");
  });
  if (!hasGSAP || reduceMotion) { $$(".words").forEach((p) => p.classList.add("is-static")); return; }
  if (wordsTween) { wordsTween.scrollTrigger && wordsTween.scrollTrigger.kill(); wordsTween.kill(); }
  const p = $(".words");
  if (!p) return;
  wordsTween = gsap.to(p.querySelectorAll(".w"), {
    opacity: 1, stagger: 0.1, ease: "none",
    scrollTrigger: { trigger: p, start: "top 82%", end: "bottom 45%", scrub: true },
  });
}

/* Quebra o título em letras para a animação de entrada */
function splitTitle() {
  $$("#heroTitle .line").forEach((line) => {
    const words = line.textContent.trim().split(/\s+/);
    line.innerHTML = words
      .map((w) => `<span class="word">${[...w].map((c) => `<span class="char">${c.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</span>`).join("")}</span>`)
      .join(" ");
  });
  $("#heroTitle").setAttribute("aria-label", $$("#heroTitle .line").map((l) => l.textContent).join(" "));
}

/* ---------------- Links ----------------
   Vale o que estiver no CONFIG; se lá for placeholder, vale o href do HTML. */
const pick = (el, fromConfig) => (isReal(fromConfig) ? fromConfig : isReal(el.getAttribute("href")) ? el.getAttribute("href") : null);
$$("[data-link]").forEach((el) => {
  const k = el.dataset.link;
  const url = k === "email" ? `mailto:${CONFIG.email}` : pick(el, CONFIG[k]);
  if (url) el.href = url;
});
$$("[data-project]").forEach((el) => (el.href = pick(el, CONFIG.projects[el.dataset.project]) || CONFIG.github));
$$("[data-demo]").forEach((el) => {
  const url = pick(el, CONFIG.demos[el.dataset.demo]);
  if (url) { el.href = url; el.hidden = false; } else el.remove();
});
$$("[data-more]").forEach((el) => {
  const url = pick(el, CONFIG.more[el.dataset.more]);
  if (url) el.href = url; else el.remove();
});
$$("[data-cert]").forEach((el) => {
  const url = pick(el, CONFIG.certs[el.dataset.cert]);
  if (url) { el.href = url; return; }
  el.removeAttribute("href"); el.removeAttribute("target");
  el.classList.add("is-unlinked");
});
$$("[data-cv]").forEach((el) => (el.href = CONFIG.cv));
$("#emailValue").textContent = CONFIG.email;
$("#year").textContent = new Date().getFullYear();

/* Foto */
{
  const img = $("#avatarImg"), fig = $("#portrait");
  const fail = () => fig.classList.add("no-photo");
  if (img.complete && img.naturalWidth === 0) fail();
  img.addEventListener("error", fail);
}

/* ---------------- Nav ---------------- */
{
  const toggle = $("#navToggle"), links = $("#navLinks");
  const setOpen = (open) => {
    links.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? m("menuClose") : m("menuOpen"));
  };
  toggle.addEventListener("click", () => setOpen(!links.classList.contains("is-open")));
  links.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (e) => e.key === "Escape" && setOpen(false));
  const anchors = $$('a[href^="#"]', links);
  const spy = new IntersectionObserver((es) => es.forEach((en) => {
    if (en.isIntersecting) anchors.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${en.target.id}`));
  }), { rootMargin: "-45% 0px -50% 0px" });
  anchors.forEach((a) => { const s = $(a.getAttribute("href")); if (s) spy.observe(s); });
}

/* ---------------- Toast ---------------- */
let toastTimer;
function showToast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2600);
}

/* ---------------- Copiar e-mail ---------------- */
{
  const btn = $("#copyEmail"), label = btn.querySelector("span");
  btn.addEventListener("click", async () => {
    let ok = false;
    try { await navigator.clipboard.writeText(CONFIG.email); ok = true; }
    catch (_) {
      const ta = document.createElement("textarea");
      ta.value = CONFIG.email; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { ok = document.execCommand("copy"); } catch (_) {}
      ta.remove();
    }
    if (!ok) return showToast(m("copyFail") + CONFIG.email);
    btn.classList.add("is-copied");
    label.textContent = m("copied");
    showToast(m("copiedToast"));
    cheer($(".bot--mini"));
    setTimeout(() => { btn.classList.remove("is-copied"); label.textContent = t("ct.copy"); }, 2200);
  });
}

/* ---------------- Formulário (Formspree) ---------------- */
const rules = {
  name: (v) => (v.trim().length >= 2 ? "" : m("errName")),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : m("errEmail")),
  message: (v) => (v.trim().length >= 10 ? "" : m("errMsg")),
};
function validate(input) {
  const msg = rules[input.name](input.value);
  const field = input.closest(".field");
  field.classList.toggle("has-error", !!msg);
  field.querySelector(".field__error").textContent = msg;
  input.setAttribute("aria-invalid", String(!!msg));
  return !msg;
}
let formState = null; // "sent" | "sendError" | "sendNetwork" | "formOff"
function showFormStatus(key) {
  formState = key;
  const el = $("#formStatus");
  el.textContent = key ? m(key) : "";
  el.className = `form__status${key ? (key === "sent" ? " is-ok" : " is-error") : ""}`;
}
{
  const form = $("#contactForm");
  const btn = $("#sendBtn");
  const inputs = $$("input:not(.hp), textarea", form);
  inputs.forEach((el) => {
    el.addEventListener("blur", () => el.value && validate(el));
    el.addEventListener("input", () => el.closest(".field").classList.contains("has-error") && validate(el));
  });
  const setSending = (on) => {
    btn.disabled = on;
    btn.setAttribute("aria-busy", String(on));
    btn.classList.toggle("is-sending", on);
    btn.querySelector("span").textContent = on ? m("sending") : t("f.send");
  };
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    showFormStatus(null);
    if (!inputs.map(validate).every(Boolean)) return inputs.find((i) => i.getAttribute("aria-invalid") === "true")?.focus();
    if (!isReal(CONFIG.FORMSPREE_ENDPOINT)) return showFormStatus("formOff");

    const data = new FormData(form);
    data.append("_subject", `${m("subject")} — ${data.get("name")}`);
    data.append("_language", lang);
    setSending(true);
    try {
      const res = await fetch(CONFIG.FORMSPREE_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (res.ok) {
        form.reset();
        showFormStatus("sent");
        showToast(m("sentToast"));
        cheer($(".bot--mini"));
      } else {
        showFormStatus("sendError");
      }
    } catch (_) {
      showFormStatus("sendNetwork");
    } finally {
      setSending(false);
    }
  });
}

/* =========================================================
   Fundo: matriz de LEDs, como o painel de um rack.
   Os LEDs acendem por onde o cursor passa e piscam sozinhos.
   ========================================================= */
{
  const canvas = $("#leds");
  const ctx = canvas.getContext("2d");
  const CELL = 26, SIZE = 14, R = 4;
  const COLORS = [[139, 92, 246], [196, 181, 253], [74, 222, 128]];
  let w, h, cols, rows, dpr, heat, tint, base, running = false;

  const drawBase = () => {
    base = document.createElement("canvas");
    base.width = canvas.width; base.height = canvas.height;
    const b = base.getContext("2d");
    b.scale(dpr, dpr);
    b.fillStyle = "rgba(255,255,255,0.045)";
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      b.beginPath(); b.roundRect(x * CELL + (CELL - SIZE) / 2, y * CELL + (CELL - SIZE) / 2, SIZE, SIZE, R); b.fill();
    }
  };
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    cols = Math.ceil(w / CELL) + 1; rows = Math.ceil(h / CELL) + 1;
    heat = new Float32Array(cols * rows);
    tint = new Uint8Array(cols * rows);
    drawBase();
    render();
  };
  const light = (cx, cy, v, c) => {
    if (cx < 0 || cy < 0 || cx >= cols || cy >= rows) return;
    const i = cy * cols + cx;
    if (v > heat[i]) { heat[i] = v; tint[i] = c; }
  };
  let last = null;
  const onMove = (x, y) => {
    const cx = Math.floor(x / CELL), cy = Math.floor(y / CELL);
    if (last) {
      const steps = Math.max(Math.abs(cx - last[0]), Math.abs(cy - last[1]));
      for (let s = 1; s <= steps; s++) {
        light(Math.round(last[0] + ((cx - last[0]) * s) / steps), Math.round(last[1] + ((cy - last[1]) * s) / steps), 1, 0);
      }
    }
    light(cx, cy, 1, 1);
    light(cx + 1, cy, 0.45, 0); light(cx - 1, cy, 0.45, 0); light(cx, cy + 1, 0.45, 0); light(cx, cy - 1, 0.45, 0);
    last = [cx, cy];
    start();
  };
  function render() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (base) ctx.drawImage(base, 0, 0);
    ctx.scale(dpr, dpr);
    let active = false;
    for (let i = 0; i < heat.length; i++) {
      const v = heat[i];
      if (v < 0.02) continue;
      active = true;
      const x = (i % cols) * CELL + (CELL - SIZE) / 2, y = Math.floor(i / cols) * CELL + (CELL - SIZE) / 2;
      const [r, g, b] = COLORS[tint[i]];
      ctx.fillStyle = `rgba(${r},${g},${b},${(v * 0.55).toFixed(3)})`;
      ctx.beginPath(); ctx.roundRect(x, y, SIZE, SIZE, R); ctx.fill();
      heat[i] = v * 0.94;
    }
    return active;
  }
  let blipT = 0;
  const loop = (now) => {
    if (!reduceMotion && now - blipT > 140) {
      blipT = now;
      const n = Math.random() < 0.5 ? 1 : 2;
      for (let k = 0; k < n; k++) light(Math.floor(Math.random() * cols), Math.floor(Math.random() * rows), 0.5 + Math.random() * 0.4, Math.random() < 0.12 ? 2 : Math.random() < 0.5 ? 0 : 1);
    }
    render();
    running = !document.hidden;
    if (running) requestAnimationFrame(loop);
  };
  const start = () => { if (!running && !reduceMotion) { running = true; requestAnimationFrame(loop); } };
  if (CanvasRenderingContext2D.prototype.roundRect) {
    resize();
    window.addEventListener("resize", resize);
    if (!reduceMotion) {
      window.addEventListener("pointermove", (e) => onMove(e.clientX, e.clientY), { passive: true });
      document.addEventListener("pointerleave", () => (last = null));
      document.addEventListener("visibilitychange", start);
      start();
    }
  } else {
    canvas.remove();
  }
}

/* =========================================================
   Topo: chuva de código (como uma tela de terminal caindo)
   ========================================================= */
{
  const canvas = $("#rain");
  const ctx = canvas && canvas.getContext("2d");
  if (ctx) {
    const TOKENS = ["def", "git", "API", "const", "=>", "{ }", "SQL", "java", "dart", "flutter", "veeam", "3-2-1", "RAG", "async",
      "return", "docker", "n8n", "spring", "LGPD", "</>", "0", "1", "&&", "if", "npm", "SELECT", "BoM", "cloud", "push", "fetch()"];
    const GAP = 64, LINE = 26;
    let w, h, dpr, cols = [], visible = true, raf = null;
    const pick = () => TOKENS[(Math.random() * TOKENS.length) | 0];
    const reset = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = [];
      for (let x = 18; x < w; x += GAP) {
        const n = 4 + ((Math.random() * 6) | 0);
        cols.push({ x: x + Math.random() * 20, y: Math.random() * h, speed: 18 + Math.random() * 42,
          items: Array.from({ length: n }, () => ({ t: pick(), a: 0.05 + Math.random() * 0.13 })) });
      }
    };
    const draw = (dt) => {
      ctx.clearRect(0, 0, w, h);
      ctx.font = '500 13px "Geist Mono", ui-monospace, monospace';
      ctx.textAlign = "left";
      for (const c of cols) {
        c.y += c.speed * dt;
        if (c.y - c.items.length * LINE > h) { c.y = -20; c.items.forEach((it) => (it.t = pick())); }
        c.items.forEach((it, i) => {
          const y = c.y - i * LINE;
          if (y < -20 || y > h + 20) return;
          const head = i === 0;
          ctx.fillStyle = head ? "rgba(196,181,253,0.5)" : `rgba(139,92,246,${it.a})`;
          ctx.fillText(it.t, c.x, y);
        });
        if (Math.random() < 0.004) c.items[(Math.random() * c.items.length) | 0].t = pick();
      }
    };
    let last = performance.now();
    const loop = (now) => {
      draw(Math.min(now - last, 60) / 1000); last = now;
      raf = visible && !document.hidden ? requestAnimationFrame(loop) : null;
    };
    const start = () => { if (!raf && !reduceMotion) { last = performance.now(); raf = requestAnimationFrame(loop); } };
    reset();
    window.addEventListener("resize", reset);
    if (reduceMotion) draw(0);
    else {
      new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) start(); }).observe(canvas.parentElement);
      document.addEventListener("visibilitychange", start);
      start();
    }
  }
}

/* =========================================================
   Bit, o robô
   ========================================================= */
function cheer(bot) {
  if (!bot || !hasGSAP || reduceMotion) return;
  bot.classList.add("is-happy");
  gsap.fromTo(bot.querySelector(".bot__all"), { y: 0 }, { y: -26, duration: 0.22, ease: "power2.out", yoyo: true, repeat: 1 });
  gsap.fromTo(bot.querySelector(".bot__arm-r"), { rotation: 10 }, { rotation: 40, duration: 0.12, yoyo: true, repeat: 5, ease: "sine.inOut", svgOrigin: "212 216" });
  clearTimeout(bot._happy);
  bot._happy = setTimeout(() => bot.classList.remove("is-happy"), 1400);
}

function typeBubble(text) {
  const el = $("#bubbleText");
  if (!hasGSAP || reduceMotion) { el.textContent = text; return; }
  gsap.killTweensOf(el);
  const obj = { n: 0 };
  gsap.fromTo("#bubble", { scale: 0.85, rotate: -4 }, { scale: 1, rotate: 0, duration: 0.5, ease: "back.out(3)", transformOrigin: "10% 100%" });
  gsap.to(obj, { n: text.length, duration: text.length * 0.025, ease: "none", onUpdate: () => (el.textContent = text.slice(0, Math.round(obj.n))) });
}

/* Duda: piscar, olhos seguindo o mouse, aceno */
let dudaIndex = -1;
function waveMe(me, times = 3) {
  if (!me || !hasGSAP || reduceMotion) return;
  const hand = me.querySelector(".me__hand");
  gsap.killTweensOf(hand);
  gsap.timeline()
    .to(hand, { rotation: 16, svgOrigin: "306 344", duration: 0.18, ease: "sine.inOut" })
    .to(hand, { rotation: -12, svgOrigin: "306 344", duration: 0.18, ease: "sine.inOut", yoyo: true, repeat: times * 2 - 1 })
    .to(hand, { rotation: 0, svgOrigin: "306 344", duration: 0.35, ease: "power2.out" });
}
function animateMe(me) {
  const eyes = me.querySelector(".me__eyes");
  const eyeEls = me.querySelectorAll(".me__eye");
  gsap.to(me.querySelector(".me__head"), { rotation: 2.5, svgOrigin: "180 262", duration: 2.6, ease: "sine.inOut", yoyo: true, repeat: -1 });
  gsap.to(me.querySelectorAll(".me__lock-l, .me__lock-r"), { skewX: 1.5, transformOrigin: "50% 0%", duration: 2.6, ease: "sine.inOut", yoyo: true, repeat: -1 });
  const blink = () => {
    gsap.to(eyeEls, { scaleY: 0.1, duration: 0.07, yoyo: true, repeat: 1, ease: "power1.in" });
    gsap.delayedCall(2.5 + Math.random() * 3, blink);
  };
  gsap.delayedCall(2.2, blink);
  const loop = () => { waveMe(me, 2); gsap.delayedCall(5 + Math.random() * 3, loop); };
  gsap.delayedCall(1.4, loop);
  if (finePointer) {
    const xTo = gsap.quickTo(eyes, "x", { duration: 0.45, ease: "power3.out" });
    const yTo = gsap.quickTo(eyes, "y", { duration: 0.45, ease: "power3.out" });
    window.addEventListener("pointermove", (e) => {
      const r = me.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height * 0.42);
      const d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 400);
      xTo((dx / d) * 4.5 * k);
      yTo((dy / d) * 3.5 * k);
    }, { passive: true });
  }
}
$("#meBtn").addEventListener("click", () => {
  const lines = m("duda");
  dudaIndex = (dudaIndex + 1) % lines.length;
  typeBubble(lines[dudaIndex]);
  const me = $(".me--hero");
  waveMe(me, 3);
  if (hasGSAP && !reduceMotion) {
    gsap.fromTo(me.querySelectorAll(".me__eye")[1], { scaleY: 1 }, { scaleY: 0.1, duration: 0.12, yoyo: true, repeat: 1, repeatDelay: 0.25 });
    gsap.fromTo(me, { y: 0 }, { y: -10, duration: 0.2, yoyo: true, repeat: 1, ease: "power2.out" });
  }
  cheer($(".bot--hero"));
});

$("#botBtn").addEventListener("click", () => {
  const lines = m("bit");
  bitIndex = (bitIndex + 1) % lines.length;
  typeBubble(lines[bitIndex]);
  cheer($(".bot--hero"));
});

function animateBot(bot, { big }) {
  const arm = bot.querySelector(".bot__arm-r");
  const all = bot.querySelector(".bot__all");
  const head = bot.querySelector(".bot__head");
  const eyes = bot.querySelector(".bot__eyes");
  const blinkEls = bot.querySelectorAll(".bot__eye");

  gsap.set(arm, { svgOrigin: "212 216", rotation: 12 });
  gsap.set(bot.querySelector(".bot__arm-l"), { svgOrigin: "86 208", rotation: 8 });

  // aceno
  const wave = gsap.timeline({ repeat: -1, repeatDelay: big ? 2.6 : 1.4 });
  wave.to(arm, { rotation: 38, duration: 0.22, ease: "sine.inOut" })
      .to(arm, { rotation: -2, duration: 0.22, ease: "sine.inOut", yoyo: true, repeat: 4 })
      .to(arm, { rotation: 12, duration: 0.4, ease: "power2.out" });
  // flutua
  gsap.to(all, { y: -8, duration: 1.8, ease: "sine.inOut", yoyo: true, repeat: -1 });
  gsap.to(bot.querySelector(".bot__shadow"), { attr: { rx: 60 }, opacity: 0.6, duration: 1.8, ease: "sine.inOut", yoyo: true, repeat: -1 });
  gsap.to(head, { rotation: 3, svgOrigin: "150 178", duration: 2.4, ease: "sine.inOut", yoyo: true, repeat: -1 });
  // antena
  gsap.to(bot.querySelector(".bot__halo"), { scale: 1.5, opacity: 0.2, transformOrigin: "50% 50%", duration: 1.2, ease: "sine.inOut", yoyo: true, repeat: -1 });
  // LEDs do peito
  bot.querySelectorAll(".bot__led").forEach((led, i) => {
    gsap.to(led, { scaleY: () => 0.3 + Math.random() * 0.7, duration: 0.35, ease: "steps(3)", repeat: -1, repeatRefresh: true, delay: i * 0.1 });
  });
  // piscar
  const blink = () => {
    gsap.to(blinkEls, { scaleY: 0.1, transformOrigin: "50% 50%", duration: 0.08, yoyo: true, repeat: 1, ease: "power1.in" });
    gsap.delayedCall(2 + Math.random() * 3.5, blink);
  };
  gsap.delayedCall(1.5, blink);
  // olhos seguem o cursor
  if (finePointer) {
    const xTo = gsap.quickTo(eyes, "x", { duration: 0.4, ease: "power3.out" });
    const yTo = gsap.quickTo(eyes, "y", { duration: 0.4, ease: "power3.out" });
    window.addEventListener("pointermove", (e) => {
      const r = bot.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height * 0.35);
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / 400);
      xTo((dx / d) * 9 * k);
      yTo((dy / d) * 6 * k);
    }, { passive: true });
  }
}

/* =========================================================
   Animações (GSAP + ScrollTrigger + Lenis)
   ========================================================= */
applyLang(lang);

if (hasGSAP && !reduceMotion) {
  gsap.registerPlugin(ScrollTrigger);
  document.documentElement.classList.add("gsap");

  // Rolagem suave
  if (window.Lenis) {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
      const target = $(a.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: a.getAttribute("href") === "#inicio" ? 0 : -90 });
    }));
  }

  // Entrada: um único momento orquestrado
  const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
  intro.from(".nav", { y: -40, opacity: 0, duration: 1 }, 0)
    .from(".rain", { opacity: 0, duration: 1.2, ease: "power2.out" }, 0)
    .from(".hero__top > *", { y: 16, opacity: 0, duration: 0.9, stagger: 0.1 }, 0.1)
    // frase gigante "digitada" letra por letra
    .from("#heroTitle .char", { opacity: 0, yPercent: 30, scale: 0.6, duration: 0.35, ease: "back.out(2.5)", stagger: 0.06 }, 0.3)
    // a Duda surge de baixo, na frente do texto
    .from(".hero__glow", { scale: 0.3, opacity: 0, duration: 1.4 }, 1.1)
    .from(".me--hero", { yPercent: 70, duration: 1.3, ease: "back.out(1.3)" }, 1.15)
    .from(".bot--hero", { y: 140, scale: 0.6, opacity: 0, duration: 1.3, ease: "elastic.out(1, 0.6)" }, 1.55)
    .from("#bubble", { scale: 0, opacity: 0, duration: 0.7, ease: "back.out(3)", transformOrigin: "10% 100%" }, 2)
    .from(".scribble", { opacity: 0, x: 20, duration: 0.8 }, 2.3)
    .from(".hero__left > *, .hero__foot .hero__actions > *", { y: 22, opacity: 0, duration: 0.9, stagger: 0.06 }, 1.6);
  document.documentElement.classList.remove("preload");
  gsap.delayedCall(2.1, () => typeBubble(m("bit")[0]));

  animateBot($(".bot--hero"), { big: true });
  animateMe($(".me--hero"));
  animateMe($(".me--mini"));
  animateBot($(".bot--mini"), { big: false });

  // Palavra que gira no topo
  setInterval(() => {
    if (document.hidden) return;
    const el = $("#rot .rot__word");
    const words = m("rot");
    rotIndex = (rotIndex + 1) % words.length;
    gsap.timeline()
      .to(el, { yPercent: -110, duration: 0.35, ease: "power3.in" })
      .add(() => (el.textContent = words[rotIndex]))
      .fromTo(el, { yPercent: 110 }, { yPercent: 0, duration: 0.5, ease: "back.out(2)" });
  }, 2400);

  // Bit afunda um pouco ao rolar
  gsap.to(".mega", { yPercent: 40, opacity: 0.15, scale: 0.92, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.to(".hero__stage", { y: 60, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

  // Faixas: aceleram com a rolagem
  gsap.fromTo(".tape--a", { xPercent: 4 }, { xPercent: -4, ease: "none", scrollTrigger: { trigger: ".tapes", start: "top bottom", end: "bottom top", scrub: true } });
  gsap.fromTo(".tape--b", { xPercent: -4 }, { xPercent: 4, ease: "none", scrollTrigger: { trigger: ".tapes", start: "top bottom", end: "bottom top", scrub: true } });

  // Textos
  $$(".reveal").forEach((el) => gsap.from(el, { y: 34, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 88%" } }));

  // Polaroid cai na mesa
  gsap.from("#portrait", { y: -120, rotate: -22, opacity: 0, duration: 1.4, ease: "elastic.out(1, 0.7)", scrollTrigger: { trigger: "#portrait", start: "top 85%" } });

  // Mockups: animações internas
  const mockups = (trigger, opts = {}) => {
    const st = { trigger, start: "left 70%", ...opts };
    gsap.from(trigger.querySelectorAll("#term p"), { opacity: 0, x: -8, duration: 0.25, stagger: 0.12, scrollTrigger: st });
    gsap.from(trigger.querySelectorAll(".bar i"), { scaleX: 0, duration: 1.2, ease: "expo.out", stagger: 0.2, scrollTrigger: st });
    gsap.from(trigger.querySelectorAll(".route"), { strokeDashoffset: 400, duration: 1.6, ease: "power2.inOut", scrollTrigger: st });
    gsap.from(trigger.querySelectorAll(".api__res, .api__req, .msg"), { y: 14, opacity: 0, duration: 0.6, stagger: 0.15, ease: "power3.out", scrollTrigger: st });
  };

  const mm = gsap.matchMedia();
  // Desktop: projetos em rolagem horizontal
  mm.add("(min-width: 1000px)", () => {
    const track = $("#track");
    const dist = () => track.scrollWidth - window.innerWidth;
    const tween = gsap.to(track, {
      x: () => -dist(),
      ease: "none",
      scrollTrigger: {
        trigger: "#hscroll", pin: true, scrub: 1, start: "top top", end: () => `+=${dist()}`, invalidateOnRefresh: true,
        onUpdate: (self) => gsap.set("#hbar", { scaleX: self.progress }),
      },
    });
    $$(".panel").forEach((panel, i) => {
      gsap.from(panel.querySelector(".panel__stage > *"), { rotate: i % 2 ? 10 : -10, y: 40, scale: 0.9, duration: 1, ease: "expo.out",
        scrollTrigger: { trigger: panel, containerAnimation: tween, start: "left 85%" } });
      mockups(panel, { containerAnimation: tween });
    });
  });
  // Celular/tablet: empilhado
  mm.add("(max-width: 999px)", () => {
    $$(".panel").forEach((panel) => {
      gsap.from(panel, { y: 60, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: panel, start: "top 85%" } });
      mockups(panel, { start: "top 70%" });
    });
  });

  // Teclado: digita sozinho quando aparece
  gsap.from(".kb", { y: 60, rotateX: 18, transformPerspective: 1200, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: ".kb", start: "top 85%" } });
  ScrollTrigger.create({
    trigger: ".kb", start: "top 70%", once: true,
    onEnter: () => {
      const keys = gsap.utils.shuffle($$(".key"));
      keys.forEach((k, i) => {
        gsap.delayedCall(0.3 + i * 0.07, () => { k.classList.add("is-down"); gsap.delayedCall(0.14, () => k.classList.remove("is-down")); });
      });
    },
  });

  // Adesivos caem e grudam
  gsap.from(".sticker", {
    y: -140, opacity: 0, rotation: () => gsap.utils.random(-40, 40), scale: 1.3,
    duration: 1.1, ease: "elastic.out(1, 0.65)", stagger: 0.1, clearProps: "transform",
    scrollTrigger: { trigger: "#stickers", start: "top 82%" },
  });

  // Contato: Bit aparece pela borda
  gsap.from(".contact__card", { y: 80, scale: 0.96, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: ".contact", start: "top 80%" } });
  gsap.from(".peek", { yPercent: 70, duration: 1.2, ease: "back.out(1.6)", scrollTrigger: { trigger: ".contact__card", start: "top 55%" } });
  gsap.from(".contact__title", { yPercent: 50, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: ".contact", start: "top 70%" } });

  // Botões com leve atração do mouse
  if (finePointer) {
    $$(".btn, .icon, .nav__cta").forEach((el) => {
      const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * 0.22);
        yTo((e.clientY - r.top - r.height / 2) * 0.3);
      });
      el.addEventListener("pointerleave", () => { xTo(0); yTo(0); });
    });
  }
} else {
  document.documentElement.classList.remove("preload");
  const io = new IntersectionObserver((es) => es.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
  }), { threshold: 0.1 });
  $$(".reveal").forEach((el) => io.observe(el));
}
