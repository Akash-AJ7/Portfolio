// ========= MODALS =========
function openModal(id) {
  const modal = document.getElementById(id);
  const content = modal.querySelector(".modal-content");

  // reset modal animation
  content.classList.remove("fade-in");
  void content.offsetWidth; // reflow
  content.classList.add("fade-in");

  modal.style.display = "block";
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.style.display = "none";
}

// Close modal if clicked outside
window.addEventListener("click", (event) => {
  const modals = document.querySelectorAll(".modal");
  modals.forEach((modal) => {
    if (event.target === modal) modal.style.display = "none";
  });
});

// ========= SCROLL REVEAL =========
const REVEAL_SELECTORS = ".reveal, .reveal-left, .reveal-right, .reveal-zoom";
const GROUP_SELECTORS = [
  ".hero-content",
  ".projects-grid",
  ".certificates-grid",
  ".contact-links",
  ".section"
].join(",");

let ticking = false;

function revealOnScroll() {
  const elements = document.querySelectorAll(REVEAL_SELECTORS);
  const vh = window.innerHeight;
  const enterMargin = 100;

  elements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    const inView = rect.top < vh - enterMargin && rect.bottom > enterMargin;
    const fullyAbove = rect.bottom <= 0;
    const fullyBelow = rect.top >= vh;

    if (inView) {
      const group = el.closest(GROUP_SELECTORS) || document.body;
      const groupEls = group.querySelectorAll(REVEAL_SELECTORS);
      const order = Array.prototype.indexOf.call(groupEls, el);
      const delay = Math.min(order * 0.08, 0.6);
      if (!el.classList.contains("active")) {
        el.style.setProperty("--delay", `${delay}s`);
        void el.offsetWidth; // trigger reflow
        el.classList.add("active");
      }
    } else if (fullyAbove || fullyBelow) {
      el.classList.remove("active");
      el.style.removeProperty("--delay");
    }
  });
}

function onScroll() {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      revealOnScroll();
      ticking = false;
    });
    ticking = true;
  }
}

window.addEventListener("load", onScroll);
window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", onScroll);

// ========= HERO SECTION REPLAY =========
const homeLink = document.querySelector('a[href="#home"]');
if (homeLink) {
  homeLink.addEventListener("click", (e) => {
    e.preventDefault();
    const hero = document.querySelector("#home");
    const reveals = hero.querySelectorAll(REVEAL_SELECTORS);

    // Reset animations
    reveals.forEach((el) => {
      el.classList.remove("active");
      el.style.removeProperty("--delay");
    });

    hero.scrollIntoView({ behavior: "smooth" });

    setTimeout(() => {
      reveals.forEach((el, i) => {
        el.style.setProperty("--delay", `${i * 0.1}s`);
        void el.offsetWidth;
        el.classList.add("active");
      });
    }, 600);
  });
}

// ========= CONTACT FORM =========
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !message) {
      alert("Please fill in both name and message.");
      return;
    }

    const mailtoLink = `mailto:akashaj20047@gmail.com?subject=Contact from ${encodeURIComponent(
      name
    )}&body=${encodeURIComponent(message)}`;

    window.location.href = mailtoLink;
  });
}

// ========= HERO SLIDER =========
const slides = document.querySelectorAll(".slide-text");
slides.forEach((slide, index) => {
  slide.style.animationDelay = `${index * 2}s`;
});





document.addEventListener("DOMContentLoaded", () => {
  const el = document.getElementById("typewriter");

  // Phrases to cycle through (customize freely)
  const roles = [
    "Full Stack Developer",
    "UI Enthusiast",
    "☕ Java Programmer",
    "🗄 Database Management (MongoDB & SQL)"

  ];

  let roleIdx = 0;     // which phrase
  let charIdx = 0;     // which character inside phrase
  let typing = true;   // typing or deleting?

  const TYPE_SPEED = 80;    // ms per character while typing
  const DELETE_SPEED = 50;  // ms per character while deleting
  const HOLD_TIME = 1200;   // ms to hold when fully typed

  function tick() {
    const text = roles[roleIdx];

    if (typing) {
      // type forward
      el.textContent = text.slice(0, charIdx + 1);
      charIdx++;

      if (charIdx === text.length) {
        typing = false;               // switch to deleting
        return setTimeout(tick, HOLD_TIME);
      }
      return setTimeout(tick, TYPE_SPEED);
    } else {
      // delete backward (from right)
      el.textContent = text.slice(0, charIdx - 1);
      charIdx--;

      if (charIdx === 0) {
        typing = true;                // next phrase
        roleIdx = (roleIdx + 1) % roles.length;
        return setTimeout(tick, 300);
      }
      return setTimeout(tick, DELETE_SPEED);
    }
  }

  tick();
});



document.addEventListener("DOMContentLoaded", function () {
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");

    hamburger.addEventListener("click", () => {
      navMenu.classList.toggle("active");
    });
  });

