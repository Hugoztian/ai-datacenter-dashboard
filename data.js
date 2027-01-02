// AI Datacenter Dashboard data. Every figure carries source/url/asOf. null = TBD (not invented).
window.AIDC = {
updated: "2027-01-02",
updated_sgt: "2 Jan 2027, 8:09 AM SGT",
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
whatsNewWeekOf: "2026-12-27",
whatsNewUpdated: "2 Jan 2027, 8:09 AM SGT",
whatsNewEmpty:"No material CapEx/TAM changes since Q3 calls (29–30 Oct 2026).",

comingUp: [
  {
    "date": "2027-01-05",
    "time": "3:00–5:30 p.m. PT (7:00–9:30 a.m. 6 Jan SGT)",
    "event": "Intel Global Flagship Event (CES 2027 keynote, Las Vegas) and 6–7 Jan technology showcase",
    "status": "Confirmed",
    "note": "Intel’s official CES 2027 page lists a livestream on Tuesday 5 Jan from 3:00–5:30 p.m. PT, with in-person attendance at the Venetian Hotel by invitation only, and lists further Intel sessions and activities on 6–7 Jan.",
    "src": "Intel official CES 2027 page, opened 2027-01-02 SGT",
    "url": "https://www.intel.com/content/www/us/en/events/ces.html"
  },
  {
    "date": "2027-01-05",
    "time": "5–9 Jan (Orbital Compute fireside chat: 6 Jan, 3:40 p.m. PT / 7:40 a.m. 7 Jan SGT)",
    "event": "NVIDIA at CES 2027 (Fontainebleau Las Vegas showcase & 6 Jan Orbital Compute fireside chat with SpaceX)",
    "status": "Confirmed",
    "note": "Official NVIDIA CES 2027 page lists its Fontainebleau showcase (5–9 Jan) and a 6 Jan Great Minds fireside chat ('Could 2027 Be the Turning Point for Orbital Compute?') featuring NVIDIA VP & GM of Hyperscale and HPC Ian Buck and SpaceX SVP of Starlink Mike Nicolls on satellite compute architecture, power, and economics.",
    "src": "NVIDIA official CES 2027 page, opened 2026-12-23 SGT",
    "url": "https://www.nvidia.com/en-us/events/ces/"
  },
  {
    "date": "2027-01-05",
    "time": "10:00 a.m. PT (2:00 a.m. 6 Jan SGT)",
    "event": "AMD CES 2027 Press Conference (Mandalay Bay, Las Vegas)",
    "status": "Confirmed",
    "note": "AMD’s official CES 2027 page lists its livestreamed press conference keynote for Tuesday 5 Jan 2027 at 10:00 a.m. PT, presented by Computing and Graphics EVP & GM Jack Huynh. The Mandalay Bay venue was reported by ArabHardware (22 Dec 2026). AMD separately lists an LVCC Campus Central Plaza showcase for 6–9 Jan.",
    "src": "AMD official CES 2027 page, opened 2027-01-02 SGT; venue: ArabHardware, 2026-12-22",
    "url": "https://www.amd.com/en/corporate/events/ces.html"
  },
  {
    "date": "2027-01-06",
    "time": "6–9 Jan 2027",
    "event": "CES 2027 (Las Vegas)",
    "status": "Confirmed",
    "note": "The official CES website lists CES 2027 for January 6–9 in Las Vegas. Company press events, including Intel, AMD and NVIDIA, begin before the main show and are listed separately.",
    "src": "CES official website, opened 2026-12-30 SGT",
    "url": "https://www.ces.tech/"
  },
  {
    "date": "2027-01-07",
    "time": "5:00 p.m. ET (6:00 a.m. 8 Jan SGT)",
    "event": "Applied Digital Q2 FY2027 results conference call",
    "status": "Confirmed",
    "note": "Applied Digital announced on 22 Dec 2026 that it will hold its fiscal second quarter 2027 conference call on Thursday 7 Jan 2027 at 5:00 p.m. Eastern Time.",
    "src": "Applied Digital Investor Relations / company press release, 2026-12-22",
    "url": "https://www.globenewswire.com/news-release/2026/12/22/3425902/0/en/applied-digital-sets-fiscal-second-quarter-2027-conference-call-for-thursday-january-7-2027-at-5-00-p-m-eastern-time.html"
  },
  {
    "date": "2027-01-08",
    "time": "1:30 p.m. Taipei / SGT",
    "event": "TSMC Monthly Sales — December 2026",
    "status": "Confirmed",
    "note": "Official TSMC Financial Calendar lists the December 2026 monthly sales release for Friday 8 Jan 2027 at 13:30 Asia/Taipei, completing Q4 2026 monthly revenue prints ahead of TSMC’s Q4 earnings conference.",
    "src": "TSMC Investor Relations Financial Calendar, opened 2026-12-23 SGT",
    "url": "https://investor.tsmc.com/english/financial-calendar"
  },
  {
    "date": "2027-01-08",
    "event": "Samsung Electronics Q4 2026 preliminary earnings",
    "status": "Reported",
    "note": "MoneyToday (31 Dec 2026) reported that, according to the electronics industry, Samsung Electronics is likely to announce preliminary fourth-quarter earnings on 8 Jan 2027. The Herald Business (1 Jan 2027) likewise reported, citing industry sources, that Samsung is scheduled to release them on 8 Jan. No company confirmation of the date was found.",
    "src": "MoneyToday, 2026-12-31; corroborated by The Herald Business, 2027-01-01 (industry sources; unconfirmed)",
    "url": "https://www.mt.co.kr/en/industry/2026/12/31/2026123114484215684"
  },
  {
    "date": "2027-01-11",
    "time": "Central Time (Austin / Webex)",
    "event": "ERCOT Batch 1+ and Comprehensive Transmission planning meeting",
    "status": "Scheduled",
    "note": "Listed on ERCOT’s official meeting calendar for Monday 11 Jan 2027, following ERCOT’s 17 Dec 2026 presentation to PUCT pushing Batch Zero large-load interconnection study results back six months to 8 Oct 2027.",
    "src": "ERCOT official Meeting Calendar, opened 2026-12-23 SGT",
    "url": "https://www.ercot.com/calendar"
  },
  {
    "date": "2027-01-14",
    "time": "2:00–3:30 p.m. Taipei / SGT",
    "event": "TSMC Q4 2026 Results — Earnings Conference and Conference Call",
    "status": "Confirmed",
    "note": "Official TSMC Investor Relations Financial Calendar confirms Q4 2026 earnings conference and conference call on Thursday 14 Jan 2027 at 14:00 Asia/Taipei (Mandarin Oriental, Taipei), a key barometer for 2027 AI foundry CapEx and 2nm/CoWoS capacity.",
    "src": "TSMC Investor Relations Financial Calendar, opened 2026-12-26 SGT",
    "url": "https://investor.tsmc.com/english/financial-calendar"
  },
  {
    "date": "2027-01-14",
    "time": "9:30 a.m. CT (~11:30 p.m. 14 Jan SGT)",
    "event": "Public Utility Commission of Texas (PUCT) Open Meeting (next session also listed 29 Jan)",
    "status": "Scheduled",
    "note": "First scheduled 2027 PUCT open meeting following the 17 Dec 2026 approval of rules shifting grid expansion costs to large industrial users including data centers and ERCOT’s revised Batch Zero timeline. A subsequent PUCT open meeting is also listed on ERCOT’s calendar for 29 Jan 2027 at 9:30 a.m. CT.",
    "src": "PUCT Open Meeting calendar / ERCOT calendar, opened 2026-12-23 SGT",
    "url": "https://www.ercot.com/calendar/01292027-PUCT-Meeting"
  },
  {
    "date": "2027-01-20",
    "time": "After U.S. market close (provider schedule; unconfirmed by IR)",
    "event": "Intel Q4 FY2026 earnings (provider schedule; awaiting company IR confirmation)",
    "status": "Reported",
    "note": "The Capex Report earnings calendar (22 Dec 2026) lists Intel as the first major semiconductor/foundry reporter on 20 Jan 2027 after market close, explicitly noting dates reflect provider schedules until confirmed by company IR. The Capex Report still listed 20 Jan 2027 as a provider schedule when checked on 30 Dec 2026 SGT; FN2 instead listed 28 Jan 2027. No company confirmation was found.",
    "src": "The Capex Report earnings calendar, 2026-12-22 (provider schedule; unconfirmed)",
    "url": "https://www.thecapex.report/calendar"
  },
  {
    "date": "2027-01-26",
    "time": "Provider schedule (unconfirmed by IR)",
    "event": "Microsoft Q2 FY2027 earnings (provider schedule; awaiting company IR confirmation)",
    "status": "Reported",
    "note": "The Capex Report earnings calendar (22 Dec 2026) lists Microsoft on 26 Jan 2027 as the first major hyperscaler of the earnings cycle, explicitly noting dates reflect provider schedules until confirmed by company IR. The Capex Report still listed 26 Jan 2027 as a provider schedule when checked on 30 Dec 2026 SGT; FN2 and Olympus instead estimated 27 Jan 2027. No company confirmation was found.",
    "src": "The Capex Report earnings calendar, 2026-12-22 (provider schedule; unconfirmed)",
    "url": "https://www.thecapex.report/calendar"
  },
  {
    "date": "2027-01-27",
    "time": "7:30–8:30 a.m. EST (8:30–9:30 p.m. SGT)",
    "event": "GE Vernova Q4 2026 earnings webcast",
    "status": "Confirmed",
    "note": "GE Vernova’s official investor events page lists its fourth quarter 2026 earnings webcast for 27 Jan 2027, 7:30–8:30 a.m. EST.",
    "src": "GE Vernova official Investor Relations events page, opened 2026-12-30 SGT",
    "url": "https://www.gevernova.com/investors/events/4th-quarter-2026-earnings-webcast"
  },
  {
    "date": "2027-01-27",
    "event": "ASML Q4 and full-year 2026 financial results",
    "status": "Reported",
    "note": "CapitalMEG (23 Dec 2026) and Olympus report that ASML’s investor relations site lists Q4 and full-year 2026 results for Wednesday 27 Jan 2027. ASML’s own page timed out during this check, so the date is left as reported rather than directly confirmed.",
    "src": "CapitalMEG citing ASML Investor Relations, 2026-12-23",
    "url": "https://www.cmelitegroup.com/knowledge-hub/asml-earnings-date/"
  }
],

// Array shape {date, headline, detail?, url?, layer?, src?} — aggregated by master dashboard. Optional published_at / published_clock are real publication clocks only. The array is the rolling window as of the SGT stamp (17–23 Dec 2026). url stays null only when a link is not verified.
whatsNewThisWeek: [
  {
    "date": "2027-01-01",
    "published_at": "2027-01-01T09:31:00+09:00",
    "layer": "semis",
    "headline": "The Korea Times (Yonhap): South Korea’s December 2026 exports hit a record $141.3B as semiconductor exports reach $74.45B",
    "detail": "South Korea’s Ministry of Trade, Industry and Resources said in a 1 Jan 2027 press release that December exports jumped 103.3% year on year to a record $141.3B, the 19th consecutive monthly increase. Semiconductor exports soared 258% year on year to $74.45B. Imports rose 39% to $79.72B, leaving a monthly trade surplus of $61.58B. Full-year 2026 exports reached a record $1.19T, surpassing $1T for the first time.",
    "src": "Yonhap via The Korea Times, published 2027-01-01 9:31 a.m. KST (government trade data)",
    "url": "https://www.koreatimes.co.kr/economy/20270101/koreas-monthly-exports-hit-1413-bil-in-dec-on-record-chip-sales"
  },
  {
    "date": "2026-12-31",
    "published_at": "2026-12-31T06:03:00-05:00",
    "layer": "power",
    "headline": "Xcel Energy: Signs 20-year power agreement for a hyperscaler data center backed by approximately 4.4 GW of new generation",
    "detail": "Xcel Energy disclosed in a Form 8-K filed 31 Dec 2026 that it entered into a 20-year electric service agreement with an unnamed hyperscaler for a data center supported by approximately 4,400 MW of new generation resources: 3,000 MW company-owned and 1,400 MW from power purchase agreements. Xcel expects approximately $8B of incremental capital investment. The customer will bear the incremental costs of serving its load, with credit protections. Xcel expects to make regulatory filings seeking approval of the agreement and associated generation in 2027; the deal has not yet received that approval.",
    "src": "Xcel Energy Form 8-K, SEC, filed 2026-12-31 (available on EDGAR 6:03 a.m. ET per StockTitan) (official)",
    "url": "https://www.sec.gov/Archives/edgar/data/72903/000007290326000195/xel-20261230.htm"
  },
  {
    "date": "2026-12-31",
    "published_at": "2026-12-31T08:43:00+08:00",
    "layer": "racks",
    "headline": "Communications World, via Tencent News: China Mobile plans to procure 1,375 AI servers with 11,000 Alibaba T-Head PPU 1.5 accelerator cards (planned procurement)",
    "detail": "Communications World reported on 31 Dec 2026 that China Mobile released centralized AI server procurement information on 30 Dec 2026, planning to buy 1,375 AI servers equipped with Alibaba chip unit T-Head’s PPU 1.5 accelerator cards, totaling 11,000 cards. The plan comprises 375 servers with 3,000 144G-memory cards and 1,000 servers with 8,000 96G-memory cards, all eight-card servers. This is a planned procurement, not a completed award.",
    "src": "Communications World (通信世界) via Tencent News, published 2026-12-31 8:43 a.m. Beijing / SGT",
    "url": "https://news.qq.com/rain/a/20261231A040BI00"
  },
  {
    "date": "2026-12-30",
    "published_at": "2026-12-30T18:27:00+09:00",
    "layer": "memory",
    "headline": "SK hynix, via CHOSUNBIZ: Agrees to buy €6.53B of ASML DUV lithography equipment for memory production through end-2028",
    "detail": "SK hynix said in a regulatory filing on 30 Dec 2026 that it agreed to purchase €6.53B (about ₩9.3135T) of deep ultraviolet (DUV) lithography equipment from ASML. The company said it is securing equipment needed for medium- and long-term memory production in advance because of manufacturing and delivery lead times. Deliveries will be staged over two years through the end of 2028, with payments as each piece of equipment is delivered. The amount includes installation and modification costs and equals 5.3% of SK hynix’s consolidated assets at the end of the previous year.",
    "src": "CHOSUNBIZ, published 2026-12-30 6:27 p.m. KST (company regulatory filing)",
    "url": "https://biz.chosun.com/en/en-it/2026/12/30/HNPSE6I4BRB5RMQ5O3QGJGBTTI/"
  },
  {
    "date": "2026-12-30",
    "layer": "power",
    "headline": "NRG Energy: Signs 15-year PPA to supply approximately 1 GW to a cloud and AI hyperscaler from a planned 1.2 GW Texas gas plant",
    "detail": "NRG Energy announced on 30 Dec 2026 that it signed a long-term power purchase agreement with an unnamed investment-grade global cloud and AI hyperscaler to serve approximately 1 GW of new data center load. NRG plans to develop, own and operate a co-located 1.2 GW natural gas plant near Donie, Texas, an expected investment of approximately $3.2B, with 200 MW available to the ERCOT grid. The agreement covers 15 years from commercial operation. NRG expects the first unit online in late 2029 and full contracted capacity by early 2030, subject to project milestones and ad valorem agreements. NRG is also in discussions with the same customer about a potential additional 2.4 GW at a separate Texas site; that expansion is not an agreed project.",
    "src": "NRG Energy press release, SEC Form 8-K exhibit 99.1, published 2026-12-30 (official)",
    "url": "https://www.sec.gov/Archives/edgar/data/1013871/000110465926141492/tm2632852d1_ex99-1.htm"
  },
  {
    "date": "2026-12-30",
    "layer": "semis",
    "headline": "Huawei, via CHOSUNBIZ: Expects 2026 revenue above 1 trillion yuan, says Ascend 950 large-scale shipments began; warns of prolonged advanced semiconductor shortages",
    "detail": "In his 30 Dec 2026 New Year’s message, Huawei rotating chairman Xu Zhijun said Huawei expected 2026 revenue to exceed 1 trillion yuan, a record; this is a company expectation, not reported full-year results. He listed the start of large-scale shipments of the Ascend 950 series among the year’s achievements. For 2027 he said Huawei must concentrate limited resources on AI factory competitiveness, resolving supply bottlenecks and computing infrastructure, and warned that geopolitical uncertainty will cause shortages of advanced semiconductor manufacturing processes, essential equipment and materials to persist for a long time.",
    "src": "CHOSUNBIZ, published 2026-12-30 5:34 p.m. KST (company New Year’s message)",
    "url": "https://biz.chosun.com/en/en-it/2026/12/30/D2P6D4ZTXFAXHPMUYKLM3PLMNU/"
  },
  {
    "date": "2026-12-30",
    "published_at": "2026-12-30T01:23:00-05:00",
    "layer": "capex",
    "headline": "CNBC / The Information: Oracle arranging to borrow up to $15.7B from Broadcom to buy OpenAI custom Jalapeño chips (reported)",
    "detail": "CNBC reported on 30 Dec 2026 that, according to The Information citing two people familiar with the deal, Oracle has arranged to borrow up to $15.7B from Broadcom to buy OpenAI’s custom Jalapeño chips and could lease those chips to OpenAI. Oracle and Broadcom disclosed matching financing terms in separate regulatory filings, but neither named the counterparty or identified the chips. Oracle said it could draw funds through 29 Mar 2029 at a fixed 5.5% annual interest rate, repaying each draw in quarterly installments over five years, and reported no outstanding borrowings under the agreement as of 30 Nov. The chip purchase itself could exceed the loan amount, according to The Information.",
    "src": "CNBC citing The Information, published 2026-12-30 1:23 a.m. ET (updated 8:33 a.m. ET)",
    "url": "https://www.cnbc.com/2026/12/30/oracle-broadcom-financing-openai-chips.html"
  },
  {
    "date": "2026-12-30",
    "layer": "capex",
    "headline": "Financial Times, via PYMNTS: Five tech giants forecast to spend $1.2T on capital expenditure in 2027, per Visible Alpha (forecast)",
    "detail": "PYMNTS reported on 30 Dec 2026 that the Financial Times, citing a Visible Alpha estimate, expects Amazon, Google, Meta, Microsoft and Oracle to spend a combined $1.2T on capital expenditure in 2027, more than the rest of the S&P 500 combined. The five companies recorded $610B in capital expenditure in the first nine months of 2026, around 45% of the S&P 500’s $1.35T total, according to the FT. The 2027 figure is an analyst estimate, not company guidance.",
    "src": "PYMNTS citing the Financial Times, published 2026-12-30",
    "url": "https://www.pymnts.com/big-tech/2026/tech-giants-2027-capital-spending-could-hit-1-2-trillion/"
  },
  {
    "date": "2026-12-29",
    "published_at": "2026-12-29T12:03:00-05:00",
    "layer": "semis",
    "headline": "Reuters, via Yahoo Finance Canada: Google reportedly expects its 2027 custom AI chip production to roughly match NVIDIA’s (reported)",
    "detail": "Reuters reported on 29 Dec 2026, citing two people familiar with Google’s plans, that Google expects its production volumes at contract chipmakers such as TSMC to roughly match NVIDIA’s in 2027. Another person familiar with the plans said Meta recently agreed to lease most of the 2027 capacity for Google’s TPU chips held by Crux AI, a joint venture backed by Google and Blackstone. Google and Crux AI declined to comment; NVIDIA and Meta did not respond, and TSMC said it does not comment on rumors or individual customers. This is an unconfirmed report, not company guidance.",
    "src": "Reuters via Yahoo Finance Canada, published 2026-12-29 12:03 p.m. ET",
    "url": "https://ca.finance.yahoo.com/news/nvidias-grip-ai-market-loosens-170325386.html"
  },
  {
    "date": "2026-12-29",
    "published_at": "2026-12-29T22:16:00+09:00",
    "layer": "cool",
    "headline": "Naintech, via The Elec: Plans to unveil hybrid thermoelectric AI server rack cooling system at CES 2027",
    "detail": "Naintech said on 29 Dec 2026 that it will unveil its hybrid thermoelectric rack cooling (HTRC) system at CES 2027, scheduled for 6–9 Jan in Las Vegas. The rack-integrated system uses fans and radiators under normal conditions and diverts coolant to a thermoelectric unit when GPU workloads exceed a threshold. At CES, Naintech plans to discuss validating the system’s performance under actual operating conditions with server manufacturers and data center operators.",
    "src": "The Elec, published 2026-12-29 10:16 p.m. KST (company announcement)",
    "url": "https://www.thelec.net/news/articleView.html?idxno=16831"
  },
  {
    "date": "2026-12-29",
    "published_at": "2026-12-29T18:46:00+08:00",
    "layer": "racks",
    "headline": "Inventec, via CNA: Board approves US$60M capital injection for North American AI server expansion; plans US$220M Houston factory renovation",
    "detail": "Inventec disclosed on 29 Dec 2026 that its board approved a US$60M cash capital injection into Inventec US, to be passed on by the same amount to Inventec (USA) Corp., funding new AI server projects, some R&D and production equipment. Separately, Inventec plans US$220M for renovating its Houston factory, including cleanrooms for PCBA processes serving ASIC-related products. These are distinct items, not one combined investment. Source: CNA, 2026-12-29, citing Inventec’s material disclosure.",
    "src": "CNA, published 2026-12-29 6:46 p.m. Taipei / SGT (company disclosure)",
    "url": "https://www.cna.com.tw/news/afe/202612290284.aspx"
  },
  {
    "date": "2026-12-29",
    "published_at": "2026-12-29T18:02:05+08:00",
    "layer": "net",
    "headline": "UDN / Shanghai Securities News: Chinese optical module makers report 800G prices up 10% and 1.6T up 25–30% amid DSP shortages (reported)",
    "detail": "UDN reported on 29 Dec 2026, citing Shanghai Securities News, that Chinese optical communications companies confirmed price increases of 10% for 800G modules and 25–30% for 1.6T modules, attributed to upstream material shortages and rising demand. High-speed DSPs constrained by 3nm and 5nm capacity are a key 1.6T bottleneck. Market participants said the increases were not universal: channel spot and urgent orders are priced higher and vary by customer. This is a supply-chain report, not a uniform official price list.",
    "src": "UDN citing Shanghai Securities News, published 2026-12-29 6:02 p.m. Taipei / SGT",
    "url": "https://udn.com/news/story/7333/9969151"
  },
  {
    "date": "2026-12-28",
    "published_at": "2026-12-28T11:59:00-05:00",
    "layer": "cool",
    "headline": "Munters: Wins record approximately SEK 4.7B data center cooling orders from a U.S. colocation customer",
    "detail": "Munters announced on 28 Dec 2026 that its Data Center Technologies business received orders worth approximately SEK 4.7B for chilled-water computer room air handlers, coolant distribution units and air-cooled chillers from an unnamed U.S. colocation data center company. The orders will be included in Q4 2026 order intake. Production will take place in Texas and Virginia, with deliveries to multiple U.S. data centers from Q1 2028 through Q2 2029.",
    "src": "Munters press release via PRNewswire, published 2026-12-28 11:59 a.m. ET (official)",
    "url": "https://www.prnewswire.com/news-releases/munters-wins-record-orders-for-data-center-equipment-with-a-total-value-of-bsek-4-7--302975389.html"
  },
  {
    "date": "2026-12-28",
    "layer": "memory",
    "headline": "U.S. Department of Defense: Removes CXMT from Section 1260H list of Chinese military companies following appeals court decision",
    "detail": "A Defense Department notice filed for public inspection on 28 Dec 2026 (scheduled Federal Register publication 29 Dec; document dated 23 Dec) says the Deputy Secretary of Defense decided to delist ChangXin Memory Technologies (CXMT) from the Section 1260H list announced on 10 Jun 2026. The decision follows the 18 Aug 2026 ruling of the U.S. Court of Appeals for the D.C. Circuit in Hesai Technology Co. v. Department of Defense. The delisting is without prejudice to relisting CXMT on additional or supplementary grounds; the notice addresses only the Section 1260H list and does not announce changes to Commerce Department export controls.",
    "src": "U.S. Department of Defense, Federal Register public inspection document 2026-26493, filed 2026-12-28 (official)",
    "url": "https://public-inspection.federalregister.gov/2026-26493.pdf"
  },
  {
    "date": "2026-12-27",
    "published_at": "2026-12-27T17:03:34-05:00",
    "layer": "semis",
    "headline": "NBC News: Trump reverses course, says he will not sign Export Controls Modernization Act but will let it become law without his signature",
    "detail": "On 27 Dec 2026, reversing his 24 Dec statement that he would sign the bill, President Trump wrote that he would not sign the Export Controls Modernization Act of 2026, calling it unnecessary and damaging to relations with China, but would allow it to move forward without his signature. NBC News reported that the bill was transmitted to the president on 21 Dec and would automatically become law unless he signed or vetoed it by 1 Jan 2027. The official GovInfo bill record for S.6088, last updated 28 Dec 2026 and checked 30 Dec 2026 SGT, still lists 21 Dec “Presented to President” as its latest action: the bill is not recorded as law.",
    "src": "NBC News, published 2026-12-27 5:03 p.m. EST; corroborated with GovInfo S.6088 bill status",
    "url": "https://www.nbcnews.com/politics/white-house/trump-wont-sign-ai-chip-export-bill-unanimously-passed-cong-rcna616142"
  },
  {
    "date": "2026-12-27",
    "layer": "memory",
    "headline": "SK hynix: Starts early mass production of 8-High 32GB HBM4E for AI",
    "detail": "SK hynix announced on 27 Dec 2026 that it completed development of HBM4E and started early mass production of the 8-High 32GB version, stacking eight 32Gb 1c DRAM dies with a 12nm base die and Advanced MR-MUF packaging. The company says the product exceeds 16Gbps per pin and improves power efficiency by more than 20% versus previous-generation HBM4. The early start supplies production-grade units for qualification by multiple global customers; SK hynix began sampling 12-High 48GB HBM4E in June.",
    "src": "SK hynix Newsroom, published 2026-12-27 (official)",
    "url": "https://news.skhynix.com/en/mass-production-hbm4e/"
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
