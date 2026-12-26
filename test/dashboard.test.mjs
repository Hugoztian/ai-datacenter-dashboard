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
const WINDOW = Date.parse("2026-12-26T00:15:00Z");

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
  assert.equal(window.AIDC.updated_sgt, "26 Dec 2026, 8:15 AM SGT");
  assert.equal(window.AIDC.whatsNewWeekOf, "2026-12-20");
  assert.equal(window.AIDC.whatsNewUpdated, "26 Dec 2026, 8:15 AM SGT");
  assert.equal(window.AIDC.updated, "2026-12-26");
  const items = window.AIDC.whatsNewThisWeek;
  assert.equal(items.length, 19);
  assert.ok(items.every((item) => item.date >= "2026-12-20" && item.date <= "2026-12-26"));
  assert.equal(items.some((item) => item.date <= "2026-12-19"), false);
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
  assert.equal(shown.length, 19);
  assert.ok(shown.every((item) => logic.inRolling7(item.date, WINDOW)));
  for (let i = 1; i < shown.length; i++) assert.ok(shown[i - 1].date >= shown[i].date);
  assert.equal(logic.inRolling7("2026-11-01", NOW), true);
  assert.equal(logic.inRolling7("2026-10-31", NOW), false);
  assert.equal(logic.isFresh({ date: "2026-11-07" }, NOW), false);
  assert.equal(logic.isFresh({ date: "2026-11-07", published_clock: "2026-11-07T08:00:05" }, NOW), true);
  assert.equal(logic.isFresh({ date: "2026-11-06", published_clock: "2026-11-06T05:30:00" }, NOW), true);
  assert.equal(logic.isFresh({ date: "2026-11-04", published_at: "2026-11-04T14:41:00-06:00" }, NOW), false);
  const fresh = shown.filter((item) => logic.isFresh(item, WINDOW));
  assert.equal(fresh.length, 3);
  assert.ok(fresh.some((item) => item.headline.startsWith("The Korea Times:")));
  assert.ok(fresh.some((item) => item.headline.startsWith("Seoul Economic Daily: 2027 Big Tech AI CapEx")));
  assert.ok(fresh.some((item) => item.headline.startsWith("NBC News:")));
  assert.equal(fresh.some((item) => item.headline.startsWith("Vertiv, via Yahoo Finance")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("Texas PUCT, via Utility Dive:")), false);
});

test("20–26 Dec window keeps verified in-range items and drops prior 17–18 Dec items", () => {
  const { AIDC } = loadData();
  const items = AIDC.whatsNewThisWeek;
  assert.equal(AIDC.whatsNewWeekOf, "2026-12-20");
  assert.equal(items.length, 19);
  assert.ok(items.every((item) => item.date >= "2026-12-20" && item.date <= "2026-12-26"));
  assert.equal(items.some((item) => item.date < "2026-12-20"), false);
  assert.equal(items.find((item) => item.headline.startsWith("Micron Q1 FY2027 results:")), undefined);
  assert.equal(items.find((item) => item.headline.startsWith("TSMC:")), undefined);
  assert.equal(items.find((item) => item.headline.startsWith("ERCOT, via DCD:")), undefined);
  assert.equal(logic.inRolling7("2026-12-19", WINDOW), false);
  assert.equal(logic.inRolling7("2026-12-20", WINDOW), true);
  assert.equal(logic.inRolling7("2026-12-26", WINDOW), true);
});

