/**
 * ============================================================================
 * AMAN NISHAD — AI ENGINEER PORTFOLIO (Vanilla JavaScript)
 * Centralized Repository Configuration, Typing Engine, Neural Network Canvas,
 * Scroll Spy, Project Filtering, Interactive Architecture Modal & Mailto Form
 * ============================================================================
 */

/* ----------------------------------------------------------------------------
   1. CENTRALIZED PROJECT REPOSITORY & METADATA CONFIGURATION
   Edit repository URLs here. Verified repositories point directly to the
   corresponding repo on https://github.com/AmanNishad-ic.
   ---------------------------------------------------------------------------- */
const PROJECT_REPOS = {
  researchmind: {
    title: "ResearchMind AI – Multi-Agent Research Assistant",
    category: "Multi-Agent AI",
    description:
      "Built a multi-agent research assistant using Python, LangChain, and Tavily web search integration.",
    features: [
      "Automated web searching.",
      "Webpage extraction.",
      "AI-powered writing.",
      "Content reviewing.",
      "Structured research generation."
    ],
    technologies: ["Python", "LangChain", "Tavily", "Agentic AI"],
    image: "assets/images/project-researchmind.jpg",
    repoUrl: "https://github.com/AmanNishad-ic/researchmind-ai",
    repoLabel: "View Repository (researchmind-ai)",
    verified: true
  },
  ragQa: {
    title: "RAG-Based Document Question Answering System",
    category: "RAG Architecture",
    description:
      "Built a Retrieval-Augmented Generation application using Python, LangChain, Mistral LLM, and ChromaDB.",
    features: [
      "PDF document processing.",
      "Text chunking.",
      "Embeddings generation.",
      "Semantic search.",
      "Vector-based retrieval.",
      "MMR retrieval.",
      "Context-aware AI answers."
    ],
    technologies: ["Python", "LangChain", "Mistral", "ChromaDB", "RAG"],
    image: "assets/images/project-rag-qa.jpg",
    repoUrl: "https://github.com/AmanNishad-ic/agentic-ai",
    repoLabel: "View Repository (agentic-ai)",
    verified: true
  },
  mlopsPipeline: {
    title: "MLOps-Style Batch Processing Pipeline",
    category: "MLOps Pipeline",
    description:
      "Developed an end-to-end batch processing pipeline using Python, Pandas, NumPy, and YAML-based configurations.",
    features: [
      "Automated data ingestion.",
      "Data cleaning and transformation.",
      "Data validation.",
      "Logging and error handling.",
      "Metrics tracking.",
      "Docker containerization."
    ],
    technologies: ["Python", "Pandas", "NumPy", "YAML", "Docker", "GitHub"],
    image: "assets/images/project-mlops-pipeline.jpg",
    repoUrl: "https://github.com/AmanNishad-ic/mlops_batch_job-",
    repoLabel: "View Repository (mlops_batch_job-)",
    verified: true
  },
  carPricePrediction: {
    title: "Car Price Prediction – Machine Learning",
    category: "Machine Learning",
    description:
      "Developed a Linear Regression model using Python, Pandas, and Scikit-learn.",
    features: [
      "Data preprocessing.",
      "Feature engineering.",
      "Categorical encoding.",
      "Model evaluation."
    ],
    metrics: [
      { label: "R² Score", value: "0.8045" },
      { label: "MAE", value: "0.2596" },
      { label: "RMSE", value: "0.3502" }
    ],
    technologies: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "NumPy",
      "Machine Learning"
    ],
    image: "assets/images/project-car-ml.jpg",
    // No separate public repo verified yet; links to Aman's verified GitHub profile
    repoUrl: "https://github.com/AmanNishad-ic",
    repoLabel: "View GitHub Profile (AmanNishad-ic)",
    verified: false
  }
};

document.addEventListener("DOMContentLoaded", () => {
  initPageLoader();
  initDynamicYear();
  syncProjectRepoLinks();
  initMobileNav();
  initScrollEffects();
  initRevealAnimations();
  initTypingAnimation();
  initProjectFilters();
  initProjectModal();
  initCopyEmail();
  initContactForm();
  initNeuralCanvas();
});

/* ----------------------------------------------------------------------------
   2. PAGE LOADER
   ---------------------------------------------------------------------------- */
function initPageLoader() {
  const loader = document.getElementById("page-loader");
  if (!loader) return;

  const hideLoader = () => {
    loader.classList.add("loaded");
  };

  setTimeout(hideLoader, 350);
  window.addEventListener("load", hideLoader);
}

/* ----------------------------------------------------------------------------
   3. DYNAMIC COPYRIGHT YEAR
   ---------------------------------------------------------------------------- */
function initDynamicYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/* ----------------------------------------------------------------------------
   4. SYNC CENTRALIZED REPOSITORY URLS TO DOM CARDS
   ---------------------------------------------------------------------------- */
