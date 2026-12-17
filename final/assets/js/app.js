/* ============================================================
   現代軟體工程課程作品集 — 應用邏輯（原生 JS，無框架）
   - Hash 路由：#/  #/works  #/work/:id  #/stats
   - 資料來自 data.js（window.SITE_INFO / window.ASSIGNMENTS）
   - 新增作業只需改 data.js，不需改本檔案
   ============================================================ */

const INFO = window.SITE_INFO || {};
const DATA = window.ASSIGNMENTS || [];

const $app = document.getElementById("app");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- 小工具 ---------- */
const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* 詳細頁重點條列的輕量標記：**粗體** 與 `code`（先跳脫 HTML 再套用） */
const renderInline = (s) =>
  esc(s)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");

const repoUrlFor = (folder) =>
  folder ? `${INFO.repoUrl || ""}/tree/main/${encodeURIComponent(folder)}` : INFO.repoUrl || "#";

function countBy(items, keyFn) {
  const map = new Map();
  items.forEach((it) => {
    const k = keyFn(it);
    if (Array.isArray(k)) k.forEach((x) => map.set(x, (map.get(x) || 0) + 1));
    else map.set(k, (map.get(k) || 0) + 1);
  });
  return [...map.entries()].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count || String(a.name).localeCompare(String(b.name)));
}

const allTechs = () => countBy(DATA, (a) => a.tech || []);
const allTypes = () => countBy(DATA, (a) => a.type || "未分類");
const allTools = () => countBy(DATA, (a) => a.tools || []);

/* ---------- 共用片段 ---------- */
const tagsHtml = (a, limit) =>
  (a.tech || []).slice(0, limit || 99).map((t) => `<span class="chip tech">${esc(t)}</span>`).join("");

function cardHtml(a, delay = 0) {
  return `
  <a class="card reveal" style="transition-delay:${delay}ms" href="#/work/${esc(a.id)}" aria-label="查看作業 ${esc(a.id)}：${esc(a.title)}">
    <div class="card-top">
      <span class="card-id">HW-${esc(a.id)}</span>
      <span class="chip type">${esc(a.type)}</span>
    </div>
    <h3>${esc(a.title)}</h3>
    <p class="subtitle">${esc(a.subtitle || "")}</p>
    <p class="summary">${esc(a.summary || "")}</p>
    <div class="tags">${tagsHtml(a, 4)}${(a.tech || []).length > 4 ? `<span class="chip">+${a.tech.length - 4}</span>` : ""}</div>
    <span class="more">查看詳情 →</span>
  </a>`;
}


