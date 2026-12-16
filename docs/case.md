# Industrial vision inspection project

This fictional exercise follows a factory installing a station that detects missing clips and poorly seated connectors on one assembly line. It applies the study guide's methods to a shared set of deliverables, dates and costs. The figures and outcomes are illustrative.

## Authorize and organize

The sponsor authorizes design, installation, validation and handover for the single line. The PM can coordinate work and request functional resources within a **$24,000 baseline** and a scheduled line-access window. Quality verifies performance evidence. Production owns acceptance of the operational handover. Label inspection, additional lines and long-term support contracts are exclusions.

Use a **strong matrix** because controls, vision and production must coordinate around one shutdown window, while functional managers retain responsibility for technical standards and specialist assignment.

| Stakeholder | Concern or decision | Engagement |
| --- | --- | --- |
| Sponsor | Value, budget and changes to the pilot | Weekly status and prompt escalation for funding or scope decisions |
| Production owner | Line access, restart and operational acceptance | Joint readiness review before shutdown and formal handover |
| Quality lead | Coverage of required defects and acceptance evidence | Agree criteria before design and review challenge-set results |
| Maintenance lead | Recoverability and access to instructions | Participate in recovery testing and handover |
| Operators | Usable alarms and a repeatable response | Participate in trial runs and training |

Review the chapter on [stakeholder engagement and the charter](guide/initiation.md).

## Define the scope and work

The product scope includes an inspection station, result interface and configured checks for both defect types. Project scope includes the fixture, installation, validation and training, plus the management and handover work needed to deliver it. Document a requirement that every known defective item in the **agreed finite challenge set** is detected. Include representative conforming parts and agree a limit for false rejects before testing. The agreed test evidence supports the project's acceptance decision, while estimating reliability in routine operation requires ongoing data.

| ID | Activity | Dependency | Workdays | Budget |
| --- | --- | --- | ---: | ---: |
| A | Define acceptance | Start | 2 | $2,000 |
| B | Prepare fixture | A | 3 | $4,000 |
| C | Configure vision | A | 4 | $5,000 |
| D | Install | B and C | 2 | $3,000 |
| E | Validate | D | 3 | $4,500 |
| F | Train operators | E | 2 | $3,500 |
| G | Handover | F | 1 | $2,000 |

For the simplified baseline, each row represents a budgeted activity aligned to the WBS. For example, E belongs to the validated-capability deliverable. Its dictionary entry gives the sample and lighting boundaries, names the owner and links the test record and acceptance criteria. The WBS captures the scope; the table supplies the basic schedule and cost inputs.

See the [WBS example](guide/scope.md#work-breakdown-structure) and the [time-phased cost baseline](guide/cost.md#convert-the-estimate-into-a-cost-baseline).

## Staff the work and buy the fixture

Reserve the vision and controls specialists and line time before setting the installation date. Quality is accountable for validation evidence. Production is accountable for accepting the installed station and receiving operating instructions. Maintenance reviews recovery procedures, and operators practice the response to a reject.

Keep configuration and acceptance ownership in-house. Procure the fixture against defined mounting, interface and delivery requirements using a fixed-price quote in this example. Check dimensional and interface requirements on receipt and use the findings to decide acceptance. A delayed or nonconforming fixture can affect D's start, so define supplier milestones and who can approve a substitution.

See the [staffing and procurement chapter](guide/resources-procurement.md).

## Protect quality and manage risk

| Risk | Owner | Planned action | Trigger or evidence |
| --- | --- | --- | --- |
| Reflections obscure a defect | Vision lead | Trial representative samples and adjust lighting before installation | A known defect passes during early challenge tests |
| Supplier delivery misses the install window | Procurement lead | Confirm fixture readiness and review a backup fabrication option | Supplier misses the agreed readiness milestone |
| Operators use inconsistent recovery steps | Production owner | Use practice scenarios and a written handover checklist | A trial recovery fails the agreed sequence |

Quality assurance includes reviewing the validation procedure and preparing representative samples. Quality control records detections, missed defects and false rejects at agreed settings. If early tests surface glare, record the issue, contain its effect, adjust and retest. The [risk lab](guide/risk.md#risk-matrix-lab) compares the original glare rating of 4 × 4 with the illustrative residual rating of 2 × 4.

## Monitor delivery and decide

The baseline critical path is A–C–D–E–F–G at **14 workdays**. B has one day of total and free float. If B increases to 4 days it reaches D at the same time as C and both paths are critical. Try this in the [CPM lab](guide/schedule.md#critical-path-lab).

At day 10, PV is **$17,000** and earned value is **$16,000**, including $2,000 for the first validation milestone. Actual cost is **$18,000**. The resulting SPI is **0.941** and CPI is **0.889**. Review whether remaining validation can finish on day 11 and estimate the additional spending needed. In the [earned value lab](guide/performance.md#earned-value-lab), compare remaining work at budgeted rates with continuing at current cost efficiency.

If production requests label inspection, create a change request. Assess effects on lighting, software, sample sets, installation, training and the approved schedule and budget. If the sponsor approves the change, revise the affected documents and obtain the required acceptance evidence.

## Accept and hand over

Confirm requirements and test results, obtain production acceptance, and hand over the configuration backup, operator instructions, maintenance recovery steps and remaining actions. Close fixture purchasing and financial obligations. Record what worked, especially the value of securing challenge parts and line access early, and assign ownership for monitoring performance in operations.
