import test from "node:test";
import assert from "node:assert/strict";
import { frame, lastStep, reasons } from "../app/proofs/triangle.mjs";

/** The construction reveals each object only after its prerequisites. */
function verifySequence() {
  const expected = ["00000", "10000", "11000", "11100", "11110", "11111"];
  assert.equal(lastStep, expected.length - 1);
  for (const [step, flags] of expected.entries()) {
    const view = frame(step, false);
    assert.ok(view.title && view.explanation);
    assert.equal([view.circleA, view.circleB, view.vertex, view.sides, view.equal]
      .map(Number).join(""), flags);
  }
}
test("the construction reveals each object only after its prerequisites", verifySequence);

/** Flipping selects the other crossing without changing the base or radius. */
function compareCrossings() {
  const normal = frame(3, false);
  const flipped = frame(3, true);
  assert.deepEqual(normal.a, flipped.a);
  assert.deepEqual(normal.b, flipped.b);
  assert.equal(normal.c.y, -flipped.c.y);
  assert.equal(normal.c.x, flipped.c.x);
  assert.equal(flipped.radius, 2);
}
test("flipping selects the other crossing without changing the base or radius", compareCrossings);

/** Reject invalid step indices and intersection choices. */
function rejectInvalidFrames() {
  for (const step of [-1, lastStep + 1, 0.1, "1", null, NaN, Infinity]) {
    assert.throws(frame.bind(null, step, false), RangeError);
  }
  for (const flip of [0, "false", null, undefined]) {
    assert.throws(frame.bind(null, 0, flip), TypeError);
  }
}
test("reject invalid step indices and intersection choices", rejectInvalidFrames);

/** Each foundation has a unique ID and a valid first use. */
function checkFoundations() {
  const ids = new Set();
  for (const reason of reasons) {
    assert.ok(!ids.has(reason.id));
    ids.add(reason.id);
    assert.ok(reason.steps.length > 0);
    assert.equal(Boolean(reason.missing), reason.kind === "postulate");
    assert.ok(Object.isFrozen(reason.steps));
    for (const step of reason.steps) {
      assert.ok(frame(step, false).foundations.includes(reason));
    }
  }
}
test("each foundation has a unique ID and a valid first use", checkFoundations);

/** Verify every frame on both sides of AB with each postulate removed. */
function verifyRemoval() {
  for (const [id, first] of [["P3", 1], ["P1", 4]]) {
    for (const flipped of [true, false]) {
      for (let step = 0; step <= lastStep; step++) {
        const view = frame(step, flipped, id);
        const valid = frame(Math.min(step, first - 1), flipped);
        assert.equal(view.blocked, step >= first);
        assert.equal(view.step, step);
        assert.ok(view.impact.includes(id));
        if (view.blocked) assert.ok(view.explanation.includes(id));
        for (const key of ["circleA", "circleB", "vertex", "sides", "equal"]) {
          assert.equal(view[key], valid[key]);
        }
      }
    }
  }
}
test("a missing postulate freezes the drawing at the last justified step", verifyRemoval);

/** Reject definitions, common notions and unknown or malformed postulate IDs. */
function rejectInvalidRemoval() {
  for (const id of ["P2", "D15", "CN1", "p1", null, 1, {}, ["P1"]]) {
    assert.throws(frame.bind(null, 0, false, id), RangeError);
  }
}
test("only postulates used in I.1 can be removed", rejectInvalidRemoval);
