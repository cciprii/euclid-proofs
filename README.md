# Euclid’s Elements · Proof notebook

Follow a construction one step at a time and see which earlier ideas justify it.
The notebook animates **Book I, Proposition 1** and records the dependencies of
I.1 through I.3. The first construction starts with a given segment AB and
builds an equilateral triangle on it. Try moving C to the other
intersection and checking which parts of the argument change.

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

The finished construction appears first. Select **Start proof** to begin with AB.
Try **Remove P3** or **Remove P1** to see how far the construction can go
without that postulate. Use the [walkthrough](docs/manual.md) for all controls.

## Verify the work

On Linux with Bash and Node.js 24, run the following from the repository root.

```bash
bash scripts/check.sh
```

The script uses Node's built-in test runner. On Linux systems without a
`node` command it can also use the Node runtime bundled in
`/usr/share/code/code` if that runtime supports the same test flags.
No npm packages are required. To run just the geometry tests with Node.js 24,
use `node --test tests/plane.test.mjs`.

The check runs unit and integration tests, prints per-module results, writes
[LCOV data](reports/coverage.info) and regenerates the [function reference](docs/reference.md).
Every function, including test helpers and event handlers, uses a named
declaration with a JSDoc comment directly above it. The check rejects missing
comments on these declarations. It also fails if line, branch or function
coverage falls below 99% across the application modules in `app/`. Tests check
malformed inputs, geometric invariants, graph structure, the order of the proof
and interactions using a small DOM substitute.
Coverage excludes static markup, styles and development scripts. Browser layout
and animation timing need a separate visual check.

## How the proof works

1. [Geometry](app/math/plane.mjs) validates the endpoints. Rotating the base
   vector by a quarter turn and scaling it by √3/2 gives the displacement
   from the midpoint to either intersection.
2. [Proof logic](app/proofs/triangle.mjs) specifies which objects appear and
   which foundations justify each step. The argument uses equal radii and
   equality with a shared length. The coordinate calculation positions the
   drawing independently of that argument.
3. [Interface](app/ui/notebook.mjs) projects the geometry into the diagram and
   keeps the proof map, caption and navigation synchronized.

## Reading the dependency graph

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
