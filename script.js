// script.js

// Smooth scrolling for navigation links
document.querySelectorAll('.navbar a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// Active navigation link on scroll
window.addEventListener("scroll", () => {
  const sections = document.querySelectorAll("section[id]");
  const scrollY = window.pageYOffset;

  sections.forEach((section) => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 120; // offset for header
    const sectionId = section.getAttribute("id");
    const navLink = document.querySelector(`.navbar a[href="#${sectionId}"]`);

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLink?.classList.add("active");
    } else {
      navLink?.classList.remove("active");
    }
  });
});

// Contact form handling with feedback
const form = document.getElementById("contactForm");
const feedback = document.querySelector(".form-feedback");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    feedback.textContent = "Thank you! Your message has been sent (demo).";
    feedback.style.color = "#10b981";
    form.reset();
    setTimeout(() => {
      feedback.textContent = "";
    }, 4000);
  });
}

// Skill bars animation on scroll
const skillSection = document.getElementById("skills");
const progressBars = document.querySelectorAll(".progress");

function showProgress() {
  progressBars.forEach((bar) => {
    const width = bar.style.width; // already set inline in HTML
    bar.style.width = "0"; // reset to 0 then animate
    setTimeout(() => {
      bar.style.width = width;
    }, 100);
  });
}

function onScrollSkill() {
  if (!skillSection) return;
  const sectionPos = skillSection.getBoundingClientRect().top;
  const screenPos = window.innerHeight / 1.3;

  if (sectionPos < screenPos) {
    showProgress();
    window.removeEventListener("scroll", onScrollSkill);
  }
}

window.addEventListener("scroll", onScrollSkill);
// Trigger once in case already visible
onScrollSkill();

// Optional: Add a subtle parallax effect to hero (just for fun)
window.addEventListener("mousemove", (e) => {
  const hero = document.querySelector(".hero");
  if (!hero) return;
  const speed = 0.02;
  const x = (window.innerWidth - e.pageX * speed) / 100;
  const y = (window.innerHeight - e.pageY * speed) / 100;
  hero.style.backgroundPosition = `${x}px ${y}px`;
});

// Add fade-in delays for cards (already in CSS)
console.log("Portfolio ready!");
