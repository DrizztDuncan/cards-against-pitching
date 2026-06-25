const sheetUrls = {
  pitching: "https://docs.google.com/spreadsheets/d/1V1I6S-sBO3uR36Z15MoniaFkSFRMsOZ5n_Nu-zVza2g/edit",
  dating: "https://docs.google.com/spreadsheets/d/1RtkY1VLZ71SpczUM2NYhlmXdcCPcK1a_CnoTXRyPuAg/edit",
  startup: "https://docs.google.com/spreadsheets/d/1wiYnx9FA7By9ljhy_XWUvDfCk6bZsKQy84a-ChlsrcU/edit",
};

const games = {
  pitching: {
    title: "Pitching",
    description:
      "Roast investor-style pitches across AI productivity, creator economy, climate tech, and longevity wellness. The joke wins when it also exposes a real pitch weakness.",
    lanes: ["AI Productivity", "Creator Economy", "Climate Tech", "Longevity Wellness"],
    black: [
      ["B001", "AI Productivity", "Our AI co-pilot finally fixed the biggest enterprise problem: ____."],
      ["B002", "AI Productivity", "The demo crashed, but investors still leaned in when we said ____."],
      ["B003", "AI Productivity", "The moat is not the model. The moat is ____."],
      ["B004", "AI Productivity", "The customer begged us to remove ____ from the workflow."],
      ["B005", "AI Productivity", "By Q4, every knowledge worker will need ____ to survive."],
      ["B006", "Creator Economy", "Our creator marketplace unlocks a totally new revenue stream: ____."],
      ["B007", "Creator Economy", "The community engagement strategy is mostly ____."],
      ["B008", "Creator Economy", "We pivoted from fans to brands after discovering ____."],
      ["B009", "Creator Economy", "The viral loop broke when creators started demanding ____."],
      ["B010", "Creator Economy", "Our CAC is low because our users are paid in ____."],
      ["B011", "Climate Tech", "The pilot saved 3 tons of CO2 and somehow required ____."],
      ["B012", "Climate Tech", "Our climate solution works best after the customer ignores ____."],
      ["B013", "Climate Tech", "The investor asked about payback period, so we showed them ____."],
      ["B014", "Climate Tech", "The go-to-market plan is basically selling ____ to facilities managers."],
      ["B015", "Climate Tech", "We call it circular economy because ____ keeps coming back."],
      ["B016", "Longevity Wellness", "Our protocol adds seven years to your life, assuming you can afford ____."],
      ["B017", "Longevity Wellness", "The clinical evidence is early, but the founder is very confident about ____."],
      ["B018", "Longevity Wellness", "The app recommends sleeping more, drinking water, and ____."],
      ["B019", "Longevity Wellness", "We are not a supplement company. We are a platform for ____."],
      ["B020", "Longevity Wellness", "The premium plan includes lab work, coaching, and ____."],
    ],
    white: [
      ["W001", "AI Productivity", "a chatbot confidently summarizing the wrong PDF"],
      ["W002", "AI Productivity", "a calendar invite titled quick sync"],
      ["W003", "AI Productivity", "a proprietary workflow graph nobody can explain"],
      ["W004", "AI Productivity", "SOC 2 as a personality trait"],
      ["W005", "AI Productivity", "the phrase human-in-the-loop doing all the work"],
      ["W006", "AI Productivity", "an intern manually labeling the training data at 2 a.m."],
      ["W007", "AI Productivity", "a Slack bot with founder energy and no permissions model"],
      ["W008", "Creator Economy", "a link-in-bio page with delusions of grandeur"],
      ["W009", "Creator Economy", "brand-safe chaos"],
      ["W010", "Creator Economy", "a revenue share so small it needs microscopy"],
      ["W011", "Creator Economy", "parasocial churn reduction"],
      ["W012", "Creator Economy", "merch inventory hiding in the founder's garage"],
      ["W013", "Creator Economy", "a waitlist made entirely of friends from Twitter"],
      ["W014", "Creator Economy", "community vibes that mysteriously require a head of sales"],
      ["W015", "Climate Tech", "a pilot project powered by grant money and hope"],
      ["W016", "Climate Tech", "a carbon offset spreadsheet wearing a hard hat"],
      ["W017", "Climate Tech", "procurement timelines measured in ice ages"],
      ["W018", "Climate Tech", "a dashboard that turns guilt into ARR"],
      ["W019", "Climate Tech", "beautiful unit economics after excluding hardware, labor, and reality"],
      ["W020", "Climate Tech", "an enterprise buyer who loves sustainability until budget season"],
      ["W021", "Longevity Wellness", "a $249 blood test that says you are tired"],
      ["W022", "Longevity Wellness", "a supplement stack organized like a cap table"],
      ["W023", "Longevity Wellness", "biohacking your way back to basic vegetables"],
      ["W024", "Longevity Wellness", "a founder with perfect biomarkers and no clinical trial"],
      ["W025", "Longevity Wellness", "premium sleep advice delivered at midnight"],
      ["W026", "Longevity Wellness", "a wearable alerting you that capitalism raised your cortisol"],
      ["W027", "All Markets", "a TAM slide shaped like a hockey stick and a prayer"],
      ["W028", "All Markets", "three advisors and zero customers"],
      ["W029", "All Markets", "the word community doing the job of product-market fit"],
      ["W030", "All Markets", "a moat made of vibes, acronyms, and a Notion doc"],
      ["W031", "All Markets", "a pricing page that says contact sales because nobody knows"],
      ["W032", "All Markets", "a founder saying bottoms-up enterprise motion with a straight face"],
    ],
  },
  dating: {
    title: "Dating",
    description:
      "Pitch yourself, your friend, or an imaginary date like a dating profile that accidentally hired a growth team. Keep it funny, kind, and just sharp enough.",
    lanes: ["Dating Apps", "First Dates", "Friend Setups", "Long-Term Fit"],
    black: [
      ["B001", "Dating Apps", "My dating profile finally stands out because it says ____."],
      ["B002", "Dating Apps", "The algorithm loved my opener until I mentioned ____."],
      ["B003", "Dating Apps", "My photo strategy is built around ____."],
      ["B004", "Dating Apps", "The bio was going great, then I described myself as ____."],
      ["B005", "Dating Apps", "My unfair dating-app advantage is ____."],
      ["B006", "First Dates", "The first date turned into a pitch deck about ____."],
      ["B007", "First Dates", "The conversation had chemistry until ____ entered the room."],
      ["B008", "First Dates", "I knew the date was doomed when they asked for ____."],
      ["B009", "First Dates", "The strongest green flag was unexpectedly ____."],
      ["B010", "First Dates", "My first-date thesis is simple: ____."],
      ["B011", "Friend Setups", "Our mutual friend described them as ____."],
      ["B012", "Friend Setups", "The warm intro came with one risk factor: ____."],
      ["B013", "Friend Setups", "The group dinner became a diligence session on ____."],
      ["B014", "Friend Setups", "The setup worked because both people were deeply passionate about ____."],
      ["B015", "Friend Setups", "The friend who set us up conveniently forgot to mention ____."],
      ["B016", "Long-Term Fit", "The relationship moat is clearly ____."],
      ["B017", "Long-Term Fit", "Our five-year plan collapsed after discussing ____."],
      ["B018", "Long-Term Fit", "The couple's OKR that scared everyone was ____."],
      ["B019", "Long-Term Fit", "Compatibility means finding someone who tolerates ____."],
      ["B020", "Long-Term Fit", "The love language nobody talks about is ____."],
    ],
    white: [
      ["W001", "Dating Apps", "a bio that says fluent in sarcasm and nothing else"],
      ["W002", "Dating Apps", "three sunglasses photos and a group shot audit problem"],
      ["W003", "Dating Apps", "a hiking picture from 2019 carrying the whole brand"],
      ["W004", "Dating Apps", "optimizing for matches while avoiding all vulnerability"],
      ["W005", "Dating Apps", "a prompt answer that sounds like a LinkedIn headline"],
      ["W006", "Dating Apps", "the phrase looking for someone who does not take life too seriously"],
      ["W007", "Dating Apps", "A/B testing charm like it is ad creative"],
      ["W008", "First Dates", "ordering natural wine and pretending to detect notes"],
      ["W009", "First Dates", "a fifteen-minute monologue about therapy but not feelings"],
      ["W010", "First Dates", "asking about siblings like a customer discovery call"],
      ["W011", "First Dates", "a coffee walk with enterprise procurement energy"],
      ["W012", "First Dates", "splitting appetizers and emotional labor"],
      ["W013", "First Dates", "casually mentioning your ex as a market comparable"],
      ["W014", "First Dates", "a green flag so subtle it needed subtitles"],
      ["W015", "Friend Setups", "mutual friends doing brand damage control"],
      ["W016", "Friend Setups", "a group chat with too much governance"],
      ["W017", "Friend Setups", "social proof from someone who makes terrible decisions"],
      ["W018", "Friend Setups", "a double date that became a panel interview"],
      ["W019", "Friend Setups", "two people connected mainly by brunch logistics"],
      ["W020", "Friend Setups", "a friend saying trust me with investor confidence"],
      ["W021", "Long-Term Fit", "conflict resolution powered by shared calendar invites"],
      ["W022", "Long-Term Fit", "a chores roadmap with quarterly resentment reviews"],
      ["W023", "Long-Term Fit", "calling emotional availability a premium feature"],
      ["W024", "Long-Term Fit", "a values conversation that accidentally became tax planning"],
      ["W025", "Long-Term Fit", "someone who refills the Brita without needing applause"],
      ["W026", "Long-Term Fit", "quietly accepting the other person's terrible playlist"],
      ["W027", "All Lanes", "a red flag wearing a very nice jacket"],
      ["W028", "All Lanes", "chemistry with no operating model"],
      ["W029", "All Lanes", "a vibe check that failed due diligence"],
      ["W030", "All Lanes", "main character energy with no customer support"],
      ["W031", "All Lanes", "someone saying they are low maintenance with a 14-step routine"],
      ["W032", "All Lanes", "a situationship pretending to be a pilot program"],
    ],
  },
  startup: {
    title: "Startup",
    description:
      "Pressure-test startup pitches by turning every founder trope into a playable card. The best roast should still point toward a better company.",
    lanes: ["B2B SaaS", "Consumer App", "Marketplace", "Deep Tech"],
    black: [
      ["B001", "B2B SaaS", "Our enterprise wedge is ____."],
      ["B002", "B2B SaaS", "The buyer signs faster once they understand ____."],
      ["B003", "B2B SaaS", "The dashboard becomes indispensable after it shows ____."],
      ["B004", "B2B SaaS", "Our AI workflow automates everything except ____."],
      ["B005", "B2B SaaS", "The expansion motion depends on ____."],
      ["B006", "Consumer App", "Our consumer app goes viral when users discover ____."],
      ["B007", "Consumer App", "Retention improved after we stopped measuring ____."],
      ["B008", "Consumer App", "The community is sticky because everyone argues about ____."],
      ["B009", "Consumer App", "The founder insists this is not a feature. It is ____."],
      ["B010", "Consumer App", "Our habit loop is triggered by ____."],
      ["B011", "Marketplace", "We solve the chicken-and-egg problem with ____."],
      ["B012", "Marketplace", "Supply comes for the money, demand comes for ____."],
      ["B013", "Marketplace", "The take rate only works after we ignore ____."],
      ["B014", "Marketplace", "Liquidity is high if you define liquidity as ____."],
      ["B015", "Marketplace", "Trust and safety is currently handled by ____."],
      ["B016", "Deep Tech", "Our breakthrough technology is waiting on ____."],
      ["B017", "Deep Tech", "The demo worked perfectly once we removed ____."],
      ["B018", "Deep Tech", "The patent moat is strong, but the sales cycle includes ____."],
      ["B019", "Deep Tech", "Our beachhead customer is any company brave enough to try ____."],
      ["B020", "Deep Tech", "The roadmap says commercial launch after ____."],
    ],
    white: [
      ["W001", "B2B SaaS", "a spreadsheet with a login screen"],
      ["W002", "B2B SaaS", "an admin panel pretending to be a category"],
      ["W003", "B2B SaaS", "a buyer who says circle back with Q4 budget energy"],
      ["W004", "B2B SaaS", "SOC 2, SSO, and one customer named Chad"],
      ["W005", "B2B SaaS", "workflow automation that forwards the problem to Ops"],
      ["W006", "B2B SaaS", "a product-led motion blocked by procurement"],
      ["W007", "B2B SaaS", "an ROI calculator built from founder confidence"],
      ["W008", "Consumer App", "a streak feature doing all the parenting"],
      ["W009", "Consumer App", "a waitlist that peaked during the launch tweet"],
      ["W010", "Consumer App", "retention powered by guilt notifications"],
      ["W011", "Consumer App", "a community tab with three posts and one argument"],
      ["W012", "Consumer App", "calling boredom an engagement opportunity"],
      ["W013", "Consumer App", "a founder saying Gen Z with investor hand gestures"],
      ["W014", "Consumer App", "virality that requires paid acquisition"],
      ["W015", "Marketplace", "both sides waiting for the other side to become real"],
      ["W016", "Marketplace", "manual matching dressed up as liquidity"],
      ["W017", "Marketplace", "trust and safety handled by vibes and refunds"],
      ["W018", "Marketplace", "a take rate that works beautifully in row 47"],
      ["W019", "Marketplace", "supply acquired through founder DMs"],
      ["W020", "Marketplace", "demand generated by one newsletter sponsorship"],
      ["W021", "Deep Tech", "a lab prototype with the social skills of a forklift"],
      ["W022", "Deep Tech", "commercialization after one more grant cycle"],
      ["W023", "Deep Tech", "a bill of materials that starts sweating under scale"],
      ["W024", "Deep Tech", "a Nobel-level insight looking for a buyer persona"],
      ["W025", "Deep Tech", "hardware margins described with spiritual optimism"],
      ["W026", "Deep Tech", "a pilot site that requires a helmet and legal review"],
      ["W027", "All Lanes", "a TAM chart that keeps zooming out until it works"],
      ["W028", "All Lanes", "three logos from unpaid design partners"],
      ["W029", "All Lanes", "a moat built from speed, taste, and caffeine"],
      ["W030", "All Lanes", "a pricing page that quietly admits nobody knows"],
      ["W031", "All Lanes", "unit economics with a tiny footnote doing heavy labor"],
      ["W032", "All Lanes", "a pivot wearing the original company's jacket"],
    ],
  },
};

