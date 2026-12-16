// AI Datacenter Dashboard data. Every figure carries source/url/asOf. null = TBD (not invented).
window.AIDC = {
updated: "2026-12-16",
updated_sgt: "16 Dec 2026, 8:32 AM SGT",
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
whatsNewWeekOf: "2026-12-10",
whatsNewUpdated: "16 Dec 2026, 8:32 AM SGT",
whatsNewEmpty:"No material CapEx/TAM changes since Q3 calls (29–30 Oct 2026).",

comingUp: [
{
  "date": "2026-12-16",
  "time": "9:00 a.m. CT (~11:00 p.m. 16 Dec SGT)",
  "event": "Louisiana PSC meeting with possible votes on Entergy Louisiana’s application for generation and transmission to serve Meta’s Richland Parish data center (Docket U-37882)",
  "status": "Scheduled",
  "note": "Louisiana Public Service Commission agenda for its business and executive session on 16 Dec 2026, 9:00 a.m., Shreveport Convention Center, opened 16 Dec 2026 SGT. Exhibit 7 is a possible vote on late intervention filed by the Louisiana Landowners Coalition and others, and Exhibit 8 is a possible vote on a motion for approval of a settlement, both in Docket U-37882 (Entergy Louisiana application for certification of generation and transmission resources). Exhibit 6 is a possible vote on Entergy’s acquisition of the Cottonwood plant (U-37801). Verite News, 15 Dec 2026, says the application covers seven 754 MW gas plants, about $15 billion of generation, transmission and other infrastructure, for the Hyperion data center, which it says is expected to use 4,500 MW, and that landowners asked a court for an injunction with a hearing set for the same day. These are the application’s and Verite’s figures. An agenda item is a possible vote, not a decision.",
  "src": "Louisiana PSC agenda for 2026-12-16 (official; possible vote); Verite News, 2026-12-15 (context, as reported)",
  "url": "https://lpsc.louisiana.gov/docs/agenda/Dec_16_2026_Agenda.pdf"
 },
{
  "date": "2026-12-17",
  "time": "Call 2:30 p.m. Mountain time (~05:30 18 Dec SGT)",
  "event": "Micron fiscal Q1 2027 earnings call",
  "status": "Confirmed",
  "note": "Micron IR release dated 19 Nov 2026, reopened 16 Dec 2026 SGT. The call is Thursday 17 Dec 2026 at 2:30 p.m. Mountain time. The release announces the call. It does not say whether the results go out before the call. The page still shows that date and that clock.",
  "src": "Micron IR, 2026-11-19, reopened 2026-12-16 SGT",
  "url": "https://investors.micron.com/news/press-release/2026/Micron-Technology-to-Report-Fiscal-First-Quarter-Results-on-December-17-2026/default.aspx"
 },
{
  "date": "2026-12-17",
  "time": "9:00 a.m. ET (~10:00 p.m. 17 Dec SGT)",
  "event": "Commerce Secretary Lutnick before Senate Banking on export controls",
  "status": "Confirmed",
  "note": "Senate Banking hearings page, reopened 16 Dec 2026 SGT. The committee lists an open, hybrid hearing titled “Oversight of U.S. Export Controls” on Thursday 17 Dec 2026 at 9:00 a.m., in Hart Senate Office Building 216. The witness listed is Howard Lutnick, Secretary of Commerce. The December calendar on that page has no hearing on 10 Dec. A letter dated 14 Dec 2026 from Senators Warren, Kennedy, Banks and Kim asks him to commit in writing, before he appears, to actions including revoking or suspending active Nvidia export licences for China and Southeast Asian intermediaries; that letter is the What’s new item. The hearing has not been held.",
  "src": "Senate Banking hearings page, reopened 2026-12-16 SGT (open session listed; not yet held)",
  "url": "https://www.banking.senate.gov/hearings"
 },
{
  "date": "2026-12-17",
  "time": "9:30 a.m. CT (~11:30 p.m. 17 Dec SGT)",
  "event": "ERCOT to discuss the data-center reports at the PUCT open meeting",
  "status": "Confirmed",
  "note": "ERCOT’s 10 Dec 2026 release says it will discuss the reports with the PUCT at its December 17 open meeting, then resume the Batch Zero study in January. The PUCT final agenda for Thursday 17 Dec 2026, 9:30 a.m., Commissioners’ Hearing Room, Austin, opened 16 Dec 2026 SGT, lists Project No. 59142, Review of ERCOT’s Interconnection Process for Large Loads (discussion and possible action), and Project No. 58000, Rulemaking to Update Wholesale and IOU Retail Transmission Cost Recovery in the ERCOT Region (recommended adoption order). A listed item may be discussed without a decision. The meeting has not been held. The reports themselves are the What’s new item.",
  "src": "ERCOT release, 2026-12-10; PUCT final open-meeting agenda for 2026-12-17, opened 2026-12-16 SGT (meeting not yet held)",
  "url": "http://ftp.puc.texas.gov/public/puct-info/agency/om/121726Final.pdf"
 },
{
  "date": "2026-12-17",
  "event": "SK hynix re-disclosure to the Korea Exchange on the reported Japan production base",
  "status": "Reported",
  "note": "ChosunBiz, 15 Dec 2026, 15:14 KST, says SK hynix told the Korea Exchange on 18 Sep that nothing had been confirmed about a new plant in Japan and that it would re-announce when details were confirmed or within three months, and that the scheduled re-announcement date is the 17th. The Korea Exchange filing was not opened. The Nikkei report on a Miyagi back-end plant is the What’s new item. A re-disclosure may again say nothing is confirmed.",
  "src": "ChosunBiz, 2026-12-15 15:14 KST (reported date; KRX filing not opened)",
  "url": "https://www.chosun.com/english/industry-en/2026/12/15/6TEI2NSG7FAJ5EPLRBBGSVYWAM/"
 },
{
  "date": "2026-12-21",
  "time": "Prior to market open (US)",
  "event": "Nasdaq-100 reconstitution takes effect: CoreWeave removed, Anthropic added",
  "status": "Confirmed",
  "note": "Nasdaq press release, 11 Dec 2026, 8:00 p.m. EST. The annual reconstitution becomes effective prior to market open on Monday 21 Dec 2026. Added: Anthropic, General Motors, Hilton Worldwide, Kimberly-Clark and Medline. Removed: Alnylam, CoreWeave, DexCom, Microchip Technology and Old Dominion Freight Line. The announcement is the What’s new item.",
  "src": "Nasdaq press release, 2026-12-11 8:00 p.m. EST (official)",
  "url": "https://www.nasdaq.com/press-release/nasdaq-announces-annual-reconstitution-nasdaq-100-indexr-2026-12-12"
 },
{
  "date": "2026-12-22",
  "event": "Deadline the Korea Herald attributes to a further $7.6 billion U.S. capital call for the Encinal gas plant (reported; not approved)",
  "status": "Reported",
  "note": "Not an approved transfer and not a plant this account says is under construction. The Korea Herald, reopened 11 Dec 2026, still shows published 8 Dec 2026, 16:00:00, updated 18:01:48, zone not printed. It says the United States made the request on 15 Oct, with a 22 Dec deadline, and that the Korea-US Strategic Investment Committee is expected to decide later this month. A Finance Ministry official is quoted that the committee has the final decision. No U.S. capital-call document was opened. The briefing was a What’s new item (8 Dec) until it rolled out of the 7-day window on 15 Dec.",
  "src": "The Korea Herald, published 2026-12-08 16:00:00, reopened 2026-12-11 (zone not printed; reported deadline, not an approval)",
  "url": "https://www.koreaherald.com/article/10962810"
 }

],

// Array shape {date, headline, detail?, url?, layer?, src?} — aggregated by master dashboard. Optional published_at / published_clock are real publication clocks only. The array is the rolling window as of the SGT stamp (10–16 Dec 2026). url stays null only when a link is not verified.
whatsNewThisWeek: [
{
  "date": "2026-12-15",
  "layer": "semis",
  "headline": "Federal Register: the BIS rule on backside-power-delivery design software and technology, large helium refrigeration and cryo-ECAD software is published and in force from 15 Dec; comments are due 16 Feb 2027 (interim final rule, in force)",
  "detail": "An interim final rule that is now in force, not a proposal. Federal Register API record for document 2026-25447, “Implementation of Certain Controls on Critical Quantum and Semiconductor Technologies” (RIN 0694-AK17, Docket No. 260918-0010), checked 16 Dec 2026 SGT: publication date 15 Dec 2026, citation 91 FR 82664, type Rule. The DATES line reads: “This rule is effective December 15, 2026. Comments must be received by BIS no later than February 16, 2027.” The abstract says BIS is implementing a worldwide licensing requirement on large-scale helium refrigeration systems, cryogenic electronic computer design automation (Cryo-ECAD) software, ultra stable resonator cavities, and backside power delivery (BSPD) software and technology, adding four new ECCNs and revising four existing ones. The content of the rule is described in the 11 Dec item, which covered the public-inspection PDF before publication and is kept unchanged. This item adds only the publication, the effective date and the comment deadline.",
  "url": "https://www.federalregister.gov/documents/2026/12/15/2026-25447/implementation-of-certain-controls-on-critical-quantum-and-semiconductor-technologies",
  "src": "Federal Register API and document page for 2026-25447, publication date 2026-12-15, 91 FR 82664 (official; in force 15 Dec 2026; comments to 16 Feb 2027)"
 },
{
  "date": "2026-12-15",
  "published_at": "2026-12-15T00:26:00-05:00",
  "layer": "semis",
  "headline": "Reuters, via CNBC: Nvidia has told Chinese customers it is suspending shipments of four chips it is allowed to sell there, including the L20, RTX Pro 5000 and RTX Pro 6000D, and cancelled planned December RTX Pro 5500 shipments (reported, sources)",
  "detail": "Reported from two unnamed people, not a company statement. CNBC carrying Reuters, published Tue 15 Dec 2026, 12:26 a.m. EST, updated 5:17 a.m. EST. The suspension covers four products, including the L20, RTX Pro 5000 and RTX Pro 6000D; the fourth is not named in that report (the South China Morning Post, 15 Dec, 7:00 p.m. HKT, lists the RTX Pro 5500 among four models, citing two people). The people did not say why shipments were paused or for how long. Nvidia did not immediately respond. Nvidia also told customers it cancelled planned December small-scale shipments of the RTX Pro 5500; one person said rack-level systems linking 256 cards were cancelled because their aggregate computing power would have exceeded U.S. export limits. Reuters says commercial RTX Pro 5500 deliveries had been expected from the first quarter of 2027, and that it reported in October that ByteDance, Alibaba and Tencent ordered more than 3 million RTX Pro 5500 cards with a combined sticker price above $35 billion (Reuters’ earlier report). Reuters cites Nvidia’s results for China and Hong Kong revenue of $11.05 billion in the quarter ended 25 Oct 2026, up from $2.97 billion a year earlier. No export rule changed with this report. The BIS rule that took effect on 15 Dec is a separate item; its listed items are helium refrigeration, cryo-ECAD software, resonator cavities and backside-power-delivery software and technology.",
  "url": "https://www.cnbc.com/2026/12/15/nvidia-halts-china-shipments-of-ai-chips-that-comply-with-us-export-rules-sources-say.html",
  "src": "Reuters via CNBC, published 2026-12-15 12:26 a.m. EST, updated 5:17 a.m. EST (reported; two unnamed sources; Nvidia did not comment); SCMP, 2026-12-15 7:00 p.m. HKT (fourth model)"
 },
{
  "date": "2026-12-15",
  "published_at": "2026-12-15T16:51:00-05:00",
  "layer": "semis",
  "headline": "Market print: Nvidia closed at $119.18 on 15 Dec, down 3.6%, its lowest close since May 2025; Korea’s KOSPI had closed 2.36% lower at 5,010.04 (market print)",
  "detail": "A market print, not a company event. The Motley Fool, RJ Fulton, 15 Dec 2026, 4:51 p.m. EST: Nvidia closed down 3.59% at $119.18 on volume of about 293.4 million shares, while AMD rose 1.78% to $415.79 and Broadcom 0.53% to $349.95; the S&P 500 fell 1.29% to 6,894 and the Nasdaq Composite 0.87% to 23,106. CNBC (Shikhar Gupta; page updated 15 Dec, relative clock) prints the same $119.18 close and calls it the lowest since May 2025, and says the median LSEG price target is $230 (analyst figure). Seoul Economic Daily, 16 Dec 2026, 08:33 KST, prints $119.22 for the same close (a 4-cent gap, not reconciled; $119.18 is used) and says the KOSPI closed 15 Dec at 5,010.04, down 121.20 points or 2.36%. Intraday 16 Dec Asian moves are not used.",
  "url": "https://www.fool.com/coverage/stock-market-today/2026/12/15/stock-market-today-dec-15-why-nvidia-stock-plunged-today-as-amd-and-broadcom-bucked-the-semiconductor-sell-off/",
  "src": "The Motley Fool, 2026-12-15 4:51 p.m. EST; CNBC, 2026-12-15 (updated; relative clock); Seoul Economic Daily, 2026-12-16 08:33 KST (market prints; not checked against an exchange feed)"
 },
{
  "date": "2026-12-15",
  "layer": "capex",
  "headline": "Macquarie Technology: Anthropic signs a 15-year lease as sole tenant of the 55 MW IC3 SuperWest data centre in Sydney, with about A$230 million of annual EBITDA expected once fully operational (company)",
  "detail": "A signed lease for a facility being fitted out, not an operating 55 MW site. Macquarie Technology Group ASX investor presentation, 15 Dec 2026 (document title “IC3 SuperWest - 55MW customer contract and funding”). Anthropic is the sole tenant for the full capacity of one building, IC3 SuperWest, for an initial 15-year term with customer renewal options. Delivery is in three phases: billing expected from June 2027 and September 2027, and the final 36 MW phase targeted by the end of FY28; core and shell plus an initial 7 MW fit-out were completed in September 2026, and the company says all end-state power has been energised. Expected contribution is about A$230 million of annual accounting EBITDA once fully operational, with about A$190 million of cash base-rent billings in the first 12 months with all phases billing. The build cost is about A$1.1 billion, of which A$350 million has been incurred; debt facilities were amended and upsized by A$450 million to A$950 million (subject to customary conditions); FY27 IC3SW capex guidance is A$420–470 million. Total end-state capacity of the three-building Macquarie Park campus rises to 73 MW from 65 MW. Reuters (via Investing.com, 15 Dec) puts the deal at more than A$3 billion ($1.9 billion); that total is Reuters’, not printed in the deck.",
  "url": "https://announcements.asx.com.au/asxpdf/20261215/pdf/077vvcl8bbkjss.pdf",
  "src": "Macquarie Technology Group ASX presentation, 2026-12-15 (company; lease signed; capacity phased to FY28); Reuters via Investing.com, 2026-12-15 (deal value)"
 },
{
  "date": "2026-12-15",
  "layer": "capex",
  "headline": "Bloomberg, via TheFly: Anthropic will pay any interest above about 8.6% on TeraWulf’s proposed $5.25 billion of notes for the Kentucky campus it is to lease; early talk put the yield near 11% (reported, sources)",
  "detail": "Reported from people familiar with the matter; not a priced deal. TheFly, 15 Dec 2026, summarising Bloomberg (Aaron Weinman and Gowri Gurumurthy): TeraWulf told investors it will pay a yield of 8.6% and no more, with Anthropic paying anything above that, and preliminary pricing talk put the yield around 11%. The offering itself is company-announced: TeraWulf release, 14 Dec 2026, 7:20 a.m. EST (GlobeNewswire), says subsidiary Raylan Finance LLC intends to offer $5.25 billion of senior secured notes due 2031 to finance part of the construction of the Justified Data Campus in Hawesville, Kentucky, three buildings under a 20-year lease with Anthropic, subject to market conditions; it refers to a “credit support provider” without naming it. The Kentucky PSC suspension of a different TeraWulf agreement (Muskie, 10 Dec item) is separate. The notes had not priced at stamp.",
  "url": "https://www.tipranks.com/news/the-fly/anthropic-to-cover-part-of-interest-on-data-center-financing-bloomberg-says-thefly-news",
  "src": "TheFly via TipRanks, 2026-12-15, citing Bloomberg (reported; unnamed sources); TeraWulf release (GlobeNewswire), 2026-12-14 7:20 a.m. EST (company; proposed offering, not priced)"
 },
{
  "date": "2026-12-15",
  "published_at": "2026-12-15T15:14:00+09:00",
  "layer": "memory",
  "headline": "Nikkei, via ChosunBiz: SK hynix is coordinating with Seoul and Tokyo on a first back-end (packaging and test) plant in Miyagi Prefecture, several hundred billion yen, with plans to be announced in 2027; SK hynix says nothing is confirmed (reported)",
  "detail": "A reported plan, not an announced investment. ChosunBiz, 15 Dec 2026, 15:14 KST, citing Nikkei of the same day. Nikkei says SK hynix narrowed candidate sites to Miyagi and is consulting both governments, aiming to announce specific plans in 2027, with investment of several hundred billion yen; no construction start date is set, and the Korean government’s understanding is described as a prerequisite. The local site is about 300,000 square metres in the Second Sendai North Core Industrial Complex in Ohira. SK hynix is quoted: it is reviewing various measures including additional production bases, “but nothing has been confirmed at this point.” ChosunBiz says SK hynix’s 18 Sep reply to a Korea Exchange inquiry promised a re-announcement within three months, due on 17 Dec (that date is in Coming up).",
  "url": "https://www.chosun.com/english/industry-en/2026/12/15/6TEI2NSG7FAJ5EPLRBBGSVYWAM/",
  "src": "ChosunBiz, 2026-12-15 15:14 KST, citing Nikkei 2026-12-15 (reported; company says nothing confirmed; Nikkei not opened)"
 },
{
  "date": "2026-12-15",
  "published_at": "2026-12-15T01:05:00-05:00",
  "layer": "power",
  "headline": "ABB: $200 million to expand European production of low-voltage power equipment and DC power architectures for data centers, including about $110 million at Frosinone, Italy (company)",
  "detail": "A manufacturing-capacity investment, not a data-center project. ABB release (GlobeNewswire), Zurich, 15 Dec 2026, 01:05 ET. ABB is investing $200 million across Bulgaria, Finland, France, Germany, Italy, Switzerland, the Czech Republic and Sweden for circuit breakers, low-voltage switchgear, switches, UPS systems (including HiPerGuard medium-voltage UPS) and its Infinitus direct-current portfolio, citing demand from data centers and industrial electrification. About $110 million expands the Frosinone circuit-breaker centre, with a new 20,000-square-metre building scheduled to open in Q1 2028; about $90 million goes to the other factories. ABB says it announced a separate $200 million for medium-voltage products in Europe earlier in 2026.",
  "url": "https://www.globenewswire.com/news-release/2026/12/15/3421300/0/en/abb-invests-200-million-in-european-production-to-support-data-centers-and-industrial-electrification.html",
  "src": "ABB release (GlobeNewswire), 2026-12-15 01:05 ET (company)"
 },
{
  "date": "2026-12-14",
  "layer": "semis",
  "headline": "Sen. Hawley introduces the No AI Chips to China Act, which would bar exports of AI technology and chips to China and data-center services to Chinese AI (bill introduced; not law)",
  "detail": "A bill, not an enacted control. Senator Josh Hawley’s release, Monday 14 Dec 2026, says he introduced the No AI Chips to China Act that day. As the release describes it, the bill would prohibit the export or diversion of AI intellectual property and technology, including chips, to China; prohibit direct or indirect support, including data center services, to Chinese AI; prohibit American companies from conducting AI research in China or with Chinese companies; and prohibit U.S. persons from investing in Chinese AI development. Search results list it as S. 5950, referred to the Senate Banking Committee; the Congress.gov page timed out and was not read. The bill text was not opened. It has not passed either chamber.",
  "url": "https://www.hawley.senate.gov/hawley-introduces-legislation-to-bar-ai-exports-to-china/",
  "src": "Sen. Hawley release, 2026-12-14 (bill introduced; not law; bill text and Congress.gov page not opened)"
 },
{
  "date": "2026-12-14",
  "layer": "capex",
  "headline": "Firebird and Pampa Energía: an AI campus at Loma de la Lata, Argentina, put at over $10 billion at full buildout, starting at 35 MW in 2027 with potential for 780 MW; US EXIM issued a Letter of Interest for up to $3.5 billion (company plan; not a financing commitment)",
  "detail": "A plan with a non-binding letter, not committed financing or an operating site. Firebird release dated 14 Dec 2026 (Miami, at the G20 Leaders’ Summit). The campus at Pampa Energía’s Loma de la Lata site in Neuquén would be designed, built and operated by Firebird, with an estimated investment of over $10 billion at full buildout. It would begin with a 35 MW data center that could become operational in 2027, with the potential to expand to 780 MW by the end of 2027 (the release does not say whether that is IT load). The Export-Import Bank of the United States issued a Letter of Interest for up to $3.5 billion in potential financing for the first phase under its ExportSI initiative; the release describes it as signalling willingness to consider financing. IntelliNews (15 Dec) notes EXIM’s standard wording that a letter of interest does not represent a financing commitment and that, per Bloomberg, no customer or anchor tenant has been disclosed.",
  "url": "https://firebird.ai/news-argentina-and-the-united-states-back-us-10-billion-ai-computing-campus-by-firebi.html",
  "src": "Firebird release, 2026-12-14 (company plan; EXIM letter of interest, not a commitment); IntelliNews, 2026-12-15 (context)"
 },
{
  "date": "2026-12-14",
  "layer": "capex",
  "headline": "Memphis Report: Shelby County commissioners advance a data-center permit pause for unincorporated areas 9–3 on second reading; a third reading is still needed (proposal advancing; not enacted)",
  "detail": "A local measure still short of final passage. Memphis Report, 14 Dec 2026, from the commission’s meeting video: the ordinance, item 28, passed second reading 9–3 and goes to a third reading, for which no date is set; the commission adjourned to 11 Jan 2027. It would bar the county from accepting, processing or issuing zoning, land-use, building and related infrastructure permits for data centers in unincorporated Shelby County; the earlier text capped the pause at 12 months, and the substitute’s duration and exemptions were not confirmed. The planning division told commissioners on 9 Dec it had no current data-center applications in unincorporated areas. Memphis Report says xAI’s two Memphis campuses are inside the city, so the measure would not cover them; this item does not treat any site as delayed or cancelled.",
  "url": "https://memphisreport.com/2026/12/14/shelby-county-commission-data-center-moratorium-second-reading-9-3-dec-14-2026/",
  "src": "Memphis Report, 2026-12-14 (second-reading vote from meeting video; not enacted)"
 },
{
  "date": "2026-12-14",
  "layer": "capex",
  "headline": "Oracle Q2 FY27: capital expenditures $30.8 billion; RPO $638 billion, up $115 billion year on year; full-year FY27 capex guidance of $90–95 billion reaffirmed (company-reported results)",
  "detail": "Company-reported results. Oracle Investor Relations release (PR Newswire), Austin, 14 Dec 2026, after the US close. Total revenues rose 38% to $22.1 billion; cloud revenues (IaaS + SaaS) rose 80% to $14.3 billion; Cloud Infrastructure (IaaS) rose 146% to $10.0 billion. GAAP EPS was $1.58 and non-GAAP EPS $2.04. The cash-flow table shows Q2 FY27 capital expenditures of $30,825 million (Q1 FY27: $28,499 million; first half $59,324 million) and net cash outlay for capital expenditures of $25,493 million; Q2 free cash flow was negative $24.4 billion. Oracle says early delivery of datacenter capacity brought capex forward, does not expect the timing shift to change full-year spending, and reaffirms FY27 capex guidance of $90 to $95 billion and net cash outlay of about $70 billion; it expects 2H FY27 free cash flow of about negative $5 billion. RPO ended the quarter at $638 billion, up $115 billion year on year; new Cloud Infrastructure contracts totalling $42 billion were signed with Google, Meta and other customers. Oracle also announced completion of its gigawatt-scale AI datacenter campus in Abilene, Texas. Q3 FY27 guidance: total revenue growth of 36% to 40% in USD (38% to 42% constant currency) and non-GAAP EPS of $2.03 to $2.11 in USD; FY27 total revenue still expected above $90 billion. CNBC (14 Dec) notes RPO was down about 4% from $664 billion a quarter earlier and below the StreetAccount consensus of $691.83 billion (analyst consensus, not company guidance); CNBC says the stock rose in extended trading. On the call, per a Benzinga transcript, management said certain contracts were removed from RPO “in accordance with new regulations” and that most of their value was replaced within the quarter; the regulation was not named in the portion read. The 10-Q was not opened.",
  "url": "https://investor.oracle.com/investor-news/news-details/2026/Oracle-announces-Strong-Q2-Results-beating-revenue-guidance-by-nearly-1-billion/",
  "src": "Oracle IR release (PR Newswire), 2026-12-14 (company-reported; 10-Q not opened); CNBC, 2026-12-14 (prior-quarter RPO and consensus); Benzinga call transcript, 2026-12-14 (call remarks)"
 },
{
  "date": "2026-12-14",
  "layer": "semis",
  "headline": "Four senators ask Commerce Secretary Lutnick to revoke or suspend active export licences for Nvidia AI chips and servers bound for China and for intermediaries in Malaysia, Thailand, Vietnam and Singapore, before his 17 Dec testimony (letter; not a policy action)",
  "detail": "A request from legislators, not an enacted rule or a Commerce decision. Letter dated 14 Dec 2026 on the Senate Banking Committee site, signed by Elizabeth Warren (Ranking Member), John Kennedy, Jim Banks and Andy Kim. Ahead of Lutnick’s 17 Dec testimony, it asks Commerce to: immediately revoke or suspend all active export licences under 15 C.F.R. § 750.8 covering NVIDIA AI chips and server systems destined for China and for intermediaries in Malaysia, Thailand, Vietnam and Singapore; add all Megaspeed affiliates and other diversion entities to the Entity List; issue temporary denial orders; confirm that BIS will authorise no additional advanced-AI-chip licences until independent, in-person end-user verification is in place; and determine whether NVIDIA representations to federal officials were materially false or misleading. It asks Lutnick to commit in writing before he appears. The letter cites press reports for its account of delays; those reports were not re-opened. No Commerce response was found.",
  "url": "https://www.banking.senate.gov/wp-content/uploads/2026/12/2026.12.14-Letter-to-Commerce-re-Export-Control-Actions.pdf",
  "src": "Senate Banking Committee letter to Commerce, dated 2026-12-14 (request; not policy)"
 },
{
  "date": "2026-12-14",
  "published_at": "2026-12-15T07:32:06+09:00",
  "layer": "semis",
  "headline": "Financial News: Nvidia closed at $123.60 on 14 Dec, down 3.1%, its lowest close since May 2025; Nasdaq fell 1.18% (market print)",
  "detail": "Closing prices as reported, not a company event. The Financial News (Korea), English edition, input 15 Dec 2026, 07:32:06 (Seoul). It says Nvidia shares fell $3.90, or 3.1%, to close at $123.60 on 14 Dec, the lowest level since May last year, and that market value fell below $3 trillion. It links the move to the senators’ letter on export licences and to views that AI-infrastructure investment may peak; those are the paper’s attributions. Seoul Economic Daily, 15 Dec 2026, 08:40:46, says the Nasdaq composite closed at 23,308.75, down 1.18%, with Nvidia down 3.07%, Intel down 5.11% and Qualcomm down 4.69%, and that analysts tied the declines to Nscale’s halt of the Anthropic-linked campus and a Fed signal of possible further rate rises (analyst attribution). A 24/7 Wall St. card puts a new one-year low at $123.62; the small gap was not reconciled. Prices were not checked against an exchange feed.",
  "url": "https://en.fnnews.com/news/202612150726209170",
  "src": "The Financial News (Korea), 2026-12-15 07:32 KST; Seoul Economic Daily, 2026-12-15 08:40 KST (market print; attributions are the papers’)"
 },
{
  "date": "2026-12-14",
  "layer": "capex",
  "headline": "CoreWeave closes a $4.3 billion investment-grade delayed-draw term loan, priced at SOFR + 300 basis points and maturing in December 2032 (company)",
  "detail": "Company announcement of a closed financing. CoreWeave investor release, 14 Dec 2026 (Business Wire). It says it closed a $4.3 billion investment-grade delayed draw term loan facility (“DDTL 4.5 Facility”) with an implied yield of 7.4%, rated A- by Fitch, Baa1 by Moody’s and A (low) by DBRS. It is backed by a long-term contract with an investment-grade customer (not named), is non-recourse, priced at SOFR + 300 basis points and matures in December 2032. CoreWeave says its weighted average cost of debt was 7.9% at the end of Q3 2026, down from 12.2% at its March 2025 IPO. It calls this its second non-recourse investment-grade facility and its eighth delayed draw term loan facility. No megawatt figure is given.",
  "url": "https://investors.coreweave.com/news/news-details/2026/CoreWeave-Closes-4-3-Billion-Investment-Grade-Financing-Facility-Further-Capitalizing-on-the-Strength-of-its-Contracted-Customer-Demand/default.aspx",
  "src": "CoreWeave investor release, 2026-12-14 (company; facility closed)"
 },
{
  "date": "2026-12-14",
  "published_at": "2026-12-14T22:00:47+00:00",
  "layer": "capex",
  "headline": "Reuters: Nscale explored a reverse merger with Ionic Digital for a listing and cash, but the talks ended without a deal; Nscale says there were no direct discussions (reported, sources)",
  "detail": "A sourced news report, partly disputed by the company. Reuters exclusive, published 14 Dec 2026, 22:00 UTC (15 Dec 06:00 SGT), carried by Euronext and AOL. Citing two people familiar with the matter, it says Nscale explored a merger with data-center partner Ionic Digital to gain a backdoor stock-market listing and fresh cash, and that the talks ended in recent days without a deal. An Nscale spokesperson is quoted: “This was simply an idea brought to us by bankers — no direct discussions were had with Ionic. We did not even sign their NDA.” Ionic did not respond. Reuters says Ionic’s Ward County, Texas, site is partly leased to Nscale for 126 months, with total contracted revenue of $1.95 billion per an Ionic filing, and that Ionic reported $561 million of cash and short-term investments and no debt last week. It repeats that Nscale delayed its IPO, put the West Virginia Monarch project on hold and dropped the $1.65 billion Anyscale deal; those earlier facts are already in this feed or were not re-verified.",
  "url": "https://live.euronext.com/en/financial-news/exclusive-nscale-explored-ionic-digital-merger-recent-days-financial-pressures",
  "src": "Reuters via Euronext, 2026-12-14 22:00 UTC (reported, unnamed sources; Nscale denies direct talks)"
 },
{
  "date": "2026-12-14",
  "layer": "capex",
  "headline": "AWS and Singapore’s EDB sign an MOU for a proposed allocation of 100 MW of additional data-centre capacity to AWS in Singapore (MOU; terms not final)",
  "detail": "A memorandum of understanding, not a final allocation. Amazon press release, Singapore, 14 Dec 2026. AWS and the Singapore Economic Development Board signed an MOU for the proposed allocation of 100 megawatts of additional data-centre capacity to AWS and are working to finalise the terms. The release restates that Amazon invested S$11.5 billion in Singapore cloud infrastructure through 2023 and is investing a further S$12 billion from 2024 to 2028. It gives no site, cost for the new 100 MW, or completion date.",
  "url": "https://press.aboutamazon.com/aws/2026/12/aws-and-edb-sign-memorandum-of-understanding-on-proposed-100mw-of-new-data-centre-capacity-in-singapore",
  "src": "Amazon press release, 2026-12-14 (MOU; allocation terms not final)"
 },
{
  "date": "2026-12-14",
  "published_at": "2026-12-14T11:11:00-05:00",
  "layer": "capex",
  "headline": "Omantel: consortium to develop a 150 MW AI data centre in Salalah with Brookfield’s Radiant, investment expected above $1.5 billion, first 50 MW phase targeted for the first half of 2028 (company plan)",
  "detail": "A company plan, not an operating site. Omantel release, Salalah, 14 Dec 2026, 11:11 ET (GlobeNewswire). Omantel leads a consortium with OQ Alternative Energy (OQAE) and an Omani sovereign fund; Radiant, an AI infrastructure company in Brookfield’s portfolio, is envisaged as a strategic co-investor. The data centre is planned at 150 MW, with a first phase of 50 MW targeted to enter service in the first half of 2028, and total joint investment expected to exceed US$1.5 billion. The computing deployment is planned on NVIDIA Vera Rubin architecture. No customer is named.",
  "url": "https://www.globenewswire.com/news-release/2026/12/14/3421003/0/en/omantel-leads-consortium-for-an-ai-data-centre-development-in-oman.html",
  "src": "Omantel release (GlobeNewswire), 2026-12-14 11:11 ET (company plan; not operating)"
 },
{
  "date": "2026-12-14",
  "published_at": "2026-12-14T22:47:00+05:30",
  "layer": "capex",
  "headline": "L&T: Nvidia invested about ₹219 crore ($24 million) for a 14.04% stake in LTN Compute, L&T’s AI-infrastructure unit (company exchange filing, as reported)",
  "detail": "An equity investment disclosed by L&T. Mint, 14 Dec 2026, 10:47 PM IST, and Reuters (via StreetInsider), 14 Dec, citing L&T’s exchange filing. Nvidia paid ₹218.6 crore for 2,186 shares of LTN Compute at ₹10 lakh each; L&T’s wholly owned Vyoma.AI invested ₹1,238.5 crore at the same price and holds the remaining 85.96%. Reuters converts the Nvidia amount to about $24 million and says LTN Compute develops data centres, high-performance computing facilities and cloud capacity in India, and won an order worth ₹25–50 billion for Nvidia GPU deployment in November. The filing itself was not opened. No megawatt figure is given.",
  "url": "https://www.livemint.com/companies/news/nvidia-buys-stake-l-t-group-ai-data-centre-firm-ltn-compute-vyoma-ai-savills-11797262993072.html",
  "src": "Mint, 2026-12-14 10:47 PM IST; Reuters via StreetInsider, 2026-12-14 (L&T filing as reported; filing not opened)"
 },
{
  "date": "2026-12-14",
  "layer": "capex",
  "headline": "Eastland County, Texas, commissioners approve a 10-year tax abatement for OpenAI’s proposed Project Primrose, at least $4 billion per data-center phase; OpenAI says it has not signed an agreement (county vote; project still a proposal)",
  "detail": "A county approval of a tax agreement, not a signed project or construction start. Hoodline, 14 Dec 2026, citing Eastland County records, says the commissioners’ court approved the abatement agreement with East Prairie Ridge Holdings I, LLC on 14 Dec, covering at least two data centers and a minimum combined investment of $8 billion on a roughly 3,500-acre ranch, and quotes OpenAI’s project page that Project Primrose “is still a proposal, and we don’t have a signed agreement.” Semafor, 14 Dec 2026, 7:40 a.m. EST, says the draft provides 10-year property-tax waivers in exchange for $6 million a year per facility, each at least a $4 billion investment, that construction could start by next summer, and that OpenAI said it is too early to say who will power the site. KTXS, 14 Dec, reports residents packed the meeting. The county minutes were not opened.",
  "url": "https://hoodline.com/2026/12/eastland-county-oks-tax-break-for-openai-s-8b-ranch-data-center-plan/",
  "src": "Hoodline, 2026-12-14, citing county records; Semafor, 2026-12-14 7:40 a.m. EST; KTXS, 2026-12-14 (county vote reported; OpenAI says unsigned)"
 },
{
  "date": "2026-12-14",
  "published_at": "2026-12-14T17:50:27+09:00",
  "layer": "memory",
  "headline": "Samsung HBM4E, via Seoul Economic Daily: Samsung has loaded about 100 wafers to produce HBM4E core dies and targets HBM4E mass production in March 2027, about three months earlier than planned (reported; industry sources)",
  "detail": "A newspaper report citing industry sources, not a Samsung announcement. Seoul Economic Daily, 14 Dec 2026, 17:50:27 (Seoul). It says Samsung has entered full-scale mass-production preparations by loading about 100 wafers for HBM4E core dies, targeting Nvidia’s Vera Rubin Ultra, and plans to start HBM4E mass production in March next year. The paper estimates (its own arithmetic) that at 80% yield this is enough for more than 3,000 12-layer HBM4E units. It cites an industry expectation that Samsung’s HBM DRAM capacity rises from 200,000 wafers a month in Q4 2026 to about 300,000 in 2028, and a Goldman Sachs forecast (November) of Samsung’s HBM share rising from 33% this year to 43% next year; both are estimates or forecasts. Samsung is not quoted.",
  "url": "https://en.sedaily.com/business/2026/12/14/samsung-pulls-hbm4e-launch-forward-by-three-months-to",
  "src": "Seoul Economic Daily, 2026-12-14 17:50 KST (reported; industry sources; Samsung not quoted)"
 },
{
  "date": "2026-12-14",
  "layer": "semis",
  "headline": "Yicai: Huawei rotating chairman Xu Zhijun says Ascend AI chip shipments exceeded one million units in 2026 and forecasts a ten-fold rise over five years (executive remarks, as reported)",
  "detail": "Executive remarks as reported, not audited figures. Yicai Global, 14 Dec 2026, says Xu spoke at Huawei’s 2026 Global Core Supplier Partner Conference, in a speech later published on Huawei’s internal Xinsheng Community platform. It says Ascend shipments exceeded one million units this year, that Xu forecast a ten-fold increase in the next five years (forecast), and that Ascend will evolve about one generation a year with computing power doubling each generation. Xu projected operating revenue likely above CNY1 trillion this year (forecast) and named supply of materials and advanced manufacturing as a key constraint. Caixin Global, 14 Dec 2026, 6:21 p.m. GMT+8, carries the revenue expectation. The speech text itself was not opened.",
  "url": "https://www.yicaiglobal.com/news/huawei-expects-ascend-ai-chip-shipments-to-surge-10-fold-in-next-five-years-rotating-chair-says",
  "src": "Yicai Global, 2026-12-14; Caixin Global, 2026-12-14 6:21 p.m. GMT+8 (executive remarks as reported; speech not opened)"
 },
{
  "date": "2026-12-13",
  "published_at": "2026-12-13T15:38:00+09:00",
  "layer": "capex",
  "headline": "Hankyung: Microsoft’s planned 125 MW third Busan AI data center has not cleared Korea’s grid impact assessment, and moving the investment to Japan is under review (reported; no company statement)",
  "detail": "A newspaper report citing industry and government sources, not a Microsoft decision and not a cancellation. Korea Economic Daily (Hankyung), Kim Ri-an, exclusive, 13 Dec 2026, 15:38, revised 15:48 (Seoul). It says Microsoft’s 125 MW-class third AI data center in Busan’s Gangseo district has not passed the power-system impact assessment and is effectively stalled, citing grid saturation. It says Microsoft operates phases 1 and 2 there, about 85 MW combined, and had reportedly planned to grow the area to a cluster of up to 400 MW. It says Microsoft is reportedly reviewing holding back the Busan expansion and shifting the investment to Japan or other neighbouring countries. The paper’s industry estimate is that a 100 MW-plus AI data center needs more than 1 trillion won for base infrastructure alone. KED Global, 13 Dec 2026, 20:35, carries the same account in English. Neither article quotes Microsoft. No megawatt is described as cancelled.",
  "url": "https://www.hankyung.com/article/202612136369i",
  "src": "Hankyung, 2026-12-13 15:38 KST (revised 15:48); KED Global, 2026-12-13 20:35. Reported; Microsoft not quoted. Not a cancellation."
 },
{
  "date": "2026-12-13",
  "published_at": "2026-12-13T06:30:00+00:00",
  "layer": "power",
  "headline": "Telegraph: Stack Infrastructure plans “several billions” for a UK data centre north-west of London, and told Ofgem the Letchmore Heath grid upgrade it depends on has slipped 18 months to January 2031 (reported; site not named)",
  "detail": "A plan described in a letter to the regulator, as reported, not an approved project. The Telegraph, 13 Dec 2026, 6:30 a.m. GMT. It says Stack Infrastructure, which works on OpenAI’s Stargate project, is seeking a grid connection as part of a £1bn National Grid upgrade near Watford. It quotes Stack’s September letter to Ofgem: the development has “already secured several million in committed funding, with further investment of several billion planned.” The paper says the letter states that Stack’s site and five other major sites rely on a network upgrade at Letchmore Heath that has been pushed back 18 months to January 2031, and quotes Stack: “Any further delay creates significant uncertainty for the project and could ultimately jeopardise its future viability.” Stack refused to comment on the exact location. The letter was not opened. No megawatt figure is given.",
  "url": "https://www.telegraph.co.uk/business/2026/12/13/openai-partner-aims-to-buck-data-centre-slump-with-first-uk/",
  "src": "The Telegraph, 2026-12-13 6:30 a.m. GMT (reported; Ofgem letter not opened)"
 },
{
  "date": "2026-12-13",
  "published_at": "2026-12-13T14:25:00+09:00",
  "layer": "memory",
  "headline": "Counterpoint, via Yonhap: Samsung’s third-quarter HBM revenue share rose to 35%, SK hynix fell to 44%, Micron held 21% (research data, not company-reported)",
  "detail": "Market-tracker estimates, not company disclosures. Yonhap, Kang Yoon-seung, 13 Dec 2026, 14:25 (Seoul). Citing Counterpoint Research, it says Samsung Electronics’ share of the global HBM market by revenue rose to 35 percent in July–September, up 12 percentage points from a year earlier, while SK hynix’s share fell from 56 percent to 44 percent, narrowing the gap from 33 points to 9. Micron’s share is put at 21 percent, unchanged. A Counterpoint researcher, Choi Jeong-ku, is quoted: “With all three players beginning to generate HBM4-related revenue, Samsung Electronics’ market share is expected to continue to grow.” That last line is a forecast. KED Global, 13 Dec 2026, 2:06 PM, carries the same 9-point gap. The Counterpoint report itself was not opened. No company confirmed the shares.",
  "url": "https://en.yna.co.kr/view/AEN20261213001500320",
  "src": "Yonhap, 2026-12-13 14:25 KST, citing Counterpoint Research (research estimate; report not opened); KED Global, 2026-12-13 2:06 PM"
 },
{
  "date": "2026-12-12",
  "published_clock": "2026-12-12T18:29:00",
  "layer": "capex",
  "headline": "Oman Observer: Humagrid says it signed an agreement for three AI data centres in Oman, each starting at 300 MW, and that financing is in place (company CEO post as reported; partners, sites and cost not disclosed)",
  "detail": "A signing announced in a post, as reported, not capacity under construction on a named site. Oman Observer, Conrad M Prabhu, published 12 Dec 2026, 6:29 PM, zone not printed. It says Sweden-based Humagrid AI Infrastructure Company announced an agreement to establish three large-scale AI data centres in Oman, each with an initial capacity of 300 MW, 900 MW combined. Founder, CEO and chairman Mattias Kaneteg is quoted: “Each facility starts at 300 MW and is built to scale from there. The financing is in place and the work starts now.” The article does not name the counterparties, the sites, the amount of financing or an operating date. The 900 MW is planned initial capacity. The original post was not opened. No megawatt is described as energized.",
  "url": "https://www.omanobserver.om/article/1201030/business/swedish-firm-inks-pact-for-three-ai-data-centres-in-oman",
  "src": "Oman Observer, 2026-12-12 6:29 PM (zone not printed). CEO post as reported; counterparties, sites and amount not disclosed."
 },
{
  "date": "2026-12-11",
  "layer": "power",
  "headline": "PUCT approves the Comanche Peak–Amazon net metering arrangement for an approximately 1,200 MW data-center load beside the nuclear plant, with a 30-minute curtailment condition (final order; load not yet energized)",
  "detail": "A regulatory approval, not an operating load. Public Utility Commission of Texas order in Docket No. 59399, filed 11 Dec 2026, 11:56 a.m.: the Commission approves the net metering arrangement between Comanche Peak Power Company LLC (Vistra) and Amazon Data Services, subject to conditions. The order describes an approximately 1,200 MW Amazon load co-located with the roughly 2,400 MW Comanche Peak plant in Somervell County, netted against plant output, with Amazon-owned backup generation and no retail grid service. Under the amended Condition 1, within 30 minutes of an ERCOT instruction during an actual or anticipated transmission emergency or Energy Emergency Alert, the Amazon load must fully curtail and the plant must make its available capacity available to ERCOT. The order says the load is not projected to reach its full 1,200 MW until fall 2031, and requires a joint application on whether to keep the conditions 36 to 60 months after the order. DCD, 14 Dec, adds that delivery is expected to start in Q4 2027 and that the campus is an up to $5 billion, 18-building AWS project (DCD’s figures). Added late: missed in the 12–15 Dec refreshes.",
  "url": "https://interchange.puc.texas.gov/Documents/59399_106_1708981.PDF",
  "src": "PUCT order, Docket 59399, filed 2026-12-11 11:56 a.m. CT (official; approved with conditions); DCD, 2026-12-14 (timing and cost, as reported)"
 },
{
  "date": "2026-12-11",
  "published_at": "2026-12-11T07:30:00-05:00",
  "layer": "capex",
  "headline": "Soluna and Applied Digital close their Dorothy 3 joint venture; ChronoScale signs a 10-year lease for 52+ MW of planned critical IT near Silverton, Texas, about $1.053 billion in base rent (company; not operating)",
  "detail": "A signed lease for a facility under construction, not an operating site. Soluna Holdings release, 11 Dec 2026, 07:30 ET (PR Newswire). The venture is owned 51% by Applied Digital and 49% by Soluna. A venture subsidiary signed a 10-year triple-net lease with a subsidiary of ChronoScale (majority-owned by Applied) for the planned 52+ MW critical IT data center near Silverton in Briscoe County, with total base rent of about $1.053 billion over the initial term; it replaces an October letter of intent. ChronoScale is expected to use the facility to serve a U.S. hyperscaler (not named) running NVIDIA systems. Soluna says crews broke ground in October and the first building’s shell is nearly complete, and that the site is powered in part by its 150 MW Briscoe Wind Farm. Added late: missed in the 12–14 Dec refreshes.",
  "url": "https://www.prnewswire.com/news-releases/soluna-and-applied-digital-close-dorothy-3-joint-venture-chronoscale-signs-1-billion-lease-for-52-mw-ai-data-center-302964303.html",
  "src": "Soluna Holdings release (PR Newswire), 2026-12-11 07:30 ET (company; lease signed; facility under construction)"
 },
{
  "date": "2026-12-11",
  "published_at": "2026-12-11T20:00:00-05:00",
  "layer": "capex",
  "headline": "Nasdaq: CoreWeave will be removed from the Nasdaq-100 before the open on 21 Dec; Anthropic joins under Fast Entry (official index decision)",
  "detail": "An index decision, not a statement about CoreWeave’s operations. Nasdaq press release, 11 Dec 2026, 8:00 p.m. EST (GlobeNewswire). It announces the results of the annual reconstitution, effective prior to market open on Monday 21 Dec 2026. Added: Anthropic, PBC (ANT), General Motors, Hilton Worldwide, Kimberly-Clark and Medline. Removed: Alnylam Pharmaceuticals, CoreWeave (CRWV), DexCom, Microchip Technology and Old Dominion Freight Line. It says Anthropic’s inclusion, announced on 3 Dec, is implemented under the Fast Entry provisions of the methodology. This resolves the reported-risk Coming up row from the 12 Dec refresh; the effective date is now in Coming up. The release gives no reason for any single removal.",
  "url": "https://www.nasdaq.com/press-release/nasdaq-announces-annual-reconstitution-nasdaq-100-indexr-2026-12-12",
  "src": "Nasdaq press release, 2026-12-11 8:00 p.m. EST (official; effective before the open 2026-12-21)"
 },
{
  "date": "2026-12-11",
  "layer": "capex",
  "headline": "SoftBank says it has wholly divested SkyVault; the WSJ reports OpenAI withdrew from its Lordstown Stargate agreement (company statement plus reported withdrawal)",
  "detail": "Two different kinds of fact. The divestiture is SoftBank’s own statement as quoted; the OpenAI withdrawal is a newspaper report. Reuters, 11 Dec 2026, says the Wall Street Journal reported on Friday, citing people familiar, that SoftBank bought and then quickly sold SkyVault after becoming concerned about potential connections to former Megaspeed executive Alice Huang; Reuters could not immediately verify it. JBizNews, 12 Dec 2026, 4:13 a.m. EST, quotes a SoftBank spokesperson: “SoftBank Group was an investor in SkyVault for a few months and has since wholly divested its stake,” and “we are not pursuing data-center projects with the company.” It says SkyVault is now owned by its co-founders and that terms were not disclosed. Baxtel, 13 Dec 2026, says the WSJ reported on 12 Dec that OpenAI has withdrawn from its Stargate agreement at the Lordstown site, partly over concerns about the maturity of SkyVault’s technology, and that the only data center on the site is a 42 MW proof-of-concept building whose zoning permit is disputed and which sits under the village’s moratorium. The WSJ article was not opened and OpenAI is not quoted. The 42 MW is a planned pilot, not energized capacity.",
  "url": "https://jbiznews.com/softbank-says-it-sold-its-entire-stake-in-data-center-startup-skyvault/",
  "src": "Reuters (via Investing.com), 2026-12-11, citing WSJ (unverified by Reuters); JBizNews, 2026-12-12 4:13 a.m. EST (SoftBank spokesperson quoted); Baxtel, 2026-12-13, citing WSJ (OpenAI withdrawal reported; WSJ not opened)"
 },
{
  "date": "2026-12-11",
  "layer": "capex",
  "headline": "Sea: a 40 MW AI data center on Jurong Island, more than S$1.2 billion over 10 years, ground-breaking in early 2027 and operations by 2029 (company plan; approval granted)",
  "detail": "A company plan with government approval, not operating capacity. Sea Limited release, carried on the Singapore EDB site dated 11 Dec 2026. Sea announced plans for a new 40 MW AI data center in the upcoming Jurong Island Data Center Park, a commitment of more than S$1.2 billion over the next 10 years, and its first self-designed data center. It plans to break ground in early 2027, with operations commencing by 2029, and says the facility will use a liquid-cooling architecture. The release says the 20-hectare park, developed by JTC and Singapore’s infrastructure agencies, is designed to support up to 700 MW. That 700 MW is park design capacity, not Sea’s. EDB’s page headline says Sea was granted approval. CNA reports the memorandum of intent with EDB was signed on 10 Dec; that date is CNA’s. No megawatt is energized.",
  "url": "https://www.edb.gov.sg/en/news-and-insights/sea-granted-approval-to-develop-40mw-ai-data-center-in-singapore",
  "src": "Sea Limited release on Singapore EDB site, 2026-12-11 (company plan; operations targeted by 2029)"
 },
{
  "date": "2026-12-11",
  "layer": "power",
  "headline": "NSW Government: finalised regulations make data centres secure new renewable supply and storage, cut demand in grid stress events, and pay their network connection costs (finalised regulation; technical consultation next)",
  "detail": "A state government’s finalised regulations, as it describes them; the release does not print a commencement date. NSW Climate and Energy Action, 11 Dec 2026. It says that following public consultation the Government has finalised regulations making the energy requirements mandatory. The regulations will make it mandatory for data centres to execute supply agreements with new renewable energy supply and storage capacity to meet their electricity demand, require them to reduce demand during grid stress events, ensure they pay the network infrastructure costs needed to connect and support them, ensure the largest contribute to new electricity infrastructure under the NSW Roadmap, and improve network planning to prioritise connection-ready projects. It says a new round of consultation on the technical detail opens next week. No megawatt threshold is printed in the release.",
  "url": "https://www.energy.nsw.gov.au/news/data-centres-bring-new-power-and-pay-their-own-way-under-nsw-reforms",
  "src": "NSW Government (Climate and Energy Action), 2026-12-11 (finalised regulations per the release; commencement date not printed; technical consultation to follow)"
 },
{
  "date": "2026-12-11",
  "published_at": "2026-12-11T06:56:00-05:00",
  "layer": "capex",
  "headline": "CNBC: Nscale says a report that it is selling Monarch is false; the Nov. 12 filing is put at $105.8 billion of contracts, $6.4 billion of them active (reported)",
  "detail": "New facts beyond the 10 Dec pause item, which is not restated as a cancellation. CNBC, Kai Nicol-Schwarz, published Fri 11 Dec 2026, 6:56 a.m. EST, updated 7:42 a.m. EST. CNBC says Nscale’s Nov. 12 IPO filing put the total value of its long-term customer contracts at $105.8 billion, including deals with Anthropic and Microsoft, and classified $6.4 billion of that as active. The filing was not reopened. CNBC says the company has pushed its IPO back to 2027. It says the Financial Times reported on Thursday that the board is set to hold talks on financing options, including bridge financing and a new credit backstop with Nvidia, and that one person the FT cited said a sale of Monarch was a last resort while the company was not immediately looking to sell. That is CNBC’s account of the FT. Nscale said the suggestion that it was selling the site is “false,” and a spokesperson is quoted: “Nscale is not selling the site—while we have initiated a temporary pause of construction as we finalize full project financing, we remain fully dedicated to our U.S. infrastructure strategy and the continued development of our portfolio.” A person familiar with the matter told CNBC the company has slowed hiring except in AI infrastructure and data-center construction roles, and is discussing financing with several parties, including Nvidia. Nvidia did not immediately respond, CNBC says. CNBC says Nscale canceled a $1.65 billion deal to acquire Anyscale. Justin Osofsky, chief operating officer, is quoted: “We’ve put more discipline in place on spending — that’s exactly what a company at our scale should be doing,” and “Every dollar needs to earn its place.” CNBC calls Monarch a massive 8 gigawatt project and says Anthropic agreed to lease capacity in a deal worth up to $44.6 billion. Those two figures are CNBC’s. The 8 gigawatt plan figure is already treated, in the 10 Dec item, as a filing’s plan and not operating capacity. No megawatt is described as energized, and the site is not described as sold.",
  "url": "https://www.cnbc.com/2026/12/11/the-tech-download-nscale-financing.html",
  "src": "CNBC, published 2026-12-11 6:56 a.m. EST, updated 7:42 a.m. EST (reported; the Nov. 12 filing and the FT were not opened). The 10 Dec pause item is separate. Not a sale."
 },
{
  "date": "2026-12-11",
  "layer": "semis",
  "headline": "BIS: unpublished interim final rule would require worldwide licences for backside-power-delivery design software and technology, large helium refrigeration, and cryo-ECAD software (not yet in force)",
  "detail": "An unpublished rule, not a control that is in force. Public-inspection PDF of the Bureau of Industry and Security interim final rule “Implementation of Certain Controls on Critical Quantum and Semiconductor Technologies,” RIN 0694-AK17, docket 260918-0010, regulations.gov ID BIS-2026-0265. The PDF banner says the document is scheduled to be published in the Federal Register on 2026-12-15, at federalregister.gov/d/2026-25447. The DATES line says the rule is effective on the date of publication in the Federal Register, and that date is still the placeholder “[INSERT DATE OF PUBLICATION IN THE FEDERAL REGISTER].” The summary says BIS is implementing a worldwide licensing requirement on large-scale helium refrigeration systems, cryogenic electronic computer design automation (Cryo-ECAD) software, ultra stable resonator cavities, and backside power delivery (BSPD) software and technology, adding four new ECCNs and revising four existing ones. ECCN 3A004, as the PDF states it, is closed-loop helium refrigeration systems designed to provide cooling power greater than or equal to 1,500 W at 4.5 K (−268.65 °C), and specially designed components. The PDF says the 1,500 W and 4.5 K threshold is set because the same machines cool superconducting electromagnets in uses unrelated to quantum. ECCN 3D008 is ECAD software specially designed for the development or production of CMOS integrated circuits designed for cryogenic operation. The PDF says specialized ECAD tools are required to design cryo-CMOS integrated circuits, and that BIS has already implemented controls on cryo-CMOS chips. ECCN 3D007 is ECAD software specially designed for the development of integrated circuits having any backside power delivery structures; its control table says RS applies to the entire entry and is a worldwide control. ECCN 3E005 is technology for the development or production of integrated circuits or devices using backside power delivery structures. The PDF says the 3D007 and 3E005 controls do not affect the scope of controls on integrated circuits that have been produced using the BSPD architecture, and that 3E005 includes process recipes and does not apply to tool qualification or maintenance. The HTML public-inspection page returned a bot check and was not read. Trade pages dated 11 Dec describe this as that day’s public-inspection filing. That posting date is theirs. The 15 Dec date is the PDF’s. The publication date is in Coming up. The rule is not in force.",
  "url": "https://public-inspection.federalregister.gov/2026-25447.pdf",
  "src": "Unpublished Federal Register public-inspection PDF (RIN 0694-AK17). Banner: scheduled publication 2026-12-15. Effective on publication. Not yet in force. The HTML page was not read."
 },
{
  "date": "2026-12-11",
  "layer": "capex",
  "headline": "Amazon: investing $3 billion in a seven-building campus in Sidney, Ohio, with at least 75 jobs (company post; no megawatt on the page)",
  "detail": "A company post, not a new permit and not capacity that is operating. Amazon, 11 Dec 2026, no clock: “Amazon is investing $3 billion to build a new data center campus in Sidney, Ohio, creating at least 75 direct jobs and supporting hundreds more in the broader community.” The post says the agreement with the City of Sidney includes $50 million in direct payments, of which the company provided $4 million up front earlier this year, and that it has provided $150,000 in community grants. It says the Shelby County campus will include seven buildings, each with backup generators, and that Amazon has applied for an air-quality permit from the Ohio EPA for those generators. It says the generators run roughly 10 hours per year, mostly for required maintenance testing, and that the company installs Tier 4 emission controls. The post does not print a megawatt, and none is used. It does not use the name Project Galaxy. No megawatt is described as energized.",
  "url": "https://press.aboutamazon.com/aws/2026/12/how-amazon-is-protecting-air-quality-in-shelby-county-ohio",
  "src": "Amazon press post, 2026-12-11 (no clock). Company statement. No megawatt on the page. Not described as operating."
 },
{
  "date": "2026-12-10",
  "layer": "racks",
  "headline": "IDC: worldwide server vendor revenue hit a record $227.6 billion in Q3 2026, up 97.3% year on year; GPU-accelerated servers were $130.4 billion (research data)",
  "detail": "Research-firm tracker data, not company-reported results. IDC Worldwide Quarterly Server Tracker release, Boston, 10 Dec 2026. Q3 2026 vendor revenue was $227.6 billion, up 97.3% from $115.4 billion a year earlier and 36.8% from Q2’s $166.3 billion record. Unit shipments rose 30.7% to 5.52 million and average selling prices rose 51.0%; GPU-server ASPs rose from about $138,800 to about $213,900, and IDC cites DRAM and NAND pricing and component allocation. GPU-accelerated servers were $130.4 billion (+88.6%, 57.3% of revenue), other accelerated $27.3 billion (+134.0%), non-accelerated $69.9 billion (+102.2%). Non-x86 servers reached $110.9 billion, 48.7% of revenue. The United States was $157.6 billion (+109.2%). Dell led with 14.0% share ($31.97 billion, +243.7%), then Supermicro 7.9% (+301.6%), Lenovo 5.1%, HPE 3.3% and IEIT Systems 2.2%; ODM Direct was $119.3 billion (+71.0%), its share down to 52.4% from 60.5%. Added late: missed in the 11–15 Dec refreshes.",
  "url": "https://www.idc.com/resource-center/press-releases/worldwide-server-market-revenue-nearly-doubles-to-a-record-227-6-billion-in-q3-2026-as-ai-infrastructure-investment-accelerates-according-to-idc/",
  "src": "IDC Worldwide Quarterly Server Tracker release, 2026-12-10 (research data; not company-reported)"
 },
{
  "date": "2026-12-10",
  "layer": "power",
  "headline": "Kentucky PSC suspends Kentucky Power’s TeraWulf electric service agreement for the Muskie Data Campus through 13 May 2027 and sets a hearing for 27 April 2027 (regulatory order; not a rejection)",
  "detail": "A suspension for investigation, not a denial. Kentucky Public Service Commission order, Case No. 2026-00323, entered 10 Dec 2026. Kentucky Power filed on 13 Nov 2026 for approval of an amended and restated electric service agreement dated 4 Nov 2026 with DB Long Hunts Data LLC, a wholly owned subsidiary of TeraWulf, for the Muskie Data Campus in Boyd and Greenup counties, and requested an effective date and an order by 13 Dec 2026. The Commission finds further investigation necessary, including the agreement’s effects on existing customers and its relationship to the generation and transmission proposals pending in Case No. 2026-00324, and that the investigation cannot be completed by 13 Dec. It suspends the proposed effective date for five months, through 13 May 2027, sets a procedural schedule and orders a hearing on 27 April 2027 at 9 a.m. Eastern Daylight Time. The order prints no megawatt figure.",
  "url": "https://psc.ky.gov/pscscf/2026%20Cases/2026-00323/20261210_PSC_ORDER.pdf",
  "src": "Kentucky PSC order, Case No. 2026-00323, entered 2026-12-10 (suspension through 2027-05-13; hearing 2027-04-27)"
 },
{
  "date": "2026-12-10",
  "layer": "power",
  "headline": "Reuters on ERCOT’s survey: developers project 184.3 GW of combined peak demand by 2032 and about $4 trillion of planned data-center investment (developer-reported; not ERCOT forecasts)",
  "detail": "Adds two figures to the 10 Dec ERCOT item, which is kept unchanged. Reuters, Liz Hampton and Ashitha Shivaprasad, dateline 10 Dec, as carried by Investing.com published 11 Dec 2026, 9:23 AM, updated 9:24 AM, zone not printed. It says developers projected combined peak demand of 184.3 GW by 2032, about twice ERCOT’s record peak of 91.1 GW, which Reuters says implies total system demand could triple by 2032. It says developers reported plans to invest about $4 trillion in data center projects, with roughly $1.5 trillion linked to Texas companies or residents. These are developer submissions as Reuters reports them; the ERCOT report says developer responses were not independently verified. The 184.3 GW and $4 trillion lines were not re-found in the ERCOT PDF for this refresh. They are not ERCOT load forecasts and not committed capital.",
  "url": "https://www.investing.com/news/commodities-news/texas-power-demand-could-triple-over-next-8-years-on-data-center-boom-grid-operator-says-5082202",
  "src": "Reuters via Investing.com, published 2026-12-11 9:23 AM (zone not printed), dateline 2026-12-10. Developer-reported figures; not verified by ERCOT."
 },
{
  "date": "2026-12-10",
  "published_at": "2026-12-10T02:23:00-05:00",
  "layer": "power",
  "headline": "Bedrock: Thunderbasin I and II in Campbell County, targeting a combined initial 2 GW of on-site gas generation (company plan; rezoning filed)",
  "detail": "A company plan, not an approval and not generation that is operating. Bedrock Infrastructure Group, Newswire, press release 10 Dec 2026, 02:23 EST, dateline Gillette: it has secured site control and submitted industrial rezoning applications to Campbell County for two privately owned properties, Thunderbasin I and Thunderbasin II, with an initial combined footprint of approximately 2,800 acres and opportunities for further land expansion. The projects are “targeting a combined initial power capacity of 2 GW through phased development, anchored by dedicated natural gas-fired generation,” with plans for future expansion to support artificial intelligence, cloud computing and other energy-intensive industries. The campuses are being designed around dedicated on-site generation, minimizing dependence on the existing electrical grid. The release says Bedrock is advancing engineering, permitting and infrastructure development, and is evaluating commercial opportunities with data center developers and end users. It does not name a customer, a capital cost, or a construction date. No megawatt is described as energized. A county hearing date that appeared only in a local news account was not on this release and is not used.",
  "url": "https://www.newswire.com/newsroom/en/oil-gas-and-energy/bedrock-infrastructure-group-advances-two-gigawatt-scale-power-generation-and-data-cen-1551954",
  "src": "Bedrock Infrastructure Group via Newswire, 2026-12-10 02:23 EST. Company plan. Rezoning filed. Not operating."
 },
{
  "date": "2026-12-10",
  "layer": "power",
  "headline": "ERCOT: 429 developer responses analyzed, requesting 177.4 GW; Batch Zero, 234 of 252 cleared and 18 disqualified (developer-submitted; not verified by ERCOT)",
  "detail": "ERCOT’s own reports, not a finding that the load will be built. The news release, 10 Dec 2026, no clock, says ERCOT published the Data Center State and Community Impact Report and the Batch Zero Eligibility Verification Report. The impact-report PDF, also 10 Dec 2026, says 429 of the 433 responses received are analyzed, representing 177.4 GW of requested grid demand, and that “the conclusions in this report are based entirely on responses provided by developers and have not been independently verified by ERCOT.” The release’s phrase is “more than 400” data centers and crypto-mining facilities. The 429 and 177.4 GW figures are the report’s, and they are developer-submitted. The release says 234 facilities, totaling 155,555 MW, of the 252 facilities in the Batch Zero process, with an overall peak demand capacity of 166,798 MW, met the criteria for proceeding under their selected interconnection paths, and that facilities that did not meet the criteria are disqualified. The Batch Zero PDF says that as of 10 Dec 2026, 234 Large Loads are qualified for inclusion and 18 are disqualified. The 18 is in that PDF. The release does not print 18 or 11.2 GW. The difference of the two megawatt totals the release does print, 166,798 minus 155,555, is 11,243 MW. That difference is arithmetic from those two printed totals. It is not a figure the release prints as 11.2 GW. The release says ERCOT will discuss the reports with the PUCT at its 17 Dec open meeting and resume the Batch Zero study in January. No megawatt is described as energized. Batch Zero PDF: https://www.ercot.com/files/docs/2026/12/10/Batch_Zero_Verification_and_Audit_Report_2026-12-10-.pdf Impact report: https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf",
  "url": "https://www.ercot.com/news/release/12102026-ercot-publishes-data",
  "src": "ERCOT release, 2026-12-10 (no clock); impact-report PDF, 2026-12-10 (429 responses, 177.4 GW, developer-submitted, not independently verified); Batch Zero PDF, 2026-12-10 (234 qualified, 18 disqualified). The 11,243 MW figure is the difference of the release’s two printed totals."
 },
{
  "date": "2026-12-10",
  "published_at": "2026-12-10T08:30:00-05:00",
  "layer": "capex",
  "headline": "Dell'Oro: worldwide data-center capex rose 95% year over year in the third quarter of 2026 (research; the 2027 line is a forecast)",
  "detail": "A research firm’s measurement and forecast, not company guidance. Dell'Oro Group, PR Newswire, 10 Dec 2026, 08:30 ET. Worldwide data-center capital expenditures surged 95 percent year over year in the third quarter of 2026. Baron Fung, vice president of research, says spending remains concentrated on NVIDIA Blackwell Ultra, initial Vera Rubin deployments, and custom accelerators, and that agentic AI is driving additional demand for general-purpose compute, storage, and networking. The release says Dell'Oro forecasts worldwide data-center capex to maintain strong growth into 2027. It names three headwinds: power availability and regulatory hurdles, persistent memory and storage supply constraints, and greater scrutiny of investment returns and access to capital. The top four U.S. cloud providers increased data-center capex 85 percent year over year. Dell led server OEM revenue, followed by Supermicro and Lenovo, and Dell’s server average selling prices nearly tripled year over year. The release says AI model builders, “led by SpaceXSI,” are expected to accelerate infrastructure investments. That name is printed as SpaceXSI. It is not expanded here. Worldwide data-center IT load demand is projected to exceed 30 GW in 2026, with power availability increasingly limiting capex growth. That 30 GW figure is the firm’s projection. The underlying quarterly report is paid and was not opened. No company capex guide is restated from this release.",
  "url": "https://www.prnewswire.com/news-releases/data-center-capex-surged-95-percent-in-3q-2026-as-ai-infrastructure-investments-broadened-according-to-delloro-group-302962652.html",
  "src": "Dell'Oro Group via PR Newswire, 2026-12-10 08:30 ET. Research. The 2027 growth line and the 30 GW figure are forecasts. The paid quarterly report was not opened."
 },
{
  "date": "2026-12-10",
  "published_at": "2026-12-10T21:28:00Z",
  "layer": "semis",
  "headline": "The Verge: Huang’s prepared remarks for a closed House Intelligence hearing say Nvidia plans to keep ownership of systems it supplies to regional cloud providers (a plan, not a rule)",
  "detail": "Prepared remarks for a closed hearing, not an enacted export-control rule and not a public transcript. The Verge, Emma Roth, 10 Dec 2026, 9:28 p.m. UTC, prints the prepared remarks and says they were for a closed-door House Intelligence Committee hearing. The Washington Post, Ian Duncan and Cat Zakrzewski, 10 Dec 2026, 2:55 p.m. EST, reports that Huang pitched lawmakers that day on supplying complete computers for artificial-intelligence data centers overseas rather than selling chips. The portion of the Post that loaded stops there. The remarks, as The Verge prints them, say: “That is why we are making a significant change in how we do business, to stop diversion and better protect our national security.” For regional cloud providers, Nvidia plans an end-to-end model under which it “will supply complete, integrated computer systems and retain ownership of them for their entire useful life.” The framework in the remarks includes periodic physical inspections, Nvidia Fleet Intelligence to verify GPU identity and location, end-user disclosure, and any required Commerce Department licenses. The remarks say Vera Rubin “is already in volume production” and that, “Starting immediately, and in coordination with the U.S. government, we plan to offer Vera Rubin to regional cloud providers only under this framework.” That is a company plan stated to the committee. It is not a Commerce rule opened here. The 10 Dec Form 10-Q, filed the day before, said Huang “will be providing” that testimony. It did not contain these remarks. No committee transcript was posted on the pages opened here. The Register, Simon Sharwood, published Fri 11 Dec 2026, 03:57 UTC, is an account of the same prepared remarks, not a new Nvidia release and not a Commerce rule. It quotes the plan to “supply complete, integrated computer systems and retain ownership of them for their entire useful life, giving us visibility into where every system is and who is using it,” and the sentence “A cloud provider cannot resell systems it does not own.” It says customers would have to disclose end users and secure permits from Washington “before Nvidia will rent them any hardware.” “Rent” is The Register’s verb. The remarks, as The Verge prints them, say Nvidia will supply the systems and retain ownership. They do not print a lease rate, a price, or a definition of “regional cloud provider.” The Register’s guess that the term means buyers in five named countries is the article’s, and it is not used. A search of Nvidia’s newsroom did not find a separate company post of this plan. The Register: https://www.theregister.com/systems/2026/12/11/nvidia-wont-sell-gpus-to-regional-cloud-providers-will-ship-entire-systems-it-owns-instead/5315995 The Verge: https://www.theverge.com/tech/1054033/jensen-huang-nvidia-house-intelligence-hearing",
  "url": "https://www.washingtonpost.com/technology/2026/12/10/lawmakers-probe-chinese-spying-secret-hearing-with-nvidia-ceo/",
  "src": "The Washington Post, 2026-12-10 2:55 p.m. EST (lede; body after that did not load). The Verge, 2026-12-10 9:28 p.m. UTC (prepared remarks). A plan, not an enacted rule. No transcript was opened. The Register, 2026-12-11 03:57 UTC, is the same remarks. No separate Nvidia newsroom post was found."
 },
{
  "date": "2026-12-10",
  "published_at": "2026-12-10T19:51:00Z",
  "layer": "power",
  "headline": "Bloomberg: Rowan is pausing work on the 400 MW Project Stampede data center in Temple until a Texas grid complaint is reviewed (reported; an earlier account said 300 MW)",
  "detail": "Reported from a chief executive’s email, not a company release and not a finding that the campus is cancelled. Bloomberg Law, Naureen S. Malik, the corrected page dated 10 Dec 2026, 7:51 p.m. UTC. The headline reads “CORRECT: Rowan Pauses 400MW Texas Data Center Amid Grid Audit.” The body that loaded says Rowan is pausing work on a 400-megawatt data center project in Temple, Texas, amid a state power audit that will cause delays in connecting to the local grid, according to CEO Charley Daitch in an email. The company had begun construction on Project Stampede based on guidance from ERCOT “and has made substantial investments into the project,” Daitch is quoted as saying. The project will be paused until the Public Utility Commission of Texas reviews a complaint the company has filed. The same URL still contains “300-mw” in the path. StreetInsider, 10 Dec 2026, 12:55 p.m. EST, citing Bloomberg earlier that day, said 300 megawatts. This item uses the corrected 400-megawatt figure. A dollar figure and a separate “Project Temple” that appeared only in the StreetInsider copy were not in the corrected Bloomberg text that loaded, and they are not used. The October PUC complaint, control number 60396, was opened. It is the company’s complaint about ERCOT’s study treatment of Project Stampede. It is not the December pause. No megawatt is described as energized. StreetInsider: https://www.streetinsider.com/Corporate+News/Rowan+Digital+pauses+Texas+data+center+project+amid+power+audit/27461879.html",
  "url": "https://news.bloomberglaw.com/artificial-intelligence/rowan-pauses-300-mw-texas-data-center-project-amid-grid-audit",
  "src": "Bloomberg Law, corrected page 2026-12-10 7:51 p.m. UTC (reported CEO email; 400 MW). StreetInsider, 2026-12-10 12:55 p.m. EST, carried an earlier 300 MW account. Not a cancellation."
 },
{
  "date": "2026-12-10",
  "published_at": "2026-12-10T06:58:00-08:00",
  "layer": "capex",
  "headline": "Nscale: a managed ramp-down at the Monarch campus in Mason County, with work expected to pause while financing is unfinished (company statement; not a cancellation)",
  "detail": "A company statement, not a cancelled campus and not a finding that an offtake was ended. TechCrunch, Tim De Chant, 10 Dec 2026, 6:58 a.m. PST, quotes the project Facebook page: “We are beginning a managed ramp-down of work at the Monarch Compute Campus, with work expected to temporarily pause as we address project financing.” West Virginia Public Broadcasting, Chris Schulz, published 10 Dec 2026, 3:13 p.m., says Nscale announced Wednesday that work will pause on the approximately 2,250-acre site until financing can be secured. It quotes a spokesperson that construction “will resume and accelerate after the project financing is closed, which is expected to be in the first quarter of 2027,” and that “full financing for Monarch is not yet secured, and current market conditions are causing it to take more time.” The statement, as that page prints it, says work will pause in stages, there will not be an immediate sitewide stop, a holiday shutdown had already been planned, and critical crews remain active for safety and compliance. WV MetroNews, Jeff Jenkins, 9 Dec 2026, 5:00 p.m., zone not printed, carried the same statement that evening. TechCrunch’s headline says the data center is “on hold,” and its first sentence says Nscale is “putting its 8-gigawatt data center in West Virginia on ice.” That 8-gigawatt sentence is TechCrunch’s. West Virginia Public Broadcasting, describing a 12 Nov 2026 SEC filing that was not opened here, says the filing plans “an initial 2 GWs of gross power capacity (1.37 GWs of IT load power capacity) expected to be online by the first half of 2028, with expansion to approximately 8 GWs of gross capacity planned for 2031.” Those are the filing’s plan figures as the broadcaster states them, not a description of capacity that is operating and not a statement that an 8 GW campus has been cancelled. The same page says it was reported in August that Anthropic agreed to spend $45 billion over six years for computing capacity at the campus. TechCrunch says Anthropic “has said it would spend up to $45 billion.” Neither page says that agreement has been cancelled. The prospectus language the broadcaster quotes, that binding financing commitments were not in hand as of 12 Nov, is that filing’s risk language. It is not a new Anthropic notice. No election result is used. WV Public: https://wvpublic.org/story/energy-environment/construction-of-mason-county-data-center-paused/ MetroNews: https://wvmetronews.com/2026/12/09/nscale-temporarily-pausing-construction-at-sprawling-monarch-compute-campus-as-company-seeks-to-finalize-financing-for-data-centers/",
  "url": "https://techcrunch.com/2026/12/10/nscales-anthropic-data-center-on-hold-as-nvidias-austerity-bites/",
  "src": "Nscale statement, as carried by TechCrunch 2026-12-10 6:58 a.m. PST and West Virginia Public Broadcasting 2026-12-10 3:13 p.m.; WV MetroNews 2026-12-09 5:00 p.m. (zone not printed). Temporary pause while financing is unfinished. The 12 Nov filing was not opened. Not a cancellation."
 },
{
  "date": "2026-12-10",
  "layer": "semis",
  "headline": "CNBC: Nvidia closed at $125.57, four cents above the price just before Huang’s return, after a slide of more than 5% (market print)",
  "detail": "A market print, not a new filing. CNBC, Kif Leswing and Ari Levy, published 10 Dec 2026, 1:45 p.m. EST. The page says it was updated, and the update clock is relative (“3 Hours Ago”), so it is not used as a publication time. CNBC says the shares slid more than 5% on Thursday afternoon to a low of $124.50, and closed at $125.57, four cents above where they were trading right before the board brought Jensen Huang back on 23 Nov. It says the shares are down about 45% in the fourth quarter and that Nvidia has lost over $2.7 trillion in value since a record in early October. The Motley Fool, Will Healy, 10 Dec 2026, 4:55 p.m. EST, prints the same close, $125.57, down $7.25, or 5.46%, as of 4:00 p.m. ET, with a day’s range of $125.08 to $132.89. That range does not include CNBC’s $124.50 low, so $124.50 is kept as CNBC’s figure and is not treated as the Fool’s low. The close the two pages share is $125.57. The Fool page was read from the search extract, not opened in full. No after-hours price is used.",
  "url": "https://www.cnbc.com/2026/12/10/nvidia-stock-sinks-below-where-it-stood-before-huangs-surprise-comeback.html",
  "src": "CNBC, published 2026-12-10 1:45 p.m. EST, later updated (update clock relative, not used). The Motley Fool, 2026-12-10 4:55 p.m. EST, prints the same $125.57 close; its day’s range was not reconciled with CNBC’s $124.50 low. Market print."
 },
{
  "date": "2026-12-10",
  "layer": "capex",
  "headline": "CoreWeave: intent to operate a 192.5 MW campus on the former Florida Steel site in Indiantown, known in filings as Project Growler (company plan; not approved)",
  "detail": "A company plan, not an approval and not capacity that is operating. CoreWeave, published 10 Dec 2026, dateline Livingston, N.J., no clock: it announced its intent to establish an artificial-intelligence data-center campus in Indiantown, Florida, designed to deliver 192.5 megawatts of compute capacity, on the former Florida Steel mill property. Fontainebleau Digital and Warfield 18 LLC, the property owner, would be development partners on the 146-acre project. CoreWeave would be the future operator. The release says the proposal is known in Indiantown filings as Project Growler and “remains subject to required approvals, utility reviews and agreements.” The property is part of a federally designated Superfund site. The company says the EPA has designated it “Ready for Anticipated Use,” subject to environmental controls, while groundwater remediation and monitoring continue. Redevelopment would follow soil, stormwater and dewatering plans required by the EPA and the Florida Department of Environmental Protection. The release says the campus is expected to support about 1,200 building-trades workers at peak construction, and could support hundreds of longer-term roles, with the number and timing dependent on the final design. Florida Power & Light would serve the campus, subject to utility reviews and agreements. No construction date and no capital cost are in the release. No election result is used, and the plan is not treated as delayed or cancelled because of one. No megawatt is described as energized.",
  "url": "https://www.coreweave.com/news/coreweave-joins-fontainebleau-digital-and-warfield-18-on-planned-development-in-indiantown-florida",
  "src": "CoreWeave, published 2026-12-10 (no clock). Company plan. Subject to approvals. Not operating."
 },
{
  "date": "2026-12-10",
  "layer": "net",
  "headline": "Ciena: fiscal Q4 revenue $1,797.6 million, up 33%; fiscal 2026 revenue $6,466.5 million; FY27 revenue guide $8.60 billion plus or minus $200 million; buyback up to $5 billion (company)",
  "detail": "Reported results, then the company’s outlook. Ciena’s release dated 10 Dec 2026 does not print a clock. The summary says fiscal fourth-quarter revenue was $1.80 billion, up 33% year over year, and fiscal 2026 revenue was $6.47 billion, up 36% year over year. The GAAP table, in millions, prints fourth-quarter revenue of $1,797.6 against $1,352.0 a year earlier, a change of 33.0%, and full-year revenue of $6,466.5 against $4,769.5, a change of 35.6%. The outlook is revenue of $8.60 billion plus or minus $200 million for fiscal 2027, which the summary calls a 33% increase at the midpoint, and $1.85 billion plus or minus $50 million for the first quarter of fiscal 2027. The board authorized a new program to repurchase up to $5.0 billion of common stock. The program may be modified, suspended or discontinued at any time. It is an authorization, not stock that this release says has been bought under it. A note says fourth-quarter and full-year gross margins were reduced by about 3.4 points and 1 point, primarily because of a larger than anticipated non-cash excess and obsolete inventory charge, mainly in Routing and Switching and the legacy 6500 portfolios. The narrative does not print a dollar amount for that charge. A figure of $128 million was not in the release and is not used. The cash-flow statement, in thousands, for the year ended 31 Oct 2026, prints a provision for inventory excess and obsolescence of 187,252. That is $187.252 million for the year. The line is not labeled as the quarter’s charge. The results are no longer in Coming up.",
  "url": "https://investor.ciena.com/news/news-details/2026/Ciena-Reports-Fiscal-Fourth-Quarter-2026-and-Year-End-Financial-Results/default.aspx",
  "src": "Ciena IR release, 10 Dec 2026 (no clock). Results and company guidance. The $128 million figure was not in the release."
 },
{
  "date": "2026-12-10",
  "layer": "semis",
  "headline": "TSMC: November 2026 revenue about NT$561.91 billion, down 4.3% from October and up 63.5% from a year earlier (company)",
  "detail": "Company monthly revenue, not a quarterly earnings release and not a capex guide. TSMC, Hsinchu, 10 Dec 2026, release issued 2026/12/10, no clock on the page: consolidated net revenue for November 2026 was approximately NT$561.91 billion, a decrease of 4.3 percent from October 2026 and an increase of 63.5 percent from November 2025. Revenue for January through November 2026 totaled NT$5,047.52 billion, an increase of 45.3 percent from the same period in 2025. The investor-relations calendar had listed the release for 10 Dec at 13:30 Taipei. That clock is the calendar’s. It is not printed on this release, so it is not used as a publication time. The monthly figure is no longer in Coming up.",
  "url": "https://pr.tsmc.com/english/news/3361",
  "src": "TSMC, issued 2026/12/10 (no clock on the release). Company monthly revenue."
 },
{
  "date": "2026-12-10",
  "layer": "capex",
  "headline": "MyRGV: Starbase commissioners approved a SpaceX city tax abatement 2-0, with at least $5 billion of investment and $556 million of payments through 2051 (reported vote)",
  "detail": "A city-commission vote as reported, not a Cameron County abatement and not a plant that is operating. MyRGV, Nadia Tamez-Robledo, 10 Dec 2026, no clock. City commissioners on Wednesday approved two deals that grant SpaceX a 10-year tax abatement on a data center. Mayor Bobby Peden and Commissioner Haley Ruvalcaba approved the measures in 2-0 votes. The paper says SpaceX will invest at least $5 billion and create 100 full-time jobs in the city by 2030, and will pay the city $556 million in 26 payments through 2051. It says SpaceX will give the city $15 million on signing, that payments will increase by 3% each year, and that the final payment will be $29.6 million in 2051. Commissioners also passed a resolution of their intention to eliminate municipal taxes next year. The paper says tax rates of other government entities, including the county, will not be affected. It says Cameron County commissioners last month voted 3-2 against scheduling a public hearing on a county abatement for the 444-acre property. That county vote is background. It is not this city vote. The paper says SpaceX has said the project will involve $24 billion in initial investments. That $24 billion is attributed to SpaceX, not calculated here. No megawatt is in the article, and none is treated as energized.",
  "url": "https://myrgv.com/local-news/2026/12/10/starbase-approves-tax-abatement-deal-for-spacex-data-center/",
  "src": "MyRGV, 2026-12-10 (no clock). Reported 2-0 city vote on Wednesday 9 Dec. Not a county abatement and not operating capacity."
 }
],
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
