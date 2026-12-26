# Euclid’s Elements · Proof notebook

Follow a construction one step at a time and see which earlier ideas justify it.
The interactive map connects the first three propositions of Book I to seven
foundations. **I.1** opens an animated construction of an equilateral triangle.
**I.2** copies a segment to a given point in eight steps. **I.3** opens
reading notes with links to its prerequisites.

![The ten entries and sixteen arrows in the proof map](docs/proof-map.svg)

## Run locally

Use a current browser with JavaScript enabled and Python 3.9 or later. No package
installation, account or external service is needed to run the app.

```bash
git clone https://github.com/cciprii/euclid-proofs.git
cd euclid-proofs
python3 -m http.server 8000 --bind 127.0.0.1 --directory app
```

If you already have this repository, start in its root and run only the last
command. Visit [http://127.0.0.1:8000](http://127.0.0.1:8000) while the terminal
is open. Press **Ctrl+C** there to stop the server. If the port is busy, replace
8000 with 8001 in both the command and the address. Opening the HTML file
directly can prevent the browser from loading the modules.

Select **I.2** in the map and press **Next step** twice. At the equilateral
triangle, choose **Review I.1**. Select **Return to I.2** to continue from
the same step. Try **Remove P2** to see which constructions remain possible
without extending a segment. Use the [walkthrough](docs/manual.md) for all controls.

## Verify the work

On Linux with Bash and Node.js 24, run the following from the repository root.

```bash
bash scripts/check.sh
```

The script uses Node's built-in test runner. On Linux systems without a
`node` command it can also use the Node runtime bundled in
`/usr/share/code/code` if that runtime supports the same test flags.
No npm packages are required. To run just the geometry tests with Node.js 24,
use `node --test tests/plane.test.mjs tests/constructions.test.mjs`.

The check runs unit and integration tests, prints per-module results, writes
[LCOV data](reports/coverage.info) and regenerates the [function reference](docs/reference.md).
Every function, including test helpers and event handlers, uses a named
declaration with a JSDoc comment directly above it. The check rejects missing
comments on these declarations. It also fails if line, branch or function
coverage falls below 99% across the application modules in `app/`. Tests check
malformed inputs, geometric invariants, graph structure, the order of the proof
and interactions using a small DOM substitute. The map tests exercise all ten
selections, reference links, removal effects, zoom, keyboard controls and dragging.
Coverage excludes static markup, styles and development scripts. Browser layout
and animation timing need a separate visual check.

## How the proof works

1. [Geometry](app/math/plane.mjs) validates the endpoints. Rotating the base
   vector by a quarter turn and scaling it by √3/2 gives the displacement
   from the midpoint to either intersection. The [construction helpers](app/math/constructions.mjs)
   extend a segment by a specified length and compute ray–circle intersections
   in order of distance from the ray origin.
2. [Playback](app/proofs/playback.mjs) checks each step and identifies the
   earliest direct or inherited use of a removed postulate. [I.1](app/proofs/triangle.mjs)
   supplies the equilateral construction. [I.2](app/proofs/transfer.mjs)
   locates G and L by intersecting the rays with the compass circles. The
   equality AL = BC follows by subtracting equal sides from equal radii.
3. The [notebook](app/ui/notebook.mjs) remembers the step and crossing of each
   proof until the page reloads. It uses [SVG drawings](app/ui/drawings.mjs) and
   keeps the [map](app/ui/map.mjs), [detail pane](app/ui/details.mjs) and
   navigation synchronized. The [viewport](app/ui/viewport.mjs) handles zoom
   and panning independently of proof playback.

## Reading the dependency graph

The master view uses a button for each entry and a directed SVG arrow for
each citation. Select a node to highlight its incoming and outgoing arrows.
Use **+** and **−** to zoom, drag the background to pan, and press **Fit** to
reset. Keyboard controls and the postulate experiment are described in the
[manual](docs/manual.md).

The [Book I catalogue](app/proofs/book-one.mjs) uses stable IDs for postulates
(`P`), definitions (`D`), common notions (`CN`) and propositions (`I.`). A proof's
`requires` array lists its direct citations. Follow **I.3 → I.2 → I.1** to see
why I.3 relies indirectly on I.1. A given segment belongs to a particular
construction, so it stays separate from the shared foundations.

The [graph builder](app/proofs/graph.mjs) rejects malformed entries, duplicate
IDs, repeated edges, unknown prerequisites and cycles. It orders the nodes
with prerequisites first. `bookOne.get("I.3")` looks up a single record.
`bookOne.dependents("I.1")` returns the later proofs that need I.1 directly
or indirectly, counting each proof once.

The text and drawings are original explanations of the construction. The
mathematical reference is [Euclid, Elements I.1, edited by David E. Joyce](https://mathcs.clarku.edu/~djoyce/java/elements/bookI/propI1.html).
The notebook calls out the assumption that the circles intersect. Direct
citations for [I.2](https://mathcs.clarku.edu/~djoyce/java/elements/bookI/propI2.html)
and [I.3](https://mathcs.clarku.edu/~djoyce/java/elements/bookI/propI3.html)
follow the marginal references in the same edition.