/* ---------- 視圖：首頁 ---------- */
function HomeView() {
  const techs = allTechs();
  const featured = [...DATA].sort((a, b) => (a.week || 99) - (b.week || 99)).slice(0, 6);
  return `
  <div class="view">
    <section class="hero container">
      <div class="hero-terminal reveal" aria-hidden="true">
        <span class="dots">●●●</span>&nbsp; <span class="cyan">visitor@portfolio</span>:~$ whoami<br>
        <span class="caret">${esc(INFO.name || "")} — ${esc(INFO.department || "")} · ${esc(INFO.course || "")}</span>
      </div>
      <p class="section-kicker reveal">// Modern Software Engineering Portfolio</p>
      <h1 class="reveal">現代軟體工程<br><span class="grad">期末成果展示</span></h1>
      <p class="lead reveal">${esc(INFO.intro || "")}</p>
      <div class="hero-actions reveal">
        <a class="btn btn-primary" href="#/works">瀏覽作業總覽 →</a>
        <a class="btn" href="#/stats">查看技術統計</a>
      </div>
      <div class="hero-meta reveal">
        <span class="chip tech">${esc(INFO.school || "")}</span>
        <span class="chip tech">${esc(INFO.department || "")}</span>
        <span class="chip tech">${esc(INFO.course || "")}</span>
        <span class="chip">授課教師：${esc(INFO.teacher || "待補充")}</span>
      </div>
      <div class="stats-row">
        ${[
          [DATA.length, "份作業作品"],
          [techs.length, "種使用技術"],
          [allTypes().length, "種類型"],
          [allTools().length, "種開發工具"],
        ].map(([n, label]) => `
          <div class="panel stat-card reveal">
            <div class="stat-num" data-count="${n}">0</div>
            <div class="stat-label">${label}</div>
          </div>`).join("")}
      </div>
    </section>

    <section class="block container">
      <p class="section-kicker reveal">// Course Info</p>
      <h2 class="section-title reveal">課程資訊</h2>
      <p class="section-sub reveal">課程：${esc(INFO.course || "")}（${esc(INFO.semester || "")}）· ${esc(INFO.school || "")} — 本作品集彙整課堂與每週作業成果。</p>
      <div class="info-grid">
        ${[
          ["姓名", INFO.name, ""],
          ["科系", INFO.department, ""],
          ["學校", INFO.school, INFO.semester],
          ["授課教師", INFO.teacher, INFO.course],
        ].map(([k, v, s]) => `
          <div class="panel info-item reveal"><div class="k">${esc(k)}</div><div class="v">${esc(v || "待補充")}</div>${s ? `<div class="s">${esc(s)}</div>` : ""}</div>`).join("")}
      </div>
    </section>

    <section class="block container">
      <p class="section-kicker reveal">// Latest Works</p>
      <h2 class="section-title reveal">作業精選</h2>
      <p class="section-sub reveal">依週次排列的作業。點擊任一卡片可查看每份作業的詳細介紹。</p>
      <div class="card-grid">${featured.map((a, i) => cardHtml(a, i * 60)).join("")}</div>
      <p style="margin-top:1.6rem" class="reveal"><a class="btn" href="#/works">查看全部 ${DATA.length} 份作業 →</a></p>
    </section>

    <section class="block container">
      <p class="section-kicker reveal">// Tech Stack</p>
      <h2 class="section-title reveal">用過的技術</h2>
      <p class="section-sub reveal">由作業資料自動統計（依出現次數排序）。</p>
      <div class="tag-cloud reveal">
        ${techs.map((t) => `<span class="chip tech">${esc(t.name)} · ${t.count}</span>`).join("")}
      </div>
    </section>
  </div>`;
}

/* ---------- 視圖：作業總覽（含篩選） ---------- */
const filterState = { type: "全部", tech: "全部", q: "", sort: "week-asc" };

function WorksView() {
  const types = allTypes();
  const techs = allTechs();
  const pill = (group, value, count) =>
    `<button class="pill ${filterState[group] === value ? "active" : ""}" data-filter-group="${group}" data-filter-value="${esc(value)}" type="button">${esc(value)} <span class="count">${count}</span></button>`;

  return `
  <div class="view">
    <section class="block container">
      <p class="section-kicker">// All Homework</p>
      <h1 class="section-title">作業總覽</h1>
      <p class="section-sub">共 ${DATA.length} 份作業。可依作業類型、技術分類，或用關鍵字搜尋；條件可同時套用。</p>

      <div class="filters panel reveal">
        <div class="search-box">
          <input id="f-q" type="search" placeholder="搜尋標題、摘要、技術…" value="${esc(filterState.q)}" aria-label="搜尋作業">
        </div>
        <div class="filter-row" role="group" aria-label="依作業類型篩選">
          <span class="filter-label">作業類型</span>
          ${pill("type", "全部", DATA.length)}
          ${types.map((t) => pill("type", t.name, t.count)).join("")}
        </div>
        <div class="filter-row" role="group" aria-label="依技術篩選">
          <span class="filter-label">使用技術</span>
          ${pill("tech", "全部", DATA.length)}
          ${techs.map((t) => pill("tech", t.name, t.count)).join("")}
        </div>
        <div class="filter-row">
          <span class="filter-label">排序</span>
          <select id="f-sort" class="select" aria-label="排序方式">
            <option value="week-asc" ${filterState.sort === "week-asc" ? "selected" : ""}>週次：舊 → 新</option>
            <option value="week-desc" ${filterState.sort === "week-desc" ? "selected" : ""}>週次：新 → 舊</option>
            <option value="title" ${filterState.sort === "title" ? "selected" : ""}>標題：A → Z</option>
          </select>
          <span class="result-count" id="result-count" role="status"></span>
        </div>
      </div>

      <div id="works-result"></div>
    </section>
  </div>`;
}

