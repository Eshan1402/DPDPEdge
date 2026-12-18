const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

// Mobile menu: burger morphs to X, overlay links stagger in
const burger = $("#burger"), menu = $("#menu");
const setMenu = open => {
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  document.body.style.overflow = open ? "hidden" : "";
  if (open) { menu.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.add("is-open"))); }
  else { menu.classList.remove("is-open"); setTimeout(() => { if (!menu.classList.contains("is-open")) menu.hidden = true; }, 500); }
};
burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
$$("a", menu).forEach(a => a.addEventListener("click", () => setMenu(false)));
addEventListener("keydown", e => { if (e.key === "Escape" && !menu.hidden) setMenu(false); });

// Nav highlight: slides to the section being read, previews the hovered link
const navLinks = $$(".nav__links a"), indicator = $(".nav__indicator");
let activeLink = null;
const moveIndicator = a => {
  indicator.classList.toggle("is-on", !!a);
  if (!a) return;
  indicator.style.setProperty("--x", `${a.offsetLeft}px`);
  indicator.style.setProperty("--w", `${a.offsetWidth}px`);
};
const setActive = a => {
  activeLink = a;
  navLinks.forEach(l => l.setAttribute("aria-current", l === a));
  moveIndicator(a);
};
navLinks.forEach(a => a.addEventListener("pointerenter", () => moveIndicator(a)));
$(".nav__links").addEventListener("pointerleave", () => moveIndicator(activeLink));
new ResizeObserver(() => moveIndicator(activeLink)).observe($(".nav__links"));
// a thin band at ~45% of the viewport decides which section is "current"
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    const link = navLinks.find(l => l.hash === `#${e.target.id}`);
    if (e.isIntersecting) setActive(link);
    else if (link === activeLink) setActive(null);
  });
}, { rootMargin: "-45% 0px -54% 0px" });
navLinks.forEach(l => spy.observe($(l.hash)));

// Split text into word spans, keeping inline elements (like the image pill) intact
const splitWords = (el, cls, onWord) => {
  let i = 0;
  const walk = node => [...node.childNodes].forEach(n => {
    if (n.nodeType !== 3) return walk(n);
    const frag = document.createDocumentFragment();
    n.textContent.split(/(\s+)/).forEach(part => {
      if (!part.trim()) return frag.append(part);
      const s = document.createElement("span");
      s.className = cls; s.textContent = part; onWord?.(s, i++);
      frag.append(s);
    });
    n.replaceWith(frag);
  });
  walk(el);
};

if (!reduceMotion) {
  $$("[data-split]").forEach(h => {
    splitWords(h, "w", (s, i) => s.style.setProperty("--i", i));
    $$(".inline-img", h).forEach(p => { p.classList.add("w"); p.style.setProperty("--i", 3); });
  });
}

// Scroll reveal with per-group stagger
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); revealObs.unobserve(e.target); } });
}, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
$$(".reveal").forEach(el => {
  el.style.setProperty("--i", $$(":scope > .reveal", el.parentElement).indexOf(el));
  revealObs.observe(el);
});

// Count-up stats
const countObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, end = +el.dataset.count;
    countObs.unobserve(el);
    if (reduceMotion) { el.textContent = end; return; }
    const t0 = performance.now(), dur = 1600;
    const tick = t => {
      const p = Math.min((t - t0) / dur, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 4)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}, { threshold: 0.6 });
$$("[data-count]").forEach(el => countObs.observe(el));

// Countdown to full DPDP compliance (13 May 2027, IST)
const deadline = new Date("2027-05-13T00:00:00+05:30").getTime();
const pad = (n, l = 2) => String(n).padStart(l, "0");
const cd = { d: $("#cdDays"), h: $("#cdHours"), m: $("#cdMins"), s: $("#cdSecs") };
const renderCountdown = () => {
  const diff = Math.max(0, deadline - Date.now()) / 1000;
  cd.d.textContent = pad(Math.floor(diff / 86400), 3);
  cd.h.textContent = pad(Math.floor(diff / 3600) % 24);
  cd.m.textContent = pad(Math.floor(diff / 60) % 60);
  cd.s.textContent = pad(Math.floor(diff) % 60);
};
renderCountdown();
setInterval(renderCountdown, 1000);

