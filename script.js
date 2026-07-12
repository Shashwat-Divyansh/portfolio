(function () {
  'use strict';

  const GH_USER = 'shashwat-divyansh';
  const SELF_REPO = 'portfolio';
  const PROFILE_URL = 'https://github.com/shashwat-divyansh';

  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = typeof window.gsap !== 'undefined';

  const LANG_COLORS = {
    JavaScript: '#f1e05a',
    TypeScript: '#3178c6',
    Python: '#3572A5',
    HTML: '#e34c26',
    CSS: '#563d7c',
    'C++': '#f34b7d',
    C: '#555555',
    Java: '#b07219',
    Shell: '#89e051',
    'Jupyter Notebook': '#DA5B0B',
    Go: '#00ADD8',
    Rust: '#dea584',
    Vue: '#41b883',
    PHP: '#4F5D95',
    Ruby: '#701516'
  };

  setYear();
  loadRepos();

  if (canHover) initCursor();

  if (hasGsap && !reduceMotion) {
    gsap.registerPlugin(ScrollTrigger);
    heroIntro();
    scrollReveals();
    if (canHover) initMagnetic();
  }

  function setYear() {
    const el = document.getElementById('year');
    if (el) el.textContent = new Date().getFullYear();
  }

  function initCursor() {
    const cursor = document.querySelector('.cursor');
    if (!cursor) return;
    const reticle = cursor.querySelector('.reticle');
    const coords = cursor.querySelector('.coords');
    document.documentElement.classList.add('custom-cursor');
    let overHover = false;

    window.addEventListener('mousemove', (e) => {
      cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      coords.textContent = `x:${pad(e.clientX)} y:${pad(e.clientY)}`;
      coords.classList.toggle('hidden', overHover);
    });

    document.addEventListener('mouseover', (e) => {
      if (e.target.closest('[data-hover]')) {
        overHover = true;
        reticle.classList.add('hover');
        coords.classList.add('hidden');
      }
    });

    document.addEventListener('mouseout', (e) => {
      const from = e.target.closest('[data-hover]');
      const to = e.relatedTarget && e.relatedTarget.closest
        ? e.relatedTarget.closest('[data-hover]')
        : null;
      if (from && !to) {
        overHover = false;
        reticle.classList.remove('hover');
        coords.classList.remove('hidden');
      }
    });

    document.addEventListener('mouseleave', () => { cursor.style.opacity = '0'; });
    document.addEventListener('mouseenter', () => { cursor.style.opacity = '1'; });
  }

  function pad(n) {
    return String(Math.max(0, Math.round(n))).padStart(4, '0');
  }

  function initMagnetic() {
    document.querySelectorAll('.magnetic').forEach((el) => {
      const xTo = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3' });
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * 0.3);
        yTo((e.clientY - (r.top + r.height / 2)) * 0.3);
      });
      el.addEventListener('mouseleave', () => { xTo(0); yTo(0); });
    });
  }

  function heroIntro() {
    gsap.timeline()
      .from('.hero-headline .word', { yPercent: 110, duration: 0.9, stagger: 0.04, ease: 'power4.out' }, 0.1)
      .from('.status', { y: 12, opacity: 0, duration: 0.6, ease: 'power3.out' }, 0.15)
      .from('.hero-sub', { y: 16, opacity: 0, duration: 0.7, ease: 'power3.out' }, 0.55)
      .from('.hero-cta', { y: 16, opacity: 0, duration: 0.7, ease: 'power3.out' }, 0.68);
  }

  function scrollReveals() {
    gsap.utils.toArray('main > section:not(.hero)').forEach((sec) => {
      gsap.from(sec, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: sec, start: 'top 80%', once: true }
      });
    });
  }

  async function loadRepos() {
    const grid = document.getElementById('repo-grid');
    if (!grid) return;
    renderSkeletons(grid);
    try {
      const res = await fetch(`https://api.github.com/users/${GH_USER}/repos?sort=updated&per_page=100`);
      if (!res.ok) {
        renderStatus(grid, res.status === 403 ? 'rate' : 'http');
        grid.setAttribute('aria-busy', 'false');
        return;
      }
      const data = await res.json();
      const repos = data
        .filter((r) => !r.fork)
        .filter((r) => r.name.toLowerCase() !== SELF_REPO)
        .sort((a, b) =>
          (b.stargazers_count - a.stargazers_count) ||
          (new Date(b.pushed_at) - new Date(a.pushed_at)))
        .slice(0, 6);
      grid.innerHTML = repos.length ? repos.map(repoCard).join('') : '';
      if (!repos.length) renderStatus(grid, 'empty');
      grid.setAttribute('aria-busy', 'false');
    } catch (err) {
      renderStatus(grid, 'network');
      grid.setAttribute('aria-busy', 'false');
    }
  }

  function renderSkeletons(grid) {
    const card = '<div class="repo-skeleton">' +
      '<span class="sk sk-title"></span>' +
      '<span class="sk sk-line"></span>' +
      '<span class="sk sk-line short"></span>' +
      '<span class="sk sk-meta"></span>' +
      '</div>';
    grid.innerHTML = card.repeat(6);
  }

  function repoCard(repo) {
    const lang = repo.language;
    const color = LANG_COLORS[lang] || 'var(--text-dim)';
    const desc = repo.description
      ? esc(repo.description)
      : 'No description yet — click through for the code.';
    const langHtml = lang
      ? `<span class="repo-lang"><span class="lang-dot" style="background:${color}" aria-hidden="true"></span>${esc(lang)}</span>`
      : '';
    const stars = repo.stargazers_count;
    return `<a class="repo-card" href="${esc(repo.html_url)}" target="_blank" rel="noopener noreferrer" data-hover>` +
      `<h3 class="repo-name">${esc(repo.name)}</h3>` +
      `<p class="repo-desc">${desc}</p>` +
      `<div class="repo-meta">${langHtml}` +
      `<span class="repo-stars" aria-label="${stars} stars"><span aria-hidden="true">★</span> ${stars}</span>` +
      `</div></a>`;
  }

  function renderStatus(grid, type) {
    const link = `<a href="${PROFILE_URL}" target="_blank" rel="noopener noreferrer">github.com/${GH_USER}</a>`;
    const messages = {
      rate: `GitHub API rate limit reached — view repos directly at ${link}`,
      network: `Couldn't reach GitHub right now — head to ${link}`,
      http: `GitHub sent back an unexpected response — try ${link}`,
      empty: `No public repos to list yet — see ${link}`
    };
    grid.innerHTML = `<p class="repo-status">${messages[type] || messages.network}</p>`;
  }

  function esc(str) {
    return String(str).replace(/[&<>"']/g, (c) => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
    ));
  }
})();