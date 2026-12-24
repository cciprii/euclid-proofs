import { bookOne } from "./book-one.mjs";

// A short reading of each entry. The diagram and the detail links share the graph.
const notes = {
  P1: "Join two distinct points with a straight segment. In I.1, AB is already given. This postulate lets us add AC and BC.",
  P2: "Continue a finite straight line in its original direction. In I.2 the extended sides of an equilateral triangle meet two circles.",
  P3: "Draw a circle with a chosen center and radius. In I.1, the two centers are A and B and both radii equal AB.",
  D15: "Every point on a circle lies at the same distance from its center. That is why two radii of one circle have equal lengths.",
  D20: "A triangle is equilateral when its three sides are equal. The final step of I.1 checks this condition.",
  CN1: "If two lengths each equal a third length, they equal each other. In I.1, AC and BC both equal AB.",
  CN3: "Subtract equal lengths from equal lengths and the remainders are equal. I.2 uses this to isolate the copied length.",
  "I.1": "Construct an equilateral triangle on a given segment AB.",
  "I.2": "Given a point A and a segment BC, construct a segment starting at A with length BC. Use I.1 to build an equilateral triangle, extend two sides, then use circles to transfer the length.",
  "I.3": "Given two unequal segments, cut a piece from the longer one equal to the shorter one. First use I.2 to copy the shorter length to one endpoint. A circle then marks the cut.",
};

/**
 * Describe one map selection and its immediate neighbours in the proof catalogue.
 * @param {string} id Catalogue ID of the selected entry.
 * @returns {object} Node, explanatory text and IDs of proofs citing the node directly.
 * @throws {RangeError} The requested ID is unknown.
 */
export function describeEntry(id) {
  const node = bookOne.get(id);
  const citedBy = [];
  for (const other of bookOne.ordered) {
    if (other.requires.includes(id)) citedBy.push(other.id);
  }
  return { node, note: notes[id], citedBy };
}
