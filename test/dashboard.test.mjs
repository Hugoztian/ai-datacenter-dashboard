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
const WINDOW = Date.parse("2027-01-02T00:09:00Z");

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
  assert.equal(window.AIDC.updated_sgt, "2 Jan 2027, 8:09 AM SGT");
  assert.equal(window.AIDC.whatsNewWeekOf, "2026-12-27");
  assert.equal(window.AIDC.whatsNewUpdated, "2 Jan 2027, 8:09 AM SGT");
  assert.equal(window.AIDC.updated, "2027-01-02");
  const items = window.AIDC.whatsNewThisWeek;
  assert.equal(items.length, 16);
  assert.ok(items.every((item) => item.date >= "2026-12-27" && item.date <= "2027-01-02"));
  assert.equal(items.some((item) => item.date <= "2026-12-26"), false);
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
  assert.equal(shown.length, 16);
  assert.ok(shown.every((item) => logic.inRolling7(item.date, WINDOW)));
  for (let i = 1; i < shown.length; i++) assert.ok(shown[i - 1].date >= shown[i].date);
  assert.equal(logic.inRolling7("2026-11-01", NOW), true);
  assert.equal(logic.inRolling7("2026-10-31", NOW), false);
  assert.equal(logic.isFresh({ date: "2026-11-07" }, NOW), false);
  assert.equal(logic.isFresh({ date: "2026-11-07", published_clock: "2026-11-07T08:00:05" }, NOW), true);
  assert.equal(logic.isFresh({ date: "2026-11-06", published_clock: "2026-11-06T05:30:00" }, NOW), true);
  assert.equal(logic.isFresh({ date: "2026-11-04", published_at: "2026-11-04T14:41:00-06:00" }, NOW), false);
  const fresh = shown.filter((item) => logic.isFresh(item, WINDOW));
  assert.deepEqual(Array.from(fresh, (item) => item.headline), [
    "The Korea Times (Yonhap): South Korea’s December 2026 exports hit a record $141.3B as semiconductor exports reach $74.45B",
    "Communications World, via Tencent News: China Mobile plans to procure 1,375 AI servers with 11,000 Alibaba T-Head PPU 1.5 accelerator cards (planned procurement)",
    "Xcel Energy: Signs 20-year power agreement for a hyperscaler data center backed by approximately 4.4 GW of new generation"
  ]);
  assert.equal(fresh.some((item) => item.headline.startsWith("SK hynix: Starts early mass production")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("The Korea Times:")), false);
  assert.equal(fresh.some((item) => item.headline.startsWith("U.S. Department of Defense:")), false);
});

test("27 Dec 2026–2 Jan 2027 window keeps verified in-range items and drops prior 24–25 Dec items", () => {
  const { AIDC } = loadData();
  const items = AIDC.whatsNewThisWeek;
  assert.equal(AIDC.whatsNewWeekOf, "2026-12-27");
  assert.equal(items.length, 16);
  assert.ok(items.every((item) => item.date >= "2026-12-27" && item.date <= "2027-01-02"));
  assert.equal(items.some((item) => item.date < "2026-12-27"), false);
  const droppedUrls = [
    "https://www.koreatimes.co.kr/business/companies/20261225/samsung-aims-to-reclaim-hbm-crown-eyes-foundry-rebound-in-2027",
    "https://en.sedaily.com/business/2026/12/25/big-tech-ai-spending-forecasts-split-for-2027",
    "https://www.nbcnews.com/business/economy/trump-sign-export-controls-bill-reservations-rcna616312",
    "https://en.sedaily.com/business/2026/12/24/samsung-sk-hynix-extend-memory-supply-deals-to-seven-years",
    "https://abc7ny.com/story/ny-gov-hochul-signs-new-data-center-protections-law/20193163/",
    "https://en.yna.co.kr/view/AEN20261224000800320"
  ];
  for (const url of droppedUrls) assert.equal(items.some((item) => item.url === url), false, url);
  for (let i = 1; i < items.length; i++) assert.ok(items[i - 1].date >= items[i].date);
  assert.equal(new Set(items.map((item) => item.url)).size, items.length);
  assert.equal(logic.inRolling7("2026-12-26", WINDOW), false);
  assert.equal(logic.inRolling7("2026-12-27", WINDOW), true);
  assert.equal(logic.inRolling7("2027-01-02", WINDOW), true);
  assert.equal(logic.inRolling7("2027-01-03", WINDOW), false);
});

