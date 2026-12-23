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

## app/proofs/book-one.mjs

## app/proofs/graph.mjs

[`readNode(entry)`](../app/proofs/graph.mjs#L15)

Validate a Book I entry and copy the data so its author cannot change the graph.
- **param** {object} entry A stable ID, display name and ordered list of prerequisite IDs.
- **returns** {object} Immutable node with its kind derived from the ID prefix.
- **throws** {TypeError} The entry has a malformed field.
- **throws** {RangeError} A foundation has prerequisites or an edge is repeated.

[`orderNodes(nodes)`](../app/proofs/graph.mjs#L38)

Order nodes from foundations to proofs by counting unsatisfied prerequisites.
- **param** {Map} nodes Unique nodes indexed by ID, in catalogue order.
- **returns** {Array} Frozen list with each prerequisite before every proof that uses it.
- **throws** {TypeError} A prerequisite ID is not a string.
- **throws** {RangeError} An edge points outside the catalogue or a cycle prevents ordering.

[`createGraph(entries)`](../app/proofs/graph.mjs#L74)

Build a directed graph whose edges point from proofs to their prerequisites.
- **param** {Array} entries Nonempty list of Book I records in any order.
- **returns** {object} Read-only nodes in prerequisite order, ID lookup and dependent lookup.
- **throws** {TypeError} The catalogue or one of its records is malformed.
- **throws** {RangeError} IDs or edges repeat, a reference is missing or a cycle exists.

[`get(id)`](../app/proofs/graph.mjs#L85)

Return the immutable node with this ID, throwing RangeError for an unknown ID.

[`dependents(id)`](../app/proofs/graph.mjs#L96)

Find every proof that directly or indirectly needs a given node, once each.
- **param** {string} id A known proof or foundation ID.
- **returns** {Array} Dependent IDs in prerequisite order, excluding the starting node.
- **throws** {RangeError} The starting node is unknown.

## app/proofs/triangle.mjs

[`describeUse(id)`](../app/proofs/triangle.mjs#L32)

Attach the local steps of I.1 to a direct prerequisite from the checked catalogue.

[`frame(step, flipped, removed = "")`](../app/proofs/triangle.mjs#L54)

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

[`back()`](../app/ui/notebook.mjs#L115)

Move one step toward the given segment, stopping at the first frame.

[`next()`](../app/ui/notebook.mjs#L120)

Advance the proof or replay it after the final frame.

[`flip()`](../app/ui/notebook.mjs#L125)

Exchange the two possible intersections without changing the step.

[`restart()`](../app/ui/notebook.mjs#L130)

Return to the given segment with both postulates and the upper crossing.

## tests/book-one.test.mjs

[`checkCitations()`](../tests/book-one.test.mjs#L6)

Check each category and the direct citations of the first three propositions.

[`checkDependents()`](../tests/book-one.test.mjs#L18)

Follow indirect uses without counting the same proof more than once.

## tests/graph.test.mjs

[`entry(id, requires = [])`](../tests/graph.test.mjs#L6)

Make a fresh catalogue record for a dependency test.

[`orderSharedProofs()`](../tests/graph.test.mjs#L11)

Verify that a shared prerequisite occurs once and precedes both of its users.

[`isolateData()`](../tests/graph.test.mjs#L30)

Editing the supplied catalogue or a returned result must leave the graph intact.

[`rejectBadData()`](../tests/graph.test.mjs#L47)

Reject incomplete records, misspelled or ambiguous IDs and malformed lookups.

[`rejectBadEdges()`](../tests/graph.test.mjs#L62)

Reject repeated IDs, invalid foundation edges, missing nodes and repeated edges.

[`rejectCycles()`](../tests/graph.test.mjs#L74)

Detect self-reference and longer cycles even when an independent proof is valid.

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

[`checkProofMap()`](../tests/notebook.test.mjs#L140)

Verify that the sidebar renders catalogue IDs, direct prerequisites and indirect uses.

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

[`verifyRemoval()`](../tests/triangle.test.mjs#L58)

Verify every frame on both sides of AB with each postulate removed.

[`rejectInvalidRemoval()`](../tests/triangle.test.mjs#L78)

Reject definitions, common notions and unknown or malformed postulate IDs.

## scripts/reference.mjs
