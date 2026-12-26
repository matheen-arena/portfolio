# Editing the portfolio content

**Every piece of text on the site comes from the Markdown files in this folder.** Edit a file and commit. You don't need to touch any HTML or JavaScript to add, change or remove content.

| File | Controls |
| --- | --- |
| `content/profile.md` | **Home**: name, tagline, summary, location, availability, email, main button, the tools in the topology, and the "Let's talk" call-out |
| `content/worklog.md` | **Work log**: every role, project, activity and **tech stack** |
| `content/certifications.md` | **Certifications**: one card per certification, each linking to its verification page. The section and its dock icon stay hidden while the file has none. |
| `content/stack.md` | **Skills**: cards, optional sub-groups (e.g. per cloud provider) and skills |
| `content/icons.md` | **Icons**: which picture each tool name shows, everywhere on the site |
| `content/notes.md` | **Field notes**: the cheat-sheet and daily-news cards |
| `content/education.md` | **Education**: one card per qualification (degree, subjects, institution, years, location). The section and its dock icon stay hidden while the file has none. |
| `content/contact.md` | **Contact**: heading, contact rows and the two buttons |

Sections are numbered automatically in page order (01, 02, …), skipping any that are hidden.

## Quick start: how to edit

**On GitHub (no tools needed):** open the file on github.com → pencil icon (*Edit this file*) → make the change → *Commit changes* to `main`. The live site updates within a minute or two.

**On your computer:** edit the file, preview with `preview.bat` (Windows) or `./preview.sh` (macOS / Linux) at http://localhost:8000, then commit and push to `main` (or push to a branch and open a pull request).

Every change is just text in these files. Nothing has to be built, and no number has to be updated by hand.

## I want to… (cookbook)

| I want to… | File | Do this |
| --- | --- | --- |
| Change my name, tagline or summary | `profile.md` | Edit `- name:`, `- tagline:` or `- summary:` |
| Add / remove an availability chip | `profile.md` | Edit the comma list in `- availability:` |
| Change the tools around the home hub | `profile.md` | Edit `- topology:` (each needs an icon in `icons.md`) |
| Change or hide the "Let's talk" card | `profile.md` | Edit the `## Call-out` block, or delete it to hide the card |
| Update my resume | `resume/` + `profile.md` | Upload the new PDF to `resume/` (same name: nothing else to do; new name: change the path in `- resume:`) |
| Change a symbol (`//`, `→`, `$`, `↗`) | `profile.md` | Edit `tagline prefix`, `button icon` or `prompt`; empty value hides it |
| Change the footer text / year | `profile.md` | Edit `- footer: © {year} {name}` |
| Add a new job | `worklog.md` | Add a `## Title \| Company` block at the top; move `- badge: current` to it |
| Add a project | `worklog.md` | Add a `### Project` block under its role, with `- status: running` |
| Mark a project finished | `worklog.md` | Change its line to `- status: completed` |
| Add / change an activity | `worklog.md` | Add or edit a `- [TAG] text` line under the project |
| Change a project's tech stack | `worklog.md` | Edit its `- stack:` line (comma-separated) |
| Remove a project / job | `worklog.md` | Delete its `###` block / its `##` block with everything under it |
| Add a certification | `certifications.md` | Add a `## Name` block with `issued`, `link`, `logo` |
| Give a certification its badge image | `certifications.md` | Save the image in `assets/certs/`, set `- logo: assets/certs/<file>` |
| Add a skill | `stack.md` | Add `- Skill` under the right `##` (or `###`) |
| Add a skill with a new logo | `icons.md` + `stack.md` | See *Step by step: add a new skill with an icon* below |
| Add a skill card | `stack.md` | Add a `## Card name` block with `color:` and `- skill` lines |
| Split a card by provider | `stack.md` | Add `### Provider` lines inside the card |
| Remove a skill / card | `stack.md` | Delete its line / its `##` block |
| Change a tool's icon everywhere | `icons.md` | Change the path on its line |
| Add / remove a Field notes card | `notes.md` | Add / delete a `## Title` block |
| Add / change a qualification | `education.md` | Add / edit a `## Degree` block (`field`, `institution`, `years`, `location`) |
| Change phone, email or social links | `contact.md` | Edit the `- value:` and `- link:` of that row |
| Change a section's title or intro | that section's file | Edit `- title:`, `- command:` or `- intro:` at the top |
| Change colours or fonts | `styles.css` | Edit the variables at the top (`--accent`, `--bg`, …) |

