import { mountMap } from "./map.mjs";
import { showDetails } from "./details.mjs";
import { frame, lastStep, laterProofs, proposition, reasons } from "../proofs/triangle.mjs";

/** Convert a Cartesian point to a coordinate pair in the 720 by 480 drawing. */
function project({ x, y }) {
  return [360 + 102 * x, 240 - 102 * y];
}

/** Draw a labeled point, offsetting its label away from the triangle. */
function mark([x, y], label, dx, dy) {
  return `<circle class="pin" cx="${x}" cy="${y}" r="5"/>
    <text x="${x + dx}" y="${y + dy}">${label}</text>`;
}

/** Draw a compass stroke, animating only the newly added circle. */
function circle([x, y], radius, color, fresh) {
  return `<circle class="compass ${color}${fresh ? " draw" : ""}" cx="${x}" cy="${y}"
    r="${radius * 102}" pathLength="1"/>`;
}

/** Draw a tick across the midpoint of a nonzero edge to denote equal length. */
function tick([x, y], [u, v]) {
  const angle = Math.atan2(v - y, u - x) * 180 / Math.PI;
  return `<path class="tick" transform="translate(${(x + u) / 2} ${(y + v) / 2}) rotate(${angle})" d="M0 -7 V7"/>`;
}

/** Create SVG for a trusted proof frame. All coordinates come from the model. */
function diagram(view) {
  const a = project(view.a);
  const b = project(view.b);
  const c = project(view.c);
  const direction = view.flipped ? -1 : 1;
  return [
    view.circleA && circle(a, view.radius, "teal", view.step === 1),
    view.circleB && circle(b, view.radius, "clay", view.step === 2),
    view.sides && `<polygon points="${a} ${b} ${c}" pathLength="1" class="${view.equal ? "complete" : "draw"}"/>`,
    `<path class="base" d="M${a} L${b}"/>`,
    view.equal && tick(a, b), view.equal && tick(b, c), view.equal && tick(c, a),
    mark(a, "A", -16, direction * 26), mark(b, "B", 16, direction * 26),
    view.vertex && mark(c, "C", 0, direction * -24),
  ].filter(Boolean).join("");
}

/**
 * Bind navigation and the postulate experiment to a notebook document.
 * @param {Document} root Page containing the proof map and diagram controls.
 * @returns {void} Displays the completed construction on initial load.
 */
export function mount(root) {
  let current;
  const links = new Map();
  const toggles = new Map();

  /** Look up a required control in the notebook document by its unique ID. */
  function get(id) {
    return root.getElementById(id);
  }

  /** Open a map entry without resetting the saved I.1 frame or postulate choice. */
  function select(id) {
    showDetails(root, id, select);
    highlight(id, current.removed);
  }

  /** Resume the animated proof from a reference and focus its heading. */
  function resume() {
    select(proposition.id);
    get("heading").focus();
  }

  /** Render a step and retain the current experiment unless explicitly changed. */
  function show(step, flipped, removed = current.removed) {
    current = frame(step, flipped, removed);
    select(proposition.id);
    get("construction").innerHTML = diagram(current);
    get("caption").textContent = current.title;
    get("caption").setAttribute("data-blocked", String(current.blocked));
    get("explanation").textContent = current.explanation;
    get("impact").textContent = current.impact;
    get("position").textContent = `Step ${step + 1} of ${lastStep + 1}`;
    get("progress").value = step + 1;
    get("back").disabled = step === 0;
    get("next").textContent = step === lastStep ? "Start proof ↻" : "Next step →";
    get("flip").disabled = !current.vertex;
    get("flip").setAttribute("aria-pressed", String(flipped));
    for (const [reason, link] of links) {
      link.classList.toggle("active", current.foundations.includes(reason));
      link.classList.toggle("removed", reason.id === removed);
    }
    for (const [id, toggle] of toggles) {
      toggle.setAttribute("aria-pressed", String(id === removed));
      toggle.textContent = id === removed ? `Restore ${id}` : `Remove ${id}`;
    }
  }

  /** Create a foundation link and, for a postulate, its removal control. */
  function addFoundation(reason) {
    /** Jump to this foundation's earliest use without changing the experiment. */
    function visit() {
      show(reason.steps[0], current.flipped);
    }

    /** Remove this postulate at its first use, or restore it in the current frame. */
    function togglePostulate() {
      if (current.removed === reason.id) {
        show(current.step, current.flipped, "");
      } else {
        show(reason.steps[0], current.flipped, reason.id);
      }
    }

    const link = root.createElement("button");
    const code = root.createElement("b");
    code.textContent = reason.id;
    link.append(code);
    link.append(" " + reason.name);
    link.onclick = visit;
    get("reasons").append(link);
    links.set(reason, link);
    if (reason.kind === "postulate") {
      const toggle = root.createElement("button");
      toggle.onclick = togglePostulate;
      get("postulates").append(toggle);
      toggles.set(reason.id, toggle);
    }
  }

  /** Move one step toward the given segment, stopping at the first frame. */
  function back() {
    show(Math.max(0, current.step - 1), current.flipped);
  }

  /** Advance the proof or replay it after the final frame. */
  function next() {
    show((current.step + 1) % (lastStep + 1), current.flipped);
  }

  /** Exchange the two possible intersections without changing the step. */
  function flip() {
    show(current.step, !current.flipped);
  }

  /** Return to the given segment with both postulates and the upper crossing. */
  function restart() {
    show(0, false, "");
  }

  const highlight = mountMap(root, select);
  get("resume").onclick = resume;
  get("later-proofs").textContent = `Later proofs that rely on ${proposition.id} include ${laterProofs.join(", ")}.`;
  for (const reason of reasons) addFoundation(reason);
  get("progress").max = lastStep + 1;
  get("back").onclick = back;
  get("next").onclick = next;
  get("flip").onclick = flip;
  get("restart").onclick = restart;
  show(lastStep, false, "");
}
