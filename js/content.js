/* Loads the editable content files in content/ and turns them into the data the page uses
   (rendering lives in js/main.js). Every file and field is documented in content/USAGE.md. */
(function () {
  "use strict";

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // Escape, then turn **bold** into <b>bold</b>.
  const inline = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
  // Drop <!-- comments --> (they may span lines) and split into trimmed lines.
  const lines = text => text.replace(/<!--[\s\S]*?-->/g, "").split(/\r?\n/).map(l => l.trim());
  // "- key: value" (key = letters, digits, spaces, hyphens). Lines like "- [TAG] text" or "- AWS" are not fields.
  const field = line => { const m = line.match(/^-\s*([a-z][a-z0-9 _-]*?)\s*:\s*(.*)$/i); return m ? [m[1].toLowerCase().replace(/[\s_-]+/g, " "), m[2].trim()] : null; };
  const list = v => String(v || "").split(/\s*,\s*/).filter(Boolean);
  // "Text | link" → { text, link }
  const pair = v => { const [text, link = ""] = String(v || "").split(/\s*\|\s*/); return text ? { text, link } : null; };

  /* ---------- generic files: profile.md, certifications.md, notes.md, contact.md ----------
     Fields before the first "##" belong to the file (section header etc.); each "##" starts an item
     with its own fields. */
  function parseDoc(text) {
    const doc = { meta: {}, items: [] };
    let item = null;
    for (const line of lines(text)) {
      let m;
      if ((m = line.match(/^##\s+(.+)$/)) && !line.startsWith("###")) { item = { name: m[1], meta: {} }; doc.items.push(item); }
      else if ((m = field(line))) (item ? item.meta : doc.meta)[m[0]] = m[1];
    }
    return doc;
  }

  /* ---------- worklog.md ---------- */
  function parseWorklog(text) {
    const jobs = [], meta = {};
    let job = null, project = null;
    for (const line of lines(text)) {
      let m;
      if ((m = line.match(/^##\s+(.+?)\s*\|\s*(.+)$/)) && !line.startsWith("###")) {
        job = { title: m[1], company: m[2], when: "", where: "", badge: "", branch: "", projects: [] };
        jobs.push(job); project = null;
      } else if ((m = line.match(/^###\s+(.+)$/)) && job) {
        project = { name: m[1], domain: "", status: "", stack: [], items: [] };
        job.projects.push(project);
      } else if ((m = line.match(/^-\s*\[(.+?)\]\s*(.+)$/)) && project) {
        project.items.push({ tag: m[1].trim().toUpperCase(), text: m[2] });
      } else if ((m = field(line))) {
        const [k, v] = m;
        if (!job) meta[k] = v;
        else if (project && k === "domain") project.domain = v;
        else if (project && k === "status") project.status = v;
        else if (project && k === "stack") project.stack = v.split(/\s*[,·]\s*/).filter(Boolean);
        else if (!project && ["when", "where", "badge", "branch"].includes(k)) job[k] = v;
      }
    }
    return { meta, jobs };
  }

  /* ---------- stack.md ---------- */
  const COLORS = { orange: "#ff5b2e", cyan: "#4fd8ee", lime: "#c4f25a", red: "#ff3b4e", blue: "#8ab4ff", green: "#7cf7c1", amber: "#f5c542", purple: "#c79bff", pink: "#ff7ab6", grey: "#c9c4ba", gray: "#c9c4ba", bone: "#c9c4ba" };

  // "## Group" starts a card; "### Sub-group" (optional) splits a card, e.g. by cloud provider.
  // Skills: "- Name" or "- Name | path/to/icon.svg". Counts are always worked out from these lines.
  function parseStack(text) {
    const groups = [], meta = {}, icons = {};
    let g = null, sub = null;
    for (const line of lines(text)) {
      let m;
      if ((m = line.match(/^###\s+(.+)$/)) && g) {
        sub = { name: m[1], items: [] }; g.subs.push(sub);
      } else if ((m = line.match(/^##\s+(.+)$/))) {
        g = { name: m[1], c: COLORS.grey, items: [], subs: [] }; sub = null;
        groups.push(g);
      } else if ((m = line.match(/^colou?r\s*:\s*(\S+)/i)) && g) {
        const v = m[1].toLowerCase();
        g.c = COLORS[v] || (/^#[0-9a-f]{3,8}$/i.test(v) ? v : COLORS.grey);
      } else if (!g && (m = field(line))) {
        meta[m[0]] = m[1];
      } else if ((m = line.match(/^-\s+(.+)$/)) && g) {
        const [name, src] = m[1].split(/\s*\|\s*/);
        if (!sub) { sub = { name: "", items: [] }; g.subs.push(sub); }
        sub.items.push(name); g.items.push(name);
        if (src) icons[name] = src;
      }
    }
    groups.forEach(x => { x.subs = x.subs.filter(s => s.items.length); });
    return { meta, groups: groups.filter(x => x.items.length), icons };
  }

  /* ---------- icons.md ----------  "- Name, Other name: path"  or  "- Name: tile Ab #0a8fdc" */
  function parseIcons(text) {
    const map = {};
    for (const line of lines(text)) {
      const m = line.match(/^-\s*(.+?)\s*:\s+(\S.*)$/);
      if (m) map[m[1]] = m[2];
    }
    return map;
  }

  const get = url => fetch(url, { cache: "no-cache" }).then(r => { if (!r.ok) throw new Error(url + " " + r.status); return r.text(); });
  const load = (file, parse, empty) => get("content/" + file).then(parse).catch(e => { console.error(e); return empty; });
  const EMPTY = { meta: {}, items: [] };

  // Resolves to everything the page needs. A file that fails to load gives empty data, so the rest still works.
  window.loadContent = () => Promise.all([
    load("icons.md", parseIcons, {}),
    load("profile.md", parseDoc, EMPTY),
    load("worklog.md", parseWorklog, { meta: {}, jobs: [] }),
    load("certifications.md", parseDoc, EMPTY),
    load("stack.md", parseStack, { meta: {}, groups: [], icons: {} }),
    load("notes.md", parseDoc, EMPTY),
    load("education.md", parseDoc, EMPTY),
    load("contact.md", parseDoc, EMPTY)
  ]).then(([icons, profile, work, certs, stack, notes, education, contact]) => ({
    icons,
    profile, work, certs, stack, notes, education, contact,
    jobs: work.jobs, groups: stack.groups,
    inline, esc, list, pair
  }));
})();
