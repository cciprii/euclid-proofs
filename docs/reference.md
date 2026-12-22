# Function reference

Generated from JSDoc comments by `bash scripts/check.sh`.

## app/math/plane.mjs

[`point(x, y)`](../app/math/plane.mjs#L8)

Make an immutable 2D point from finite numeric coordinates.
- **param** {number} x Horizontal coordinate.
- **param** {number} y Vertical coordinate.
- **returns** {{x: number, y: number}} Frozen Cartesian point.
- **throws** {TypeError} Either coordinate is missing, nonnumeric or nonfinite.

[`equilateralTips(a, b)`](../app/math/plane.mjs#L23)

Find both possible tips of an equilateral triangle on the directed segment AB.
- **param** {{x: number, y: number}} a First endpoint.
- **param** {{x: number, y: number}} b Second endpoint.
- **returns** {Array} The left and right tips relative to the direction from A to B.
- **throws** {TypeError} An input or computed coordinate is invalid.
- **throws** {RangeError} The segment length is too small or overflows.

## app/proofs/triangle.mjs

[`frame(step, flipped, removed = "")`](../app/proofs/triangle.mjs#L38)

Describe one frame of I.1, with a zero-based step and a choice of intersection.
With P1 or P3 removed, show the last justified drawing for every blocked step.
- **param** {number} step Index from zero through lastStep.
- **param** {boolean} flipped Select the crossing below AB when true.
- **param** {string} removed Postulate ID, or an empty string for the complete proof.
- **returns** {object} Caption, dependencies, obstruction and visible geometry.
- **throws** {RangeError} The step or postulate is unknown.
- **throws** {TypeError} The intersection choice is not boolean.

## app/ui/notebook.mjs

[`project({ x, y })`](../app/ui/notebook.mjs#L4)

Convert a Cartesian point to a coordinate pair in the 720 by 480 drawing.

[`mark([x, y], label, dx, dy)`](../app/ui/notebook.mjs#L9)

Draw a labeled point, offsetting its label away from the triangle.

[`circle([x, y], radius, color, fresh)`](../app/ui/notebook.mjs#L15)

Draw a compass stroke, animating only the newly added circle.

[`tick([x, y], [u, v])`](../app/ui/notebook.mjs#L21)

Draw a tick across the midpoint of a nonzero edge to denote equal length.

[`diagram(view)`](../app/ui/notebook.mjs#L27)

Create SVG for a trusted proof frame. All coordinates come from the model.

[`mount(root)`](../app/ui/notebook.mjs#L48)

Bind navigation and the postulate experiment to a notebook document.
- **param** {Document} root Page containing the proof map and diagram controls.
- **returns** {void} Displays the completed construction on initial load.

[`get(id)`](../app/ui/notebook.mjs#L54)

Look up a required control in the notebook document by its unique ID.

[`show(step, flipped, removed = current.removed)`](../app/ui/notebook.mjs#L59)

Render a step and retain the current experiment unless explicitly changed.

[`addFoundation(reason)`](../app/ui/notebook.mjs#L83)

Create a foundation link and, for a postulate, its removal control.

[`visit()`](../app/ui/notebook.mjs#L85)

Jump to this foundation's earliest use without changing the experiment.

[`togglePostulate()`](../app/ui/notebook.mjs#L90)

Remove this postulate at its first use, or restore it in the current frame.

[`back()`](../app/ui/notebook.mjs#L112)

Move one step toward the given segment, stopping at the first frame.

[`next()`](../app/ui/notebook.mjs#L117)

Advance the proof or replay it after the final frame.

[`flip()`](../app/ui/notebook.mjs#L122)

Exchange the two possible intersections without changing the step.

[`restart()`](../app/ui/notebook.mjs#L127)

Return to the given segment with both postulates and the upper crossing.

## tests/notebook.test.mjs

[`append(child)`](../tests/notebook.test.mjs#L7)

Record a child in insertion order for the navigation tests.

[`setValue(key, value)`](../tests/notebook.test.mjs#L12)

Store an attribute or class flag on the test object for later inspection.

[`createElement()`](../tests/notebook.test.mjs#L17)

Make a minimal control with the DOM operations used by the notebook.

[`notebook()`](../tests/notebook.test.mjs#L22)

Mount the real application against controls identified by the page's actual IDs.

[`getElementById(id)`](../tests/notebook.test.mjs#L30)

Retrieve a fixture control, leaving missing page IDs undefined.

[`walkProof()`](../tests/notebook.test.mjs#L39)

Walk all six frames, reverse, flip and reset the actual proof model.

[`drawing()`](../tests/notebook.test.mjs#L42)

Read the SVG after the most recent interaction.

[`visitFoundations()`](../tests/notebook.test.mjs#L82)

Selecting a foundation navigates to its first use and highlights it.

[`experimentWithPostulates()`](../tests/notebook.test.mjs#L95)

Check navigation, restoration and reset while a postulate is missing.

## tests/plane.test.mjs

[`validatePoints()`](../tests/plane.test.mjs#L6)

Points are immutable and coordinates cannot be coerced.

[`rejectInvalidSegments()`](../tests/plane.test.mjs#L17)

Reject malformed and degenerate segments before constructing.

[`checkHorizontalBase()`](../tests/plane.test.mjs#L30)

A horizontal base has two mirrored tips.

[`verifyLengthsAndOrientation()`](../tests/plane.test.mjs#L38)

Both tips preserve side lengths and orientation for 80 different bases.

## tests/triangle.test.mjs

[`verifySequence()`](../tests/triangle.test.mjs#L6)

The construction reveals each object only after its prerequisites.

[`compareCrossings()`](../tests/triangle.test.mjs#L19)

Flipping selects the other crossing without changing the base or radius.

[`rejectInvalidFrames()`](../tests/triangle.test.mjs#L31)

Reject invalid step indices and intersection choices.

[`checkFoundations()`](../tests/triangle.test.mjs#L42)

Each foundation has a unique ID and a valid first use.

[`verifyRemoval()`](../tests/triangle.test.mjs#L56)

Verify every frame on both sides of AB with each postulate removed.

[`rejectInvalidRemoval()`](../tests/triangle.test.mjs#L76)

Reject definitions, common notions and unknown or malformed postulate IDs.

## scripts/reference.mjs