test("27–29 Dec retained memory, cooling, racks, networking, and policy items match verified source figures", () => {
  const { AIDC } = loadData();
  const items = AIDC.whatsNewThisWeek;
  {
    const item = items.find((entry) => entry.headline.startsWith("Inventec, via CNA:"));
    assert.ok(item);
    assert.equal(item.date, "2026-12-29");
    assert.equal(item.layer, "racks");
    assert.equal(item.url, "https://www.cna.com.tw/news/afe/202612290284.aspx");
    assert.match(item.headline + " " + item.detail, /US\$60M/);
    assert.match(item.headline + " " + item.detail, /US\$220M/);
  }
  {
    const item = items.find((entry) => entry.headline.startsWith("UDN / Shanghai Securities News:"));
    assert.ok(item);
    assert.equal(item.date, "2026-12-29");
    assert.equal(item.layer, "net");
    assert.equal(item.url, "https://udn.com/news/story/7333/9969151");
    assert.match(item.headline + " " + item.detail, /10%/);
    assert.match(item.headline + " " + item.detail, /25–30%/);
    assert.match(item.headline + " " + item.detail, /not universal/);
  }
  {
    const item = items.find((entry) => entry.headline.startsWith("U.S. Department of Defense:"));
    assert.ok(item);
    assert.equal(item.date, "2026-12-28");
    assert.equal(item.layer, "memory");
    assert.equal(item.url, "https://public-inspection.federalregister.gov/2026-26493.pdf");
    assert.match(item.headline + " " + item.detail, /CXMT/);
    assert.match(item.headline + " " + item.detail, /1260H/);
    assert.match(item.headline + " " + item.detail, /without prejudice/);
  }
  {
    const item = items.find((entry) => entry.headline.startsWith("NBC News: T"));
    assert.ok(item);
    assert.equal(item.date, "2026-12-27");
    assert.equal(item.layer, "semis");
    assert.equal(item.url, "https://www.nbcnews.com/politics/white-house/trump-wont-sign-ai-chip-export-bill-unanimously-passed-cong-rcna616142");
    assert.match(item.headline + " " + item.detail, /without his signature/);
    assert.match(item.headline + " " + item.detail, /1 Jan 2027/);
    assert.match(item.headline + " " + item.detail, /not recorded as law/);
  }
  {
    const item = items.find((entry) => entry.headline.startsWith("Munters:"));
    assert.ok(item);
    assert.equal(item.date, "2026-12-28");
    assert.equal(item.layer, "cool");
    assert.equal(item.url, "https://www.prnewswire.com/news-releases/munters-wins-record-orders-for-data-center-equipment-with-a-total-value-of-bsek-4-7--302975389.html");
    assert.match(item.headline + " " + item.detail, /SEK 4\.7B/);
    assert.match(item.headline + " " + item.detail, /Q1 2028/);
    assert.match(item.headline + " " + item.detail, /Q2 2029/);
  }
  {
    const item = items.find((entry) => entry.headline.startsWith("SK hynix:"));
    assert.ok(item);
    assert.equal(item.date, "2026-12-27");
    assert.equal(item.layer, "memory");
    assert.equal(item.url, "https://news.skhynix.com/en/mass-production-hbm4e/");
    assert.match(item.headline + " " + item.detail, /8-High 32GB/);
    assert.match(item.headline + " " + item.detail, /16Gbps/);
    assert.match(item.headline + " " + item.detail, /more than 20%/);
  }
});


