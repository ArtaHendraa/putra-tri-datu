import { animate, inView, scroll, stagger } from "motion";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { EASE, reduceMotion } from "./ease";
import { preloaderDone } from "./preloader";

// Semua observer & listener per halaman dikumpulkan di sini, lalu dibersihkan
// sebelum ClientRouter menukar halaman.
let cleanups: Array<() => void> = [];
let lenis: Lenis | null = null;

function splitWords(el: HTMLElement) {
  const frag = document.createDocumentFragment();
  const words: HTMLElement[] = [];

  const pushWord = (text: string, tag?: string) => {
    const outer = document.createElement("span");
    const inner = document.createElement("span");
    outer.className = "w";
    inner.className = "wi";
    if (tag) {
      const wrap = document.createElement(tag);
      wrap.textContent = text;
      inner.append(wrap);
    } else {
      inner.textContent = text;
    }
    outer.append(inner);
    frag.append(outer, " ");
    words.push(inner);
  };

  el.childNodes.forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      node.textContent?.split(/\s+/).filter(Boolean).forEach((w) => pushWord(w));
    } else if (node instanceof HTMLBRElement) {
      frag.append(document.createElement("br"));
    } else if (node instanceof HTMLElement) {
      const tag = node.tagName.toLowerCase();
      node.textContent?.split(/\s+/).filter(Boolean).forEach((w) => pushWord(w, tag));
    }
  });

  el.setAttribute("aria-label", el.textContent?.replace(/\s+/g, " ").trim() ?? "");
  el.replaceChildren(frag);
  el.classList.add("is-split");
  return words;
}

function initHeader() {
  const header = document.querySelector<HTMLElement>("[data-header]");
  if (!header) return;

  let last = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 24);
    header.classList.toggle("is-hidden", y > last && y > 240 && !header.classList.contains("menu-open"));
    last = y;
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  cleanups.push(() => window.removeEventListener("scroll", onScroll));

  const btn = header.querySelector<HTMLButtonElement>("[data-menu-btn]");
  const menu = header.querySelector<HTMLElement>("[data-menu]");
  if (!btn || !menu) return;
  const lines = menu.querySelectorAll<HTMLElement>(".mm-line > *");

  btn.addEventListener("click", () => {
    const open = btn.getAttribute("aria-expanded") !== "true";
    btn.setAttribute("aria-expanded", String(open));
    btn.textContent = open ? "Tutup" : "Menu";
    header.classList.toggle("menu-open", open);
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) lenis?.stop();
    else lenis?.start();

    if (open) {
      menu.hidden = false;
      if (reduceMotion()) return;
      animate(menu, { clipPath: ["inset(0% 0% 100% 0%)", "inset(0% 0% 0% 0%)"] }, { duration: 0.7, ease: EASE });
      animate(lines, { y: ["110%", "0%"] }, { duration: 0.8, ease: EASE, delay: stagger(0.05, { startDelay: 0.15 }) });
    } else if (reduceMotion()) {
      menu.hidden = true;
    } else {
      animate(menu, { clipPath: "inset(0% 0% 100% 0%)" }, { duration: 0.5, ease: EASE }).then(() => {
        menu.hidden = true;
      });
    }
  });
  cleanups.push(() => (document.documentElement.style.overflow = ""));
}

function initSmoothScroll() {
  lenis = new Lenis({ autoRaf: true, anchors: true });
  cleanups.push(() => {
    lenis?.destroy();
    lenis = null;
  });
}

function initToTop() {
  document.querySelectorAll<HTMLButtonElement>("[data-to-top]").forEach((btn) =>
    btn.addEventListener("click", () =>
      lenis ? lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: reduceMotion() ? "auto" : "smooth" }),
    ),
  );
}

