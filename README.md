# portfolio

Personal site for **Abdul Matheen**, Cloud & Platform Engineer.

Plain HTML, CSS and JavaScript with no build step and no frameworks, styled after a cloud management console:

- **Top navigation**: working search (`Alt+S` or `/`) across sections, projects and skills; CloudShell shortcut; notifications; sound toggle; settings (visual mode: browser default, light or dark); region (ap-south-2) and account menus. A favorites bar pins key skills.
- **Console Home**: flash banners with the two headline questions, a welcome widget, *Recently visited* skills, an *Impact summary* and *Experience health* (every role with its state).
- **Profile**: the summary and profile details.
- **Work log**: a projects table (filterable) with a details panel showing each project's activity and tech stack.
- **Skills**: grouped like a service menu, every skill with its icon. AWS services use the official AWS Architecture Icons; other tools use [Simple Icons](https://simpleicons.org) brand marks (`assets/icons/`).
- **CloudShell**: a working shell. Try `help`, `kubectl get pods`, `terraform plan` or `sudo hire-me`.
- **Sound**: an original dark cinematic tech theme, "Core Breach" (120 BPM half-time, D minor), composed for this site and generated live with the Web Audio API: a growling reese sub-bass, power-fifth "braam" hits, half-time drums with a big hall snare, metallic hats, a gated synth pulse, sonar pings, data blips and glitch stutters, with kick-driven ducking. Plus UI clicks and key clicks. No audio files. Toggle it from the speaker icon or press `M`.

Respects `prefers-reduced-motion` and `prefers-color-scheme`, and works on phones (the side navigation becomes a drawer and the table becomes cards).

The previous cockpit / red-alert theme is preserved on the `backup/cockpit-theme` branch.

Not affiliated with Amazon Web Services. AWS service icons © Amazon Web Services; other marks belong to their owners.

## Run locally

Double-click `preview.bat` (Windows) or run `./preview.sh` (macOS / Linux). Either one starts a local server and opens http://localhost:8000. Opening `index.html` directly won't load the work log or skills, because browsers block that for local files.

## Publish on GitHub Pages

1. Go to **Settings → Pages** in this repository.
2. Under **Build and deployment**, set *Source* to **Deploy from a branch**.
3. Pick the branch (`main` once this is merged, or `al-site`) and the `/ (root)` folder, then save.
4. The site will be live at `https://<your-username>.github.io/portfolio/` within a minute or two.

## Editing content

- **Work log** and **Skills** content lives in `content/worklog.md` and `content/stack.md`. See [`content/USAGE.md`](content/USAGE.md) for the format.
- Other text (home widgets, profile, contact) is in `index.html`.
- Skill icons are mapped in `js/icons.js`.
- CloudShell commands are in `js/main.js` (search for `CMDS`).
- Colours and fonts are CSS variables at the top of `styles.css` (light and dark).

## Deploying changes

`index.html` loads `styles.css` and the scripts with a `?v=` version tag, so visitors never get a new page with an old cached stylesheet (GitHub Pages caches assets for about 10 minutes). When you change CSS or JS, bump the tag, for example:

```bash
V=$(git rev-parse --short HEAD); sed -i -E "s/\?v=[a-z0-9]+/?v=$V/g" index.html
```
