import { createSession, cookieFor } from "../_shared/session.js";

function cookieValue(header, name) {
  if (!header) return null;
  const item = header.split(";").map(function (entry) { return entry.trim(); }).find(function (entry) { return entry.startsWith(name + "="); });
  return item ? decodeURIComponent(item.slice(name.length + 1)) : null;
}

export async function onRequest(context) {
  const env = context.env;
  const url = new URL(context.request.url);
  const state = url.searchParams.get("state");
  const expectedState = cookieValue(context.request.headers.get("cookie"), "oauth_state");
  if (!state || !expectedState || state !== expectedState) return new Response("Invalid OAuth state.", { status: 400 });
  if (url.searchParams.has("error")) return new Response("GitHub authorization was not granted.", { status: 403 });
  if (!env.GITHUB_CLIENT_ID || !env.GITHUB_CLIENT_SECRET || !env.SESSION_SECRET) return new Response("GitHub OAuth is not configured.", { status: 503 });

  const tokenResponse = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: { "accept": "application/json", "content-type": "application/json" },
    body: JSON.stringify({ client_id: env.GITHUB_CLIENT_ID, client_secret: env.GITHUB_CLIENT_SECRET, code: url.searchParams.get("code"), redirect_uri: new URL("/auth/callback", context.request.url).toString() })
  });
  const tokenData = await tokenResponse.json();
  if (!tokenData.access_token) return new Response("GitHub authentication failed.", { status: 401 });

  const userResponse = await fetch("https://api.github.com/user", { headers: { "authorization": "Bearer " + tokenData.access_token, "user-agent": "RightMed-India-CMS", "accept": "application/vnd.github+json" } });
  const user = await userResponse.json();
  const allowed = (env.GITHUB_ADMIN_USERS || "").split(",").map(function (login) { return login.trim().toLowerCase(); }).filter(Boolean);
  if (!user.login || !allowed.includes(user.login.toLowerCase())) return new Response("This GitHub account is not authorized.", { status: 403 });

  const session = await createSession(env.SESSION_SECRET, user.login);
  const response = new Response(null, { status: 302, headers: { location: new URL("/admin/", context.request.url).toString() } });
  response.headers.append("set-cookie", cookieFor("rightmed_session", session, "Max-Age=" + (8 * 60 * 60)));
  response.headers.append("set-cookie", cookieFor("oauth_state", "", "Max-Age=0"));
  return response;
}
