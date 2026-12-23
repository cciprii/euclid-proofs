import test from "node:test";
import assert from "node:assert/strict";
import { bookOne } from "../app/proofs/book-one.mjs";

/** Check each category and the direct citations of the first three propositions. */
function checkCitations() {
  assert.equal(bookOne.get("P1").kind, "postulate");
  assert.equal(bookOne.get("D15").kind, "definition");
  assert.equal(bookOne.get("CN1").kind, "common notion");
  assert.equal(bookOne.get("I.1").kind, "proposition");
  assert.deepEqual(bookOne.get("I.1").requires, ["P3", "P1", "D15", "CN1", "D20"]);
  assert.deepEqual(bookOne.get("I.2").requires, ["P1", "I.1", "P2", "P3", "D15", "CN3", "CN1"]);
  assert.deepEqual(bookOne.get("I.3").requires, ["I.2", "P3", "D15", "CN1"]);
}
test("Book I records only direct citations on each proposition", checkCitations);

/** Follow indirect uses without counting the same proof more than once. */
function checkDependents() {
  assert.deepEqual(bookOne.dependents("P1"), ["I.1", "I.2", "I.3"]);
  assert.deepEqual(bookOne.dependents("P2"), ["I.2", "I.3"]);
  assert.deepEqual(bookOne.dependents("P3"), ["I.1", "I.2", "I.3"]);
  assert.deepEqual(bookOne.dependents("I.1"), ["I.2", "I.3"]);
  assert.deepEqual(bookOne.dependents("I.3"), []);
}
test("I.3 needs I.1 indirectly through I.2", checkDependents);
