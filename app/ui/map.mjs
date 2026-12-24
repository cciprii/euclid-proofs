import { bookOne } from "../proofs/book-one.mjs";
import { proposition } from "../proofs/triangle.mjs";
import { bindViewport } from "./viewport.mjs";

const width = 480;
const height = 466;

/** Distribute a column of buttons evenly between its top and bottom margins. */
function placeColumn(nodes, x, w, h, margin, positions) {
  const spacing = (height - 2 * margin) / Math.max(1, nodes.length - 1);
  for (const [index, node] of nodes.entries()) {
    positions.set(node.id, { x, y: margin + spacing * index, w, h, port: index / Math.max(1, nodes.length - 1) - 0.5 });
  }
}

/** Lay out foundations and propositions in separate columns, ordered by prerequisite. */
function layout() {
  const foundations = [];
  const proofs = [];
  for (const node of bookOne.ordered) {
    if (node.kind === "proposition") proofs.push(node);
    else foundations.push(node);
  }
  const positions = new Map();
  placeColumn(foundations, 12, 164, 50, 38, positions);
  placeColumn(proofs, 308, 160, 84, 78, positions);
  return positions;
}

/** Route one arrow to its prerequisite, separating the ports of shared foundations. */
function route(from, to) {
  if (from.x === to.x) {
    const center = from.x + from.w / 2;
    return `M${center} ${from.y - from.h / 2} V${to.y + to.h / 2 + 3}`;
  }
  const start = from.y + to.port * (from.h - 30);
  const end = to.y + from.port * (to.h - 26);
  return `M${from.x} ${start} C260 ${start} 220 ${end} ${to.x + to.w + 3} ${end}`;
}

/**
 * Create the master view from the catalogue. Native buttons retain keyboard focus.
 * @param {Document} root Notebook page with a map window and SVG arrow layer.
 * @param {Function} select Open a catalogue ID in the detail pane.
 * @returns {Function} Update selection and experiment highlights without rebuilding controls.
 */
export function mountMap(root, select) {
  const positions = layout();
  const buttons = new Map();
  const edges = [];
  const modes = new Map();
  const world = root.getElementById("map-world");
  const layer = root.getElementById("edges");

  for (const node of bookOne.ordered) {
    const box = positions.get(node.id);
    const button = root.createElement("button");
    button.className = "node " + node.kind.replace(" ", "-");
    button.style.left = 100 * box.x / width + "%";
    button.style.top = 100 * (box.y - box.h / 2) / height + "%";
    button.style.width = 100 * box.w / width + "%";
    button.style.height = 100 * box.h / height + "%";
    const label = root.createElement("b");
    label.textContent = node.id;
    button.append(label);
    button.append(node.name);
    if (node.kind === "proposition") {
      const mode = root.createElement("span");
      modes.set(node.id, mode);
      button.append(mode);
    }
    button.onclick = select.bind(null, node.id);
    world.append(button);
    buttons.set(node.id, button);

    for (const target of node.requires) {
      const path = root.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", route(box, positions.get(target)));
      layer.append(path);
      edges.push({ from: node.id, to: target, path });
    }
  }

  /** Mark the selected entry, its immediate connections and all affected proofs. */
  function highlight(selected, removed) {
    const affected = new Set(removed ? bookOne.dependents(removed) : []);
    for (const [id, button] of buttons) {
      const node = bookOne.get(id);
      const state = id === removed ? "Removed" : affected.has(id) ? "Blocked" : "";
      const mode = modes.get(id);
      if (mode) mode.textContent = state || (id === proposition.id ? "▶ Animated" : "Reference");
      button.setAttribute("aria-pressed", String(selected === id));
      button.setAttribute("data-state", state);
      button.setAttribute("aria-label", `${node.kind} ${id}, ${node.name} ${state}`.trim());
    }
    for (const { from, to, path } of edges) {
      const active = from === selected || to === selected;
      path.classList.toggle("active", active);
      path.setAttribute("marker-end", active ? "url(#strong-tip)" : "url(#tip)");
    }
  }

  bindViewport(root);
  return highlight;
}
