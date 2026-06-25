import fs from "node:fs/promises";
import path from "node:path";
import { SpreadsheetFile, Workbook } from "@oai/artifact-tool";

const outputDir = path.resolve("outputs", "pitch-variants");
await fs.mkdir(outputDir, { recursive: true });

const games = [
  {
    slug: "pitch-for-dating",
    title: "Pitch for Dating Demo",
    gameTitle: "Pitch for Dating",
    subtitle: "A playful pitch-roast game for dating profiles, first-date energy, and romantic positioning gone slightly off the rails.",
    marketLabel: "Dating lane",
    markets: [
      ["Dating lane", "Pitching angle", "Roast flavor", "Classic trap to mock"],
      ["Dating Apps", "Profile bios, prompts, photos, openers, and app strategy.", "Optimization brain meets actual human chemistry.", "Treating a bio like a seed-stage memo."],
      ["First Dates", "Coffee, drinks, walks, dinner, and the awkward first impression funnel.", "Polite chaos, over-curated hobbies, and calendar logistics.", "Mistaking a checklist for a spark."],
      ["Friend Setups", "Warm intros, group dinners, double dates, and social proof.", "Everyone becomes an investor with weird diligence questions.", "Overselling compatibility because two people both like pasta."],
      ["Long-Term Fit", "Values, habits, conflict style, future plans, and daily-life compatibility.", "Relationship strategy dressed as product-market fit.", "Calling basic communication a moat."],
    ],
    black: [
      ["Card ID", "Dating lane", "Prompt card", "Pick"],
      ["B001", "Dating Apps", "My dating profile finally stands out because it says ____.", 1],
      ["B002", "Dating Apps", "The algorithm loved my opener until I mentioned ____.", 1],
      ["B003", "Dating Apps", "My photo strategy is built around ____.", 1],
      ["B004", "Dating Apps", "The bio was going great, then I described myself as ____.", 1],
      ["B005", "Dating Apps", "My unfair dating-app advantage is ____.", 1],
      ["B006", "First Dates", "The first date turned into a pitch deck about ____.", 1],
      ["B007", "First Dates", "The conversation had chemistry until ____ entered the room.", 1],
      ["B008", "First Dates", "I knew the date was doomed when they asked for ____.", 1],
      ["B009", "First Dates", "The strongest green flag was unexpectedly ____.", 1],
      ["B010", "First Dates", "My first-date thesis is simple: ____.", 1],
      ["B011", "Friend Setups", "Our mutual friend described them as ____.", 1],
      ["B012", "Friend Setups", "The warm intro came with one risk factor: ____.", 1],
      ["B013", "Friend Setups", "The group dinner became a diligence session on ____.", 1],
      ["B014", "Friend Setups", "The setup worked because both people were deeply passionate about ____.", 1],
      ["B015", "Friend Setups", "The friend who set us up conveniently forgot to mention ____.", 1],
      ["B016", "Long-Term Fit", "The relationship moat is clearly ____.", 1],
      ["B017", "Long-Term Fit", "Our five-year plan collapsed after discussing ____.", 1],
      ["B018", "Long-Term Fit", "The couple's OKR that scared everyone was ____.", 1],
      ["B019", "Long-Term Fit", "Compatibility means finding someone who tolerates ____.", 1],
      ["B020", "Long-Term Fit", "The love language nobody talks about is ____.", 1],
    ],
    white: [
      ["Card ID", "Dating lane", "Answer card", "Roast rating", "Pitch usefulness"],
      ["W001", "Dating Apps", "a bio that says fluent in sarcasm and nothing else", 5, 1],
      ["W002", "Dating Apps", "three sunglasses photos and a group shot audit problem", 5, 1],
      ["W003", "Dating Apps", "a hiking picture from 2019 carrying the whole brand", 4, 2],
      ["W004", "Dating Apps", "optimizing for matches while avoiding all vulnerability", 5, 2],
      ["W005", "Dating Apps", "a prompt answer that sounds like a LinkedIn headline", 5, 1],
      ["W006", "Dating Apps", "the phrase looking for someone who does not take life too seriously", 4, 1],
      ["W007", "Dating Apps", "A/B testing charm like it is ad creative", 5, 2],
      ["W008", "First Dates", "ordering natural wine and pretending to detect notes", 4, 2],
      ["W009", "First Dates", "a fifteen-minute monologue about therapy but not feelings", 5, 2],
      ["W010", "First Dates", "asking about siblings like a customer discovery call", 4, 3],
      ["W011", "First Dates", "a coffee walk with enterprise procurement energy", 5, 2],
      ["W012", "First Dates", "splitting appetizers and emotional labor", 5, 2],
      ["W013", "First Dates", "casually mentioning your ex as a market comparable", 5, 1],
      ["W014", "First Dates", "a green flag so subtle it needed subtitles", 3, 3],
      ["W015", "Friend Setups", "mutual friends doing brand damage control", 5, 2],
      ["W016", "Friend Setups", "a group chat with too much governance", 4, 2],
      ["W017", "Friend Setups", "social proof from someone who makes terrible decisions", 5, 1],
      ["W018", "Friend Setups", "a double date that became a panel interview", 5, 2],
      ["W019", "Friend Setups", "two people connected mainly by brunch logistics", 4, 2],
      ["W020", "Friend Setups", "a friend saying trust me with investor confidence", 4, 2],
      ["W021", "Long-Term Fit", "conflict resolution powered by shared calendar invites", 5, 3],
      ["W022", "Long-Term Fit", "a chores roadmap with quarterly resentment reviews", 5, 3],
      ["W023", "Long-Term Fit", "calling emotional availability a premium feature", 5, 2],
      ["W024", "Long-Term Fit", "a values conversation that accidentally became tax planning", 4, 3],
      ["W025", "Long-Term Fit", "someone who refills the Brita without needing applause", 3, 4],
      ["W026", "Long-Term Fit", "quietly accepting the other person's terrible playlist", 4, 3],
      ["W027", "All Lanes", "a red flag wearing a very nice jacket", 5, 1],
      ["W028", "All Lanes", "chemistry with no operating model", 5, 2],
      ["W029", "All Lanes", "a vibe check that failed due diligence", 5, 2],
      ["W030", "All Lanes", "main character energy with no customer support", 5, 1],
      ["W031", "All Lanes", "someone saying they are low maintenance with a 14-step routine", 5, 2],
      ["W032", "All Lanes", "a situationship pretending to be a pilot program", 5, 1],
    ],
    rubric: [
      ["Category", "What wins", "Score"],
      ["Funniest roast", "The answer gets a laugh without punching down or getting gross.", 3],
      ["Most dateable insight", "The joke reveals a real signal about compatibility, effort, or communication.", 2],
      ["Best pitch save", "The answer somehow turns a red flag into a charming story.", 1],
      ["Too personal penalty", "Deduct if the table says oof instead of laughing.", -1],
      ["House rule", "No naming real exes, active crushes, or identifiable private stories.", ""],
    ],
  },
  {
    slug: "pitch-for-startup",
    title: "Pitch for Startup Demo",
    gameTitle: "Pitch for Startup",
    subtitle: "A founder-friendly roast game for pressure-testing startup ideas, investor language, and go-to-market theater.",
    marketLabel: "Startup lane",
    markets: [
      ["Startup lane", "Pitching angle", "Roast flavor", "Classic trap to mock"],
      ["B2B SaaS", "Workflow tools, dashboards, copilots, and budget-owner persuasion.", "Enterprise jargon colliding with one tiny pilot.", "Calling a feature a platform before anyone logs in twice."],
      ["Consumer App", "Habits, communities, creator loops, and attention economics.", "Vibes, virality, and retention charts with commitment issues.", "Mistaking downloads for love."],
      ["Marketplace", "Supply, demand, liquidity, trust, and take-rate dreams.", "Chicken-and-egg problems wearing a growth-hack costume.", "Assuming both sides show up because the deck is balanced."],
      ["Deep Tech", "Hard science, hardware, infrastructure, and moonshot timelines.", "Brilliant technology trapped inside procurement gravity.", "Treating a lab result like a go-to-market plan."],
    ],
    black: [
      ["Card ID", "Startup lane", "Prompt card", "Pick"],
      ["B001", "B2B SaaS", "Our enterprise wedge is ____.", 1],
      ["B002", "B2B SaaS", "The buyer signs faster once they understand ____.", 1],
      ["B003", "B2B SaaS", "The dashboard becomes indispensable after it shows ____.", 1],
      ["B004", "B2B SaaS", "Our AI workflow automates everything except ____.", 1],
      ["B005", "B2B SaaS", "The expansion motion depends on ____.", 1],
      ["B006", "Consumer App", "Our consumer app goes viral when users discover ____.", 1],
      ["B007", "Consumer App", "Retention improved after we stopped measuring ____.", 1],
      ["B008", "Consumer App", "The community is sticky because everyone argues about ____.", 1],
      ["B009", "Consumer App", "The founder insists this is not a feature. It is ____.", 1],
      ["B010", "Consumer App", "Our habit loop is triggered by ____.", 1],
      ["B011", "Marketplace", "We solve the chicken-and-egg problem with ____.", 1],
      ["B012", "Marketplace", "Supply comes for the money, demand comes for ____.", 1],
      ["B013", "Marketplace", "The take rate only works after we ignore ____.", 1],
      ["B014", "Marketplace", "Liquidity is high if you define liquidity as ____.", 1],
      ["B015", "Marketplace", "Trust and safety is currently handled by ____.", 1],
      ["B016", "Deep Tech", "Our breakthrough technology is waiting on ____.", 1],
      ["B017", "Deep Tech", "The demo worked perfectly once we removed ____.", 1],
      ["B018", "Deep Tech", "The patent moat is strong, but the sales cycle includes ____.", 1],
      ["B019", "Deep Tech", "Our beachhead customer is any company brave enough to try ____.", 1],
      ["B020", "Deep Tech", "The roadmap says commercial launch after ____.", 1],
    ],
    white: [
      ["Card ID", "Startup lane", "Answer card", "Roast rating", "Pitch usefulness"],
      ["W001", "B2B SaaS", "a spreadsheet with a login screen", 5, 2],
      ["W002", "B2B SaaS", "an admin panel pretending to be a category", 5, 1],
      ["W003", "B2B SaaS", "a buyer who says circle back with Q4 budget energy", 4, 2],
      ["W004", "B2B SaaS", "SOC 2, SSO, and one customer named Chad", 5, 2],
      ["W005", "B2B SaaS", "workflow automation that forwards the problem to Ops", 5, 2],
      ["W006", "B2B SaaS", "a product-led motion blocked by procurement", 4, 3],
      ["W007", "B2B SaaS", "an ROI calculator built from founder confidence", 5, 1],
      ["W008", "Consumer App", "a streak feature doing all the parenting", 4, 2],
      ["W009", "Consumer App", "a waitlist that peaked during the launch tweet", 5, 1],
      ["W010", "Consumer App", "retention powered by guilt notifications", 5, 2],
      ["W011", "Consumer App", "a community tab with three posts and one argument", 5, 2],
      ["W012", "Consumer App", "calling boredom an engagement opportunity", 4, 2],
      ["W013", "Consumer App", "a founder saying Gen Z with investor hand gestures", 5, 1],
      ["W014", "Consumer App", "virality that requires paid acquisition", 5, 1],
      ["W015", "Marketplace", "both sides waiting for the other side to become real", 5, 3],
      ["W016", "Marketplace", "manual matching dressed up as liquidity", 5, 2],
      ["W017", "Marketplace", "trust and safety handled by vibes and refunds", 5, 2],
      ["W018", "Marketplace", "a take rate that works beautifully in row 47", 5, 2],
      ["W019", "Marketplace", "supply acquired through founder DMs", 4, 2],
      ["W020", "Marketplace", "demand generated by one newsletter sponsorship", 4, 1],
      ["W021", "Deep Tech", "a lab prototype with the social skills of a forklift", 5, 2],
      ["W022", "Deep Tech", "commercialization after one more grant cycle", 5, 2],
      ["W023", "Deep Tech", "a bill of materials that starts sweating under scale", 5, 3],
      ["W024", "Deep Tech", "a Nobel-level insight looking for a buyer persona", 5, 2],
      ["W025", "Deep Tech", "hardware margins described with spiritual optimism", 5, 1],
      ["W026", "Deep Tech", "a pilot site that requires a helmet and legal review", 4, 2],
      ["W027", "All Lanes", "a TAM chart that keeps zooming out until it works", 5, 1],
      ["W028", "All Lanes", "three logos from unpaid design partners", 5, 2],
      ["W029", "All Lanes", "a moat built from speed, taste, and caffeine", 5, 2],
      ["W030", "All Lanes", "a pricing page that quietly admits nobody knows", 4, 2],
      ["W031", "All Lanes", "unit economics with a tiny footnote doing heavy labor", 5, 2],
      ["W032", "All Lanes", "a pivot wearing the original company's jacket", 5, 1],
    ],
    rubric: [
      ["Category", "What wins", "Score"],
      ["Funniest roast", "The answer lands instantly and sounds like something a founder might actually say.", 3],
      ["Sharpest investor critique", "The joke exposes a real risk in GTM, margin, moat, retention, or buyer urgency.", 2],
      ["Most pitchable save", "The answer is ridiculous but can be reframed into a better pitch angle.", 1],
      ["Deck theater penalty", "Deduct if the answer is pure jargon and no one can explain the business.", -1],
      ["House rule", "After each round, write one actual improvement idea next to the winning roast.", ""],
    ],
  },
];

