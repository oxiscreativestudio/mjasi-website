const fs = require("fs");
const path = require("path");

const publicDir = path.join(__dirname, "..", "app/(public)");

function getFiles(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...getFiles(fullPath));
    } else {
      files.push(fullPath);
    }
  }
  return files;
}

const files = getFiles(publicDir);

function normalizeRoute(file) {
  let route = "/" + path.relative(publicDir, file).replace(/\\/g, "/");
  route = route.replace(/\/page\.tsx$/, "");
  route = route.replace(/\/\[[^/]+\]$/, "");
  route = route.replace(/\/index$/, "");
  return route || "/";
}

const urls = [...new Set(
  files
    .filter(file => path.basename(file) === "page.tsx")
    .map(normalizeRoute)
    .filter(url => url !== "/not-found" && url !== "/layout")
)].sort();

console.log("Public URLs:");
urls.forEach(url => console.log(url));
