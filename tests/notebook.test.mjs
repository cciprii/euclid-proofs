import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { mount } from "../app/ui/notebook.mjs";

/** Record a child in insertion order for the navigation tests. */
function append(child) {
  this.children.push(child);
}

/** Store an attribute or class flag on the test object for later inspection. */
function setValue(key, value) {
  this[key] = value;
}

/** Make a minimal control with the DOM operations used by the notebook. */
function createElement() {
  return { children: [], append, setAttribute: setValue, classList: { toggle: setValue } };
}

/** Mount the real application against controls identified by the page's actual IDs. */
function notebook() {
  const html = readFileSync(new URL("../app/index.html", import.meta.url), "utf8");
  const elements = {};
  for (const [, id] of html.matchAll(/\bid="([^"]+)"/g)) {
    elements[id] = createElement();
  }

  /** Retrieve a fixture control, leaving missing page IDs undefined. */
  function getElementById(id) {
    return elements[id];
  }

  mount({ getElementById, createElement });
  return elements;
}

/** Walk all six frames, reverse, flip and reset the actual proof model. */
function walkProof() {
  const ui = notebook();
  /** Read the SVG after the most recent interaction. */
  function drawing() {
    return ui.construction.innerHTML;
  }
  assert.equal(ui.progress.max, 6);
  assert.equal(ui.progress.value, 6);
  assert.match(drawing(), /polygon/);
  assert.equal(drawing().match(/class="tick"/g).length, 3);
  ui.next.onclick();
  assert.equal(ui.back.disabled, true);
  assert.equal(ui.flip.disabled, true);
  assert.doesNotMatch(drawing(), /compass|polygon|>C</);
  ui.next.onclick();
  assert.match(drawing(), /teal draw/);
  assert.doesNotMatch(drawing(), /clay/);
  ui.next.onclick();
  assert.match(drawing(), /clay draw/);
  assert.equal(ui.reasons.children[0].classList.active, true);
  ui.next.onclick();
  assert.match(drawing(), />C</);
  assert.doesNotMatch(drawing(), /polygon/);
  assert.equal(ui.flip.disabled, false);
  const before = drawing();
  ui.flip.onclick();
  assert.notEqual(drawing(), before);
  assert.equal(ui.flip["aria-pressed"], "true");
  ui.next.onclick();
  assert.match(drawing(), /polygon/);
  assert.doesNotMatch(drawing(), /tick/);
  ui.next.onclick();
  assert.equal(ui.position.textContent, "Step 6 of 6");
  assert.match(ui.explanation.textContent, /equal/);
  ui.back.onclick();
  assert.equal(ui.progress.value, 5);
  ui.restart.onclick();
  assert.equal(ui.progress.value, 1);
  assert.equal(ui.flip["aria-pressed"], "false");
}
test("walk all six frames, reverse, flip and reset the actual proof model", walkProof);

/** Selecting a foundation navigates to its first use and highlights it. */
function visitFoundations() {
  const ui = notebook();
  assert.equal(ui.reasons.children.length, 5);
  for (const [index, button] of ui.reasons.children.entries()) {
    button.onclick();
    assert.equal(ui.progress.value, [2, 5, 5, 6, 6][index]);
    assert.ok(button.classList.active);
    assert.ok(ui.caption.textContent);
  }
}
test("selecting a foundation navigates to its first use and highlights it", visitFoundations);

/** Check navigation, restoration and reset while a postulate is missing. */
function experimentWithPostulates() {
  const ui = notebook();
  const [p3, p1] = ui.postulates.children;
  assert.equal(ui.postulates.children.length, 2);
  assert.equal(p3.textContent, "Remove P3");
  p3.onclick();
  assert.equal(p3.textContent, "Restore P3");
  assert.equal(p3["aria-pressed"], "true");
  assert.equal(ui.progress.value, 2);
  assert.match(ui.impact.textContent, /steps 2–6/);
  assert.match(ui.caption.textContent, /Blocked/);
  assert.ok(ui.reasons.children[0].classList.removed);
  ui.back.onclick();
  assert.doesNotMatch(ui.caption.textContent, /Blocked/);
  ui.reasons.children[4].onclick();
  assert.equal(ui.progress.value, 6);
  assert.match(ui.explanation.textContent, /Without P3/);
  assert.doesNotMatch(ui.construction.innerHTML, /compass|polygon|>C</);
  assert.ok(ui.flip.disabled);
  ui.next.onclick();
  assert.equal(ui.progress.value, 1);
  assert.equal(p3["aria-pressed"], "true");

  p1.onclick();
  assert.equal(p3["aria-pressed"], "false");
  assert.equal(ui.progress.value, 5);
  assert.match(ui.impact.textContent, /steps 5–6/);
  assert.match(ui.construction.innerHTML, />C</);
  assert.doesNotMatch(ui.construction.innerHTML, /polygon/);
  ui.flip.onclick();
  ui.next.onclick();
  assert.match(ui.explanation.textContent, /Without P1/);
  p1.onclick();
  assert.equal(ui.progress.value, 6);
  assert.equal(ui.flip["aria-pressed"], "true");
  assert.match(ui.construction.innerHTML, /polygon/);
  assert.doesNotMatch(ui.caption.textContent, /Blocked/);
  p3.onclick();
  ui.restart.onclick();
  assert.equal(p3["aria-pressed"], "false");
  assert.equal(ui.progress.value, 1);
}
test("remove, switch and restore postulates while exploring I.1", experimentWithPostulates);

/** Verify that the sidebar renders catalogue IDs, direct prerequisites and indirect uses. */
function checkProofMap() {
  const ui = notebook();
  assert.equal(ui["proof-id"].textContent, "I.1");
  assert.equal(ui["proof-name"].textContent, "Equilateral triangle");
  assert.match(ui["later-proofs"].textContent, /I\.2, I\.3/);
  const ids = [];
  for (const link of ui.reasons.children) ids.push(link.children[0].textContent);
  assert.deepEqual(ids, ["P3", "P1", "D15", "CN1", "D20"]);
  ui.postulates.children[1].onclick();
  assert.match(ui.explanation.textContent, /AB is given/);
  assert.match(ui.construction.innerHTML, /class="base"/);
}
test("the proof map separates the given segment from removable postulates", checkProofMap);
