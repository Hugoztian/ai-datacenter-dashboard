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
const WINDOW = Date.parse("2026-12-23T00:15:00Z");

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
  assert.equal(window.AIDC.updated_sgt, "23 Dec 2026, 8:15 AM SGT");
  assert.equal(window.AIDC.whatsNewWeekOf, "2026-12-17");
  assert.equal(window.AIDC.whatsNewUpdated, "23 Dec 2026, 8:15 AM SGT");
  assert.equal(window.AIDC.updated, "2026-12-23");
  const items = window.AIDC.whatsNewThisWeek;
  assert.equal(items.length, 18);
  assert.ok(items.every((item) => item.date >= "2026-12-17" && item.date <= "2026-12-23"));
  assert.equal(items.some((item) => item.date <= "2026-12-16"), false);
  for (const item of window.AIDC.comingUp) {
    assert.match(item.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(typeof item.event, "string");
    assert.ok(item.event.length > 0);
    assert.ok(["Confirmed", "Scheduled", "Reported"].includes(item.status), item.status);
  }
});

test("rolling seven SGT dates, newest first, no date-only 48h badge", () => {
  const { AIDC } = loadData();
  const shown = logic.selectWhatsNew(AIDC.whatsNewThisWeek, WINDOW);
  assert.equal(shown.length, 18);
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
  assert.ok(fresh.some((item) => item.headline.startsWith("CNBC:")));
  assert.ok(fresh.some((item) => item.headline.startsWith("Seoul Economic Daily:")));
  assert.ok(fresh.some((item) => item.headline.startsWith("ABC News:")));
  assert.ok(fresh.some((item) => item.headline.startsWith("Nasdaq-100 reconstitution")));
  assert.ok(fresh.some((item) => item.headline.startsWith("Vistra, Amazon, and X-energy:")));
  assert.equal(fresh.some((item) => item.headline.startsWith("EIA, via DCD:")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("NVIDIA, via DCD Studio:")), false);
});

test("17–23 Dec window keeps verified in-range items and drops prior 10–16 Dec window", () => {
  const { AIDC } = loadData();
  const items = AIDC.whatsNewThisWeek;
  assert.equal(AIDC.whatsNewWeekOf, "2026-12-17");
  assert.equal(items.length, 18);
  assert.ok(items.every((item) => item.date >= "2026-12-17" && item.date <= "2026-12-23"));
  assert.equal(items.some((item) => item.date < "2026-12-17"), false);
  assert.equal(items.find((item) => item.headline.startsWith("Federal Register:")), undefined);
  assert.equal(items.find((item) => item.headline.startsWith("Oracle Q2 FY27:")), undefined);
  assert.equal(items.find((item) => item.headline.startsWith("Ciena:")), undefined);
  assert.equal(logic.inRolling7("2026-12-16", WINDOW), false);
  assert.equal(logic.inRolling7("2026-12-17", WINDOW), true);
  assert.equal(logic.inRolling7("2026-12-23", WINDOW), true);
});