function syncProjectRepoLinks() {
  const repoLinks = document.querySelectorAll(".project-repo-link");
  repoLinks.forEach((link) => {
    const key = link.getAttribute("data-repo-key");
    const config = PROJECT_REPOS[key];
    if (config && config.repoUrl) {
      link.setAttribute("href", config.repoUrl);
      link.setAttribute("title", config.repoLabel);
    }
  });
}

/* ----------------------------------------------------------------------------
   5. MOBILE NAVIGATION MENU
   ---------------------------------------------------------------------------- */
function initMobileNav() {
  const toggleBtn = document.getElementById("mobile-menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  if (!toggleBtn || !navMenu) return;

  const closeMenu = () => {
    toggleBtn.classList.remove("open");
    navMenu.classList.remove("open");
    toggleBtn.setAttribute("aria-expanded", "false");
  };

  toggleBtn.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    toggleBtn.classList.toggle("open", isOpen);
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });
}

/* ----------------------------------------------------------------------------
   6. STICKY NAVBAR, SCROLL SPY & BACK-TO-TOP BUTTON
   ---------------------------------------------------------------------------- */
function initScrollEffects() {
  const navbar = document.getElementById("navbar");
  const progressBar = document.getElementById("scroll-progress-bar");
  const backToTopBtn = document.getElementById("back-to-top");
  const sections = document.querySelectorAll(".section-spy");
  const navLinks = document.querySelectorAll(".nav-link");

  const handleScroll = () => {
    const scrollY = window.scrollY;

    if (navbar) {
      navbar.classList.toggle("scrolled", scrollY > 24);
    }

    if (progressBar) {
      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const scrolledPct = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
      progressBar.style.width = `${Math.min(100, Math.max(0, scrolledPct))}%`;
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle("visible", scrollY > 480);
    }

    // Active section indicator
    let currentSectionId = "home";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 140;
      if (scrollY >= sectionTop) {
        currentSectionId = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      const target = link.getAttribute("data-section");
      link.classList.toggle("active", target === currentSectionId);
    });
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

/* ----------------------------------------------------------------------------
   7. SCROLL REVEAL ANIMATIONS
   ---------------------------------------------------------------------------- */
function initRevealAnimations() {
  const revealElements = document.querySelectorAll(".reveal-up");
  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("revealed"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/* ----------------------------------------------------------------------------
   8. CUSTOM TYPING ANIMATION IN HERO SECTION
   ---------------------------------------------------------------------------- */
function initTypingAnimation() {
  const outputEl = document.getElementById("typed-output");
  if (!outputEl) return;

  const phrases = [
    "Building Intelligent AI Applications",
    "Developing Agentic AI Workflows",
    "Creating RAG-Based Systems",
    "Automating Real-World Tasks with AI"
  ];

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (prefersReducedMotion) {
    outputEl.textContent = phrases[0];
    return;
  }

  let phraseIndex = 0;
  let charIndex = phrases[0].length;
  let isDeleting = true;

  const tick = () => {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      charIndex--;
      outputEl.textContent = currentPhrase.substring(0, charIndex);
    } else {
      charIndex++;
      outputEl.textContent = currentPhrase.substring(0, charIndex);
    }

    let delay = isDeleting ? 32 : 62;

    if (!isDeleting && charIndex === currentPhrase.length) {
      delay = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 360;
    }

    setTimeout(tick, delay);
  };

  setTimeout(tick, 2000);
}

/* ----------------------------------------------------------------------------
   9. INTERACTIVE PROJECT CATEGORY FILTERING
   ---------------------------------------------------------------------------- */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectedFilter = btn.getAttribute("data-filter");

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const shouldShow =
          selectedFilter === "all" || category === selectedFilter;
        card.classList.toggle("hidden-card", !shouldShow);
      });
    });
  });
}

/* ----------------------------------------------------------------------------
   10. PROJECT ARCHITECTURE MODAL ("VIEW PROJECT" BUTTON)
   ---------------------------------------------------------------------------- */
