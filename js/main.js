(async function () {
  "use strict";

  // Editable content (content/worklog.md, content/stack.md) is loaded first; everything below renders from it.
  const CONTENT = await window.loadContent();
  const { inline } = CONTENT;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icon = (name, o) => window.SkillIcon.icon(name, o);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scrollOpts = { behavior: reduceMotion ? "auto" : "smooth", block: "start" };

  $("#year").textContent = new Date().getFullYear();

  // Opened straight from disk (file://), browsers block reading the content files. Say so instead of leaving gaps.
  if (!CONTENT.jobs.length || !CONTENT.groups.length) {
    const note = location.protocol === "file:"
      ? "This section is loaded from <code>content/*.md</code>, which browsers block when the page is opened as a file. Preview it with <code>preview.bat</code> (Windows) or <code>./preview.sh</code> (macOS / Linux), then open <code>http://localhost:8000</code>."
      : "This section couldn't be loaded. Please refresh the page.";
    ["proj-empty", "skill-empty"].forEach(id => { const el = $("#" + id); el.innerHTML = `<span class="load-note">${note}</span>`; el.hidden = false; });
  }

  /* ================= DATA ================= */
  const PROJECTS = [];
  CONTENT.jobs.forEach((j, ji) => j.projects.forEach((p, pi) => PROJECTS.push({ j, p, ji, pi, n: PROJECTS.length + 1 })));
  const isCurrent = j => j.badge.toLowerCase() === "current";
  // A project is running while its role is current, unless worklog.md marks it `status: completed`.
  const isRunning = (j, p) => p ? (p.status ? p.status.toLowerCase() !== "completed" : isCurrent(j)) : isCurrent(j);
  const stateHTML = (j, p) => isRunning(j, p)
    ? `<span class="status ok"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="currentColor" /><path d="m4.8 8.2 2.1 2.1 4.3-4.4" fill="none" stroke="#fff" stroke-width="1.8" /></svg>Running</span>`
    : `<span class="status stop"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.2" fill="none" stroke="currentColor" stroke-width="1.6" /><rect x="5.6" y="5.6" width="4.8" height="4.8" fill="currentColor" /></svg>Completed</span>`;
  const badgeHTML = j => !j.badge ? "" : isCurrent(j) ? `<span class="pill live">current</span>` : `<span class="pill">${esc(j.badge)}</span>`;
  const tagClass = t => /COST/.test(t) ? "t-cost" : /SECURITY|WAFR/.test(t) ? "t-sec" : /\bAI\b|AI AGENT/.test(t) ? "t-ai" : "";

  /* ================= CONSOLE HOME ================= */
  $("#health").innerHTML = CONTENT.jobs.map(j => `<li>
      <span class="h-role">${esc(j.title)} <span class="count">at ${esc(j.company)}</span> ${badgeHTML(j)}</span>
      <span class="h-meta">${esc(j.when)} · ${esc(j.where)} · ${j.projects.length} project${j.projects.length === 1 ? "" : "s"}</span>
      <span class="h-state">${stateHTML(j)}</span></li>`).join("");

  const allSkills = CONTENT.groups.flatMap(g => g.items);

  /* ================= WORK LOG: projects table + split panel ================= */
  const rows = $("#proj-rows"), split = $("#split");
  $("#proj-count").textContent = `(${PROJECTS.length})`;
  const stackCell = p => {
    const ic = p.stack.filter(s => window.SkillIcon.has(s));
    return ic.slice(0, 5).map(s => icon(s, { strict: true }).replace("<img ", `<img title="${esc(s)}" `)).join("") + (p.stack.length > 5 ? `<span class="more">+${p.stack.length - Math.min(5, ic.length)}</span>` : "");
  };
  rows.innerHTML = CONTENT.jobs.map((j, ji) => `
    <tr class="grp" data-job="${ji}"><td colspan="5">
      <span class="grp-company">${esc(j.company)}</span><span class="grp-role">${esc(j.title)}${badgeHTML(j)}</span>
      <span class="grp-meta">${esc(j.when)} · ${esc(j.where)}</span></td></tr>` +
    PROJECTS.filter(x => x.ji === ji).map(({ j, p, n }) => `
    <tr data-n="${n}" data-job="${ji}" tabindex="0" aria-selected="false">
      <td class="c-sel"><span class="radio" aria-hidden="true"></span></td>
      <td class="c-name"><span class="p-name">${esc(p.name)}</span></td>
      <td data-label="Domain">${esc(p.domain)}</td>
      <td class="c-stack" data-label="Tech stack">${stackCell(p)}</td>
      <td data-label="State">${stateHTML(j, p)}</td>
    </tr>`).join("")).join("");
  $("#sn-jobs").innerHTML = CONTENT.jobs.map((j, ji) => `<li><a href="#work" data-job="${ji}">${esc(j.company)}</a></li>`).join("");

  let selected = 0, tab = "activity";
  function renderSplit() {
    const it = PROJECTS.find(x => x.n === selected);
    if (!it) { split.hidden = true; return; }
    const { j, p, n } = it;
    split.hidden = false;
    split.innerHTML = `
      <div class="split-head"><h2>${esc(p.name)}</h2><span class="count">${esc(j.company)}</span>${stateHTML(j, p)}</div>
      <p class="split-sub">${esc(j.title)} at ${esc(j.company)}</p>
      <dl class="kv">
        <div><dt>Role</dt><dd>${esc(j.title)}</dd></div>
        <div><dt>Company</dt><dd>${esc(j.company)}</dd></div>
        <div><dt>Where</dt><dd>${esc(j.where)}</dd></div>
        <div><dt>Domain</dt><dd>${esc(p.domain)}</dd></div>
        <div><dt>Period</dt><dd>${esc(j.when)}</dd></div>
        <div><dt>Tech stack</dt><dd>${p.stack.length} items</dd></div>
      </dl>
      <div class="tabs" role="tablist" aria-label="Project details" style="margin-top:18px">
        <button type="button" role="tab" data-tab="activity" aria-selected="${tab === "activity"}">Activity (${p.items.length})</button>
        <button type="button" role="tab" data-tab="stack" aria-selected="${tab === "stack"}">Tech stack (${p.stack.length})</button>
      </div>
      <div role="tabpanel">${tab === "activity"
        ? `<ul class="events">${p.items.map(it => `<li><span class="ev-tag ${tagClass(it.tag)}">${esc(it.tag)}</span><span>${inline(it.text)}</span></li>`).join("")}</ul>`
        : `<ul class="chips">${p.stack.map(s => { const ic = icon(s, { strict: true }); return `<li class="${ic ? "" : "no-ico"}">${ic}${esc(s)}</li>`; }).join("")}</ul>`}
      </div>`;
  }
  function select(n, { scroll = false } = {}) {
    selected = n;
    $$("tr[data-n]", rows).forEach(tr => { const on = +tr.dataset.n === n; tr.classList.toggle("is-sel", on); tr.setAttribute("aria-selected", on); });
    renderSplit();
    if (scroll) split.scrollIntoView(scrollOpts);
  }
  rows.addEventListener("click", e => { const tr = e.target.closest("tr[data-n]"); if (tr) { select(+tr.dataset.n, { scroll: matchMedia("(max-width: 720px)").matches }); } });
  rows.addEventListener("keydown", e => {
    const tr = e.target.closest("tr[data-n]"); if (!tr) return;
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(+tr.dataset.n); }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const vis = $$("tr[data-n]", rows).filter(r => !r.hidden), i = vis.indexOf(tr), next = vis[i + (e.key === "ArrowDown" ? 1 : -1)];
      if (next) { next.focus(); select(+next.dataset.n); }
    }
  });
  split.addEventListener("click", e => { const b = e.target.closest("[data-tab]"); if (b) { tab = b.dataset.tab; renderSplit(); } });
  $("#proj-filter").addEventListener("input", e => {
    const q = e.target.value.trim().toLowerCase();
    let shown = 0;
    $$("tr[data-n]", rows).forEach(tr => {
      const { j, p } = PROJECTS.find(x => x.n === +tr.dataset.n);
      const hay = [p.name, j.company, j.title, p.domain, j.when, ...p.stack, ...p.items.map(i => i.tag + " " + i.text)].join(" ").toLowerCase();
      tr.hidden = !!q && !q.split(/\s+/).every(w => hay.includes(w));
      if (!tr.hidden) shown++;
    });
    $$("tr.grp", rows).forEach(g => { g.hidden = !$$(`tr[data-n][data-job="${g.dataset.job}"]`, rows).some(r => !r.hidden); });
    $("#proj-empty").hidden = shown > 0;
  });
  if (PROJECTS.length) select(1);

  /* ================= SKILLS: service menu ================= */
  const groupIcon = name => /observ/i.test(name) ? "assets/icons/aws/cloudwatch.svg"
    : /ai/i.test(name) ? "assets/icons/aws/cat-ai.svg"
    : /infra|iac/i.test(name) ? "assets/icons/aws/cat-mgmt.svg"
    : /cloud|platform|compute/i.test(name) ? "assets/icons/aws/cat-compute.svg"
    : /security|govern/i.test(name) ? "assets/icons/aws/cat-security.svg"
    : "assets/icons/aws/cat-dev.svg";
  $("#skill-count").textContent = `(${allSkills.length})`;
  const groupBox = g => `
    <article class="box" data-group>
      <header class="sg-head"><img class="ico" src="${groupIcon(g.name)}" alt="" /><h2>${esc(g.name)} <span class="count">(${g.items.length})</span></h2></header>
      <ul class="services">${g.items.map(s => `<li data-skill="${esc(s)}">${icon(s)}<span>${esc(s)}</span></li>`).join("")}</ul>
    </article>`;
  const wide = CONTENT.groups.filter(g => g.items.length > 12), rest = CONTENT.groups.filter(g => g.items.length <= 12);
  $("#skill-groups").innerHTML = (wide.length ? `<div class="sg-wide-wrap">${wide.map(groupBox).join("")}</div>` : "") +
    `<div class="sg-cols">${rest.map(groupBox).join("")}</div>`;
  $("#skill-filter").addEventListener("input", e => {
    const q = e.target.value.trim().toLowerCase();
    let shown = 0;
    $$("[data-group]").forEach(box => {
      let n = 0;
      $$("li", box).forEach(li => { li.hidden = !!q && !li.dataset.skill.toLowerCase().includes(q); if (!li.hidden) n++; });
      box.hidden = n === 0; shown += n;
    });
    $("#skill-empty").hidden = shown > 0;
  });
  function highlightSkill(name) {
    const li = $$("#skill-groups li").find(x => x.dataset.skill.toLowerCase() === name.toLowerCase())
      || $$("#skill-groups li").find(x => x.dataset.skill.toLowerCase().includes(name.toLowerCase().split(" ")[0]));
    if (!li) { $("#stack").scrollIntoView(scrollOpts); return; }
    $("#skill-filter").value = ""; $("#skill-filter").dispatchEvent(new Event("input"));
    li.scrollIntoView({ behavior: scrollOpts.behavior, block: "center" });
    $$("#skill-groups li.is-hit").forEach(x => x.classList.remove("is-hit"));
    li.classList.add("is-hit");
    setTimeout(() => li.classList.remove("is-hit"), 2600);
  }
  document.addEventListener("click", e => {
    const a = e.target.closest("a[data-skill]");
    if (a) { e.preventDefault(); highlightSkill(a.dataset.skill); routedAt = 0; setPath("stack", { push: true, force: true }); routedAt = Date.now(); }
    const jobLink = e.target.closest("a[data-job]");
    if (jobLink) {
      e.preventDefault();
      const first = PROJECTS.find(x => x.ji === +jobLink.dataset.job);
      if (first) { select(first.n); goTo("work"); }
    }
  });

  /* ================= TOP NAV: dropdowns ================= */
  const closeAll = except => $$(".dd").forEach(dd => {
    if (dd === except) return;
    const b = $("button", dd), m = $(".dd-menu", dd);
    if (b) b.setAttribute("aria-expanded", "false"); if (m) m.hidden = true;
  });
  $$(".dd > button").forEach(b => b.addEventListener("click", e => {
    e.stopPropagation();
    const dd = b.parentElement, m = $(".dd-menu", dd), open = m.hidden;
    closeAll(dd); closeSearch();
    m.hidden = !open; b.setAttribute("aria-expanded", String(open));
  }));
  document.addEventListener("click", e => { if (!e.target.closest(".dd")) closeAll(); });
  $$(".dd-menu a").forEach(a => a.addEventListener("click", () => closeAll()));

  /* visual mode */
  const setMode = m => {
    if (m === "light" || m === "dark") document.documentElement.dataset.theme = m; else delete document.documentElement.dataset.theme;
    try { m === "auto" ? localStorage.removeItem("visual-mode") : localStorage.setItem("visual-mode", m); } catch (e) {}
    $$(".seg [data-mode]").forEach(b => b.setAttribute("aria-checked", String(b.dataset.mode === m)));
  };
  setMode(document.documentElement.dataset.theme || "auto");
  $$(".seg [data-mode]").forEach(b => b.addEventListener("click", () => { setMode(b.dataset.mode); }));

  /* flashbar */
  $$(".flash-x").forEach(x => x.addEventListener("click", () => {
    x.closest(".flash").remove();
    if (!$(".flash")) $("#flashbar").remove();
  }));

  /* ================= SIDE NAV: mobile drawer + scrollspy ================= */
  const side = $("#sidenav"), scrim = $("#scrim"), opener = $("#nav-open");
  // Wide screens: the side bar slides in while the page scrolls and hides 3 s after scrolling stops
  // (not while the pointer or keyboard focus is in it). The menu button shows it, the X hides it.
  // Narrow screens: the side bar is a drawer that slides over the page.
  const navWide = matchMedia("(min-width: 901px)");
  const HIDE_AFTER = 3000;
  let hideTimer = 0;
  const shown = () => document.body.classList.contains("nav-show");
  const syncAria = () => opener.setAttribute("aria-expanded", String(navWide.matches ? shown() : side.classList.contains("is-open")));
  const busy = () => side.matches(":hover") || side.contains(document.activeElement);
  const armHide = () => { clearTimeout(hideTimer); hideTimer = setTimeout(() => busy() ? armHide() : showSide(false), HIDE_AFTER); };
  function showSide(on) {
    document.body.classList.toggle("nav-show", on); syncAria();
    if (on) armHide(); else clearTimeout(hideTimer);
  }
  const setNav = open => { side.classList.toggle("is-open", open); scrim.hidden = !open; syncAria(); };
  addEventListener("scroll", () => { if (navWide.matches) showSide(true); }, { passive: true });
  side.addEventListener("mouseleave", () => { if (navWide.matches && shown()) armHide(); });
  side.addEventListener("focusout", () => { if (navWide.matches && shown()) armHide(); });
  opener.addEventListener("click", () => navWide.matches ? showSide(!shown()) : setNav(true));
  $("#nav-close").addEventListener("click", () => navWide.matches ? showSide(false) : setNav(false));
  scrim.addEventListener("click", () => setNav(false));
  side.addEventListener("click", e => { if (!navWide.matches && e.target.closest("a")) setNav(false); });
  navWide.addEventListener("change", () => { setNav(false); showSide(false); });
  syncAria();

  const NAMES = { home: "Console Home", work: "Work log", stack: "Skills", terminal: "CloudShell", contact: "Contact" };

  /* ================= CLEAN URLS: /skills instead of /#stack ================= */
  // Sections keep their ids; the address bar shows a readable path. Direct visits to a path are served
  // 404.html by GitHub Pages, which bounces to /?p=<path>; old #links keep working too.
  const PATHS = { home: "/", work: "/work-log", stack: "/skills", terminal: "/cloudshell", contact: "/contact" };
  const ALIAS = { "": "home", home: "home", profile: "home", about: "home", "work-log": "work", work: "work", worklog: "work",
    skills: "stack", stack: "stack", cloudshell: "terminal", terminal: "terminal", shell: "terminal", contact: "contact" };
  const idFor = p => ALIAS[String(p || "").replace(/^[/#]+|\/+$/g, "").toLowerCase()];
  let routedAt = 0;   // while a click-driven scroll runs, the scroll-spy leaves the URL alone
  function setPath(id, { push = false, force = false } = {}) {
    const p = PATHS[id];
    if (!p || (!force && Date.now() - routedAt < 1200)) return;
    if (location.pathname === p && !location.search && !location.hash) return;
    history[push ? "pushState" : "replaceState"](null, "", p);
  }
  function goTo(id, { push = true, smooth = true } = {}) {
    const el = $("#" + id); if (!el) return;
    el.scrollIntoView(smooth ? scrollOpts : { behavior: "auto", block: "start" });
    setPath(id, { push, force: true });
    routedAt = Date.now();
  }
  // Every in-page link gets its real path (so hovering and copying a link shows it), and clicks scroll without a "#".
  const linkify = root => $$('a[href^="#"]', root).forEach(a => {
    const id = a.getAttribute("href").slice(1);
    if (PATHS[id]) { a.setAttribute("href", PATHS[id]); a.dataset.go = id; }
  });
  linkify(document);
  document.addEventListener("click", e => {
    const a = e.target.closest("a[data-go]");
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault(); goTo(a.dataset.go);
  });
  // Skip link: move focus without touching the URL.
  $(".skip").addEventListener("click", e => { e.preventDefault(); const m = $("#main"); m.tabIndex = -1; m.focus(); });
  addEventListener("popstate", () => goTo(idFor(location.pathname) || "home", { push: false }));
  const spy = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    // At the very bottom the last section wins, even if an earlier one still crosses the trigger line.
    const id = innerHeight + scrollY >= document.documentElement.scrollHeight - 4 ? "contact" : en.target.id;
    $("#crumb").textContent = NAMES[id] || "";
    $$(".sn-list a[data-sec]").forEach(a => a.classList.toggle("is-active", a.dataset.sec === id));
    setPath(id);
  }), { rootMargin: "-35% 0px -60% 0px" });
  $$("main .page").forEach(s => spy.observe(s));
  // The last section can't reach the trigger line, so mark it once the page is scrolled to the bottom.
  addEventListener("scroll", () => {
    if (innerHeight + scrollY < document.documentElement.scrollHeight - 4) return;
    $("#crumb").textContent = NAMES.contact;
    $$(".sn-list a[data-sec]").forEach(a => a.classList.toggle("is-active", a.dataset.sec === "contact"));
    setPath("contact");
  }, { passive: true });

  /* ================= SEARCH (Alt+S) ================= */
  const search = $("#search"), pop = $("#search-pop");
  const INDEX = [
    ...Object.entries(NAMES).map(([id, label]) => ({ group: "Sections", label, sub: "", html: "", hay: label, go: () => $("#" + id).scrollIntoView(scrollOpts) })),
    ...PROJECTS.map(({ j, p, n }) => ({ group: "Projects", label: p.name, sub: `${j.company} · ${p.domain}`, html: "",
      hay: [p.name, j.company, j.title, p.domain, ...p.stack, ...p.items.map(i => i.tag + " " + i.text.replace(/\*\*/g, ""))].join(" "),
      go: () => { select(n); split.scrollIntoView(scrollOpts); } })),
    ...CONTENT.groups.flatMap(g => g.items.map(s => ({ group: "Skills", label: s, sub: g.name, html: icon(s), hay: s + " " + g.name, go: () => highlightSkill(s) }))),
    { group: "Cheat sheets", label: "EKS cheat sheet", sub: "eks.matheenaiops.com", html: `<img class="ico" src="assets/icons/aws/eks.svg" alt="" />`, hay: "EKS cheat sheet cheatsheet commands kubectl commands for Amazon EKS", go: () => window.open("https://eks.matheenaiops.com", "_blank", "noopener") },
    { group: "Cheat sheets", label: "Docker cheat sheet", sub: "docker.matheenaiops.com", html: `<img class="ico" src="assets/icons/brand/docker.svg" alt="" />`, hay: "Docker cheat sheet cheatsheet commands Docker, Compose and Dockerfile commands", go: () => window.open("https://docker.matheenaiops.com", "_blank", "noopener") },
    { group: "Cheat sheets", label: "Argo CD cheat sheet", sub: "argocd.matheenaiops.com", html: `<img class="ico" src="assets/icons/brand/argocd.svg" alt="" />`, hay: "Argo CD cheat sheet cheatsheet commands argocd CLI and kubectl for GitOps", go: () => window.open("https://argocd.matheenaiops.com", "_blank", "noopener") },
    { group: "Cheat sheets", label: "Terraform cheat sheet", sub: "terraform.matheenaiops.com", html: `<img class="ico" src="assets/icons/brand/terraform.svg" alt="" />`, hay: "Terraform cheat sheet cheatsheet commands iac hcl state plan apply", go: () => window.open("https://terraform.matheenaiops.com", "_blank", "noopener") },
    { group: "Daily news", label: "Cloud updates", sub: "updates.matheenaiops.com", html: `<img class="ico" src="assets/icons/updates.svg" alt="" />`, hay: "updates news releases blog daily aws kubernetes argo grafana terraform", go: () => window.open("https://updates.matheenaiops.com", "_blank", "noopener") },
    { group: "Contact", label: "Email", sub: "matheenroy@gmail.com", html: "", hay: "email mail contact", go: () => { location.href = "mailto:matheenroy@gmail.com"; } },
    { group: "Contact", label: "LinkedIn", sub: "in/abumatheen", html: "", hay: "linkedin contact", go: () => window.open("https://linkedin.com/in/abumatheen", "_blank", "noopener") },
    { group: "Contact", label: "GitHub", sub: "matheen-aiops", html: "", hay: "github contact code", go: () => window.open("https://github.com/matheen-aiops", "_blank", "noopener") }
  ];
  const GROUPS = ["Sections", "Projects", "Skills", "Cheat sheets", "Daily news", "Contact"];
  let hits = [], active = 0;
  function closeSearch() { pop.hidden = true; search.setAttribute("aria-expanded", "false"); }
  function renderSearch() {
    const q = search.value.trim().toLowerCase();
    if (!q) { closeSearch(); return; }
    const words = q.split(/\s+/);
    hits = INDEX.filter(x => words.every(w => x.hay.toLowerCase().includes(w)))
      .map((x, i) => ({ x, i, pre: x.label.toLowerCase().startsWith(q) }))
      .sort((a, b) => GROUPS.indexOf(a.x.group) - GROUPS.indexOf(b.x.group) || b.pre - a.pre || a.i - b.i).map(o => o.x).slice(0, 14);
    active = 0;
    let last = "";
    pop.innerHTML = hits.length ? hits.map((h, i) => {
      const head = h.group !== last ? `<p class="sr-group">${esc(h.group)}</p>` : ""; last = h.group;
      return `${head}<a class="sr-item${i === 0 ? " is-active" : ""}" role="option" data-i="${i}" href="#">${h.html}<span>${esc(h.label)}</span><small>${esc(h.sub)}</small></a>`;
    }).join("") : `<p class="sr-none">No results for “${esc(search.value)}”</p>`;
    pop.hidden = false; search.setAttribute("aria-expanded", "true");
  }
  const pick = i => { const h = hits[i]; if (!h) return; closeSearch(); search.value = ""; search.blur(); h.go(); };
  search.addEventListener("input", renderSearch);
  search.addEventListener("focus", () => { closeAll(); if (search.value) renderSearch(); });
  search.addEventListener("keydown", e => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault(); if (!hits.length) return;
      active = (active + (e.key === "ArrowDown" ? 1 : -1) + hits.length) % hits.length;
      $$(".sr-item", pop).forEach((a, i) => a.classList.toggle("is-active", i === active));
      $$(".sr-item", pop)[active].scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter") { e.preventDefault(); pick(active); }
    else if (e.key === "Escape") { closeSearch(); search.blur(); }
  });
  pop.addEventListener("mousedown", e => { const a = e.target.closest(".sr-item"); if (a) { e.preventDefault(); pick(+a.dataset.i); } });
  document.addEventListener("click", e => { if (!e.target.closest(".tn-search")) closeSearch(); });


  /* keyboard shortcuts: Alt+S or / for search, Escape closes menus */
  document.addEventListener("keydown", e => {
    const typing = /input|textarea/i.test(e.target.tagName);
    if ((e.altKey && e.key.toLowerCase() === "s") || (e.key === "/" && !typing)) { e.preventDefault(); search.focus(); search.select(); }
    else if (e.key === "Escape") { closeAll(); setNav(false); }
  });

  // CloudShell button: jump to the shell and put the cursor in it.
  $("#tn-shell").addEventListener("click", e => { e.preventDefault(); goTo("terminal"); setTimeout(() => $("#term-input").focus({ preventScroll: true }), reduceMotion ? 0 : 450); });

  /* initial route */
  {
    const q = new URLSearchParams(location.search).get("p");
    const want = q !== null ? idFor(q) : location.hash ? idFor(location.hash) : idFor(location.pathname);
    const known = want !== undefined;
    if (known && want !== "home") requestAnimationFrame(() => goTo(want, { push: false, smooth: false }));
    else history.replaceState(null, "", "/");
  }

  /* ================= CLOUDSHELL (terminal) ================= */
  (function terminal() {
    const out = $("#term-out"), form = $("#term-form"), input = $("#term-input"), body = $("#term-body");
    const history = []; let hIdx = 0;
    const esc = s => s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const print = (html, cls = "") => { const d = document.createElement("div"); if (cls) d.className = cls; d.innerHTML = html; out.append(d); body.scrollTop = body.scrollHeight; };

    const CMDS = {
      help: () => `<pre><span class="t-acc">available commands</span>
  <span class="t-ok">whoami</span>        who is this
  <span class="t-ok">experience</span>    work history
  <span class="t-ok">skills</span>        the stack
  <span class="t-ok">contact</span>       get in touch
  <span class="t-ok">neofetch</span>      system info
  <span class="t-ok">clear</span>         clear screen
<span class="t-dim">also try: kubectl get pods, terraform plan, sudo hire-me
tip: ↑/↓ for history, tab to autocomplete</span></pre>`,
      whoami: () => `Abdul Matheen: Cloud and Platform Engineer, Chennai, India.
Expertise in Cloud, DevOps, Observability and AI automation. Focused on building reliable cloud platforms,
modern developer workflows, and integrating AI into modern engineering practices.`,
      about: () => CMDS.whoami(),
      experience: () => "<pre>" + CONTENT.jobs.map(j =>
        `<span class="t-ok">${esc(j.when)}</span>${" ".repeat(Math.max(2, 29 - j.when.length))}${esc(j.title)}, <span class="t-acc">${esc(j.company)}</span>, ${esc(j.where.split(",")[0])}\n` +
        j.projects.map(p => " ".repeat(29) + esc(p.domain + " · " + p.name)).join("\n")).join("\n") + "</pre>",
      work: () => CMDS.experience(),
      skills: () => "<pre>" + CONTENT.groups.map((g, i) =>
        `<span class="${["t-acc", "t-ok", "t-blue"][i % 3]}">${esc(g.name.toLowerCase().padEnd(24))}</span> ${esc(g.items.join(", "))}`).join("\n") + "</pre>",
      stack: () => CMDS.skills(),
      contact: () => `<pre>email     <a href="mailto:matheenroy@gmail.com">matheenroy@gmail.com</a>
phone     <a href="tel:+919345623212">+91 93456 23212</a>
linkedin  <a href="https://linkedin.com/in/abumatheen" target="_blank" rel="noopener">linkedin.com/in/abumatheen</a>
github    <a href="https://github.com/matheen-aiops" target="_blank" rel="noopener">github.com/matheen-aiops</a></pre>`,
      neofetch: () => `<pre><span class="t-acc">    ▄▄▄▄▄▄▄     </span> <span class="t-ok">matheen</span>@<span class="t-ok">platform</span>
<span class="t-acc">  ▄█▀     ▀█▄   </span> ----------------
<span class="t-acc"> █▀  ▄▄▄▄▄  ▀█  </span> <span class="t-acc">Role</span>      Cloud and Platform Engineer
<span class="t-acc"> █  █ ◉ ◉ █  █  </span> <span class="t-acc">Location</span>  Chennai, India
<span class="t-acc"> █▄  ▀▀▀▀▀  ▄█  </span> <span class="t-acc">Cloud</span>     AWS
<span class="t-acc">  ▀█▄     ▄█▀   </span> <span class="t-acc">IaC</span>       Terraform
<span class="t-acc">    ▀▀▀▀▀▀▀     </span> <span class="t-acc">GitOps</span>    Argo CD
                  <span class="t-acc">Observe</span>   Grafana OSS
                  <span class="t-acc">AI</span>        Kiro AI Agent, GitHub Copilot Agent
                  <span class="t-acc">Study</span>     Bachelor of Engineering</pre>`,
      ls: () => `experience/  skills/  contact/  <span class="t-ok">hire-me.sh</span>`,
      "./hire-me.sh": () => CMDS["sudo hire-me"](),
      "kubectl get pods": () => `<pre><span class="t-dim">NAMESPACE: career</span>
<span class="t-dim">NAME                                     STATUS      LOCATION    AGE</span>
<span class="t-ok">zeb-cloud-platform-engineer              Running     Chennai     May 2026 – Present</span>
avasoft-cloud-devops-engineer            Completed   Chennai     May 2025 – Apr 2026
stellar-innovations-python-dev-intern    Completed   Bangalore   Aug 2024 – Nov 2024</pre>`,
      "terraform plan": () => `<pre>Terraform will perform the following actions:

  <span class="t-ok">+ resource "team_member" "abdul_matheen"</span> {
      <span class="t-ok">+</span> role     = "Cloud and Platform Engineer"
      <span class="t-ok">+</span> location = "Chennai, India"
      <span class="t-ok">+</span> focus    = ["Cloud", "DevOps", "AIOps", "Platform Engineering", "Observability", "AI automation"]
    }

<span class="t-acc">Plan:</span> 1 to add, 0 to change, 0 to destroy.
<span class="t-dim">run 'sudo hire-me' to apply.</span></pre>`,
      "sudo hire-me": () => { setTimeout(() => { location.href = "mailto:matheenroy@gmail.com?subject=Let%27s%20talk"; }, 700); return `<span class="t-ok">[sudo] access granted.</span> opening mail client…`; },
      date: () => new Date().toString(),
      pwd: () => "/home/matheen/portfolio",
      history: () => history.map((h, i) => `${String(i + 1).padStart(4)}  ${esc(h)}`).join("<br>"),
      exit: () => { goTo("contact"); return "logout. taking you to contact →"; }
    };
    const NAMES = Object.keys(CMDS);

    print(`<span class="t-dim">Last login: ${new Date().toDateString()} on ttys001</span>`);
    print(`Welcome. Type <span class="t-ok">help</span> to get started.`);

    function run(raw) {
      const cmd = raw.trim().replace(/\s+/g, " ");
      print(esc(raw), "t-cmd");
      if (!cmd) return;
      history.push(cmd); hIdx = history.length;
      const lower = cmd.toLowerCase();
      if (lower === "clear") { out.innerHTML = ""; return; }
      if (lower.startsWith("echo ")) { print(esc(cmd.slice(5))); return; }
      if (lower.startsWith("sudo ") && !CMDS[lower]) { print(`<span class="t-acc">matheen is not in the sudoers file.</span> nice try though. <span class="t-dim">(try 'sudo hire-me')</span>`); return; }
      const fn = CMDS[lower];
      if (fn) { print(fn()); }
      else { print(`<span class="t-acc">command not found:</span> ${esc(cmd.split(" ")[0])}. type <span class="t-ok">help</span>`); }
    }

    form.addEventListener("submit", e => { e.preventDefault(); run(input.value); input.value = ""; });
    input.addEventListener("keydown", e => {
      if (e.key === "ArrowUp") { e.preventDefault(); if (hIdx > 0) input.value = history[--hIdx]; }
      else if (e.key === "ArrowDown") { e.preventDefault(); hIdx = Math.min(history.length, hIdx + 1); input.value = history[hIdx] || ""; }
      else if (e.key === "Tab") {
        e.preventDefault();
        const v = input.value.toLowerCase(), hit = NAMES.filter(n => n.startsWith(v));
        if (v && hit.length === 1) input.value = hit[0];
        else if (v && hit.length > 1) print(hit.join("  "), "t-dim");
      }
    });
    body.addEventListener("click", () => { if (!getSelection().toString()) input.focus({ preventScroll: true }); });
  })();
})();