function filteredWorks() {
  const q = filterState.q.trim().toLowerCase();
  let list = DATA.filter((a) => {
    if (filterState.type !== "全部" && a.type !== filterState.type) return false;
    if (filterState.tech !== "全部" && !(a.tech || []).includes(filterState.tech)) return false;
    if (q) {
      const hay = [a.id, a.title, a.subtitle, a.summary, a.type, ...(a.tech || [])].join(" ").toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  if (filterState.sort === "week-desc") list = [...list].sort((a, b) => (b.week || 0) - (a.week || 0));
  else if (filterState.sort === "title") list = [...list].sort((a, b) => String(a.title).localeCompare(String(b.title)));
  else list = [...list].sort((a, b) => (a.week || 0) - (b.week || 0));
  return list;
}

function renderWorksResult() {
  const host = document.getElementById("works-result");
  if (!host) return;
  const list = filteredWorks();
  const countEl = document.getElementById("result-count");
  if (countEl) countEl.textContent = `顯示 ${list.length} / ${DATA.length} 份`;
  host.innerHTML = list.length
    ? `<div class="card-grid">${list.map((a, i) => cardHtml(a, Math.min(i, 8) * 50)).join("")}</div>`
    : `<div class="empty-state"><div class="big">⌕</div><p><strong>找不到符合的作業</strong></p><p>試試放寬篩選條件，或清除搜尋關鍵字。</p><button class="btn" id="clear-filters" type="button">清除全部條件</button></div>`;
  const clear = document.getElementById("clear-filters");
  if (clear) clear.addEventListener("click", () => {
    filterState.type = "全部"; filterState.tech = "全部"; filterState.q = "";
    render(); // 重新渲染整頁以同步按鈕狀態
  });
  initReveal(host);
}

function bindWorksEvents() {
  renderWorksResult();
  document.querySelectorAll("[data-filter-group]").forEach((btn) => {
    btn.addEventListener("click", () => {
      filterState[btn.dataset.filterGroup] = btn.dataset.filterValue;
      document.querySelectorAll(`[data-filter-group="${btn.dataset.filterGroup}"]`).forEach((b) =>
        b.classList.toggle("active", b === btn));
      renderWorksResult();
    });
  });
  const q = document.getElementById("f-q");
  if (q) q.addEventListener("input", () => { filterState.q = q.value; renderWorksResult(); });
  const sort = document.getElementById("f-sort");
  if (sort) sort.addEventListener("change", () => { filterState.sort = sort.value; renderWorksResult(); });
}

/* ---------- 視圖：詳細介紹（範例格式：短句主標題＋概述＋重點條列） ---------- */
function DetailView(id) {
  const idx = DATA.findIndex((a) => a.id === id);
  if (idx === -1) return NotFoundView(`找不到作業編號「${esc(id)}」`);
  const a = DATA[idx];
  const prev = DATA[idx - 1];
  const next = DATA[idx + 1];
  const bodyParas = Array.isArray(a.body) ? a.body : a.body ? [a.body] : [];

  return `
  <div class="view">
    <section class="detail-head container">
      <a class="back-link" href="#/works">← 返回作業總覽</a>
      <h1 style="margin-top:1rem">${esc(a.title)}</h1>
    </section>

    <section class="container detail-grid">
      <article class="panel reveal detail-article">
        ${a.overview
          ? `<p class="article-overview">${esc(a.overview)}</p>`
          : `<p><span class="todo-badge">待補充</span> 請在 data.js 補上 headline／overview／body 欄位。</p>`}
        ${bodyParas.length ? `<ul class="article-list">${bodyParas.map((para) => `<li>${renderInline(para)}</li>`).join("")}</ul>` : ""}
      </article>

      <aside class="detail-col">
        <div class="panel reveal">
          <dl class="meta-list">
            <div><dt>作業編號</dt><dd>HW-${esc(a.id)}</dd></div>
            <div><dt>週次</dt><dd>第 ${esc(a.week ?? "?")} 週</dd></div>
            <div><dt>作業類型</dt><dd>${esc(a.type || "待補充")}</dd></div>
            <div><dt>狀態</dt><dd>${esc(a.status || "待補充")}</dd></div>
            <div><dt>使用技術</dt><dd>${tagsHtml(a) || "待補充"}</dd></div>
            <div><dt>開發工具</dt><dd>${(a.tools || []).map((t) => `<span class="chip">${esc(t)}</span>`).join(" ") || "待補充"}</dd></div>
          </dl>
        </div>
        <div class="panel reveal">
          <p style="display:grid;gap:.6rem;margin:0">
            <a class="btn btn-primary" href="${esc(repoUrlFor(a.folder))}" target="_blank" rel="noopener">GitHub 原始碼 ↗</a>
          </p>
        </div>
      </aside>
    </section>

    <nav class="container detail-nav" aria-label="前後作業">
      ${prev ? `<a class="btn" href="#/work/${esc(prev.id)}">← HW-${esc(prev.id)} ${esc(prev.title)}</a>` : "<span></span>"}
      ${next ? `<a class="btn" href="#/work/${esc(next.id)}">HW-${esc(next.id)} ${esc(next.title)} →</a>` : "<span></span>"}
    </nav>
  </div>`;
}

/* ---------- 視圖：技術統計 ---------- */
function barsHtml(rows) {
  if (!rows.length) return `<p class="muted">尚無資料。</p>`;
  const max = Math.max(...rows.map((r) => r.count), 1);
  return `<div class="bars">${rows.map((r) => `
    <div class="bar-row">
      <span class="name" title="${esc(r.name)}">${esc(r.name)}</span>
      <span class="bar-track"><span class="bar-fill" data-w="${Math.round((r.count / max) * 100)}" style="display:block"></span></span>
      <span class="n">${r.count} 份</span>
    </div>`).join("")}</div>`;
}

function StatsView() {
  const techs = allTechs(), types = allTypes(), tools = allTools();
  return `
  <div class="view">
    <section class="block container">
      <p class="section-kicker">// Tech Statistics</p>
      <h1 class="section-title">技術統計</h1>
      <p class="section-sub">由作業資料自動計算：共 ${DATA.length} 份作業、${techs.length} 種技術、${tools.length} 種開發工具。新增作業後統計會自動更新。</p>
      <div class="stats-row" style="margin-bottom:1.4rem">
        ${[[DATA.length, "作業總數"], [techs.length, "使用技術"], [types.length, "作業類型"], [tools.length, "開發工具"]].map(([n, label]) => `
          <div class="panel stat-card reveal"><div class="stat-num" data-count="${n}">0</div><div class="stat-label">${label}</div></div>`).join("")}
      </div>
      <div class="stats-cols">
        <div class="panel reveal"><h2 style="font-size:1.15rem;margin:0 0 1rem">依技術分類</h2>${barsHtml(techs)}</div>
        <div class="panel reveal"><h2 style="font-size:1.15rem;margin:0 0 1rem">依作業類型</h2>${barsHtml(types)}</div>
      </div>
      <div class="panel reveal" style="margin-top:1.2rem">
        <h2 style="font-size:1.15rem;margin:0 0 1rem">開發工具使用次數</h2>
        ${barsHtml(tools)}
        <p class="muted" style="font-size:.88rem;margin:1rem 0 0">若某項工具未在 data.js 的 tools 欄位列出，統計會低估——補資料時請一併填寫。</p>
      </div>
    </section>
  </div>`;
}

const NotFoundView = (msg) => `
  <div class="view"><section class="block container">
    <div class="empty-state">
      <div class="big">404</div>
      <p><strong>${esc(msg || "找不到這個頁面")}</strong></p>
      <p><a class="btn btn-primary" href="#/">回首頁</a></p>
    </div>
  </section></div>`;

/* ---------- 動畫：滾動顯示、數字、長條 ---------- */
let revealObserver;
function initReveal(scope = document) {
  if (reduceMotion) { scope.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible")); return; }
  revealObserver = revealObserver || new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); revealObserver.unobserve(e.target); } });
  }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
  scope.querySelectorAll(".reveal:not(.visible)").forEach((el) => revealObserver.observe(el));
}