function writeTitle(sheet, title, subtitle, lastCol = "H") {
  sheet.getRange(`A1:${lastCol}1`).merge();
  sheet.getRange("A1").values = [[title]];
  sheet.getRange("A1").format = {
    font: { bold: true, size: 18, color: "#111827" },
    fill: "#F3F4F6",
    wrapText: true,
  };
  sheet.getRange(`A2:${lastCol}2`).merge();
  sheet.getRange("A2").values = [[subtitle]];
  sheet.getRange("A2").format = {
    font: { italic: true, color: "#374151" },
    fill: "#FFFFFF",
    wrapText: true,
  };
}

function styleHeader(range) {
  range.format = {
    fill: "#E5E7EB",
    font: { bold: true, color: "#111827" },
    borders: { preset: "all", style: "thin", color: "#D1D5DB" },
    wrapText: true,
  };
}

function styleTable(sheet, range, headerRange) {
  styleHeader(sheet.getRange(headerRange));
  sheet.getRange(range).format = {
    borders: { preset: "inside", style: "thin", color: "#E5E7EB" },
    wrapText: true,
    verticalAlignment: "top",
  };
}

async function buildGame(game) {
  const workbook = Workbook.create();
  const howTo = workbook.worksheets.add("How to Play");
  const board = workbook.worksheets.add("Round Board");
  const black = workbook.worksheets.add("Black Cards");
  const white = workbook.worksheets.add("White Cards");
  const markets = workbook.worksheets.add("Market Lens");
  const rubric = workbook.worksheets.add("Score Rubric");

  for (const sheet of [howTo, board, black, white, markets, rubric]) sheet.showGridLines = false;

  writeTitle(howTo, game.gameTitle, game.subtitle, "F");
  howTo.getRange("A4:F10").values = [
    ["Step", "What to do", "Tip", "", "", ""],
    ["1", `Pick one ${game.marketLabel.toLowerCase()} on the Round Board.`, "Start with a lane everyone can understand enough to roast.", "", "", ""],
    ["2", "Draw or choose one black prompt card.", "Use the suggested random ID or type your own Card ID.", "", "", ""],
    ["3", "Each player submits one white answer card.", "Players can filter the White Cards tab by lane or use All Lanes cards.", "", "", ""],
    ["4", "Read the funniest complete pitch aloud.", "The best answers are funny and reveal a real positioning issue.", "", "", ""],
    ["5", "Award points using the Score Rubric.", "Keep the pace fast; the roast should teach something.", "", "", ""],
    ["Lanes", game.markets.slice(1).map((row) => row[0]).join(", "), "These are narrow enough for repeatable jokes but broad enough for pitch ideas.", "", "", ""],
  ];
  styleTable(howTo, "A4:C10", "A4:C4");
  howTo.getRange("A:A").format.columnWidthPx = 170;
  howTo.getRange("B:B").format.columnWidthPx = 430;
  howTo.getRange("C:C").format.columnWidthPx = 420;
  howTo.freezePanes.freezeRows(4);

  writeTitle(board, "Round Board", `Choose a ${game.marketLabel.toLowerCase()}, draw a prompt, then keep score while the pitch gets lovingly roasted.`, "H");
  board.getRange("A4:B8").values = [
    [`Selected ${game.marketLabel.toLowerCase()}`, game.markets[1][0]],
    ["Suggested prompt ID", ""],
    ["Prompt text", ""],
    ["Optional white card ID", ""],
    ["White card text", ""],
  ];
  for (const row of [4, 5, 6, 7, 8]) board.getRange(`B${row}:H${row}`).merge();
  const blackLast = game.black.length + 3;
  const whiteLast = game.white.length + 3;
  board.getRange("B5").formulas = [[`=INDEX(FILTER('Black Cards'!$A$2:$A$${blackLast - 3},'Black Cards'!$B$2:$B$${blackLast - 3}=$B$4),RANDBETWEEN(1,COUNTIF('Black Cards'!$B$2:$B$${blackLast - 3},$B$4)))`]];
  board.getRange("B6").formulas = [[`=IFERROR(VLOOKUP($B$5,'Black Cards'!$A$2:$D$${blackLast - 3},3,FALSE),"")`]];
  board.getRange("B8").formulas = [[`=IFERROR(VLOOKUP($B$7,'White Cards'!$A$2:$E$${whiteLast - 3},3,FALSE),"")`]];
  board.getRange("A10:F14").values = [
    ["Player", "Round 1", "Round 2", "Round 3", "Round 4", "Total"],
    ["Player 1", 0, 0, 0, 0, "=SUM(B11:E11)"],
    ["Player 2", 0, 0, 0, 0, "=SUM(B12:E12)"],
    ["Player 3", 0, 0, 0, 0, "=SUM(B13:E13)"],
    ["Player 4", 0, 0, 0, 0, "=SUM(B14:E14)"],
  ];
  styleTable(board, "A4:B8", "A4:A8");
  styleTable(board, "A10:F14", "A10:F10");
  board.getRange("B4").dataValidation = { rule: { type: "list", values: game.markets.slice(1).map((row) => row[0]) } };
  board.getRange("A4:A8").format = { fill: "#F9FAFB", font: { bold: true }, wrapText: true };
  board.getRange("B4:B8").format = { fill: "#FFFFFF", borders: { preset: "all", style: "thin", color: "#D1D5DB" }, wrapText: true };
  board.getRange("B6:B8").format.rowHeightPx = 72;
  board.getRange("B11:F14").format.numberFormat = "0";
  board.getRange("A:A").format.columnWidthPx = 165;
  board.getRange("B:F").format.columnWidthPx = 95;
  board.getRange("G:H").format.columnWidthPx = 115;
  board.freezePanes.freezeRows(10);

  writeTitle(black, "Black Prompt Cards", "Fill-in-the-blank setup cards grouped by lane.", "D");
  black.getRange(`A4:D${blackLast}`).values = game.black;
  styleTable(black, `A4:D${blackLast}`, "A4:D4");
  black.getRange("A:A").format.columnWidthPx = 90;
  black.getRange("B:B").format.columnWidthPx = 155;
  black.getRange("C:C").format.columnWidthPx = 640;
  black.getRange("D:D").format.columnWidthPx = 65;
  black.freezePanes.freezeRows(4);
  const blackTable = black.tables.add(`A4:D${blackLast}`, true, "BlackCards");
  blackTable.style = "TableStyleLight1";
  blackTable.showBandedColumns = false;

  writeTitle(white, "White Answer Cards", "Roast cards that can be used within a lane or across all lanes.", "E");
  white.getRange(`A4:E${whiteLast}`).values = game.white;
  styleTable(white, `A4:E${whiteLast}`, "A4:E4");
  white.getRange("A:A").format.columnWidthPx = 90;
  white.getRange("B:B").format.columnWidthPx = 155;
  white.getRange("C:C").format.columnWidthPx = 620;
  white.getRange("D:E").format.columnWidthPx = 95;
  white.getRange(`D5:E${whiteLast}`).format.numberFormat = "0";
  white.freezePanes.freezeRows(4);
  const whiteTable = white.tables.add(`A4:E${whiteLast}`, true, "WhiteCards");
  whiteTable.style = "TableStyleLight1";
  whiteTable.showBandedColumns = false;

  writeTitle(markets, "Market Lens", "A narrow set of pitch playgrounds with enough texture for jokes and useful critique.", "D");
  markets.getRange(`A4:D${game.markets.length + 3}`).values = game.markets;
  styleTable(markets, `A4:D${game.markets.length + 3}`, "A4:D4");
  markets.getRange("A:A").format.columnWidthPx = 155;
  markets.getRange("B:D").format.columnWidthPx = 320;
  markets.freezePanes.freezeRows(4);

  writeTitle(rubric, "Score Rubric", "Use this when the judge is torn between funny, useful, and painfully accurate.", "C");
  rubric.getRange(`A4:C${game.rubric.length + 3}`).values = game.rubric;
  styleTable(rubric, `A4:C${game.rubric.length + 3}`, "A4:C4");
  rubric.getRange("A:A").format.columnWidthPx = 180;
  rubric.getRange("B:B").format.columnWidthPx = 620;
  rubric.getRange("C:C").format.columnWidthPx = 80;
  rubric.getRange(`C5:C${game.rubric.length + 3}`).format.numberFormat = "0";
  rubric.freezePanes.freezeRows(4);

  const gameDir = path.join(outputDir, game.slug);
  await fs.mkdir(gameDir, { recursive: true });
  const checks = [
    await workbook.inspect({ kind: "sheet", include: "id,name", maxChars: 3000 }),
    await workbook.inspect({
      kind: "match",
      searchTerm: "#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A",
      options: { useRegex: true, maxResults: 100 },
      summary: "formula error scan",
      maxChars: 2000,
    }),
  ];
  await fs.writeFile(path.join(gameDir, "qa-inspect.ndjson"), checks.map((c) => c.ndjson).join("\n"));

  for (const sheetName of ["How to Play", "Round Board", "Black Cards", "White Cards", "Market Lens", "Score Rubric"]) {
    const preview = await workbook.render({ sheetName, autoCrop: "all", scale: 1, format: "png" });
    await fs.writeFile(path.join(gameDir, `${sheetName.replaceAll(" ", "_")}.png`), new Uint8Array(await preview.arrayBuffer()));
  }

  const xlsx = await SpreadsheetFile.exportXlsx(workbook);
  const outPath = path.join(gameDir, `${game.title}.xlsx`);
  await xlsx.save(outPath);
  console.log(outPath);
}

for (const game of games) {
  await buildGame(game);
}