function initClock() {
  const els = document.querySelectorAll<HTMLElement>("[data-clock]");
  if (!els.length) return;
  const fmt = new Intl.DateTimeFormat("id-ID", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Makassar" });
  const tick = () => els.forEach((el) => (el.textContent = `${fmt.format(new Date())} WITA`));
  tick();
  const id = window.setInterval(tick, 15000);
  cleanups.push(() => clearInterval(id));
}

function initReveals() {
  document.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
    const words = splitWords(el);
    const startDelay = Number(el.dataset.delay ?? 0);
    cleanups.push(
      inView(
        el,
        () => {
          animate(words, { y: ["105%", "0%"] }, { duration: 1.1, ease: EASE, delay: stagger(0.045, { startDelay }) });
        },
        { amount: 0.3 },
      ),
    );
  });

  document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
    const delay = Number(el.dataset.delay ?? 0);
    cleanups.push(
      inView(
        el,
        () => {
          animate(el, { opacity: [0, 1], y: [28, 0] }, { duration: 1, ease: EASE, delay });
        },
        { amount: 0.2 },
      ),
    );
  });

  document.querySelectorAll<HTMLElement>("[data-stagger]").forEach((el) => {
    const items = Array.from(el.children) as HTMLElement[];
    cleanups.push(
      inView(
        el,
        () => {
          animate(items, { opacity: [0, 1], y: [28, 0] }, { duration: 0.9, ease: EASE, delay: stagger(0.08) });
        },
        { amount: 0.15 },
      ),
    );
  });

  document.querySelectorAll<HTMLElement>("[data-reveal-img]").forEach((frame) => {
    const zoom = frame.querySelector<HTMLElement>(".img-zoom");
    // Observe figure induk: Chrome ikut menghitung clip-path frame, jadi frame sendiri tak pernah "terlihat".
    cleanups.push(
      inView(
        frame.parentElement ?? frame,
        () => {
          animate(frame, { clipPath: ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"] }, { duration: 1.2, ease: EASE });
          if (zoom) animate(zoom, { scale: [1.25, 1] }, { duration: 1.6, ease: EASE });
        },
        { amount: 0.15 },
      ),
    );
  });

  document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
    const target = el.parentElement ?? el;
    cleanups.push(
      scroll(animate(el, { y: ["-6%", "6%"] }, { ease: "linear" }), { target, offset: ["start end", "end start"] }),
    );
  });

  document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
    const to = Number(el.dataset.count);
    el.textContent = "0";
    cleanups.push(
      inView(
        el,
        () => {
          animate(0, to, {
            duration: 1.8,
            ease: EASE,
            onUpdate: (v) => (el.textContent = Math.round(v).toLocaleString("id-ID")),
          });
        },
        { amount: 0.6 },
      ),
    );
  });

  document.querySelectorAll<HTMLElement>("[data-culm]").forEach((el) => {
    cleanups.push(
      inView(
        el,
        () => {
          animate(el, { scaleX: [0, 1] }, { duration: 1.6, ease: EASE });
        },
        { amount: 0.5 },
      ),
    );
  });

  document.querySelectorAll<HTMLElement>("[data-rise]").forEach((el) => {
    cleanups.push(
      inView(
        el,
        () => {
          animate(el, { opacity: [0, 1], y: ["30%", "0%"] }, { duration: 1.8, ease: EASE });
        },
        { amount: 0.3 },
      ),
    );
  });

  document.querySelectorAll<HTMLElement>("[data-marquee]").forEach((track) => {
    const controls = animate(
      track,
      { x: ["0%", "-50%"] },
      { duration: Number(track.dataset.duration ?? 60), ease: "linear", repeat: Infinity },
    );
    track.addEventListener("mouseenter", () => (controls.speed = 0.25));
    track.addEventListener("mouseleave", () => (controls.speed = 1));
    cleanups.push(() => controls.stop());
  });
}

document.addEventListener("astro:page-load", () => {
  initHeader();
  initClock();
  initToTop();
  if (reduceMotion()) return;
  preloaderDone.then(() => {
    initSmoothScroll();
    initReveals();
  });
});

document.addEventListener("astro:before-swap", () => {
  cleanups.forEach((fn) => fn());
  cleanups = [];
});
