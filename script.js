// Apparition au défilement + ombre de l'en-tête.
const reveals = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
  );

  reveals.forEach((element) => observer.observe(element));

  // Filet de sécurité : sur un téléphone lent, un onglet en arrière-plan ou un
  // navigateur qui rate l'observation, le contenu doit rester visible.
  const revealAll = () => reveals.forEach((element) => element.classList.add("in"));
  window.addEventListener("load", () => setTimeout(revealAll, 1200));
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) setTimeout(revealAll, 400);
  });
} else {
  reveals.forEach((element) => element.classList.add("in"));
}

const header = document.querySelector(".site-header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();


// --- Chiffres animés au défilement ------------------------------------------
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const counters = document.querySelectorAll("[data-count]");
if (counters.length && !reduceMotion && "IntersectionObserver" in window) {
  const animate = (element) => {
    const target = Number(element.dataset.count);
    const suffix = element.dataset.suffix ?? "";
    const duration = 1200;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = Math.round(target * eased) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
      else element.textContent = target + suffix;
    };
    requestAnimationFrame(tick);
  };
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) { animate(entry.target); observer.unobserve(entry.target); }
    }
  }, { threshold: 0.6 });
  counters.forEach((counter) => observer.observe(counter));
}

// --- Parcours : la capture suit l'étape visible ------------------------------
const steps = document.querySelectorAll("[data-step]");
const images = document.querySelectorAll(".story-img");
if (steps.length && images.length && "IntersectionObserver" in window) {
  const show = (index) => {
    images.forEach((img) => img.classList.toggle("is-active", img.dataset.i === String(index)));
    steps.forEach((step) => step.classList.toggle("is-active", step.dataset.step === String(index)));
  };
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) show(entry.target.dataset.step);
    }
  }, { rootMargin: "-45% 0px -45% 0px", threshold: 0 });
  steps.forEach((step) => observer.observe(step));
  show(0);
}
