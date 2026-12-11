const state = {
  lang: localStorage.getItem("site-lang") || "vi",
  theme:
    localStorage.getItem("site-theme") ||
    (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"),
  track: "all",
  menuOpen: false,
};

const app = document.querySelector("#app");
const navEl = document.querySelector("#nav");

let stopHeroCanvas = null;
let typewriterTimer = null;

const SKILL_ICON_KEYS = [
  "simulators",
  "assets",
  "twins",
  "multiphysics",
  "software",
  "testing",
];

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
  });
}

function text(field) {
  if (field == null) return "";
  if (typeof field === "string") return field;
  return field[state.lang] || field.vi || field.en || "";
}

function list(field) {
  if (Array.isArray(field)) return field;
  if (field && Array.isArray(field[state.lang])) return field[state.lang];
  return [];
}

function applyChrome() {
  document.documentElement.lang = state.lang;
  document.documentElement.dataset.theme = state.theme;
  localStorage.setItem("site-lang", state.lang);
  localStorage.setItem("site-theme", state.theme);
  const role = list(SITE.roles)[0] || "";
  const fullName = text(SITE.name);
  document.title = role ? `${fullName} | ${role}` : fullName;
}

function tagHtml(tags) {
  return (tags || [])
    .map((tag) => `<li>${esc(tag)}</li>`)
    .join("");
}

function pointsHtml(points) {
  const items = list(points);
  if (!items.length) return "";
  return `<ul class="points">${items.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>`;
}

function themeIcon(isDark) {
  return isDark
    ? `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`
    : `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
}

function renderNav() {
  const links = SITE.nav
    .map(
      (item) =>
        `<a class="nav-link" href="#${esc(item.id)}" data-nav>${esc(text(item))}</a>`,
    )
    .join("");

  navEl.innerHTML = `
    <div class="navbar-wrapper">
      <div class="left-nav">
        <a class="brand-pill" href="#top">${esc(SITE.brand || text(SITE.name))}</a>
        ${
          SITE.resume
            ? `<a class="resume-pill" href="${esc(SITE.resume)}" target="_blank" rel="noreferrer">${
                state.lang === "vi" ? "CV" : "Resume"
              }</a>`
            : ""
        }
      </div>
      <button class="menu" type="button" aria-expanded="${state.menuOpen}" aria-controls="nav-links">
        <span class="sr">${state.lang === "vi" ? "Mở menu" : "Open menu"}</span>
        <span></span><span></span><span></span>
      </button>
      <nav class="center-nav ${state.menuOpen ? "open" : ""}" id="nav-links" aria-label="Primary">
        <div class="links-wrapper">
          ${links}
          <button class="nav-pill" type="button" data-lang="${state.lang === "vi" ? "en" : "vi"}" title="Switch language">
            ${state.lang === "vi" ? "EN" : "VI"}
          </button>
          <button class="nav-pill theme-btn" type="button" data-theme-toggle aria-label="Toggle theme">
            ${themeIcon(state.theme === "dark")}
          </button>
        </div>
      </nav>
    </div>
  `;
}

function renderProjectsList() {
  const items = SITE.projects.items.filter((item) => {
    if (state.track === "all") return true;
    if (state.track === "shipped" || state.track === "roadmap") {
      return item.group === state.track;
    }
    return (item.tracks || []).includes(state.track);
  });

  return items
    .map((item, visibleIdx) => {
      const statusKey = item.status || "planned";
      const statusText = text(SITE.statusLabels[statusKey] || SITE.statusLabels.planned);
      const trackPills = list(item.trackLabels)
        .map((label) => `<span class="eyebrow-pill">${esc(label)}</span>`)
        .join("");
      const visualKey = item.visual || "cadPipeline";
      const reverse = visibleIdx % 2 === 1 ? "is-reversed" : "";

      const links = [];
      if (item.repo) {
        links.push(
          `<a class="btn-inline" href="${esc(item.repo)}" target="_blank" rel="noreferrer">${esc(
            text(SITE.projects.repoLabel),
          )} &rarr;</a>`,
        );
      }
      if (item.demo) {
        links.push(
          `<a class="btn-inline btn-demo" href="${esc(item.demo)}" target="_blank" rel="noreferrer">${esc(
            text(SITE.projects.demoLabel),
          )} &#9654;</a>`,
        );
      }

      return `
        <article class="showcase-card ${reverse} reveal">
          <div class="showcase-media">
            ${VISUALS.mediaPanel(visualKey, item.media, esc(text(item.title)))}
            <span class="media-badge">${esc(item.number)}</span>
          </div>
          <div class="showcase-copy">
            <div class="showcase-top">
              <div class="track-pills">${trackPills}</div>
              <span class="status status-${esc(statusKey)}">${esc(statusText)}</span>
            </div>
            <h3>${esc(text(item.title))}</h3>
            <p class="showcase-summary">${esc(text(item.summary))}</p>
            ${pointsHtml(item.deliverables)}
            <p class="validation">
              <strong>${esc(text(SITE.projects.validationLabel))}:</strong>
              ${esc(text(item.validation))}
            </p>
            <div class="showcase-foot">
              <ul class="tags">${tagHtml(item.tags)}</ul>
              ${links.length ? `<div class="inline-links">${links.join("")}</div>` : ""}
            </div>
          </div>
        </article>`;
    })
    .join("");
}

