const listEl = document.getElementById("list");
const emptyEl = document.getElementById("empty");
const statusEl = document.getElementById("status");
const form = document.getElementById("form");
const submitBtn = document.getElementById("submitBtn");
const refreshBtn = document.getElementById("refresh");
const healthEl = document.getElementById("health");

function escapeHtml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function fmtTime(utc) {
  if (!utc) return "";
  const d = new Date(utc.replace(" ", "T") + "Z");
  if (Number.isNaN(d.getTime())) return utc;
  return d.toLocaleString("zh-TW", { hour12: false });
}

function setStatus(msg, kind) {
  statusEl.textContent = msg;
  statusEl.className = "status" + (kind ? " " + kind : "");
}

function render(messages) {
  listEl.innerHTML = "";
  if (!messages.length) {
    emptyEl.hidden = false;
    return;
  }
  emptyEl.hidden = true;
  for (const m of messages) {
    const li = document.createElement("li");
    li.className = "item";
    li.innerHTML = `
      <div class="meta">
        <span class="name">${escapeHtml(m.name)}</span>
        <span class="time">${escapeHtml(fmtTime(m.created_at))}</span>
      </div>
      <p class="msg">${escapeHtml(m.message)}</p>`;
    listEl.appendChild(li);
  }
}

async function loadMessages() {
  const res = await fetch("/api/messages");
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "載入失敗");
  render(data.messages || []);
}

async function checkHealth() {
  try {
    const res = await fetch("/api/health");
    const data = await res.json();
    healthEl.textContent = data.ok ? "API: online" : "API: error";
  } catch {
    healthEl.textContent = "API: offline";
  }
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const message = document.getElementById("message").value.trim();
  if (!name || !message) return;

  submitBtn.disabled = true;
  setStatus("送出中...", "");
  try {
    const res = await fetch("/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, message }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "送出失敗");
    form.reset();
    setStatus("已送出！", "ok");
    await loadMessages();
  } catch (err) {
    setStatus(err.message || "送出失敗", "err");
  } finally {
    submitBtn.disabled = false;
  }
});

refreshBtn.addEventListener("click", () => {
  loadMessages().catch((e) => setStatus(e.message, "err"));
});

loadMessages().catch((e) => setStatus(e.message, "err"));
checkHealth();
