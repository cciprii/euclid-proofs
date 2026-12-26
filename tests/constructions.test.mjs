import test from "node:test";
import assert from "node:assert/strict";
import { point } from "../app/math/plane.mjs";
import { distance, extendSegment, rayCircle } from "../app/math/constructions.mjs";

const origin = point(0, 0);
const right = point(1, 0);

/** Check extensions on horizontal, vertical, diagonal and reversed segments. */
function extendInDirection() {
  assert.deepEqual(extendSegment(origin, right, 2), point(3, 0));
  assert.deepEqual(extendSegment(right, origin, 2), point(-2, 0));
  assert.deepEqual(extendSegment(origin, point(0, -2), 3), point(0, -5));
  assert.deepEqual(extendSegment(origin, point(3, 4), 5), point(6, 8));
  assert.equal(distance(point(3, 4), origin), 5);
  assert.equal(distance(origin, origin), 0);
}
test("segment extension measures from the second endpoint", extendInDirection);

/** Test secants, tangents, lines that miss and intersections behind the origin. */
function checkIntersections() {
  assert.deepEqual(rayCircle(origin, right, point(4, 0), 1), [point(3, 0), point(5, 0)]);
  assert.deepEqual(rayCircle(origin, right, point(4, 1), 1), [point(4, 0)]);
  assert.deepEqual(rayCircle(origin, right, point(4, 1.00001), 1), []);
  assert.deepEqual(rayCircle(origin, right, point(-4, 0), 1), []);
  assert.deepEqual(rayCircle(origin, right, origin, 1), [right]);
  assert.deepEqual(rayCircle(origin, right, right, 1), [origin, point(2, 0)]);
  assert.deepEqual(rayCircle(origin, right, point(0, 1), 1), [origin]);
  assert.deepEqual(rayCircle(origin, right, point(-1, 0), 1), [origin]);
  assert.deepEqual(rayCircle(origin, right, point(5, 3), 5), [point(1, 0), point(9, 0)]);
}
test("ray intersections include the origin and count each forward hit once", checkIntersections);

/** Check an oblique tangent and verify a large radius without overflowing its square. */
function checkScale() {
  const [touch] = rayCircle(origin, point(3, 4), point(-1, 7), 5);
  assert.ok(distance(touch, point(3, 4)) < 1e-12);
  assert.deepEqual(rayCircle(origin, right, point(1e15, 2), 1), []);
  const [far] = rayCircle(origin, right, origin, 1e200);
  assert.ok(Math.abs(far.x / 1e200 - 1) < 1e-14);
}
test("projection supports rotated rays and large circles", checkScale);

/** Reject invalid points, zero directions, impossible lengths and precision loss. */
function rejectBadConstructions() {
  for (const bad of [null, undefined, { x: 2 }, { x: "0", y: 1 }]) {
    assert.throws(distance.bind(null, bad, right), TypeError);
    assert.throws(distance.bind(null, origin, bad), TypeError);
    assert.throws(rayCircle.bind(null, origin, right, bad, 1), TypeError);
  }
  for (const bad of [0, -1, "1", null, Infinity, NaN]) {
    assert.throws(extendSegment.bind(null, origin, right, bad), RangeError);
    assert.throws(rayCircle.bind(null, origin, right, right, bad), RangeError);
  }
  assert.throws(extendSegment.bind(null, origin, origin, 1), RangeError);
  assert.throws(rayCircle.bind(null, origin, origin, right, 1), RangeError);
  assert.throws(extendSegment.bind(null, origin, right, Number.MIN_VALUE), RangeError);
  assert.throws(distance.bind(null, point(1e308, 0), point(-1e308, 0)), RangeError);
  assert.throws(extendSegment.bind(null, origin, point(1e308, 0), 1e308), TypeError);
}
test("invalid inputs cannot produce a degenerate ray or extension", rejectBadConstructions);
