import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { buildSync } from "esbuild";
import { pages, robots, sitemap } from "./src/pages.js";

rmSync("dist", { recursive: true, force: true });
cpSync("public", "dist", { recursive: true });
for (const [name, html] of Object.entries(pages())) {
  const file = join("dist", name);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}
writeFileSync(join("dist", "sitemap.xml"), sitemap());
writeFileSync(join("dist", "robots.txt"), robots());
buildSync({ entryPoints: ["src/school.js"], outfile: "dist/school.js", bundle: true, minify: true, format: "esm" });
