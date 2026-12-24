# Using the proof notebook

## Explore the proof map

1. [Start the app](../README.md#run-locally). The map opens with **I.1**
   selected. The right pane shows the completed triangle. On smaller screens,
   use **Go to selected entry** and **Back to proof map** to move between panes.
2. Select **I.3**. The darker arrows show all direct connections to that
   selection. Follow each arrowhead toward the prerequisite.
3. In the detail pane, choose **I.2** under **Requires**, then follow **I.1**.
   The first two entries have reading notes. I.1 has an interactive proof.
4. Choose **P2**. Its detail pane explains the postulate. Under **Used directly
   by** you will see I.2. I.3 needs P2 indirectly, so it does not appear here.
5. Select **Return to I.1** to resume the same step, crossing and postulate
   experiment. Select **Reset I.1** to start with the original choices.

![Map diagram with I.1 selected and its connections highlighted](proof-map.svg)

The green P entries are postulates, purple D entries are definitions, orange
CN entries are common notions and blue I entries are propositions. The map
currently covers I.1 through I.3 and their shared foundations.

## Move around the map

- Use **+** or **−** to change the scale in 25 percentage point increments
  between 100% and 250%. At a larger scale, drag the background to pan.
- Use **Tab** to focus the map or any of its buttons. Press **Enter** or
  **Space** on a button to open the corresponding entry.
- With focus inside the map, press **+** or **−** to zoom and the **arrow
  keys** to pan. **Fit** or **0** restores the whole graph.

## Walk through I.1

1. Select **I.1** on the map. The initial preview shows the completed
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

## Locate a foundation in the proof

**Given · Segment AB** identifies the starting object. You can still see AB
when P1 is removed because it was supplied with the problem.

Below the animation, select a button under **Jump to first use** to locate
the first step that uses a foundation. The highlighted entries show the
foundations used at the current step.

| Entry | Meaning | First step |
| --- | --- | --- |
| P3 | Postulate 3 allows drawing a circle with a chosen center and radius. | 2 |
| P1 | Postulate 1 allows joining two points. | 5 |
| D15 | Definition 15 says the radii of a circle are equal. | 5 |
| CN1 | Common Notion 1 says two lengths equal to the same length are equal. | 6 |
| D20 | Definition 20 names the triangle with three equal sides. | 6 |

**Start proof** replays the construction with the current choice of crossing.
The browser's reduced-motion preference turns off the drawing animation.

## Remove a postulate

1. Under **Remove a postulate** in the proof map, choose **Remove P3**.
   The notebook jumps to step 2. AB is given, but neither circle can be drawn.
   Steps 2–6 are marked as blocked when you visit them. All three propositions
   now carry a **Blocked** label because they rely on P3. You can still read
   their notes and follow the arrows.
2. Select **Next step** or jump to **CN1**. The caption changes, while the
   drawing stays at the last justified step. The crossed-out foundation is
   the one you removed.
3. Choose **Remove P1**. This restores P3 automatically. Both circles and C
   can now be constructed. Steps 5–6 are blocked because this construction
   needs P1 to join C to A and B. Try **Flip C** to check both crossings.
4. Choose **Restore P1** to compare the same step with both postulates.
   **Back**, **Next step** and **Start proof** keep the experiment active.
   Selecting **Reset I.1** clears the experiment.

The experiment shows where this particular argument needs each postulate.
It makes no claim that an alternative proof is impossible.
