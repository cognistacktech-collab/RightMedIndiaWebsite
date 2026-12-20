function bytesToBase64Url(bytes) {
  let binary = "";
  bytes.forEach(function (byte) { binary += String.fromCharCode(byte); });
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function hmac(secret, value) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return bytesToBase64Url(new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(value))));
}

function base64UrlDecode(value) {
  value = value.replace(/-/g, "+").replace(/_/g, "/");
  while (value.length % 4) value += "=";
  const binary = atob(value);
  return Uint8Array.from(binary, function (character) { return character.charCodeAt(0); });
}

async function createSession(secret, login) {
  const payload = btoa(JSON.stringify({ login: login, exp: Date.now() + 8 * 60 * 60 * 1000 })).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  return payload + "." + await hmac(secret, payload);
}

async function readSession(secret, cookieHeader) {
  if (!cookieHeader) return null;
  const item = cookieHeader.split(";").map(function (entry) { return entry.trim(); }).find(function (entry) { return entry.startsWith("rightmed_session="); });
  if (!item) return null;
  const parts = decodeURIComponent(item.slice("rightmed_session=".length)).split(".");
  if (parts.length !== 2 || await hmac(secret, parts[0]) !== parts[1]) return null;
  const payload = JSON.parse(new TextDecoder().decode(base64UrlDecode(parts[0])));
  return payload.exp > Date.now() ? payload : null;
}

function cookieFor(name, value, options) {
  return name + "=" + encodeURIComponent(value) + "; " + options + "; Path=/; HttpOnly; Secure; SameSite=Lax";
}

function cookieValue(header, name) {
  if (!header) return null;
  const item = header.split(";").map(function (entry) { return entry.trim(); }).find(function (entry) { return entry.startsWith(name + "="); });
  return item ? decodeURIComponent(item.slice(name.length + 1)) : null;
}

function json(value, status) {
  return new Response(JSON.stringify(value), { status: status || 200, headers: { "content-type": "application/json" } });
}

function youtubeId(value) {
  try {
    const url = new URL(value);
    const host = url.hostname.replace(/^www\./, "");
    if (host === "youtu.be") return url.pathname.slice(1).split("/")[0] || null;
    if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
      if (url.pathname === "/watch") return url.searchParams.get("v");
      const parts = url.pathname.split("/").filter(Boolean);
      if (["shorts", "embed", "live"].includes(parts[0])) return parts[1] || null;
    }
  } catch (_) {}
  return null;
}

function toBase64(value) {
  const bytes = new TextEncoder().encode(value);
  let binary = "";
  bytes.forEach(function (byte) { binary += String.fromCharCode(byte); });
  return btoa(binary);
}

function fromBase64(value) {
  const binary = atob(value.replace(/\n/g, ""));
  return new TextDecoder().decode(Uint8Array.from(binary, function (character) { return character.charCodeAt(0); }));
}

async function handleLogin(request, env) {
  if (!env.GITHUB_CLIENT_ID || !env.SESSION_SECRET) return new Response("GitHub OAuth is not configured.", { status: 503 });
  const state = [...crypto.getRandomValues(new Uint8Array(24))].map(function (byte) { return byte.toString(16).padStart(2, "0"); }).join("");
  const authorize = new URL("https://github.com/login/oauth/authorize");
  authorize.searchParams.set("client_id", env.GITHUB_CLIENT_ID);
  authorize.searchParams.set("redirect_uri", new URL("/auth/callback", request.url).toString());
  authorize.searchParams.set("scope", "read:user");
  authorize.searchParams.set("state", state);
  return new Response(null, { status: 302, headers: { location: authorize.toString(), "set-cookie": cookieFor("oauth_state", state, "Max-Age=600") } });
}

