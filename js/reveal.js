/** Fade elements in as they scroll into view. */
function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    // threshold 0 so very tall elements still reveal as soon as they enter view
    { threshold: 0, rootMargin: "0px 0px -10% 0px" }
  );
  document.querySelectorAll(".reveal").forEach((node) => observer.observe(node));
}

/** Highlight the nav link for the section currently in view. */
function initActiveNav() {
  const links = document.querySelectorAll('.nav__link[href^="#"]');
  const sections = [...links].map((link) => document.querySelector(link.getAttribute("href")));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) =>
          link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`)
        );
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  sections.forEach((section) => section && observer.observe(section));
}

export function initScrollEffects() {
  initReveal();
  initActiveNav();
}
