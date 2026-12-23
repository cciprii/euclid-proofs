import test from "node:test";
import assert from "node:assert/strict";
import { createGraph } from "../app/proofs/graph.mjs";

/** Make a fresh catalogue record for a dependency test. */
function entry(id, requires = []) {
  return { id, name: "Example " + id, requires };
}

/** Verify that a shared prerequisite occurs once and precedes both of its users. */
function orderSharedProofs() {
  const graph = createGraph([
    entry("I.4", ["I.2", "I.3"]), entry("I.2", ["I.1"]),
    entry("I.3", ["I.1"]), entry("I.1", ["P1"]), entry("P1"), entry("CN3"),
  ]);
  assert.equal(graph.ordered.length, 6);
  const seen = new Set();
  for (const node of graph.ordered) {
    for (const id of node.requires) assert.ok(seen.has(id));
    assert.ok(!seen.has(node.id));
    seen.add(node.id);
  }
  assert.deepEqual(graph.dependents("I.1"), ["I.2", "I.3", "I.4"]);
  assert.deepEqual(graph.dependents("I.4"), []);
  assert.deepEqual(graph.dependents("CN3"), []);
}
test("shared dependencies are ordered, deduplicated and confined to their component", orderSharedProofs);

/** Editing the supplied catalogue or a returned result must leave the graph intact. */
function isolateData() {
  const source = entry("I.1", ["P3"]);
  const graph = createGraph([entry("P3"), source]);
  source.name = "Changed";
  source.requires.push("I.1");
  graph.dependents("P3").pop();
  assert.ok(Object.isFrozen(graph));
  assert.ok(Object.isFrozen(graph.ordered));
  assert.ok(Object.isFrozen(graph.get("I.1")));
  assert.ok(Object.isFrozen(graph.get("I.1").requires));
  assert.deepEqual(graph.get("I.1").requires, ["P3"]);
  assert.equal(graph.get("I.1").name, "Example I.1");
  assert.deepEqual(graph.dependents("P3"), ["I.1"]);
}
test("catalogue mutations cannot invalidate a checked graph", isolateData);

/** Reject incomplete records, misspelled or ambiguous IDs and malformed lookups. */
function rejectBadData() {
  for (const input of [null, {}, [], [null], [{ id: "P1" }], [{ id: "P1", name: " " }],
    [{ id: "P1", name: "Join", requires: "P3" }]]) {
    assert.throws(createGraph.bind(null, input), TypeError);
  }
  const graph = createGraph([entry("P1")]);
  for (const id of [null, ["P1"], 1, " P1", "P0", "P01", "I1", "I.1 ", "p1", "X1"]) {
    assert.throws(createGraph.bind(null, [entry(id)]), TypeError);
    assert.throws(graph.get.bind(null, id), RangeError);
  }
  assert.throws(graph.dependents.bind(null, "P2"), RangeError);
}
test("invalid records and unknown queries are rejected", rejectBadData);

/** Reject repeated IDs, invalid foundation edges, missing nodes and repeated edges. */
function rejectBadEdges() {
  assert.throws(createGraph.bind(null, [entry("P1"), entry("P1")]), /Duplicate ID P1/);
  assert.throws(createGraph.bind(null, [entry("P1", ["P3"]), entry("P3")]), /Foundation P1/);
  assert.throws(createGraph.bind(null, [entry("I.1", ["P1", "P1"]), entry("P1")]), /Repeated/);
  assert.throws(createGraph.bind(null, [entry("I.1", ["P2"])]), /Unknown prerequisite P2 for I\.1/);
  for (const id of [null, 2, ["P1"]]) {
    assert.throws(createGraph.bind(null, [entry("I.1", [id]), entry("P1")]), /Invalid prerequisite ID/);
  }
}
test("duplicate IDs, repeated edges and missing prerequisites are rejected", rejectBadEdges);

/** Detect self-reference and longer cycles even when an independent proof is valid. */
function rejectCycles() {
  assert.throws(createGraph.bind(null, [entry("I.1", ["I.1"])]), /Cycle/);
  assert.throws(createGraph.bind(null, [
    entry("P1"), entry("I.1", ["P1"]), entry("I.2", ["I.3"]),
    entry("I.3", ["I.4"]), entry("I.4", ["I.2"]),
  ]), /Cycle/);
}
test("self-loops and cycles in disconnected components are rejected", rejectCycles);
