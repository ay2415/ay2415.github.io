(() => {
  const CACHE_KEY = 'ay2415_gh_cache_v8';
  const CACHE_TTL_MS = 30 * 60 * 1000;

  const SKILL_GROUPS = {
    'AI and ML': {
      desc: 'Training, evaluating, and governing machine learning, computer vision, NLP, and local LLM workflows.',
      tools: ['PyTorch', 'TensorFlow Lite', 'scikit-learn', 'XGBoost', 'Hugging Face', 'DistilBERT', 'ResNet-18', 'YOLOv8', 'OpenCV', 'RAG with ChromaDB', 'LangGraph', 'Ollama', 'Edge Impulse', 'Perceptual Hashing']
    },
    'Software (SDE)': {
      desc: 'Building clean REST APIs, WebSocket services, authentication, database schemas, state machines, and responsive web front ends.',
      tools: ['Python', 'FastAPI', 'Flask', 'React', 'TypeScript', 'Node.js', 'REST APIs', 'JWT Authentication', 'SQLAlchemy', 'PostgreSQL', 'MongoDB', 'State Machines', 'MicroPython', 'pytest', 'Git']
    },
    'Data Analytics': {
      desc: 'Turning retail inventory logs, customer churn datasets, and transaction streams into clear dashboards and measurable operational gains.',
      tools: ['SQL', 'SQLite', 'Power BI', 'Python', 'Pandas', 'NumPy', 'Plotly', 'Streamlit', 'RFM Analysis', 'SHAP']
    },
    'Edge and Cloud': {
      desc: 'Deploying serverless inference APIs on AWS alongside offline embedded computer vision on microcontroller hardware.',
      tools: ['AWS Lambda', 'API Gateway', 'Amazon S3', 'Amazon SageMaker', 'DynamoDB', 'IAM', 'CloudWatch', 'Azure', 'Docker', 'CI/CD', 'GitHub Actions', 'Postman']
    }
  };

  const state = {
    data: JSON.parse(JSON.stringify(window.PORTFOLIO_DATA || { username: 'ay2415', repos: [], credentials: [] })),
    skillGroup: 'AI and ML',
    featuredRole: 'All',
    expFilter: 'All',
    credCategory: 'All',
    roleFilter: 'All',
    search: '',
    syncing: false
  };

  const hiddenSet = new Set((state.data.hidden_repos || []).map(s => s.toLowerCase()));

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
    document.documentElement.setAttribute('data-theme', 'light');
  }

  function initChrome() {
    const navLinks = Array.from(document.querySelectorAll('.rail-nav a[href^="#"]'));
    const sections = navLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);

    const onScroll = () => {
      if (!sections.length) return;
      const scrollPos = window.scrollY + 140;
      let activeId = `#${sections[0].id}`;
      for (const sec of sections) {
        if (sec.offsetTop <= scrollPos) activeId = `#${sec.id}`;
      }
      navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === activeId));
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

  function renderSkills() {
    const tabsEl = document.getElementById('skillTabs');
    const bodyEl = document.getElementById('skillBody');
    if (!tabsEl || !bodyEl) return;

    tabsEl.querySelectorAll('.skill-tab').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.skillGroup === state.skillGroup);
    });

    const group = SKILL_GROUPS[state.skillGroup];
    if (!group) return;
    bodyEl.innerHTML = `
      <p style="font-size:0.93rem;color:var(--text-secondary)">${escapeHtml(group.desc)}</p>
      <div class="skills-list">
        ${group.tools.map(t => `<span class="skill-pill">${escapeHtml(t)}</span>`).join('')}
      </div>
    `;
  }

  function getBadgeClass(badge, name) {
    const b = (badge || '').toLowerCase();
    if (b.includes('patent')) return 'amber';
    if (name === 'aicost' || b.includes('m.eng') || b.includes('data')) return 'emerald';
    return '';
  }

  function renderFeatured() {
    const feed = document.getElementById('featuredFeed');
    if (!feed) return;

    if (feed.dataset.static === 'true') {
      feed.querySelectorAll('.exp-card[data-roles]').forEach(card => {
        const roles = (card.dataset.roles || '').split(',').map(s => s.trim());
        const show = state.featuredRole === 'All' || roles.includes(state.featuredRole);
        card.style.display = show ? '' : 'none';
      });
      if (!feed.dataset.boundStaticActions) {
        feed.dataset.boundStaticActions = 'true';
        feed.querySelectorAll('[data-open-project]').forEach(btn => {
          btn.addEventListener('click', () => openProjectModal(btn.dataset.openProject));
        });
        feed.querySelectorAll('[data-share-project]').forEach(btn => {
          btn.addEventListener('click', () => {
            const url = `${window.location.origin}${window.location.pathname}?project=${encodeURIComponent(btn.dataset.shareProject)}`;
            navigator.clipboard?.writeText(url);
            showToast('Copied project link for your resume');
          });
        });
      }
      return;
    }

    let featured = (state.data.repos || []).filter(r => r.featured);
    if (state.featuredRole !== 'All') {
      featured = featured.filter(r => (r.roles || [r.role]).includes(state.featuredRole));
    }

    feed.innerHTML = featured.map((repo, idx) => {
      const badgeTone = getBadgeClass(repo.badge, repo.name);
      const isLead = state.featuredRole === 'All' && idx === 0;
      const metricsHtml = repo.metrics?.length
        ? `<div class="metrics-list">${repo.metrics.map(m => `<span class="metric-chip">${escapeHtml(m)}</span>`).join('')}</div>`
        : '';

      return `
        <article class="project-row ${isLead ? 'lead' : ''}">
          <div class="project-row-top">
            <span class="pill-badge ${badgeTone}">${escapeHtml(repo.badge || repo.role)}</span>
            <span style="font-size:0.8rem;color:var(--muted)">${escapeHtml(repo.language || 'Case Study')}</span>
          </div>
          <h3 class="card-title">${escapeHtml(repo.title)}</h3>
          <p class="card-summary">${escapeHtml(repo.summary)}</p>
          ${metricsHtml}
          <div class="project-row-foot">
            <span class="stack-text">${escapeHtml((repo.tags || []).slice(0, 6).join(' · '))}</span>
            <div class="row-links">
              <button type="button" class="text-link" data-open-project="${escapeHtml(repo.name)}">Read walkthrough →</button>
              <button type="button" class="text-link" style="color:var(--muted);font-weight:500" data-share-project="${escapeHtml(repo.name)}">Copy link</button>
              ${repo.html_url ? `<a href="${escapeHtml(repo.html_url)}" target="_blank" rel="noopener noreferrer" class="text-link">GitHub ↗</a>` : ''}
            </div>
          </div>
        </article>
      `;
    }).join('');

    feed.querySelectorAll('[data-open-project]').forEach(btn => {
      btn.addEventListener('click', () => openProjectModal(btn.dataset.openProject));
    });

    feed.querySelectorAll('[data-share-project]').forEach(btn => {
      btn.addEventListener('click', () => {
        const url = `${window.location.origin}${window.location.pathname}?project=${encodeURIComponent(btn.dataset.shareProject)}`;
        navigator.clipboard?.writeText(url);
        showToast('Copied project link for your resume');
      });
    });
  }

  function filterExperience() {
    document.querySelectorAll('#expPills .filter-pill').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.exp === state.expFilter);
    });
    document.querySelectorAll('.exp-card[data-exp-key]').forEach(card => {
      const show = state.expFilter === 'All' || card.dataset.expKey === state.expFilter;
      card.style.display = show ? '' : 'none';
    });
  }

  function renderCredentials() {
    const grid = document.getElementById('credentialsGrid');
    if (!grid) return;

    const patentCard = document.getElementById('patentCard');
    if (grid.dataset.static === 'true') {
      grid.querySelectorAll('.cred-exp-dyn').forEach(el => el.remove());

      if (state.credCategory === 'Experience') {
        grid.querySelectorAll('.credential-card[data-cred-cat]').forEach(c => { c.style.display = 'none'; });
        if (patentCard) patentCard.style.display = 'none';

        const expCreds = (state.data.credentials || []).filter(c => c.category === 'Experience');
        expCreds.forEach(cred => {
          const el = document.createElement('article');
          el.className = 'credential-card cred-exp-dyn';
          el.innerHTML = `
            <div>
              <div class="credential-top">
                <span class="pill-badge">${escapeHtml(cred.category)}</span>
                <span class="credential-status">${escapeHtml(cred.status || 'Verified')}</span>
              </div>
              <h3 class="credential-title">${escapeHtml(cred.title)}</h3>
              <div class="credential-issuer">${escapeHtml(cred.issuer)}</div>
              <p class="credential-desc">${escapeHtml(cred.description)}</p>
            </div>
            <div class="project-row-foot" style="margin-top:0.4rem;padding-top:0.75rem">
              <button type="button" class="text-link" data-open-doc="${escapeHtml(cred.id)}">View Record →</button>
              <button type="button" class="text-link" style="color:var(--muted);font-weight:500" data-share-doc="${escapeHtml(cred.id)}">Copy resume link</button>
            </div>
          `;
          el.querySelector('[data-open-doc]')?.addEventListener('click', () => openDocModal(cred.id));
          el.querySelector('[data-share-doc]')?.addEventListener('click', () => {
            const url = `${window.location.origin}${window.location.pathname}?doc=${encodeURIComponent(cred.id)}`;
            navigator.clipboard?.writeText(url);
            showToast('Copied direct credential link');
          });
          grid.appendChild(el);
        });
        return;
      }

      grid.querySelectorAll('.credential-card[data-cred-cat]').forEach(card => {
        const show = state.credCategory === 'All' || card.dataset.credCat === state.credCategory;
        card.style.display = show ? '' : 'none';
      });
      if (patentCard) {
        patentCard.style.display = (state.credCategory === 'All' || state.credCategory === 'Patent') ? '' : 'none';
      }
      return;
    }

    const creds = (state.data.credentials || []).filter(c =>
      state.credCategory === 'All' || c.category === state.credCategory
    );

    grid.innerHTML = creds.map(cred => {
      const hasFile = Boolean(cred.file);
      return `
        <article class="credential-card" id="cred_${escapeHtml(cred.id)}">
          <div>
            <div class="credential-top">
              <span class="pill-badge">${escapeHtml(cred.category)}</span>
              <span class="credential-status ${hasFile ? 'attached' : ''}">${hasFile ? 'Proof available' : escapeHtml(cred.status)}</span>
            </div>
            <h3 class="credential-title">${escapeHtml(cred.title)}</h3>
            <div class="credential-issuer">${escapeHtml(cred.issuer)}</div>
            <p class="credential-desc">${escapeHtml(cred.description)}</p>
          </div>
          <div class="project-row-foot" style="margin-top:0.4rem;padding-top:0.75rem">
            <button type="button" class="text-link" data-open-doc="${escapeHtml(cred.id)}">${hasFile ? 'View Document →' : 'View Record →'}</button>
            <button type="button" class="text-link" style="color:var(--muted);font-weight:500" data-share-doc="${escapeHtml(cred.id)}">Copy resume link</button>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-open-doc]').forEach(btn => {
      btn.addEventListener('click', () => openDocModal(btn.dataset.openDoc));
    });

    grid.querySelectorAll('[data-share-doc]').forEach(btn => {
      btn.addEventListener('click', () => {
        const url = `${window.location.origin}${window.location.pathname}?doc=${encodeURIComponent(btn.dataset.shareDoc)}`;
        navigator.clipboard?.writeText(url);
        showToast('Copied direct credential link');
      });
    });
  }

  function renderCatalog() {
    const grid = document.getElementById('catalogGrid');
    const countEl = document.getElementById('catalogCount');
    if (!grid) return;

    const q = state.search.trim().toLowerCase();
    const list = (state.data.repos || []).filter(r => {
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
      countEl.textContent = `Showing ${list.length} selected engineering, AI, ML and data projects`;
    }

    if (!list.length) {
      grid.innerHTML = `<p style="color:var(--muted)">No projects matched "${escapeHtml(state.search)}".</p>`;
      return;
    }

    grid.innerHTML = list.map(repo => {
      const badgeTone = getBadgeClass(repo.badge, repo.name);
      const coverSrc = getProjectCover(repo);
      const metricsHtml = repo.metrics?.length
        ? `<div class="metrics-list">${repo.metrics.slice(0, 3).map(m => `<span class="metric-chip">${escapeHtml(m)}</span>`).join('')}</div>`
        : '';
      return `
        <article class="project-row">
          ${coverSrc ? `<figure class="project-cover"><img src="${escapeHtml(coverSrc)}" alt="${escapeHtml(repo.title)}" loading="lazy"></figure>` : ''}
          <div class="project-row-top">
            <span class="pill-badge ${badgeTone}">${escapeHtml(repo.badge || repo.role)}</span>
            <span style="font-size:0.8rem;color:var(--muted)">${escapeHtml(repo.language || 'Case Study')}</span>
          </div>
          <h3 class="card-title">${escapeHtml(repo.title)}</h3>
          <p class="card-summary">${escapeHtml(repo.summary)}</p>
          ${metricsHtml}
          <div class="project-row-foot">
            <span class="stack-text">${escapeHtml((repo.tags || []).slice(0, 5).join(' · '))}${repo.pushed_at ? ` · ${escapeHtml(formatDate(repo.pushed_at))}` : ''}</span>
            <div class="row-links">
              <button type="button" class="text-link" data-open-project="${escapeHtml(repo.name)}">Details →</button>
              ${repo.homepage ? `<a href="${escapeHtml(repo.homepage)}" target="_blank" rel="noopener noreferrer" class="text-link">Live Demo ↗</a>` : ''}
              ${repo.html_url ? `<a href="${escapeHtml(repo.html_url)}" target="_blank" rel="noopener noreferrer" class="text-link">GitHub ↗</a>` : ''}
            </div>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-open-project]').forEach(btn => {
      btn.addEventListener('click', () => openProjectModal(btn.dataset.openProject));
    });
  }

  const PROJECT_COVERS = {
    'organiclink': 'assets/img/projects/organiclink.jpg?v=2',
    'sentinel-aml': 'assets/img/projects/sentinel-aml.jpg?v=2',
    'livescribe_ai': 'assets/img/projects/livescribe.jpg?v=2',
    'smart-ticket-system': 'assets/img/projects/smart-ticket.jpg?v=2',
    'aws-serverless-ticket-classifier': 'assets/img/projects/aws-serverless.jpg?v=2',
    'edge-ai-face-mask-detection': 'assets/img/projects/edge-mask.jpg?v=2',
    'deep-learning-project-using-openmv-device': 'assets/img/projects/edge-mask.jpg?v=2'
  };

  function getProjectCover(repo) {
    const key = String(repo?.name || '').toLowerCase();
    return PROJECT_COVERS[key] || '';
  }

  function openProjectModal(repoName) {
    const repo = (state.data.repos || []).find(r => r.name.toLowerCase() === String(repoName).toLowerCase());
    const backdrop = document.getElementById('projectModal');
    const body = document.getElementById('projectModalBody');
    if (!repo || !backdrop || !body) return;

    const badgeTone = getBadgeClass(repo.badge, repo.name);
    const coverImg = getProjectCover(repo);
    body.innerHTML = `
      <div class="modal-head">
        <div>
          <span class="pill-badge ${badgeTone}" style="margin-bottom:0.55rem">${escapeHtml(repo.badge || repo.role)}</span>
          <h2 class="card-title" style="font-size:1.45rem;margin-bottom:0.2rem">${escapeHtml(repo.title)}</h2>
          <div style="font-size:0.85rem;color:var(--muted)">${repo.html_url ? `ay2415/${escapeHtml(repo.name)}` : 'Project Case Study'}${repo.pushed_at ? ` · Updated ${escapeHtml(formatDate(repo.pushed_at))}` : ''}</div>
        </div>
        <button type="button" class="icon-btn" id="closeModalBtn" aria-label="Close">✕</button>
      </div>

      ${coverImg ? `<figure class="modal-cover"><img src="${escapeHtml(coverImg)}" alt="${escapeHtml(repo.title)}"></figure>` : ''}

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

      <div style="display:flex;flex-wrap:wrap;gap:0.85rem;margin-top:1.5rem">
        ${repo.html_url ? `<a href="${escapeHtml(repo.html_url)}" target="_blank" rel="noopener noreferrer" class="btn-coral btn-sm">View Repository on GitHub ↗</a>` : ''}
        ${repo.homepage ? `<a href="${escapeHtml(repo.homepage)}" target="_blank" rel="noopener noreferrer" class="btn-coral-outline btn-sm">Open Document / Demo ↗</a>` : ''}
      </div>
    `;

    backdrop.classList.add('open');
    document.getElementById('closeModalBtn')?.addEventListener('click', () => backdrop.classList.remove('open'));
  }

  function openDocModal(docId) {
    const cred = (state.data.credentials || []).find(c => c.id === docId);
    const backdrop = document.getElementById('projectModal');
    const body = document.getElementById('projectModalBody');
    if (!cred || !backdrop || !body) return;

    let previewHtml = '';
    if (cred.file) {
      const lower = cred.file.toLowerCase();
      if (lower.endsWith('.pdf')) {
        previewHtml = `<iframe class="doc-preview-frame" src="${escapeHtml(cred.file)}" title="${escapeHtml(cred.title)}"></iframe>`;
      } else {
        previewHtml = `<img class="doc-preview-img" src="${escapeHtml(cred.file)}" alt="${escapeHtml(cred.title)}">`;
      }
    } else {
      previewHtml = `
        <div class="detail-section">
          <h4>Verification File</h4>
          <p>Document file can be attached here so anyone opening this resume link can preview and download the original PDF or image directly.</p>
        </div>
      `;
    }

    body.innerHTML = `
      <div class="modal-head">
        <div>
          <span class="pill-badge" style="margin-bottom:0.55rem">${escapeHtml(cred.category)}</span>
          <h2 class="card-title" style="font-size:1.4rem;margin-bottom:0.2rem">${escapeHtml(cred.title)}</h2>
          <div style="font-size:0.86rem;color:var(--muted)">${escapeHtml(cred.issuer)}</div>
        </div>
        <button type="button" class="icon-btn" id="closeModalBtn" aria-label="Close">✕</button>
      </div>
      <p class="card-summary">${escapeHtml(cred.description)}</p>
      ${previewHtml}
      ${cred.file ? `
        <div style="display:flex;flex-wrap:wrap;gap:0.85rem;margin-top:1.25rem">
          <a href="${escapeHtml(cred.file)}" target="_blank" rel="noopener noreferrer" class="btn-coral btn-sm">Open Document (PDF) ↗</a>
          ${cred.secondary_file ? `<a href="${escapeHtml(cred.secondary_file)}" target="_blank" rel="noopener noreferrer" class="btn-coral-outline btn-sm">${escapeHtml(cred.secondary_label || 'Open Second Document ↗')}</a>` : ''}
        </div>
      ` : ''}
    `;

    backdrop.classList.add('open');
    document.getElementById('closeModalBtn')?.addEventListener('click', () => backdrop.classList.remove('open'));
  }

  function handleDeepLinks() {
    const params = new URLSearchParams(window.location.search);
    const projectParam = params.get('project');
    const docParam = params.get('doc');
    const qParam = params.get('q');
    const roleParam = params.get('role');
    if (qParam) {
      state.search = qParam;
      const searchInput = document.getElementById('catalogSearch');
      if (searchInput) searchInput.value = qParam;
    }
    if (roleParam) {
      state.roleFilter = roleParam;
      document.querySelectorAll('#rolePills .filter-pill').forEach(b => {
        b.classList.toggle('active', b.dataset.roleFilter === roleParam);
      });
    }
    if (qParam || roleParam) renderCatalog();
    if (projectParam) {
      openProjectModal(projectParam);
    } else if (docParam) {
      openDocModal(docParam);
    }
  }

  function initScrollEnhancements() {
    const bar = document.getElementById('scrollProgress');
    const topBtn = document.getElementById('backToTop');
    const onScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (bar) bar.style.width = `${Math.min(100, (scrollTop / maxScroll) * 100).toFixed(1)}%`;
      if (topBtn) topBtn.classList.toggle('visible', scrollTop > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    topBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  async function syncGitHubLive(force = false) {
    if (state.syncing) return;

    if (!force) {
      try {
        const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
        if (cached && Date.now() - cached.ts < CACHE_TTL_MS && cached.repos?.length) {
          mergeLiveRepos(cached.repos);
          return;
        }
      } catch (_) {}
    }

    state.syncing = true;
    try {
      const reposRes = await fetch('https://api.github.com/users/ay2415/repos?per_page=100&sort=updated');
      if (!reposRes.ok) throw new Error('API unavailable');
      const repos = await reposRes.json();
      localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), repos }));
      mergeLiveRepos(repos);
      if (force) showToast('Updated from GitHub');
    } catch (_) {
      if (force) showToast('Showing saved portfolio snapshot');
    } finally {
      state.syncing = false;
    }
  }

  function mergeLiveRepos(liveRepos) {
    if (!Array.isArray(liveRepos)) return;
    const liveByKey = new Map();
    const liveByUrl = new Map();
    for (const lr of liveRepos) {
      if (!lr?.name) continue;
      liveByKey.set(lr.name.toLowerCase(), lr);
      if (lr.html_url) liveByUrl.set(lr.html_url.toLowerCase(), lr);
    }

    const usedUrls = new Set();
    const usedKeys = new Set();
    const merged = (state.data.repos || []).map(prev => {
      const k = String(prev.name || '').toLowerCase();
      const u = String(prev.html_url || '').toLowerCase();
      const lr = liveByKey.get(k) || (u ? liveByUrl.get(u) : null);
      usedKeys.add(k);
      if (u) usedUrls.add(u);
      if (!lr) return prev;
      usedKeys.add(lr.name.toLowerCase());
      if (lr.html_url) usedUrls.add(lr.html_url.toLowerCase());
      return {
        ...prev,
        homepage: lr.homepage || prev.homepage,
        pushed_at: lr.pushed_at || prev.pushed_at,
        language: lr.language || prev.language
      };
    });

    for (const lr of liveRepos) {
      if (!lr?.name) continue;
      const key = lr.name.toLowerCase();
      const url = String(lr.html_url || '').toLowerCase();
      if (hiddenSet.has(key) || usedKeys.has(key) || (url && usedUrls.has(url))) continue;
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

    const STORAGE_KEY = 'ay2415_last_visitor_count';
    const formatVisitors = n => n.toLocaleString();

    const providers = [
      {
        url: 'https://abacus.jasoncameron.dev/hit/ay2415.github.io/visits',
        extract: d => Number(d?.value)
      },
      {
        url: 'https://countapi.mileshilliard.com/api/v1/hit/ay2415_portfolio_visits',
        extract: d => Number(d?.value)
      }
    ];

    for (const provider of providers) {
      try {
        const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const timer = ctrl ? setTimeout(() => ctrl.abort(), 5000) : null;
        const fetchOpts = { cache: 'no-store' };
        if (ctrl) fetchOpts.signal = ctrl.signal;
        const res = await fetch(provider.url, fetchOpts);
        if (timer) clearTimeout(timer);
        if (!res.ok) continue;
        const data = await res.json();
        const count = provider.extract(data);
        if (Number.isFinite(count) && count >= 0) {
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
      labelEl.textContent = '...';
    }
  }

  function initMobileCardToggles() {
    document.querySelectorAll('.exp-card').forEach(card => {
      if (card.querySelector('.mobile-card-toggle')) return;
      const list = card.querySelector('.timeline-bullets');
      if (!list) return;
      const items = list.querySelectorAll('li');
      if (items.length <= 2) return;

      card.classList.add('is-collapsible');
      const extra = items.length - 2;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mobile-card-toggle';
      btn.setAttribute('aria-expanded', 'false');
      const collapsedLabel = `Show ${extra} more ${extra === 1 ? 'point' : 'points'} ↓`;
      btn.textContent = collapsedLabel;
      btn.addEventListener('click', () => {
        const expanded = card.classList.toggle('is-expanded');
        btn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
        btn.textContent = expanded ? 'Show fewer ↑' : collapsedLabel;
      });
      list.insertAdjacentElement('afterend', btn);
    });
  }

  function initScrollSpy() {
    const links = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'));
    if (!links.length || typeof IntersectionObserver === 'undefined') return;

    const sections = links
      .map(link => document.querySelector(link.getAttribute('href')))
      .filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        links.forEach(link => link.classList.toggle('active', link.getAttribute('href') === id));
      });
    }, { rootMargin: '-30% 0px -55% 0px', threshold: 0.01 });

    sections.forEach(sec => observer.observe(sec));
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('has-js');
    initTheme();
    initChrome();
    initScrollSpy();
    initScrollEnhancements();
    renderFeatured();
    filterExperience();
    renderCredentials();
    renderCatalog();
    initMobileCardToggles();
    initContact();
    initVisitorCounter();
    handleDeepLinks();

    document.querySelectorAll('[data-jump-role]').forEach(btn => {
      btn.addEventListener('click', () => {
        const role = btn.dataset.jumpRole || 'All';
        state.featuredRole = role;
        document.querySelectorAll('#featuredRolePills .filter-pill').forEach(b => {
          b.classList.toggle('active', b.dataset.featuredRole === role);
        });
        renderFeatured();
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      });
    });

    document.querySelectorAll('#skillTabs .skill-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        state.skillGroup = btn.dataset.skillGroup;
        renderSkills();
      });
    });

    document.querySelectorAll('#featuredRolePills .filter-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        state.featuredRole = btn.dataset.featuredRole;
        document.querySelectorAll('#featuredRolePills .filter-pill').forEach(b => b.classList.toggle('active', b === btn));
        renderFeatured();
      });
    });

    document.querySelectorAll('#expPills .filter-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        state.expFilter = btn.dataset.exp;
        filterExperience();
      });
    });

    document.querySelectorAll('#credPills .filter-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        state.credCategory = btn.dataset.credCat;
        document.querySelectorAll('#credPills .filter-pill').forEach(b => b.classList.toggle('active', b === btn));
        renderCredentials();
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

    document.getElementById('syncGithubBtn')?.addEventListener('click', () => syncGitHubLive(true));

    document.querySelectorAll('[data-open-doc]').forEach(btn => {
      btn.addEventListener('click', () => openDocModal(btn.dataset.openDoc));
    });

    document.querySelectorAll('[data-share-doc]').forEach(btn => {
      btn.addEventListener('click', () => {
        const url = `${window.location.origin}${window.location.pathname}?doc=${encodeURIComponent(btn.dataset.shareDoc)}`;
        navigator.clipboard?.writeText(url);
        showToast('Copied direct credential link');
      });
    });

    const projectModal = document.getElementById('projectModal');
    projectModal?.addEventListener('click', e => {
      if (e.target === projectModal) projectModal.classList.remove('open');
    });

    syncGitHubLive(false);
  });
})();
