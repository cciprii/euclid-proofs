import { bookOne } from "./book-one.mjs";

/**
 * Pair the direct citations of one proof with its ordered steps and captions.
 * @param {string} id Catalogue ID of the proof.
 * @param {Array} steps Pairs of titles and explanatory text.
 * @param {object} uses First and subsequent uses of each direct prerequisite.
 * @returns {object} Immutable playback metadata and a function for reading each step.
 */
export function sequence(id, steps, uses) {
  const proposition = bookOne.get(id);
  const laterProofs = Object.freeze(bookOne.dependents(id));
  const lastStep = steps.length - 1;

  /** Attach local step indices to a direct prerequisite from the checked catalogue. */
  function describeUse(key) {
    const { steps, missing } = uses[key];
    return Object.freeze({ ...bookOne.get(key), steps: Object.freeze(steps), missing });
  }

  const reasons = Object.freeze(proposition.requires.map(describeUse));

  /**
   * Read one step and restrict the drawing to the last justified construction.
   * @param {number} step Zero-based index of the requested caption.
   * @param {boolean} flipped Choose the other equilateral vertex.
   * @param {string} removed A postulate used here, or an empty string.
   * @returns {object} Playback state, visible step and direct citations.
   * @throws {RangeError} The index or postulate is invalid for this proof.
   * @throws {TypeError} The crossing choice is not boolean.
   */
  function read(step, flipped, removed) {
    if (!Number.isInteger(step) || step < 0 || step > lastStep) {
      throw new RangeError("Unknown construction step.");
    }
    if (typeof flipped !== "boolean") throw new TypeError("Choose one of the two intersections.");
    const foundations = [];
    let omitted;
    for (const reason of reasons) {
      if (reason.steps.includes(step)) foundations.push(reason);
      if (reason.id === removed && reason.kind === "postulate") omitted = reason;
    }
    if (removed !== "" && !omitted) throw new RangeError("Choose a postulate used in this proof.");

    let firstBlocked = steps.length;
    if (omitted) {
      firstBlocked = omitted.steps[0];
      // A cited proof can require this postulate before its first direct use here.
      const affected = bookOne.dependents(removed);
      for (const reason of reasons) {
        if (affected.includes(reason.id)) firstBlocked = Math.min(firstBlocked, reason.steps[0]);
      }
    }
    const blocked = step >= firstBlocked;
    const visible = Math.min(step, firstBlocked - 1);
    const [action, detail] = steps[step];
    const title = blocked ? `Blocked · ${action}` : action;
    const explanation = blocked
      ? `${omitted.missing} The drawing stops at step ${firstBlocked}.`
      : detail;
    const impact = omitted
      ? `Without ${removed}, steps ${firstBlocked + 1}–${steps.length} lose their justification. Select Restore to compare.`
      : "Remove one postulate to see where this proof first breaks.";
    return { step, flipped, removed, visible, blocked, impact, title, explanation, foundations };
  }

  return Object.freeze({ proposition, lastStep, laterProofs, reasons, read });
}
