import { animate, stagger } from "motion";
import { EASE } from "./ease";

// Selesai saat panel pembuka mulai tersingkap; motion.ts menunggu ini sebelum menjalankan reveal,
// supaya animasi hero tidak habis diputar di balik preloader.
let resolveDone!: () => void;
export const preloaderDone = new Promise<void>((resolve) => (resolveDone = resolve));

// Kunci yang sama dibaca skrip inline di Layout.astro untuk memutuskan preloader tampil atau tidak.
const SEEN_KEY = "ptd-intro-seen";
const MIN_MS = 1100;
const MAX_MS = 3000;

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

async function run() {
  const html = document.documentElement;
  const root = document.querySelector<HTMLElement>("[data-preloader]");
  if (!root || !html.classList.contains("has-preloader")) {
    root?.remove();
    resolveDone();
    return;
  }

  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    // Storage diblokir: preloader tetap jalan, hanya tidak diingat.
  }

  const bar = root.querySelector<HTMLElement>("[data-pl-bar]")!;
  const inner = root.querySelector<HTMLElement>("[data-pl-inner]")!;

  const pageLoaded =
    document.readyState === "complete" ? Promise.resolve() : new Promise((r) => addEventListener("load", r, { once: true }));
  const ready = Promise.race([Promise.all([pageLoaded, document.fonts.ready, wait(MIN_MS)]), wait(MAX_MS)]);

  animate(root.querySelectorAll("[data-pl-seg]"), { scaleY: [0, 1] }, { duration: 0.8, ease: EASE, delay: stagger(0.1) });
  const filling = animate(bar, { scaleX: [0, 0.85] }, { duration: MIN_MS / 1000, ease: [0.3, 0, 0.2, 1] });

  await ready;
  filling.stop();
  await animate(bar, { scaleX: 1 }, { duration: 0.3, ease: EASE });

  await animate(inner, { opacity: [1, 0], y: [0, -16] }, { duration: 0.4, ease: EASE });
  html.classList.remove("has-preloader");
  root.style.display = "block";
  const exit = animate(
    root,
    { clipPath: ["inset(0% 0% 0% 0%)", "inset(0% 0% 100% 0%)"] },
    { duration: 0.9, ease: [0.76, 0, 0.24, 1] },
  );
  setTimeout(resolveDone, 300);
  await exit;
  root.remove();
}

// Navigasi ClientRouter membawa markup preloader lagi; buang sebelum halaman baru tampil.
document.addEventListener("astro:before-swap", (e) => {
  e.newDocument.querySelector("[data-preloader]")?.remove();
  e.newDocument.documentElement.classList.remove("has-preloader");
});

run();