## Shared rules (all files)

- A field is a line `- key: value`. Put the value after the colon; leave a line out if you don't need it.
- `**bold**` works in text fields (summaries, intros, descriptions, activities).
- Lists are comma-separated: `- availability: Available, Onsite, Remote`.
- Buttons are `text | link`: `- button: See the work | #work`.
- Links can be `https://…`, `mailto:…`, `tel:…`, or a section on this page: `#home`, `#work`, `#certs`, `#stack`, `#notes`, `#edu`, `#contact`. Web links open in a new tab.
- Icons and logos are paths inside the repo (`assets/icons/…`) or an `https://` URL.
- Everything before the first `##` in a file is about the file's section (its header); each `##` starts one item (a card, a row, a role).
- `<!-- comments -->` are ignored, and so are blank lines. Use them for notes to yourself, or to switch something off without deleting it.
- **Order matters:** things appear on the site in the same order as in the file, top to bottom.
- A field line must start with `- ` (dash, space) and have `: ` (colon, space) after the key. A line without that pattern is simply ignored.

### Section header (top of worklog, certifications, stack, notes, education and contact)

| Field | Shows as |
| --- | --- |
| `- title: Work log` | The big section title (and the dock tooltip). In `contact.md`, `**bold**` words are shown in the accent colour. |
| `- command: git log --graph` | The small terminal-style line above the title, after the section number |
| `- intro: …` | The line under the title. Counts can be inserted: `{roles}`, `{projects}` in worklog; `{tools}`, `{groups}` in stack; `{count}` in certifications, notes and education. In Skills the search box sits under the title, so no intro is needed. |

---

## `profile.md`

```markdown
- name: Abdul Matheen                ← first word on line 1, the rest in the gradient on line 2; also the footer and the top-right tag
- monogram: a                        ← the letter in the dark tile (top right and the topology hub)
- tagline prefix: //                 ← symbol before the tagline (empty = none)
- tagline: Cloud & Platform Engineer · Chennai, India
- summary: Cloud and Platform Engineer with expertise in …
- location: Asia Pacific (Chennai)   ← the first chip, with the green pulse
- availability: Available, Onsite, Remote, Hybrid
- email: matheenroy@gmail.com        ← the second button
- resume: Download resume | resume/Abdul_DevOps_Resume.pdf   ← highlighted download button at the top right (icon only on phones); delete the line to hide it
- button: See the work | #work       ← the main (orange) button
- button icon: →                     ← symbol after the button text (empty = none)
- footer: © {year} {name}            ← footer text; {year} is filled in with the current year automatically, {name} with the name above. Write a fixed year instead (e.g. © 2026 {name}) if you prefer.
- topology: AWS, EKS, ECS, Terraform, …   ← tools around the hub, in order; each needs an icon in icons.md

## Call-out
- window: ~/lets-talk.sh             ← the terminal window title
- prompt: $                          ← the prompt symbol before the question (empty = none)
- text: Want to build and maintain **secure cloud solutions** in the age of AI?
- tags: AWS, Terraform, EKS, Observability, AI agents
- button: Let's talk
- button icon: ↗                     ← symbol in the round button (empty = none)
- link: mailto:matheenroy@gmail.com
```

Delete the `## Call-out` block to hide the call-out. For the four symbol lines (`tagline prefix`, `button icon`, `prompt`, `button icon`): write any character or short text (e.g. `>`, `❯`, `→`, `↗`, `»`); leave the value empty (`- prompt:`) to hide the symbol; delete the line to use the default.

---

## `certifications.md`

