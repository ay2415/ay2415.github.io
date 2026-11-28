# Aashrith Sai Yamsani — Portfolio

Clean, static zero-build portfolio featuring curated plain-language project summaries and live GitHub sync for [`github.com/ay2415`](https://github.com/ay2415).

## Files

- `index.html` — Main portfolio (Intro, Role Focus Tabs for AI/SDE/ML/Data, Featured Projects with "Read how it works" modals, Filterable GitHub Archive, Experience/Education, and Contact)
- `projects.html` — Full project & repository catalog view
- `portfolio.html` — Redirects cleanly to `index.html`
- `assets/css/styles.css` — Warm light theme with optional dark mode
- `assets/data/github-data.js` — Verified GitHub snapshot for `ay2415`
- `assets/js/app.js` — Interactive role tabs, search/filter controls, project modals, and GitHub API refresh
- `Dockerfile` — Optional Nginx container for self-hosting

## Self-Hosting

### 1. Any Static Web Server (Nginx / Apache / Caddy / GitHub Pages)
Copy `index.html`, `projects.html`, `portfolio.html`, and `assets/` into your web root.

### 2. Local Preview
```bash
python -m http.server 8080
```
Then open `http://localhost:8080`.

### 3. Docker (Nginx)
```bash
docker build -t aashrith-portfolio .
docker run -d -p 8080:80 aashrith-portfolio
```
