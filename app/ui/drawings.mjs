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
export function triangleDiagram(view) {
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

/** Draw a segment between two projected points, optionally tracing the new stroke. */
function segment(start, end, style, fresh = false) {
  return `<path class="${style}${fresh ? " draw" : ""}" pathLength="1" d="M${start} L${end}"/>`;
}

/** Sweep the part of the D-centered circle that crosses both extensions at G and L. */
function arc([x, y], radius, direction, fresh) {
  const r = radius * 102;
  const edge = y + direction * r * 0.6;
  return `<path class="compass clay${fresh ? " draw" : ""}" pathLength="1"
    d="M${x + 0.8 * r} ${edge} A${r} ${r} 0 0 ${direction > 0 ? 1 : 0} ${x - 0.8 * r} ${edge}"/>`;
}

/** Render the two rays, compass marks and length comparisons of a validated I.2 frame. */
export function transferDiagram(view) {
  const [a, b, c, d, g, l] = [view.a, view.b, view.c, view.d, view.g, view.l].map(project);
  const side = view.flipped ? -1 : 1;
  return [
    view.firstCircle && circle(b, view.bc, "teal", view.step === 4),
    view.secondCircle && arc(d, view.dg, side, view.step === 5),
    view.joined && segment(a, b, "base", view.step === 1),
    view.vertex && segment(d, a, "base", view.step === 2),
    view.vertex && segment(d, b, "base", view.step === 2),
    view.extended && segment(a, project(view.endA), "extension", view.step === 3),
    view.extended && segment(b, project(view.endB), "extension", view.step === 3),
    segment(b, c, "original"),
    view.firstCircle && segment(b, g, "radius"),
    view.secondCircle && segment(a, l, "copy", view.step === 5),
    view.subtract && tick(a, l),
    view.subtract && !view.equal && tick(b, g),
    view.equal && tick(b, c),
    mark(a, "A", -22, -side * 12), mark(b, "B", -14, side * 26),
    mark(c, "C", 29, 32),
    view.vertex && mark(d, "D", 0, -side * 24),
    view.firstCircle && mark(g, "G", 30, side * 15),
    view.secondCircle && mark(l, "L", -30, side * 15),
  ].filter(Boolean).join("");
}
