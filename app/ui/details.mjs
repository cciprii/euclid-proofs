import { bookOne } from "../proofs/book-one.mjs";
import { describeEntry } from "../proofs/explorer.mjs";
import { proposition } from "../proofs/triangle.mjs";

/**
 * Render one selected catalogue entry, keeping the live construction mounted.
 * @param {Document} root Notebook page with a player and reference pane.
 * @param {string} id Valid catalogue ID to display.
 * @param {Function} select Open a connected node.
 * @returns {void} Updates the heading, reference links and player visibility.
 */
export function showDetails(root, id, select) {
  const { node, note, citedBy } = describeEntry(id);
  const playable = id === proposition.id;
  const heading = root.getElementById("heading");
  root.title = "Euclid’s Elements · " + id;
  root.getElementById("category").textContent = node.kind + " " + id;
  heading.textContent = playable ? "Construct an equilateral triangle" : node.name;
  root.getElementById("player").hidden = !playable;
  root.getElementById("reference").hidden = playable;
  if (playable) return;

  root.getElementById("note").textContent = note;
  root.getElementById("availability").textContent = node.kind === "proposition"
    ? "Reference only · This proposition has no animation yet."
    : "Foundation · Select a proof below to explore its use.";
  const links = root.getElementById("connections");
  links.replaceChildren();

  /** Display a labelled group of links only when the relationship exists. */
  function addLinks(title, ids) {
    if (!ids.length) return;
    const label = root.createElement("h2");
    label.textContent = title;
    links.append(label);
    for (const target of ids) {
      const button = root.createElement("button");
      button.textContent = target + " · " + bookOne.get(target).name;
      /** Move focus to the new heading before the previous links disappear from use. */
      function follow() {
        select(target);
        heading.focus();
      }
      button.onclick = follow;
      links.append(button);
    }
  }

  addLinks("Requires", node.requires);
  addLinks("Used directly by", citedBy);
}
