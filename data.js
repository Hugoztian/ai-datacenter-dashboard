// AI Datacenter Dashboard data. Every figure carries source/url/asOf. null = TBD (not invented).
window.AIDC = {
updated: "2026-12-03",
updated_sgt: "3 Dec 2026, 8:26 AM SGT",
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
whatsNewWeekOf: "2026-11-27",
whatsNewUpdated: "2026-12-03 8:26 AM SGT",
whatsNewEmpty:"No material CapEx/TAM changes since Q3 calls (29–30 Oct 2026).",

comingUp: [
 {
  "date": "2026-12-03",
  "time": "Through 3 Dec, Fira Barcelona Gran Via",
  "event": "HPE Discover Barcelona 2026",
  "status": "Confirmed",
  "note": "HPE’s event page still covers 2–3 Dec at Fira Barcelona Gran Via. Antonio Neri’s keynote was listed for Wednesday 2 Dec 2026, 9:30–10:30 CET, and that session is in the past relative to this check. The AMD and HPE rack announcements from that day are in What’s new. This entry is the rest of the conference, not an earnings release, and the page does not give a new capex figure.",
  "src": "HPE Discover Barcelona",
  "url": "https://www.hpe.com/us/en/discover/barcelona.html"
 },
 {
  "date": "2026-12-03",
  "time": "8:30–10:00 a.m. (~00:30–02:00 4 Dec SGT)",
  "event": "AWS re:Invent 2026 Technical Innovations keynote",
  "status": "Confirmed",
  "note": "The AWS keynotes page, opened for this check, lists the Technical Innovations keynote for Thursday 3 Dec, 8:30 a.m. to 10:00 a.m. It does not print a zone on that line. The event is in Las Vegas, so the clock is Pacific. Speakers listed include Matt Wood, Amy Herzog, Colm MacCárthaigh, Ron Diamant, and Oliver Cameron. The same page lists the CEO keynote for Tuesday 1 Dec (already in What’s new), the Data and AI keynote for Wednesday 2 Dec, 8:30 a.m. to 10:00 a.m., and the Partner keynote for Wednesday 2 Dec, 3:00 p.m. to 4:00 p.m. Those Wednesday sessions are before this check. The conference page says re:Invent runs through 4 Dec.",
  "src": "AWS re:Invent keynotes page",
  "url": "https://aws.amazon.com/events/reinvent/sessions/keynotes/"
},
 {
  "date": "2026-12-03",
  "time": "10:00 a.m., Hart Senate Office Building 216",
  "event": "Senate Banking hearing on export controls; witness Jensen Huang",
  "status": "Confirmed",
  "note": "Senate Banking hearings index and the hearing page, opened for this check: open session, hybrid, Thursday 3 Dec 2026, 10:00 a.m., Hart Senate Office Building 216, titled “Protecting America’s AI Advantage: Oversight of U.S. Export Controls.” The only witness listed is Jensen Huang, NVIDIA president and CEO. The page does not print a time zone. The hearings index lists this hearing and no other December hearing. It does not list a 10 Dec hearing or a 17 Dec Lutnick appearance. An earlier check of this hearing had listed Dirksen 106. Later 2 Dec reporting on Lutnick is a separate What’s new item and a separate Coming up line, and it is not a posting on this page.",
  "src": "Senate Banking Committee hearing page and hearings index, opened 2026-12-03",
  "url": "https://www.banking.senate.gov/hearings/protecting-americas-ai-advantage-oversight-of-us-export-controls"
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
  "note": "Broadcom news release dated 9 Nov 2026, reopened 3 Dec 2026. Fiscal fourth quarter and full-year results and business outlook on Wednesday 9 Dec 2026, after the U.S. close. The call is 2:00 p.m. Pacific / 5:00 p.m. Eastern.",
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
  "date": "2026-12-09",
  "event": "House Intelligence closed-door hearing with Jensen Huang (reported; committee page not opened)",
  "status": "Reported",
  "note": "CNBC, 2 Dec 2026, 11:33 a.m. EST, says House Intelligence Committee Chairman Rick Crawford invited Jensen Huang to testify at a closed-door hearing on 9 Dec, and that the committee announced it. The Intelligence Committee page was not opened. This is not a Senate Banking hearing, and it is not on the Banking hearings index opened for this check.",
  "src": "CNBC, 2026-12-02 11:33 a.m. EST (reported; committee page not opened)",
  "url": "https://www.cnbc.com/2026/12/02/howard-lutnick-nvidia-china-senate-banking.html"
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
  "note": "TSMC investor-relations financial calendar, reopened 3 Dec 2026. November 2026 monthly sales are listed for Thursday 10 Dec 2026 at 13:30 Asia/Taipei. The calendar says dates can change.",
  "src": "TSMC IR financial calendar",
  "url": "https://investor.tsmc.com/english/financial-calendar"
 },
 {
  "date": "2026-12-10",
  "event": "Requested appearance by Commerce undersecretary Jeffrey Kessler on export controls",
  "status": "Requested",
  "note": "Not a hearing on the Banking calendar. CNBC, 2 Dec 2026, 11:33 a.m. EST, says Chair Tim Scott on Tuesday requested that Jeffrey Kessler, undersecretary of commerce for industry and security, testify before the committee on 10 Dec. Axios the same day says Scott summoned Kessler to appear 10 Dec. The Senate Banking hearings index, opened for this check, lists only the 3 Dec Huang hearing. It does not list 10 Dec.",
  "src": "CNBC, 2026-12-02 11:33 a.m. EST; Axios, 2026-12-02 (requested, not a posted hearing)",
  "url": "https://www.cnbc.com/2026/12/02/howard-lutnick-nvidia-china-senate-banking.html"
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
  "date": "2026-12-14",
  "event": "Oracle fiscal Q2 2027 results",
  "status": "Unconfirmed",
  "note": "No Oracle investor-news release setting a Q2 FY27 date was opened. The Q1 FY27 results release of 10 Sep 2026, which was opened, does not print a December date. A third-party transcript of that call, on roic.ai, quotes Ken Bond: “we expect our Q2 fiscal year 2027 earnings results will be announced on December 14th of 2027, 2026,” and “Any change to the date will be publicly announced.” The year in that sentence is printed twice. This line uses 14 Dec only as the day named in that transcript. It is not a company date notice.",
  "src": "roic.ai transcript of the Oracle Q1 FY27 call, 2026-09-10 (third party; not an IR date notice)",
  "url": "https://www.roic.ai/quote/XETR-ORC/transcripts"
 },
 {
  "date": "2026-12-17",
  "time": "Call 2:30 p.m. Mountain time (~05:30 18 Dec SGT)",
  "event": "Micron fiscal Q1 2027 earnings call",
  "status": "Confirmed",
  "note": "Micron IR release dated 19 Nov 2026, reopened 3 Dec 2026. The call is Thursday 17 Dec 2026 at 2:30 p.m. Mountain time. The release announces the call. It does not say whether the results go out before the call.",
  "src": "Micron IR, 2026-11-19",
  "url": "https://investors.micron.com/news/press-release/2026/Micron-Technology-to-Report-Fiscal-First-Quarter-Results-on-December-17-2026/default.aspx"
 },
 {
  "date": "2026-12-17",
  "event": "Commerce Secretary Lutnick before Senate Banking on Nvidia export controls (reported; not on the hearings index)",
  "status": "Reported",
  "note": "Not a hearing posted on the committee calendar. CNBC, 2 Dec 2026, 11:33 a.m. EST: Lutnick plans to testify publicly on 17 Dec, a Commerce spokesperson confirmed that, and CNBC quotes a post it attributes to him: “See you on the 17th.” CNBC also says the committee had initially described a sworn closed-door interview. Axios the same day says a Banking Committee spokesperson said the 17 Dec appearance will be a sworn transcribed interview, not the public hearing Chair Tim Scott had requested. The hearings index opened for this check does not list 17 Dec. Public versus closed-door is not settled by a committee page.",
  "src": "CNBC, 2026-12-02 11:33 a.m. EST; Axios, 2026-12-02 (reported; hearings index has no 17 Dec listing)",
  "url": "https://www.cnbc.com/2026/12/02/howard-lutnick-nvidia-china-senate-banking.html"
 }
],
// Array shape {date, headline, detail?, url?, layer?, src?} — aggregated by master dashboard. Optional published_at / published_clock are real publication clocks only. The array is the rolling window as of the SGT stamp (27 Nov–3 Dec 2026). url stays null only when a link is not verified.
whatsNewThisWeek: [
 {
  "date": "2026-12-02",
  "published_at": "2026-12-02T11:33:00-05:00",
  "layer": "semis",
  "headline": "CNBC: Lutnick says he will appear publicly on 17 Dec; the Banking hearings page still lists only Huang on 3 Dec (reported; not a posted hearing)",
  "detail": "Reported scheduling, not a hearing on the committee calendar. CNBC, Luke Fountain, published 2 Dec 2026, 11:33 a.m. EST: Commerce Secretary Howard Lutnick plans to testify publicly before the Senate Banking Committee on 17 Dec, and a Commerce spokesperson confirmed he intends to testify publicly. CNBC quotes a post it attributes to Lutnick: “You guys want a public hearing? I have nothing to hide. See you on the 17th!” CNBC says the committee had initially said Wednesday that Lutnick would sit for a sworn, transcribed interview behind closed doors, rather than a 10 Dec public hearing, and quotes a committee spokesperson: “The American people will get the answers they deserve.” Axios the same day, no clock printed on the portion opened, says a Banking Committee spokesperson said Lutnick will appear under oath on 17 Dec and that the appearance will be a sworn transcribed interview rather than the public hearing Chair Tim Scott had requested. Those two accounts disagree on public versus closed-door. This feed did not open Lutnick’s post or a committee press release. The committee hearings index, opened for this check, lists one December hearing: 3 Dec 2026, 10:00 a.m., Hart Senate Office Building 216. It does not list 10 Dec or 17 Dec. CNBC also says Scott on Tuesday requested that Jeffrey Kessler, undersecretary for industry and security, testify on 10 Dec, and that House Intelligence Chairman Rick Crawford invited Jensen Huang to a closed-door hearing on 9 Dec, which “the committee announced.” The Intelligence Committee page was not opened. Axios: https://www.axios.com/2026/12/02/lutnick-senate-testimony-nvidia",
  "url": "https://www.cnbc.com/2026/12/02/howard-lutnick-nvidia-china-senate-banking.html",
  "src": "CNBC, 2026-12-02 11:33 a.m. EST (reported); Axios, 2026-12-02 (no clock printed; closed-door account); Senate Banking hearings index (no 10 Dec or 17 Dec listing)"
 },
 {
  "date": "2026-12-02",
  "published_at": "2026-12-02T08:05:00-06:00",
  "layer": "semis",
  "headline": "AMD names Jeff Wittich SVP and GM of the data center GPU business (company)",
  "detail": "Company appointment, not a shipment or a revenue guide. AMD newsroom, published 2 Dec 2026, 8:05 a.m. CST: Jeff Wittich has joined as senior vice president and general manager, Data Center GPU Business, reporting to Vamsi Boppana, and joins the executive team. He will lead the data center GPU product and solutions business and Instinct adoption. Lisa Su is quoted that customers are rapidly expanding Instinct and Helios deployments. Wittich was most recently co-CEO of Ampere Computing and earlier spent 15 years at Intel. No unit or dollar figure is in the release.",
  "url": "https://newsroom.amd.com/news/amd-appoints-jeff-wittich-lead-data-center-gpu-business/",
  "src": "AMD newsroom, published 2026-12-02 8:05 a.m. CST"
 },
 {
  "date": "2026-12-02",
  "published_at": "2026-12-02T05:11:00-05:00",
  "layer": "semis",
  "headline": "Meeks’s written statement says Huang agreed some NVIDIA chips were diverted; ABC says Meeks told reporters he did not say they were Nvidia chips (not a transcript)",
  "detail": "A lawmaker’s account, not a released transcript and not a finding. House Foreign Affairs Democrats, statement dated 1 Dec 2026, no clock: Ranking Member Gregory Meeks said, “Mr. Huang admitted under oath that he now agrees that some NVIDIA chips had been diverted to China, which was not the case when he made prior statements denying diversion.” The same statement says Huang said the administration solicited donations from NVIDIA for the White House ballroom, which NVIDIA made shortly before allowing the sale of H200 chips to China, and that Huang said he regularly deletes his text messages. It says Huang confirmed no one from the administration contacted him or NVIDIA staff about an investigation the president had described. ABC News, 2 Dec 2026, 7:39 a.m., zone not printed: Meeks told reporters Huang acknowledged that U.S. chips were being diverted into China, but he did not say they were Nvidia chips, and quotes Meeks: “Now he did not say, to be clear, that there were Nvidia chips.” ABC also quotes Meeks that “Nvidia’s subsequent $25 million gift” was followed within a couple of months by the H200 decision. The $25 million figure is ABC’s quotation of Meeks’s remarks. It is not in the written statement opened here. CNBC, Arjun Kharpal, published 2 Dec 2026, 5:11 a.m. EST, updated 12:48 p.m. EST, quotes the written sentence and quotes Rep. John Moolenaar that Huang “dropped his longstanding argument that chip smuggling is ‘fake news.’” CNBC says Nvidia was not immediately available for comment. Huang’s prepared remarks, already in the 1 Dec item, said Nvidia had not sold restricted chips to any customer it believed would divert them. No transcript was opened. ABC: https://abcnews.com/Politics/cross-party-bickering-precedes-nvidia-ceo-jensen-huangs/story?id=138536744. Meeks: https://democrats-foreignaffairs.house.gov/2026/12/meeks-issues-statement-on-transcribed-interview-with-nvidia-ceo-jensen-huang/",
  "url": "https://www.cnbc.com/2026/12/02/jensen-huang-nvidia-chips-china-testimony.html",
  "src": "CNBC, published 2026-12-02 5:11 a.m. EST, updated 12:48 p.m. EST; Meeks statement dated 2026-12-01 (no clock); ABC News, 2026-12-02 7:39 a.m. (zone not printed). Not a transcript."
 },
 {
  "date": "2026-12-02",
  "layer": "power",
  "headline": "Vistra, Diamondback and Helix: 486 MW gas bridge and a 15-year PPA for phase one at Bryant Ranch; about $2.3 billion (company)",
  "detail": "Company announcement, not power that is operating. Vistra, 2 Dec 2026, no clock printed: a joint venture with Diamondback Energy and Helix Digital Infrastructure for a data-center campus at Bryant Ranch near Midland, Texas. A leading frontier AI lab, not named, has executed definitive power agreements for phase one. Under a 15-year power purchase agreement, Vistra will develop and operate the power solution. Diamondback provided about 2,000 acres and committed natural gas. Phase one is a 486 MW multi-technology energy solution, targeting commercial operations in the fourth quarter of 2027, with power expected to ramp through the second quarter of 2028. A grid connection of up to 800 MW could follow as early as 2029, subject to development, permitting, construction, ERCOT’s Batch Zero study, and cost-allocation rules the Public Utility Commission will be implementing. The three companies anticipate investing about $2.3 billion for the first phase. The bridge-to-grid approach is expected to use 486 MW of modular natural gas generation, supported by additional energy storage, in an islanded configuration. Helix’s own description in the release: formed by KKR, with anchor investors including KKR, the Kuwait Investment Authority, NVIDIA, Samsung and Vistra. A Development Framework Agreement covers potential later expansion on the 30,000-acre ranch. No operating date is stated as achieved.",
  "url": "https://investor.vistracorp.com/2026-12-02-Vistra,-Diamondback-Energy,-and-Helix-Digital-Infrastructure-Announce-Partnership-and-Multi-Technology-Power-Agreement-for-a-Data-Center-Campus-in-West-Texas",
  "src": "Vistra release, 2026-12-02 (no clock; company announcement, not operating power)"
 },
 {
  "date": "2026-12-02",
  "published_at": "2026-12-02T04:00:00-05:00",
  "layer": "racks",
  "headline": "AMD and HPE: HPE to ship Helios; Helion agent rack in Q2 2027; ProLiant Gen13 claimed at 6x performance per watt versus Gen10 (company)",
  "detail": "Company announcement at HPE Discover Barcelona. AMD IR, 2 Dec 2026, 4:00 a.m. EST: HPE is becoming one of the first OEMs to ship the AMD Helios rack-scale solution. The companies are working on an AMD Helion agentic AI rack using 6th Gen EPYC, four new HPE ProLiant Gen13 servers on those CPUs, Alletra Storage MP X10000 for Helios, a Schneider Electric liquid-cooling reference design, and AMD MEXT software that moves less-active memory pages to NVMe. HPE’s release the same day, no clock printed, adds availability: the validated Helios design with the Juniper QFX5252 switch tray is available today; the Schneider reference design is available today; Project Andiamo, Alletra X10000 enhancements, and networking agentic AIOps are Q1 2027; Helion is Q2 2027; MEXT support and the DL325, DL345, DL365 and DL385 Gen13 servers are the first half of 2027. HPE says Alletra MP X10000 with Kioxia LC9 245 TB SSDs delivers nearly 100 PB in two racks. HPE says ProLiant Gen13 delivers 6x the performance per watt and 82% power savings versus older servers. Footnote 1, estimates as of 15 Nov 2026 from SPEC CPU 2026: a Gen10 at 0.267 performance per watt and a Gen13 at 1.684. Footnote 3: one Gen13 at 673.98 performance and 400 W TDP, compared with 12.27 Gen10 servers at 205 W TDP. Those are HPE’s comparisons, not an independent measurement. HPE: https://www.hpe.com/us/en/newsroom/press-release/2026/12/hpe-and-amd-accelerate-open-at-scale-ai-infrastructure-solutions.html",
  "url": "https://ir.amd.com/news-events/press-releases/detail/1308/amd-and-hpe-accelerate-ai-deployment-and-enterprise-modernization-for-customers",
  "src": "AMD IR, 2026-12-02 4:00 a.m. EST; HPE newsroom, 2026-12-02 (no clock; company claims, with HPE’s Gen10 comparison footnotes)"
 },
 {
  "date": "2026-12-02",
  "layer": "semis",
  "headline": "About Amazon: AWS AI Factories now deliver Claude models on-premises through Bedrock (company; no capacity figure)",
  "detail": "Company post. About Amazon’s re:Invent briefing, updated 2 Dec 2026, no clock printed: “AWS AI Factories now delivers Claude models on-premises through Amazon Bedrock, with inference running inside customers’ own data centers for the first time.” The same paragraph says AWS and Anthropic are introducing Claude Managed Agents for Amazon Bedrock. The paragraph does not give a chip count, a megawatt figure, or a start date. A separate paragraph on the same page says AWS and OpenAI are offering up to $25 million in AWS credits for eligible customers to use GPT-6 Cyber on Bedrock. That is a credit cap in the post, not a spending guide. The 1 Dec Trainium3SR post is a separate item and did not announce on-premises Claude.",
  "url": "https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates",
  "src": "About Amazon re:Invent briefing, updated 2026-12-02 (no clock; company; no capacity figure in the paragraph)"
 },
 {
  "date": "2026-12-01",
  "published_at": "2026-12-01T17:03:00-05:00",
  "layer": "semis",
  "headline": "CNBC: Sen. Kennedy says Commerce Secretary Lutnick is no longer willing to appear next week (reported; not a committee cancellation)",
  "detail": "Reported remarks, not a finding and not a docketed cancellation. CNBC, Kevin Breuninger, published 1 Dec 2026, 5:03 p.m. EST: Sen. John Kennedy, a member of the Senate Banking Committee, told reporters, “I understand that the secretary of commerce was supposed to appear next week, and that he is no longer willing to appear,” and said he would vote to subpoena Howard Lutnick. CNBC says Chair Tim Scott invited Lutnick in November to a 10 Dec hearing “regarding recent public reports about NVIDIA and the Department of Commerce’s role that raises national security concerns,” and that a Commerce spokeswoman had said, shortly after that invitation, that Lutnick had agreed to appear voluntarily. CNBC says Huang is scheduled to testify before the committee on Thursday. The committee’s own hearing page, opened for the 2 Dec check, lists one hearing: Thursday 3 Dec 2026, 10:00 a.m., Dirksen 106, witness Jensen Huang only. It does not list a 10 Dec hearing or Lutnick. A reopening on 3 Dec lists Hart 216. That page is in Coming up. The later report that Lutnick agreed to 17 Dec is a separate item. CNBC says Commerce, Scott’s office, the committee majority, and Sen. Elizabeth Warren’s office did not immediately comment on Kennedy’s remarks.",
  "url": "https://www.cnbc.com/2026/12/01/lutnick-senate-testimony-nvidia-huang.html",
  "src": "CNBC, 2026-12-01 5:03 p.m. EST (reported); Senate Banking Committee hearing page (no 10 Dec hearing listed)"
 },
 {
  "date": "2026-12-01",
  "published_clock": "2026-12-01T17:53:00",
  "layer": "power",
  "headline": "House concurred in the Senate amendment to H.R. 2347, 249–176 (passed the House; not signed)",
  "detail": "A House vote, not an enacted law. Office of the Clerk, roll call 332, 1 Dec 2026, 5:53 p.m., prints no time zone: On Motion to Concur in the Senate Amendment, 249 yeas, 176 nays, 8 not voting. The clerk’s bill title on that roll call is Survivor Justice Tax Prevention Act. The House Rules Committee page for the Senate amendment to H.R. 2347 titles it the Bipartisan American Affordability and Jobs Act of 2026, and says H.Res. 1678 made in order a motion to concur in that amendment; the rule itself was agreed to 213–210 the same day. House Energy and Commerce, Chairman Brett Guthrie, 1 Dec 2026, says the House passed the Senate amendment to H.R. 2347, the permitting bill. The Republican Cloakroom’s 1 Dec summary lists the same 249–176 concurrence under the clerk’s original short title. The Senate had already passed the amendment. It is not law until the President signs it. No signing was opened. Rules: https://rules.house.gov/bill/119/hr-2347. Energy and Commerce: https://energycommerce.house.gov/posts/house-passes-permitting-reforms-to-lower-costs-and-unleash-american-energy. Cloakroom: https://repcloakroom.house.gov/floor/tuesday-december-1st-2026/",
  "url": "https://clerk.house.gov/votes/2026332",
  "src": "Office of the Clerk, roll call 332, 2026-12-01 5:53 p.m. (no zone printed); House Rules Committee; House Energy and Commerce, 2026-12-01 (not signed)"
 },
 {
  "date": "2026-12-01",
  "published_at": "2026-12-01T11:26:00-05:00",
  "layer": "capex",
  "headline": "Bloomberg, via CRE Daily: Samsung Heavy’s basic design for two 50 MW floating units with Mousterian is nearly done; no build order yet (reported)",
  "detail": "Reported. Not a signed construction contract, and not a capacity that is operating. Yahoo Finance’s republication of CRE Daily, Andres Daniel, 1 Dec 2026, 11:26 a.m. EST, says Bloomberg reported that Samsung Heavy Industries is working with Mousterian Inc. on a Texas river project that could include two 50 MW units, that a major hyperscaler is the likely tenant, and that Kim Kyung-hee, head of future business, told Bloomberg basic design work is nearly complete while a final order depends on Mousterian securing a tenant. Kim told Bloomberg a Korean shipyard build could be ready in as little as 12 months, about a year faster than a comparable U.S. land project, and that the company has met OpenAI, Anthropic, Nvidia and Google. The 500 MW Project Zeus figure, a Houston siting, and a mid-2028 or first-half-2028 in-service date were not in this account. They are not used. Cho Jin-kyun’s “more than 50%” cooling-electricity cut is his comment to Bloomberg, as CRE Daily reports it, not a measured result.",
  "url": "https://finance.yahoo.com/technology/articles/samsung-heavy-eyes-floating-data-162626987.html",
  "src": "CRE Daily via Yahoo Finance, 2026-12-01 11:26 a.m. EST, citing Bloomberg (reported; no build order)"
 },
 {
  "date": "2026-12-01",
  "published_at": "2026-12-01T10:00:00-05:00",
  "layer": "capex",
  "headline": "Census Bureau: private data-center construction at a $105.186 billion annual rate in October (preliminary)",
  "detail": "Official statistics, preliminary and seasonally adjusted, not a company guide. U.S. Census Bureau, Value of Private Construction Put in Place, released 1 Dec 2026 at 10:00 a.m. EST with the October 2026 construction-spending release (CB26-192). Private office, data center: $105,186 million in October, $97,392 million in September (revised), and $54,260 million in October 2025. The table’s percent-change columns are 8.0% from September and 93.9% from October 2025. Those are millions of dollars at a seasonally adjusted annual rate. The same table’s private office total is $154,045 million, of which general office is $45,895 million. October is the highest data-center month among the months printed in that table (June through October 2026, and October 2025). The release text that loaded does not itself use the word record for this line. The monthly coefficient of variation printed for data center is 0.0. Total construction in the release was $2,215.7 billion, 1.7% (±0.8%) above the revised September estimate. A separate price-index figure of 105.6 in another Census table is an index, not this spending rate. Table: https://www.census.gov/construction/c30/pdf/privsa.pdf. Release: https://www.census.gov/construction/c30/pdf/release.pdf",
  "url": "https://www.census.gov/construction/c30/pdf/privsa.pdf",
  "src": "U.S. Census Bureau, private construction put in place, released 2026-12-01 10:00 a.m. EST (October 2026, preliminary, seasonally adjusted annual rate)"
 },
 {
  "date": "2026-12-01",
  "layer": "memory",
  "headline": "SK hynix tells the SEC it has not decided to start an Ohio DRAM fab in 2026 (company denial)",
  "detail": "Company statement, not a groundbreaking. SK hynix Form 6-K, signed 1 Dec 2026 by Seonghwan Park, head of investor relations: the Korea Exchange that day asked about media reports that the company plans to commence construction of a DRAM fabrication facility in Ohio by the end of 2026. The filing says that while the company is reviewing measures to strengthen its memory business, “it has neither pursued nor made any decision to commence construction of a DRAM fabrication facility in Ohio, the United States, by the end of 2026.” The 6-K does not name New Albany, Intel, or a delay, and it does not give a capex figure. A 30 Nov Maeil Business Newspaper report of an internal plan, including any mention of an election, is not restated here. The company’s filing is the statement used.",
  "url": "https://www.sec.gov/Archives/edgar/data/2120882/000119312526482781/d150693d6k.htm",
  "src": "SK hynix Form 6-K, dated 2026-12-01 (SEC)"
 },
 {
  "date": "2026-12-01",
  "layer": "semis",
  "headline": "New York Times, as the Honolulu Star-Advertiser carries it: nearly 400 servers with Nvidia chips at three Chinese firms tied to Alice Huang (reported; not a finding)",
  "detail": "A newspaper report, not a charging document and not a finding that Nvidia, Super Micro, or Gigabyte violated export controls. The New York Times article, by Murphy Zhao, Sui-Lee Wee, Xinyun Wu and Pei-Lin Wu, as republished by the Honolulu Star-Advertiser on 1 Dec 2026 (page says “Today,” last updated 12:50 p.m., no zone printed). The nytimes.com page was not opened. The Star-Advertiser text says three companies in China with ties to Alice Huang procured servers containing some of Nvidia’s most advanced chips, and that nearly 400 servers ended up at companies in Inner Mongolia, Shanghai and Anhui, according to the Times’s review of corporate filings. Most contained H100 and H200 chips; the report says only the H200 can legally be exported to China, and that many filings predate the December 2025 decision to allow H200 sales. It says 28 servers were equipped with Blackwell processors, which the United States does not authorize for export to China, bought for nearly $15 million from Yixing Zhihui Information Technology. It says the filings do not name Nvidia; the Times matched serial numbers to Super Micro and Gigabyte warranty records. It says it is unclear when the servers arrived in China. Gigabyte asked to see the records and said it was looking into the matter. Super Micro did not immediately comment. Nvidia did not respond. Those are the report’s statements.",
  "url": "https://www.staradvertiser.com/2026/12/01/breaking-news/chinese-firms-tied-to-alice-huang-obtained-restricted-nvidia-chips/",
  "src": "The New York Times, as carried by the Honolulu Star-Advertiser, 2026-12-01 (last updated 12:50 p.m., zone not printed; reported, not a finding). The nytimes.com page was not opened."
 },
 {
  "date": "2026-12-01",
  "layer": "semis",
  "headline": "Jensen Huang’s opening statement to the closed-door House interview, as CBS News reports it (testimony, not a finding)",
  "detail": "Testimony as reported, not a committee finding. CBS News live updates, 1 Dec 2026, no single clock printed on the opening-statement entry: Huang told the closed-door House interview he did not believe Alice Huang, a former Megaspeed executive with whom he had an affair, was a Chinese intelligence asset, and he denied sharing sensitive information with her. CBS quotes him that it was his “belief” that Nvidia “has not sold restricted chips to any customer it believed was diverting or would divert chips to China,” and that to his knowledge Megaspeed “did not divert chips to China.” The same day’s New York Times account, via the Star-Advertiser, says an opening statement released before the interview said Nvidia had complied with U.S. export controls and had not sold restricted chips to any customer it believed would divert chips to China, and quotes him: “that does not mean every sale should be permitted” and “Access to advanced technology carries risks, and national security must set the boundaries.” The statement is his account. It is not a finding that a shipment did or did not violate a license. The House Foreign Affairs media advisory had set the interview for 9:00 a.m. ET. That interview is no longer in Coming up.",
  "url": "https://www.cbsnews.com/live-updates/jensen-huang-nvidia-testimony-congress-senate-leadership-elections/",
  "src": "CBS News live updates, 2026-12-01 (no clock on the statement entry; testimony, not a finding); New York Times via Honolulu Star-Advertiser, 2026-12-01"
 },
 {
  "date": "2026-12-01",
  "layer": "semis",
  "headline": "Marvell Q3 FY27: revenue $3.155 billion, data center $2.650 billion; Q4 guide $3.900 billion (results and outlook)",
  "detail": "Reported results, then company outlook. Marvell press release, 1 Dec 2026, no clock printed: fiscal Q3 2027 net revenue $3.155 billion, up 52% year over year, $5.2 million above the midpoint of the 27 Aug 2026 guide. GAAP gross margin 52.8%; non-GAAP gross margin 58.4%. GAAP diluted EPS $0.75; non-GAAP $1.11. GAAP net income $693.1 million; non-GAAP net income $1.025 billion. Operating cash flow $775.5 million. The end-market table in that release lists data center at $2,650.4 million for the quarter ended 31 Oct 2026, against $2,171.5 million and $1,517.9 million in the prior columns, with 75% and 22% in the change columns. The 1 Dec results presentation states data-center revenue of $2,650 million, up 75% year over year and 22% sequentially, 84% of total. Q4 outlook in the release, not a result: net revenue $3.900 billion plus or minus 5%; non-GAAP gross margin 59.0% to 60.0%. The presentation, a forecast: FY28 revenue expected to grow about 80% year over year to about $22 billion, about $2 billion higher than the prior outlook, and FY28 data-center revenue expected to grow about 100% year over year, up from about 80%. The release says the company is again raising its fiscal 2028 revenue outlook versus the 6 Oct Investor Day. Lumentum, an update not a closing: the release says an all-stock agreement to acquire Lumentum was entered on 1 Nov 2026, that the Form S-4 being filed that day targets combined non-GAAP EPS of over $35 by fiscal 2031 versus a stand-alone target of over $30, and that the company is “increasingly optimistic” about a goal to close by the end of calendar 2027. Those are targets. Presentation: https://investor.marvell.com/_assets/_66a7e50d71ac3b2b30ddb5dd8cbb4a38/marvell/db/3734/35446/presentation/2026_12_01_Marvell_Q3_FY27_financial_business_results_FINAL.pdf",
  "url": "https://investor.marvell.com/news-events/press-releases/detail/1045/marvell-technology-inc-reports-third-quarter-of-fiscal-year-2027-financial-results-and-provides-update-on-lumentum-transaction",
  "src": "Marvell IR press release and Q3 FY27 results presentation, 2026-12-01 (results, plus outlook and targets)"
 },
 {
  "date": "2026-12-01",
  "layer": "net",
  "headline": "Credo FQ2 FY27: revenue $540.2 million; Q3 revenue guide $645–655 million, non-GAAP gross margin 65–67% (results and outlook)",
  "detail": "Reported results, then outlook. Credo IR, 1 Dec 2026, no clock printed, quarter ended 31 Oct 2026: revenue $540.2 million, up 12.8% quarter over quarter and 101.5% year over year. GAAP gross margin 63.9% and non-GAAP gross margin 67.6%. GAAP net income $157.0 million; non-GAAP net income $271.1 million. GAAP diluted EPS $0.80; non-GAAP $1.36. Cash and short-term investments $872.6 million. The income statement prints revenue of $540,189 thousand. Third-quarter outlook, not a result: revenue $645.0 million to $655.0 million; GAAP gross margin 62.0% to 64.0%; non-GAAP gross margin 65.0% to 67.0%. The 65–67% range is the non-GAAP gross-margin guide, not the quarter’s reported margin.",
  "url": "https://investors.credosemi.com/news-events/news/news-details/2026/Credo-Technology-Group-Holding-Ltd-Reports-Second-Quarter-of-Fiscal-Year-2027-Financial-Results/default.aspx",
  "src": "Credo IR, 2026-12-01 (results, plus Q3 outlook)"
 },
 {
  "date": "2026-12-01",
  "layer": "capex",
  "headline": "Colette Kress at UBS: hyperscalers’ cloud agreements are more than $2.5 trillion to execute, up from about $2 trillion (management commentary)",
  "detail": "Management commentary at a conference, not a new NVIDIA revenue guide and not NVIDIA’s own backlog. Investing.com’s transcript of the 30th Annual UBS Global Technology and AI Conference, published 1 Dec 2026, 10:13 a.m., zone not printed. The transcript labels the speaker “Colette, Interim CEO.” In it she says she stood as interim CEO for a short period. She says: “the cloud agreements that our hyperscalers and others have, they’ve got more than $2.5 trillion that will need to be executed over the next couple years” and that “that quickly had grown for something just at $2 trillion over a short amount of period of time.” That is her description of customers’ cloud agreements, not a line labeled “data-center agreements” and not NVIDIA revenue. On the outlook, answering a question that called fiscal 2028 guidance a move from up 70% to up 75%, she says “that 75% that we are looking at in terms of our next full fiscal year” and “we had 70% prior.” She also says demand still exceeds supply, and that for power “in 2027, all is pretty much in line, as well as a good portion starting also in 2028.” A $390 billion purchase-commitment figure in the same transcript is the moderator’s “I think,” not her sentence, so it is not used. Seeking Alpha’s listing of the same conference names her Executive VP and CFO. This feed did not open a NVIDIA transcript.",
  "url": "https://www.investing.com/news/transcripts/nvidia-at-ubs-tech-conference-demand-stays-strong-despite-scrutiny-93CH-5059073",
  "src": "Investing.com transcript, published 2026-12-01 10:13 a.m. (zone not printed; management commentary). Seeking Alpha lists her as EVP and CFO."
 },
 {
  "date": "2026-12-01",
  "layer": "semis",
  "headline": "NVIDIA: Kyber Galaxy, with SpaceX, connects 72 Rubin GPUs and 36 Vera CPUs; the blog says launching in 2027",
  "detail": "Company announcement. NVIDIA newsroom, 1 Dec 2026, GTC Washington, D.C.: Kyber Galaxy is a space-qualified Vera Rubin NVL72 design, codesigned with SpaceX, that “connects 72 NVIDIA Rubin GPUs and 36 NVIDIA Vera CPUs” with NVLink. The release describes orbital data centers on solar-powered SpaceX satellites in low Earth orbit, with radiative cooling, in one-third the size of the terrestrial system. It does not print a launch year. It says many products and features “remain in various stages and will be offered on a when-and-if-available basis.” NVIDIA’s blog the same day, Brian Caulfield, says Ian Buck said NVIDIA will send its Vera Rubin supercomputer into orbit next year and that Kyber Galaxy is “launching in 2027.” The 2027 date is the blog’s account of Buck’s remarks, not a sentence in the newsroom release. The 30 Nov Israel AI-factory announcement, more than 200,000 GPUs, is a separate item already in this window. Blog: https://blogs.nvidia.com/blog/ian-buck-gtc-dc-26/",
  "url": "https://nvidianews.nvidia.com/news/nvidia-launches-vera-rubin-nvl72-space-computing-platform-in-partnership-with-spacex",
  "src": "NVIDIA newsroom, 2026-12-01; NVIDIA blog, Brian Caulfield, 2026-12-01 (2027 is the blog’s account of Buck)"
 },
 {
  "date": "2026-12-01",
  "layer": "capex",
  "headline": "NVIDIA and partners plan to produce up to $500 billion of advanced computing infrastructure in the U.S. (company plan; no 2029 date in the release)",
  "detail": "A company plan, not a revenue forecast and not orders. NVIDIA investor newsroom, 1 Dec 2026, GTC Washington, D.C.: “As part of that buildout, NVIDIA and its partners plan to produce up to $500 billion in advanced computing infrastructure in the U.S.” The same paragraph says projected U.S. data-center investment in 2026 could support more than 300,000 American manufacturing jobs. The release does not say “by 2029.” That year is not used. Figures the release attributes to partners’ own announcements, not new 1 Dec checks against those companies: Micron “has announced over $250 billion” in U.S. memory manufacturing and R&D; Texas Instruments “is investing more than $60 billion”; TSMC “plans to create 6,000 direct manufacturing jobs” across its first three Arizona factories. Foxconn in Houston “will be the first to manufacture” NVIDIA DSX POD containers, “Expected in early 2027,” arriving tested and deployable “in as little as 14 days.” Those are the release’s words.",
  "url": "https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-and-Partners-Expand-US-Manufacturing-Create-Jobs-and-Invest-in-American-Workers/default.aspx",
  "src": "NVIDIA investor newsroom, 2026-12-01 (company plan)"
 },
 {
  "date": "2026-12-01",
  "layer": "semis",
  "headline": "Amazon at re:Invent: Trainium3SR in limited preview, Trainium4 aimed at the second half of 2027, Nitro v7 (company)",
  "detail": "Company post, About Amazon, Amazon Staff, published 1 Dec 2026. Trainium3SR, a Trainium3 system plus a new SRAM-based decode chip, is in limited preview. On Trainium3 alone, Amazon’s Ergo model is described at more than 400 output tokens per second; on Trainium3 and Trainium3SR together, up to 2,200. Trainium4 “is now on track for 10x the compute, 5x the memory bandwidth, and 2x the memory capacity of Trainium3,” and “will be available in the second half of 2027.” In Amazon’s testing, CPTC cut the KV cache by 3.5x. Nitro v7 “delivers up to 1.6 terabits per second of bandwidth per card, 4x the previous generation, with 10x the message rate.” The post also says Claude models run on more than 1 million Trainium2 chips and that OpenAI has committed to 2 gigawatts of Trainium capacity starting in 2027. It does not announce Claude on-premises. A separate AWS what’s-new post the same day says P7-VeraRubin UltraServers (72 Rubin GPUs, 2.3x the GPU compute and 2.4x the GPU memory bandwidth of P6e-GB300) and P7-Rubin instances (8 Rubin GPUs, 2.6x the compute and 2x the memory bandwidth of P6-B300) are generally available, including in AWS AI Factories. What’s new: https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-ec2-p7-verarubin-rubin-available/",
  "url": "https://www.aboutamazon.com/news/aws/aws-trainium3sr-ai-inference-chip",
  "src": "About Amazon, published 2026-12-01; AWS what’s new, posted 2026-12-01 (company)"
 },
 {
  "date": "2026-12-01",
  "layer": "capex",
  "headline": "Matt Garman at re:Invent: on-premises server costs up nearly 3x, and CPU and memory are unavailable to buy (keynote commentary)",
  "detail": "Keynote commentary, as transcribed, not a new AWS capex guide. Investing.com’s transcript of the re:Invent CEO keynote, 1 Dec 2026: Garman said infrastructure components and on-premises server costs “have gone up nearly 3x,” and “Often, if you even try to go build on your own, you cannot because CPU and memory are simply sold out.” He said AWS is “installing an AI chip in our data centers every 14 seconds” and that “in a typical week, we deliver tens of thousands of servers.” The About Amazon post the same day says Amazon is “manufacturing more than 50,000 server racks a week and installing an AI chip about every 14 seconds.” The “racks” sentence is the post’s; the “servers” sentence is the transcript’s. They are not restated as one figure. On Trainium4, the transcript says “10 times higher FP4 compute, five times more memory bandwidth, and twice as much memory capacity, all while being twice as power efficient as Trainium3,” with UltraServers expected “in the second half of 2027.” The power-efficiency and FP4 wording are the transcript’s; the About Amazon multiples are in the separate chip item. No About Amazon or AWS page opened for this check announces Claude running on-premises on Trainium or Nvidia with Nitro v7. That claim is not used.",
  "url": "https://www.investing.com/news/transcripts/aws-at-reinvent-2026-betting-on-the-agentic-cloud-93CH-5059875",
  "src": "Investing.com transcript of the re:Invent CEO keynote, 2026-12-01 (commentary); About Amazon, published 2026-12-01 (rack sentence)"
 },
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
  "date": "2026-12-01",
  "layer": "memory",
  "headline": "TrendForce: DRAM industry revenue above $192.6 billion in Q3 2026; Q4 contract prices seen up 15–20% including HBM (research; Q4 is a forecast)",
  "detail": "Research house, not company results. TrendForce, 1 Dec 2026, no clock printed: global DRAM industry revenue rose 24.5% quarter over quarter to more than US$192.6 billion in the third quarter of 2026. It says that after multi-year long-term agreements, North American cloud providers placed additional RDIMM orders and were the quarter’s primary driver of contract-price increases. The Q4 pricing lines are a forecast: conventional DRAM contract prices are projected to rise 10–15% quarter over quarter, and overall DRAM contract prices, including HBM, 15–20%. Supplier revenue in the note is TrendForce’s tally: Samsung $72.8 billion, up 19.4%, share 37.8%; SK hynix nearly $55.34 billion, up 43.4%, share 28.7%; Micron $39.75 billion, up 10.4%, share 20.6%. A separate 2 Dec Korean report of a 122% rise in next year’s HBM average selling price was not on this page and is not used.",
  "url": "https://www.trendforce.com/presscenter/news/20261201-13333.html",
  "src": "TrendForce, 2026-12-01 (no clock; Q3 research tally; Q4 price figures are a forecast)"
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
