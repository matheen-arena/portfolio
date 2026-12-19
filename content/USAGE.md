# Editing the portfolio content

**Every piece of text on the site comes from the Markdown files in this folder.** Edit a file and commit. You don't need to touch any HTML or JavaScript to add, change or remove content.

| File | Controls |
| --- | --- |
| `content/profile.md` | **Home**: name, tagline, summary, location, availability, email, main button, the tools in the topology, and the "Let's talk" call-out |
| `content/worklog.md` | **Work log**: every role, project, activity and **tech stack** |
| `content/certifications.md` | **Certifications**: one card per certification, each linking to its verification page. The section and its dock icon stay hidden while the file has none. |
| `content/stack.md` | **Skills**: groups, skills and (optionally) each skill's icon |
| `content/notes.md` | **Field notes**: the cheat-sheet and daily-news cards |
| `content/contact.md` | **Contact**: heading, contact rows and the two buttons |

Sections are numbered automatically in page order (01, 02, …), skipping any that are hidden.

## Shared rules (all files)

- A field is a line `- key: value`. Put the value after the colon; leave a line out if you don't need it.
- `**bold**` works in text fields (summaries, intros, descriptions, activities).
- Lists are comma-separated: `- availability: Available, Onsite, Remote`.
- Buttons are `text | link`: `- button: See the work | #work`.
- Links can be `https://…`, `mailto:…`, `tel:…`, or a section on this page: `#home`, `#work`, `#certs`, `#stack`, `#notes`, `#contact`. Web links open in a new tab.
- Icons and logos are paths inside the repo (`assets/icons/…`) or an `https://` URL.
- Everything before the first `##` in a file is about the file's section (its header); each `##` starts one item (a card, a row, a role).
- `<!-- comments -->` are ignored, and so are blank lines.

### Section header (top of worklog, certifications, stack, notes and contact)

| Field | Shows as |
| --- | --- |
| `- title: Work log` | The big section title (and the dock tooltip). In `contact.md`, `**bold**` words are shown in the accent colour. |
| `- command: git log --graph` | The small terminal-style line above the title, after the section number |
| `- intro: …` | The line under the title. Counts can be inserted: `{roles}`, `{projects}` in worklog; `{tools}`, `{groups}` in stack; `{count}` in certifications and notes. |

---

## `profile.md`

```markdown
- name: Abdul Matheen                ← first word on line 1, the rest in the gradient on line 2; also the footer and the top-right tag
- monogram: a                        ← the letter in the dark tile (top right and the topology hub)
- tagline: Cloud & Platform Engineer · Chennai, India
- summary: Cloud and Platform Engineer with expertise in …
- location: Asia Pacific (Chennai)   ← the first chip, with the green pulse
- availability: Available, Onsite, Remote, Hybrid
- email: matheenroy@gmail.com        ← the second button
- button: See the work | #work       ← the main (orange) button
- topology: AWS, EKS, ECS, Terraform, …   ← tools around the hub, in order; each needs an icon (see stack.md)

## Call-out
- window: ~/lets-talk.sh             ← the terminal window title
- text: Want to build and maintain **secure cloud solutions** in the age of AI?
- tags: AWS, Terraform, EKS, Observability, AI agents
- button: Let's talk
- link: mailto:matheenroy@gmail.com
```

Delete the `## Call-out` block to hide the call-out.

---

## `certifications.md`

```markdown
## AWS Certified Solutions Architect – Associate     ← the certification name (required)
- issuer: Amazon Web Services                        ← small orange line above the name
- issued: Mar 2025
- expires: Mar 2028                                  ← optional
- id: ABCDEFG1234                                    ← optional credential ID
- link: https://www.credly.com/badges/…              ← the whole card opens this, with a "Verify ↗" label
- logo: assets/icons/aws/aws.svg                     ← optional; without it a badge icon is shown
```

Add one `##` block per certification, in the order you want. Remove one by deleting its block. A commented example is in the file.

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

---

## `contact.md`

```markdown
- primary: Send email | mailto:matheenroy@gmail.com?subject=Let%27s%20talk
- secondary: Connect on LinkedIn | https://linkedin.com/in/abumatheen

## Email                                 ← the small label on the left
- value: matheenroy@gmail.com            ← the large text
- link: mailto:matheenroy@gmail.com      ← web links show ↗, others →
```

