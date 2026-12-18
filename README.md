# portfolio

Personal site for **Abdul Matheen**, Cloud & Platform Engineer.

Plain HTML, CSS and JavaScript with no build step and no frameworks. "Platform blueprint" theme: a blueprint grid, Space Grotesk / Inter / JetBrains Mono, light and dark.

- **Dock**: a floating glass dock at the bottom (Home, Work log, Skills, Field notes, Contact, light/dark). It marks the section you're in.
- **Home**: name, role, summary, location and availability (Available, Onsite, Remote, Hybrid, Relocation), the "secure cloud solutions" call-out, a live **platform topology** (the main tools wired to a hub, with packets flowing along the edges) and counts of roles, projects, tools and skill groups.
- **Work log**: a `git log --graph` style timeline. Each company is a branch with its role, dates and location; each project is a commit card with domain, status (Running / Completed), tech icons, and an expandable list of activities and the full tech stack.
- **Skills**: one card per group from `content/stack.md`, every skill with its icon. AWS services use the official AWS Architecture Icons; other tools use brand marks (`assets/icons/`).
- **Field notes**: cards linking to the cheat sheets (eks, docker, argocd and terraform .matheenaiops.com) and the daily news page (updates.matheenaiops.com).
- **Contact**: email, phone, LinkedIn and GitHub.

Respects `prefers-reduced-motion` (no animations) and `prefers-color-scheme`, and works on phones.

The earlier cockpit theme is preserved on the `backup/cockpit-theme` branch; the cloud-console theme is in the git history before this redesign.

AWS service icons are the AWS Architecture Icons; other logos come from Iconify, Devicon, LobeHub, thesvg, Simple Icons, Google Cloud's icon set and Grafana's own repositories. All marks belong to their owners.

Sections have clean URLs with no `#`: `/work-log`, `/skills`, `/notes` and `/contact`. The address bar follows the section you're reading, Back/Forward work, and old `#…` links still open the right section. GitHub Pages serves `404.html` for these paths, which hands them back to the page.

## Run locally

Double-click `preview.bat` (Windows) or run `./preview.sh` (macOS / Linux). Either one starts a local server and opens http://localhost:8000. Opening `index.html` directly won't load the work log or skills, because browsers block that for local files. The local server doesn't use `404.html`, so refreshing on a path like `/skills` only works on the live site; locally, start from `/`.

## Publish on GitHub Pages

1. Go to **Settings → Pages** in this repository.
2. Under **Build and deployment**, set *Source* to **Deploy from a branch**.
3. Pick the branch (`main` once this is merged, or `al-site`) and the `/ (root)` folder, then save.
4. The site will be live at `https://<your-username>.github.io/portfolio/` within a minute or two.

## Editing content

- **Work log** and **Skills** content lives in `content/worklog.md` and `content/stack.md`. See [`content/USAGE.md`](content/USAGE.md) for the format.
- Other text (home, field notes, contact) is in `index.html`. The tools in the home topology are listed in `js/main.js` (search for `WANT`).
- Skill icons are mapped in `js/icons.js`.
- Colours and fonts are CSS variables at the top of `styles.css` (light and dark).

## Deploying changes

`index.html` loads `styles.css` and the scripts with a `?v=` version tag, so visitors never get a new page with an old cached stylesheet (GitHub Pages caches assets for about 10 minutes). When you change CSS or JS, bump the tag, for example:

```bash
V=$(git rev-parse --short HEAD); sed -i -E "s/\?v=[a-z0-9]+/?v=$V/g" index.html
```