```markdown
## AWS Certified Solutions Architect – Associate     ← the certification name (required)
- issuer: Amazon Web Services                        ← small orange line above the name
- issued: Mar 2025
- expires: Mar 2028                                  ← optional
- id: ABCDEFG1234                                    ← optional credential ID
- link: https://www.credly.com/badges/…              ← the whole card opens this, with a "Verify ↗" label
- logo: assets/certs/my-badge.png                    ← optional; see "Certification logos" below
```

| Field | Required | Shows as |
| --- | --- | --- |
| `## Name` | yes | The certification name |
| `- issuer:` | no | Small orange line above the name |
| `- issued:` | no | "Issued: …" (any text: `2026`, `Mar 2026`) |
| `- expires:` | no | "Expires: …" |
| `- id:` | no | "ID …" (credential ID) |
| `- link:` | no | The whole card opens it, with a "Verify ↗" label |
| `- logo:` | no | The picture on the card (see below) |

Add one `##` block per certification, in the order you want. Remove one by deleting its block. A commented example is in the file. While the file has no certifications, the Certifications section and its dock icon hide themselves.

### Certification logos

Each certification can have its own logo through its `- logo:` line. Three ways to set it:

| Value | Example | Use it for |
| --- | --- | --- |
| A file in the repo | `- logo: assets/certs/aws-serverless.png` | Your own badge image. Save it in `assets/certs/` (SVG, PNG or WebP; square, 200 px or larger). On Credly, open the badge, download its image, and save it there. |
| An image on the web | `- logo: https://example.com/badge.png` | An image hosted elsewhere (must start with `https://`) |
| A tool name | `- logo: AWS` | Any name listed in `content/icons.md` |

Without a `logo:` line, the issuer name is looked up in `icons.md` (so `- issuer: Amazon Web Services` can show the AWS logo if you add that name there). If nothing matches, a badge symbol is shown.

---

## `notes.md`

```markdown
## EKS                                   ← card title
- kind: Cheat sheet                      ← small orange label
- link: https://eks.matheenaiops.com     ← the card opens this; its address is shown on the card
- logo: assets/icons/aws/eks.svg
- description: kubectl commands for Amazon EKS
- wide: yes                              ← optional: the card spans the full row
```

The file starts with the section header (`title`, `command`, `intro`). Cards appear in file order, four per row on desktop. Add a card by copying a `##` block; remove one by deleting it. Without `logo:`, the card title is looked up in `icons.md`.

---

## `education.md`

```markdown
## Bachelor of Engineering                    ← the qualification (required)
- field: Computer Science & Mathematics       ← subjects / major (optional)
- institution: Name of the college or school  ← optional
- years: 2020 – 2024                          ← optional, small orange line above the name
- location: India                             ← optional
- grade: 8.5 CGPA                             ← optional
- link: https://…                             ← optional: makes the card clickable
- logo: assets/education/college.png          ← optional: image path, https:// image, or a name from icons.md
```

One `##` block per qualification, newest first; cards appear in file order, two or three per row. Without a `logo:` a graduation-cap mark is shown. The section header (`title`, `command`, `intro`) is at the top of the file. Delete every `##` block and the section and its dock icon hide themselves.

---

## `contact.md`

```markdown
- primary: Send email | mailto:matheenroy@gmail.com?subject=Let%27s%20talk
- secondary: Connect on LinkedIn | https://linkedin.com/in/abumatheen

## Email                                 ← the small label on the left
- value: matheenroy@gmail.com            ← the large text
- link: mailto:matheenroy@gmail.com      ← web links show ↗, others →
```

The file starts with the section header: `- title:` (here `Let's build something **reliable.**`, with the bold words in orange), `- command:` and `- intro:`. Rows appear in file order; add a row by copying a `##` block (e.g. `## WhatsApp` with `- value:` and `- link: https://wa.me/…`), remove one by deleting it. Leave out `- link:` for a row that isn't clickable.


---

## `worklog.md`

### Pattern

```markdown
## <Job title> | <Company>
- when: <Start> – <End>
- where: <City, Country>
- badge: <current | intern | any word>      ← optional

### <Project name>
- domain: <Domain>
- stack: <Tech 1>, <Tech 2>, <Tech 3>

- [<TAG>] <Bullet text, with **bold** where you want emphasis>
- [<TAG>] <Next bullet>
```

