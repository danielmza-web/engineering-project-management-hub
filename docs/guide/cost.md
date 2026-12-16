# Cost estimating and baselines

A cost **estimate** predicts expected expenditure based on the scope, schedule, quantities, rates and assumptions known at the time. A **basis of estimate** lets another person reproduce and review it. Include the estimate purpose, scope boundaries, quantities, sources and dates for rates, labor and equipment assumptions, exclusions, uncertainty, currency and applicable allowances.

## Choose the estimating method

The course discusses an estimate classification framework running from **Class 5**, with limited definition and screening-level needs, to **Class 1**, with mature definition and detailed inputs. Class depends primarily on the maturity of project definition. Accuracy ranges vary by organization, industry and risk.

| Method | How to use it | Conditions to check |
| --- | --- | --- |
| Analogous | Adjust a comparable historical project for size, circumstances and price | Relevance of the comparison and scope differences |
| Parametric | Apply a calibrated relationship such as unit cost × quantity | Valid scale range, data quality and units |
| Semi-detailed | Combine detailed quantities for mature areas with scaled or factored figures elsewhere | Explain the confidence and method for each area |
| Bottom-up detailed | Estimate resources, quantities and rates for defined activities or packages, then roll up | Completeness of the WBS and avoidance of double counting |

Plan the estimate, gather inputs, develop costs, review them with disciplines and leadership, document the basis, and update it as definition matures. Separate direct labor, materials, equipment and supplier costs as useful. Include indirect costs, escalation or other allowances when they apply and explain their treatment.

## Worked bottom-up estimate

For activity C, configuring the inspection system, 30 vision-engineering hours × $120 = $3,600. Ten verification technician hours × $80 = $800. Prototype materials cost $600. The total is **$5,000**. Activity effort measures labor consumed. Its scheduled duration also considers overlap, availability and working calendars.

| Activity | A | B | C | D | E | F | G | Total |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Estimated USD | 2,000 | 4,000 | 5,000 | 3,000 | 4,500 | 3,500 | 2,000 | 24,000 |

Document whether the rates are internal charged rates or supplier prices and whether design samples are reused. The activity budgets in this simplified example sum to the **budget at completion (BAC)** of $24,000.

## Convert the estimate into a cost baseline

Map every budgeted activity or work package to scheduled periods. Use the expected timing of effort, material orders and agreed payment milestones under a consistent accounting convention. Aggregate period amounts and cumulative amounts to create the **time-phased cost baseline**, often displayed as an S-curve.

For the worked [critical path schedule](schedule.md#worked-network), suppose activity budgets are spread evenly over their durations. Five of the fourteen elapsed workdays have passed at the first cutoff.

| Elapsed period | Budget in period | Cumulative planned value | Share of BAC |
| --- | ---: | ---: | ---: |
| Day 0 through day 5 | $9,750 | $9,750 | 40.6% |
| After day 5 through day 10 | $7,250 | $17,000 | 70.8% |
| After day 10 through day 14 | $7,000 | $24,000 | 100% |

<div class="baseline-bars" role="img" aria-label="Cumulative planned budget is 9,750 dollars at day 5, 17,000 at day 10, and 24,000 at day 14.">
  <div><span>Day 5</span><i style="--width:40.625%"></i><b>$9,750</b></div>
  <div><span>Day 10</span><i style="--width:70.833%"></i><b>$17,000</b></div>
  <div><span>Day 14</span><i style="--width:100%"></i><b>$24,000</b></div>
</div>

By day 5, A and B have finished and C has consumed three of four planned days, so planned value is $2,000 + $4,000 + (3/4 × $5,000) = **$9,750**. By day 10, C and D have finished in the plan and E has used two of its three days. Their incremental total is $1,250 + $3,000 + $3,000 = **$7,250**.

## Reserves and cost control

A **contingency reserve** covers identified uncertainty within the approved scope and can be part of the cost baseline. A **management reserve** addresses unforeseen work within governance rules and sits outside the cost baseline. Including it brings the baseline up to the broader project budget. A funding ceiling is an upper constraint and can differ from either amount. The simplified worked baseline allocates only the $24,000 listed above.

Verify that period amounts reconcile to work-package estimates, resources fit the schedule, and pre-start costs are assigned to the correct periods. Compare reporting at a consistent status date and update forecasts using actual performance and the remaining work. An approved baseline changes through formal authorization.

Continue with [earned value, forecasts and project control](performance.md).