const state = {
  theme: "pitching",
  lane: "AI Productivity",
  round: 1,
  judgeIndex: 0,
  prompt: null,
  hand: [],
  submissions: [],
  players: [
    { name: "Player 1", score: 0 },
    { name: "Player 2", score: 0 },
    { name: "Player 3", score: 0 },
  ],
};

const $ = (id) => document.getElementById(id);

function card(row) {
  return { id: row[0], lane: row[1], text: row[2] };
}

function pickRandom(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function eligibleWhiteCards() {
  const game = games[state.theme];
  return game.white.map(card).filter((item) => item.lane === state.lane || item.lane.startsWith("All"));
}

function drawPrompt() {
  const prompts = games[state.theme].black.map(card).filter((item) => item.lane === state.lane);
  state.prompt = pickRandom(prompts);
  state.submissions = [];
  render();
}

function drawHand() {
  const deck = [...eligibleWhiteCards()];
  state.hand = [];
  while (state.hand.length < Math.min(7, deck.length)) {
    const index = Math.floor(Math.random() * deck.length);
    state.hand.push(deck.splice(index, 1)[0]);
  }
  render();
}

function submitCard(answer) {
  const player = state.players[(state.submissions.length + state.judgeIndex + 1) % state.players.length];
  state.submissions.push({ answer, player: player.name });
  state.hand = state.hand.filter((item) => item.id !== answer.id);
  render();
}

function awardPoint(playerName) {
  const player = state.players.find((item) => item.name === playerName);
  if (player) player.score += 1;
  state.round += 1;
  state.judgeIndex = (state.judgeIndex + 1) % state.players.length;
  drawPrompt();
  drawHand();
}

function newRound() {
  state.round += 1;
  state.judgeIndex = (state.judgeIndex + 1) % state.players.length;
  drawPrompt();
  drawHand();
}

function resetGame() {
  state.round = 1;
  state.judgeIndex = 0;
  state.players = state.players.map((player) => ({ ...player, score: 0 }));
  drawPrompt();
  drawHand();
}

function setTheme(theme) {
  state.theme = theme;
  state.lane = games[theme].lanes[0];
  state.round = 1;
  state.judgeIndex = 0;
  state.submissions = [];
  document.querySelectorAll(".theme-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.theme === theme);
  });
  drawPrompt();
  drawHand();
}