test("29 Dec 2026–1 Jan 2027 new items match verified source figures", () => {
  const { AIDC } = loadData();
  const items = AIDC.whatsNewThisWeek;
  {
    const item = items.find((entry) => entry.headline.startsWith("The Korea Times (Yonhap):"));
    assert.ok(item);
    assert.equal(item.date, "2027-01-01");
    assert.equal(item.layer, "semis");
    assert.equal(item.url, "https://www.koreatimes.co.kr/economy/20270101/koreas-monthly-exports-hit-1413-bil-in-dec-on-record-chip-sales");
    assert.equal(item.published_at, "2027-01-01T09:31:00+09:00");
    assert.match(item.headline + " " + item.detail, /\$141\.3B/);
    assert.match(item.headline + " " + item.detail, /\$74\.45B/);
    assert.match(item.headline + " " + item.detail, /103\.3%/);
    assert.match(item.headline + " " + item.detail, /258%/);
    assert.match(item.headline + " " + item.detail, /\$1\.19T/);
  }
  {
    const item = items.find((entry) => entry.headline.startsWith("Xcel Energy:"));
    assert.ok(item);
    assert.equal(item.date, "2026-12-31");
    assert.equal(item.layer, "power");
    assert.equal(item.url, "https://www.sec.gov/Archives/edgar/data/72903/000007290326000195/xel-20261230.htm");
    assert.equal(item.published_at, "2026-12-31T06:03:00-05:00");
    assert.match(item.headline + " " + item.detail, /4,400 MW/);
    assert.match(item.headline + " " + item.detail, /3,000 MW/);
    assert.match(item.headline + " " + item.detail, /1,400 MW/);
    assert.match(item.headline + " " + item.detail, /\$8B/);
    assert.match(item.headline + " " + item.detail, /not yet received/);
  }
  {
    const item = items.find((entry) => entry.headline.startsWith("Communications World, via Tencent News:"));
    assert.ok(item);
    assert.equal(item.date, "2026-12-31");
    assert.equal(item.layer, "racks");
    assert.equal(item.url, "https://news.qq.com/rain/a/20261231A040BI00");
    assert.equal(item.published_at, "2026-12-31T08:43:00+08:00");
    assert.match(item.headline + " " + item.detail, /1,375/);
    assert.match(item.headline + " " + item.detail, /11,000/);
    assert.match(item.headline + " " + item.detail, /not a completed award/);
  }
  {
    const item = items.find((entry) => entry.headline.startsWith("SK hynix, via CHOSUNBIZ:"));
    assert.ok(item);
    assert.equal(item.date, "2026-12-30");
    assert.equal(item.layer, "memory");
    assert.equal(item.url, "https://biz.chosun.com/en/en-it/2026/12/30/HNPSE6I4BRB5RMQ5O3QGJGBTTI/");
    assert.equal(item.published_at, "2026-12-30T18:27:00+09:00");
    assert.match(item.headline + " " + item.detail, /€6\.53B/);
    assert.match(item.headline + " " + item.detail, /end of 2028/);
    assert.match(item.headline + " " + item.detail, /5\.3%/);
  }
  {
    const item = items.find((entry) => entry.headline.startsWith("NRG Energy:"));
    assert.ok(item);
    assert.equal(item.date, "2026-12-30");
    assert.equal(item.layer, "power");
    assert.equal(item.url, "https://www.sec.gov/Archives/edgar/data/1013871/000110465926141492/tm2632852d1_ex99-1.htm");
    assert.match(item.headline + " " + item.detail, /1\.2 GW/);
    assert.match(item.headline + " " + item.detail, /\$3\.2B/);
    assert.match(item.headline + " " + item.detail, /late 2029/);
    assert.match(item.headline + " " + item.detail, /not an agreed project/);
  }
  {
    const item = items.find((entry) => entry.headline.startsWith("Huawei, via CHOSUNBIZ:"));
    assert.ok(item);
    assert.equal(item.date, "2026-12-30");
    assert.equal(item.layer, "semis");
    assert.equal(item.url, "https://biz.chosun.com/en/en-it/2026/12/30/D2P6D4ZTXFAXHPMUYKLM3PLMNU/");
    assert.match(item.headline + " " + item.detail, /1 trillion yuan/);
    assert.match(item.headline + " " + item.detail, /Ascend 950/);
    assert.match(item.headline + " " + item.detail, /not reported full-year results/);
  }
  {
    const item = items.find((entry) => entry.headline.startsWith("CNBC / The Information:"));
    assert.ok(item);
    assert.equal(item.date, "2026-12-30");
    assert.equal(item.layer, "capex");
    assert.equal(item.url, "https://www.cnbc.com/2026/12/30/oracle-broadcom-financing-openai-chips.html");
    assert.equal(item.published_at, "2026-12-30T01:23:00-05:00");
    assert.match(item.headline + " " + item.detail, /\$15\.7B/);
    assert.match(item.headline + " " + item.detail, /5\.5%/);
    assert.match(item.headline + " " + item.detail, /29 Mar 2029/);
  }
  {
    const item = items.find((entry) => entry.headline.startsWith("Financial Times, via PYMNTS:"));
    assert.ok(item);
    assert.equal(item.date, "2026-12-30");
    assert.equal(item.layer, "capex");
    assert.equal(item.url, "https://www.pymnts.com/big-tech/2026/tech-giants-2027-capital-spending-could-hit-1-2-trillion/");
    assert.match(item.headline + " " + item.detail, /\$1\.2T/);
    assert.match(item.headline + " " + item.detail, /\$610B/);
    assert.match(item.headline + " " + item.detail, /not company guidance/);
  }
  {
    const item = items.find((entry) => entry.headline.startsWith("Naintech, via The Elec:"));
    assert.ok(item);
    assert.equal(item.date, "2026-12-29");
    assert.equal(item.layer, "cool");
    assert.equal(item.url, "https://www.thelec.net/news/articleView.html?idxno=16831");
    assert.equal(item.published_at, "2026-12-29T22:16:00+09:00");
    assert.match(item.headline + " " + item.detail, /CES 2027/);
    assert.match(item.headline + " " + item.detail, /HTRC/);
  }
  {
    const item = items.find((entry) => entry.headline.startsWith("Reuters, via Yahoo Finance Canada:"));
    assert.ok(item);
    assert.equal(item.date, "2026-12-29");
    assert.equal(item.layer, "semis");
    assert.equal(item.url, "https://ca.finance.yahoo.com/news/nvidias-grip-ai-market-loosens-170325386.html");
    assert.equal(item.published_at, "2026-12-29T12:03:00-05:00");
    assert.match(item.headline + " " + item.detail, /2027/);
    assert.match(item.headline + " " + item.detail, /Crux AI/);
    assert.match(item.headline + " " + item.detail, /not company guidance/);
  }
});

