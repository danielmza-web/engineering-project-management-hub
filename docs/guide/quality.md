# Quality management

**Quality** is the degree to which a result fulfills requirements. **Grade** is a category or feature level. An economical inspection station can be high quality if it reliably meets its agreed performance criteria. A premium station can be poor quality if it regularly misses required defects.

## Plan, manage and control quality

| Process | Question | Example outputs |
| --- | --- | --- |
| Plan quality management | What standards apply and how will the project show compliance? | Quality plan, metrics, criteria, methods, responsibilities and timing |
| Manage quality | Are the team's processes capable of producing the agreed result? | Process audits, design reviews, improvement actions, root-cause analysis |
| Control quality | Does the actual output meet the criteria? | Inspection or test records, verified deliverables, detected defects and change requests |

During planning, use requirements, risks, scope, relevant organizational procedures and stakeholder expectations. Agree on metrics and thresholds, sampling, traceability, who verifies evidence, and who accepts the deliverable. Quality is a team responsibility; the PM coordinates the plan and actions.

In the inspection case, a review of the lighting selection and validation procedure is a **quality assurance** activity. Checking labeled samples and recording detected and missed defects is **quality control**. The resulting evidence supports [formal scope validation](scope.md#requirements-scope-statement-and-validation).

## Choose the tool for the question

| Question | Tool |
| --- | --- |
| Where does a failure enter the workflow? | Process flowchart |
| What possible causes should we investigate? | Cause-and-effect diagram, also called fishbone or Ishikawa |
| Which themes recur in interviews or observations? | Affinity diagram |
| Which defect categories account for most failures? | Pareto chart based on a check sheet or defect log |
| How are measurements distributed? | Histogram |
| Do two measurements move together? | Scatter plot, followed by checks for confounding factors |
| Does variation suggest a special cause over time? | Control chart with a time-ordered sequence and appropriate control limits |
| Which requirements map to which tests or functions? | Matrix diagram or traceability matrix |

Use the right measurement approach, whether a checklist, sampling, inspection, a survey or a functional test. A **specification limit** expresses the acceptable requirement. A **control limit** describes behavior of a process under a statistical model. Investigate unusual signals even when the tested units satisfy specifications.

## Cost of quality

**Cost of conformance** covers prevention and appraisal. **Cost of nonconformance** covers internal and external failures. Context determines the classification. A planned sample inspection is appraisal. Sorting an entire batch after a defect is found is part of failure handling.

| Category | Inspection-project example | Current estimate | Improved estimate |
| --- | --- | ---: | ---: |
| Prevention | Early lighting trials and setup instructions | $600 | $1,100 |
| Appraisal | Independent challenge-set verification | $800 | $900 |
| Internal failure | Rework and retesting before acceptance | $1,500 | $500 |
| External failure | Recall visits or corrections after handover | $1,100 | $400 |
| **Total** | Same scope and comparison period | **$4,000** | **$2,900** |

Conformance rises by $600 and nonconformance falls by $1,700. The estimated net reduction is **$1,100**. Compare assumptions, the size of the exposure and the time period before deciding. The figures illustrate the technique and sit outside the case's $24,000 cost baseline.

## Close the feedback loop

Record defects and their context, contain the problem, investigate likely causes, decide and implement corrective action, and retest. Document what the evidence supports. Review repeat failures and trend data for changes to design, training, suppliers or test methods. Escalate proposed changes to agreed criteria or baseline commitments through change control.

The [case's risk and quality decisions](../case.md#protect-quality-and-manage-risk) connect prevention, sample selection and formal acceptance.
