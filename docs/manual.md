# Using the proof notebook

## Walk through I.1

1. [Start the app](../README.md#run-locally). The preview shows the completed
   triangle. The short mark on each edge means that the three lengths agree.
2. Select **Start proof**. The first step shows only the given segment AB.
   **Back** is disabled at the beginning.
3. Select **Next step** twice. A teal circle centered at A appears first.
   A second circle centered at B passes through A. Both use the same radius.
4. Advance once more. C marks one of the two intersections. Choose **Flip C**
   to use the other one. This control is available whenever C is visible.
5. Advance to join C to both endpoints. Each new edge is a radius of one of
   the two circles. Use **Back** to compare the drawings.
6. Advance to the conclusion. Compare AB, AC and BC. Flip C again to see
   which lengths change. All three are still equal, since the base and the
   two compass openings stayed the same.

![Two choices of C on the same base](intersections.svg)

## Follow a dependency

The proof map sits beside the drawing on wide screens and below it on narrow
screens. **Given · Segment AB** identifies the starting object. You can still
see AB when P1 is removed because it was supplied with the problem.

Each arrow leads from the proposition to a foundation it uses. Select
a foundation to jump to its first use. The highlighted entries show all the
foundations used at that step.

| Entry | Meaning | First step |
| --- | --- | --- |
| P3 | Postulate 3 allows drawing a circle with a chosen center and radius. | 2 |
| P1 | Postulate 1 allows joining two points. | 5 |
| D15 | Definition 15 says the radii of a circle are equal. | 5 |
| CN1 | Common Notion 1 says two lengths equal to the same length are equal. | 6 |
| D20 | Definition 20 names the triangle with three equal sides. | 6 |

The map also names later results that rely on the current proposition.
I.2 uses I.1 directly. I.3 relies on it through I.2. Both appear as references.
Only I.1 has playback controls in this version.

Select **I.1** to reset the construction and restore the original choice of C.
**Start proof** replays it with the current choice. Use **Tab** to move between
controls and **Enter** or **Space** to activate the focused button. The browser's
reduced-motion preference turns off the drawing animation.

## Remove a postulate

1. Under **Remove a postulate** in the proof map, choose **Remove P3**.
   The notebook jumps to step 2. AB is given, but neither circle can be drawn.
   Steps 2–6 are marked as blocked when you visit them.
2. Select **Next step** or jump to **CN1**. The caption changes, while the
   drawing stays at the last justified step. The crossed-out foundation is
   the one you removed.
3. Choose **Remove P1**. This restores P3 automatically. Both circles and C
   can now be constructed. Steps 5–6 are blocked because this construction
   needs P1 to join C to A and B. Try **Flip C** to check both crossings.
4. Choose **Restore P1** to compare the same step with both postulates.
   **Back**, **Next step** and **Start proof** keep the experiment active.
   Selecting **I.1** resets everything.

The experiment shows where this particular argument needs each postulate.
It makes no claim that an alternative proof is impossible.
