/* Loads the editable content files (content/worklog.md, content/stack.md) and turns them
   into the data the page uses (rendering lives in js/main.js). The format is documented in content/USAGE.md. */
(function () {
  "use strict";

  const esc = s => s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // Escape, then turn **bold** into <b>bold</b>.
  const inline = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
  // Drop <!-- comments --> (they may span lines) and split into trimmed lines.
  const lines = text => text.replace(/<!--[\s\S]*?-->/g, "").split(/\r?\n/).map(l => l.trim());
  const meta = line => { const m = line.match(/^-\s*([a-z]+)\s*:\s*(.*)$/i); return m ? [m[1].toLowerCase(), m[2].trim()] : null; };

  /* ---------- worklog.md ---------- */
  function parseWorklog(text) {
    const jobs = [];
    let job = null, project = null;
    for (const line of lines(text)) {
      let m;
      if ((m = line.match(/^##\s+(.+?)\s*\|\s*(.+)$/)) && !line.startsWith("###")) {
        job = { title: m[1], company: m[2], when: "", where: "", badge: "", projects: [] };
        jobs.push(job); project = null;
      } else if ((m = line.match(/^###\s+(.+)$/)) && job) {
        project = { name: m[1], domain: "", status: "", stack: [], items: [] };
        job.projects.push(project);
      } else if ((m = line.match(/^-\s*\[(.+?)\]\s*(.+)$/)) && project) {
        project.items.push({ tag: m[1].trim().toUpperCase(), text: m[2] });
      } else if ((m = meta(line))) {
        const [k, v] = m;
        if (project && k === "domain") project.domain = v;
        else if (project && k === "status") project.status = v;
        else if (project && k === "stack") project.stack = v.split(/\s*[,·]\s*/).filter(Boolean);
        else if (job && !project && ["when", "where", "badge"].includes(k)) job[k] = v;
      }
    }
    return jobs;
  }

  /* ---------- stack.md ---------- */
  const COLORS = { orange: "#ff5b2e", cyan: "#4fd8ee", lime: "#c4f25a", red: "#ff3b4e", blue: "#8ab4ff", green: "#7cf7c1", amber: "#f5c542", purple: "#c79bff", pink: "#ff7ab6", grey: "#c9c4ba", gray: "#c9c4ba", bone: "#c9c4ba" };

  function parseStack(text) {
    const groups = [];
    let g = null;
    for (const line of lines(text)) {
      let m;
      if ((m = line.match(/^##\s+(.+)$/)) && !line.startsWith("###")) {
        g = { name: m[1], c: COLORS.grey, items: [] };
        groups.push(g);
      } else if ((m = line.match(/^colou?r\s*:\s*(\S+)/i)) && g) {
        const v = m[1].toLowerCase();
        g.c = COLORS[v] || (/^#[0-9a-f]{3,8}$/i.test(v) ? v : COLORS.grey);
      } else if ((m = line.match(/^-\s+(.+)$/)) && g) {
        g.items.push(m[1]);
      }
    }
    return groups.filter(x => x.items.length);
  }

  const get = url => fetch(url, { cache: "no-cache" }).then(r => { if (!r.ok) throw new Error(url + " " + r.status); return r.text(); });

  // Resolves to { jobs, groups }. A file that fails to load gives an empty list, so the rest of the page still works.
  window.loadContent = () => Promise.all([
    get("content/worklog.md").then(parseWorklog).catch(e => { console.error(e); return []; }),
    get("content/stack.md").then(parseStack).catch(e => { console.error(e); return []; })
  ]).then(([jobs, groups]) => ({ jobs, groups, inline, esc }));
})();