test("ballot and Texas items do not assert removed claims and comingUp includes confirmed Jan 2027 catalysts", () => {
  const text = fs.readFileSync(new URL("../data.js", import.meta.url), "utf8");
  assert.equal(text.includes("44 of 45"), false);
  assert.equal(text.includes("governor-elect Hinojosa proposes new-DC permit pause"), false);
  const { AIDC } = loadData();
  assert.equal(AIDC.whatsNewThisWeek.some((item) => item.headline.includes("Ballotpedia")), false);
  assert.equal(AIDC.whatsNewThisWeek.some((item) => item.headline.includes("Hinojosa")), false);
  assert.equal(AIDC.comingUp.length, 14);
  for (let i = 1; i < AIDC.comingUp.length; i++) assert.ok(AIDC.comingUp[i - 1].date <= AIDC.comingUp[i].date);
  assert.equal(AIDC.comingUp.some((item) => item.date < "2027-01-02"), false);
  assert.ok(AIDC.comingUp.some((item) => item.event.includes("AMD CES 2027 Press Conference") && item.date === "2027-01-05"));
  assert.ok(AIDC.comingUp.some((item) => item.event.includes("TSMC Monthly Sales — December 2026") && item.date === "2027-01-08"));
  assert.ok(AIDC.comingUp.some((item) => item.event.includes("TSMC Q4 2026 Results") && item.date === "2027-01-14"));
  assert.ok(AIDC.comingUp.some((item) => item.event.includes("NVIDIA at CES 2027") && item.date === "2027-01-05"));
  assert.ok(AIDC.comingUp.some((item) => item.event.includes("Intel Global Flagship Event") && item.date === "2027-01-05"));
  assert.ok(AIDC.comingUp.some((item) => item.event.includes("PUCT") && item.date === "2027-01-14"));
  assert.equal(AIDC.comingUp.some((item) => item.event === "Export Controls Modernization Act of 2026 — presidential action deadline"), false);
  assert.ok(AIDC.comingUp.some((item) => item.event === "Samsung Electronics Q4 2026 preliminary earnings" && item.date === "2027-01-08" && item.status === "Reported"));
  assert.ok(AIDC.comingUp.some((item) => item.event.includes("AMD CES 2027 Press Conference") && item.url === "https://www.amd.com/en/corporate/events/ces.html" && item.status === "Confirmed"));
  assert.ok(AIDC.comingUp.some((item) => item.event.includes("Intel Global Flagship Event") && item.url === "https://www.intel.com/content/www/us/en/events/ces.html" && item.status === "Confirmed"));
  assert.ok(AIDC.comingUp.some((item) => item.event === "CES 2027 (Las Vegas)" && item.date === "2027-01-06" && item.status === "Confirmed"));
  assert.ok(AIDC.comingUp.some((item) => item.event === "Applied Digital Q2 FY2027 results conference call" && item.date === "2027-01-07" && item.status === "Confirmed"));
  assert.ok(AIDC.comingUp.some((item) => item.event === "GE Vernova Q4 2026 earnings webcast" && item.date === "2027-01-27" && item.status === "Confirmed"));
  assert.ok(AIDC.comingUp.some((item) => item.event === "ASML Q4 and full-year 2026 financial results" && item.date === "2027-01-27" && item.status === "Reported"));
  assert.ok(AIDC.comingUp.some((item) => item.event.startsWith("Intel Q4 FY2026") && item.status === "Reported" && /28 Jan 2027/.test(item.note)));
  assert.ok(AIDC.comingUp.some((item) => item.event.startsWith("Microsoft Q2 FY2027") && item.status === "Reported" && /27 Jan 2027/.test(item.note)));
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

test("2 Jan refresh covers all stack layers without dropping retained in-window items", () => {
  const { AIDC } = loadData();
  const layers = new Set(AIDC.whatsNewThisWeek.map((item) => item.layer));
  for (const expected of ["semis", "memory", "power", "net", "cool", "racks", "capex"]) {
    assert.ok(layers.has(expected), "missing layer " + expected);
  }
  for (const url of [
    "https://www.cna.com.tw/news/afe/202612290284.aspx",
    "https://udn.com/news/story/7333/9969151",
    "https://www.prnewswire.com/news-releases/munters-wins-record-orders-for-data-center-equipment-with-a-total-value-of-bsek-4-7--302975389.html",
    "https://public-inspection.federalregister.gov/2026-26493.pdf",
    "https://www.nbcnews.com/politics/white-house/trump-wont-sign-ai-chip-export-bill-unanimously-passed-cong-rcna616142",
    "https://news.skhynix.com/en/mass-production-hbm4e/"
  ]) {
    assert.ok(AIDC.whatsNewThisWeek.some((item) => item.url === url), url);
  }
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
