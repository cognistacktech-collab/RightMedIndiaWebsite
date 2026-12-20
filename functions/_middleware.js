import { readSession } from "./_shared/session.js";

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (!url.pathname.startsWith("/api/")) return context.next();
  if (!context.env.SESSION_SECRET) {
    return new Response(JSON.stringify({ error: "Server configuration is incomplete." }), { status: 503, headers: { "content-type": "application/json" } });
  }
  const session = await readSession(context.env.SESSION_SECRET, context.request.headers.get("cookie"));
  if (!session) return new Response(JSON.stringify({ error: "Authentication required." }), { status: 401, headers: { "content-type": "application/json" } });
  return context.next();
}