function startTypewriter() {
  if (typewriterTimer) {
    window.clearTimeout(typewriterTimer);
    typewriterTimer = null;
  }
  const el = document.querySelector("#hero-typewriter");
  const roles = list(SITE.roles);
  if (!el || !roles.length) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) {
    el.textContent = roles[0];
    return;
  }

  let wordIdx = 0;
  let charIdx = roles[0].length;
  let deleting = false;
  el.textContent = roles[0];

  function tick() {
    const word = roles[wordIdx];
    if (!deleting) {
      if (charIdx < word.length) {
        charIdx += 1;
        el.textContent = word.slice(0, charIdx);
        typewriterTimer = window.setTimeout(tick, 62);
      } else {
        deleting = true;
        typewriterTimer = window.setTimeout(tick, 2200);
      }
    } else if (charIdx > 0) {
      charIdx -= 1;
      el.textContent = word.slice(0, charIdx);
      typewriterTimer = window.setTimeout(tick, 34);
    } else {
      deleting = false;
      wordIdx = (wordIdx + 1) % roles.length;
      typewriterTimer = window.setTimeout(tick, 120);
    }
  }

  typewriterTimer = window.setTimeout(() => {
    deleting = true;
    tick();
  }, 2400);
}

function observeReveals() {
  const nodes = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) return;
  const vh = window.innerHeight || 900;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove("is-hidden");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.02, rootMargin: "80px 0px 80px 0px" },
  );
  nodes.forEach((n) => {
    const rect = n.getBoundingClientRect();
    if (rect.top > vh + 60) {
      n.classList.add("is-hidden");
      io.observe(n);
    } else {
      n.classList.remove("is-hidden");
    }
  });
}

