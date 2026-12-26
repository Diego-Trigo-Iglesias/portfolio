import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { projects } from "../content/projects.js";
import { layoutWord } from "../src/letters.js";
import { escape, pages } from "../src/pages.js";

const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const es = read("../content/es.json");
const en = read("../content/en.json");
const files = pages();

test("both languages have the same texts, none empty", () => {
  // "a.0.b" for every text, so that a missing or empty one shows up in the diff.
  const paths = (value, path = "") =>
    typeof value === "object" && value !== null
      ? Object.entries(value).flatMap(([key, child]) => paths(child, `${path}.${key}`))
      : [value === "" ? `${path} (empty)` : path];
  assert.deepEqual(paths(en).sort(), paths(es).sort());
  assert.deepEqual(
    paths(es).filter((path) => path.endsWith("(empty)")),
    [],
  );
});

test("every project has its texts, and no slug is repeated", () => {
  const slugs = projects.map(({ slug }) => slug);
  assert.equal(new Set(slugs).size, slugs.length);
  assert.deepEqual(Object.keys(es.projects).sort(), slugs.toSorted());
});

for (const [name, html] of Object.entries(files)) {
  test(`${name}: links work and nothing comes from another site`, () => {
    assert.doesNotMatch(html, /undefined|\[object/);
    assert.equal(html.match(/<h1/g).length, 1);
    for (const [, target] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
      const [path, anchor] = target.replace("/portfolio/", "").split("#");
      const page = files[`${path}index.html`];
      // school.js is the bundle of src/school.js.
      const file = path === "school.js" ? "../src/school.js" : `../public/${path}`;
      assert.ok(page || existsSync(new URL(file, import.meta.url)), `${target} does not exist`);
      if (anchor) assert.ok(page.includes(`id="${anchor}"`), `${target} has no such section`);
    }
    // Links to other sites are fine; loading files from them is not.
    assert.doesNotMatch(html, /src="(https?:)?\/\/|@import|url\(/);
    assert.doesNotMatch(html, /<link rel="(?!canonical|alternate)[^>]*href="https?:/);
  });
}

test("Three.js is the only library that visitors download", () => {
  assert.deepEqual(Object.keys(read("../package.json").dependencies), ["three"]);
});

test("texts are escaped", () => {
  assert.equal(escape('<b a="1">R&D</b>'), "&lt;b a=&quot;1&quot;&gt;R&amp;D&lt;/b&gt;");
});

test("letters: accents add no width, and a missing letter stops the build", () => {
  assert.equal(layoutWord("más").width, layoutWord("mas").width);
  assert.equal(layoutWord("más").letters.length, 4);
  assert.throws(() => layoutWord("ñ"), /not drawn/);
});
