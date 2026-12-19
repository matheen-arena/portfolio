/* Tool name → icon. The list itself lives in content/icons.md (and optional "- Name | path" lines in
   content/stack.md); this file only looks names up. Anything without an icon gets a lettered tile,
   so a new skill always shows up, icon or not. */
(function () {
  "use strict";

  // Names are compared in a normalised form: lower case, letters and digits only, with any "(…)" part and a
  // leading "amazon " / "aws " removed. So "Amazon EKS", "EKS" and "AWS EKS" all match "eks".
  const norm = name => String(name).toLowerCase().replace(/\(.*?\)/g, "").trim().replace(/^(amazon|aws)\s+(?=\S)/, "").replace(/[^a-z0-9]/g, "");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const okSrc = src => /^(assets\/[\w./-]+|https:\/\/\S+)$/.test(src);
  const okColor = c => /^#[0-9a-f]{3,8}$/i.test(c);

  const MAP = {};     // normalised name → image path
  const TILES = {};   // normalised name → [letters, colour]

  // Register entries: { "EKS, Amazon EKS": "assets/icons/aws/eks.svg", "Logz.io": "tile Lz #0a8fdc" }
  function add(entries) {
    Object.entries(entries || {}).forEach(([names, value]) => {
      const v = String(value).trim(), t = v.match(/^tile\s+(\S{1,3})\s+(#[0-9a-f]{3,8})$/i);
      names.split(/\s*,\s*/).filter(Boolean).forEach(n => {
        const k = norm(n); if (!k) return;
        if (t && okColor(t[2])) TILES[k] = [t[1], t[2]];
        else if (okSrc(v)) MAP[k] = v;
      });
    });
  }

  // HTML for one icon. `strict` = return "" when there is no real icon (used for tech-stack chips).
  function icon(name, { strict = false } = {}) {
    const k = norm(name), src = MAP[k];
    if (src) return `<img class="ico${src.includes("/icons/aws/") ? "" : " ico-brand"}" src="${esc(src)}" alt="" loading="lazy" decoding="async" />`;
    if (strict) return "";
    const [txt, bg] = TILES[k] || [String(name).replace(/[^A-Za-z0-9 ]/g, "").split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase() || "?", "#545b64"];
    return `<span class="ico ico-tile" style="background:${esc(bg)}" aria-hidden="true">${esc(txt)}</span>`;
  }

  window.SkillIcon = { icon, add, has: name => !!MAP[norm(name)], src: name => MAP[norm(name)] || null };
})();
