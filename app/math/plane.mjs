/**
 * Make an immutable 2D point from finite numeric coordinates.
 * @param {number} x Horizontal coordinate.
 * @param {number} y Vertical coordinate.
 * @returns {{x: number, y: number}} Frozen Cartesian point.
 * @throws {TypeError} Either coordinate is missing, nonnumeric or nonfinite.
 */
export function point(x, y) {
  if (!Number.isFinite(x) || !Number.isFinite(y)) {
    throw new TypeError("Coordinates must be finite numbers.");
  }
  return Object.freeze({ x, y });
}

/**
 * Find both possible tips of an equilateral triangle on the directed segment AB.
 * @param {{x: number, y: number}} a First endpoint.
 * @param {{x: number, y: number}} b Second endpoint.
 * @returns {Array} The left and right tips relative to the direction from A to B.
 * @throws {TypeError} An input or computed coordinate is invalid.
 * @throws {RangeError} The segment length is too small or overflows.
 */
export function equilateralTips(a, b) {
  const start = point(a?.x, a?.y);
  const end = point(b?.x, b?.y);
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const length = Math.hypot(dx, dy);
  const scale = Math.max(1, Math.abs(start.x), Math.abs(start.y), Math.abs(end.x), Math.abs(end.y));
  if (!Number.isFinite(length) || length <= 32 * Number.EPSILON * scale) {
    throw new RangeError("Choose two distinct, well-separated endpoints.");
  }

  // The altitude bisects AB. Its length is sqrt(3)/2 times the base.
  const midX = start.x + dx / 2;
  const midY = start.y + dy / 2;
  const factor = Math.sqrt(3) / 2;
  return [
    point(midX - dy * factor, midY + dx * factor),
    point(midX + dy * factor, midY - dx * factor),
  ];
}
