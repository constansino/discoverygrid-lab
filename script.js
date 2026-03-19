const presets = {
  blurryLead: {
    name: "Blurry Lead Call",
    signal: "The lead is interested, but the brief is still fuzzy and full of assumptions.",
    opener:
      "I want to use this call to get clear on the goal, the bottleneck, and the shape of the work before we talk about solutions like they are already obvious.",
    questions:
      "Start with what changed recently, what feels expensive right now, and what outcome would make this project worth doing.",
    recap:
      "Suggested recap: summarize the goal, the current bottleneck, the missing decision points, and what still blocks clean scoping.",
    route:
      "If the signal improves, route this toward a brief or proposal. If not, move it to discovery instead of guessing.",
    redflag:
      "If the lead keeps speaking in broad ambition without concrete inputs, name that clearly before offering any scope confidence.",
  },
  stakeholderCall: {
    name: "Stakeholder Alignment",
    signal: "Multiple people influence the project, so the call has to expose who actually decides and who only comments.",
    opener:
      "I want to spend part of this call clarifying who owns the decision, who signs off, and where the real feedback will come from.",
    questions:
      "Ask who approves the work, who uses it daily, what happens if they disagree, and how many review layers sit between now and yes.",
    recap:
      "Suggested recap: define the approval path, name the primary owner, and list any stakeholder risk that could change scope later.",
    route:
      "If ownership is clear, proceed. If ownership is still blurred, route the lead to a tighter decision-mapping step first.",
    redflag:
      "If nobody clearly owns the brief, say so early rather than inheriting undefined revision politics later.",
  },
  rushCall: {
    name: "Rush Timeline Call",
    signal: "The lead wants speed, so the discovery needs to separate urgency from realistic scope fast.",
    opener:
      "I want to use this call to separate what actually needs to happen first from everything that would be nice but will slow the timeline down.",
    questions:
      "Ask what deadline is real, what can ship later, what dependency could break the schedule, and who can approve fast enough to keep pace.",
    recap:
      "Suggested recap: restate the real deadline, the minimum viable first deliverable, and the inputs that would delay the work.",
    route:
      "If the deadline and scope can align, move toward a tighter quote. If not, route to a smaller sprint or decline.",
    redflag:
      "If urgency is high but decisions and inputs are still loose, name that mismatch instead of performing confidence.",
  },
  budgetCall: {
    name: "Budget-Fit Call",
    signal: "The lead sounds interested, but the budget and ask may be out of sync.",
    opener:
      "I want this call to make sure the problem, the scope, and the commercial reality actually line up before we both waste time pushing too far into the wrong shape of project.",
    questions:
      "Ask what budget exists, whether it is fixed or flexible, what a smaller starting point would look like, and how value will be judged internally.",
    recap:
      "Suggested recap: summarize the commercial range, the likely right-size first step, and where the original ask needs narrowing.",
    route:
      "If there is still fit, route to a smaller paid starting point. If not, decline cleanly rather than forcing the sale.",
    redflag:
      "If the lead wants high-complexity work on low-complexity money, say that directly before proposal work starts.",
  },
  quoteReady: {
    name: "Quote-Ready Call",
    signal: "The lead is strong enough that the call mainly needs to confirm the final missing details before pricing.",
    opener:
      "I want to use this call to confirm the last missing details so the proposal maps to something stable instead of leaving too much implied.",
    questions:
      "Ask about deliverables, timing, budget guardrails, approval path, success definition, and anything explicitly out of scope.",
    recap:
      "Suggested recap: summarize the agreed scope, the expected timeline, the approval process, and the exact next quoting step.",
    route:
      "If the answers stay consistent, move straight into proposal or scope note with momentum.",
    redflag:
      "Even on a strong call, watch for one late contradiction that changes the shape of the work more than the lead realizes.",
  },
};

const leadLabels = {
  founder: "founder",
  marketing: "marketing team",
  agency: "agency partner",
  operator: "operator",
};

const projectLabels = {
  brand: "brand or design work",
  web: "website or landing page",
  content: "content or messaging work",
  growth: "growth or marketing sprint",
};

const callGoalLabels = {
  quote: "move toward quote",
  audit: "route to paid audit",
  brief: "collect clearer brief",
  decline: "check if it should be declined",
};

const toneLines = {
  calm: "Keep the tone calm, strategic, and in control.",
  warm: "Keep the tone warm while still steering the call.",
  firm: "Keep the tone firm and selective.",
  direct: "Keep the tone direct and commercially sharp.",
};

const controlLines = {
  1: "Use very soft call control.",
  2: "Use light control and let the lead talk, but guide gently.",
  3: "Use balanced control and pull the call back to signal often.",
  4: "Use firm control and cut through vague phrasing quickly.",
  5: "Use direct control and keep the call tightly decision-oriented.",
};

const emphasisMap = {
  goal: "the underlying business goal",
  bottleneck: "the real bottleneck",
  budget: "the budget signal",
  timeline: "the delivery timeline",
  approvals: "who approves decisions",
};

const presetSelect = document.getElementById("preset");
const presetGrid = document.getElementById("presetGrid");
const form = document.getElementById("discoveryForm");
const controlInput = document.getElementById("control");
const controlValue = document.getElementById("controlValue");
const sampleButton = document.getElementById("sampleButton");
const walletAddress = document.getElementById("walletAddress");
const copyWalletButton = document.getElementById("copyWalletButton");

