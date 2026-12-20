import { cookieFor } from "../_shared/session.js";

export async function onRequest(context) {
  const response = new Response(null, { status: 302, headers: { location: new URL("/admin/", context.request.url).toString() } });
  response.headers.append("set-cookie", cookieFor("rightmed_session", "", "Max-Age=0"));
  return response;
}
