import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { allProjects } from "../src/data/portfolio";
import { projectPreviews } from "../src/data/project-previews";
import { projectSearch } from "../src/lib/project-search";

test("SAKA can be found by analytical skill, crop and project name", () => {
  for (const query of ["SAKA", "data analytics SQL", "palay forecasting", "corn Python"]) {
    assert.ok(allProjects.filter(projectSearch(query)).some(project => project.slug === "saka"), query);
  }
});

test("varied spellings, the full project name and stack lead to RMAIS", () => {
  for (const query of ["M'lang palay", "M’LANG rice", "mlang Laravel", "Rice Market Analysis and Intelligence System", "RMAIS SQLite"]) {
    assert.ok(allProjects.filter(projectSearch(query)).some(project => project.slug === "rmais"), query);
  }
  assert.deepEqual(allProjects.filter(projectSearch("RMAIS nonMatchingThing")), []);
  assert.equal(allProjects.filter(projectSearch("   ")).length, allProjects.length);
});

test("case studies have unique paths and local preview files for sharing", () => {
  assert.equal(new Set(allProjects.map(project => project.slug)).size, allProjects.length);
  for (const project of allProjects) {
    const preview = projectPreviews[project.slug];
    assert.ok(preview.alt.trim(), project.slug);
    assert.ok(existsSync(new URL("../public" + preview.src, import.meta.url)), preview.src);
  }
});