async function handleCallback(request, env) {
  const url = new URL(request.url);
  const state = url.searchParams.get("state");
  const expectedState = cookieValue(request.headers.get("cookie"), "oauth_state");
  if (!state || !expectedState || state !== expectedState) return new Response("Invalid OAuth state.", { status: 400 });
  if (url.searchParams.has("error")) return new Response("GitHub authorization was not granted.", { status: 403 });
  if (!env.GITHUB_CLIENT_ID || !env.GITHUB_CLIENT_SECRET || !env.SESSION_SECRET) return new Response("GitHub OAuth is not configured.", { status: 503 });

  const tokenResponse = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: { accept: "application/json", "content-type": "application/json" },
    body: JSON.stringify({ client_id: env.GITHUB_CLIENT_ID, client_secret: env.GITHUB_CLIENT_SECRET, code: url.searchParams.get("code"), redirect_uri: new URL("/auth/callback", request.url).toString() })
  });
  const tokenData = await tokenResponse.json();
  if (!tokenData.access_token) return new Response("GitHub authentication failed.", { status: 401 });

  const userResponse = await fetch("https://api.github.com/user", { headers: { authorization: "Bearer " + tokenData.access_token, "user-agent": "RightMed-India-CMS", accept: "application/vnd.github+json" } });
  const user = await userResponse.json();
  const allowed = (env.GITHUB_ADMIN_USERS || "").split(",").map(function (login) { return login.trim().toLowerCase(); }).filter(Boolean);
  if (!user.login || !allowed.includes(user.login.toLowerCase())) return new Response("This GitHub account is not authorized.", { status: 403 });

  const session = await createSession(env.SESSION_SECRET, user.login);
  const response = new Response(null, { status: 302, headers: { location: new URL("/admin/", request.url).toString() } });
  response.headers.append("set-cookie", cookieFor("rightmed_session", session, "Max-Age=" + (8 * 60 * 60)));
  response.headers.append("set-cookie", cookieFor("oauth_state", "", "Max-Age=0"));
  return response;
}

async function handleLogout(request) {
  const response = new Response(null, { status: 302, headers: { location: new URL("/admin/", request.url).toString() } });
  response.headers.append("set-cookie", cookieFor("rightmed_session", "", "Max-Age=0"));
  return response;
}

async function handleVlogs(request, env) {
  if (!env.SESSION_SECRET) return json({ error: "Server configuration is incomplete." }, 503);
  if (!await readSession(env.SESSION_SECRET, request.headers.get("cookie"))) return json({ error: "Authentication required." }, 401);

  const repo = env.GITHUB_REPOSITORY || "cognistacktech-collab/RightMedIndiaWebsite";
  const branch = env.GITHUB_BRANCH || "main";
  if (!env.GITHUB_TOKEN) return json({ error: "GitHub publishing is not configured." }, 503);

  const headers = { authorization: "Bearer " + env.GITHUB_TOKEN, accept: "application/vnd.github+json", "user-agent": "RightMed-India-CMS" };
  const path = "data/vlogs.json";
  const getResponse = await fetch("https://api.github.com/repos/" + repo + "/contents/" + path + "?ref=" + encodeURIComponent(branch), { headers });
  if (!getResponse.ok) return json({ error: "Unable to read vlog data from GitHub." }, 502);
  const file = await getResponse.json();
  const current = JSON.parse(fromBase64(file.content));

  if (request.method === "GET") return json(current);
  if (request.method !== "PUT") return json({ error: "Method not allowed." }, 405);

  const incoming = await request.json();
  if (!Array.isArray(incoming)) return json({ error: "Invalid vlog data." }, 400);
  for (const vlog of incoming) {
    if (!vlog.id || !vlog.title || !youtubeId(vlog.url) || !vlog.description || !vlog.category || !vlog.publishDate || !["draft", "published"].includes(vlog.status)) {
      return json({ error: "One or more vlog fields are invalid." }, 400);
    }
  }
  const update = await fetch("https://api.github.com/repos/" + repo + "/contents/" + path, {
    method: "PUT",
    headers: Object.assign({}, headers, { "content-type": "application/json" }),
    body: JSON.stringify({ message: "Update vlog content", content: toBase64(JSON.stringify(incoming, null, 2) + "\n"), sha: file.sha, branch: branch })
  });
  if (!update.ok) return json({ error: "GitHub could not publish the vlog changes." }, 502);
  return json(incoming);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/auth/login") return handleLogin(request, env);
    if (url.pathname === "/auth/callback") return handleCallback(request, env);
    if (url.pathname === "/auth/logout") return handleLogout(request);
    if (url.pathname === "/api/vlogs") return handleVlogs(request, env);
    return env.ASSETS.fetch(request);
  }
};
