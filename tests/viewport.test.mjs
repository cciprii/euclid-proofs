import test from "node:test";
import assert from "node:assert/strict";
import { notebook } from "./fixture.mjs";

/** Mark a synthetic keyboard event as consumed by the focused map. */
function preventDefault() {
  this.consumed = true;
}

/** Dispatch a key with optional modifiers and report whether it was handled. */
function key(panel, key, modifiers = {}) {
  const event = { key, preventDefault, ...modifiers };
  panel.onkeydown(event);
  return Boolean(event.consumed);
}

/** Check centered zoom, limits and recovery from a displaced viewport. */
function checkZoom() {
  const ui = notebook();
  const panel = ui["map-window"];
  assert.ok(ui["zoom-out"].disabled);
  ui["zoom-in"].onclick();
  assert.equal(ui["map-world"].style.width, "125%");
  assert.equal(panel.scrollLeft, 60);
  assert.equal(panel.scrollTop, 58.25);
  for (let i = 0; i < 10; i++) key(panel, "+");
  assert.equal(ui.scale.textContent, "250%");
  assert.ok(ui["zoom-in"].disabled);
  ui["zoom-out"].onclick();
  assert.equal(ui.scale.textContent, "225%");
  ui.fit.onclick();
  assert.equal(panel.scrollLeft, 0);
  assert.equal(panel.scrollTop, 0);
  key(panel, "-");
  assert.equal(ui.scale.textContent, "100%");
}
test("zoom stays between fit and 250% and keeps the center visible", checkZoom);

/** Verify local keyboard movement and preserve page navigation and browser shortcuts. */
function checkKeys() {
  const ui = notebook();
  const panel = ui["map-window"];
  for (const modifier of ["ctrlKey", "metaKey", "altKey"]) {
    assert.equal(key(panel, "+", { [modifier]: true }), false);
  }
  assert.equal(key(panel, "Tab"), false);
  assert.ok(key(panel, "="));
  key(panel, "ArrowRight");
  key(panel, "ArrowUp");
  assert.equal(panel.scrollLeft, 108);
  assert.equal(panel.scrollTop, 10.25);
  key(panel, "ArrowDown");
  key(panel, "ArrowLeft");
  assert.equal(panel.scrollLeft, 60);
  assert.equal(panel.scrollTop, 58.25);
  key(panel, "0");
  assert.equal(panel.classList.zoomed, false);
}
test("keyboard commands pan and fit without intercepting browser shortcuts", checkKeys);

/** Simulate the nearest button only when the pointer starts on a node. */
function closest() {
  return this.isButton;
}

/** Record the one pointer ID owned by a drag. */
function capture(id) {
  this.captured = id;
}

/** Drag the zoomed background and reject secondary pointers and button drags. */
function checkDrag() {
  const ui = notebook();
  const panel = ui["map-window"];
  panel.setPointerCapture = capture;
  const down = { pointerId: 5, button: 0, clientX: 120, clientY: 100, target: { closest } };
  panel.onpointerdown(down);
  assert.equal(panel.captured, undefined);
  ui["zoom-in"].onclick();
  panel.onpointerdown({ ...down, button: 2 });
  panel.onpointerdown({ ...down, target: { closest, isButton: true } });
  assert.equal(panel.captured, undefined);
  panel.onpointerdown(down);
  panel.onpointerdown({ ...down, pointerId: 6 });
  assert.equal(panel.captured, 5);
  panel.onpointermove({ pointerId: 6 });
  panel.onpointerup({ pointerId: 6 });
  panel.onpointermove({ pointerId: 5, clientX: 100, clientY: 110 });
  assert.equal(panel.scrollLeft, 80);
  assert.equal(panel.scrollTop, 48.25);
  panel.onpointercancel(down);
  panel.onlostpointercapture(down);
  panel.onpointermove(down);
  assert.equal(panel.scrollLeft, 80);
}
test("pointer capture isolates a drag from other inputs and handles cancellation", checkDrag);
