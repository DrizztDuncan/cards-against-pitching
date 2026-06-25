import fs from "node:fs/promises";
import path from "node:path";
import { SpreadsheetFile, Workbook } from "@oai/artifact-tool";

const outputDir = path.resolve("outputs", "cards-against-pitching-demo");
await fs.mkdir(outputDir, { recursive: true });

const workbook = Workbook.create();
const howTo = workbook.worksheets.add("How to Play");
const board = workbook.worksheets.add("Round Board");
const black = workbook.worksheets.add("Black Cards");
const white = workbook.worksheets.add("White Cards");
const markets = workbook.worksheets.add("Market Lens");
const rubric = workbook.worksheets.add("Score Rubric");

const marketRows = [
  ["Market", "Pitching angle", "Roast flavor", "Founder trap to mock"],
  ["AI Productivity", "Tools that promise to save teams from meetings, docs, and themselves.", "Buzzword bingo with a side of demo magic.", "Calling every spreadsheet workflow an autonomous agent."],
  ["Creator Economy", "Products for creators, fans, sponsors, and parasocial growth loops.", "Hype metrics, vanity dashboards, and merch dreams.", "Mistaking a Discord server for a business model."],
  ["Climate Tech", "Decarbonization ideas across energy, buildings, food, and logistics.", "Serious mission, suspiciously perfect pilot math.", "Assuming procurement will move faster because the deck has leaves."],
  ["Longevity Wellness", "Healthspan products, diagnostics, supplements, coaching, and clinics.", "Biohacker poetry with premium subscription pricing.", "Putting a CGM on a problem that needed sleep."],
];

const blackRows = [
  ["Card ID", "Market", "Prompt card", "Pick"],
  ["B001", "AI Productivity", "Our AI co-pilot finally fixed the biggest enterprise problem: ____.", 1],
  ["B002", "AI Productivity", "The demo crashed, but investors still leaned in when we said ____.", 1],
  ["B003", "AI Productivity", "The moat is not the model. The moat is ____.", 1],
  ["B004", "AI Productivity", "The customer begged us to remove ____ from the workflow.", 1],
  ["B005", "AI Productivity", "By Q4, every knowledge worker will need ____ to survive.", 1],
  ["B006", "Creator Economy", "Our creator marketplace unlocks a totally new revenue stream: ____.", 1],
  ["B007", "Creator Economy", "The community engagement strategy is mostly ____.", 1],
  ["B008", "Creator Economy", "We pivoted from fans to brands after discovering ____.", 1],
  ["B009", "Creator Economy", "The viral loop broke when creators started demanding ____.", 1],
  ["B010", "Creator Economy", "Our CAC is low because our users are paid in ____.", 1],
  ["B011", "Climate Tech", "The pilot saved 3 tons of CO2 and somehow required ____.", 1],
  ["B012", "Climate Tech", "Our climate solution works best after the customer ignores ____.", 1],
  ["B013", "Climate Tech", "The investor asked about payback period, so we showed them ____.", 1],
  ["B014", "Climate Tech", "The go-to-market plan is basically selling ____ to facilities managers.", 1],
  ["B015", "Climate Tech", "We call it circular economy because ____ keeps coming back.", 1],
  ["B016", "Longevity Wellness", "Our protocol adds seven years to your life, assuming you can afford ____.", 1],
  ["B017", "Longevity Wellness", "The clinical evidence is early, but the founder is very confident about ____.", 1],
  ["B018", "Longevity Wellness", "The app recommends sleeping more, drinking water, and ____.", 1],
  ["B019", "Longevity Wellness", "We are not a supplement company. We are a platform for ____.", 1],
  ["B020", "Longevity Wellness", "The premium plan includes lab work, coaching, and ____.", 1],
];

