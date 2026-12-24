import test from "node:test";
import assert from "node:assert/strict";
import { bookOne } from "../app/proofs/book-one.mjs";
import { describeEntry } from "../app/proofs/explorer.mjs";

/** Verify that every note describes a known node and links back only to direct users. */
function verifyEntries() {
  for (const node of bookOne.ordered) {
    const entry = describeEntry(node.id);
    assert.equal(entry.node, node);
    assert.ok(entry.note.length > 30);
    for (const other of bookOne.ordered) {
      assert.equal(entry.citedBy.includes(other.id), other.requires.includes(node.id));
    }
  }
  assert.deepEqual(describeEntry("I.1").citedBy, ["I.2"]);
  assert.throws(describeEntry.bind(null, "I.0"), RangeError);
}
test("every map entry distinguishes direct citations from indirect uses", verifyEntries);