function renderLanes() {
  const select = $("laneSelect");
  select.innerHTML = "";
  games[state.theme].lanes.forEach((lane) => {
    const option = document.createElement("option");
    option.value = lane;
    option.textContent = lane;
    option.selected = lane === state.lane;
    select.append(option);
  });
}

function renderPrompt() {
  const prompt = state.prompt || { id: "B000", lane: state.lane, text: "Draw a prompt to start the roast." };
  $("promptLane").textContent = prompt.lane;
  $("promptText").textContent = prompt.text;
  $("promptId").textContent = prompt.id;
}

function renderThemeDetails() {
  const game = games[state.theme];
  $("themeTitle").textContent = `Pitch for ${game.title}`;
  $("themeDescription").textContent = game.description;
  $("sheetLinks").innerHTML = `<a href="${sheetUrls[state.theme]}" target="_blank" rel="noreferrer">Open source sheet</a>`;
}

function renderPlayers() {
  $("roundNumber").textContent = state.round;
  $("judgeName").textContent = `Judge: ${state.players[state.judgeIndex]?.name || "Player 1"}`;
  $("players").innerHTML = "";
  state.players.forEach((player) => {
    const row = document.createElement("div");
    row.className = "player-row";
    row.innerHTML = `<strong>${player.name}</strong><span>${player.score}</span>`;
    const button = document.createElement("button");
    button.className = "mini-button";
    button.type = "button";
    button.textContent = "+";
    button.title = `Give ${player.name} a point`;
    button.addEventListener("click", () => {
      player.score += 1;
      renderPlayers();
    });
    row.append(button);
    $("players").append(row);
  });
}