function renderPage() {
  if (stopHeroCanvas) {
    stopHeroCanvas();
    stopHeroCanvas = null;
  }

  const rolePills = (SITE.rolePills || [])
    .map((pill) => `<li>${esc(pill)}</li>`)
    .join("");

  const currentJob = SITE.experience?.current;
  const currentShowcases = (currentJob?.highlights || [])
    .map((block, idx) => {
      const reverse = idx % 2 === 1 ? "is-reversed" : "";
      const visualKey = block.visual || "cadPipeline";
      return `
        <article class="showcase-card ${reverse} reveal">
          <div class="showcase-media">
            ${VISUALS.mediaPanel(visualKey, block.media, esc(text(block.title)))}
          </div>
          <div class="showcase-copy">
            <span class="eyebrow-pill">${esc(text(currentJob.dates))}</span>
            <h3>${esc(text(block.title))}</h3>
            <p class="showcase-summary">${esc(text(block.body))}</p>
            ${pointsHtml(block.points)}
            <ul class="tags">${tagHtml(block.tags)}</ul>
          </div>
        </article>`;
    })
    .join("");

  const prevJobs = (SITE.experience?.previous || [])
    .map((job) => {
      const orgTitle = esc(text(job.org));
      const orgHtml = job.orgHref
        ? `<a class="timeline-org-link" href="${esc(job.orgHref)}" target="_blank" rel="noreferrer">${orgTitle} &nearr;</a>`
        : orgTitle;
      return `
        <article class="timeline-card reveal">
          <div class="timeline-head">
            <div>
              <p class="timeline-org">${orgHtml}</p>
              <h3>${esc(text(job.role))}</h3>
            </div>
            <span class="timeline-date">${esc(text(job.dates))}</span>
          </div>
          <p class="timeline-summary">${esc(text(job.summary))}</p>
          ${pointsHtml(job.points)}
          <ul class="tags">${tagHtml(job.tags)}</ul>
        </article>`;
    })
    .join("");

  const focusCards = SITE.focus.items
    .map(
      (pillar) => `
      <article class="focus-card reveal">
        <span class="pillar-num">${esc(pillar.index)}</span>
        <h3>${esc(text(pillar.title))}</h3>
        <p>${esc(text(pillar.summary))}</p>
        ${pointsHtml(pillar.points)}
        <ul class="tags">${tagHtml(pillar.tags)}</ul>
      </article>`,
    )
    .join("");

  const filters = SITE.trackFilters
    .map(
      (f) => `
      <button
        type="button"
        class="filter-btn ${state.track === f.id ? "on" : ""}"
        data-track="${esc(f.id)}"
      >
        ${esc(text(f))}
      </button>`,
    )
    .join("");

  const educationCards = (SITE.education?.items || [])
    .map(
      (edu) => `
      <article class="edu-card reveal">
        <div class="timeline-head">
          <div>
            <p class="timeline-org">${esc(text(edu.school))}</p>
            <h3>${esc(text(edu.degree))}</h3>
          </div>
          <div class="edu-badges">
            <span class="timeline-date">${esc(text(edu.dates))}</span>
            ${edu.gpa ? `<span class="eyebrow-pill">${esc(edu.gpa)}</span>` : ""}
          </div>
        </div>
        <p class="timeline-summary">${esc(text(edu.detail))}</p>
        <ul class="tags">${tagHtml(list(edu.courses))}</ul>
      </article>`,
    )
    .join("");

  const skills = SITE.skills.groups
    .map((group, idx) => {
      const iconKey = SKILL_ICON_KEYS[idx % SKILL_ICON_KEYS.length];
      return `
      <article class="skill-item reveal">
        <div class="skill-icon">${VISUALS.skillIcons[iconKey] || ""}</div>
        <h3>${esc(text(group.title))}</h3>
        <p>${esc((group.items || []).join(" · "))}</p>
      </article>`;
    })
    .join("");

  const heroStyle = SITE.heroImage
    ? `style="background-image: linear-gradient(180deg, rgba(10,15,28,0.45), rgba(10,15,28,0.86)), url('${esc(SITE.heroImage)}')"`
    : "";

  app.innerHTML = `
    <section class="hero-banner" id="top" ${heroStyle}>
      <canvas class="hero-canvas" id="hero-canvas" aria-hidden="true"></canvas>
      <div class="hero-vignette" aria-hidden="true"></div>
      <div class="hero-inner">
        <ul class="hero-pills">${rolePills}</ul>
        <h1 class="hero-name">
          <span class="hero-greet">${esc(text(SITE.greeting))}</span> <span class="hero-fullname">${esc(text(SITE.name))}</span>
        </h1>
        <p class="hero-role-line">
          <span>${state.lang === "vi" ? "Tôi là " : "I am a "}</span>
          <span class="hero-specialty" id="hero-typewriter">${esc(list(SITE.roles)[0] || "")}</span><span class="cursor" aria-hidden="true">|</span>
        </p>
        <p class="hero-summary">${esc(text(SITE.intro))}</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#projects">${esc(text(SITE.heroCta.projects))}</a>
          ${
            SITE.resume
              ? `<a class="btn btn-glass" href="${esc(SITE.resume)}" target="_blank" rel="noreferrer">${esc(
                  text(SITE.heroCta.resume),
                )}</a>`
              : ""
          }
          <a class="btn btn-glass" href="${esc(SITE.github)}" target="_blank" rel="noreferrer">${esc(text(SITE.heroCta.github))}</a>
        </div>
      </div>
      <a class="scroll-cue" href="#experience" aria-label="Scroll down">
        <span></span>
      </a>
    </section>

    <div class="page-body">
      ${
        currentJob
          ? `<section class="section" id="experience">
        <div class="section-head reveal">
          <p class="section-kicker">${esc(text(SITE.experience.kicker))}</p>
          <h2>${esc(text(SITE.experience.title))}</h2>
          <p class="section-accent">${esc(text(currentJob.org))} · ${esc(text(currentJob.role))}</p>
          <p class="section-lead">${esc(text(currentJob.summary))}</p>
        </div>
        <div class="showcase-stack">${currentShowcases}</div>
        ${
          prevJobs
            ? `<div class="sub-block">
          <p class="sub-block-label">${esc(text(SITE.experience.previousTitle))}</p>
          <div class="timeline-stack">${prevJobs}</div>
        </div>`
            : ""
        }
      </section>`
          : ""
      }

      <section class="section" id="focus">
        <div class="section-head reveal">
          <p class="section-kicker">${esc(text(SITE.focus.kicker))}</p>
          <h2>${esc(text(SITE.focus.title))}</h2>
          <p class="section-lead">${esc(text(SITE.focus.subtitle))}</p>
        </div>
        <div class="pillars">${focusCards}</div>
      </section>

      <section class="section" id="projects">
        <div class="section-head reveal">
          <p class="section-kicker">${esc(text(SITE.projects.kicker))}</p>
          <h2>${esc(text(SITE.projects.title))}</h2>
          <p class="section-lead">${esc(text(SITE.projects.subtitle))}</p>
        </div>
        <div class="filters" role="group" aria-label="Filter projects">
          ${filters}
        </div>
        <div class="showcase-stack" id="project-list">
          ${renderProjectsList()}
        </div>
      </section>

      ${
        educationCards
          ? `<section class="section" id="education">
        <div class="section-head reveal">
          <p class="section-kicker">${esc(text(SITE.education.kicker))}</p>
          <h2>${esc(text(SITE.education.title))}</h2>
        </div>
        <div class="timeline-stack">${educationCards}</div>
      </section>`
          : ""
      }

      <section class="section" id="skills">
        <div class="section-head reveal">
          <p class="section-kicker">${esc(text(SITE.skills.kicker))}</p>
          <h2>${esc(text(SITE.skills.title))}</h2>
        </div>
        <div class="skills-grid">${skills}</div>
      </section>

      <footer class="footer-section reveal" id="contact">
        <div class="footer-card">
          <p class="section-kicker">${esc(text(SITE.contact.kicker))}</p>
          <h2>${esc(text(SITE.contact.title))}</h2>
          <p class="footer-lead">${esc(text(SITE.contact.body))}</p>
          <div class="footer-links">
            ${SITE.email ? `<a class="btn btn-primary" href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>` : ""}
            ${
              SITE.resume
                ? `<a class="btn btn-outline" href="${esc(SITE.resume)}" target="_blank" rel="noreferrer">${esc(
                    text(SITE.heroCta.resume),
                  )}</a>`
                : ""
            }
            ${SITE.linkedin ? `<a class="btn btn-outline" href="${esc(SITE.linkedin)}" target="_blank" rel="noreferrer">${esc(SITE.linkedinLabel || "LinkedIn")}</a>` : ""}
            <a class="btn btn-outline" href="${esc(SITE.github)}" target="_blank" rel="noreferrer">${esc(SITE.githubLabel)}</a>
          </div>
          <p class="footer-copy">&copy; ${new Date().getFullYear()} ${esc(text(SITE.name))} · Robotics Simulation &amp; Digital Twins</p>
        </div>
      </footer>
    </div>
  `;

  stopHeroCanvas = VISUALS.mountHeroCanvas(document.querySelector("#hero-canvas"));
  startTypewriter();
  observeReveals();
}

