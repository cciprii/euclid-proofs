import { point } from "./plane.mjs";

/** Return the Euclidean distance between finite points, rejecting overflow. */
export function distance(a, b) {
  const start = point(a?.x, a?.y);
  const end = point(b?.x, b?.y);
  const length = Math.hypot(end.x - start.x, end.y - start.y);
  if (!Number.isFinite(length)) throw new RangeError("Distance exceeds the coordinate range.");
  return length;
}

/** Compute a unit vector along a segment whose endpoints are distinguishable. */
function direction(a, b) {
  const length = distance(a, b);
  const scale = Math.max(Math.abs(a.x), Math.abs(a.y), Math.abs(b.x), Math.abs(b.y));
  if (length <= 32 * Number.EPSILON * scale) throw new RangeError("A ray needs two distinct points.");
  return point((b.x - a.x) / length, (b.y - a.y) / length);
}

/** Require a strictly positive finite length with no implicit numeric conversion. */
function checkLength(value) {
  if (!Number.isFinite(value) || value <= 0) throw new RangeError("Expected a positive finite length.");
}

/** Move a point the given distance along a unit vector. Reject nonfinite results. */
function advance(origin, unit, length) {
  return point(origin.x + unit.x * length, origin.y + unit.y * length);
}

/**
 * Continue AB beyond B by a given distance, keeping the original direction.
 * @param {object} a Start of the segment.
 * @param {object} b Endpoint to extend beyond.
 * @param {number} extra Positive distance measured from B.
 * @returns {object} New immutable endpoint.
 * @throws {RangeError} The direction or extension is degenerate.
 * @throws {TypeError} Coordinates are invalid or overflow.
 */
export function extendSegment(a, b, extra) {
  checkLength(extra);
  const end = advance(b, direction(a, b), extra);
  if (end.x === b.x && end.y === b.y) throw new RangeError("Extension is too small to represent.");
  return end;
}

/**
 * Intersect a closed ray with a circle by projecting its center onto the ray line.
 * @param {object} origin First point of the ray, included in the result if on the circle.
 * @param {object} through A second point defining the forward direction.
 * @param {object} center Center of the circle.
 * @param {number} radius Positive radius.
 * @returns {Array} Zero, one or two points, nearest first. Tangency gives one point.
 * @throws {RangeError} Radius, direction or distance is outside the supported range.
 * @throws {TypeError} A point has nonfinite coordinates.
 */
export function rayCircle(origin, through, center, radius) {
  checkLength(radius);
  const unit = direction(origin, through);
  const separation = distance(origin, center);
  const x = center.x - origin.x;
  const y = center.y - origin.y;
  const along = x * unit.x + y * unit.y;
  const across = Math.abs(x * unit.y - y * unit.x);
  // Only the perpendicular components contribute error to the line-distance test.
  const crossError = 16 * Number.EPSILON * Math.max(radius, Math.abs(x * unit.y), Math.abs(y * unit.x));
  if (across > radius + crossError) return [];
  const tolerance = 16 * Number.EPSILON * Math.max(radius, separation);

  // Factoring the difference of squares avoids squaring large lengths.
  const half = radius - across <= crossError
    ? 0
    : Math.sqrt(radius - across) * Math.sqrt(radius) * Math.sqrt(1 + across / radius);
  const offsets = half === 0 ? [along] : [along - half, along + half];
  const hits = [];
  for (const t of offsets) {
    if (t >= -tolerance) hits.push(advance(origin, unit, Math.abs(t) <= tolerance ? 0 : t));
  }
  return hits;
}
