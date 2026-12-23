import { createGraph } from "./graph.mjs";

// Direct citations only. An entry records a dependency even before its proof is playable.
export const bookOne = createGraph([
  { id: "P1", name: "Join two points", requires: [] },
  { id: "P2", name: "Extend a segment", requires: [] },
  { id: "P3", name: "Draw a circle", requires: [] },
  { id: "D15", name: "Equal radii", requires: [] },
  { id: "D20", name: "Equilateral triangle", requires: [] },
  { id: "CN1", name: "Equality", requires: [] },
  { id: "CN3", name: "Subtract equals", requires: [] },
  {
    id: "I.1", name: "Equilateral triangle",
    requires: ["P3", "P1", "D15", "CN1", "D20"],
  },
  {
    id: "I.2", name: "Copy a segment to a given point",
    requires: ["P1", "I.1", "P2", "P3", "D15", "CN3", "CN1"],
  },
  {
    id: "I.3", name: "Cut off a given length",
    requires: ["I.2", "P3", "D15", "CN1"],
  },
]);
