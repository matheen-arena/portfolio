# Editing the portfolio content

The **Work log** and **Skills** sections are generated from Markdown files. Edit those files and commit. You don't need to touch any HTML or JavaScript.

| File | Controls | Also feeds |
| --- | --- | --- |
| `content/worklog.md` | The **Work log** section: one row per project in the Projects table, with full details in the panel below it. Also the **Experience health** widget and the role links in the side navigation. | CloudShell command `experience`, search |
| `content/stack.md` | The **Skills** section (groups of skills, each with its icon) and the favorites bar | CloudShell command `skills`, search |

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
| `## Cloud and Platform Engineer \| zeb` | The company row in the Projects table (company, role, dates, location). The `\|` separates title from company. |
| `- when: May 2026 – Present` | The company's dates, shown once in its row of the Projects table |
| `- where: Chennai, India` | "Where" in the project details. The terminal uses the part before the comma. |
| `- badge: current` | Green "current" pill, and the role's projects show as **Running**. Any other word (e.g. `intern`) shows a plain pill and **Completed**. Leave the line out for no pill. |
| `### DevOps & Platform Engineering` | One row in the Projects table. Projects are numbered in file order (#1, #2, …). |
| `- domain: Retail` | The Domain column |
| `- status: completed` | Optional. Shows the project as **Completed** even while its role is current. Leave it out and a project follows its role (Running for the current role). |
| `- stack: AWS, Amazon EKS, Terraform` | The **Tech stack** tab in the project details, as chips with icons where one exists. Separate with commas (or `·`). |
| `- [OBSERVABILITY] Designed and …` | One entry in the **Activity** tab of the project details. The word in `[ ]` is the small tag on the left. |
| `**Grafana Alloy**` inside a bullet | Bold text |

### Rules

- `when`, `where` and `badge` belong to the role, so put them right under the `##` line, before the first `###`.
- `domain`, `status` and `stack` belong to a project, so put them right under its `###` line.
- A role can have any number of projects; a project can have any number of bullets.
- Tags are shown in capitals. Tags containing `COST` are amber, `SECURITY` or `WAFR` red, `AI` or `AI AGENTS` purple, and any other tag blue.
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
color: <colour>                ← optional, kept for compatibility (not used by the current theme)
- <Skill>
- <Skill>
```

### What each line becomes

| Line in the file | Where it shows on the site |
| --- | --- |
| `## Observability` | One group box in the Skills section, with a matching category icon |
| `color: green` | Not used by the current theme; safe to keep or remove |
| `- Grafana Loki` | One skill tile (icon + name) in that group |

### Rules

- Groups appear in file order, and skills in file order inside each group. A group with more than 12 skills spans the full width.
- **Icons are picked automatically from the skill name** (`js/icons.js`): AWS services use the official AWS Architecture Icons, other tools use their own logos. "Amazon EKS", "AWS EKS" and "EKS" all find the same icon. A skill with no known icon gets a lettered tile, so nothing breaks.
- To give a new skill an icon, add its SVG to `assets/icons/aws/` or `assets/icons/brand/` and a line for it in the `MAP` in `js/icons.js`.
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

1. Preview locally. The page loads these files, so it must be served, not double-clicked. Double-clicking `index.html` shows a note in place of these sections.
   - **Windows:** double-click `preview.bat`
   - **macOS / Linux:** run `./preview.sh`

   Either one starts a local server and opens http://localhost:8000. Refresh after each edit. This needs Python installed.
2. Commit and push. GitHub Pages publishes the change within a minute or two.

The files are fetched fresh on every visit, so content edits don't need the `?v=` cache tag in `index.html` to be bumped. That tag is only needed when you change CSS or JavaScript.