### What each line becomes

| Line in the file | Where it shows on the site |
| --- | --- |
| `## Cloud and Platform Engineer \| zeb` | The company heading in the timeline (company, role, dates, location). The `\|` separates title from company. |
| `- when: May 2026 – Present` | The company's dates, shown under its heading in the timeline |
| `- where: Chennai, India` | The role's location, under its heading |
| `- branch: avasoft` | Optional. The small git-branch label above the company name. Without it, the label is the company name in lower case with hyphens ("Stellar Innovations" → `stellar-innovations`). Orange for the current role, blue for the others. |
| `- badge: current` | Green "current" pill, and the role's projects show as **Running**. Any other word (e.g. `intern`) shows a plain pill and **Completed**. Leave the line out for no pill. |
| `### AWS Enterprise Grafana & OTEL Implementation` | One project card in the timeline, in file order. The first project opens by default. |
| `- domain: Retail` | The domain pill on the project card |
| `- status: running` | The project's state: `running` shows a green pulsing **Running**, `completed` shows **Completed**. Optional: without it, a project under the role with `- badge: current` shows Running and every other project shows Completed. |
| `- stack: AWS, Amazon EKS, Terraform` | **The project's tech stack.** Shown as chips with icons inside the project card, and as up to six icons on the closed card. Separate with commas (or `·`). Add, remove or reorder tech here; leave the line out for no tech stack. |
| `- [OBSERVABILITY] Designed and …` | One activity inside the project card. The word in `[ ]` is the small tag on the left. |
| `**Grafana Alloy**` inside a bullet | Bold text |

### Rules

- `when`, `where`, `badge` and `branch` belong to the role, so put them right under the `##` line, before the first `###`.
- `domain`, `status` and `stack` belong to a project, so put them right under its `###` line.
- A role can have any number of projects; a project can have any number of bullets.
- Tags are shown in capitals. Colours follow the tag: `SECURITY`, `WAFR`, `DEVSECOPS` red; `AI`, `AI AGENTS` purple; `COST`, `OBSERVABILITY`, `GRAFANA`, `PRODUCTION …` orange; `CI/CD`, `SCM`, `DEPLOY`, `ARGO` green; anything else blue.
- Blank lines are optional. `<!-- comments -->` are ignored.

### Project status (Running / Completed)

Each project card shows a state in its top-right corner. You set it with one line under the project's `###` heading:

```markdown
### AWS Enterprise Grafana & OTEL Implementation
- domain: Retail
- status: running        ← green pulsing "Running"
```

```markdown
### AWS Enterprise Cloud Modernization
- domain: Finance
- status: completed      ← grey "Completed"
```

- Accepted words: `running` (or `active`, `ongoing`, `in progress`) and `completed` (or `complete`, `done`, `finished`).
- No `status:` line → the project follows its role: Running if the role has `- badge: current`, otherwise Completed.
- **Starting a new project:** add its `###` block under your current role with `- status: running`.
- **Finishing it:** change that line to `- status: completed`.
- **Changing jobs:** move `- badge: current` to the new role. Projects of the old role without a status line switch to Completed by themselves.

### Common edits

**Add a bullet:** add a `- [TAG] text` line under the project.

**Add a project** to a role: add a new block under that role, above or below the other projects:

```markdown
### New Project Name
- domain: Retail
- status: running
- stack: AWS, Terraform

- [AWS] What you did.
```

**Add a new role** (e.g. a new job): add a new `##` block at the top of the file, and remove `- badge: current` from the previous role.

**Remove** anything by deleting its lines. A `###` block removes one project, and a `##` block (with everything under it, up to the next `##`) removes a role.

---

## Skills and icons (`stack.md` + `icons.md`)

Two files work together:

- **`stack.md`** says *which* skills you have and how they are grouped.
- **`icons.md`** says *which picture* each tool name shows. It is used everywhere a tool appears: the Skills cards, the tech-stack chips and icons in the work log, the home-page topology, and the sub-group headings (e.g. "AWS").

### `stack.md` pattern