// Readiness quiz
const VERDICTS = [
  [0, "Start ticking to see your score."],
  [1, "Early days. Most of the Act is still ahead of you."],
  [4, "A foundation, with real gaps that carry penalties."],
  [7, "Close. A quick review will catch what's left."],
  [8, "Strong. Time for an independent check to prove it."],
];
const boxes = $$("#readiness input[type=checkbox]");
const CIRC = 2 * Math.PI * 52;
boxes.forEach(b => b.addEventListener("change", () => {
  const n = boxes.filter(x => x.checked).length;
  $("#scoreNum").textContent = n;
  $("#scoreArc").style.strokeDashoffset = CIRC * (1 - n / boxes.length);
  $("#scoreVerdict").textContent = VERDICTS.filter(([min]) => n >= min).pop()[1];
}));

// Horizontal accordion: hover or focus opens a slice, click/Enter for touch and keyboard
const slices = $$(".slice");
const openSlice = s => slices.forEach(x => x.classList.toggle("is-open", x === s));
slices.forEach(s => {
  s.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") openSlice(s); });
  s.addEventListener("click", () => openSlice(s));
  s.addEventListener("focus", () => openSlice(s));
});

// Contact form: validate, then hand off to the visitor's email app.
// shortcut: no backend, uses mailto; swap for Formspree or your CRM endpoint when one exists.
const form = $("#contactForm");
form.addEventListener("submit", e => {
  e.preventDefault();
  let ok = true;
  $$("input[required]", form).forEach(inp => {
    const valid = inp.value.trim() && inp.checkValidity();
    inp.closest(".field").classList.toggle("is-invalid", !valid);
    if (!valid && ok) { inp.focus(); ok = false; }
  });
  if (!ok) return;
  const f = Object.fromEntries(new FormData(form));
  const body = `Name: ${f.name}\nEmail: ${f.email}\nCompany: ${f.company}\nSize: ${f.size}\nConsent to Privacy Notice v1.0: given ${new Date().toISOString()}\n\n${f.message}`;
  location.href = `mailto:hello@dpdpedge.com?subject=${encodeURIComponent("Free DPDP assessment: " + f.company)}&body=${encodeURIComponent(body)}`;
  $("#formOk").hidden = false;
});
$$("input[required]", form).forEach(inp => inp.addEventListener("input", () => inp.closest(".field").classList.remove("is-invalid")));

// GSAP scroll choreography
const steps = $$(".step"), stepList = $("#steps");
if (window.gsap && window.ScrollTrigger && !reduceMotion) {
  gsap.registerPlugin(ScrollTrigger);

  // Nav tucks away while scrolling down, returns on any upward scroll
  const nav = $("#nav");
  ScrollTrigger.create({
    start: 0, end: "max",
    onUpdate: st => nav.classList.toggle("is-hidden", st.direction === 1 && st.scroll() > innerHeight * .6 && menu.hidden),
  });

  // Hero image drifts larger and darker as you leave the hero
  gsap.to(".hero__bg img", { scale: 1.18, opacity: .35, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

  // Manifesto words scrub from dim to full as it scrolls through
  const scrub = $("#scrub");
  splitWords(scrub, "sw");
  gsap.to($$(".sw", scrub), { opacity: 1, stagger: .1, ease: "none", scrollTrigger: { trigger: scrub, start: "top 80%", end: "bottom 45%", scrub: true } });

  // Bento image grows in, then darkens on the way out
  $$("[data-scale]").forEach(img => {
    gsap.fromTo(img, { scale: .8 }, { scale: 1, ease: "none", scrollTrigger: { trigger: img, start: "top bottom", end: "center center", scrub: true } });
    gsap.to(img, { opacity: .2, ease: "none", scrollTrigger: { trigger: img, start: "center 30%", end: "bottom top", scrub: true } });
  });

  // Process: pin the heading on desktop while steps scroll past
  gsap.matchMedia().add("(min-width: 961px)", () => {
    ScrollTrigger.create({ trigger: ".process", start: "top 130px", end: () => `bottom ${130 + $(".process__head").offsetHeight}px`, pin: ".process__head", pinSpacing: false });
  });

  // Timeline line fills with scroll; steps light up as they pass the middle
  ScrollTrigger.create({
    trigger: stepList, start: "top 55%", end: "bottom 55%", scrub: true,
    onUpdate: st => stepList.style.setProperty("--progress", st.progress),
  });
  steps.forEach(s => ScrollTrigger.create({ trigger: s, start: "top 60%", end: "max", toggleClass: "is-on" }));
} else {
  steps.forEach(s => s.classList.add("is-on"));
  stepList.style.setProperty("--progress", 1);
}
