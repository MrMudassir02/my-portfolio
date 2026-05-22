export default function initScrollReveal() {
  if (typeof window === "undefined") return;

  const faders = document.querySelectorAll(".fade-in");

  if (!("IntersectionObserver" in window)) {
    faders.forEach((el) => el.classList.add("show"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  faders.forEach((el) => observer.observe(el));
}