# Schedule and critical path

The schedule translates work packages into activities, logical relationships, durations and dates. A **milestone** marks an event such as approval or handover and typically has zero duration. Activity **effort** is labor consumed. **Duration** is elapsed working time and depends on resources, calendars, productivity and dependencies.

## From activities to a baseline

Define activities and milestones, sequence them, estimate durations and resources, build the network, and check its dates and assumptions with the delivery team. Compare the resulting plan with constraints and available capacity before approval. The approved **schedule baseline** is used to measure changes and performance.

In an **activity-on-node** (AON) diagram, nodes contain activities and arrows represent dependencies. In an **activity-on-arrow** (AOA) diagram, arrows carry the activities and nodes represent events. AOA may use zero-duration dummy links to preserve logic. Dependencies can be mandatory, discretionary, internal or external. Common relationships use predecessor and successor starts or finishes:

| Relationship | Example |
| --- | --- |
| Finish-to-start | Approve the design before installation starts |
| Start-to-start | Begin documenting parameters after configuration begins |
| Finish-to-finish | Finish test documentation when the verification run is complete or later |
| Start-to-finish | End temporary coverage only after replacement coverage starts |

A **lag** adds a wait. A **lead** permits overlap. Model the reason for any delay or overlap so later adjustments preserve the intended logic.

## Critical path method

The **critical path** is a longest logical path through the schedule network. Under the unconstrained finish-to-start model used below it determines the earliest project finish. More than one path may be critical. Use the same calendar convention throughout. The example uses elapsed workdays starting at day 0.

| Calculation | Finish-to-start network with zero lag |
| --- | --- |
| Forward pass | **ES** = maximum predecessor EF, or 0 at the start. **EF** = ES + duration. |
| Backward pass | **LF** = minimum successor LS, or project earliest finish for a terminal node. **LS** = LF − duration. |
| Total float | **TF = LS − ES** or **LF − EF**, the delay available before the calculated project finish is affected |
| Free float | **FF = minimum successor ES − EF**, the delay available before an immediate successor's early start is affected |

With an imposed deadline, complex calendars or other constraints, recheck definitions, criticality and any negative float in the scheduling tool. Activities can share float along a path. Adding each activity's float as if it were independent overstates the schedule's flexibility.

## Worked network

<div class="network-example" aria-label="A splits to B and C, both feed D, then E, F and G follow in sequence">
  <span>A · Define</span><span aria-hidden="true">→</span>
  <span class="network-branch"><b>B · Fixture</b><b>C · Vision</b></span><span aria-hidden="true">→</span>
  <span>D · Install</span><span aria-hidden="true">→</span><span>E · Validate</span><span aria-hidden="true">→</span>
  <span>F · Train</span><span aria-hidden="true">→</span><span>G · Handover</span>
</div>

| ID | Activity | Predecessors | Days | ES | EF | LS | LF | TF | FF |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| A | Define acceptance | — | 2 | 0 | 2 | 0 | 2 | 0 | 0 |
| B | Prepare fixture | A | 3 | 2 | 5 | 3 | 6 | 1 | 1 |
| C | Configure vision | A | 4 | 2 | 6 | 2 | 6 | 0 | 0 |
| D | Install | B, C | 2 | 6 | 8 | 6 | 8 | 0 | 0 |
| E | Validate | D | 3 | 8 | 11 | 8 | 11 | 0 | 0 |
| F | Train operators | E | 2 | 11 | 13 | 11 | 13 | 0 | 0 |
| G | Handover | F | 1 | 13 | 14 | 13 | 14 | 0 | 0 |

At the merge, D waits for both B and C, so its early start is max(5, 6) = 6. The backward pass gives both B and C a late finish of 6. B can finish a day later without delaying D. The A–C–D–E–F–G path takes **14 workdays**. If B increases to 4 days, both branches become critical.

## Critical path lab

Adjust activity durations to see the schedule and float recalculate. The dependency links stay visible so you can trace the forward and backward passes. The shaded bars begin at ES and end at EF.

<div class="lab" data-lab="cpm">
  <p>Enable JavaScript to edit the network. The complete default calculation appears in the worked table above.</p>
</div>

## Check and control the schedule

A **Gantt chart** displays dates, durations and milestones on a time scale. It communicates the plan clearly, especially when it shows baseline bars, current forecast, progress and the status date. Inspect the dependency network to understand why an activity or milestone moves.

Check for missing predecessors or successors, unrealistic durations, inconsistent calendars, overcommitted resources, artificial date constraints and unmodeled external approvals. Review critical and near-critical work with its owners at each status cycle.

| Recovery option | How it helps | What to check |
| --- | --- | --- |
| Resource leveling | Replans work to respect resource limits | Dates and the critical path can change |
| Resource smoothing | Moves work within available float | Deadline and critical path should remain feasible |
| Crashing | Adds resources or pays for a faster approach on selected work | Marginal cost, capacity and whether the path stays critical |
| Fast tracking | Overlaps work previously done in sequence | Rework, design maturity and coordination risk |

Update the current schedule and forecast when performance changes. A change to the approved schedule baseline follows [change control](performance.md#control-changes-and-close-the-project). The [cost chapter](cost.md) uses this same network to distribute spending over time.
