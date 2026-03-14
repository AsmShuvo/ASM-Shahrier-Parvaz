// Contact details (no hardcoded URLs in HTML)
const CONTACT_INFO = {
  phone: "+880-1570295174",
  email: "asm.cse.sust@gmail.com",
  linkedin: "https://www.linkedin.com/in/asm-shahrier/",
  github: "https://github.com/AsmShuvo"
};

const PROFILE_LINKS = {
  resume: "https://drive.google.com/drive/folders/1fh9hNTrhhjtAlUgCKguTiGpNqLDLCoIX?usp=sharing",
  codeforcesPrimary: "https://codeforces.com/profile/Null_Pointerrrr",
  codeforcesAlt: "https://codeforces.com/profile/Avoid_ASM70",
  codechef: "https://www.codechef.com/users/null_pointerrr",
  leetcode: "https://leetcode.com", // placeholder, replace with your handle URL
  vjudge: "https://vjudge.net/user/Avoid_ASM",
  srbd: "https://www.hackerrank.com/contests/srbd-code-contest-2025-rround-1/leaderboard/5"
};

function initContactLinks() {
  const phoneLink = document.getElementById("phoneLink");
  const emailLink = document.getElementById("emailLink");
  const linkedinLink = document.getElementById("linkedinLink");
  const githubLink = document.getElementById("githubLink");
  const resumeBtn = document.getElementById("resumeBtn");

  if (phoneLink) {
    phoneLink.href = `tel:${CONTACT_INFO.phone.replace(/\s+/g, "")}`;
    phoneLink.title = CONTACT_INFO.phone;
    phoneLink.dataset.tooltip = CONTACT_INFO.phone;
  }

  if (emailLink) {
    emailLink.href = `mailto:${CONTACT_INFO.email}`;
    emailLink.title = CONTACT_INFO.email;
    emailLink.dataset.tooltip = CONTACT_INFO.email;
  }

  if (linkedinLink) {
    linkedinLink.href = CONTACT_INFO.linkedin;
    linkedinLink.title = "LinkedIn Profile";
  }

  if (githubLink) {
    githubLink.href = CONTACT_INFO.github;
    githubLink.title = "GitHub Profile";
  }

  if (resumeBtn) {
    resumeBtn.href = PROFILE_LINKS.resume;
  }
}

function initCompetitiveProgrammingLinks() {
  const cfPrimary = document.getElementById("cfPrimaryLink");
  const cfAlt = document.getElementById("cfAltLink");
  const cc = document.getElementById("ccLink");
  const lc = document.getElementById("lcLink");
  const vj = document.getElementById("vjLink");
  const srbd = document.getElementById("srbdLink");

  if (cfPrimary) cfPrimary.href = PROFILE_LINKS.codeforcesPrimary;
  if (cfAlt) cfAlt.href = PROFILE_LINKS.codeforcesAlt;
  if (cc) cc.href = PROFILE_LINKS.codechef;
  if (lc) lc.href = PROFILE_LINKS.leetcode;
  if (vj) vj.href = PROFILE_LINKS.vjudge;
  if (srbd) srbd.href = PROFILE_LINKS.srbd;
}

function initNavToggle() {
  const nav = document.getElementById("mainNav");
  const toggle = document.getElementById("navToggle");

  if (!nav || !toggle) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.classList.toggle("active", isOpen);
  });

  // Close nav on link click (mobile)
  nav.addEventListener("click", (e) => {
    if (e.target.tagName === "A" && nav.classList.contains("open")) {
      nav.classList.remove("open");
      toggle.classList.remove("active");
    }
  });
}

function initScrollSpy() {
  const sections = Array.from(document.querySelectorAll("section[id]"));
  const navLinks = Array.from(document.querySelectorAll(".nav-list a"));

  if (!sections.length || !navLinks.length) return;

  const setActiveLink = (id) => {
    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      if (!href) return;
      const isActive = href === `#${id}`;
      link.classList.toggle("active", isActive);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveLink(entry.target.id);
        }
      });
    },
    {
      root: null,
      rootMargin: "-35% 0px -55% 0px",
      threshold: 0.2,
    }
  );

  sections.forEach((section) => observer.observe(section));

  // Smooth scroll for anchor links
  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href");
      if (!href || !href.startsWith("#")) return;
      const target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      // Close mobile nav after selection
      const nav = document.getElementById("mainNav");
      const toggle = document.getElementById("navToggle");
      if (nav && toggle && nav.classList.contains("open")) {
        nav.classList.remove("open");
        toggle.classList.remove("active");
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initContactLinks();
  initCompetitiveProgrammingLinks();
  initNavToggle();
  initScrollSpy();
});