---

Order matters: things appear on the site in the same order as in the file (top to bottom).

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
| `- badge: current` | Green "current" pill, and the role's projects show as **Running**. Any other word (e.g. `intern`) shows a plain pill and **Completed**. Leave the line out for no pill. |
| `### AWS Enterprise Grafana & OTEL Implementation` | One project card in the timeline, in file order. The first project opens by default. |
| `- domain: Retail` | The domain pill on the project card |
| `- status: completed` | Optional. Shows the project as **Completed** even while its role is current. Leave it out and a project follows its role (Running for the current role). |
| `- stack: AWS, Amazon EKS, Terraform` | **The project's tech stack.** Shown as chips with icons inside the project card, and as up to six icons on the closed card. Separate with commas (or `·`). Add, remove or reorder tech here; leave the line out for no tech stack. |
| `- [OBSERVABILITY] Designed and …` | One activity inside the project card. The word in `[ ]` is the small tag on the left. |
| `**Grafana Alloy**` inside a bullet | Bold text |

### Rules

- `when`, `where` and `badge` belong to the role, so put them right under the `##` line, before the first `###`.
- `domain`, `status` and `stack` belong to a project, so put them right under its `###` line.
- A role can have any number of projects; a project can have any number of bullets.
- Tags are shown in capitals. Colours follow the tag: `SECURITY`, `WAFR`, `DEVSECOPS` red; `AI`, `AI AGENTS` purple; `COST`, `OBSERVABILITY`, `GRAFANA`, `PRODUCTION …` orange; `CI/CD`, `SCM`, `DEPLOY`, `ARGO` green; anything else blue.
- Blank lines are optional. `<!-- comments -->` are ignored.

### Common edits

**Add a bullet:** add a `- [TAG] text` line under the project.

**Add a project** to a role: add a new block under that role, above or below the other projects:

```markdown
### New Project Name
- domain: Retail
- stack: AWS, Terraform

- [AWS] What you did.
```

**Add a new role** (e.g. a new job): add a new `##` block at the top of the file, and remove `- badge: current` from the previous role.

**Remove** anything by deleting its lines. A `###` block removes one project, and a `##` block (with everything under it, up to the next `##`) removes a role.

---

## `stack.md`

### Pattern

```markdown
## <Cluster name>
color: <colour>                ← optional: the colour of the group's dot and hover border
- <Skill>
- <Skill>
```

### What each line becomes

| Line in the file | Where it shows on the site |
| --- | --- |
| `## Observability` | One group card in the Skills section |
| `color: green` | The group's accent colour (dot and hover border). Optional. |
| `- Grafana Loki` | One skill tile (icon + name) in that group |
| `- Jira \| assets/icons/brand/jira.svg` | A skill with its own icon |

### Rules

- Groups appear in file order, and skills in file order inside each group. A group with more than 12 skills spans the full width.
- **Icons are picked automatically from the skill name** (`js/icons.js`): AWS services use the official AWS Architecture Icons, other tools use their own logos. "Amazon EKS", "AWS EKS" and "EKS" all find the same icon. A skill with no known icon gets a lettered tile, so nothing breaks.
- **To give a skill its own icon**, add the SVG under `assets/icons/` and write the skill as `- Name | path`, e.g. `- Jira | assets/icons/brand/jira.svg`. This also works for tools used only in a project's `stack:` or in the topology: list them here with an icon.
- A group with no skills is skipped.

### Common edits

**Add a skill:** add a `- Skill` line under the right cluster. **Remove** one by deleting its line.

**Add a group:**

```markdown
## Messaging
color: purple
- Kafka
- SQS
```

---

## After editing

1. Preview locally. The page loads these files, so it must be served, not double-clicked. Double-clicking `index.html` shows a note instead of the content.
   - **Windows:** double-click `preview.bat`
   - **macOS / Linux:** run `./preview.sh`

   Either one starts a local server and opens http://localhost:8000. Refresh after each edit. This needs Python installed.
2. Commit and push. GitHub Pages publishes the change within a minute or two.

The files are fetched fresh on every visit, so content edits don't need the `?v=` cache tag in `index.html` to be bumped. That tag is only needed when you change CSS or JavaScript.
