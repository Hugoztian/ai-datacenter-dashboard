// AI Datacenter Dashboard data. Every figure carries source/url/asOf. null = TBD (not invented).
window.AIDC = {
updated: "2026-12-01",
updated_sgt: "1 Dec 2026, 8:26 AM",
sources: {
 cnbcCapex:{t:"CNBC — Microsoft, Google hold capex forecasts",u:"https://www.cnbc.com/2026/10/29/microsoft-google-ai-capex-estimates.html",d:"2026-10-29"},
 luminix:{t:"Luminix — Hyperscaler Capex Q3 2026 (compiles company guidance)",u:"https://www.useluminix.com/reports/industry-analysis/hyperscaler-capex-q3-2026/source/4",d:"2026-10-30"},
 cnbcAmzn:{t:"CNBC — Amazon Q3 2026: holds 2026 capex at $220B",u:"https://www.cnbc.com/2026/10/29/amazon-amzn-q3-earnings-report-2026.html",d:"2026-10-29"},
 orclReuters:{t:"Reuters — Oracle FQ1 FY27; capex target $90–95B",u:"https://www.reuters.com/technology/oracles-quarterly-revenue-beats-estimates-ai-boom-drives-cloud-demand-2026-09-10/",d:"2026-09-10"},
 orclID:{t:"Oracle Investor Day 2026 press release",u:"https://investor.oracle.com/investor-news/news-details/2026/Oracle-Investor-Day-2026-Accelerating-Value-Creation/default.aspx",d:"2026"},
 delloroCapex:{t:"Dell'Oro — DC capex surpasses $3T by 2030 (July 2026 forecast)",u:"https://www.delloro.com/news/ai-buildout-maintains-momentum-as-data-center-capex-surpasses-3-trillion-by-2030/",d:"2026-08-18"},
 delloroCapexJan:{t:"Dell'Oro — DC capex to $1.7T by 2030 (Jan 2026 forecast)",u:"https://www.delloro.com/news/ai-boom-drives-data-center-capex-to-1-7-trillion-by-2030/",d:"2026-02-11"},
 mck:{t:"McKinsey — The cost of compute: a $7 trillion race",u:"https://www.mckinsey.com/industries/technology-media-and-telecommunications/our-insights/the-cost-of-compute-a-7-trillion-dollar-race-to-scale-data-centers",d:"2025"},
 nvdaQ3:{t:"NVIDIA Q3 FY26 call (Kress): $3–4T annual AI infra by end of decade",u:"https://mlq.ai/earnings/highlight/NVDA-record-data-center-revenue-driven-by-str-00354c/",d:"2025-11-19"},
 nvdaGS:{t:"Huang reaffirms $3–4T at Goldman Communacopia",u:"https://cryptobriefing.com/nvidia-jensen-huang-ai-spending-forecast-2030/",d:"2026-09-10"},
 amdQ2:{t:"AMD Q2 2026 call — DC AI accelerator TAM ~$1.4T by 2030",u:"https://www.fool.com/earnings/call-transcripts/2026/08/11/amd-amd-q2-2026-earnings-call-transcript/",d:"2026-08-11"},
 amdDeck:{t:"AMD 2026 presentation (TAM slide)",u:"https://newsroom.amd.com/documents/2026/07/8b0162af-b535-4d1e-851e-6841a17c7a57.pdf",d:"2026-07"},
 spcxQ3:{t:"Yahoo Finance — SpaceX (SPCX) guides Q4-26 capex $35–40B; 9M capex $48.1B",u:"https://finance.yahoo.com/technology/ai/articles/spacex-guides-35-40-billion-143059230.html",d:"2026-10"},
 trendMem:{t:"TrendForce — Memory market $889.3B 2026 (DRAM $618.7B, NAND $270.6B), >$1.28T 2027",u:"https://www.trendforce.com/presscenter/news/20260529-13068.html",d:"2026-05-29"},
 trendSrvDram:{t:"TrendForce — 2Q26 server DRAM revenue $75.58B (+53% QoQ)",u:"https://www.trendforce.com/research/download/RP260907MR",d:"2026-09-07"},
 muFQ1:{t:"Micron FQ1 FY26 prepared remarks — HBM TAM ~$100B in 2028",u:"https://static.seekingalpha.com/uploads/sa_presentations/784/119784/original.pdf",d:"2025-12-17"},
 avgo:{t:"Broadcom AI outlook (>$100B AI chip revenue visibility 2027)",u:"https://finance.yahoo.com/technology/ai/articles/broadcom-ai-forecast-suggests-hyperscalers-211102090.html",d:"2026"},
 anet:{t:"Arista Q2 2026 — AI networking ≥$3.6B 2026 target",u:"https://www.tipranks.com/news/company-announcements/arista-networks-ai-fueled-earnings-call-signals-upbeat-path",d:"2026-08"},
 delloroSwitch:{t:"Dell'Oro — AI back-end switch sales approach $1T over 5 years",u:"https://www.delloro.com/news/ai-back-end-switch-sales-to-approach-1-trillion-over-the-next-five-years/",d:"2026"},
 delloroDCPI:{t:"Dell'Oro — DC physical infrastructure to $120B by 2030",u:"https://www.delloro.com/news/data-center-physical-infrastructure-market-forecast-to-reach-120-billion-by-2030/",d:"2026"},
 delloroDCPIq:{t:"Dell'Oro — DCPI +27% Y/Y to $14B in 2Q26",u:"https://www.delloro.com/news/data-center-physical-infrastructure-market-grows-27-percent-y-y-to-14-billion-in-2q-2026/",d:"2026"},
 delloroLC:{t:"Dell'Oro — Liquid cooling ~$7B by 2029",u:"https://www.delloro.com/news/data-center-liquid-cooling-market-to-approach-7-billion-by-2029-as-ai-deployments-accelerate/",d:"2026-01-08"},
 vrt:{t:"Vertiv Q3 2026 results; FY26 guide raised",u:"https://investors.vertiv.com/news/news-details/2026/Vertiv-Reports-Strong-Third-Quarter-2026-with-Net-Sales-Growth-of-61-Organic-Orders-Growth-over-100-and-Diluted-EPS-Growth-of-91-Adjusted-Diluted-EPS-Growth-of-78-Raises-Full-Year-2026-Guidance-Across-All-Key-Metrics/default.aspx",d:"2026-10-28"},
 gev:{t:"GE Vernova 3Q 2026 call transcript",u:"https://www.gevernova.com/sites/default/files/gev_webcast_transcript_10282026.pdf",d:"2026-10-28"},
 etn:{t:"Eaton Q2 2026 call",u:"https://www.fool.com/earnings/call-transcripts/2026/08/07/eaton-etn-q2-2026-earnings-call-transcript/",d:"2026-08-07"},
 dell:{t:"Reuters — Dell expects AI server revenue to double in FY27",u:"https://www.reuters.com/business/dell-forecasts-fiscal-2027-revenue-above-estimates-rising-ai-server-demand-2026-02-26/",d:"2026-02-26"},
 glw:{t:"Corning Q3 2026 results",u:"https://investor.corning.com/news-and-events/news/news-details/2026/Corning-Delivers-Outstanding-Third-Quarter-Results1/default.aspx",d:"2026-10"},
 delloroSemi:{t:"Dell'Oro — DC IT semiconductors & components (DC IT market >$1T in 2026)",u:"https://www.delloro.com/market-research/data-center-infrastructure/data-center-it-semiconductors-and-components/",d:"2026"},
 delloroSwitchAnnual:{t:"Dell'Oro — AI back-end switch market to surpass $100B (annual) by 2030 (Jan-26 forecast)",u:"https://www.delloro.com/news/ai-back-end-switch-market-will-push-past-100-billion-by-2030/",d:"2026-02-04"},
 nvdaQ2:{t:"NVIDIA Q2 FY27 CFO commentary (SEC) — revenue $96.2B, DC $89.0B",u:"https://www.sec.gov/Archives/edgar/data/1045810/000104581026000073/q2fy27cfocommentary.htm",d:"2026-08"},
 avgoQ3:{t:"Broadcom Q3 FY26 call — FY26 AI rev $58B; ~$115B FY27; $230B FY28",u:"https://www.fool.com/earnings/call-transcripts/2026/09/09/broadcom-avgo-q3-2026-earnings-call-transcript/",d:"2026-09-02"},
 anetQ2:{t:"Arista Q2 2026 call — FY26 rev ~$12.6B; AI fabrics ≥$3.5B",u:"https://www.investing.com/news/transcripts/earnings-call-transcript-arista-networks-tops-q2-2026-estimates-shares-jump-12-93CH-4835990",d:"2026-08-04"},
 dellQ2:{t:"Dell Q2 FY27 results — FY27 AI server rev guide $74B (from $60B)",u:"https://investors.delltechnologies.com/news-events/press-releases/detail/1653/dell-technologies-delivers-second-quarter-fiscal-2027-financial-results",d:"2026-09-01"},
 lc:{t:"LightCounting April 2026 forecast (paywalled TOC only)",u:"https://www.lightcounting.com/document/april-2026-market-forecast/379/toc",d:"2026-04"}
},
// Hyperscaler capex — company guidance ($B). Bases differ; see notes.
capex: [
 {co:"Amazon",tk:"AMZN",y2026:220,lo:220,hi:220,basis:"Cash capex",note:"Held at ~$220B on Q3 call; Jassy: 2027 'meaningfully more'. Q3 capex $77.3B.",src:"cnbcAmzn"},
 {co:"Alphabet",tk:"GOOGL",y2026:200,lo:195,hi:205,basis:"Cash PP&E",note:"Held $195–205B; 2027 to 'increase significantly' (number on Q4 call).",src:"cnbcCapex"},
 {co:"Microsoft",tk:"MSFT",y2026:170,lo:170,hi:170,basis:"Calendar, incl. finance leases",note:"Cut to ~$170B from ~$175B; third-party GPU capacity slipped to 1H27.",src:"cnbcCapex"},
 {co:"Meta",tk:"META",y2026:140,lo:135,hi:145,basis:"Incl. finance-lease principal",note:"Floor raised: $135–145B (was $130–145B).",src:"luminix"},
 {co:"Oracle",tk:"ORCL",y2026:92.5,lo:90,hi:95,basis:"Fiscal FY27 (Jun-27 YE)",note:"FY27 capex $90–95B maintained on FQ1 call (10 Sep); net cash capex capped ~$70B; FQ1 gross capex $28.5B.",src:"orclReuters"},
 {co:"SpaceX",tk:"SPCX",y2026:85.5,lo:83,hi:88,basis:"Total co. capex (incl. Starlink/Starship); implied",note:"Not a FY guide: 9M-26 actual $48.1B + Q4 guide $35–40B = ~$83–88B. Super Intelligence (xAI) seg. $16.4B of Q3 $19.6B.",src:"spcxQ3"}
],
// Overall TAM anchors (annual, $B unless noted)
tam: [
 {label:"NVIDIA: annual AI infra by 2030",lo:3000,hi:4000,year:2030,kind:"Mgmt",src:"nvdaGS"},
 {label:"Dell'Oro: global DC capex 2030 (Jul-26)",lo:3000,hi:3000,year:2030,kind:"Analyst",src:"delloroCapex",note:"'surpass $3T'"},
 {label:"Dell'Oro: global DC capex 2030 (Jan-26)",lo:1700,hi:1700,year:2030,kind:"Analyst",src:"delloroCapexJan"},
 {label:"AMD: total AI compute TAM 2030",lo:2000,hi:2000,year:2030,kind:"Mgmt",src:"amdQ2",note:"'approaching $2T'"},
 {label:"AMD: DC AI accelerator TAM 2030",lo:1400,hi:1400,year:2030,kind:"Mgmt",src:"amdQ2"},
 {label:"Big-4 + ORCL + SPCX 2026 capex",lo:893,hi:923,year:2026,kind:"Mgmt",src:"luminix",note:"Sum of guides above; mixed bases; SPCX implied"}
],
mckinsey:{total:5200,period:"cumulative 2025–2030, AI DCs (base case)",split:[["Compute & hardware ('technology developers')",3100],["Power, cooling, electrical ('energizers')",1300],["Construction / land ('builders')",800]],scen:[["Constrained",3700],["Base",5200],["Accelerated",7900]],src:"mck"},
layers: [
 {id:"semis",n:1,name:"Semiconductors",sub:"GPU · ASIC · CPU",icon:"◼︎",color:"#0071e3",
  tam:{v:"~$1.4T",what:"Annual: DC AI accelerator TAM in 2030 (AMD mgmt, >45% CAGR from ~$200B in 2025)",src:"amdQ2"},
  kpis:[["Server CPU TAM 2030","~$220B","AMD mgmt","amdQ2"],["NVIDIA FQ2'27 revenue","$96.2B","DC $89.0B (+117% Y/Y)","nvdaQ2"],["Broadcom AI rev FY26 / FY27","$58B / ~$115B","mgmt; FY28 $230B","avgoQ3"]],
  segs:[["Merchant GPU","Training + inference accelerators; NVLink rack-scale (GB300, Rubin)"],["Custom ASIC","XPUs designed with Broadcom / Marvell for hyperscalers"],["CPU","x86 EPYC/Xeon and Arm (Grace, Graviton, Axion, Cobalt)"]],
  cos:[["NVDA","NVIDIA","GPU, Grace CPU, NVLink"],["AMD","AMD","Instinct MI450 / Helios, EPYC"],["AVGO","Broadcom","Custom XPUs; AI rev $58B FY26 → ~$115B FY27 guide"],["GOOGL","Google TPU","In-house accelerator"],["AMZN","AWS Trainium / Inferentia","In-house"],["MSFT","Microsoft Maia / Cobalt","In-house"],["MRVL","Marvell","Custom ASICs"],["INTC","Intel","Xeon, Gaudi"],["TSM","TSMC","Foundry + CoWoS packaging"]]},
 {id:"memory",n:2,name:"Memory",sub:"HBM · DDR5 · CXL · NAND",icon:"▤",color:"#8944ab",
  tam:{v:"~$889B",what:"Annual: total memory market in 2026 (all end-markets, not DC-only): DRAM $618.7B + NAND $270.6B; >$1.28T in 2027 — TrendForce. HBM-only: ~$100B CY2028 (Micron)",src:"trendMem"},
  kpis:[["HBM TAM CY2028","~$100B","Micron mgmt","muFQ1"],["HBM TAM 2025","~$35B","Micron","muFQ1"],["DRAM market 2026","$618.7B","TrendForce (all DRAM)","trendMem"],["Server DRAM rev 2Q26","$75.58B","TrendForce","trendSrvDram"],["HBM CAGR '25–'28","~40%","Micron","muFQ1"],["DC-only memory TAM","TBD","No cited DC-only total found",null]],
  segs:[["HBM","Stacked DRAM co-packaged with GPUs/ASICs; HBM3E → HBM4"],["DDR5 / MRDIMM","Server main memory; content per server rising"],["CXL","Memory expansion / pooling"],["DC NAND / SSD","High-capacity QLC for AI data lakes"]],
  cos:[["MU","Micron","HBM, DDR5, DC SSD"],["000660.KS","SK hynix","HBM leader"],["005930.KS","Samsung","HBM, DDR5, NAND"],["SNDK","SanDisk","NAND"],["Kioxia","Kioxia","NAND"]]},
 {id:"net",n:3,name:"Networking",sub:"Ethernet · InfiniBand · Optics",icon:"⇄",color:"#1d8a3a",
  tam:{v:"> $100B",what:"Annual: AI back-end DC switch spending in 2030 — Dell'Oro Jan-26 forecast (a floor: Dell'Oro raised forecasts in Jul-26 but published only the cumulative ~$1T 2026–30). Switches only; optics/NICs excluded",src:"delloroSwitchAnnual"},
  kpis:[["Arista AI fabrics 2026","≥ $3.5B","mgmt target (FY rev ~$12.6B)","anetQ2"],["Arista scale-across TAM 2030","$15–20B","mgmt, annual","anetQ2"],["NVIDIA networking FQ2'27","record, +18% Q/Q","Spectrum-X 2.6× Y/Y","nvdaQ2"],["AI back-end switch 2026–30","~$1T","Dell'Oro, CUMULATIVE (not TAM)","delloroSwitch"],["Optical transceiver TAM","TBD","LightCounting paywalled","lc"]],
  segs:[["Scale-up","NVLink, UALink, Broadcom SUE"],["Scale-out back-end","Spectrum-X / InfiniBand / Tomahawk Ethernet"],["Front-end & DCI","Data center Ethernet, scale-across"],["Optics","800G → 1.6T transceivers, CPO, lasers, DSPs"]],
  cos:[["AVGO","Broadcom","Tomahawk / Jericho switch silicon"],["NVDA","NVIDIA Networking","InfiniBand, Spectrum-X, NVLink"],["ANET","Arista","AI Ethernet switches"],["CSCO","Cisco","Silicon One, switches"],["MRVL","Marvell","Optical DSPs, custom"],["COHR","Coherent","Transceivers, lasers"],["LITE","Lumentum","Lasers, optics"],["CRDO","Credo","AECs, SerDes"]]},
 {id:"power",n:4,name:"Power",sub:"Grid · Substation · UPS · PDU",icon:"ϟ",color:"#b25000",
  tam:{v:"$120B",what:"Annual: global DC physical infrastructure (power + thermal), annual by 2030, 22% CAGR — Dell'Oro",src:"delloroDCPI"},
  kpis:[["DCPI 2Q26","$14B","+27% Y/Y","delloroDCPIq"],["GE Vernova DC electrification orders","> $6B YTD","through 3Q26","gev"],["Eaton electrical backlog","+43% Y/Y","Q2 2026 figure; Q3 results were reported 3 Nov 2026","etn"]],
  segs:[["Grid & generation","Interconnects, turbines, transformers"],["Medium voltage","Substations, switchgear"],["Critical power","UPS, batteries, generators"],["Rack power","Busway, PDUs, 800V DC architectures"]],
  cos:[["GEV","GE Vernova","Gas turbines, grid, electrification"],["ETN","Eaton","UPS, switchgear, PDUs"],["SU.PA","Schneider Electric","Electrical + cooling"],["VRT","Vertiv","UPS, power trains"],["ABBN.SW","ABB","Electrification"],["SIE.DE","Siemens","MV switchgear"],["CAT","Caterpillar","Gensets / turbines"]]},
 {id:"cool",n:5,name:"Cooling",sub:"Air · DLC · Immersion · CDU",icon:"❄︎",color:"#0a84a8",
  tam:{v:"~$7B",what:"Annual: global DC liquid-cooling manufacturer revenue by 2029 (≈$3B in 2025) — Dell'Oro. Liquid cooling only; total thermal mgmt is inside Power & Thermal DCPI ($120B 2030); no cited global cooling-only $ total found",src:"delloroLC"},
  kpis:[["Vertiv FY26 sales guide","$14.45–14.85B","+37–39% organic","vrt"],["Vertiv Q3 organic orders","> +100%","Y/Y","vrt"],["GPU TDP by 2029","> 4,000 W","Dell'Oro","delloroLC"]],
  segs:[["Air / rear-door","Legacy and hybrid racks"],["Direct-to-chip (single-phase)","Dominant architecture through decade"],["Two-phase / immersion","Selective adoption"],["CDUs & chillers","Heat rejection, fluid networks"]],
  cos:[["VRT","Vertiv (Liebert, CoolTera)","Leader in liquid cooling"],["CoolIT","CoolIT Systems","Cold plates, CDUs (private)"],["NVT","nVent","Liquid cooling, enclosures"],["Boyd","Boyd","Thermal (private)"],["AAON","Aaon","Hyperscale cooling"],["SU.PA","Schneider (Motivair)","CDUs"],["TT","Trane","Chillers"],["JCI","Johnson Controls","Chillers"]]},
 {id:"wire",n:6,name:"Wiring & Interconnect",sub:"Fiber · Copper · Connectors",icon:"〰",color:"#6e6e73",
  tam:{v:"TBD",what:"No cited annual global TAM found gathered yet. Corning targets a $10B photonics business by 2030.",src:"glw"},
  kpis:[["Corning Enterprise Networks","+84% Y/Y","Q3 2026","glw"],["Corning photonics target","$10B by 2030","mgmt","glw"],["AEC / copper TAM","TBD","—",null]],
  segs:[["Fiber & cabling","High-fiber-count trunks, MPO"],["Copper / AEC","In-rack NVLink copper spines, active electrical cables"],["Connectors","High-speed backplane / cable connectors"]],
  cos:[["GLW","Corning","Fiber, connectivity"],["APH","Amphenol","Connectors, copper cable"],["CRDO","Credo","Active electrical cables"],["TEL","TE Connectivity","Connectors"],["COHR","Coherent","Optical interconnect"]]},
 {id:"racks",n:7,name:"Racks · Servers · ODMs",sub:"OEM · ODM · rack-scale",icon:"▦",color:"#d70015",
  tam:{v:"> $1T",what:"Annual: data center IT market on track to exceed $1T in 2026 (servers & storage majority) — Dell'Oro",src:"delloroSemi"},
  kpis:[["Dell AI server rev FY27","$74B","guide raised from $60B, ~3× Y/Y","dellQ2"],["Super Micro / HPE AI guide","TBD","not yet gathered",null],["ODM AI rack share","TBD","—",null]],
  segs:[["OEM","Dell, HPE, Super Micro, Lenovo"],["ODM direct","Foxconn, Quanta, Wiwynn build for hyperscalers"],["Rack-scale systems","NVL72 / Helios integration & test"]],
  cos:[["DELL","Dell","AI servers; $74B FY27 guide, $95B backlog"],["SMCI","Super Micro","AI servers, DLC racks"],["HPE","HPE","AI systems"],["2317.TW","Foxconn (Hon Hai)","ODM, GB racks"],["2382.TW","Quanta","ODM"],["6669.TW","Wiwynn","ODM"]]},
 {id:"capex",n:8,name:"Hyperscaler CapEx",sub:"MSFT · GOOGL · AMZN · META · ORCL · SPCX",icon:"$",color:"#0066cc",
  tam:{v:"~$893–923B",what:"Annual: sum of 2026 capex guides: AMZN, GOOGL, MSFT, META (calendar) + ORCL FY27 + SpaceX implied CY26 ($83–88B) — mixed bases",src:"luminix"},
  kpis:[["Big-4 2026 guide","$720–740B","mixed bases","luminix"],["Oracle FY27","$90–95B","target","orclReuters"],["Amazon 2027","> $220B","'meaningfully more'","cnbcAmzn"]],
  segs:[["Compute","Servers & accelerators — largest share"],["Facilities","Shells, power, cooling (incl. leases)"],["MW buildout","GW-scale campuses; MW totals TBD per company"]],
  cos:[["AMZN","Amazon / AWS","~$220B 2026"],["GOOGL","Alphabet","$195–205B"],["MSFT","Microsoft","~$170B CY26"],["META","Meta","$135–145B"],["ORCL","Oracle","$90–95B FY27"],["SPCX","SpaceX (incl. xAI)","~$83–88B CY26 implied"]]}
],
whatsNewWeekOf: "2026-11-25",
whatsNewUpdated: "2026-12-01 8:26 AM SGT",
whatsNewEmpty:"No material CapEx/TAM changes since Q3 calls (29–30 Oct 2026).",

comingUp: [
 {
  "date": "2026-11-30",
  "time": "30 Nov–4 Dec, Las Vegas",
  "event": "AWS re:Invent 2026",
  "status": "Confirmed",
  "note": "AWS keynotes page: CEO Matt Garman keynote Tue 1 Dec 8:30–10:45 a.m. PT (~00:30 2 Dec SGT) with Peter DeSantis and Sam Altman listed; Technical Innovations keynote Thu 3 Dec 8:30–10:00 a.m. PT (~00:30 4 Dec SGT) with Chief Trainium Architect Ron Diamant. No chip launch is confirmed until AWS announces it.",
  "src": "AWS re:Invent keynotes page",
  "url": "https://aws.amazon.com/events/reinvent/sessions/keynotes/"
 },
 {
  "date": "2026-12-01",
  "time": "Call 1:30 p.m. PT / 4:30 p.m. ET (~05:30 2 Dec SGT)",
  "event": "Marvell Technology Q3 FY27 earnings",
  "status": "Confirmed",
  "note": "Custom AI silicon/optics. IR release dated 6 Nov 2026 says call follows the results release.",
  "src": "Marvell IR",
  "url": "https://investor.marvell.com/news-events/press-releases/detail/1041/marvell-technology-inc-announces-conference-call-to-review-third-quarter-of-fiscal-year-2027-financial-results"
 },
 {
  "date": "2026-12-01",
  "time": "Results after the US close; call 2:00 p.m. PT / 5:00 p.m. ET (~06:00 2 Dec SGT)",
  "event": "Credo Q2 FY27 earnings call",
  "status": "Confirmed",
  "note": "Quarter ended 31 Oct 2026. Credo IR release dated 11 Nov 2026. Results go out the same day after the close; the call starts at 2:00 p.m. PT.",
  "src": "Credo IR",
  "url": "https://investors.credosemi.com/news-events/news/news-details/2026/Credo-Schedules-Second-Quarter-Fiscal-Year-2027-Financial-Results-Conference-Call/default.aspx"
 },
 {
  "date": "2026-12-01",
  "time": "Week of 30 Nov; Rules Committee met 30 Nov, 4:00 p.m. ET",
  "event": "House floor consideration of the Senate amendment to H.R. 2347 (permitting bill)",
  "status": "Scheduled",
  "note": "House Majority Leader’s ‘Floor Lookout: Week of November 30, 2026’ lists the Senate amendment to H.R. 2347, the Bipartisan American Affordability and Jobs Act of 2026, for this week; the Rules Committee page shows its meeting on Monday 30 Nov at 4:00 p.m. The exact floor day is not on the leader’s page (a 1 Dec vote is reported by secondary outlets only). Senate passed it 19 Nov, 62–33. Not law until the House passes it unchanged and the President signs.",
  "src": "House Majority Leader floor lookout; House Rules Committee",
  "url": "https://www.majorityleader.gov/news/documentsingle.aspx?DocumentID=6106"
 },
 {
  "date": "2026-12-01",
  "time": "9:00 a.m. ET (~10:00 p.m. 1 Dec SGT), Rayburn 2172",
  "event": "House Foreign Affairs and China Select Committee closed-door transcribed interview of Huang",
  "status": "Confirmed",
  "note": "House Foreign Affairs Committee media advisory dated 30 Nov 2026: the chairs and ranking members of Foreign Affairs and the Select Committee on China will hold a closed-door, transcribed interview with NVIDIA CEO Jensen Huang on Tuesday 1 Dec at 9:00 a.m. ET in Rayburn 2172; media will be notified when it ends. Closed-door, not a public hearing and not a finding. CNBC (24 Nov) had also named the Intelligence Committee; the advisory lists Foreign Affairs and the China committee.",
  "src": "House Foreign Affairs Committee media advisory, 2026-11-30",
  "url": "https://foreignaffairs.house.gov/news/press-releases/media-advisory-jensen-huang-to-appear-before-house-foreign-affairs-and-select-committee-on-ccp"
 },
 {
  "date": "2026-12-01",
  "time": "2:00–2:40 p.m. EST (~3:00 a.m. 2 Dec SGT)",
  "event": "NVIDIA GTC Washington, D.C. spotlight: Ian Buck on NVIDIA’s full-stack platform",
  "status": "Confirmed",
  "note": "NVIDIA GTC DC spotlight-sessions page lists Ian Buck (VP and GM, Hyperscale & HPC) first, followed by sessions on agents, open models and physical AI through 5:10 p.m. EST. Jensen Huang is not listed as speaker.",
  "src": "NVIDIA GTC DC page",
  "url": "https://www.nvidia.com/gtc/dc/spotlight-sessions/"
 },
 {
  "date": "2026-12-02",
  "time": "2–3 Dec, Fira Barcelona Gran Via",
  "event": "HPE Discover Barcelona 2026",
  "status": "Confirmed",
  "note": "HPE’s event page. Antonio Neri’s keynote is listed for Wednesday 2 Dec 2026, 9:30–10:30 CET. This is a conference date, not an earnings release, and the page does not give a new capex figure.",
  "src": "HPE Discover Barcelona",
  "url": "https://www.hpe.com/us/en/discover/barcelona.html"
 },
 {
  "date": "2026-12-03",
  "time": "10:00 a.m. EST (~11:00 p.m. 3 Dec SGT)",
  "event": "Senate Banking hearing on export controls; chair’s notice lists Huang as the witness (reported)",
  "status": "Reported",
  "note": "The Hill, 23 Nov 2026, 2:53 p.m. ET, says a notice from Chair Tim Scott sets a hearing titled “Protecting America’s AI Advantage: Oversight of U.S. Export Controls” for 10:00 a.m. EST, with Huang the only witness. Politico, 23 Nov 2026, 12:24 p.m. ET, describes the same notice and says a spokesperson for Huang declined to comment and that it was unclear then whether his plans had changed. CNBC, 24 Nov 2026, updated 12:51 p.m. EST, says Scott said Huang will publicly testify as the sole witness. The committee hearing page was not opened. Not a company IR date.",
  "src": "The Hill, 2026-11-23 2:53 p.m. ET; Politico, 2026-11-23 12:24 p.m. ET; CNBC, 2026-11-24, updated 12:51 p.m. EST (reported)",
  "url": "https://thehill.com/homenews/senate/6238064-nvidia-ceo-ai-hearing-december/"
 },
 {
  "date": "2026-12-03",
  "time": "5:30–7:00 p.m. local time",
  "event": "Arizona attorney general’s town hall on the proposed SpaceX Cochise campus",
  "status": "Confirmed",
  "note": "Arizona Attorney General’s Office, press release 19 Nov 2026, and the office’s events page. Attorney General Kris Mayes will host the town hall at the Cochise Elementary School gymnasium, 5025 North Bowie Avenue, Cochise. It is a public meeting of her office. It is not the county permit vote. The 9 Dec Planning and Zoning date is a separate item. The release says the campus could consume up to 6 gigawatts, “nearly 20 percent of Arizona’s current power-generating capacity.” That comparison is the office’s.",
  "src": "Arizona Attorney General’s Office, 2026-11-19",
  "url": "https://www.azag.gov/press-release/attorney-general-mayes-urges-cochise-county-delay-vote-proposed-spacex-data-center"
 },
 {
  "date": "2026-12-04",
  "event": "TSMC Arizona phase-5 groundbreaking; President Trump to speak (reported)",
  "status": "Reported",
  "note": "Associated Press, Josh Boak, updated 6:32 a.m. MST on 26 Nov 2026, says Trump will travel to Arizona on 4 Dec to speak at the groundbreaking for a new TSMC foundry, according to both the White House and the company. The Arizona Republic, updated 25 Nov 2026, 5:06 p.m. MT, says TSMC spokesperson Christine Dotts said the president will be the special guest at a TSMC event on 4 Dec, and that the White House says he will speak at the groundbreaking. The Hill, 27 Nov 2026, 1:49 p.m. ET, says a White House official said the ceremony will celebrate TSMC Arizona’s phase-5 expansion and the launch of its South Campus Project, and that a TSMC spokesperson confirmed the visit. No TSMC newsroom release and no White House schedule page were opened. Not a new capex figure.",
  "src": "Associated Press, updated 2026-11-26 6:32 a.m. MST; Arizona Republic, updated 2026-11-25 5:06 p.m. MT; The Hill, 2026-11-27 1:49 p.m. ET (reported)",
  "url": "https://apnews.com/article/tsmc-computer-chips-arizona-trump-cdc7faa84895ddeb19bd114061e9dd85"
 },
 {
  "date": "2026-12-08",
  "event": "Requested deadline for answers to the House Democratic ranking members’ letter on Huang",
  "status": "Requested",
  "note": "The letter dated 24 Nov 2026 asks for responses “as soon as possible, and no later than December 8.” It is a request from the ranking members of Energy and Commerce, Foreign Affairs, Judiciary, and Oversight. It is not a subpoena and not a docketed order. No clock is printed.",
  "src": "House Democratic ranking members’ letter, 2026-11-24",
  "url": "https://democrats-energycommerce.house.gov/sites/evo-subsites/democrats-energycommerce.house.gov/files/evo-media-document/2026.11.24-multi-committee-letter-to-president-trump-re-jensen-huang.pdf"
 },
 {
  "date": "2026-12-09",
  "time": "After the US close; call 2:00 p.m. PT / 5:00 p.m. ET (~06:00 10 Dec SGT)",
  "event": "Broadcom Q4 and FY26 results",
  "status": "Confirmed",
  "note": "Broadcom news release dated 9 Nov 2026. Fiscal fourth quarter and full-year results and business outlook.",
  "src": "Broadcom news release",
  "url": "https://www.broadcom.com/company/news/financial-releases/64841"
 },
 {
  "date": "2026-12-09",
  "event": "Starbase city commission to consider a SpaceX tax abatement (reported)",
  "status": "Reported",
  "note": "Fortune, 22 Nov 2026, 6:25 a.m. ET, says Starbase’s city commission is scheduled to consider a tax abatement that day. The city agenda was not opened. Not a confirmed hearing notice from the city.",
  "src": "Fortune, 2026-11-22",
  "url": "https://www.fortune.com/2026/11/22/spacex-74-billion-ai-data-centers-texas-arizona-who-pays/"
 },
 {
  "date": "2026-12-09",
  "event": "Cochise County Planning and Zoning vote on the SpaceX campus (reported)",
  "status": "Reported",
  "note": "Arizona Attorney General Kris Mayes, press release 19 Nov 2026, says a letter sent that day asked the Cochise County Planning and Zoning Commission to delay its scheduled 9 Dec 2026 vote on the SpaceX special-use permit. Fortune, 22 Nov 2026, 6:25 a.m. ET, reported the request. The commission agenda was not opened. The release does not say the vote was taken off the calendar. AZ Big Media, 25 Nov 2026, 9:45 a.m. MST, still describes the 9 Dec public meeting as scheduled. Not a confirmed hearing notice from the county.",
  "src": "Fortune, 2026-11-22",
  "url": "https://www.fortune.com/2026/11/22/spacex-74-billion-ai-data-centers-texas-arizona-who-pays/"
 },
 {
  "date": "2026-12-10",
  "time": "Before the US open; webcast 8:30 a.m. ET (~9:30 p.m. 10 Dec SGT)",
  "event": "Ciena fiscal Q4 and year-end 2026 results",
  "status": "Confirmed",
  "note": "Ciena IR release dated 12 Nov 2026. Results are expected on Thursday 10 Dec 2026, before the U.S. market opens. The live audio webcast begins at 8:30 a.m. Eastern.",
  "src": "Ciena IR, 2026-11-12",
  "url": "https://investor.ciena.com/news/news-details/2026/Ciena-Announces-Reporting-Date-and-Web-Broadcast-for-Fiscal-Fourth-Quarter-and-Year-End-2026-Results/default.aspx"
 },
 {
  "date": "2026-12-10",
  "time": "13:30 Taipei (13:30 SGT)",
  "event": "TSMC November 2026 monthly sales",
  "status": "Confirmed",
  "note": "TSMC investor-relations financial calendar.",
  "src": "TSMC IR financial calendar",
  "url": "https://investor.tsmc.com/english/financial-calendar"
 },
 {
  "date": "2026-12-11",
  "time": "After the US close, on the methodology calendar",
  "event": "Nasdaq-100 annual reconstitution announcement",
  "status": "Expected",
  "note": "Nasdaq-100 methodology effective 1 May 2026. The annual reconstitution ranks eligible companies by full market capitalization on the last trading day of November, announces after the close on the sixth trading day before the effective date, and takes effect at the open on the first trading day after the third Friday in December. For 2026 that calendar is a 30 Nov reference date, an announcement after the close on 11 Dec, and an effective date of 21 Dec. The methodology does not name additions or deletions. Investor’s Business Daily, updated 29 Nov 2026, 9:02 a.m. ET, says CoreWeave and Nebius are likely to be removed and that the ranking uses 30 Nov closes, so that session can still change it. That is a reported risk, not a Nasdaq decision.",
  "src": "Nasdaq-100 methodology, effective 2026-05-01; Investor’s Business Daily, updated 2026-11-29 9:02 a.m. ET (reported risk, not a deletion)",
  "url": "https://indexes.nasdaqomx.com/docs/Methodology_NDX_Effective_May_1_2026.pdf"
 },
 {
  "date": "2026-12-17",
  "time": "Call 2:30 p.m. Mountain time (~05:30 18 Dec SGT)",
  "event": "Micron fiscal Q1 2027 earnings call",
  "status": "Confirmed",
  "note": "Micron IR release dated 19 Nov 2026. The release announces the call. It does not say whether the results go out before the call.",
  "src": "Micron IR, 2026-11-19",
  "url": "https://investors.micron.com/news/press-release/2026/Micron-Technology-to-Report-Fiscal-First-Quarter-Results-on-December-17-2026/default.aspx"
 }
],
// Array shape {date, headline, detail?, url?, layer?, src?} — aggregated by master dashboard. Optional published_at / published_clock are real publication clocks only. The array is the rolling window as of the SGT stamp (25 Nov–1 Dec 2026). url stays null only when a link is not verified.
whatsNewThisWeek: [
 {
  "date": "2026-12-01",
  "layer": "memory",
  "headline": "South Korea’s November exports hit a record $121.6 billion; chip exports up 265% to $62.98 billion (official data)",
  "detail": "Yonhap, 1 Dec 2026, 09:05 KST, citing the Ministry of Trade, Industry and Resources press release: exports rose over 100% on-year to a record US$121.6 billion in November; semiconductor exports jumped 265% on-year to $62.98 billion; imports rose 42% to $73.03 billion; trade surplus $48.61 billion. The ministry release itself was not opened; figures are as Yonhap reports them. The 1–20 Nov customs preliminary (23 Nov) had chips at $38.5 billion, up 294.4%. Country-level data, not company results.",
  "url": "https://en.yna.co.kr/view/AEN20261201002800320",
  "src": "Yonhap, 2026-12-01 09:05 KST, citing MOTIR (official data)"
 },
 {
  "date": "2026-12-01",
  "layer": "memory",
  "headline": "KB Securities: memory shortage to worsen in 2027; DRAM supply meeting only 50–60% of demand (broker view, reported)",
  "detail": "Chosun Biz, 1 Dec 2026, 08:04 KST: KB Securities research head Kim Dong-won says major customers show no sign of scaling back AI data-center investment or memory demand; memory inventories at a record low of under 10 days; supply meets 50–60% of DRAM and 60–70% of NAND demand; DRAM bit-shipment growth at most 20% in 2027 vs 26% demand growth. Chosun also says Samsung has completed 2027 HBM4 price talks with prices ‘understood to be’ 150% higher — an unconfirmed industry figure, not Samsung guidance. Broker opinion and forecast, not company guidance.",
  "url": "https://biz.chosun.com/en/en-finance/2026/12/01/XWAFKAHOZ5HAZMBFJBSG2BFZ24/",
  "src": "Chosun Biz, 2026-12-01 08:04 KST (KB Securities view; reported)"
 },
 {
  "date": "2026-11-30",
  "layer": "semis",
  "headline": "NVIDIA: Crusoe, Highrise AI, Nebius and SDS AI to deploy more than 200,000 NVIDIA GPUs in Israel through 2030 (company)",
  "detail": "NVIDIA newsroom, 30 Nov 2026: AI factories with Blackwell and Rubin GPUs, Grace and Vera CPUs, Spectrum-X/Spectrum-6 Ethernet and Quantum-X800 InfiniBand, coming online in phases through 2030. Nebius says it has more than 200 MW of contracted capacity in Israel; SDS AI is adding 30,240 Rubin GPUs through 2027 and plans 100,000 GPUs in total by 2029. Company announcement; no dollar value or MW total for the whole program given.",
  "url": "https://nvidianews.nvidia.com/news/nvidia-and-partners-power-israels-ai-infrastructure-buildout",
  "src": "NVIDIA newsroom, 2026-11-30"
 },
 {
  "date": "2026-11-30",
  "layer": "semis",
  "headline": "NVIDIA expands export-control compliance: Fleet Intelligence location verification required for non-US neoclouds; new chief compliance officer role (company)",
  "detail": "NVIDIA newsroom, 30 Nov 2026: NVIDIA will require Fleet Intelligence, which lets customers verify GPU identity and location for BIS audits, for non-US neocloud providers; it says the tool already covers over 100,000 data-center GPUs in the field. It is applying Commerce’s new remote-access rules worldwide, creating a chief compliance officer reporting to the CEO and board (external candidates being evaluated), and a VP of Global Intelligence/National Security. Announced the day before Huang’s closed-door House interview. Company statement; not a regulatory finding.",
  "url": "https://nvidianews.nvidia.com/news/nvidia-announces-expanded-national-security-and-export-controls-compliance-programs",
  "src": "NVIDIA newsroom, 2026-11-30"
 },
 {
  "date": "2026-11-30",
  "layer": "capex",
  "headline": "Queensland pauses the council decision on the Anthropic-anchored 1.44 GW Western Downs Digital Park for 60 business days (pause, not a rejection)",
  "detail": "Reuters, 30 Nov 2026: the state directed Western Downs Regional Council to pause its decision for 60 business days while it finalises a data-centre planning framework weighing electricity, water and community impacts; planned computing load 1.44 GW; developer Zerra DC (Singapore), backed by Macquarie Capital; Anthropic would be anchor tenant. ABC News, 1 Dec 2026 (updated 10:29 a.m. AEST): Deputy Premier Jarrod Bleijie’s extraordinary gazette was issued Friday 27 Nov; Anthropic and Zerra DC said in a joint statement they support the decision; the mayor says council remains assessment manager and the application is undecided. Forbes Australia (30 Nov) describes it as a $32 billion campus — Forbes’s figure, currency not specified as company guidance. This is a procedural pause; no cancellation or delay of construction is stated.",
  "url": "https://www.investing.com/news/stock-market-news/australian-state-pauses-anthropics-big-data-centre-application-until-2027-5055105",
  "src": "Reuters (via Investing.com), 2026-11-30; ABC News, 2026-12-01; Forbes Australia, 2026-11-30"
 },
 {
  "date": "2026-11-30",
  "layer": "power",
  "headline": "Ontario proposes a top ‘Class C’ electricity rate for data centres above 1 MW and new grid surcharges (proposed, not law)",
  "detail": "Ontario Newsroom, 30 Nov 2026: the province unveiled its AI Industrial Strategy and Data Centre Playbook and proposes a new Class C rate class, the highest industrial rate, for new and existing data centres above 1 MW, with upcoming legislation to enable surcharges for new transmission and generation. CBC News, 30 Nov 2026: Energy Minister Stephen Lecce said data centres would pay $160 per MWh (CAD), applying retroactively to existing data centres; the measures are part of the Strengthening Sovereignty and Affordability Act, 2026, introduced that day — if passed. Surcharges not finalised. Proposal, not enacted policy.",
  "url": "https://news.ontario.ca/en/release/1008339/ontario_unveils_its_ai_industrial_strategy_and_data_centre_playbook",
  "src": "Ontario Newsroom, 2026-11-30; CBC News, 2026-11-30 (proposed)"
 },
 {
  "date": "2026-11-30",
  "layer": "power",
  "headline": "Bloomberg: SpaceX’s Texas air-permit request lists about 4.3 GW of Bloom Energy fuel cells for its $24 billion Starbase compute facility (permit filing, reported)",
  "detail": "Bloomberg Law, 30 Nov 2026, 9:48 p.m. UTC: the permit request was filed with the Texas Commission on Environmental Quality on 13 Nov and obtained via a public-records request; Bloom’s fuel cells would total about 4.3 GW at the facility. A permit application, not a disclosed Bloom contract; no price, timing or terms disclosed. The $24 billion figure is Bloomberg’s description of the facility.",
  "url": "https://news.bloomberglaw.com/texas-brief/spacex-to-use-bloom-energy-systems-at-huge-texas-data-center-1",
  "src": "Bloomberg Law, 2026-11-30 (reported; permit filing)"
 },
 {
  "date": "2026-11-30",
  "layer": "capex",
  "headline": "Bloomberg: CoreWeave launches a $4.3 billion six-year loan backed by its Meta contract to buy Nvidia chips for Dalton, Georgia (reported)",
  "detail": "Aju Press, 1 Dec 2026 08:00 KST, citing Bloomberg (30 Nov, people familiar): the loan is secured by the AI chips CoreWeave runs for Meta, yields at least 7.6% versus about 16% on CoreWeave’s junk-rated 2032 bonds; early orders exceeded the deal size; proceeds for Nvidia chips at a Dalton, Georgia data center. CoreWeave raised a similar $8.5 billion Meta-backed loan in March. Separate from the $4.5 billion bank loan sale reported 26 Nov. Not a CoreWeave release.",
  "url": "https://www.ajupress.com/view/20261201075900691",
  "src": "Bloomberg, 2026-11-30, via Aju Press 2026-12-01 (reported)"
 },
 {
  "date": "2026-11-30",
  "layer": "capex",
  "headline": "Edo Teraone secures project financing and starts building a 50 MW (32 MW IT) AI data center in Incheon; KT Cloud main tenant",
  "detail": "Chosun Biz, 30 Nov 2026, 14:05 KST: total project cost about 870 billion won; gross floor area about 39,174 m²; power supply 50 MW, IT capacity 32 MW; completion targeted 2H 2029; KT Cloud will design, build and operate it as main tenant; Hyundai Engineering builds and guarantees completion. Company statement as reported.",
  "url": "https://biz.chosun.com/en/en-realestate/2026/11/30/HS2H43QYE5DNLACA32VDFA73MY/",
  "src": "Chosun Biz, 2026-11-30"
 },
 {
  "date": "2026-11-29",
  "layer": "semis",
  "headline": "Bloomberg: Amazon is testing Trainium in data centers it doesn’t run, ahead of ready-to-use system sales from late 2027 (reported)",
  "detail": "Bloomberg, 29 Nov 2026, as summarised by TrendForce (30 Nov): Amazon is testing Trainium outside AWS and checking compatibility with third-party networking; it plans to sell complete systems, first shipments expected late 2027; Graviton sales could follow; Peter DeSantis says external scale depends on TSMC allocation. Company context: Andy Jassy said on the 29 Oct Q3 call Amazon intends to offer Trainium outside AWS late in 2027. More detail may come at re:Invent (Technical Innovations keynote 3 Dec).",
  "url": "https://www.trendforce.com/news/2026/11/30/news-amazon-reportedly-pushes-direct-ai-chip-sales-to-rival-nvidia-tsmc-3nm-capacity-could-pose-a-challenge/",
  "src": "Bloomberg, 2026-11-29, via TrendForce 2026-11-30 (reported)"
 },
 {
  "date": "2026-11-29",
  "layer": "capex",
  "headline": "J.P. Morgan: global AI capex to nearly double to almost $1.4 trillion in 2027; Big Five cash capex $1.27 trillion (bank forecast)",
  "detail": "Investing.com, 29 Nov 2026, on a J.P. Morgan research report: global AI capex near $1.4 trillion in 2027 before growth slows sharply in 2028; combined cash capex at Alphabet, Amazon, Meta, Microsoft and Oracle up 58% to $1.27 trillion in 2027, growth moderating to 14% in 2028; $7 trillion cumulative AI data-center spend 2027–2031 for 151 GW (up from $5.5 trillion for 2026–2030); $450 billion of high-grade AI debt issuance in 2027. Wall Street forecast, not company guidance.",
  "url": "https://www.investing.com/news/stock-market-news/why-jpmorgan-says-2027-will-be-a-big-and-strange-year-in-ai-capex-5054648",
  "src": "Investing.com, 2026-11-29 (J.P. Morgan forecast)"
 },
 {
  "date": "2026-11-29",
  "published_at": "2026-11-29T18:32:41.000Z",
  "layer": "power",
  "headline": "Musk: SpaceX is connecting Colossus 2 to TVA at half a megavolt, for almost 1 GW more power (reported; not a TVA figure)",
  "detail": "Elon Musk, @elonmusk, 29 Nov 2026, 18:32:41 UTC. The post is the source of the claim. The text is: \u201cConnecting @SpaceX Colossus 2 to TVA at half a megavolt! This will provide almost a gigawatt of additional power.\u201d Half a megavolt is 500 kV. The almost one gigawatt is Musk\u2019s wording for additional power. The post says \u201cconnecting.\u201d It does not say the line is energized, and it does not give a date for full load. Voltgrid, 29 Nov 2026, 4:38 p.m. ET, says it found no TVA or MLGW statement on this link, so the 500 kV figure and the almost 1 GW rest on the post. This feed did not open a TVA or MLGW release dated 29 Nov. An August TVA board approval for a load above 100 MW is before this window and is not the same figure.",
  "url": "https://x.com/elonmusk/status/2127108500866126131",
  "src": "Elon Musk, @elonmusk, 2026-11-29 18:32:41 UTC (reported; not a TVA or MLGW figure); Voltgrid, 2026-11-29 4:38 p.m. ET"
 },
 {
  "date": "2026-11-28",
  "layer": "capex",
  "headline": "Google halts works at its Farciennes, Belgium data-center site after Wallonia says a building went up without a valid permit",
  "detail": "Brussels Times/Belga, 28 Nov 2026: Google confirmed the pause on Saturday, saying it halted activity in line with authorities’ instructions and holds other permits not in dispute. Politico Europe, 29 Nov 2026 3:08 p.m. CET, quotes spokesperson Michiel Sallaets: ‘We have halted works consistent with the direction from local authorities and pending additional guidance.’ The Guardian (27 Nov) and RTBF (26 Nov) report regional official Raphaël Stokis said a 30,000 m² building was almost finished although the amended permit (fewer buildings, River Sambre water cooling) had been refused; about 300 workers told to stop. Google’s Council of State appeal is to be heard 7 Jan 2027. A permit dispute stop-work, not a Google cancellation.",
  "url": "https://www.politico.eu/article/google-halts-belgian-data-center-construction-amid-permit-dispute/",
  "src": "Brussels Times/Belga, 2026-11-28; Politico Europe, 2026-11-29; The Guardian, 2026-11-27"
 },
 {
  "date": "2026-11-28",
  "published_at": "2026-11-28T11:00:00+09:00",
  "layer": "memory",
  "headline": "Nikkei: Micron Memory Japan president Kota Nosaka says 2027\u201328 DRAM supply-demand will be tighter than 2026 (reported)",
  "detail": "Nikkei, 28 Nov 2026, 11:00, member-limited after the opening. Reported interview, not a Micron release. Kota Nosaka, representative director of Micron Memory Japan, told Nikkei that his outlook for DRAM supply and demand in 2027\u201328 is that it will be even tighter than in 2026. He said strong demand, centered on AI, is continuing, and that customers, as of 2026, have been able to procure only about 50% of the volumes they want. The paper\u2019s headline says the DRAM shortage will tighten further in 2027. The rest of the article, 901 characters, did not load. The opening does not say that 2027 supply is sold out. That wording is not used.",
  "url": "https://www.nikkei.com/article/DGXZQOUB1637F0W6A111C2000000/",
  "src": "Nikkei, 2026-11-28 11:00 (member-limited after the opening; reported)"
 },
 {
  "date": "2026-11-27",
  "published_at": "2026-11-27T13:00:00-05:00",
  "layer": "memory",
  "headline": "SanDisk closed up 15.96% and Micron up 7.60% on 27 Nov (market data)",
  "detail": "Market data, not company guidance, and not a finding that NAND or DRAM demand changed. Yahoo Finance’s history page for SanDisk shows the 27 Nov 2026 close at $85.36, up $11.75, or 15.96%, at 1:00:00 p.m. EST. After-hours on that page is $85.40 at 4:59:58 p.m. EST. The table prints an open of $79.92, a high of $85.44, a low of $77.10, and volume of 97,928,204. The table that loaded then jumps to 19 Nov and does not print 21–26 Nov, so the prior session is not named from that table. The $11.75 change is Yahoo’s. The Motley Fool, 27 Nov 2026, 4:48 p.m. EST, prints the same close, $85.36, up $11.75, or 15.96%, as of 1:00 p.m. ET, and says memory stocks rebounded from an AI-driven sell-off. On the same page the Fool says Western Digital closed at $292.11, up 7.22%, and Seagate at $509.66, up 7.90%. Those are the Fool’s closes. Yahoo Finance’s history page for Micron shows the 27 Nov 2026 close at $646.95, up $45.70, or 7.60%, at 1:00:01 p.m. EST. After-hours on that page is $645.66. The Micron table prints the 25 Nov close at $601.25. $646.95 minus $601.25 is $45.70, which matches Yahoo’s change line. The 23 Nov close in that table is $707.70, the same print already in the 23 Nov Micron item. No SanDisk or Micron demand statement dated 27 Nov was opened. Micron history: https://finance.yahoo.com/quote/MU/history/. The Motley Fool: https://www.fool.com/coverage/stock-market-today/2026/11/27/stock-market-today-nov-27-sandisk-surges-16-as-memory-stocks-rebound-from-ai-driven-selloff/",
  "url": "https://finance.yahoo.com/quote/SNDK/history/",
  "src": "Yahoo Finance close, 2026-11-27 1:00:00 p.m. EST (SanDisk) and 1:00:01 p.m. EST (Micron); The Motley Fool, 2026-11-27 4:48 p.m. EST (market data, not company guidance)"
 },
 {
  "date": "2026-11-27",
  "published_at": "2026-11-27T06:45:00-05:00",
  "layer": "semis",
  "headline": "Bloomberg: a GB300 NVL72 at Shanghai’s Yangtze River Delta Project was pledged for a 96 million yuan loan (reported)",
  "detail": "Bloomberg, Andy Lin, Mackenzie Hawkins, and Kari Soo Lindberg, 27 Nov 2026, 6:45 a.m. EST, updated 2:18 p.m. EST. Reported. The page that loaded is the opening of the article. It says a pair of Chinese firms installed Nvidia’s Blackwell semiconductors in a Shanghai data center linked to Alice Huang. It says the gear at the Yangtze River Delta Project included a GB300 NVL72 rack, among Nvidia’s most powerful products, according to a serial number in documents submitted to Chinese regulators in November. It says Shanghai Shuoyao offered the hardware as collateral for a 96 million yuan ($14 million) loan from Shanghai Innovation Bank, according to filings from the lender that Bloomberg reviewed. The rest of the Bloomberg article did not load. Engadget, Igor Bonifacic, 27 Nov 2026, 2:45 p.m. EST, citing Bloomberg, says the documents also mention a GB200 at the same project, that Bloomberg traced the GB300 serial through a public warranty database to Gigabyte Technology, and that Gigabyte declined to name the original buyer. Engadget quotes Gigabyte: it “conducts all business in compliance with applicable laws and regulations,” and “all transactions are subject to our internal compliance requirements and the relevant laws and regulations in effect at the time.” Engadget says Shanghai Shuoyao described its relationship with Megaspeed as “limited to ordinary commercial cooperation,” that Bloomberg notes it does not have evidence Megaspeed directly diverted the chips, that the company denies wrongdoing, and that Nvidia did not immediately respond to Engadget. Those sentences are Engadget’s account of Bloomberg. They are not a finding that a named shipment violated a license. GuruFocus, on Yahoo Finance, 27 Nov 2026, 11:52 a.m. EST, citing Bloomberg, says Shanghai Kezhan listed a GB200 server at the site in paperwork for a 90 million yuan loan it received in late 2025, from a leasing firm owned by a Shanghai government agency. That yuan figure is not in the Bloomberg opening that loaded, so it is GuruFocus’s account. The same day’s Nvidia close is a separate print. Yahoo Finance’s history page shows the 27 Nov close at $150.49, up $1.19, or 0.80%, at 1:00:00 p.m. EST. The same table prints the 25 Nov close at $149.30. $150.49 minus $149.30 is $1.19, which matches Yahoo’s change line. The table’s 27 Nov range is $145.39 to $151.98. After-hours on that page was $149.80. Investor’s Business Daily, Patrick Seitz, 27 Nov 2026, 1:21 p.m. ET, says Nvidia rose 0.8% to close at 150.49, reversing earlier losses, and ties that session to curtailed sales in Southeast Asia and Huang’s coming testimony. The IBD text that loaded does not mention the Shanghai collateral. The 0.80% is not stated here as the effect of the Bloomberg report. Engadget: https://www.engadget.com/2329748/restricted-nvidia-chips-were-installed-at-a-chinese-data-center-linked-to-alice-huang/. GuruFocus via Yahoo: https://finance.yahoo.com/technology/articles/nvidia-fans-just-got-worrying-165257509.html. NVDA history: https://finance.yahoo.com/quote/NVDA/history/. IBD: https://www.investors.com/news/technology/nvidia-stock-jensen-huang-testimony/",
  "url": "https://www.bloomberg.com/news/articles/2026-11-27/nvidia-blackwell-chips-turn-up-at-china-site-tied-to-alice-huang",
  "src": "Bloomberg, 2026-11-27 6:45 a.m. EST, updated 2:18 p.m. EST (opening loaded; reported); Engadget, 2026-11-27 2:45 p.m. EST, citing Bloomberg; Yahoo Finance NVDA close, 2026-11-27 1:00:00 p.m. EST; Investor’s Business Daily, 2026-11-27 1:21 p.m. ET (does not mention the Shanghai collateral)"
 },
 {
  "date": "2026-11-27",
  "published_at": "2026-11-27T05:00:00+09:00",
  "layer": "power",
  "headline": "Nikkei and Reuters: JERA is in talks with Anthropic, Meta, Amazon, Microsoft and Google on plant-side data centers near Tokyo (reported)",
  "detail": "Reported talks, not a signed lease and not a new spending guide. Nikkei, 27 Nov 2026, 5:00, the portion that loaded before the paywall, says it had become known by the 27th that JERA is negotiating with Anthropic, Meta and other major US technology companies to attract them to data centers JERA is developing in the greater Tokyo area, aiming to reach agreement by using plant-integrated sites where power can be used directly. The same opening says JERA has also entered talks with Amazon, Microsoft and Google, and names Yukio Kani as chairman and global CEO before the text cuts off. Reuters, via Deccan Herald, published 27 Nov 2026, 6:07 IST, says Nikkei reported on Friday that JERA has entered talks with Anthropic, Meta and other US tech giants to build data centers near power plants in the Tokyo area, and that Kani said in a recent interview that the group is also in discussions with Amazon, Microsoft and Google. Reuters says JERA, Anthropic, Meta, Amazon, Microsoft and Google did not immediately respond to requests for comment. The $15 billion hyperscale data centre in Chiba that Reuters mentions is the October partnership with Dell Technologies and RHAELM, which is before this window. Data Center Dynamics, 27 Nov 2026, no clock printed, says the potential agreements would likely follow that October script: a behind-the-meter data center at the Chiba Thermal Power Station, planned at 400 MW, expected to commence operations in 2028, with an estimated $15 billion across all phases. Those capacity, year, and dollar figures are DCD’s account of the October project, not terms of the 27 Nov talks. DCD quotes Kani: “We'll develop standard models capable of supporting a wide range of applications by clients and deploy them at multiple thermal power plants.” The 27 Nov stories that loaded do not print an 8-to-10-year grid wait. No project is treated as approved or delayed. Deccan Herald: https://www.deccanherald.com/business/japans-jera-in-talks-with-us-tech-giants-to-build-data-centres-near-tokyo-power-plants-4232950. DCD: https://www.datacenterdynamics.com/en/news/japans-jera-in-talks-with-us-hyperscalers-to-colocate-data-centers-at-thermal-power-plants-in-japan/",
  "url": "https://www.nikkei.com/article/DGXZQOUC218DJ0R21C26A0000000/",
  "src": "Nikkei, 2026-11-27 5:00 (paywalled after the opening; reported); Reuters via Deccan Herald, published 2026-11-27 6:07 IST; Data Center Dynamics, 2026-11-27 (no clock; October Chiba figures are not the 27 Nov terms)"
 },
 {
  "date": "2026-11-27",
  "published_at": "2026-11-27T13:00:00-05:00",
  "layer": "semis",
  "headline": "Nvidia closed at $150.49 on 27 Nov, down 26.46% from the 30 Oct close of $204.64 (market data)",
  "detail": "Market data, not company guidance, and not a finding that demand changed. StockAnalysis, citing S&P Global Market Intelligence, last updated 27 Nov 2026, shows the 30 Oct 2026 close at $204.64 and the 27 Nov 2026 close at $150.49. The page\u2019s quote line times that 27 Nov close at 1:00 p.m. EST. $204.64 minus $150.49 is $54.15. $54.15 divided by $204.64 is 26.46%. TECHi, published 28 Nov 2026, 5:08 a.m. EST, prints the same two closes and the same 26.46%, and its headline rounds that to 26.5%. This is the change from the 30 Oct close to the 27 Nov close. It is not a 30 Nov close. The StockAnalysis history page, last checked 29 Nov 2026, still showed 27 Nov as the latest session. The same table\u2019s 27 Nov close of $150.49 is the print already in the Bloomberg item. No Nvidia statement on the month\u2019s move was opened.",
  "url": "https://stockanalysis.com/stocks/nvda/history/",
  "src": "StockAnalysis (S&P Global Market Intelligence), last updated 2026-11-27; TECHi, 2026-11-28 5:08 a.m. EST (market data, not company guidance)"
 },
 {
  "date": "2026-11-26",
  "published_at": "2026-11-26T12:03:00-08:00",
  "layer": "semis",
  "headline": "FT and the Journal, as Reuters and TechCrunch report them: Nvidia told Dell and Super Micro to pause server shipments to four Southeast Asian countries (reported)",
  "detail": "Reported. It is not an Nvidia, Dell, or Super Micro release. This is a later account than the 21 Nov Nikkei item, which is now outside this window. That report said at least two unnamed server partners had suspended Southeast Asia shipments. It did not say Nvidia had instructed Dell and Super Micro. TechCrunch, Connie Loizos, 26 Nov 2026, 12:03 p.m. PST, citing The Wall Street Journal, says Nvidia has told manufacturing partners, including Dell and Super Micro, to pause server shipments to Malaysia, Singapore, Thailand, and Indonesia for an unspecified period while it assesses whether regional partners meet US export requirements. TechCrunch says the Journal notes that the Institute for Progress estimates remote data centers like these supply about 24% of China’s AI computing power. That percentage is TechCrunch’s account of the Journal. Reuters, via Investing.com, published 27 Nov 2026, 9:15 a.m., updated 9:18 a.m., zone not printed, carries a 26 Nov dateline and says the Financial Times reported on Thursday that Nvidia has told manufacturing partners to stop shipping servers containing its chips to those four countries. Reuters says Dell and Supermicro told buyers Nvidia would not allow their orders to be shipped, that it was unclear whether the halt would be temporary, and that the newspaper cited three people familiar with the matter. Reuters says Nvidia, Dell and Supermicro did not immediately respond outside regular business hours. Quartz, updated 27 Nov 2026, no clock printed, citing The Wall Street Journal, says the pause has no set length and that there is a mechanism under which held shipments can be cleared later. The four country names are the reports’. Brazil, which is in the earlier Commerce rule, is not added by these halt reports. Reuters copy: https://www.investing.com/news/stock-market-news/nvidia-halts-server-shipments-to-four-southeast-asian-countries-ft-reports-5053574. Quartz: https://qz.com/nvidia-pauses-server-shipments-southeast-asia-export-controls-112726",
  "url": "https://techcrunch.com/2026/11/26/nvidia-hits-pause-on-chip-shipments-to-southeast-asia/",
  "src": "TechCrunch, 2026-11-26 12:03 p.m. PST, citing The Wall Street Journal (reported); Reuters via Investing.com, published 2026-11-27 9:15 a.m. (zone not printed; 26 Nov dateline), citing the Financial Times; Quartz, updated 2026-11-27 (no clock), citing The Wall Street Journal"
 },
 {
  "date": "2026-11-26",
  "published_at": "2026-11-26T19:20:00+09:00",
  "layer": "memory",
  "headline": "Yonhap, citing the WSJ: Lee asked what more Musk could offer beyond a long-term memory purchase and a plant financing guarantee (reported)",
  "detail": "Reported. Not a Samsung release, and not a new offer dated this week. Yonhap, filed 26 Nov 2026, 19:20, says The Wall Street Journal on the 25th, local time, described a scramble for memory chips, and that Elon Musk proposed a long-term purchase contract to Samsung and was met with Lee Jae-yong asking what more he could offer. Yonhap says Carl Kawaja, a portfolio manager at Capital Group, told a conference in June that he had discussed Tesla’s memory-chip problem with Musk. In that conversation, as Yonhap recounts it, Musk offered Samsung a long-term chip-purchase contract and then a financing guarantee for a new semiconductor-plant project, and Lee’s reply both times was that others were already making the same offer. The June conference is when Yonhap says the anecdote was told. It is not a November negotiation. Yonhap does not name HBM or DRAM as the product in that offer. A photograph caption on the page shows HBM4. That caption is not the offer. Yonhap, citing Citi analyst Peter Lee via the Journal, says suppliers and customers want binding contracts of up to five years, and that customers may have to prepay 25–30% or share the cost of a new plant. Those terms are Yonhap’s account of Citi, not Samsung guidance. The WSJ page was not opened. Asia Today’s English article, 27 Nov 2026, 10:54 a.m., zone not printed, says the WSJ reported on 27 Nov. That date is not used. Yonhap’s “25th, local time” is the date used for the Journal. Asia Today: https://en.asiatoday.co.kr/view.php?key=20261127001050563",
  "url": "https://www.yna.co.kr/view/AKR20261126188000009",
  "src": "Yonhap, filed 2026-11-26 19:20, citing The Wall Street Journal on the 25th local time (reported; the anecdote is from a June conference; the WSJ page was not opened)"
 },
 {
  "date": "2026-11-26",
  "published_clock": "2026-11-26T06:35:00",
  "layer": "semis",
  "headline": "Reuters: the Dutch trade minister says the Netherlands will ask Washington not to enforce the MATCH Act if it becomes law (bill, not law)",
  "detail": "A bill, not a law, and not an ASML guidance cut. Reuters, Toby Sterling and Bart H. Meijer, Amsterdam dateline 26 Nov, via Investing.com, published 26 Nov 2026, 6:35 a.m., updated 8:12 p.m. The zone on those timestamps is not printed. Trade minister Sjoerd Sjoerdsma, in a parliamentary debate on Thursday, said: “We will not simply be told what to do. If the act is adopted, our message to the US administration will be to not enforce it.” Reuters says Congress is negotiating whether to adopt the bipartisan Multilateral Alignment of Technology Controls on Hardware, or MATCH Act, next month as part of the annual defence spending bill. It says the legislation would force allies including the Netherlands and Japan to adopt tougher export controls or face unilateral US restrictions on their equipment, including ASML’s immersion deep ultraviolet lithography tools. It says the Netherlands has opposed the MATCH Act on sovereignty grounds, and that Sjoerdsma is working with the European Commission, Germany and France to prevent its passage. It says ASML expects China to account for about 20% of this year’s sales and declined to comment on Thursday. A warning Reuters attributes to chief executive Christophe Fouquet is described as last week, before this item. Nothing in the story says the bill has been enacted.",
  "url": "https://www.investing.com/news/stock-market-news/dutch-minister-says-us-chip-curbs-bill-would-hurt-europe-5052431",
  "src": "Reuters via Investing.com, published 2026-11-26 6:35 a.m., updated 8:12 p.m. (zone not printed; bill, not law)"
 },
 {
  "date": "2026-11-26",
  "published_at": "2026-11-26T08:22:43Z",
  "layer": "semis",
  "headline": "SemiAnalysis: Trainium and TPU are on InferenceX/AgentX, at 1.2x to 2.5x NVIDIA’s performance per dollar (third-party benchmark)",
  "detail": "SemiAnalysis, post dated 26 Nov 2026, 08:22:43 UTC. Third-party benchmark, not an AWS or Google result release, and not company guidance. The post says both Trainium and TPU are now on InferenceX/AgentX, and that “Trainium & TPU deliver anywhere from 1.2x to 2.5x the performance per dollar of NVIDIA GPUs.” A separate SemiAnalysis post, 25 Nov 2026, 18:31:43 UTC, says Amazon’s first Trainium3 UltraServer submission to the agentic benchmark “demonstrated 2.28x better perf per dollar than even GB300 NVL72, B300, and MI355.” SemiAnalysis repeated the 2.28x comparison with the GB300 NVL72 on 26 Nov 2026, 20:50:15 UTC, and linked a results page. That results page was not opened, so no figure that appears only there is used. OfficeChai, 26 Nov 2026, no clock printed, reports the same 1.2x to 2.5x range and the 2.28x, and says SemiAnalysis labeled the Trainium3 numbers an “official preview” that may change as validation continues. OfficeChai also prints hourly ownership costs it attributes to SemiAnalysis, at hyperscaler volume: GB300 $2.31, B300 $2.26, GB200 $1.86, MI355X $1.50, and Trainium3 $1.05 per chip per hour. Those dollar rates are not in the posts opened here. OfficeChai says they are estimates of what a hyperscaler pays to own the chip, not rental prices. The 1.2x to 2.5x and the 2.28x are SemiAnalysis’s. They are not a finding that NVIDIA lost a customer. Mirror of the posts: https://x.latent.space/SemiAnalysis_. OfficeChai: https://officechai.com/ai/7-months-after-jensen-huang-said-tpu-and-trainium-would-never-show-up-on-inferencemax-both-are-beating-nvidia-on-it/",
  "url": "https://x.latent.space/SemiAnalysis_",
  "src": "SemiAnalysis, 2026-11-26 08:22:43 UTC, and 2026-11-25 18:31:43 UTC (third-party benchmark); OfficeChai, 2026-11-26 (no clock; cost rates not in the posts opened here)"
 },
 {
  "date": "2026-11-26",
  "layer": "memory",
  "headline": "TrendForce and Data Phoenix: Huawei is scheduled to present a custom HBM design, 64 channels and a 4,096-bit interface, at ISSCC on 16 Feb 2027 (reported)",
  "detail": "Reported. The IEEE program was not opened. TrendForce, 26 Nov 2026, no clock printed, citing STAR Market Daily citing the preliminary ISSCC 2027 agenda, says Huawei will present a custom HBM design with 64 channels, a 4096-bit interface, twice the 2048-bit width of the HBM4 standard, and five-layer wafer-to-wafer hybrid bonding, and that the design integrates memory controllers with stacked memory. Data Phoenix, 26 Nov 2026, no clock printed, citing the ISSCC draft program, says the talk is on 16 Feb 2027 in San Francisco, lists 64 channels and a data interface labeled “4096-DQ,” memory controllers, and a five-layer stack joined by wafer-on-wafer hybrid bonding. Data Phoenix says that program entry gives no per-line transfer rate and no measured bandwidth, and that it puts paper 22.6 in the “SRAM, HBM and DRAM” session at 4 p.m. Pacific time, at the San Francisco Marriott Marquis. TrendForce, citing EE Times China, says the conference runs 14 to 18 Feb 2027 in San Francisco and that all four Huawei presentations are on 16 Feb. Those dates are the two reports’ account of the agenda. TrendForce also relays STAR Market Daily figures for the Ascend 950PR and 950DT. Those capacities and bandwidths are not in Data Phoenix’s account of the program entry, so they are not used. This is a conference listing, not a shipment. Data Phoenix: https://dataphoenix.info/news/huawei-isscc-2027-custom-hbm-preview",
  "url": "https://www.trendforce.com/news/2026/11/26/news-huawei-reportedly-set-to-unveil-custom-hbm-architecture-with-twice-hbm4s-interface-width-and-hybrid-bonding/",
  "src": "TrendForce, 2026-11-26 (no clock), citing STAR Market Daily; Data Phoenix, 2026-11-26 (no clock). Reported. The IEEE program was not opened."
 },
 {
  "date": "2026-11-26",
  "published_at": "2026-11-26T08:42:00-05:00",
  "layer": "capex",
  "headline": "Semafor: Citi and JPMorgan are marketing AI-loan portfolios, in some cases via synthetic risk transfer (reported)",
  "detail": "Semafor, Ellen DiMauro, 26 Nov 2026, 8:42 a.m. EST. Reported, people familiar with the deals. It is not a Citi or JPMorgan release, and the article does not quote either bank confirming a sale. Semafor says banks including Citi and JPMorgan are marketing portfolios of AI-related loans, to manage risk or, in some cases, to take on more. In some instances, it says, banks are pitching structures that keep the loans on their balance sheets while shifting the risk of losses to investors, a tool it names synthetic risk transfer. The article prints no deal size, no borrower, and no buyer. It does not describe the separate CoreWeave loan sale. That sale is a different report.",
  "url": "https://www.semafor.com/article/11/26/2026/banks-look-to-dump-ai-debt",
  "src": "Semafor, 2026-11-26 8:42 a.m. EST (reported; people familiar; no deal size printed)"
 },
 {
  "date": "2026-11-26",
  "layer": "capex",
  "headline": "Bloomberg: Morgan Stanley and MUFG are preparing a $4.5 billion CoreWeave loan sale secured by GPUs for a Meta data center (reported)",
  "detail": "The Business Times, published 26 Nov 2026, 7:58 a.m., zone not printed, carrying a Bloomberg story with a New York dateline. Reported, people with knowledge of the matter. It is not a completed sale, and it is not a synthetic risk transfer. The story says CoreWeave\u2019s bankers at Morgan Stanley and Mitsubishi UFJ Financial Group are preparing a US$4.5 billion loan sale for as soon as next week, secured by graphics processing units for Meta Platforms. It says CoreWeave can draw the proceeds from an escrow account that will fund GPUs for a data centre in Dalton, Georgia, and that the debt is expected to be paid down over the life of the loan. It says details and timing are still being finalised and could change. It says representatives for CoreWeave and Morgan Stanley declined to comment, and spokespeople for MUFG and Meta did not immediately respond. This is not the Semafor report on Citi and JPMorgan. An Investing.com copy citing Bloomberg is timestamped 25 Nov 2026, 1:00 p.m., zone not printed. The date used here is the Business Times page that was opened. Other market prices in that story are not restated.",
  "url": "https://www.businesstimes.com.sg/companies-markets/coreweaves-banks-sell-us4-5-billion-meta-tied-loan-next-week",
  "src": "Bloomberg via The Business Times, published 2026-11-26 7:58 a.m. (zone not printed; reported); Investing.com citing Bloomberg, published 2026-11-25 1:00 p.m. (zone not printed)"
 },
 {
  "date": "2026-11-25",
  "published_at": "2026-11-25T18:10:00-05:00",
  "layer": "semis",
  "headline": "CBS News: RiCloud AI of San Jose and Aivres, formerly called Inspur, are California Nvidia partners owned by Chinese entities (reported; not a finding of wrongdoing)",
  "detail": "CBS News, Josh Boswell, 25 Nov 2026, 6:10 p.m. EST. Reported investigation. It is not a finding that Nvidia, RiCloud, or Aivres violated export controls. CBS says Nvidia is selling its most advanced chips to at least two U.S.-based companies that are controlled by Chinese-owned firms. RiCloud AI, a data-center company in San Jose, appears on Nvidia’s list of preferred partners. CBS says the parent is Yuxing InfoTech Investment Holdings Limited, headquartered in Shenzhen and listed in Hong Kong, and that the U.S. government has not accused RiCloud and Yuxing of any wrongdoing. CBS says that by December 2025, about 10 weeks after it was incorporated, RiCloud had partner status and has since become a preferred cloud partner, and that Nvidia has not responded to questions about the background checks. CBS says RiCloud this year signed a $120 million deal to lease 300 Nvidia B300 servers to Agencia Comercial Spirits, a company in Taiwan. Aivres is listed as an elite compute partner. CBS says Aivres used to be called Inspur, the same name as its Chinese parent, and that when Inspur group firms in China were added to a U.S. blacklist in March 2023 the California company changed its name. CBS says Aivres itself is not on the blacklist and did not respond. A New York Times analysis of trade records, which CBS says was published two months ago, is earlier than this window. CBS says that analysis found at least $5.6 billion of advanced-technology exports by Aivres to Southeast Asia between April 2024 and February 2026, of which some $3 billion were computers containing Blackwell chips. Those figures are CBS’s account of the Times. The Times analysis was not opened. CBS also says a California businessman, Greg Lui, was indicted this year for allegedly smuggling export-controlled chips to China via Malaysia and Singapore in 2023 and 2024, has pleaded not guilty, and that records CBS reviewed link him to 2CRSi, an Nvidia elite partner. CBS says the indictment does not accuse Nvidia of knowing of the arrangement, and that 2CRSi told shareholders it received a grand jury subpoena about a customer it had itself reported and has not been accused of wrongdoing. Those case details are CBS’s account. They are not a new charge dated 25 Nov.",
  "url": "https://www.cbsnews.com/news/nvidia-china-ai-chips-computing-sales/",
  "src": "CBS News, 2026-11-25 6:10 p.m. EST (reported; not a finding of wrongdoing)"
 },
 {
  "date": "2026-11-25",
  "layer": "capex",
  "headline": "Reuters: CoreWeave’s five-year CDS at a record 1,314 basis points, a 68% five-year default probability in S&P’s figures; Tuesday’s bonds traded at discounts (reported market data)",
  "detail": "Reported market prices. Not a missed payment, not a CoreWeave default, and not company guidance. The Edge Malaysia’s republication of Reuters carries a Singapore dateline of 25 Nov. The page header reads Friday 27 Nov 2026, the day this page was opened, so that header is not used as a publication clock. No clock is printed on the story. Reuters says that overnight, five-year credit-default-swap spreads at Oracle, Alphabet, SpaceX and CoreWeave hit record levels, according to S&P Global Market Intelligence, pushing CoreWeave’s default probability in the next five years to 68%. Reuters says CoreWeave’s 1,314 basis-point spread puts it in distressed territory. Reuters says Oracle’s record spread is 356 basis points, which it describes as a cost of US$3.56 to insure US$100 of Oracle debt. Reuters says SoftBank’s five-year spread leapt to 501 basis points on Wednesday, the widest since October 2022, according to Markit. Reuters does not print basis-point levels for Alphabet or SpaceX. An Investing.com copy of a Reuters story, published 25 Nov 2026 at 12:02 a.m. and updated at 12:06 a.m., zone not printed, states the 68% probability and the record for those four names, and states SoftBank at 501 basis points. That copy does not print 1,314 or 356. The basis-point lines used here are the Edge Malaysia text. Separately, Investing.com, published 24 Nov 2026 at 2:23 p.m., zone not printed, citing Trace data recorded at 2:20 p.m. New York time, says CoreWeave’s 9% bond due 2031 dropped as much as 3.69 points to 76.4 cents on the dollar, the lowest since the July 2025 issue; the 9.625% note due 2032 fell as many as 4.6 points to 74.9 cents, the lowest since the June 2026 launch; the 9.75% note due 2031 sank 3.75 points to 76.3 cents, a low since the April issue; and the 9.25% bond due 2030 slid 3 points to 80.9 cents, the lowest since the May 2025 issue. Those are Tuesday’s prints as that article reports Trace. They are not Wednesday’s closes. A Bloomberg article was not opened. Edge Malaysia: https://theedgemalaysia.com/node/827208. Investing.com CDS copy: https://www.investing.com/news/stock-market-news/ai-credit-default-swap-spreads-widen-on-unease-over-cash-flow-5049729. Trace prices: https://www.investing.com/news/stock-market-news/coreweave-bonds-hit-record-lows-as-ai-trade-concerns-return-5048907",
  "url": "https://theedgemalaysia.com/node/827208",
  "src": "Reuters via The Edge Malaysia, Singapore dateline 2026-11-25 (no story clock; reported market data, S&P Global Market Intelligence and Markit); Investing.com on Trace, published 2026-11-24 2:23 p.m. (zone not printed)"
 },
 {
  "date": "2026-11-25",
  "layer": "semis",
  "headline": "Washington Post: Shenzhen vendors offer export-controlled Nvidia chips; the prices that loaded are The Next Web’s account of the Post (reported)",
  "detail": "The Washington Post, Joshua Yang, URL dated 25 Nov 2026, dateline Shenzhen. Reported. The page that loaded says sellers at the Huaqiangbei electronics market hawk cutting-edge Nvidia chips supposedly barred from China by the U.S. Commerce Department. The price paragraphs did not load on that page, so no dollar figure is taken from the Post text itself. The Next Web, 25 Nov 2026, 3:46 p.m. GMT, and labeled 3:46 p.m. UTC on the same page, reports the Post: vendors quoted $3 million to $3.4 million for a server with eight B300s; one vendor said the same server cost $2 million two months ago; Kyle Chan, a fellow at the Brookings Institution, told the Post an equivalent server sells for about $500,000 to $600,000 in the United States; and the Post could not verify the chips on offer. Those dollar figures are The Next Web’s account of the Post. They are vendor quotes, not a Nvidia price list. The Post’s statement that it could not verify the chips, as The Next Web reports it, is part of the item. This is not a finding that a named shipment cleared customs. The Next Web: https://thenextweb.com/news/asia-data-centres-b300-prices-us-buyers-chip-rules",
  "url": "https://www.washingtonpost.com/world/2026/11/25/top-nvidia-chips-are-still-offer-china-despite-us-ban/",
  "src": "The Washington Post, URL dated 2026-11-25 (price paragraphs did not load); The Next Web, 2026-11-25 3:46 p.m. GMT (account of the Post)"
 },
 {
  "date": "2026-11-25",
  "published_at": "2026-11-25T15:08:00-05:00",
  "layer": "semis",
  "headline": "No public Nvidia response and no Treasury press release found on the 25 Nov date Bessent named for answers on China chip sales (reported)",
  "detail": "This is the date already recorded in the 22 Nov Politico item. It is not a new order, and it is not a finding that chips were diverted. Politico, 22 Nov 2026, 12:43 p.m. EST, says Treasury Secretary Scott Bessent said on CBS’s Face the Nation that the department had not yet received Nvidia’s answers, and that last week he said Nvidia must indicate by 25 Nov whether it used shell companies to bypass federal regulations in order to sell its most powerful chips to China. CBS News, 22 Nov 2026, 1:48 p.m. EST, reports the same interview: Bessent said that in a Fox News interview the prior week he needed answers within 10 days, and that on Sunday those answers had not yet been received. Reuters, 22 Nov 2026, 5:48 p.m. UTC, reports the same CBS interview and does not print the 25 Nov date. TECHi, 25 Nov 2026, 3:08 p.m. EST, reports that Nvidia had not published a response by mid-afternoon, that the newsroom showed no release after the 23 Nov reinstatement, that no new 8-K was on file as of 2:30 p.m. Eastern, and that Treasury’s press-release page then showed no Nvidia statement, its newest releases dated 23 Nov. This feed’s own check, 26 Nov 2026, 8:34 a.m. SGT — 7:34 p.m. EST on 25 Nov in the United States, so the US calendar date 25 Nov had not ended. NVIDIA’s newsroom list still showed the 23 Nov reinstatement as the newest release about the board. A separate 23 Nov consumer post on that list is not a response to Treasury. The EDGAR company feed, timestamped 25 Nov 2026, 7:27 p.m. EST, lists the newest NVIDIA filings as a Form 4 and the 8-K accession 0001045810-26-000090, both filed 23 Nov. No later 8-K was in that list. Treasury’s press-release index, opened on this check, shows newest items dated 23 Nov, on Iran, and none of the releases on that page is an Nvidia statement. A search did not find a Reuters or Politico story dated 25 or 26 Nov reporting that the answers had been delivered. Whether any answer was given in private is not known. This is not a finding that a docketed deadline was missed. CBS: https://www.cbsnews.com/news/bessent-nvidia-china-ai-chips-alice-huang-canard/. Reuters: https://www.reuters.com/5f374b32b07b/world/china/us-seeks-answers-nvidias-sale-chips-china-bessent-says-2026-11-22/. TECHi: https://www.techi.com/bessent-nvidia-board-10-day-deadline-ends-no-public-answer-huang/",
  "url": "https://www.politico.com/news/2026/11/22/treasury-department-waiting-answers-nvidia-01179718",
  "src": "Politico, 2026-11-22 12:43 p.m. EST; CBS News, 2026-11-22 1:48 p.m. EST; Reuters, 2026-11-22 5:48 p.m. UTC; TECHi, 2026-11-25 3:08 p.m. EST; NVIDIA newsroom, EDGAR company feed timestamped 2026-11-25 7:27 p.m. EST, and Treasury press-release index, checked 26 Nov 2026, 8:34 a.m. SGT"
 },
 {
  "date": "2026-11-25",
  "published_at": "2026-11-25T11:00:00-06:00",
  "layer": "capex",
  "headline": "Daily Herald: Rolling Meadows council approved Digital Realty’s data-center redevelopment 4–2 on the night of 24 Nov",
  "detail": "Daily Herald, published 25 Nov 2026, 11:00 a.m. CST, updated 3:12 p.m. CST. The paper says Rolling Meadows city council members on Tuesday night, 24 Nov, granted zoning relief and signed an incentive agreement for Digital Realty’s redevelopment of the Atrium Corporate Centre at 3800 Golf Road. The incentive agreement passed 4–2. Kevin O’Brien and Jenifer Vinezeano voted no. O’Brien was the only vote against the remaining zoning items, including plats and a special-use permit for utilities. The paper says the project is a $466.9 million redevelopment of the 40-acre site: demolition of a three-story, 485,000-square-foot office building and construction of two two-story data-center buildings totaling 975,000 square feet, plus a two-story ComEd substation. It says construction is set to begin by February 2029 and to be complete by June 2031. Those dates are the paper’s account of the agreement. It says the developer would pay the city at least $49 million, or as much as $52 million with inflation adjustments, between now and 2041, and that property taxes over that period would generate $159 million, including $95 million for Palatine Township Elementary School District 15 and Northwest Suburban High School District 214, and $2.5 million toward District 214’s $295 million school-bond program. It says city electricity taxes would be $35 million over the first decade, that the vacant office generates $2 million in property taxes, and that estimates show $12.7 million in the first year the data centers are running. The Class 6B endorsement, as the paper describes it, would assess the property at 10% of market value for 10 years, then 15% in year 11 and 20% in year 12, against a normal industrial assessment of 25%. The city’s FAQ, which says it was updated twice on 23 Nov and that the council would consider the project on 24 Nov, says the buildings are designed for about 156 megawatts of computing equipment and a ComEd substation of about 240 megawatts on a separate 4.6-acre lot, with closed-loop cooling and no cooling towers. The 156 MW and the 240 MW are the city’s description of the proposal. They are not in the Daily Herald article. They are planned capacity, not operating load. Data Center Dynamics, 25 Nov 2026, no clock printed, says Digital Realty acquired 3800 Golf Road in September for $81.5 million and, citing city documents, aims to develop 156 MW of IT capacity. DCD says the council was due to meet that week. It does not report the vote. The $81.5 million is DCD’s figure. The deed and the 28-page agreement were not opened. This is an approval of zoning and an incentive, not a statement that the halls are built. City FAQ: https://www.cityrm.org/1085/Data-Center-FAQ. DCD: https://www.datacenterdynamics.com/en/news/digital-realty-buys-vacant-office-outside-chicago-plans-156mw-data-center-campus/",
  "url": "https://www.dailyherald.com/2026/11/25/rolling-meadows-data-center-gets-tax-break-at-raucous-council-meeting/",
  "src": "Daily Herald, published 2026-11-25 11:00 a.m. CST, updated 3:12 p.m. CST; Rolling Meadows FAQ, updated 2026-11-23; Data Center Dynamics, 2026-11-25 (no clock; does not report the vote)"
 },
 {
  "date": "2026-11-25",
  "published_at": "2026-11-25T09:45:47-07:00",
  "layer": "capex",
  "headline": "SpaceX’s Cochise page claims a 10–40% cut in cooperative bills and a 24 GWh battery; the $50 billion and $3.6 billion are the campus already in the 22 Nov Fortune item (company claims)",
  "detail": "These are company claims, not a new spending guide and not an approval. The campus is the Arizona half of the plan already in the 22 Nov Fortune item: Fortune says SpaceX announced on 12 Nov a plan to spend more than $74 billion on two sites, roughly $50 billion in southeastern Arizona and more than $24 billion at Starbase, and Fortune says the Arizona permit application lists $3.6 billion in planned grid upgrades. SpaceX’s own Cochise County page, which prints no clock, says the company plans to invest $50 billion and, in the FAQ, “We have committed to invest $50 billion.” It says the site is up to six gigawatts, with up to 24 gigawatt-hours of battery storage, nine supercompute buildings of about 493,000 square feet each, dry cooling with no evaporative spray, and no industrial water consumption. It says total water use at full build-out, for the uses it lists, is up to 10 acre-feet a year, about what 20 to 30 Arizona homes use. It says there is no on-site power plant, and standby generation is about 10 megawatts of pipeline-gas generators per building for critical loads, with no bulk fuel stored on site. On bills, the page says a projected decrease of 10–40% in electricity bills for all Sulphur Springs Valley Electric Cooperative members for the life of the project, that $3.6 billion of grid upgrades would be transferred to Arizona Electric Power Cooperative members at zero cost, and that at full build-out SpaceX will provide up to $260 million a year to SSVEC members and up to $200 million a year to AEPCO members. The FAQ on the same page separately says up to $190 million annually for SSVEC capital improvements and benefits and up to $53 million a year to the SSVEC Foundation, plus the $200 million to AEPCO. Those lines are both printed. They are not added together here. The FAQ also says a $250 million one-time potential county sales-tax benefit and an anticipated $34 million to $103 million in new annual property-tax revenue. AZ Big Media, 25 Nov 2026, 9:45 a.m. MST, describes the same proposal: nine buildings of about 493,000 square feet, about six gigawatts, a 24-gigawatt-hour battery, about $3.6 billion of transmission and substation improvements, construction employment peaking at about 5,500 and about 1,000 permanent jobs, and the same tax ranges. AZ Big Media says the application estimates about seven to 10 acre-feet of water a year. That range is AZ Big Media’s account of the application. The company page’s “up to 10 acre-feet” is not restated as the same interval. AZ Big Media says those water figures have not been independently verified by the county, that no energy-services agreement has been completed according to SSVEC’s published project information, and that a final agreement would require Arizona Corporation Commission approval. The SSVEC page was not opened. AZ Big Media says the Planning and Zoning Commission is scheduled to consider the permit on 9 Dec 2026 and that the project has not been approved. TeslaNorth, 25 Nov 2026, no clock beyond the date line, says SpaceX is asking the county to keep that hearing and quotes “residential rates for SSVEC customers may decrease by up to 40%” and “We’re asking the Commission to keep it and let residents be heard.” Those two sentences were not on the campus page that loaded. The 10–40% projection on the company page is the figure used here. No project is treated as cancelled or delayed. The 9 Dec vote remains the reported county date already in Coming up. Company page: https://www.spacex.com/sites/cochise-county. TeslaNorth: https://teslanorth.com/2026/11/25/spacex-arizona-ai-data-center-power-bills/",
  "url": "https://azbigmedia.com/business/spacex-proposes-50-billion-arizona-ai-computing-campus/",
  "src": "SpaceX Cochise County page (no clock printed; company claims); AZ Big Media, 2026-11-25 9:45 a.m. MST; TeslaNorth, 2026-11-25 (hearing sentences not on the campus page that loaded)"
 },
 {
  "date": "2026-11-25",
  "layer": "capex",
  "headline": "Reuters: Bharti Airtel signed a pact to invest about ₹1,200 crore ($129.7 million) in three Assam data centres, completion expected by 2028",
  "detail": "Reuters, via The Hindu BusinessLine, published 25 Nov 2026, updated 9:20 p.m. The zone is not printed, so no publication clock is used. Reuters says Bharti Airtel said in a statement on Wednesday that it signed a pact with the government of Assam to invest around ₹1,200 crore ($129.7 million) for three data centres. The dollar figure is Reuters’ conversion. The Airtel statement was not opened. These are plans, not operating capacity. Reuters says the firm plans to invest about ₹700 crore for a data centre in Guwahati and another ₹500 crore across projects in Jorhat and Silchar. It says the Jorhat and Silchar centres will have a combined capacity of 25 MW and are expected to create around 164 direct jobs, and that similar details for Guwahati were not disclosed. It says the three centres are expected to be completed by 2028. That is an expectation, not a recorded commissioning. In the first phase, Reuters says Silchar will have 15 MW with a ₹255 crore investment and Jorhat will have 10 MW with an investment of 2 billion rupees. The ₹500 crore line and those phase-one rupee lines are both in the Reuters copy. They are not restated as one sum. Reuters’ background, earlier than this pact, is that the data-centre business runs through Nxtra, which is aiming for 1 GW of AI-ready capacity, and that Airtel had earlier announced a $1 billion investment in Nxtra by Alpha Wave Global, Carlyle and Anchorage Capital. Those sentences are not a new 25 Nov guide.",
  "url": "https://www.thehindubusinessline.com/info-tech/bharti-airtel-to-invest-1200-crore-in-three-data-centres-in-assam/article71743545.ece",
  "src": "Reuters via The Hindu BusinessLine, published 2026-11-25, updated 9:20 p.m. (zone not printed); company statement as Reuters reports it"
 },
 {
  "date": "2026-11-25",
  "layer": "memory",
  "headline": "TrendForce: Samsung’s HBM base-die wafer demand is seen doubling to about 30,000 4nm-equivalent wafers a month in 2027 (reported forecast)",
  "detail": "TrendForce, 25 Nov 2026. No clock is printed. Reported, industry sources, not a Samsung release. The 2027 volumes are a forecast. TrendForce says Samsung’s memory division’s wafer requirements for HBM base dies are projected to double in 2027, and that demand is expected to reach roughly 30,000 4nm-equivalent wafers per month next year. In an article dated 25 Nov 2026, “next year” is 2027, which is also the year in the headline. TrendForce says Samsung is looking to expand foundry capacity for base-die production at Giheung, Pyeongtaek and the upcoming Taylor P2 fab in the United States. It says, citing industry sources, that Samsung plans to convert its Giheung R&D line into a 4nm base-die line, to dedicate part of the Pyeongtaek P5 fab to base-die manufacturing, and that Taylor P2 is tentatively earmarked for HBM5 base-die production. Those site plans are what the sources told TrendForce. They are not a Samsung capex guide. TrendForce says Seoul Economic Daily previously reported that 4nm base-die production is confined to select foundry lines at Hwaseong and Pyeongtaek, where HBM4 core dies are made. Separately, TrendForce says Hankyung reports Samsung is targeting a doubling of HBM4 and HBM4E output in 2027, with monthly HBM wafer input rising nearly 40%, from 180,000 to 250,000 wafers, and the HBM4 series accounting for 80% of HBM shipments, up from 40% this year. That is TrendForce’s account of Hankyung, not a figure checked against Hankyung or against Samsung. TrendForce also says The Bell reports a custom HBM4E product for Meta, with the base die planned on Samsung’s 2nm process, and that eFocus reports Samsung is validating its own 2nm process as a fallback for Nvidia custom HBM if TSMC capacity is exceeded. Those sentences are TrendForce’s account of those papers. They are not Samsung confirmations.",
  "url": "https://www.trendforce.com/news/2026/11/25/breaking-samsung-grapples-with-hbm-base-die-crunch-as-internal-wafer-demand-seen-doubling-to-30k-per-month-in-2027/",
  "src": "TrendForce, 2026-11-25 (no clock; reported forecast, not Samsung guidance)"
 },
 {
  "date": "2026-11-25",
  "layer": "power",
  "headline": "MIT Technology Review: US data-center developers have announced more than 100 behind-the-meter gas plants, over 115 GW planned (Cleanview, as reported)",
  "detail": "MIT Technology Review, 25 Nov 2026, Casey Crownhart. No clock is printed. The same writer’s 24 Nov 2026 feature is where the Cleanview and BloombergNEF figures below are set out. The 25 Nov essay points back to that feature and repeats the planned-capacity total. These are announced projects, not plants in service, and the feature says it is possible that not all of them will be built. The feature says that as of October 2026, data from Cleanview, a market-intelligence company, show data-center developers have announced plans for more than 100 behind-the-meter gas plants in the United States, with combined planned capacity of over 115 gigawatts. It says the vast majority of those announcements have come since the beginning of 2025. The comparison with “more than double the peak power demand of California” is the feature’s. Cleanview’s own tracker was not opened. The feature says just 4.9 gigawatts of behind-the-meter gas projects tied to data centers are operating and 15.8 gigawatts are under construction, according to Cleanview’s data. It says BloombergNEF is tracking 181 gigawatts of announced on-site natural-gas plants at data centers globally, with 90% of that capacity designated for the United States. It says a BloombergNEF report finds that if all planned behind-the-meter gas plants for data centers in the United States go ahead, they could emit 345 million metric tons of carbon dioxide equivalent a year by 2035, which is 152 million metric tons more than if those data centers drew power from the US grid. The feature says that difference is greater than the total annual emissions of the Netherlands. Those tonnage figures are the feature’s account of BloombergNEF. The BloombergNEF report was not opened. The 25 Nov essay, citing an August announcement that is before this window, says PJM accepted proposals for 715 projects with a capacity of over 200 gigawatts, and that nearly half of that capacity was natural-gas plants. “Nearly half” is the essay’s wording. It says an analysis by Kevin Kircher of Purdue finds that if all the projects in the queue were built, the fossil-fuel share on PJM’s grid would rise from 61% to 67%. That is an analysis of a queue, not a metered result. The essay says plans for the Meta data center in Louisiana have expanded and the local utility went from three planned natural-gas plants to 10. That is the essay’s account. The utility filing was not opened. It says Meta’s emissions are up 45% over last year’s, according to the company’s 2026 sustainability report, against 18% for Google, 16% for Amazon and 25% for Microsoft, and that Meta is “reevaluating” its 2030 net-zero goal, with no details on how or when. The report was not opened. Those percentages are the essay’s account of it. Feature: https://www.technologyreview.com/2026/11/24/1149622/data-centers-natural-gas/",
  "url": "https://www.technologyreview.com/2026/11/25/1149836/data-centers-gas-power-plants",
  "src": "MIT Technology Review, 2026-11-25 (no clock), citing its 2026-11-24 feature; Cleanview and BloombergNEF figures as MIT Technology Review reports them; PJM queue is an August announcement"
 },
]

};
// ===== Product catalog: Level -1 layer → -2 family → -3 product (qualitative; no invented $ figures) =====
window.AIDC.catalog={
semis:[
 {id:"gpu",name:"Merchant GPUs",pic:"gpu",blurb:"General-purpose AI accelerators sold to everyone — the workhorse of training and inference.",items:[
  {id:"nv-bw",name:"NVIDIA Blackwell / Blackwell Ultra (B200, B300)",company:"NVIDIA",pic:"gpu",blurb:"Dual-die GPU with HBM3E, FP4 Transformer Engine.",use:"Frontier-model training and high-throughput inference; ships in HGX 8-GPU boards and GB200/GB300 NVL72 racks.",detail:["Two reticle-size dies joined by a high-bandwidth die-to-die link, packaged on TSMC CoWoS-L","Stacks of HBM3E around the dies","5th-gen NVLink for 72-GPU single-domain racks","Liquid cooling standard at rack scale"]},
  {id:"nv-rubin",name:"NVIDIA Rubin / Vera Rubin NVL144",company:"NVIDIA",pic:"gpu",blurb:"Next-generation GPU paired with Vera Arm CPU, moving to HBM4.",use:"2026+ rack-scale AI factories.",detail:["HBM4 memory","Paired with Vera CPU (custom Arm cores)","NVLink 6 / rack-scale design","Annual cadence roadmap"]},
  {id:"amd-mi",name:"AMD Instinct MI350 / MI450 (Helios)",company:"AMD",pic:"gpu",blurb:"Chiplet GPU with large HBM capacity; Helios is AMD's rack-scale system.",use:"Inference with large models in memory; training at OpenAI, Meta, Oracle and others.",detail:["3D chiplet design (compute dies on I/O die)","Large HBM capacity per GPU","ROCm open software stack","Helios rack pairs MI450 with EPYC CPUs and Pensando NICs"]},
  {id:"intel-gaudi",name:"Intel Gaudi 3",company:"Intel",pic:"gpu",blurb:"AI accelerator with integrated Ethernet networking.",use:"Cost-focused enterprise training/inference.",detail:["On-die RoCE Ethernet ports for scale-out","HBM2E memory","Shipped via Dell, Supermicro, HPE"]}]},
 {id:"asic",name:"Custom ASICs / XPUs",pic:"asic",blurb:"Chips designed by hyperscalers (often with Broadcom or Marvell) for their own workloads.",items:[
  {id:"tpu",name:"Google TPU (Trillium v6e, Ironwood v7)",company:"Google · Broadcom",pic:"asic",blurb:"Tensor Processing Unit — systolic-array matrix engine.",use:"Trains and serves Gemini; rented on Google Cloud (incl. to Anthropic).",detail:["Systolic matrix-multiply units","Pods of thousands of chips on optical circuit switches","Ironwood is inference-focused with large HBM","Co-designed with Broadcom"]},
  {id:"trn",name:"AWS Trainium 2 / 3 & Inferentia 2",company:"Amazon · Annapurna Labs",pic:"asic",blurb:"AWS in-house training and inference chips.",use:"Powers Trn2 UltraServers and Project Rainier for Anthropic; lower cost per token on AWS.",detail:["NeuronLink chip-to-chip interconnect","HBM memory","Neuron SDK","Inferentia targets low-cost inference"]},
  {id:"maia",name:"Microsoft Maia 100 / 200",company:"Microsoft",pic:"asic",blurb:"Azure's custom AI accelerator.",use:"Azure OpenAI / Copilot inference.",detail:["TSMC advanced node with CoWoS","Liquid-cooled 'sidekick' rack design","Ethernet-based scale-out"]},
  {id:"mtia",name:"Meta MTIA",company:"Meta · Broadcom",pic:"asic",blurb:"Meta Training & Inference Accelerator.",use:"Ranking/recommendation and gen-AI inference at Meta.",detail:["Optimised for recommendation models","Co-designed with Broadcom"]},
  {id:"avgo",name:"Broadcom / Marvell custom XPU platforms",company:"Broadcom · Marvell",pic:"asic",blurb:"Design + IP + packaging service that turns a hyperscaler's architecture into silicon.",use:"Behind TPU, MTIA, OpenAI's chip and other XPUs.",detail:["SerDes, HBM PHY and 3.5D packaging IP","Broadcom: multiple XPU customers","Marvell: Trainium and Microsoft programs"]}]},
 {id:"cpu",name:"Server CPUs",pic:"cpu",blurb:"Host processors that feed accelerators and run general cloud workloads.",items:[
  {id:"epyc",name:"AMD EPYC (Turin, Venice)",company:"AMD",pic:"cpu",blurb:"x86 many-core server CPU.",use:"AI head nodes and general cloud compute.",detail:["Chiplet design, high core counts","Gaining share in cloud"]},
  {id:"xeon",name:"Intel Xeon 6 (Granite Rapids, Clearwater Forest)",company:"Intel",pic:"cpu",blurb:"x86 server CPU with P-core and E-core variants.",use:"Host CPU in many HGX systems.",detail:["P-core (performance) and E-core (density) lines","AMX matrix extensions"]},
  {id:"grace",name:"NVIDIA Grace / Vera",company:"NVIDIA",pic:"cpu",blurb:"Arm CPU coupled to GPUs over NVLink-C2C.",use:"Grace-Blackwell superchips (GB200/GB300).",detail:["Coherent CPU-GPU memory","LPDDR5X memory"]},
  {id:"armcloud",name:"Graviton · Axion · Cobalt",company:"AWS · Google · Microsoft",pic:"cpu",blurb:"Hyperscaler in-house Arm CPUs.",use:"Cheaper general compute; frees power budget for AI.",detail:["Arm Neoverse cores","Built on TSMC"]}]},
 {id:"fab",name:"Foundry & Packaging",pic:"wafer",blurb:"Where every AI chip is made — the CoWoS bottleneck.",items:[
  {id:"tsmc",name:"TSMC N3 / N2 + CoWoS",company:"TSMC",pic:"wafer",blurb:"Leading-edge wafers plus 2.5D packaging that joins logic and HBM.",use:"Makes nearly all leading AI accelerators.",detail:["CoWoS-S / -L interposers","SoIC 3D stacking","Capacity is a key supply constraint"]}]}],
memory:[
 {id:"hbm",name:"HBM (High-Bandwidth Memory)",pic:"hbm",blurb:"DRAM dies stacked vertically with TSVs and placed right next to the GPU.",items:[
  {id:"hbm3e",name:"HBM3E 8-high / 12-high",company:"SK hynix · Micron · Samsung",pic:"hbm",blurb:"Current-generation stack used on Blackwell, MI350, TPU, Trainium.",use:"Holds model weights & KV-cache at extreme bandwidth — the GPU's 'fuel line'.",detail:["8 or 12 DRAM dies stacked on a base logic die","Through-silicon vias (TSVs) connect the layers","1024-bit wide interface per stack","Micron highlights its power efficiency; SK hynix is volume leader"]},
  {id:"hbm4",name:"HBM4 / HBM4E",company:"SK hynix · Micron · Samsung",pic:"hbm",blurb:"Next generation: 2048-bit interface, logic base die (can be foundry-made, customizable).",use:"Rubin, MI450 and next-gen XPUs from 2026.",detail:["Doubles interface width vs HBM3E","Base die on logic process enables custom HBM","Taller stacks (12–16 high)"]}]},
 {id:"dram",name:"Server DRAM (DDR5 / MRDIMM / LPDDR5X)",pic:"dimm",blurb:"Main system memory for CPUs in AI and cloud servers.",items:[
  {id:"ddr5",name:"DDR5 RDIMM",company:"Samsung · SK hynix · Micron",pic:"dimm",blurb:"Registered DDR5 module — standard server memory.",use:"Host memory in every AI server; data preprocessing.",detail:["On-module PMIC & RCD","High-capacity 64–256GB modules"]},
  {id:"mrdimm",name:"MRDIMM",company:"Micron · SK hynix · Samsung",pic:"dimm",blurb:"Multiplexed-rank DIMM — more bandwidth per channel.",use:"Bandwidth-hungry CPU nodes (Xeon 6).",detail:["Two ranks multiplexed per channel","Drop-in DDR5 form factor"]},
  {id:"socamm",name:"LPDDR5X / SOCAMM",company:"Micron · Samsung · SK hynix",pic:"dimm",blurb:"Low-power mobile DRAM repackaged as a server module.",use:"Grace / Vera CPU memory in GB300-class systems.",detail:["Lower power per bit than DDR5","SOCAMM is serviceable/replaceable"]}]},
 {id:"cxl",name:"CXL Memory Expansion",pic:"cxl",blurb:"Adds pooled memory over PCIe-based CXL links.",items:[
  {id:"cxlmod",name:"CXL memory modules (CZ120, CMM-D, etc.)",company:"Micron · Samsung · SK hynix",pic:"cxl",blurb:"E3.S modules with DRAM behind a CXL controller.",use:"Extra capacity for in-memory databases, KV-cache, vector search.",detail:["CXL 2.0/3.x, PCIe physical layer","Memory pooling & tiering","Controllers from Astera Labs, Marvell, Montage"]}]},
 {id:"nand",name:"Data-center NAND / SSD",pic:"ssd",blurb:"Flash storage for datasets, checkpoints and inference caches.",items:[
  {id:"qlc",name:"High-capacity QLC SSDs",company:"Solidigm (SK hynix) · Samsung · Micron · SanDisk · Kioxia",pic:"ssd",blurb:"Very high-capacity drives replacing HDDs in AI data lakes.",use:"Training data lakes, checkpoints, RAG corpora.",detail:["QLC = 4 bits per cell","E3.L / U.2 form factors","Higher density per rack than HDD"]},
  {id:"tlc",name:"Performance TLC NVMe SSDs (PCIe Gen5/Gen6)",company:"Micron · Samsung · Kioxia · SanDisk",pic:"ssd",blurb:"Low-latency flash attached directly to GPU servers.",use:"Feeding GPUs, KV-cache offload, GPUDirect Storage.",detail:["PCIe Gen5 now, Gen6 next","E1.S / E3.S form factors"]}]}],
net:[
 {id:"sw",name:"Switches",pic:"switch",blurb:"Scale-out and scale-up fabrics linking GPUs.",items:[
  {id:"tomahawk",name:"Broadcom Tomahawk / Jericho",company:"Broadcom",pic:"switch",blurb:"Ethernet switch silicon.",use:"AI back-end Ethernet fabrics at hyperscalers.",detail:["Merchant silicon used by Arista, Celestica, white-box"]},
  {id:"spectrum",name:"NVIDIA Spectrum-X / Quantum InfiniBand / NVLink Switch",company:"NVIDIA",pic:"switch",blurb:"NVIDIA's full networking stack.",use:"Scale-up (NVLink) and scale-out (IB/Ethernet).",detail:["NVLink switch trays in NVL72","ConnectX / BlueField NICs"]},
  {id:"anet",name:"Arista 7800 / 7060 systems",company:"Arista · Cisco",pic:"switch",blurb:"Ethernet switch systems.",use:"Spine/leaf for AI clusters.",detail:["EOS software"]}]},
 {id:"opt",name:"Optics & Transceivers",pic:"optic",blurb:"Convert electrical signals to light over fiber.",items:[
  {id:"800g",name:"800G / 1.6T pluggable transceivers",company:"Coherent · Lumentum · Innolight · Eoptolink",pic:"optic",blurb:"OSFP modules with lasers and DSPs.",use:"GPU-to-switch and switch-to-switch links.",detail:["DSPs from Marvell, Broadcom","EML / silicon photonics lasers"]},
  {id:"cpo",name:"Co-packaged optics",company:"NVIDIA · Broadcom",pic:"optic",blurb:"Optics placed on the switch package to cut power.",use:"Next-gen switches.",detail:["Removes pluggable DSP power"]}]}],
power:[
 {id:"grid",name:"Grid & Generation",pic:"turbine",blurb:"Bringing hundreds of MW to a campus.",items:[
  {id:"gt",name:"Gas turbines & grid equipment",company:"GE Vernova · Siemens Energy",pic:"turbine",blurb:"On-site and grid generation, transformers.",use:"Power for GW campuses.",detail:["Long lead times for turbines and transformers"]}]},
 {id:"dist",name:"Distribution & Backup",pic:"ups",blurb:"Switchgear, UPS, PDUs and busways inside the hall.",items:[
  {id:"ups",name:"UPS, switchgear, PDUs, busway",company:"Eaton · Schneider · Vertiv · ABB",pic:"ups",blurb:"Conditions and backs up power to racks.",use:"Ride-through and distribution to 100kW+ racks.",detail:["Shift toward 800V DC architectures"]}]}],
cool:[
 {id:"dlc",name:"Liquid Cooling",pic:"cdu",blurb:"Coolant to cold plates on chips.",items:[
  {id:"cdu",name:"CDUs & cold plates",company:"Vertiv · CoolIT · nVent · Boyd",pic:"cdu",blurb:"Coolant distribution units pump liquid to cold plates.",use:"Required for GB200/GB300-class racks.",detail:["Liquid-to-liquid or liquid-to-air CDUs"]},
  {id:"imm",name:"Immersion tanks",company:"GRC · Submer · LiquidStack",pic:"cdu",blurb:"Servers submerged in dielectric fluid.",use:"Niche very-high-density deployments.",detail:["Single- or two-phase"]}]},
 {id:"air",name:"Air & Heat Rejection",pic:"chiller",blurb:"Chillers, CRAHs, rear-door heat exchangers.",items:[
  {id:"chl",name:"Chillers / CRAH / rear-door HX",company:"Vertiv · Trane · Johnson Controls · Carrier",pic:"chiller",blurb:"Rejects heat outside the building.",use:"All facilities; hybrid with liquid.",detail:["Higher water temps enable free cooling"]}]}],
wire:[
 {id:"cab",name:"Cables & Connectors",pic:"cable",blurb:"Copper and fiber that link everything.",items:[
  {id:"dac",name:"Copper DAC / AEC & backplanes",company:"Amphenol · Credo · TE Connectivity",pic:"cable",blurb:"Short-reach copper inside racks.",use:"NVLink spine cartridges, server-to-ToR.",detail:["AECs add retimers for reach"]},
  {id:"fiber",name:"Fiber & structured cabling",company:"Corning · CommScope",pic:"cable",blurb:"High-fiber-count cabling across halls.",use:"Scale-out networks.",detail:["AI clusters need many times more fiber"]}]}],
racks:[
 {id:"sys",name:"Rack-scale systems",pic:"rack",blurb:"Servers built and integrated into full racks.",items:[
  {id:"oem",name:"OEM AI servers",company:"Dell · Super Micro · HPE · Lenovo",pic:"rack",blurb:"Branded AI servers with support.",use:"Enterprise, neoclouds, sovereign AI.",detail:["Integrate GPUs, networking, liquid cooling"]},
  {id:"odm",name:"ODM rack integration",company:"Foxconn · Quanta · Wiwynn · Wistron",pic:"rack",blurb:"Build-to-print racks for hyperscalers.",use:"Bulk of GB200/GB300 rack output.",detail:["L10–L11 rack integration"]}]}],
capex:[
 {id:"hyp",name:"Hyperscaler builders",pic:"campus",blurb:"Who pays for it all — see Level -1 for cited 2026 guidance.",items:[
  {id:"big4",name:"AWS · Google · Microsoft · Meta · Oracle campuses",company:"Hyperscalers",pic:"campus",blurb:"GW-scale campuses and leases.",use:"Demand driver for every layer above.",detail:["MW buildout per company: TBD (not yet sourced)"]},
  {id:"spcx",name:"SpaceX / xAI Colossus campuses (Memphis TN, Mississippi)",company:"SpaceX (SPCX)",pic:"campus",blurb:"Colossus I & II AI compute campuses; 4th Memphis-area site in development.",use:"Grok training and GPU cloud rented to Anthropic, Google and others.",detail:["Nameplate compute 1.7 GW at 30-Sep-26 (co. Q3 results)","Q3-26 capex $19.6B, of which Super Intelligence $16.4B; Q4 guide $35–40B","Mgmt target >2 GW by end-2026"]}]}]
};
window.whatsNewThisWeek=window.AIDC.whatsNewThisWeek;
window.comingUp=window.AIDC.comingUp;
