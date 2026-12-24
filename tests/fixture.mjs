import { readFileSync } from "node:fs";
import { mount } from "../app/ui/notebook.mjs";

/** Record a child in insertion order for the navigation tests. */
function append(child) {
  this.children.push(child);
}

/** Store an attribute or class flag on the test object for later inspection. */
function setValue(key, value) {
  this[key] = value;
}

/** Empty a group of reference links before displaying a new entry. */
function replaceChildren() {
  this.children = [];
}

/** Track whether a keyboard user has been moved to the new heading. */
function focus() {
  this.focused = true;
}

/** Make a minimal control with the DOM operations used by the notebook. */
function createElement() {
  return {
    children: [], append, replaceChildren, focus, setAttribute: setValue,
    style: {}, classList: { toggle: setValue },
    scrollLeft: 0, scrollTop: 0, clientWidth: 480, clientHeight: 466,
  };
}

/** Mount the real application against controls identified by the page's actual IDs. */
export function notebook() {
  const html = readFileSync(new URL("../app/index.html", import.meta.url), "utf8");
  const elements = {};
  for (const [, id] of html.matchAll(/\bid="([^"]+)"/g)) {
    elements[id] = createElement();
  }

  /** Retrieve a fixture control, leaving missing page IDs undefined. */
  function getElementById(id) {
    return elements[id];
  }

  mount({ getElementById, createElement, createElementNS: createElement });
  return elements;
}
