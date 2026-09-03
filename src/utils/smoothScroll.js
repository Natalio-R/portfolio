// Smooth wheel scrolling con inercia (lerp) + scroll a top fluido.

const EASE = 0.1;

let targetY = 0;
let currentY = 0;
let rafId = null;
let running = false;

const reduceMotion = () =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const maxScroll = () =>
  document.documentElement.scrollHeight - window.innerHeight;

const clamp = (v) => Math.max(0, Math.min(v, maxScroll()));

const loop = () => {
  currentY += (targetY - currentY) * EASE;

  if (Math.abs(targetY - currentY) < 0.5) {
    currentY = targetY;
    window.scrollTo(0, currentY);
    running = false;
    rafId = null;
    return;
  }

  window.scrollTo(0, currentY);
  rafId = requestAnimationFrame(loop);
};

const start = () => {
  if (running) return;
  running = true;
  currentY = window.scrollY;
  rafId = requestAnimationFrame(loop);
};

const onWheel = (e) => {
  if (e.ctrlKey) return; // no interferir con el zoom

  let delta = e.deltaY;
  if (e.deltaMode === 1) delta *= 16;
  else if (e.deltaMode === 2) delta *= window.innerHeight;

  e.preventDefault();
  targetY = clamp((running ? targetY : window.scrollY) + delta);
  start();
};

const onScroll = () => {
  if (!running) {
    targetY = currentY = window.scrollY;
  }
};

export const initSmoothScroll = () => {
  if (typeof window === "undefined" || reduceMotion()) {
    return () => {};
  }

  targetY = currentY = window.scrollY;
  window.addEventListener("wheel", onWheel, { passive: false });
  window.addEventListener("scroll", onScroll, { passive: true });

  return () => {
    window.removeEventListener("wheel", onWheel);
    window.removeEventListener("scroll", onScroll);
    if (rafId) cancelAnimationFrame(rafId);
    running = false;
  };
};

export const scrollToTop = () => {
  if (typeof window === "undefined") return;

  if (reduceMotion()) {
    window.scrollTo(0, 0);
    return;
  }

  targetY = 0;
  start();
};
