(async function () {
  "use strict";

  // Every piece of text on the page comes from the Markdown files in content/ (see content/USAGE.md).
  const CONTENT = await window.loadContent();
  const { inline, list, pair, profile, work, certs, stack, notes, education, contact } = CONTENT;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  window.SkillIcon.add(CONTENT.icons);   // content/icons.md
  window.SkillIcon.add(stack.icons);     // "- Name | path" lines in content/stack.md win
  const icon = (name, o) => window.SkillIcon.icon(name, o);
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scrollOpts = { behavior: reduceMotion ? "auto" : "smooth", block: "start" };
  const plural = (n, one, many = one + "s") => `${n} ${n === 1 ? one : many}`;
  // Links from the content files: allow web, mail, phone and in-page (#section) links only.
  const safe = u => /^(https?:|mailto:|tel:|#)/i.test(String(u || "").trim()) ? String(u).trim() : "";
  const isExternal = u => /^https?:/i.test(u);
  const linkAttrs = u => isExternal(u) ? ` href="${esc(u)}" target="_blank" rel="noopener"` : ` href="${esc(u)}"`;
  const P = profile.meta;


  // Opened straight from disk (file://), browsers block reading the content files. Say so instead of leaving gaps.
  if (!CONTENT.jobs.length && !CONTENT.groups.length) {
    const el = $("#load-note"); el.hidden = false;
    el.innerHTML = location.protocol === "file:"
      ? "The page is built from <code>content/*.md</code>, which browsers block when it is opened as a file. Preview it with <code>preview.bat</code> (Windows) or <code>./preview.sh</code> (macOS / Linux), then open <code>http://localhost:8000</code>."
      : "The content couldn't be loaded. Please refresh the page.";
  }

  /* ================= DATA ================= */
  const PROJECTS = CONTENT.jobs.flatMap(j => j.projects.map(p => ({ j, p })));
  const allSkills = CONTENT.groups.flatMap(g => g.items);
  const isCurrent = j => j.badge.toLowerCase() === "current";
  // Project state comes from worklog.md: "- status: running" or "- status: completed".
  // Without a status line, a project is Running while its role has "- badge: current", otherwise Completed.
  const isRunning = (j, p) => {
    const st = p.status.trim().toLowerCase();
    if (/^(running|active|ongoing|in progress)$/.test(st)) return true;
    if (/^(completed|complete|done|finished)$/.test(st)) return false;
    return isCurrent(j);
  };
  const tagClass = t => /COST/.test(t) ? "t-cost" : /SECURITY|WAFR|DEVSECOPS/.test(t) ? "t-sec" : /\bAI\b|AI AGENT/.test(t) ? "t-ai"
    : /OBSERV|GRAFANA|PRODUCTION/.test(t) ? "t-obs" : /CI\/CD|SCM|DEPLOY|ARGO/.test(t) ? "t-ci" : "";
  // "{roles}" style placeholders in section intros.
  const fill = (s, vars) => String(s || "").replace(/\{(\w+)\}/g, (m, k) => k in vars ? vars[k] : m);

  /* ================= SECTION HEADERS (title / command / intro from each file) ================= */
  // Sections are numbered in page order, skipping any that are hidden (e.g. no certifications yet).
  const showCerts = certs.items.length > 0;
  $("#certs").hidden = !showCerts;
  $('.dock-item[data-sec="certs"]').hidden = !showCerts;
  const showEdu = education.items.length > 0;
  $("#edu").hidden = !showEdu;
  $('.dock-item[data-sec="edu"]').hidden = !showEdu;
  const HEADS = {
    work: { meta: work.meta, title: "Work log", vars: { roles: plural(CONTENT.jobs.length, "role"), projects: plural(PROJECTS.length, "project") } },
    certs: { meta: certs.meta, title: "Certifications", vars: { count: plural(certs.items.length, "certification") } },
    stack: { meta: stack.meta, title: "Skills", vars: { tools: allSkills.length, groups: plural(CONTENT.groups.length, "group") } },
    notes: { meta: notes.meta, title: "Field notes", vars: { count: notes.items.length } },
    edu: { meta: education.meta, title: "Education", vars: { count: education.items.length } },
    contact: { meta: contact.meta, title: "Contact", vars: {}, cls: "contact-title" }
  };
  let num = 0;
  $$("main > section.sec").forEach(sec => {
    const h = HEADS[sec.id]; if (!h || sec.hidden) return;
    const m = h.meta, title = m.title || h.title;
    num++;
    $(`[data-head="${sec.id}"]`).innerHTML = `
      <p class="eyebrow">${String(num).padStart(2, "0")}${m.command ? ` · <code>${esc(m.command)}</code>` : ""}</p>
      <h2 id="${sec.id}-h"${h.cls ? ` class="${h.cls}"` : ""}>${inline(title)}</h2>
      ${m.intro ? `<p class="sec-sub">${inline(fill(m.intro, h.vars))}</p>` : ""}`;
    const tip = $(`.dock-item[data-sec="${sec.id}"] .dock-tip`);
    if (tip && sec.id !== "contact") tip.textContent = title.replace(/\*\*/g, "");
  });

  /* ================= HOME (profile.md) ================= */
  const name = P.name || "";
  const [first, ...rest] = name.split(/\s+/);
  $("#home-h").innerHTML = rest.length ? `${esc(first)}<br /><span>${esc(rest.join(" "))}</span>` : esc(name);
  // Decorations: a line that is present but empty hides the symbol; a missing line uses the default.
  const deco = (m, key, dflt) => (key in m ? m[key] : dflt);
  const pre = deco(P, "tagline prefix", "//");
  $("#tagline").textContent = P.tagline ? (pre ? `${pre} ` : "") + P.tagline : "";
  $("#brand-name").textContent = name.toLowerCase();
  // Resume download (profile.md "resume: text | file"): a PDF in the repo (resume/…) or an https:// link.
  {
    const r = pair(P.resume), href = r && (/^resume\/[\w.\- ]+\.pdf$/i.test(r.link) ? r.link : safe(r.link));
    if (href) {
      const a = $("#resume");
      a.href = href.startsWith("resume/") ? encodeURI(href) : href;
      if (href.startsWith("resume/")) a.setAttribute("download", href.split("/").pop());
      else { a.target = "_blank"; a.rel = "noopener"; }
      $("#resume-text").textContent = r.text;
      a.setAttribute("aria-label", r.text);
      a.hidden = false;
    }
  }
  $("#mono").textContent = P.monogram || (name[0] || "").toLowerCase();
  // Footer: profile.md "footer" with {year} (this year, automatically) and {name}.
  $("#footer-text").textContent = fill(P.footer || "© {year} {name}", { year: new Date().getFullYear(), name });
  $("#summary").innerHTML = inline(P.summary || "");
  $("#avail").innerHTML = (P.location ? `<li class="avail-loc"><span class="pulse" aria-hidden="true"></span>${esc(P.location)}</li>` : "")
    + list(P.availability).map(a => `<li>${esc(a)}</li>`).join("");
  {
    const b = pair(P.button), mail = P.email;
    $("#hero-actions").innerHTML = (b && safe(b.link) ? `<a${linkAttrs(safe(b.link))} class="btn btn-primary">${esc(b.text)}${deco(P, "button icon", "→") ? ` <span aria-hidden="true">${esc(deco(P, "button icon", "→"))}</span>` : ""}</a>` : "")
      + (mail ? `<a href="mailto:${esc(mail)}" class="btn btn-ghost">${esc(mail)}</a>` : "");
  }
  {
    const c = (profile.items.find(i => /call/i.test(i.name)) || {}).meta;
    if (c && c.text) {
      const a = $("#ask"), link = safe(c.link);
      if (link) a.setAttribute("href", link);
      // keep the blinking cursor attached to the last word
      const html = inline(c.text).replace(/(\S+)$/, '<span class="nowrap">$1<span class="caret" aria-hidden="true"></span></span>');
      a.innerHTML = `<span class="ask-in">
        <span class="ask-bar" aria-hidden="true"><i></i><i></i><i></i><code>${esc(c.window || "")}</code></span>
        <span class="ask-q">${deco(c, "prompt", "$") ? `<span class="ask-ps" aria-hidden="true">${esc(deco(c, "prompt", "$"))}</span>` : ""}<span>${html}</span></span>
        <span class="ask-foot">
          <span class="ask-tags">${list(c.tags).map(t => `<span>${esc(t)}</span>`).join("")}</span>
          ${c.button ? `<span class="ask-cta">${esc(c.button)}${deco(c, "button icon", "↗") ? `<span class="ask-go" aria-hidden="true">${esc(deco(c, "button icon", "↗"))}</span>` : ""}</span>` : ""}
        </span></span>`;
      a.hidden = false;
    }
  }

  /* ================= HOME: platform topology ================= */
  // The tools listed in profile.md (topology), wired to a hub. Packets flow along the edges (skipped with reduced motion).
  (function topology() {
    const nodes = list(P.topology).filter(n => window.SkillIcon.src(n));
    const C = 260, R = 190, N = nodes.length;
    if (!N) return;
    const pos = nodes.map((n, i) => { const a = -Math.PI / 2 + (i / N) * Math.PI * 2; return [C + R * Math.cos(a), C + R * Math.sin(a)]; });
    const f = v => v.toFixed(1);
    let svg = `<svg viewBox="0 0 520 540" role="img" aria-label="Tools I work with: ${esc(nodes.join(", "))}">
      <defs><radialGradient id="hubGlow"><stop offset="0" class="hg0" /><stop offset="1" class="hg1" /></radialGradient></defs>
      <circle cx="${C}" cy="${C}" r="${R}" class="t-orbit" /><circle cx="${C}" cy="${C}" r="${R * 0.55}" class="t-orbit t-orbit-in" />`;
    pos.forEach(([x, y], i) => {
      const [nx, ny] = pos[(i + 1) % N];
      svg += `<path class="t-ring" d="M${f(x)} ${f(y)} L${f(nx)} ${f(ny)}" />`;
      svg += `<path class="t-edge" id="e${i}" d="M${C} ${C} L${f(x)} ${f(y)}" />`;
    });
    if (!reduceMotion) pos.forEach((_, i) => {
      const dur = (2.6 + (i % 4) * 0.55).toFixed(2), back = i % 3 === 0;
      svg += `<circle r="3.2" class="t-packet${i % 2 ? " alt" : ""}"><animateMotion dur="${dur}s" begin="${(i * 0.37).toFixed(2)}s" repeatCount="indefinite"${back ? ' keyPoints="1;0" keyTimes="0;1" calcMode="linear"' : ""}><mpath href="#e${i}" /></animateMotion></circle>`;
    });
    svg += `<circle cx="${C}" cy="${C}" r="96" fill="url(#hubGlow)" /><g class="t-hub"><rect x="${C - 36}" y="${C - 36}" width="72" height="72" rx="18" /><text x="${C}" y="${C + 16}" text-anchor="middle">${esc(P.monogram || "a")}</text></g>`;
    // AWS architecture icons are a full-bleed coloured square: clip them to the circle so their colour fills it.
    // Other logos sit on a light disc.
    const disc = (n, i, x, y) => {
      const src = esc(window.SkillIcon.src(n));
      if (src.includes("/icons/aws/")) {
        const s = 58;
        return `<clipPath id="nc${i}"><circle cx="${f(x)}" cy="${f(y)}" r="27" /></clipPath>
        <image href="${src}" x="${f(x - s / 2)}" y="${f(y - s / 2)}" width="${s}" height="${s}" clip-path="url(#nc${i})" preserveAspectRatio="xMidYMid slice" />
        <circle class="t-ring-full" cx="${f(x)}" cy="${f(y)}" r="27" />`;
      }
      return `<circle cx="${f(x)}" cy="${f(y)}" r="27" /><image href="${src}" x="${f(x - 15)}" y="${f(y - 15)}" width="30" height="30" />`;
    };
    nodes.forEach((n, i) => {
      const [x, y] = pos[i];
      svg += `<g class="t-node" style="--d:${(i * 0.4).toFixed(1)}s"><title>${esc(n)}</title><g class="t-float">
        ${disc(n, i, x, y)}
        <text x="${f(x)}" y="${f(y + 45)}" text-anchor="middle">${esc(n)}</text></g></g>`;
    });
    $("#topo").innerHTML = svg + "</svg>";
  })();

  /* ================= WORK LOG: git graph (worklog.md) ================= */
  const stateHTML = (j, p) => isRunning(j, p)
    ? `<span class="state run"><span class="pulse" aria-hidden="true"></span>Running</span>`
    : `<span class="state done"><span class="sq" aria-hidden="true"></span>Completed</span>`;
  const chip = s => { const ic = icon(s, { strict: true }); return `<li class="${ic ? "" : "no-ico"}">${ic}${esc(s)}</li>`; };
  let firstOpen = true;
  $("#timeline").innerHTML = CONTENT.jobs.map(j => `
    <article class="job${isCurrent(j) ? " is-current" : ""}">
      <header class="job-head reveal">
        <span class="branch" aria-hidden="true">${esc(j.branch || j.company.toLowerCase().replace(/\s+/g, "-"))}</span>
        <h3>${esc(j.company)}</h3>
        <p class="job-role">${esc(j.title)}${isCurrent(j) ? ` <span class="tag-now">current</span>` : j.badge ? ` <span class="tag-now">${esc(j.badge)}</span>` : ""}</p>
        <p class="job-meta">${[j.when, j.where].filter(Boolean).map(esc).join(" · ")} · ${plural(j.projects.length, "project")}</p>
      </header>
      ${j.projects.map(p => {
        const open = firstOpen; firstOpen = false;
        return `
      <details class="proj glow reveal"${open ? " open" : ""}>
        <summary>
          <span class="proj-top"><span class="proj-name">${esc(p.name)}</span>${stateHTML(j, p)}</span>
          <span class="proj-meta">${p.domain ? `<span class="domain">${esc(p.domain)}</span>` : ""}<span class="proj-icons">${p.stack.filter(s => window.SkillIcon.has(s)).slice(0, 6).map(s => icon(s, { strict: true }).replace("<img ", `<img title="${esc(s)}" `)).join("")}</span><span class="proj-more">${plural(p.items.length, "activity", "activities")}<span class="chev" aria-hidden="true"></span></span></span>
        </summary>
        <div class="proj-body">
          <ul class="acts">${p.items.map(it => `<li><span class="act-tag ${tagClass(it.tag)}">${esc(it.tag)}</span><p>${inline(it.text)}</p></li>`).join("")}</ul>
          ${p.stack.length ? `<p class="stack-label">Tech stack · ${p.stack.length}</p><ul class="chips">${p.stack.map(chip).join("")}</ul>` : ""}
        </div>
      </details>`; }).join("")}
    </article>`).join("");

  // A card's "logo:" can be an image path (assets/…), an https:// image, or a tool name from icons.md (e.g. "AWS").
  // Without one, the fallback name (issuer / card title) is looked up in icons.md.
  const logoSrc = (logo, fallback) => {
    const v = String(logo || "").trim();
    if (/^(assets\/[\w./-]+|https:\/\/\S+)$/.test(v)) return v;
    return (v && window.SkillIcon.src(v)) || (fallback && window.SkillIcon.src(fallback)) || "";
  };

  /* ================= CERTIFICATIONS (certifications.md) ================= */
  if (showCerts) {
    $("#cert-list").innerHTML = certs.items.map(c => {
      const m = c.meta, link = safe(m.link), logo = logoSrc(m.logo, m.issuer);
      const tag = link ? "a" : "div";
      const dates = [m.issued && `Issued: ${m.issued}`, m.expires && `Expires: ${m.expires}`].filter(Boolean).map(esc).join(" · ");
      return `<${tag} class="cert glow reveal"${link ? linkAttrs(link) : ""}>
        <span class="cert-logo">${logo ? `<img src="${esc(logo)}" alt="" />` : `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="5.5" /><path d="m9.2 9 1.9 1.9 3.7-3.8" /><path d="M8.6 13.4 7.3 21l4.7-2.4 4.7 2.4-1.3-7.6" /></svg>`}</span>
        <span class="cert-body">
          ${m.issuer ? `<span class="cert-issuer">${esc(m.issuer)}</span>` : ""}
          <strong>${esc(c.name)}</strong>
          ${dates ? `<span class="cert-dates">${dates}</span>` : ""}
          ${m.id ? `<code class="cert-id">ID ${esc(m.id)}</code>` : ""}
        </span>
        ${link ? `<span class="cert-go">Verify <span aria-hidden="true">↗</span></span>` : ""}
      </${tag}>`;
    }).join("");
  }

  /* ================= SKILLS (stack.md) ================= */
  // Every number here is counted from stack.md: skills per group, per sub-group and in total.
  const skillLi = n => `<li data-skill="${esc(n.toLowerCase())}">${icon(n)}<span>${esc(n)}</span></li>`;
  $("#skills").innerHTML = CONTENT.groups.map(g => {
    const named = g.subs.some(x => x.name);
    const body = named
      ? g.subs.map(x => `<div class="sk-sub" data-sub="${esc((g.name + " " + x.name).toLowerCase())}">
          <h4>${x.name ? icon(x.name, { strict: true }) : ""}<span>${esc(x.name || "Other")}</span><span class="sk-n">${x.items.length}</span></h4>
          <ul>${x.items.map(skillLi).join("")}</ul></div>`).join("")
      : `<ul>${g.items.map(skillLi).join("")}</ul>`;
    return `
    <article class="sk glow reveal${g.items.length > 12 ? " sk-wide" : ""}" style="--c:${esc(g.c)}" data-group="${esc(g.name.toLowerCase())}">
      <header><span class="sk-dot" aria-hidden="true"></span><h3>${esc(g.name)}</h3><span class="sk-n">${g.items.length}</span></header>
      ${body}
    </article>`;
  }).join("") + `<div class="sk-cols" id="sk-cols"></div><p class="sk-empty" id="skill-empty" hidden></p>`;

  // Layout: cards with more than 12 skills span the full width at the top. The others are placed one by one,
  // in stack.md order, into whichever column is currently shortest (by real height, so more skills = taller),
  // which keeps the columns level however many cards there are. Re-run on resize, font load and search.
  const packSkills = () => {
    const wrap = $("#skills"), cols = $("#sk-cols");
    const n = Math.max(1, Math.min(3, Math.floor((wrap.clientWidth + 16) / (300 + 16))));
    cols.style.setProperty("--n", n);
    const cards = $$("#skills .sk:not(.sk-wide)").sort((a, b) => a.dataset.i - b.dataset.i);
    cols.innerHTML = "";
    const columns = Array.from({ length: n }, () => cols.appendChild(Object.assign(document.createElement("div"), { className: "sk-col" })));
    cards.forEach(c => {
      if (c.hidden) { columns[0].appendChild(c); return; }
      columns.reduce((a, b) => (b.offsetHeight < a.offsetHeight ? b : a)).appendChild(c);
    });
    packSkills.n = n;
  };
  $$("#skills .sk").forEach((c, i) => { c.dataset.i = i; });
  packSkills();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(packSkills);
  let packTimer = 0;
  new ResizeObserver(() => { clearTimeout(packTimer); packTimer = setTimeout(packSkills, 120); }).observe($("#skills"));

  // Skills search: matches skill names, and group / sub-group names (e.g. "aws" or "observability").
  if (allSkills.length) {
    $('[data-head="stack"]').insertAdjacentHTML("beforeend", `
      <label class="skill-search">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></svg>
        <input id="skill-q" type="search" placeholder="Search ${allSkills.length} skills…" aria-label="Search skills" autocomplete="off" spellcheck="false" />
        <span class="skill-hits" id="skill-hits" aria-live="polite"></span><kbd aria-hidden="true">/</kbd>
      </label>`);
    const q = $("#skill-q");
    q.addEventListener("input", () => {
      const words = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      const hit = hay => words.every(w => hay.includes(w));
      let shown = 0;
      $$("#skills .sk").forEach(card => {
        let inCard = 0;
        const blocks = $$(".sk-sub", card).length ? $$(".sk-sub", card) : [card];
        blocks.forEach(bl => {
          const ctx = (bl.dataset.sub || card.dataset.group) + " ";
          let n = 0;
          $$("li", bl).forEach(li => { const on = !words.length || hit(ctx + li.dataset.skill); li.hidden = !on; if (on) n++; });
          if (bl !== card) bl.hidden = n === 0;
          inCard += n;
        });
        card.hidden = inCard === 0; shown += inCard;
      });
      $("#skill-hits").textContent = words.length ? `${shown} of ${allSkills.length}` : "";
      const empty = $("#skill-empty");
      empty.hidden = shown > 0;
      empty.textContent = shown ? "" : `No skills match “${q.value.trim()}”.`;
      packSkills();
    });
    document.addEventListener("keydown", e => {
      if (e.key === "/" && !/input|textarea/i.test(e.target.tagName)) { e.preventDefault(); q.focus({ preventScroll: true }); $("#stack").scrollIntoView(scrollOpts); }
    });
  }

  /* ================= FIELD NOTES (notes.md) ================= */
  $("#note-list").innerHTML = notes.items.map(n => {
    const m = n.meta, link = safe(m.link), wide = /^(yes|true)$/i.test(m.wide || "");
    const host = link && isExternal(link) ? link.replace(/^https?:\/\//i, "").replace(/\/$/, "") : "";
    const logo = logoSrc(m.logo, n.name);
    const tag = link ? "a" : "div";
    return `<${tag} class="note${wide ? " note-wide" : ""} glow reveal"${link ? linkAttrs(link) : ""}>
      ${logo ? `<span class="note-logo"><img src="${esc(logo)}" alt="" /></span>` : ""}
      ${m.kind ? `<span class="note-kind">${esc(m.kind)}</span>` : ""}<strong>${esc(n.name)}</strong>${host ? `<code>${esc(host)}</code>` : ""}
      ${m.description ? `<span class="note-desc">${inline(m.description)}</span>` : ""}${link ? `<span class="note-go" aria-hidden="true">↗</span>` : ""}
    </${tag}>`;
  }).join("");

  /* ================= EDUCATION (education.md) ================= */
  if (showEdu) {
    $("#edu-list").innerHTML = education.items.map((e, i) => {
      const m = e.meta, link = safe(m.link), logo = logoSrc(m.logo, m.institution);
      const tag = link ? "a" : "div";
      const meta = [m.institution, m.location].filter(Boolean).map(esc).join(" · ");
      return `<${tag} class="edu-card glow reveal"${link ? linkAttrs(link) : ""}>
        <span class="edu-mark">${logo ? `<img src="${esc(logo)}" alt="" />` : `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 9 12 4.5 21.5 9 12 13.5z" /><path d="M6.5 11v4.5c0 1.6 2.5 3 5.5 3s5.5-1.4 5.5-3V11" /><path d="M21.5 9v5.5" /></svg>`}</span>
        <span class="edu-body">
          ${m.years ? `<span class="edu-years">${esc(m.years)}</span>` : ""}
          <strong>${esc(e.name)}</strong>
          ${m.field ? `<span class="edu-field">${inline(m.field)}</span>` : ""}
          ${meta ? `<span class="edu-meta">${meta}</span>` : ""}
          ${m.grade ? `<span class="edu-grade">${esc(m.grade)}</span>` : ""}
        </span>
        ${link ? `<span class="edu-go" aria-hidden="true">↗</span>` : ""}
      </${tag}>`;
    }).join("");
  }

  /* ================= CONTACT (contact.md) ================= */
  $("#links").innerHTML = contact.items.map(r => {
    const m = r.meta, link = safe(m.link);
    const inner = `<span class="lr-k">${esc(r.name)}</span><span class="lr-v">${esc(m.value || "")}</span>`;
    return link ? `<a class="link-row glow"${linkAttrs(link)}>${inner}<span class="lr-go" aria-hidden="true">${isExternal(link) ? "↗" : "→"}</span></a>`
      : `<div class="link-row">${inner}</div>`;
  }).join("");
  $("#contact-actions").innerHTML = [["primary", "btn btn-primary"], ["secondary", "btn btn-ghost"]].map(([k, cls]) => {
    const b = pair(contact.meta[k]), link = b && safe(b.link);
    return link ? `<a${linkAttrs(link)} class="${cls}">${esc(b.text)}${k === "primary" ? ' <span aria-hidden="true">→</span>' : ""}</a>` : "";
  }).join("");

  /* ================= LIGHT / DARK ================= */
  const root = document.documentElement, darkQ = matchMedia("(prefers-color-scheme: dark)");
  const isDark = () => root.dataset.theme ? root.dataset.theme === "dark" : darkQ.matches;
  const syncTheme = () => { const d = isDark(); $("#theme").setAttribute("aria-pressed", String(d)); $('meta[name="theme-color"]').content = d ? "#0a0d12" : "#f5f4ef"; };
  $("#theme").addEventListener("click", () => {
    const next = isDark() ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("visual-mode", next); } catch (e) {}
    syncTheme();
  });
  darkQ.addEventListener("change", syncTheme); syncTheme();

  /* ================= MOTION: reveal on scroll, cursor glow on cards ================= */
  if (!reduceMotion && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -6% 0px" });
    $$(".reveal").forEach(el => io.observe(el));
  } else $$(".reveal").forEach(el => el.classList.add("in"));
  document.addEventListener("pointermove", e => {
    const g = e.target.closest && e.target.closest(".glow"); if (!g) return;
    const r = g.getBoundingClientRect();
    g.style.setProperty("--mx", `${e.clientX - r.left}px`); g.style.setProperty("--my", `${e.clientY - r.top}px`);
  }, { passive: true });

  /* ================= CLEAN URLS: /skills instead of /#stack ================= */
  // Sections keep their ids; the address bar shows a readable path. Direct visits to a path are served
  // 404.html by GitHub Pages, which bounces to /?p=<path>; old #links keep working too.
  const PATHS = { home: "/", work: "/work-log", certs: "/certifications", stack: "/skills", notes: "/notes", edu: "/education", contact: "/contact" };
  const ALIAS = { "": "home", home: "home", profile: "home", about: "home", cloudshell: "home", terminal: "home", shell: "home",
    "work-log": "work", work: "work", worklog: "work", certifications: "certs", certs: "certs", credentials: "certs", skills: "stack", stack: "stack",
    notes: "notes", "field-notes": "notes", "cheat-sheets": "notes", cheatsheets: "notes", education: "edu", edu: "edu", contact: "contact" };
  const idFor = p => ALIAS[String(p || "").replace(/^[/#]+|\/+$/g, "").toLowerCase()];
  let routedAt = 0;   // while a click-driven scroll runs, the scroll-spy leaves the URL and the dock alone
  const mark = id => $$(".dock-item[data-sec]").forEach(a => { const on = a.dataset.sec === id; a.classList.toggle("is-active", on); on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"); });
  function setPath(id, { push = false, force = false } = {}) {
    const p = PATHS[id];
    if (!p || (!force && Date.now() - routedAt < 1200)) return;
    if (location.pathname === p && !location.search && !location.hash) return;
    history[push ? "pushState" : "replaceState"](null, "", p);
  }
  function goTo(id, { push = true, smooth = true } = {}) {
    let el = $("#" + id);
    if (!el || el.hidden) { id = "home"; el = $("#home"); }
    el.scrollIntoView(smooth ? scrollOpts : { behavior: "auto", block: "start" });
    setPath(id, { push, force: true });
    mark(id);
    routedAt = Date.now();
  }
  // Every in-page link gets its real path (so hovering and copying a link shows it), and clicks scroll without a "#".
  $$('a[href^="#"]').forEach(a => {
    const id = a.getAttribute("href").slice(1);
    if (PATHS[id]) { a.setAttribute("href", PATHS[id]); a.dataset.go = id; }
  });
  document.addEventListener("click", e => {
    const a = e.target.closest("a[data-go]");
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault(); goTo(a.dataset.go);
  });
  // Skip link: move focus without touching the URL.
  $(".skip").addEventListener("click", e => { e.preventDefault(); const m = $("#main"); m.tabIndex = -1; m.focus(); });
  addEventListener("popstate", () => goTo(idFor(location.pathname) || "home", { push: false }));

  // Scroll-spy: the dock marks the section in view and the address bar follows it.
  const atBottom = () => innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  const spy = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    const id = atBottom() ? "contact" : en.target.id;
    if (Date.now() - routedAt > 1200) mark(id);
    setPath(id);
  }), { rootMargin: "-40% 0px -55% 0px" });
  $$("main > section").forEach(s => spy.observe(s));
  addEventListener("scroll", () => { if (atBottom()) { if (Date.now() - routedAt > 1200) mark("contact"); setPath("contact"); } }, { passive: true });
  mark("home");

  /* initial route */
  {
    const q = new URLSearchParams(location.search).get("p");
    const want = q !== null ? idFor(q) : location.hash ? idFor(location.hash) : idFor(location.pathname);
    if (want !== undefined && want !== "home") requestAnimationFrame(() => goTo(want, { push: false, smooth: false }));
    else history.replaceState(null, "", "/");
  }
})();
