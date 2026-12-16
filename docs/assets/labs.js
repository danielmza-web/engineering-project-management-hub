(() => {
  const usd = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  });
  const indexFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 3 });
  const percent = new Intl.NumberFormat("en-US", { style: "percent", maximumFractionDigits: 1 });

  const activities = [
    { id: "A", name: "Define acceptance", parents: [], duration: 2 },
    { id: "B", name: "Prepare fixture", parents: ["A"], duration: 3 },
    { id: "C", name: "Configure vision", parents: ["A"], duration: 4 },
    { id: "D", name: "Install", parents: ["B", "C"], duration: 2 },
    { id: "E", name: "Validate", parents: ["D"], duration: 3 },
    { id: "F", name: "Train operators", parents: ["E"], duration: 2 },
    { id: "G", name: "Handover", parents: ["F"], duration: 1 },
  ];

  function schedule(durations) {
    const nodes = new Map(activities.map((activity, i) => [
      activity.id,
      { ...activity, duration: durations[i], successors: [] },
    ]));
    for (const activity of nodes.values()) {
      const parents = activity.parents.map(id => nodes.get(id));
      activity.earlyStart = Math.max(0, ...parents.map(parent => parent.earlyFinish));
      activity.earlyFinish = activity.earlyStart + activity.duration;
      for (const parent of parents) parent.successors.push(activity);
    }

    const result = [...nodes.values()];
    const finish = Math.max(...result.map(activity => activity.earlyFinish));
    for (const activity of [...result].reverse()) {
      activity.lateFinish = Math.min(finish, ...activity.successors.map(next => next.lateStart));
      activity.lateStart = activity.lateFinish - activity.duration;
      activity.totalFloat = activity.lateStart - activity.earlyStart;
      activity.freeFloat = Math.min(finish, ...activity.successors.map(next => next.earlyStart)) - activity.earlyFinish;
    }

    const paths = new Map();
    for (const activity of result.filter(item => item.totalFloat === 0)) {
      const prefixes = activity.parents
        .map(id => nodes.get(id))
        .filter(parent => parent.totalFloat === 0 && parent.earlyFinish === activity.earlyStart)
        .flatMap(parent => paths.get(parent.id));
      paths.set(activity.id, prefixes.length ? prefixes.map(path => [...path, activity.id]) : [[activity.id]]);
    }
    const criticalPaths = result
      .filter(activity => activity.successors.length === 0 && activity.earlyFinish === finish)
      .flatMap(activity => paths.get(activity.id));
    return { result, finish, criticalPaths };
  }

  function cpmLab(root) {
    root.innerHTML = `
      <form class="lab-controls" aria-label="Activity durations">
        <div class="duration-fields">${activities.map(activity => `
          <label><span>${activity.id} · ${activity.name}</span>
            <input type="number" min="1" max="60" step="1" required value="${activity.duration}">
          </label>`).join("")}</div>
        <button type="button" class="reset-example">Reset example</button>
      </form>
      <p class="lab-summary" role="status"></p>
      <div class="cpm-results" hidden>
        <div class="timeline" aria-hidden="true"></div>
        <div class="lab-table">
          <table>
            <caption>Critical path calculations in workdays</caption>
            <thead><tr>
              <th scope="col">Activity</th><th scope="col">After</th>
              <th scope="col"><abbr title="Early start">ES</abbr></th>
              <th scope="col"><abbr title="Early finish">EF</abbr></th>
              <th scope="col"><abbr title="Late start">LS</abbr></th>
              <th scope="col"><abbr title="Late finish">LF</abbr></th>
              <th scope="col"><abbr title="Total float">TF</abbr></th>
              <th scope="col"><abbr title="Free float">FF</abbr></th>
            </tr></thead>
            <tbody></tbody>
          </table>
        </div>
      </div>`;
    const form = root.querySelector("form");
    const inputs = [...form.querySelectorAll("input")];
    const summary = root.querySelector(".lab-summary");
    const results = root.querySelector(".cpm-results");
    const timeline = root.querySelector(".timeline");
    const body = root.querySelector("tbody");

    function render() {
      if (inputs.some(input => !input.validity.valid)) {
        summary.textContent = "Enter a whole number from 1 to 60 for each activity.";
        results.hidden = true;
        return;
      }

      const { result, finish, criticalPaths } = schedule(inputs.map(input => input.valueAsNumber));
      const pathLabel = criticalPaths.length === 1 ? "Critical path" : "Critical paths";
      summary.textContent = `Finish in ${finish} workdays. ${pathLabel}: ${criticalPaths.map(path => path.join(" → ")).join(" and ")}.`;
      timeline.innerHTML = result.map(activity => `
        <div class="timeline-row${activity.totalFloat === 0 ? " is-critical" : ""}">
          <strong>${activity.id}</strong>
          <div class="timeline-track" style="--start:${100 * activity.earlyStart / finish}%; --width:${100 * activity.duration / finish}%">
            <span></span>
          </div>
          <span>${activity.earlyStart}–${activity.earlyFinish}</span>
        </div>`).join("");
      body.innerHTML = result.map(activity => `
        <tr><th scope="row">${activity.id}${activity.totalFloat === 0 ? " · Critical" : ""}</th>
        <td>${activity.parents.join(", ") || "—"}</td><td>${activity.earlyStart}</td><td>${activity.earlyFinish}</td>
        <td>${activity.lateStart}</td><td>${activity.lateFinish}</td><td>${activity.totalFloat}</td><td>${activity.freeFloat}</td></tr>`).join("");
      results.hidden = false;
    }

    form.addEventListener("input", render);
    form.querySelector(".reset-example").addEventListener("click", () => {
      form.reset();
      render();
    });
    form.addEventListener("submit", event => event.preventDefault());
    render();
  }

  function evmLab(root) {
    const fields = [
      ["PV", "Planned value", 17000],
      ["EV", "Earned value", 16000],
      ["AC", "Actual cost", 18000],
      ["BAC", "Budget at completion", 24000],
    ];
    root.innerHTML = `
      <form class="lab-controls" aria-label="Earned value inputs">
        <div class="value-fields">${fields.map(([id, label, value]) => `
          <label><span>${label} (${id}, USD)</span>
            <input type="number" min="0" max="1000000000000" step="0.01" value="${value}" ${id === "AC" ? "" : "required"}>
          </label>`).join("")}</div>
        <p>Leave actual cost blank when it is unavailable.</p>
        <button type="button" class="reset-example">Reset example</button>
      </form>
      <p class="lab-summary" role="status"></p>
      <dl class="evm-results" hidden></dl>`;
    const form = root.querySelector("form");
    const inputs = [...form.querySelectorAll("input")];
    const summary = root.querySelector(".lab-summary");
    const output = root.querySelector("dl");
    const missing = "Unavailable";

    function render() {
      const [pv, ev, ac, bac] = inputs.map(input => input.valueAsNumber);
      if (inputs.some(input => !input.validity.valid) || ev > bac || pv > bac) {
        summary.textContent = "Enter nonnegative budget amounts. Planned and earned value must be within the budget at completion.";
        output.hidden = true;
        return;
      }
      const hasCost = Number.isFinite(ac);
      const values = [
        ["Schedule variance · SV", usd.format(ev - pv)],
        ["Schedule performance · SPI", pv > 0 ? indexFormat.format(ev / pv) : missing],
        ["Cost variance · CV", hasCost ? usd.format(ev - ac) : missing],
        ["Cost performance · CPI", ac > 0 ? indexFormat.format(ev / ac) : missing],
        ["Budget-weighted completion", bac > 0 ? percent.format(ev / bac) : missing],
        ["EAC at budgeted rate", hasCost ? usd.format(ac + bac - ev) : missing],
        ["EAC at current CPI", ev === bac && hasCost ? usd.format(ac)
          : ev > 0 && ac > 0 ? usd.format(ac + (bac - ev) * ac / ev) : missing],
      ];
      const scheduleSignal = ev < pv ? "Behind plan in earned value." : ev > pv ? "Ahead of plan in earned value." : "Earned value equals planned value.";
      const costSignal = !hasCost ? "Actual cost is unavailable." : ev < ac ? "Accomplished work is over budget."
        : ev > ac ? "Accomplished work is under budget." : "Actual cost equals earned value.";
      summary.textContent = `${scheduleSignal} ${costSignal}`;
      output.innerHTML = values.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join("");
      output.hidden = false;
    }

    form.addEventListener("input", render);
    form.querySelector(".reset-example").addEventListener("click", () => {
      form.reset();
      render();
    });
    form.addEventListener("submit", event => event.preventDefault());
    render();
  }

  function severity(score) {
    if (score >= 16) return "High";
    if (score >= 10) return "Serious";
    if (score >= 5) return "Moderate";
    return "Low";
  }

  function riskLab(root) {
    const probabilities = ["Rare", "Unlikely", "Possible", "Likely", "Almost certain"];
    const impacts = ["Minimal", "Minor", "Moderate", "Major", "Severe"];
    const rows = [5, 4, 3, 2, 1];
    const columns = [1, 2, 3, 4, 5];
    root.innerHTML = `
      <fieldset class="risk-target">
        <legend>Choose which rating to update</legend>
        <label><input type="radio" name="risk-target" value="initial" checked> Initial</label>
        <label><input type="radio" name="risk-target" value="residual"> Residual</label>
      </fieldset>
      <div class="lab-table">
        <table class="risk-matrix">
          <caption>Probability by impact. Select a score to rate the risk.</caption>
          <thead><tr><th scope="col">Probability</th>${columns.map(impact =>
            `<th scope="col"><abbr title="${impacts[impact - 1]} impact">${impact}</abbr></th>`).join("")}</tr></thead>
          <tbody>${rows.map(probability => `<tr>
            <th scope="row"><abbr title="${probabilities[probability - 1]} probability">${probability}</abbr></th>
            ${columns.map(impact => {
              const score = probability * impact;
              const level = severity(score);
              return `<td><button type="button" class="rating-${level.toLowerCase()}" data-probability="${probability}" data-impact="${impact}"
                aria-label="Probability ${probability}, impact ${impact}, score ${score}, ${level}">${score}</button></td>`;
            }).join("")}</tr>`).join("")}</tbody>
        </table>
      </div>
      <p class="lab-summary" role="status"></p>
      <button type="button" class="reset-risk">Reset example</button>`;
    const selectors = [...root.querySelectorAll("input[type=radio]")];
    const cells = [...root.querySelectorAll("[data-probability]")];
    const summary = root.querySelector(".lab-summary");
    const initial = [4, 4];
    const residual = [2, 4];
    const defaults = () => ({ initial, residual });
    let ratings = defaults();

    function render() {
      const target = selectors.find(input => input.checked).value;
      const [activeProbability, activeImpact] = ratings[target];
      for (const cell of cells) {
        const probability = Number(cell.dataset.probability);
        const impact = Number(cell.dataset.impact);
        cell.setAttribute("aria-pressed", String(probability === activeProbability && impact === activeImpact));
      }
      summary.textContent = Object.entries(ratings).map(([label, [probability, impact]]) => {
        const score = probability * impact;
        return `${label === "initial" ? "Initial" : "Residual"}: ${probability} × ${impact} = ${score} (${severity(score)}).`;
      }).join(" ");
    }

    for (const selector of selectors) selector.addEventListener("change", render);
    for (const cell of cells) {
      cell.addEventListener("click", () => {
        const target = selectors.find(input => input.checked).value;
        ratings[target] = [Number(cell.dataset.probability), Number(cell.dataset.impact)];
        render();
      });
    }
    root.querySelector(".reset-risk").addEventListener("click", () => {
      ratings = defaults();
      selectors[0].checked = true;
      render();
    });
    render();
  }

  const labs = { cpm: cpmLab, evm: evmLab, risk: riskLab };
  for (const root of document.querySelectorAll("[data-lab]")) labs[root.dataset.lab](root);
})();
