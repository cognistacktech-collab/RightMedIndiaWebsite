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
  return new Uint8Array([...binary].map(function (character) { return character.charCodeAt(0); }));
}

export async function createSession(secret, login) {
  const payload = btoa(JSON.stringify({ login: login, exp: Date.now() + 8 * 60 * 60 * 1000 })).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  return payload + "." + await hmac(secret, payload);
}

export async function readSession(secret, cookieHeader) {
  if (!cookieHeader) return null;
  const match = cookieHeader.split(";").map(function (item) { return item.trim(); }).find(function (item) { return item.startsWith("rightmed_session="); });
  if (!match) return null;
  const parts = decodeURIComponent(match.slice("rightmed_session=".length)).split(".");
  if (parts.length !== 2) return null;
  if (await hmac(secret, parts[0]) !== parts[1]) return null;
  const payload = JSON.parse(new TextDecoder().decode(base64UrlDecode(parts[0])));
  return payload.exp > Date.now() ? payload : null;
}

export function cookieFor(name, value, options) {
  return name + "=" + encodeURIComponent(value) + "; " + options + "; Path=/; HttpOnly; Secure; SameSite=Lax";
}
