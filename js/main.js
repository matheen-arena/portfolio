(async function () {
  "use strict";

  // Editable content (content/worklog.md, content/stack.md) is loaded first; everything below renders from it.
  const CONTENT = await window.loadContent();
  const { inline } = CONTENT;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icon = (name, o) => window.SkillIcon.icon(name, o);
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scrollOpts = { behavior: reduceMotion ? "auto" : "smooth", block: "start" };

  $("#year").textContent = new Date().getFullYear();

  // Opened straight from disk (file://), browsers block reading the content files. Say so instead of leaving gaps.
  if (!CONTENT.jobs.length || !CONTENT.groups.length) {
    const note = location.protocol === "file:"
      ? "This section is loaded from <code>content/*.md</code>, which browsers block when the page is opened as a file. Preview it with <code>preview.bat</code> (Windows) or <code>./preview.sh</code> (macOS / Linux), then open <code>http://localhost:8000</code>."
      : "This section couldn't be loaded. Please refresh the page.";
    ["work-note", "stack-note"].forEach(id => { const el = $("#" + id); el.innerHTML = note; el.hidden = false; });
  }

  /* ================= DATA ================= */
  const PROJECTS = CONTENT.jobs.flatMap(j => j.projects.map(p => ({ j, p })));
  const allSkills = CONTENT.groups.flatMap(g => g.items);
  const isCurrent = j => j.badge.toLowerCase() === "current";
  // A project is running while its role is current, unless worklog.md marks it `status: completed`.
  const isRunning = (j, p) => p.status ? p.status.toLowerCase() !== "completed" : isCurrent(j);
  const tagClass = t => /COST/.test(t) ? "t-cost" : /SECURITY|WAFR|DEVSECOPS/.test(t) ? "t-sec" : /\bAI\b|AI AGENT/.test(t) ? "t-ai"
    : /OBSERV|GRAFANA|PRODUCTION/.test(t) ? "t-obs" : /CI\/CD|SCM|DEPLOY|ARGO/.test(t) ? "t-ci" : "";
  const plural = (n, one, many = one + "s") => `${n} ${n === 1 ? one : many}`;

  /* ================= HERO: platform topology ================= */
  // The tools I work with most, wired to a hub. Packets flow along the edges (skipped with reduced motion).
  (function topology() {
    const WANT = ["AWS", "EKS", "ECS", "Terraform", "Argo CD", "Grafana OSS", "OpenTelemetry", "GitHub Actions", "Docker", "Lambda", "Python"];
    const nodes = WANT.filter(n => allSkills.includes(n) && window.SkillIcon.src(n));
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
    svg += `<circle cx="${C}" cy="${C}" r="96" fill="url(#hubGlow)" /><g class="t-hub"><rect x="${C - 36}" y="${C - 36}" width="72" height="72" rx="18" /><text x="${C}" y="${C + 16}" text-anchor="middle">a</text></g>`;
    // AWS architecture icons are a full-bleed coloured square: clip them to the circle so their colour fills it.
    // Other logos sit on a light disc.
    const fill = (n, i, x, y) => {
      const src = window.SkillIcon.src(n);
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
        ${fill(n, i, x, y)}
        <text x="${f(x)}" y="${f(y + 45)}" text-anchor="middle">${esc(n)}</text></g></g>`;
    });
    $("#topo").innerHTML = svg + "</svg>";
  })();

  /* ================= WORK LOG: git graph ================= */
  $("#work-sub").textContent = `${plural(CONTENT.jobs.length, "role")} · ${plural(PROJECTS.length, "project")}. Open a project to see what I did.`;
  const stateHTML = (j, p) => isRunning(j, p)
    ? `<span class="state run"><span class="pulse" aria-hidden="true"></span>Running</span>`
    : `<span class="state done"><span class="sq" aria-hidden="true"></span>Completed</span>`;
  const chip = s => { const ic = icon(s, { strict: true }); return `<li class="${ic ? "" : "no-ico"}">${ic}${esc(s)}</li>`; };
  let first = true;
  $("#timeline").innerHTML = CONTENT.jobs.map(j => `
    <article class="job${isCurrent(j) ? " is-current" : ""}">
      <header class="job-head reveal">
        <span class="branch" aria-hidden="true">${esc(j.company.toLowerCase().replace(/\s+/g, "-"))}</span>
        <h3>${esc(j.company)}</h3>
        <p class="job-role">${esc(j.title)}${isCurrent(j) ? ` <span class="tag-now">current</span>` : j.badge ? ` <span class="tag-now">${esc(j.badge)}</span>` : ""}</p>
        <p class="job-meta">${esc(j.when)} · ${esc(j.where)} · ${plural(j.projects.length, "project")}</p>
      </header>
      ${j.projects.map(p => {
        const open = first; first = false;
        return `
      <details class="proj glow reveal"${open ? " open" : ""}>
        <summary>
          <span class="proj-top"><span class="proj-name">${esc(p.name)}</span>${stateHTML(j, p)}</span>
          <span class="proj-meta"><span class="domain">${esc(p.domain)}</span><span class="proj-icons">${p.stack.filter(s => window.SkillIcon.has(s)).slice(0, 6).map(s => icon(s, { strict: true }).replace("<img ", `<img title="${esc(s)}" `)).join("")}</span><span class="proj-more">${plural(p.items.length, "activity", "activities")}<span class="chev" aria-hidden="true"></span></span></span>
        </summary>
        <div class="proj-body">
          <ul class="acts">${p.items.map(it => `<li><span class="act-tag ${tagClass(it.tag)}">${esc(it.tag)}</span><p>${inline(it.text)}</p></li>`).join("")}</ul>
          <p class="stack-label">Tech stack · ${p.stack.length}</p>
          <ul class="chips">${p.stack.map(chip).join("")}</ul>
        </div>
      </details>`; }).join("")}
    </article>`).join("");

  /* ================= SKILLS ================= */
  $("#stack-sub").textContent = `${allSkills.length} tools across ${plural(CONTENT.groups.length, "group")}.`;
  $("#skills").innerHTML = CONTENT.groups.map(g => `
    <article class="sk glow reveal${g.items.length > 12 ? " sk-wide" : ""}" style="--c:${esc(g.c)}">
      <header><span class="sk-dot" aria-hidden="true"></span><h3>${esc(g.name)}</h3><span class="sk-n">${g.items.length}</span></header>
      <ul>${g.items.map(s => `<li>${icon(s)}<span>${esc(s)}</span></li>`).join("")}</ul>
    </article>`).join("");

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
  const PATHS = { home: "/", work: "/work-log", stack: "/skills", notes: "/notes", contact: "/contact" };
  const ALIAS = { "": "home", home: "home", profile: "home", about: "home", cloudshell: "home", terminal: "home", shell: "home",
    "work-log": "work", work: "work", worklog: "work", skills: "stack", stack: "stack",
    notes: "notes", "field-notes": "notes", "cheat-sheets": "notes", cheatsheets: "notes", contact: "contact" };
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
    const el = $("#" + id); if (!el) return;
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
