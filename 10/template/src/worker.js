export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/messages" && request.method === "GET") {
      return listMessages(env);
    }
    if (url.pathname === "/api/messages" && request.method === "POST") {
      return createMessage(request, env);
    }
    if (url.pathname === "/api/health") {
      return json({ ok: true, service: "cloudflare-guestbook" });
    }
    if (url.pathname === "/") {
      return Response.redirect(new URL("/index.html", request.url), 302);
    }
    return env.ASSETS.fetch(request);
  },
};

async function listMessages(env) {
  const { results } = await env.DB.prepare(
    "SELECT id, name, message, created_at FROM messages ORDER BY id DESC LIMIT 50"
  ).all();
  return json({ messages: results || [] });
}

async function createMessage(request, env) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid JSON body" }, 400);
  }

  const name = String(body.name || "").trim().slice(0, 40);
  const message = String(body.message || "").trim().slice(0, 280);
  if (!name || !message) {
    return json({ error: "name and message are required" }, 400);
  }

  const info = await env.DB.prepare(
    "INSERT INTO messages (name, message) VALUES (?, ?)"
  ).bind(name, message).run();

  return json(
    { ok: true, id: info.meta?.last_row_id ?? null },
    201
  );
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}
