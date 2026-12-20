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
  const bytes = Uint8Array.from(binary, function (character) { return character.charCodeAt(0); });
  return new TextDecoder().decode(bytes);
}

export async function onRequest(context) {
  const env = context.env;
  const repo = env.GITHUB_REPOSITORY || "cognistacktech-collab/RightMedIndiaWebsite";
  const branch = env.GITHUB_BRANCH || "main";
  if (!env.GITHUB_TOKEN) return json({ error: "GitHub publishing is not configured." }, 503);

  const headers = { "authorization": "Bearer " + env.GITHUB_TOKEN, "accept": "application/vnd.github+json", "user-agent": "RightMed-India-CMS" };
  const path = "data/vlogs.json";
  const url = "https://api.github.com/repos/" + repo + "/contents/" + path + "?ref=" + encodeURIComponent(branch);
  const getResponse = await fetch(url, { headers });
  if (!getResponse.ok) return json({ error: "Unable to read vlog data from GitHub." }, 502);
  const file = await getResponse.json();
  const current = JSON.parse(fromBase64(file.content));

  if (context.request.method === "GET") return json(current);
  if (context.request.method !== "PUT") return json({ error: "Method not allowed." }, 405);

  const incoming = await context.request.json();
  if (!Array.isArray(incoming)) return json({ error: "Invalid vlog data." }, 400);
  for (const vlog of incoming) {
    if (!vlog.id || !vlog.title || !youtubeId(vlog.url) || !vlog.description || !vlog.category || !vlog.publishDate || !["draft", "published"].includes(vlog.status)) {
      return json({ error: "One or more vlog fields are invalid." }, 400);
    }
  }
  const content = JSON.stringify(incoming, null, 2) + "\n";
  const update = await fetch("https://api.github.com/repos/" + repo + "/contents/" + path, {
    method: "PUT",
    headers: Object.assign({}, headers, { "content-type": "application/json" }),
    body: JSON.stringify({ message: "Update vlog content", content: toBase64(content), sha: file.sha, branch: branch })
  });
  if (!update.ok) return json({ error: "GitHub could not publish the vlog changes." }, 502);
  return json(incoming);
}

function json(value, status) {
  return new Response(JSON.stringify(value), { status: status || 200, headers: { "content-type": "application/json" } });
}
