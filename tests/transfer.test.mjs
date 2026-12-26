import test from "node:test";
import assert from "node:assert/strict";
import { point } from "../app/math/plane.mjs";
import { distance } from "../app/math/constructions.mjs";
import { constructTransfer, frame, lastStep, reasons } from "../app/proofs/transfer.mjs";

/** Compare two lengths within the accumulated error of the geometric constructions. */
function close(left, right) {
  assert.ok(Math.abs(left - right) < 1e-10, `${left} should equal ${right}`);
}

/** Verify equal radii, collinearity and the subtraction argument over rotated bases. */
function checkTransfer() {
  const b = point(2, -3);
  for (const a of [point(0, 0), point(2, 0), point(-2, -3), point(4, -5)]) {
    for (const c of [point(4, 1), point(2, -4), point(-2, -3)]) {
      for (const flipped of [true, false]) {
        const { d, g, l } = constructTransfer(a, b, c, flipped);
        close(distance(d, a), distance(d, b));
        close(distance(d, a), distance(a, b));
        close(distance(b, g), distance(b, c));
        close(distance(d, l), distance(d, g));
        close(distance(d, g), distance(d, b) + distance(b, g));
        close(distance(d, l), distance(d, a) + distance(a, l));
        close(distance(a, l), distance(b, c));
      }
    }
  }
}
test("I.2 constructs equal lengths on either side of twelve different inputs", checkTransfer);

/** Refuse a missing base, zero-length given segment or invalid crossing choice. */
function rejectBadTransfer() {
  const a = point(0, 0);
  const b = point(1, 0);
  assert.throws(constructTransfer.bind(null, a, a, b, false), RangeError);
  assert.throws(constructTransfer.bind(null, a, b, b, true), RangeError);
  assert.throws(constructTransfer.bind(null, a, b, a, "left"), TypeError);
  assert.throws(frame.bind(null, lastStep + 1, true), RangeError);
  assert.throws(frame.bind(null, 0, false, "I.1"), RangeError);
}
test("segment transfer rejects degenerate data and unknown frames", rejectBadTransfer);

/** Validate every visible step and distinguish direct from inherited uses of P3. */
function checkTransferSteps() {
  assert.equal(lastStep, 7);
  const flags = ["joined", "vertex", "extended", "firstCircle", "secondCircle", "subtract", "equal"];
  for (let step = 0; step <= lastStep; step++) {
    const view = frame(step, false);
    for (const [index, flag] of flags.entries()) assert.equal(view[flag], step > index);
    for (const reason of reasons) assert.equal(view.foundations.includes(reason), reason.steps.includes(step));
    for (const [id, first] of [["P1", 1], ["P2", 3], ["P3", 2]]) {
      const experiment = frame(step, false, id);
      assert.equal(experiment.blocked, step >= first);
      assert.equal(experiment.visible, Math.min(step, first - 1));
      for (const [index, flag] of flags.entries()) assert.equal(experiment[flag], experiment.visible > index);
    }
  }
  assert.match(frame(2, true, "P3").explanation, /I\.1 already needs P3/);
}
test("P3 blocks I.2 at its use of I.1 before either direct compass step", checkTransferSteps);
