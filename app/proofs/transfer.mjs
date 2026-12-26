import { equilateralTips, point } from "../math/plane.mjs";
import { distance, extendSegment, rayCircle } from "../math/constructions.mjs";
import { sequence } from "./playback.mjs";

export const heading = "Copy a segment to a given point";
export const given = "Point A and segment BC";
export const vertexLabel = "D";

const steps = [
  ["Start with A and BC", "We need a segment of length BC starting at A. Keep the original segment in place."],
  ["Join A to B", "Draw AB. This new segment will serve as the base of an equilateral triangle."],
  ["Construct triangle DAB", "Use I.1 on AB. Its three equal sides give DA = DB. Either choice of D works."],
  ["Extend both sides", "Continue DA beyond A and DB beyond B. Each extension points away from D."],
  ["Mark G beyond B", "Draw the circle centered at B through C. Its crossing beyond B is G. The two radii give BG = BC."],
  ["Mark L beyond A", "With center D and radius DG, sweep an arc to the other extension. Its crossing is L, so DL = DG."],
  ["Subtract the equal parts", "Remove DA from DL and DB from DG. Since DA = DB, the remaining lengths AL and BG are equal."],
  ["The copied length", "AL and BC both equal BG. Therefore AL = BC, and the new segment starts at A."],
];

const uses = {
  P1: { steps: [1], missing: "Without P1 we cannot join A to B. The point and the original segment remain." },
  "I.1": { steps: [2] },
  P2: { steps: [3], missing: "Without P2 the triangle is complete, but neither side can continue beyond its endpoint." },
  P3: { steps: [4, 5], missing: "I.1 already needs P3 to locate D. Without its circles we cannot build the triangle." },
  D15: { steps: [4, 5] },
  CN3: { steps: [6] },
  CN1: { steps: [7] },
};
const playback = sequence("I.2", steps, uses);
export const { proposition, reasons, laterProofs, lastStep } = playback;

/**
 * Construct AL from point A and segment BC using Euclid I.2.
 * @param {object} a Start of the copied segment, distinct from B.
 * @param {object} b First endpoint of the original segment.
 * @param {object} c Second endpoint of the original segment, distinct from B.
 * @param {boolean} flipped Choose the opposite equilateral tip D.
 * @returns {object} Construction points, drawing extensions and both compass radii.
 * @throws {TypeError} Invalid point or non-boolean choice of D.
 * @throws {RangeError} A segment is degenerate or outside the supported numeric range.
 */
export function constructTransfer(a, b, c, flipped) {
  if (typeof flipped !== "boolean") throw new TypeError("Choose a side of AB.");
  const d = equilateralTips(a, b)[Number(flipped)];
  const bc = distance(b, c);
  // Start the first ray at B so the intersection on the D side cannot be chosen.
  const beyondB = extendSegment(d, b, distance(d, b));
  const [g] = rayCircle(b, beyondB, b, bc);
  const dg = distance(d, g);
  const [l] = rayCircle(d, a, d, dg);
  // Leave a short tail past each intersection to show which way the line continues.
  const tail = distance(a, b) / 6;
  return { a, b, c, d, g, l, bc, dg, endA: extendSegment(d, l, tail), endB: extendSegment(d, g, tail) };
}

const a = point(-1, 0);
const b = point(1, 0);
const c = point(2.48, 0.55);
const drawings = [constructTransfer(a, b, c, false), constructTransfer(a, b, c, true)];

/** Return the selected I.2 frame, including only justified drawing instructions. */
export function frame(step, flipped, removed = "") {
  const state = playback.read(step, flipped, removed);
  const { visible } = state;
  return {
    ...state, ...drawings[Number(flipped)],
    joined: visible >= 1, vertex: visible >= 2, extended: visible >= 3,
    firstCircle: visible >= 4, secondCircle: visible >= 5,
    subtract: visible >= 6, equal: visible === lastStep,
  };
}
