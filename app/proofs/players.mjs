import * as triangle from "./triangle.mjs";
import * as transfer from "./transfer.mjs";

// A catalogue entry becomes playable only when its proof module is registered.
export const players = Object.freeze({
  [triangle.proposition.id]: triangle,
  [transfer.proposition.id]: transfer,
});
