import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const logic = require("../dashboard-logic.js");

function loadData() {
  const context = { window: {}, console };
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(new URL("../data.js", import.meta.url), "utf8"), context);
  return context.window;
}

function loadSites() {
  const raw = JSON.parse(fs.readFileSync(new URL("../sites.json", import.meta.url), "utf8"));
  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(new URL("../sites.js", import.meta.url), "utf8"), context);
  return { raw, js: context.window.AIDC_SITES };
}

const NOW = Date.parse("2026-11-07T04:39:00Z");
const WINDOW = Date.parse("2026-12-14T00:27:00Z");

test("shared feeds keep the master-dashboard export shape", () => {
  const window = loadData();
  assert.equal(window.whatsNewThisWeek, window.AIDC.whatsNewThisWeek);
  assert.equal(window.comingUp, window.AIDC.comingUp);
  for (const item of window.AIDC.whatsNewThisWeek) {
    assert.match(item.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(typeof item.headline, "string");
    assert.ok(item.headline.length > 0);
    for (const key of Object.keys(item)) {
      assert.ok(["date", "headline", "detail", "url", "layer", "src", "published_at", "published_clock"].includes(key), key);
    }
  }
  assert.equal(window.AIDC.updated_sgt, "14 Dec 2026, 8:27 AM SGT");
  assert.equal(window.AIDC.whatsNewWeekOf, "2026-12-08");
  assert.equal(window.AIDC.whatsNewUpdated, "14 Dec 2026, 8:27 AM SGT");
  assert.equal(window.AIDC.updated, "2026-12-14");
  const items = window.AIDC.whatsNewThisWeek;
  assert.equal(items.length, 50);
  assert.ok(items.every((item) => item.date >= "2026-12-08" && item.date <= "2026-12-14"));
  assert.equal(items.some((item) => item.date === "2026-12-07"), false);
  assert.equal(items.some((item) => item.date === "2026-12-06"), false);
  assert.equal(items.some((item) => item.date === "2026-12-04"), false);
  assert.equal(items.some((item) => item.date === "2026-12-03"), false);
  assert.equal(items.some((item) => item.date === "2026-12-01"), false);
  assert.equal(items.some((item) => item.date === "2026-11-28"), false);
  assert.equal(items.some((item) => item.date === "2026-11-27"), false);
  assert.equal(items.some((item) => item.date === "2026-11-26"), false);
  assert.equal(items.some((item) => item.date === "2026-11-25"), false);
  assert.equal(items.some((item) => item.date === "2026-11-24"), false);
  assert.equal(items.some((item) => item.date === "2026-11-23"), false);
  assert.equal(items.some((item) => item.date === "2026-11-22"), false);
  assert.equal(items.some((item) => item.date === "2026-11-21"), false);
  assert.equal(items.some((item) => item.date === "2026-11-20"), false);
  assert.equal(items.some((item) => item.date === "2026-11-19"), false);
  assert.equal(items.some((item) => item.date === "2026-11-18"), false);
  assert.equal(items.some((item) => item.date === "2026-11-17"), false);
  assert.equal(items.some((item) => item.date === "2026-11-16"), false);
  assert.equal(items.some((item) => item.date === "2026-11-15"), false);
  assert.equal(items.some((item) => item.date === "2026-11-14"), false);
  assert.equal(items.some((item) => item.date === "2026-11-13"), false);
  assert.equal(items.some((item) => item.date === "2026-11-12"), false);
  assert.equal(items.some((item) => item.date === "2026-11-11"), false);
  for (let i = 1; i < items.length; i++) assert.ok(items[i - 1].date >= items[i].date);
  assert.equal(items.some((item) => item.date === "2026-11-07"), false);
  assert.equal(items.some((item) => item.headline.includes("OpenAI CFO")), false);
  assert.equal(items.some((item) => item.headline.includes("Thailand paused")), false);
  assert.equal(items.some((item) => item.headline.includes("2028 US data-center permitting")), false);
  assert.equal(items.some((item) => item.headline.startsWith("Nebius")), false);
  assert.equal(items.some((item) => item.headline.startsWith("Micron CEO")), false);
  assert.equal(items.some((item) => item.headline.startsWith("JEDEC previews")), false);
  assert.equal(items.some((item) => item.headline.startsWith("OpenAI:")), false);
  assert.equal(items.some((item) => item.headline.startsWith("Musk,")), false);
  assert.equal(items.some((item) => item.headline.startsWith("NVIDIA Q3")), false);
  assert.equal(items.some((item) => item.headline.startsWith("Dell Q3 FY27")), false);
  assert.equal(items.some((item) => item.headline.startsWith("NVIDIA: board reinstated")), false);
  assert.equal(items.some((item) => item.headline.startsWith("HPE Q4 FY26")), false);
  assert.equal(items.some((item) => item.headline.startsWith("Applied Digital:")), false);
  assert.equal(items.some((item) => item.headline.startsWith("Chosunbiz:")), false);
  assert.equal(items.some((item) => item.headline.startsWith("Yahoo Finance: Micron")), false);
  assert.equal(items.some((item) => item.headline.startsWith("Bessent:")), false);
  assert.equal(items.some((item) => item.headline.startsWith("Fortune, citing Howden")), false);
  assert.equal(items.some((item) => item.headline.startsWith("Fortune: SpaceX")), false);
  assert.equal(items.some((item) => item.headline.startsWith("The Nation:")), false);
  assert.equal(items.some((item) => item.headline.startsWith("Yonhap, citing the FT:")), false);
  assert.equal(items.some((item) => item.headline.startsWith("SanDisk closed down")), false);
  assert.equal(items.some((item) => item.headline.startsWith("House Democratic ranking members")), false);
  assert.equal(items.some((item) => item.headline.startsWith("Korea Herald:")), false);
  assert.equal(items.some((item) => item.headline.includes("Royal Decree 1032/2026")), false);
  assert.equal(items.some((item) => item.headline.startsWith("Reuters: SEC staff")), false);
  assert.equal(items.some((item) => item.headline.startsWith("Oracle:")), false);
  assert.equal(items.some((item) => item.headline.startsWith("FT: SpaceX")), false);
  assert.equal(items.some((item) => item.headline.startsWith("BCG estimate")), false);
  assert.equal(items.some((item) => item.headline.startsWith("CBS News:")), false);
  assert.equal(items.some((item) => item.headline.startsWith("Reuters: CoreWeave")), false);
  assert.equal(items.some((item) => item.headline.startsWith("Washington Post:")), false);
  assert.equal(items.some((item) => item.headline.startsWith("No public Nvidia response")), false);
  assert.equal(items.some((item) => item.headline.startsWith("Daily Herald:")), false);
  assert.equal(items.some((item) => item.headline.startsWith("SpaceX’s Cochise")), false);
  assert.equal(items.some((item) => item.headline.startsWith("Reuters: Bharti")), false);
  assert.equal(items.some((item) => item.headline.startsWith("TrendForce: Samsung")), false);
  assert.equal(items.some((item) => item.headline.startsWith("MIT Technology Review:")), false);
  assert.equal(items.some((item) => item.headline.startsWith("TrendForce and Data Phoenix:")), false);
  assert.equal(items.some((item) => item.headline.startsWith("SemiAnalysis:")), false);
  assert.equal(items.some((item) => item.headline.startsWith("Washington Post:")), false);
  assert.equal(items.some((item) => item.headline.startsWith("IEA World Energy Outlook")), false);
  assert.equal(items.some((item) => item.headline.startsWith("House Foreign Affairs")), false);
  assert.equal(items.some((item) => item.headline.startsWith("Senate passed")), false);
  assert.equal(items.some((item) => item.headline.startsWith("Reuters: TSMC")), false);
  assert.equal(items.some((item) => item.headline.startsWith("Federal Register publishes")), false);
  assert.equal(items.some((item) => item.headline.startsWith("Polaris Forge 2:")), false);
  assert.equal(items.some((item) => item.headline.startsWith("XTX Markets")), false);
  assert.equal(items.some((item) => item.headline.startsWith("No public Nvidia response")), false);
  assert.equal(items.some((item) => item.headline.includes("Apollo GPU financing")), false);
  assert.equal(items.some((item) => item.headline.includes("Inception")), false);
  assert.equal(items.filter((item) => item.headline.includes("CoreWeave")).length, 2);
  assert.equal(items.find((item) => item.headline.startsWith("AirTrunk:")), undefined);
  assert.equal(items.some((item) => item.headline.startsWith("Nikkei: at least two")), false);
  assert.equal(items.some((item) => item.headline.startsWith("Economy Tribune:")), false);
  assert.equal(items.some((item) => item.headline.includes("Amarillo")), false);
  assert.equal(items.some((item) => item.headline.includes("Fermi")), false);
  assert.equal(items.some((item) => item.headline.startsWith("SanDisk closed up")), false);
  assert.equal(items.some((item) => item.headline.startsWith("Bloomberg: a GB300")), false);
  assert.equal(items.some((item) => item.headline.startsWith("Nikkei and Reuters:")), false);
  assert.equal(items.some((item) => item.headline.startsWith("FT and the Journal")), false);
  assert.equal(items.some((item) => item.headline.startsWith("Yonhap, citing the WSJ:")), false);
  assert.equal(items.some((item) => item.headline.startsWith("Reuters: the Dutch")), false);
  assert.equal(items.filter((item) => /Southeast Asia|Indonesia/.test(item.headline)).length, 0);
  assert.equal(items.some((item) => item.headline.startsWith("SALP Letter 5:")), false);
  assert.equal(items.find((item) => item.headline.startsWith("Nikkei: Micron Memory Japan")), undefined);
  assert.equal(items.find((item) => item.headline.startsWith("Google halts works")), undefined);
  assert.equal(items.find((item) => item.headline.startsWith("Musk: SpaceX is connecting Colossus 2")), undefined);
  assert.equal(items.some((item) => item.headline.startsWith("Nvidia closed at")), false);
  assert.equal(items.some((item) => item.headline.startsWith("Semafor:")), false);
  assert.equal(items.some((item) => item.headline.startsWith("Bloomberg: Morgan Stanley")), false);
  assert.equal(items.some((item) => /TCEQ|El Salvador|1,800/.test(item.headline)), false);
  assert.equal(items.some((item) => item.headline.includes("sold out")), false);
  for (const prefix of [
    "South Korea’s November exports",
    "KB Securities:",
    "Marvell Q3 FY27:",
    "Credo FQ2 FY27:",
    "Colette Kress at UBS:",
    "NVIDIA: Kyber Galaxy",
    "NVIDIA and partners plan",
    "Amazon at re:Invent:",
    "Matt Garman at re:Invent:",
    "Census Bureau:",
    "SK hynix tells the SEC",
    "New York Times,",
    "Jensen Huang’s opening statement",
    "CNBC: Sen. Kennedy",
    "House concurred",
    "Bloomberg, via CRE Daily:",
    "TrendForce: DRAM industry revenue",
    "Hut 8:"
  ]) {
    assert.equal(items.find((item) => item.headline.startsWith(prefix)), undefined, prefix);
  }
  assert.equal(items.find((item) => item.headline.startsWith("NVIDIA: Crusoe")), undefined);
  assert.equal(items.find((item) => item.headline.startsWith("NVIDIA expands export-control")), undefined);
  assert.equal(items.find((item) => item.headline.startsWith("Queensland pauses")), undefined);
  assert.equal(items.find((item) => item.headline.startsWith("Ontario proposes")), undefined);
  assert.equal(items.find((item) => item.headline.startsWith("Bloomberg: SpaceX’s Texas")), undefined);
  assert.equal(items.find((item) => item.headline.startsWith("Bloomberg: CoreWeave launches")), undefined);
  assert.equal(items.find((item) => item.headline.startsWith("Edo Teraone")), undefined);
  assert.equal(items.find((item) => item.headline.startsWith("Bloomberg: Amazon is testing Trainium")), undefined);
  assert.equal(items.find((item) => item.headline.startsWith("J.P. Morgan:")), undefined);
  assert.equal(items.find((item) => item.headline.startsWith("CNBC: Lutnick says he will appear")), undefined);
  assert.equal(items.find((item) => item.headline.startsWith("AMD names Jeff Wittich")), undefined);
  assert.equal(items.find((item) => item.headline.startsWith("Meeks’s written statement")), undefined);
  assert.equal(items.find((item) => item.headline.startsWith("Vistra, Diamondback and Helix:")), undefined);
  assert.equal(items.find((item) => item.headline.startsWith("AMD and HPE:")), undefined);
  assert.equal(items.find((item) => item.headline.startsWith("About Amazon: AWS AI Factories")), undefined);
  assert.equal(items.find((item) => item.headline.startsWith("Google: $17 billion")), undefined);
  assert.equal(items.find((item) => item.date === "2026-12-02"), undefined);
  for (const prefix of [
    "Senate Banking:",
    "El Paso Electric:",
    "Guardian and Investigate Europe:",
    "S&P Global estimates"
  ]) {
    assert.equal(items.find((item) => item.headline.startsWith(prefix)), undefined, prefix);
  }
  assert.equal(items.find((item) => item.headline.startsWith("DealStreetAsia:")), undefined);
  assert.equal(items.find((item) => item.headline.startsWith("Digitimes and DCD:")), undefined);
  assert.equal(items.find((item) => item.headline.startsWith("Reuters, citing the FT:")), undefined);
  assert.equal(items.find((item) => item.headline.startsWith("Solarvest:")), undefined);
  for (const prefix of [
    "Svenska kraftnät:",
    "ERock:",
    "DCD, citing Bloomberg: Meta",
    "Money Today: TrendForce",
    "Capacity:",
    "NVIDIA at GTC:",
    "HPE: Marvis",
    "AWS technical-innovations"
  ]) {
    assert.equal(items.find((item) => item.headline.startsWith(prefix)), undefined, prefix);
  }
  assert.equal(items.find((item) => item.headline.startsWith("TrendForce public page:")), undefined);
  assert.equal(items.filter((item) => item.headline.startsWith("El Paso Electric:")).length, 0);
  assert.equal(items.filter((item) => item.headline.startsWith("Queensland pauses")).length, 0);
  assert.equal(items.filter((item) => item.headline.startsWith("Vistra, Diamondback and Helix:")).length, 0);
  assert.equal(items.filter((item) => item.headline.startsWith("Seoul Economic Daily:")).length, 0);
  assert.equal(items.find((item) => item.headline.startsWith("NVIDIA: Form 12b-25")), undefined);
  assert.equal(items.find((item) => item.headline.startsWith("CNBC: House transcript")), undefined);
  assert.equal(items.some((item) => item.date === "2026-12-05"), false);
  assert.equal(items.find((item) => item.headline.startsWith("Reuters: new US chip-licence")), undefined);
  assert.equal(items.find((item) => item.headline.startsWith("Calcalist:")), undefined);
  assert.equal(items.find((item) => item.headline.startsWith("Hut 8:")), undefined);
});

test("rolling seven SGT dates, newest first, no date-only 48h badge", () => {
  const { AIDC } = loadData();
  const shown = logic.selectWhatsNew(AIDC.whatsNewThisWeek, WINDOW);
  assert.equal(shown.length, 50);
  assert.equal(shown.some((item) => item.date === "2026-11-28"), false);
  assert.equal(shown.some((item) => item.date === "2026-11-26"), false);
  assert.ok(shown.every((item) => logic.inRolling7(item.date, WINDOW)));
  for (let i = 1; i < shown.length; i++) assert.ok(shown[i - 1].date >= shown[i].date);
  assert.equal(logic.inRolling7("2026-11-01", NOW), true);
  assert.equal(logic.inRolling7("2026-10-31", NOW), false);
  assert.equal(logic.isFresh({ date: "2026-11-07" }, NOW), false);
  assert.equal(logic.isFresh({ date: "2026-11-07", published_clock: "2026-11-07T08:00:05" }, NOW), true);
  assert.equal(logic.isFresh({ date: "2026-11-06", published_clock: "2026-11-06T05:30:00" }, NOW), true);
  assert.equal(logic.isFresh({ date: "2026-11-04", published_at: "2026-11-04T14:41:00-06:00" }, NOW), false);
  const fresh = shown.filter((item) => logic.isFresh(item, WINDOW));
  assert.equal(fresh.length, 5);
  assert.ok(fresh.some((item) => item.headline.startsWith("Hankyung:")));
  assert.ok(fresh.some((item) => item.headline.startsWith("Telegraph: Stack Infrastructure")));
  assert.ok(fresh.some((item) => item.headline.startsWith("Counterpoint, via Yonhap:")));
  assert.ok(fresh.some((item) => item.headline.startsWith("Oman Observer:")));
  assert.ok(fresh.some((item) => item.headline.startsWith("Nasdaq: CoreWeave")));
  assert.equal(fresh.some((item) => item.headline.startsWith("Calcalist:")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("CNBC: House transcript")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("NVIDIA: Form 12b-25")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("Reuters: new US chip-licence")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("Hut 8:")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("Digitimes and DCD:")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("Reuters, citing the FT:")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("ERock:")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("Senate Banking:")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("Guardian and Investigate Europe:")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("Svenska kraftnät:")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("DealStreetAsia:")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("Solarvest:")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("DCD, citing Bloomberg: Meta")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("TrendForce public page:")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("AMD and HPE:")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("AMD names Jeff Wittich")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("CNBC: Lutnick says he will appear")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("Meeks’s written statement")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("Money Today:")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("Seoul Economic Daily:")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("Vistra, Diamondback")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("About Amazon:")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("Census Bureau:")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("Bloomberg, via CRE Daily:")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("CNBC: Sen. Kennedy")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("House concurred")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("Census Bureau:")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("Musk: SpaceX is connecting Colossus 2")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("Marvell Q3 FY27:")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("Credo FQ2 FY27:")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("Colette Kress at UBS:")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("Nikkei: Micron Memory Japan")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("Google halts works")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("South Korea’s")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("KB Securities:")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("SALP Letter 5:")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("Nvidia closed at")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("Semafor:")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("Bloomberg: Morgan Stanley")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("Reuters: the Dutch")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("CBS News:")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("No public Nvidia response")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("Daily Herald:")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("SpaceX’s Cochise")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("Dell Q3 FY27")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("SanDisk closed down")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("Polaris Forge 2:")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("Korea Herald:")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("TrendForce and Data Phoenix:")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("TrendForce: DRAM industry revenue")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("Reuters: CoreWeave")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("Washington Post:")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("Applied Digital:")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("Chosunbiz:")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("Yahoo Finance: Micron")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("Yonhap,")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("Bessent:")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("Fortune, citing Howden")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("Fortune: SpaceX")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("NVIDIA: board reinstated")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("House Democratic ranking members")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("HPE Q4 FY26")), false);
  assert.equal(shown.some((item) => item.headline.includes("Royal Decree 1032/2026")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("The Nation:")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("Nikkei: at least two")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("Oracle:")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("BCG estimate")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("Reuters: TSMC")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("NVIDIA Q3")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("Micron CEO")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("OpenAI:")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("JEDEC previews")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("Musk,")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("IEA World Energy Outlook")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("Senate passed")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("AMD: HPE-built Lux")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("NVIDIA announces Rubin")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("Nature Sustainability")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("Astera Labs")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("Nikkei: Digital Realty")), false);
  assert.equal(shown.some((item) => item.headline.startsWith("AirTrunk:")), false);
  assert.equal(logic.isFresh({ date: "2026-12-08" }, WINDOW), false);
  assert.equal(shown.some((item) => item.headline.startsWith("Massachusetts campaign")), false);
});


test("8–14 Dec window keeps verified in-range items and badges only real clocks", () => {
  const { AIDC } = loadData();
  const now = Date.parse("2026-12-09T00:33:00Z");
  const items = AIDC.whatsNewThisWeek;
  assert.equal(AIDC.whatsNewWeekOf, "2026-12-08");
  assert.equal(items.length, 50);
  assert.ok(items.every((item) => item.date >= "2026-12-08" && item.date <= "2026-12-14"));
  assert.equal(items.some((item) => item.date < "2026-12-08"), false);
  const shown = logic.selectWhatsNew(items, now);
  assert.equal(shown.length, 26);
  assert.equal(logic.inRolling7("2026-12-02", now), false);
  assert.equal(logic.inRolling7("2026-12-03", now), true);
  assert.equal(logic.inRolling7("2026-12-09", now), true);
  const bi = items.find((item) => item.headline.startsWith("Bloomberg Intelligence:"));
  assert.equal(bi.date, "2026-12-08");
  assert.equal(bi.published_at, undefined);
  assert.equal(bi.published_clock, undefined);
  assert.equal(logic.isFresh(bi, now), false);
  assert.match(bi.detail, /high-single digits/);
  assert.match(bi.detail, /US\$754\.8 billion/);
  assert.match(bi.detail, /no campus is treated as cancelled or delayed because of an election/);
  assert.equal(items.find((item) => item.headline.startsWith("BBC and Motley Fool:")), undefined);
  assert.equal(items.find((item) => item.headline.startsWith("DayOne:")), undefined);
  assert.equal(items.find((item) => item.headline.includes("Jalapeño")), undefined);
  const broadcom = items.find((item) => item.headline.startsWith("Broadcom:"));
  assert.equal(broadcom.date, "2026-12-09");
  assert.equal(broadcom.published_at, "2026-12-09T16:17:56-05:00");
  assert.match(broadcom.detail, /\$35,442 million/);
  assert.match(broadcom.detail, /\$22\.3 billion/);
  assert.match(broadcom.detail, /\$26\.0 billion/);
  assert.match(broadcom.detail, /\$38\.7 billion/);
  assert.match(broadcom.detail, /raising our AI revenue guidance to \$125 billion/);
  assert.match(broadcom.detail, /not in the press release/);
  assert.equal(logic.isFresh(broadcom, now), false);
  const finish = Date.parse("2026-12-10T00:45:00Z");
  assert.equal(logic.isFresh(broadcom, finish), true);
  assert.equal(logic.isFresh({ date: "2026-12-09" }, finish), false);
  const low = items.find((item) => item.headline.startsWith("Low Carbon:"));
  assert.equal(low.published_at, "2026-12-09T09:30:00-05:00");
  assert.match(low.detail, /does not print \$2\.9 billion/);
  assert.match(low.detail, /\$2\.9 billion/);
  assert.equal(logic.isFresh(low, finish), true);
  const giga = items.find((item) => item.headline.startsWith("Giga Energy:"));
  assert.match(giga.detail, /\$465 million/);
  assert.match(giga.detail, /7\.4 by the end of 2030/);
  assert.match(giga.detail, /not 8 GW of operating/);
  const edge = items.find((item) => item.headline.startsWith("EdgeConneX:"));
  assert.equal(edge.published_at, undefined);
  assert.equal(logic.isFresh(edge, finish), false);
  assert.match(edge.detail, /€3 billion/);
  assert.equal(items.find((item) => item.headline.startsWith("Zawya:")), undefined);
  const dram = items.find((item) => item.headline.startsWith("ETNews:"));
  assert.equal(dram.date, "2026-12-08");
  assert.match(dram.detail, /about 20%/);
  const samsung = items.find((item) => item.headline.startsWith("Samsung agrees to acquire Modexus"));
  assert.equal(samsung.date, "2026-12-08");
  assert.equal(samsung.published_at, "2026-12-08T17:56:00-05:00");
  assert.equal(logic.isFresh(samsung, now), true);
  const grid = items.find((item) => item.headline.startsWith("Datagrid and Transpower"));
  assert.equal(grid.date, "2026-12-09");
  assert.equal(grid.published_at, undefined);
  assert.equal(logic.isFresh(grid, now), false);
  assert.equal(logic.isFresh({ date: "2026-12-09" }, now), false);
});

test("10 Dec results and reported pauses use the figures that were on the page", () => {
  const { AIDC } = loadData();
  const tsmc = AIDC.whatsNewThisWeek.find((item) => item.headline.startsWith("TSMC:"));
  assert.equal(tsmc.date, "2026-12-10");
  assert.match(tsmc.detail, /NT\$561\.91 billion/);
  assert.match(tsmc.detail, /4\.3 percent/);
  assert.match(tsmc.detail, /63\.5 percent/);
  assert.match(tsmc.detail, /NT\$5,047\.52 billion/);
  assert.equal(tsmc.published_at, undefined);
  const ciena = AIDC.whatsNewThisWeek.find((item) => item.headline.startsWith("Ciena:"));
  assert.match(ciena.detail, /\$1,797\.6/);
  assert.match(ciena.detail, /\$6,466\.5/);
  assert.match(ciena.detail, /\$8\.60 billion plus or minus \$200 million/);
  assert.match(ciena.detail, /up to \$5\.0 billion/);
  assert.match(ciena.detail, /\$128 million was not in the release/);
  assert.match(ciena.detail, /\$187\.252 million/);
  const filing = AIDC.whatsNewThisWeek.find((item) => item.headline.startsWith("NVIDIA: the delayed"));
  assert.equal(filing.date, "2026-12-09");
  assert.equal(filing.published_at, "2026-12-09T16:41:29-05:00");
  assert.match(filing.detail, /grand jury subpoena/);
  assert.match(filing.detail, /one customer/);
  assert.match(filing.detail, /does not name that customer/);
  const nscale = AIDC.whatsNewThisWeek.find((item) => item.headline.startsWith("Nscale:"));
  assert.match(nscale.detail, /not be an immediate sitewide stop/);
  assert.match(nscale.detail, /first quarter of 2027/);
  assert.match(nscale.detail, /not a cancelled campus/);
  const rowan = AIDC.whatsNewThisWeek.find((item) => item.headline.startsWith("Bloomberg: Rowan"));
  assert.match(rowan.detail, /400-megawatt/);
  assert.match(rowan.detail, /300 megawatts/);
  const core = AIDC.whatsNewThisWeek.find((item) => item.headline.startsWith("CoreWeave:"));
  assert.match(core.detail, /192\.5 megawatts/);
  assert.match(core.detail, /subject to required approvals/);
  assert.equal(AIDC.comingUp.some((item) => item.event.includes("Starbase")), false);
  assert.equal(AIDC.comingUp.some((item) => item.event.includes("Cochise")), false);
});

test("ballot and Texas items do not assert the removed claims", () => {
  const text = fs.readFileSync(new URL("../data.js", import.meta.url), "utf8");
  assert.equal(text.includes("44 of 45"), false);
  assert.equal(text.includes("governor-elect Hinojosa proposes new-DC permit pause"), false);
  const { AIDC } = loadData();
  assert.equal(AIDC.whatsNewThisWeek.some((item) => item.headline.includes("Ballotpedia")), false);
  assert.equal(AIDC.whatsNewThisWeek.some((item) => item.date === "2026-11-13"), false);
  assert.equal(AIDC.whatsNewThisWeek.some((item) => item.date === "2026-11-09"), false);
  assert.equal(AIDC.whatsNewThisWeek.some((item) => item.date === "2026-11-08"), false);
  assert.equal(AIDC.whatsNewThisWeek.some((item) => item.date === "2026-11-06"), false);
  assert.equal(AIDC.whatsNewThisWeek.some((item) => item.date === "2026-11-04"), false);
  assert.equal(AIDC.whatsNewThisWeek.some((item) => item.headline.includes("Hinojosa")), false);
  const coming = AIDC.comingUp.map((item) => item.event);
  assert.equal(coming.some((event) => event.includes("Marvell")), false);
  assert.equal(coming.some((event) => event.includes("NVIDIA GTC")), false);
  assert.equal(coming.some((event) => event.includes("Credo")), false);
  assert.equal(coming.some((event) => event.includes("NVIDIA") && /earnings/i.test(event)), false);
  assert.equal(coming.some((event) => event.includes("Treasury")), false);
  assert.equal(coming.some((event) => event.includes("town hall")), false);
  assert.equal(AIDC.comingUp.length, 7);
  for (let i = 1; i < AIDC.comingUp.length; i++) assert.ok(AIDC.comingUp[i - 1].date <= AIDC.comingUp[i].date);
  assert.equal(coming.some((event) => event.includes("HPE Discover")), false);
  assert.equal(coming.some((event) => event.includes("HPE") && event.includes("earnings")), false);
  assert.equal(coming.some((event) => event.includes("Ciena")), false);
  assert.ok(AIDC.whatsNewThisWeek.some((item) => item.headline.startsWith("Ciena:")), "Ciena results");
  assert.equal(coming.some((event) => event.includes("SC26")), false);
  assert.equal(coming.some((event) => event.includes("re:Invent")), false);
  assert.equal(coming.some((event) => event.includes("Broadcom")), false);
  assert.ok(AIDC.whatsNewThisWeek.some((item) => item.headline.startsWith("Broadcom:")), "Broadcom results");
  assert.equal(coming.some((event) => event.includes("Dell")), false);
  assert.equal(AIDC.whatsNewThisWeek.some((item) => item.headline.startsWith("Dell Q3 FY27")), false);
  assert.equal(AIDC.comingUp.some((item) => item.event.includes("witness Jensen Huang")), false);
  assert.equal(AIDC.whatsNewThisWeek.find((item) => item.headline.startsWith("Senate Banking:")), undefined);
  assert.equal(AIDC.comingUp.some((item) => item.event.includes("ranking members")), false);
  assert.equal(AIDC.comingUp.some((item) => item.event.includes("transcribed interview")), false);
  assert.equal(AIDC.comingUp.some((item) => item.event.includes("H.R. 2347")), false);
  assert.equal(AIDC.comingUp.some((item) => item.event.includes("House reportedly")), false);
  assert.equal(AIDC.comingUp.find((item) => item.event.includes("November 2026 monthly sales")), undefined);
  assert.ok(AIDC.whatsNewThisWeek.some((item) => item.headline.startsWith("TSMC:")), "TSMC November revenue");
  assert.equal(AIDC.comingUp.some((item) => item.date <= "2026-12-04"), false);
  const oracle = AIDC.comingUp.find((item) => item.event.includes("Oracle"));
  assert.equal(oracle.date, "2026-12-14");
  assert.equal(oracle.status, "Confirmed");
  assert.match(oracle.time, /After the US close/);
  assert.match(oracle.time, /4:00 p\.m\. CT/);
  assert.match(oracle.note, /after the close of the market/);
  assert.match(oracle.note, /4:00 p\.m\. Central Time/);
  assert.equal(/does not say after the close/.test(oracle.note), false);
  const lutnickLater = AIDC.comingUp.find((item) => item.event.includes("Lutnick"));
  assert.equal(lutnickLater.date, "2026-12-17");
  assert.equal(lutnickLater.status, "Confirmed");
  assert.match(lutnickLater.note, /9:00 a\.m\./);
  assert.match(lutnickLater.note, /open, hybrid hearing/);
  assert.match(lutnickLater.note, /no hearing on 10 Dec/);
  assert.equal(AIDC.comingUp.find((item) => item.event.includes("Kessler")), undefined);
  assert.ok(coming.some((event) => event.includes("Micron")), "Micron");
  assert.equal(coming.some((event) => event.includes("TSMC Arizona")), false);
  assert.ok(coming.some((event) => event.includes("Nasdaq-100")), "Nasdaq-100");
  assert.equal(AIDC.comingUp.find((item) => item.event.includes("Nasdaq-100")).status, "Confirmed");
  assert.equal(AIDC.comingUp.find((item) => item.event.includes("Nasdaq-100")).date, "2026-12-21");
  assert.equal(AIDC.comingUp.some((item) => item.date < "2026-12-03"), false);
  assert.equal(coming.some((event) => event.includes("Huang")), false);
  assert.ok(AIDC.whatsNewThisWeek.some((item) => item.headline.startsWith("The Verge:")), "Huang testimony");
  assert.equal(AIDC.comingUp.some((item) => item.date === "2026-11-24"), false);
  assert.equal(coming.some((event) => event.includes("Nebius")), false);
  assert.equal(coming.some((event) => event.includes("Applied Materials")), false);
  assert.equal(coming.some((event) => event.includes("Cisco")), false);
  const coreWeaveUp = AIDC.comingUp.filter((item) => item.event.includes("CoreWeave"));
  assert.equal(coreWeaveUp.length, 1);
  assert.ok(coreWeaveUp[0].event.includes("Nasdaq-100"));
  assert.equal(coming.some((event) => event.includes("TSMC October")), false);
  assert.equal(AIDC.comingUp.some((item) => item.date === "2026-11-10"), false);
  assert.equal(AIDC.comingUp.some((item) => item.date === "2026-11-12"), false);
});

test("eight campuses, Abilene cluster, no cross-basis sizing, null is not zero", () => {
  const { raw, js } = loadSites();
  assert.equal(JSON.stringify(js), JSON.stringify(raw));
  assert.equal(raw.sites.length, 8);
  assert.equal(raw.publication_hold, false);
  const groups = logic.clusterSites(raw.sites);
  const abilene = groups.find((group) => group.length > 1);
  assert.equal(abilene.length, 2);
  assert.deepEqual(abilene.map((site) => site.id).sort(), ["us-abilene-microsoft", "us-abilene-oracle"]);
  const ms = raw.sites.find((site) => site.id === "us-abilene-microsoft");
  const it = logic.sizingMatch(ms, "IT_load", "planned", "campus");
  const gen = logic.sizingMatch(ms, "generation_power", "planned", "campus");
  const per = logic.sizingMatch(ms, "IT_load", "planned", "each of two buildings");
  assert.equal(it.sized, false);
  assert.equal(gen.sized, true);
  assert.equal(gen.mw, 900);
  assert.equal(per.sized, true);
  assert.equal(per.mw, 336);
  assert.notEqual(gen.mw + per.mw, gen.mw);
  const india = raw.sites.find((site) => site.id === "in-vizag-google");
  assert.equal(logic.toMW(india.capacity_disclosures[0]), null);
  for (const site of raw.sites) {
    assert.equal(site.measured_power_consumption, null);
    assert.equal(logic.undisclosed(site.measured_power_consumption), "Undisclosed / not verified");
    const installed = (site.gpu_disclosures || []).filter((row) => row.disclosure_state === "installed");
    assert.equal(installed.length, 0);
    assert.equal(site.risk_assessment.confirmed_cancelled_paused_delayed, null);
  }
  const narvik = raw.sites.find((site) => site.id === "no-narvik");
  assert.match(narvik.caveats.join(" "), /not a stop-work|Not a verified stop-work|not a confirmed construction delay/i);
  assert.equal(narvik.policy_risks[0].site_action_deadline, "2026-11-15");
  const s7 = raw.sites.find((site) => site.id === "au-nextdc-s7");
  assert.match(s7.caveats.join(" "), /Prepare EIS/);
  assert.match(s7.caveats.join(" "), /not approval|Not an approval|not an approval/i);
  assert.equal(raw.sources["risk-uae"].access_caveat.includes("401") || raw.follow_up_recheck.uae.includes("401"), true);
});

test("12 Dec refresh keeps sourced additions and drops the 5 Dec rows", () => {
  const { AIDC } = loadData();
  const items = AIDC.whatsNewThisWeek;
  assert.equal(items.some((item) => item.date < "2026-12-08"), false);
  const ercot = items.find((item) => item.headline.startsWith("ERCOT:"));
  assert.equal(ercot.date, "2026-12-10");
  assert.equal(ercot.published_at, undefined);
  assert.match(ercot.detail, /429 of the 433/);
  assert.match(ercot.detail, /177\.4 GW/);
  assert.match(ercot.detail, /not been independently verified by ERCOT/);
  assert.match(ercot.detail, /155,555 MW/);
  assert.match(ercot.detail, /166,798 MW/);
  assert.match(ercot.detail, /18 are disqualified/);
  assert.match(ercot.detail, /11,243 MW/);
  assert.match(ercot.detail, /not a figure the release prints as 11\.2 GW/);
  const bis = items.find((item) => item.headline.startsWith("BIS:"));
  assert.equal(bis.date, "2026-12-11");
  assert.equal(bis.published_at, undefined);
  assert.match(bis.detail, /3D007/);
  assert.match(bis.detail, /3E005/);
  assert.match(bis.detail, /3A004/);
  assert.match(bis.detail, /3D008/);
  assert.match(bis.detail, /1,500 W/);
  assert.match(bis.detail, /2026-12-15/);
  assert.match(bis.detail, /not in force/i);
  const amazon = items.find((item) => item.headline.startsWith("Amazon:"));
  assert.match(amazon.detail, /\$3 billion/);
  assert.match(amazon.detail, /does not print a megawatt/);
  assert.match(amazon.detail, /Project Galaxy/);
  const bedrock = items.find((item) => item.headline.startsWith("Bedrock:"));
  assert.equal(bedrock.published_at, "2026-12-10T02:23:00-05:00");
  assert.match(bedrock.detail, /2 GW/);
  assert.match(bedrock.detail, /2,800 acres/);
  const marvell = items.find((item) => item.headline.startsWith("Marvell:"));
  assert.equal(marvell.published_at, undefined);
  assert.match(marvell.detail, /9 meters at 800G and 6 meters at 1\.6T/);
  assert.match(marvell.detail, /first quarter of 2027/);
  const coherent = items.find((item) => item.headline.startsWith("Coherent"));
  assert.equal(coherent.published_at, undefined);
  assert.match(coherent.detail, /Multi-billion-dollar new design win/);
  assert.match(coherent.detail, /no design-win release/);
  assert.match(coherent.detail, /December quarter next year/);
  const williams = items.find((item) => item.headline.startsWith("Williams,"));
  assert.match(williams.detail, /not used as company guidance/);
  assert.match(williams.detail, /Siemens/);
  assert.match(williams.detail, /did not print \$7\.5 billion/);
  const nscale = items.find((item) => item.headline.startsWith("CNBC: Nscale"));
  assert.equal(nscale.published_at, "2026-12-11T06:56:00-05:00");
  assert.match(nscale.detail, /\$105\.8 billion/);
  assert.match(nscale.detail, /\$6\.4 billion/);
  assert.match(nscale.detail, /not described as sold/);
  const verge = items.find((item) => item.headline.startsWith("The Verge: Huang"));
  assert.match(verge.detail, /cannot resell systems it does not own/);
  assert.match(verge.detail, /did not find a separate company post/);
  assert.match(verge.src, /No separate Nvidia newsroom post was found/);
  assert.equal(items.filter((item) => item.headline.startsWith("The Verge: Huang")).length, 1);
  const nasdaq = AIDC.comingUp.find((item) => item.event.includes("Nasdaq-100"));
  assert.equal(nasdaq.date, "2026-12-21");
  assert.equal(nasdaq.status, "Confirmed");
  assert.match(nasdaq.event, /CoreWeave removed, Anthropic added/);
  assert.match(nasdaq.note, /prior to market open on Monday 21 Dec 2026/);
  assert.match(nasdaq.src, /Nasdaq press release, 2026-12-11/);
  const bisUp = AIDC.comingUp.find((item) => item.event.includes("BIS interim"));
  assert.equal(bisUp.date, "2026-12-15");
  assert.equal(bisUp.status, "Scheduled");
  const ercotUp = AIDC.comingUp.find((item) => item.event.includes("ERCOT to discuss"));
  assert.equal(ercotUp.date, "2026-12-17");
  assert.equal(ercotUp.status, "Confirmed");
  const check = Date.parse("2026-12-12T00:30:00Z");
  assert.equal(logic.isFresh(nscale, check), true);
  assert.equal(logic.isFresh(amazon, check), false);
  assert.equal(logic.isFresh(bedrock, check), true);
  assert.equal(logic.isFresh(bis, check), false);
});

test("page has exactly six tabs, model, map fallback, and publication note", () => {
  const html = fs.readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const labels = [...html.matchAll(/<nav[^>]*id="tabs"[^>]*>([\s\S]*?)<\/nav>/g)][0][1]
    .match(/<button\b[^>]*>[\s\S]*?<\/button>/g)
    .map((button) => button.replace(/<[^>]+>/g, "").trim());
  assert.deepEqual(labels, ["Overview", "What’s new", "TAM", "CapEx", "Companies", "Sources"]);
  assert.equal(html.includes("#tabs{display:none"), false);
  assert.equal(/data-t="map"/i.test(html), false);
  assert.ok(html.indexOf('id="t-overview"') < html.indexOf('id="stack"'));
  assert.ok(html.indexOf('id="stack"') < html.indexOf('id="site-map-root"'));
  assert.ok(html.indexOf('id="site-map-root"') < html.indexOf('id="coming"'));
  assert.ok(html.indexOf('id="t-news"') > html.indexOf('id="t-overview"'));
  assert.match(html, /id="wn"/);
  const mapJs = fs.readFileSync(new URL("../map.js", import.meta.url), "utf8");
  assert.match(mapJs, /Power and grid geography is unavailable/);
  assert.match(mapJs, /Circle area does not represent capacity/);
  assert.match(mapJs, /Map drawing is unavailable/);
  assert.match(mapJs, /role="dialog"/);
  assert.match(mapJs, /Outside this USA map/);
  assert.equal(mapJs.includes("window.open"), false);
  assert.match(mapJs, /Epoch AI/);
  assert.equal(/hostile statewide|90 campuses|63 GW/i.test(mapJs), false);
  const doc = fs.readFileSync(new URL("../PUBLICATION.md", import.meta.url), "utf8");
  assert.match(doc, /cloud agent/i);
  assert.match(doc, /does not merge/i);
  assert.match(doc, /GitHub Pages/);
  assert.match(doc, /no MU/i);
});
