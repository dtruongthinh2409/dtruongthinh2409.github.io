const state = {
  lang: localStorage.getItem("site-lang") || "vi",
  theme:
    localStorage.getItem("site-theme") ||
    (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"),
  menuOpen: false,
  roleIndex: 0,
};

const app = document.querySelector("#app");
const navEl = document.querySelector("#nav");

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
  document.title = role ? `${SITE.name} | ${role}` : SITE.name;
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

function renderNav() {
  const links = SITE.nav
    .map(
      (item) =>
        `<a href="#${esc(item.id)}" data-nav>${esc(text(item))}</a>`,
    )
    .join("");

  navEl.innerHTML = `
    <a class="brand" href="#top">${esc(SITE.name)}</a>
    <button class="menu" type="button" aria-expanded="${state.menuOpen}" aria-controls="nav-links">
      <span class="sr">${state.lang === "vi" ? "Mở menu" : "Open menu"}</span>
      <span></span><span></span><span></span>
    </button>
    <div class="nav-links ${state.menuOpen ? "open" : ""}" id="nav-links">
      ${links}
      <div class="toggles">
        <div class="seg" role="group" aria-label="Language">
          <button type="button" data-lang="vi" class="${state.lang === "vi" ? "on" : ""}">VI</button>
          <button type="button" data-lang="en" class="${state.lang === "en" ? "on" : ""}">EN</button>
        </div>
        <button class="theme" type="button" data-theme-toggle>
          ${state.theme === "dark" ? (state.lang === "vi" ? "Sáng" : "Light") : state.lang === "vi" ? "Tối" : "Dark"}
        </button>
      </div>
    </div>
  `;
}

function renderPage() {
  const roles = list(SITE.roles);
  const role = roles[state.roleIndex % Math.max(roles.length, 1)] || "";

  const work = SITE.work.items
    .map((job) => {
      const highlights = (job.highlights || [])
        .map(
          (block) => `
          <article class="block">
            <h3>${esc(text(block.title))}</h3>
            <p>${esc(text(block.body))}</p>
            ${pointsHtml(block.points)}
            <ul class="tags">${tagHtml(block.tags)}</ul>
          </article>`,
        )
        .join("");

      return `
        <section class="job">
          <header class="job-head">
            <div>
              <p class="org">${esc(text(job.org))}</p>
              <h3>${esc(text(job.role))}</h3>
            </div>
            <p class="dates">${esc(text(job.dates))}</p>
          </header>
          <p class="summary">${esc(text(job.summary))}</p>
          <div class="blocks">${highlights}</div>
        </section>`;
    })
    .join("");

  const schools = SITE.education.items
    .map(
      (item) => `
      <article class="card">
        <header class="job-head">
          <div>
            <p class="org">${esc(text(item.school))}</p>
            <h3>${esc(text(item.degree))}</h3>
          </div>
          <p class="dates">${esc(text(item.dates))}</p>
        </header>
        <p>${esc(text(item.detail))}</p>
      </article>`,
    )
    .join("");

  const writing = SITE.writing.items
    .map((item) => {
      const title = esc(text(item.title));
      const heading = item.href
        ? `<a href="${esc(item.href)}" target="_blank" rel="noreferrer">${title}</a>`
        : title;
      return `
        <li class="write">
          <h3>${heading}</h3>
          <p>${esc(text(item.venue))}</p>
        </li>`;
    })
    .join("");

  const projects = SITE.projects.items
    .map(
      (item) => `
      <article class="card project">
        <p class="label">${esc(text(item.label))}</p>
        <h3>${esc(text(item.title))}</h3>
        <p class="meta">${esc(text(item.meta))}</p>
        <p>${esc(text(item.body))}</p>
      </article>`,
    )
    .join("");

  const skills = SITE.skills.groups
    .map(
      (group) => `
      <article class="card skill">
        <h3>${esc(text(group.title))}</h3>
        <ul class="tags">${tagHtml(group.items)}</ul>
      </article>`,
    )
    .join("");

  app.innerHTML = `
    <section class="hero" id="top">
      <p class="eyebrow">${esc(text(SITE.greeting))}</p>
      <h1>${esc(SITE.name)}</h1>
      <p class="role" aria-live="polite">${esc(role)}</p>
      <p class="lede">${esc(text(SITE.intro))}</p>
    </section>

    <section id="work">
      <p class="kicker">${esc(text(SITE.work.kicker))}</p>
      <h2>${esc(text(SITE.work.title))}</h2>
      ${work}
    </section>

    <section id="education">
      <p class="kicker">${esc(text(SITE.education.kicker))}</p>
      <h2>${esc(text(SITE.education.title))}</h2>
      <div class="stack">${schools}</div>
    </section>

    <section id="writing">
      <p class="kicker">${esc(text(SITE.writing.kicker))}</p>
      <h2>${esc(text(SITE.writing.title))}</h2>
      <ol class="writes">${writing}</ol>
    </section>

    <section id="projects">
      <p class="kicker">${esc(text(SITE.projects.kicker))}</p>
      <h2>${esc(text(SITE.projects.title))}</h2>
      <div class="grid">${projects}</div>
    </section>

    <section id="skills">
      <p class="kicker">${esc(text(SITE.skills.kicker))}</p>
      <h2>${esc(text(SITE.skills.title))}</h2>
      <div class="grid">${skills}</div>
    </section>

    <section id="contact" class="contact">
      <p class="kicker">${esc(text(SITE.contact.kicker))}</p>
      <h2>${esc(text(SITE.contact.title))}</h2>
      <p class="lede">${esc(text(SITE.contact.body))}</p>
      <p class="contact-links">
        <a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>
        <a href="${esc(SITE.github)}" target="_blank" rel="noreferrer">${esc(SITE.githubLabel)}</a>
      </p>
    </section>
  `;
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

render();

window.setInterval(() => {
  const roles = list(SITE.roles);
  if (roles.length < 2) return;
  state.roleIndex = (state.roleIndex + 1) % roles.length;
  const roleEl = document.querySelector(".role");
  if (roleEl) roleEl.textContent = roles[state.roleIndex];
}, 2400);
