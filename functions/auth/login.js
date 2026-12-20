import { cookieFor } from "../_shared/session.js";

export async function onRequest(context) {
  const env = context.env;
  if (!env.GITHUB_CLIENT_ID || !env.SESSION_SECRET) return new Response("GitHub OAuth is not configured.", { status: 503 });
  const state = [...crypto.getRandomValues(new Uint8Array(24))].map(function (b) { return b.toString(16).padStart(2, "0"); }).join("");
  const callback = new URL("/auth/callback", context.request.url).toString();
  const authorize = new URL("https://github.com/login/oauth/authorize");
  authorize.searchParams.set("client_id", env.GITHUB_CLIENT_ID);
  authorize.searchParams.set("redirect_uri", callback);
  authorize.searchParams.set("scope", "read:user");
  authorize.searchParams.set("state", state);
  const response = new Response(null, { status: 302, headers: { location: authorize.toString(), "set-cookie": cookieFor("oauth_state", state, "Max-Age=600") } });
  return response;
}
