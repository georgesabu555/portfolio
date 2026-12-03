/*
 * PROJECTS
 * --------
 * To add a real project, replace one of the placeholder entries below
 * (or add a new one) and set:
 *   placeholder: false
 *   status:      'Live' | 'In progress' | anything short
 *   github:      'https://github.com/georgesabu555/<repo>'
 *   demo:        'https://...'   (leave '' if there is no live demo)
 */
const projects = [
  {
    placeholder: false,
    title: 'OrderFlow API',
    description: 'Order and inventory REST API that prevents overselling under concurrent load using row-level locks, with idempotent order creation, RFC 9457 error responses, Flyway migrations and 20 automated tests including a concurrency test.',
    tags: ['Java 21', 'Spring Boot 4', 'JPA', 'MySQL', 'Docker', 'GitHub Actions'],
    status: 'In progress',
    github: 'https://github.com/georgesabu555/orderflow-api',
    demo: ''
  },
  {
    placeholder: true,
    title: 'Project coming soon',
    description: 'A FinTech-style microservice demonstrating resilience patterns, caching and secure API integration.',
    tags: ['Microservices', 'Resilience4j', 'Redis'],
    status: 'Coming soon',
    github: '',
    demo: ''
  },
  {
    placeholder: true,
    title: 'Project coming soon',
    description: 'A full-stack application with an Angular frontend and a Spring Boot API, packaged with Docker.',
    tags: ['Angular', 'Spring Boot', 'Docker'],
    status: 'Coming soon',
    github: '',
    demo: ''
  }
];

const ICON_CODE = '<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>';
const ICON_CLOCK = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function isSafeUrl(url) {
  return typeof url === 'string' && /^https:\/\//.test(url);
}

function linkButton(label, url, primary) {
  const a = el('a', 'btn ' + (primary ? 'btn-primary' : 'btn-ghost'), label);
  if (isSafeUrl(url)) {
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener';
  } else {
    a.setAttribute('aria-disabled', 'true');
    a.title = 'Available soon';
  }
  return a;
}

function renderProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  projects.forEach(function (p) {
    const card = el('article', 'project-card' + (p.placeholder ? ' placeholder' : ''));

    const top = el('div', 'project-top');
    const icon = el('div', 'project-icon');
    icon.innerHTML = p.placeholder ? ICON_CLOCK : ICON_CODE;
    const status = el('span', 'status' + (/live/i.test(p.status) ? ' live' : ''), p.status || '');
    top.append(icon, status);

    const title = el('h3', null, p.title);
    const desc = el('p', null, p.description);

    const tags = el('ul', 'tags');
    (p.tags || []).forEach(function (t) { tags.append(el('li', null, t)); });

    const links = el('div', 'project-links');
    links.append(linkButton('Source', p.github, false));
    if (p.demo || p.placeholder) links.append(linkButton('Live demo', p.demo, true));

    card.append(top, title, desc, tags, links);
    grid.append(card);
  });
}

/* ===== Theme toggle (remembers the choice when storage is available) ===== */
function initTheme() {
  const root = document.documentElement;
  let saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) { saved = null; }
  if (saved === 'dark' || saved === 'light') {
    root.setAttribute('data-theme', saved);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    root.setAttribute('data-theme', 'dark');
  } else {
    root.setAttribute('data-theme', 'light');
  }

  const btn = document.querySelector('.theme-toggle');
  if (!btn) return;
  btn.addEventListener('click', function () {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) { /* storage unavailable: theme still switches */ }
  });
}

/* ===== Mobile menu ===== */
function initNav() {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.getElementById('nav-links');
  if (!toggle || !links) return;

  toggle.addEventListener('click', function () {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  links.addEventListener('click', function (e) {
    if (e.target.closest('a')) {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
    }
  });
}

document.addEventListener('DOMContentLoaded', function () {
  initTheme();
  initNav();
  renderProjects();
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
});