const whiteRows = [
  ["Card ID", "Market", "Answer card", "Roast rating", "Pitch usefulness"],
  ["W001", "AI Productivity", "a chatbot confidently summarizing the wrong PDF", 5, 2],
  ["W002", "AI Productivity", "a calendar invite titled quick sync", 4, 1],
  ["W003", "AI Productivity", "a proprietary workflow graph nobody can explain", 4, 3],
  ["W004", "AI Productivity", "SOC 2 as a personality trait", 3, 3],
  ["W005", "AI Productivity", "the phrase human-in-the-loop doing all the work", 5, 2],
  ["W006", "AI Productivity", "an intern manually labeling the training data at 2 a.m.", 4, 2],
  ["W007", "AI Productivity", "a Slack bot with founder energy and no permissions model", 4, 2],
  ["W008", "Creator Economy", "a link-in-bio page with delusions of grandeur", 5, 2],
  ["W009", "Creator Economy", "brand-safe chaos", 4, 3],
  ["W010", "Creator Economy", "a revenue share so small it needs microscopy", 5, 2],
  ["W011", "Creator Economy", "parasocial churn reduction", 4, 3],
  ["W012", "Creator Economy", "merch inventory hiding in the founder's garage", 4, 1],
  ["W013", "Creator Economy", "a waitlist made entirely of friends from Twitter", 3, 1],
  ["W014", "Creator Economy", "community vibes that mysteriously require a head of sales", 4, 2],
  ["W015", "Climate Tech", "a pilot project powered by grant money and hope", 5, 2],
  ["W016", "Climate Tech", "a carbon offset spreadsheet wearing a hard hat", 5, 2],
  ["W017", "Climate Tech", "procurement timelines measured in ice ages", 4, 2],
  ["W018", "Climate Tech", "a dashboard that turns guilt into ARR", 4, 3],
  ["W019", "Climate Tech", "beautiful unit economics after excluding hardware, labor, and reality", 5, 1],
  ["W020", "Climate Tech", "an enterprise buyer who loves sustainability until budget season", 4, 2],
  ["W021", "Longevity Wellness", "a $249 blood test that says you are tired", 5, 2],
  ["W022", "Longevity Wellness", "a supplement stack organized like a cap table", 4, 2],
  ["W023", "Longevity Wellness", "biohacking your way back to basic vegetables", 5, 2],
  ["W024", "Longevity Wellness", "a founder with perfect biomarkers and no clinical trial", 5, 1],
  ["W025", "Longevity Wellness", "premium sleep advice delivered at midnight", 4, 2],
  ["W026", "Longevity Wellness", "a wearable alerting you that capitalism raised your cortisol", 5, 3],
  ["W027", "All Markets", "a TAM slide shaped like a hockey stick and a prayer", 5, 2],
  ["W028", "All Markets", "three advisors and zero customers", 5, 1],
  ["W029", "All Markets", "the word community doing the job of product-market fit", 5, 2],
  ["W030", "All Markets", "a moat made of vibes, acronyms, and a Notion doc", 5, 1],
  ["W031", "All Markets", "a pricing page that says contact sales because nobody knows", 4, 2],
  ["W032", "All Markets", "a founder saying bottoms-up enterprise motion with a straight face", 5, 2],
];

const rubricRows = [
  ["Category", "What wins", "Score"],
  ["Funniest roast", "The table laughs immediately and the target pitch still feels recognizable.", 3],
  ["Best strategic burn", "The answer exposes a real go-to-market, moat, pricing, or customer flaw.", 2],
  ["Most plausible pitch", "The answer could weirdly become an actual investor slide.", 1],
  ["Too real penalty", "Deduct if everyone stops laughing because it describes last quarter.", -1],
  ["House rule", "Pitcher reads the black card, players submit white cards, pitcher awards points.", ""],
];