const openerTitle = document.getElementById("openerTitle");
const questionsTitle = document.getElementById("questionsTitle");
const recapTitle = document.getElementById("recapTitle");
const openerText = document.getElementById("openerText");
const questionsText = document.getElementById("questionsText");
const recapText = document.getElementById("recapText");
const routeText = document.getElementById("routeText");
const redflagText = document.getElementById("redflagText");
const paymentText = document.getElementById("paymentText");

function selectedEmphasis() {
  return [...form.querySelectorAll('input[type="checkbox"]:checked')].map((input) => emphasisMap[input.value]);
}

function state() {
  return {
    presetKey: presetSelect.value,
    leadType: document.getElementById("leadType").value,
    projectType: document.getElementById("projectType").value,
    callGoal: document.getElementById("callGoal").value,
    tone: document.getElementById("tone").value,
    control: Number(controlInput.value),
    emphasis: selectedEmphasis(),
    context: document.getElementById("context").value.trim(),
  };
}

function controlLabel(level) {
  if (level <= 2) return "Soft";
  if (level === 3) return "Balanced";
  if (level === 4) return "Firm";
  return "Direct";
}

function renderPresetCards(activeKey) {
  presetGrid.innerHTML = "";

  Object.entries(presets).forEach(([key, preset]) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = `preset-card${activeKey === key ? " is-active" : ""}`;
    card.innerHTML = `
      <p class="eyebrow">Preset</p>
      <h3>${preset.name}</h3>
      <strong>${preset.signal}</strong>
    `;

    card.addEventListener("click", () => {
      presetSelect.value = key;
      update();
    });

    presetGrid.appendChild(card);
  });
}

function emphasisLine(items) {
  if (!items.length) {
    return "Keep the call focused on extracting enough signal to decide the right next step.";
  }

  return `Emphasize ${items.join(", ")}.`;
}

function contextLine(note) {
  if (!note) {
    return "Context: turn the call into something more useful than a polite conversation.";
  }

  return `Context: ${note}.`;
}

function buildReply(base, data, mode) {
  const closeLine =
    mode === "redflag"
      ? "Name the misfit early rather than hiding it inside warm language."
      : "Close by steering toward the next commercial step, not another vague follow-up.";

  return [
    base,
    "",
    `Lead: ${leadLabels[data.leadType]}. Project: ${projectLabels[data.projectType]}. Call goal: ${callGoalLabels[data.callGoal]}.`,
    toneLines[data.tone],
    controlLines[data.control],
    emphasisLine(data.emphasis),
    contextLine(data.context),
    closeLine,
  ].join("\n");
}

function buildOutput(data) {
  const preset = presets[data.presetKey];
  const opener = buildReply(preset.opener, data, "opener");
  const questions = buildReply(preset.questions, data, "questions");
  const recap = buildReply(preset.recap, data, "recap");
  const route = buildReply(preset.route, data, "route");
  const redflag = buildReply(preset.redflag, data, "redflag");

  const payment = [
    "Preferred settlement: USDT or ETH to 0xB3e9568A9cbB624403743340358c85CCce130893",
    "",
    "Use this wallet for discovery scripts, intake systems, or proposal-prep support.",
  ].join("\n");

  return { preset, opener, questions, recap, route, redflag, payment };
}

function update() {
  const data = state();
  const result = buildOutput(data);

  controlValue.textContent = controlLabel(data.control);
  openerTitle.textContent = `${result.preset.name} opener`;
  questionsTitle.textContent = `${result.preset.name} questions`;
  recapTitle.textContent = `${result.preset.name} recap`;
  openerText.textContent = result.opener;
  questionsText.textContent = result.questions;
  recapText.textContent = result.recap;
  routeText.textContent = result.route;
  redflagText.textContent = result.redflag;
  paymentText.textContent = result.payment;

  renderPresetCards(data.presetKey);
}

function fillPresetOptions() {
  Object.entries(presets).forEach(([key, preset]) => {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = preset.name;
    presetSelect.appendChild(option);
  });
}

function randomChoice(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function loadSample() {
  presetSelect.value = randomChoice(Object.keys(presets));
  document.getElementById("leadType").value = randomChoice(Object.keys(leadLabels));
  document.getElementById("projectType").value = randomChoice(Object.keys(projectLabels));
  document.getElementById("callGoal").value = randomChoice(Object.keys(callGoalLabels));
  document.getElementById("tone").value = randomChoice(Object.keys(toneLines));
  controlInput.value = String(1 + Math.floor(Math.random() * 5));
  document.getElementById("context").value = randomChoice([
    "The lead sounds excited, but still has not named one clear owner or success metric.",
    "There may be a fit, but the budget and timeline signals still feel contradictory.",
    "The conversation needs to pull out what the project actually means before pricing starts.",
  ]);

  [...form.querySelectorAll('input[type="checkbox"]')].forEach((checkbox) => {
    checkbox.checked = Math.random() > 0.5;
  });

  update();
}

async function copyText(button, text) {
  const original = button.textContent;
  await navigator.clipboard.writeText(text);
  button.textContent = "Copied";
  setTimeout(() => {
    button.textContent = original;
  }, 1400);
}

fillPresetOptions();
presetSelect.value = "blurryLead";

form.addEventListener("input", update);
form.addEventListener("change", update);
sampleButton.addEventListener("click", loadSample);

document.querySelectorAll(".copy-button").forEach((button) => {
  button.addEventListener("click", () => {
    const target = document.getElementById(button.dataset.target);
    copyText(button, target.textContent);
  });
});

copyWalletButton.addEventListener("click", () => copyText(copyWalletButton, walletAddress.textContent));

update();
