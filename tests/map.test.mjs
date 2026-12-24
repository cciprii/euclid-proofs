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
    assert.equal(ui.player.hidden, node.id !== "I.1");
    assert.equal(ui.reference.hidden, node.id === "I.1");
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
  assert.match(ui.connections.children[2].textContent, /^I\.1 /);
  ui.connections.children[2].onclick();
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