```markdown
## Cloud Platform              ← a skill card (group)
color: cyan                    ← optional accent colour: orange, blue, green, amber, purple, pink, grey, cyan, lime, red, or #hex

### AWS                        ← optional sub-group inside the card (e.g. per cloud provider)
- EKS                          ← one skill
- Lambda

### Google Cloud
- GCP
- Cloud Run

## Project Management          ← a card with no sub-groups
color: blue
- Jira
- Confluence
```

| Line | Where it shows |
| --- | --- |
| `## Cloud Platform` | One skill card (see *How the cards are arranged* below) |
| `color: cyan` | The card's dot and hover border |
| `### AWS` | A sub-group heading inside the card, with its own icon (looked up in `icons.md` by its name) and its own count |
| `- EKS` | One skill (icon + name) |
| `- Foo \| assets/icons/brand/foo.svg` | A skill with its own icon, without touching `icons.md` (see below) |

### How the cards are arranged

1. Cards with **more than 12 skills** span the full width, at the top (today: Cloud Platform).
2. All other cards are placed **one by one, in the order of their `##` blocks**, each into **whichever column is shortest at that moment**. The height is measured for real, so a card with more skills counts as taller. This keeps the columns level however many cards you add.
3. The number of columns follows the screen: **3** on desktop, **2** on mid-size screens, **1** on phones (each column at least 300 px wide). The layout is redone automatically when the window is resized and while someone searches, so search results also pack neatly.

So a **new card added at the end of the file goes under the currently shortest column**, and its position among the others follows its place in the file: the first cards fill the top row left to right, later ones drop into the gaps.

Order in the file = order on the site. Delete a line to remove a skill; delete a `##` block (up to the next `##`) to remove a card; delete a `###` line and its skills to remove a sub-group.

### `icons.md` pattern

```markdown
- EKS: assets/icons/aws/eks.svg                       ← name: picture
- Grafana Loki, Loki: assets/icons/brand/grafanaloki.svg   ← several names can share one picture
- Logz.io: tile Lz #0a8fdc                            ← no logo? a lettered tile: letters (1–3), then a colour
```

**How a name finds its icon.** The site compares names loosely: upper/lower case, spaces and punctuation are ignored, anything in `(brackets)` is ignored, and a leading `Amazon ` or `AWS ` is ignored. So `EKS`, `Amazon EKS`, `AWS EKS` and `eks` all use the `EKS` line, and `AWS IAM Identity Center` uses `IAM Identity Center`. If two places define the same name, a `- Name | path` line in `stack.md` wins over `icons.md`.

**No icon? Nothing breaks.** A name with no line anywhere shows a grey tile with its initials (e.g. "Kafka" → `K`). In the work log's tech-stack chips, a tool without an icon simply shows its name.

### Step by step: add a new skill with an icon

Example: adding **Kafka** to a "Messaging" card.

1. **Get the logo** as an SVG (PNG works too). Good official sources:
   - AWS services: the AWS Architecture Icons package (aws.amazon.com/architecture/icons). Use the 48 px SVG from the `Arch_…` folder.
   - Other tools: the vendor's own brand / press page, or Simple Icons (simpleicons.org) and Iconify (icon-sets.iconify.design, the "logos" set) for ready-made SVGs.
2. **Save it** in the repo:
   - AWS services → `assets/icons/aws/`
   - everything else → `assets/icons/brand/`

   Use a short lower-case file name, e.g. `assets/icons/brand/kafka.svg`.
3. **Tell the site which name uses it.** Add one line to `content/icons.md`, under a fitting heading:

   ```markdown
   - Kafka, Apache Kafka: assets/icons/brand/kafka.svg
   ```

4. **Add the skill** to `content/stack.md`:

   ```markdown
   ## Messaging
   color: purple
   - Kafka
   ```

5. **Preview, then commit and push** (see *After editing* below).

Shortcut for a one-off: skip step 3 and write the path next to the skill in `stack.md`: `- Kafka | assets/icons/brand/kafka.svg`. Use `icons.md` when the same tool also appears in a project's `stack:` line or the topology, so every place shows the same logo.

