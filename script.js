// Navigation menu for small screens
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Animated role text
const roleElement = document.getElementById("typedRole");
const roles = [
  "Full-Stack Developer",
  "Digital Marketer",
  "E-commerce Specialist",
  "Creative Professional"
];

let roleIndex = 0;
let charIndex = roles[0].length;
let deleting = true;

function typeRole() {
  const currentRole = roles[roleIndex];

  if (deleting) {
    charIndex--;
    roleElement.textContent = currentRole.substring(0, charIndex);
    if (charIndex <= 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeRole, 350);
      return;
    }
    setTimeout(typeRole, 42);
  } else {
    const nextRole = roles[roleIndex];
    charIndex++;
    roleElement.textContent = nextRole.substring(0, charIndex);
    if (charIndex >= nextRole.length) {
      deleting = true;
      setTimeout(typeRole, 1500);
      return;
    }
    setTimeout(typeRole, 75);
  }
}
setTimeout(typeRole, 1500);

// Reveal sections as they enter the viewport
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

// Reading progress bar
const progressBar = document.getElementById("scrollProgress");
function updateProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progressBar.style.width = `${progress}%`;
}
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

// Dynamic footer year
document.getElementById("year").textContent = new Date().getFullYear();
