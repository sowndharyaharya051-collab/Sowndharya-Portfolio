/**
 * Portfolio Interactivity — Sowndharya E
 * Handles theme switching, neural background, mobile navigation, active section tracking,
 * scroll-reveal animations, project detail modals, and certificate viewer.
 */

const PROJECTS = {
  studentbot: {
    title: 'StudentBot – AI-Powered Student Management System',
    status: 'Completed Project',
    overview:
      'A full-stack academic management platform combining role-based student administration, machine learning performance prediction, and a Retrieval-Augmented Generation (RAG) document chatbot.',
    problem:
      'Students and educators often juggle fragmented portals for attendance, performance tracking, and study resources without personalized academic guidance or quick document Q&A.',
    solution:
      'Built a unified Flask and SQLite application with role-based access, ML-driven performance insights and study plan recommendations, plus a ChromaDB + Gemini API RAG assistant for querying uploaded study files.',
    objectives: [
      'Provide secure role-based authentication for students and administrators.',
      'Track attendance and analyze academic performance trends.',
      'Predict performance and recommend targeted study plans using Scikit-learn.',
      'Enable natural-language Q&A over PDF, CSV, Excel, and DOCX documents via RAG.'
    ],
    technologies: ['Python', 'Flask', 'SQLite', 'Pandas', 'Scikit-learn', 'Gemini API', 'ChromaDB', 'RAG', 'HTML', 'CSS', 'JavaScript'],
    features: [
      'Role-based authentication and student record management',
      'Attendance tracking and performance analytics views',
      'ML performance prediction and personalized study plan recommendations',
      'RAG chatbot powered by ChromaDB vector storage and Gemini API over PDF, CSV, Excel, and DOCX files'
    ],
    outcomes:
      'Strengthened end-to-end full-stack engineering skills across backend APIs, relational persistence with SQLite, vector retrieval with ChromaDB, and LLM integration.',
    github: 'https://github.com/sowndharyaharya051-collab/StudentBot-AI'
  },
  'skill-gap': {
    title: 'AI Resume Skill Gap Analyzer',
    status: 'Completed · Validated with 48 Automated Tests',
    overview:
      'An NLP-powered web application that parses candidate resumes, compares them against job descriptions, prioritizes missing skills, and generates actionable learning roadmaps.',
    problem:
      'Applicants frequently struggle to identify which specific technical skills are missing from their resume relative to a target job description and in what order to learn them.',
    solution:
      'Developed a FastAPI backend with NLP parsing for PDF, DOCX, and TXT resumes, paired with an interactive HTML/CSS/JS frontend and 48 automated tests.',
    objectives: [
      'Support multi-format resume ingestion (PDF, DOCX, TXT).',
      'Compare extracted resume skills against target job requirements using NLP.',
      'Prioritize skill gaps and output a structured learning roadmap.',
      'Ensure API reliability through comprehensive automated testing.'
    ],
    technologies: ['Python', 'FastAPI', 'NLP', 'REST APIs', 'HTML', 'CSS', 'JavaScript'],
    features: [
      'Multi-format resume parsing (PDF, DOCX, TXT)',
      'Automated skill extraction and job-description gap prioritization',
      'Structured learning roadmap generation',
      'FastAPI REST endpoints validated by 48 automated tests'
    ],
    outcomes:
      'Built production-style RESTful endpoints in FastAPI, practiced test-driven API validation (48 automated tests), and delivered a responsive frontend.',
    github: 'https://github.com/sowndharyaharya051-collab/AI-Resume-Skill-Gap-Analyzer'
  },
  'business-bi': {
    title: 'Business Data Analytics Dashboard',
    status: 'Completed Project',
    overview:
      'Interactive Power BI dashboards designed to analyze sales and profitability across financial and retail datasets, backed by thorough data cleaning and exploratory analysis.',
    problem:
      'Raw financial and retail datasets contain inconsistencies and lack unified executive visibility into KPIs, regional profitability, and future sales trends.',
    solution:
      'Performed structured data cleaning and EDA in Excel/Power BI, then authored DAX measures, KPI cards, forecasting visuals, drill-through pages, bookmarks, and dynamic filters.',
    objectives: [
      'Clean and standardize multi-domain financial and retail datasets.',
      'Define clear KPIs and DAX measures for sales and profitability tracking.',
      'Enable self-service exploration via drill-throughs, bookmarks, and slicers.'
    ],
    technologies: ['Microsoft Power BI', 'Microsoft Excel', 'DAX', 'EDA', 'Data Cleaning'],
    features: [
      'Data cleaning and exploratory data analysis across financial & retail datasets',
      'Custom KPI cards and DAX calculated measures',
      'Forecasting visuals for trend analysis',
      'Interactive drill-through pages, bookmarks, and multi-dimensional filters'
    ],
    outcomes:
      'Developed practical business intelligence storytelling skills, DAX modeling fundamentals, and executive dashboard UX design.',
    github: 'https://github.com/sowndharyaharya051-collab/CodeAlpha_tasks/tree/main/CodeAlpha_DataVisualization'
  },
  'finding-the-news': {
    title: 'Finding the News – AI-Powered News Verification',
    status: 'Completed Project',
    overview:
      'An AI-powered real-time news verification and fact-checking platform engineered to analyze, cross-examine, and verify online news claims against live multi-source web evidence.',
    problem:
      'Fake news, misinformation, and viral rumors spread rapidly online, while manual fact-checking across multiple search sources and documents is slow and error-prone.',
    solution:
      'Built a FastAPI + React + TypeScript platform that retrieves live evidence from web search engines and extracted webpage passages, evaluates claims with Groq LLMs (with heuristic fallback), detects pairwise contradictions, and reconstructs entity timelines.',
    objectives: [
      'Ground AI verification strictly in live search evidence and extracted webpage passages.',
      'Support multi-modal inputs including text claims, URLs, PDF/DOCX/PPTX/TXT documents, PNG/JPG OCR, and voice.',
      'Detect pairwise contradictions and same-origin syndication across sources.',
      'Protect user history and untrusted web content via JWT auth, SSRF protection, and XML prompt boundaries.'
    ],
    technologies: ['Python', 'FastAPI', 'React.js', 'TypeScript', 'Groq API', 'SQLAlchemy', 'SQLite', 'Tailwind CSS'],
    features: [
      'Evidence-first AI reasoning powered by Groq SDK (llama-3.3-70b-versatile) and structured heuristic fallback',
      'Multi-provider web search (DuckDuckGo, Tavily, Serper) with SSRF-protected webpage passage fetching',
      'Multi-modal file parser & OCR engine (Pillow, Tesseract OCR, pypdf, python-docx) plus Web Speech voice input',
      'Pairwise conflict analysis, entity/event timeline extraction, and JWT-authenticated user history'
    ],
    outcomes:
      'Gained hands-on experience designing secure, evidence-grounded LLM architectures with prompt-injection boundaries, multi-modal parsing, and full-stack FastAPI + React integration.',
    github: 'https://github.com/sowndharyaharya051-collab/finding-the-news'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNeuralBackground();
  initNavigation();
  initScrollReveal();
  initProjectModal();
  initCertificateModal();
  initBackToTop();

  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});

