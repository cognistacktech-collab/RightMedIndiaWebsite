const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const output = path.join(root, "public");

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });

for (const file of fs.readdirSync(root)) {
  const source = path.join(root, file);
  if (!fs.statSync(source).isFile()) continue;
  if (!/\.html$|^robots\.txt$|^sitemap\.xml$/.test(file)) continue;
  fs.copyFileSync(source, path.join(output, file));
}

for (const directory of ["admin", "css", "data", "images", "js"]) {
  fs.cpSync(path.join(root, directory), path.join(output, directory), { recursive: true });
}

console.log("Built static assets in public/");
