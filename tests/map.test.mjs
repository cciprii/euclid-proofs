import test from "node:test";
import assert from "node:assert/strict";
import { notebook } from "./fixture.mjs";
import { bookOne } from "../app/proofs/book-one.mjs";

/** Index the fixture's map buttons by their visible catalogue IDs. */
function nodeButtons(ui) {
  const buttons = new Map();
  for (const button of ui["map-world"].children) buttons.set(button.children[0].textContent, button);
  return buttons;
}

/** Check one button per entry and one correctly highlighted arrow per direct citation. */
function checkMap() {
  const ui = notebook();
  const buttons = nodeButtons(ui);
  assert.equal(buttons.size, bookOne.ordered.length);
  assert.equal(ui.edges.children.length, 16);
  for (const node of bookOne.ordered) {
    const button = buttons.get(node.id);
    button.onclick();
    assert.equal(button["aria-pressed"], "true");
    assert.equal(ui.category.textContent, node.kind + " " + node.id);
    const animated = ["I.1", "I.2"].includes(node.id);
    assert.equal(ui.player.hidden, !animated);
    assert.equal(ui.reference.hidden, animated);
    let i = 0;
    for (const source of bookOne.ordered) {
      for (const target of source.requires) {
        const path = ui.edges.children[i++];
        assert.match(path.d, /^M[\d.]+ [\d.]+ [CV]/);
        assert.equal(path.classList.active, node.id === source.id || node.id === target);
        assert.equal(path["marker-end"], path.classList.active ? "url(#strong-tip)" : "url(#tip)");
      }
    }
  }
}
test("all ten buttons select their own entry and highlight the matching arrows", checkMap);

/** Follow I.3 to I.2 and I.1, then visit a foundation without losing playback state. */
function followChain() {
  const ui = notebook();
  const buttons = nodeButtons(ui);
  ui.back.onclick();
  ui.flip.onclick();
  const previous = ui.construction.innerHTML;
  buttons.get("I.3").onclick();
  assert.match(ui.availability.textContent, /Reference only/);
  assert.equal(ui.connections.children[0].textContent, "Requires");
  ui.connections.children[1].onclick();
  assert.ok(ui.heading.focused);
  assert.match(ui.heading.textContent, /Copy a segment/);
  assert.equal(ui.related.textContent, "Review I.1");
  ui.related.onclick();
  assert.equal(ui.player.hidden, false);
  assert.equal(ui.progress.value, 5);
  assert.equal(ui.construction.innerHTML, previous);
  buttons.get("P2").onclick();
  assert.match(ui.note.textContent, /Continue/);
  assert.equal(ui.connections.children[0].textContent, "Used directly by");
  assert.equal(ui.connections.children.length, 2);
  ui.resume.onclick();
  assert.equal(ui.reference.hidden, true);
  assert.equal(ui.flip["aria-pressed"], "true");
}
test("reference links and Return preserve the triangle step and crossing", followChain);

/** Verify blocked labels and removal styling across navigation and restoration. */
function showEffects() {
  const ui = notebook();
  const buttons = nodeButtons(ui);
  for (const toggle of ui.postulates.children) {
    toggle.onclick();
    const id = toggle.textContent.split(" ")[1];
    assert.equal(buttons.get(id)["data-state"], "Removed");
    assert.equal(buttons.get("P2")["data-state"], "");
    buttons.get("I.3").onclick();
    for (const proof of ["I.1", "I.2", "I.3"]) {
      assert.equal(buttons.get(proof)["data-state"], "Blocked");
      assert.match(buttons.get(proof)["aria-label"], /Blocked/);
    }
    toggle.onclick();
    assert.equal(ui.player.hidden, false);
    for (const button of buttons.values()) assert.equal(button["data-state"], "");
  }
}
test("removing either postulate marks all affected propositions until restored", showEffects);

