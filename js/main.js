/* Aprema – puslapio interaktyvumas */

// Mobilios navigacijos atidarymas / uždarymas
const navToggle = document.getElementById("nav-toggle");
const siteNav = document.getElementById("site-nav");

navToggle.addEventListener("click", () => {
  const open = siteNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Uždaryti meniu" : "Atidaryti meniu");
});

// Uždaryti meniu paspaudus nuorodą
siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// Elementų atsiradimas slenkant (tik kai naudotojas neprašo mažiau judesio)
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduceMotion && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
} else {
  // Be animacijos: viskas matoma iš karto
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
}

// Einamieji metai poraštėje
document.getElementById("metai").textContent = new Date().getFullYear();
