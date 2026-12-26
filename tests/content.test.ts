import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { findProject, projects } from "../src/content/projects";
import en from "../src/i18n/messages/en.json";
import es from "../src/i18n/messages/es.json";
import { isLocale } from "../src/i18n/utils/locale";
import { asset, toBrowserPath, toRoute } from "../src/utils/paths";

describe("projects", () => {
  it("shows Casa 3D first", () => {
    expect(projects[0]!.slug).toBe("casa-3d");
  });

  it("does not repeat slugs", () => {
    expect(new Set(projects.map(({ slug }) => slug)).size).toBe(projects.length);
  });

  it.each(projects)("$slug has its image", (project) => {
    if (project.featured) expect(project.image).toBeDefined();
    if (project.image) expect(existsSync(`public/${project.image.replace("/portfolio/", "")}`)).toBe(true);
  });

  it("returns null for an unknown project", () => {
    expect(findProject("fake")).toBeNull();
  });
});

describe("translations", () => {
  // "a.0.b" for every text, so that a missing or empty one shows up in the diff.
  const paths = (value: unknown, path = ""): string[] =>
    typeof value === "object" && value !== null
      ? Object.entries(value).flatMap(([key, child]) => paths(child, `${path}.${key}`))
      : [value === "" ? `${path} (empty)` : path];

  it("has the same texts in both languages, none empty", () => {
    expect(paths(en).sort()).toEqual(paths(es).sort());
    expect(paths(es).filter((path) => path.endsWith("(empty)"))).toEqual([]);
  });

  it("has texts for exactly the projects shown", () => {
    expect(Object.keys(es.projects).sort()).toEqual(projects.map(({ slug }) => slug).sort());
  });

  it("only accepts supported locales", () => {
    expect(isLocale("es")).toBe(true);
    for (const value of ["fr", "toString", "", null]) expect(isLocale(value)).toBe(false);
  });
});

describe("paths", () => {
  it("adds and removes the deployment base", () => {
    expect(asset("models/room.glb")).toBe("/portfolio/models/room.glb");
    expect(toBrowserPath("/project/casa-3d")).toBe("/portfolio/project/casa-3d");
    expect(toRoute("/portfolio/project/casa-3d/")).toBe("/project/casa-3d");
    expect(toRoute("/portfolio/")).toBe("/");
    expect(toRoute("/portfolio")).toBe("/");
  });
});
