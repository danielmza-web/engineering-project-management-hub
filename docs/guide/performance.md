# Performance, change and closure

Monitor work against the approved baselines and ask what the available evidence says about completion. Use a consistent **status date** so planned work, completed work and recorded costs describe the same cutoff. Production schedules, technical acceptance evidence and commitments to suppliers support the analysis.

## Earned value fundamentals

<div class="grid cards" markdown="1">

- **PV · Planned value**

    The budget authorized for work scheduled by the status date.

- **EV · Earned value**

    The budgeted value of work actually accomplished by the status date.

- **AC · Actual cost**

    The cost incurred for the work performed by the status date.

</div>

Set progress rules before reporting. Options include fixed formulas (such as 0/100), weighted milestones, milestone gates, equivalent units, earned standards and evidence-based percent complete. Apply the rule to each work package, multiply its earned portion by its budget when applicable, and roll the amounts into control accounts.

| Metric | Formula | Interpretation |
| --- | --- | --- |
| Schedule variance, SV | EV − PV | A negative value means less work was earned than planned, expressed in budget units |
| Schedule performance index, SPI | EV ÷ PV | Below 1 means work is being earned more slowly than planned as of the cutoff |
| Cost variance, CV | EV − AC | A negative value means the accomplished work cost more than its budgeted value |
| Cost performance index, CPI | EV ÷ AC | Below 1 means less than one unit of budgeted value was earned per unit spent |
| Budget-weighted completion | EV ÷ BAC | Budgeted share of scope earned to date |

Use the [critical path](schedule.md#critical-path-method) to investigate whether the finish will move. An SPI of 0.94 is a ratio in terms of earned and planned budgeted value. The schedule impact depends on which activities are late and their float. If actual cost is unavailable, the schedule measures can still be calculated from PV and EV. CV and CPI require AC.

## Worked status date

At elapsed day 10, [planned value is $17,000](cost.md#convert-the-estimate-into-a-cost-baseline). Work A through D earned its full $14,000 and validation earned the first $2,000 milestone. Training and handover have earned zero. Actual costs total $18,000 and BAC is $24,000.

| Calculation | Result |
| --- | ---: |
| EV = $14,000 + $2,000 | $16,000 |
| SV = $16,000 − $17,000 | −$1,000 |
| SPI = $16,000 ÷ $17,000 | 0.941 |
| CV = $16,000 − $18,000 | −$2,000 |
| CPI = $16,000 ÷ $18,000 | 0.889 |
| Budget-weighted completion = $16,000 ÷ $24,000 | 66.7% |

Validation sits on the critical path. Confirm when its remaining acceptance work can finish and what is driving additional cost before reporting a revised handover date.

## Forecast at completion

**ETC** is the estimated cost remaining, **EAC** is the forecast total cost at completion, and **VAC = BAC − EAC** is the forecast variance against the budget. Choose a method that reflects what the team expects to happen.

| Assumption | Cost forecast | Worked value |
| --- | --- | ---: |
| Re-estimate remaining work from its quantities, rates and risks | EAC = AC + bottom-up ETC | $27,000 with a new $9,000 ETC |
| Remaining work proceeds at budgeted rate | EAC = AC + (BAC − EV) | $26,000 |
| Observed cost efficiency continues | EAC = AC + (BAC − EV) ÷ CPI | $27,000 using unrounded CPI |

Forecast schedule dates by reviewing unfinished activities, dependencies and the critical path. Review trends by control account, distinguish isolated effects from system-wide issues, and communicate the options and decisions needed to the sponsor.

## Earned value lab

Change the four inputs to explore schedule and cost signals. When a divisor is zero, the associated ratio is unavailable.

<div class="lab" data-lab="evm">
  <p>Enable JavaScript to change the inputs. The worked status date and forecasts above show the default case.</p>
</div>

## Control changes and close the project

1. **Capture variance or request.** Document evidence and distinguish a performance trend within the approved scope from a proposal to change an approved commitment.
2. **Analyze impact.** Evaluate time, cost, risk, quality, staff and supplier obligations. Recommend a response and identify the authority that can decide.
3. **Record and implement the decision.** Approve, defer or reject. Communicate the decision, update the affected baseline only when authorized, then check implementation.
4. **Close and transfer.** Obtain acceptance, confirm operational ownership, close remaining obligations, release people and equipment, archive records and capture lessons learned.

An incomplete validation test can require a forecast and corrective action under the existing scope. Adding a third inspection requirement would require impact assessment and an authorized change. At handover, preserve the configuration, validation evidence, operator instructions and decision history the owner needs.

The [risk](risk.md) and [quality](quality.md) chapters explain how the team protects outcomes throughout delivery.