**AWS icons vs. other logos.** Files under `assets/icons/aws/` are shown edge-to-edge (they already have their coloured square), and in the topology they fill the whole circle. All other logos sit on a light rounded tile so they stay readable in dark mode.

### Use the same icons elsewhere

- **Project tech stack** (`worklog.md`, `- stack: …`): each tool name is looked up in `icons.md`. Add a line there to give a stack item its logo.
- **Home topology** (`profile.md`, `- topology: …`): only tools that have an icon are drawn, in the order listed.
- **Cards** (`notes.md`, `certifications.md`): use their own `- logo:` field.

---

## Counts are automatic

You never type a number. Every count is worked out from the files each time the page loads, so adding or removing a line updates it straight away:

| Shown on the site | Counted from |
| --- | --- |
| "3 roles · 7 projects" (Work log intro) | `##` roles and `###` projects in `worklog.md` (the `{roles}` and `{projects}` placeholders) |
| "3 projects" under a company | that role's `###` projects |
| "6 activities" on a project | that project's `- [TAG] …` lines |
| "Tech stack · 13" | the items on that project's `- stack:` line |
| "Search 54 skills…" and "6 of 54" (examples) | every `- skill` line in `stack.md` |
| The number on each skill card and sub-group | the skills under that `##` / `###` |
| Section numbers 01, 02, … | the order of the sections, skipping hidden ones |
| The year in the footer | today's date, when `profile.md` uses `{year}` |
| Certifications, Field notes and Education `{count}` | the `##` blocks in those files |

---

## How the site reads these files

- `index.html` is only the layout. When a visitor opens the page, `js/content.js` downloads every file in this folder, `js/icons.js` loads `icons.md`, and `js/main.js` builds the sections from the data.
- The files are fetched fresh on every visit, so a content change shows as soon as GitHub Pages has published it. No cache-tag bump is needed for content.
- If a file has a mistake, only that part is affected: an unknown line is ignored, a missing icon becomes a lettered tile, and a missing file leaves its section empty instead of breaking the page.
- Skills search matches skill names and also card / sub-group names, so searching "aws" lists every AWS service and "observability" lists that card.

---

## Troubleshooting

| What you see | Why, and the fix |
| --- | --- |
| My change isn't on the live site | GitHub Pages takes a minute or two. Check the repo's **Actions** tab for the *pages build and deployment* run, then hard-refresh (Ctrl+Shift+R / Cmd+Shift+R). |
| A line I added doesn't show | It probably doesn't match the pattern: fields need `- key: value` (dash, space, key, colon, space). Check spelling of the key against this guide. |
| A skill shows letters instead of a logo | Its name has no line in `icons.md` (or the path is wrong). Add `- Name: assets/icons/brand/<file>` and check the file exists with exactly that name (case matters). |
| A logo is broken (empty box) | The path in `icons.md` / `logo:` points to a file that doesn't exist. Paths are relative to the repo root and start with `assets/`. |
| The tech stack shows a name but no icon | Same as above: add the name to `icons.md`. |
| A tool is missing from the home topology | Topology only draws tools that have an icon in `icons.md`. |
| The Certifications section disappeared | `certifications.md` has no `##` blocks (or they are inside a `<!-- comment -->`). |
| A whole section is empty | The file is missing or renamed. File names must be exactly as listed at the top of this guide. |
| "The content couldn't be loaded" on the page | A content file couldn't be downloaded; refresh. Locally, it means the page was opened by double-click instead of with `preview.bat` / `preview.sh`. |
| A value with `\|` in it is cut short | `\|` separates text and link in buttons and icon paths. Avoid it in plain text fields. |

---

## After editing

1. Preview locally. The page loads these files, so it must be served, not double-clicked. Double-clicking `index.html` shows a note instead of the content.
   - **Windows:** double-click `preview.bat`
   - **macOS / Linux:** run `./preview.sh`

   Either one starts a local server and opens http://localhost:8000. Refresh after each edit. This needs Python installed.
2. Commit and push. GitHub Pages publishes the change within a minute or two.

The files are fetched fresh on every visit, so content edits don't need the `?v=` cache tag in `index.html` to be bumped. That tag is only needed when you change CSS or JavaScript.
