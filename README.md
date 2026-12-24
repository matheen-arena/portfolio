# portfolio

Personal site for **Abdul Matheen**, Cloud & Platform Engineer, live at **https://matheenaiops.com**.

Plain HTML, CSS and JavaScript: no build step, no framework, no server. **All content lives in Markdown files in [`content/`](content/)**, so adding, changing or removing anything on the site means editing text, never code.

> **Maintaining the site? Start with [`content/USAGE.md`](content/USAGE.md).** It has a quick start, an *"I want to…"* cookbook for every common edit, the full format of every file, how icons and counts work, and troubleshooting.

---

## What's on the site

"Platform blueprint" theme: blueprint grid, Space Grotesk / Inter / JetBrains Mono, light and dark mode.

| Section | What it shows | Content file |
| --- | --- | --- |
| **Dock** | Floating navigation at the bottom: Home, Work log, Certifications, Skills, Field notes, Education, Contact, light/dark. Marks the section you're in. | (section titles from each file) |
| **Home** | Name, tagline, a highlighted **Download resume** button (top right), summary, location and availability chips, buttons, the "Let's talk" terminal card, and a live **platform topology** (tools wired to a hub with packets flowing). | `profile.md` |
| **01 Work log** | A `git log --graph` timeline: each company is a branch, each project an expandable card with status (Running / Completed), domain, activities and tech stack. | `worklog.md` |
| **02 Certifications** | One card per certification with its badge, issue date and a *Verify* link. Hidden while the file has none. | `certifications.md` |
| **03 Skills** | Live search, then skill cards (Cloud Platform split by provider), packed into the shortest column. | `stack.md` + `icons.md` |
| **04 Field notes** | Cards linking to the cheat-sheet sites and the daily news page. | `notes.md` |
| **05 Education** | One card per qualification (degree, subjects, location). Hidden while the file has none. | `education.md` |
| **06 Contact** | Big heading, email / phone / LinkedIn / GitHub rows, two buttons. | `contact.md` |

Section numbers, all counts (roles, projects, activities, tech-stack size, skills), and the footer year are worked out automatically from the files.

Respects `prefers-reduced-motion` (animations off) and `prefers-color-scheme`, and works on phones.

### Related sites (separate repos)

| Site | Repo | What it is |
| --- | --- | --- |
| https://eks.matheenaiops.com | `matheen-arena/eks` | EKS kubectl cheat sheet |
| https://docker.matheenaiops.com | `matheen-arena/docker` | Docker cheat sheet |
| https://argocd.matheenaiops.com | `matheen-arena/argocd` | Argo CD cheat sheet |
| https://terraform.matheenaiops.com | `matheen-arena/terraform` | Terraform cheat sheet |
| https://helm.matheenaiops.com | `matheen-arena/helm` | Helm cheat sheet |
| https://updates.matheenaiops.com | `matheen-arena/updates` | Cloud updates: AWS, Kubernetes, Argo CD, Grafana, Terraform and The Hacker News (security), refreshed hourly |

Each has its own README explaining how to maintain it. They are linked from **Field notes** (`content/notes.md`).

---

## Repository map

```
index.html            page layout only (no content), plus the <title> and link-preview text
404.html              sends /skills, /work-log … back to the page (GitHub Pages clean URLs)
styles.css            the whole look: colour/font variables at the top, light and dark
CNAME                 custom domain: matheenaiops.com
preview.sh / .bat     local preview at http://localhost:8000
content/
  USAGE.md            ← the maintenance guide
  profile.md          home
  worklog.md          work log
  certifications.md   certifications
  stack.md            skills
  icons.md            tool name → icon, used everywhere
  notes.md            field notes cards
  education.md        education
  contact.md          contact
resume/               the resume PDF behind the Download resume button
assets/
  icons/aws/          official AWS Architecture Icons
  icons/brand/        other tool logos
  icons/updates.svg   Cloud updates logo
  certs/              certification badge images
js/
  content.js          reads and parses the content files
  icons.js            looks up a tool's icon (data comes from icons.md)
  main.js             builds every section, the dock, search, routing, light/dark
```

---

## Editing workflow

**Content** (anything in `content/`): see [`content/USAGE.md`](content/USAGE.md). The quickest way is GitHub's web editor: open the file, click the pencil, edit, *Commit changes* to `main`. The live site updates in a minute or two.

**Images:** add files under `assets/` (logos in `assets/icons/brand/` or `assets/icons/aws/`, badges in `assets/certs/`) and reference them from the content files.

**Look and feel:** colours, fonts and spacing are CSS variables at the top of `styles.css` (`--accent`, `--accent-2`, `--bg`, `--card`, `--fg`, `--display`, `--sans`, `--mono`, …), defined once for light mode and once for dark. Change a variable and every section follows.

**Page title and link preview** (what Google, LinkedIn or WhatsApp show): the `<title>` and `<meta name="description">` / `og:` tags at the top of `index.html`. They stay in HTML because search engines and chat apps read them before any script runs.

**Code changes** (`js/`, `styles.css`, `index.html`): bump the cache tag so visitors don't get an old cached file (GitHub Pages caches assets for about 10 minutes):

```bash
V=$(git rev-parse --short HEAD); sed -i -E "s/\?v=[a-z0-9]+/?v=$V/g" index.html
```

Content files are fetched fresh on every visit, so content edits never need this.

### Branches

- `main` is what's live.
- `al-site` is the working branch for larger changes: push there, open a pull request to `main`, review, merge.
- `backup/cockpit-theme` keeps the earlier cockpit theme; the cloud-console theme is in the git history before the redesign.

---

## Run locally

Double-click `preview.bat` (Windows) or run `./preview.sh` (macOS / Linux). Either starts a local server (Python 3 required) and opens http://localhost:8000. Refresh after each edit.

Opening `index.html` directly won't work: browsers block reading the content files from disk, and the page shows a note saying so. The local server doesn't use `404.html`, so refreshing on a path like `/skills` only works on the live site; locally, start from `/`.

## Clean URLs

Sections have addresses without `#`: `/work-log`, `/certifications`, `/skills`, `/notes`, `/education`, `/contact`. The address bar follows the section you're reading, Back/Forward work, and old `#…` links still open the right section. Old `/profile` and `/cloudshell` links open Home. GitHub Pages serves `404.html` for these paths, which hands them back to the page.

## Hosting (already set up)

1. **Settings → Pages**: *Deploy from a branch*, branch `main`, folder `/ (root)`.
2. `CNAME` contains `matheenaiops.com`; Cloudflare DNS points the domain at GitHub Pages.
3. **Enforce HTTPS** is on.

## Credits

AWS service icons are the official AWS Architecture Icons; other logos come from Iconify, Devicon, LobeHub, thesvg, Simple Icons, Google Cloud's icon set and Grafana's own repositories. All marks belong to their owners.
