// The project map: reads the list of projects, puts a light on the painting for
// each one, and shows them in a list that can be searched.
(() => {
  const cfg = window.SHOWCASE_CONFIG || {};
  const details = window.PROJECT_DETAILS || {};
  const user = cfg.githubUser;
  const districts = cfg.districts;
  const fallback = districts.find(d => d.fallback) || districts[0];
  const $ = id => document.getElementById(id);

  const state = { projects: [], district: "all", query: "" };

  const titleCase = s => s.replace(/[-_]+/g, " ").replace(/\b\w/g, c => c.toUpperCase()).replace(/\bAi\b/g, "AI").replace(/\bApi\b/g, "API");
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const safeUrl = u => { if (!u) return ""; const v = /^https?:\/\//i.test(u) ? u : `https://${u}`; try { return new URL(v).href; } catch { return ""; } };
  const onPortfolio = path => (path && cfg.portfolioUrl) ? safeUrl(cfg.portfolioUrl.replace(/\/+$/, "") + "/" + String(path).replace(/^\/+/, "")) : "";
  const toneOf = id => (districts.find(d => d.id === id) || fallback).tone;

  // Chosen by hand, or by the project's topics.
  function districtFor(chosen, topics) {
    const byHand = districts.find(d => d.id === chosen);
    return (byHand || districts.find(d => (d.topics || []).some(t => (topics || []).includes(t))) || fallback).id;
  }

  // Adds the write-up from details.js, when there is one.
  function complete(p) {
    const d = details[p.id] || {};
    const demo = safeUrl(d.demo) || p.demo;
    return {
      ...p,
      title: d.title || p.title,
      summary: d.summary || p.description,
      about: d.summary ? "" : p.description,
      why: d.why, does: d.does || [], results: d.results || [], note: d.note, stack: d.stack || p.language || "",
      demo, demoLabel: d.demoLabel || "Open the app", codeLabel: d.codeLabel || "Code",
      status: d.status || p.status || (demo ? "Live" : p.code ? "Code only" : "Coming soon"),
    };
  }

  function fromGitHub(repos) {
    const exclude = new Set((cfg.exclude || []).map(s => s.toLowerCase()));
    return repos
      .filter(r => !r.fork && !r.archived)
      .filter(r => r.name.toLowerCase() !== user.toLowerCase())          // profile README repo
      .filter(r => !exclude.has(r.name.toLowerCase()))
      .filter(r => !(r.topics || []).includes("hide-from-showcase"))
      .map(r => {
        const ov = (cfg.overrides || {})[r.name] || {};
        return {
          id: r.name,
          title: ov.title || titleCase(r.name),
          description: ov.description || r.description || "No description yet.",
          demo: safeUrl(ov.demo || r.homepage),
          code: r.html_url,
          caseStudy: onPortfolio(ov.caseStudy || (cfg.caseStudies || {})[r.name]),
          district: districtFor(ov.district, r.topics),
          image: ov.image || (cfg.images || {})[r.name] || `https://opengraph.githubassets.com/1/${r.owner?.login || user}/${r.name}`,
          topics: r.topics || [], language: r.language, photos: [],
          pushed: r.pushed_at, created: r.created_at,
        };
      });
  }

  function fromElsewhere(list) {
    return (list || []).filter(x => x && x.title && !x.hidden).map(x => ({
      id: x.id || x.title, title: x.title,
      description: x.description || "No description yet.",
      // comingSoon: the demo exists but isn't public yet, so it is never linked.
      demo: x.comingSoon ? "" : safeUrl(x.demo), code: safeUrl(x.code), status: x.comingSoon ? "Coming soon" : x.status,
      caseStudy: onPortfolio(x.caseStudy),
      district: districtFor(x.district, x.topics),
      image: x.image || "", topics: x.topics || [], language: x.language || null,
      team: x.team || "", pushed: x.added || "", created: x.added || "",
      photos: (x.photos || []).filter(ph => ph && ph.src && !/^(javascript|data):/i.test(ph.src)),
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

  function inOrder(projects) {
    const first = cfg.first || [];
    const place = p => { const i = first.indexOf(p.id); return i < 0 ? first.length : i; };
    return projects.sort((a, b) => place(a) - place(b) || String(b.pushed).localeCompare(String(a.pushed)));
  }

  function visible() {
    const q = state.query.trim().toLowerCase();
    return state.projects.filter(p =>
      (state.district === "all" || p.district === state.district) &&
      (!q || [p.title, p.id, p.summary, p.description, p.why, p.stack, ...p.topics].join(" ").toLowerCase().includes(q)));
  }

  function drawMap() {
    $("map-marks").innerHTML = districts.map(d => {
      // Oldest first, so a project keeps its light when a new one arrives.
      const here = state.projects.filter(p => p.district === d.id).sort((a, b) => String(a.created).localeCompare(String(b.created)));
      return here.slice(0, d.lights.length).map((p, i) =>
        `<button type="button" class="light" data-tone="${d.tone}" data-open="${esc(p.id)}" style="left:${d.lights[i][0]}%;top:${d.lights[i][1]}%" aria-label="${esc(p.title)}"><span aria-hidden="true">${esc(p.title)}</span></button>`
      ).join("") +
      `<button type="button" class="district" data-tone="${d.tone}" data-district="${d.id}" data-side="${d.label[0] > 50 ? "right" : "left"}" style="left:${d.label[0]}%;top:${d.label[1]}%">${esc(d.name)}, ${here.length}</button>`;
    }).join("");
    $("filters").innerHTML = [{ id: "all", name: "Everything", tone: "all" }, ...districts].map(d =>
      `<button type="button" data-tone="${d.tone}" data-district="${d.id}">${esc(d.name)}</button>`).join("");
  }

  function render() {
    const list = visible();
    $("list").innerHTML = list.map(p => `<li><button type="button" data-tone="${toneOf(p.district)}" data-open="${esc(p.id)}">
      ${p.image ? `<img src="${esc(p.image)}" alt="" loading="lazy" width="104" height="62">` : "<i></i>"}
      <span><b>${esc(p.title)}</b> ${esc(p.summary)}</span>
      <small>${esc(p.status)}</small>
    </button></li>`).join("");
    $("empty").hidden = list.length > 0;
    $("stats").textContent = list.length === state.projects.length ? `${list.length} projects` : `${list.length} of ${state.projects.length} projects`;
    document.querySelectorAll("[data-district]").forEach(b => b.setAttribute("aria-pressed", b.dataset.district === state.district));
    const shown = new Set(list.map(p => p.id));
    document.querySelectorAll(".light").forEach(b => b.classList.toggle("off", !shown.has(b.dataset.open)));
  }

  function choose(district) {
    state.district = district;
    history.replaceState(null, "", district === "all" ? location.pathname + location.search : `#${district}`);
    render();
  }

  // A link such as #ai-and-data opens the hub on that district's projects.
  function followLink() {
    const id = location.hash.slice(1);
    if (!districts.some(d => d.id === id)) return;
    state.district = id;
    render();
    $("find").scrollIntoView();
  }

  function open(id) {
    const p = state.projects.find(x => x.id === id);
    if (!p) return;
    const link = (url, label, main) => url ? `<a class="btn${main ? " main" : ""}" href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}</a>` : "";
    const part = (title, body) => body ? `<h3>${title}</h3>${body}` : "";
    $("window-body").innerHTML = `<div>
        ${p.image ? `<img src="${esc(p.image)}" alt="">` : ""}
        ${p.results.length ? `<dl>${p.results.map(([value, label]) => `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join("")}</dl>` : ""}
        ${p.photos.length ? `<div class="photos">${p.photos.map(ph => `<figure><img src="${esc(ph.src)}" alt="${esc(ph.caption)}" loading="lazy"><figcaption>${esc(ph.caption)}</figcaption></figure>`).join("")}</div>` : ""}
      </div>
      <div>
        <h2 id="window-title">${esc(p.title)}</h2>
        <p>${esc(p.about || p.summary)}</p>
        ${part("Why I built it", p.why && `<p>${esc(p.why)}</p>`)}
        ${part("What it does", p.does.length && `<ul>${p.does.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`)}
        ${part("What to know", p.note && `<p>${esc(p.note)}</p>`)}
        ${part("The team", p.team && `<p>${esc(p.team)}</p>`)}
        ${p.stack ? `<p class="stack">${esc(p.stack)}</p>` : ""}
        <div class="actions">${link(p.demo, p.demoLabel, true)}${link(p.caseStudy, "Case study", !p.demo)}${link(p.code, p.codeLabel)}</div>
      </div>`;
    $("window").showModal();
    $("window").scrollTop = 0;
  }

  document.title = cfg.siteTitle || "Project map";
  $("site-title").textContent = cfg.siteTitle || "Project map";
  document.querySelectorAll("[data-portfolio]").forEach(a => { a.href = onPortfolio(a.dataset.portfolio); });
  $("github").href = `https://github.com/${user}`;

  document.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.open) open(b.dataset.open);
    if (b.dataset.district) {
      const onMap = b.classList.contains("district");
      choose(onMap && b.dataset.district === state.district ? "all" : b.dataset.district);
      // On a phone the list is below the map, so go to it.
      if (onMap && innerWidth <= 1000) $("find").scrollIntoView();
    }
  });
  $("search").addEventListener("input", e => { state.query = e.target.value; render(); });
  $("window-close").addEventListener("click", () => $("window").close());
  $("window").addEventListener("click", e => { if (e.target === $("window")) $("window").close(); });
  addEventListener("hashchange", followLink);

  Promise.all([load().catch(error => ({ repos: [], updated: null, error })), loadExtra()]).then(([{ repos, updated, error }, extra]) => {
    state.projects = inOrder([...fromGitHub(repos), ...fromElsewhere(extra)].map(complete));
    if (updated) $("updated").textContent = `Last refreshed ${new Date(updated).toLocaleString()}.`;
    drawMap();
    render();
    if (error) $("stats").textContent = "GitHub can't be reached right now, so some projects are missing. Please try again shortly.";
    followLink();
  });
})();