test("17–22 Dec earnings, fab, nuclear, and policy items match verified source figures", () => {
  const { AIDC } = loadData();
  const items = AIDC.whatsNewThisWeek;
  const micron = items.find((item) => item.headline.startsWith("Micron Q1 FY2027 results:"));
  assert.equal(micron.date, "2026-12-17");
  assert.match(micron.detail, /\$63\.61 billion/);
  assert.match(micron.detail, /\$39\.93/);
  assert.match(micron.detail, /87%/);
  assert.match(micron.detail, /\$36 billion/);
  assert.match(micron.detail, /\$68 billion/);
  assert.match(micron.detail, /\$24 billion/);

  const tsmc = items.find((item) => item.headline.startsWith("TSMC:"));
  assert.equal(tsmc.date, "2026-12-17");
  assert.match(tsmc.detail, /Brazos County, Texas/);
  assert.match(tsmc.detail, /US\$22\.6 billion/);
  assert.match(tsmc.detail, /2-nanometer/);

  const vistra = items.find((item) => item.headline.startsWith("Vistra, Amazon, and X-energy:"));
  assert.equal(vistra.date, "2026-12-21");
  assert.equal(vistra.published_at, "2026-12-21T05:00:00-05:00");
  assert.match(vistra.detail, /960 MW/);
  assert.match(vistra.detail, /12-unit Xe-100/);
  assert.match(vistra.detail, /1,900 MW/);

  const house = items.find((item) => item.headline.startsWith("ABC News:"));
  assert.equal(house.date, "2026-12-21");
  assert.match(house.detail, /331–0/);
  assert.match(house.detail, /Export Controls Modernization Act/);

  const ercot = items.find((item) => item.headline.startsWith("ERCOT, via DCD:"));
  assert.equal(ercot.date, "2026-12-18");
  assert.match(ercot.detail, /8 Oct 2027/);
  assert.match(ercot.detail, /7 Dec 2027/);

  const skh = items.find((item) => item.headline.startsWith("SK hynix (Form 6-K):"));
  assert.equal(skh.date, "2026-12-17");
  assert.match(skh.detail, /no matters had been determined/);

  const star = items.find((item) => item.headline.startsWith("South Korea / OilPrice.com:"));
  assert.equal(star.date, "2026-12-18");
  assert.match(star.detail, /\$7\.6 billion/);
  assert.match(star.detail, /6\.47 GW/);
});

test("ballot and Texas items do not assert removed claims and comingUp drops past Dec 2026 catalysts", () => {
  const text = fs.readFileSync(new URL("../data.js", import.meta.url), "utf8");
  assert.equal(text.includes("44 of 45"), false);
  assert.equal(text.includes("governor-elect Hinojosa proposes new-DC permit pause"), false);
  const { AIDC } = loadData();
  assert.equal(AIDC.whatsNewThisWeek.some((item) => item.headline.includes("Ballotpedia")), false);
  assert.equal(AIDC.whatsNewThisWeek.some((item) => item.headline.includes("Hinojosa")), false);
  assert.equal(AIDC.comingUp.length, 7);
  for (let i = 1; i < AIDC.comingUp.length; i++) assert.ok(AIDC.comingUp[i - 1].date <= AIDC.comingUp[i].date);
  assert.equal(AIDC.comingUp.some((item) => item.date <= "2026-12-22"), false);
  assert.ok(AIDC.comingUp.some((item) => item.event.includes("TSMC Monthly Sales — December 2026") && item.date === "2027-01-08"));
  assert.ok(AIDC.comingUp.some((item) => item.event.includes("NVIDIA at CES 2027") && item.date === "2027-01-05"));
  assert.ok(AIDC.comingUp.some((item) => item.event.includes("Intel Global Flagship Event") && item.date === "2027-01-05"));
  assert.ok(AIDC.comingUp.some((item) => item.event.includes("PUCT") && item.date === "2027-01-14"));
  assert.equal(AIDC.comingUp.some((item) => item.event.includes("Louisiana PSC")), false);
  assert.equal(AIDC.comingUp.some((item) => item.event.includes("Micron fiscal Q1 2027")), false);
  assert.equal(AIDC.comingUp.some((item) => item.event.includes("Lutnick")), false);
  assert.equal(AIDC.comingUp.some((item) => item.event.includes("Nasdaq-100")), false);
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

test("23 Dec refresh covers all stack layers and absorbs 17–22 Dec catalysts", () => {
  const { AIDC } = loadData();
  const layers = new Set(AIDC.whatsNewThisWeek.map((item) => item.layer));
  for (const expected of ["semis", "memory", "power", "net", "cool", "racks", "capex"]) {
    assert.ok(layers.has(expected), "missing layer " + expected);
  }
  assert.ok(AIDC.whatsNewThisWeek.some((item) => item.headline.startsWith("Qualcomm and Lightmatter:")));
  assert.ok(AIDC.whatsNewThisWeek.some((item) => item.headline.startsWith("Schneider Electric, AMD, and HPE:")));
  assert.ok(AIDC.whatsNewThisWeek.some((item) => item.headline.startsWith("Texas PUCT, via NBC 5 DFW:")));
  assert.ok(AIDC.whatsNewThisWeek.some((item) => item.headline.startsWith("Senate Banking / Roll Call:")));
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
