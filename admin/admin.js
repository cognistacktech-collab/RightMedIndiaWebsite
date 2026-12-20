const loginPanel = document.getElementById("loginPanel");
const dashboard = document.getElementById("dashboard");
const list = document.getElementById("manageList");
const editor = document.getElementById("vlogEditor");
const form = document.getElementById("vlogForm");
let vlogs = [];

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

function escapeHtml(value) {
  return String(value || "").replace(/[&<>"']/g, function (character) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]; });
}

async function load() {
  const response = await fetch("/api/vlogs", { cache: "no-store" });
  if (response.status === 401) {
    loginPanel.hidden = false;
    dashboard.hidden = true;
    return;
  }
  if (!response.ok) {
    loginPanel.innerHTML = "<h2>Unable to open dashboard</h2><p>Publishing configuration may be incomplete.</p>";
    return;
  }
  vlogs = await response.json();
  loginPanel.hidden = true;
  dashboard.hidden = false;
  render();
}

const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    const loginError = document.getElementById("loginError");
    loginError.textContent = "";
    const response = await fetch("/auth/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        username: document.getElementById("loginUsername").value,
        password: document.getElementById("loginPassword").value
      })
    });
    if (!response.ok) {
      const data = await response.json().catch(function () { return {}; });
      loginError.textContent = data.error || "Unable to sign in.";
      return;
    }
    document.getElementById("loginPassword").value = "";
    await load();
  });
}

function render() {
  document.getElementById("publishedCount").textContent = vlogs.filter(function (v) { return v.status === "published"; }).length;
  document.getElementById("draftCount").textContent = vlogs.filter(function (v) { return v.status === "draft"; }).length;
  list.innerHTML = vlogs.map(function (vlog) {
    return '<article class="manage-item"><div><strong>' + escapeHtml(vlog.title) + '</strong><p>' + escapeHtml(vlog.category) + ' · ' + escapeHtml(vlog.publishDate) + ' · ' + escapeHtml(vlog.status) + '</p></div><div class="item-actions"><button class="button secondary" type="button" data-action="edit" data-id="' + escapeHtml(vlog.id) + '">Edit</button><button class="button secondary" type="button" data-action="toggle" data-id="' + escapeHtml(vlog.id) + '">' + (vlog.status === "published" ? "Unpublish" : "Publish") + '</button><button class="button secondary" type="button" data-action="delete" data-id="' + escapeHtml(vlog.id) + '">Delete</button></div></article>';
  }).join("") || '<p class="manage-item">No vlogs yet.</p>';
}

function openEditor(vlog) {
  form.reset();
  document.getElementById("editorTitle").textContent = vlog ? "Edit Vlog" : "Add Vlog";
  document.getElementById("vlogId").value = vlog ? vlog.id : "";
  document.getElementById("title").value = vlog ? vlog.title : "";
  document.getElementById("url").value = vlog ? vlog.url : "";
  document.getElementById("description").value = vlog ? vlog.description : "";
  document.getElementById("category").value = vlog ? vlog.category : "";
  document.getElementById("thumbnailUrl").value = vlog ? vlog.thumbnailUrl || "" : "";
  document.getElementById("publishDate").value = vlog ? vlog.publishDate : new Date().toISOString().slice(0, 10);
  document.getElementById("status").value = vlog ? vlog.status : "draft";
  document.getElementById("formError").textContent = "";
  editor.showModal();
}

document.getElementById("newVlog").addEventListener("click", function () { openEditor(null); });
document.getElementById("cancelEditor").addEventListener("click", function () { editor.close(); });

form.addEventListener("submit", async function (event) {
  event.preventDefault();
  const url = document.getElementById("url").value.trim();
  if (!youtubeId(url)) {
    document.getElementById("formError").textContent = "Enter a valid YouTube video or Shorts URL.";
    return;
  }
  const id = document.getElementById("vlogId").value;
  const vlog = {
    id: id || (crypto.randomUUID ? crypto.randomUUID() : String(Date.now())),
    title: document.getElementById("title").value.trim(),
    url: url,
    description: document.getElementById("description").value.trim(),
    category: document.getElementById("category").value.trim(),
    thumbnailUrl: document.getElementById("thumbnailUrl").value.trim(),
    publishDate: document.getElementById("publishDate").value,
    status: document.getElementById("status").value
  };
  vlogs = id ? vlogs.map(function (item) { return item.id === id ? vlog : item; }) : vlogs.concat(vlog);
  await save();
  editor.close();
});

async function save() {
  const response = await fetch("/api/vlogs", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify(vlogs) });
  if (!response.ok) {
    const data = await response.json().catch(function () { return {}; });
    document.getElementById("formError").textContent = data.error || "Unable to save.";
    return;
  }
  vlogs = await response.json();
  render();
}

list.addEventListener("click", async function (event) {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const vlog = vlogs.find(function (item) { return item.id === button.dataset.id; });
  if (!vlog) return;
  if (button.dataset.action === "edit") openEditor(vlog);
  if (button.dataset.action === "toggle") {
    vlog.status = vlog.status === "published" ? "draft" : "published";
    await save();
  }
  if (button.dataset.action === "delete" && confirm("Delete this vlog?")) {
    vlogs = vlogs.filter(function (item) { return item.id !== vlog.id; });
    await save();
  }
});

load();
