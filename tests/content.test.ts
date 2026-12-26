import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { findProject, projects } from "../src/content/projects";
import en from "../src/i18n/messages/namespaces/common/en.json";
import es from "../src/i18n/messages/namespaces/common/es.json";
import { isLocale } from "../src/i18n/utils/locale";
import { asset, toBrowserPath, toRoute } from "../src/utils/paths";

describe("projects", () => {
  it("shows Casa 3D first", () => {
    expect(projects[0]!.slug).toBe("casa-3d");
  });

  it("does not repeat slugs", () => {
    expect(new Set(projects.map(({ slug }) => slug)).size).toBe(projects.length);
  });

  it.each(projects)("$slug has text in both languages and its image exists", (project) => {
    for (const locale of ["es", "en"] as const) {
      expect(project.summary[locale]).not.toBe("");
      expect(project.description[locale].length).toBeGreaterThan(0);
    }
    if (project.featured) expect(project.image).toBeDefined();
    if (project.image) expect(existsSync(`public/${project.image.replace("/portfolio/", "")}`)).toBe(true);
  });

  it("returns null for an unknown project", () => {
    expect(findProject("fake")).toBeNull();
  });
});

describe("translations", () => {
  it("has the same keys in both languages", () => {
    expect(Object.keys(en).sort()).toEqual(Object.keys(es).sort());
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