function renderHand() {
  const hand = $("hand");
  const template = $("answerTemplate");
  hand.innerHTML = "";
  state.hand.forEach((answer) => {
    const node = template.content.firstElementChild.cloneNode(true);
    node.querySelector(".card-kicker").textContent = answer.lane;
    node.querySelector("p").textContent = answer.text;
    node.querySelector(".card-id").textContent = answer.id;
    node.addEventListener("click", () => submitCard(answer));
    hand.append(node);
  });
}

function renderSubmissions() {
  const target = $("submissions");
  target.innerHTML = "";
  $("submissionCount").textContent = `${state.submissions.length} cards`;
  if (!state.submissions.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "No cards submitted yet. Pick a white card from your hand.";
    target.append(empty);
    return;
  }
  state.submissions.forEach(({ answer, player }) => {
    const cardEl = document.createElement("article");
    cardEl.className = "submission-card";
    cardEl.innerHTML = `
      <span class="card-kicker">${player}</span>
      <p>${answer.text}</p>
      <div class="submission-actions">
        <span class="card-id">${answer.id}</span>
      </div>
    `;
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Award";
    button.addEventListener("click", () => awardPoint(player));
    cardEl.querySelector(".submission-actions").append(button);
    target.append(cardEl);
  });
}

function render() {
  renderLanes();
  renderPrompt();
  renderThemeDetails();
  renderPlayers();
  renderHand();
  renderSubmissions();
}

document.querySelectorAll(".theme-button").forEach((button) => {
  button.addEventListener("click", () => setTheme(button.dataset.theme));
});

$("laneSelect").addEventListener("change", (event) => {
  state.lane = event.target.value;
  drawPrompt();
  drawHand();
});

$("drawPrompt").addEventListener("click", drawPrompt);
$("drawHand").addEventListener("click", drawHand);
$("newRound").addEventListener("click", newRound);
$("resetGame").addEventListener("click", resetGame);
$("addPlayer").addEventListener("click", () => {
  const input = $("playerName");
  const name = input.value.trim();
  if (!name) return;
  state.players.push({ name, score: 0 });
  input.value = `Player ${state.players.length + 1}`;
  renderPlayers();
});

drawPrompt();
drawHand();