/* --------------------------------------------------------------------------
   Theme Toggle
   -------------------------------------------------------------------------- */
function initTheme() {
  const root = document.documentElement;
  const toggleBtn = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('portfolio-theme');

  if (savedTheme === 'dark' || savedTheme === 'light') {
    root.setAttribute('data-theme', savedTheme);
  }

  if (!toggleBtn) return;

  toggleBtn.addEventListener('click', () => {
    const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('portfolio-theme', next);
  });
}

/* --------------------------------------------------------------------------
   Responsive Navigation & Active Section Indicator
   -------------------------------------------------------------------------- */
function initNavigation() {
  const hamburger = document.getElementById('hamburger');
  const navLinksContainer = document.getElementById('nav-links');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  if (hamburger && navLinksContainer) {
    hamburger.addEventListener('click', () => {
      const isOpen = navLinksContainer.classList.toggle('is-open');
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navLinksContainer.classList.remove('is-open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('data-section') === id);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }
}

/* --------------------------------------------------------------------------
   Subtle Scroll-Reveal Animations
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal');
  if (!targets.length) return;

  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  targets.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   Accessible Modal Helpers (with Focus Trapping & Background Inert)
   -------------------------------------------------------------------------- */
let lastFocusedElement = null;
const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

function setBackgroundInert(isInert) {
  document.querySelectorAll('body > header, body > main, body > footer').forEach((el) => {
    el.inert = isInert;
  });
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  lastFocusedElement = document.activeElement;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  setBackgroundInert(true);

  const closeBtn = modal.querySelector('.modal-close');
  if (closeBtn) closeBtn.focus();
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = '';
  setBackgroundInert(false);

  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

document.addEventListener('click', (e) => {
  const target = e.target.closest('[data-close-modal]');
  if (target) {
    closeModal(target.getAttribute('data-close-modal'));
  }
});

document.addEventListener('keydown', (e) => {
  const activeModal = document.querySelector('.modal:not([hidden])');
  if (!activeModal) return;

  if (e.key === 'Escape') {
    closeModal(activeModal.id);
    return;
  }

  if (e.key === 'Tab') {
    const focusables = Array.from(activeModal.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
      (el) => el.offsetParent !== null
    );
    if (!focusables.length) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});

/* --------------------------------------------------------------------------
   Project Details Modal
   -------------------------------------------------------------------------- */
function initProjectModal() {
  const buttons = document.querySelectorAll('.view-project-btn');
  const titleEl = document.getElementById('pm-title');
  const statusEl = document.getElementById('pm-status');
  const bodyEl = document.getElementById('pm-body');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-project-id');
      const project = PROJECTS[id];
      if (!project || !titleEl || !statusEl || !bodyEl) return;

      titleEl.textContent = project.title;
      statusEl.textContent = project.status;

      bodyEl.innerHTML = `
        <div class="pm-section">
          <h3>Project Overview</h3>
          <p>${escapeHtml(project.overview)}</p>
        </div>
        <div class="pm-section">
          <h3>Problem Statement</h3>
          <p>${escapeHtml(project.problem)}</p>
        </div>
        <div class="pm-section">
          <h3>Proposed Solution</h3>
          <p>${escapeHtml(project.solution)}</p>
        </div>
        <div class="pm-section">
          <h3>Project Objectives</h3>
          <ul>${project.objectives.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
        </div>
        <div class="pm-section">
          <h3>Implemented Features</h3>
          <ul>${project.features.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
        </div>
        <div class="pm-section">
          <h3>Technologies Used</h3>
          <div class="chip-list">
            ${project.technologies.map((tech) => `<span class="chip">${escapeHtml(tech)}</span>`).join('')}
          </div>
        </div>
        <div class="pm-section">
          <h3>Challenges &amp; Learning Outcomes</h3>
          <p>${escapeHtml(project.outcomes)}</p>
        </div>
        ${project.github ? `
        <div class="pm-section">
          <a href="${escapeHtml(project.github)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
            View on GitHub
          </a>
        </div>` : ''}
      `;

      openModal('project-modal');
    });
  });
}

/* --------------------------------------------------------------------------
   Certificate Viewer Modal
   -------------------------------------------------------------------------- */
function initCertificateModal() {
  const buttons = document.querySelectorAll('.view-cert-btn');
  const titleEl = document.getElementById('cm-title');
  const issuerEl = document.getElementById('cm-issuer');
  const imgEl = document.getElementById('cm-image');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const src = btn.getAttribute('data-cert-src');
      const title = btn.getAttribute('data-cert-title');
      const issuer = btn.getAttribute('data-cert-issuer');

      if (!src || !titleEl || !issuerEl || !imgEl) return;

      titleEl.textContent = title || 'Certificate';
      issuerEl.textContent = issuer || '';
      imgEl.src = src;
      imgEl.alt = `${title || 'Certificate'} preview`;

      openModal('certificate-modal');
    });
  });
}

