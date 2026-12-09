// AI Datacenter Dashboard data. Every figure carries source/url/asOf. null = TBD (not invented).
window.AIDC = {
updated: "2026-12-09",
updated_sgt: "9 Dec 2026, 8:35 AM SGT",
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
whatsNewWeekOf: "2026-12-03",
whatsNewUpdated: "9 Dec 2026, 8:35 AM SGT",
whatsNewEmpty:"No material CapEx/TAM changes since Q3 calls (29–30 Oct 2026).",

comingUp: [
{
  "date": "2026-12-08",
  "event": "Requested deadline for answers to the House Democratic ranking members’ letter on Huang",
  "status": "Requested",
  "note": "The letter dated 24 Nov 2026 asks for responses “as soon as possible, and no later than December 8.” It is a request from the ranking members of Energy and Commerce, Foreign Affairs, Judiciary, and Oversight. It is not a subpoena and not a docketed order. No clock is printed. Reopened on the 9 Dec 2026 SGT morning check, which was still the evening of 8 Dec in Washington. No report that answers had been sent, or had not been sent, was opened. The date had not ended in Washington, so the request is still listed.",
  "src": "House Democratic ranking members’ letter, 2026-11-24",
  "url": "https://democrats-energycommerce.house.gov/sites/evo-subsites/democrats-energycommerce.house.gov/files/evo-media-document/2026.11.24-multi-committee-letter-to-president-trump-re-jensen-huang.pdf"
 },
{
  "date": "2026-12-09",
  "time": "After the US close; call 2:00 p.m. PT / 5:00 p.m. ET (~06:00 10 Dec SGT)",
  "event": "Broadcom Q4 and FY26 results",
  "status": "Confirmed",
  "note": "Broadcom news release dated 9 Nov 2026, reopened 9 Dec 2026. Fiscal fourth quarter and full-year results and business outlook on Wednesday 9 Dec 2026, after the U.S. close. The call is 2:00 p.m. Pacific / 5:00 p.m. Eastern. The page still shows that date.",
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
  "note": "TSMC investor-relations financial calendar, reopened 9 Dec 2026. November 2026 monthly sales are listed for Thursday 10 Dec 2026 at 13:30 Asia/Taipei. The calendar says dates can change. The same page lists December 2026 monthly sales for 8 Jan 2027. That later date is not a separate line here.",
  "src": "TSMC IR financial calendar",
  "url": "https://investor.tsmc.com/english/financial-calendar"
 },
{
  "date": "2026-12-10",
  "event": "Requested appearance by Commerce undersecretary Jeffrey Kessler on export controls",
  "status": "Requested",
  "note": "Not a hearing on the Banking calendar. CNBC, 2 Dec 2026, 11:33 a.m. EST, says Chair Tim Scott on Tuesday requested that Jeffrey Kessler, undersecretary of commerce for industry and security, testify before the committee on 10 Dec. Axios the same day says Scott summoned Kessler to appear 10 Dec. The Senate Banking hearings index, reopened 5 Dec 2026, lists only the 3 Dec Huang hearing. It does not list 10 Dec.",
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
  "time": "After the US close; call 4:00 p.m. CT (~06:00 15 Dec SGT)",
  "event": "Oracle Q2 FY27 results",
  "status": "Confirmed",
  "note": "Oracle Investor Relations release dated 7 Dec 2026, reopened 9 Dec 2026. Second-quarter fiscal 2027 results will be released on Monday 14 Dec 2026, after the close of the market. The conference call and live webcast are at 4:00 p.m. Central Time. The release still shows that date and that clock. The IR events page and the FAQ page were not reopened on 9 Dec. On 8 Dec the events page listed Q2 FY27 Earnings on 14 Dec 2026 at 4:00 p.m. CT, and the FAQ page returned a signup form. On the Q1 FY27 call, Ken Bond had said the results would be announced on 14 Dec 2026 and that any change would be publicly announced. This release is that announcement of the clock. It is not the results.",
  "src": "Oracle IR release, 2026-12-07, reopened 2026-12-09",
  "url": "https://investor.oracle.com/investor-news/news-details/2026/Oracle-Sets-the-Date-for-its-Second-Quarter-Fiscal-Year-2027-Earnings-Announcement/default.aspx"
 },
{
  "date": "2026-12-17",
  "time": "Call 2:30 p.m. Mountain time (~05:30 18 Dec SGT)",
  "event": "Micron fiscal Q1 2027 earnings call",
  "status": "Confirmed",
  "note": "Micron IR release dated 19 Nov 2026, reopened 9 Dec 2026. The call is Thursday 17 Dec 2026 at 2:30 p.m. Mountain time. The release announces the call. It does not say whether the results go out before the call. The page still shows that date.",
  "src": "Micron IR, 2026-11-19",
  "url": "https://investors.micron.com/news/press-release/2026/Micron-Technology-to-Report-Fiscal-First-Quarter-Results-on-December-17-2026/default.aspx"
 },
{
  "date": "2026-12-17",
  "event": "Commerce Secretary Lutnick before Senate Banking on Nvidia export controls (reported; not on the hearings index)",
  "status": "Reported",
  "note": "Not a hearing posted on the committee calendar. CNBC, 2 Dec 2026, 11:33 a.m. EST: Lutnick plans to testify publicly on 17 Dec, a Commerce spokesperson confirmed that, and CNBC quotes a post it attributes to him: “See you on the 17th.” CNBC also says the committee had initially described a sworn closed-door interview. Axios the same day says a Banking Committee spokesperson said the 17 Dec appearance will be a sworn transcribed interview, not the public hearing Chair Tim Scott had requested. The hearings index, reopened 5 Dec 2026, lists only the 3 Dec Huang hearing. It does not list 17 Dec. Public versus closed-door is not settled by a committee page.",
  "src": "CNBC, 2026-12-02 11:33 a.m. EST; Axios, 2026-12-02 (reported; hearings index has no 17 Dec listing)",
  "url": "https://www.cnbc.com/2026/12/02/howard-lutnick-nvidia-china-senate-banking.html"
 },
{
  "date": "2026-12-22",
  "event": "Deadline the Korea Herald attributes to a further $7.6 billion U.S. capital call for the Encinal gas plant (reported; not approved)",
  "status": "Reported",
  "note": "Not an approved transfer and not a plant the 8 Dec account says is under construction. The Korea Herald, published 8 Dec 2026, 16:00:00, zone not printed, says the United States asked on 15 Oct for a further $7.6 billion, with a 22 Dec deadline, and that the Korea-US Strategic Investment Committee is expected to decide later this month. A Finance Ministry official is quoted that the committee has the final decision. No U.S. capital-call document was opened. The same briefing is the What’s new item.",
  "src": "The Korea Herald, published 2026-12-08 16:00:00 (zone not printed; reported deadline, not an approval)",
  "url": "https://www.koreaherald.com/article/10962810"
 }

],
// Array shape {date, headline, detail?, url?, layer?, src?} — aggregated by master dashboard. Optional published_at / published_clock are real publication clocks only. The array is the rolling window as of the SGT stamp (3–9 Dec 2026). url stays null only when a link is not verified.
whatsNewThisWeek: [
{
  "date": "2026-12-09",
  "layer": "power",
  "headline": "Datagrid and Transpower sign a grid agreement for Makarewa: 300 MW of IT load and up to 350 MW (company; not operating)",
  "detail": "A company release, not power that is operating and not a final-investment-decision statement in this release. Datagrid media release, dateline Invercargill, 9 December 2026, no clock: Datagrid and Transpower have signed a Transpower Development Agreement to build a new grid substation connecting the clean AI data-centre campus at Makarewa, Southland, to the national grid, with IT load capacity of 300 MW. The substation will supply the campus’s full power load of up to 350 MW. Datagrid has already paid in full for the major equipment, including four high-voltage power transformers, under a pre-purchase agreement the parties signed in July 2026, and is meeting the full cost of the further connection works. The new 220/33 kV substation will be built on the Makarewa site, connect to the existing 220 kV Invercargill–North Makarewa line, and be owned and operated by Transpower. It will have four 120 MVA transformers, commissioned in stages. A footnote on this release says 360 MVA (about 350 MW) is the N-1 capacity of those four transformers, and that 300 MW is the approximate total IT load, which will draw a maximum of up to 350 MW. Rémi Galasso is quoted that the agreement provides a 360 MVA connection. Transpower construction on site is due to start in early 2027. The first transformer is scheduled for commissioning in late 2027, and the full substation by 2028. The release says the campus will draw on a system it describes as 95 percent renewable, with South Island grid-connected generation 100 percent renewable. Those percentages are the company’s. NZ Herald, 8 Dec 2026, 10:15 p.m., zone not printed, and BusinessDesk, 8 Dec 2026, 9:18 p.m., zone not printed, reported the same agreement. Older posts on the same Datagrid page, including a Meridian stake and a cable project, are not this agreement, and their figures are not used. No megawatt is described as energized.",
  "url": "https://www.datagrid.nz/pr1-rc",
  "src": "Datagrid media release, dateline 2026-12-09 (no clock). NZ Herald, 2026-12-08 10:15 p.m. (zone not printed); BusinessDesk, 2026-12-08 9:18 p.m. (zone not printed). Not operating."
 },
{
  "date": "2026-12-08",
  "published_at": "2026-12-08T17:56:00-05:00",
  "layer": "cool",
  "headline": "Samsung agrees to acquire Modexus for $267.35 a share in cash, about $14.5 billion of equity (company; not closed)",
  "detail": "A signed agreement, not a closed acquisition. Modexus Solutions and Samsung Electronics, press release via PR Newswire, 8 Dec 2026, 17:56 ET: Samsung will acquire Modexus for $267.35 per share in cash, representing an equity value of approximately $14.5 billion. Samsung expects to use cash on hand. The agreement is not subject to a financing condition. Both boards approved it unanimously. On closing, Modexus is to operate as a standalone subsidiary, keep its current management, and keep its headquarters in Southeast Wisconsin. The release describes Modexus as having positions in commercial HVAC and data-centre cooling. Closing needs approval by holders of at least two-thirds of the outstanding Modexus shares entitled to vote, expiry or termination of the Hart-Scott-Rodino waiting period, CFIUS clearance, and other customary conditions. The expected close is mid-calendar 2027. The release does not print a debt figure or a megawatt of cooling capacity. A debt figure seen only in a search snippet was not used.",
  "url": "https://www.prnewswire.com/news-releases/modexus-solutions-and-samsung-announce-definitive-agreement-for-samsung-to-acquire-modexus-for-267-35-per-share-in-cash-302961163.html",
  "src": "Modexus and Samsung press release, PR Newswire, 2026-12-08 17:56 ET (company; not closed)"
 },
{
  "date": "2026-12-08",
  "published_at": "2026-12-08T16:17:00-05:00",
  "layer": "semis",
  "headline": "CNBC: S&P still has Nvidia’s AA rating on CreditWatch negative; the 2031 bond yields 5.684% and five-year CDS is 135.675 bp (market report)",
  "detail": "A market report, not a new S&P action on 8 Dec and not a downgrade. CNBC, Michelle Fox, published 8 Dec 2026, 4:17 p.m. EST. CNBC says S&P Global Ratings put Nvidia’s AA rating on CreditWatch with negative implications in late November, on management and governance risk, and that the watch was still in place. The S&P research update was not reopened for a clock on this check. CNBC says the 4.5% bond due in 2031 was yielding 5.684%, and that the five-year CDS spread was 135.675 basis points, up nearly 7% from the week prior and more than 290% year to date, and down from a 146 close on 20 Nov. Those are CNBC’s prints for 8 Dec. CreditSights analyst Andy Li is quoted that the potential for a one-notch downgrade “is fairly high.” That is his view, not an S&P decision. Gavan Nolan of S&P Global Market Intelligence, which CNBC says is separate from the ratings agency, said a pullback in financing to AI companies would be mildly positive for Nvidia credit and that the larger effect would fall on more leveraged borrowers. J.P. Morgan credit analyst Erica Spear, in a note CNBC dates to Tuesday, is quoted that current spreads do not offer enough compensation for months of scrutiny. CNBC also says CoreWeave announced a $3 billion equity offering on Monday to be bought by Jane Street, expects more than $1.5 billion of additional prepayment from a new customer, and priced a $4.3 billion delayed-draw term loan, and that CoreWeave’s five-year CDS was around 1,155 on Tuesday after topping 1,400 in late November. Those CoreWeave figures are CNBC’s. The CoreWeave release was not opened. No rating is treated as cut.",
  "url": "https://www.cnbc.com/2026/12/08/nvidia-credit-rating-jensen-huang.html",
  "src": "CNBC, published 2026-12-08 4:17 p.m. EST (market report; CreditWatch was placed in late November, not on this date). CoreWeave release not opened."
 },
{
  "date": "2026-12-08",
  "published_at": "2026-12-08T15:40:00+00:00",
  "layer": "capex",
  "headline": "Scottish Government: a draft framework is expected to “significantly limit” large data centres, and five live applications are called in (proposal, not an enacted cap)",
  "detail": "A draft policy plus a call-in of live applications, not an enacted cap and not a refusal of any named site. Scottish Government news release, 8 Dec 2026, 15:40: ministers expect a definition of a green data centre to “significantly limit the number of large scale data centres” being built in Scotland. The release says all five live planning applications for large-scale data centres in the formal planning process have been called in for ministerial determination. A consultation on the draft policy and on a Scottish Public Benefits Framework is open. The release says the consultation runs until 8 June. The consultation page says it is open for 26 weeks and closes on 8 June 2027. The same page asks whether people agree with a draft requirement that proposals be designed for a power usage effectiveness of 1.3 or better, and whether a size threshold should be specified, for example those exceeding 50 MW. Those are consultation questions, not standards in force. A rates supplement on large properties, including large-scale data centres, is described as a consultation next year, not a tax now. The Scottish Parliament official report for 8 Dec 2026 records the minister’s draft tests: exclusive use of renewable or low-carbon energy, energy-efficient design, no prime agricultural land, greenfield land or flood-risk land, minimised water use, reuse of excess heat, and strong social and economic benefits. She said she does not expect decisions on large data centres until the consultation is complete and long-term guidance is in place. That is her expectation under the interim guidance, not a statute. No application is treated as refused, and no campus is treated as cancelled. Consultation: https://consult.gov.scot/planning-architecture/scotlands-national-data-centre-framework/ Parliament: https://www.parliament.scot/chamber-and-committees/official-report/search-what-was-said-in-parliament/meeting-of-parliament-08-12-2026?iob=227457&meeting=20391",
  "url": "https://www.gov.scot/news/scotlands-national-data-centre-framework/",
  "src": "Scottish Government, 2026-12-08 15:40 (draft and call-in, not an enacted cap); consultation page (closes 2027-06-08); Scottish Parliament official report, 2026-12-08"
 },
{
  "date": "2026-12-08",
  "published_at": "2026-12-08T14:10:00+00:00",
  "layer": "capex",
  "headline": "The Verge: Meta says it is ending NDAs that bound state and local officials on data-center sites (company statement, as reported)",
  "detail": "A company statement as reported, not a list of sites and not a change to a permit. The Verge, Emma Roth, posted 8 Dec 2026, 2:10 p.m. UTC. Meta told The New York Times it is eliminating nondisclosure agreements it required government officials to sign for upcoming AI data centers. The quotation is: “Local officials should be able to openly share this information and answer questions from the people they represent. Over the past several weeks, we’ve taken steps to terminate active NDAs with state and local governments across our data center sites and will continue assessing existing NDAs moving forward.” The sentence says steps have been taken to terminate active agreements, and that existing NDAs will continue to be assessed. It does not say every agreement is already ended. The Verge says OpenAI, Microsoft and Amazon similarly ended NDA requirements. The New York Times page was not opened. No campus is named, and no project is treated as cancelled or delayed.",
  "url": "https://www.theverge.com/tech/1051867/meta-drops-ndas-for-ai-data-center-projects",
  "src": "The Verge, posted 2026-12-08 2:10 p.m. UTC, quoting Meta to The New York Times (Times page not opened)"
 },
{
  "date": "2026-12-08",
  "published_at": "2026-12-08T06:51:00-05:00",
  "layer": "racks",
  "headline": "CNBC: sellers are said to be steering two Nvidia B300 server orders of about $75 million each to U.S. data centers (reported)",
  "detail": "Reported, from people familiar with the matter, not an Nvidia allocation and not a new export-control rule. CNBC, Kai Nicol-Schwarz, published 8 Dec 2026, 6:51 a.m. EST, updated 6:59 a.m. EST. Four people described sellers prioritizing U.S. deals. One said manufacturers “insisted” two orders of Nvidia’s B300 servers, worth around $75 million each, go to U.S. clients for deployment in American data centers. CNBC also says those two deals are worth about $150 million combined. That combined figure is the same two orders, not a third deal. Another person said they had seen five to 10 B300 deals in which the seller specified that it only wanted to ship to the United States. CNBC says Nvidia and the Bureau of Industry and Security did not respond. CNBC attributes the commercial pressure to BIS rules that took effect on 19 Nov, under which compliance can be more stringent for Nvidia chip shipments outside the United States. One person said an OEM suggested that shipping outside the United States required BIS authorization that could take months. That is the person’s account of an OEM’s suggestion, not a BIS page opened here. Nick Patience of The Futurum Group told CNBC that a rule exempts U.S.-parented companies in Indonesia, Malaysia, Singapore, Thailand and Brazil if the exporter files monthly reports. No order is treated as delivered, and Nvidia has not confirmed the $75 million figures here.",
  "url": "https://www.cnbc.com/2026/12/08/nvidia-chip-sellers-us-data-centers.html",
  "src": "CNBC, published 2026-12-08 6:51 a.m. EST, updated 6:59 a.m. EST (reported; Nvidia did not comment on the page)"
 },
{
  "date": "2026-12-08",
  "published_at": "2026-12-08T04:42:00-05:00",
  "layer": "power",
  "headline": "Reuters: Japan’s draft plan targets more than 20 GW of additional AI data-centre capacity by fiscal 2035 (draft, not enacted)",
  "detail": "A draft government plan, not an enacted budget and not capacity that is operating. Reuters, Makiko Yamazaki and Mariko Katsumura, dateline Tokyo, 8 Dec. The English reuters.com page returned 401. StreetInsider’s Reuters copy prints 4:42 a.m. EST. Energy News, updated 8 Dec 2026, 5:27 a.m., zone not printed, carries the same copy and labels it Reuters. Japan aims to secure more than 20 gigawatts of additional AI-driven data-centre capacity by fiscal 2035 under a growth strategy announced Tuesday. The implementation plan is part of a 370-trillion-yen ($2.31 trillion) public-private investment initiative, including semiconductors and AI, by fiscal 2040. Under the draft plan, Japan would add more than 10 GW of data-centre capacity by fiscal 2031, up from the 3–4 GW currently, and aims to secure about 15 GW of supporting power infrastructure by 2031, rising to roughly 30 GW by fiscal 2035. Reuters says the final plan is due by year-end, and that public and private investment estimates are still being finalised. The Prime Minister’s Office, 8 Dec 2026 (Reiwa 8), no clock, posts the 11th Japan Growth Strategy Council. The prime minister’s remarks, as read on that page, instruct the minister responsible for power infrastructure to proceed with siting guidance and integrated development of new generation and the grid, on the premise of coexistence with local communities, and over the next five years to secure about 15 GW of power infrastructure, described as what is needed to realise, for the time being, more than 10 GW of AI data-centre investment demand. The same remarks say the growth-strategy action plan is to be compiled within the year. They do not print the more-than-20 GW figure or the roughly-30 GW figure. Those two figures are Reuters’s account of the draft. No project is treated as approved, and no site is treated as cancelled. Prime Minister’s Office: https://www.kantei.go.jp/jp/105/actions/202612/08seichyou.html Energy News: https://energynews.oedigital.com/energy-markets/2026/12/08/japan-targets-20-gw-of-new-ai-data-centre-capacity-by-2035-under-growth-plan",
  "url": "https://www.streetinsider.com/Reuters/Japan+targets+20+GW+of+new+AI+data+centre+capacity+by+2035+under+growth+plan/27447148.html",
  "src": "Reuters, 8 Dec 2026, StreetInsider copy timed 4:42 a.m. EST; Energy News updated 2026-12-08 5:27 a.m. (zone not printed). reuters.com returned 401. Prime Minister’s Office, 2026-12-08 (no clock). Draft plan, not enacted."
 },
{
  "date": "2026-12-08",
  "published_at": "2026-12-08T17:10:00+09:00",
  "layer": "memory",
  "headline": "Money Today: Bernstein sees NAND peaking within six months and DRAM within 12, with HBM’s average price up 2 to 2.2 times next year (forecast)",
  "detail": "A newspaper account of a broker forecast, not a Samsung or SK hynix price. Money Today, Kim Nami, published 8 Dec 2026, 5:10 p.m. KST, updated 10:35 p.m. KST. It says Bernstein said NAND prices could peak within six months and DRAM prices within 12 months, with prices that peak next year gradually normalizing from 2028. The reasons it attributes to Bernstein are weaker demand as some PC and smartphone makers scale back production, and lower purchases by Chinese cloud providers under tighter U.S. export restrictions. On HBM, it says Bernstein expects next year’s prices to rise as suppliers sign new contracts, that HBM4 is expected to reach $4 to $5 per gigabit, nearly double this year’s level, that overall HBM average selling price is projected to rise by 2 to 2.2 times, and that HBM shipments by capacity are expected to grow about 50 percent. Those are Bernstein’s forecasts as Money Today states them. The Bernstein note was not opened. The article also says HSBC forecast an HBM average selling price of $2.2 per gigabit this year, $3.7 next year and $4.8 in 2028. That is HSBC as the paper states it. It says Samsung and SK hynix have effectively sold out next year’s HBM capacity. That line is the article’s, not a company disclosure. DRAMeXchange, as the article cites it, put the average spot price of a 16-gigabit DDR5 chip at $56.83 on 8 Dec, down 5.6 percent from a month earlier, and said the spot price of 512-gigabit TLC NAND had fallen more than 30 percent over the past month. Yonhap, filed 8 Dec 2026, 06:30, zone not printed, reports the same six-month and 12-month peak timing and says Mark Li cut Micron to market perform and the price target to $760 from $1,300, while Samsung and SK hynix kept an outperform view with lower targets. Those target changes are the broker’s, as Yonhap states them. Yonhap: https://www.yna.co.kr/view/AKR20261208011700009",
  "url": "https://www.mt.co.kr/en/industry/2026/12/08/2026120816083047836",
  "src": "Money Today, published 2026-12-08 5:10 p.m. KST, updated 10:35 p.m. KST (Bernstein and HSBC forecasts, reported). Yonhap, filed 2026-12-08 06:30 (zone not printed). The Bernstein note was not opened."
 },
{
  "date": "2026-12-08",
  "published_clock": "2026-12-08T16:00:00",
  "layer": "power",
  "headline": "Seoul is reviewing a U.S. request for a further $7.6 billion for the Encinal, Texas, gas plant (Korea Herald; reported, not approved)",
  "detail": "A ministry briefing as reported, not an approved transfer and not a plant this account says is under construction. The Korea Herald, Im Eun-byel, published 8 Dec 2026, 16:00:00, updated 18:01:48, zone not printed. It says Washington has asked Seoul to remit an additional $7.6 billion by the end of this year for a gas-fired plant in Texas. It says Korea transferred an initial $2.4 billion on 1 Oct for the Encinal project. It describes a $22.3 billion project to build a 6.5-gigawatt gas-fired plant in Encinal to supply nearby AI data centers, with construction scheduled to begin next year and all four phases targeted for 2031–32. The 6.5 gigawatts is the paper’s wording. Min Kyung-seol, director general for international economic affairs at the Finance Ministry, is quoted from a Tuesday briefing that the ministry has received materials on how the $7.6 billion would be used and is reviewing them. The paper says the additional money would cover construction of the first and second phases and major equipment, including gas turbines, for the third and fourth, and that if it is approved the year’s transfers would be $10 billion. It says the United States made the request on 15 Oct, with a 22 Dec deadline, and that the Korea-US Strategic Investment Committee is expected to decide later this month. Min is quoted that the committee has the final decision and that the government would not say in advance that it agrees. Related Companies and NextEra Energy are described as leading development. The paper says Korean companies’ participation is not final. No dollar beyond the $2.4 billion the paper says was transferred on 1 Oct is treated as paid. A Related announcement of the project, dated 30 Sep, was not reopened and is not the source of the $7.6 billion request.",
  "url": "https://www.koreaherald.com/article/10962810",
  "src": "The Korea Herald, published 2026-12-08 16:00:00, updated 18:01:48 (zone not printed). Reported review, not an approval."
 },
{
  "date": "2026-12-08",
  "layer": "memory",
  "headline": "ETNews: Samsung reportedly raised fourth-quarter DRAM prices by about 20% from the prior quarter (reported; contracts not disclosed)",
  "detail": "Reported, from industry sources, not a Samsung price list. ETNews, Kwon Dong-joon, published 8 Dec 2026, no clock. The English page says the article was translated using AI and published after review by the reporter. Citing industry sources on 7 Dec, it says Samsung raised fourth-quarter DRAM prices by about 20% from the previous quarter and is supplying products after signing contracts with major customers. An industry official is quoted that increases vary by product, that prices of major products rose by 15% to more than 20%, and that the increases were particularly steep for HBM and server DRAM. A Samsung official is quoted: “We cannot disclose DRAM supply contract prices,” and “We expect AI-driven memory demand to continue for some time.” The about-20% figure is the sources’ account. Samsung did not confirm it on the page. The article says Samsung previously disclosed, in its third-quarter earnings announcement, that DRAM average selling price had increased by around 20%. That earlier figure is the company’s disclosure as the article describes it, not this quarter’s contract. The article’s figures for earlier 2026 quarters, about 100% in the first, 30% in the second and 20% in the third, are the paper’s account of price increases, not a filing opened here. It says prices of some older general-purpose DRAM, including DDR4, have shown signs of decline. A securities-firm range for fourth-quarter operating profit is an estimate in the article and is not used. TrendForce’s news page the same day, no clock, reports the same ETNews account and the 15% to over 20% range. TrendForce: https://www.trendforce.com/news/2026/12/08/news-samsung-reportedly-raises-4q-dram-prices-by-around-20-qoq-with-hbm-and-server-dram-leading-gains/",
  "url": "https://en.etnews.com/20261208200004",
  "src": "ETNews, published 2026-12-08 (no clock; AI-translated English, reporter-reviewed). TrendForce news page, 2026-12-08 (no clock). Reported. Samsung did not disclose the contracts."
 },
{
  "date": "2026-12-08",
  "layer": "capex",
  "headline": "Bloomberg Intelligence: hyperscaler and neocloud capex growth could slow from about 40% in 2027 to high-single digits in 2028 (forecast)",
  "detail": "A research forecast, not company guidance and not a decision that any campus is cancelled or delayed. Taipei Times, 8 Dec 2026 page, no clock, carrying Bloomberg: capital expenditures by neoclouds such as CoreWeave, Nebius, Nscale and Iren are expected to total US$754.8 billion from next year to 2030, down from a previous forecast of US$1.27 trillion. The same page says capital spending growth for both hyperscalers and neoclouds might slow from about 40 percent next year to “high-single digits” in 2028 because of infrastructure constraints and more challenging financing conditions. It says spending by the largest operators, including Microsoft and Amazon, is expected to come in 11 percent and 2 percent lower respectively, and it gives the election result as Bloomberg Intelligence’s reason for that part of the cut. That is the forecast’s stated assumption. It is not a finding here that a site was cancelled or delayed, and no campus is treated as cancelled or delayed because of an election. Vasu Kasibhotla is quoted: “Funding and delivery constraints are set to curb neocloud expansion through 2030,” with elevated Treasury yields, weaker high-yield credit and credit-default swaps, expensive parent-level unsecured debt, and projects that have slipped because of power, supplier and commissioning problems. Mandeep Singh is quoted that nearly every enabling condition has weakened since mid-2026, and that the outlook and consensus both point to sharply moderating growth after 2027. Data Center Dynamics, Barney Dixon, 7 Dec 2026, no clock, prints the same US$754.8 billion and US$1.27 trillion figures and calls the change roughly 40 percent, attributed to financing, permitting and building challenges. The DCD page opened here does not print the high-single-digit growth sentence. The Bloomberg video page dated 7 Dec was not opened. No figure in this item is a company capex guide.",
  "url": "https://www.taipeitimes.com/News/biz/archives/2026/12/08/2003869052",
  "src": "Taipei Times, 8 Dec 2026 page (no clock), carrying Bloomberg Intelligence (forecast). Data Center Dynamics, 2026-12-07 (no clock), has the dollar revision. Not company guidance. No site is treated as cancelled or delayed."
 },
{
  "date": "2026-12-07",
  "layer": "cool",
  "headline": "Koç Holding agrees to buy 75% of Güntner at a €1.685 billion equity value (company; not closed)",
  "detail": "A signed agreement, not a closed acquisition and not cooling capacity that is operating. Koç Holding, 7 Dec 2026, no clock, dateline Istanbul and Fürstenfeldbruck: it signed an agreement with A-HEAT Allied Heat Exchange Technology AG to acquire an indirect 75% interest in Güntner Group GmbH, based on an equity value of €1.685 billion. A-HEAT keeps 25%. The release quotes chief executive Levent Çakıroğlu that Güntner “is positioned as a key solutions provider to the rapidly growing data center sector in the AI era.” Güntner expects approximately €920 million of revenue in its 2026 financial year. The release says that figure is a management projection from unaudited data. Closing needs shareholder and regulatory approvals and is expected in the first half of 2027. The release states the €1.685 billion as the equity value of the business. It does not state a separate cash figure for the 75% stake, and it does not state a loan amount. Hogan Lovells Cadwalader, 8 Dec 2026, says an agreement was signed on 6 Dec 2026. That is the law firm’s date for the signing. The Koç page dates the announcement 7 Dec.",
  "url": "https://www.koc.com.tr/media-center/latest-news/2026/agreement-to-acquire-a-majority-stake-in-guntner-group",
  "src": "Koç Holding, 2026-12-07 (no clock; company; not closed). Hogan Lovells Cadwalader, 2026-12-08, dates the signing 2026-12-06."
 },
{
  "date": "2026-12-07",
  "published_at": "2026-12-07T17:33:00-05:00",
  "layer": "semis",
  "headline": "BBC and Motley Fool: Nvidia shares fell nearly 6% on Monday after the late 10-Q (closing print; not a new filing)",
  "detail": "A market print, not a new Nvidia filing. The 4 Dec Form 12b-25 is already in this feed and was not reopened for this item. BBC, Rachel Clun: the page did not print an absolute clock when opened 8 Dec 2026. It says Nvidia shares fell Monday by nearly 6% after falling Friday by nearly 8%. The Motley Fool, Robert Izquierdo, 7 Dec 2026, 5:33 p.m. EST, prints the closing tape as of 4:00 p.m. ET: $130.87, down $7.94, or 5.72%, day’s range $126.54 to $132.46. BBC’s “nearly 6%” is that close as the Fool prints it, not a separate figure and not a number rounded here. Nikkei Asia, Katherine Creel, 8 Dec 2026, 05:56 JST, says shares plunged as much as 8.8% on Monday. That is an intraday “as much as,” in a piece timestamped during the US Monday session. The portion opened does not print a closing price, so 8.8% is not used as the close. The Fool says the company said past financials are not expected to require restatement, and that the delayed 10-Q is due by 9 Dec. Those are the Fool’s sentences about the company. A Citigroup target cut the Fool prints, to $190 from $240 with a buy rating, is an analyst target, not guidance.",
  "url": "https://www.bbc.com/news/articles/cmvg2ljp9lrdo",
  "src": "BBC, opened 2026-12-08 (no absolute clock on the page); The Motley Fool, 2026-12-07 5:33 p.m. EST (close as of 4:00 p.m. ET); Nikkei Asia, 2026-12-08 05:56 JST (intraday “as much as,” not the close)"
 },
{
  "date": "2026-12-07",
  "published_at": "2026-12-07T14:17:00-05:00",
  "layer": "semis",
  "headline": "CBS: a 2020 China remedy had confidential clauses, and a readout is said to bar onshoring Mellanox technology (reported)",
  "detail": "A news report, not an Nvidia confirmation and not a new export-control order. CBS News, Josh Boswell, updated 7 Dec 2026, 2:17 p.m. EST; the page says the story was first published at 11:22 a.m. that day. Nvidia, the Chinese government and the Chinese companies did not respond, CBS says. CBS says Nvidia, to obtain approval of the 2020 Mellanox acquisition, entered a legally binding pact with China’s antitrust regulator to keep supplying Nvidia GPU accelerators to the Chinese market, and that two of seven clauses were kept confidential. The public State Administration for Market Regulation notice was not reopened for this check. CBS says one confidential clause, “revealed by the Nvidia chief counsel on Wednesday,” was a promise not to bring the Israeli firm’s technology to America, and later attributes that wording to “a description of what Teter told Congress,” quoting “not to onshore critical technology to the United States.” That is CBS’s account of a readout. It is not a clause quoted from a public order in this check, and Nvidia has not confirmed it here. CBS’s own later paragraphs say Shenzhen filings did not show the pact delivering chips that were banned in China, that it is unclear whether cited H800 chips were bought before or after the US ban, and that the filings do not say how or when those chips were originally sold. Those caveats are part of the report. No violation is treated as found.",
  "url": "https://www.cbsnews.com/news/nvidia-secret-agreement-china-jensen-huang/",
  "src": "CBS News, updated 2026-12-07 2:17 p.m. EST, first published 11:22 a.m. EST (reported; Nvidia did not comment on the page)"
 },
{
  "date": "2026-12-07",
  "published_clock": "2026-12-07T18:49:59",
  "layer": "memory",
  "headline": "Herald Business: Morgan Stanley puts CXMT’s HBM3E start in November at about a 40% yield; Nomura is put near 25% (reported)",
  "detail": "A newspaper account of broker notes, not a CXMT disclosure and not a yield the company has published. The Korea Herald’s Herald Business, Jang Yun-woo, published 7 Dec 2026, 18:49:59, zone not printed. It says Morgan Stanley, in a 5 Dec report, said “CXMT entered mass production of HBM3E in November, with yields understood to be around 40 percent,” and it attributes that quotation to Chinese outlet Kuai Technology and other media. The market had expected 20 to 30 percent, the article says. The Morgan Stanley note was not opened. The article also says Nomura, in a report two days earlier, estimated a post-final-inspection yield of around 25 percent, “according to foreign media reports.” That 25 percent is the article’s attribution, not a Nomura document opened here. It says SK hynix’s yield stands at around 70 percent, and that neither Samsung nor SK hynix discloses HBM3E yields. A Reuters report of 28 Oct, which the article says put the yield at 20 to 30 percent and the performance closer to HBM3, was not reopened. No shipment volume is printed. Mass production at a reported yield is not treated as supply that matches the three incumbent makers.",
  "url": "https://biz.heraldcorp.com/article/10961722",
  "src": "Herald Business, published 2026-12-07 18:49:59 (zone not printed). Reported broker notes. The Morgan Stanley and Nomura documents were not opened."
 },
{
  "date": "2026-12-07",
  "published_at": "2026-12-07T12:25:00-05:00",
  "layer": "capex",
  "headline": "Applied Digital’s subsidiary proposes $1.49 billion of notes for a 150 MW building leased to a Meta subsidiary (company; offering not completed)",
  "detail": "A proposed financing, not a completed sale and not a report that a financing failed. Applied Digital press release, 7 Dec 2026, 12:25 p.m. EST: APLD ComputeCo 4 LLC intends to offer, subject to market conditions and other factors, $1.49 billion aggregate principal amount of senior secured notes due 2031. The release says net proceeds are intended to fund development and construction of a 150 MW critical-IT-load building at Delta Forge 1 in Boyce, Louisiana, to repay any balance on the secured bridge loan entered into on 20 Nov 2026, to fund project accounts including a debt-service reserve, and to pay fees. It says there can be no assurance as to whether, when, or on what terms the offering may be completed. That release does not name the tenant. The Form 8-K dated 7 Dec 2026, Item 8.01, uses the same proceeds sentence and says the building is “currently leased to a subsidiary of Meta Platforms, Inc.” The 8-K does not print a clock. The Meta name is taken from that sentence, not from the press release. No coupon is stated. The notes are not described as sold.",
  "url": "https://ir.applieddigital.com/sec-filings/all-sec-filings/content/0001493152-26-055548/form8-k.htm",
  "src": "Applied Digital press release, 2026-12-07 12:25 p.m. EST (tenant not named); Form 8-K dated 2026-12-07, Item 8.01 (Meta subsidiary). Offering not completed."
 },
{
  "date": "2026-12-07",
  "layer": "capex",
  "headline": "Oracle sets Q2 FY27 results for 14 December after the close, with a 4:00 p.m. CT call (company)",
  "detail": "A scheduling release, not the quarterly results and not a new capex guide. Oracle Investor Relations, 7 Dec 2026, no clock printed on the release: second-quarter fiscal 2027 results will be released on Monday 14 Dec 2026, after the close of the market, and the conference call and live webcast are at 4:00 p.m. Central Time. The IR events page, opened 8 Dec 2026, lists Q2 FY27 Earnings on 14 Dec 2026 at 4:00 p.m. CT. The FAQ page opened the same day returned a signup form and did not display an earnings sentence. This release is what states the time of day. The results themselves are still ahead. The same date is in Coming up.",
  "url": "https://investor.oracle.com/investor-news/news-details/2026/Oracle-Sets-the-Date-for-its-Second-Quarter-Fiscal-Year-2027-Earnings-Announcement/default.aspx",
  "src": "Oracle IR release, 2026-12-07 (no clock); events page opened 2026-12-08. Scheduling notice, not results."
 },
{
  "date": "2026-12-07",
  "layer": "capex",
  "headline": "DayOne: agreement with Abrantes for a Portugal campus, about EUR 5 billion and up to 440 MW (company plan; not operating)",
  "detail": "A company plan, not capacity that is operating. DayOne, 7 Dec 2026, no clock: it signed an agreement with the Municipality of Abrantes for a campus in Pego, its first in Portugal. Total planned investment is approximately EUR 5 billion over the development. Three phases, up to 440 MW of IT capacity, expected ready for service from 2029. The campus is on approximately 82 hectares. DayOne says it has secured renewable energy through long-term supply agreements and will adopt waterless cooling. Construction is currently expected to begin in 2027 and to support up to 2,000 jobs; once fully operational, approximately 450 direct jobs. Those job figures are the company’s expectations. No customer is named, and no megawatt is described as energized.",
  "url": "https://dayonedc.com/markets/dayone-to-build-its-first-data-center-campus-in-portugal-revitalizing-an-industrial-site-in-pego-abrantes",
  "src": "DayOne, 2026-12-07 (no clock). Company plan, not operating capacity."
 },
{
  "date": "2026-12-07",
  "layer": "capex",
  "headline": "Express Computer: Cortex says a Maharashtra MoU signed on 1 Oct is over ₹60,000 crore and over 510 MW (company statement; not a 7 Dec signing)",
  "detail": "A company statement carried by a trade paper, not a campus that is operating and not an agreement signed on 7 Dec. Express Computer, 7 Dec 2026, no clock: Cortex Datacenters Private Limited, a TCG enterprise, has signed an MoU with the Government of Maharashtra for a proposed investment of over ₹60,000 crore for AI data-centre campuses in the Mumbai Metropolitan Region and Pune. Combined capacity over 510 MW. About 4,000 direct and indirect jobs. Phase 1 is scheduled to become operational by September 2028. The article says the MoU was signed on 1 October 2026 at Invest Maharashtra 2026. The 7 Dec date is the article, not the signing. The campuses are described as the first phase of a planned 2 GW. That 2 GW is the company’s ambition in the article, not the capacity of this MoU. The state is to facilitate approvals. No megawatt is described as connected. A government gazette of the MoU was not opened.",
  "url": "https://www.expresscomputer.in/news/cortex-datacenters-to-invest-%E2%82%B960000-cr-in-maharashtra/142106/",
  "src": "Express Computer, 2026-12-07 (no clock), carrying the company statement. MoU date in the article is 2026-10-01."
 },
{
  "date": "2026-12-07",
  "published_clock": "2026-12-07T21:56:00",
  "layer": "capex",
  "headline": "Hindu BusinessLine and IANS: Jeet Adani says Adani will invest about ₹1 lakh crore in Telangana data centres over five years (reported remarks)",
  "detail": "Summit remarks as reported, not a filed project list and not capacity that is operating. The Hindu BusinessLine, G Naga Sridhar, Hyderabad, published 7 Dec 2026 and updated 9:56 p.m., zone not printed. It quotes Jeet Adani at the Invest Telangana Global Summit: “Over next five years, we will invest ₹one lakh crore in data centres in Telangana.” It says he added that this will take Adani’s data-center capacity in the state to 1.5 GW. IANS, 7 Dec 2026, 2:34 p.m., zone not printed, reports him saying the group will invest approximately Rs 1 lakh crore over five years through the joint venture Adani ConneX, targeting 1.5 GW, and that the group is committed to powering that capacity with renewable energy. IANS also quotes him that, as of September 2026, the group had invested over Rs 16,000 crore in the state. That last figure is investment to date in the state as IANS quotes him, not this data-centre plan. The Hindu quotation does not name Adani ConneX; the IANS quotation does. No site list, no start date for construction, and no energized megawatt is in either account.",
  "url": "https://www.thehindubusinessline.com/companies/adani-group-to-invest-1-lakh-cr-in-telangana-for-data-centres/article71786300.ece",
  "src": "The Hindu BusinessLine, published 2026-12-07, updated 9:56 p.m. (zone not printed); IANS, 2026-12-07 2:34 p.m. (zone not printed). Reported remarks."
 },
{
  "date": "2026-12-06",
  "published_clock": "2026-12-06T19:24:00",
  "layer": "power",
  "headline": "Calcalist: Nvidia’s Israel plans are put at more than 200,000 GPUs and over $20 billion, and at 350–500 MW, against a draft 3,000 MW cap (reported; not a new Nvidia release)",
  "detail": "A newspaper account, not a new Nvidia release. Calcalist (CTech), Daniel Shmil, 6 Dec 2026, 19:24, zone not printed. The article says the figures Nvidia released last week are more than 200,000 graphics processors, representing an investment of over $20 billion, and that estimated electricity consumption ranges from 350 to 500 megawatts in total, depending on the number of data centers and the cooling technologies. The more-than-200,000 GPU count is the figure in Nvidia’s 30 Nov 2026 partner announcement. That release was not reopened for this check. The over $20 billion and the 350 to 500 megawatts are this article’s wording. A 30 Nov Calcalist article retrieved in search, and not opened in full, described a potential cost of $20 billion or more as an estimate and said Nvidia had not officially disclosed its direct investment. This 6 Dec article calls the GPU count and the investment figures Nvidia released. It does not quote a Nvidia document for the dollars or the megawatts. They are not used as Nvidia guidance. The article says draft regulations published by the Public Utility Authority (Electricity) would cap total electricity consumption by data centers across Israel at 3,000 megawatts, with an additional 300 megawatts for government needs. An Electricity Authority page was not opened. Citing sources in the data-center industry, the article says most of the facilities in Nvidia’s announcements are already in advanced planning, that applications to connect them have been submitted to Noga, and that electricity supply is not currently expected to be an obstacle. Those are the sources’ expectations, not a Noga decision. A Noga page was not opened. The article quotes Arkady Volozh, chief executive of Nebius, on Monday, describing an initiative that would require 5,000 megawatts. That 5,000 megawatts is his argument. It is not the 350 to 500 megawatt estimate and not a permitted load. The article also reports hearing submissions, including a proposal that developers of large data centers identify renewable supply, and an unnamed energy-sector source arguing for a “bring your own power” model. No project is treated as approved or cancelled.",
  "url": "https://www.calcalistech.com/ctechnews/article/gc2kcryex",
  "src": "Calcalist (CTech), 2026-12-06 19:24 (zone not printed). Reported. Not a new Nvidia release. The 30 Nov Nvidia release was not reopened."
 },
{
  "date": "2026-12-05",
  "published_at": "2026-12-05T08:50:00-05:00",
  "layer": "semis",
  "headline": "CNBC: House transcript shows Huang said he could not recall how many GPUs Megaspeed bought, and that Nvidia’s review found no evidence it diverted chips (reported; transcript not opened)",
  "detail": "CNBC’s account of a transcript, not a transcript this feed opened and not a finding. CNBC, Azhar Sukri, published Sat 5 Dec 2026, 8:50 a.m. EST. CNBC says the transcript of Jensen Huang’s closed-door testimony to the chairs and ranking members of the House Foreign Affairs Committee and the House Select Committee on the Chinese Communist Party was released Friday, and that the appearance was Tuesday. CNBC says the transcript is 253 pages and that Huang said “I do not recall” nearly 140 times and “I don’t know” more than 120 times. Those counts are CNBC’s. CNBC says he told lawmakers he did not know how many graphics processors Megaspeed and its affiliates had bought, could not confirm exactly when Nvidia stopped selling chips to Megaspeed or why it was put on a “no-sell” list, and said “nobody asked me.” CNBC quotes him: “Eventually, we put them on a no-sell list,” and “By the time that they put Megaspeed on a no-sell, they were quite a small customer of ours.” CNBC says he acknowledged “chip diversion and smuggling,” said Nvidia has complied with export control laws, and said an Nvidia compliance investigation found no evidence to substantiate claims that Megaspeed diverted chips. That “no evidence” line is his account of the company’s review, as CNBC reports the transcript, not a government finding. CNBC says lawmakers asked about a May 2026 meeting in Beijing with former Megaspeed executive Alice Huang. The relationship is the subject of the 4 Dec Form 12b-25 item. It is not retold here. No House transcript page was opened.",
  "url": "https://www.cnbc.com/2026/12/05/nvidia-ceo-huang-said-he-couldnt-recall-key-details-about-megaspeed.html",
  "src": "CNBC, 2026-12-05 8:50 a.m. EST (account of a transcript; the transcript was not opened)"
 },
{
  "date": "2026-12-05",
  "layer": "capex",
  "headline": "DealStreetAsia: Danantara’s CEO says a consortium signed an MoU to invest $16.5 billion in Batam data centres, with no Danantara capital (reported remarks)",
  "detail": "Reported remarks, not a Danantara release and not a project this account says is under construction. DealStreetAsia, Marsya Nabila, 5 December 2026, no clock printed: Indonesia’s sovereign wealth fund Danantara has signed a memorandum of understanding with a consortium of investors planning to invest $16.5 billion in data centre infrastructure in Batam, according to chief executive Rosan Roeslani. He spoke to reporters on the sidelines of the New Asia Forum in Bali on Friday. The quotation is: “They are investing $16.5 billion in Batam, and we have already signed an MoU with them.” He said the consortium would fund the investment, with no capital contribution from Danantara, and that the investors would develop the facilities. The article does not name the consortium members in that account. A later passage says Firmus Technologies is also developing a 360 MW campus in Batam. That passage is not stated as this MoU, so its megawatts and offtake figures are not used as terms of the $16.5 billion. Pahala Mansury’s figure of about $194 billion is a forum pipeline of MoUs and letters of interest, not this data-centre investment. No Danantara release was opened.",
  "url": "https://www.dealstreetasia.com/stories/blackstone-data-centre-investment-batam-503149",
  "src": "DealStreetAsia, 2026-12-05 (no clock; reported remarks, not a Danantara release)"
 },
{
  "date": "2026-12-04",
  "layer": "capex",
  "headline": "AirTrunk: plans about US$20 billion of new Japan campuses, around 900 MW of IT capacity (company plan; not operating)",
  "detail": "A company plan, not capacity that is operating. AirTrunk, posted 4 Dec 2026, no clock: plans to invest ~US$20 billion (~JP¥3 trillion) in new developments in Japan that together add around 900 MW of IT capacity. Osaka is ~US$4 billion (~JP¥600 billion) and more than 130 MW. Greater Tokyo is ~US$10 billion (~JP¥1.5 trillion) and 360 MW or more. Those two campuses are in planning, with initial capacity expected from 2029. A regional cluster with a local partner in a GX Strategic Region has a first phase of 400 MW and ~US$6 billion (~JP¥900 billion); the company says locations and partnerships will be announced later. Including these developments, the Japan platform is planned at more than seven campuses and more than 1.4 GW of IT capacity, and the new developments take stated Japan investment to more than US$29 billion as part of a ~US$30 billion roadmap. The tildes are the company’s. No campus in this release is described as energized.",
  "url": "https://airtrunk.com/airtrunk-plans-us20b-for-new-developments-in-japan-under-its-us30b-roadmap/",
  "src": "AirTrunk, posted 2026-12-04 (no clock). Company plan, not operating capacity."
 },
{
  "date": "2026-12-04",
  "published_at": "2026-12-04T21:45:13.000Z",
  "layer": "semis",
  "headline": "NVIDIA: Form 12b-25 says the Q3 FY27 10-Q is late; material weaknesses in financial-reporting controls, and a review of certain controlled-product shipments in Taiwan (company filing)",
  "detail": "Company filing, not a completed 10-Q. NVIDIA Corporation, Form 12b-25, Notification of Late Filing, signed 4 Dec 2026 by Colette M. Kress, executive vice president and chief financial officer. SEC acceptance time 2026-12-04T21:45:13.000Z. The form says NVIDIA is unable to file its Quarterly Report on Form 10-Q for the quarterly period ended 25 Oct 2026 by the prescribed due date without unreasonable effort or expense. Part II (b) is checked: the 10-Q will be filed on or before the fifth calendar day following the prescribed due date. The company’s recent EDGAR submissions list, opened for this check, shows this NT 10-Q and a Form 4 on 4 Dec 2026. It does not show a Form 8-K that day. The narrative says that on 8 Nov 2026, following media reports, the board commenced an independent investigation of president and chief executive Jen-Hsun Huang’s relationship with a former executive of Megaspeed International Pte. Ltd. and whether that relationship resulted in any violation of U.S. law or NVIDIA’s policies, including its Code of Conduct and Conflict of Interest Policy. The independent members of the board retained outside counsel. The investigation is ongoing. It also includes matters related to violations of NVIDIA’s policies by Mr. Huang related to relationships with NVIDIA employees, and by Ajay K. Puri, former executive vice president, worldwide field operations, related to a relationship with a former sales leader at Super Micro Computer, Inc. The investigation is also reviewing whether there have been violations of export control rules. In connection with those matters, NVIDIA identified material weaknesses in its internal control over financial reporting. The form says NVIDIA did not design and maintain an effective control environment as senior management failed to set an appropriate tone at the top, and that senior management failed to report relationships the code and the conflict-of-interest policy require them to self-report. It says the company did not design and maintain effective controls so that information about certain relationships reaches the personnel responsible for financial reporting, including senior financial and accounting executives and the Disclosure Committee, in time for them to evaluate accounting and disclosure implications, including whether related-party disclosures may be required. It also says controls over the evaluation and escalation of Speak Up Hotline reports were not effective: outcomes of prior reports involving the former executive officer were not escalated, and the policy did not specify when such matters must be escalated. The form says these material weaknesses did not result in a misstatement of NVIDIA’s previously issued historical consolidated financial statements, and that they could result in a material misstatement of annual or interim statements that would not be prevented or detected on a timely basis. Following discussions with the audit committee, NVIDIA determined on 3 Dec 2026 that management’s conclusion on the effectiveness of internal control over financial reporting as of 25 Jan 2026, in Item 9A of the fiscal-2026 Form 10-K, should no longer be relied upon; that PricewaterhouseCoopers LLP’s report in that 10-K, insofar as it relates to the effectiveness of that control as of 25 Jan 2026, should no longer be relied upon; and that management’s conclusions on disclosure controls and procedures in that 10-K and in the Form 10-Qs for the quarters ended 26 Apr 2026 and 26 Jul 2026 should no longer be relied upon. NVIDIA says it has discussed these matters with PricewaterhouseCoopers LLP. Under Additional Reviews, the form says NVIDIA is re-evaluating certain shipments of controlled products in Taiwan for compliance with U.S. rules and regulations, and any associated accounting, financial reporting and control implications. It does not name a product, a unit count, a dollar value, or a finding that a shipment violated a rule. It also says NVIDIA is re-evaluating and reviewing its disclosures following recent hearings before U.S. congressional committees. Part IV answers yes to an anticipated significant change in results of operations from the year-ago quarter, and points to Exhibits 99.1, 99.2 and 99.3 of the Form 8-K furnished on 17 Nov 2026. Those exhibits were not reopened for this check, and their figures are not restated here. CNBC, Tobias Burns, published Sat 5 Dec 2026, 3:57 p.m. EST, updated 4:18 p.m. EST, says investors went into the weekend unsettled by the failure to file the 10-Q on time Friday. That article is investor and analyst comment. It is not the source of the control language or the Taiwan sentence. Nikkei Asia and AFP were not opened.",
  "url": "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000095/q3fy27nt10-q.htm",
  "src": "NVIDIA Form 12b-25, signed 2026-12-04; SEC acceptance 2026-12-04T21:45:13.000Z. CNBC, 2026-12-05 3:57 p.m. EST, is investor reaction only. Nikkei Asia and AFP were not opened."
 },
{
  "date": "2026-12-04",
  "published_clock": "2026-12-04T03:33:00",
  "layer": "capex",
  "headline": "Reuters: new US chip-licence rules prompt banks to scrutinise Asia AI data-centre loans, including an up-to-$3.1 billion Zankore facility (reported)",
  "detail": "Reported, from people with knowledge of the matter, not a bank or borrower release. Reuters, Kane Wu, Yantoultra Ngui and Clare Jim, dateline Hong Kong, 4 Dec 2026, as carried by U.S. News, which prints 3:33 a.m. and does not label the zone. A Reuters image identifier on that page reads 2026-12-04T083301Z. The English reuters.com page was not opened. The rules, effective 19 Nov, require licences before certain advanced chips can be exported to Indonesia, Malaysia, Singapore, Thailand and Brazil. In some cases, firms in Asia that provide large amounts of computing power remotely to companies headquartered in China must also obtain licences. Four sources told Reuters that neocloud firms are scrambling to secure licences and that the operators of data centres that host them are seeking clarity. Reuters says the rules have prompted questions from lenders to Indonesian neocloud platform Zankore, which signed an up to $3.1 billion senior term loan facility in September to fund Nvidia-powered GPU and cloud-computing infrastructure. Lenders including Citigroup, ING, Natixis and United Overseas Bank are asking whether the chips can be legally shipped to and used in Indonesia, including for the remote provision of computing power, two of the people said, and are weighing the possibility that U.S. licences are delayed, denied or withdrawn. Reuters says loan syndication has stalled and that Zankore, which it describes as jointly developed by Indosat Ooredoo Hutchison, Nokia and Nvidia, has yet to draw on the facility. It says Zankore, Nvidia, ING and Indosat did not respond, and that representatives for Citi, UOB, Natixis and Nokia declined to comment. Two people said lenders are also questioning whether PaleBlueDot needs a U.S. licence for a South Korean site intended to serve Xiaohongshu. The about $600 million figure is a September Bloomberg report, as Reuters cites it, not a new PaleBlueDot disclosure. PaleBlueDot and Xiaohongshu did not respond, and Brookfield declined to comment, Reuters says. Manoj Purush, managing partner of Reed Smith’s Singapore office, told Reuters that lenders may require borrowers to show they have a U.S. licence before drawing funds to buy chips. Two of the people said lenders may lean toward cancelling a signed but undrawn facility if a neocloud borrower does not secure a licence. Reuters says the additional diligence does not mean lenders are retreating from Asian data-centre financing. It says Nvidia has offered financial guarantees, residual-value support and compute-rental commitments to help some AI labs and cloud and neocloud customers finance data centres and chip purchases. A Natixis report, as Reuters cites it, puts syndicated loans for Southeast Asian data centres at $48 billion since 2023, of which $3.6 billion is the exposure of Chinese and Southeast Asian banks to projects with Chinese owners and tenants. Dealogic, as Reuters cites it, shows borrowers in Asia Pacific raised $36.9 billion for data centres from the start of the year to 2 Dec, the highest annual total since 2021 and up 45% from 2025. Those totals are the cited datasets, not a count of cancelled loans.",
  "url": "https://money.usnews.com/investing/news/articles/2026-12-04/new-us-chip-curbs-prompt-tighter-bank-scrutiny-of-asia-ai-data-centre-financing",
  "src": "Reuters, dateline Hong Kong, 2026-12-04, as carried by U.S. News (3:33 a.m., zone not printed; Reuters image id 2026-12-04T083301Z). People familiar with the matter. The English reuters.com page was not opened."
 },
{
  "date": "2026-12-04",
  "published_clock": "2026-12-04T10:48:00",
  "layer": "capex",
  "headline": "Digitimes and DCD: AWS says a data-center site can be ready in about 12 months, down from about 30 (keynote remarks, reported)",
  "detail": "Keynote remarks as reported, not an AWS press release. Digitimes, Sherri Wang, Taipei, 4 Dec 2026, 10:48, zone not printed on the timestamp. The sentence that loaded says AWS “has shortened the time needed to prepare a data center site to about 12 months after signing a lease through modular construction and factory-based assembly.” The rest of the Digitimes article did not load. Data Center Dynamics, Georgia Butler, 4 Dec 2026, no clock: AWS claims to have reduced the time to build and get data center capacity online from 30 months to 12 months, and to have squeezed out a further 750 MW a year from existing data centers and servers. DCD attributes the account to Matt Wood, chief AI and technology officer, in the re:Invent technical-innovations keynote. Wood said about 50 percent of electrical and mechanical work now happens in factories while the buildings are built, and that rooms come online like software point releases. DCD says AWS claims that in any given week in 2026 it brought online 20 data center rooms, with tens of thousands of AI accelerators, tens of thousands of servers, and hundreds of thousands of optical components. Wood said a 15 percent reduction in EC2 instance-placement fragmentation means more efficient use of capacity without building more servers. Prasad Kalyanaraman, VP of infrastructure services, told DCD the footprint at the end of 2026 will be double the end of 2024. Those are company claims as the two outlets report them. This feed did not open an AWS page that prints the 12-month line or the 750 MW line. The 3 Dec transcript item is the Trainium4 and network passage. It does not include this timeline. DCD: https://www.datacenterdynamics.com/en/news/aws-reduces-data-center-development-timeline-to-12-months/",
  "url": "https://www.digitimes.com/news/a20261204VL217/aws-data-center-capacity-revenue.html",
  "src": "Digitimes, 2026-12-04 10:48 (zone not printed; Taipei byline); Data Center Dynamics, 2026-12-04 (no clock). Keynote remarks, reported, not an AWS release"
 },
{
  "date": "2026-12-04",
  "published_clock": "2026-12-04T05:58:00",
  "layer": "capex",
  "headline": "Reuters, citing the FT: TeraWulf looks to raise about $5 billion in bonds for Hawesville (reported; Reuters could not verify)",
  "detail": "Reported, not a TeraWulf filing. The English reuters.com page returned 401 on a direct open. Boursorama’s page carrying Reuters, 4 Dec 2026, 05:58, zone not printed, is a machine translation, which Reuters says is not guaranteed. It matches the English excerpt retrieved in search. TeraWulf plans to raise about $5 billion through a bond sale to finance data-center projects in Kentucky, the Financial Times reported on Thursday. The high-yield sale is expected to start within days and is structured around Anthropic, which has a data-center lease commitment with TeraWulf, obtaining an investment-grade rating in the near term. Alongside about $1 billion of equity from TeraWulf, the debt would fund three data-center buildings and related power infrastructure on a 250-acre site in Hawesville, Kentucky, the FT said. Reuters could not verify the report. TeraWulf did not immediately respond to a request for comment. The same copy says TeraWulf signed a 20-year lease with Anthropic in July for an AI campus at Hawesville. That July lease is background in the wire. It is not a new contract dated this week, and this copy does not restate a megawatt total or a dollar value for the lease. The English wire’s dateline in the search excerpt was 3 Dec. The Financial Times page was not opened. A later sentence in the translation, about investor enthusiasm in the third quarter, was not used.",
  "url": "https://www.boursorama.com/bourse/actualites/la-societe-terawulf-specialisee-dans-les-centres-de-donnees-pour-l-ia-envisage-de-lever-5-milliards-de-dollars-via-une-emission-obligataire-selon-le-financial-times-855dfbb94973b7265f584152f724b53e",
  "src": "Reuters via Boursorama, 2026-12-04 05:58 (zone not printed; machine translation). Reuters says it could not verify the FT report. The English reuters.com page returned 401."
 },
{
  "date": "2026-12-04",
  "layer": "power",
  "headline": "Solarvest: Amazon Data Services Malaysia is the offtaker on a 20-year, 114 MWac solar-and-storage PPA in Negeri Sembilan (company filing; not yet effective)",
  "detail": "Company filing, not operating power and not a data-center megawatt figure. Solarvest’s Bursa announcement dated 2 Dec 2026: its indirect 51%-owned company, Vesfiel Angelim, signed a 20-year power purchase agreement that day with an unnamed U.S.-headquartered technology company. Vesfiel will design, construct, own, operate and maintain a 114 MWac solar facility and a battery energy storage system in Negeri Sembilan under Malaysia’s Corporate Renewable Energy Supply Scheme, and sell the energy and the environmental attributes. Brookfield CTF Vesfiel Holdings holds the other 49%. The 20-year term starts at the commercial operation date, expected by the end of 2029. The offtaker may extend it twice, for five years each. The agreement becomes effective only after the grid, dispatch, supply and backfeed agreements, a submitted CRESS application, and an unconditional verification letter from the Single Buyer. No dollar value and no battery megawatt-hour figure are in the filing. The reply dated 4 Dec 2026, to a Bursa query dated 3 Dec, names the offtaker as Amazon Data Services Malaysia Sdn. Bhd. It says the project value is not finalised because the engineering, procurement, construction and commissioning contract has not been awarded, that the CRESS application has been submitted, and that the other conditions are not announced as fulfilled. The project cost is to be funded mostly with debt at Vesfiel. Solarvest’s equity share would come from internal funds and debt. Data Center Dynamics, 4 Dec 2026, no clock, reports the same 114 MWac, 20-year term and end-2029 start. A later sentence on that page says the value and exact capacity have not been disclosed. The 114 MWac used here is the 2 Dec filing’s. DCD’s separate claims about an Amazon campus and a land purchase were not in the filings and are not used. The 2 Dec filing: https://www.klsescreener.com/v2/announcements/view/11714678 DCD: https://www.datacenterdynamics.com/en/news/amazon-inks-20-year-malaysian-solar-and-storage-ppa-with-solarvest-and-brookfield/",
  "url": "https://www.klsescreener.com/v2/announcements/view/11715400",
  "src": "Solarvest Bursa reply, dated 2026-12-04 (no clock); Solarvest Bursa announcement, dated 2026-12-02. Data Center Dynamics, 2026-12-04 (no clock). Not yet effective"
 },
{
  "date": "2026-12-03",
  "published_clock": "2026-12-03T13:00:00",
  "layer": "power",
  "headline": "Svenska kraftnät: no new connection decisions for loads of 50 MW or more until 30 June 2027 (grid operator; not a data-center ban)",
  "detail": "Official notice, not a statute and not a cancellation of signed connections. Svenska kraftnät, 3 Dec 2026, 13.00, zone not printed: while it changes the connection process, it will not give connection decisions to large electricity users, except those that create the conditions for new generation matching their use in the right area. The pause runs until 30 June 2027. It covers new preliminary decisions, connection decisions, and material changes to already offered connection agreements, for an individual withdrawal of 50 MW or more, in the whole country. The notice says a large share of applications comes from large data centers, and also from other power-intensive activities. It says the power need matters, not the industry. Studies continue. Signed agreements are not affected. Reserved capacity and a place in the queue are not affected. An applicant who already has a preliminary decision can continue, including a pre-design agreement, but waits if the connection decision itself would fall inside the pause. The operator’s estimate: about 2,750 MW of cases are directly affected, and about a further 6,900 MW may be affected by 30 June 2027. Capacity already allocated, 7,150 MW of new or expanded use planned in service through 2035, is not affected. The queue also holds requests for about 26,700 MW, which the notice says is more than Sweden’s current highest withdrawal of about 25,000 MW. Those megawatt figures are the notice’s. Asked whether this is meant to stop data centers from establishing in Sweden, the notice says no. A user that enables matching new generation can still be connected during the pause if the combined need has been studied. No named site is treated as cancelled.",
  "url": "https://www.svk.se/press-och-nyheter/nyheter/allmanna-nyheter/2026/besked-om-nya-stora-elanslutningar-pausas-for-att-varna-elforsorjningen",
  "src": "Svenska kraftnät, 2026-12-03 13.00 (zone not printed; grid-operator notice, not a data-center ban)"
 },
{
  "date": "2026-12-03",
  "published_at": "2026-12-03T08:00:00-05:00",
  "layer": "power",
  "headline": "ERock: agreement to supply generators for the 486 MW Bryant Ranch load already announced with Vistra (company; not a second campus)",
  "detail": "Company announcement, not a second 486 MW and not power that is operating. ERock, 3 Dec 2026, 8:00 a.m. EST: an agreement with the joint venture of Vistra, Diamondback and Helix Digital Infrastructure to deliver and install ERock generators to support 486 MW of load at the AI campus at Bryant Ranch near Midland, Texas. The agreement includes generators that were in the backlog at the end of the third quarter, and it is an incremental backlog addition for balance of plant and installation. The system will provide bridge power for phase one. If the campus later connects to the grid, the systems are expected to move to backup and dispatchable power. ERock expects to begin installation in mid-2027 and to finish by mid-2028. The 486 MW is to be covered by modular natural-gas RockBlock generators, with additional energy storage. The release says the generators meet the California Air Resources Board distributed-generation standard, with up to 99% lower emissions than diesel. That is the company’s product claim. No contract price is in the release. The 2 Dec Vistra, Diamondback and Helix item is the campus and the power purchase agreement. This item is the generator supply for that same load.",
  "url": "https://ir.erock.com/news-events/press-releases/detail/140/erock-announces-486-mw-agreement-to-supply-onsite-power-for-west-texas-ai-data-center-campus",
  "src": "ERock, 2026-12-03 8:00 a.m. EST (company; same Bryant Ranch load, not a second campus)"
 },
{
  "date": "2026-12-03",
  "layer": "semis",
  "headline": "DCD, citing Bloomberg: Meta is negotiating a five-year lease of about 375 MW of TPU capacity from Crux AI (reported; not signed)",
  "detail": "Reported talks, not a signed lease. Data Center Dynamics, Charlotte Trueman, 3 Dec 2026, no clock, citing Bloomberg: Meta is close to leasing approximately 375 MW of Google TPU capacity from Blackstone-backed Crux AI over five years. DCD says a separate, similar-sized Google Cloud capacity agreement is also in the works. Both deals are thought to be worth tens of billions of dollars. The terms are still being negotiated and are subject to change. Meta, Google and Blackstone declined to comment to Bloomberg. Crux did not reply. DCD says Crux launched in September 2026, is backed by $5 billion from Blackstone, plans to bring 500 MW online in 2027 and to scale to 2 GW, and, according to Bloomberg, has asked banks to raise a $22 billion loan to $29 billion. The Bloomberg page was not opened. No lease is treated as signed, and this account does not say the 375 MW is operating.",
  "url": "https://www.datacenterdynamics.com/en/news/meta-negotiating-deal-with-blackstone-backed-neocloud-crux-ai-to-lease-375mw-of-tpu-capacity-report/",
  "src": "Data Center Dynamics, 2026-12-03 (no clock), citing Bloomberg (reported; Bloomberg page not opened; not signed)"
 },
{
  "date": "2026-12-03",
  "published_at": "2026-12-03T16:00:00-06:00",
  "layer": "semis",
  "headline": "Senate Banking: Huang’s written statement says Nvidia has not sold restricted chips to any customer it believed would divert them; AP says he acknowledged smuggled computers (testimony, not a finding)",
  "detail": "Testimony, not a committee finding and not a charging document. The written statement posted by the Senate Banking Committee, dated 3 Dec 2026, no clock, is Jensen Huang’s: “It is my belief that NVIDIA has not sold restricted chips to any customer it believed was diverting or would divert chips to China.” He writes that he did not believe Megaspeed was diverting chips to China, that Nvidia will keep investigating and will cooperate with government inquiries, and that “no company alone can stop smuggling.” The statement says Nvidia has created a chief compliance officer and a vice president of global intelligence, that the board has established a National Security and Export Control Oversight Committee, and that Fleet Intelligence has been deployed. On Alice Huang he writes that he never provided sensitive or confidential information to her, that he did not believe she was a Chinese intelligence asset, and that he never received a defensive intelligence briefing about her. The statement also says he was unfaithful to his wife. That is his account of personal conduct. It is not a finding about a shipment. Associated Press, Eric Tucker and Christopher Rugaber, updated 4:00 p.m. GMT-6 on 3 Dec 2026: Huang insisted Nvidia has complied with U.S. export-control laws and did not knowingly divert chips to China, and he acknowledged that computers with Nvidia chips have been smuggled into China through a supply chain in which chips from multiple companies are assembled and sold to data centers. AP quotes him: “It’s somewhere down the road, from our customers’ customers’ customer.” The hearings index, reopened for this check, still lists only this 3 Dec hearing for December. It does not list 10 Dec or 17 Dec. The hearing is no longer in Coming up. Written statement: https://www.banking.senate.gov/imo/media/doc/huang_testimony_12-3-26.pdf",
  "url": "https://apnews.com/article/jensen-huang-nvidia-congress-e590c3898a1126c8bdd5f3ecacbaf9df",
  "src": "Huang written statement, Senate Banking Committee, 2026-12-03 (no clock); Associated Press, updated 2026-12-03 4:00 p.m. GMT-6 (testimony, not a finding)"
 },
{
  "date": "2026-12-03",
  "layer": "semis",
  "headline": "AWS technical-innovations keynote, as transcribed: Trainium4 also doubles NeuronLink bandwidth and scales past 1,000 chips (transcript; 10x compute was already in the 1 Dec post)",
  "detail": "A transcript of remarks, not a new AWS blog and not a capex guide. Stock Analysis’s transcript of the re:Invent 2026 Technical Innovations keynote, dated 3 Dec 2026, no clock printed. The speaker says Trainium4 “will be available to you in the second half of next year.” Relative to Trainium3, “Trainium4 delivers 10x the compute performance, 5x the memory bandwidth, twice the memory capacity, and twice the NeuronLink bandwidth.” The 10x compute, 5x memory bandwidth and 2x memory capacity were already in the 1 Dec About Amazon post. The twice-NeuronLink line is this transcript’s. The same passage says last year’s goal was 6x the compute of Trainium3, and that Trainium4 “expands the scale-up domain to support more than 1,000 tightly connected chips in a single system.” On the network, the transcript describes a design called Resilient Network Graphs and a passive device called a ShuffleBox: “it uses no power. It’s 100% passive.” Those are the speaker’s words in the transcript. This feed did not open an AWS page that prints the NeuronLink multiple or the 1,000-chip line. The 1 Dec post remains the company write-up of Trainium3SR, Graviton5 and Nitro v7.",
  "url": "https://stockanalysis.com/stocks/amzn/transcripts/819940-aws-re-invent-2026-technical-innovations-keynote/",
  "src": "Stock Analysis transcript of the re:Invent Technical Innovations keynote, 2026-12-03 (no clock; transcript, not an AWS release)"
 },
{
  "date": "2026-12-03",
  "layer": "net",
  "headline": "HPE: Marvis adds data-center actions for faulty optics and cabling mismatches (company; no new capex figure)",
  "detail": "Company announcement at HPE Discover Barcelona, not a spending guide. HPE newsroom, 3 Dec 2026, no clock printed: new native HPE Marvis actions in the data center include dynamic packet capture, automated remediation for unstable interfaces, faulty optics and cabling mismatches, switch crash analysis, and AI-powered identification of application performance issues. The release says these build on existing actions for routing inconsistencies and configuration mismatches. It also calls the HPE Networking CX7300 “the industry’s first agentic access switch.” That “first” is HPE’s claim. A 0% financing offer on eligible CX and EX switches, in 33 countries, on five-year contracts through 31 Oct 2027, is a promotional offer in the release. It is not a capex figure. The 2 Dec Helios and ProLiant announcements are a separate item.",
  "url": "https://www.hpe.com/us/en/newsroom/press-release/2026/12/hpe-accelerates-secure-self-driving-networking-with-new-agentic-ai-and-security-innovations.html",
  "src": "HPE newsroom, 2026-12-03 (no clock; company; no new capex figure)"
 },
{
  "date": "2026-12-03",
  "layer": "power",
  "headline": "NVIDIA at GTC: Barkley says curtailing data centers 0.5% of the time could open about 100 GW; Eos was offered 9 MW to 11 MW (session remarks)",
  "detail": "Session remarks, not a grid study and not a new power contract. NVIDIA blog, Brian Caulfield, 3 Dec 2026, no clock printed, on a GTC Washington, D.C. spotlight with Warren Barkley and Vladimir Troy. Barkley said about 100 gigawatts of capacity could open up on the U.S. grid if data centers curtailed power 0.5% of the time, about 44 hours a year. Troy compared that with about 50 Hoover Dams, or 100 nuclear plants. Those comparisons are Troy’s. Barkley said that after Eos in Santa Clara showed it could reduce demand on request, Silicon Valley Power offered to raise its capacity by 25%, from about 9 megawatts to 11 megawatts, through its FLIP program, and that 1,000 GPUs there had been idle for lack of power. He also said that at a 100-megawatt site only about 60 megawatts is left for computing after overhead and losses. Troy said systems designed for 45°C coolant can use dry coolers instead of evaporation, and that Switch is already deploying data centers that no longer use evaporative cooling. The blog says GE Vernova completed a simulated test in which its systems and NVIDIA DSX exchanged signals. It names Nebius, Nscale and Verrus, and energy providers including Constellation, ENGIE, Silicon Valley Power and TotalEnergies, as collaborators. No dollar capex figure is in the post. A 1 Dec NVIDIA newsroom note on the same DSX idea is not restated as a second announcement.",
  "url": "https://blogs.nvidia.com/blog/grid-data-centers/",
  "src": "NVIDIA blog, Brian Caulfield, 2026-12-03 (no clock; session remarks, not a measured grid study)"
 },
{
  "date": "2026-12-03",
  "layer": "power",
  "headline": "El Paso Electric: Texas regulators approved the 366 MW McCloud plant for Meta; about $500 million is the newspaper’s account (company, and reported)",
  "detail": "A regulatory approval, then a newspaper account of cost and timing. El Paso Electric, 3 Dec 2026, no clock: the Public Utility Commission of Texas approved the 366-megawatt McCloud Generation Facility. The release says the plant will serve Meta’s data center in Northeast El Paso, that Meta is responsible for the full cost of the plant and the infrastructure needed to serve the data center, and that existing customers will not pay the costs of building or operating McCloud. It says the plant will be built next to the data center and is expected to begin operating in 2027. It does not print a dollar cost, a June date, or a megawatt figure other than 366. The commission’s 3 Dec 2026 open-meeting agenda lists Docket No. 59076, the application to amend the certificate for a 366 MW natural-gas facility, as a final order. The order text was not opened. El Paso Matters, Diego Mendoza-Moyers, 3 Dec 2026, no clock: El Paso Electric estimated McCloud would cost about $500 million to build. The paper says the 366-megawatt plant will supply 225 megawatts to the data center while the utility builds out the grid, will use 813 small gas generators from ERock, will operate separately from the regional grid and supply Meta exclusively for up to five years, and is expected to begin supplying electricity by June 2027. The $500 million, 225 megawatts, 813 generators, five years and June 2027 are the paper’s account. They are not in the company release opened here. The paper’s “more than $10 billion” for the Meta campus is its account of an earlier Meta announcement, not a 3 Dec figure. Agenda: https://ftp.puc.texas.gov/public/puct-info/agency/om/120326Final.pdf",
  "url": "https://www.epelectric.com/news/texas-regulators-approve-el-paso-electrics-mccloud-generation-facility",
  "src": "El Paso Electric, 2026-12-03 (no clock; company); PUC open-meeting agenda, 2026-12-03 (order text not opened); El Paso Matters, 2026-12-03 (no clock; reported cost and June timing)"
 },
{
  "date": "2026-12-03",
  "layer": "semis",
  "headline": "DCD, citing The Information: OpenAI is in talks with SB Energy for about 300 MW of Jalapeño chips at Freebird (reported; not a signed deployment)",
  "detail": "Reported talks, not a contract and not a chip that is installed. Data Center Dynamics, Charlotte Trueman, 3 Dec 2026, no clock, citing The Information: OpenAI is in talks with SoftBank subsidiary SB Energy to deploy around 300 MW of its Jalapeño accelerator at the Freebird data center in Milam County, Texas, which DCD describes as a 1.2 GW Stargate site that SB Energy is building and operating. DCD says SB Energy is in discussions with lenders to borrow billions of dollars, with interest rates thought to be in the high teens and still being finalized. Reuters, as Investing.com carries it, published 1 Dec 2026, 8:41 p.m., zone not printed: OpenAI is in talks to install about 300 megawatts of Jalapeño chips in a data center it will lease from SB Energy, lenders were discussing a rate in the high teens, and Reuters could not immediately verify the report. Reuters says OpenAI, SB Energy and SoftBank did not immediately comment. The Information page was not opened. DCD’s account of an April Texas filing, a $470 million phase-one cost, and an expected 15 Oct completion are earlier filings, not terms of these talks, and DCD says no official announcement has confirmed the facility’s status. No deployment is treated as signed or operating. Reuters via Investing.com: https://www.investing.com/news/stock-market-news/openai-eyes-sb-energy-data-center-for-jalapeno-ai-chips-the-information-reports-5060157",
  "url": "https://www.datacenterdynamics.com/en/news/openai-in-talks-with-sb-energy-for-300mw-jalape%C3%B1o-chip-deployment-at-freebird-data-center-in-texas-report/",
  "src": "Data Center Dynamics, 2026-12-03 (no clock), citing The Information (reported; The Information page was not opened); Reuters via Investing.com, published 2026-12-01 8:41 p.m. (zone not printed)"
 },
{
  "date": "2026-12-03",
  "published_at": "2026-12-03T00:00:00-05:00",
  "layer": "power",
  "headline": "Guardian and Investigate Europe: planned European data centers could add 116 million tonnes of emissions a year if built (investigation; not a forecast that all will be built)",
  "detail": "An investigation’s estimate of announced plans, not a forecast that every site will be built and not company guidance. The Guardian, Ajit Niranjan, Nico Schmidt and Ella Joyner, published 3 Dec 2026, 00:00 EST, last modified 02:05 EST: if developers build almost 800 planned facilities, carbon pollution from data centers could increase eightfold, with an extra 116 million tonnes a year. Existing data centers emit an estimated 17 million tonnes a year, and annual emissions could jump to about 130 million tonnes if the planned projects are built at full capacity. The analysis, led by Investigate Europe with the Guardian and other partners, examined about 2,900 active and planned data centers across 32 countries. The Guardian says it is unlikely that every announced project will be built. Electricity use could rise from an estimated 77 terawatt-hours a year to as much as 733 terawatt-hours if all planned projects are fully built. The analysis does not deduct renewable-energy contracts. Google, as the Guardian quotes a spokesperson, said “its clean energy procurements are not accounted for in this report’s analysis.” The Journal’s methodology note, 2 Dec 2026, 4:57 p.m., says the figures are not forecasts: they assume planned sites are completed and, depending on type, run at 57 to 80 percent of capacity, using 2025 grid factors. A sentence in the Guardian about U.S. midterm data-center ballots was not checked against election results and is not used. The 28 Nov Farciennes stop-work is a separate item. Methodology: https://www.thejournal.ie/data-centre-investigation-methodology-7245767-Dec2026/",
  "url": "https://www.theguardian.com/world/2026/dec/03/ai-datacentres-europe-annual-pollution",
  "src": "The Guardian, published 2026-12-03 00:00 EST, modified 02:05 EST, on an Investigate Europe analysis; The Journal methodology, 2026-12-02 4:57 p.m. (figures are the investigation’s, and are not a build forecast)"
 },
{
  "date": "2026-12-03",
  "published_clock": "2026-12-03T03:44:00",
  "layer": "memory",
  "headline": "Money Today: TrendForce sees 2027 HBM average prices up 122%; Samsung’s rise is put at about 150% (reported forecast, not company guidance)",
  "detail": "A newspaper account of a research forecast, not a Samsung or SK hynix price list. Money Today, Kim Ah-young, input 3 Dec 2026, 03:44, zone not printed on the page. The headline says next year’s HBM price jumps twofold. The body says next year’s HBM average selling price will exceed double this year’s, and, citing TrendForce as of the 2nd, that next year’s HBM average selling price looks set to rise 122% from this year, with HBM4’s share of shipments rising from 31% this year to 51% next year. It says Samsung is understood to have finished price talks for next year’s HBM4, and that Samsung’s HBM average-price rise next year is known to be on the order of 150%. That 150% is the paper’s “known to be,” not a Samsung disclosure. A TrendForce press note dated 29 Sep 2026 said blended HBM ASP was projected to jump 121% year over year. That note is outside this window. The TrendForce product page “4Q26 HBM Market Dynamics and Forecast,” last modified 2026-12-02, was opened for this check. It does not print 122%, or any percentage. The 122% remains Money Today’s account of TrendForce. The public highlights on that page are a separate item. A 1 Dec TrendForce DRAM-revenue note is outside this window. The 122% line was not on the 2 Dec product page opened for this item. This item is that separate Korean report.",
  "url": "https://www.mt.co.kr/industry/2026/12/03/2026120219324029871",
  "src": "Money Today, input 2026-12-03 03:44 (zone not printed; reported forecast, not company guidance)"
 },
{
  "date": "2026-12-03",
  "layer": "power",
  "headline": "Capacity: Hydro Data’s Johnny Lee says Thailand has a power gap of around 10 GW (reported remarks, not an official figure)",
  "detail": "A conference speaker’s remark, not an EGAT or government statistic, and not a project cancellation. Capacity, Saf Malik, 3 Dec 2026, no clock beyond the date: at ITW Asia 2026 in Singapore, Johnny Lee, CEO and chairman of Hydro Data, said Thailand alone has a power gap of around 10 GW, and that developers have to build their own generation because national grids lack the capacity. Lee said Thai law does not allow private transmission lines, so the company plans 2 to 3 GW of solar 300 to 400 km away, pays EGAT to use its high-voltage network, and builds its own substations, batteries and gas generation near the site, plus hydrogen fuel cells for 2N+1 redundancy. Those are his plans as Capacity reports them, not an approved plant. He also said large gas-turbine orders from GE, Siemens and Mitsubishi face waits of five to six years. That wait is his claim. Moderator Virat Patel said none of the paused projects he was describing has been cancelled yet. No project is treated here as cancelled or delayed because of that remark. A $3.7 billion SoftBank figure in the same article was not checked at a company filing and is not used.",
  "url": "https://capacityglobal.com/news/thailands-10gw-power-gap-pushes-ai-data-centres-off-grid/",
  "src": "Capacity, 2026-12-03 (no clock; reported remarks, not an official power-gap figure)"
 },
{
  "date": "2026-12-03",
  "layer": "capex",
  "headline": "S&P Global estimates six hyperscalers could spend more than $1.4 trillion on data centers and AI capex in 2027 (forecast)",
  "detail": "An S&P Global estimate, not company guidance. S&P Global, Martina L. Cheung, president and CEO, 3 Dec 2026, no clock: the six largest hyperscalers could invest more than $1.4 trillion in data centers and AI-related capital expenditure in 2027, and more than $8 trillion cumulatively between 2025 and 2030. Meeting expected data-center buildout demand could require $2.4 trillion in global construction investment between 2026 and 2030, with annual spending climbing to roughly $600 billion by the early 2030s. Data centers are expected to represent 7% of global power consumption by 2035. S&P Global projects data-center copper demand to double to 1.6 million tons by 2035. Those are estimates. They are not the 29 Nov J.P. Morgan figures, which were global AI capex and a Big Five cash-capex total. A sentence in the essay that, after the U.S. midterm elections, more than half of 223 GW of announced but not-yet-under-construction capacity could be subject to new rules is not used. It is not a cited election result, and it is not an enacted rule. No site is treated as cancelled or delayed because of it.",
  "url": "https://www.spglobal.com/en/research-insights/articles/ai-and-the-new-economics-of-innovation",
  "src": "S&P Global, Martina L. Cheung, 2026-12-03 (no clock; forecast, not company guidance)"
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
