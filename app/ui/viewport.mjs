/**
 * Bind zoom, drag and keyboard panning to the scrollable map window.
 * @param {Document} root Notebook page containing the map and its toolbar.
 * @returns {void} Initialises the fitted view at 100 percent.
 */
export function bindViewport(root) {
  const panel = root.getElementById("map-window");
  const world = root.getElementById("map-world");
  const minus = root.getElementById("zoom-out");
  const plus = root.getElementById("zoom-in");
  const fit = root.getElementById("fit");
  let zoom = 100;
  let drag = null;

  /** Resize the map around its visible center and let the viewport clamp scrolling. */
  function resize(value) {
    const next = Math.max(100, Math.min(250, value));
    const ratio = next / zoom;
    const x = panel.scrollLeft + panel.clientWidth / 2;
    const y = panel.scrollTop + panel.clientHeight / 2;
    zoom = next;
    world.style.width = zoom + "%";
    panel.scrollLeft = x * ratio - panel.clientWidth / 2;
    panel.scrollTop = y * ratio - panel.clientHeight / 2;
    panel.classList.toggle("zoomed", zoom > 100);
    minus.disabled = zoom === 100;
    plus.disabled = zoom === 250;
    root.getElementById("scale").textContent = zoom + "%";
  }

  /** Increase map scale by 25 percentage points. */
  function enlarge() {
    resize(zoom + 25);
  }

  /** Decrease map scale by 25 percentage points. */
  function shrink() {
    resize(zoom - 25);
  }

  /** Return to the entire catalogue regardless of the previous pan. */
  function reset() {
    resize(100);
    panel.scrollLeft = 0;
    panel.scrollTop = 0;
  }

  /** Capture one primary drag on the background, leaving node clicks intact. */
  function start(event) {
    if (zoom === 100 || event.button !== 0 || drag || event.target.closest("button")) return;
    drag = { id: event.pointerId, x: event.clientX + panel.scrollLeft, y: event.clientY + panel.scrollTop };
    panel.setPointerCapture(event.pointerId);
  }

  /** Follow the captured pointer while it moves across the zoomed map. */
  function move(event) {
    if (drag && drag.id === event.pointerId) {
      panel.scrollLeft = drag.x - event.clientX;
      panel.scrollTop = drag.y - event.clientY;
    }
  }

  /** Forget the pointer on release, cancellation or loss of pointer capture. */
  function stop(event) {
    if (drag && drag.id === event.pointerId) drag = null;
  }

  /** Handle local pan and zoom keys while preserving browser shortcuts and Tab. */
  function navigate(event) {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    switch (event.key) {
      case "ArrowLeft": panel.scrollLeft -= 48; break;
      case "ArrowRight": panel.scrollLeft += 48; break;
      case "ArrowUp": panel.scrollTop -= 48; break;
      case "ArrowDown": panel.scrollTop += 48; break;
      case "+": case "=": enlarge(); break;
      case "-": shrink(); break;
      case "0": reset(); break;
      default: return;
    }
    event.preventDefault();
  }

  minus.onclick = shrink;
  plus.onclick = enlarge;
  fit.onclick = reset;
  panel.onkeydown = navigate;
  panel.onpointerdown = start;
  panel.onpointermove = move;
  panel.onpointerup = panel.onpointercancel = panel.onlostpointercapture = stop;
  reset();
}
