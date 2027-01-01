// Shows dist/ on this computer the way GitHub Pages does.
import { existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, resolve, sep } from "node:path";

const ROOT = resolve("dist");
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
};

const inside = (file) => file === ROOT || file.startsWith(ROOT + sep);

createServer((request, response) => {
  const { pathname } = new URL(request.url, "http://localhost");
  let file = null;
  try {
    const relative = decodeURIComponent(pathname).replace(/^\/portfolio/, "");
    const candidate = resolve(ROOT, `.${relative}`);
    if (inside(candidate)) file = candidate;
  } catch {
    // A malformed address is answered with the 404 page, like an unknown one.
  }
  if (file && existsSync(file) && statSync(file).isDirectory()) file = resolve(file, "index.html");
  const found = !!file && existsSync(file) && statSync(file).isFile();
  if (!found) file = resolve(ROOT, "404.html");
  response.writeHead(found ? 200 : 404, { "Content-Type": TYPES[extname(file)] ?? "application/octet-stream" });
  response.end(request.method === "HEAD" ? undefined : readFileSync(file));
}).listen(3000, "127.0.0.1", () => console.log("http://localhost:3000/portfolio/"));
