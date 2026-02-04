// ATR Innovations - Interactive JavaScript

// ========================================
// Mobile Menu Toggle
// ========================================
const mobileMenuToggle = document.getElementById("mobileMenuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");

mobileMenuToggle.addEventListener("click", () => {
  mobileMenuToggle.classList.toggle("active");
  navMenu.classList.toggle("active");
});

// Close mobile menu when clicking on a link
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenuToggle.classList.remove("active");
    navMenu.classList.remove("active");
  });
});

// Close mobile menu when clicking outside
document.addEventListener("click", (e) => {
  if (!mobileMenuToggle.contains(e.target) && !navMenu.contains(e.target)) {
    mobileMenuToggle.classList.remove("active");
    navMenu.classList.remove("active");
  }
});

// ========================================
// Navbar Scroll Effect
// ========================================
const navbar = document.getElementById("navbar");
let lastScroll = 0;

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  lastScroll = currentScroll;
});

// ========================================
// Smooth Scrolling for Navigation Links
// ========================================
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = link.getAttribute("href");
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      const offsetTop = targetSection.offsetTop - 70; // Account for fixed navbar
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  });
});

// ========================================
// Active Navigation Link Highlighting
// ========================================
const sections = document.querySelectorAll("section[id]");

function highlightNavigation() {
  const scrollPosition = window.pageYOffset + 100;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute("id");

    if (
      scrollPosition >= sectionTop &&
      scrollPosition < sectionTop + sectionHeight
    ) {
      navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${sectionId}`) {
          link.classList.add("active");
        }
      });
    }
  });
}

window.addEventListener("scroll", highlightNavigation);

// ========================================
// Contact Form Handling
// ========================================
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const formData = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    message: document.getElementById("message").value,
  };

  // Display success message
  alert(
    `Thank you, ${formData.name}! Your message has been received. We'll get back to you soon at ${formData.email}.`
  );

  // Log form data (in production, send to server)
  console.log("Form Submitted:", formData);

  // Reset form
  contactForm.reset();

  // In production, you would send this to your backend:
  // fetch('/api/contact', {
  //     method: 'POST',
  //     headers: { 'Content-Type': 'application/json' },
  //     body: JSON.stringify(formData)
  // })
});

// ========================================
// Scroll Animations (Intersection Observer)
// ========================================
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe all service cards, team cards, and other animated elements
const animatedElements = document.querySelectorAll(
  ".service-card, .advisor-card, .about-content, .contact-wrapper"
);

animatedElements.forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(30px)";
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  observer.observe(el);
});

// ========================================
// Dynamic Year in Footer
// ========================================
const yearElement = document.getElementById("currentYear");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// ========================================
// CTA Button Click Handler
// ========================================
const ctaButton = document.querySelector(".cta-button");

if (ctaButton) {
  ctaButton.addEventListener("click", () => {
    // Scroll to contact section
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      const offsetTop = contactSection.offsetTop - 70;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  });
}

// ========================================
// Add ripple effect to buttons
// ========================================
function createRipple(event) {
  const button = event.currentTarget;
  const circle = document.createElement("span");
  const diameter = Math.max(button.clientWidth, button.clientHeight);
  const radius = diameter / 2;

  circle.style.width = circle.style.height = `${diameter}px`;
  circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
  circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
  circle.classList.add("ripple");

  const ripple = button.getElementsByClassName("ripple")[0];

  if (ripple) {
    ripple.remove();
  }

  button.appendChild(circle);
}

const buttons = document.querySelectorAll(".cta-button, .submit-button");
buttons.forEach((button) => {
  button.addEventListener("click", createRipple);
});

// Add ripple styles dynamically
const style = document.createElement("style");
style.textContent = `
    .cta-button, .submit-button {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        transform: scale(0);
        animation: rippleEffect 0.6s linear;
        background-color: rgba(255, 255, 255, 0.5);
    }
    
    @keyframes rippleEffect {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ========================================
// Parallax Effect for Hero Section
// ========================================
const heroSection = document.querySelector(".hero");
const heroImage = document.querySelector(".hero-image img");

if (heroImage) {
  window.addEventListener("scroll", () => {
    const scrollPosition = window.pageYOffset;
    const heroHeight = heroSection.offsetHeight;

    if (scrollPosition < heroHeight) {
      heroImage.style.transform = `translateY(${scrollPosition * 0.3}px)`;
    }
  });
}

// ========================================
// Lazy Loading for Images
// ========================================
if ("loading" in HTMLImageElement.prototype) {
  const images = document.querySelectorAll("img");
  images.forEach((img) => {
    img.loading = "lazy";
  });
} else {
  // Fallback for browsers that don't support lazy loading
  const script = document.createElement("script");
  script.src =
    "https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js";
  document.body.appendChild(script);
}

// ========================================
// Performance: Debounce scroll events
// ========================================
function debounce(func, wait = 10, immediate = true) {
  let timeout;
  return function () {
    const context = this,
      args = arguments;
    const later = function () {
      timeout = null;
      if (!immediate) func.apply(context, args);
    };
    const callNow = immediate && !timeout;
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
    if (callNow) func.apply(context, args);
  };
}

// Apply debounce to scroll-heavy functions
window.addEventListener("scroll", debounce(highlightNavigation, 10));

// ========================================
// Console Message
// ========================================
console.log(
  "%c ATR Innovations ",
  "background: linear-gradient(135deg, #10b981 0%, #3b82f6 100%); color: white; font-size: 20px; padding: 10px; border-radius: 5px;"
);
console.log(
  "%c Innovation Through Technology ",
  "color: #10b981; font-size: 14px;"
);
console.log("Website loaded successfully! ✨");

// ========================================
// Initialize on DOM Content Loaded
// ========================================
document.addEventListener("DOMContentLoaded", () => {
  console.log("ATR Innovations website initialized.");

  // Add loaded class to body for CSS animations
  document.body.classList.add("loaded");

  // Check if all critical elements exist
  const criticalElements = [navbar, navMenu, mobileMenuToggle, contactForm];
  const allElementsExist = criticalElements.every((el) => el !== null);

  if (allElementsExist) {
    console.log("All critical elements loaded successfully.");
  } else {
    console.warn("Some elements are missing. Please check the HTML structure.");
  }
});
