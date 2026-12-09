(() => {
  const CACHE_KEY = 'ay2415_gh_cache_v4';
  const CACHE_TTL_MS = 30 * 60 * 1000;

  const state = {
    data: JSON.parse(JSON.stringify(window.PORTFOLIO_DATA || { username: 'ay2415', repos: [] })),
    featuredRole: 'All',
    roleFilter: 'All',
    search: '',
    includeSmall: false,
    syncing: false
  };

  const SUBSTANTIAL_EXCLUDE = new Set([
    'calculator', 'login', 'countdown-timer', 'temperature-converter', 'oibsip', 'python-'
  ]);

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatDate(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleDateString('en-IE', { year: 'numeric', month: 'short' });
  }

  function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove('show'), 2300);
  }

  function initTheme() {
    const html = document.documentElement;
    const saved = localStorage.getItem('portfolio_theme');
    html.setAttribute('data-theme', saved === 'dark' ? 'dark' : 'light');

    document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        const next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        html.setAttribute('data-theme', next);
        localStorage.setItem('portfolio_theme', next);
      });
    });
  }

  function initChrome() {
    const navbar = document.getElementById('navbar');
    const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
    const sections = navLinks
      .map(link => document.querySelector(link.getAttribute('href')))
      .filter(Boolean);

    const onScroll = () => {
      navbar?.classList.toggle('scrolled', window.scrollY > 12);
      if (sections.length) {
        const scrollPos = window.scrollY + 140;
        let activeId = '';
        for (const sec of sections) {
          if (sec.offsetTop <= scrollPos) activeId = `#${sec.id}`;
        }
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === activeId);
        });
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const drawer = document.getElementById('mobileDrawer');
    const openBtn = document.getElementById('mobileMenuBtn');
    const closeBtn = document.getElementById('mobileCloseBtn');
    if (drawer && openBtn && closeBtn) {
      openBtn.addEventListener('click', () => drawer.classList.add('open'));
      closeBtn.addEventListener('click', () => drawer.classList.remove('open'));
      drawer.addEventListener('click', e => {
        if (e.target === drawer || e.target.tagName === 'A') drawer.classList.remove('open');
      });
    }

    window.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        document.getElementById('projectModal')?.classList.remove('open');
        drawer?.classList.remove('open');
      }
    });
  }

  function renderFeatured() {
    const grid = document.getElementById('featuredGrid');
    if (!grid) return;

    let featured = (state.data.repos || []).filter(r => r.featured);
    if (state.featuredRole !== 'All') {
      featured = featured.filter(r => (r.roles || [r.role]).includes(state.featuredRole));
    }

    grid.innerHTML = featured.map((repo, idx) => {
      const badgeClass = repo.badge?.toLowerCase().includes('patent') ? 'patent' : '';
      const isLead = state.featuredRole === 'All' && idx === 0 && repo.name === 'organiclink';

      if (isLead) {
        return `
          <article class="project-card lead-card">
            <div>
              <span class="pill-badge ${badgeClass}">${escapeHtml(repo.badge || repo.role)}</span>
              <h3 class="card-title">${escapeHtml(repo.title)}</h3>
              <p class="card-summary" style="margin-bottom:1.15rem">${escapeHtml(repo.summary)}</p>
              <div class="card-meta-stack" style="margin-bottom:1.25rem">${escapeHtml((repo.tags || []).slice(0, 6).join(' · '))}</div>
              <div class="card-actions">
                <button type="button" class="text-link" data-open-project="${escapeHtml(repo.name)}">Read how it works →</button>
                <a href="${escapeHtml(repo.html_url)}" target="_blank" rel="noopener noreferrer" class="text-link">GitHub ↗</a>
              </div>
            </div>
            <div class="lead-aside" aria-label="OrganicLink key results">
              <div class="lead-metric-row"><span>Training dataset</span><strong>48,817 images</strong></div>
              <div class="lead-metric-row"><span>Product classification</span><strong>96.8% accuracy</strong></div>
              <div class="lead-metric-row"><span>Freshness grading</span><strong>98.3% accuracy</strong></div>
              <div class="lead-metric-row"><span>Backend routers</span><strong>17 FastAPI routers</strong></div>
              <div class="lead-metric-row"><span>Cloud deployment</span><strong>Microsoft Azure</strong></div>
            </div>
          </article>
        `;
      }

      return `
        <article class="project-card">
          <div>
            <span class="pill-badge ${badgeClass}">${escapeHtml(repo.badge || repo.role)}</span>
            <h3 class="card-title">${escapeHtml(repo.title)}</h3>
            <p class="card-summary">${escapeHtml(repo.summary)}</p>
          </div>
          <div>
            <div class="card-meta-stack">${escapeHtml((repo.tags || []).slice(0, 5).join(' · '))}</div>
            <div class="card-actions">
              <button type="button" class="text-link" data-open-project="${escapeHtml(repo.name)}">Read how it works →</button>
              ${repo.html_url ? `<a href="${escapeHtml(repo.html_url)}" target="_blank" rel="noopener noreferrer" class="text-link">GitHub ↗</a>` : `<span style="font-size:0.84rem;color:var(--muted)">Case Study</span>`}
            </div>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-open-project]').forEach(btn => {
      btn.addEventListener('click', () => openProjectModal(btn.dataset.openProject));
    });
  }

  function renderCatalog() {
    const grid = document.getElementById('catalogGrid');
    const countEl = document.getElementById('catalogCount');
    if (!grid) return;

    const q = state.search.trim().toLowerCase();
    const list = (state.data.repos || []).filter(r => {
      if (!state.includeSmall && !q && SUBSTANTIAL_EXCLUDE.has(r.name.toLowerCase())) {
        return false;
      }
      if (state.roleFilter !== 'All') {
        const roles = r.roles || [r.role];
        if (!roles.includes(state.roleFilter)) return false;
      }
      if (q) {
        const hay = [r.name, r.title, r.summary, r.language, ...(r.tags || [])].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    }).sort((a, b) => Number(b.featured) - Number(a.featured) || new Date(b.pushed_at || 0) - new Date(a.pushed_at || 0));

    if (countEl) {
      countEl.textContent = `Showing ${list.length} projects across GitHub and case studies`;
    }

    if (!list.length) {
      grid.innerHTML = `<p style="color:var(--muted)">No projects matched "${escapeHtml(state.search)}".</p>`;
      return;
    }

    grid.innerHTML = list.map(repo => {
      const badgeClass = repo.badge?.toLowerCase().includes('patent') ? 'patent' : '';
      return `
        <article class="project-card">
          <div>
            ${repo.badge ? `<span class="pill-badge ${badgeClass}">${escapeHtml(repo.badge)}</span>` : `<span class="pill-badge">${escapeHtml(repo.role)}</span>`}
            <h3 class="card-title">${escapeHtml(repo.title)}</h3>
            <p class="card-summary">${escapeHtml(repo.summary)}</p>
          </div>
          <div>
            <div class="card-meta-stack">${escapeHtml((repo.tags || []).slice(0, 5).join(' · '))}${repo.pushed_at ? ` · Updated ${escapeHtml(formatDate(repo.pushed_at))}` : ''}</div>
            <div class="card-actions">
              <button type="button" class="text-link" data-open-project="${escapeHtml(repo.name)}">Details →</button>
              <div style="display:flex;gap:1rem">
                ${repo.homepage ? `<a href="${escapeHtml(repo.homepage)}" target="_blank" rel="noopener noreferrer" class="text-link">Live Demo ↗</a>` : ''}
                ${repo.html_url ? `<a href="${escapeHtml(repo.html_url)}" target="_blank" rel="noopener noreferrer" class="text-link">GitHub ↗</a>` : ''}
              </div>
            </div>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-open-project]').forEach(btn => {
      btn.addEventListener('click', () => openProjectModal(btn.dataset.openProject));
    });
  }

  function openProjectModal(repoName) {
    const repo = (state.data.repos || []).find(r => r.name === repoName);
    const backdrop = document.getElementById('projectModal');
    const body = document.getElementById('projectModalBody');
    if (!repo || !backdrop || !body) return;

    const badgeClass = repo.badge?.toLowerCase().includes('patent') ? 'patent' : '';
    body.innerHTML = `
      <div class="modal-head">
        <div>
          <span class="pill-badge ${badgeClass}" style="margin-bottom:0.6rem">${escapeHtml(repo.badge || repo.role)}</span>
          <h2 class="card-title" style="font-size:1.5rem;margin-bottom:0.2rem">${escapeHtml(repo.title)}</h2>
          <div style="font-size:0.86rem;color:var(--muted)">${repo.html_url ? `ay2415/${escapeHtml(repo.name)}` : 'Project Case Study'}${repo.pushed_at ? ` · Updated ${escapeHtml(formatDate(repo.pushed_at))}` : ''}</div>
        </div>
        <button type="button" class="icon-btn" id="closeModalBtn" aria-label="Close">✕</button>
      </div>

      <p class="card-summary">${escapeHtml(repo.summary)}</p>

      ${repo.problem ? `
        <div class="detail-section">
          <h4>The Problem</h4>
          <p>${escapeHtml(repo.problem)}</p>
        </div>
      ` : ''}

      ${repo.solution ? `
        <div class="detail-section">
          <h4>What I Built</h4>
          <p>${escapeHtml(repo.solution)}</p>
        </div>
      ` : ''}

      ${repo.highlights?.length ? `
        <div class="detail-section">
          <h4>Key Highlights</h4>
          <ul class="timeline-bullets">
            ${repo.highlights.map(h => `<li>${escapeHtml(h)}</li>`).join('')}
          </ul>
        </div>
      ` : ''}

      <div class="detail-section">
        <h4>Tools Used</h4>
        <p>${escapeHtml((repo.tags || []).join(' · '))}</p>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:0.85rem;margin-top:1.75rem">
        ${repo.html_url ? `<a href="${escapeHtml(repo.html_url)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">View Repository on GitHub ↗</a>` : ''}
        ${repo.homepage ? `<a href="${escapeHtml(repo.homepage)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Open Live Demo ↗</a>` : ''}
      </div>
    `;

    backdrop.classList.add('open');
    document.getElementById('closeModalBtn')?.addEventListener('click', () => backdrop.classList.remove('open'));
  }

  async function syncGitHubLive(force = false) {
    if (state.syncing) return;

    if (!force) {
      try {
        const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
        if (cached && Date.now() - cached.ts < CACHE_TTL_MS && cached.repos?.length) {
          mergeLiveRepos(cached.user, cached.repos);
          return;
        }
      } catch (_) {}
    }

    state.syncing = true;
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch('https://api.github.com/users/ay2415'),
        fetch('https://api.github.com/users/ay2415/repos?per_page=100&sort=updated')
      ]);
      if (!userRes.ok || !reposRes.ok) throw new Error('API unavailable');
      const [user, repos] = await Promise.all([userRes.json(), reposRes.json()]);
      localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), user, repos }));
      mergeLiveRepos(user, repos);
      if (force) showToast('Updated from GitHub');
    } catch (_) {
      if (force) showToast('Showing saved GitHub snapshot');
    } finally {
      state.syncing = false;
    }
  }

  function mergeLiveRepos(user, liveRepos) {
    if (!Array.isArray(liveRepos)) return;
    const existingMap = new Map((state.data.repos || []).map(r => [r.name.toLowerCase(), r]));
    const merged = [];

    for (const lr of liveRepos) {
      if (!lr?.name || lr.name.toLowerCase() === 'ay2415') continue;
      const prev = existingMap.get(lr.name.toLowerCase());
      if (prev) {
        merged.push({
          ...prev,
          homepage: lr.homepage || prev.homepage,
          pushed_at: lr.pushed_at || prev.pushed_at,
          language: lr.language || prev.language
        });
      } else {
        merged.push({
          name: lr.name,
          title: lr.name.replace(/[-_]/g, ' '),
          role: 'SDE',
          roles: ['SDE'],
          featured: false,
          badge: 'GitHub',
          summary: lr.description || `Project ${lr.name} written in ${lr.language || 'code'}.`,
          highlights: [],
          tags: lr.topics?.length ? lr.topics : [lr.language || 'Code'],
          language: lr.language || 'Code',
          html_url: lr.html_url,
          homepage: lr.homepage,
          pushed_at: lr.pushed_at
        });
      }
    }

    for (const prev of state.data.repos || []) {
      if (!prev.html_url) merged.push(prev);
    }

    if (user?.avatar_url) {
      state.data.avatar_url = user.avatar_url;
    }
    if (merged.length) state.data.repos = merged;

    renderFeatured();
    renderCatalog();
  }

  function initContact() {
    document.querySelectorAll('[data-copy]').forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.copy;
        navigator.clipboard?.writeText(val);
        showToast(`Copied ${val}`);
      });
    });

    document.getElementById('contactForm')?.addEventListener('submit', e => {
      e.preventDefault();
      const topic = document.getElementById('inquiryTopic')?.value || 'Hello';
      const name = document.getElementById('inquiryName')?.value?.trim() || '';
      const msg = document.getElementById('inquiryMessage')?.value?.trim() || '';
      const subject = encodeURIComponent(`${topic}${name ? ` from ${name}` : ''}`);
      const body = encodeURIComponent(`${msg || 'Hi Aashrith, I came across your portfolio and would like to connect.'}\n\n${name}`);
      window.location.href = `mailto:yaashrithsai@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  async function initVisitorCounter() {
    const labelEl = document.getElementById('visitorCountText');
    if (!labelEl) return;

    const SESSION_KEY = 'ay2415_visit_counted';
    const STORAGE_KEY = 'ay2415_last_visitor_count';
    const alreadyCounted = sessionStorage.getItem(SESSION_KEY) === '1';

    const formatVisitors = n => `${n.toLocaleString()} ${n === 1 ? 'visitor' : 'visitors'}`;

    const providers = [
      {
        url: alreadyCounted
          ? 'https://abacus.jasoncameron.dev/get/ay2415.github.io/visits'
          : 'https://abacus.jasoncameron.dev/hit/ay2415.github.io/visits',
        extract: d => Number(d?.value)
      },
      {
        url: alreadyCounted
          ? 'https://countapi.mileshilliard.com/api/v1/get/ay2415_portfolio_visits'
          : 'https://countapi.mileshilliard.com/api/v1/hit/ay2415_portfolio_visits',
        extract: d => Number(d?.value)
      }
    ];

    for (const provider of providers) {
      try {
        const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const timer = ctrl ? setTimeout(() => ctrl.abort(), 5000) : null;
        const res = await fetch(provider.url, ctrl ? { signal: ctrl.signal } : undefined);
        if (timer) clearTimeout(timer);
        if (!res.ok) continue;
        const data = await res.json();
        const count = provider.extract(data);
        if (Number.isFinite(count) && count >= 0) {
          sessionStorage.setItem(SESSION_KEY, '1');
          localStorage.setItem(STORAGE_KEY, String(count));
          labelEl.textContent = formatVisitors(count);
          return;
        }
      } catch (_) {}
    }

    const cached = Number(localStorage.getItem(STORAGE_KEY));
    if (Number.isFinite(cached) && cached > 0) {
      labelEl.textContent = formatVisitors(cached);
    } else {
      labelEl.textContent = 'Live portfolio';
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initChrome();
    renderFeatured();
    renderCatalog();
    initContact();
    initVisitorCounter();

    document.querySelectorAll('#featuredRolePills .filter-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        state.featuredRole = btn.dataset.featuredRole;
        document.querySelectorAll('#featuredRolePills .filter-pill').forEach(b => b.classList.toggle('active', b === btn));
        renderFeatured();
      });
    });

    document.querySelectorAll('#rolePills .filter-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        state.roleFilter = btn.dataset.roleFilter;
        document.querySelectorAll('#rolePills .filter-pill').forEach(b => b.classList.toggle('active', b === btn));
        renderCatalog();
      });
    });

    document.getElementById('catalogSearch')?.addEventListener('input', e => {
      state.search = e.target.value;
      renderCatalog();
    });

    document.getElementById('toggleSmallProjects')?.addEventListener('change', e => {
      state.includeSmall = e.target.checked;
      renderCatalog();
    });

    document.getElementById('syncGithubBtn')?.addEventListener('click', () => syncGitHubLive(true));

    const projectModal = document.getElementById('projectModal');
    projectModal?.addEventListener('click', e => {
      if (e.target === projectModal) projectModal.classList.remove('open');
    });

    syncGitHubLive(false);
  });
})();
