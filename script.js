/* =========================================================
   ANUSREE N. — PORTFOLIO SCRIPT
   Handles: mobile nav, active link highlighting, scroll
   reveals, animated skill bars, back-to-top, footer year.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.classList.toggle("active", isOpen);
    });

    // Close mobile menu after a link is tapped
    navMenu.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Active nav link on scroll ---------- */
  const sections = document.querySelectorAll("main section[id], .hero[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const setActiveLink = (id) => {
    navLinks.forEach((link) => {
      link.classList.toggle("active-link", link.getAttribute("href") === `#${id}`);
    });
  };

  if ("IntersectionObserver" in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((section) => navObserver.observe(section));
  }

  /* ---------- Scroll reveal for cards & sections ---------- */
  const revealTargets = document.querySelectorAll(
    ".timeline-item, .skills-card, .exp-card, .project-card, .cert-card, .about-objective-card, .value-item, .contact-card, .resume-card"
  );
  revealTargets.forEach((el) => el.classList.add("reveal"));

  const skillFills = document.querySelectorAll(".skill-fill");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealTargets.forEach((el) => revealObserver.observe(el));

    /* ---------- Animate skill bars once visible ---------- */
    const skillObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("filled");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    skillFills.forEach((el) => skillObserver.observe(el));
  } else {
    // Fallback for older browsers: reveal everything immediately
    revealTargets.forEach((el) => el.classList.add("in-view"));
    skillFills.forEach((el) => el.classList.add("filled"));
  }

  /* ---------- Back to top button ---------- */
  const backToTop = document.getElementById("backToTop");
  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- Sticky nav shadow on scroll ---------- */
  const navWrap = document.querySelector(".nav-wrap");
  let lastScroll = 0;
  window.addEventListener("scroll", () => {
    const current = window.scrollY;
    if (navWrap) {
      navWrap.style.boxShadow = current > 12
        ? "0 6px 20px rgba(11, 37, 69, 0.08)"
        : "none";
    }
    lastScroll = current;
  }, { passive: true });
});