function initCounters(scope = document) {
  scope.querySelectorAll("[data-count]").forEach((el) => {
    const target = Number(el.dataset.count) || 0;
    if (reduceMotion) { el.textContent = target; return; }
    const t0 = performance.now(), dur = 900;
    const tick = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

function initBars(scope = document) {
  scope.querySelectorAll(".bar-fill").forEach((el) => {
    requestAnimationFrame(() => requestAnimationFrame(() => { el.style.width = el.dataset.w + "%"; }));
  });
}

/* ---------- 路由 ---------- */
function parseRoute() {
  const hash = (location.hash || "#/").replace(/^#\/?/, "");
  const [head, param] = hash.split("/");
  if (!head) return { name: "home" };
  if (head === "works") return { name: "works" };
  if (head === "work" && param) return { name: "detail", id: decodeURIComponent(param) };
  if (head === "stats") return { name: "stats" };
  return { name: "404" };
}

function render() {
  const route = parseRoute();
  let html, title = "董書瑋｜現代軟體工程作品集";
  let active = "home";

  if (route.name === "home") { html = HomeView(); }
  else if (route.name === "works") { html = WorksView(); active = "works"; title += " — 作業總覽"; }
  else if (route.name === "detail") {
    html = DetailView(route.id); active = "works";
    const a = DATA.find((x) => x.id === route.id);
    if (a) title = `${a.title}｜現代軟體工程作品集`;
  } else if (route.name === "stats") { html = StatsView(); active = "stats"; title += " — 技術統計"; }
  else { html = NotFoundView(); }

  document.title = title;
  $app.innerHTML = html;
  document.querySelectorAll("[data-route]").forEach((a) =>
    a.classList.toggle("active", a.dataset.route === active));
  document.getElementById("nav-links")?.classList.remove("open");
  document.getElementById("nav-toggle")?.setAttribute("aria-expanded", "false");

  window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  initReveal();
  initCounters();
  initBars();
  if (route.name === "works") bindWorksEvents();
}

window.addEventListener("hashchange", render);

/* ---------- 導覽列 / 回到頂部 / 進度條 ---------- */
document.getElementById("nav-toggle")?.addEventListener("click", (e) => {
  const links = document.getElementById("nav-links");
  const open = links.classList.toggle("open");
  e.currentTarget.setAttribute("aria-expanded", String(open));
});

const backTop = document.getElementById("back-top");
const progress = document.getElementById("scroll-progress");
let ticking = false;
window.addEventListener("scroll", () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const y = window.scrollY;
    backTop?.classList.toggle("show", y > 600);
    const h = document.documentElement.scrollHeight - innerHeight;
    if (progress) progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    ticking = false;
  });
}, { passive: true });
backTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

document.getElementById("footer-year").textContent =
  `© ${new Date().getFullYear()} ${INFO.name || ""} · ${INFO.course || ""}`;

/* ---------- 背景粒子網路（低數量、省電） ---------- */
(function initBackground() {
  if (reduceMotion) return;
  const canvas = document.getElementById("bg-canvas");
  const ctx = canvas?.getContext("2d");
  if (!ctx) return;

  let w, h, points = [], raf = null;
  const DPR = Math.min(window.devicePixelRatio || 1, 1.5);

  function resize() {
    w = innerWidth; h = innerHeight;
    canvas.width = w * DPR; canvas.height = h * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const n = Math.min(70, Math.floor((w * h) / 22000));
    points = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.6,
    }));
  }
  function step() {
    ctx.clearRect(0, 0, w, h);
    for (const p of points) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(56,189,248,.55)"; ctx.fill();
    }
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const a = points[i], b = points[j];
        const dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy;
        if (d2 < 130 * 130) {
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(56,189,248,${0.14 * (1 - Math.sqrt(d2) / 130)})`;
          ctx.lineWidth = 1; ctx.stroke();
        }
      }
    }
    raf = requestAnimationFrame(step);
  }
  function start() { if (!raf) step(); }
  function stop() { if (raf) { cancelAnimationFrame(raf); raf = null; } }

  resize();
  start();
  let resizeTimer;
  window.addEventListener("resize", () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(resize, 180); });
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
})();

/* 首次渲染 */
render();
