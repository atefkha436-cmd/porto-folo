// Theme toggle with local storage
(function () {
  const prefersDark = window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;

  const storedTheme = localStorage.getItem("theme");
  const initialTheme = storedTheme || (prefersDark ? "dark" : "light");

  document.body.setAttribute("data-theme", initialTheme);

  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = document.body.getAttribute("data-theme") || "light";
      const next = current === "light" ? "dark" : "light";
      document.body.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
    });
  }
})();

// Mobile navigation
(function () {
  const burger = document.getElementById("burger");
  const navLinks = document.getElementById("navLinks");

  if (!burger || !navLinks) return;

  function closeMenu() {
    burger.classList.remove("open");
    navLinks.classList.remove("open");
  }

  burger.addEventListener("click", () => {
    burger.classList.toggle("open");
    navLinks.classList.toggle("open");
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target.tagName === "A") {
      closeMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      navLinks.classList.remove("open");
      burger.classList.remove("open");
    }
  });
})();

// Smooth scroll with active link highlighting
(function () {
  const navLinks = document.querySelectorAll(".nav-links a[href^='#']");
  const sections = Array.from(navLinks)
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const offset = () => {
    const nav = document.querySelector(".navbar");
    return nav ? nav.offsetHeight + 16 : 80;
  };

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (!targetId || !targetId.startsWith("#")) return;
      const section = document.querySelector(targetId);
      if (!section) return;

      event.preventDefault();

      const top = section.getBoundingClientRect().top + window.scrollY - offset();
      window.scrollTo({ top, behavior: "smooth" });
    });
  });

  const onScroll = () => {
    const scrollPos = window.scrollY + offset() + 8;

    let currentId = "";
    for (const section of sections) {
      if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
        currentId = "#" + section.id;
        break;
      }
    }

    navLinks.forEach((link) => {
      if (link.getAttribute("href") === currentId) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  };

  window.addEventListener("scroll", onScroll);
  window.addEventListener("load", onScroll);
})();

// Contact form handler (front-end only)
(function () {
  const form = document.getElementById("contactForm");
  const statusEl = document.getElementById("formStatus");

  if (!form || !statusEl) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const name = (formData.get("name") || "").toString().trim();
    const email = (formData.get("email") || "").toString().trim();
    const message = (formData.get("message") || "").toString().trim();

    if (!name || !email || !message) {
      statusEl.textContent = "Please fill in all fields.";
      statusEl.classList.remove("success");
      statusEl.classList.add("error");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      statusEl.textContent = "Please enter a valid email address.";
      statusEl.classList.remove("success");
      statusEl.classList.add("error");
      return;
    }

    // Simulated send
    statusEl.textContent = "Message sent successfully! I will get back to you soon.";
    statusEl.classList.remove("error");
    statusEl.classList.add("success");
    form.reset();
  });
})();

// Footer year
(function () {
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear().toString();
  }
})();

