// Shows dist/ on this computer the way GitHub Pages does.
import { existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join } from "node:path";

const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp" };

createServer((request, response) => {
  const { pathname } = new URL(request.url, "http://localhost");
  let file = join("dist", decodeURIComponent(pathname).replace(/^\/portfolio/, ""));
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  const found = existsSync(file);
  if (!found) file = join("dist", "404.html");
  response.writeHead(found ? 200 : 404, { "Content-Type": TYPES[extname(file)] ?? "text/plain" });
  response.end(readFileSync(file));
}).listen(3000, "127.0.0.1", () => console.log("http://localhost:3000/portfolio/"));
