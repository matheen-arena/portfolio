# portfolio

Personal site for **Abdul Matheen**, Cloud & Platform Engineer.

Plain HTML, CSS and JavaScript with no build step and no frameworks, styled after a cloud management console:

- **Top navigation**: working search (`Alt+S` or `/`) across sections, projects and skills; CloudShell shortcut; notifications; settings (visual mode: browser default, light or dark); location (Asia Pacific (Chennai)) with work availability; account menu. On wide screens the side bar slides in while you scroll and hides 3 seconds after scrolling stops (not while the pointer is on it); the menu button shows it on demand.
- **Console Home**: flash banners with the two headline questions, a welcome widget and *Experience health* (every role with its state).
- **Work log**: a projects table (filterable), grouped by company with each company's role and dates shown once, and a details panel showing each project's activity and tech stack.
- **Skills**: grouped like a service menu, every skill with its icon. AWS services use the official AWS Architecture Icons; other tools use [Simple Icons](https://simpleicons.org) brand marks (`assets/icons/`).
- **Cheat sheets**: links in the side navigation (and in search) to eks.matheenaiops.com, docker.matheenaiops.com, argocd.matheenaiops.com and terraform.matheenaiops.com.
- **Daily news**: a side-navigation link (and search result) to updates.matheenaiops.com, the daily AWS / Kubernetes / Argo CD / Grafana / Terraform news page.
- **CloudShell**: a working shell. Try `help`, `kubectl get pods`, `terraform plan` or `sudo hire-me`.

Respects `prefers-reduced-motion` and `prefers-color-scheme`, and works on phones (the side navigation becomes a drawer and the table becomes cards).

The previous cockpit / red-alert theme is preserved on the `backup/cockpit-theme` branch.

AWS service icons are the AWS Architecture Icons; other logos come from Iconify, Devicon, LobeHub, thesvg, Simple Icons, Google Cloud's icon set and Grafana's own repositories. All marks belong to their owners.

Sections have clean URLs with no `#`: `/work-log`, `/skills`, `/cloudshell` and `/contact`. The address bar follows the section you're reading, Back/Forward work, and old `#…` links still open the right section. GitHub Pages serves `404.html` for these paths, which hands them back to the page.

## Run locally

Double-click `preview.bat` (Windows) or run `./preview.sh` (macOS / Linux). Either one starts a local server and opens http://localhost:8000. Opening `index.html` directly won't load the work log or skills, because browsers block that for local files. The local server doesn't use `404.html`, so refreshing on a path like `/skills` only works on the live site; locally, start from `/`.

## Publish on GitHub Pages

1. Go to **Settings → Pages** in this repository.
2. Under **Build and deployment**, set *Source* to **Deploy from a branch**.
3. Pick the branch (`main` once this is merged, or `al-site`) and the `/ (root)` folder, then save.
4. The site will be live at `https://<your-username>.github.io/portfolio/` within a minute or two.

## Editing content

- **Work log** and **Skills** content lives in `content/worklog.md` and `content/stack.md`. See [`content/USAGE.md`](content/USAGE.md) for the format.
- Other text (home widgets, contact) is in `index.html`.
- Skill icons are mapped in `js/icons.js`.
- CloudShell commands are in `js/main.js` (search for `CMDS`).
- Colours and fonts are CSS variables at the top of `styles.css` (light and dark).

## Deploying changes

`index.html` loads `styles.css` and the scripts with a `?v=` version tag, so visitors never get a new page with an old cached stylesheet (GitHub Pages caches assets for about 10 minutes). When you change CSS or JS, bump the tag, for example:

```bash
V=$(git rev-parse --short HEAD); sed -i -E "s/\?v=[a-z0-9]+/?v=$V/g" index.html
```