/** Play all of I.2, compare its two solutions and resume after visiting I.1. */
function playTransfer() {
  const ui = notebook();
  const buttons = nodeButtons(ui);
  buttons.get("I.2").onclick();
  assert.equal(ui.progress.value, 1);
  assert.equal(ui.progress.max, 8);
  assert.match(ui.given.textContent, /Point A and segment BC/);
  assert.match(ui.construction.innerHTML, /original/);
  assert.doesNotMatch(ui.construction.innerHTML, /class="base|>D</);
  ui.next.onclick();
  assert.match(ui.construction.innerHTML, /base draw/);
  ui.next.onclick();
  assert.equal(ui.flip.disabled, false);
  assert.match(ui.construction.innerHTML, />D</);
  assert.ok(ui.reasons.children[1].classList.active);
  ui.next.onclick();
  assert.match(ui.construction.innerHTML, /extension draw/);
  ui.next.onclick();
  assert.match(ui.construction.innerHTML, />G</);
  assert.doesNotMatch(ui.construction.innerHTML, />L</);
  ui.next.onclick();
  assert.match(ui.construction.innerHTML, /clay draw/);
  assert.match(ui.construction.innerHTML, />L</);
  const upper = ui.construction.innerHTML;
  ui.flip.onclick();
  assert.notEqual(ui.construction.innerHTML, upper);
  const lower = ui.construction.innerHTML;
  ui.related.onclick();
  assert.equal(ui.related.textContent, "Return to I.2");
  ui.restart.onclick();
  ui.next.onclick();
  ui.related.onclick();
  assert.equal(ui.progress.value, 6);
  assert.equal(ui.construction.innerHTML, lower);
  buttons.get("D15").onclick();
  assert.equal(ui.resume.textContent, "Return to I.2");
  ui.resume.onclick();
  assert.equal(ui.progress.value, 6);
  ui.next.onclick();
  assert.match(ui.caption.textContent, /Subtract/);
  ui.next.onclick();
  assert.match(ui.explanation.textContent, /AL = BC/);
  assert.equal(ui.construction.innerHTML.match(/class="tick"/g).length, 2);
  assert.doesNotMatch(ui.construction.innerHTML, /NaN|Infinity/);
  ui.next.onclick();
  assert.equal(ui.progress.value, 1);
  buttons.get("I.1").onclick();
  assert.equal(ui.progress.value, 2);
}
test("I.2 animation and I.1 review retain independent playback positions", playTransfer);

/** Keep the global experiment consistent when changing proofs or visiting a reference. */
function transferExperiment() {
  const ui = notebook();
  const buttons = nodeButtons(ui);
  ui.related.onclick();
  const [p1, p2, p3] = ui.postulates.children;
  p1.onclick();
  assert.equal(ui.progress.value, 2);
  assert.doesNotMatch(ui.construction.innerHTML, /class="base/);
  p3.onclick();
  assert.equal(ui.progress.value, 3);
  assert.match(ui.caption.textContent, /Blocked/);
  assert.doesNotMatch(ui.construction.innerHTML, />D</);
  ui.reasons.children[3].onclick();
  assert.equal(ui.progress.value, 5);
  assert.doesNotMatch(ui.construction.innerHTML, />G</);
  p2.onclick();
  assert.equal(ui.progress.value, 4);
  assert.match(ui.construction.innerHTML, />D</);
  assert.doesNotMatch(ui.construction.innerHTML, /extension/);
  ui.related.onclick();
  assert.equal(buttons.get("I.1")["data-state"], "");
  assert.equal(buttons.get("I.2")["data-state"], "Blocked");
  assert.equal(buttons.get("I.3")["data-state"], "Blocked");
  assert.match(ui.impact.textContent, /I.1 does not use it/);
  assert.match(ui.construction.innerHTML, /complete/);
  ui.related.onclick();
  assert.equal(ui.postulates.children[1].textContent, "Restore P2");
  ui.postulates.children[1].onclick();
  assert.match(ui.construction.innerHTML, /extension/);
  assert.equal(ui.progress.value, 4);
}
test("P2 leaves I.1 playable and P3 blocks I.2 at the inherited construction", transferExperiment);