function initProjectModal() {
  const modal = document.getElementById("project-modal");
  const closeBtn = document.getElementById("modal-close-btn");
  const secondaryCloseBtn = document.getElementById("modal-secondary-close");
  const inspectBtns = document.querySelectorAll(".project-inspect-btn");

  if (!modal) return;

  const titleEl = document.getElementById("modal-project-title");
  const descEl = document.getElementById("modal-project-desc");
  const categoryEl = document.getElementById("modal-project-category");
  const imgEl = document.getElementById("modal-project-img");
  const featuresEl = document.getElementById("modal-project-features");
  const techEl = document.getElementById("modal-project-tech");
  const metricsSection = document.getElementById("modal-metrics-section");
  const metricsGrid = document.getElementById("modal-metrics-grid");
  const githubBtn = document.getElementById("modal-github-btn");
  const githubLabel = document.getElementById("modal-github-label");

  const openModal = (projectKey) => {
    const project = PROJECT_REPOS[projectKey];
    if (!project) return;

    titleEl.textContent = project.title;
    descEl.textContent = project.description;
    categoryEl.textContent = project.category;
    imgEl.src = project.image;
    imgEl.alt = project.title;

    // Populate features
    featuresEl.innerHTML = "";
    project.features.forEach((feat) => {
      const li = document.createElement("li");
      li.innerHTML = `<i class="fa-solid fa-check"></i> <span>${feat}</span>`;
      featuresEl.appendChild(li);
    });

    // Populate metrics if available
    if (project.metrics && project.metrics.length > 0) {
      metricsGrid.innerHTML = "";
      project.metrics.forEach((m) => {
        const div = document.createElement("div");
        div.className = "metric-pill";
        div.innerHTML = `<span class="metric-name">${m.label}</span><span class="metric-val">${m.value}</span>`;
        metricsGrid.appendChild(div);
      });
      metricsSection.hidden = false;
    } else {
      metricsSection.hidden = true;
    }

    // Populate tech badges
    techEl.innerHTML = "";
    project.technologies.forEach((tech) => {
      const span = document.createElement("span");
      span.className = "tech-badge";
      span.textContent = tech;
      techEl.appendChild(span);
    });

    githubBtn.href = project.repoUrl;
    githubLabel.textContent = project.repoLabel;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  inspectBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-project");
      openModal(key);
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (secondaryCloseBtn) secondaryCloseBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });
}

/* ----------------------------------------------------------------------------
   11. ONE-CLICK COPY EMAIL & TOAST NOTIFICATION
   ---------------------------------------------------------------------------- */
function showToast(message) {
  const toast = document.getElementById("toast-notification");
  const toastMsg = document.getElementById("toast-message");
  if (!toast || !toastMsg) return;

  toastMsg.textContent = message;
  toast.hidden = false;

  setTimeout(() => {
    toast.hidden = true;
  }, 3200);
}

function initCopyEmail() {
  const copyBtn = document.getElementById("copy-email-btn");
  if (!copyBtn) return;

  copyBtn.addEventListener("click", () => {
    const email = copyBtn.getAttribute("data-copy") || "amannishad.ic@gmail.com";

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(email)
        .then(() => showToast(`Copied ${email} to clipboard!`))
        .catch(() => fallbackCopy(email));
    } else {
      fallbackCopy(email);
    }
  });
}

function fallbackCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand("copy");
    showToast(`Copied ${text} to clipboard!`);
  } catch (err) {
    showToast(`Email: ${text}`);
  }
  document.body.removeChild(textarea);
}

/* ----------------------------------------------------------------------------
   12. FUNCTIONAL MAILTO CONTACT FORM
   ---------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const feedbackEl = document.getElementById("form-feedback");
  if (!form || !feedbackEl) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("sender-name").value.trim();
    const email = document.getElementById("sender-email").value.trim();
    const subject = document.getElementById("message-subject").value.trim();
    const message = document.getElementById("message-body").value.trim();

    if (!name || !email || !subject || !message) {
      feedbackEl.className = "form-feedback error";
      feedbackEl.textContent = "Please complete all required fields before composing your email.";
      feedbackEl.hidden = false;
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      feedbackEl.className = "form-feedback error";
      feedbackEl.textContent = "Please enter a valid email address.";
      feedbackEl.hidden = false;
      return;
    }

    const formattedBody = `Hi Aman,\n\n${message}\n\n---\nFrom: ${name}\nEmail: ${email}`;
    const mailtoUrl = `mailto:amannishad.ic@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(formattedBody)}`;

    feedbackEl.className = "form-feedback success";
    feedbackEl.textContent =
      "Opening your email client addressed to amannishad.ic@gmail.com...";
    feedbackEl.hidden = false;

    window.location.href = mailtoUrl;
    showToast("Launching email composer...");
  });
}

/* ----------------------------------------------------------------------------
   13. INTERACTIVE NEURAL PARTICLE NETWORK CANVAS
   ---------------------------------------------------------------------------- */
function initNeuralCanvas() {
  const canvas = document.getElementById("neural-canvas");
  if (!canvas) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (prefersReducedMotion) return;

  const ctx = canvas.getContext("2d");
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const particleCount = Math.min(55, Math.floor((width * height) / 26000));
  const particles = [];

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      radius: Math.random() * 1.8 + 0.8
    });
  }

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const render = () => {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(6, 182, 212, 0.55)";
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);

        if (dist < 145) {
          const alpha = (1 - dist / 145) * 0.18;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(59, 130, 246, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(render);
  };

  requestAnimationFrame(render);
}