function render() {
  applyChrome();
  renderNav();
  renderPage();
}

navEl.addEventListener("click", (event) => {
  const langButton = event.target.closest("[data-lang]");
  if (langButton) {
    state.lang = langButton.dataset.lang;
    state.menuOpen = false;
    render();
    return;
  }

  if (event.target.closest("[data-theme-toggle]")) {
    state.theme = state.theme === "dark" ? "light" : "dark";
    render();
    return;
  }

  if (event.target.closest(".menu")) {
    state.menuOpen = !state.menuOpen;
    renderNav();
    return;
  }

  if (event.target.closest("[data-nav]")) {
    state.menuOpen = false;
    renderNav();
  }
});

app.addEventListener("click", (event) => {
  const trackBtn = event.target.closest("[data-track]");
  if (!trackBtn) return;
  state.track = trackBtn.dataset.track;
  document.querySelectorAll("[data-track]").forEach((btn) => {
    btn.classList.toggle("on", btn.dataset.track === state.track);
  });
  const listEl = document.querySelector("#project-list");
  if (listEl) {
    listEl.innerHTML = renderProjectsList();
    observeReveals();
  }
});

render();

if (window.location.hash) {
  const target = document.querySelector(window.location.hash);
  if (target) {
    target.scrollIntoView({ behavior: "instant" });
    observeReveals();
  }
}