const scoreRows = [
  ["Player", "Round 1", "Round 2", "Round 3", "Round 4", "Total"],
  ["Player 1", 0, 0, 0, 0, "=SUM(B12:E12)"],
  ["Player 2", 0, 0, 0, 0, "=SUM(B13:E13)"],
  ["Player 3", 0, 0, 0, 0, "=SUM(B14:E14)"],
  ["Player 4", 0, 0, 0, 0, "=SUM(B15:E15)"],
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

for (const sheet of [howTo, board, black, white, markets, rubric]) {
  sheet.showGridLines = false;
}

writeTitle(howTo, "Cards Against Pitching", "A fast, roast-heavy pitch practice game for founders, investors, and brutally honest friends.", "F");
howTo.getRange("A4:F10").values = [
  ["Step", "What to do", "Tip", "", "", ""],
  ["1", "Pick one market on the Round Board.", "Start with a market the group understands enough to roast.", "", "", ""],
  ["2", "Draw or choose one black prompt card.", "Use the suggested random ID or type your own Card ID.", "", "", ""],
  ["3", "Each player submits one white answer card.", "Players can filter the White Cards tab by market or use All Markets cards.", "", "", ""],
  ["4", "Pitcher reads the funniest complete pitch aloud.", "The best answers roast the pitch and still reveal a real business issue.", "", "", ""],
  ["5", "Award points using the Score Rubric.", "Keep it loose. This is a demo, not a board meeting.", "", "", ""],
  ["Markets", "AI Productivity, Creator Economy, Climate Tech, Longevity Wellness", "These are narrow enough for repeatable jokes but broad enough for pitch ideas.", "", "", ""],
];
styleTable(howTo, "A4:C10", "A4:C4");
howTo.getRange("A4:C10").format.columnWidthPx = 170;
howTo.getRange("B4:B10").format.columnWidthPx = 430;
howTo.getRange("C4:C10").format.columnWidthPx = 420;
howTo.freezePanes.freezeRows(4);

writeTitle(board, "Round Board", "Choose a market, draw a prompt, then keep score while the roast gets productively uncomfortable.", "H");
board.getRange("A4:B8").values = [
  ["Selected market", "AI Productivity"],
  ["Suggested prompt ID", ""],
  ["Prompt text", ""],
  ["Optional white card ID", ""],
  ["White card text", ""],
];
for (const row of [4, 5, 6, 7, 8]) {
  board.getRange(`B${row}:H${row}`).merge();
}
board.getRange("B5").formulas = [["=INDEX(FILTER('Black Cards'!$A$2:$A$21,'Black Cards'!$B$2:$B$21=$B$4),RANDBETWEEN(1,COUNTIF('Black Cards'!$B$2:$B$21,$B$4)))"]];
board.getRange("B6").formulas = [["=IFERROR(VLOOKUP($B$5,'Black Cards'!$A$2:$D$21,3,FALSE),\"\")"]];
board.getRange("B8").formulas = [["=IFERROR(VLOOKUP($B$7,'White Cards'!$A$2:$E$33,3,FALSE),\"\")"]];
board.getRange("A10:F14").values = scoreRows;
styleTable(board, "A4:B8", "A4:A8");
styleTable(board, "A10:F15", "A10:F10");
board.getRange("B4").dataValidation = { rule: { type: "list", values: ["AI Productivity", "Creator Economy", "Climate Tech", "Longevity Wellness"] } };
board.getRange("A4:A8").format = { fill: "#F9FAFB", font: { bold: true }, wrapText: true };
board.getRange("B4:B8").format = { fill: "#FFFFFF", borders: { preset: "all", style: "thin", color: "#D1D5DB" }, wrapText: true };
board.getRange("B6:B8").format.rowHeightPx = 72;
board.getRange("A10:F10").format = { fill: "#E5E7EB", font: { bold: true }, borders: { preset: "all", style: "thin", color: "#D1D5DB" } };
board.getRange("B12:F15").format.numberFormat = "0";
board.getRange("A:A").format.columnWidthPx = 165;
board.getRange("B:F").format.columnWidthPx = 95;
board.getRange("G:H").format.columnWidthPx = 115;
board.freezePanes.freezeRows(10);

writeTitle(black, "Black Prompt Cards", "Fill-in-the-blank setup cards grouped by market.", "D");
black.getRange(`A4:D${blackRows.length + 3}`).values = blackRows;
styleTable(black, `A4:D${blackRows.length + 3}`, "A4:D4");
black.getRange("A4:D4").format.autofitColumns();
black.getRange("A:A").format.columnWidthPx = 90;
black.getRange("B:B").format.columnWidthPx = 155;
black.getRange("C:C").format.columnWidthPx = 640;
black.getRange("D:D").format.columnWidthPx = 65;
black.freezePanes.freezeRows(4);
const blackTable = black.tables.add(`A4:D${blackRows.length + 3}`, true, "BlackCards");
blackTable.style = "TableStyleLight1";
blackTable.showBandedColumns = false;

writeTitle(white, "White Answer Cards", "Roast cards that can be used within a market or across all markets.", "E");
white.getRange(`A4:E${whiteRows.length + 3}`).values = whiteRows;
styleTable(white, `A4:E${whiteRows.length + 3}`, "A4:E4");
white.getRange("A:A").format.columnWidthPx = 90;
white.getRange("B:B").format.columnWidthPx = 155;
white.getRange("C:C").format.columnWidthPx = 620;
white.getRange("D:E").format.columnWidthPx = 95;
white.getRange(`D5:E${whiteRows.length + 3}`).format.numberFormat = "0";
white.freezePanes.freezeRows(4);
const whiteTable = white.tables.add(`A4:E${whiteRows.length + 3}`, true, "WhiteCards");
whiteTable.style = "TableStyleLight1";
whiteTable.showBandedColumns = false;

writeTitle(markets, "Market Lens", "A narrow set of pitch playgrounds with enough texture for jokes and useful critique.", "D");
markets.getRange(`A4:D${marketRows.length + 3}`).values = marketRows;
styleTable(markets, `A4:D${marketRows.length + 3}`, "A4:D4");
markets.getRange("A:A").format.columnWidthPx = 155;
markets.getRange("B:D").format.columnWidthPx = 320;
markets.freezePanes.freezeRows(4);

writeTitle(rubric, "Score Rubric", "Use this when the pitcher is torn between mean, useful, and disturbingly accurate.", "C");
rubric.getRange(`A4:C${rubricRows.length + 3}`).values = rubricRows;
styleTable(rubric, `A4:C${rubricRows.length + 3}`, "A4:C4");
rubric.getRange("A:A").format.columnWidthPx = 170;
rubric.getRange("B:B").format.columnWidthPx = 620;
rubric.getRange("C:C").format.columnWidthPx = 80;
rubric.getRange(`C5:C${rubricRows.length + 3}`).format.numberFormat = "0";
rubric.freezePanes.freezeRows(4);

const checks = [];
checks.push(await workbook.inspect({ kind: "sheet", include: "id,name", maxChars: 3000 }));
checks.push(await workbook.inspect({
  kind: "match",
  searchTerm: "#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A",
  options: { useRegex: true, maxResults: 100 },
  summary: "formula error scan",
  maxChars: 2000,
}));
await fs.writeFile(path.join(outputDir, "qa-inspect.ndjson"), checks.map((c) => c.ndjson).join("\n"));

for (const sheetName of ["How to Play", "Round Board", "Black Cards", "White Cards", "Market Lens", "Score Rubric"]) {
  const preview = await workbook.render({ sheetName, autoCrop: "all", scale: 1, format: "png" });
  await fs.writeFile(path.join(outputDir, `${sheetName.replaceAll(" ", "_")}.png`), new Uint8Array(await preview.arrayBuffer()));
}

const xlsx = await SpreadsheetFile.exportXlsx(workbook);
const outPath = path.join(outputDir, "Cards Against Pitching Demo.xlsx");
await xlsx.save(outPath);
console.log(outPath);
