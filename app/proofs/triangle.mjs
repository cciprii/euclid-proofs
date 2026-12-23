import { equilateralTips, point } from "../math/plane.mjs";
import { bookOne } from "./book-one.mjs";

export const proposition = bookOne.get("I.1");
export const laterProofs = Object.freeze(bookOne.dependents(proposition.id));

const steps = [
  ["Begin with a segment", "Segment AB is given at the start. Its length determines all three sides of the triangle."],
  ["Draw a circle about A", "Set the compass opening to AB. Keep the needle at A and sweep a circle through B."],
  ["Draw a circle about B", "Keep the same opening. Move the needle to B and sweep a second circle through A."],
  ["Choose an intersection", "Call either crossing C. Euclid assumes the circles meet. In the plane, the two crossings lie on opposite sides of AB."],
  ["Join the vertices", "Draw AC and BC. Each is a radius of one of the circles, so AC = AB and BC = BA."],
  ["Three equal sides", "AC and BC both equal AB, so they also equal each other. The three sides are equal, which makes ABC equilateral."],
];

// These instructions belong to this construction. Names and kinds come from the catalogue.
const uses = {
  P3: {
    steps: [1, 2],
    missing: "Without P3 we cannot draw the two circles, so this construction cannot locate C.",
  },
  P1: {
    steps: [4],
    missing: "AB is given. Without P1 we can still locate C, but we cannot draw AC and BC.",
  },
  D15: { steps: [4] },
  CN1: { steps: [5] },
  D20: { steps: [5] },
};

/** Attach the local steps of I.1 to a direct prerequisite from the checked catalogue. */
function describeUse(id) {
  const { steps, missing } = uses[id];
  return Object.freeze({ ...bookOne.get(id), steps: Object.freeze(steps), missing });
}

export const reasons = Object.freeze(proposition.requires.map(describeUse));

const a = point(-1, 0);
const b = point(1, 0);
const tips = equilateralTips(a, b);
export const lastStep = steps.length - 1;

/**
 * Describe one frame of I.1, with a zero-based step and a choice of intersection.
 * With P1 or P3 removed, show the last justified drawing for every blocked step.
 * @param {number} step Index from zero through lastStep.
 * @param {boolean} flipped Select the crossing below AB when true.
 * @param {string} removed Postulate ID, or an empty string for the complete proof.
 * @returns {object} Caption, dependencies, obstruction and visible geometry.
 * @throws {RangeError} The step or postulate is unknown.
 * @throws {TypeError} The intersection choice is not boolean.
 */
export function frame(step, flipped, removed = "") {
  if (!Number.isInteger(step) || step < 0 || step > lastStep) {
    throw new RangeError("Unknown construction step.");
  }
  if (typeof flipped !== "boolean") {
    throw new TypeError("Choose one of the two intersections.");
  }
  const foundations = [];
  let omitted;
  for (const reason of reasons) {
    if (reason.steps.includes(step)) foundations.push(reason);
    if (reason.id === removed && reason.kind === "postulate") omitted = reason;
  }
  if (removed !== "" && !omitted) throw new RangeError("Choose P1 or P3.");

  const [action, detail] = steps[step];
  const firstBlocked = omitted ? omitted.steps[0] : steps.length;
  const blocked = step >= firstBlocked;
  const visible = Math.min(step, firstBlocked - 1);
  const title = blocked ? `Blocked · ${action}` : action;
  const explanation = blocked
    ? `${omitted.missing} The drawing stops at step ${firstBlocked}.`
    : detail;
  const impact = omitted
    ? `Without ${removed}, steps ${firstBlocked + 1}–${steps.length} lose their justification. Select Restore to compare.`
    : "Remove one postulate to see where this proof first breaks.";
  return {
    step, flipped, removed, blocked, impact, title, explanation, foundations,
    a, b, c: tips[Number(flipped)], radius: b.x - a.x,
    circleA: visible >= 1, circleB: visible >= 2, vertex: visible >= 3,
    sides: visible >= 4, equal: visible === lastStep,
  };
}
