# Function reference

Generated from JSDoc comments by `bash scripts/check.sh`.

## app/math/constructions.mjs

[`distance(a, b)`](../app/math/constructions.mjs#L4)

Return the Euclidean distance between finite points, rejecting overflow.

[`direction(a, b)`](../app/math/constructions.mjs#L13)

Compute a unit vector along a segment whose endpoints are distinguishable.

[`checkLength(value)`](../app/math/constructions.mjs#L21)

Require a strictly positive finite length with no implicit numeric conversion.

[`advance(origin, unit, length)`](../app/math/constructions.mjs#L26)

Move a point the given distance along a unit vector. Reject nonfinite results.

[`extendSegment(a, b, extra)`](../app/math/constructions.mjs#L39)

Continue AB beyond B by a given distance, keeping the original direction.
- **param** {object} a Start of the segment.
- **param** {object} b Endpoint to extend beyond.
- **param** {number} extra Positive distance measured from B.
- **returns** {object} New immutable endpoint.
- **throws** {RangeError} The direction or extension is degenerate.
- **throws** {TypeError} Coordinates are invalid or overflow.

[`rayCircle(origin, through, center, radius)`](../app/math/constructions.mjs#L56)

Intersect a closed ray with a circle by projecting its center onto the ray line.
- **param** {object} origin First point of the ray, included in the result if on the circle.
- **param** {object} through A second point defining the forward direction.
- **param** {object} center Center of the circle.
- **param** {number} radius Positive radius.
- **returns** {Array} Zero, one or two points, nearest first. Tangency gives one point.
- **throws** {RangeError} Radius, direction or distance is outside the supported range.
- **throws** {TypeError} A point has nonfinite coordinates.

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

## app/proofs/explorer.mjs

[`describeEntry(id)`](../app/proofs/explorer.mjs#L23)

Describe one map selection and its immediate neighbours in the proof catalogue.
- **param** {string} id Catalogue ID of the selected entry.
- **returns** {object} Node, explanatory text and IDs of proofs citing the node directly.
- **throws** {RangeError} The requested ID is unknown.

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

## app/proofs/playback.mjs

[`sequence(id, steps, uses)`](../app/proofs/playback.mjs#L10)

Pair the direct citations of one proof with its ordered steps and captions.
- **param** {string} id Catalogue ID of the proof.
- **param** {Array} steps Pairs of titles and explanatory text.
- **param** {object} uses First and subsequent uses of each direct prerequisite.
- **returns** {object} Immutable playback metadata and a function for reading each step.

[`describeUse(key)`](../app/proofs/playback.mjs#L16)

Attach local step indices to a direct prerequisite from the checked catalogue.

[`read(step, flipped, removed)`](../app/proofs/playback.mjs#L32)

Read one step and restrict the drawing to the last justified construction.
- **param** {number} step Zero-based index of the requested caption.
- **param** {boolean} flipped Choose the other equilateral vertex.
- **param** {string} removed A postulate used here, or an empty string.
- **returns** {object} Playback state, visible step and direct citations.
- **throws** {RangeError} The index or postulate is invalid for this proof.
- **throws** {TypeError} The crossing choice is not boolean.

## app/proofs/players.mjs

## app/proofs/transfer.mjs

[`constructTransfer(a, b, c, flipped)`](../app/proofs/transfer.mjs#L42)

Construct AL from point A and segment BC using Euclid I.2.
- **param** {object} a Start of the copied segment, distinct from B.
- **param** {object} b First endpoint of the original segment.
- **param** {object} c Second endpoint of the original segment, distinct from B.
- **param** {boolean} flipped Choose the opposite equilateral tip D.
- **returns** {object} Construction points, drawing extensions and both compass radii.
- **throws** {TypeError} Invalid point or non-boolean choice of D.
- **throws** {RangeError} A segment is degenerate or outside the supported numeric range.

[`frame(step, flipped, removed = "")`](../app/proofs/transfer.mjs#L62)

Return the selected I.2 frame, including only justified drawing instructions.

## app/proofs/triangle.mjs

[`frame(step, flipped, removed = "")`](../app/proofs/triangle.mjs#L49)

Describe one frame of I.1, with a zero-based step and a choice of intersection.
With P1 or P3 removed, show the last justified drawing for every blocked step.
- **param** {number} step Index from zero through lastStep.
- **param** {boolean} flipped Select the crossing below AB when true.
- **param** {string} removed Postulate ID, or an empty string for the complete proof.
- **returns** {object} Caption, dependencies, obstruction and visible geometry.
- **throws** {RangeError} The step or postulate is unknown.
- **throws** {TypeError} The intersection choice is not boolean.

## app/ui/details.mjs

[`showDetails(root, id, select)`](../app/ui/details.mjs#L12)

Render one selected catalogue entry, keeping the live construction mounted.
- **param** {Document} root Notebook page with a player and reference pane.
- **param** {string} id Valid catalogue ID to display.
- **param** {Function} select Open a connected node.
- **returns** {void} Updates the heading, reference links and player visibility.

[`addLinks(title, ids)`](../app/ui/details.mjs#L31)

Display a labelled group of links only when the relationship exists.

[`follow()`](../app/ui/details.mjs#L40)

Move focus to the new heading before the previous links disappear from use.

## app/ui/drawings.mjs

[`project({ x, y })`](../app/ui/drawings.mjs#L2)

Convert a Cartesian point to a coordinate pair in the 720 by 480 drawing.

[`mark([x, y], label, dx, dy)`](../app/ui/drawings.mjs#L7)

Draw a labeled point, offsetting its label away from the triangle.

[`circle([x, y], radius, color, fresh)`](../app/ui/drawings.mjs#L13)

Draw a compass stroke, animating only the newly added circle.

[`tick([x, y], [u, v])`](../app/ui/drawings.mjs#L19)

Draw a tick across the midpoint of a nonzero edge to denote equal length.

[`triangleDiagram(view)`](../app/ui/drawings.mjs#L25)

Create SVG for a trusted proof frame. All coordinates come from the model.

[`segment(start, end, style, fresh = false)`](../app/ui/drawings.mjs#L42)

Draw a segment between two projected points, optionally tracing the new stroke.

[`arc([x, y], radius, direction, fresh)`](../app/ui/drawings.mjs#L47)

Sweep the part of the D-centered circle that crosses both extensions at G and L.

[`transferDiagram(view)`](../app/ui/drawings.mjs#L55)

Render the two rays, compass marks and length comparisons of a validated I.2 frame.

## app/ui/map.mjs

[`placeColumn(nodes, x, w, h, margin, positions)`](../app/ui/map.mjs#L9)

Distribute a column of buttons evenly between its top and bottom margins.

[`layout()`](../app/ui/map.mjs#L17)

Lay out foundations and propositions in separate columns, ordered by prerequisite.

[`route(from, to)`](../app/ui/map.mjs#L31)

Route one arrow to its prerequisite, separating the ports of shared foundations.

[`mountMap(root, select)`](../app/ui/map.mjs#L47)

Create the master view from the catalogue. Native buttons retain keyboard focus.
- **param** {Document} root Notebook page with a map window and SVG arrow layer.
- **param** {Function} select Open a catalogue ID in the detail pane.
- **returns** {Function} Update selection and experiment highlights without rebuilding controls.

[`highlight(selected, removed)`](../app/ui/map.mjs#L85)

Mark the selected entry, its immediate connections and all affected proofs.

## app/ui/notebook.mjs

[`mount(root)`](../app/ui/notebook.mjs#L14)

Connect the map, reference pane and proof players to a notebook document.
Each proof keeps its step and orientation. One postulate experiment spans the map.
- **param** {Document} root Notebook page containing the map and playback controls.
- **returns** {void} Opens the completed I.1 preview.

[`get(id)`](../app/ui/notebook.mjs#L23)

Look up a required control in the notebook document by its unique ID.

[`select(id)`](../app/ui/notebook.mjs#L28)

Select a proof or a reference without changing the saved frame of another proof.

[`resume()`](../app/ui/notebook.mjs#L44)

Resume the last animated proof from a reference and focus its heading.

[`related()`](../app/ui/notebook.mjs#L50)

Visit the foundation construction in I.1 or return to the saved I.2 step.

[`show(step, flipped)`](../app/ui/notebook.mjs#L56)

Render one frame, applying the removed postulate only where it is used.

[`addFoundation(reason)`](../app/ui/notebook.mjs#L85)

Create a first-use link and, for a postulate, its removal control.

[`visit()`](../app/ui/notebook.mjs#L87)

Jump to the first direct use in this proof without changing the experiment.

[`togglePostulate()`](../app/ui/notebook.mjs#L92)

Stop at the first affected step, including indirect uses, or restore in place.

[`bindProof()`](../app/ui/notebook.mjs#L120)

Rebuild proof-specific labels and buttons only when changing players.

[`back()`](../app/ui/notebook.mjs#L139)

Move one step toward the givens, stopping at the first frame.

[`next()`](../app/ui/notebook.mjs#L144)

Advance the proof or replay it after the final frame.

[`flip()`](../app/ui/notebook.mjs#L149)

Exchange the equilateral tips without changing the step.

[`restart()`](../app/ui/notebook.mjs#L154)

Clear the experiment and reset only the current proof's playback.

## app/ui/viewport.mjs

[`bindViewport(root)`](../app/ui/viewport.mjs#L6)

Bind zoom, drag and keyboard panning to the scrollable map window.
- **param** {Document} root Notebook page containing the map and its toolbar.
- **returns** {void} Initialises the fitted view at 100 percent.

[`resize(value)`](../app/ui/viewport.mjs#L16)

Resize the map around its visible center and let the viewport clamp scrolling.

[`enlarge()`](../app/ui/viewport.mjs#L32)

Increase map scale by 25 percentage points.

[`shrink()`](../app/ui/viewport.mjs#L37)

Decrease map scale by 25 percentage points.

[`reset()`](../app/ui/viewport.mjs#L42)

Return to the entire catalogue regardless of the previous pan.

[`start(event)`](../app/ui/viewport.mjs#L49)

Capture one primary drag on the background, leaving node clicks intact.

[`move(event)`](../app/ui/viewport.mjs#L56)

Follow the captured pointer while it moves across the zoomed map.

[`stop(event)`](../app/ui/viewport.mjs#L64)

Forget the pointer on release, cancellation or loss of pointer capture.

[`navigate(event)`](../app/ui/viewport.mjs#L69)

Handle local pan and zoom keys while preserving browser shortcuts and Tab.

## tests/book-one.test.mjs

[`checkCitations()`](../tests/book-one.test.mjs#L6)

Check each category and the direct citations of the first three propositions.

[`checkDependents()`](../tests/book-one.test.mjs#L18)

Follow indirect uses without counting the same proof more than once.

## tests/constructions.test.mjs

[`extendInDirection()`](../tests/constructions.test.mjs#L10)

Check extensions on horizontal, vertical, diagonal and reversed segments.

[`checkIntersections()`](../tests/constructions.test.mjs#L21)

Test secants, tangents, lines that miss and intersections behind the origin.

[`checkScale()`](../tests/constructions.test.mjs#L35)

Check an oblique tangent and verify a large radius without overflowing its square.

[`rejectBadConstructions()`](../tests/constructions.test.mjs#L45)

Reject invalid points, zero directions, impossible lengths and precision loss.

## tests/explorer.test.mjs

[`verifyEntries()`](../tests/explorer.test.mjs#L7)

Verify that every note describes a known node and links back only to direct users.

## tests/fixture.mjs

[`append(child)`](../tests/fixture.mjs#L5)

Record a child in insertion order for the navigation tests.

[`setValue(key, value)`](../tests/fixture.mjs#L10)

Store an attribute or class flag on the test object for later inspection.

[`replaceChildren()`](../tests/fixture.mjs#L15)

Empty a group of reference links before displaying a new entry.

[`focus()`](../tests/fixture.mjs#L20)

Track whether a keyboard user has been moved to the new heading.

[`createElement()`](../tests/fixture.mjs#L25)

Make a minimal control with the DOM operations used by the notebook.

[`notebook()`](../tests/fixture.mjs#L34)

Mount the real application against controls identified by the page's actual IDs.

[`getElementById(id)`](../tests/fixture.mjs#L42)

Retrieve a fixture control, leaving missing page IDs undefined.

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

## tests/map.test.mjs

[`nodeButtons(ui)`](../tests/map.test.mjs#L7)

Index the fixture's map buttons by their visible catalogue IDs.

[`checkMap()`](../tests/map.test.mjs#L14)

Check one button per entry and one correctly highlighted arrow per direct citation.

[`followChain()`](../tests/map.test.mjs#L41)

Follow I.3 to I.2 and I.1, then visit a foundation without losing playback state.

[`showEffects()`](../tests/map.test.mjs#L69)

Verify blocked labels and removal styling across navigation and restoration.

[`playTransfer()`](../tests/map.test.mjs#L90)

Play all of I.2, compare its two solutions and resume after visiting I.1.

[`transferExperiment()`](../tests/map.test.mjs#L142)

Keep the global experiment consistent when changing proofs or visiting a reference.

## tests/notebook.test.mjs

[`walkProof()`](../tests/notebook.test.mjs#L6)

Walk all six frames, reverse, flip and reset the actual proof model.

[`drawing()`](../tests/notebook.test.mjs#L9)

Read the SVG after the most recent interaction.

[`visitFoundations()`](../tests/notebook.test.mjs#L49)

Selecting a foundation navigates to its first use and highlights it.

[`experimentWithPostulates()`](../tests/notebook.test.mjs#L62)

Check navigation, restoration and reset while a postulate is missing.

[`checkProofMap()`](../tests/notebook.test.mjs#L107)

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

## tests/transfer.test.mjs

[`close(left, right)`](../tests/transfer.test.mjs#L8)

Compare two lengths within the accumulated error of the geometric constructions.

[`checkTransfer()`](../tests/transfer.test.mjs#L13)

Verify equal radii, collinearity and the subtraction argument over rotated bases.

[`rejectBadTransfer()`](../tests/transfer.test.mjs#L33)

Refuse a missing base, zero-length given segment or invalid crossing choice.

[`checkTransferSteps()`](../tests/transfer.test.mjs#L45)

Validate every visible step and distinguish direct from inherited uses of P3.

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

## tests/viewport.test.mjs

[`preventDefault()`](../tests/viewport.test.mjs#L6)

Mark a synthetic keyboard event as consumed by the focused map.

[`key(panel, key, modifiers = {})`](../tests/viewport.test.mjs#L11)

Dispatch a key with optional modifiers and report whether it was handled.

[`checkZoom()`](../tests/viewport.test.mjs#L18)

Check centered zoom, limits and recovery from a displaced viewport.

[`checkKeys()`](../tests/viewport.test.mjs#L40)

Verify local keyboard movement and preserve page navigation and browser shortcuts.

[`closest()`](../tests/viewport.test.mjs#L62)

Simulate the nearest button only when the pointer starts on a node.

[`capture(id)`](../tests/viewport.test.mjs#L67)

Record the one pointer ID owned by a drag.

[`checkDrag()`](../tests/viewport.test.mjs#L72)

Drag the zoomed background and reject secondary pointers and button drags.

## scripts/reference.mjs
