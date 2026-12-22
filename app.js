(() => {
  const cfg = window.SHOWCASE_CONFIG || {};
  const user = cfg.githubUser;
  const $ = id => document.getElementById(id);

  const CATEGORY_RULES = [
    ["AI & ML", ["ai", "artificial-intelligence", "machine-learning", "ml", "llm", "claude-api", "openai", "rag", "nlp", "retrieval-augmented-generation", "chatbot", "agent", "deep-learning"]],
    ["Mobile", ["android", "ios", "flutter", "react-native", "mobile"]],
    ["Games", ["game", "games", "gamedev"]],
    ["Data", ["data", "data-science", "analytics", "dashboard", "visualization"]],
    ["Tools", ["cli", "tool", "tools", "automation", "extension", "chrome-extension"]],
    ["Backend & APIs", ["api", "express", "backend", "postgresql", "supabase", "edge-functions"]],
  ];
  const WEB_LANGS = ["TypeScript", "JavaScript", "HTML", "CSS", "Vue", "Svelte", "Astro"];
  const LANG_COLORS = { TypeScript: "#3178c6", JavaScript: "#f1e05a", Python: "#3572A5", HTML: "#e34c26", CSS: "#563d7c", Java: "#b07219", "C#": "#178600", Go: "#00ADD8", Rust: "#dea584", Dart: "#00B4AB", Kotlin: "#A97BFF", Swift: "#F05138", PHP: "#4F5D95", Vue: "#41b883" };

  const state = { projects: [], category: "All", query: "", demoOnly: false, sort: "recent" };

  const titleCase = s => s.replace(/[-_]+/g, " ").replace(/\b\w/g, c => c.toUpperCase()).replace(/\bAi\b/g, "AI").replace(/\bApi\b/g, "API");
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const caseUrl = path => (path && cfg.portfolioUrl) ? safeUrl(cfg.portfolioUrl.replace(/\/+$/, "") + "/" + String(path).replace(/^\/+/, "")) : "";
  const safeUrl = u => { if (!u) return ""; const v = /^https?:\/\//i.test(u) ? u : `https://${u}`; try { return new URL(v).href; } catch { return ""; } };

  function categorise(repo, ov) {
    if (ov.category) return [].concat(ov.category);
    const t = new Set(repo.topics || []);
    const cats = CATEGORY_RULES.filter(([, keys]) => keys.some(k => t.has(k))).map(([c]) => c);
    if (!cats.includes("AI & ML") && /(^|-)ai($|-)/i.test(repo.name)) cats.unshift("AI & ML");
    if (WEB_LANGS.includes(repo.language) || t.has("react") || t.has("nextjs")) cats.push("Web Apps");
    if (repo.language === "Python" && !cats.length) cats.push("Python");
    return cats.length ? cats : ["Other"];
  }

  const rooms = cfg.rooms && cfg.rooms.length ? cfg.rooms : [{ id: "shelves", name: "Shelves", about: "", floor: 0.5, fallback: true, topics: [] }];
  const fallbackRoom = rooms.find(room => room.fallback) || rooms[0];

  // Which floor a project's shelf is on: chosen by hand, or by its topics.
  function roomFor(chosen, topics) {
    const byHand = rooms.find(room => room.id === chosen);
    return (byHand || rooms.find(room => (room.topics || []).some(t => (topics || []).includes(t))) || fallbackRoom).id;
  }

  function normalise(repos) {
    const exclude = new Set((cfg.exclude || []).map(s => s.toLowerCase()));
    return repos
      .filter(r => !r.fork && !r.archived)
      .filter(r => r.name.toLowerCase() !== user.toLowerCase())          // profile README repo
      .filter(r => !exclude.has(r.name.toLowerCase()))
      .filter(r => !(r.topics || []).includes("hide-from-showcase"))
      .map(r => {
        const ov = (cfg.overrides || {})[r.name] || {};
        const topics = (r.topics || []).filter(t => t !== "featured");
        return {
          name: r.name,
          title: ov.title || titleCase(r.name),
          description: ov.description || r.description || "No description yet.",
          demo: safeUrl(ov.demo || r.homepage),
          code: r.html_url,
          caseStudy: caseUrl(ov.caseStudy || (cfg.caseStudies || {})[r.name]),
          room: roomFor(ov.room, r.topics),
          image: ov.image || (cfg.images || {})[r.name] || `https://opengraph.githubassets.com/1/${r.owner?.login || user}/${r.name}`,
          topics, language: r.language, stars: r.stargazers_count || 0,
          featured: (r.topics || []).includes("featured") || !!ov.featured,
          pushed: r.pushed_at, created: r.created_at,
          categories: categorise(r, ov),
        };
      });
  }

  function normaliseExtra(list) {
    return (list || []).filter(x => x && x.title && !x.hidden).map(x => ({
      name: x.title, title: x.title,
      description: x.description || "No description yet.",
      // comingSoon: the demo exists but isn't public yet — shown, never linked.
      demo: x.comingSoon ? "" : safeUrl(x.demo), code: safeUrl(x.code), comingSoon: !!x.comingSoon,
      caseStudy: caseUrl(x.caseStudy),
      room: roomFor(x.room, x.topics),
      image: x.image || "", topics: x.topics || [], language: x.language || null, stars: 0,
      featured: !!x.featured, pushed: x.added || null, created: x.added || null,
      platform: x.platform || "", status: x.status || "", event: x.event || "", team: x.team || "",
      photos: (x.photos || []).filter(ph => ph && ph.src && !/^(javascript|data):/i.test(ph.src)),
      categories: x.categories && x.categories.length ? x.categories : ["Other"],
    }));
  }

  async function loadExtra() {
    try { const r = await fetch("extra-projects.json", { cache: "no-cache" }); if (r.ok) return (await r.json()).projects; } catch {}
    return [];
  }

  async function load() {
    // 1) projects.json is refreshed by GitHub Actions every few hours (fast, no rate limit)
    try {
      const res = await fetch("projects.json", { cache: "no-cache" });
      if (res.ok) { const data = await res.json(); return { repos: data.repos, updated: data.generated_at }; }
    } catch {}
    // 2) fall back to asking GitHub directly from the browser
    const res = await fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`);
    if (!res.ok) throw new Error(`GitHub said ${res.status}`);
    return { repos: await res.json(), updated: new Date().toISOString() };
  }

  function renderFilters() {
    const counts = {};
    state.projects.forEach(p => p.categories.forEach(c => counts[c] = (counts[c] || 0) + 1));
    const cats = ["All", ...Object.keys(counts).sort((a, b) => counts[b] - counts[a])];
    $("filters").innerHTML = cats.map(c =>
      `<button class="chip" data-cat="${esc(c)}" aria-pressed="${c === state.category}">${esc(c)}<span class="count">${c === "All" ? state.projects.length : counts[c]}</span></button>`
    ).join("");
  }

  function visible() {
    const q = state.query.trim().toLowerCase();
    let list = state.projects.filter(p =>
      (state.category === "All" || p.categories.includes(state.category)) &&
      (!state.demoOnly || p.demo) &&
      (!q || [p.title, p.name, p.description, p.language, p.platform, ...p.topics, ...p.categories].join(" ").toLowerCase().includes(q)));
    const by = {
      recent: (a, b) => new Date(b.pushed) - new Date(a.pushed),
      newest: (a, b) => new Date(b.created) - new Date(a.created),
      name: (a, b) => a.title.localeCompare(b.title),
      stars: (a, b) => b.stars - a.stars,
    }[state.sort];
    return list.sort((a, b) => (b.featured - a.featured) || by(a, b));
  }

  function card(p) {
    const link = p.demo || p.code || "";
    const ago = p.pushed ? new Date(p.pushed).toLocaleDateString(undefined, { month: "short", year: "numeric" }) : "";
    const picture = p.image
      ? `<img src="${esc(p.image)}" alt="" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'thumb-fallback',textContent:this.dataset.t}))" data-t="${esc(p.title)}">`
      : `<span class="thumb-fallback">${esc(p.title)}</span>`;
    const badge = p.comingSoon ? "Coming soon" : p.status || p.event || (p.platform ? `Built on ${p.platform}` : "") || (p.featured ? "Featured" : "");
    return `<article class="card">
      <div class="ledge">
        ${link ? `<a class="frame" href="${esc(link)}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">${picture}</a>` : `<div class="frame" aria-hidden="true">${picture}</div>`}
      </div>
      <div class="plank" aria-hidden="true"></div>
      <div class="card-body">
        ${badge ? `<p class="badge">${esc(badge)}</p>` : ""}
        <h3>${link ? `<a href="${esc(link)}" target="_blank" rel="noopener">${esc(p.title)}</a>` : esc(p.title)}</h3>
        <p class="desc">${esc(p.description)}</p>
        ${p.team ? `<p class="team">${esc(p.team)}</p>` : ""}
        <div class="tags">${p.categories.map(c => `<span class="tag">${esc(c)}</span>`).join("")}${p.topics.slice(0, 3).map(t => `<span class="tag">#${esc(t)}</span>`).join("")}</div>
        <div class="meta">${p.language ? `<span><span class="dot" style="background:${LANG_COLORS[p.language] || "#999"}"></span>${esc(p.language)}</span>` : ""}${p.stars ? `<span>★ ${p.stars}</span>` : ""}${ago ? `<span>Updated ${esc(ago)}</span>` : ""}</div>
        <div class="actions">
          ${p.demo ? `<a class="btn primary" href="${esc(p.demo)}" target="_blank" rel="noopener">Live demo ↗</a>` : p.comingSoon ? `<span class="btn disabled" aria-disabled="true">Demo coming soon</span>` : `<span class="btn disabled" title="Add a website URL to this repo on GitHub to show a demo link">No demo yet</span>`}
          ${p.caseStudy ? `<a class="btn ghost" href="${esc(p.caseStudy)}" target="_blank" rel="noopener" aria-label="Case study: ${esc(p.title)}">Case study</a>` : ""}
          ${p.code ? `<a class="btn ghost" href="${esc(p.code)}" target="_blank" rel="noopener">Code</a>` : ""}
          ${p.photos && p.photos.length ? `<button type="button" class="btn ghost" data-photos="${esc(p.title)}">Photos (${p.photos.length})</button>` : ""}
        </div>
      </div>
    </article>`;
  }

  function openGallery(title) {
    const p = state.projects.find(x => x.title === title);
    if (!p || !p.photos.length) return;
    $("gallery-title").textContent = `${p.title}${p.event ? " · " + p.event : ""}`;
    $("gallery-grid").innerHTML = p.photos.map(ph => `<figure><img src="${esc(ph.src)}" alt="${esc(ph.caption || "")}" loading="lazy">${ph.caption ? `<figcaption>${esc(ph.caption)}</figcaption>` : ""}</figure>`).join("");
    $("gallery").showModal();
  }

  function render() {
    renderFilters();
    const list = visible();
    $("grid").innerHTML = rooms.map(room => {
      const here = list.filter(p => p.room === room.id);
      return here.length ? `<section class="room" id="${esc(room.id)}" data-floor="${Number(room.floor)}" aria-labelledby="${esc(room.id)}-name">
        <div class="room-sign"><h2 id="${esc(room.id)}-name">${esc(room.name)}</h2><p>${esc(room.about)}</p></div>
        <div class="shelves">${here.map(card).join("")}</div>
      </section>` : "";
    }).join("");
    $("empty").hidden = list.length > 0;
    const demos = state.projects.filter(p => p.demo).length;
    const narrowed = list.length !== state.projects.length;
    $("stats").textContent = narrowed
      ? `${list.length} of ${state.projects.length} projects on the shelves below`
      : `${state.projects.length} projects · ${demos} with live demos`;
    document.dispatchEvent(new CustomEvent("shelves:changed"));
  }

  function setup() {
    document.title = cfg.siteTitle || "Project Hub";
    $("site-title").textContent = cfg.siteTitle || "Project Hub";
    $("tagline").textContent = cfg.tagline || "";
    const gh = `https://github.com/${user}`;
    $("github-link").href = gh; $("footer-gh").href = gh;
    if (cfg.portfolioUrl) { $("portfolio-link").href = cfg.portfolioUrl; $("portfolio-link").hidden = false; }
    const train = safeUrl(cfg.trainUrl || cfg.portfolioUrl);
    if (train) ["train-link", "train-link-door"].forEach(id => { $(id).href = train; $(id).hidden = false; });
    $("grid").innerHTML = `<div class="shelves">${Array(6).fill('<div class="skeleton"></div>').join("")}</div>`;

    $("filters").addEventListener("click", e => { const b = e.target.closest(".chip"); if (b) { state.category = b.dataset.cat; render(); } });
    $("search").addEventListener("input", e => { state.query = e.target.value; render(); });
    $("demo-only").addEventListener("change", e => { state.demoOnly = e.target.checked; render(); });
    $("sort").addEventListener("change", e => { state.sort = e.target.value; render(); });
    $("grid").addEventListener("click", e => { const b = e.target.closest("[data-photos]"); if (b) openGallery(b.dataset.photos); });
    $("gallery-close").addEventListener("click", () => $("gallery").close());
    $("gallery").addEventListener("click", e => { if (e.target === $("gallery")) $("gallery").close(); });
  }

  setup();
  Promise.all([load().catch(e => ({ repos: [], updated: null, error: e })), loadExtra()]).then(([{ repos, updated, error }, extra]) => {
    state.projects = [...normalise(repos), ...normaliseExtra(extra)];
    if (error && !state.projects.length) throw error;
    if (updated) $("updated").textContent = `Last refreshed ${new Date(updated).toLocaleString()}.`;
    render();
  }).catch(err => {
    $("grid").innerHTML = `<p class="panel loading">Couldn't load projects right now (${esc(err.message)}). Please try again shortly.</p>`;
  });
})();