/* --------------------------------------------------------------------------
   Back to Top
   -------------------------------------------------------------------------- */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* --------------------------------------------------------------------------
   Neural Network / Synaptic Constellation Background (Pinterest Reference)
   -------------------------------------------------------------------------- */
function initNeuralBackground() {
  const canvas = document.getElementById('bg-neural-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let nodes = [];
  let hubs = [];
  let animId = null;

  const DARK_COLORS = ['#22d3ee', '#38bdf8', '#6366f1', '#a855f7', '#ec4899', '#fb923c'];
  const LIGHT_COLORS = ['#4f46e5', '#0284c7', '#7c3aed', '#0ea5e9', '#db2777'];

  function setupScene() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const isMobile = width < 768;
    const nodeCount = isMobile ? 32 : 64;
    const hubCount = isMobile ? 3 : 5;

    nodes = Array.from({ length: nodeCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      radius: 1.4 + Math.random() * 2.1,
      colorIdx: i,
      phase: Math.random() * Math.PI * 2
    }));

    hubs = Array.from({ length: hubCount }, (_, i) => ({
      x: width * (0.15 + Math.random() * 0.7),
      y: height * (0.15 + Math.random() * 0.7),
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.18,
      radius: isMobile ? 48 : 72,
      colorIdx: i,
      phase: Math.random() * Math.PI * 2
    }));
  }

  function drawFrame(time) {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const palette = isDark ? DARK_COLORS : LIGHT_COLORS;
    const linkMaxDist = width < 768 ? 135 : 175;

    // Atmospheric base gradient
    const bgGrad = ctx.createRadialGradient(
      width * 0.5,
      height * 0.35,
      0,
      width * 0.5,
      height * 0.5,
      Math.max(width, height) * 0.85
    );
    if (isDark) {
      bgGrad.addColorStop(0, '#070d24');
      bgGrad.addColorStop(0.55, '#040818');
      bgGrad.addColorStop(1, '#02040d');
    } else {
      bgGrad.addColorStop(0, '#f8faff');
      bgGrad.addColorStop(0.55, '#eef3fb');
      bgGrad.addColorStop(1, '#e6edf8');
    }
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Luminous neural hubs
    hubs.forEach((hub) => {
      if (!prefersReducedMotion) {
        hub.x += hub.vx;
        hub.y += hub.vy;
        if (hub.x < 0 || hub.x > width) hub.vx *= -1;
        if (hub.y < 0 || hub.y > height) hub.vy *= -1;
      }
      const pulse = 0.85 + 0.25 * Math.sin(time * 0.0015 + hub.phase);
      const r = hub.radius * pulse;
      const color = palette[hub.colorIdx % palette.length];
      const grad = ctx.createRadialGradient(hub.x, hub.y, 0, hub.x, hub.y, r * 2.2);
      grad.addColorStop(0, isDark ? `${color}44` : `${color}22`);
      grad.addColorStop(0.45, isDark ? `${color}18` : `${color}0d`);
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(hub.x, hub.y, r * 2.2, 0, Math.PI * 2);
      ctx.fill();
    });

    // Update node positions
    nodes.forEach((n) => {
      if (!prefersReducedMotion) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
      }
    });

    // Synaptic connections
    ctx.lineWidth = isDark ? 1.05 : 0.85;
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < linkMaxDist) {
          const alpha = (1 - dist / linkMaxDist) * (isDark ? 0.42 : 0.18);
          const colA = palette[a.colorIdx % palette.length];
          const colB = palette[b.colorIdx % palette.length];
          const lineGrad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
          lineGrad.addColorStop(0, colA);
          lineGrad.addColorStop(1, colB);
          ctx.globalAlpha = alpha;
          ctx.strokeStyle = lineGrad;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    // Glowing synaptic nodes
    nodes.forEach((n) => {
      const glow = 0.65 + 0.35 * Math.sin(time * 0.0022 + n.phase);
      const col = palette[n.colorIdx % palette.length];
      ctx.globalAlpha = (isDark ? 0.85 : 0.35) * glow;
      ctx.fillStyle = col;
      ctx.shadowBlur = isDark ? 12 : 4;
      ctx.shadowColor = col;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

    if (!prefersReducedMotion) {
      animId = requestAnimationFrame(drawFrame);
    }
  }

  setupScene();
  drawFrame(0);

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (animId) cancelAnimationFrame(animId);
      setupScene();
      drawFrame(performance.now());
    }, 150);
  });
}
