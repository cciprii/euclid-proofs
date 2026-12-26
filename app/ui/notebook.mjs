import { mountMap } from "./map.mjs";
import { showDetails } from "./details.mjs";
import { players } from "../proofs/players.mjs";
import { triangleDiagram, transferDiagram } from "./drawings.mjs";

const diagrams = { "I.1": triangleDiagram, "I.2": transferDiagram };

/**
 * Connect the map, reference pane and proof players to a notebook document.
 * Each proof keeps its step and orientation. One postulate experiment spans the map.
 * @param {Document} root Notebook page containing the map and playback controls.
 * @returns {void} Opens the completed I.1 preview.
 */
export function mount(root) {
  let active;
  let current;
  let removed = "";
  const saved = new Map();
  const links = new Map();
  const toggles = new Map();

  /** Look up a required control in the notebook document by its unique ID. */
  function get(id) {
    return root.getElementById(id);
  }

  /** Select a proof or a reference without changing the saved frame of another proof. */
  function select(id) {
    const nextProof = players[id];
    if (!nextProof) {
      showDetails(root, id, select);
      highlight(id, removed);
      return;
    }
    if (active !== nextProof) {
      active = nextProof;
      bindProof();
    }
    const position = saved.get(id);
    show(position?.step ?? 0, position?.flipped ?? false);
  }

  /** Resume the last animated proof from a reference and focus its heading. */
  function resume() {
    select(active.proposition.id);
    get("heading").focus();
  }

  /** Visit the foundation construction in I.1 or return to the saved I.2 step. */
  function related() {
    select(active.proposition.id === "I.2" ? "I.1" : "I.2");
    get("heading").focus();
  }

  /** Render one frame, applying the removed postulate only where it is used. */
  function show(step, flipped) {
    const id = active.proposition.id;
    const relevant = !removed || toggles.has(removed);
    current = active.frame(step, flipped, relevant ? removed : "");
    saved.set(id, { step, flipped });
    showDetails(root, id, select);
    highlight(id, removed);
    get("construction").innerHTML = diagrams[id](current);
    get("caption").textContent = current.title;
    get("caption").setAttribute("data-blocked", String(current.blocked));
    get("explanation").textContent = current.explanation;
    get("impact").textContent = relevant ? current.impact : `${removed} is removed in I.2. I.1 does not use it.`;
    get("position").textContent = `Step ${step + 1} of ${active.lastStep + 1}`;
    get("progress").value = step + 1;
    get("back").disabled = step === 0;
    get("next").textContent = step === active.lastStep ? "Start proof ↻" : "Next step →";
    get("flip").disabled = !current.vertex;
    get("flip").setAttribute("aria-pressed", String(flipped));
    for (const [reason, link] of links) {
      link.classList.toggle("active", current.foundations.includes(reason));
      link.classList.toggle("removed", reason.id === removed);
    }
    for (const [key, toggle] of toggles) {
      toggle.setAttribute("aria-pressed", String(key === removed));
      toggle.textContent = key === removed ? `Restore ${key}` : `Remove ${key}`;
    }
  }

  /** Create a first-use link and, for a postulate, its removal control. */
  function addFoundation(reason) {
    /** Jump to the first direct use in this proof without changing the experiment. */
    function visit() {
      show(reason.steps[0], current.flipped);
    }

    /** Stop at the first affected step, including indirect uses, or restore in place. */
    function togglePostulate() {
      if (removed === reason.id) {
        removed = "";
        show(current.step, current.flipped);
      } else {
        removed = reason.id;
        const blocked = active.frame(active.lastStep, current.flipped, removed);
        show(blocked.visible + 1, current.flipped);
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

  /** Rebuild proof-specific labels and buttons only when changing players. */
  function bindProof() {
    const id = active.proposition.id;
    links.clear();
    toggles.clear();
    get("reasons").replaceChildren();
    get("postulates").replaceChildren();
    for (const reason of active.reasons) addFoundation(reason);
    get("given").textContent = active.given;
    get("construction").setAttribute("aria-label", active.heading);
    get("experiment").textContent = `Remove a postulate from ${id}`;
    get("resume").textContent = `Return to ${id}`;
    get("restart").textContent = `↻ Reset ${id}`;
    get("related").textContent = id === "I.2" ? "Review I.1" : saved.has("I.2") ? "Return to I.2" : "Open I.2";
    get("flip").textContent = "↕ Flip " + active.vertexLabel;
    get("later-proofs").textContent = `Later proofs that rely on ${id} include ${active.laterProofs.join(", ")}.`;
    get("progress").max = active.lastStep + 1;
  }

  /** Move one step toward the givens, stopping at the first frame. */
  function back() {
    show(Math.max(0, current.step - 1), current.flipped);
  }

  /** Advance the proof or replay it after the final frame. */
  function next() {
    show((current.step + 1) % (active.lastStep + 1), current.flipped);
  }

  /** Exchange the equilateral tips without changing the step. */
  function flip() {
    show(current.step, !current.flipped);
  }

  /** Clear the experiment and reset only the current proof's playback. */
  function restart() {
    removed = "";
    show(0, false);
  }

  const highlight = mountMap(root, select);
  get("resume").onclick = resume;
  get("related").onclick = related;
  get("back").onclick = back;
  get("next").onclick = next;
  get("flip").onclick = flip;
  get("restart").onclick = restart;
  saved.set("I.1", { step: players["I.1"].lastStep, flipped: false });
  select("I.1");
}
