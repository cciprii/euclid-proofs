import test from "node:test";
import assert from "node:assert/strict";
import { point, equilateralTips } from "../app/math/plane.mjs";

/** Points are immutable and coordinates cannot be coerced. */
function validatePoints() {
  const p = point(0, -2);
  assert.ok(Object.isFrozen(p));
  for (const invalid of ["1", null, undefined, {}, NaN, Infinity, -Infinity]) {
    assert.throws(point.bind(null, invalid, 0), TypeError);
    assert.throws(point.bind(null, 0, invalid), TypeError);
  }
}
test("points are immutable and coordinates cannot be coerced", validatePoints);

/** Reject malformed and degenerate segments before constructing. */
function rejectInvalidSegments() {
  const a = point(1, 2);
  for (const value of [null, undefined, [], { x: 2 }, { x: 0, y: "0" }]) {
    assert.throws(equilateralTips.bind(null, value, a), TypeError);
    assert.throws(equilateralTips.bind(null, a, value), TypeError);
  }
  assert.throws(equilateralTips.bind(null, a, a), RangeError);
  assert.throws(equilateralTips.bind(null, a, point(1 + Number.EPSILON, 2)), RangeError);
  assert.throws(equilateralTips.bind(null, point(-1e308, 0), point(1e308, 0)), RangeError);
}
test("reject malformed and degenerate segments before constructing", rejectInvalidSegments);

/** A horizontal base has two mirrored tips. */
function checkHorizontalBase() {
  assert.deepEqual(equilateralTips(point(-1, 0), point(1, 0)), [
    point(0, Math.sqrt(3)), point(0, -Math.sqrt(3)),
  ]);
}
test("a horizontal base has two mirrored tips", checkHorizontalBase);

/** Both tips preserve side lengths and orientation for 80 different bases. */
function verifyLengthsAndOrientation() {
  const a = point(-3, 5);
  for (let x = -4; x <= 4; x++) {
    for (let y = -4; y <= 4; y++) {
      if (x === 0 && y === 0) continue;
      const b = point(a.x + x, a.y + y);
      const tips = equilateralTips(a, b);
      for (const [i, c] of tips.entries()) {
        for (const center of [a, b]) {
          const squared = (c.x - center.x) ** 2 + (c.y - center.y) ** 2;
          assert.ok(Math.abs(squared - (x * x + y * y)) < 1e-12);
        }
        const cross = x * (c.y - a.y) - y * (c.x - a.x);
        assert.equal(Math.sign(cross), i === 0 ? 1 : -1);
      }
    }
  }
}
test("both tips preserve side lengths and orientation for 80 different bases", verifyLengthsAndOrientation);