test("21–25 Dec policy, memory, credit, nuclear, and CapEx items match verified source figures", () => {
  const { AIDC } = loadData();
  const items = AIDC.whatsNewThisWeek;

  const trump = items.find((item) => item.headline.startsWith("NBC News:"));
  assert.equal(trump.date, "2026-12-24");
  assert.equal(trump.published_at, "2026-12-24T12:38:00-05:00");
  assert.match(trump.detail, /331–0/);
  assert.match(trump.detail, /awaits formal presidential signature/);

  const sam = items.find((item) => item.headline.startsWith("The Korea Times:"));
  assert.equal(sam.date, "2026-12-25");
  assert.match(sam.detail, /HBM4E/);
  assert.match(sam.detail, /60–70%/);
  assert.match(sam.detail, /40% Samsung/);

  const lta = items.find((item) => item.headline.startsWith("Seoul Economic Daily: Samsung Electronics and SK hynix"));
  assert.equal(lta.date, "2026-12-24");
  assert.match(lta.detail, /seven-year/);
  assert.match(lta.detail, /\$172B/);

  const capex = items.find((item) => item.headline.startsWith("Seoul Economic Daily: 2027 Big Tech AI CapEx"));
  assert.equal(capex.date, "2026-12-25");
  assert.match(capex.detail, /\$1\.2T/);
  assert.match(capex.detail, /\$1\.46T/);
  assert.match(capex.detail, /\$1\.7T/);

  const sp = items.find((item) => item.headline.startsWith("S&P Global Ratings, via TechTimes / Reuters:"));
  assert.equal(sp.date, "2026-12-23");
  assert.match(sp.detail, /AA-/);
  assert.match(sp.detail, /negative outlook/);

  const spx = items.find((item) => item.headline.startsWith("The New York Times, via The Motley Fool:"));
  assert.equal(spx.date, "2026-12-23");
  assert.match(spx.detail, /\$250 billion/);
  assert.match(spx.detail, /unconfirmed/);

  const comanche = items.find((item) => item.headline.startsWith("Texas PUCT, via Utility Dive:"));
  assert.equal(comanche.date, "2026-12-22");
  assert.match(comanche.detail, /Comanche Peak/);
  assert.match(comanche.detail, /1\.2 GW/);
});

test("ballot and Texas items do not assert removed claims and comingUp includes confirmed Jan 2027 catalysts", () => {
  const text = fs.readFileSync(new URL("../data.js", import.meta.url), "utf8");
  assert.equal(text.includes("44 of 45"), false);
  assert.equal(text.includes("governor-elect Hinojosa proposes new-DC permit pause"), false);
  const { AIDC } = loadData();
  assert.equal(AIDC.whatsNewThisWeek.some((item) => item.headline.includes("Ballotpedia")), false);
  assert.equal(AIDC.whatsNewThisWeek.some((item) => item.headline.includes("Hinojosa")), false);
  assert.equal(AIDC.comingUp.length, 9);
  for (let i = 1; i < AIDC.comingUp.length; i++) assert.ok(AIDC.comingUp[i - 1].date <= AIDC.comingUp[i].date);
  assert.equal(AIDC.comingUp.some((item) => item.date <= "2026-12-25"), false);
  assert.ok(AIDC.comingUp.some((item) => item.event.includes("AMD CES 2027 Press Conference") && item.date === "2027-01-05"));
  assert.ok(AIDC.comingUp.some((item) => item.event.includes("TSMC Monthly Sales — December 2026") && item.date === "2027-01-08"));
  assert.ok(AIDC.comingUp.some((item) => item.event.includes("TSMC Q4 2026 Results") && item.date === "2027-01-14"));
  assert.ok(AIDC.comingUp.some((item) => item.event.includes("NVIDIA at CES 2027") && item.date === "2027-01-05"));
  assert.ok(AIDC.comingUp.some((item) => item.event.includes("Intel Global Flagship Event") && item.date === "2027-01-05"));
  assert.ok(AIDC.comingUp.some((item) => item.event.includes("PUCT") && item.date === "2027-01-14"));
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

test("26 Dec refresh covers all stack layers and absorbs 21–25 Dec catalysts", () => {
  const { AIDC } = loadData();
  const layers = new Set(AIDC.whatsNewThisWeek.map((item) => item.layer));
  for (const expected of ["semis", "memory", "power", "net", "cool", "racks", "capex"]) {
    assert.ok(layers.has(expected), "missing layer " + expected);
  }
  assert.ok(AIDC.whatsNewThisWeek.some((item) => item.headline.startsWith("Kopin and Fabric.AI (GlobeNewswire):")));
  assert.ok(AIDC.whatsNewThisWeek.some((item) => item.headline.startsWith("TokenPost: Foxconn forecast")));
  assert.ok(AIDC.whatsNewThisWeek.some((item) => item.headline.startsWith("Vertiv, via Yahoo Finance / Jain.com:")));
  assert.ok(AIDC.whatsNewThisWeek.some((item) => item.headline.startsWith("SK hynix, via TechTimes:")));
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
