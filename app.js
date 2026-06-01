const root = document.documentElement;
const controller = document.querySelector(".hero-controller");

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

function updateScrollMotion() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const totalProgress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
  const heroProgress = clamp(window.scrollY / Math.max(window.innerHeight * 1.8, 1), 0, 1);

  root.style.setProperty("--progress", `${totalProgress * 100}%`);
  root.style.setProperty("--heroLift", `${heroProgress * -34}px`);
  root.style.setProperty("--padRotate", `${-8 + heroProgress * 36}deg`);
  root.style.setProperty("--padTilt", `${8 + heroProgress * 18}deg`);
  root.style.setProperty("--padScale", `${1 + heroProgress * 0.16}`);
  root.style.setProperty("--padShift", `${heroProgress * -42}px`);
}

function revealCards() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    },
    { threshold: 0.22 },
  );

  document.querySelectorAll(".reveal").forEach((card) => observer.observe(card));
}

function wireCategories() {
  const chips = document.querySelectorAll(".chip");
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((item) => item.classList.remove("active"));
      chip.classList.add("active");
    });
  });
}

function addLoadedState() {
  if (!controller) return;
  if (controller.complete) {
    controller.classList.add("loaded");
    return;
  }
  controller.addEventListener("load", () => controller.classList.add("loaded"), { once: true });
}

window.addEventListener("scroll", updateScrollMotion, { passive: true });

updateScrollMotion();
revealCards();
wireCategories();
addLoadedState();
