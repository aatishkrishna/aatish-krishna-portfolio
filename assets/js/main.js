/**
 * Main Portfolio Application Controller:
 * - Hydration from PORTFOLIO_DATA
 * - Navigation Drawer, Scroll Spy, Progress Bar & Back-to-Top
 * - Lightbox Screenshot / Certificate Modal
 * - Static-Site Contact Form Handler
 */
(function () {
  "use strict";

  document.documentElement.classList.add("js-ready");

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toast._hideTimer);
    toast._hideTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 3200);
  }

  function createLightboxController() {
    const modal = document.getElementById("lightboxModal");
    const imgEl = document.getElementById("lightboxImage");
    const titleEl = document.getElementById("lightboxTitle");
    const captionEl = document.getElementById("lightboxCaption");
    const counterEl = document.getElementById("lightboxCounter");
    const closeBtn = document.getElementById("lightboxCloseBtn");
    const prevBtn = document.getElementById("lightboxPrevBtn");
    const nextBtn = document.getElementById("lightboxNextBtn");

    let activeItems = [];
    let currentIndex = 0;
    let modalHeading = "";

    function updateModal() {
      if (!activeItems.length) return;
      const current = activeItems[currentIndex];
      imgEl.src = current.src;
      imgEl.alt = current.caption || current.label || modalHeading;
      titleEl.textContent = modalHeading + (current.label ? " — " + current.label : "");
      captionEl.textContent = current.caption || "";
      counterEl.textContent = activeItems.length > 1 ? (currentIndex + 1) + " / " + activeItems.length : "Preview";
      prevBtn.style.display = activeItems.length > 1 ? "inline-flex" : "none";
      nextBtn.style.display = activeItems.length > 1 ? "inline-flex" : "none";
    }

    function open(items, startIndex, heading) {
      if (!modal || !items || !items.length) return;
      activeItems = items;
      currentIndex = startIndex || 0;
      modalHeading = heading || "Preview";
      updateModal();
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    }

    function close() {
      if (!modal) return;
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    if (closeBtn) closeBtn.addEventListener("click", close);
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        currentIndex = (currentIndex - 1 + activeItems.length) % activeItems.length;
        updateModal();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        currentIndex = (currentIndex + 1) % activeItems.length;
        updateModal();
      });
    }
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) close();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (!modal || !modal.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft" && activeItems.length > 1) {
        currentIndex = (currentIndex - 1 + activeItems.length) % activeItems.length;
        updateModal();
      }
      if (e.key === "ArrowRight" && activeItems.length > 1) {
        currentIndex = (currentIndex + 1) % activeItems.length;
        updateModal();
      }
    });

    return open;
  }

  function initNavigationAndScroll() {
    const navToggle = document.getElementById("navToggle");
    const navMenu = document.getElementById("navMenu");
    const navLinks = document.querySelectorAll(".nav-links a");
    const progressEl = document.getElementById("scrollProgress");
    const backToTopBtn = document.getElementById("backToTopBtn");
    const sections = document.querySelectorAll("main section[id]");

    if (navToggle && navMenu) {
      navToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("is-open");
        navToggle.setAttribute("aria-expanded", String(isOpen));
      });
      navLinks.forEach((link) => {
        link.addEventListener("click", () => {
          navMenu.classList.remove("is-open");
          navToggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    function onScroll() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (progressEl && docHeight > 0) {
        const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
        progressEl.style.width = pct.toFixed(1) + "%";
      }
      if (backToTopBtn) {
        backToTopBtn.classList.toggle("is-visible", scrollTop > 420);
      }

      let currentSectionId = "";
      sections.forEach((sec) => {
        const top = sec.offsetTop - 130;
        if (scrollTop >= top) {
          currentSectionId = sec.getAttribute("id");
        }
      });
      navLinks.forEach((link) => {
        const href = link.getAttribute("href");
        link.classList.toggle("active", href === "#" + currentSectionId);
      });
    }

    if (backToTopBtn) {
      backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function initScrollReveal() {
    // Apply staggered delay styling across card grids
    const gridSelectors = [
      ".skills-grid",
      ".secondary-projects-grid",
      ".cert-grid",
      ".labs-grid",
      ".about-grid",
      ".info-stack",
      ".experience-timeline",
      ".soc-workflow-steps"
    ];

    gridSelectors.forEach((selector) => {
      const container = document.querySelector(selector);
      if (!container) return;
      const children = container.querySelectorAll("[data-reveal]");
      children.forEach((child, idx) => {
        child.style.setProperty("--stagger-delay", (idx * 80) + "ms");
      });
    });

    const revealTargets = document.querySelectorAll("[data-reveal]");
    if (!revealTargets.length) return;

    if (!("IntersectionObserver" in window)) {
      revealTargets.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -28px 0px" }
    );

    revealTargets.forEach((el) => observer.observe(el));
  }

  function initSkillFilters(data) {
    const filterButtons = document.querySelectorAll("[data-skill-filter]");
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const group = btn.getAttribute("data-skill-filter");
        filterButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
        window.PORTFOLIO_COMPONENTS.renderSkills(data, group);

        // Stagger & reveal the freshly rendered skill cards
        const grid = document.getElementById("skillsGrid");
        if (grid) {
          const cards = grid.querySelectorAll(".skill-card");
          cards.forEach((c, idx) => {
            c.style.setProperty("--stagger-delay", (idx * 60) + "ms");
            window.requestAnimationFrame(() => {
              c.classList.add("is-revealed");
            });
          });
        }
      });
    });
  }

  function initContactSection(data) {
    const emailDisplay = document.getElementById("contactEmailValue");
    const copyEmailBtn = document.getElementById("copyEmailBtn");
    const form = document.getElementById("contactForm");
    const feedback = document.getElementById("contactFeedback");

    if (emailDisplay) {
      emailDisplay.textContent = data.profile.socials.emailPlaceholder;
    }

    if (copyEmailBtn) {
      copyEmailBtn.addEventListener("click", () => {
        const value = data.profile.socials.emailPlaceholder;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(value).then(
            () => showToast("Contact placeholder copied to clipboard."),
            () => showToast("Email: " + value)
          );
        } else {
          showToast("Email: " + value);
        }
      });
    }

    if (form && feedback) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const name = form.elements.name.value.trim();
        const email = form.elements.email.value.trim();
        const subject = form.elements.subject.value.trim();
        const message = form.elements.message.value.trim();

        feedback.className = "form-feedback is-visible";

        if (!name || !email || !subject || !message) {
          feedback.classList.add("is-error");
          feedback.textContent = "Please complete all fields before submitting your message.";
          return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
          feedback.classList.add("is-error");
          feedback.textContent = "Please enter a valid sender email address.";
          return;
        }

        const endpoint = data.profile.socials.formspreeEndpoint;
        if (endpoint) {
          try {
            const response = await fetch(endpoint, {
              method: "POST",
              headers: { "Content-Type": "application/json", Accept: "application/json" },
              body: JSON.stringify({ name, email, subject, message })
            });
            if (response.ok) {
              feedback.classList.add("is-success");
              feedback.textContent = "Message sent successfully. Thank you for reaching out!";
              form.reset();
              return;
            }
          } catch (_err) {
            // Fall through cleanly to local mail draft feedback
          }
        }

        const composedBody =
          "Name: " + name + "\nSender Email: " + email + "\n\n" + message;
        const recipient = data.profile.socials.emailPlaceholder;
        const isPlaceholder = recipient.endsWith("@example.com");

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText("Subject: " + subject + "\n\n" + composedBody).catch(() => {});
        }

        feedback.classList.add("is-success");
        feedback.textContent = isPlaceholder
          ? "Form validated! Your formatted message has been copied to your clipboard. Configure your email or Formspree endpoint in assets/js/portfolio-data.js to enable direct delivery."
          : "Form validated! Opening your email client draft and copying your message as a backup.";

        if (!isPlaceholder) {
          const mailtoUrl =
            "mailto:" +
            encodeURIComponent(recipient) +
            "?subject=" +
            encodeURIComponent(subject) +
            "&body=" +
            encodeURIComponent(composedBody);
          window.location.href = mailtoUrl;
        }
        form.reset();
      });
    }
  }

  function initHeroTypewriter() {
    const roleEl = document.getElementById("heroRole");
    if (!roleEl) return;

    const titles = [
      "Cybersecurity Analyst",
      "SOC Analyst L1",
      "Cyber Forensics Graduate"
    ];

    const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      roleEl.textContent = titles.join(" | ");
      return;
    }

    roleEl.textContent = "";
    const textSpan = document.createElement("span");
    textSpan.className = "typewriter-text";
    const cursorSpan = document.createElement("span");
    cursorSpan.className = "typewriter-cursor";
    cursorSpan.setAttribute("aria-hidden", "true");
    cursorSpan.textContent = "_";

    roleEl.appendChild(textSpan);
    roleEl.appendChild(cursorSpan);

    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingTimer = null;

    function typeTick() {
      const currentTitle = titles[titleIndex];

      if (isDeleting) {
        charIndex--;
        textSpan.textContent = currentTitle.substring(0, charIndex);
      } else {
        charIndex++;
        textSpan.textContent = currentTitle.substring(0, charIndex);
      }

      let delay = isDeleting ? 40 : 70;

      if (!isDeleting && charIndex === currentTitle.length) {
        // Pause to let the user read the full designation
        delay = 2200;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        titleIndex = (titleIndex + 1) % titles.length;
        delay = 400;
      }

      typingTimer = window.setTimeout(typeTick, delay);
    }

    typeTick();
  }

  function hydrateHeroAndLinks(data) {
    const mapText = {
      heroName: data.profile.displayNameUpper,
      heroTagline: '"' + data.profile.tagline + '"',
      heroSummary: data.profile.summary,
      heroStatusText: data.profile.availabilityStatus
    };
    Object.keys(mapText).forEach((id) => {
      const node = document.getElementById(id);
      if (node) node.textContent = mapText[id];
    });

    document.querySelectorAll("[data-github-link]").forEach((a) => {
      a.href = data.profile.socials.github;
    });
    document.querySelectorAll("[data-linkedin-link]").forEach((a) => {
      a.href = data.profile.socials.linkedin;
    });
    document.querySelectorAll("[data-resume-link]").forEach((a) => {
      a.href = data.profile.resumeUrl;
      a.setAttribute("download", data.profile.resumeFileName);
    });

    const footerYear = document.getElementById("footerYear");
    if (footerYear) footerYear.textContent = String(new Date().getFullYear());
  }

  document.addEventListener("DOMContentLoaded", () => {
    const data = window.PORTFOLIO_DATA;
    const ui = window.PORTFOLIO_COMPONENTS;
    if (!data || !ui) return;

    const openLightbox = createLightboxController();
    hydrateHeroAndLinks(data);
    initHeroTypewriter();
    ui.renderAbout(data);
    ui.renderSkills(data, "all");
    ui.renderProjects(data, openLightbox);
    ui.renderCertifications(data, openLightbox);
    ui.renderExperience(data);
    ui.renderLabs(data);

    if (window.initHeroVisual) {
      window.initHeroVisual();
    }
    initSkillFilters(data);
    initNavigationAndScroll();
    initContactSection(data);
    initScrollReveal();
  });
})();
