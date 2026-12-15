import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { allProjects, portfolio } from "../src/data/portfolio";
import { buildReviewer, lectures } from "../src/lib/lecture-review";
import { projectSearch } from "../src/lib/project-search";
import { answers, change, corn, resultText } from "../src/lib/showcase";

test("both flagships remain searchable and use unique project paths", () => {
  const featured = portfolio.projects.filter(project => "spotlight" in project && project.spotlight);
  assert.deepEqual(featured.map(project => project.slug), ["lecturemind", "saka"]);
  assert.equal(new Set(allProjects.map(project => project.slug)).size, allProjects.length);
  for (const project of allProjects) {
    if (project.caseStudy.sourceAvailability === "private") {
      assert.equal(project.repo, null);
      assert.equal("live" in project, false);
      assert.deepEqual(project.caseStudy.sources, []);
    }
  }
  assert.ok(featured[0] && projectSearch("Lecture Mind Kotlin")(featured[0]));
  assert.ok(featured[1] && projectSearch("data analytics SQL")(featured[1]));
});

test("the private internship stays out of the public gallery", () => {
  assert.equal(allProjects.some(project => project.slug === "usm-hospital"), false);
  assert.equal(JSON.stringify(allProjects).includes("USMHospital"), false);
});

test("study cards preserve the original sentence and have one correct answer", () => {
  for (const sample of lectures) {
    const cards = buildReviewer(sample.text);
    assert.equal(cards.length, 4);
    for (const card of cards) {
      assert.equal(new Set(card.options).size, 4);
      assert.ok(card.options.includes(card.answer));
      assert.ok(!card.prompt.includes(card.answer));
      assert.ok(card.source.includes(card.prompt.replace("_____", card.answer)));
      assert.ok(sample.text.includes(card.source));
    }
  }
});

test("unclear sentences are excluded from review", () => {
  assert.deepEqual(buildReviewer("[unclear] is not a reliable sentence."), []);
});

test("the challenge and all outcomes agree with the bundled SAKA snapshot", () => {
  const snapshot = readFileSync("public/saka/index.html", "utf8").replaceAll("<!-- -->", "");
  assert.equal(change, 180734);
  assert.equal(corn.area, -57596);
  assert.equal(corn.yield, 238330);
  assert.match(snapshot, /Corn rose by 180,734 t/);
  assert.match(snapshot, /removed 57,596 tonnes/);
  assert.match(snapshot, /added 238,330 tonnes/);
  for (const hash of ["map", "forecasts", "sources"]) assert.ok(snapshot.includes('href="#' + hash + '"'));
  for (const pick of answers) {
    assert.equal(resultText(pick).startsWith("Correct."), pick === "It rose");
    assert.ok(resultText(pick).includes("180,734"));
  }
});
