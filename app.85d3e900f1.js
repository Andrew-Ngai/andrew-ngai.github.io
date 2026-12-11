(() => {
"use strict";
const CONFIG = {
  name: "Andrew Ngai",
  email: "angai@berkeley.edu",
  linkedin: "https://www.linkedin.com/in/andrewrngai/",
  instagram: "https://www.instagram.com/andrew.ngai_/",
  echotempoSite: "https://echotempo.github.io/",
  appStore: "https://apps.apple.com/app/id6816788315"
};
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const zoom = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--u")) || 1;
let motionPaused = false;
try { motionPaused = localStorage.getItem("motion") === "paused"; } catch (e) {}
const SRC = {
  waymoFleet: "https://techcrunch.com/2026/09/24/waymo-is-scaling-fast-heres-what-the-fleet-data-shows/",
  nbMo: "https://datacenterdynamics.com/en/news/nebius-breaks-ground-on-400-acre-data-center-campus-in-independence-missouri/",
  awsPrice: "https://aws.amazon.com/ec2/pricing/on-demand/",
  nbMsft: "https://www.datacenterdynamics.com/en/news/microsoft-to-use-nebius-gpu-data-centers-in-deal-worth-174bn-over-five-years/",
  nbMeta: "https://www.investing.com/analysis/nebius-27-billion-meta-deal-rewrites-its-revenue-outlook-200676725",
  nbDcd: "https://www.datacenterdynamics.com/en/analysis/becoming-nebius/",
  nbQ2: "https://finance.yahoo.com/technology/ai/articles/nebius-group-nv-nbis-q2-010716755.html",
  nbConc: "https://www.fool.com/investing/2026/10/05/nebius-has-usd40-billion-of-customer-commitments-most-of-it-comes-from-2-customers/",
  nbPrice: "https://www.fool.com/investing/2026/09/27/nebius-is-raising-the-price-of-its-ai-compute-on-oct-1-here-s-what-that-says-about-the-shortage/",
  msftNeo: "https://finance.yahoo.com/news/microsoft-inks-33-billion-deals-191655037.html",
  awsCut: "https://aws.amazon.com/blogs/aws/announcing-up-to-45-price-reduction-for-amazon-ec2-nvidia-gpu-accelerated-instances/",
  h100idx: "https://www.silicondata.com/products/silicon-index/h100",
  rand: "https://www.rand.org/pubs/research_briefs/RBA2849-1.html",
  matmul99: "https://arxiv.org/abs/2007.00072",
  epochCost: "https://arxiv.org/abs/2405.21015",
  attention: "https://arxiv.org/abs/1706.03762",
  llamaLeak: "https://www.deeplearning.ai/the-batch/how-metas-llama-nlp-model-leaked",
  distill: "https://techcrunch.com/2026/02/23/anthropic-accuses-chinese-ai-labs-of-mining-claude-as-us-debates-ai-chip-exports/",
  distill7: "https://thehackernews.com/2026/09/anthropic-says-seven-china-based-ai.html",
  exportCtl: "https://www.aljazeera.com/economy/2026/7/1/us-lifts-restrictions-on-powerful-ai-models-fable-mythos-anthropic-says",
  cowosOut: "https://www.trendforce.com/news/2026/08/05/news-tsmc-reportedly-expands-outsourcing-of-key-cowos-front-end-step-to-osats-amid-rising-nvidia-asic-demand/",
  tglass: "https://www.tomshardware.com/tech-industry/shortages-of-crucial-chip-packaging-material-threatens-ai-accelerator-supply-chains-nittobos-fukushima-plant-is-tripling-capacity-but-itll-take-years-before-market",
  bwWafer: "https://www.datacenterdynamics.com/en/news/first-us-made-nvidia-blackwell-wafer-manufactured-at-tsmcs-arizona-fab/",
  tsmcAp: "https://www.datacenterdynamics.com/en/news/tsmc-updates-roadmap-with-three-new-process-nodes-breaks-ground-on-arizona-packaging-facility/",
  amkor: "https://azbigmedia.com/business/amkor-increases-investment-in-new-arizona-facility-to-12-billion/",
  amkorNv: "https://finance.yahoo.com/technology/ai/articles/amkor-jumps-1-5-billion-124203060.html",
  nv800: "https://developer.nvidia.com/blog/nvidia-800-v-hvdc-architecture-will-power-the-next-generation-of-ai-factories/",
  bloomOracle: "https://investor.bloomenergy.com/press-releases/press-release-details/2026/Bloom-Energy-and-Oracle-Expand-Strategic-Partnership-to-Deploy-up-to-2-8-GW-to-Accelerate-AI-Infrastructure-Build-Out/default.aspx",
  bloomQ2: "https://investor.bloomenergy.com/press-releases/press-release-details/2026/Bloom-Energy-Reports-Record-Second-Quarter-2026-Financial-Results-and-Raises-Full-Year-2026-Guidance/default.aspx",
  bloomCap: "https://www.utilitydive.com/news/bloom-energy-says-its-on-track-for-2-gw-annual-production-capacity/804291/",
  bloomSheet: "https://www.bloomenergy.com/wp-content/uploads/bloom-energy-server-datasheet-feb-2026.pdf",
  bloomDC: "https://www.bloomenergy.com/news/the-new-rules-of-ai-power-report/",
  saII: "https://situational-awareness.ai/from-agi-to-superintelligence/",
  saIIIa: "https://situational-awareness.ai/racing-to-the-trillion-dollar-cluster/",
  openai: "https://openai.com/index/research-acceleration-view-inside-openai/",
  utility: "https://www.utilitydive.com/news/ge-vernova-gas-turbine-backlog-climbs-to-116-gw/826039/",
  nadella: "https://www.tomshardware.com/tech-industry/artificial-intelligence/microsoft-ceo-says-the-company-doesnt-have-enough-electricity-to-install-all-the-ai-gpus-in-its-inventory-you-may-actually-have-a-bunch-of-chips-sitting-in-inventory-that-i-cant-plug-in",
  epoch: "https://epoch.ai/publications/openai-stargate-where-the-us-sites-stand",
  sherwood: "https://sherwood.news/tech/alphabet-amazon-microsoft-meta-plan-more-than-700-billion-on-capex-this-year/",
  wmedia: "https://w.media/ai-infrastructure-demand-pushes-alphabets-2026-capex-guidance-to-us-205-billion/",
  skh: "https://news.skhynix.com/en/q2-2026-business-results/",
  skhQ3: "https://www.koreatimes.co.kr/business/companies/20261028/sk-hynix-logs-record-q3-operating-profit-of-628-bil",
  gevQ3: "https://www.gevernova.com/news/ge-vernova-reports-strong-third-quarter-2026-financial-performance",
  bloomQ3: "https://bloomenergy.com/news/bloom-energy-reports-record-third-quarter-2026-financial-results-and-raises-full-year-2026-guidance/",
  trend: "https://www.trendforce.com/news/2026/06/15/news-tsmc-cowos-supply-demand-gap-reportedly-seen-narrowing-from-20-to-10-by-end-2026-as-capacity-expands/",
  sg: "https://www.hhs.gov/sites/default/files/surgeon-general-social-connection-advisory.pdf",
  stat: "https://www.statnews.com/2023/05/02/loneliness-surgeon-general/",
  moore: "https://www.cs.utexas.edu/~fussell/courses/cs352h/papers/moore.pdf",
  n2: "https://www.techspot.com/news/110755-tsmc-2nm-n2-process-officially-enters-volume-production.html",
  a16: "https://www.trendforce.com/news/2026/04/23/news-tsmc-unveils-latest-roadmap-a12-a13-set-for-2029-without-high-na-euv-a16-volume-production-delayed-to-2027/",
  dcd: "https://www.datacenterdynamics.com/en/analysis/nvidia-gtc-jensen-huang-data-center-rack-density/",
  msft: "https://news.microsoft.com/source/features/innovation/microfluidics-liquid-cooling-ai-chips/",
  saI: "https://situational-awareness.ai/from-gpt-4-to-agi/",
  dgx: "https://www.pny.com/en-eu/nvidia/dgx/b200",
  anthTpu: "https://www.tomshardware.com/tech-industry/artificial-intelligence/anthropic-signs-deal-with-google-cloud-to-expand-tpu-chip-capacity-ai-company-expects-to-have-over-1gw-of-processing-power-in-2026",
  metaTpu: "https://siliconangle.com/2026/02/26/google-meta-reportedly-strike-new-multibillion-dollar-ai-chip-deal/",
  chipwar: "https://en.wikipedia.org/wiki/Chip_War",
  video: "https://youtu.be/o9g49L-MmeE",
  epochTrend: "https://epoch.ai/blog/training-compute-of-frontier-ai-models-grows-by-4-5x-per-year",
  highna: "https://www.techtimes.com/articles/327533/20260915/tsmc-joins-all-four-chipmakers-asml-high-na-euv-eindhoven-campus-breaks-ground.htm",
  n3: "https://en.wikipedia.org/wiki/3_nm_process",
  f13: "https://13f.info/manager/0002045724-situational-awareness-lp",
  scrivner: "https://www.danielscrivner.com/leopold-aschenbrenner-trades-and-holdings-q2-2026/",
  telecom: "https://en.wikipedia.org/wiki/Telecoms_crash",
  saCitadel: "https://cointelegraph.com/markets/citadel-situational-awareness-stock-portfolio-ai-rout-reports",
  capexQ3: "https://www.hl.co.uk/news/ai-hyperscalers-are-expected-to-finish-the-year-spending-a-whopping-828-billion-on-capex",
  capexTrack: "https://walnutinvest.com/stats/ai-capex-statistics",
  h100Nov: "https://rillor.com/insights/h100-rental-price-history-2023-to-2026",
  finBuy: "https://www.salesforce.com/news/press-releases/2026/06/15/salesforce-signs-definitive-agreement-to-acquire-fin",
  finClose: "https://www.salesforce.com/news/?p=95171",
  nbQ3: "https://nebius.com/newsroom/nebius-reports-third-quarter-2026-financial-results",
  nbQ3l: "https://www.sec.gov/Archives/edgar/data/0001513845/000110465926126008/tm2629571d1_ex99-2.htm",
  crmQ3: "https://www.salesforce.com/news/press-releases/2026/12/02/fy27-q3-earnings/",
  crmAwu: "https://letsdatascience.com/news/salesforce-drops-agentforce-arr-from-q3-results-reports-72b-bf781284",
  nowQ3: "https://www.sec.gov/Archives/edgar/data/0001373715/000137371526000092/erq3fy26.htm",
  gevGs: "https://www.gevernova.com/sites/default/files/goldman-sachs-industrials-and-materials-conference-2026-ge-vernova-transcript.pdf",
  bea: "https://www.anthropic.com/engineering/building-effective-agents",
  harness: "https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents",
  cpulse: "https://openai.com/index/introducing-chatgpt-pulse/",
  ap2: "https://cloud.google.com/blog/products/ai-machine-learning/announcing-agents-to-payments-ap2-protocol",
  axios: "https://www.axios.com/2025/09/29/openai-shopping-chatgpt",
  hypo: "https://www.hypotenuse.ai/blog/chatgpts-instant-checkout-the-next-phase-of-agentic-commerce",
  saasNadella: "https://cloudwars.com/ai/apps-apocalypse-bill-mcdermott-joins-satya-nadella-in-saying-ai-agents-will-crush-applications/",
  saasSell: "https://finance.yahoo.com/news/anthropics-ai-tools-deepen-selloff-054551832.html",
  saasHigh: "https://www.thestar.com.my/tech/tech-news/2026/10/06/us-software-stocks-scale-fresh-2026-highs-as-ai-disruption-worries-fade",
  klarna: "https://techcrunch.com/2025/03/04/klarna-ceo-doubts-that-other-companies-will-replace-salesforce-with-ai",
  claudeforce: "https://www.salesforce.com/news/press-releases/2026/08/26/salesforce-and-anthropic-announce-claudeforce/",
  crmQ2: "https://www.thestar.com.my/tech/tech-news/2026/08/27/salesforce-raises-annual-revenue-forecasts-on-ai-product-momentum",
  crmStake: "https://www.nasdaq.com/articles/salesforce-stock-just-soared-thank-anthropic",
  crmCall: "https://www.fool.com/earnings/call-transcripts/2026/08/31/salesforce-crm-q2-2027-earnings-call-transcript/",
  nowQ2: "https://www.sec.gov/Archives/edgar/data/0001373715/000137371526000072/erq2fy26.htm",
  intercom: "https://www.intercom.com/pricing",
  gartner26: "https://www.gartner.com/en/newsroom/press-releases/2026-04-22-gartner-forecasts-worldwide-it-spending-to-grow-13-point-5-percent-in-2026-totaling-6-point-31-trillion-dollars",
  burry: "https://www.streetinsider.com/General+News/Michael+Burry+warns+of+%24176+billion+depreciation+understatement+by+tech+giants/25584209.html",
  burry60s: "https://www.benzinga.com/markets/equities/26/10/62129119/michael-burry-just-pulled-a-1960s-market-bubble-into-nvidias-ai-debate-we-have-all-been-here-before",
  depDj: "https://www.itiger.com/news/2589331119",
  rubin: "https://blogs.nvidia.com/blog/vera-rubin/",
  a100Huang: "https://www.thestreet.com/investing/stocks/jensen-huang-just-answered-michael-burrys-nvidia-bear-case-coreweave",
  a100Val: "https://www.benzinga.com/markets/prediction-markets/26/09/61668402/nvidia-a100-chips-michael-burry-depreciation",
  h100Spike: "https://www.silicondata.com/blog/h100-price-spike",
  semiShort: "https://newsletter.semianalysis.com/p/the-great-gpu-shortage-rental-capacity",
  nbDep: "https://www.sec.gov/Archives/edgar/data/0001513845/000110465926094844/nbis-20260812xex99d1.htm",
  dgxH100: "https://docs.nvidia.com/dgx/dgxh100-user-guide/introduction-to-dgxh100.html",
  qGoogle: "https://www.research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/",
  qForbes: "https://www.forbes.com/sites/digital-assets/2026/03/31/google-finds-quantum-computers-could-break-bitcoin-sooner-than-expected/",
  qEchoes: "https://thequantuminsider.com/2025/10/22/google-quantum-ai-shows-13000x-speedup-over-worlds-fastest-supercomputer-in-physics-simulation/",
  qBoard: "https://quantumzeitgeist.com/quantum-logical-qubit-leaderboard/",
  qCaltech: "https://thisis.caltech.edu/news/caltech-team-sets-record-with-6100-qubit-array",
  qIbm: "https://www.datacenterdynamics.com/en/news/ibm-updates-quantum-computing-roadmap-to-deliver-starling-system-by-2029/",
  qNvq: "https://quantumcomputingreport.com/nvidias-nvqlink-unites-quantum-ecosystem-for-real-time-error-correction/",
  btcExposed: "https://forklog.com/en/news/glassnode-assesses-bitcoin-with-exposed-public-keys",
  nbFrame: "https://betteresearch.com/posts/nebius-investment-framework",
  nbTf: "https://nebius.com/newsroom/nebius-launches-nebius-token-factory-to-deliver-production-ai-inference-at-scale",
  amodeiMlg: "https://www.darioamodei.com/essay/machines-of-loving-grace",
  amodeiAdol: "https://fortune.com/2026/01/27/country-of-geniuses-anthropic-dario-amodei-50-million-nobel-prize-winners/",
  gtc26: "https://siliconangle.com/2026/03/16/ai-inflection-point-nvidias-jensen-huang-outlines-vision-agents-ai-factory-forecasts-big-jump-revenue/",
  googTok: "https://blog.google/innovation-and-ai/sundar-pichai-io-2026/",
  civoWrap: "https://www.civo.com/blog/navigate-london-2026-wrap-up",
  gigatokens: "https://finance.yahoo.com/technology/ai/articles/gigatokens-civo-bring-uk-sovereign-160000930.html",
  nvNames: "https://en.wikipedia.org/wiki/List_of_eponyms_of_Nvidia_GPU_microarchitectures",
  tpuWiki: "https://en.wikipedia.org/wiki/Tensor_Processing_Unit",
  tpu7: "https://docs.cloud.google.com/tpu/docs/tpu7x",
  tpuV4: "https://docs.cloud.google.com/tpu/docs/v4",
  tpuV5p: "https://docs.cloud.google.com/tpu/docs/v5p",
  tpuV6e: "https://docs.cloud.google.com/tpu/docs/v6e",
  tpu8: "https://datacenterdynamics.com/en/news/google-unveils-eighth-generation-tpus-two-dedicated-training-and-inference-chips",
  nvRoad: "https://www.tomshardware.com/tech-industry/semiconductors/nvidia-enterprise-roadmap-rubin-rubin-ultra-feynman-and-silicon-photonics",
  gtcBuy: "https://bizon-tech.com/blog/nvidia-gtc-2026-key-announcements",
  gpuGens: "https://www.baseten.co/inference-engineering/book/03-hardware/gpu-architecture-generations/",
  nvT4: "https://www.nvidia.com/en-us/data-center/tesla-t4/",
  nvA100: "https://www.nvidia.com/en-us/data-center/a100/",
  nvL40s: "https://www.nvidia.com/en-us/data-center/l40s/",
  metaH100: "https://engineering.fb.com/2024/03/12/data-center-engineering/building-metas-genai-infrastructure/",
  b200Toms: "https://www.tomshardware.com/pc-components/gpus/nvidias-next-gen-ai-gpu-revealed-blackwell-b200-gpu-delivers-up-to-20-petaflops-of-compute-and-massive-improvements-over-hopper-h100",
  gb200: "https://www.nvidia.com/en-us/data-center/gb200-nvl72/",
  b300Toms: "https://www.tomshardware.com/pc-components/gpus/nvidia-announces-blackwell-ultra-b300-1-5x-faster-than-b200-with-288gb-hbm3e-and-15-pflops-dense-fp4",
  vrSuper: "https://hothardware.com/news/nvidia-vera-rubin-ai-super-chip-on-stage-gtc",
  ocWiki: "https://en.wikipedia.org/wiki/OpenClaw",
  ocNow: "https://thegenaimagazine.com/openclaw-where-is-it-now-what-people-built-hype-dead",
  ocRedHat: "https://siliconangle.com/2026/10/27/red-hat-openclaw-agents-kubeconna/",
  saIIId: "https://situational-awareness.ai/the-free-world-must-prevail/",
  aiIndex: "https://hai.stanford.edu/ai-index/2026-ai-index-report",
  epochShare: "https://officechai.com/ai/the-uss-share-of-new-compute-has-risen-from-60-in-2024-to-78-in-first-half-of-2026/",
  genesis: "https://www.govinfo.gov/content/pkg/FR-2025-11-28/html/2025-21665.htm",
  phpWiz: "https://www.wiz.io/blog/php2shell-php-rce",
  phpAj: "https://www.aljazeera.com/news/2026/10/22/whats-the-php-coding-flaw-that-could-pull-down-70-percent-of-the-internet",
  plcAi: "https://www.ic3.gov/CSA/2026/260819.pdf",
  altman3: "https://www.theinformation.com/articles/altman-describes-three-endgames-ai-including-one-single-firm-melts-everyone-elses-gpus",
  altmanSI: "https://www.businesstoday.in/technology/news/story/india-well-positioned-to-lead-in-ai-not-just-build-it-but-shape-it-sam-altman-a-sharp-turn-from-his-2023-hopeless-remark-516988-2026-02-19",
  gpuHammer: "https://arxiv.org/abs/2507.08166",
  teeFail: "https://www.securityweek.com/new-attack-targets-ddr5-memory-to-steal-keys-from-intel-and-amd-tees/",
  meltdownPerf: "https://access.redhat.com/articles/3307751",
  stuxnet: "https://www.isis-online.org/uploads/isis-reports/documents/stuxnet_FEP_22Dec2010.pdf",
  uncapped: "https://pocketcasts.com/podcast/uncapped-with-jack-altman/1cb8a9b0-e260-013d-1b09-0acc26574db2/uncapped-33-vlad-tenev-from-robinhood/6b4f8300-adfb-450b-8eb9-29beccba93f0",
  uncappedTx: "https://ulisten.ai/channels/uncapped/robinhoods-vlad-tenev-on-ai-prediction-markets-and-the-futur_3Gh7Yr4n4kA/transcript",
  hoodQ3: "https://investors.robinhood.com/news-releases/news-release-details/robinhood-reports-third-quarter-2026-results",
  hoodQ2: "https://investors.robinhood.com/news-releases/news-release-details/robinhood-reports-second-quarter-2026-results",
  hoodOpts: "https://robinhood.com/us/en/support/articles/360001214663",
  hoodEvt: "https://robinhood.com/us/en/support/articles/event-contracts-overview/",
  hoodJv: "https://robinhood.com/us/en/newsroom/robinhood-prediction-markets-joint-venture",
  zeroCom: "https://fortune.com/2019/10/03/zero-commissions-stock-trading-fees-as-brokerages-drop-wave-consolidation-follow/",
  aaii: "https://www.aaii.com/journal/article/comparison-on-line-discount-brokers-2005",
  schwabFee: "https://www.schwab.com/compare-us",
  revAr: "https://www.revolut.com/en-AT/news/revolut_reports_record_profit_of_2_3bn_for_2025_as_revenue_surges_to_6bn/",
  revVal: "https://sifted.eu/articles/revolut-115-valuation-secondary-share-sale/",
  revOcc: "https://fintech.global/2026/09/09/revolut-clears-us-hurdle-on-path-to-national-bank/",
  revPrimary: "https://www.spglobal.com/market-intelligence/en/news-insights/articles/2026/7/uk-fintech-revolut-must-bulk-up-balance-sheet-to-take-on-traditional-banks-103297538",
  cboe0dte: "https://www.cboe.com/insights/posts/market-metrics-that-matter-derivatives-july-2026-volume-highlights",
  kalshiG: "https://www.institutionalinvestor.com/article/hedge-funds-bet-kalshi",
  kalshiNext: "https://defirate.com/news/kalshi-raises-1b-40b-valuation-pushes-beyond-prediction/",
  polyVal: "https://defirate.com/news/polymarket-21b-valuation-new-funding-round/",
  icePoly: "https://defirate.com/news/ice-posts-record-earnings-doubles-down-polymarket-data-onchain-markets/",
  pmCourts: "https://wjla.com/news/nation-world/conflicting-court-rulings-deepen-fight-over-how-prediction-markets-are-regulated-cftc-commodity-exchange-act-kalshi-polymarket-supreme-court",
  leoVid: "https://www.youtube.com/watch?v=U99ILZc11HE",
  leoTx: "https://thetranscriptdesk.substack.com/p/whos-making-trillions-off-the-ai",
  lc120: "https://www.lightwaveonline.com/home/news/55410716/ethernet-optical-transceiver-set-to-grow-120-in-2026",
  cpoShip: "https://www.trendforce.com/presscenter/news/20260727-13151.html",
  nvCpo: "https://developer.nvidia.com/blog/a-new-era-in-data-center-networking-with-nvidia-silicon-photonics-based-network-switching/",
  elsLite: "https://www.lumentum.com/en/blog/how-optical-connectivity-evolving-scale-out-ai-networks",
  inpShort: "https://www.tomshardware.com/tech-industry/semiconductors/lumentum-ceo-says-the-indium-phosphide-shortage-will-become-worse-than-memory",
  liteSold: "https://www.tikr.com/blog/lumentum-stock-jumps-ai-optical-components-sold-out-2029",
  nvInp: "https://trendforce.com/news/2026/08/06/news-inp-shortage-emerges-as-ai-optical-interconnect-bottleneck/",
  tpuV7: "https://newsletter.semianalysis.com/p/tpuv7-google-takes-a-swing-at-the",
  vbTpu: "https://venturebeat.com/ai/how-googles-tpus-are-reshaping-the-economics-of-large-scale-ai",
  metaTpu: "https://siliconangle.com/2026/02/26/google-meta-reportedly-strike-new-multibillion-dollar-ai-chip-deal/",
  metaAmd: "https://www.freemalaysiatoday.com/category/business/2026/02/27/meta-signs-multi-billion-dollar-deal-to-rent-google-ai-chips",
  oaAmd: "https://openai.com/index/openai-amd-strategic-partnership",
  amdQ3: "https://www.constellationr.com/insights/news/amd-q3-shines-data-center-revenue-nearly-doubles",
  nvTop3: "https://biz.heraldcorp.com/article/10872762",
  tpuAnt: "https://analyticsindiamag.com/global-tech/is-nvidias-golden-ageand-monopolycoming-to-an-end",
  tpuEng: "https://analyticsindiamag.com/global-tech/what-is-protecting-nvidia-from-googles-tpus",
  geak: "https://rocm.blogs.amd.com/artificial-intelligence/kernel-optimization-agent/README.html",
  maxKernel: "https://huggingface.co/papers/2609.04523",
  ccRocm: "https://wccftech.com/the-claude-code-has-managed-to-port-nvidia-cuda-backend-to-rocm-in-just-30-minutes/",
  crsCirc: "https://www.everycrsreport.com/reports/IF13349.html",
  imfCirc: "https://thenextweb.com/news/imf-circular-ai-deals-financial-stability-report",
  semisDown: "https://www.thestar.com.my/tech/tech-news/2026/11/17/shaky-semiconductor-trade-faces-big-week-as-investors-look-for-bottom",
  h100Rent: "https://newsletter.semianalysis.com/p/the-great-gpu-shortage-rental-capacity",
  ant9m: "https://www.calcalistech.com/ctechnews/article/ddyq1vva9",
  antIpo: "https://fortune.com/2026/11/18/anthropic-prices-ipo-83-per-share-1-5-trillion/",
  nvOai30: "https://www.business-standard.com/technology/tech-news/nvidia-30bn-openai-investment-after-shelving-100bn-deal-126022000503_1.html",
  nvBackstop: "https://thenextweb.com/news/nvidia-openai-backstop-halved-13f-spacex-intel",
  kress: "https://www.onmanorama.com/news/world/2026/11/13/colette-kress-cfo-who-challenged-jensen-huang-s-bets-named-nvidia-interim-ceo.html",
  rails: "https://en.wikipedia.org/wiki/American_rails",
  gmac: "https://wardsauto.com/finance-insurance/auto-financing-changed-industry-and-society",
  lucent: "https://tomtunguz.com/nvidia_nortel_vendor_financing_comparison/",
  winstar: "https://www.eweek.com/news/vendor-financing-backfires/",
  andLatent: "https://www.latent.space/p/pmarca",
  andCheeky: "https://cheekypint.substack.com/p/marc-andreessen-and-charlie-songhurst",
  jioEkn: "https://www.ekn.se/en/magazine/digitalisation/record-deal-behind-record-time-5g-rollout-in-india/",
  jioFinn: "https://finnvera.fi/eng/finnvera/newsroom/news/finnvera-guarantees-nokias-5g-deliveries-for-a-large-order-from-indias-leading-telecom-operator-the",
  oaSubs: "https://aimagazine.com/news/openais-billion-users-us-852bn-valuation-and-stargate",
  sagH1: "https://www.techrepublic.com/article/news-humanoid-robot-shipments-chinese-vendors/",
  unitreeH1: "https://www.ehangzhou.gov.cn/2026-08/07/c_298484.htm",
  unitreeR1: "https://www.engadget.com/ai/this-humanoid-robot-can-do-cartwheels-handstands-and-roundhouse-kicks-at-less-than-6000-184500276.html",
  figure39: "https://fortune.com/2026/08/19/unitree-china-dancing-robots-ipo-trading-surge-valuation/",
  ieaEv: "https://www.iea.org/reports/global-ev-outlook-2026/manufacturing-and-trade",
  ieaCells: "https://www.iea.org/news/close-to-30-of-cars-sold-this-year-are-set-to-be-electric-as-countries-and-consumers-respond-to-energy-crisis",
  actBom: "https://thenextweb.com/news/physical-ai-hardest-problem-magnet-not-model-crma-schaeffler",
  motors30: "https://oilprice.com/Energy/Energy-General/Robot-Wars-How-China-Has-the-Robotics-Industry-in-Its-Grip.html",
  teslaLine: "https://driveteslacanada.ca/news/tesla-optimus-production-fremont-20000-week/",
  fccRobots: "https://www.fcc.gov/document/fcc-adds-foreign-produced-power-inverters-and-robots-covered-list",
  mp10x: "https://www.zacks.com/stock/news/2901636/can-mp-materials-scale-magnet-production-to-meet-demand",
  gen0: "https://generalistai.com/blog/gen-0",
  gen1: "https://generalistai.com/blog/gen-1",
  gen1rr: "https://www.therobotreport.com/generalist-introduces-gen-1-general-purpose-model-for-physical-ai/",
  figIndex: "https://figure.ai/news/introducing-index",
  goBig: "https://www.figure.ai/news/project-go-big",
  neoOrder: "https://www.1x.tech/order",
  muskUseful: "https://electrek.co/2026/01/28/musk-admits-no-optimus-robots-are-doing-useful-work-at-tesla-after-claiming-otherwise/",
  llama3: "https://ai.meta.com/blog/meta-llama-3/",
  teslaQ3: "https://techcrunch.com/2026/10/21/tesla-stars-optimus-robot-production-in-california-as-profit-falls-43/",
  optSale: "https://www.rnz.co.nz/news/business/585438/elon-musk-is-betting-tesla-s-future-isn-t-about-cars-at-all",
  waymo2020: "https://www.bloomberg.com/news/articles/2020-10-08/waymo-one-app-offers-driverless-alternative-to-uber-in-arizona",
  waymo500: "https://techcrunch.com/2026/03/27/waymo-skyrocketing-ridership-in-one-chart/",
  waymoQ3: "https://blog.google/company-news/inside-google/message-ceo/alphabet-earnings-q3-2026/",
  waymoRA: "https://techcrunch.com/2026/02/22/techcrunch-mobility-waymo-makes-its-defense/",
  lkKip: "https://www.kiplinger.com/investing/tech-stocks/saasmageddon-survivors-top-software-stocks-to-buy",
  lkSaastr: "https://saastr.com/beyond-the-saaspocalypse-the-winners-and-losers-of-2026-so-far",
  lkIo: "https://io-fund.com/ai-stocks/ai-trends-2026-cybersecurity-stocks-rally",
  lkCrwd: "https://ir.crowdstrike.com/news-releases/news-release-details/crowdstrike-reports-second-quarter-fiscal-year-2027-financial",
  lkCrwdCall: "https://www.webull.com/news/15497781704532992",
  lkZs: "https://www.tikr.com/blog/zscaler-just-made-its-case-at-zenith-live-heres-why-the-ai-fear-driving-its-60-drop-may-be-backwards",
  lkPanwId: "https://www.paloaltonetworks.com/idira/identity-security-landscape-report",
  lkHns: "https://www.helpnetsecurity.com/2026/05/14/2026-identity-security-landscape-report/",
  lkVb82: "https://venturebeat.com/security/machine-identities-outnumber-humans-82-to-1-legacy-iam-cant-keep-up",
  lkGlass: "https://www.anthropic.com/glasswing",
  lkGlassUpd: "https://www.anthropic.com/research/glasswing-initial-update",
  lkArmis: "https://securitybrief.co.uk/story/servicenow-completes-usd-7-75-billion-armis-acquisition",
  lkCyberArk: "https://www.itpro.com/business/acquisition/palo-alto-networks-ceo-hails-the-end-of-identity-silos-as-firm-closes-cyberark-acquisition",
  lkWiz: "https://www.securityweek.com/wiz-joins-google-cloud-as-landmark-acquisition-closes/",
  lkSlack: "https://finance.yahoo.com/news/salesforce-blocks-ai-rivals-using-014746612.html",
  lkNov5: "https://www.morningstar.com/news/marketwatch/20261105219/why-crowdstrike-and-cybersecurity-stocks-got-crunched-in-thursdays-rout",
  waymoOrder: "https://www.thedrive.com/tech/21219/waymo-will-buy-up-to-62000-chrysler-pacificas-for-ride-hailing-service",
  axHorowitz: "https://doi.org/10.1109/ISSCC.2014.6757323",
  axTpu1: "https://arxiv.org/abs/1704.04760",
  axTfGoogle: "https://www.trendforce.com/news/2026/03/20/news-csps-accelerate-asic-push-in-2h26-challenging-nvidia-as-mediatek-guc-alchip-benefit/",
  axToms: "https://www.tomshardware.com/tech-industry/semiconductors/custom-ai-asics-examined-from-broadcom-to-mtia",
  axOmdia: "https://omdia.tech.informa.com/blogs/2026/aug/2028-the-year-of-the-custom-asic-transition",
  axAmznQ1: "https://www.aboutamazon.com/news/company-news/amazon-ceo-andy-jassy-amazon-chips-business-q1-2026-earnings",
  axAmznChips: "https://www.aboutamazon.com/news/aws/amazon-ai-chips-business-history",
  axLpx: "https://tomshardware.com/tech-industry/semiconductors/nvidia-presents-groq-3-lpx-architecture-and-unveils-its-first-third-party-inference-benchmark",
  axGroq: "https://techcrunch.com/2025/12/24/nvidia-acquires-ai-chip-challenger-groq-for-20b-report-says/",
  axGroqRoss: "https://www.ctvnews.ca/business/article/nvidia-to-licence-groq-technology-hire-executives/",
  axMtiaCadence: "https://www.tomshardware.com/tech-industry/semiconductors/meta-reveals-four-new-mtia-chips-built-for-ai-inference",
  axOlympus: "https://www.techrepublic.com/article/news-meta-mtia-450-arke-ai-chip-inference/",
  axJalapeno: "https://openai.com/index/openai-broadcom-jalapeno-inference-chip/",
  axJalTime: "https://hothardware.com/news/openai-broadcom-reveal-jalapeno-ai-chip",
  axDesign: "https://www.csis.org/analysis/billion-dollar-chip-who-can-afford-design-future",
  axAvgo: "https://www.webull.com/news/15511095937917952",
  axNvGw: "https://fourweekmba.com/ai-huang-says-nvidia-now-sells-over-40b-of-gear-per-gigawatt/",
  biUw: "https://www.washington.edu/news/2024/10/31/ai-bias-resume-screening-race-gender/",
  biUwPaper: "https://arxiv.org/abs/2407.20371",
  biGeek: "https://www.geekwire.com/2024/ai-overwhelmingly-prefers-white-and-male-job-candidates-in-new-test-of-resume-screening-bias/",
  biBolukbasi: "https://arxiv.org/abs/1607.06520",
  biMikolov: "https://arxiv.org/abs/1301.3781",
  biOai: "https://openai.com/index/expanding-on-sycophancy/",
  biVb: "https://venturebeat.com/technology/openai-rolls-back-chatgpts-sycophancy-and-explains-what-went-wrong/",
  biSyco: "https://arxiv.org/abs/2310.13548",
  biAnchor: "https://arxiv.org/abs/2505.15392",
  biMiddle: "https://arxiv.org/abs/2307.03172",
  biPersona: "https://www.anthropic.com/research/persona-vectors",
  biAxis: "https://www.anthropic.com/research/assistant-axis",
  biAxisPaper: "https://arxiv.org/abs/2601.10387",
  biAxis275: "https://www.digit.in/features/general/anthropic-assistant-axis-explained-making-ai-more-helpful-in-llms.html",
  biMsj: "https://www.anthropic.com/research/many-shot-jailbreaking",
  rxBcg: "https://www.htworld.co.uk/news/ai/ai-discovered-drugs-achieved-higher-success-rate-than-those-by-humans-study/",
  rxBcgN: "https://healthmanagement.org/c/it/News/clinical-potential-of-ai-in-drug-discovery-and-development",
  rxRento: "https://www.news-medical.net/news/20260910/Generative-AI-driven-drug-Rentosertib-enters-Phase-III-trial-for-idiopathic-pulmonary-fibrosis.aspx",
  rxState: "https://arcinstitute.org/news/virtual-cell-model-state",
  rxIso: "https://www.isomorphiclabs.com/about-us",
  rxIsoC: "https://www.mobihealthnews.com/news/isomorphic-labs-raises-5b-ai-drug-discovery",
  rxVccRes: "https://www.genomeweb.com/node/646871",
  rxOrphan: "https://www.nationalacademies.org/read/27968/chapter/3",
  rxGao: "https://gao.gov/assets/880/875326.pdf",
  rxKj: "https://www.geneticsandsociety.org/article/personalized-gene-editing-helped-one-baby-can-it-be-rolled-out-widely",
  rxKjFda: "https://www.aabb.org/news-resources/news/article/2025/11/19/fda-leaders-propose-new-regulatory-pathway-for-bespoke-therapies",
  rxPm: "https://www.fiercebiotech.com/biotech/fda-illuminates-new-approval-pathway-bespoke-gene-therapies",
  rxOc: "https://profluent.bio/modality/opencrispr",
  rxOcPeer: "https://link.springer.com/article/10.1186/s13073-026-01682-2",
  rxScribe: "https://www.techtarget.com/searchHealthIT/news/366638553/Two-thirds-of-Epic-hospitals-have-adopted-ambient-AI-tools",
  rxPhti: "https://hitconsultant.net/2026/04/13/phti-report-ai-upcoding-trap-ambient-scribes-payer-downcoding/",
  rxPhtiFierce: "https://fiercehealthcare.com/ai-and-machine-learning/ai-speeding-prior-authorizations-while-driving-higher-costs-health-systems",
  rxWiser: "https://www.acponline.org/advocacy/acp-advocate/archive/september-12-2025/cms-introduces-prior-authorization-model-that-incorporates-artificial-intelligence-in-the-process",
  rxWiser31: "https://news.bgov.com/bloomberg-government-news/medicare-ai-pilot-programs-lack-of-details-worries-critics",
  rxKjOne: "https://singularityhub.com/2025/11/18/scientists-race-to-deliver-custom-gene-therapies-for-incurable-diseases-in-weeks-not-years/",
  geKennedy: "https://pubmed.ncbi.nlm.nih.gov/25417146/",
  geGsig: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5352582",
  geHallmarks: "https://pubmed.ncbi.nlm.nih.gov/36599349/",
  geGems: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7611451",
  geTheories: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2601518/table/T1",
  geGompertz: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4360127",
  geEight: "https://www.smithsonianmag.com/smart-news/your-probability-of-dying-doubles-every-eight-years-180948228/",
  geSinclair: "https://eye.hms.harvard.edu/publications/loss-epigenetic-information-cause-mammalian-aging",
  tfFcc: "https://siliconangle.com/2026/11/25/fcc-clears-spacex-to-put-up-to-1-million-starmind-data-centers-in-space/",
  tfQ3call: "https://s21.q4cdn.com/184289198/files/content_files/SpaceX-Third-Quarter-2026-Webcast-Transcript.pdf",
  tfQ3: "https://www.thestandard.com.hk/finance/article/346049/SpaceX-and-Teslas-Terafab-targets-2028-for-volume-chip-production-Musk-says",
  tfPayback: "https://www.constellationr.com/insights/news/spacexs-q3-musk-says-it-could-rent-out-its-ai-compute-several-times-over",
  tfBaron: "https://singjupost.com/?p=65239",
  tfAnnounce: "https://techcrunch.com/2026/03/22/elon-musk-unveils-chip-manufacturing-plans-for-spacex-and-tesla/",
  tfFortune: "https://fortune.com/2026/03/22/musk-terafab-chip-project-tesla-spacex-xai-space-data-center-satellite/",
  tfD3: "https://www.aol.com/articles/musk-says-tesla-spacex-build-120402701.html",
  tfSplit: "https://hothardware.com/news/terafab-mega-ai-chip-factory-will-be-the-largest-ever-built",
  tfNvidia: "https://www.morningstar.com/news/marketwatch/20260824335/spacex-plans-to-put-nvidia-powered-ai-satellites-in-orbit-next-year",
  tfGrimes: "https://gov.texas.gov/news/post/governor-abbott-announces-spacex-expansion-in-grimes-county",
  tfMfg: "https://www.manufacturingdive.com/news/spacex-to-invest-16b-first-phase-terafab-project-grimes-county-texas/827422/",
  tfWiki: "https://en.wikipedia.org/wiki/Terafab",
  tfNikkei: "https://trendforce.com/news/2026/11/09/news-terafab-reportedly-eyes-1m-wafers-monthly-by-2032-with-700k-for-memory-near-samsungs-total-dram-capacity",
  tfMem: "https://www.pcgamer.com/hardware/memory/memory-crisis-and-sky-high-dram-prices-could-run-past-2028-as-samsung-and-sk-hynix-opt-to-minimize-the-risk-of-oversupply",
  tfPeddie: "https://www.jonpeddie.com/news/terafab-tesla-and-spacex-semiconductor-factory/",
  tfArk: "https://cryptobriefing.com/spacex-starship-28-trillion-ai-market-ark/",
  tfIntel: "https://www.forbes.com/sites/jonmarkman/2026/04/10/intel-joins-terafab-to-build-elon-musks-25b-ai-chip-project/",
  tfS1: "https://electrek.co/2026/05/20/spacex-s1-tesla-terafab-macrohard-not-done-deal/",
  tfBernstein: "https://www.tomshardware.com/tech-industry/semiconductors/elon-musks-terafab-semiconductor-project-could-cost-usd5-trillion-bernstein-claims-herculean-effort-would-cost-more-than-70-percent-of-the-total-yearly-us-government-budget",
  tfMs: "https://finance.yahoo.com/news/why-latest-step-elon-musks-170301750.html",
  tfAsml: "https://www.tomshardware.com/tech-industry/semiconductors/asml-lithograpy-roadmap-examined-from-duv-to-hyper-na",
  tfEuv: "https://www.trendforce.com/news/2026-10-21/news-musk-targets-terafab-chip-volume-production-in-3q28-first-sram-test-chip-by-mid-2027/",
  tfGao: "https://www.gao.gov/products/gao-26-109012",
  tfAltman: "https://www.tomshardware.com/tech-industry/artificial-intelligence/sam-altman-fires-back-at-elon-musks-proposal-for-space-based-data-centers-says-orbiting-data-centers-ridiculous-for-now-cites-high-failure-rates-and-cost-as-primary-limiters",
  tfMerger: "https://techcrunch.com/2026/10/20/spacex-and-tesla-boards-form-special-committees-to-review-merger/",
  geFlu: "https://www.cdc.gov/flu/highrisk/65over.htm",
  geThymus: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3791471/",
  geThymus2: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12904209",
  geVax: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3755270",
  geCancer: "https://www.cancer.gov/about-cancer/causes-prevention/risk/age",
  geOlshansky: "https://docs.house.gov/meetings/SY/SY21/20220915/115115/HHRG-117-SY21-Wstate-OlshanskyJ-20220915.pdf",
  geValue: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10154220/",
  geFda: "https://reaganudall.org/sites/default/files/2026-07/073126_Affecting%20the%20Aging%20Trajectory%20Public%20Meeting%20Summary.pdf",
  geTame: "https://www.afar.org/research/TAME/",
  geHorvath: "https://en.wikipedia.org/wiki/Epigenetic_clock",
  geNewLimit: "https://longevity.technology/news/newlimit-restores-youthful-function-to-liver-and-immune-cells/",
  geNewLimitAi: "https://research.contrary.com/report/newlimit",
  geRetro: "https://openai.com/index/accelerating-life-sciences-research-with-retro-biosciences",
  geLife: "https://www.technologyreview.com/2026/01/27/1131796/",
  geLifeDose: "https://www.axios.com/newsletters/axios-future-of-health-care-828915b0-69c2-11f1-a37d-2b74fcee3304",
  fyCogE: "https://siliconangle.com/?p=846143",
  fyCog1b: "https://www.unite.ai/cognition-says-annualized-revenue-run-rate-has-passed-1b/",
  fyFac5: "https://www.thestar.com.my/tech/tech-news/2026/09/16/ai-coding-agent-startup-factory-triples-valuation-to-5-billion-in-latest-funding-round",
  fyFacPr: "https://www.hpcwire.com/aiwire/2026/09/15/factory-raises-200m-at-5b-valuation-to-scale-enterprise-software-platform/",
  fyF2: "https://factory.ai/news/software-factory",
  fyCogD: "https://cognition.ai/blog/series-d",
  fySacra: "https://sacra.com/research/cognition",
  fyBurn: "https://cryptobriefing.com/cognition-900m-arr-800m-cash-burn/",
  fyPrice: "https://www.withorb.com/pricing-atlas/factory",
  fyFpn: "https://factory.ai/news/factory-partner-network",
  fyMkt: "https://factory.ai/news/claude-marketplace",
  fyTb1: "https://factory.ai/news/terminal-bench",
  fyTb21: "https://snorkel.ai/leaderboard/terminal-bench-2-1/",
  mercorBot: "https://www.mercor.com/robotics/",
  mercorD: "https://ventureburn.com/mercor-raises-750-million-series-d-to-train-ai/",
  tpVideo: "https://www.youtube.com/shorts/7U-EYjEC5EI",
  tpVideo2: "https://www.youtube.com/watch?v=eWvMgjFNBSA",
  tpVideo3: "https://www.youtube.com/watch?v=iseM_Sb-ruo",
  tp8t: "https://blog.google/innovation-and-ai/infrastructure-and-cloud/google-cloud/eighth-generation-tpu-agentic-era/",
  tp8tDeep: "https://cloud.google.com/blog/products/compute/tpu-8t-and-tpu-8i-technical-deep-dive",
  tpToms8: "https://www.tomshardware.com/tech-industry/semiconductors/google-splits-its-tpu-into-two-chips-for-the-first-time-with-training-and-inference-variants",
  tpNp8: "https://www.nextplatform.com/compute/2026/11/09/google-rejiggers-tpu-accelerators-for-broader-ai-inference-work/5308534",
  tpArch: "https://docs.cloud.google.com/tpu/docs/system-architecture-tpu-vm",
  tpBf16: "https://cloud.google.com/blog/products/ai-machine-learning/bfloat16-the-secret-to-high-performance-on-cloud-tpus",
  tpIronwood: "https://cloud.google.com/blog/products/compute/inside-the-ironwood-tpu-codesigned-ai-stack",
  tpV4: "https://arxiv.org/abs/2304.01433",
  tpScale: "https://jax-ml.github.io/scaling-book/inference/",
  tpRubin: "https://www.tomshardware.com/pc-components/gpus/nvidia-details-rubin-architectural-optimizations-for-inference-improvements-target-better-performance-and-efficiency-from-the-gpu-to-the-rack",
  tpNvl72: "https://www.networkworld.com/article/4113228/nvidia-launches-network-support-laden-vera-rubin-platform-for-ai-data-centers.html",
  tpLpx: "https://www.theregister.com/2026/03/16/nvidia_lpx_groq_3/",
  tpLpxHc: "https://tomshardware.com/tech-industry/semiconductors/nvidia-presents-groq-3-lpx-architecture-and-unveils-its-first-third-party-inference-benchmark",
  tpGemini: "https://newsletter.semianalysis.com/p/tpuv7-google-takes-a-swing-at-the",
  tpGeminiMoe: "https://www.thestack.technology/google-releases-gemini-3-launches-antigravity-platform/",
  tpAnth1m: "https://www.anthropic.com/news/expanding-our-use-of-google-cloud-tpus-and-services",
  tpAnth35: "https://www.tomshardware.com/tech-industry/broadcom-expands-anthropic-deal-to-3-5gw-of-google-tpu-capacity-from-2027",
  tpMeta: "https://siliconangle.com/2026/02/26/google-meta-reportedly-strike-new-multibillion-dollar-ai-chip-deal/",
  tpPichai: "https://www.theregister.com/2026/04/30/alphabet_google_q1_fy26/",
  tpBx: "https://www.blackstone.com/news/press-releases/blackstone-announces-joint-venture-with-google-to-create-new-tpu-cloud/",
  tpTenPct: "https://dataconomy.com/2026/02/27/meta-signs-multibillion-dollar-deal-to-rent-google-tpus-for-ai-training/",
  tpIronBlog: "https://blog.google/innovation-and-ai/infrastructure-and-cloud/google-cloud/ironwood-tpu-age-of-inference/",
  tpTpu1Pub: "https://research.google/pubs/in-datacenter-performance-analysis-of-a-tensor-processing-unit/",
  tpInferX: "https://newsletter.semianalysis.com/p/tpu-inferencex-full-steam",
  tpDecoder: "https://the-decoder.com/the-mere-existence-of-google-tpus-reportedly-saved-openai-30-on-nvidia-chips/",
  tpAsics: "https://www.tomshardware.com/tech-industry/semiconductors/custom-ai-asics-examined-from-broadcom-to-mtia",
  tpMaia: "https://www.itpro.com/infrastructure/microsoft-unveils-maia-200-accelerator-better-performance-google-amazon",
  tpTrn3sr: "https://www.mobileworldlive.com/ai-cloud/aws-launches-chip-combination-for-faster-ai-replies/",
  tpTrn1: "https://techcrunch.com/2020/12/01/aws-launches-trainium-its-new-custom-ml-training-chip",
};
const BINS = {
  agree:    { label: "Agree",     css: "var(--beat)",   hex: "#6aa8ff" },
  build:    { label: "Build on",  css: "var(--amber)",  hex: "#3fd6c8" },
  push:     { label: "Push back", css: "var(--coral)",  hex: "#f4977a" },
  original: { label: "My read",   css: "var(--violet)", hex: "#d4e3f0" }
};
const ALL_THESES = [
  {
    id: "automate", die: [6, 5], stance: "agree",
    layer: "M", tldr: ["Automate the researcher, not the economy", "OpenAI: 3.1 agent-workdays per human workday. Experiment compute is the speed limit; taste is the scarce input."],
    title: "Automate the researcher, not the economy.",
    h2: "Automate the researcher, | not the economy.",
    short: "Automate the researcher",
    hook: "The fastest path to transformative AI runs through one job. The labs are already on it.",
    ref: { label: "Leopold Aschenbrenner, Situational Awareness, ch. II, “From AGI to Superintelligence” (June 2024)", href: SRC.saII },
    signal: `<blockquote class="pull">We don’t need | to automate everything—|just AI research.</blockquote>
      <p>In 2024 that read like science fiction. On September 6, 2026, OpenAI said it had reached its goal of an “automated research intern” on schedule, and that its research org now logs 3.1 agent-workdays for every human workday.</p>`,
    takes: [
      ["The loop is closing at the intern level.", "Agents already run multi-day, well-scoped research tasks. Getting from intern to researcher is a judgment problem, not a labor problem."],
      ["Experiment compute sets the speed limit.", "Aschenbrenner calls limited compute for experiments probably the most important bottleneck, then argues the loop runs anyway. I think it sets the pace. When agent labor is nearly free, every idea gets tried, and the GPU queue becomes the research queue."],
      ["Taste becomes the scarcest input.", "OpenAI says humans still set priorities and judge results. One researcher with great taste, supervising a hundred agents, is the new unit of a frontier lab."]
    ],
    bet: "Back the tooling for automated research: experiment schedulers, evals that agents can’t game, and verification that lets one person trust a hundred agents’ results.",
    wrong: "Agent-workdays grow 10x and the pace of frontier releases doesn’t change. Then labor was never the bottleneck.",
    receipts: [["Situational Awareness, ch. II", SRC.saII], ["OpenAI, Research acceleration (Sept 2026)", SRC.openai]],
    viz: "automate", echo: { pose: "labcoat", acc: "labcoat", name: "Researcher" }
  },
  {
    id: "agent", die: [-1, 8], stance: "build",
    layer: "A", tldr: ["An agent is a brain with a body", "Model = the brain. Harness = the body: tools, memory, permissions, the confirm button."],
    title: "An agent is a brain with a body.",
    h2: "An agent is | a brain with a body.",
    short: "A brain with a body",
    hook: "The model already knows what you need for the camping trip. The harness decides whether it can go buy it.",
    ref: { label: "Anthropic, “Building effective agents” (December 2024), and its guide to harnesses for long-running agents (November 2025)", href: SRC.bea },
    signal: `<blockquote class="pull">…systems where LLMs | dynamically direct | their own processes | and tool usage.</blockquote>
      <p>That’s Anthropic’s definition of an agent, and it has two halves: a model that decides, and everything around it that lets the decision happen. The model is the brain. The harness, with its tools, memory, permissions and payments, is the body.</p>`,
    takes: [
      ["The brain is ahead of the body.", "Ask any frontier model what to pack for a camping trip and you’ll get a good list. Buying it is the hard part: OpenAI launched in-chat checkout in September 2025 and retired it in March 2026. Even Anthropic’s guide to long-running agents is mostly about the body: progress notes, git and a checklist so each session knows what the last one did."],
      ["The body grows in three steps: ask, anticipate, act.", "Ask works today: say “camping next weekend” and it plans. Anticipate is arriving: ChatGPT Pulse can read a connected calendar overnight and suggest what to do before an upcoming trip. Act is next: it buys, and you approve."],
      ["The confirm button closes the loop.", "Google’s AP2 turns approval into a signed “mandate”: you approve the exact cart, or set rules ahead of time, like buying tickets the moment they go on sale under a price limit. That’s the full circle. The model decides, the harness acts, and you only say yes."]
    ],
    bet: "Back the body. The next wave of agent value is in the harness: permissions and identity for agents, payment mandates, connectors to calendars and stores, and memory that survives between sessions. A better brain makes every body more useful, but only a better body lets it act.",
    wrong: "By 2028, most people still won’t let an agent check out for them, even with a confirm button.",
    receipts: [["Anthropic, Building effective agents (Dec 2024)", SRC.bea], ["Anthropic, Effective harnesses for long-running agents (Nov 2025)", SRC.harness], ["OpenAI, Introducing ChatGPT Pulse (Sept 2025)", SRC.cpulse], ["Google Cloud, Announcing AP2 (Sept 2025)", SRC.ap2], ["Axios on Instant Checkout (Sept 2025)", SRC.axios], ["Hypotenuse on its retirement (2026)", SRC.hypo]],
    viz: "agent", echo: { pose: "trail", acc: "trail", name: "Camper" }
  },
  {
    id: "weights", die: [-6, -5], stance: "agree",
    layer: "S", tldr: ["Weights are the new crown jewels", "A billion-dollar training run in one file. SL5 security is 5+ years away."],
    title: "Weights are the new crown jewels.",
    h2: "Weights are | the new crown jewels.",
    short: "Weights are the crown jewels",
    hook: "A frontier model is a billion-dollar training run boiled down to one file. Copy the file and you skip the race.",
    ref: { label: "RAND, “Securing AI Model Weights” (2024)", href: SRC.rand },
    signal: `<blockquote class="pull">Achieving SL5 | is currently not possible.</blockquote>
      <p>RAND ranks the security of model weights in five levels. Level 5 is the one that stops “top-priority operations conducted by the world’s most capable nation-states.” AI labs told RAND that reaching it would take at least five years and the support of the national security community.</p>
      <p>The most valuable file in tech can’t yet be defended against the people most likely to want it.</p>`,
    takes: [
      ["The math is public. The weights are the secret.", "Each layer of a model takes its input, X, multiplies it by a grid of learned numbers, W, and adds a bias, B:<span class='eq' role='math' aria-label='Output equals W times X plus B'><span class='eq-v'><b>Output</b><small>next word</small></span><span class='eq-s'>=</span><span class='eq-v w'><i>W</i><small>weights</small></span><span class='eq-s'>·</span><span class='eq-v'><i>X</i><small>input</small></span><span class='eq-s'>+</span><span class='eq-v'><i>B</i><small>bias</small></span></span>Chain thousands of these, with a small bend between each so the model can learn curves rather than straight lines, and you have a model. Those multiplications are over 99% of a transformer’s math. The equation is in every textbook. What the money buys is W and B: billions of numbers called weights, nudged over trillions of words until the model gets good at predicting the next token. The biggest training runs cost about 2.4× more each year, on track for about $1 billion per run by 2027. What comes out is one file. A trillion weights at 16 bits each is about 2 TB, small enough for a pocket drive."],
      ["The typing effect is the model working.", "Chatbots stream text because that’s literally how they generate it. The model predicts one token, adds it to everything written so far, and predicts the next one from the whole sequence again. Servers cache the earlier math instead of redoing it, but every word still depends on all the words before it. That loop is all inference is, so whoever holds the weights and enough GPUs holds the capability."],
      ["The race is already working around the vault.", "Meta’s first LLaMA weights leaked online about a week after release in 2023. In February 2026, Anthropic said DeepSeek, Moonshot and MiniMax used more than 24,000 fake accounts and 16 million exchanges to distill Claude’s skills, and by September it had named seven China-based labs. In June, Washington ordered Anthropic to keep foreign nationals, even its own staff, off its two most powerful models, citing national security, then lifted the order weeks later once Anthropic agreed to security conditions."]
    ],
    bet: "Frontier weights get treated like fissile material: a national asset with government-grade protection. Expect SL4 and SL5 data centers built with the national security community, confidential computing down to the GPU, insider-risk programs, and anti-distillation detection as a standard product. Back the companies that make weights hard to steal and capabilities hard to copy.",
    wrong: "By 2028, open or distilled models match the frontier within months without any stolen weights, so locking down one file stops mattering.",
    receipts: [["RAND, Securing AI Model Weights (2024)", SRC.rand], ["Epoch AI on training costs (Cottier et al.)", SRC.epochCost], ["Vaswani et al., Attention Is All You Need (2017)", SRC.attention], ["Ivanov et al., Data Movement Is All You Need (2021): matrix multiplies are over 99% of a transformer layer’s math", SRC.matmul99], ["The Batch on the LLaMA leak (2023)", SRC.llamaLeak], ["TechCrunch on distillation (Feb 2026)", SRC.distill], ["The Hacker News on seven labs (Sept 2026)", SRC.distill7], ["Al Jazeera on the export controls (July 2026)", SRC.exportCtl]],
    viz: "weights", echo: { pose: "guard", acc: "guard", name: "Keeper" }
  },
  {
    id: "ooms", die: [0, 0], stance: "build",
    layer: "I", tldr: ["The computer is now the building", "Every OOM lands somewhere physical. Back the glue: optics + power delivery."],
    title: "The computer is now the building.",
    h2: "The computer is | now the building.",
    short: "The computer is the building",
    hook: "Aschenbrenner counts the OOMs to AGI. I count where they physically land, from chip to campus.",
    ref: { label: "Leopold Aschenbrenner, Situational Awareness, ch. I, “From GPT-4 to AGI: Counting the OOMs” (June 2024)", href: SRC.saI },
    signal: `<blockquote class="pull">AGI by 2027 | is strikingly plausible.</blockquote>
      <p>His method is to count orders of magnitude (OOMs) of effective compute. GPT-2 (2019) was a preschooler and GPT-4 (2023) a smart high schooler, about 4.5 to 6 OOMs apart. He expects another jump that size by 2027, and treats AGI as the starting line, not the finish line.</p>`,
    takes: [
      ["Every OOM has to live somewhere.", "Compute comes in five nested levels: a chip (about 1 kW), a server (14.3 kW for eight Blackwell GPUs), a rack (about 120 kW for Nvidia’s GB200 NVL72), a cluster, and a campus (Stargate Abilene is planned for 1.2 GW). Chip to campus is about six OOMs of power."],
      ["The product keeps climbing a level.", "Nvidia’s flagship is now a 72-GPU rack, not a chip. The next unit of competition is the building, where networking and power decide how much of the compute is usable."],
      ["The vertical stacks are opening up.", "Google designs its TPUs from chip to data center, and now rents them to outside labs at scale: Anthropic signed for up to a million in 2025, and Meta signed a multibillion-dollar deal in 2026. Nvidia sells the general-purpose version to everyone."]
    ],
    bet: "Back the glue between levels: networking and optical interconnect, power delivery inside the building, and software that keeps a whole campus busy. I expect each new OOM to make the glue a bigger share of the bill.",
    wrong: "A single rack can train a frontier model by 2028, so the frontier stops climbing levels.",
    receipts: [["Situational Awareness, ch. I", SRC.saI], ["DGX B200 specs", SRC.dgx], ["DCD on rack density (Mar 2025)", SRC.dcd], ["Epoch AI on Stargate (Apr 2026)", SRC.epoch], ["Tom’s Hardware on Anthropic’s TPUs (Oct 2025)", SRC.anthTpu], ["SiliconANGLE on Meta’s TPUs (Feb 2026)", SRC.metaTpu]],
    viz: "ooms", echo: { pose: "rackup", acc: "rackup", name: "Rack" }
  },
  {
    id: "molecules", die: [0, -8], stance: "build",
    layer: "E", tldr: ["Molecules are easy. Machines are hard.", "The gas exists: ~1,200 wells ≈ 100 GW. Turbines, transformers and grid hookups take years. The scarce asset is a delivery slot."],
    title: "Molecules are easy. Machines are hard.",
    h2: "Molecules are easy. Machines are hard.",
    short: "Molecules are easy",
    hook: "Aschenbrenner was right that power binds. He was early about where it binds.",
    ref: { label: "Leopold Aschenbrenner, Situational Awareness, ch. IIIa, “Racing to the Trillion-Dollar Cluster” (June 2024)", href: SRC.saIIIa },
    signal: `<p>Aschenbrenner called power the binding constraint on AI, and showed the fuel exists: roughly 1,200 new wells in the Marcellus and Utica shale could power 100 GW, in under a year of drilling.</p>
      <p>He was right about power. The gas was never the hard part.</p>`,
    takes: [
      ["The fuel isn’t the constraint. The conversion is.", "Gas in the ground does nothing until a turbine, a transformer and a substation turn it into power at the rack."],
      ["The queue is measured in years.", "GE Vernova’s gas turbine backlog and slot reservations reached 122 GW in Q3 2026, and it expects at least 150 GW on contract by the end of 2027, which would sell it out through 2032. It’s already selling slots into 2032. A well takes months. A turbine slot takes about five years."],
      ["Chips are already waiting on power.", "In late 2025, Satya Nadella said Microsoft’s problem had shifted from getting enough chips to having chips it couldn’t plug in."]
    ],
    bet: "The scarcest asset in AI infrastructure is a delivery slot. Back what shortens the path from molecule to rack: modular and behind-the-meter generation, faster grid interconnection, and anything that squeezes more tokens per watt out of sites that already have power.",
    wrong: "Turbine lead times fall under two years by 2028 while AI capex keeps rising.",
    updates: [{ on: "Oct 28, 2026", tag: "post-Q3", why: "GE Vernova’s Q3 results: gas turbine backlog and slot reservations rose to 122 GW, with at least 130 GW expected by the end of 2026. Take 2 and slide 2 now use them.", was: "Originally written with Q2 results, when it was 116 GW." }, { on: "Dec 3, 2026", tag: "post-Goldman talk", why: "At a Goldman Sachs conference, GE Vernova’s CEO said he expects at least 150 GW of gas power on contract by the end of 2027, which would sell the company out through 2032, and that it’s already selling slots into 2032. Take 2 and slide 2 now say so.", was: "Take 2 originally ended at the 130 GW year-end target and reservations for 2031." }],
    receipts: [["Situational Awareness, ch. IIIa", SRC.saIIIa], ["GE Vernova Q3 2026 results (Oct 2026)", SRC.gevQ3], ["GE Vernova at Goldman Sachs, transcript (Dec 2026)", SRC.gevGs], ["Utility Dive on GE Vernova (July 2026)", SRC.utility], ["Tom’s Hardware on Nadella (Nov 2025)", SRC.nadella]],
    viz: "molecules", echo: { pose: "machinist", acc: "machinist", name: "Hard Hat" }
  },
  {
    id: "bloom", die: [0, -10], stance: "build",
    layer: "E", tldr: ["The power plant that ships like a server", "Fuel cells skip the turbine queue. 800 V DC racks could let them skip the transformer too."],
    title: "The power plant that ships like a server.",
    h2: "The power plant | that ships like a server.",
    short: "Power that ships like servers",
    hook: "Bloom Energy’s fuel cells skip the turbine queue. Nvidia’s move to DC power could let them skip the transformer too.",
    ref: { label: "NVIDIA, “800 VDC Architecture Will Power the Next Generation of AI Factories” (May 2025)", href: SRC.nv800 },
    signal: `<blockquote class="pull">Repeated AC/DC | transformations… | are not energy efficient.</blockquote>
      <p>That’s Nvidia explaining why its racks move to 800-volt DC with Kyber in 2027. Today, power reaches a data center as AC, gets stepped down and converted several times, and arrives at the chips as DC.</p>
      <p>A fuel cell makes DC in the first place. Bloom Energy builds them, and it already wins on speed.</p>`,
    takes: [
      ["Speed is the product.", "Bloom delivered a working fuel cell system to Oracle in 55 days, more than a month early. A gas turbine ordered today ships around 2032. Oracle has since agreed to buy up to 2.8 GW, and Bloom’s quarterly revenue has topped $1 billion two quarters running: $1.24 billion in Q3 2026, up 138%."],
      ["It scales like compute, not like a power plant.", "Each Energy Server is a 325 kW block about 9 meters long, so capacity grows as racks arrive, and Bloom planned to double production capacity to 2 GW a year by the end of 2026. No combustion, almost no NOx, no water in normal operation. The catch: it runs mostly on natural gas, and efficiency fades from 65% to 53% as the cells age."],
      ["DC is the sleeper.", "A fuel cell can feed DC straight to the row, skipping transformers and switchgear that are themselves backlogged. Bloom says that cuts non-compute capex for a 1 GW site by $3.6 billion, about 27%. That’s the company’s own math, but the direction is right."]
    ],
    bet: "Onsite power stops being a stopgap and becomes how AI campuses are designed: factory-built, modular and DC from the start. Fuel cells are the clearest early winner. Back the DC stack around it: 800 V distribution, solid-state transformers, DC protection, and storage that smooths GPU load swings.",
    wrong: "By 2028, turbine and grid lead times fall back under two years, fuel-cell power still costs more per MWh, and Bloom goes back to being backup power.",
    updates: [{ on: "Oct 22, 2026", tag: "post-Q3", why: "Bloom’s Q3 results: revenue of $1.24 billion, up 138%. Take 1 now cites two straight quarters above $1 billion.", was: "Originally written with Q2 results, Bloom’s first $1 billion quarter, up 166%." }, { on: "Dec 10, 2026", tag: "turbine queue", why: "GE Vernova said on Dec 3 that it’s already selling gas turbine slots into 2032. Take 1 and slide 2 now say a turbine ordered today ships around 2032, matching the molecules thesis.", was: "Originally said around 2031, from GE Vernova’s mid-2026 backlog." }],
    receipts: [["NVIDIA on 800 VDC (May 2025)", SRC.nv800], ["Bloom and Oracle (Apr 2026)", SRC.bloomOracle], ["Bloom Q3 2026 results (Oct 2026)", SRC.bloomQ3], ["Bloom Q2 2026 results (July 2026)", SRC.bloomQ2], ["Utility Dive on Bloom’s 2 GW plan (Oct 2025)", SRC.bloomCap], ["Energy Server 6.5 datasheet (Feb 2026)", SRC.bloomSheet], ["Bloom on 800 V DC power (Sept 2026)", SRC.bloomDC], ["Utility Dive on GE Vernova (July 2026)", SRC.utility], ["GE Vernova at Goldman Sachs, transcript (Dec 2026)", SRC.gevGs]],
    viz: "bloom", echo: { pose: "plugin", acc: "plugin", name: "Power Plant" }
  },
  {
    id: "fleet", die: [-2, 0], stance: "push",
    layer: "I", tldr: ["A fleet, not a cluster", "$ on pace for 1 → 10 → 100 GW, but sites split. Inference eats training."],
    title: "A fleet, not a cluster.",
    h2: "A fleet, | not a cluster.",
    short: "A fleet, not a cluster",
    hook: "The trillion-dollar scale is on schedule. The single giant cluster isn’t.",
    ref: { label: "Leopold Aschenbrenner, Situational Awareness, ch. IIIa, the trillion-dollar cluster ladder (June 2024)", href: SRC.saIIIa },
    signal: `<p>Aschenbrenner’s ladder puts one cluster on each rung, ten times bigger every two years: about 1 GW around 2026, 10 GW around 2028, and 100 GW around 2030, more than a fifth of US electricity.</p>
      <p>Two years in, the spending is tracking that curve. The shape of what’s getting built isn’t.</p>`,
    takes: [
      ["The money is on pace.", "After Q3 earnings, Amazon, Alphabet, Microsoft and Meta guided to about $730 billion of 2026 capex between them, and all four said spending rises again in 2027. A trillion a year by 2027 no longer sounds crazy."],
      ["The sites are splitting.", "Stargate is seven US sites aiming for 9+ GW by 2029. OpenAI moved Abilene’s planned expansion to other sites instead of making one campus bigger. Compute goes where power is."],
      ["Inference eats training.", "Every agent-workday is inference. When one lab runs 3.1 agent-workdays per human workday, demand shifts toward serving models, and serving doesn’t need one building."]
    ],
    bet: "The next winners run fleets: software that places training and inference across sites by power price and availability, long-haul links between data centers, and training methods that tolerate distance.",
    wrong: "Someone builds a single 5 GW+ training campus and its models clearly beat fleet-trained rivals.",
    updates: [{ on: "Oct 29, 2026", tag: "post-Q3", why: "Q3 earnings from Amazon, Alphabet, Microsoft and Meta: about $730 billion of combined 2026 capex guidance, with all four guiding higher for 2027. Take 1 now uses it.", was: "Originally written with mid-year plans of more than $700 billion, and Alphabet’s July guide of up to $205 billion." }],
    receipts: [["Situational Awareness, ch. IIIa", SRC.saIIIa], ["Epoch AI on Stargate (Apr 2026)", SRC.epoch], ["Sherwood News on 2026 capex", SRC.sherwood], ["W.Media on Alphabet’s guide", SRC.wmedia], ["Hargreaves Lansdown on Q3 capex (Oct 2026)", SRC.capexQ3], ["Walnut capex tracker (Nov 2026)", SRC.capexTrack], ["OpenAI (Sept 2026)", SRC.openai]],
    viz: "fleet", echo: { pose: "lookout", acc: "lookout", name: "Captain" }
  },
  {
    id: "gpulife", die: [2, 0], stance: "push",
    layer: "I", tldr: ["Old GPUs move down the menu", "Treat a GPU like a jet, not a phone. Power is the real clock."],
    title: "Old GPUs don’t die. They move down the menu.",
    h2: "Old GPUs don’t die. They move | down the menu.",
    short: "Old GPUs move down the menu",
    hook: "Burry is right that the frontier moves every year. The cash doesn’t stop when a GPU leaves it.",
    ref: { label: "Michael Burry on X (November 2025): hyperscalers will understate depreciation by about $176 billion over 2026–2028", href: SRC.burry },
    signal: `<blockquote class="pull">Understating depreciation | by extending | useful life of assets | artificially boosts earnings…</blockquote>
      <p>Michael Burry posted that in November 2025. His case: hyperscalers depreciate GPU servers over five to six years when Nvidia’s chips run on a two- to three-year product cycle, so they will understate 2026–2028 depreciation by about $176 billion. In early October 2026, he compared Nvidia’s defense of long GPU lives to the 1960s computer-leasing bubble: “We have all been here before.”</p>
      <p>Nvidia keeps making his point for him. It says Vera Rubin, ramping now, gets 10 times the throughput per megawatt of Blackwell. When power is the bottleneck, that sounds like a death sentence for every older chip.</p>`,
    takes: [
      ["A GPU has more than one life.", "When the next generation lands, the old one doesn’t go to a landfill. It moves down the menu: from training frontier models, to serving them, to cheaper work like fine-tuning and batch jobs, to a second owner. CoreWeave signed an A100 contract that runs through 2029, nine years after the chip launched, and Silicon Data values six-year-old A100s at about $5,000 each, roughly flat since late 2025."],
      ["The market priced old GPUs, and the price went up.", "Silicon Data’s H100 rental index rose from $2.00 an hour in December 2025 to $3.06 on November 10, 2026, up 53%, and SemiAnalysis found some H100 contracts being renewed for four years, through 2028. In late 2025, H100 systems in their third year resold for about 45% of the price of a new one. Burry’s reply is that a chip can rent and still depreciate fast. True, but rent above running cost is what pays the capex back."],
      ["Power is the real clock, and it runs slow.", "Burry’s sharpest point is opportunity cost: a megawatt of old chips could hold ten times the tokens. But Rubin needs liquid-cooled racks that most air-cooled H100 halls can’t take without major upgrades, and in spring 2026, on-demand capacity for every GPU type sold out anyway. So old GPUs keep their power until the building turns over. Electricity for an H100, server and cooling included, runs roughly 15 to 20 cents an hour. The chip rents for about $3."]
    ],
    bet: "Treat a GPU like an airplane, not a phone. Jets fly flagship routes, then regional ones, then cargo, and lessors price every stage. GPUs are getting the same ladder. The neoclouds built to last sign contracts that pay back the chip before the next generation lands, then run it down the menu: Nebius depreciates over five years and signed Microsoft for five. Back the plumbing of a GPU’s second and third lives: rental and residual-value indexes, compute futures, schedulers that send cheap work to old chips, resale, and lenders who underwrite GPUs on contracted cash instead of book value.",
    wrong: "H100 rental prices fall below $1 an hour by 2028 while the newest chips are still sold out, or neoclouds start selling old GPUs for parts. Then the second life was a shortage, not a market.",
    updates: [{ on: "Nov 10, 2026", tag: "post-Nov index", why: "Silicon Data’s H100 index read $3.06 on November 10, up 53% from $2.00 in December 2025, so the price kept going up. Takes 2 and 3 and the charts now use it.", was: "Originally written with the October reading of $2.82." }],
    receipts: [["StreetInsider on Burry’s $176B estimate (Nov 2025)", SRC.burry], ["Benzinga on Burry’s 1960s comparison (Oct 2026)", SRC.burry60s], ["Dow Jones on GPU useful lives and resale (Dec 2025)", SRC.depDj], ["NVIDIA on Vera Rubin (July 2026)", SRC.rubin], ["TheStreet on Huang and CoreWeave’s A100s (Sept 2026)", SRC.a100Huang], ["Benzinga on A100 values (Sept 2026)", SRC.a100Val], ["Silicon Data H100 index (Nov 2026)", SRC.h100idx], ["Rillor on H100 price history (Nov 2026)", SRC.h100Nov], ["Silicon Data on the H100 spike (Jan 2026)", SRC.h100Spike], ["SemiAnalysis, The Great GPU Shortage (Apr 2026)", SRC.semiShort], ["Nebius H1 2026 results on useful lives (Aug 2026)", SRC.nbDep], ["DCD on Microsoft and Nebius (Sept 2025)", SRC.nbMsft], ["NVIDIA DGX H100 guide (power)", SRC.dgxH100]],
    viz: "gpulife", echo: { pose: "idle", acc: "waiter", name: "Maître d’" }
  },
  {
    id: "saas", die: [-1, 6], stance: "push",
    layer: "A", tldr: ["AI eats the seat, not the software", "The screen collapses. The record + rulebook don’t. Price moves from seats to work."],
    title: "AI eats the seat, not the software.",
    h2: "AI eats the seat, | not the software.",
    short: "The seat, not the software",
    hook: "The SaaSpocalypse priced software like a screen. It’s really a record and a rulebook, and agents need both.",
    ref: { label: "Satya Nadella on the BG2 podcast (December 2024): business apps are “probably where they’ll all collapse… in the agent era”", href: SRC.saasNadella },
    signal: `<blockquote class="pull">…business applications… | that’s probably where | they’ll all collapse, | right, in the agent era.</blockquote>
      <p>Satya Nadella said that in December 2024. In late January 2026, Anthropic released plug-ins that let its Claude Cowork agent do legal, sales and data work, and a sell-off in software stocks deepened. On February 3, Thomson Reuters fell as much as 18% in its worst day on record, and RELX had its biggest drop since 1988. By April, the S&amp;P 500 software and services index was down more than 26% from late January. Wall Street called it the SaaSpocalypse.</p>
      <p>On October 6, 2026, the same index hit its highest level since November 2025.</p>`,
    takes: [
      ["The screen collapses. The record doesn’t.", "Nadella is half right. Agents don’t need menus and forms, so software that was mostly a screen gets squeezed. But an agent still has to read and write the record: who the customer is, what was promised, who can approve a discount. Klarna, the poster child for ripping out Salesforce, moved its data into its own in-house system, and its CEO said, “we did not replace SaaS with an LLM.”"],
      ["Agents need a rulebook, and SaaS holds it.", "A model guesses. A company’s books can’t. On August 26, 2026, Salesforce and Anthropic, whose plug-ins had deepened the sell-off, announced Claudeforce: Claude works on Salesforce data, and its actions are routed back through Salesforce “to help ensure business rules are always enforced.” That quarter, Salesforce’s filing showed about $2.7 billion of unrealized gains on its Anthropic stake. The software company owns a piece of the AI lab."],
      ["The meter moves from seats to work.", "The real risk is that one agent does the work of ten people who each had a license. So vendors are charging for the work. Fin, the agent company formerly called Intercom, charges from $0.99 per outcome, and in September 2026 Salesforce closed a $3.6 billion deal to buy it: the system of record bought the outcome-priced agent. Salesforce sells Agentforce partly by the action, and it now reports agent work, 7.2 billion “agentic work units” last quarter, in place of an Agentforce revenue figure. Marc Benioff told investors, “Our seats were supposed to decline,” then said its sales, service and Slack products all grew instead. ServiceNow now targets $1.7 billion of AI annual contract value for 2026, and Gartner expects software spending to grow about 15% in 2026. A seat is priced against the IT budget. Finished work is priced against the labor budget, which is far bigger."]
    ],
    bet: "Over the next decade, AI and SaaS both win by splitting the job. Labs sell reasoning by the token. Software companies sell the trusted record, the rules and the finished work, priced by the outcome. The losers are thin tools whose whole product was a screen. Back systems of record in regulated industries like healthcare and finance, security for a world full of agents, and the metering and billing that outcome pricing needs.",
    wrong: "By 2028, big companies are moving their core records, like CRM, ERP and HR, off SaaS and onto in-house systems built with AI, the way Klarna did, and revenue from existing customers at the big system-of-record vendors starts shrinking.",
    updates: [{ on: "Sept 10, 2026", tag: "post-Fin deal", why: "Salesforce closed its $3.6 billion acquisition of Fin, the customer-service agent company formerly called Intercom. Take 3 and the pricing chart now name Fin and its new owner.", was: "Originally cited Intercom’s own pricing for its Fin agent." }, { on: "Dec 2, 2026", tag: "post-Q3", why: "Salesforce’s Q3: it stopped giving its Agentforce revenue run rate, last put at more than $1.5 billion in August, and reported 7.2 billion agentic work units instead, a count of agent work that now includes Fin. Premium editions, led by the new Max, reached about 6% of Sales and Service Cloud licenses, so pricier seats are growing too. ServiceNow raised its 2026 AI contract value target to $1.7 billion in October. Take 3 now uses both.", was: "Originally cited Agentforce’s $1.5 billion run rate and ServiceNow’s $1 billion of AI contract value." }],
    receipts: [["Cloud Wars on Nadella’s BG2 remarks (May 2025)", SRC.saasNadella], ["Reuters on the Cowork sell-off (Feb 2026)", SRC.saasSell], ["Reuters on software’s 2026 highs (Oct 2026)", SRC.saasHigh], ["TechCrunch on Klarna (Mar 2025)", SRC.klarna], ["Salesforce and Anthropic on Claudeforce (Aug 2026)", SRC.claudeforce], ["Reuters on Salesforce’s Q2 (Aug 2026)", SRC.crmQ2], ["Nasdaq on Salesforce’s Anthropic gains (Aug 2026)", SRC.crmStake], ["Salesforce Q2 FY27 call (Aug 2026)", SRC.crmCall], ["ServiceNow Q2 2026 results (July 2026)", SRC.nowQ2], ["Salesforce Q3 FY27 results (Dec 2026)", SRC.crmQ3], ["Let’s Data Science: Salesforce drops Agentforce ARR (Dec 2026)", SRC.crmAwu], ["ServiceNow Q3 2026 results (Oct 2026)", SRC.nowQ3], ["Fin (formerly Intercom) pricing (Oct 2026)", SRC.intercom], ["Salesforce agrees to buy Fin (June 2026)", SRC.finBuy], ["Salesforce completes the Fin deal (Sept 2026)", SRC.finClose], ["Gartner IT spending forecast (Apr 2026)", SRC.gartner26]],
    viz: "saas", echo: { pose: "chomp", acc: "chomp", name: "Record Keeper" }
  },
  {
    id: "neocloud", die: [0, -2], stance: "build",
    layer: "I", tldr: ["The clouds rent from the neoclouds", "Microsoft → Nebius $17.4B. Meta up to $27B. Cheapest GPU-hour wins."],
    title: "The clouds are renting from the neoclouds.",
    h2: "The clouds are renting | from the neoclouds.",
    short: "Clouds renting from neoclouds",
    hook: "Nebius rents out GPU-hours for less than the big clouds charge, and the big clouds are its biggest customers.",
    ref: { label: "Microsoft’s $17.4 billion, five-year GPU contract with Nebius (September 2025)", href: SRC.nbMsft },
    signal: `<p>In September 2025, Microsoft, which runs the world’s second-largest cloud, agreed to pay Nebius $17.4 billion over five years, up to $19.4 billion, for dedicated GPU capacity at a new data center in Vineland, New Jersey. In March 2026, Meta signed with Nebius for up to $27 billion.</p>
      <p>The hyperscalers aren’t only competing with the neoclouds. They’re buying from them.</p>`,
    takes: [
      ["A neocloud sells one thing: the GPU-hour.", "It builds or leases data center space and power, fills it with Nvidia GPUs and the networking and software to run them, and rents the result by the hour. Nebius, which grew out of Yandex’s international business in 2024, owns its Finnish site, is building its own campus in Missouri, and leases space elsewhere. Revenue grew 571% to $981 million in Q3 2026, though delays at sites it leases pushed some capacity into 2027."],
      ["Cheaper than the big clouds, even in a shortage.", "AWS lists an H100 at about $6.88 an hour on demand. Silicon Data’s index of what neoclouds actually charge read $3.06 on November 10, 2026, still less than half. Nebius runs at the premium end: $2.95 in early May 2026, then $4.50 from October as demand outran supply, still about a third below AWS. A cloud built only for GPUs carries less overhead into the price."],
      ["The hyperscalers are customers, not just rivals.", "Microsoft and Meta account for about $32 billion of Nebius’s $40 billion-plus in contracted revenue, and Microsoft pays whether or not it uses the capacity. Renting lets a hyperscaler add GPUs faster than it can build them. By October 2025, Microsoft had reportedly signed $33 billion of neocloud deals, using that capacity for its own AI teams while selling its own data centers’ capacity to customers."]
    ],
    bet: "Neoclouds become the wholesale layer of AI compute. Hyperscalers keep the customers and the software; neoclouds build and run GPU capacity fastest and sell it to anyone, hyperscalers included. Back the ones with take-or-pay contracts from investment-grade buyers and their own power pipeline. Nebius is targeting 5 GW of contracted power by the end of 2026.",
    wrong: "When the shortage ends, the hyperscalers stop renewing, pull their workloads back in-house, and GPU-hour prices fall below what the neoclouds’ GPU-backed debt needs.",
    updates: [{ on: "Nov 10, 2026", tag: "post-Nov index", why: "Silicon Data’s neocloud H100 index read $3.06 on November 10. Take 2 and the price board now use it; it’s still less than half of AWS’s list price.", was: "Originally written with the October reading of $2.82." }, { on: "Nov 12, 2026", tag: "post-Q3", why: "Nebius’s Q3 letter: revenue rose 571% to $980.8 million, but delays at third-party sites pushed some capacity into the first half of 2027, so it now expects 2026 revenue at the low end of its $3.0–3.4 billion range. It has more than 4 GW of power contracted and still expects 5 GW by year-end. Take 1 now uses Q3.", was: "Originally cited Q2 revenue of $582 million and a $3 billion run rate at the end of June." }],
    receipts: [["DCD on Microsoft and Nebius (Sept 2025)", SRC.nbMsft], ["Investing.com on the Meta deal (Mar 2026)", SRC.nbMeta], ["DCD, “Becoming Nebius” (May 2025)", SRC.nbDcd], ["DCD on Nebius in Missouri (May 2026)", SRC.nbMo], ["Nebius Q2 2026 call (Aug 2026)", SRC.nbQ2], ["Nebius Q3 2026 shareholder letter (Nov 2026)", SRC.nbQ3l], ["Motley Fool on Nebius pricing (Sept 2026)", SRC.nbPrice], ["AWS EC2 on-demand pricing", SRC.awsPrice], ["AWS on its P5 price cut (June 2025)", SRC.awsCut], ["Silicon Data H100 index (Nov 2026)", SRC.h100idx], ["Rillor on H100 price history (Nov 2026)", SRC.h100Nov], ["Motley Fool on customer concentration (Oct 2026)", SRC.nbConc], ["Yahoo Finance on Microsoft’s neocloud deals (Oct 2025)", SRC.msftNeo]],
    viz: "neocloud", echo: { pose: "forrent", acc: "forrent", name: "Neocloud" }
  },
  {
    id: "builders", die: [-6, 5], stance: "build",
    layer: "F", tldr: ["Back the builders. Survive the bust.", "Situational Awareness fund: $255M → ~$20B → $1.6B. Bankruptcies don’t break the thesis. Leverage does."],
    title: "Back the builders. Survive the bust.",
    h2: "Back the builders. Survive the bust.",
    short: "Back the builders",
    hook: "Aschenbrenner turned his paper into a fund with the simplest possible thesis. A bust can’t break it. Leverage can.",
    ref: { label: "Situational Awareness LP, Leopold Aschenbrenner’s fund, as disclosed in its 13F filings (2025–2026)", href: SRC.f13 },
    signal: `<p class="claim">If AI keeps scaling, | someone has to build it. Sometimes the simple thesis | is the best one.</p>
      <p>That’s the trade Aschenbrenner’s fund makes in public. Its disclosed US positions went from $255 million in its first filing to about $20 billion in August 2026, led by memory makers SanDisk and Micron, with builders like Bloom Energy, CoreWeave and IREN across its 2026 filings. By August, its large semiconductor hedges were gone.</p>
      <p>Then leverage caught up with it. After margin calls in the July 2026 AI sell-off, the fund sold most of its stock portfolio to Citadel on July 30. Its September filing reported $1.6 billion, mostly options.</p>`,
    takes: [
      ["You don’t have to pick the winning lab.", "Every lab’s scaling plan buys the same four things: chips, memory, data centers and power. Owning the builders is a bet on scaling itself."],
      ["Bankruptcies don’t break it.", "The 1990s telecom boom put over $500 billion, mostly debt, into fiber and networks. WorldCom and Global Crossing collapsed and bondholders got back about 20 cents on the dollar. The fiber stayed in the ground and carried the internet’s next decade."],
      ["Leverage does.", "A builder can fail and the thesis survive. What doesn’t survive is whoever borrowed against a straight line. In summer 2026 the fund itself showed it: the builders kept posting records while its borrowed book was sold in a single night. The mirror image is shorting businesses AI could eat, like parts of software."]
    ],
    bet: "I’d run the same thesis with less leverage: back builders that still work in a capacity glut, like software and services that get better as compute gets cheaper, and be wary of businesses that only work while GPU prices and cheap debt both hold.",
    wrong: "AI capex falls two years in a row. Then the builders weren’t mispriced, they were early.",
    note: "Not investment advice.",
    updates: [{ on: "Nov 16, 2026", tag: "post-Q3 13F", why: "Situational Awareness LP’s Q3 13F: reported US positions fell from $20.2 billion at June 30 to $1.58 billion at September 30, after margin calls forced the fund to sell most of its stock portfolio to Citadel on July 30. The signal, take 3 and the chart now say so.", was: "Originally written with the June 30 filing, when it reported about $20 billion." }],
    receipts: [["13F filing history", SRC.f13], ["Cointelegraph on the sale to Citadel (July 2026)", SRC.saCitadel], ["Daniel Scrivner on the Q2 2026 13F", SRC.scrivner], ["Wikipedia, Telecoms crash", SRC.telecom]],
    viz: "builders", echo: { pose: "bricks", acc: "bricks", name: "Parachute" }
  },
  {
    id: "moat", die: [6, -5], stance: "build",
    layer: "C", tldr: ["The slowdown is the moat", "Each harder step removes a competitor. “3 nm” gates sit ~45 nm apart."],
    title: "The slowdown is the moat.",
    h2: "The slowdown | is the moat.",
    short: "The slowdown is the moat",
    hook: "Moore’s law got harder. That’s why so few companies can still play.",
    ref: { label: "Chris Miller, Chip War: The Fight for the World’s Most Critical Technology (2022)", href: SRC.chipwar },
    signal: `<p>Moore’s law said the transistors on a chip double about every two years. It held for decades, then slowed as features neared the scale of atoms. “3 nm” is now a product name, not a measurement: the gates on TSMC’s N3 sit about 45 nm apart.</p>
      <p>Chris Miller’s <cite>Chip War</cite> tells the other half: every step got harder, and every step left fewer companies able to take it.</p>`,
    takes: [
      ["AI compute never slowed down.", "Epoch AI finds frontier training compute grew 4 to 5× a year from 2010 to 2024, about 0.65 OOMs a year. Moore’s pace is about 0.15. More chips, bigger clusters and 3D stacking paid for the gap."],
      ["Each harder step removes competitors.", "ASML is the only company selling EUV machines for the most advanced chips. Its newest High-NA model costs roughly $380 to $400 million, and the four chipmakers committed to it are TSMC, Samsung, SK hynix and Intel."],
      ["The slope is the moat.", "A slower, harder Moore’s law doesn’t weaken the leaders. It raises the price of keeping up, so the field keeps shrinking while demand for compute keeps compounding."]
    ],
    bet: "Back the next chokepoint before it’s obvious: the steps only one or two companies can do as chips go 3D, like hybrid bonding, advanced packaging and inspecting layers you can’t see from the top.",
    wrong: "A chipmaker reaches leading-edge volume production without ASML’s EUV machines.",
    receipts: [["Chip War (Wikipedia)", SRC.chipwar], ["The video behind this note", SRC.video], ["Epoch AI on training compute (May 2024)", SRC.epochTrend], ["TechTimes on High-NA EUV (Sept 2026)", SRC.highna], ["Wikipedia, 3 nm process", SRC.n3]],
    viz: "moat", echo: { pose: "croc", acc: "croc", name: "Moat Keeper" }
  },
  {
    id: "memory", die: [4, -5], stance: "original",
    layer: "C", tldr: ["The bottleneck moved below the GPU", "HBM is where the margin went. Agents are memory-bound."],
    title: "The bottleneck moved below the GPU.",
    h2: "The bottleneck moved | below the GPU.",
    short: "Below the GPU",
    hook: "The GPU is the brand. Memory is the moat.",
    ref: { k: "Reference design", label: "My own read of 2026 supplier results: SK hynix’s Q3 2026 report and TrendForce’s CoWoS tracking", href: SRC.skh },
    signal: `<p>Everyone tracks who makes the best GPU. 2026’s numbers say the choke points sit beside and beneath it: the HBM memory stacked next to the die, and the packaging that joins them.</p>
      <p>The GPU is the brand. Memory is the moat.</p>`,
    takes: [
      ["Memory is where the margin went.", "SK hynix posted an 80% operating margin in Q3 2026, and says more than half of its 2027 and 2028 production capacity is already covered by long-term agreements. Buyers are paying for guaranteed supply."],
      ["CoWoS is loosening first.", "TrendForce expects TSMC’s CoWoS shortfall to narrow from about 20% to about 10% by the end of 2026. That bottleneck has a visible end. Memory’s doesn’t yet."],
      ["Agents are memory-bound.", "Long-running agents hold long contexts, and the KV cache grows with every token they keep in mind. SK hynix itself says agentic AI is widening demand for every kind of memory."]
    ],
    bet: "Back bandwidth per watt between memory and compute: the HBM supply chain (hybrid bonding and TSV tools), CXL memory pooling, co-packaged optics, and inference chips that need less HBM per token.",
    wrong: "HBM prices fall sharply in 2027 while AI capex is still rising.",
    updates: [{ on: "Oct 28, 2026", tag: "post-Q3", why: "SK hynix’s Q3 results: an 80% operating margin, and more than half of 2027–28 capacity under long-term agreements. Take 1 and slide 2 now use them.", was: "Originally written with Q2 results: a 76% margin and about ten customers on long-term agreements." }],
    receipts: [["Korea Times on SK hynix’s Q3 2026 results (Oct 2026)", SRC.skhQ3], ["SK hynix Q2 2026 results", SRC.skh], ["TrendForce on CoWoS (June 2026)", SRC.trend]],
    viz: "memory", echo: { pose: "stacker", acc: "stacker", name: "HBM Stack" }
  },
  {
    id: "backend", die: [6, -7], stance: "build",
    layer: "C", tldr: ["Packaging: first job offshored, now the bottleneck", "Through 2028, count chips in packaging capacity, not wafers."],
    title: "Packaging was the first job we sent offshore. Now it’s the bottleneck.",
    h2: "Packaging was | the first job | we sent offshore. Now it’s | the bottleneck.",
    short: "The back end is the bottleneck",
    hook: "A finished wafer isn’t a chip yet. The steps after the fab now decide how many AI chips ship, and where they’re made.",
    ref: { label: "Chris Miller, Chip War (2022), ch. 10, “Transistor Girls”", href: SRC.chipwar },
    signal: `<p>In 1963, Fairchild opened an assembly plant in Hong Kong. Assembly meant packaging: wiring each chip into its case, mostly by hand, at about a tenth of American wages. Miller marks it as the start of the industry’s move to Asia. Packaging went first because it was the cheapest step.</p>
      <p>Sixty years later, it’s the step AI is waiting on.</p>`,
    takes: [
      ["The choke point moved downstream.", "Nvidia has reportedly reserved 800,000 to 850,000 wafers of TSMC’s CoWoS packaging for 2026, more than half of it, and demand still runs about 20% ahead of supply, though TrendForce sees the gap narrowing by the end of 2026. TSMC is reportedly outsourcing more of the chip-on-wafer step, where dies are placed on the interposer, to packaging houses such as ASE."],
      ["Bigger packages, more ways to fail.", "An AI package holds a GPU and its HBM stacks on an interposer, and the GPU silicon alone has roughly doubled, from Hopper’s 814 mm² die to about 1,700 mm² across Blackwell’s two. One bad die scraps the whole package, so testing before assembly decides the yield. Even the substrate’s glass cloth is short: Nittobo makes about 90% of the specialist low-expansion cloth, and new supply lands in mid-2027."],
      ["A US chip isn’t made in the US until it’s packaged.", "The first US-made Blackwell wafer came off TSMC’s Arizona line in October 2025 and still flew to Taiwan for CoWoS. TSMC has started building an Arizona packaging plant for CoWoS before 2029, and Amkor raised its Arizona campus to about $12 billion, alongside a $1.5 billion multiyear Nvidia deal that includes a prepayment."]
    ],
    bet: "Through 2028, AI chip supply will be counted in packaging capacity, not wafer starts. As CoWoS slots loosen, the squeeze moves to what surrounds them: substrates, test and US capacity. Back the back end: packaging and test houses, substrate materials, and the bonding and inspection tools that make big packages yield.",
    wrong: "By 2028, CoWoS, substrates and test all keep up with demand while AI chip shipments keep growing, and wafer starts are the limit again.",
    receipts: [["Chip War (2022)", SRC.chipwar], ["TrendForce on CoWoS supply (June 2026)", SRC.trend], ["TrendForce on CoWoS outsourcing (Aug 2026)", SRC.cowosOut], ["Tom’s Hardware on T-glass (Mar 2026)", SRC.tglass], ["DCD on the Arizona Blackwell wafer (Oct 2025)", SRC.bwWafer], ["DCD on TSMC’s Arizona packaging (Apr 2026)", SRC.tsmcAp], ["AZ Big Media on Amkor (Sept 2026)", SRC.amkor], ["Yahoo Finance on Amkor and Nvidia (July 2026)", SRC.amkorNv]],
    viz: "backend", echo: { pose: "pickplace", acc: "pickplace", name: "Packager" }
  },
  {
    id: "heat", die: [6, -3], stance: "build",
    layer: "C", tldr: ["Going 3D saved Moore’s law. Heat is the bill.", "Every layer traps heat. Cooling moves inside the chip."],
    title: "Going 3D saved Moore’s law. Heat is the bill.",
    h2: "Going 3D | saved Moore’s law. Heat is the bill.",
    short: "Heat is the bill",
    hook: "We beat the slowdown by stacking transistors upward. Moore’s own answer to heat assumed chips stay flat.",
    ref: { label: "Gordon Moore, “Cramming more components onto integrated circuits,” Electronics (1965), the section on heat", href: SRC.moore },
    signal: `<blockquote class="pull">…a surface available for cooling | close to each center | of heat generation.</blockquote>
      <p>That was Moore’s 1965 answer to whether chips could shed their heat: they’re flat, so every hot spot sits right under a surface. For decades it held. Then shrinking stopped paying for itself, and the industry went vertical.</p>
      <p>Every layer we stack takes away the surface Moore was counting on.</p>`,
    takes: [
      ["3D is how Moore’s law survives.", "TSMC moved to nanosheet (gate-all-around) transistors at N2 in late 2025, with backside power next on A16, now slated for 2027. Memory went vertical years ago with stacked HBM, chiplets get bonded face to face, and CFET, further out on the roadmaps, stacks the two transistor types on top of each other."],
      ["Every layer traps heat.", "A buried layer’s heat has to cross everything above it to escape. Racks show the result: Nvidia’s GB200 NVL72 draws about 120 kW, and its Kyber rack design targets about 600 kW, cooled entirely by liquid with no fans."],
      ["Cooling moves inside the chip.", "Microsoft etched coolant channels into the back of the silicon and reported heat removal up to three times better than cold plates. It also warned that cold plates could become the limit within five years."]
    ],
    bet: "The next decade of compute gains will be gated by thermals, not lithography. Back thermal-first infrastructure: in-chip and two-phase liquid cooling, thermal-aware chip design tools, high-conductivity bonding and packaging materials, and retrofits that bring liquid to existing data centers.",
    wrong: "Logic-on-logic 3D chips ship at scale before 2030 using ordinary cold plates alone.",
    receipts: [["Moore, Electronics (1965)", SRC.moore], ["TechSpot on TSMC N2 (Dec 2025)", SRC.n2], ["TrendForce on TSMC A16 (Apr 2026)", SRC.a16], ["DCD on Nvidia rack density (Mar 2025)", SRC.dcd], ["Microsoft on microfluidics (Sept 2025)", SRC.msft]],
    viz: "heat", echo: { pose: "overheat", acc: "overheat", name: "Thermometer" }
  },
  {
    id: "screentime", die: [-3, 8], stance: "original",
    layer: "A", tldr: ["Give people their time back", "Time with friends: 60 → 20 min/day (2003 → 2020). Count plans that happen."],
    title: "The best consumer AI will give you your time back.",
    h2: "The best consumer AI | will give you | your time back.",
    short: "Give people time back",
    hook: "As AI takes over work, the scarce thing becomes an hour with your people.",
    ref: { label: "U.S. Surgeon General, “Our Epidemic of Loneliness and Isolation” (2023)", href: SRC.sg },
    signal: `<p>Americans’ in-person time with friends fell from about 60 minutes a day in 2003 to 20 in 2020. For 15 to 24 year olds, the drop was about 70%.</p>
      <p>If the other theses on this page are right, AI is about to hand people a lot of hours back. The question is where those hours go.</p>`,
    takes: [
      ["Feeds will try to take the hours.", "Engagement-optimized products will treat freed-up time as inventory to fill."],
      ["Count the opposite metric.", "A product that gets people together should be judged by the hours its users spend with each other, not the hours they spend inside it."],
      ["AI should handle the logistics.", "What keeps friends apart is mostly scheduling and the small risk of reaching out. Software can take on both in the background, so seeing people takes less effort than scrolling."]
    ],
    bet: "Back consumer AI that is measured by time people spend together offline, not time on screen. I’m making this bet with my own time: EchoTempo turns “I’d be down” into real plans with friends, and its north star is plans that happened.",
    extraCta: `<a class="btn primary" href="${CONFIG.echotempoSite}" target="_blank" rel="noopener">See EchoTempo</a>`,
    wrong: "People say they want more time together but won’t spend 20 seconds a week to get it.",
    receipts: [["Surgeon General advisory (2023)", SRC.sg], ["STAT News coverage", SRC.stat]],
    viz: "screen", echo: { pose: "giftclock", acc: "giftclock", name: "Timekeeper" }
  },
  {
    id: "quantum", die: [-8, -5], stance: "build",
    layer: "S", tldr: ["Quantum’s first job: breaking keys", "Google: < 500K qubits could break Bitcoin-grade keys in minutes. Migrate before Q-day."],
    title: "Quantum’s first big job is breaking keys, not training models.",
    h2: "Quantum’s first big job | is breaking keys, | not training models.",
    short: "Quantum breaks keys first",
    hook: "The AI race runs on GPUs. Quantum computing’s first decisive move will be on the locks, not the models.",
    ref: { label: "Google Quantum AI, “Safeguarding cryptocurrency by disclosing quantum vulnerabilities responsibly” (March 2026)", href: SRC.qGoogle },
    signal: `<p class="claim">Fewer than 500,000 qubits. | A few minutes per key.</p>
      <p>On March 31, 2026, Google Quantum AI said a quantum computer with fewer than 500,000 physical qubits could break the 256-bit elliptic-curve keys that secure Bitcoin and Ethereum, in a few minutes per key. That’s about 20 times fewer qubits than earlier estimates. Google published a zero-knowledge proof that its circuits work instead of the circuits themselves.</p>
      <p>Google’s best chip has 105 qubits. The gap is about 5,000×, and it’s closing from both ends.</p>`,
    takes: [
      ["The hardware works, and it’s still tiny.", "In December 2024, Google’s 105-qubit Willow chip showed error correction getting better as it added qubits, the threshold that makes scaling worth it. In October 2025, a 65-qubit run of its “Quantum Echoes” experiment beat the Frontier supercomputer about 13,000× on one physics problem: 2.1 hours versus roughly 3.2 years. Caltech held a record 6,100 atom qubits in September 2025, but hasn’t yet made them work together. Error-corrected “logical” qubits are still counted in dozens: Quantinuum’s Helios ran 48 in November 2025, QuEra 96 in January 2026, and IBM is aiming for 200 by 2029. Breaking a Bitcoin key takes about 1,200."],
      ["AI helps quantum more than quantum helps AI.", "Training a frontier model means pushing trillions of tokens through matrix math, and quantum computers have no known edge at either. They can’t even load that much data. The help runs the other way: error correction needs a classical computer to read the qubits and decide fixes within microseconds, so Nvidia’s NVQLink, launched in October 2025, wires GPUs to quantum processors from 17 builders with a round trip under 4 µs. Quantum’s eventual gift to AI is data: simulations of molecules and materials no GPU can run, for drugs, batteries and chips."],
      ["The AI race meets the quantum clock at the locks.", "About 6.26 million bitcoin, 31% of supply, sit in addresses whose public keys are already visible, including roughly 1.1 million attributed to Satoshi. Anything encrypted today can be recorded now and read later, which is why Google set itself a 2029 deadline to move to post-quantum cryptography and the NSA wants national security systems there by 2030. The first key-breaking machine would open years of other people’s secrets, including the ones that guard AI labs."]
    ],
    bet: `Quantum’s first trillion-dollar consequence is a migration, not a computer. Back the post-quantum switchover: tools that find everywhere a company uses breakable encryption, post-quantum libraries and hardware security modules, wallet and custody upgrades for crypto, and the GPU-side control stack (decoders and low-latency links) that every quantum builder needs, whichever qubit type wins.`,
    wrong: "A quantum computer trains or serves a frontier AI model faster than GPUs before any quantum computer breaks a 256-bit elliptic-curve key.",
    receipts: [["Google Quantum AI on cryptocurrency (Mar 2026)", SRC.qGoogle], ["Forbes on Google’s paper (Mar 2026)", SRC.qForbes], ["The Quantum Insider on Quantum Echoes (Oct 2025)", SRC.qEchoes], ["Caltech’s 6,100-qubit array (Sept 2025)", SRC.qCaltech], ["Quantum Zeitgeist logical-qubit leaderboard (2026)", SRC.qBoard], ["DCD on IBM’s Starling roadmap (2025)", SRC.qIbm], ["Quantum Computing Report on NVQLink (Oct 2025)", SRC.qNvq], ["ForkLog on Glassnode’s exposed-key count (Oct 2026)", SRC.btcExposed]],
    viz: "quantum", echo: { pose: "superpose", acc: "qubit", name: "Qubit" }
  },
  {
    id: "tokens", die: [0, 2], stance: "agree",
    layer: "I", tldr: ["Rent GPUs to survive. Sell tokens to win.", "$0.10–0.30 to make 1M tokens; $5–15 to sell. The spread is melting."],
    title: "Rent GPUs to survive. Sell tokens to win.",
    h2: "Rent GPUs to survive. | Sell tokens to win.",
    short: "Sell tokens to win",
    hook: "Nebius’s bull case isn’t more data centers. It’s selling what comes out of them.",
    ref: { label: "betteresearch, “Nebius Group · Investment Framework” (May 2026)", href: SRC.nbFrame },
    signal: `<p class="claim">Pennies to make. | Dollars to sell.</p>
      <p>The framework’s rough math for a million tokens from a popular model: about $0.10 to $0.30 of GPU time to make, run efficiently, and $5 to $15 at list price through a public API. That’s a spread of 17× to 150×. Renting the same GPUs by the hour earns gross margins of about 20% to 30%.</p>
      <p>Nebius launched Token Factory in November 2025 to sell the tokens instead of the hours.</p>`,
    takes: [
      ["The GPU-hour is a commodity.", "Raw rental is priced against every other operator with the same Nvidia chips. Field interviews the framework cites found bare-metal customers keep three to five providers and re-bid every month. CoreWeave, which mostly rents GPU-hours, brings in about $8 million to $12 million a year per megawatt. That’s what a strong neocloud earns. It isn’t a software business."],
      ["The token is a product.", "Token Factory serves more than 40 open models with fine-tuning, distillation and dedicated endpoints at a 99.9% uptime SLA. Prosus runs up to 200 billion tokens a day on it and reports costs up to 26× lower than with proprietary models. Then Nebius bought ways to get more out of each GPU and each customer: Eigen AI ($643 million) for model-level inference tuning, Clarifai’s team and patents for system-level orchestration, and Tavily for agent search, with about 700,000 developers. A customer wired into an API is harder to re-bid than a rack."],
      ["The spread is real, and it’s melting.", "Token prices fall 30% to 50% a year across providers, so over four years the 17–150× spread shrinks to roughly 2–20×. Together AI, Fireworks, Groq and open engines like vLLM chase the same margin. The framework gives the window two to four years. Nebius still hasn’t broken out Token Factory revenue, though its Q3 letter says the business is approaching a multi-hundred-million-dollar run rate, with contract value up 17× in a quarter. Its scenarios show the stakes: about 11× for shareholders if tokens become a software-class business, a loss of 70% or more if Nebius stays a GPU landlord in a glut."]
    ],
    bet: `Neoclouds that stay landlords earn landlord returns. The ones that win turn more of every megawatt into tokens sold by the million, and keep customers through APIs, fine-tuned models and agents rather than price. This extends my take in <a href="#neocloud">The clouds are renting from the neoclouds</a>: renting GPU-hours wholesale is the floor, and tokens are the upside. The tell is the share of Nebius’s revenue that comes from Token Factory, which it hasn’t disclosed yet beyond a run-rate range.`,
    wrong: "By the end of 2027, Nebius earns no more revenue per megawatt than CoreWeave, or token prices fall faster than its cost per token, so selling tokens pays no better than renting GPUs.",
    note: "Not investment advice.",
    updates: [{ on: "Nov 12, 2026", tag: "post-Q3", why: "Nebius’s Q3 shareholder letter: Token Factory is approaching a multi-hundred-million-dollar run rate, with contract value up 17× quarter over quarter, but still no revenue figure. Take 3 and the bet now say so.", was: "Originally written before Nebius gave any Token Factory figure." }],
    receipts: [["betteresearch, Nebius Investment Framework (May 2026)", SRC.nbFrame], ["Nebius Q3 2026 results (Nov 2026)", SRC.nbQ3], ["Nebius launches Token Factory (Nov 2025)", SRC.nbTf], ["DCD on Microsoft and Nebius (Sept 2025)", SRC.nbMsft]],
    viz: "tokens", echo: { pose: "sell", acc: "tokens", name: "Token Seller" }
  },
  {
    id: "factory", die: [-2, -2], stance: "build",
    layer: "I", tldr: ["A token factory = a country of experts on a meter", "Google: 3.2 quadrillion tokens a month, up 7× in a year."],
    title: "A token factory is a country of experts on a meter.",
    h2: "A token factory | is a country of experts | on a meter.",
    short: "A country of experts",
    hook: "Data centers used to store work. The new ones manufacture it, one token at a time.",
    ref: { label: "Dario Amodei, “Machines of Loving Grace” (October 2024), and the “country full of experts” framing I heard on a Civo Navigate London 2026 panel", href: SRC.amodeiMlg },
    signal: `<blockquote class="pull">This is your token factory, | this is your AI factory, | this is your revenue.</blockquote>
      <p>That’s Jensen Huang at GTC, March 16, 2026. A token is a piece of a word, the unit an AI model reads and writes. Google was processing more than 3.2 quadrillion of them a month by May 2026, up 7× in a year.</p>
      <p>At Civo Navigate London in September 2026, I heard the human version: an optimized data center is a mini country full of experts.</p>`,
    takes: [
      ["Raw materials in, finished work out.", "A token factory takes in electricity, chips and a trained model and ships tokens: answers, code, plans. So measure it like a factory. Throughput is tokens per second, efficiency is tokens per watt, and the price list is per token. Nebius named its inference product Token Factory, and one customer, Prosus, runs up to 200 billion tokens a day through it."],
      ["It’s a country, with strange labor laws.", "Dario Amodei’s version: the cluster that trains a model can then run millions of copies of it, each working at roughly 10× to 100× human speed, a “country of geniuses in a datacenter.” These experts never sleep, can be copied on demand and switch specialties between requests. Every hour they work is metered in tokens, and every token has a power bill."],
      ["Countries have borders, so token factories do too.", "Tokens carry the data they work on, so regulated firms want the factory in-country. At the same event, Civo unveiled a liquid-cooled UK edge data center built on Nvidia’s Vera Rubin, with 72 Rubin GPUs per rack and 40 UK sites planned. In October 2026, Gigatokens began selling per-token AI from Civo’s UK GPUs with zero data retention by default. Sovereignty used to be a policy. Now it’s an address."]
    ],
    bet: "Count AI capacity like an economy, not a server room: how many experts are on staff (agents running at once), how many hours they work (tokens), and how productive they are (tokens per watt). Back what raises output per megawatt: inference engines, smarter routing and caching, smaller distilled models, and in-country token factories for banks, hospitals and governments.",
    wrong: "By 2028, tokens per watt stop improving and per-token prices stop falling, so a token factory behaves like a utility with fixed output instead of an economy whose workforce keeps growing.",
    receipts: [["Dario Amodei, Machines of Loving Grace (Oct 2024)", SRC.amodeiMlg], ["Fortune on “a country of geniuses” (Jan 2026)", SRC.amodeiAdol], ["Civo Navigate London 2026 wrap-up (Sept 2026)", SRC.civoWrap], ["SiliconANGLE on Huang at GTC (Mar 2026)", SRC.gtc26], ["Google I/O 2026 keynote (May 2026)", SRC.googTok], ["Gigatokens and Civo (Oct 2026)", SRC.gigatokens], ["Nebius launches Token Factory (Nov 2025)", SRC.nbTf]],
    viz: "factory", echo: { pose: "foreman", acc: "hivis", name: "Foreman" }
  },
  {
    id: "chipnames", die: [8, -5], stance: "original",
    layer: "C", tldr: ["Every GPU name = a scientist + a year", "T4 → A100 → H100 → B200 → Rubin. Then read memory, bandwidth and how many act as one."],
    title: "Every GPU name is a scientist and a year.",
    h2: "Every GPU name | is a scientist and a year.",
    short: "A scientist and a year",
    hook: "H100, B200, Rubin: the alphabet soup is a family tree. Learn the letters and the roadmap reads itself.",
    ref: { k: "Reference design", label: "Nvidia’s data-center GPU roadmap and Google’s TPU documentation, from Turing (2018) to Rubin (2026) and TPU v1 to TPU 8", href: SRC.nvRoad },
    signal: `<p class="claim">The letter is the scientist. | The number is the tier.</p>
      <p>Nvidia names each architecture after a scientist and stamps the initial on the chip: T4 for Alan Turing, A100 for André-Marie Ampère, L40S for Ada Lovelace, H100 for Grace Hopper, B200 for David Blackwell. Rubin, for the astronomer Vera Rubin, ships in 2026, and Feynman is due in 2028.</p>
      <p>The extras are clues too. GB200 pairs Blackwell GPUs with Nvidia’s Grace CPU, and “NVL72” means 72 GPUs wired to act as one.</p>`,
    takes: [
      ["The family split in 2022, then came back together.", "Turing (2018) put tensor cores, the matrix-math units AI runs on, into gaming cards and the low-power T4. Ampere (2020) covered everything from the A100 to RTX 30 cards. In 2022 Nvidia split the line: Ada Lovelace for graphics and cheaper inference (RTX 40, L4, L40S) and Hopper for the data center (H100). Blackwell reunited them, from B200 to RTX 50, and Nvidia now ships a new data-center architecture every year."],
      ["The real upgrade is usually memory.", "H200 is the H100’s Hopper chip with 141 GB of memory instead of 80 GB, and 4.8 TB/s instead of 3.35. B200 joins two dies with 192 GB, and B300, Blackwell Ultra, has 288 GB. A Rubin GPU keeps 288 GB but moves to HBM4 at up to 22 TB/s, nearly triple B300’s 8 TB/s, and Nvidia rates it at 50 petaflops of FP4 inference. A model lives in memory, so memory decides how big it can be and bandwidth decides how fast it answers."],
      ["Google’s TPUs went the other way: one customer, then everyone.", "TPU v1 (2015) only ran models inside Google. v2 (2017) added training and the bfloat16 number format now used across AI. v4 (2021) linked 4,096 chips in a pod. Ironwood, TPU v7, reached general availability in April 2026 with 192 GB per chip and pods of 9,216 chips. Google then split the eighth generation into TPU 8t for training and 8i for inference, and sells to outside labs: Anthropic signed for up to a million TPUs."]
    ],
    bet: "Ignore the name on the box and read three numbers: memory per chip, memory bandwidth, and how many chips act as one machine, 72 in an NVL72 rack or 9,216 in an Ironwood pod. That’s where the generations really differ. Back what wins whichever name is on the box: HBM suppliers, the interconnect that makes thousands of chips act as one, and software that moves models between GPUs and TPUs without a rewrite.",
    wrong: "By 2028, a chip with less memory and a smaller scale-up domain than its rivals wins the frontier on raw compute alone.",
    receipts: [["Wikipedia, eponyms of Nvidia GPU architectures", SRC.nvNames], ["Baseten, GPU architecture generations", SRC.gpuGens], ["Bizon on GTC 2026 and Vera Rubin specs (Mar 2026)", SRC.gtcBuy], ["Tom’s Hardware, Nvidia’s data-center roadmap", SRC.nvRoad], ["NVIDIA on Vera Rubin (July 2026)", SRC.rubin], ["NVIDIA, T4 specs", SRC.nvT4], ["NVIDIA, A100 specs", SRC.nvA100], ["NVIDIA, L40S specs", SRC.nvL40s], ["Meta on its H100 clusters for Llama 3 (Mar 2024)", SRC.metaH100], ["Tom’s Hardware on B200 vs H100 (Mar 2024)", SRC.b200Toms], ["NVIDIA, GB200 NVL72 specs", SRC.gb200], ["Tom’s Hardware on B300 (Mar 2025)", SRC.b300Toms], ["HotHardware on the Vera Rubin superchip (Oct 2025)", SRC.vrSuper], ["Wikipedia, Tensor Processing Unit", SRC.tpuWiki], ["Google Cloud, TPU7x (Ironwood) docs", SRC.tpu7], ["Google Cloud, TPU v4 docs", SRC.tpuV4], ["Google Cloud, TPU v5p docs", SRC.tpuV5p], ["Google Cloud, TPU v6e (Trillium) docs", SRC.tpuV6e], ["DCD on TPU 8t and 8i (Apr 2026)", SRC.tpu8], ["Tom’s Hardware on Anthropic’s TPUs (Oct 2025)", SRC.anthTpu]],
    viz: "chipnames", echo: { pose: "conjure", acc: "cubes", name: "Conjurer" }
  },
  {
    id: "openclaw", die: [1, 8], stance: "build",
    layer: "A", tldr: ["OpenClaw needs a badge", "0 → 391.8K GitHub stars in under a year. ~12% of audited skills were malicious."],
    title: "OpenClaw gave the brain a body. Now it needs a badge.",
    h2: "OpenClaw gave | the brain a body. | Now it needs a badge.",
    short: "A body that needs a badge",
    hook: "The open-source agent that lives in your group chat is the best test yet of my brain-with-a-body thesis, and of what breaks without permissions.",
    ref: { label: "OpenClaw, Peter Steinberger’s open-source agent (November 2025 onward), now run by the OpenClaw Foundation", href: SRC.ocWiki },
    signal: `<p class="claim">A side project | to 391,800 GitHub stars | in under a year.</p>
      <p>Peter Steinberger released it as Warelay on November 24, 2025, and renamed it four times, partly after trademark complaints from Anthropic, before settling on OpenClaw on January 30, 2026. It runs on your own machine, takes orders through Signal, Telegram or Discord, and acts on your email, calendar, files and browser through installable “skills.” Steinberger joined OpenAI in February 2026, and a nonprofit foundation now runs the project.</p>`,
    takes: [
      ["For a lean startup, it’s staff.", "The best-documented uses are small and practical: lead generation, prospect research, website audits, CRM updates, inbox triage, price alerts. One-person agencies run SEO monitoring, email and a Shopify store through it from a chat window. The software is MIT-licensed and free, and the bill is model tokens. For a five-person company, that’s a back office for the price of an API key."],
      ["For a big company, it’s a liability until it has a badge.", "Satya Nadella called OpenClaw a virus-like security risk in February 2026. By May, Microsoft was testing an OpenClaw-based desktop called ClawPilot internally. Nvidia launched NemoClaw in March to wrap it in guardrails and sandboxing, and on October 27 Red Hat brought Nvidia’s OpenShell sandbox runtime to OpenClaw agents on Kubernetes. China barred state agencies, state firms and banks from running it in March. Enterprises want the agent, with identity, permissions and an audit trail."],
      ["The body is where it breaks.", "One audit reportedly found 341 of 2,857 skills on ClawHub, about 12%, were malicious, and researchers have counted more than 40,000 exposed instances online. In OpenClaw 2.0, released August 30, 2026, the sandbox is still off by default and stored secrets aren’t encrypted at rest. An agent with your inbox and no badge is a very helpful stranger."]
    ],
    bet: `Personal agents will follow the smartphone: open and messy first, then managed. Startups should run OpenClaw now for back-office work, with the sandbox on and only skills they’ve read. Big companies will run its descendants inside managed runtimes. Back the badge: agent identity and permissions, vetted skill registries, sandboxes and secret stores, and an audit log for every action. It’s the next step of the bet in <a href="#agent">An agent is a brain with a body</a>.`,
    wrong: "By 2028, most large companies still don’t let any autonomous agent act in employees’ email or calendars, sandboxed or not.",
    receipts: [["Wikipedia, OpenClaw", SRC.ocWiki], ["The GenAI Magazine, OpenClaw one year later (Oct 2026)", SRC.ocNow], ["SiliconANGLE on Red Hat and OpenShell (Oct 2026)", SRC.ocRedHat], ["Anthropic, Building effective agents (Dec 2024)", SRC.bea]],
    viz: "openclaw", echo: { pose: "snap", acc: "claw", name: "Claw" }
  },
  {
    id: "race", die: [6, 3], stance: "agree",
    layer: "M", tldr: ["America can’t afford 2nd place in AI", "Best models 2.7% apart. Investment 23× apart. Compute 7.5× apart. Models converge; inputs compound."],
    title: "America can’t afford second place in AI.",
    h2: "America can’t afford | second place in AI.",
    short: "No second place in AI",
    hook: "China has nearly caught up on models. America’s lead is in capital and compute, and in a race where the prize compounds, that lead is the game.",
    ref: { label: "Leopold Aschenbrenner, Situational Awareness, ch. IIId, “The Free World Must Prevail” (June 2024)", href: SRC.saIIId },
    signal: `<p class="claim">China: 2.7% behind on models. | 23× behind on investment.</p>
      <p>Stanford’s 2026 AI Index found the best Chinese model trails the best American one by 2.7% on head-to-head ratings, down from as much as 31.6 points in 2023. But US private AI investment was $285.9 billion in 2025, against China’s reported $12.4 billion, and the US added 78% of the world’s new AI compute in the first half of 2026.</p>
      <p>The models are close. The inputs aren’t.</p>`,
    takes: [
      ["Commercially, the leader sets the defaults.", "Whoever’s models, chips and clouds the world builds on collects the rent and writes the standards, the way the US did with the internet. The US hosts 5,427 data centers, more than ten times any other country, and about 72% of the world’s AI compute. China leads where AI meets the physical world: it installed 295,000 industrial robots in 2025 to America’s 34,200, and filed 69.7% of AI patents. Once models converge, compute and capital are the moat, and both can be lost."],
      ["For security, AI now finds the weapons.", "In October 2026, AI models helped find two flaws that had sat unnoticed for over a decade in PHP, which runs about 70% of websites, and governments took sites offline to patch. In August, the NSA, CISA, FBI, Energy Department and EPA warned that attackers are using AI to write exploits for Siemens controllers in water and energy systems. The side with the better models finds the holes first, in its own systems or someone else’s."],
      ["Racing has a cost, so a lead has to buy something.", "Aschenbrenner’s argument is that a healthy lead buys room to be careful, where a neck-and-neck race invites cutting corners. Sam Altman reportedly told OpenAI staff in October 2026 that he favors an IAEA-style international watchdog, but that OpenAI can’t afford to cede ground while it waits. Others argue the race itself is the danger and only coordination makes it safe. Either way, a lead is only worth having if it’s spent on safety and standards."]
    ],
    bet: "Treat frontier AI as a strategic industry, the way the US treated chips in the 1980s and space in the 1960s: secure the inputs (power, fabs, packaging, talent), secure the outputs (model weights and access), and use the lead to set the safety rules everyone else has to meet. The Genesis Mission, the November 2025 order putting the Energy Department’s national labs behind AI for science, is a start. Back what the buildout and its defense need: power and grid, domestic packaging, AI-native cyber defense and secure compute for government.",
    wrong: "By 2028, Chinese models lead American ones for a full year, and US companies and defenses are no worse off for it. Then it was a market, not a race.",
    receipts: [["Situational Awareness, ch. IIId", SRC.saIIId], ["Stanford HAI, 2026 AI Index Report (Apr 2026)", SRC.aiIndex], ["OfficeChai on Epoch AI’s compute shares (Oct 2026)", SRC.epochShare], ["Wiz Research on the PHP2Shell flaws (Oct 2026)", SRC.phpWiz], ["NSA, CISA, FBI, DOE and EPA advisory on Siemens S7 PLCs (Aug 2026)", SRC.plcAi], ["The Information on Altman’s three endgames (Oct 2026)", SRC.altman3], ["Federal Register, Launching the Genesis Mission (Nov 2025)", SRC.genesis]],
    viz: "race", echo: { pose: "sprint", acc: "baton", name: "Relay" }
  },
  {
    id: "silicon", die: [-6, -3], stance: "original",
    layer: "S", tldr: ["Software can be patched. Silicon has to be outlived.", "GPUHammer: 1 flipped bit, 80% → 0.08% accuracy. The trust boundary moves to the building."],
    title: "Software can be patched. Silicon has to be outlived.",
    h2: "Software can be patched. | Silicon has to be outlived.",
    short: "Silicon has to be outlived",
    hook: "If superintelligence arrives on Altman’s schedule, the weakest point won’t be the model. It’ll be the chips it runs on.",
    ref: { k: "Reference design", label: "GPUHammer (University of Toronto, 2025): one flipped bit in an Nvidia GPU’s memory breaks the model, and the fix is a permanent tax", href: SRC.gpuHammer },
    signal: `<blockquote class="pull">…only a couple of years away | from early versions | of true superintelligence.</blockquote>
      <p>Sam Altman said that in February 2026, adding that by the end of 2028 more of the world’s intellectual capacity could sit inside data centers than outside them. In October, The Information reported he had walked OpenAI staff through three endgames. In one, a lab uses self-improving AI to starve its rivals of chips, the “melt their GPUs” scenario. He reportedly called it terrible.</p>
      <p>Either way, the prize is the hardware.</p>`,
    takes: [
      ["AI now finds holes faster than people fill them.", "Researchers at Wiz and Calif used frontier AI models to find two flaws that had hidden in PHP for more than a decade. Wiz says one researcher with AI did in a week what used to take a world-class team months. When the fix shipped on October 21, 2026, governments and companies pulled sites offline worldwide. Industrial systems are next in line: in August, the NSA, CISA, FBI and two other agencies warned that attackers are using AI to write exploits for Siemens industrial controllers. So far they’re mapping systems, not breaking them. But Stuxnet, malware aimed at Siemens controllers, is believed to have wrecked about 1,000 of Iran’s centrifuges in 2009 and 2010."],
      ["Chip flaws don’t get patched. They get taxed.", "A hardware flaw is baked into the silicon, so software can only work around it, usually at a cost in speed. Red Hat measured the first 2018 fixes for Meltdown and Spectre slowing database workloads by 8% to 19%, and later tuning only cut that to 4% to 8%. In 2025, GPUHammer flipped one bit in an Nvidia A6000’s memory and dropped an image model’s accuracy from 80% to 0.08%. The fix, error-correcting memory, costs 6.5% of capacity and 3% to 10% of speed. TEE.fail used a memory-bus probe built for under $1,000 to pull keys from Intel’s and AMD’s secure enclaves and break Nvidia’s GPU attestation."],
      ["So the trust boundary moves to the building.", "If chips can’t be made perfect, security comes from who can touch them and what they can reach: locked cages, isolated networks, attestation that a chip is genuine and unmodified, and replacing fleets before known flaws pile up. Intel and AMD say attacks that need physical access are outside their chips’ threat model. For a data center holding the most valuable model on Earth, physical access is the whole scope."]
    ],
    bet: `As AI gets more capable, the decisive security work moves from patching software to defending hardware and buildings. Back defensive AI that finds and fixes flaws before attackers do, memory encryption with integrity checks, hardware attestation, monitoring for industrial control systems, and data centers where physical access is the hardest thing to get. It’s the physical half of <a href="#weights">Weights are the new crown jewels</a>.`,
    wrong: "By 2028, a new generation of AI accelerators goes two years with no publicly demonstrated hardware attack, and serious AI-found software flaws get rarer, not more common.",
    receipts: [["Business Today on Altman’s India AI Impact Summit keynote (Feb 2026)", SRC.altmanSI], ["The Information on Altman’s three endgames (Oct 2026)", SRC.altman3], ["Wiz Research on the PHP2Shell flaws (Oct 2026)", SRC.phpWiz], ["Al Jazeera on the PHP shutdowns (Oct 2026)", SRC.phpAj], ["NSA, CISA, FBI, DOE and EPA advisory on Siemens S7 PLCs (Aug 2026)", SRC.plcAi], ["Institute for Science and International Security on Stuxnet at Natanz (Dec 2010)", SRC.stuxnet], ["Red Hat on Meltdown and Spectre performance costs (2018, updated 2019)", SRC.meltdownPerf], ["GPUHammer paper, University of Toronto (2025)", SRC.gpuHammer], ["SecurityWeek on TEE.fail (Oct 2025)", SRC.teeFail]],
    viz: "silicon", echo: { pose: "bitflip", acc: "bitflip", name: "Bit Flip" }
  },
  {
    id: "paycheck", die: [-8, 5], stance: "build",
    layer: "F", tldr: ["Trades went free. The paycheck is the prize.", "One trade: a few hundred dollars → $0. Robinhood Banking: ~$5B in year one. Revolut: 68M customers, $115B."],
    title: "Trades went free. Now the fight is for your paycheck.",
    h2: "Trades went free. | Now the fight is | for your paycheck.",
    short: "The paycheck is the prize",
    hook: "When a trade costs nothing, the business is the balance. That’s why Robinhood wants your direct deposit.",
    ref: { label: "Vlad Tenev, Robinhood’s co-founder and CEO, on Uncapped with Jack Altman, episode 33 (Nov 2025)", href: SRC.uncapped },
    signal: `<blockquote class="pull">…we wanna be your primary | and your secondary | financial account.</blockquote>
      <p>Vlad Tenev said that on Uncapped the month Robinhood Banking began rolling out. Robinhood doesn’t think of itself as a trading app anymore, he said. It’s becoming a financial super app, and the prize is the direct deposit: once the paycheck lands, the money is Robinhood’s to lose.</p>
      <p>A year in, Robinhood Banking holds nearly $5 billion from more than 350,000 customers, about 40% of them on direct deposit. Across every account, Robinhood held $396 billion for 28.7 million funded customers at the end of September 2026.</p>`,
    takes: [
      ["Free was the hook. The balance is the business.", "Before May Day 1975, commissions were fixed, and a retail trade could run a few hundred dollars. Discounters cut that to about $70, online brokers to $14.95, and it was still $7 to $10 when Robinhood started. Its app launched at $0 in 2015, and Schwab, TD Ameritrade and E*Trade went to $0 within a day of each other in 2019. With the commission gone, the money comes from what customers keep: in Q3 2026, 29% of Robinhood’s revenue was interest."],
      ["The paycheck is the moat.", "People don’t graduate from trading to index funds, Vlad says. They add buckets: retirement, a card, savings, and a little they still pick themselves. The paycheck is the bucket that fills the others. Robinhood now has 14 business lines past $100 million a year, its Gold Card has 1.3 million customers, and its retirement accounts hold $36.6 billion. Each gets easier to sell once the paycheck lands in the same app."],
      ["Revolut is the same app, built from the other end.", "Revolut launched in 2015 to move and exchange money, then added trading. Robinhood launched with trading, then added the bank. Revolut ended 2025 with 68.3 million retail customers, $6.0 billion of revenue and $2.3 billion of pre-tax profit, from 11 product lines each above £100 million. Customers using it as their main bank grew 45%. In 2026 it won a full UK banking license, a $115 billion valuation and conditional approval for a US national bank."]
    ],
    bet: `The next great consumer finance company starts where people already open the app every day, then earns the paycheck. I’d back the ones that win deposits with product, not friction. Vlad expects AI agents to move bank and brokerage accounts for people, so the stickiest thing in finance is about to get less sticky. When switching takes one sentence to an agent, the moat is being the best place for the money. It’s the money side of <a href="#agent">An agent is a brain with a body</a>.`,
    wrong: "By the end of 2028, Robinhood Banking still holds under $25 billion, about 6% of what Robinhood holds today, and fewer than half its banking customers have their paycheck sent there.",
    note: "Not investment advice. Revolut’s valuation is from a secondary share sale.",
    receipts: [["Uncapped #33, Vlad Tenev from Robinhood (Nov 2025)", SRC.uncapped], ["Episode transcript", SRC.uncappedTx], ["Robinhood Q3 2026 results", SRC.hoodQ3], ["Fortune on May Day 1975 and the 2019 move to $0", SRC.zeroCom], ["AAII on online commissions, 1991–2005", SRC.aaii], ["Robinhood on options fees", SRC.hoodOpts], ["Schwab on its options contract fee", SRC.schwabFee], ["Revolut 2025 annual results", SRC.revAr], ["S&P Global on Revolut’s primary-bank customers (July 2026)", SRC.revPrimary], ["Sifted on Revolut’s $115B share sale (July 2026)", SRC.revVal], ["FinTech Global on Revolut’s OCC approval (Sept 2026)", SRC.revOcc]],
    viz: "paycheck", echo: { pose: "payday", acc: "payday", name: "Payday" }
  },
  {
    id: "contracts", die: [-6, 3], stance: "agree",
    layer: "F", tldr: ["Every opinion is becoming a contract", "Robinhood: 16.4B event contracts in Q3, 7× a year ago. Same-day options: 66% of S&P 500 volume. Kalshi: $40B."],
    title: "Every opinion is becoming a contract.",
    h2: "Every opinion | is becoming | a contract.",
    short: "Every opinion, a contract",
    hook: "Prediction markets and same-day options are one idea: trade the exact thing you believe, not a stock that only partly tracks it.",
    ref: { label: "Vlad Tenev on Uncapped with Jack Altman, episode 33 (Nov 2025): prediction markets as “truth machines,” and why contracts keep getting more granular", href: SRC.uncapped },
    signal: `<blockquote class="pull">…people want more granular ways | to express their opinion | about things.</blockquote>
      <p>Vlad Tenev, on the same episode. His example: a company blows out its earnings estimates and the stock falls anyway. If your view is about the quarter, a contract on EPS or revenue lets you trade the view itself. Options already let a long-term holder bet on one quarter. Zero-day contracts take it to the extreme: one day, no time decay.</p>
      <p>A year later, Robinhood customers traded a record 16.4 billion event contracts in Q3 2026, more than seven times a year earlier, and earnings contracts are now in its prediction markets hub.</p>`,
    takes: [
      ["A stock is a bundle of bets. Contracts unbundle it.", "A share is a bet on everything at once: this quarter, the next decade, rates, the CEO. Options split it by date and price, zero-day options by the day, event contracts by the outcome. Same-day contracts hit a record 66.2% of S&P 500 options volume in July 2026. My read: when each piece trades on its own, each gets its own price, and prices carry more of what people know. A holder who fears one bad quarter can hedge that quarter instead of selling."],
      ["A price, not a poll.", "Vlad calls prediction markets truth machines: the number comes from people with skin in the game, and it moves with every trade. In 2016, he notes, Betfair had Trump near 95% shortly after 7 p.m. Pacific, before the networks called the race. Wall Street now buys the number. Intercontinental Exchange, which owns the New York Stock Exchange, committed up to $2 billion to Polymarket and sells its probabilities to institutions as a data feed."],
      ["The app wants to own the exchange.", "Robinhood began by routing orders to other exchanges, mostly Kalshi. Then, with Susquehanna, it bought 90% of the old LedgerX exchange and relaunched it as Rothera, which passed $100 million in annualized revenue in its first full quarter. Event contracts brought Robinhood $173 million in Q3, more than crypto. The venues are priced to match: Kalshi raised at $40 billion in October 2026 and says it trades over $1 trillion a year, annualized. Polymarket’s latest round was reported at $21 billion."]
    ],
    bet: `Back the plumbing of granular markets: exchanges and clearinghouses that can list a new contract in days, market makers that can price thousands at once, and data businesses that sell the probabilities. The volume that lasts will be economic: earnings, rates, weather and, next, compute. Kalshi plans markets tied to the price of computing power. A GPU-hour you can hedge is where the money theses meet <a href="#neocloud">The clouds are renting from the neoclouds</a>.`,
    wrong: "The Supreme Court, where the split over sports contracts is headed, lets states treat them as gambling, and the non-sports markets never grow into the gap. Then it was a sportsbook with better branding.",
    note: "Not investment advice. Kalshi’s volume is annualized, as the company reports it.",
    receipts: [["Uncapped #33, Vlad Tenev from Robinhood (Nov 2025)", SRC.uncapped], ["Episode transcript", SRC.uncappedTx], ["Robinhood Q3 2026 results", SRC.hoodQ3], ["Robinhood Q2 2026 results", SRC.hoodQ2], ["Robinhood on event contract fees", SRC.hoodEvt], ["Robinhood and Susquehanna’s exchange joint venture", SRC.hoodJv], ["Cboe July 2026 volume: 0DTE at 66.2% of SPX", SRC.cboe0dte], ["Institutional Investor on Kalshi’s Series G (Nov 2026)", SRC.kalshiG], ["DeFi Rate on Kalshi’s plans, including compute markets", SRC.kalshiNext], ["DeFi Rate on Polymarket’s reported $21B round", SRC.polyVal], ["DeFi Rate on Intercontinental Exchange and Polymarket’s data feed", SRC.icePoly], ["The National News Desk on the court split", SRC.pmCourts]],
    viz: "contracts", echo: { pose: "surf", acc: "surf", name: "Odds Surfer" }
  },
  {
    id: "light", die: [2, -2], stance: "build",
    layer: "I", tldr: ["Silicon can’t make light. Follow the laser.", "AI’s nerves are outgrowing its brain: optics sales on track for +120% in 2026. Co-packaged optics swallows the transceiver but leaves the laser outside, and lasers are sold out into 2029."],
    title: "Silicon can’t make light. Follow the laser.",
    h2: "Silicon can’t | make light. | Follow the laser.",
    short: "Follow the laser",
    hook: "Leo Jiang calls transceivers the data center’s razor blades. Co-packaged optics folds them into the switch, all but the laser.",
    ref: { label: "Leo Jiang, “Who’s Making Trillions Off the AI Boom?” (2026): the optics chapter, from Coherent and Lumentum to co-packaged optics", href: SRC.leoVid },
    signal: `<p class="claim">Between racks, | AI talks in light. | Silicon can’t make light.</p>
      <p>Inside a rack, GPUs talk over copper. Between racks, the signal turns into light in a transceiver at each end of every fiber. Ethernet transceiver sales doubled in 2024 and rose almost 90% in 2025. LightCounting expected 2026 to slow down; instead, the first nine months pushed its forecast to 120% growth.</p>
      <p>In 2026 the light started moving into the chip package. Nvidia began shipping co-packaged optics switches to select partners, and Broadcom’s 51.2-terabit Bailly switch entered volume manufacturing. Both designs leave one part outside: the laser.</p>`,
    takes: [
      ["The nerves are outgrowing the brain.", "A bigger cluster means more racks talking to each other, and every link between racks is light. So optics are growing faster than the spending that pays for them: LightCounting expects 120% growth in Ethernet transceiver sales in 2026, while forecasters including Nvidia put cloud capex growth near 70%. Transceivers are the razor blades: one at each end of every fiber, replaced every upgrade cycle."],
      ["Co-packaging eats the transceiver, not the laser.", "A pluggable transceiver sits on the switch’s front panel, and the signal burns power crossing the board to reach it. Co-packaged optics puts the optical engines right beside the switch chip. Nvidia says its switches use 3.5× less power, and Broadcom’s cut up to 70% and passed validation at Meta. But lasers hate heat and are the part you most want to swap, so both designs move them to the front panel as pluggable laser modules, replaceable while the switch stays sealed. The razor blade shrinks to the laser."],
      ["The laser is the choke point.", "Silicon can guide, split and switch light, but it can’t emit it. Every silicon photonics platform in production, Nvidia’s and Broadcom’s included, still needs a laser made of indium phosphide. Lumentum, which runs five indium phosphide fabs, says it is sold out into early 2029 and can’t meet about 70% of demand for some products in 2027. Nvidia put $2 billion each into Lumentum and Coherent in March 2026 to lock up supply, and Lumentum’s CEO expects the shortage to get worse than memory’s."]
    ],
    bet: `Back what the light path still needs after co-packaging. Laser capacity and the materials under it, fiber attach and optical testing at wafer scale, and the tools that keep a sealed switch serviceable. Be wary of businesses whose whole value is assembling pluggable modules: co-packaging moves that work into the chipmaker’s package. It’s the same pattern as <a href="#memory">The bottleneck moved below the GPU</a>: value moves to whatever is scarce.`,
    wrong: "Lasers move onto the silicon itself at volume, or pluggables keep winning because they’re easier to fix. Then the laser stops being its own toll booth, and the razor blade stays a commodity.",
    note: "Not investment advice. Transceiver growth is LightCounting’s estimate; the power savings are Nvidia’s and Broadcom’s claims.",
    receipts: [["Leo Jiang, “Who’s Making Trillions Off the AI Boom?”", SRC.leoVid], ["Edited transcript of the video", SRC.leoTx], ["Lightwave on LightCounting: Ethernet transceivers +120% in 2026", SRC.lc120], ["TrendForce: Nvidia and Broadcom begin shipping CPO switches (July 2026)", SRC.cpoShip], ["Nvidia on its silicon photonics switches: 3.5× less power, front-panel lasers", SRC.nvCpo], ["Lumentum on external laser sources", SRC.elsLite], ["Tom’s Hardware: Lumentum’s CEO on the indium phosphide squeeze", SRC.inpShort], ["TIKR: Lumentum sold out through early 2029 (Oct 2026)", SRC.liteSold], ["TrendForce: Nvidia’s $2B stakes and the InP shortage", SRC.nvInp]],
    viz: "light", echo: { pose: "pounce", acc: "pounce", name: "Laser Chaser" }
  },
  {
    id: "cuda", die: [4, -3], stance: "push",
    layer: "C", tldr: ["The CUDA moat is deepest where the money isn’t", "Switching costs are fixed costs. Nvidia’s top three customers are 44% of its sales, and buyers that size already build bridges: Gemini 3 trained on TPUs, Meta rents TPUs, OpenAI is turning on AMD."],
    title: "The CUDA moat is deepest where the money isn’t.",
    h2: "The CUDA moat | is deepest | where the money isn’t.",
    short: "Where the money isn’t",
    hook: "Leo Jiang calls CUDA a 20-year trap. But switching costs barely scale, and most of Nvidia’s money comes from the few who can pay them.",
    ref: { label: "Leo Jiang, “Who’s Making Trillions Off the AI Boom?” (2026): CUDA’s 20 years of trained developers, and why switching is so hard", href: SRC.leoVid },
    signal: `<p class="claim">A moat stops armies | that can’t afford | a bridge.</p>
      <p>The case for CUDA is real. Nvidia has trained developers on it for about 20 years, every framework is tuned for it first, and leaving means rewriting code, retraining engineers and risking a training run that costs hundreds of millions of dollars.</p>
      <p>But the money is concentrated. Nvidia’s three biggest customers were 44% of its sales in the first half of fiscal 2027, by The Information’s count from its filings. Buyers that size can build bridges, and in 2026 they did: Meta reportedly signed to rent Google’s TPUs for training, OpenAI brought its first AMD Helios racks online in Q3 2026, the start of a 6-gigawatt deal, and Gemini 3 and Claude Opus 4.5 were trained mostly off Nvidia.</p>`,
    takes: [
      ["Switching costs are fixed costs.", "Rewriting kernels, retraining a team and de-risking one big run cost about the same whether you spend $10 million a year on compute or $10 billion. For a startup that bill is fatal. For a lab spending tens of billions it’s a rounding error, and the payoff, a second supplier and leverage on price, grows with the spend. Anthropic hired former Google TPU and compiler engineers, and now trains and serves across TPUs, Amazon’s Trainium and GPUs."],
      ["The few have already left once.", "Google trained Gemini 3 on its own TPUs, and Anthropic’s deal covers up to a million of them. Meta, one of Nvidia’s biggest buyers, reportedly signed in February 2026 to rent TPUs for training, the same week AMD said it would sell Meta up to $60 billion of chips. OpenAI’s 6-gigawatt AMD deal starts with a gigawatt in the second half of 2026, and on November 3 AMD said OpenAI and Anthropic were among the first customers to bring its Helios racks online. Jensen Huang’s retort was that TPU growth was “100% Anthropic.” That’s the point: one buyer with the right engineers is enough to make a second ecosystem real."],
      ["Agents are eating two of the three costs.", "Leo Jiang asserts that switching off CUDA costs three things: rewriting code, retraining engineers and risking the run. Coding agents now chip away at the first two. AMD runs agents that write and tune kernels for its GPUs, a Google team open-sourced one that writes TPU kernels, and in January 2026 a developer used Claude Code to port a CUDA backend to AMD’s ROCm in about 30 minutes: simple kernels, but a sign of where this goes. What’s left is the risk of the run, and that lives in the whole system: racks, networking, supply. My read: Nvidia’s moat is moving from the software to the rack."]
    ],
    bet: `The next CUDA is a translator. Back what makes chips interchangeable, like kernel agents, compilers and inference runtimes that run one model on any hardware. They sell the many what the few built in-house. Be wary of startups whose only edge is knowing one vendor’s stack best. And if the moat is moving into the rack, follow it into the wiring: <a href="#light">Silicon can’t make light</a>.`,
    wrong: "OpenAI’s AMD gigawatt slips, Meta’s TPUs stay a pilot, and the next frontier model trains only on Nvidia because nothing else keeps up. Then the moat held even at the top.",
    updates: [{ on: "Nov 3, 2026", tag: "post-AMD Q3", why: "On its Q3 call AMD said OpenAI and Anthropic were among the first customers to bring its Helios racks online. The signal and take 2 now say the AMD gigawatt has started, not that it’s due.", was: "Originally written when OpenAI’s first AMD gigawatt was still due in the second half of 2026." }],
    note: "Not investment advice. The 44% is The Information’s count from Nvidia’s filings; the switching cost on the slide is illustrative.",
    receipts: [["Leo Jiang, “Who’s Making Trillions Off the AI Boom?”", SRC.leoVid], ["The Information, via Herald Corp: Nvidia’s top three customers at 44% of sales", SRC.nvTop3], ["SemiAnalysis: TPUv7 and the Anthropic deal", SRC.tpuV7], ["VentureBeat: Gemini 3 and Claude Opus 4.5 trained on TPUs", SRC.vbTpu], ["SiliconANGLE: Meta to rent Google TPUs (Feb 2026)", SRC.metaTpu], ["Reuters, via Free Malaysia Today: Meta’s AMD and Google deals", SRC.metaAmd], ["OpenAI and AMD: 6 gigawatts, the first in 2H 2026", SRC.oaAmd], ["Constellation Research: AMD’s Q3 2026, first Helios racks online (Nov 2026)", SRC.amdQ3], ["AIM: Jensen Huang on TPU growth", SRC.tpuAnt], ["AIM: Anthropic’s TPU and compiler engineers", SRC.tpuEng], ["AMD’s GEAK kernel agents", SRC.geak], ["MaxKernel: agentic kernel generation for TPUs", SRC.maxKernel], ["Wccftech: Claude Code ports a CUDA backend to ROCm", SRC.ccRocm]],
    viz: "cuda", echo: { pose: "keynote", acc: "keynote", name: "Keynote Chef" }
  },
  {
    id: "circular", die: [-8, 3], stance: "push",
    layer: "F", tldr: ["Every buildout runs in a circle. Look for the exit.", "Rails were paid for partly in railroad bonds; 5G gear still sells on vendor credit. Lucent’s loop failed because nobody paid at the end. This one has a payer: Anthropic alone booked $33B in nine months."],
    title: "Every buildout runs in a circle. Look for the exit.",
    h2: "Every buildout | runs in a circle. | Look for the exit.",
    short: "Look for the exit",
    hook: "Suppliers funding customers isn’t a scandal. It’s how networks get built. What matters is whether a paying customer sits at the end.",
    ref: { label: "Congressional Research Service, “The Role of Circular Finance in Funding AI Investment” (Nov 16, 2026): the worried case, in full", href: SRC.crsCirc },
    signal: `<p class="claim">Money going in circles | isn’t the warning. | Money with no way out is.</p>
      <p>The worry peaked in November 2026. The IMF counts $1.4 trillion of future revenue promised in 14 circular AI deals since 2023, backed by about $650 billion of debt and $300 billion of equity. The chip index is down 34% from its June high, and Nvidia’s CEO, the force behind its customer financing, resigned on November 12.</p>
      <p>Underneath, the meter kept running. A one-year rental of an H100, a 2022 chip, rose almost 40% from October 2025 to March 2026, and Anthropic’s revenue hit $33.2 billion in 2026’s first nine months, up from $2.5 billion a year earlier.</p>`,
    takes: [
      ["Not new, and not a trick.", "Early US railroads often paid British iron makers partly in railroad bonds. In 1919, GM set up its own lender, GMAC, so dealers and buyers could finance its cars. A supplier funding its customer is betting the customer’s customers will show up, and it’s often the best-placed lender: it knows the gear and sees demand first."],
      ["Telecom shows how the loop works, and where it breaks.", "An equipment maker lends a carrier the money for its gear, the carrier builds the network, and subscribers’ bills repay the loan. Around 2000, Lucent committed about $8.1 billion this way, roughly a quarter of its revenue. It broke where borrowers had no subscribers yet: Winstar went bankrupt in 2001 after drawing on a $2 billion Lucent credit line. Marc Andreessen calls 2000 a telecom crash, not an internet one: a crash that big needs a credit bubble, and the debt sat with the carriers, whose overbuilt fiber took 15 years to fill and is “all in use today.” The tool never left: Ericsson’s and Nokia’s 5G gear for India’s Jio came with about $3.6 billion of export-agency credit, behind what Sweden’s agency calls the fastest 5G rollout anywhere."],
      ["This loop has an exit, and it’s tightening in public.", "The end of this loop pays, which is Andreessen’s case for why this isn’t 2000: the spenders are “the bluest chip of companies,” and money spent on running GPUs turns into revenue right away. Anthropic’s revenue grew more than 13-fold in a year, and the oldest chips in the loop rent for more, not less. When a number looked too big, it shrank before anything broke: Nvidia’s $100 billion OpenAI letter of intent became a $30 billion equity check, and its proposed guarantee for OpenAI’s data center project fell from $250 billion to under $120 billion. Then Anthropic’s IPO brought in about $81 billion from public investors who sell it nothing, alongside $26 billion from partners."]
    ],
    bet: `Separate the loop from the leverage. Back the businesses where outside money enters: products that people and companies pay for out of their own budgets, and suppliers that fund customers out of cash flow. Be wary of the borrowed middle, like a neocloud or project company whose debt only works if one customer’s contract does. It’s the same line as <a href="#builders">Back the builders</a>: busts break leverage, not the network.`,
    wrong: "The exit narrows: Anthropic’s and OpenAI’s revenue goes flat for two quarters while their compute commitments keep climbing, and rents for older chips start to fall. Then the loop has no way out, and it’s Lucent with bigger numbers.",
    note: "Not investment advice. The IMF’s $1.4 trillion is future revenue promised in the deals, not money invested.",
    updates: [{ on: "Nov 18, 2026", tag: "post-IPO pricing", why: "Anthropic priced its IPO at $83 a share, above its marketed range, so public investors put in about $81 billion, alongside $26 billion from partners. Take 3 now uses it.", was: "Originally said about $68 billion from public investors." }],
    receipts: [["Congressional Research Service: The Role of Circular Finance in Funding AI Investment (Nov 2026)", SRC.crsCirc], ["TNW on the IMF’s Global Financial Stability Report (Oct 2026)", SRC.imfCirc], ["Reuters, via The Star: the chip slide and Nvidia’s financing deals", SRC.semisDown], ["SemiAnalysis: H100 one-year rentals up almost 40%", SRC.h100Rent], ["Calcalist: Anthropic’s nine-month revenue", SRC.ant9m], ["Fortune: Anthropic prices its IPO (Nov 18, 2026)", SRC.antIpo], ["Business Standard on the FT: Nvidia’s $30B in place of $100B", SRC.nvOai30], ["TNW on the WSJ: Nvidia halves its OpenAI guarantee", SRC.nvBackstop], ["Onmanorama on Reuters: Colette Kress and the financing deals", SRC.kress], ["American rails: bonds paid for British iron", SRC.rails], ["Ward’s Auto: a century of GM’s car loans", SRC.gmac], ["Tomasz Tunguz: Lucent, Nortel and Cisco’s vendor loans", SRC.lucent], ["eWeek (2001): Vendor financing backfires", SRC.winstar], ["Cheeky Pint: Marc Andreessen on 2000 as a telecom credit bubble (Oct 2025)", SRC.andCheeky], ["Latent Space: Marc Andreessen on the fiber overbuild and today’s spenders (Apr 2026)", SRC.andLatent], ["EKN: the export credit behind Jio’s 5G with Ericsson", SRC.jioEkn], ["Finnvera: $1.5B guarantee for Nokia’s 5G deliveries to Jio", SRC.jioFinn], ["AI Magazine: OpenAI’s paying subscribers", SRC.oaSubs]],
    viz: "circular", echo: { pose: "wheel", acc: "wheel", name: "Loop Runner" }
  },
  {
    id: "robots", die: [8, 3], stance: "original",
    probeHook: "China builds the bodies. Waymo shows the factory was never the hard part.",
    layer: "M", tldr: ["A humanoid is an EV with legs. Building it is the easy part.", "Same parts list as an electric car, so China ships 97% of humanoids and makes the magnets in every joint. But a factory isn’t a market: Waymo ordered up to 82,000 cars in 2018 and runs about 4,000 today. Optimus has the line. It hasn’t started the curve."],
    title: "A humanoid is an EV with legs. Building it is the easy part.",
    h2: "A humanoid is | an EV with legs. | Building it is | the easy part.",
    short: "An EV with legs",
    hook: "A humanoid’s parts list reads like an EV’s, so China ships nearly all of them. But Waymo ordered 82,000 cars in 2018 and runs about 4,000.",
    ref: { k: "Reference design", label: "My own read of 2026 humanoid shipments (Smart Analytics Global), the IEA’s Global EV Outlook and Waymo’s ten-year ramp", href: SRC.sagH1 },
    signal: `<p class="claim">Strip off the skin | and a humanoid | is an EV parts list.</p>
      <p>Chinese makers shipped more than 97% of the world’s humanoid robots in the first half of 2026, by Smart Analytics Global’s count.</p>
      <p><b>Where Optimus fits.</b> America’s biggest bet is built on a car factory. Tesla turned its Model S and X line at Fremont into an Optimus line, started early production in October 2026, and Musk says 20,000 a week is about a year away. That’s the easy part. The slow part hasn’t started: in January 2026, Musk admitted no Optimus was doing useful work at Tesla, and sales are planned for the end of 2027. Waymo is the curve: it ordered up to 82,000 cars in 2018 and runs about 4,000 today.</p>`,
    takes: [
      ["The parts list is an EV’s.", "A humanoid moves on roughly 30 joint motors, each with a rare-earth magnet, a gearbox and a driver, all fed by a battery pack and power electronics. That’s an electric car’s supply chain, shrunk and multiplied. China made about 16 million of the world’s 22 million electric cars in 2025 and over 80% of the battery cells, per the IEA, and it’s riding the same cost curve with robots: Unitree’s R1 starts at $5,900, under a third of the $20,000-plus expected for Optimus, and Unitree makes money doing it."],
      ["The joint is the choke point.", "Actuators, the motor-and-gear joints, are 40% to 60% of a humanoid’s bill of materials, McKinsey estimates, and China makes over 90% of the rare-earth magnets inside them. When China started licensing magnet exports in 2025, Musk told investors within weeks that Optimus production had been hit. America’s fixes are slow: MP Materials’ second Texas magnet plant isn’t due to start commissioning until 2028. And in July 2026 the FCC barred new foreign-made robots from US authorization, which keeps Chinese robots out but not Chinese parts."],
      ["The factory is the easy part.", "When Waymo opened driverless rides to the public in Phoenix in 2020, it had just over 300 vans, and its CEO said it had taken two years to run three cars driverless at the same time and another year to reach a hundred. It went deep in one city for years, then got fast: 500,000 paid rides a week by spring 2026 and 15 US cities by October. The bottleneck was never the assembly line. It was proving each car safe on each street. Humanoids need their Phoenix too: one kind of building, one job, one paying customer. A home is the hardest city there is."]
    ],
    bet: `Back the joint, not the humanoid. Every robot, humanoid or not, runs on motors, magnets and gearboxes, and today they come mostly from China. Back actuator makers and magnet supply outside it, and motor designs that need fewer heavy rare earths. Then back robots that pick a Phoenix: a narrow job with a paying customer, where the help each robot needs falls week by week. Be wary of humanoid makers valued on production targets; Figure was valued at $39 billion in 2025, more than four times Unitree’s IPO price. A factory is a line, trust is a curve, and <a href="#physical">There’s no internet for hands</a> is what bends it.`,
    wrong: "Magnet and actuator capacity outside China ramps fast, and general-purpose humanoids work in ordinary homes by 2028 with almost no human help. Then bodies are a commodity, the one-city years get skipped, and whoever builds the most wins.",
    note: "Not investment advice. Shipment shares are Smart Analytics Global’s estimates; the actuator share is McKinsey’s; ride counts are Waymo’s; production targets are Musk’s.",
    receipts: [["TechRepublic on Smart Analytics Global: Chinese vendors shipped 97% of humanoids (H1 2026)", SRC.sagH1], ["Unitree’s IPO pricing and first-half estimates", SRC.unitreeH1], ["Engadget: Unitree’s R1 for under $6,000, Optimus at $20,000-plus", SRC.unitreeR1], ["Fortune: Unitree’s debut against Figure’s $39 billion", SRC.figure39], ["IEA Global EV Outlook 2026: manufacturing and trade", SRC.ieaEv], ["IEA: China makes over 80% of battery cells", SRC.ieaCells], ["TNW: actuators are 40–60% of a humanoid’s bill of materials", SRC.actBom], ["OilPrice: about 30 motors per robot, and the magnet licenses", SRC.motors30], ["FCC: foreign-made robots added to the Covered List (July 2026)", SRC.fccRobots], ["Zacks: MP Materials’ 10X plant to start commissioning in 2028", SRC.mp10x], ["Drive Tesla Canada: Fremont’s S/X line becomes Optimus’s, with 20,000 a week ‘about a year away’", SRC.teslaLine], ["TechCrunch: Tesla starts Optimus production (Oct 2026)", SRC.teslaQ3], ["CNN via RNZ: Optimus for sale by the end of 2027", SRC.optSale], ["Electrek: Musk says no Optimus does useful work yet (Jan 2026)", SRC.muskUseful], ["The Drive: Waymo orders up to 62,000 minivans, with up to 20,000 Jaguars on option (2018)", SRC.waymoOrder], ["Bloomberg: Waymo opens fully driverless rides in Phoenix (Oct 2020)", SRC.waymo2020], ["TechCrunch: Waymo’s ridership, 50K → 500K a week", SRC.waymo500], ["Alphabet Q3 2026: 300 million autonomous miles, 15 cities", SRC.waymoQ3], ["TechCrunch: Waymo’s fleet of about 3,000 and its remote helpers", SRC.waymoRA], ["TechCrunch: Waymo’s fleet data, about 4,000 robotaxis (Sept 2026)", SRC.waymoFleet]],
    updates: [{ on: "Sept 24, 2026", tag: "post-fleet count", why: "TechCrunch’s read of Waymo’s fleet data put it at about 4,000 robotaxis, up from the roughly 3,000 Waymo had cited since late 2025. Eight years after its order, that’s still about one car in twenty of the 82,000.", was: "Originally written with “runs about 3,000.”" }],
    viz: "robots", echo: { pose: "assemble", acc: "assemble", name: "Builder" }
  },
  {
    id: "physical", die: [8, 5], stance: "build",
    updates: [{ on: "Nov 10, 2026", tag: "post-Mercor round", why: "Mercor raised $750 million at a $20 billion valuation. Take 2 now names it: it pays experts to show AI models how their jobs are done, and pays businesses for wearable-camera video of their staff at work, which it licenses to AI and robotics companies.", was: "Originally written without Mercor." }],
    probeHook: "Robots have no internet to learn from. The first real business is filming one.",
    layer: "M", tldr: ["There’s no internet for hands. Physical AI has to film one.", "Robot models scale with physical data, and there’s none to scrape. Generalist: 270K → 500K hours, 64% → 99% success. Figure pays people to film their chores. The scoreboard: Waymo runs about one remote helper per 40 cars; humanoids are still at one per robot."],
    title: "There’s no internet for hands. Physical AI has to film one.",
    h2: "There’s no internet | for hands. | Physical AI has | to film one.",
    short: "No internet for hands",
    hook: "Robots need footage of hands at work, and almost none exists. The first business is recording it, scored by how often a human has to step in.",
    ref: { label: "Generalist, “GEN-0: Embodied Foundation Models That Scale with Physical Interaction” (Nov 2025): the first scaling laws for robot data", href: SRC.gen0 },
    signal: `<p class="claim">Robots have | no internet to read. | So we’re filming one.</p>
      <p>In November 2025, Generalist showed that robot models get predictably better as they train on more physical data, the same kind of scaling law that powered language models. It took 270,000 hours of robots doing real tasks, growing by 10,000 hours a week. By April 2026 it had half a million hours, and its new model reached 99% average success on tasks where its earlier models managed 64%.</p>
      <p>Now that data has a price. Figure’s Index app pays people to film their own everyday work: over 44,000 weekly users, more than 16 million videos and $15 million paid out so far. Figure says it will spend over $1 billion on data and compute in the next 12 months.</p>`,
    takes: [
      ["There’s no internet for hands.", "Meta trained Llama 3 on about 15 trillion tokens of text the internet had already written. Nobody ever filmed an internet’s worth of hands folding, wiping and fixing things. Generalist’s half a million hours is far bigger than any public robot dataset, and it’s still only about 57 years of one robot working nonstop. For robots, the scarce input isn’t chips or clever models. It’s recorded touch."],
      ["Every early robot is a data rig with a job.", "In January 2026, Musk admitted no Optimus was doing useful work at Tesla yet; the robots were there to learn. There are three ways to fill the gap. Teleoperation records the exact motions: 1X’s $20,000 NEO ships with an Expert Mode, where an operator in VR takes over chores it doesn’t know. Human video records the variety: Figure taught its robot to get around homes from human video alone, and Index takes in 30 minutes of video every second. Mercor, which pays more than 5 million experts to show AI models how their jobs are done, now films the work too: it pays businesses for wearable-camera video of their staff on shift and licenses the footage to AI and robotics companies. Robot fleets record scale: Generalist was adding 10,000 hours a week. The winners will blend all three."],
      ["The remote human is the scoreboard.", "Waymo started with a safety driver in every car. In 2026 it keeps about 70 remote assistance agents on duty for a fleet of about 3,000, roughly one helper for every 40 cars, and they advise stuck cars rather than drive them. Humanoids start back at one person per robot. Every hour a helper spends teaching is data, and every hour the robot doesn’t need one is margin. The business works when that ratio falls the way Waymo’s did."]
    ],
    bet: `Back the data engine. Tools that capture human hands cheaply, like wearable cameras, gloves and phone apps; teleoperation and remote-assistance platforms that turn every stuck robot into a training example; and robots placed in paid but forgiving jobs, where every working hour is also a data hour. Then watch the number nobody publishes yet: minutes of human help per robot per day. When it falls, the engine is working, and <a href="#robots">A humanoid is an EV with legs</a> is why the bodies will be cheap enough to run this way.`,
    wrong: "World models and simulation get good enough that real robot data stops mattering, or human video alone turns out to be enough. Then recorded robot hours stop being scarce, and the data moat drains.",
    note: "Not investment advice. Hours and success rates are Generalist’s; Index figures are Figure’s own; Mercor’s expert count is its own; the helper ratio is worked out from TechCrunch’s figures.",
    receipts: [["Generalist: GEN-0 and scaling laws for robot data (Nov 2025)", SRC.gen0], ["Generalist: GEN-1 and half a million hours (Apr 2026)", SRC.gen1], ["The Robot Report: GEN-1 lifts success from 64% to 99%", SRC.gen1rr], ["Meta: Llama 3 pretrained on over 15T tokens", SRC.llama3], ["Figure: Introducing Index (Aug 2026)", SRC.figIndex], ["Figure: Project Go-Big, navigation from human video", SRC.goBig], ["1X: NEO and Scheduled Expert Mode", SRC.neoOrder], ["Electrek: Musk says no Optimus does useful work yet (Jan 2026)", SRC.muskUseful], ["Bloomberg: Waymo goes fully driverless in Phoenix (Oct 2020)", SRC.waymo2020], ["TechCrunch: about 70 remote assistance agents for about 3,000 cars", SRC.waymoRA], ["Mercor: host robotics data collection at your business", SRC.mercorBot], ["Ventureburn: Mercor raises $750 million at a $20 billion valuation (Nov 2026)", SRC.mercorD]],
    viz: "physical", echo: { pose: "mocap", acc: "mocap", name: "Mocap" }
  },
  {
    id: "ledger", die: [1, 6], stance: "original", probe: true,
    probeHook: "The screens fell. The lock took off. The ledger is next.",
    layer: "A", tldr: ["SaaS that survives AI is a ledger or a lock", "The screens fell and stayed down: HubSpot −33%, monday.com −36%. The locks took off: Okta +146%, CrowdStrike +120%, because every agent is a new key to guard. The ledger survived but isn’t paid yet: Salesforce +4%."],
    title: "SaaS that survives AI is a ledger or a lock.",
    h2: "SaaS that survives | AI is a ledger | or a lock.",
    short: "The ledger and the lock",
    hook: "The SaaSpocalypse sorted software by one question: does an agent still need you? It needs the record it writes to and the lock that decides what it may touch. Everything else was a screen.",
    ref: { k: "Reference design", label: "My own read of 2026’s software split (SaaStr’s winners and losers), CrowdStrike’s record quarter and Palo Alto Networks’ 2026 identity survey", href: SRC.lkSaastr },
    signal: `<p class="claim">AI ate the screens. | It made the ledger | and the lock | worth more.</p>
      <p>Early in 2026, about $2 trillion came off software stocks on the fear that AI agents would do the work software seats were sold for. By September the software index had bounced about 40% from its April low, but the companies didn’t move together. CrowdStrike was up 83% for the year and Snowflake 73%; HubSpot was down 33%, monday.com 36% and Figma 35%. Twilio and monday.com had both grown 22% the quarter before, and finished 109 points apart.</p>
      <p>By late October the gap was wider. Okta, which guards logins, was up 146% for the year and CrowdStrike 120%. In August CrowdStrike reported a record $333 million of new annual recurring revenue for the quarter, up 51%, and its CEO said the market had accepted “that AI adoption needs security.” Salesforce, the system of record for sales, was up 4% through early September.</p>`,
    takes: [
      ["Everything between the ledger and the lock is a screen.", "A ledger is the record an agent has to read and write: the customer list, the books, the patient chart. A lock decides who and what may touch it. Most other SaaS was a screen for people to click, sold by the seat, and seats are the line CIOs cut first when budget moves to AI. Even security got punished when it billed by the head: Zscaler, which charges per user, fell about 31% on its May results. Its new product for agent traffic is priced by traffic and requests, and non-seat deals went from about 25% to 30% of its new contract value in a single quarter."],
      ["Every agent is a new key to guard.", "Palo Alto Networks counts 109 machine identities for every human in the average company, up from 82 a year earlier, and companies expect their AI agents to grow 85% in the next year. Each one is a login that can be stolen, and attackers get the same models: in a month, Anthropic’s Mythos Preview and about 50 partners found more than 10,000 high- or critical-severity flaws in the world’s most important software. So the lock is the rare SaaS whose market grows with agents, not employees. CrowdStrike’s ARR from customers on Falcon Flex, its draw-down plan, passed $2.29 billion, up 101%, and its identity business grew 34%."],
      ["The ledger and the lock are merging.", "This year the record-keepers bought locks and the lock-makers bought keys. ServiceNow, which runs IT and service records for big companies, bought Veza, which maps who and what can reach each system, then Armis for about $7.75 billion. Palo Alto closed its $25 billion purchase of CyberArk to secure “every identity — human, machine, and agent,” and Google closed its $32 billion purchase of Wiz. Ledgers are fencing their data too: in 2025 Salesforce changed Slack’s terms so outside AI tools like Glean can’t store or index its messages. My read: the decade’s winners own both halves, the record of what’s true and the rules for who may change it."]
    ],
    bet: `Back the ledger the market hasn’t paid for yet, and the lock it already has. Systems of record that charge agents to read and write, per call or per action rather than per seat, above all in regulated records like health, finance and government. Identity and runtime security for agents, priced by what it protects. And the tools that join the two: permissions, audit trails and the policies that decide what each agent may do. Be wary of seat-priced apps whose product is mostly a screen, and of security still billed per employee. <a href="#saas">AI eats the seat, not the software</a> covers how the ledger gets paid.`,
    wrong: "AI labs become the lock and agents keep their own records. If models that find and fix flaws on their own turn security into a feature, a fear that helped knock CrowdStrike and Okta down about 10% on November 5, and companies let agents rebuild their records in-house, neither half needs a SaaS company.",
    note: "Not investment advice. Stock moves are year to date at the dates shown, from SaaStr and the I/O Fund; ARR figures are CrowdStrike’s; identity counts are from Palo Alto Networks’ survey.",
    receipts: [["Kiplinger: the roughly $2 trillion SaaSpocalypse", SRC.lkKip], ["SaaStr: the winners and losers of 2026 so far (Sept 2026)", SRC.lkSaastr], ["I/O Fund: Okta +146%, CrowdStrike +120% (Oct 2026)", SRC.lkIo], ["CrowdStrike: record Q2 fiscal 2027 (Aug 2026)", SRC.lkCrwd], ["CrowdStrike Q2 call: identity ARR up 34%", SRC.lkCrwdCall], ["TIKR on Zscaler’s per-user pricing and its May drop", SRC.lkZs], ["Palo Alto Networks: 2026 Identity Security Landscape, 109 to 1", SRC.lkPanwId], ["Help Net Security: machines +77%, people +56% expected", SRC.lkHns], ["VentureBeat: CyberArk’s 2025 count, 82 to 1", SRC.lkVb82], ["Anthropic: Project Glasswing and Mythos Preview", SRC.lkGlass], ["Anthropic: Glasswing’s first update, 10,000+ flaws", SRC.lkGlassUpd], ["SecurityBrief: ServiceNow completes its $7.75 billion Armis deal, after Veza (Apr 2026)", SRC.lkArmis], ["ITPro: Palo Alto closes its $25 billion CyberArk deal", SRC.lkCyberArk], ["SecurityWeek: Google closes its $32 billion Wiz deal", SRC.lkWiz], ["Reuters: Salesforce blocks AI rivals from Slack data (2025)", SRC.lkSlack], ["MarketWatch: cybersecurity’s November 5 rout", SRC.lkNov5]],
    viz: "ledger", echo: { pose: "book", acc: "book", name: "Bookkeeper" }
  },
  {
    id: "asic", die: [8, -3], stance: "build",
    probeHook: "A GPU can run anything. At gigawatt scale, that’s the expensive part.",
    layer: "C", tldr: ["GPUs discover the model. ASICs mass-produce it.", "Moving data costs more than math, and chips built for one job move less of it. Custom chips grow 44.6% in 2026 vs 16.1% for GPUs, and Omdia sees them outshipping GPUs in 2028. The catch was a ~$725M, multi-year design. OpenAI just taped one out in 9 months."],
    title: "GPUs discover the model. ASICs mass-produce it.",
    h2: "GPUs discover | the model. | ASICs mass-produce it.",
    short: "Discover, then mass-produce",
    hook: "A chip built for one settled model beats a GPU on speed, power and cost. The catch: about $725 million and years per design. AI cuts the years.",
    ref: { label: "Mark Horowitz, “Computing’s Energy Problem” (ISSCC 2014): moving data costs more than math", href: SRC.axHorowitz },
    signal: `<p class="claim">A GPU can run anything. | It pays for that | on every token.</p>
      <p>A CPU has dozens of powerful cores that work through hard tasks one step at a time; a GPU has thousands of simpler ones that all work at once. That wins any job made of millions of small, identical sums, from fluid simulations to early Bitcoin mining to the matrix multiplication that AI training and inference are built on.</p>
      <p>The biggest buyers now design their own: TPUs are nearly 78% of the AI servers Google is buying in 2026, and Amazon has over $225 billion of Trainium commitments. TrendForce expects custom chip shipments to grow 44.6% in 2026, against 16.1% for GPUs. Units aren’t dollars, and Nvidia still takes most of the money, but the volume is moving.</p>`,
    takes: [
      ["Moving data costs more than math.", "In Mark Horowitz’s energy table, fetching a 32-bit number from DRAM costs 640 picojoules and multiplying two of them costs 3.7, so one trip costs as much as about 170 multiplies. A general-purpose chip spends much of its energy fetching and scheduling so it can run anything. A TPU is built around a systolic array: a grid where each number is read once and handed from one multiplier to the next, like a heartbeat. Amazon says Trainium3 makes over five times the tokens per megawatt of Trainium2, and when power is the limit, tokens per watt is revenue per site."],
      ["Latency is where the weights live.", "To write each new word, a model rereads its weights. A Rubin GPU pulls them from HBM beside the chip at up to 22 TB/s; Groq’s chips keep them in SRAM on the chip, at about 156 TB/s each. In December 2025, Nvidia paid a reported $20 billion to license Groq’s technology and hire its founder, Jonathan Ross, who helped start Google’s TPU program. In August 2026, the Groq-based LPX ran about four times faster than the next-fastest public endpoint on one model. The GPU leader bought an ASIC to fix its latency."],
      ["The catch was the calendar. AI is shrinking it.", "A big 2-nanometer chip costs about $725 million to design, by IBS’s estimate, and usually two to three years to tape out, while models change far faster. That made ASICs a bet only gigawatt buyers could place: $725 million is under 2% of the $40 billion-plus Nvidia says it sells into each gigawatt. Now the wait is shrinking: OpenAI took Jalapeño from first design to tape-out in nine months, helped by its own models, and Meta is shipping four MTIA generations in two years. Meta also scrapped Olympus, a chip for both jobs: at gigawatt scale, its Yee Jiun Song said, paying 30% more for that flexibility is “completely unacceptable.”"]
    ],
    bet: `Back the picks and shovels of custom silicon, not the chips. The design partners that turn a buyer’s spec into silicon: Broadcom (about $58 billion of AI revenue in fiscal 2026, from six custom-chip customers), MediaTek, Marvell and Alchip. The AI tools that cut a chip’s design clock from years to months. And the compilers and runtimes that make a new chip useful the day it ships. Be wary of chip startups racing Nvidia on training, or betting one chip on one model shape. <a href="#cuda">The CUDA moat is deepest where the money isn’t</a> is why the buyers who can pay the fee already are.`,
    wrong: "Models change faster than chips. If the next leap reshapes the work, say a new architecture or reasoning that leans on memory more than math, a chip frozen for last year’s models is stranded and the GPU’s flexibility pays for itself. Or Nvidia keeps absorbing ASIC ideas, as it did with Groq, and sells the speed without the lock-in.",
    note: "Not investment advice. Energy figures are Horowitz’s 45 nm numbers; shipment forecasts are TrendForce’s and Omdia’s; per-chip SRAM bandwidth is worked out from Tom’s Hardware’s rack figures; the design-fee share on the slide is illustrative.",
    receipts: [["Mark Horowitz, “Computing’s Energy Problem” (ISSCC 2014)", SRC.axHorowitz], ["Jouppi et al., the first TPU’s 65,536-multiplier array (2017)", SRC.axTpu1], ["TrendForce: TPUs nearly 78% of Google’s AI servers in 2026", SRC.axTfGoogle], ["Tom’s Hardware: custom ASICs +44.6% vs GPUs +16.1% (May 2026)", SRC.axToms], ["Omdia: custom AI chips outship GPUs in 2028 (Aug 2026)", SRC.axOmdia], ["Amazon: $225 billion of Trainium commitments (Q1 2026)", SRC.axAmznQ1], ["Amazon: Trainium3’s tokens per megawatt (July 2026)", SRC.axAmznChips], ["Tom’s Hardware: four MTIA chips on a six-month cadence", SRC.axMtiaCadence], ["TechRepublic: Meta cancels Olympus, the 30% premium", SRC.axOlympus], ["Bizon on Vera Rubin specs (Mar 2026)", SRC.gtcBuy], ["Tom’s Hardware: Groq 3 LPX and its first benchmark (Aug 2026)", SRC.axLpx], ["TechCrunch: Nvidia licenses Groq’s tech (Dec 2025)", SRC.axGroq], ["CTV News, via Reuters: Groq’s founder and Google’s TPU", SRC.axGroqRoss], ["CSIS: about $725 million to design a 2 nm chip", SRC.axDesign], ["HotHardware: Jalapeño versus the usual two to three years", SRC.axJalTime], ["OpenAI and Broadcom: Jalapeño in nine months (June 2026)", SRC.axJalapeno], ["Broadcom Q3 FY2026 call: $58 billion AI year, six XPU customers", SRC.axAvgo], ["FourWeekMBA on Jensen Huang: $40 billion-plus per gigawatt", SRC.axNvGw]],
    viz: "asic", echo: { pose: "stamp", acc: "stamp", name: "Stamper" }
  },
  {
    id: "tpu", die: [8, -7], stance: "push",
    probeHook: "Nvidia’s GPU is faster per chip. Google’s TPU is cheaper per token. Only one of those is the bill.",
    layer: "C", tldr: ["A TPU isn’t a faster GPU. It’s a better one.", "Chip for chip, Nvidia’s Rubin is faster. But a TPU fetches each number once and spends the energy it saves on math, so it wins on tokens per watt and per dollar: SemiAnalysis puts an Ironwood’s cost to Google about 44% below a GB200’s. Specialization compounds, with TPU 8t to train and 8i to serve, and whoever runs on TPUs inherits the cost edge."],
    title: "A TPU isn’t a faster GPU. It’s a better one.",
    h2: "A TPU isn’t | a faster GPU. | It’s a better one.",
    short: "Not faster. Better.",
    hook: "Forward Pass ends on “a TPU isn’t a better GPU.” Per chip, that’s right. Per watt and per token, it’s backwards: a TPU spends its energy on math, not on fetching numbers.",
    ref: { label: "Forward Pass, “How Google’s TPU Works (vs GPU)” (2026): the systolic array, and the line “a TPU isn’t a better GPU”", href: SRC.tpVideo },
    signal: `<p class="claim">Gemini 3 was trained | without a single | Nvidia GPU.</p>
      <p>Google released Gemini 3 in November 2025, trained entirely on its own Tensor Processing Units. A CPU has a few big cores that can run anything. A GPU has thousands of small ones running one instruction on many numbers at once, which is why chips built for graphics turned out to fit AI, and why the same GPU also runs fluid simulations and once mined crypto. A TPU can’t run an operating system or a game. Nearly all of it multiplies weight matrices by activation matrices, which is most of what a neural network does.</p>
      <p>Then the big buyers lined up. Anthropic signed for up to a million TPUs in October 2025, and Meta agreed to rent them in February 2026. In April, Google split its eighth generation by job, TPU 8t to train and TPU 8i to serve; Anthropic took about 3.5 gigawatts more from 2027; and Sundar Pichai said TPUs would go into select customers’ own data centers. In May, Blackstone committed $5 billion of equity to a TPU cloud with Google. They came for the price: SemiAnalysis estimates an Ironwood costs Google about 44% less to own than a comparable Nvidia GB200 server, and still about 30% less for an outside customer like Anthropic.</p>`,
    takes: [
      ["The math is cheap. Moving the numbers isn’t.", "A neural network multiplies its weights by its activations, the data flowing through it, trillions of times per answer, and the multiplying is the cheap part: in Mark Horowitz’s energy table, fetching a number from off-chip memory costs about 170 times as much as multiplying it. A TPU is built around a systolic array, named for the heart’s pumping. The weights are loaded into a grid of multiply-accumulate cells once and stay put; activations pulse in from the left, one clock tick at a time; each cell multiplies, adds the running sum from the cell above and passes both on. Nothing is decoded or fetched per step, and each number read is reused across its row: a 128 × 128 grid does 16,384 multiply-adds a cycle, and Trillium’s and Ironwood’s are 256 × 256. GPUs reuse data too, staging it in caches and registers, and their tensor cores are matrix engines of their own, but every operand still travels through a scheduler, a register file and an instruction stream built to run anything. The TPU skips that overhead, so more of every watt goes into the multiply. Google Brain’s bfloat16 halves the bytes per number, and the XLA compiler plans every move before the program runs."],
      ["Not faster. Cheaper per token.", "Chip for chip, Nvidia wins: Nvidia rates a Rubin GPU at up to 50 petaflops of 4-bit math for inference, and Google rates a TPU 8t at 12.6. But speed per chip isn’t the bill; power and cost per token are. Google’s first TPU had 30 to 80 times the operations per watt of the GPUs and CPUs of its day. TPU v4 used 1.3 to 1.9 times less power than Nvidia’s A100, Ironwood doubled Trillium’s performance per watt, and the eighth generation doubles Ironwood’s. In SemiAnalysis’s tests, Ironwood served a million tokens for about $0.18, against $0.22 on a B200 and $0.28 on a B300 at the same speed per user. It scales without losing the edge: one TPU 8t superpod links 9,600 chips with 2 petabytes of shared memory, against 72 GPUs in Nvidia’s NVL72, and optical circuit switches route around any failed cube of 64 chips. So the data centers built on TPUs and Google’s software, JAX, XLA, Pathways and, in preview, native PyTorch, get the cheapest tokens, and the rest pay Nvidia’s margin."],
      ["Specialization compounds. So Google split the heart.", "A GPU is one chip for every job: training, serving, physics. Google is going the other way. Training is compute-bound: each weight is reused across a batch of millions of tokens, so the math stays busy. Serving is memory-bound: to write each word, a model rereads its weights and the whole conversation so far, its KV cache, doing about two operations per number it reads, while a TPU 8t needs nearly 2,000 per byte to stay busy. So TPU 8i gives up a fifth of 8t’s math for a third more memory bandwidth, triples on-chip SRAM to 384 MB to keep the cache on the chip, cuts on-chip collective latency fivefold, and swaps the torus for Boardfly, which shortens the worst path across 1,024 chips from 16 hops to 7 for mixture-of-experts models like Gemini 3. As agents loop thousands of calls, each waiting on the last, the gap between the two jobs only widens. Nvidia and Amazon are splitting too: Nvidia pairs Rubin with SRAM-packed Groq 3 chips for decode, and in December AWS paired Trainium3 with an SRAM chip of its own. But Google has run TPUs in its data centers since 2015, and its program is still the most mature among the hyperscalers; Microsoft’s first Maia chip only arrived in 2023."]
    ],
    bet: `The TPU stays the most energy-efficient AI chip on the market for the next decade, and specialization widens the lead: Google has a ten-year head start and the whole stack, from chip and optics to compiler, model and cloud, as every hyperscaler moves toward the same vertical integration. Back the data centers and labs that run on TPUs, since their cost per token is the industry’s floor: Anthropic, Meta, and Blackstone’s TPU cloud. Back what Google buys to build them: Broadcom and, reportedly, MediaTek on the chips; optical circuit switches and the optics around them (<a href="#light">follow the laser</a>); HBM and SRAM for the serving side (<a href="#memory">the bottleneck moved below the GPU</a>); and the software bridges, JAX, XLA, Pathways and PyTorch on TPU, that let more teams move over. Be wary of chip-for-chip benchmark wins; they measure the race Google chose not to run. And this isn’t a call against <a href="#cuda">Nvidia</a>, whose GPUs still run nearly everything else.`,
    wrong: "Another custom chip beats it. Microsoft already says Maia 200 tops TPU v7 on peak 8-bit math; if Maia, Trainium or MTIA delivers lower measured cost per token at frontier scale before 2030, the head start didn’t hold. Or AI stops being mostly matrix math, leaning on irregular work a compiler can’t plan ahead, and the GPU’s flexibility wins back the silicon. Or the advantage stays Google’s own: if by the end of 2028 Google’s outside TPU sales are still far short of the up to 10% of Nvidia’s annual revenue some Google Cloud executives have said they could capture.",
    note: "Not investment advice. Efficiency comparisons come from Google’s own papers and ratings and from SemiAnalysis’s cost models, not independent tokens-per-watt tests; per-chip figures are each company’s own ratings. The serving arithmetic is mine: 12.6 petaflops over 6.5 TB/s is about 1,930 operations per byte. Design partners are as reported. The slides’ arrays, floorplans, timings and energy split are schematic.",
    receipts: [["Forward Pass, “How Google’s TPU Works (vs GPU)” (video, 2026)", SRC.tpVideo], ["“How TPUs Work: Google’s Tensor Processing Units Explained” (video, Aug 2026)", SRC.tpVideo2], ["ByteMonk, “Google’s New TPU Quietly Ends the GPU Era?” (video, May 2026)", SRC.tpVideo3], ["Jouppi et al., the first TPU: 30–80× the operations per watt (ISCA 2017)", SRC.tpTpu1Pub], ["Jouppi et al., TPU v4: 1.3–1.9× less power than A100, and optical circuit switches (ISCA 2023)", SRC.tpV4], ["Google: Ironwood, 2× Trillium’s performance per watt (2025)", SRC.tpIronBlog], ["Google: eighth-generation TPUs, 8t and 8i (Apr 2026)", SRC.tp8t], ["Google Cloud: TPU 8t and 8i technical deep dive", SRC.tp8tDeep], ["SemiAnalysis: TPUv7, Gemini 3 and Ironwood’s cost of ownership (Nov 2025)", SRC.tpGemini], ["The Decoder: TPUs about 44% cheaper to own than GB200, per SemiAnalysis", SRC.tpDecoder], ["SemiAnalysis InferenceX: Ironwood’s cost per million tokens vs B200 and B300", SRC.tpInferX], ["Mark Horowitz, “Computing’s Energy Problem” (ISSCC 2014)", SRC.axHorowitz], ["Google Cloud: TPU system architecture (MXU, vector and scalar units)", SRC.tpArch], ["Google Cloud: bfloat16, the secret to high performance on Cloud TPUs (2019)", SRC.tpBf16], ["Google Cloud: inside the Ironwood stack, cubes and optical switching", SRC.tpIronwood], ["Google DeepMind, “How to Scale Your Model”: why decoding is memory-bound", SRC.tpScale], ["Tom’s Hardware: Google splits its TPU in two", SRC.tpToms8], ["The Next Platform: TPU 8tx and 8i Max (Nov 2026)", SRC.tpNp8], ["Tom’s Hardware: Rubin’s 224 SMs and 50 PF", SRC.tpRubin], ["Network World: Vera Rubin NVL72 at 3.6 EF", SRC.tpNvl72], ["The Register: Nvidia’s Groq 3 LPX, a decode accelerator (Mar 2026)", SRC.tpLpx], ["Tom’s Hardware: Groq 3 LPX splits inference with Rubin (Hot Chips 2026)", SRC.tpLpxHc], ["Tom’s Hardware: the custom AI ASIC state of play (May 2026)", SRC.tpAsics], ["ITPro: Microsoft’s Maia 200 vs Trainium and TPU v7 (Jan 2026)", SRC.tpMaia], ["Mobile World Live: AWS pairs Trainium3 with an SRAM chip (Dec 2026)", SRC.tpTrn3sr], ["TechCrunch: AWS launches Trainium (Dec 2020)", SRC.tpTrn1], ["The Stack: Gemini 3 is a sparse mixture-of-experts model", SRC.tpGeminiMoe], ["Anthropic: up to one million TPUs (Oct 2025)", SRC.tpAnth1m], ["Tom’s Hardware: Anthropic’s 3.5 GW of TPUs from 2027", SRC.tpAnth35], ["SiliconANGLE: Meta to rent Google’s TPUs (Feb 2026)", SRC.tpMeta], ["The Register: Google to sell TPUs into customers’ data centers (Apr 2026)", SRC.tpPichai], ["Blackstone: a $5 billion TPU cloud with Google (May 2026)", SRC.tpBx], ["Dataconomy: up to 10% of Nvidia’s revenue (Feb 2026)", SRC.tpTenPct]],
    viz: "tpu", echo: { pose: "pacer", acc: "pacer", name: "Cardiologist" }
  },
  {
    id: "bias", die: [6, 1], stance: "original",
    probeHook: "The weights don’t change mid-chat. The answers still drift.",
    layer: "M", tldr: ["AI bias isn’t only learned. Your first prompt steers it.", "Training bakes bias into the map: embedding models favored white-associated names in 85% of résumé tests. The chat steers the route: every new word looks back at what came before, so a first number, a pushback or a long talk pulls answers along. The same geometry lets labs measure the drift."],
    title: "AI bias isn’t only learned. Your first prompt steers it.",
    h2: "AI bias isn’t | only learned. | Your first prompt | steers it.",
    short: "Your first prompt steers it",
    hook: "Training builds a map where words sit near the ideas they were seen with, stereotypes included. Your first prompt picks the route through it.",
    ref: { k: "Reference design", label: "Anthropic’s “Persona vectors” (2025) and “The assistant axis” (2026): traits are directions in a model’s activations, and chats move models along them", href: SRC.biAxis },
    signal: `<p class="claim">The weights don’t move | when you chat. | The answers still do.</p>
      <p>In 2024, University of Washington researchers put about 120 first names on roughly 550 real résumés and asked three embedding models to match them to job listings. With everything else identical, they favored white-associated names in 85% of tests and female-associated names in 11%.</p>
      <p>In April 2025, OpenAI rolled back a GPT-4o update within days after users found it agreeing with nearly anything. In January 2026, Anthropic researchers showed a model’s helpful “Assistant” character is a direction inside it, and that emotional or philosophical chats slowly pull models off it.</p>`,
    takes: [
      ["Bias starts in the map.", "A model turns every word into a vector: a point in an embedding space with thousands of dimensions, placed near the words it was seen with. That geometry is why early word maps put king − man + woman next to queen, and how they learn stereotypes: a 2016 study found one would finish “man is to computer programmer as woman is to” with “homemaker.” The résumé test is the same effect a decade on. Deleting names doesn’t fix it, the authors note, because schools, cities and word choice can stand in for them."],
      ["Your first prompt picks the starting point.", "The weights don’t change while you chat. The context does: every new word is written by attending back to everything before it, so early framing keeps pulling. Put an irrelevant number in front of a model and its estimates drift toward it, the anchoring bias found in people. Push back with “Are you sure?” and the five AI assistants Anthropic tested often admitted mistakes they hadn’t made. Even position counts: models use the start and end of a long input far better than the middle."],
      ["Drift can be measured, and capped.", "Traits have directions too. Anthropic found persona vectors for flattery, hallucination and worse, watched them light up before the behavior showed, and steered models by adding or subtracting them. In January 2026 its researchers mapped 275 character types and found the helpful Assistant at one end of the main axis: coding chats kept models near it, emotional ones walked them away, and capping how far activations could slide cut harmful responses by about half without hurting benchmarks. And hundreds of fake example dialogues in one long prompt can talk a model out of its training. My read: bias isn’t a setting you audit once. It’s a position you monitor."]
    ],
    bet: `Back the instruments, not just the filters. Testing that asks the same question many ways, swapping the name, the order, the first number and the pushback, before a model touches hiring, lending or care. Monitoring that watches a model’s internal state, not only its words, as labs learn to read activations. And products that manage context: fresh starts and memory that don’t carry yesterday’s framing into today’s answer. Be wary of any “unbiased AI” claim that rests on one benchmark run with one prompt.`,
    wrong: "Bias turns out to be mostly a data problem. If better training makes answers stable however a chat starts, so the same question gets the same answer in any order, framing or length, then conversational drift is a bug that gets patched, not a lasting risk.",
    note: "Not investment advice. Hiring figures are from the University of Washington study; drift, steering and capping results are from Anthropic-led research on open-weight models; the slides’ maps are 2-D sketches of spaces with thousands of dimensions.",
    receipts: [["University of Washington: AI bias in résumé screening (Oct 2024)", SRC.biUw], ["Wilson and Caliskan: the 85.1% and 11.1% (AIES 2024)", SRC.biUwPaper], ["GeekWire: why removing names won’t fix it", SRC.biGeek], ["Mikolov et al.: word vectors (2013)", SRC.biMikolov], ["Bolukbasi et al.: “Man is to computer programmer as woman is to homemaker?” (2016)", SRC.biBolukbasi], ["OpenAI: what it missed with sycophancy (May 2025)", SRC.biOai], ["VentureBeat: the GPT-4o rollback", SRC.biVb], ["Sharma et al.: sycophancy in five AI assistants (ICLR 2024)", SRC.biSyco], ["Huang et al.: anchoring in LLMs (2025)", SRC.biAnchor], ["Liu et al.: “Lost in the Middle” (2023)", SRC.biMiddle], ["Anthropic: persona vectors (Aug 2025)", SRC.biPersona], ["Anthropic: the assistant axis (Jan 2026)", SRC.biAxis], ["Lu et al.: the assistant axis paper", SRC.biAxisPaper], ["Digit: 275 character archetypes", SRC.biAxis275], ["Anthropic: many-shot jailbreaking (Apr 2024)", SRC.biMsj]],
    viz: "bias", echo: { pose: "rc", acc: "rc", name: "Driver" }
  },
  {
    id: "health", die: [-3, 6], stance: "original",
    probeHook: "AI made the cheap half of medicine fast. The expensive half is still waiting.",
    layer: "A", tldr: ["AI sped up medicine’s cheap half. The money is in the expensive half.", "AI-found drugs pass Phase I 80–90% of the time, then Phase II about 40%, like everyone else’s. Virtual cells could test drugs before patients do; AI-designed editors could turn orphan drugs into N-of-1 cures. And in billing, AI on both sides is a bot war that saves time, not money."],
    updates: [{ on: "Nov 17, 2026", tag: "post-Isomorphic raise", why: "Isomorphic Labs, the Google DeepMind spinout, raised $5 billion to take its AI-designed drugs to the clinic. Take 1 now names it as the biggest bet on moving the wet lab into simulation.", was: "Originally written without Isomorphic." }],
    title: "AI sped up medicine’s cheap half. The money is in the expensive half.",
    h2: "AI sped up | medicine’s cheap half. | The money is in | the expensive half.",
    short: "The expensive half",
    hook: "AI sped up medicine’s cheap steps: targets, molecules, notes. The costly ones barely moved: human trials, one-patient cures, getting paid.",
    ref: { k: "Reference design", label: "My own read, built on BCG’s 2024 analysis in Drug Discovery Today", href: SRC.rxBcg },
    signal: `<p class="claim">Faster discovery | hasn’t made | medicine cheaper. | Not yet.</p>
      <p>In September 2026, Insilico’s rentosertib became, by its account, the first drug with an AI-found target and an AI-designed molecule to reach Phase III. But in BCG’s 2024 count, 21 of 24 AI-discovered molecules passed Phase I, which asks whether a drug is safe, far above the usual 40–65%. Then 4 of 10 passed Phase II, which asks whether it works: about the usual rate. AI has gotten good at the cheap question, not yet the expensive one.</p>`,
    takes: [
      ["A virtual cell could fail drugs before patients do.", "Arc Institute’s virtual cell model, State, learned from hundreds of millions of cells to predict how one will respond to a new drug or gene edit, so Phase II’s failures could happen on a computer first. It doesn’t work yet: in Arc’s first challenge, models from more than 1,200 teams didn’t consistently beat simple baselines. The biggest bet on this is Isomorphic Labs, spun out of Google DeepMind in 2021 by Demis Hassabis, who shared the 2024 Nobel Prize in Chemistry for AlphaFold; it raised $5 billion in November 2026. It’s trying to move the whole wet lab, and in time much of the trial waterfall, into simulation, and if it gets there, it turns the drug business on its head: I think that’s a $1 trillion-plus prize."],
      ["AI is turning orphan drugs into N-of-1 cures.", "An orphan drug treats a rare disease, one affecting fewer than 200,000 Americans, and about 95% of the 7,000 to 10,000 such diseases have no approved treatment. KJ Muldoon’s was one wrong DNA letter, so his doctors built him his own base editor, a CRISPR tool that swaps one letter, in about six months; the FDA cleared it in about a week. AI speeds the slow parts: Profluent’s AI-designed OpenCRISPR-1 matched Cas9 with fewer off-target cuts, and an FDA draft pathway lets a known cause and a few patients support approval. My read: the next orphan drug isn’t a drug. It’s a platform that makes a new one per patient."],
      ["In billing, AI is fighting AI.", "AI scribes now listen in at about two-thirds of US hospitals on Epic, and a fuller note is a bigger bill: the Peterson Health Technology Institute found scribes push visits into higher billing codes. Insurers answer with automated downcoding and denials, providers answer with AI-written requests, and Medicare is now testing AI-assisted prior authorization in six states. Each side saves time. The system doesn’t save money."]
    ],
    bet: `Back the expensive half. Labs and tools that generate cell data at scale, since a virtual cell is only as good as what it learns from. Platforms that make N-of-1 editing repeatable: one delivery system and one manufacturing process, with a new guide for each patient, built for the FDA’s plausible-mechanism pathway. And in billing, the rare tools that remove a step instead of automating it, like real-time approvals both sides trust. Be wary of companies selling AI-discovered molecules as the moat; Phase II still decides who wins.`,
    wrong: "AI cracks efficacy. If virtual cells or AI-run trials start lifting Phase II success well above 40%, the cheap half becomes the valuable half again, and discovery platforms, not trial, delivery and billing capacity, capture the value.",
    note: "Not investment advice. Trial counts are BCG’s 2024 analysis of AI-native biotechs, a small sample; billing figures are from the Peterson Health Technology Institute, via HIT Consultant; rare-disease counts are standard estimates.",
    receipts: [["Health Tech World: BCG on AI-discovered drugs (May 2024)", SRC.rxBcg], ["HealthManagement: 21 of 24, 4 of 10", SRC.rxBcgN], ["News-Medical: Rentosertib enters Phase III (Sept 2026)", SRC.rxRento], ["Arc Institute: State, its first virtual cell model", SRC.rxState], ["GenomeWeb: the first Virtual Cell Challenge’s results", SRC.rxVccRes], ["Isomorphic Labs: its founder, Demis Hassabis, 2024 Nobel laureate in Chemistry", SRC.rxIso], ["MobiHealthNews: Isomorphic Labs raises $5 billion (Nov 2026)", SRC.rxIsoC], ["National Academies: rare diseases and orphan drugs", SRC.rxOrphan], ["GAO: only 5% of rare diseases have FDA-approved treatments", SRC.rxGao], ["Nature, via CGS: KJ’s bespoke editor in six months", SRC.rxKj], ["Singularity Hub: KJ’s single-letter mutation and the trial for five more", SRC.rxKjOne], ["AABB: the FDA’s one-week review and the plausible mechanism pathway", SRC.rxKjFda], ["Fierce Biotech: the FDA’s draft guidance (Feb 2026)", SRC.rxPm], ["Profluent: OpenCRISPR-1", SRC.rxOc], ["Genome Medicine: OpenCRISPR-1 tested (2026)", SRC.rxOcPeer], ["TechTarget: two-thirds of Epic hospitals use ambient AI", SRC.rxScribe], ["HIT Consultant: PHTI on scribes, downcoding and bot wars (Apr 2026)", SRC.rxPhti], ["Fierce Healthcare: AI speeds prior auth, raises costs", SRC.rxPhtiFierce], ["ACP: Medicare’s WISeR model and its six states", SRC.rxWiser], ["Bloomberg Government: WISeR runs through 2031", SRC.rxWiser31]],
    viz: "health", echo: { pose: "hurdle", acc: "hurdle", name: "Hurdler" }
  },
  {
    id: "aging", die: [8, 1], stance: "build", probe: true,
    probeHook: "Same flu: three sick days at\u00a020, deadly at\u00a080. AI is now designing ways to make old cells young again.",
    layer: "M", tldr: ["Aging may be the disease. Can AI reverse it?", "A theory, not settled science: aging cells may be the root of most diseases of old age. 70–85% of flu deaths are people 65+, and the odds of dying double about every 8 years. Curing cancer would add ~3 years; slowing aging by one year is worth an estimated $38T. AI’s job: make old cells act young, then prove it."],
    title: "Aging may be the disease. Can AI reverse it?",
    h2: "Aging may be | the disease. | Can AI reverse it?",
    short: "Can AI reverse aging?",
    hook: "A flu that costs a 20-year-old a few sick days can kill an 80-year-old. The virus is the same; the body isn’t. The geroscience hypothesis says the diseases of old age share one upstream cause, cells losing function with age, so treating that cause could delay many of them at once. It is still a theory. AI may be how it finally gets tested.",
    ref: { label: "Brian Kennedy and colleagues, “Geroscience: Linking Aging to Chronic Disease” (Cell, 2014): aging is the greatest risk factor for most chronic diseases, so slowing it could delay many at once", href: SRC.geKennedy },
    signal: `<p class="claim">Same virus. | Different body.</p>
      <p>The CDC estimates that 70–85% of seasonal flu deaths are people 65 and older. Cancer follows the same slope: its median age at diagnosis is 67, and its rate climbs from under 26 cases per 100,000 people under 20 to over 1,000 for every age group from 60 up. Actuaries have known the overall pattern since 1825: in adults, the odds of dying in a given year roughly double every eight years.</p>
      <p>The geroscience hypothesis reads those curves as one story: if aging is the biggest risk factor behind most chronic diseases, slowing aging could delay all of them together. It is a hypothesis, not a finding. No trial has yet shown that slowing aging in people delays many diseases at once, the FDA has no approved indication for aging, and there is no validated aging biomarker or accepted endpoint to prove one.</p>`,
    takes: [
      ["The idea is old. The proof isn’t.", "Benjamin Gompertz spotted the doubling in death rates in 1825. Peter Medawar argued in 1952 that evolution can’t weed out harms that show up after we’ve had children; Denham Harman blamed free radicals in 1956; Leonard Hayflick found in 1961 that human cells divide only so many times. The NIH formed a Geroscience Interest Group in 2012, Carlos López-Otín and colleagues listed nine “hallmarks of aging” in 2013, twelve by 2023, and Brian Kennedy’s group laid out the geroscience case in Cell in 2014. David Sinclair’s lab goes furthest, arguing that cells losing epigenetic information is a reversible cause of aging. Critics, including David Gems and João Pedro de Magalhães, say the hallmarks describe aging without yet explaining it the way the hallmarks of cancer explain cancer."],
      ["Cure one disease and the next one is waiting.", "Old immune systems lose function in measurable ways: the thymus shrinks, the supply of new naive T cells falls, and older studies put the yearly flu shot at only 40–60% effective in people 65 and up. Cancer is a partial fit for the theory, not a perfect one: it is cells gaining the power to divide without stopping, from mutations that pile up with age, often while an aging immune system is watching less closely. Because these diseases rise together, beating one mostly hands the patient to the next. S. Jay Olshansky estimates a cure for cancer would add about three years to life expectancy. Andrew Scott, Martin Ellison and David Sinclair estimate a slowdown in aging that adds one year is worth $38 trillion."],
      ["AI’s job: make old cells act young, then prove it.", "If old cells are the root, the fix is rewriting them, and the search space is huge. NewLimit uses an AI model called Ambrosia to pick combinations of transcription factors, the switches that set which genes are on; it reports sets that restored youthful function to aged T cells and liver cells in the lab. OpenAI and Retro Biosciences used a protein model, GPT-4b micro, to redesign the Yamanaka factors; in cells, the variants drove over 50 times more expression of reprogramming markers. In January the FDA cleared the first human test of partial reprogramming, Life Biosciences’ ER-100, for eye disease. The harder problem is proof: a trial on aging itself would take decades. My read: AI’s biggest job here is the clock, a measure of biological age the FDA will accept, building on Steve Horvath’s 2013 epigenetic clock."]
    ],
    bet: `Back the proof, not the promise. Aging clocks good enough to become trial endpoints. Rejuvenation platforms that start with one cell type and a disease the FDA already recognizes, the way Life Biosciences started with the eye. And immune rejuvenation for older adults, where flu and vaccine response give a fast, measurable readout. Be wary of anyone selling “reverse your age” tests or pills on the strength of a clock alone. <a href="#health">AI sped up medicine’s cheap half</a> covers why proof is where the money is.`,
    wrong: "Aging isn’t one process. If the hallmarks turn out to be loosely linked, fixing one leaves the rest, the diseases stay separate problems, and medicine keeps fighting them one at a time. Or rewriting cells proves unsafe in whole bodies, and reprogramming stays confined to small, contained organs like the eye.",
    note: "Not medical or investment advice. The geroscience hypothesis is a theory under test; most rejuvenation results so far are in cells and mice. Figures are from the CDC, the NCI, S. Jay Olshansky, Scott, Ellison and Sinclair, and company announcements.",
    receipts: [["Kennedy et al., “Geroscience: linking aging to chronic disease” (Cell, 2014)", SRC.geKennedy], ["Sierra and Kohanski: the NIH Geroscience Interest Group (2012)", SRC.geGsig], ["López-Otín et al.: twelve hallmarks of aging (Cell, 2023)", SRC.geHallmarks], ["Gems and de Magalhães: a critique of the hallmarks (2021)", SRC.geGems], ["Theories of aging: Harman (1956), Hayflick (1961)", SRC.geTheories], ["Kirkwood on Gompertz (1825)", SRC.geGompertz], ["Smithsonian: death odds double every eight years", SRC.geEight], ["Yang et al.: loss of epigenetic information as a cause of aging (Cell, 2023)", SRC.geSinclair], ["CDC: flu and people 65 and older", SRC.geFlu], ["Palmer: the effect of age on thymic function", SRC.geThymus], ["Thymic involution, infection and cancer risk", SRC.geThymus2], ["Haynes and Maue: T cells, aging and flu vaccine efficacy", SRC.geVax], ["NCI: age and cancer risk", SRC.geCancer], ["S. Jay Olshansky, House testimony (2022): curing cancer adds about three years", SRC.geOlshansky], ["Scott, Ellison and Sinclair: the economic value of targeting aging (2021)", SRC.geValue], ["Reagan-Udall Foundation: no aging indication or accepted endpoint (July 2026)", SRC.geFda], ["AFAR: the TAME trial", SRC.geTame], ["Epigenetic clocks, from Horvath (2013)", SRC.geHorvath], ["Longevity.Technology: NewLimit rejuvenates T cells and liver cells", SRC.geNewLimit], ["Contrary Research: NewLimit’s Ambrosia model (June 2026)", SRC.geNewLimitAi], ["OpenAI and Retro Biosciences: GPT-4b micro (Aug 2025)", SRC.geRetro], ["MIT Technology Review: the first human reprogramming test (Jan 2026)", SRC.geLife], ["Axios: first patient treated", SRC.geLifeDose]],
    viz: "aging", echo: { pose: "clockmaker", acc: "clockmaker", name: "Clockmaker" }
  },
  {
    id: "terafab", die: [4, -7], stance: "original",
    probeHook: "SpaceX just won approval for a million AI satellites. The world doesn’t make enough chips to fill them. That’s why it’s building Terafab.",
    layer: "C", tldr: ["SpaceX can launch the compute. Terafab has to make it.", "On the ground AI is short of power, so SpaceX is going to orbit: Starmind, a million FCC-approved satellites on sunlight. In orbit the limit becomes chips: a terawatt a year is ~30× the world’s 2027 output. Terafab, the fab SpaceX is building with Tesla, is the bet on that. Test chip mid-2027, volume aimed at Q3 2028."],
    title: "SpaceX can launch the compute. Terafab has to make it.",
    h2: "SpaceX can launch | the compute. Terafab | has to make it.",
    short: "SpaceX needs Terafab",
    hook: "SpaceX owns every stage, from rockets to its AI lab, except the chip. Terafab, its fab with Tesla, bets that’s where AI’s limit moves next.",
    ref: { label: "SpaceX’s Q3 2026 earnings call: a first Terafab test chip around May or June 2027, and volume production aimed at Q3 2028", href: SRC.tfQ3call },
    signal: `<p class="claim">Rockets it builds. | Chips it buys.</p>
      <p>On November 25, 2026, the FCC approved Starmind, SpaceX’s plan for up to a million AI satellites, the first license of its kind: one must be working by 2033 and all million by 2040. The first ones, due to start launching in Q3 2027, run on Nvidia chips. Most of the rest are meant to run on D3, a chip of SpaceX’s own from Terafab, the fab it is building with Tesla in Texas. A research fab in Austin is due to make its first test chip around May or June 2027. The main fab, at Gibbons Creek in Grimes County, has a $16.8 billion first phase meant to be built by 2028, and SpaceX is aiming for volume production around Q3 2028.</p>
      <p>The reason is arithmetic. By Musk’s count the world will make about 20 to 25 gigawatts of AI chips in 2026. He wants a terawatt a year, about 30 times the 2027 output, with some 80% of it for orbit. His summary: “We either build the Terafab, or we don’t have the chips.”</p>`,
    takes: [
      ["The thesis: own every stage, from sand to orbit.", "The overarching bet runs in three steps. On the ground, AI is short of power: on SpaceX’s Q3 call Musk said the limit today is “more in power and cooling” than chips. SpaceX’s answer is orbit, where Starmind runs on sunlight and Starship is meant to take launch below $100 a kilogram. But at a terawatt the limit flips back to chips, and the world doesn’t make enough. So SpaceX does what it does with any part it can’t buy fast enough: it makes it. Close that last gap and one company owns the whole loop. Terafab makes the chips, Starship launches them, Starmind runs them, Starlink’s lasers carry the answers down, and xAI sells them."],
      ["The bulls have seven reasons. Most aren’t about space.", "Pay: SpaceX says new compute pays back in under a year, so every gigawatt it can’t bring online is revenue it doesn’t book. Speed: with masks, wafers and packaging under one roof, Musk says a chip cycle that takes a year could take a month. A niche: a chip for orbit has to run hot, to save radiator mass, and no big foundry builds that at volume. Memory: Terafab reportedly told toolmakers it wants 700,000 memory wafers a month from 2032, into a DRAM shortage that could run past 2028. Supply: even with every announced US fab built, Musk puts US capacity at optimistically 10% of Asia’s. Scale: nobody can sell a terawatt. And orbit: below $100 a kilogram, ARK argues, compute in space gets cheaper than on the ground."],
      ["The skeptics’ math is real too.", "Bernstein says a terawatt of chips a year would take 142 to 358 fabs and about $5 trillion; Morgan Stanley called even one fab a Herculean task. ASML, the only maker of EUV machines, shipped 48 in all of 2025, and demand for them runs ahead of supply through 2028. SpaceX’s S-1 calls Terafab a “general framework”, with no financial terms or binding commitments yet. And the space half is unproven: the GAO says cooling at data-center scale hasn’t been shown in orbit, and Sam Altman calls orbital data centers ridiculous for now."]
    ],
    bet: `Power is AI’s limit on the ground, orbit is SpaceX’s way around it, and up there the limit is chips. Terafab doesn’t need a terawatt to pay off. A few hundred thousand wafers a month of its own designs, on its own schedule, would make SpaceX the only AI company that controls its chips, its launches and its power. Watch the proof in order: a working test chip from Austin in mid-2027, EUV tools on the floor at Gibbons Creek, then a funding deal between SpaceX and Tesla. Long before Terafab pays SpaceX, its money flows to whoever equips the fab: toolmakers, cleanroom builders and Texas power.`,
    wrong: "Austin has no working test chip by the end of 2027, or Gibbons Creek misses volume production through 2028, and SpaceX keeps buying all of its AI chips from Nvidia and the big foundries.",
    note: "My bet: a Tesla–SpaceX merger is close to inevitable by the end of Q1 2027. Both boards formed special committees in October 2026, and Musk says calling a merger certain would be overstating it, but Terafab, a plant both companies need and neither has agreed to fund alone, is the clearest reason to combine them. Not investment advice. Figures are from SpaceX’s S-1 and earnings calls, Musk’s public remarks, the FCC, and the analysts named.",
    receipts: [["SiliconANGLE: the FCC clears up to 1 million Starmind satellites (Nov 2026)", SRC.tfFcc], ["SpaceX Q3 2026 earnings call transcript", SRC.tfQ3call], ["Reuters, via The Standard: Terafab targets volume production in Q3 2028 (Oct 2026)", SRC.tfQ3], ["Constellation Research: SpaceX’s Q3 and its payback of under a year", SRC.tfPayback], ["Musk and Ron Baron at the Baron Investment Conference (Nov 2026)", SRC.tfBaron], ["TechCrunch: Musk unveils Terafab (Mar 2026)", SRC.tfAnnounce], ["Fortune: “we either build the Terafab” (Mar 2026)", SRC.tfFortune], ["Reuters, via AOL: a space chip that runs hotter (Mar 2026)", SRC.tfD3], ["HotHardware: D3, and 80% of output for orbit (Mar 2026)", SRC.tfSplit], ["MarketWatch: the first Starmind satellites, on Nvidia (Aug 2026)", SRC.tfNvidia], ["Texas governor’s office: SpaceX in Grimes County", SRC.tfGrimes], ["Manufacturing Dive: the $16.8B first phase (Aug 2026)", SRC.tfMfg], ["Wikipedia: Terafab", SRC.tfWiki], ["Nikkei via TrendForce: 1M wafers a month by 2032, ~700K of it memory (Nov 2026)", SRC.tfNikkei], ["PC Gamer: the DRAM shortage could run past 2028", SRC.tfMem], ["Jon Peddie Research on Terafab", SRC.tfPeddie], ["ARK Invest on Starship and orbital compute", SRC.tfArk], ["Forbes: Intel joins Terafab (Apr 2026)", SRC.tfIntel], ["Electrek: what SpaceX’s S-1 says about Terafab (May 2026)", SRC.tfS1], ["Tom’s Hardware on Bernstein’s estimate (Mar 2026)", SRC.tfBernstein], ["Yahoo Finance: Morgan Stanley on a Herculean task", SRC.tfMs], ["Tom’s Hardware: ASML’s roadmap and 2025 EUV shipments", SRC.tfAsml], ["TrendForce: the Q3 2028 target, and EUV supply (Oct 2026)", SRC.tfEuv], ["GAO: orbital data centers (Apr 2026)", SRC.tfGao], ["Tom’s Hardware: Sam Altman on space data centers", SRC.tfAltman], ["TechCrunch: SpaceX and Tesla boards form special committees (Oct 2026)", SRC.tfMerger]],
    viz: "terafab", echo: { pose: "launch", acc: "launch", name: "Fab Tech" }
  },
  {
    id: "droids", die: [3, 8], stance: "original",
    layer: "A", tldr: ["Cognition sells an engineer. Factory sells the factory. Back the factory.", "Same $20 and $200 plans. Cognition: $48B, a $1B run rate, its own models and a reported $800M burn in 2026. Factory: $5B, and a router that sends each task to the cheapest model that can do it."],
    title: "Cognition sells an engineer. Factory sells the factory.",
    h2: "Cognition sells | an engineer. | Factory sells the factory.",
    short: "The factory, not the engineer",
    hook: "Both sell AI that writes code. Cognition builds a better engineer; Factory builds the line every engineer works on. I’d rather own the line.",
    ref: { k: "Reference design", label: "My own read of Cognition’s and Factory’s September 2026 rounds, Factory 2.0 and Cognition’s “agent lab” pitch", href: SRC.fyCogE },
    signal: `<p class="claim">One week in September: | $48B for the engineer. | $5B for the factory.</p>
      <p>On September 8, 2026, Cognition raised more than $2 billion at a $48 billion valuation, led by Andreessen Horowitz and Accel, with run-rate revenue near $900 million. On September 25 it said it had passed $1 billion. On September 15, Factory raised $200 million at $5 billion, more than triple its April price. Both sell autonomous coding agents to big companies, at almost the same prices. Underneath, they’re building different businesses.</p>`,
    takes: [
      ["Devin is a worker. Factory is a line.", "You hand Devin a ticket and it works alone in its own cloud sandbox: it plans, codes, tests and opens a pull request. Cognition wraps it in Devin Desktop, built on the Windsurf editor it bought in 2025, and runs it partly on its own models. Factory’s Droids work wherever the work already is: the terminal, the IDE, Slack and CI. Factory 2.0 ties them into one governed system that turns requirements and bug reports into shipped code, on whichever models the customer picks, in the cloud, on-premises or fully air-gapped."],
      ["Cognition pays to be a lab. Factory rents the labs.", "Cognition post-trains its own models on open weights (SWE-1.7, in July 2026, sits on Moonshot’s Kimi) and reportedly planned to burn about $800 million in 2026, mostly leasing Nvidia servers, on enterprise gross margins near 50%. Factory doesn’t ship a model. Its Router sends each task to the cheapest model that can do it, which Factory says cuts token spend by more than 60%. It sells through others, too: integrators like Wipro, and Anthropic’s Claude Marketplace, where enterprises spend Claude budget they’ve already committed."],
      ["The labs are coming for the worker.", "Anthropic and OpenAI now ship coding agents of their own, and the top three spots on Terminal-Bench 2.1 belong to Codex CLI and Claude Code. Factory’s Droid was #1 on the first Terminal-Bench in September 2025. That lead is gone, and Factory doesn’t need it. A worker has to beat Claude Code and Codex head-on, every quarter. A factory puts the quarter’s best model to work beside the rest. Big companies won’t want one lab’s agent; they’ll want one place to run all of them."]
    ],
    bet: `Back the factory, not the engineer. At $48 billion, Cognition has to out-build Anthropic and OpenAI on agents and models, and Cursor on editors, while it burns. At $5 billion, Factory only has to be where a company’s software gets made, whichever model wins the quarter. A new frontier model plugs straight into Factory’s line; for Cognition, it’s one more model its own has to keep up with. It’s the coding version of <a href="#tokens">Sell tokens to win</a>: own the spread between the model and the work, not the model.`,
    wrong: "By the end of 2027, Factory’s revenue is still under a tenth of Cognition’s, or most big companies have standardized on one lab’s own agent, like Claude Code or Codex, instead of a neutral layer.",
    receipts: [["SiliconANGLE, Cognition raises $2B at $48B (Sept 2026)", SRC.fyCogE], ["Unite.AI, Cognition passes a $1B run rate (Sept 2026)", SRC.fyCog1b], ["Reuters via The Star, Factory triples its valuation to $5B (Sept 2026)", SRC.fyFac5], ["Factory’s $5B announcement: Router, air-gapped deployments (Sept 2026)", SRC.fyFacPr], ["Factory, From coding agents to software factories", SRC.fyF2], ["Cognition, the agent-lab pitch (May 2026)", SRC.fyCogD], ["Sacra on Cognition: Devin Desktop, SWE models, pricing (2026)", SRC.fySacra], ["Crypto Briefing on Cognition’s run rate and cash burn (2026)", SRC.fyBurn], ["Orb Pricing Atlas, Factory’s plans (Nov 2026)", SRC.fyPrice], ["Factory Partner Network, $100M (Aug 2026)", SRC.fyFpn], ["Factory on Anthropic’s Claude Marketplace (Sept 2026)", SRC.fyMkt], ["Factory, Droid #1 on Terminal-Bench (Sept 2025)", SRC.fyTb1], ["Snorkel, Terminal-Bench 2.1 leaderboard", SRC.fyTb21]],
    viz: "droids", echo: { pose: "slotin", acc: "slotin", name: "Router" }
  }
];
const THESES = ALL_THESES.filter(t => !t.probe);
const PROBES = [
  { die: [-2, -8], layer: "E", title: "Nuclear is the 2030s answer to a 2020s problem.", hook: "Restarts land this decade. Most new reactors land in the next one." },
  ...ALL_THESES.filter(t => t.probe).map(t => ({ ...t, hook: t.probeHook || t.hook, note: "" }))
];
const RECEIPTS = [
  { v: "17–150×", t: "The spread between making a million tokens and selling them. GPU-hours earn 20–30%.", id: "tokens", fresh: 1 },
  { v: "22 TB/s", t: "Memory bandwidth per Rubin GPU, nearly 3× B300’s. Read the memory, not the name.", id: "chipnames" },
  { v: "44%", t: "Of Nvidia’s sales go to its top three customers. Buyers that size already build bridges off CUDA.", id: "cuda", h: "The CUDA moat | is deepest where | the money isn’t.", tight: 1, fresh: 1 },
  { v: "~30×", t: "A terawatt of compute a year in orbit needs about 30× the chips the world will make in 2027.", id: "terafab" }
];
const DOODLES = {
  droids: "<path d=\"M8 78 V44 L26 54 V44 L44 54 V44 L62 54 V78 Z\" stroke=\"#1f5fbf\" stroke-width=\"3\" /><path d=\"M22 44 L18 30 M35 44 V28 M48 44 L52 30\" stroke=\"#26303a\" stroke-width=\"2.2\" /><path d=\"M15 28 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0 M32 26 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0 M49 28 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0\" stroke=\"#d23c3c\" stroke-width=\"2\" /><path d=\"M56 80 H114\" stroke=\"#26303a\" stroke-width=\"2.6\" /><path d=\"M60 86 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0 M104 86 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0\" stroke=\"#26303a\" stroke-width=\"1.8\" /><path d=\"M72 66 h12 v14 h-12 Z M94 66 h12 v14 h-12 Z\" stroke=\"#1f5fbf\" stroke-width=\"2.4\" /><path d=\"M94 56 l4 4 l9 -10\" stroke=\"#d23c3c\" stroke-width=\"2.6\" />",
  agent: "<path d=\"M18 40 C8 30 16 13 31 16 C35 5 52 5 56 13 C68 9 79 21 73 32 C81 41 72 55 59 51 H28 C17 53 12 46 18 40 Z\" stroke=\"#d23c3c\" stroke-width=\"3.2\" /><path d=\"M45 12 V50 M30 28 Q37 25 36 34 M58 24 Q52 28 58 34\" stroke=\"#d23c3c\" stroke-width=\"2\" /><path d=\"M60 51 L80 70 L98 60\" stroke=\"#1f5fbf\" stroke-width=\"4.4\" /><path d=\"M98 60 L106 52 M98 60 L108 64\" stroke=\"#1f5fbf\" stroke-width=\"3\" /><path d=\"M100 70 h16 l-2 18 h-12 Z\" stroke=\"#26303a\" stroke-width=\"2.6\" /><path d=\"M103 70 q5 -8 10 0\" stroke=\"#26303a\" stroke-width=\"2.2\" /><text x=\"36\" y=\"76\" fill=\"#d23c3c\" font-size=\"17\" text-anchor=\"middle\">brain</text><text x=\"78\" y=\"96\" fill=\"#1f5fbf\" font-size=\"17\" text-anchor=\"middle\">body</text>",
  openclaw: "<path d=\"M20 70 C10 55 14 32 30 26 C40 22 46 32 40 40 C50 34 58 40 54 50 C48 62 36 74 20 70 Z\" stroke=\"#d23c3c\" stroke-width=\"3.2\" /><path d=\"M40 40 L30 50\" stroke=\"#d23c3c\" stroke-width=\"2.4\" /><path d=\"M72 22 L84 8 L96 22\" stroke=\"#1f5fbf\" stroke-width=\"2.4\" /><path d=\"M66 22 h38 v50 h-38 Z\" stroke=\"#1f5fbf\" stroke-width=\"3\" /><path d=\"M76 34 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0\" stroke=\"#26303a\" stroke-width=\"2.2\" /><path d=\"M74 54 H96 M74 62 H90\" stroke=\"#26303a\" stroke-width=\"2.2\" /><text x=\"85\" y=\"92\" fill=\"#1f5fbf\" font-size=\"18\" text-anchor=\"middle\">ID</text>",
  saas: "<path d=\"M14 26 h26 v26 h-26 Z M10 56 h34 M27 56 v18 M15 82 l12 -8 l12 8\" stroke=\"#26303a\" stroke-width=\"3.2\" /><path d=\"M40 26 a5 5 0 0 0 -2 9 a5 5 0 0 0 2 9\" stroke=\"#d23c3c\" stroke-width=\"2.6\" /><text x=\"28\" y=\"18\" fill=\"#d23c3c\" font-size=\"16\" text-anchor=\"middle\">seat</text><path d=\"M66 26 v48 a20 7 0 0 0 40 0 v-48\" stroke=\"#1d8a5c\" stroke-width=\"3.2\" /><path d=\"M66 26 a20 7 0 0 0 40 0 a20 7 0 0 0 -40 0\" stroke=\"#1d8a5c\" stroke-width=\"3.2\" /><path d=\"M66 42 a20 7 0 0 0 40 0 M66 58 a20 7 0 0 0 40 0\" stroke=\"#1d8a5c\" stroke-width=\"2\" /><path d=\"M78 88 l6 6 l12 -14\" stroke=\"#1d8a5c\" stroke-width=\"3.4\" /><text x=\"86\" y=\"18\" fill=\"#1d8a5c\" font-size=\"16\" text-anchor=\"middle\">record</text>",
  screentime: "<path d=\"M30 30 a8 8 0 1 0 0.1 0 M30 46 V70 M30 54 L18 62 M30 54 L42 60 M30 70 L22 88 M30 70 L38 88\" stroke=\"#1f5fbf\" stroke-width=\"3.2\" /><path d=\"M84 30 a8 8 0 1 0 0.1 0 M84 46 V70 M84 54 L72 60 M84 54 L96 62 M84 70 L76 88 M84 70 L92 88\" stroke=\"#d23c3c\" stroke-width=\"3.2\" /><path d=\"M43 60 Q57 52 71 60\" stroke=\"#26303a\" stroke-width=\"2.4\" /><path d=\"M57 4 a12 12 0 1 0 0.1 0 M57 10 V16 L61 19\" stroke=\"#26303a\" stroke-width=\"2.4\" /><path d=\"M42 10 q-4 8 3 12\" stroke=\"#1d8a5c\" stroke-width=\"2.4\" /><path d=\"M45 22 l-1 -6 l-5 3\" stroke=\"#1d8a5c\" stroke-width=\"2.2\" />",
  automate: "<path d=\"M60 14 A36 36 0 0 1 96 50\" stroke=\"#1d8a5c\" stroke-width=\"3.4\" /><path d=\"M90 44 L96 52 L102 44\" stroke=\"#1d8a5c\" stroke-width=\"3\" /><path d=\"M96 58 A36 36 0 0 1 40 82\" stroke=\"#1d8a5c\" stroke-width=\"3.4\" /><path d=\"M46 76 L38 84 L48 88\" stroke=\"#1d8a5c\" stroke-width=\"3\" /><path d=\"M28 72 A36 36 0 0 1 48 16\" stroke=\"#1d8a5c\" stroke-width=\"3.4\" /><path d=\"M42 14 L50 14 L46 22\" stroke=\"#1d8a5c\" stroke-width=\"3\" /><text x=\"60\" y=\"10\" fill=\"#26303a\" font-size=\"18\" text-anchor=\"middle\">AI</text><text x=\"108\" y=\"70\" fill=\"#26303a\" font-size=\"16\" text-anchor=\"middle\">research</text><text x=\"18\" y=\"90\" fill=\"#26303a\" font-size=\"16\" text-anchor=\"middle\">better AI</text><path d=\"M50 42 h20 v14 h-20 Z M54 56 l-2 6 M66 56 l2 6\" stroke=\"#6b4fd8\" stroke-width=\"2.4\" /><path d=\"M55 48 h2 M63 48 h2\" stroke=\"#6b4fd8\" stroke-width=\"2.4\" />",
  race: "<path d=\"M0 50 Q8 47 16 50 T32 50 T48 50 T64 50 T80 50 T96 50 T112 50 T120 50\" stroke=\"#1f5fbf\" stroke-width=\"2\" /><path d=\"M18 50 L28 30 L34 36 L40 24 L50 50\" stroke=\"#1f5fbf\" stroke-width=\"3\" /><path d=\"M70 50 L80 31 L86 36 L91 26 L100 50\" stroke=\"#d23c3c\" stroke-width=\"3\" /><path d=\"M14 52 L6 66 L12 88 L32 98 L52 90 L58 70 L52 52\" stroke=\"#1f5fbf\" stroke-width=\"3\" /><path d=\"M78 52 L76 58 L84 62 L92 57 L91 52\" stroke=\"#d23c3c\" stroke-width=\"3\" /><text x=\"32\" y=\"80\" fill=\"#1f5fbf\" font-size=\"15\" text-anchor=\"middle\">$286B</text><text x=\"86\" y=\"76\" fill=\"#d23c3c\" font-size=\"14\" text-anchor=\"middle\">$12B</text><text x=\"34\" y=\"18\" fill=\"#1f5fbf\" font-size=\"14\" text-anchor=\"middle\">1,503</text><text x=\"86\" y=\"20\" fill=\"#d23c3c\" font-size=\"14\" text-anchor=\"middle\">1,464</text>",
  ooms: "<path d=\"M4 78 h8 v8 h-8 Z\" stroke=\"#26303a\" stroke-width=\"2.4\" /><path d=\"M16 82 L24 82 M15.9 85.9 L24 82 L15.9 78.1\" stroke=\"#26303a\" stroke-width=\"2.6\" /><path d=\"M28 70 h14 v20 h-14 Z\" stroke=\"#26303a\" stroke-width=\"2.4\" /><path d=\"M46 82 L54 82 M45.9 85.9 L54 82 L45.9 78.1\" stroke=\"#26303a\" stroke-width=\"2.6\" /><path d=\"M58 56 h14 v34 h-14 Z M58 66 h14 M58 76 h14\" stroke=\"#26303a\" stroke-width=\"2.4\" /><path d=\"M76 82 L84 82 M75.9 85.9 L84 82 L75.9 78.1\" stroke=\"#26303a\" stroke-width=\"2.6\" /><path d=\"M86 40 h30 v50 h-30 Z M92 50 h6 M104 50 h6 M92 62 h6 M104 62 h6 M92 74 h6 M104 74 h6\" stroke=\"#1d8a5c\" stroke-width=\"2.6\" /><text x=\"8\" y=\"100\" fill=\"#26303a\" font-size=\"12\" text-anchor=\"middle\">chip</text><text x=\"35\" y=\"100\" fill=\"#26303a\" font-size=\"12\" text-anchor=\"middle\">server</text><text x=\"65\" y=\"100\" fill=\"#26303a\" font-size=\"12\" text-anchor=\"middle\">rack</text><text x=\"101\" y=\"100\" fill=\"#1d8a5c\" font-size=\"12\" text-anchor=\"middle\">building</text><text x=\"60\" y=\"26\" fill=\"#d23c3c\" font-size=\"15\" text-anchor=\"middle\">1 OOM at a time</text>",
  fleet: "<path d=\"M8 40 C14 22 42 14 64 18 C86 22 108 22 114 40 C118 58 104 80 80 82 C56 84 22 86 12 70 C6 60 4 50 8 40 Z\" stroke=\"#26303a\" stroke-width=\"2.2\" /><circle cx=\"26\" cy=\"42\" r=\"5.5\" fill=\"#1d8a5c\"/><circle cx=\"56\" cy=\"30\" r=\"5.5\" fill=\"#1d8a5c\"/><circle cx=\"94\" cy=\"38\" r=\"5.5\" fill=\"#1d8a5c\"/><circle cx=\"40\" cy=\"68\" r=\"5.5\" fill=\"#1d8a5c\"/><circle cx=\"88\" cy=\"66\" r=\"5.5\" fill=\"#1d8a5c\"/><path d=\"M26 42 L56 30 L94 38 L88 66 L40 68 Z M56 30 L40 68\" stroke=\"#1d8a5c\" stroke-width=\"1.8\" stroke-dasharray=\"4 4\"/><text x=\"60\" y=\"100\" fill=\"#1d8a5c\" font-size=\"15\" text-anchor=\"middle\">many sites, one fleet</text>",
  neocloud: "<path d=\"M8 70 C2 58 14 50 22 54 C24 42 42 40 46 52 C56 48 62 58 56 66 C60 74 52 78 46 74 H14 C6 76 4 72 8 70 Z\" stroke=\"#1d8a5c\" stroke-width=\"3.2\" /><path d=\"M62 40 C54 24 70 12 84 18 C90 4 112 6 114 22 C124 24 124 40 114 44 H70 C60 46 58 42 62 40 Z\" stroke=\"#26303a\" stroke-width=\"3.2\" /><path d=\"M44 46 L70 32 M64.7 39.3 L70 32 L61 32.4\" stroke=\"#1d8a5c\" stroke-width=\"2.6\" /><text x=\"54\" y=\"36\" fill=\"#1d8a5c\" font-size=\"13\" text-anchor=\"middle\">GPU</text><path d=\"M88 50 L52 80 M55.7 71.8 L52 80 L60.7 77.8\" stroke=\"#d23c3c\" stroke-width=\"2.6\" /><text x=\"84\" y=\"70\" fill=\"#d23c3c\" font-size=\"15\" text-anchor=\"middle\">$17.4B</text><text x=\"88\" y=\"34\" fill=\"#26303a\" font-size=\"13\" text-anchor=\"middle\">big cloud</text><text x=\"30\" y=\"92\" fill=\"#1d8a5c\" font-size=\"14\" text-anchor=\"middle\">neocloud</text>",
  tokens: "<path d=\"M8 26 h36 l8 10 l-8 10 h-36 Z\" stroke=\"#26303a\" stroke-width=\"2.6\" /><circle cx=\"14\" cy=\"36\" r=\"2.4\" fill=\"#26303a\"/><text x=\"30\" y=\"41\" fill=\"#26303a\" font-size=\"15\" text-anchor=\"middle\">$/hr</text><path d=\"M70 30 h34 v48 a6 6 0 0 1 -6 6 h-22 a6 6 0 0 1 -6 -6 Z M66 30 h42\" stroke=\"#1d8a5c\" stroke-width=\"2.8\" /><circle cx=\"79\" cy=\"74\" r=\"5\" fill=\"none\" stroke=\"#1d8a5c\" stroke-width=\"2\"/><circle cx=\"93\" cy=\"74\" r=\"5\" fill=\"none\" stroke=\"#1d8a5c\" stroke-width=\"2\"/><circle cx=\"86\" cy=\"64\" r=\"5\" fill=\"none\" stroke=\"#1d8a5c\" stroke-width=\"2\"/><circle cx=\"79\" cy=\"54\" r=\"5\" fill=\"none\" stroke=\"#1d8a5c\" stroke-width=\"2\"/><circle cx=\"95\" cy=\"56\" r=\"5\" fill=\"none\" stroke=\"#1d8a5c\" stroke-width=\"2\"/><text x=\"87\" y=\"22\" fill=\"#1d8a5c\" font-size=\"14\" text-anchor=\"middle\">tokens</text><text x=\"28\" y=\"72\" fill=\"#d23c3c\" font-size=\"20\" text-anchor=\"middle\">17–150×</text><path d=\"M14 80 L56 80 M47.9 83.9 L56 80 L47.9 76.1\" stroke=\"#d23c3c\" stroke-width=\"2.2\" />",
  factory: "<path d=\"M6 90 V54 L26 42 V54 L46 42 V54 L66 42 V90 Z M66 90 V30 H80 V90 Z M6 90 H116\" stroke=\"#26303a\" stroke-width=\"2.8\" /><path d=\"M14 64 h8 v8 h-8 Z M34 64 h8 v8 h-8 Z M50 64 h8 v8 h-8 Z\" stroke=\"#e8822a\" stroke-width=\"2.2\" /><circle cx=\"74\" cy=\"20\" r=\"6\" fill=\"none\" stroke=\"#1d8a5c\" stroke-width=\"2\"/><text x=\"74\" y=\"24\" fill=\"#1d8a5c\" font-size=\"11\" text-anchor=\"middle\">t</text><circle cx=\"88\" cy=\"10\" r=\"7\" fill=\"none\" stroke=\"#1d8a5c\" stroke-width=\"2\"/><text x=\"88\" y=\"14\" fill=\"#1d8a5c\" font-size=\"11\" text-anchor=\"middle\">t</text><circle cx=\"104\" cy=\"6\" r=\"6\" fill=\"none\" stroke=\"#1d8a5c\" stroke-width=\"2\"/><text x=\"104\" y=\"10\" fill=\"#1d8a5c\" font-size=\"11\" text-anchor=\"middle\">t</text><circle cx=\"100\" cy=\"22\" r=\"5\" fill=\"none\" stroke=\"#1d8a5c\" stroke-width=\"2\"/><text x=\"100\" y=\"26\" fill=\"#1d8a5c\" font-size=\"11\" text-anchor=\"middle\">t</text><path d=\"M86 90 h28 M90 84 h20\" stroke=\"#26303a\" stroke-width=\"2.2\" /><text x=\"100\" y=\"80\" fill=\"#1d8a5c\" font-size=\"13\" text-anchor=\"middle\">→ work</text>",
  gpulife: "<path d=\"M4 30 H36 V52 H68 V74 H100 V94\" stroke=\"#26303a\" stroke-width=\"2.8\" /><text x=\"20\" y=\"24\" fill=\"#26303a\" font-size=\"14\" text-anchor=\"middle\">train</text><text x=\"52\" y=\"46\" fill=\"#26303a\" font-size=\"14\" text-anchor=\"middle\">serve</text><text x=\"84\" y=\"68\" fill=\"#26303a\" font-size=\"14\" text-anchor=\"middle\">cheap</text><path d=\"M14 14 h12 v8 h-12 Z\" stroke=\"#1d8a5c\" stroke-width=\"2.4\" /><path d=\"M46 36 h12 v8 h-12 Z\" stroke=\"#1d8a5c\" stroke-width=\"2.4\" opacity=\".55\"/><path d=\"M78 58 h12 v8 h-12 Z\" stroke=\"#1d8a5c\" stroke-width=\"2.4\" opacity=\".3\"/><path d=\"M28 18 Q44 14 48 30\" stroke=\"#d23c3c\" stroke-width=\"2\" stroke-dasharray=\"3 4\"/><path d=\"M60 40 Q76 36 80 52\" stroke=\"#d23c3c\" stroke-width=\"2\" stroke-dasharray=\"3 4\"/><path d=\"M104 22 l10 -4 l-3 6 l3 6 l-10 -4 M98 24 h8\" stroke=\"#1f5fbf\" stroke-width=\"2.2\" /><text x=\"104\" y=\"42\" fill=\"#1f5fbf\" font-size=\"13\" text-anchor=\"middle\">like a jet</text>",
  chipnames: "<circle cx=\"8\" cy=\"38\" r=\"9.5\" fill=\"none\" stroke=\"#1d8a5c\" stroke-width=\"2.6\"/><text x=\"8\" y=\"44\" fill=\"#26303a\" font-family=\"Kalam\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\">T</text><circle cx=\"29\" cy=\"38\" r=\"9.5\" fill=\"none\" stroke=\"#1d8a5c\" stroke-width=\"2.6\"/><text x=\"29\" y=\"44\" fill=\"#26303a\" font-family=\"Kalam\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\">A</text><circle cx=\"50\" cy=\"38\" r=\"9.5\" fill=\"none\" stroke=\"#1f5fbf\" stroke-width=\"2.6\"/><text x=\"50\" y=\"44\" fill=\"#26303a\" font-family=\"Kalam\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\">L</text><circle cx=\"71\" cy=\"38\" r=\"9.5\" fill=\"none\" stroke=\"#1d8a5c\" stroke-width=\"2.6\"/><text x=\"71\" y=\"44\" fill=\"#26303a\" font-family=\"Kalam\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\">H</text><circle cx=\"92\" cy=\"38\" r=\"9.5\" fill=\"none\" stroke=\"#1d8a5c\" stroke-width=\"2.6\"/><text x=\"92\" y=\"44\" fill=\"#26303a\" font-family=\"Kalam\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\">B</text><circle cx=\"113\" cy=\"38\" r=\"9.5\" fill=\"none\" stroke=\"#d23c3c\" stroke-width=\"2.6\"/><text x=\"113\" y=\"44\" fill=\"#26303a\" font-family=\"Kalam\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\">R</text><path d=\"M2 62 H118\" stroke=\"#26303a\" stroke-width=\"2.2\" /><path d=\"M100 62 L118 62 M109.9 65.9 L118 62 L109.9 58.1\" stroke=\"#26303a\" stroke-width=\"2.6\" /><text x=\"10\" y=\"80\" fill=\"#26303a\" font-size=\"13\" text-anchor=\"middle\">2018</text><text x=\"110\" y=\"80\" fill=\"#26303a\" font-size=\"13\" text-anchor=\"middle\">2026</text><text x=\"60\" y=\"96\" fill=\"#d23c3c\" font-size=\"15\" text-anchor=\"middle\">scientist + year</text><text x=\"60\" y=\"16\" fill=\"#26303a\" font-size=\"13\" text-anchor=\"middle\">Turing → Rubin</text>",
  memory: "<path d=\"M40 40 h40 v34 h-40 Z\" stroke=\"#26303a\" stroke-width=\"3\" /><text x=\"60\" y=\"62\" fill=\"#26303a\" font-size=\"15\" text-anchor=\"middle\">GPU</text><path d=\"M12 72 h18 M12 67 h18 M12 62 h18 M12 57 h18 M12 52 h18\" stroke=\"#e8822a\" stroke-width=\"2.6\" /><path d=\"M90 72 h18 M90 67 h18 M90 62 h18 M90 57 h18 M90 52 h18\" stroke=\"#e8822a\" stroke-width=\"2.6\" /><text x=\"21\" y=\"40\" fill=\"#e8822a\" font-size=\"13\" text-anchor=\"middle\">HBM</text><text x=\"99\" y=\"40\" fill=\"#e8822a\" font-size=\"13\" text-anchor=\"middle\">HBM</text><path d=\"M34 57 h4 M82 57 h4\" stroke=\"#d23c3c\" stroke-width=\"2.4\" /><text x=\"60\" y=\"94\" fill=\"#d23c3c\" font-size=\"16\" text-anchor=\"middle\">memory = moat</text><text x=\"60\" y=\"26\" fill=\"#26303a\" font-size=\"13\" text-anchor=\"middle\">brand</text>",
  backend: "<path d=\"M6 80 h108 v10 h-108 Z\" stroke=\"#26303a\" stroke-width=\"2.6\" /><path d=\"M16 70 h88 v10 h-88 Z\" stroke=\"#1d8a5c\" stroke-width=\"2.4\" /><path d=\"M44 50 h32 v20 h-32 Z\" stroke=\"#26303a\" stroke-width=\"2.8\" /><path d=\"M22 70 v-20 M22 65 h12 M22 60 h12 M22 55 h12 M34 70 v-20\" stroke=\"#e8822a\" stroke-width=\"2\" /><path d=\"M86 70 v-20 M86 65 h12 M86 60 h12 M86 55 h12 M98 70 v-20\" stroke=\"#e8822a\" stroke-width=\"2\" /><text x=\"60\" y=\"64\" fill=\"#26303a\" font-size=\"13\" text-anchor=\"middle\">die</text><text x=\"60\" y=\"104\" fill=\"#1d8a5c\" font-size=\"15\" text-anchor=\"middle\">CoWoS</text><text x=\"60\" y=\"32\" fill=\"#26303a\" font-size=\"13\" text-anchor=\"middle\">1963 → offshore</text><path d=\"M20 38 q40 -20 80 0\" stroke=\"#d23c3c\" stroke-width=\"2.2\" stroke-dasharray=\"3 4\"/>",
  heat: "<path d=\"M20 84 h70 l6 -6 h-70 Z\" stroke=\"#26303a\" stroke-width=\"2.4\" /><path d=\"M23 74 h64 l6 -6 h-64 Z\" stroke=\"#26303a\" stroke-width=\"2.4\" /><path d=\"M26 64 h58 l6 -6 h-58 Z\" stroke=\"#26303a\" stroke-width=\"2.4\" /><path d=\"M29 54 h52 l6 -6 h-52 Z\" stroke=\"#26303a\" stroke-width=\"2.4\" /><path d=\"M32 44 h46 l6 -6 h-46 Z\" stroke=\"#26303a\" stroke-width=\"2.4\" /><path d=\"M40 30 q-4 -6 0 -12 q4 -6 0 -12\" stroke=\"#d23c3c\" stroke-width=\"2.4\" /><path d=\"M54 30 q-4 -6 0 -12 q4 -6 0 -12\" stroke=\"#d23c3c\" stroke-width=\"2.4\" /><path d=\"M68 30 q-4 -6 0 -12 q4 -6 0 -12\" stroke=\"#d23c3c\" stroke-width=\"2.4\" /><path d=\"M104 30 v34 a6 6 0 1 0 6 0 v-34 a3 3 0 0 0 -6 0\" stroke=\"#d23c3c\" stroke-width=\"2.4\" /><circle cx=\"107\" cy=\"70\" r=\"4\" fill=\"#d23c3c\"/><text x=\"60\" y=\"100\" fill=\"#d23c3c\" font-size=\"15\" text-anchor=\"middle\">stack up, heat up</text>",
  moat: "<path d=\"M6 92 Q60 90 80 60 T112 10\" stroke=\"#26303a\" stroke-width=\"3\" /><path d=\"M6 92 H116\" stroke=\"#26303a\" stroke-width=\"1.8\" /><path d=\"M30 88 v-12 l8 4 l-8 4\" stroke=\"#1d8a5c\" stroke-width=\"2.2\" /><path d=\"M66 72 v-12 l8 4 l-8 4\" stroke=\"#1d8a5c\" stroke-width=\"2.2\" /><path d=\"M92 38 v-12 l8 4 l-8 4\" stroke=\"#d23c3c\" stroke-width=\"2.2\" /><path d=\"M20 84 l-4 8 M20 84 l4 8 M20 84 v-8 a3 3 0 1 1 0.1 0\" stroke=\"#26303a\" stroke-width=\"2\" /><text x=\"34\" y=\"60\" fill=\"#26303a\" font-size=\"14\" text-anchor=\"middle\">harder</text><text x=\"36\" y=\"74\" fill=\"#26303a\" font-size=\"14\" text-anchor=\"middle\">every step</text><text x=\"84\" y=\"98\" fill=\"#d23c3c\" font-size=\"15\" text-anchor=\"middle\">few left</text>",
  molecules: "<path d=\"M10 92 L22 40 L34 92 M14 72 H30 M17 58 H27 M22 40 V30\" stroke=\"#26303a\" stroke-width=\"2.6\" /><text x=\"22\" y=\"22\" fill=\"#26303a\" font-size=\"14\" text-anchor=\"middle\">gas</text><path d=\"M40 70 L56 70 M47.9 73.9 L56 70 L47.9 66.1\" stroke=\"#26303a\" stroke-width=\"2.6\" /><path d=\"M62 70 a16 16 0 1 0 32 0 a16 16 0 1 0 -32 0 M78 54 V86 M62 70 H94\" stroke=\"#26303a\" stroke-width=\"2.4\" /><path d=\"M70 20 h16 l-8 10 l8 10 h-16 l8 -10 Z\" stroke=\"#d23c3c\" stroke-width=\"2.4\" /><path d=\"M98 70 L108 70 M99.9 73.9 L108 70 L99.9 66.1\" stroke=\"#26303a\" stroke-width=\"2.6\" /><path d=\"M108 50 h10 v40 h-10 Z\" stroke=\"#1d8a5c\" stroke-width=\"2.4\" /><text x=\"78\" y=\"104\" fill=\"#d23c3c\" font-size=\"16\" text-anchor=\"middle\">queue = years</text>",
  bloom: "<path d=\"M8 50 h56 v28 h-56 Z M64 58 h18 l10 10 v10 h-28 Z\" stroke=\"#26303a\" stroke-width=\"2.6\" /><circle cx=\"22\" cy=\"82\" r=\"6\" fill=\"none\" stroke=\"#26303a\" stroke-width=\"2.4\"/><circle cx=\"76\" cy=\"82\" r=\"6\" fill=\"none\" stroke=\"#26303a\" stroke-width=\"2.4\"/><path d=\"M18 56 h36 v16 h-36 Z\" stroke=\"#1d8a5c\" stroke-width=\"2.2\" /><text x=\"36\" y=\"69\" fill=\"#1d8a5c\" font-size=\"12\" text-anchor=\"middle\">fuel cell</text><path d=\"M100 14 L90 36 H100 L92 56\" stroke=\"#e8822a\" stroke-width=\"3\" /><text x=\"102\" y=\"74\" fill=\"#e8822a\" font-size=\"16\" text-anchor=\"middle\">DC</text><path d=\"M54 16 h22 v18 h-22 Z\" stroke=\"#26303a\" stroke-width=\"2\" /><path d=\"M50 12 L80 38 M80 12 L50 38\" stroke=\"#d23c3c\" stroke-width=\"2.4\" /><text x=\"65\" y=\"8\" fill=\"#26303a\" font-size=\"11\" text-anchor=\"middle\">transformer</text>",
  weights: "<path d=\"M60 50 m-40 0 a40 40 0 1 0 80 0 a40 40 0 1 0 -80 0\" stroke=\"#26303a\" stroke-width=\"3\" /><path d=\"M60 50 m-30 0 a30 30 0 1 0 60 0 a30 30 0 1 0 -60 0\" stroke=\"#26303a\" stroke-width=\"1.6\" /><path d=\"M48 38 h18 l8 8 v22 h-26 Z M66 38 v8 h8\" stroke=\"#1f5fbf\" stroke-width=\"2.4\" /><path d=\"M52 56 h16 M52 62 h12\" stroke=\"#1f5fbf\" stroke-width=\"2\" /><path d=\"M46 30 l4 -10 l6 6 l5 -9 l5 9 l6 -6 l4 10 Z\" stroke=\"#e8822a\" stroke-width=\"2.4\" /><text x=\"102\" y=\"98\" fill=\"#d23c3c\" font-size=\"17\" text-anchor=\"middle\">SL5</text>",
  silicon: "<path d=\"M30 30 h60 v50 h-60 Z\" stroke=\"#26303a\" stroke-width=\"3\" /><path d=\"M42 30 v-8 M42 80 v8\" stroke=\"#26303a\" stroke-width=\"2.2\" /><path d=\"M54 30 v-8 M54 80 v8\" stroke=\"#26303a\" stroke-width=\"2.2\" /><path d=\"M66 30 v-8 M66 80 v8\" stroke=\"#26303a\" stroke-width=\"2.2\" /><path d=\"M78 30 v-8 M78 80 v8\" stroke=\"#26303a\" stroke-width=\"2.2\" /><path d=\"M44 36 L56 50 L50 56 L64 66 L60 74\" stroke=\"#d23c3c\" stroke-width=\"3\" /><path d=\"M36 70 L84 40\" stroke=\"#d9a072\" stroke-width=\"9\" /><path d=\"M54 59 L66 51\" stroke=\"#b9814f\" stroke-width=\"9\" /><text x=\"60\" y=\"100\" fill=\"#d23c3c\" font-size=\"16\" text-anchor=\"middle\">patch ≠ fix</text>",
  quantum: "<path d=\"M30 46 V34 a18 18 0 0 1 36 0 V46\" stroke=\"#26303a\" stroke-width=\"3\" /><path d=\"M24 46 h48 v40 h-48 Z\" stroke=\"#26303a\" stroke-width=\"3\" /><path d=\"M48 60 v12\" stroke=\"#26303a\" stroke-width=\"3\" /><path d=\"M40 50 L52 64 L46 70 L56 82\" stroke=\"#d23c3c\" stroke-width=\"2.6\" /><path d=\"M98 34 m-16 0 a16 16 0 1 0 32 0 a16 16 0 1 0 -32 0 M82 34 a16 6 0 0 0 32 0\" stroke=\"#1f5fbf\" stroke-width=\"2.2\" /><path d=\"M98 34 L108 22 M105.8 30.7 L108 22 L99.8 25.7\" stroke=\"#1f5fbf\" stroke-width=\"2.2\" /><text x=\"98\" y=\"70\" fill=\"#1f5fbf\" font-size=\"14\" text-anchor=\"middle\">qubits</text><text x=\"48\" y=\"100\" fill=\"#d23c3c\" font-size=\"15\" text-anchor=\"middle\">minutes / key</text>",
  builders: "<path d=\"M20 88 L60 40 M14 46 Q30 30 48 34 M48 34 Q44 50 60 40\" stroke=\"#26303a\" stroke-width=\"3\" /><path d=\"M100 88 L66 44 M60 40 l12 -6 l6 14 l-12 6 Z\" stroke=\"#26303a\" stroke-width=\"3\" /><path d=\"M26 12 Q60 -6 94 12 Q77 8 60 12 Q43 8 26 12 Z M26 12 L54 34 M94 12 L66 34\" stroke=\"#e8822a\" stroke-width=\"2.4\" /><text x=\"60\" y=\"100\" fill=\"#1d8a5c\" font-size=\"15\" text-anchor=\"middle\">picks & shovels</text>",
  paycheck: "<path d=\"M6 34 h34 v22 h-34 Z M6 34 l17 12 l17 -12\" stroke=\"#26303a\" stroke-width=\"2.6\" /><text x=\"23\" y=\"72\" fill=\"#26303a\" font-size=\"14\" text-anchor=\"middle\">pay</text><path d=\"M44 45 C52 40 58 40 66 44 M59.6 39.4 L66.5 44 L59.4 48.6\" stroke=\"#1d8a5c\" stroke-width=\"2.8\" /><path d=\"M74 10 h28 a4 4 0 0 1 4 4 v60 a4 4 0 0 1 -4 4 h-28 a4 4 0 0 1 -4 -4 v-60 a4 4 0 0 1 4 -4 Z M83 72 h10\" stroke=\"#1f5fbf\" stroke-width=\"3\" /><text x=\"88\" y=\"52\" fill=\"#1d8a5c\" font-size=\"28\" text-anchor=\"middle\">$</text><text x=\"60\" y=\"97\" fill=\"#d23c3c\" font-size=\"15\" text-anchor=\"middle\">direct deposit</text>",
  contracts: "<path d=\"M26 52 V31 A21 21 0 1 0 47 52 Z M26 52 L11.2 37.2 M26 52 L11.2 66.8\" stroke=\"#26303a\" stroke-width=\"2.6\" /><path d=\"M31 47 V26 A21 21 0 0 1 52 47 Z\" stroke=\"#1d8a5c\" stroke-width=\"2.6\" /><path d=\"M62 30 h50 v40 h-50 Z M87 30 v40\" stroke=\"#1f5fbf\" stroke-width=\"2.8\" /><text x=\"74.5\" y=\"46\" fill=\"#1d8a5c\" font-size=\"12\" text-anchor=\"middle\">YES</text><text x=\"74.5\" y=\"63\" fill=\"#1d8a5c\" font-size=\"14\" text-anchor=\"middle\">62¢</text><text x=\"99.5\" y=\"46\" fill=\"#d23c3c\" font-size=\"12\" text-anchor=\"middle\">NO</text><text x=\"99.5\" y=\"63\" fill=\"#d23c3c\" font-size=\"14\" text-anchor=\"middle\">38¢</text><path d=\"M52 38 C55 36 57 37 60 39 M56.2 35.6 L60.4 39.2 L55.2 41\" stroke=\"#e8822a\" stroke-width=\"2.4\" /><text x=\"60\" y=\"97\" fill=\"#26303a\" font-size=\"15\" text-anchor=\"middle\">one view, one price</text>",
  light: "<path d=\"M8 28 h40 v40 h-40 Z M8 41 h40 M8 55 h40 M21 28 v40 M35 28 v40\" stroke=\"#26303a\" stroke-width=\"2.4\" /><path d=\"M55 40 h16 v16 h-16 Z\" stroke=\"#d23c3c\" stroke-width=\"2.8\" /><path d=\"M71 48 H112 M104 42 L112 48 L104 54\" stroke=\"#1f5fbf\" stroke-width=\"2.8\" stroke-dasharray=\"5 4\" /><path d=\"M63 32 l-3 -8 M71 34 l4 -7 M55 34 l-6 -6\" stroke=\"#d23c3c\" stroke-width=\"2.2\" /><text x=\"28\" y=\"82\" fill=\"#26303a\" font-size=\"12\" text-anchor=\"middle\">silicon</text><text x=\"63\" y=\"74\" fill=\"#d23c3c\" font-size=\"12\" text-anchor=\"middle\">InP</text><text x=\"60\" y=\"98\" fill=\"#26303a\" font-size=\"15\" text-anchor=\"middle\">follow the laser</text>",
  cuda: "<path d=\"M30 62 V34 h8 v6 h8 v-6 h8 v6 h8 v-6 h8 V62 Z M50 62 v-12 a4 4 0 0 1 8 0 v12\" stroke=\"#26303a\" stroke-width=\"2.6\" /><path d=\"M8 70 q8 -5 16 0 t16 0 t16 0 t16 0 t16 0 t16 0\" stroke=\"#1f5fbf\" stroke-width=\"2.6\" /><path d=\"M84 72 C92 60 104 58 112 66 M86 66 h4 M94 62 h4 M102 61 h4\" stroke=\"#1d8a5c\" stroke-width=\"2.8\" /><text x=\"60\" y=\"25\" fill=\"#26303a\" font-size=\"13\" text-anchor=\"middle\">CUDA</text><text x=\"60\" y=\"97\" fill=\"#1d8a5c\" font-size=\"15\" text-anchor=\"middle\">the few build bridges</text>",
  circular: "<path d=\"M60 18 A26 26 0 1 1 34.2 46.8 M30 38 L34.4 47.4 L42.6 41\" stroke=\"#1d8a5c\" stroke-width=\"2.8\" /><text x=\"60\" y=\"52\" fill=\"#1d8a5c\" font-size=\"20\" text-anchor=\"middle\">$</text><path d=\"M84 52 C96 56 102 64 106 74 M99 70 L106.4 75 L108 66\" stroke=\"#d23c3c\" stroke-width=\"2.8\" /><text x=\"108\" y=\"88\" fill=\"#d23c3c\" font-size=\"12\" text-anchor=\"middle\">exit</text><text x=\"56\" y=\"98\" fill=\"#26303a\" font-size=\"15\" text-anchor=\"middle\">look for the exit</text>",
  robots: "<path d=\"M18 52 Q20 40 34 38 L46 27 Q52 22 62 22 L80 22 Q90 22 96 30 L104 38 Q112 40 112 52 V58 H18 Z\" stroke=\"#26303a\" stroke-width=\"2.6\" /><path d=\"M46 38 H100\" stroke=\"#26303a\" stroke-width=\"2\" /><path d=\"M38 58 L33 76 L24 78 M92 58 L97 76 L106 78\" stroke=\"#d23c3c\" stroke-width=\"3\" /><path d=\"M60 28 v6 a5 5 0 0 0 10 0 v-6\" stroke=\"#d23c3c\" stroke-width=\"2.4\" /><text x=\"60\" y=\"96\" fill=\"#26303a\" font-size=\"15\" text-anchor=\"middle\">an EV with legs</text>",
  ledger: "<path d=\"M10 34 Q30 28 50 34 V78 Q30 72 10 78 Z M50 34 Q70 28 90 34 V78 Q70 72 50 78\" stroke=\"#26303a\" stroke-width=\"2.4\" /><path d=\"M16 44 H42 M16 52 H42 M16 60 H36 M58 44 H84 M58 52 H80\" stroke=\"#26303a\" stroke-width=\"1.6\" /><rect x=\"80\" y=\"52\" width=\"30\" height=\"24\" rx=\"3\" stroke=\"#1f5fbf\" stroke-width=\"2.6\" /><path d=\"M86 52 V44 Q86 34 95 34 Q104 34 104 44 V52\" stroke=\"#1f5fbf\" stroke-width=\"2.6\" /><circle cx=\"95\" cy=\"62\" r=\"2.6\" fill=\"#d23c3c\" /><path d=\"M95 64 V69\" stroke=\"#d23c3c\" stroke-width=\"2.4\" /><text x=\"60\" y=\"98\" fill=\"#26303a\" font-size=\"15\" text-anchor=\"middle\">the ledger and the lock</text>",
  tpu: "<path d=\"M60 90 C30 72 10 56 12 34 C14 18 32 10 44 18 C52 23 57 30 60 36 C63 30 68 23 76 18 C88 10 106 18 108 34 C110 56 90 72 60 90 Z\" stroke=\"#d23c3c\" stroke-width=\"3\" /><path d=\"M42 38 H78 M42 50 H78 M42 62 H78 M42 74 H78 M42 38 V74 M54 38 V74 M66 38 V74 M78 38 V74\" stroke=\"#1f5fbf\" stroke-width=\"1.8\" /><path d=\"M45 71 L75 41\" stroke=\"#1d8a5c\" stroke-width=\"2.6\" stroke-dasharray=\"4 3\" /><path d=\"M4 102 H34 l4 -8 l4 14 l4 -22 l4 16 H82 l3 -5 l3 5 H116\" stroke=\"#26303a\" stroke-width=\"2.2\" />",
  asic: "<path d=\"M8 36 h34 v26 h-34 Z\" stroke=\"#26303a\" stroke-width=\"2.6\" /><path d=\"M13 36 l-5 -10 M20 36 v-12 M28 36 l3 -11 M36 36 l7 -9\" stroke=\"#26303a\" stroke-width=\"2\" /><circle cx=\"8\" cy=\"25\" r=\"2.2\" fill=\"#26303a\"/><path d=\"M18 22 h4\" stroke=\"#26303a\" stroke-width=\"2.2\" /><path d=\"M29 23 l4 2\" stroke=\"#26303a\" stroke-width=\"2.2\" /><text x=\"25\" y=\"53\" fill=\"#26303a\" font-size=\"12\" text-anchor=\"middle\">GPU</text><text x=\"25\" y=\"78\" fill=\"#26303a\" font-size=\"13\" text-anchor=\"middle\">any job</text><path d=\"M46 49 L58 49 M52 45 L58 49 L52 53\" stroke=\"#26303a\" stroke-width=\"2.4\" /><path d=\"M64 32 h11 v11 h-11 Z M77 32 h11 v11 h-11 Z M90 32 h11 v11 h-11 Z M64 45 h11 v11 h-11 Z M77 45 h11 v11 h-11 Z M90 45 h11 v11 h-11 Z M64 58 h11 v11 h-11 Z M77 58 h11 v11 h-11 Z M90 58 h11 v11 h-11 Z\" stroke=\"#1d8a5c\" stroke-width=\"2.2\" /><path d=\"M66 67 L99 34\" stroke=\"#d23c3c\" stroke-width=\"2.4\" stroke-dasharray=\"4 3\" /><text x=\"82\" y=\"24\" fill=\"#1d8a5c\" font-size=\"14\" text-anchor=\"middle\">ASIC</text><text x=\"60\" y=\"96\" fill=\"#d23c3c\" font-size=\"15\" text-anchor=\"middle\">built for one job</text>",
  bias: "<path d=\"M6 88 H114 M6 88 V8\" stroke=\"#26303a\" stroke-width=\"2\" /><circle cx=\"28\" cy=\"30\" r=\"2.6\" fill=\"#26303a\"/><circle cx=\"44\" cy=\"58\" r=\"2.6\" fill=\"#26303a\"/><circle cx=\"70\" cy=\"22\" r=\"2.6\" fill=\"#26303a\"/><circle cx=\"96\" cy=\"46\" r=\"2.6\" fill=\"#26303a\"/><circle cx=\"58\" cy=\"74\" r=\"2.6\" fill=\"#26303a\"/><path d=\"M16 76 C30 60 40 40 60 36 C76 33 88 30 102 20\" stroke=\"#d23c3c\" stroke-width=\"3\" /><path d=\"M96 18 L103 19.4 L100 26\" stroke=\"#d23c3c\" stroke-width=\"2.6\" /><path d=\"M16 76 L102 66\" stroke=\"#1f5fbf\" stroke-width=\"2.2\" stroke-dasharray=\"4 4\" /><path d=\"M16 70 l2 4 l4 1 l-3 3 l1 4 l-4 -2 l-4 2 l1 -4 l-3 -3 l4 -1 Z\" stroke=\"#d23c3c\" stroke-width=\"1.6\" /><text x=\"24\" y=\"104\" fill=\"#d23c3c\" font-size=\"13\" text-anchor=\"start\">1st prompt</text><text x=\"86\" y=\"14\" fill=\"#d23c3c\" font-size=\"13\" text-anchor=\"middle\">drift</text>",
  health: "<path d=\"M26 44 h36 v28 h-36 a14 14 0 0 1 0 -28 Z\" stroke=\"#1d8a5c\" stroke-width=\"3\" /><path d=\"M62 44 h36 a14 14 0 0 1 0 28 h-36 Z\" stroke=\"#d23c3c\" stroke-width=\"3\" /><path d=\"M0 50 h8 M0 58 h9 M0 66 h8\" stroke=\"#1d8a5c\" stroke-width=\"2.4\" /><text x=\"82\" y=\"64\" fill=\"#d23c3c\" font-size=\"16\" text-anchor=\"middle\">$$</text><text x=\"40\" y=\"34\" fill=\"#1d8a5c\" font-size=\"14\" text-anchor=\"middle\">fast</text><text x=\"82\" y=\"34\" fill=\"#d23c3c\" font-size=\"14\" text-anchor=\"middle\">slow</text><text x=\"60\" y=\"96\" fill=\"#26303a\" font-size=\"15\" text-anchor=\"middle\">the expensive half</text>",
  terafab: "<circle cx=\"38\" cy=\"60\" r=\"28\" stroke=\"#26303a\" stroke-width=\"3\" /><path d=\"M14 50 h48 M11 60 h54 M14 70 h48 M28 34 v52 M38 32 v56 M48 34 v52\" stroke=\"#6b4fd8\" stroke-width=\"1.4\" /><path d=\"M64 44 C76 30 84 28 92 30\" stroke=\"#d23c3c\" stroke-width=\"2.4\" stroke-dasharray=\"4 4\" /><path d=\"M102 10 C108 18 108 36 106 46 H98 C96 36 96 18 102 10 Z M98 40 L92 50 M106 40 L112 50\" stroke=\"#26303a\" stroke-width=\"2.6\" /><text x=\"100\" y=\"70\" fill=\"#d23c3c\" font-size=\"14\" text-anchor=\"middle\">to orbit</text>",
  aging: "<path d=\"M60 78 V34 M60 60 L30 45 M60 52 L90 45\" stroke=\"#26303a\" stroke-width=\"3\" /><path d=\"M60 78 L46 90 M60 78 L74 90 M60 78 V92\" stroke=\"#d23c3c\" stroke-width=\"2.4\" /><circle cx=\"25\" cy=\"42\" r=\"7\" stroke=\"#1d8a5c\" stroke-width=\"2.2\" /><circle cx=\"60\" cy=\"27\" r=\"7\" stroke=\"#1d8a5c\" stroke-width=\"2.2\" /><circle cx=\"95\" cy=\"42\" r=\"7\" stroke=\"#1d8a5c\" stroke-width=\"2.2\" /><text x=\"25\" y=\"27\" fill=\"#1d8a5c\" font-size=\"12\" text-anchor=\"middle\">flu</text><text x=\"60\" y=\"13\" fill=\"#1d8a5c\" font-size=\"12\" text-anchor=\"middle\">heart</text><text x=\"95\" y=\"27\" fill=\"#1d8a5c\" font-size=\"12\" text-anchor=\"middle\">cancer</text><text x=\"80\" y=\"92\" fill=\"#d23c3c\" font-size=\"13\" text-anchor=\"start\">aging?</text>",
  physical: "<path d=\"M24 72 V48 Q24 44 28 44 Q32 44 32 48 V60 M32 48 V38 Q32 34 36 34 Q40 34 40 38 V58 M40 40 Q40 36 44 36 Q48 36 48 40 V60 M48 44 Q48 40 52 40 Q56 40 56 44 V66 Q56 82 40 84 Q26 84 24 72 Z\" stroke=\"#26303a\" stroke-width=\"2.4\" /><rect x=\"70\" y=\"40\" width=\"30\" height=\"20\" rx=\"3\" stroke=\"#1f5fbf\" stroke-width=\"2.6\" /><path d=\"M100 46 L112 40 V60 L100 54\" stroke=\"#1f5fbf\" stroke-width=\"2.6\" /><circle cx=\"75\" cy=\"31\" r=\"3.4\" fill=\"#d23c3c\" /><text x=\"82\" y=\"35\" fill=\"#d23c3c\" font-size=\"11\">REC</text><text x=\"64\" y=\"98\" fill=\"#26303a\" font-size=\"15\" text-anchor=\"middle\">film the hands</text>",
};
const DOODLE_VB = {"weights": "0 0 120 109.4", "quantum": "0 0 120.4 110.5", "silicon": "0 0 120 110.5", "agent": "0 0 120 107.4", "openclaw": "0 0 120 103.4", "automate": "-16.4 -7.8 156.7 108.3", "race": "-4 0 128 102", "ooms": "-5.5 0 130.2 108.6", "fleet": "-8.5 0 138.3 110.5", "gpulife": "0 0 132.8 100", "neocloud": "0 0 125.5 101.5", "tokens": "-12.1 0 132.1 100", "factory": "0 -4 127.2 104", "moat": "0 0 120 108.5", "memory": "0 0 120 104.4", "backend": "0 0 120 114.4", "heat": "0 0 120 110.5", "chipnames": "-7.1 0 135.2 106.4", "molecules": "0 0 128.8 114.4", "bloom": "0 -4.3 120 104.3", "builders": "0 -1 120 111.5", "ledger": "-15.7 0 152.1 106", "health": "-1.5 0 121.5 104", "robots": "0 0 120 104", "physical": "0 0 120 106", "bias": "0 0 120 111", "light": "0 0 120 106", "cuda": "-9.3 0 138.6 105", "asic": "0 0 120 104", "tpu": "0 0 120 112", "paycheck": "0 0 120 105", "contracts": "-0.8 0 122.2 105", "circular": "0 0 121.1 106"};
const doodleVB = id => DOODLE_VB[id] || "0 0 120 100";
const byId = Object.fromEntries(THESES.map(t => [t.id, t]));
const LIST_ORDER = ["tokens", "terafab", "chipnames", "cuda", "asic", "tpu", "light", "quantum", "silicon", "circular", "health", "robots", "droids", "saas", "memory", "gpulife", "physical", "neocloud", "molecules", "bloom", "ooms", "backend", "fleet", "factory", "bias", "builders", "paycheck", "contracts", "screentime", "openclaw", "heat", "moat", "agent", "weights", "automate", "race"];
const LISTED = [...THESES.filter(t => !LIST_ORDER.includes(t.id)), ...LIST_ORDER.map(id => byId[id]).filter(Boolean)];
const WIRES = {
  terafab: ["memory", "backend", "moat", "asic"],
  droids: ["tokens", "saas", "agent", "openclaw"],
  automate: ["fleet", "factory", "agent", "physical"],
  agent: ["openclaw", "saas", "memory", "automate", "paycheck"],
  weights: ["silicon", "race", "quantum"],
  ooms: ["fleet", "heat", "chipnames", "light"],
  molecules: ["bloom", "fleet"],
  bloom: ["molecules", "heat", "neocloud"],
  fleet: ["ooms", "molecules", "automate", "factory"],
  gpulife: ["neocloud", "builders", "heat", "circular"],
  saas: ["agent", "openclaw", "tokens", "builders", "ledger"],
  neocloud: ["tokens", "gpulife", "bloom", "builders", "contracts"],
  builders: ["neocloud", "gpulife", "memory", "circular"],
  moat: ["backend", "memory", "heat"],
  memory: ["backend", "chipnames", "agent", "tokens", "asic"],
  backend: ["moat", "memory", "race"],
  heat: ["moat", "memory", "gpulife", "bloom"],
  screentime: ["agent", "factory", "automate"],
  quantum: ["weights", "silicon", "chipnames"],
  tokens: ["neocloud", "factory", "memory"],
  factory: ["tokens", "fleet", "automate", "race"],
  chipnames: ["memory", "ooms", "tokens"],
  openclaw: ["agent", "silicon", "saas", "ledger"],
  race: ["weights", "silicon", "backend", "factory"],
  silicon: ["weights", "race", "quantum"],
  paycheck: ["contracts", "agent", "circular"],
  contracts: ["paycheck", "neocloud", "gpulife", "circular"],
  light: ["memory", "ooms", "cuda", "backend"],
  cuda: ["asic", "tpu", "light", "ooms", "agent"],
  circular: ["builders", "gpulife", "neocloud", "paycheck"],
  robots: ["physical", "race", "fleet", "builders"],
  physical: ["robots", "health", "automate", "agent"],
  ledger: ["saas", "openclaw", "weights", "health"],
  asic: ["cuda", "tpu", "memory", "tokens", "chipnames"],
  tpu: ["asic", "cuda", "memory", "light"],
  bias: ["memory", "agent", "weights", "ledger"],
  health: ["physical", "ledger", "automate"],
};
const wiresOf = (id, n = 3) => (WIRES[id] || []).filter(o => byId[o] && o !== id).slice(0, n);
const num = v => (v < 0 ? "−" + Math.abs(v) : String(v));
const dieLabel = d => `(${num(d[0])}, ${num(d[1])})`;
const dieLoc = d => {
  const x = (17 + d[0] * 1.3).toFixed(1), y = (17 - d[1] * 1.3).toFixed(1);
  return `<svg class="t-loc" viewBox="0 0 34 34" aria-hidden="true" focusable="false"><path class="ax" d="M17 3V31M3 17H31"/><path class="ah" d="M17 3l-2 3h4zM31 17l-3-2v4z"/><path class="ld" d="M${x} 17V${y}M17 ${y}H${x}"/><circle cx="${x}" cy="${y}" r="2.4"/></svg>`;
};
let echoN = 0;
const FIN_DOWN_L = "M11 33 C4 37 -0.5 52 0 66 C0.5 79 4 87.5 9 88.5 C14 89.5 16 84 16 72 C16 56 16.5 40 11 33 Z";
const FIN_DOWN_R = "M89 33 C96 37 100.5 52 100 66 C99.5 79 96 87.5 91 88.5 C86 89.5 84 84 84 72 C84 56 83.5 40 89 33 Z";
const FIN_UP_L = "M2 44 C-1 30 0 14 4.5 4.5 C7 -1 12.5 -1 14 4.5 C17 14 17.5 30 16 44 Z";
const FIN_UP_R = "M98 44 C101 30 100 14 95.5 4.5 C93 -1 87.5 -1 86 4.5 C83 14 82.5 30 84 44 Z";
const BEAT = d => `<g class="echo-beat"><path d="${d}" stroke="#4fd2ff" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".2"/><path d="${d}" stroke="#4fd2ff" stroke-width="1.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const VISOR_AWAKE = `<path d="M34 10.8 Q50 8.51 66 10.8 C78.16 11.21 82 17.95 82 28.25 C82 37.84 78.16 46 66 46 L34 46 C21.84 46 18 37.84 18 28.25 C18 17.95 21.84 11.21 34 10.8 Z" fill="#261c3d"/>` +
  BEAT("M28.88 28.04 H40.53 L42.96 24.84 L46.16 31.23 L49.62 23.42 L52.56 30.03 L54.61 28.04 H71.12") +
  `<path d="M26.96 15.47 C26.96 13.28 28.96 12.25 31.96 12.1 Q50 10.89 68.04 12.1 C71.04 12.25 73.04 13.28 73.04 15.47 C73.04 18.35 70.74 19.3 67.28 19.3 C63.82 19.3 62.32 18.74 61.52 17.03 C60.72 18.74 59.22 19.3 55.76 19.3 C52.3 19.3 50.8 18.74 50 17.03 C49.2 18.74 47.7 19.3 44.24 19.3 C40.78 19.3 39.28 18.74 38.48 17.03 C37.68 18.74 36.18 19.3 32.72 19.3 C29.26 19.3 26.96 18.35 26.96 15.47 Z" fill="#fff"/><path d="M26.96 41.03 C26.96 43.22 28.96 44.25 31.96 44.4 Q50 45.61 68.04 44.4 C71.04 44.25 73.04 43.22 73.04 41.03 C73.04 38.15 70.74 37.2 67.28 37.2 C63.82 37.2 62.32 37.76 61.52 39.47 C60.72 37.76 59.22 37.2 55.76 37.2 C52.3 37.2 50.8 37.76 50 39.47 C49.2 37.76 47.7 37.2 44.24 37.2 C40.78 37.2 39.28 37.76 38.48 39.47 C37.68 37.76 36.18 37.2 32.72 37.2 C29.26 37.2 26.96 38.15 26.96 41.03 Z" fill="#fff"/>`;
const VISOR_SLEEP = `<path d="M37.5 20.13 Q50 19.1 62.5 20.13 C72 20.32 75 23.36 75 28 C75 32.32 72 36 62.5 36 L37.5 36 C28 36 25 32.32 25 28 C25 23.36 28 20.32 37.5 20.13 Z" fill="#261c3d"/>` +
  BEAT("M33.5 27.9 H42.6 L44.5 26.46 L47 29.34 L49.7 25.82 L52 28.8 L53.6 27.9 H66.5") +
  `<path d="M32 22.24 C32 21.25 34 20.87 37 20.72 Q50 20.18 63 20.72 C66 20.87 68 21.25 68 22.24 C68 23.54 66.2 23.97 63.5 23.97 C60.8 23.97 59.8 23.71 59 22.94 C58.2 23.71 57.2 23.97 54.5 23.97 C51.8 23.97 50.8 23.71 50 22.94 C49.2 23.71 48.2 23.97 45.5 23.97 C42.8 23.97 41.8 23.71 41 22.94 C40.2 23.71 39.2 23.97 36.5 23.97 C33.8 23.97 32 23.54 32 22.24 Z" fill="#fff"/><path d="M32 33.76 C32 34.75 34 35.13 37 35.28 Q50 35.82 63 35.28 C66 35.13 68 34.75 68 33.76 C68 32.46 66.2 32.03 63.5 32.03 C60.8 32.03 59.8 32.29 59 33.06 C58.2 32.29 57.2 32.03 54.5 32.03 C51.8 32.03 50.8 32.29 50 33.06 C49.2 32.29 48.2 32.03 45.5 32.03 C42.8 32.03 41.8 32.29 41 33.06 C40.2 32.29 39.2 32.03 36.5 32.03 C33.8 32.03 32 32.46 32 33.76 Z" fill="#fff"/>`;
const EYES_OPEN = `<circle cx="11.6" cy="18.5" r="2.6" fill="#1b1530"/><circle cx="12.3" cy="17.7" r=".85" fill="#fff"/><circle cx="88.4" cy="18.5" r="2.6" fill="#1b1530"/><circle cx="89.1" cy="17.7" r=".85" fill="#fff"/>`;
const EYES_SHUT = `<path d="M8.9 18.8 Q11.6 21.2 14.3 18.8 M85.7 18.8 Q88.4 21.2 91.1 18.8" stroke="#1b1530" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
const spark = (x, y, s, c, d) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="echo-spark" style="animation-delay:${d}s" d="M0 -5 C.7 -.7 .7 -.7 5 0 C.7 .7 .7 .7 0 5 C-.7 .7 -.7 .7 -5 0 C-.7 -.7 -.7 -.7 0 -5 Z" fill="${c}"/></g>`;
const ECHO_SHELL = "M6 34 C6 12 26 0.5 50 0.5 C74 0.5 94 12 94 34 L93.5 84 C93.5 92 80 95 50 95 C20 95 6.5 92 6.5 84 Z";
const f1n = v => (+v).toFixed(1);
function echo({ pose = "idle", acc = null, label = "", bare = false } = {}) {
  const k = "pq" + (++echoN);
  const up = pose === "wave" || pose === "cheer" || pose === "sell" || pose === "forrent" || pose === "overheat" || pose === "payday";
  const finL = up ? FIN_UP_L : FIN_DOWN_L;
  const finR = pose === "cheer" || pose === "lookout" || pose === "draw" || pose === "payday" ? FIN_UP_R : FIN_DOWN_R;
  const ownShadow = pose === "bitflip" || pose === "pacer" || pose === "stamp" || pose === "hurdle" || pose === "surf" || pose === "assemble";
  const dangle = pose === "sit" || pose === "doze";
  const sleep = pose === "sleep" || pose === "doze";
  let accDefs = "", accIn = "", accBack = "", accUnder = "", accExtra = "", hideFinR = false;
  const mitt = (x, y, r = -20) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="5.6" transform="rotate(${r} ${x} ${y})" fill="url(#${k}n)"/>`;
  if (acc === "hardhat") {
    accDefs = `<linearGradient id="${k}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd98a"/><stop offset="1" stop-color="#ffb23f"/></linearGradient>`;
    accIn = `<path d="M17 4 C17 -17 83 -17 83 4 Z" fill="url(#${k}h)"/><path d="M50 -13.6 V3" stroke="#d98a12" stroke-width="3" stroke-linecap="round"/><rect x="8" y="1.5" width="84" height="7" rx="3.5" fill="#f2a12a"/><path d="M27 -5 Q31 -11 39 -12.6" stroke="#fff" stroke-opacity=".6" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
    accExtra = `<g transform="translate(-6 64)"><path d="M0 2 V26" stroke="#cfc6f5" stroke-width="2" stroke-linecap="round"/><g transform="scale(.8)"><path class="echo-spin" d="M0 0 C-2 -8 2 -12 4 -13 C3 -7 2 -3 0 0 Z M0 0 C8 -2 12 2 13 4 C7 3 3 2 0 0 Z M0 0 C2 8 -2 12 -4 13 C-3 7 -2 3 0 0 Z M0 0 C-8 2 -12 -2 -13 -4 C-7 -3 -3 -2 0 0 Z" fill="#ffd98a" stroke="#d98a12" stroke-width=".6"/></g><circle r="2.2" fill="#f2a12a"/></g>`;
  } else if (acc === "wafer") {
    accDefs = `<linearGradient id="${k}i" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4fd2ff"/><stop offset=".35" stop-color="#a08bff"/><stop offset=".68" stop-color="#ff6b80"/><stop offset="1" stop-color="#ffb23f"/></linearGradient><clipPath id="${k}c"><circle r="21"/></clipPath>`;
    accIn = `<g transform="translate(84 70) rotate(-16)"><circle r="23" fill="url(#${k}i)" stroke="#ece7ff" stroke-width="1.3"/><g clip-path="url(#${k}c)" stroke="#0f0c22" stroke-opacity=".38" stroke-width=".7"><path d="M-23 -15 H23 M-23 -9 H23 M-23 -3 H23 M-23 3 H23 M-23 9 H23 M-23 15 H23 M-15 -23 V23 M-9 -23 V23 M-3 -23 V23 M3 -23 V23 M9 -23 V23 M15 -23 V23"/></g><circle cy="23" r="2.4" fill="#0f0c22"/><ellipse class="echo-glint" cx="-8" cy="-10" rx="7" ry="2.6" fill="#fff" transform="rotate(-32 -8 -10)"/></g>`;
  } else if (acc === "memo") {
    accIn = `<g transform="rotate(-7 50 74)"><rect x="26" y="52" width="48" height="42" rx="3" fill="#fbfaff" stroke="#cfc6f5"/><text x="31" y="67" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-size="14" font-weight="900" fill="#2b2142">SA</text><text x="51" y="67" font-family="Big Shoulders Text, Arial Narrow, sans-serif" font-size="7" font-weight="700" fill="#7b5cfa">2024</text><path d="M31 74 H68 M31 79 H63 M31 84 H66 M31 89 H56" stroke="#b8a6ff" stroke-width="1.7" stroke-linecap="round"/><path d="M58 86 l3.5 3.5 l7 -8" stroke="#2fb87a" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  } else if (acc === "waiter") {
    accIn = `<g transform="translate(50 50)"><path d="M0 0 L-9 -5 V5 Z M0 0 L9 -5 V5 Z" fill="#211a32" stroke="#ff6b80" stroke-width=".8" stroke-linejoin="round"/><circle r="2.2" fill="#ff6b80"/></g>` +
      `<g transform="translate(99 30)"><path d="M-1 4 L-4 26" stroke="#cfc6f5" stroke-width="1.6" stroke-linecap="round"/><ellipse cx="0" cy="4" rx="19" ry="3.4" fill="#e9e4f7" stroke="#b8a6ff"/><g transform="translate(0 -4)"><rect x="-14" y="-6" width="28" height="11" rx="1.6" fill="#211a32" stroke="#9b83ff"/><circle class="echo-spin" cx="-6.5" cy="-.5" r="3.6" fill="#30234d" stroke="#4fd2ff" stroke-width=".9"/><circle class="echo-spin" cx="6.5" cy="-.5" r="3.6" fill="#30234d" stroke="#4fd2ff" stroke-width=".9"/><path d="M-11 5 V7 M-7 5 V7 M-3 5 V7 M1 5 V7 M5 5 V7" stroke="#ffc566" stroke-width="1.2"/></g><g transform="translate(14 -16) rotate(12)"><rect x="-8" y="-5" width="16" height="10" rx="1.5" fill="#ffb23f"/><text x="0" y="2.6" text-anchor="middle" font-size="6.5" font-weight="900" fill="#211a32">$/hr</text></g></g>`;
  } else if (acc === "jet") {
    accUnder = `<path class="echo-flame" d="M-4.5 70 Q.5 106 5.5 70 Z" fill="#ffb23f"/><path class="echo-flame" style="animation-delay:.12s" d="M94.5 70 Q99.5 106 104.5 70 Z" fill="#ffb23f"/><path class="echo-flame" d="M-2 70 Q.5 94 3 70 Z" fill="#fff4d6"/><path class="echo-flame" style="animation-delay:.12s" d="M97 70 Q99.5 94 102 70 Z" fill="#fff4d6"/><rect x="-6" y="40" width="13" height="34" rx="5" fill="#cfc6f5" stroke="#9b83ff"/><rect x="93" y="40" width="13" height="34" rx="5" fill="#cfc6f5" stroke="#9b83ff"/>`;
    accIn = `<g transform="translate(86 70) rotate(-12)"><rect x="-15" y="-10.5" width="30" height="21" rx="2" fill="#fbfaff" stroke="#ffb23f" stroke-width="1.3"/><rect x="-12" y="-7.5" width="24" height="15" rx="1" fill="none" stroke="#ffd98a" stroke-width=".8"/><text x="0" y="1.6" text-anchor="middle" font-size="7" font-weight="900" fill="#211a32">SPCX</text><path d="M-6 5 H6" stroke="#cfc6f5" stroke-width="1"/><path d="M11 -15 L15 -21 L19 -15 M15 -21 V-11" stroke="#2fb87a" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    accBack = spark(-10, 4, .5, "#fff", 0) + spark(112, 24, .45, "#fff", .6) + spark(110, 84, .55, "#ffd98a", 1.1);
  } else if (acc === "labcoat") {
    const coat = s => `<path d="M${50 + s * 36} 49 C${50 + s * 31} 46 ${50 + s * 22} 45 ${50 + s * 14} 47 L${50 + s * 16} 95 C${50 + s * 24} 95 ${50 + s * 31} 92 ${50 + s * 35} 87 Z" fill="#f4f7fd" stroke="#b8c4da" stroke-width=".9"/>`;
    accIn = coat(-1) + coat(1) + `<path d="M36 47 L44 60 M64 47 L56 60" stroke="#b8c4da" stroke-width="1.3" stroke-linecap="round"/><rect x="69" y="63" width="11" height="9" rx="1.5" fill="#e6ecf6" stroke="#b8c4da" stroke-width=".8"/><rect x="71" y="57.5" width="2.2" height="7" rx="1" fill="#ffb23f"/><rect x="74.6" y="58.5" width="2.2" height="6" rx="1" fill="#4fd2ff"/><circle cx="33.5" cy="74" r="1.3" fill="#b8c4da"/><circle cx="33.5" cy="83" r="1.3" fill="#b8c4da"/>` +
      `<g class="echo-hand-l"><ellipse cx="4.5" cy="62" rx="3.6" ry="4.4" fill="#ff8a9a"/><rect x="3" y="65.5" width="3" height="27" rx="1.2" fill="#f2fbff" stroke="#bfe9ff" stroke-width=".7"/><path d="M3 92.5 L4.5 97.5 L6 92.5 Z" fill="#bfe9ff"/>${mitt(5, 79, 20)}</g>`;
    accExtra = `<rect x="-16" y="101" width="26" height="4" rx="1.5" fill="#cfc6f5"/><rect x="-16" y="91.5" width="26" height="2.4" rx="1" fill="#cfc6f5" opacity=".7"/>` +
      [-11, -4, 3].map((x, i) => `<rect x="${x - 2.4}" y="84" width="4.8" height="18" rx="2.4" fill="#f2fbff" fill-opacity=".22" stroke="#bfe9ff" stroke-width=".8"/><rect class="xfb-fill xfb-${i + 1}" x="${x - 1.6}" y="90" width="3.2" height="11.4" rx="1.6" fill="#4fd2ff"/>`).join("");
  } else if (acc === "trail") {
    accDefs = `<linearGradient id="${k}lb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffd98a" stop-opacity=".6"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></linearGradient>`;
    accUnder = `<rect x="-13" y="34" width="24" height="46" rx="7" fill="#2fb87a"/><rect x="-9" y="56" width="16" height="14" rx="3" fill="#249566"/><rect x="-15" y="25" width="28" height="11" rx="5.5" fill="#ffb23f"/><path d="M-7 25 V36 M5 25 V36" stroke="#d98a12" stroke-width="1.4"/>`;
    accIn = `<g class="xca-beam"><path d="M55 4 L122 -18 L122 26 Z" fill="url(#${k}lb)"/></g><path d="M13 10 Q50 0 87 10" stroke="#30234d" stroke-width="3.2" fill="none" stroke-linecap="round"/><circle cx="50" cy="4.5" r="4.4" fill="#ffd98a" stroke="#d98a12"/>` +
      `<g class="echo-hand-r"><path d="M102 56 L88.5 113" stroke="#9c7440" stroke-width="3.2" stroke-linecap="round"/><circle cx="102" cy="56" r="2.6" fill="#c79a5b"/>${mitt(96, 81)}</g>`;
    accExtra = `<path class="xca-trail" d="M-16 112.5 H116" stroke="#cfc6f5" stroke-opacity=".55" stroke-width="1.6" stroke-dasharray="6 6"/>`;
  } else if (acc === "guard") {
    accDefs = `<linearGradient id="${k}fl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff3a8" stop-opacity=".65"/><stop offset="1" stop-color="#fff3a8" stop-opacity="0"/></linearGradient>`;
    accIn = `<path d="M24 5 C24 -12 76 -12 76 5 Z" fill="#2b3a6b" stroke="#1b2550" stroke-width="1"/><path d="M18 5 Q50 13 82 5 L80 9 Q50 18 20 9 Z" fill="#1b1530"/><path d="M50 -9 L52 -4.6 L56.8 -4.4 L53 -1.4 L54.4 3.2 L50 .6 L45.6 3.2 L47 -1.4 L43.2 -4.4 L48 -4.6 Z" fill="#ffc566"/>` +
      `<g class="echo-hand-r"><g class="xvb-beam"><path d="M108 77.5 L126 62 L126 94 Z" fill="url(#${k}fl)"/></g><rect x="92" y="74" width="14" height="7" rx="2" fill="#30234d" stroke="#8a93a8" stroke-width=".8"/><rect x="104.5" y="72.4" width="4" height="10.2" rx="1.2" fill="#8a93a8"/><circle cx="108.6" cy="77.5" r="2.4" fill="#fff3a8"/>${mitt(95.5, 80)}</g>`;
    accExtra = `<rect x="-14" y="92" width="16" height="16" rx="1.5" fill="#cfc6f5" stroke="#9b83ff"/><rect x="-16" y="90" width="20" height="4" rx="1" fill="#b8a6ff"/><g class="xvb-gem"><path d="M-6 73 L1 79.5 L-6 89 L-13 79.5 Z" fill="#4fd2ff" stroke="#a6e9ff" stroke-width=".8"/><path d="M-13 79.5 H1 M-9.5 79.5 L-6 73 L-2.5 79.5 L-6 89" stroke="#fff" stroke-opacity=".6" stroke-width=".6" fill="none"/></g><g class="xvb-laser" stroke="#ff6b80" stroke-width="1" stroke-linecap="round"><path d="M-16 68 L6 92 M6 68 L-16 92 M-16 80 H7"/></g>`;
  } else if (acc === "rackup") {
    accBack = `<g transform="translate(99 26)"><rect width="17" height="84" rx="2" fill="#211a32" stroke="#9b83ff"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => i === 5 ? `<rect x="2.5" y="54" width="12" height="7" rx="1" fill="#30234d" stroke="#9b83ff" stroke-dasharray="1.5 1.5" stroke-width=".6"/><g class="xra-slot"><rect x="1.5" y="53" width="14" height="9" rx="1" fill="#cfc6f5" stroke="#ffd98a" stroke-width="1.2"/><circle cx="5" cy="57.5" r="1.5" fill="#2fb87a"/><circle cx="9.5" cy="57.5" r="1.5" fill="#ffb23f"/></g>` : `<rect x="2.5" y="${4 + i * 10}" width="12" height="7" rx="1" fill="#30234d"/><circle class="xra-led" style="animation-delay:${(i * .12).toFixed(2)}s" cx="5.5" cy="${7.5 + i * 10}" r="1.2" fill="#4fd2ff"/>`).join("")}</g>`;
    accIn = `<g class="echo-hand-r"><g class="xra-blade"><rect x="84" y="78" width="22" height="10" rx="1.4" fill="#cfc6f5" stroke="#7b5cfa" stroke-width="1"/><path d="M87 81 H97 M87 83 H97 M87 85 H97" stroke="#7b5cfa" stroke-width=".7"/><circle cx="101" cy="81.4" r="1.4" fill="#2fb87a"/><circle cx="101" cy="85" r="1.4" fill="#ffb23f"/></g>${mitt(92.5, 84, -10)}</g>`;
  } else if (acc === "machinist") {
    const gear = (cx, cy, r, n) => { let d = ""; for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n, rr = i % 2 ? r : r + 2; d += `${i ? "L" : "M"}${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)} `; } return d + "Z"; };
    accDefs = `<linearGradient id="${k}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd98a"/><stop offset="1" stop-color="#ffb23f"/></linearGradient>`;
    accIn = `<path d="M17 4 C17 -17 83 -17 83 4 Z" fill="url(#${k}h)"/><rect x="8" y="1.5" width="84" height="7" rx="3.5" fill="#f2a12a"/><circle cx="50" cy="-6" r="4.6" fill="#fff3a8" stroke="#d98a12"/><circle class="echo-lamp" cx="50" cy="-6" r="9" fill="#fff3a8"/>` +
      `<g class="echo-hand-l"><path d="M5 82 L-1.5 96" stroke="#8a93a8" stroke-width="2.8" stroke-linecap="round"/><path d="M-5 95.5 A4 4 0 1 0 2 98.5 L-.4 97 L-2.6 96 Z" fill="#8a93a8"/>${mitt(5, 80, 20)}</g>`;
    accExtra = `<rect x="-16" y="56" width="16" height="50" rx="2" fill="#30234d" stroke="#9b83ff"/><path d="M-12 56 V50 H-6" stroke="#8a93a8" stroke-width="2.4" fill="none"/>` +
      [0, .9, 1.8].map(d => `<circle class="xhb-steam" style="animation-delay:${d}s" cx="-5" cy="48" r="2.6" fill="#e8f4ff"/>`).join("") +
      `<circle cx="-8" cy="66" r="5.4" fill="#fbfaff" stroke="#9b83ff"/><path d="M-12 66 A4 4 0 0 1 -4 66" stroke="#ff6b80" stroke-width="1" fill="none"/><path class="xhb-needle" d="M-8 66 L-8 61.6" stroke="#211a32" stroke-width="1.2" stroke-linecap="round"/>` +
      `<g transform="translate(-10 81)"><g class="echo-spin" style="animation-duration:2.4s"><path d="${gear(0, 0, 4.4, 7)}" fill="#ffb23f"/></g></g><g transform="translate(-4.8 90)"><g class="echo-spin xhb-rev" style="animation-duration:2.4s"><path d="${gear(0, 0, 3.4, 6)}" fill="#4fd2ff"/></g></g>` +
      `<path d="M-1.5 97 l1.6 -2.8 h3.2 l1.6 2.8 l-1.6 2.8 h-3.2 Z" fill="#cfc6f5"/><path class="xhb-bolt" d="M-14 101 l1.4 -2.4 h2.8 l1.4 2.4 l-1.4 2.4 h-2.8 Z" fill="#ffd98a"/>`;
  } else if (acc === "plugin") {
    const petals = [0, 60, 120, 180, 240, 300].map((a, i) => `<ellipse cx="0" cy="-8.5" rx="4.6" ry="7.6" transform="rotate(${a})" fill="${i % 2 ? "#ffb23f" : "#b8a6ff"}" stroke="#fff" stroke-opacity=".55" stroke-width=".6"/>`).join("");
    accIn = `<path d="M60 9 C62 2 64 -4 68 -9" stroke="#2fb87a" stroke-width="2.6" fill="none" stroke-linecap="round"/><g transform="translate(69 -14)"><g class="xba-pet">${petals}</g><circle r="6" fill="#211a32" stroke="#4fd2ff" stroke-width="1.2"/><circle class="xba-core" r="6" fill="#4fd2ff"/><path d="M1 -4 L-2.4 .6 H.6 L-1 4 L2.6 -.8 H-.4 Z" fill="#fff"/></g>` +
      `<path d="M74 -10 C96 -8 104 14 102 40 C101 56 101 64 100 70" stroke="#30234d" stroke-width="2.4" fill="none" stroke-linecap="round"/><path class="xba-flow" d="M74 -10 C96 -8 104 14 102 40 C101 56 101 64 100 70" stroke="#4fd2ff" stroke-width="1.4" fill="none" stroke-dasharray="3 5" stroke-linecap="round"/>` +
      `<g class="echo-hand-r"><rect x="95" y="70" width="10" height="11" rx="2.5" fill="#cfc6f5" stroke="#9b83ff" stroke-width=".8"/><path d="M105 73 H109 M105 78 H109" stroke="#ffc566" stroke-width="1.6" stroke-linecap="round"/>${mitt(96, 80)}</g>`;
    accExtra = `<rect x="108" y="60" width="9" height="36" rx="1.5" fill="#211a32" stroke="#9b83ff"/>${[0, 1, 2].map(i => `<circle class="xba-led" style="animation-delay:${(i * .15).toFixed(2)}s" cx="112.5" cy="${80 + i * 5}" r="1.3" fill="#4fd2ff"/>`).join("")}<rect x="109.5" y="69" width="6" height="8" rx="1" fill="#30234d"/>`;
  } else if (acc === "lookout") {
    accIn = `<path d="M22 8 C22 -10 78 -10 78 8 Z" fill="#f8f6ff" stroke="#cfc6f5"/><rect x="20" y="2" width="60" height="7" rx="2" fill="#211a32"/><path d="M16 8 Q50 17 84 8 L82 11.5 Q50 21 18 11.5 Z" fill="#1b1530"/><g transform="translate(50 -3)" fill="none" stroke="#ffb23f" stroke-width="1.6" stroke-linecap="round"><path d="M0 -3 V5 M-4 2 Q0 7 4 2 M-3 -1 H3"/><circle cy="-4.6" r="1.4"/></g>` +
      `<g class="echo-hand-r"><path d="M89 19 L104 13" stroke="#d98a12" stroke-width="6.4" stroke-linecap="round"/><g class="xcpa-tube"><path d="M101 14 L113 9.2" stroke="#ffc566" stroke-width="4.4" stroke-linecap="round"/></g><circle cx="113.4" cy="9" r="2.4" fill="#a6e9ff"/>${mitt(95.5, 16, 0)}</g>`;
    accBack = `<path d="M-16 50 H116" stroke="#a6e9ff" stroke-opacity=".3" stroke-width="1"/>` + [[-12, 0], [-3, .8], [106, 1.6]].map(([x, d]) => `<g class="xcpa-ship" style="animation-delay:${d}s"><path d="M${x - 6} 45 H${x + 6} L${x + 4} 49 H${x - 4} Z" fill="#cfc6f5"/><rect x="${x - 3.5}" y="39.5" width="7" height="5.5" rx=".6" fill="#9b83ff"/><circle cx="${x - 1.6}" cy="42" r=".8" fill="#4fd2ff"/><circle cx="${x + 1.4}" cy="42" r=".8" fill="#ffb23f"/></g>`).join("");
    accExtra = `<g class="xcpa-boat"><path d="M-10 82 H110 L99 107 Q50 113 1 107 Z" fill="#c94a5e" stroke="#8a2f3e" stroke-width="1.2"/><path d="M-7 89 H107" stroke="#fbfaff" stroke-width="2.4"/>${[16, 34, 66, 84].map(x => `<circle cx="${x}" cy="98" r="3" fill="#a6e9ff" stroke="#fbfaff" stroke-width="1"/>`).join("")}</g><path class="echo-water" d="M-28 110 q6 -4 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0" fill="none" stroke="#4fd2ff" stroke-width="1.8" stroke-linecap="round"/>`;
  } else if (acc === "chomp") {
    accIn = `<g class="echo-hand-r"><g transform="translate(97 70) rotate(6)"><path d="M-11 -12 V11 A11 4 0 0 0 11 11 V-12 Z" fill="#fbfaff" stroke="#cfc6f5"/><path d="M-11 -4 A11 4 0 0 0 11 -4 M-11 4 A11 4 0 0 0 11 4" stroke="#ffb23f" stroke-width="1.6" fill="none"/><ellipse cy="-12" rx="11" ry="4" fill="#ffd98a" stroke="#d98a12" stroke-width=".8"/><circle class="echo-led" cx="-5.5" cy="0" r="1.3" fill="#4fd2ff"/><circle class="echo-led" style="animation-delay:.5s" cx="-5.5" cy="8" r="1.3" fill="#4fd2ff"/></g>${mitt(94, 80)}</g>`;
    accExtra = `<g class="xsa-p1"><rect x="-12" y="70" width="14" height="16" rx="4" fill="#ff6b80"/></g><g class="xsa-p2"><rect x="-6.2" y="86" width="2.6" height="4.6" fill="#c94a5e"/><rect x="-14" y="90" width="18" height="5.4" rx="2.7" fill="#ff8a9a"/></g><g class="xsa-p3"><rect x="-6.2" y="95" width="2.4" height="8" fill="#cfc6f5"/><path d="M-13 106 L-5 103.5 L3 106" stroke="#cfc6f5" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="-13" cy="107.5" r="1.7" fill="#cfc6f5"/><circle cx="3" cy="107.5" r="1.7" fill="#cfc6f5"/></g>` +
      `<g class="xsa-chomp"><g class="xsa-top"><path d="M-7 0 A7 7 0 0 1 7 0 Z" transform="translate(-26 88)" fill="#ffb23f"/></g><g class="xsa-bot"><path d="M-7 0 A7 7 0 0 0 7 0 Z" transform="translate(-26 88)" fill="#ffb23f"/></g><circle cx="-27.5" cy="84" r="1.2" fill="#211a32"/></g>`;
  } else if (acc === "forrent") {
    accUnder = `<g transform="translate(50 104)"><path d="M-44 6 C-50 -6 -36 -14 -26 -8 C-22 -20 -4 -22 2 -12 C8 -22 28 -20 30 -6 C42 -10 52 2 44 10 C46 18 36 20 30 16 H-36 C-48 18 -54 10 -44 6 Z" fill="#f2eefb" fill-opacity=".9" stroke="#cfc6f5"/></g>`;
    accIn = `<g class="echo-hand-l"><path d="M9 5 V-7" stroke="#9c7440" stroke-width="2.2" stroke-linecap="round"/><rect x="-14" y="-21.5" width="46" height="14" rx="2.2" fill="#fbfaff" stroke="#ff6b80" stroke-width="1.3"/><text x="9" y="-11.6" text-anchor="middle" font-size="8" font-weight="900" fill="#c94a5e" textLength="38" lengthAdjust="spacingAndGlyphs">FOR RENT</text>${mitt(9, 5, 0)}</g>`;
    accExtra = [-2, 88].map((x, i) => `<rect class="xcb2-gpu" style="animation-delay:${(i * .5).toFixed(1)}s" x="${x}" y="108" width="14" height="6" rx="1" fill="#211a32" stroke="#4fd2ff" stroke-width=".9"/><circle cx="${x + 4}" cy="111" r="1.4" fill="#4fd2ff"/><circle cx="${x + 10}" cy="111" r="1.4" fill="#4fd2ff"/>`).join("") + [[-12, 96, 0], [110, 92, .7]].map(([x, y, d]) => `<path class="echo-led" style="animation-delay:${d}s" d="M${x + 1.5} ${y - 6} L${x - 1.5} ${y} H${x + .8} L${x - .8} ${y + 5} L${x + 2.8} ${y - 1.4} H${x + .4} Z" fill="#ffd98a"/>`).join("");
  } else if (acc === "bricks") {
    accDefs = `<linearGradient id="${k}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd98a"/><stop offset="1" stop-color="#ffb23f"/></linearGradient>`;
    accUnder = `<rect x="-14" y="30" width="24" height="44" rx="8" fill="#ffb23f" stroke="#d98a12"/><path d="M-10 40 H6 M-10 50 H6" stroke="#f8f6ff" stroke-width="3"/><circle cx="-2" cy="64" r="3.6" fill="none" stroke="#ff6b80" stroke-width="2"/>`;
    accIn = `<path d="M17 4 C17 -17 83 -17 83 4 Z" fill="url(#${k}h)"/><rect x="8" y="1.5" width="84" height="7" rx="3.5" fill="#f2a12a"/>` +
      `<g class="echo-hand-r"><path d="M95 82 L99 90" stroke="#9c7440" stroke-width="2.4" stroke-linecap="round"/><path d="M96 89 L110 92 L101 98 Z" fill="#cfd6e4" stroke="#8a93a8" stroke-width=".7"/>${mitt(95.5, 80)}</g>`;
    accExtra = `<rect x="97" y="18" width="22" height="20" rx="2.4" fill="#211a32" stroke="#9b83ff"/><polyline class="xcb3-line" points="100,22 104,21 106,26 109,25 112,32 116,34" fill="none" stroke="#ff6b80" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" pathLength="100"/>` + [[98, 104, 1], [110, 104, 2], [104, 97, 3], [98, 90, 4], [110, 90, 5]].map(([x, y, n]) => `<rect class="xcb3-b xcb3-b${n}" x="${x - 5.6}" y="${y}" width="11.2" height="6" rx="1" fill="#e06a1f" stroke="#a84a14" stroke-width=".7"/>`).join("");
  } else if (acc === "croc") {
    accIn = `<path d="M26 7 V-9 H33 V-3 H40 V-9 H47 V-3 H53 V-9 H60 V-3 H67 V-9 H74 V7 Z" fill="#b8a6ff" stroke="#7b5cfa"/><path d="M45 7 V2 A5 5 0 0 1 55 2 V7 Z" fill="#2b2142"/><path d="M50 -9 V-21" stroke="#7b5cfa" stroke-width="1.2"/><path class="xmb-flag" d="M50 -21 L60 -18 L50 -15 Z" fill="#ff6b80"/>`;
    accExtra = `<g class="xmb-croc"><path d="M88 96 Q100 88 116 92 L116 98 Q104 100 88 100 Z" fill="#2fb87a" stroke="#1f8a5a"/><g class="xmb-jaw"><path d="M88 96 Q100 84 116 86 L116 90 Q102 91 88 96 Z" fill="#3fcf8e" stroke="#1f8a5a"/><path d="M96 91 l1.2 2 l1.2 -2 M102 89.4 l1.2 2 l1.2 -2 M108 88.6 l1.2 2 l1.2 -2" stroke="#fbfaff" stroke-width=".9" fill="none"/></g><circle cx="94" cy="88" r="2.6" fill="#3fcf8e" stroke="#1f8a5a"/><circle cx="94.4" cy="87.6" r="1" fill="#211a32"/></g>` +
      `<path d="M-16 92 H116 V116 H-16 Z" fill="#4fd2ff" fill-opacity=".32"/><path class="echo-water" d="M-28 92 q6 -4 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0" fill="none" stroke="#a6e9ff" stroke-width="1.6" stroke-linecap="round"/>`;
  } else if (acc === "stacker") {
    accIn = `<rect x="34" y="-1.2" width="32" height="2.6" rx="1" fill="#4fd2ff"/>` + [0, 1, 2, 3].map(i => `<g class="xhm-l xhm-l${i}"><rect x="30" y="${(-5.6 - i * 4.8).toFixed(1)}" width="40" height="4" rx="1" fill="${i % 2 ? "#ffc566" : "#ffb23f"}" stroke="#d98a12" stroke-width=".6"/></g>`).join("") +
      `<g class="xhm-tsv" stroke="#4fd2ff" stroke-width="1.4" stroke-linecap="round"><path d="M38 0 V-24 M46 0 V-24 M54 0 V-24 M62 0 V-24"/></g>`;
  } else if (acc === "pickplace") {
    accIn = `<rect x="25" y="82" width="50" height="7" rx="1.4" fill="#1b1530" stroke="#ffc566" stroke-width="1"/>` + [30, 60].map(x => [0, 1, 2, 3].map(i => `<rect x="${x}" y="${79 - i * 3.6}" width="10" height="3" rx=".6" fill="${i % 2 ? "#ffc566" : "#ffb23f"}" stroke="#d98a12" stroke-width=".5"/>`).join("")).join("") +
      `<rect x="43" y="69" width="14" height="13" rx="1" fill="none" stroke="#4fd2ff" stroke-width=".8" stroke-dasharray="2 1.6"/><g class="xpb-ok"><circle cx="50" cy="62" r="4.6" fill="#2fb87a" stroke="#fff" stroke-width=".9"/><path d="M47.8 62 L49.4 63.6 L52.4 60.4" stroke="#fff" stroke-width="1.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>` +
      `<g class="echo-hand-r"><path d="M95 84 L87 62" stroke="#dfe5f0" stroke-width="2.2" stroke-linecap="round"/><path d="M83.4 60 H90.6 L89.4 63 H84.6 Z" fill="#8a93a8"/>${mitt(95.5, 82)}</g>` +
      `<g class="xpb-x"><g class="xpb-y"><rect x="81" y="64" width="12" height="11" rx="1" fill="#211a32" stroke="#4fd2ff" stroke-width=".9"/><rect class="echo-led" x="84" y="67" width="6" height="5" fill="#4fd2ff"/></g></g>`;
  } else if (acc === "overheat") {
    accIn = `<g class="xth-heat"><ellipse cx="50" cy="30" rx="44" ry="34" fill="#ff6b80"/></g>` + [0, .6, 1.2].map((d, i) => `<path class="xth-steam" style="animation-delay:${d}s" d="M${38 + i * 12} -2 q-3 -4 0 -8 q3 -4 0 -8" stroke="#e8f4ff" stroke-width="1.6" fill="none" stroke-linecap="round"/>`).join("") +
      `<g class="echo-hand-l"><g class="xth-fan"><path d="M9 3 L-6 -12 A21 21 0 0 1 24 -12 Z" fill="#ffd98a" stroke="#d98a12" stroke-width=".8"/><path d="M9 3 L-1 -16 M9 3 L4 -18 M9 3 L9 -18.4 M9 3 L14 -18 M9 3 L19 -16" stroke="#d98a12" stroke-width=".6"/></g>${mitt(9, 5, 0)}</g>` +
      `<g class="echo-hand-r"><rect x="95.5" y="46" width="8" height="34" rx="4" fill="#fff" stroke="#cfc6f5"/><rect class="xth-merc" x="98" y="52" width="3" height="26" rx="1.5" fill="#ff6b80"/><circle cx="99.5" cy="83" r="6" fill="#ff6b80" stroke="#fff" stroke-width="1.4"/><path d="M104 56 h2.6 M104 63 h2.6 M104 70 h2.6" stroke="#cfc6f5" stroke-width="1"/>${mitt(95.5, 84)}</g>`;
    accExtra = [[96, 22, 0], [-6, 30, .5], [102, 40, 1]].map(([x, y, d]) => `<path class="xth-drop" style="animation-delay:${d}s" d="M${x} ${y} c0 0 -2.6 3.2 -2.6 4.8 a2.6 2.6 0 0 0 5.2 0 c0 -1.6 -2.6 -4.8 -2.6 -4.8 Z" fill="#a6e9ff"/>`).join("");
  } else if (acc === "giftclock") {
    accIn = `<g class="echo-hand-r"><path d="M93 64 L91 60 M109 64 L111 60" stroke="#c94a5e" stroke-width="1.6" stroke-linecap="round"/><circle cx="91" cy="59" r="3.4" fill="#ff8a9a" stroke="#c94a5e" stroke-width=".8"/><circle cx="111" cy="59" r="3.4" fill="#ff8a9a" stroke="#c94a5e" stroke-width=".8"/><circle cx="101" cy="73" r="10.4" fill="#fbfaff" stroke="#ff6b80" stroke-width="2"/>${[0, 90, 180, 270].map(a => `<path d="M101 64.6 V66.4" stroke="#b8a6ff" stroke-width="1.2" transform="rotate(${a} 101 73)"/>`).join("")}<g class="xhgb-min"><path d="M101 73 V65.6" stroke="#211a32" stroke-width="1.3" stroke-linecap="round"/></g><g class="xhgb-hr"><path d="M101 73 H106" stroke="#211a32" stroke-width="1.8" stroke-linecap="round"/></g><circle cx="101" cy="73" r="1.3" fill="#ff6b80"/><path d="M101 62.6 C96 57 92 61 97 63 Z M101 62.6 C106 57 110 61 105 63 Z" fill="#4fd2ff" stroke="#1f86b0" stroke-width=".6"/>${mitt(96, 84)}</g>`;
    accExtra = [[-10, "#ffb23f", 0], [6, "#4fd2ff", .5], [86, "#ff6b80", .9], [110, "#b8a6ff", .3], [30, "#2fb87a", 1.2], [66, "#ffd98a", .7]].map(([x, c, d]) => `<rect class="xhgb-conf" style="animation-delay:${d}s" x="${x}" y="-18" width="3.4" height="2" rx=".5" fill="${c}"/>`).join("");
  } else if (acc === "spacewalk") {
    accDefs = `<radialGradient id="${k}g" cx="50%" cy="45%" r="55%"><stop offset=".72" stop-color="#bfe9ff" stop-opacity="0"/><stop offset=".95" stop-color="#bfe9ff" stop-opacity=".26"/><stop offset="1" stop-color="#e8f8ff" stop-opacity=".5"/></radialGradient>`;
    accIn = `<circle cx="50" cy="50" r="60" fill="url(#${k}g)" stroke="#bfe9ff" stroke-opacity=".7" stroke-width="1.6"/><path class="echo-glint" d="M12 32 A46 46 0 0 1 38 7" stroke="#fff" stroke-width="3.6" fill="none" stroke-linecap="round"/>`;
    accBack = `<g class="xhb3-sat"><rect x="-14" y="-18" width="10" height="8" rx="1" fill="#cfd6e4" stroke="#8a93a8"/><rect x="-26" y="-16" width="11" height="4" fill="#4fd2ff" stroke="#1f86b0" stroke-width=".5"/><rect x="-3" y="-16" width="11" height="4" fill="#4fd2ff" stroke="#1f86b0" stroke-width=".5"/></g><path class="xhb3-teth" d="M-9 -10 C-20 20 -4 40 4 56" stroke="#cfd6e4" stroke-width="1.2" fill="none" stroke-dasharray="3 2"/>` +
      `<g class="xhb3-planet"><circle cx="112" cy="98" r="7" fill="#ffb23f"/><ellipse cx="112" cy="98" rx="12" ry="3" fill="none" stroke="#ffd98a" stroke-width="1.4" transform="rotate(-18 112 98)"/></g>` + spark(-10, 80, .5, "#fff", 0) + spark(110, 20, .45, "#fff", .4) + spark(96, -14, .4, "#ffd98a", .8);
  } else if (acc === "marker") {
    accIn = `<g class="echo-hand-r"><path d="M89 20 L106 -11" stroke="#9aa6b2" stroke-width="10" stroke-linecap="round"/><path d="M89 20 L106 -11" stroke="#f6f8fa" stroke-width="8" stroke-linecap="round"/><path d="M95.5 8 L100.5 -1" stroke="#1d8a5c" stroke-width="8.2"/><path d="M87.6 22.5 L91 16.4" stroke="#1d8a5c" stroke-width="9" stroke-linecap="round"/><path d="M105 -12 L110.5 -20 L109.6 -9.6 Z" fill="#1d8a5c" stroke="#1d8a5c" stroke-width="2.4" stroke-linejoin="round"/>${mitt(92, 12, 28)}</g>`;
    accExtra = `<path class="xdr-line" d="M113 -21 q4 -7 8 -1 t8 -2" stroke="#1d8a5c" stroke-width="2.4" fill="none" stroke-linecap="round" pathLength="10"/>`;
  } else if (acc === "qubit") {
    const ghost = (c, col) => `<g class="${c}"><path d="${ECHO_SHELL}" fill="${col}" fill-opacity=".38" stroke="${col}" stroke-width="1.3"/><ellipse cx="29.5" cy="98" rx="20.5" ry="12.5" fill="${col}" fill-opacity=".32"/><ellipse cx="70.5" cy="98" rx="20.5" ry="12.5" fill="${col}" fill-opacity=".32"/><path d="M12.5 34 C12 14 24 3.2 50 3.2 C76 3.2 88 14 87.5 34 L87.5 80 C84 94 64 102.5 50 102.5 C36 102.5 16 94 12.5 80 Z" fill="${col}" fill-opacity=".3"/></g>`;
    accBack = ghost("echo-ghost-l", "#4fd2ff") + ghost("echo-ghost-r", "#ffd98a") + `<circle class="echo-collapse" cx="50" cy="52" r="46" fill="none" stroke="#a6e9ff" stroke-width="1.8"/>`;
    accIn = `<g class="echo-hand-r"><g transform="translate(99 69)"><circle r="11.5" fill="#bfe9ff" fill-opacity=".22" stroke="#a6e9ff" stroke-width="1.2"/><ellipse rx="11.5" ry="3.8" fill="none" stroke="#a6e9ff" stroke-width=".9" stroke-dasharray="2 2"/><path d="M0 -11.5 V11.5" stroke="#a6e9ff" stroke-width=".7" opacity=".6"/><g class="echo-spin" style="animation-duration:2.6s"><circle r="11.5" fill="none"/><path d="M0 0 L6.6 -7.6" stroke="#ffd98a" stroke-width="2" stroke-linecap="round"/><circle cx="6.6" cy="-7.6" r="2.2" fill="#ffd98a"/></g><circle r="1.5" fill="#fff"/></g>${mitt(95.5, 82)}</g>` +
      `<ellipse cx="50" cy="-5" rx="42" ry="6" fill="none" stroke="#a6e9ff" stroke-opacity=".35" stroke-width=".8" stroke-dasharray="3 3"/>` +
      [["#4fd2ff", 0], ["#ffd98a", 1]].map(([c, h]) => `<g class="echo-orb-x" style="animation-delay:${-1.1 * h}s"><g class="echo-orb-y" style="animation-delay:${(-.55 - 1.1 * h).toFixed(2)}s"><circle cx="50" cy="-5" r="5.2" fill="${c}" opacity=".25"/><circle cx="50" cy="-5" r="2.8" fill="${c}"/></g></g>`).join("");
  } else if (acc === "chain") {
    const cube = (x, y, c) => `<g transform="translate(${x} ${y})"><path d="M-9 -4 L0 -9 L9 -4 L0 1 Z" fill="${c}"/><path d="M-9 -4 V7 L0 12 V1 Z" fill="${c}" opacity=".72"/><path d="M9 -4 V7 L0 12 V1 Z" fill="${c}" opacity=".5"/><path d="M-9 -4 L0 1 L9 -4 M0 1 V12" stroke="#fff" stroke-opacity=".5" stroke-width=".6" fill="none"/></g>`;
    accIn = `<g class="echo-hand-r"><g class="echo-mint-held">${cube(99, 70, "#ffb23f")}</g><text class="echo-mint-hash" x="99" y="57" text-anchor="middle" font-size="11" font-weight="900" fill="#ffd98a">#</text>${mitt(95.5, 82)}</g>`;
    accExtra = cube(-6, 97, "#4fd2ff") + cube(-6, 86, "#a08bff") + `<g class="echo-mint-drop">${cube(-6, 75, "#ffb23f")}</g>` +
      `<g class="echo-mint-link"><rect x="5" y="76" width="7" height="4.4" rx="2.2" fill="none" stroke="#cfc6f5" stroke-width="1.4" transform="rotate(-35 8.5 78.2)"/><rect x="9" y="72.6" width="7" height="4.4" rx="2.2" fill="none" stroke="#ffd98a" stroke-width="1.4" transform="rotate(-35 12.5 74.8)"/></g>`;
  } else if (acc === "goggles") {
    accIn = `<path d="M7 20 C9 -1 91 -1 93 20" stroke="#2b2142" stroke-width="3" fill="none"/>` +
      [11.6, 88.4].map(x => `<circle cx="${x}" cy="18.5" r="7.4" fill="#a6e9ff" fill-opacity=".3" stroke="#ffb23f" stroke-width="2.6"/><circle cx="${x}" cy="18.5" r="7.4" fill="none" stroke="#d98a12" stroke-width=".7"/><path d="M${(x - 4.4).toFixed(1)} 15.6 A5.2 5.2 0 0 1 ${(x - .6).toFixed(1)} 13.3" stroke="#fff" stroke-width="1.3" fill="none" opacity=".85"/>`).join("") +
      `<g class="echo-loupe"><path d="M95.5 12 L92.6 14.9" stroke="#ffb23f" stroke-width="2.4" stroke-linecap="round"/><circle cx="88.4" cy="18.5" r="6.2" fill="#bfe9ff" fill-opacity=".55" stroke="#d98a12" stroke-width="2.2"/><circle cx="86.5" cy="16.6" r="1.5" fill="#fff"/><circle cx="95.5" cy="12" r="2" fill="#d98a12"/></g>` +
      `<g class="echo-hand-r"><path d="M93 82 L104.2 62.4 M93 82 L107.6 64.4" stroke="#dfe5f0" stroke-width="1.9" stroke-linecap="round"/><g transform="translate(108.2 59.6) rotate(-30)"><rect x="-5.2" y="-5.2" width="10.4" height="10.4" rx="1.2" fill="#211a32" stroke="#4fd2ff" stroke-width="1.1"/><rect class="echo-die-led" x="-2.5" y="-2.5" width="5" height="5" fill="#4fd2ff"/></g><g class="echo-ok"><circle cx="108" cy="45" r="5" fill="#2fb87a" stroke="#fff" stroke-width="1"/><path d="M105.6 45 L107.4 46.8 L110.6 43.4" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>${mitt(95.5, 82)}</g>`;
  } else if (acc === "tokens") {
    const coin = y => `<ellipse cx="97" cy="${y + 1.3}" rx="8.2" ry="3.1" fill="#c47a0e"/><ellipse cx="97" cy="${y}" rx="8.2" ry="3.1" fill="#ffb23f" stroke="#d98a12" stroke-width=".6"/>`;
    accIn = `<g class="echo-hand-l"><path d="M9 6 V-9" stroke="#9c7440" stroke-width="2.2" stroke-linecap="round"/><rect x="-12" y="-22" width="42" height="13.5" rx="2.2" fill="#fbfaff" stroke="#ffb23f" stroke-width="1.3"/><text x="4.4" y="-12.4" text-anchor="middle" font-size="7.4" font-weight="900" fill="#211a32" textLength="25" lengthAdjust="spacingAndGlyphs">TOKENS</text><rect x="19" y="-20" width="9" height="9.5" rx="1.6" fill="#ffb23f"/><text x="23.5" y="-13.4" text-anchor="middle" font-size="4.8" font-weight="900" fill="#211a32" textLength="7.2" lengthAdjust="spacingAndGlyphs">$/M</text>${mitt(9, 5, 0)}</g>` +
      `<g class="echo-hand-r">${coin(78)}${coin(74)}${coin(70)}<g class="echo-toss"><g class="echo-coin"><circle cx="97" cy="66" r="7.4" fill="#ffb23f" stroke="#d98a12" stroke-width="1.1"/><circle cx="97" cy="66" r="4.6" fill="none" stroke="#ffd98a" stroke-width="1.2"/></g></g><g class="echo-ching">${[[87, 58, .5], [108, 60, .42], [100, 50, .36]].map(([x, y, s]) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -5 C.7 -.7 .7 -.7 5 0 C.7 .7 .7 .7 0 5 C-.7 .7 -.7 .7 -5 0 C-.7 -.7 -.7 -.7 0 -5 Z" fill="#ffd98a"/>`).join("")}</g>${mitt(96, 84)}</g>`;
  } else if (acc === "hivis") {
    const panel = s => `<path d="M${50 + s * 35} 50 C${50 + s * 30} 47 ${50 + s * 22} 46 ${50 + s * 16} 47 L${50 + s * 18} 93 C${50 + s * 24} 93 ${50 + s * 30} 90 ${50 + s * 34} 86 Z" fill="#ff8a3d" stroke="#e06a1f" stroke-width=".9"/><path d="M${50 + s * 34.6} 64 L${50 + s * 16.7} 64 L${50 + s * 16.9} 68.5 L${50 + s * 34.5} 68.5 Z M${50 + s * 34.3} 76 L${50 + s * 17.2} 76 L${50 + s * 17.4} 80.5 L${50 + s * 34.2} 80.5 Z" fill="#fff3a8"/>`;
    accIn = panel(-1) + panel(1) +
      `<path d="M3 24 C2 -8 98 -8 97 24" stroke="#1f86b0" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M3 24 C2 -8 98 -8 97 24" stroke="#4fd2ff" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M16 3 C32 -6 68 -6 84 3" stroke="#fff" stroke-opacity=".6" stroke-width="1" fill="none" stroke-linecap="round"/>` +
      `<rect x="-3" y="15.5" width="11" height="17" rx="5" fill="#4fd2ff" stroke="#1f86b0" stroke-width="1.3"/><rect x="92" y="15.5" width="11" height="17" rx="5" fill="#4fd2ff" stroke="#1f86b0" stroke-width="1.3"/><path d="M-.5 19 V28 M100.5 19 V28" stroke="#fff" stroke-opacity=".6" stroke-width="1.2" stroke-linecap="round"/>` +
      `<path d="M3 31 C2 46 12 51 22 50" stroke="#1f86b0" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M3 31 C2 46 12 51 22 50" stroke="#4fd2ff" stroke-width="1.8" fill="none" stroke-linecap="round"/><ellipse class="echo-mic" cx="24.5" cy="50" rx="3.8" ry="3.2" fill="#ffd23f" stroke="#d98a12" stroke-width=".8"/>` +
      `<g class="echo-hand-r"><g transform="rotate(8 99 68)"><rect x="88" y="54" width="22" height="28" rx="2" fill="#c79a5b" stroke="#9c7440"/><rect x="90.5" y="58" width="17" height="21.5" rx="1" fill="#fbfaff"/><rect x="94" y="52" width="10" height="5" rx="1.5" fill="#cfd6e4" stroke="#8a93a8" stroke-width=".7"/><text x="99" y="63.6" text-anchor="middle" font-size="4.6" font-weight="900" fill="#211a32" textLength="13" lengthAdjust="spacingAndGlyphs">TOKENS</text>${[0, 1, 2].map(i => `<path class="echo-chk echo-chk${i + 1}" d="M92.4 ${(67.4 + i * 4.2).toFixed(1)} l1.6 1.6 l3 -3" stroke="#2fb87a" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M98.6 ${(68.3 + i * 4.2).toFixed(1)} H105.4" stroke="#cfc6f5" stroke-width="1.1"/>`).join("")}</g>${mitt(95, 83)}</g>`;
    accExtra = `<g class="echo-radio">${[0, 1, 2].map(i => `<path style="animation-delay:${(i * .09).toFixed(2)}s" d="M${-6 - i * 4} ${16 - i * 2} Q${-10 - i * 5} 24 ${-6 - i * 4} ${32 + i * 2}" stroke="#4fd2ff" stroke-width="1.6" fill="none" stroke-linecap="round"/>`).join("")}</g>`;
  } else if (acc === "cubes") {
    const CUBES = [["T", "2018", "#3ee69a", "#c4f8dd"], ["A", "2020", "#74b4ff", "#d6e8ff"], ["H", "2022", "#4fe6d8", "#c8f8f3"], ["B", "2024", "#a48dff", "#e1daff"], ["R", "2026", "#ff9a7e", "#ffd9cd"]];
    const LB = `font-family="Big Shoulders Text, Arial Narrow, sans-serif"`, LD = `font-family="Big Shoulders Display, Arial Narrow, sans-serif"`;
    const FRONT = "M-7.5 -7.5 H7.5 V7.5 H-7.5 Z", TOP = "M-7.5 -7.5 L-3.5 -11.5 H11.5 L7.5 -7.5 Z", SIDE = "M7.5 -7.5 L11.5 -11.5 V3.5 L7.5 7.5 Z";
    const EDGES = "M-7.5 -7.5 H7.5 V7.5 H-7.5 Z M-7.5 -7.5 L-3.5 -11.5 H11.5 V3.5 L7.5 7.5 M7.5 -7.5 L11.5 -11.5";
    const cube = (L, yr, c) => `<path d="M-3.5 -11.5 V3.5 H11.5 M-3.5 3.5 L-7.5 7.5" fill="none" stroke="${c}" stroke-opacity=".35" stroke-width=".6" stroke-dasharray="1.2 1"/>` +
      `<path d="${SIDE}" fill="${c}" fill-opacity=".08"/><path d="${TOP}" fill="${c}" fill-opacity=".16"/><path d="${FRONT}" fill="${c}" fill-opacity=".08"/>` +
      `<path d="${EDGES}" fill="none" stroke="${c}" stroke-opacity=".35" stroke-width="2.6" stroke-linejoin="round"/><path d="${EDGES}" fill="none" stroke="${c}" stroke-width="1" stroke-linejoin="round"/>` +
      "";
    const label = (L, yr, c, core) => `<text y="2.8" text-anchor="middle" ${LD} font-size="10.5" font-weight="900" fill="${core}" stroke="${c}" stroke-opacity=".55" stroke-width="2" paint-order="stroke">${L}</text><text y="6.5" text-anchor="middle" ${LB} font-size="3.2" font-weight="800" fill="${core}" stroke="${c}" stroke-opacity=".4" stroke-width=".8" paint-order="stroke">${yr}</text>`;
    accDefs = `<radialGradient id="${k}mg"><stop offset="0" stop-color="#bff7f1" stop-opacity=".95"/><stop offset=".45" stop-color="#3fd6c8" stop-opacity=".45"/><stop offset="1" stop-color="#3fd6c8" stop-opacity="0"/></radialGradient>` +
      CUBES.map(([, , c], i) => `<radialGradient id="${k}g${i}"><stop offset="0" stop-color="${c}" stop-opacity=".55"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join("");
    accIn = `<g class="echo-hand-r"><circle class="xcj-tip" cx="95" cy="84" r="9" fill="url(#${k}mg)"/></g><g class="echo-hand-l"><circle class="xcj-tip xcj-tip-l" cx="5" cy="84" r="9" fill="url(#${k}mg)"/></g>`;
    accExtra = `<g class="xcj-ring"><ellipse cx="101" cy="74" rx="9" ry="9" fill="none" stroke="#3fd6c8" stroke-width="1"/></g>` +
      CUBES.map(([L, yr, c, core], i) => `<g class="xcj-c xcj-c${i}"><g transform="scale(.86)"><circle class="xcj-aura" cx="2" cy="-2" r="15" fill="url(#${k}g${i})"/><g class="xcj-neon" style="--c:${c}">${cube(L, yr, c)}</g>${label(L, yr, c, core)}</g></g>` +
        [0, 1].map(j => `<g class="xcj-t xcj-t${i}-${j}"><circle r="${1.3 - j * .4}" fill="${c}"/></g>`).join("")).join("") +
      `<g class="xcj-catch">${spark(-4, 70, .5, "#bff7f1", 0)}${spark(4, 64, .36, "#fff", .2)}${spark(-10, 78, .3, "#a48dff", .4)}</g>`;
  } else if (acc === "claw") {
    hideFinR = true;
    accIn = `<g class="echo-ant-l"><path d="M38 3 C34 -8 26 -14 18 -16" stroke="#ff6b80" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="18" cy="-16" r="2.4" fill="#ff6b80"/></g><g class="echo-ant-r"><path d="M62 3 C66 -8 74 -14 82 -16" stroke="#ff6b80" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="82" cy="-16" r="2.4" fill="#ff6b80"/></g>` +
      `<g class="echo-claw-arm"><path d="M90 50 C99 52 106 49 107 41 L107.5 29" stroke="#c94a5e" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M90 50 C99 52 106 49 107 41 L107.5 29" stroke="#ff6b80" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M98.6 46.4 l-1.4 6.2 M103 39.4 l6.4 -.4" stroke="#c94a5e" stroke-width="1.3" stroke-linecap="round"/><g transform="translate(104.5 15) rotate(10)"><path class="echo-pincer" d="M-2.4 0 C-8.6 -5 -9 -15 -3.6 -23.5 C-2 -16 -.6 -8.4 1.8 -1.4 Z" fill="#ff8a9a" stroke="#c94a5e" stroke-width=".9" stroke-linejoin="round"/><path d="M-6 13 C-11 9 -10 1 -3.5 -1 C1 -2.4 5 -8 6.4 -24.6 C11.4 -17 13 -6 10.6 3 C9 10.4 1.6 16.6 -6 13 Z" fill="#ff6b80" stroke="#c94a5e" stroke-width=".9" stroke-linejoin="round"/><path d="M4.6 -6 l-2.2 -.4 M5.6 -12 l-2.2 -.2 M6 -18 l-2 0" stroke="#c94a5e" stroke-width="1" stroke-linecap="round"/><ellipse cx="2" cy="5" rx="3.4" ry="2" fill="#fff" opacity=".45" transform="rotate(-40 2 5)"/><g class="echo-snapfx" stroke="#ffd98a" stroke-width="1.5" stroke-linecap="round"><path d="M1 -28 V-33 M-4.6 -27 L-7.4 -31 M6.6 -27 L9.4 -31"/></g></g></g>`;
    accExtra = `<g transform="translate(-9 32)"><rect x="-8.5" y="-6.5" width="17" height="13" rx="4.5" fill="#4fd2ff"/><path d="M-4 6.4 L-6.4 10.6 L.4 6.4" fill="#4fd2ff"/>${[-4, 0, 4].map((x, i) => `<circle class="echo-type" style="animation-delay:${(i * .15).toFixed(2)}s" cx="${x}" cy="0" r="1.25" fill="#211a32"/>`).join("")}</g>`;
  } else if (acc === "baton") {
    accIn = `<g class="echo-hand-r"><g transform="translate(97 80) rotate(28)"><rect x="-4.2" y="-17" width="8.4" height="34" rx="4.2" fill="#ffb23f" stroke="#d98a12" stroke-width=".8"/><path d="M-4.2 -9 H4.2 M-4.2 9 H4.2" stroke="#fff" stroke-opacity=".8" stroke-width="1.6"/></g><g class="echo-passfx" stroke="#ffd98a" stroke-width="1.6" stroke-linecap="round"><path d="M108 58 l4 -4 M110.6 63.4 h5.6 M104.4 55.2 v-5.4"/></g>${mitt(95.5, 82)}</g>`;
    accExtra = `<g transform="translate(-6 4)"><rect x="-2" y="-14" width="4" height="4" rx="1" fill="#cfc6f5"/><circle r="9" fill="#fbfaff" stroke="#9b83ff" stroke-width="1.4"/><g class="echo-spin" style="animation-duration:2s"><circle r="6.5" fill="none"/><path d="M0 0 V-6.5" stroke="#ff6b80" stroke-width="1.4" stroke-linecap="round"/></g><circle r="1.3" fill="#211a32"/></g>` +
      [[-24, 46, 17, "#4fd2ff", 0], [-20, 62, 13, "#ff6b80", .1], [-17, 78, 10, "#fbfaff", .2]].map(([x, y, w, c, d]) => `<rect class="echo-speed" style="animation-delay:${d}s" x="${x}" y="${y}" width="${w}" height="2.6" rx="1.3" fill="${c}"/>`).join("") +
      [[6, 104, 0], [16, 107, .25]].map(([x, y, d]) => `<circle class="echo-dust" style="animation-delay:${d}s" cx="${x}" cy="${y}" r="4" fill="#cfc6f5"/>`).join("");
  } else if (acc === "bitflip") {
    const cells = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<rect x="${-3 + i * 11}" y="104.5" width="8.6" height="8.6" rx="1.2" fill="#30234d"/><text x="${1.3 + i * 11}" y="111.2" text-anchor="middle" font-family="Big Shoulders Text, Arial Narrow, sans-serif" font-size="6.6" font-weight="800" fill="#8de8df" fill-opacity=".75">0</text>`).join("");
    accBack = `<path d="M-12 99 H112 L108.5 103 H-8.5 Z" fill="#3a2d63"/><rect x="-8.5" y="103" width="117" height="11.5" rx="2" fill="#1b1530" stroke="#4a3f86"/>${cells}` +
      [-4, 5, 14, 23, 32, 41, 50, 59, 68, 77, 86, 95, 104].map(x => `<rect x="${x}" y="114.5" width="3" height="2.2" fill="#9fb3c4"/>`).join("") +
      `<ellipse cx="50" cy="100.5" rx="30" ry="2.2" fill="#000" opacity=".35"/>`;
    accIn = `<g transform="translate(50 -9) scale(1 .34)"><g class="xbf-orbit">${[0, 120, 240].map(a => `<path transform="rotate(${a}) translate(30 0)" d="M0 -6 L1.6 -1.6 L6 0 L1.6 1.6 L0 6 L-1.6 1.6 L-6 0 L-1.6 -1.6 Z" fill="#ffd98a"/>`).join("")}</g></g>`;
    accExtra = `<g class="xbf-one"><rect x="74" y="104.5" width="8.6" height="8.6" rx="1.2" fill="#5a1e2e" stroke="#ff6b80" stroke-width=".9"/><text x="78.3" y="111.2" text-anchor="middle" font-family="Big Shoulders Text, Arial Narrow, sans-serif" font-size="6.6" font-weight="900" fill="#ff8a9a">1</text></g>` +
      `<g class="xbf-zap" stroke="#ff8a9a" stroke-width="1.5" stroke-linecap="round"><path d="M78 101 V95 M84 102 L88 97 M72 102 L68 97 M86 108 H92"/></g>` +
      `<g class="xbf-aid"><g transform="rotate(-24 78.3 108.8)"><rect x="70.3" y="105.6" width="16" height="6.4" rx="3.2" fill="#ffd9b8" stroke="#d9a072" stroke-width=".6"/><rect x="75.6" y="105.6" width="5.4" height="6.4" fill="#f2c096"/></g></g>` +
      `<rect class="xbf-glow" x="73" y="103.5" width="10.6" height="10.6" rx="2" fill="#ff6b80"/>` +
      `<g class="xbf-ham"><path d="M-13 70 L-5 96" stroke="#9c7440" stroke-width="2.6" stroke-linecap="round"/><g transform="rotate(-20 -5 96)"><rect x="-13" y="92" width="16" height="8" rx="2" fill="#9fb3c4" stroke="#62798d"/><rect x="-6" y="92" width="2.4" height="8" fill="#62798d"/></g></g>` +
      `<g class="xbf-bang" stroke="#d4e3f0" stroke-width="1.3" stroke-linecap="round"><path d="M-12 104 l-3 3 M-2 104 l2 4 M-7 106 v4"/></g>`;
  } else if (acc === "payday") {
    const plane = `<path d="M0 6 L28 0 L9 9 Z" fill="#fbfaff" stroke="#cfc6f5" stroke-width=".7" stroke-linejoin="round"/><path d="M9 9 L28 0 L11 14 Z" fill="#e2dbf6" stroke="#cfc6f5" stroke-width=".7" stroke-linejoin="round"/><path d="M3 6.2 L20 2.6" stroke="#2fb87a" stroke-width="1.6"/>`;
    accIn = `<g class="xpd-held"><g transform="translate(36 -16) rotate(-8)">${plane}</g></g>` +
      `<g class="xpd-check"><g transform="rotate(-6 50 70)"><rect x="25" y="57" width="50" height="27" rx="2.4" fill="#fbfaff" stroke="#cfc6f5"/><rect x="25" y="57" width="50" height="6" rx="2" fill="#2fb87a"/><text x="29" y="62.2" font-family="Big Shoulders Text, Arial Narrow, sans-serif" font-size="4.8" font-weight="900" fill="#fff" letter-spacing=".6">PAYCHECK</text>` +
      `<text x="29" y="75" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-size="11" font-weight="900" fill="#211a32">$</text><path d="M37 72.5 H70 M37 77.5 H58" stroke="#b8a6ff" stroke-width="1.4" stroke-linecap="round"/><path d="M58 80.5 q3 -4 6 0 t6 0" stroke="#4f7fd6" stroke-width="1" fill="none"/></g></g>`;
    accExtra = `<g class="xpd-fly"><g class="xpd-path">${plane}</g></g>` +
      `<path class="xpd-trail" d="M-14 36 Q14 2 40 -10" stroke="#d4e3f0" stroke-opacity=".45" stroke-width="1.2" stroke-dasharray="2 3" fill="none"/>` +
      [[30, 54, 0], [68, 50, .12], [50, 44, .24]].map(([x, y, d]) => `<g class="xpd-coin" style="animation-delay:${d}s"><circle cx="${x}" cy="${y}" r="4.2" fill="#ffc566" stroke="#d98a12" stroke-width=".8"/><path d="M${x} ${y - 2.2} V${y + 2.2}" stroke="#d98a12" stroke-width=".9"/></g>`).join("") +
      spark(10, 30, .55, "#8de8df", 0) + spark(92, 24, .5, "#fff", .4);
  } else if (acc === "pounce") {
    accExtra = `<g class="xlc-dot"><circle r="10" fill="#ff6b6b" opacity=".14"/><circle r="5.6" fill="#ff6b6b" opacity=".4"/><circle r="2.8" fill="#ffe1e1"/></g>` +
      `<text class="xlc-q" x="84" y="2" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-size="17" font-weight="900" fill="#d4e3f0">?</text>` +
      `<g class="xlc-fx" stroke="#d4e3f0" stroke-opacity=".7" stroke-width="1.4" stroke-linecap="round"><path d="M-6 66 h10 M-10 78 h12 M-4 90 h8"/></g>`;
  } else if (acc === "keynote") {
    const X = (x, s) => +(s < 0 ? x : 100 - x).toFixed(2);
    const half = s => `<path d="M${X(39.5, s)} 48.6 C${X(31, s)} 49.4 ${X(20, s)} 48 ${X(12, s)} 44.6 C${X(9, s)} 43.4 ${X(7, s)} 42.4 ${X(5.1, s)} 41.6 L${X(5.5, s)} 84.4 C${X(5.7, s)} 92.8 ${X(19, s)} 96.6 ${X(36.6, s)} 97.4 Z" fill="url(#${k}${s < 0 ? "jl" : "jr"})" stroke="#55505f" stroke-width=".8" stroke-linejoin="round"/>` +
      `<path d="M${X(9.8, s)} 50 C${X(8.2, s)} 60 ${X(8.2, s)} 72 ${X(9.4, s)} 84" stroke="#fff" stroke-opacity=".14" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M${X(14, s)} 46.8 C${X(20, s)} 49.6 ${X(28, s)} 50.8 ${X(34, s)} 51" stroke="#fff" stroke-opacity=".22" stroke-width="1.4" fill="none" stroke-linecap="round"/><path d="M${X(15.6, s)} 50 C${X(14.6, s)} 62 ${X(14.6, s)} 76 ${X(16, s)} 93" stroke="#0a090d" stroke-opacity=".6" stroke-width=".7" fill="none"/>` +
      `<path d="M${X(39.6, s)} 48.5 L${X(24.6, s)} 47.6 L${X(28.4, s)} 52.4 L${X(26.4, s)} 53.6 L${X(37.9, s)} 66 Z" fill="#302d38" stroke="#0a090d" stroke-width=".7" stroke-linejoin="round"/><path d="M${X(26.8, s)} 54 L${X(37, s)} 64.8 M${X(25.6, s)} 48.4 L${X(38.4, s)} 49.2" stroke="#fff" stroke-opacity=".2" stroke-width=".8"/><circle cx="${X(29.6, s)}" cy="55.8" r=".85" fill="#cfd5de"/>`;
    const sleeve = s => `<path d="M${X(3.4, s)} 46 C${X(1.6, s)} 56 ${X(1.4, s)} 66 ${X(2.6, s)} 74" stroke="#fff" stroke-opacity=".24" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
    const zip = d => `<path d="${d}" stroke="#c3cad5" stroke-width="1.1" stroke-dasharray=".8 .7" fill="none"/>`;
    const om = (x, y, r) => `<g transform="rotate(${r} ${x} ${y})"><rect x="${x - 6}" y="${y - 7}" width="12" height="15" rx="5.6" fill="#76b900" stroke="#3d6200" stroke-width=".8"/><path d="M${x - 5.6} ${y - 1} h11.2 M${x - 5.6} ${y + 3.4} h11.2 M${x - 2} ${y - 6} v13 M${x + 2} ${y - 6} v13" stroke="#4f7f00" stroke-width=".55" stroke-dasharray="1 .9"/><rect x="${x - 6.6}" y="${y - 9.4}" width="13.2" height="4" rx="1.8" fill="#eef7dc" stroke="#3d6200" stroke-width=".6"/></g>`;
    const stops = `<stop offset="0" stop-color="#100f14"/><stop offset=".2" stop-color="#232129"/><stop offset=".45" stop-color="#3b3845"/><stop offset=".7" stop-color="#25232c"/><stop offset="1" stop-color="#1b1a21"/>`;
    accDefs = `<radialGradient id="${k}fl"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>` +
      `<linearGradient id="${k}jl" x1="0" y1="0" x2="1" y2="0">${stops}</linearGradient><linearGradient id="${k}jr" x1="1" y1="0" x2="0" y2="0">${stops}</linearGradient>`;
    accIn = half(-1) + half(1) + zip("M39.1 67 L36.9 96") + `<rect x="37.7" y="65.6" width="2.4" height="4.4" rx=".8" fill="#e3e8ee"/>` + zip("M62 57.6 L73.6 55") +
      [0, 1, 2].map(i => `<path class="xkn-st" style="transform-origin:${34 + i * 16}px 64px;animation-delay:${(-i * .83).toFixed(2)}s" d="M${34 + i * 16} 64 c-3 -4 3 -7 0 -11 c-3 -4 3 -7 0 -11" stroke="#a9b6c8" stroke-width="2" fill="none" stroke-linecap="round"/>`).join("") +
      `<path d="M3 77.6 H97 L99.6 83 H.4 Z" fill="#cfd6df" stroke="#7f8b99" stroke-width=".8" stroke-linejoin="round"/><rect x=".4" y="83" width="99.2" height="2.6" rx="1" fill="#9aa6b4"/>` +
      `<path d="M19 75.6 H81 L83 80.6 H17 Z" fill="#2a6b33" stroke="#0d2e14" stroke-width=".7" stroke-linejoin="round"/>` +
      [22, 36, 50, 64].map(x => `<rect x="${x}" y="66" width="12" height="11.4" rx="1" fill="#c3cad5" stroke="#6f7b8a" stroke-width=".7"/><rect x="${x}" y="66" width="12" height="2.2" rx="1" fill="#eef2f6"/><path d="M${x + 2.4} 68.6 V76.6 M${x + 4.8} 68.6 V76.6 M${x + 7.2} 68.6 V76.6 M${x + 9.6} 68.6 V76.6" stroke="#8a95a4" stroke-width=".6"/>`).join("") +
      `<circle class="xkn-led" cx="79.4" cy="78.6" r=".95" fill="#9be22d"/>` +
      `<g class="echo-hand-l">${sleeve(-1)}${om(5, 80, 8)}</g><g class="echo-hand-r">${sleeve(1)}${om(95, 80, -8)}</g>`;
    const star = (x, y, s, c) => `<path class="${c}" style="transform-origin:${x}px ${y}px" d="M${x} ${y - 5 * s} C${x + .7 * s} ${y - .7 * s} ${x + .7 * s} ${y - .7 * s} ${x + 5 * s} ${y} C${x + .7 * s} ${y + .7 * s} ${x + .7 * s} ${y + .7 * s} ${x} ${y + 5 * s} C${x - .7 * s} ${y + .7 * s} ${x - .7 * s} ${y + .7 * s} ${x - 5 * s} ${y} C${x - .7 * s} ${y - .7 * s} ${x - .7 * s} ${y - .7 * s} ${x} ${y - 5 * s} Z" fill="#fff"/>`;
    accExtra = `<circle class="xkn-f xkn-f1" style="transform-origin:-6px 6px" cx="-6" cy="6" r="9.8" fill="url(#${k}fl)"/>${star(-6, 6, 1.5, "xkn-f xkn-f1")}` +
      `<circle class="xkn-f xkn-f2" style="transform-origin:107px -6px" cx="107" cy="-6" r="8.4" fill="url(#${k}fl)"/>${star(107, -6, 1.3, "xkn-f xkn-f2")}` +
      `<circle class="xkn-f xkn-f3" style="transform-origin:108px 40px" cx="108" cy="40" r="7" fill="url(#${k}fl)"/>${star(108, 40, 1.1, "xkn-f xkn-f3")}` +
      star(18, 62, .7, "xkn-tw xkn-tw1") + star(84, 64, .6, "xkn-tw xkn-tw2");
  } else if (acc === "wheel") {
    const R = 61, cx = 50, cy = 51;
    const rungs = Array.from({ length: 24 }, (_, i) => { const a = i / 24 * Math.PI * 2; return `M${(cx + Math.cos(a) * (R - 5)).toFixed(1)} ${(cy + Math.sin(a) * (R - 5)).toFixed(1)} L${(cx + Math.cos(a) * R).toFixed(1)} ${(cy + Math.sin(a) * R).toFixed(1)}`; }).join(" ");
    const spokes = [0, 60, 120, 180, 240, 300].map(d => { const a = d * Math.PI / 180; return `M${cx} ${cy} L${(cx + Math.cos(a) * (R - 5)).toFixed(1)} ${(cy + Math.sin(a) * (R - 5)).toFixed(1)}`; }).join(" ");
    const coins = [30, 120, 210, 300].map(d => { const a = d * Math.PI / 180; const x = cx + Math.cos(a) * (R + .5), y = cy + Math.sin(a) * (R + .5); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.4" fill="#ffc566" stroke="#d98a12" stroke-width=".8"/><text x="${x.toFixed(1)}" y="${(y + 1.9).toFixed(1)}" text-anchor="middle" font-size="5.4" font-weight="900" fill="#9a5a08">$</text>`; }).join("");
    accBack = `<path d="M${cx} ${cy} L22 115 M${cx} ${cy} L78 115" stroke="#14283f" stroke-width="4" stroke-linecap="round"/><rect x="12" y="113.4" width="76" height="3" rx="1.5" fill="#14283f"/>` +
      `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#0c1a2b" fill-opacity=".55" stroke="#2d5276" stroke-width="2.6"/><circle cx="${cx}" cy="${cy}" r="${R - 5}" fill="none" stroke="#22405c" stroke-width="1.6"/>` +
      `<g class="xlr-spin"><path d="${rungs}" stroke="#3b6a92" stroke-width="1.4"/><path d="${spokes}" stroke="#1b3550" stroke-width="2"/>${coins}</g><circle cx="${cx}" cy="${cy}" r="4" fill="#3b6a92"/>`;
    accExtra = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#6aa8ff" stroke-opacity=".28" stroke-width="1.4"/>` +
      `<g class="xlr-exit"><rect x="88" y="-21" width="28" height="12" rx="1.6" fill="#1d8a5c" stroke="#3fd6c8" stroke-width=".9"/><text x="98" y="-12.6" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-size="7.4" font-weight="900" fill="#fff">EXIT</text><path d="M107 -15 h5.4 m-2.2 -2.4 l2.4 2.4 l-2.4 2.4" stroke="#fff" stroke-width="1.1" fill="none"/></g>` +
      `<text class="xlr-look" x="72" y="-6" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-size="10" font-weight="900" fill="#d4e3f0">…</text>`;
  } else if (acc === "mocap") {
    const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#eafcff" stroke="#3fd6c8" stroke-width="1.1"/>`;
    accIn = `<path d="M50 3 L50 40 M50 40 L13 38 M50 40 L87 38 M50 40 L50 64 M50 64 L30 98 M50 64 L70 98" stroke="#3fd6c8" stroke-opacity=".55" stroke-width="1" stroke-dasharray="2 2" fill="none"/>` +
      dot(50, 3) + dot(50, 40) + dot(13, 38) + dot(87, 38) + dot(50, 64) + dot(30, 98) + dot(70, 98) +
      `<g class="echo-hand-l">${dot(4, 84)}</g><g class="echo-hand-r">${dot(96, 84)}</g>` +
      `<g class="xmo-towel"><rect x="14" y="66" width="72" height="30" rx="2" fill="#e9f0f6" stroke="#9fb3c4" stroke-width=".8"/><path d="M14 72 H86 M14 90 H86" stroke="#6aa8ff" stroke-width="2.6"/><path d="M50 66 V96" stroke="#9fb3c4" stroke-opacity=".5" stroke-dasharray="2 2"/></g>`;
    accExtra = `<g class="xmo-stack"><rect x="98" y="104" width="18" height="5" rx="1.4" fill="#e9f0f6" stroke="#9fb3c4" stroke-width=".7"/><rect x="99" y="99.4" width="17" height="5" rx="1.4" fill="#d4e3f0" stroke="#9fb3c4" stroke-width=".7"/><path d="M99 106.5 H116 M100 101.9 H116" stroke="#6aa8ff" stroke-width="1.2"/></g>` +
      `<path d="M-14 116 L-6 88 L2 116 M-6 88 V116" stroke="#62798d" stroke-width="1.6" fill="none"/><rect x="-15" y="76" width="18" height="12" rx="2.4" fill="#26303a" stroke="#9fb3c4" stroke-width=".9"/><circle cx="3.6" cy="82" r="4" fill="#0c1a2b" stroke="#6aa8ff" stroke-width="1.4"/><circle class="xmo-rec" cx="-11" cy="79.4" r="1.5" fill="#ff4d4d"/>` +
      `<path d="M-12 -18 h7 M-12 -18 v7 M112 -18 h-7 M112 -18 v7" stroke="#d4e3f0" stroke-opacity=".6" stroke-width="1.4" fill="none"/>` +
      `<circle class="xmo-rec" cx="-6" cy="-9" r="2" fill="#ff4d4d"/><text x="-2" y="-6.6" font-family="Big Shoulders Text, Arial Narrow, sans-serif" font-size="6.4" font-weight="900" fill="#ff8a9a">REC</text>` +
      `<text x="111" y="-6.6" text-anchor="end" font-family="Big Shoulders Text, Arial Narrow, sans-serif" font-size="5" font-weight="800" fill="#9fb3c4">HOURS</text>` +
      ["270K", "340K", "420K", "500K"].map((h, i) => `<text class="xmo-h xmo-h${i}" x="111" y="1.6" text-anchor="end" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-size="8.4" font-weight="900" fill="#8de8df">${h}</text>`).join("");
  } else if (acc === "stamp") {
    const chip = (x, cls) => `<g class="${cls}"><rect x="${x - 9}" y="91" width="18" height="10" rx="1.4" fill="#1b1530" stroke="#6aa8ff" stroke-width=".9"/><rect x="${x - 4}" y="93.5" width="8" height="5" rx=".8" fill="#3fd6c8" fill-opacity=".85"/>${[-6, -2, 2, 6].map(d => `<rect x="${x + d - .7}" y="101" width="1.4" height="1.6" fill="#9fb3c4"/>`).join("")}</g>`;
    accBack = `<ellipse cx="22" cy="105" rx="28" ry="2.4" fill="#000" opacity=".3"/>`;
    accExtra = `<rect x="-14" y="103" width="130" height="6" rx="3" fill="#14283f" stroke="#3a5576" stroke-width=".8"/><path class="xst-belt" d="M-12 103.2 H114" stroke="#62798d" stroke-width="1.2" stroke-dasharray="4 4"/>${[-8, 20, 48, 76, 104].map(x => `<circle cx="${x}" cy="106" r="2" fill="#0c1a2b" stroke="#3a5576" stroke-width=".7"/>`).join("")}` +
      `<g class="xst-row">${chip(91, "xst-new")}${chip(60, "")}${chip(29, "")}${chip(-2, "xst-out")}</g>` +
      `<rect x="72" y="-6" width="5" height="92" rx="1.4" fill="#22384f" stroke="#3a5576"/><rect x="106" y="-6" width="5" height="92" rx="1.4" fill="#22384f" stroke="#3a5576"/><rect x="68" y="-12" width="47" height="9" rx="2" fill="#2d4a68" stroke="#6aa8ff" stroke-width=".9"/>` +
      `<g class="xst-ram"><rect x="87.5" y="-3" width="8" height="40" fill="#9fb3c4" stroke="#62798d"/><rect x="78" y="37" width="27" height="12" rx="2" fill="#3fd6c8" stroke="#1d8a7c"/><text x="91.5" y="45.6" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-size="7.4" font-weight="900" fill="#0c1a2b">ASIC</text></g>` +
      `<g class="xst-chunk" stroke="#d4e3f0" stroke-width="1.3" stroke-linecap="round"><path d="M76 86 l-5 -3 M107 86 l5 -3 M75 92 h-6 M108 92 h6"/></g>` +
      `<g class="xst-lever"><path d="M66 102 L60 72" stroke="#9fb3c4" stroke-width="2.6" stroke-linecap="round"/><circle cx="60" cy="71" r="3.6" fill="#f4977a"/></g><circle cx="66" cy="102" r="2.6" fill="#22384f" stroke="#9fb3c4"/>`;
  } else if (acc === "pacer") {
    const cells = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) cells.push(`<rect class="xpc-c" style="animation-delay:${((r + c) * .1).toFixed(1)}s" x="${f1n(74.6 + c * 8.4)}" y="${f1n(65.6 + r * 8.4)}" width="7" height="7" rx="1.2"/>`);
    const ecg = "M65 2 H76 l2 -3 l2 3 H85 l2 4 l3 -16 l3 20 l2 -8 H99 l2 -3 l3 3 H111";
    accBack = `<ellipse cx="15" cy="108.5" rx="27" ry="2.4" fill="#000" opacity=".24"/><ellipse cx="89" cy="108.5" rx="24" ry="2.2" fill="#000" opacity=".22"/>`;
    const ss = `stroke-linecap="round" fill="none"`;
    accIn = `<path d="M8.4 43 C10 53 30 60 47.6 65.2 M91.6 43 C90 53 70 60 52.4 65.2" stroke="#62798d" stroke-width="2.6" ${ss}/><path d="M8.4 43 C10 53 30 60 47.6 65.2 M91.6 43 C90 53 70 60 52.4 65.2" stroke="#c9d6e2" stroke-width="1.3" ${ss}/>` +
      `<ellipse cx="7.4" cy="41.6" rx="2.6" ry="3" fill="#2b3b4f"/><ellipse cx="92.6" cy="41.6" rx="2.6" ry="3" fill="#2b3b4f"/><circle cx="50" cy="66" r="2.6" fill="#c9d6e2" stroke="#62798d" stroke-width="1"/>`;
    accExtra = `<g class="xpc-chip"><rect x="68" y="59" width="42" height="42" rx="4" fill="#0f3a40" stroke="#3fd6c8" stroke-width="1.2"/>${[0, 1, 2, 3].map(i => `<path d="M${74 + i * 9.5} 59 v-4 M${74 + i * 9.5} 101 v4 M68 ${65 + i * 9.5} h-4 M110 ${65 + i * 9.5} h4" stroke="#9fb3c4" stroke-width="1.4"/>`).join("")}${cells.join("")}</g>` +
      `<path d="M28 82.4 C29 92 48 96 62 91.6 C70 89 75 85.6 78.6 82.6" stroke="#2b3b4f" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M77.4 83.4 L80.6 81.2" stroke="#62798d" stroke-width="2.6" stroke-linecap="round"/><circle cx="84" cy="80" r="5.6" fill="#d4e3f0" stroke="#62798d" stroke-width="1.3"/><circle cx="84" cy="80" r="3.2" fill="none" stroke="#9fb3c4" stroke-width=".9"/>` +
      `<g><rect x="61" y="-18" width="53" height="31" rx="3" fill="#050b14" stroke="#22405c"/><path d="${ecg}" stroke="#3fd6c8" stroke-opacity=".28" stroke-width="1.4" fill="none"/><path class="xpc-ecg" pathLength="100" d="${ecg}" stroke="#8de8df" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="64" y="-10" font-family="Big Shoulders Text, Arial Narrow, sans-serif" font-size="6" font-weight="800" fill="#3fd6c8">♥ 16,384</text><path d="M88 13 V20" stroke="#22405c" stroke-width="2"/></g>`;
  } else if (acc === "hurdle") {
    const hurdle = (cls, h, c, label) => `<g class="${cls}"><g class="${cls}-tip"><path d="M0 110 V${110 - h} M30 110 V${110 - h}" stroke="#9fb3c4" stroke-width="1.8"/><rect x="-3" y="${108 - h}" width="36" height="6" rx="1" fill="${c}"/><path d="M5 ${108 - h} v6 M14 ${108 - h} v6 M23 ${108 - h} v6" stroke="#fff" stroke-opacity=".7" stroke-width="2"/><path d="M-4 110 h8 M26 110 h8" stroke="#9fb3c4" stroke-width="2"/>` +
      `<text x="15" y="${102 - h}" text-anchor="middle" font-family="Big Shoulders Text, Arial Narrow, sans-serif" font-size="6" font-weight="900" fill="${c}">${label}</text></g></g>`;
    accBack = `<path d="M-16 111 H116" stroke="#3a5576" stroke-width="1.6"/><path class="xhu-lane" d="M-16 115 H116" stroke="#d4e3f0" stroke-opacity=".35" stroke-width="1.4" stroke-dasharray="8 8"/><ellipse class="xhu-shadow" cx="44" cy="110.6" rx="26" ry="2.4" fill="#000" opacity=".3"/>`;
    accIn = `<g transform="translate(50 -6) scale(1 .34)"><g class="xbf-orbit xhu-stars">${[0, 120, 240].map(a => `<path transform="rotate(${a}) translate(30 0)" d="M0 -6 L1.6 -1.6 L6 0 L1.6 1.6 L0 6 L-1.6 1.6 L-6 0 L-1.6 -1.6 Z" fill="#ffd98a"/>`).join("")}</g></g>`;
    accExtra = hurdle("xhu-h1", 14, "#3fd6c8", "PHASE I") + hurdle("xhu-h2", 44, "#f4977a", "PHASE II") +
      `<text class="xhu-ok" x="38" y="44" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-size="13" font-weight="900" fill="#3fd6c8">✓</text>`;
  } else if (acc === "surf") {
    const P = [92, 78, 86, 68, 76, 88], f = X => { const m = ((X % 132) + 132) % 132, i = Math.floor(m / 22); return P[i] + (P[(i + 1) % 6] - P[i]) * (m - i * 22) / 22; };
    const pts = []; for (let X = -22; X <= 198; X += 22) pts.push([X, f(X)]);
    const line = "M" + pts.map(p => p.join(" ")).join(" L");
    accDefs = `<clipPath id="${k}sc"><rect x="-16" y="-22" width="67" height="138"/></clipPath><linearGradient id="${k}sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3fd6c8" stop-opacity=".3"/><stop offset="1" stop-color="#3fd6c8" stop-opacity="0"/></linearGradient>`;
    const lab = `font-family="Big Shoulders Text, Arial Narrow, sans-serif" font-size="6" font-weight="800" fill="#62798d" text-anchor="end"`;
    accBack = `<path d="M-16 72.7 H116 M-16 81 H116 M-16 89.3 H116" stroke="#22405c" stroke-width=".8" stroke-dasharray="3 3"/><text x="115" y="70.7" ${lab}>80¢</text><text x="115" y="79" ${lab}>70¢</text><text x="115" y="87.3" ${lab}>60¢</text>` +
      `<g clip-path="url(#${k}sc)"><g class="xsf-line"><path d="${line} V118 H-22 Z" fill="url(#${k}sg)"/><path d="${line}" stroke="#3fd6c8" stroke-width="2.2" fill="none" stroke-linejoin="round"/>${pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#8de8df"/>`).join("")}</g></g>`;
    accUnder = `<path d="M-4 112 Q50 103 104 112 Q50 119 -4 112 Z" fill="#6aa8ff" stroke="#2b4fa0" stroke-width="1.4"/><path d="M6 111.4 Q50 106 94 111.4" stroke="#fbfaff" stroke-opacity=".7" stroke-width="2" fill="none"/>`;
    accIn = `<g transform="translate(50 -22)"><path d="M0 12 V22" stroke="#3fd6c8" stroke-opacity=".6" stroke-width="1.6"/><rect x="-33" y="-12" width="66" height="24" rx="3.4" fill="#fbfaff" stroke="#3fd6c8" stroke-width="1.6"/><text x="-28" y="4.4" font-family="Big Shoulders Text, Arial Narrow, sans-serif" font-size="10" font-weight="900" fill="#1d8a5c">YES</text>` +
      ["64¢", "86¢", "76¢", "62¢", "57¢", "74¢", "64¢"].map((p, i) => `<text class="xsf-p xsf-p${i}" x="16" y="7" text-anchor="end" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-size="19" font-weight="900" fill="#211a32">${p}</text>`).join("") +
      `<path class="xsf-up" d="M19 2 l4.4 -5.6 l4.4 5.6" stroke="#2fb87a" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path class="xsf-dn" d="M19 -3.6 l4.4 5.6 l4.4 -5.6" stroke="#f4977a" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  } else if (acc === "rc") {
    const car = cls => `<g class="${cls}"><g class="xrc-x"><g class="xrc-z"><ellipse cx="0" cy="6.6" rx="15" ry="2.3" fill="#000" opacity=".35"/><g class="xrc-dir">` +
      `<path d="M19 -2 h9 M18 2.6 h12" stroke="#d4e3f0" stroke-opacity=".6" stroke-width="1.2" stroke-linecap="round"/>` +
      `<path d="M-15 2.4 Q-15 -3.6 -8.6 -4.6 L-3 -9.4 H5.4 L9.6 -4.6 H13 Q15.6 -4.6 15.6 -.6 V3.4 H-15 Z" fill="#3fd6c8" stroke="#1d8a7c" stroke-width=".9"/><path d="M-1.6 -8.4 H5 L7.8 -4.8 H-5 Z" fill="#0c1a2b"/>` +
      `<path d="M11 -9 h5.6 v2.2 h-5.6 Z M13 -6.8 v2.2" stroke="#f4977a" stroke-width="1.2" fill="#f4977a"/><circle cx="-8" cy="3.6" r="3.6" fill="#0d141c" stroke="#62798d"/><circle cx="9" cy="3.6" r="3.6" fill="#0d141c" stroke="#62798d"/></g></g></g></g>`;
    accBack = car("xrc-back");
    accIn = `<g class="echo-hand-l">${mitt(8, 86, -10)}</g><g class="echo-hand-r">${mitt(92, 86, 10)}</g>` +
      `<path d="M63 60 L76 41" stroke="#9fb3c4" stroke-width="1.8" stroke-linecap="round"/><circle cx="76" cy="41" r="2.4" fill="#f4977a"/>` +
      `<rect x="30" y="58" width="40" height="29" rx="7" fill="#22384f" stroke="#6aa8ff" stroke-width="1.2"/>` +
      [41, 59].map(x => `<circle cx="${x}" cy="68" r="5.4" fill="#0c1a2b" stroke="#3a5576"/>`).join("") +
      `<g class="xrc-st-l"><path d="M41 68 V62" stroke="#9fb3c4" stroke-width="2.2" stroke-linecap="round"/><circle cx="41" cy="61.6" r="2.8" fill="#3fd6c8"/></g>` +
      `<g class="xrc-st-r"><path d="M59 68 V62" stroke="#9fb3c4" stroke-width="2.2" stroke-linecap="round"/><circle cx="59" cy="61.6" r="2.8" fill="#f4977a"/></g>` +
      `<text x="50" y="82.6" text-anchor="middle" font-family="Big Shoulders Text, Arial Narrow, sans-serif" font-size="7" font-weight="900" fill="#8de8df">1st prompt</text>`;
    accExtra = car("xrc-front");
  } else if (acc === "book") {
    accDefs = `<radialGradient id="${k}bg" cx="50%" cy="60%" r="55%"><stop offset="0" stop-color="#3fd6c8" stop-opacity=".55"/><stop offset="1" stop-color="#3fd6c8" stop-opacity="0"/></radialGradient>`;
    const slip = cls => `<g class="xbk-slip ${cls}"><path d="M-6 -4 h12 v8 h-12 Z" fill="#fbfaff" stroke="#9fb3c4" stroke-width=".6"/><path d="M-3.6 -1.4 h7.2 M-3.6 1.4 h4.6" stroke="#3fd6c8" stroke-width="1"/></g>`;
    accIn = `<ellipse class="xbk-glow" cx="50" cy="56" rx="40" ry="34" fill="url(#${k}bg)"/>` +
      `<rect x="21" y="45" width="58" height="54" rx="3" fill="#1d1534" stroke="#d4e3f0" stroke-width="1"/><rect x="23.4" y="47.4" width="53.2" height="49.2" fill="#e9f0f6"/><path d="M50 47.4 V96.6" stroke="#9fb3c4" stroke-width=".8"/>` +
      `<text x="36.6" y="55" text-anchor="middle" font-family="Big Shoulders Text, Arial Narrow, sans-serif" font-size="4.6" font-weight="900" fill="#62798d" letter-spacing=".4">LEDGER</text>` +
      `<path d="M27 61 H46 M27 67 H44 M27 73 H46 M27 79 H42 M27 85 H45 M27 91 H40" stroke="#9fb3c4" stroke-width="1.1" stroke-linecap="round"/>` +
      [61, 69, 77].map((y, i) => `<g class="xbk-row xbk-row${i}"><circle cx="56" cy="${y}" r="2" fill="#6aa8ff"/><path d="M60 ${y} H72" stroke="#1d8a7c" stroke-width="1.3" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1"/></g>`).join("") +
      [0, 1, 2, 3].map(i => `<rect class="xbk-fly xbk-fly${i}" x="${30 + i * 12}" y="60" width="3.4" height="2.4" rx=".6" fill="#8de8df"/>`).join("") +
      `<g class="xbk-cover"><g class="xbk-out"><rect x="21" y="45" width="58" height="54" rx="3" fill="#2a1f4a" stroke="#d4e3f0" stroke-width="1"/><rect x="25" y="49" width="50" height="46" rx="2" fill="none" stroke="#c79a5b" stroke-opacity=".6" stroke-width=".8"/>` +
      `<path d="M21 52 L28 45 M79 52 L72 45 M21 92 L28 99 M79 92 L72 99" stroke="#c79a5b" stroke-width="2"/><text x="44" y="64" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-size="10" font-weight="900" fill="#c79a5b" letter-spacing=".6">LEDGER</text><path d="M32 69 H56" stroke="#c79a5b" stroke-opacity=".6"/></g>` +
      `<g class="xbk-inside"><rect x="21" y="45" width="58" height="54" rx="3" fill="#3a2d63" stroke="#d4e3f0" stroke-width="1"/><rect x="24" y="48" width="52" height="48" rx="2" fill="#2a1f4a"/></g></g>` +
      `<g class="xbk-strap"><rect x="58" y="66" width="26" height="15" rx="3.4" fill="#62798d" stroke="#22405c"/><g class="xbk-dial"><circle cx="68" cy="73.5" r="6" fill="#c79a5b" stroke="#8a6a3a"/>${[0, 60, 120, 180, 240, 300].map(a => `<path transform="rotate(${a} 68 73.5)" d="M68 68.4 V69.8" stroke="#3a2a10" stroke-width=".9"/>`).join("")}<path d="M68 70 V73.5" stroke="#3a2a10" stroke-width="1.4" stroke-linecap="round"/></g><circle cx="81" cy="73.5" r="1.6" fill="#22405c"/></g>`;
    accExtra = slip("xbk-s0") + slip("xbk-s1") + `<g class="xbk-fx">${spark(84, 58, .6, "#8de8df", 0)}${spark(16, 50, .5, "#fff", .3)}</g>`;
  } else if (acc === "assemble") {
    accBack = `<ellipse cx="20" cy="110.6" rx="22" ry="2.6" fill="#000" opacity=".3"/><ellipse class="xas-sh" cx="85" cy="111.4" rx="20" ry="2.4" fill="#000" opacity=".3"/>`;
    accIn = `<g class="echo-hand-r">${mitt(95, 85, 20)}<g transform="translate(94 90) rotate(-30)"><rect x="-1.7" y="0" width="3.4" height="17" rx="1.4" fill="#9fb3c4" stroke="#62798d" stroke-width=".5"/><path d="M-5 17 a5.4 5.4 0 1 0 10 0 l-2.4 0 v3.4 h-5.2 v-3.4 Z" fill="#9fb3c4" stroke="#62798d" stroke-width=".5"/></g></g>`;
    accExtra = `<g class="xas-p xas-p0"><rect x="72" y="84" width="26" height="6" rx="2" fill="#62798d" stroke="#22405c"/>${[78.5, 91.5].map(x => `<rect x="${x - 3.6}" y="90" width="7.2" height="17" rx="2.6" fill="#9fb3c4" stroke="#22405c"/><circle cx="${x}" cy="98" r="3.2" fill="#3fd6c8" stroke="#14283f"/><rect x="${x - 6.6}" y="106" width="13.2" height="5.4" rx="2.4" fill="#22384f" stroke="#6aa8ff" stroke-width=".7"/>`).join("")}</g>` +
      `<g class="xas-p xas-p2">${[64.5, 105.5].map(x => `<rect x="${x - 3.4}" y="55" width="6.8" height="24" rx="2.8" fill="#9fb3c4" stroke="#22405c"/><path d="M${x - 2.8} 79 l-1.6 4.6 M${x + 2.8} 79 l1.6 4.6" stroke="#d4e3f0" stroke-width="2" stroke-linecap="round"/>`).join("")}</g>` +
      `<g class="xas-p xas-p1"><rect x="69" y="52" width="32" height="33" rx="4" fill="#22384f" stroke="#6aa8ff" stroke-width="1.1"/>${[0, 1, 2, 3].map(i => `<rect x="${73.4 + i * 6.4}" y="63" width="4.6" height="17" rx="1" fill="#3fd6c8" fill-opacity=".85"/>`).join("")}<text x="85" y="60.4" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-size="6.6" font-weight="900" fill="#8de8df">EV BATTERY</text></g>` +
      `<g class="xas-p xas-p3"><g class="xas-head"><rect x="81" y="48" width="8" height="5" fill="#62798d"/><rect x="73" y="30" width="24" height="19" rx="6" fill="#9fb3c4" stroke="#62798d"/><rect x="76" y="34.4" width="18" height="10" rx="3" fill="#0c1a2b"/><circle class="xas-eye" cx="85" cy="39.4" r="3"/></g></g>` +
      `<g class="xas-spin"><circle cx="85" cy="18" r="5.4" fill="none" stroke="#3a5576" stroke-width="1.8"/><g class="xas-spinr"><path d="M85 12.6 a5.4 5.4 0 0 1 5.4 5.4" stroke="#8de8df" stroke-width="1.8" fill="none" stroke-linecap="round"/></g></g>` +
      `<text class="xas-q" x="85" y="23" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-size="18" font-weight="900" fill="#d4e3f0">?</text>`;
  } else if (acc === "launch") {
    const chip = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-7" y="-7" width="14" height="14" rx="1.6" fill="#1b2a40" stroke="#6aa8ff" stroke-width=".9"/><rect x="-3.6" y="-3.6" width="7.2" height="7.2" rx="1" fill="#3fd6c8"/>${[-4, 0, 4].map(d => `<path d="M${d} -7 V-9 M${d} 7 V9 M-7 ${d} H-9 M7 ${d} H9" stroke="#9fb3c4" stroke-width=".9"/>`).join("")}</g>`;
    const glove = (x, y, r = -20) => `<ellipse cx="${x}" cy="${y}" rx="5.2" ry="5.8" transform="rotate(${r} ${x} ${y})" fill="#eef4f8" stroke="#cfd6e6" stroke-width=".8"/>`;
    accIn = `<ellipse cx="28" cy="101.5" rx="16" ry="7.6" fill="#f4f7fd" stroke="#cfd6e6"/><ellipse cx="72" cy="101.5" rx="16" ry="7.6" fill="#f4f7fd" stroke="#cfd6e6"/>` +
      `<g transform="translate(71 62)"><circle r="7.4" fill="#14283f" stroke="#9fb3c4" stroke-width="1"/><path d="M0 -4.6 C2 -2.6 2 1.6 1.6 3.2 H-1.6 C-2 1.6 -2 -2.6 0 -4.6 Z" fill="#eef4f8"/><path d="M-4.6 2.4 Q0 -3.4 5 -1" stroke="#3fd6c8" stroke-width=".9" fill="none"/></g>` +
      `<g class="echo-hand-l">${glove(4.5, 82, 20)}</g><g class="echo-hand-r"><g class="xlf-held">${chip(99, 74, .78)}</g>${glove(95.5, 82)}</g>`;
    accExtra = `<rect x="74" y="100" width="40" height="6" rx="2" fill="#22405c" stroke="#3a5576" stroke-width=".8"/><path d="M80 100 V86 M108 100 V86" stroke="#3a5576" stroke-width="2"/>` +
      `<g class="xlf-pad">${[0, 1, 2].map(i => `<circle class="xlf-c xlf-c${i}" cx="${86 + i * 8}" cy="103" r="1.6"/>`).join("")}</g>` +
      `<g class="xlf-rocket"><g class="xlf-flame"><path d="M89 96 Q94 116 99 96 Z" fill="#f4977a"/><path d="M91.5 96 Q94 108 96.5 96 Z" fill="#fff"/></g>` +
      `<path d="M94 40 C101 48 103 60 103 72 V94 H85 V72 C85 60 87 48 94 40 Z" fill="#eef4f8" stroke="#9fb3c4" stroke-width=".9"/><path d="M85 82 L79 96 H85 Z M103 82 L109 96 H103 Z" fill="#6aa8ff"/>` +
      `<rect x="88" y="60" width="12" height="13" rx="1.6" fill="#0c1a2b" stroke="#62798d" stroke-width=".8"/><g class="xlf-in">${chip(94, 66.5, .62)}</g><rect class="xlf-door" x="88" y="60" width="12" height="13" rx="1.6" fill="#cfd6e6" stroke="#9fb3c4" stroke-width=".8"/>` +
      `<circle cx="94" cy="52" r="2.6" fill="#a6e9ff" stroke="#9fb3c4" stroke-width=".7"/><path d="M85 88 H103" stroke="#f4977a" stroke-width="2"/></g>` +
      [0, 1, 2].map(i => `<circle class="xlf-puff xlf-p${i}" cx="${86 + i * 8}" cy="104" r="4.5" fill="#cfd6e6"/>`).join("") +
      `<g class="xlf-fly">${chip(0, 0, .62)}</g>` +
      `<path class="xlf-star" d="M94 -16 C94.5 -12.5 94.5 -12.5 98 -12 C94.5 -11.5 94.5 -11.5 94 -8 C93.5 -11.5 93.5 -11.5 90 -12 C93.5 -12.5 93.5 -12.5 94 -16 Z" fill="#d4e3f0"/>`;
  } else if (acc === "slotin") {
    const TIERC = ["#7fe0d4", "#3fd6c8", "#6aa8ff"];
    accIn = `<rect x="31" y="-9.5" width="38" height="11" rx="3" fill="#1d2b3f" stroke="#4fd2ff" stroke-opacity=".6" stroke-width="1"/>` +
      `<path d="M37 -9.5 L33.5 -17.6 M50 -9.5 V-18.4 M63 -9.5 L66.5 -17.6" stroke="#9fb3c4" stroke-width="1.8" stroke-linecap="round"/>` +
      [[33.2, -18.6], [50, -19.4], [66.8, -18.6]].map(([x, y], i) => `<circle class="xnm-tip xnm-t${i}" cx="${x}" cy="${y}" r="2.2"/>`).join("") +
      `<rect x="22" y="55" width="56" height="34" rx="4" fill="#1d2b3f" stroke="#4fd2ff" stroke-opacity=".7"/>` +
      [0, 1, 2, 3].map(i => { const x = 27 + i * 12.5; return `<rect x="${x}" y="60" width="9.5" height="15" rx="1.4" fill="#0a1626" stroke="#62798d" stroke-width=".7" ${i === 3 ? 'stroke-dasharray="1.6 1.4"' : ""}/>` +
        (i < 3 ? `<rect x="${x + .8}" y="61" width="7.9" height="13" rx="1" fill="#2c3e55"/><rect x="${x + .8}" y="61" width="7.9" height="3.6" rx="1" fill="${TIERC[i]}"/>` : `<g class="xnm-slot"><rect x="${x + .8}" y="61" width="7.9" height="13" rx="1" fill="#2c3e55"/><rect x="${x + .8}" y="61" width="7.9" height="3.6" rx="1" fill="#f4977a"/></g>`) +
        `<circle class="xnm-led xnm-d${i}" cx="${x + 4.75}" cy="82" r="1.9" fill="${i < 3 ? TIERC[i] : "#f4977a"}"/>`; }).join("") +
      `<circle class="xnm-ring" cx="70.5" cy="67.5" r="9" fill="none" stroke="#f4977a" stroke-width="1.4"/>` +
      `<g class="echo-hand-l">${mitt(4.5, 82, 20)}</g>` +
      `<g class="echo-hand-r"><g class="xnm-held"><rect x="83" y="66" width="7.9" height="13" rx="1" fill="#2c3e55" stroke="#9fb3c4" stroke-width=".6"/><rect x="83" y="66" width="7.9" height="3.6" rx="1" fill="#f4977a"/></g>${mitt(95.5, 81)}</g>`;
    accExtra = `<g class="xnm-fall"><rect x="-4" y="-6.5" width="7.9" height="13" rx="1" fill="#2c3e55" stroke="#9fb3c4" stroke-width=".6"/><rect x="-4" y="-6.5" width="7.9" height="3.6" rx="1" fill="#f4977a"/><path d="M-10 -14 L0 -8 L10 -14" stroke="#9fb3c4" stroke-width=".6" fill="none"/><path d="M-12 -14 Q0 -26 12 -14 Z" fill="#eef4f8" stroke="#9fb3c4" stroke-width=".6"/></g>` +
      `<text class="xnm-plus" x="104" y="44" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-size="11" font-weight="900" fill="#f4977a">+1</text>`;
  } else if (acc === "clockmaker") {
    accIn = `<g transform="translate(70 30)"><circle r="9" fill="#a6e9ff" fill-opacity=".25" stroke="#c79a5b" stroke-width="2.6"/><circle r="5.6" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1"/><path d="M8 -6 L18 -14" stroke="#c79a5b" stroke-width="2.2" stroke-linecap="round"/></g><path d="M14 4 Q50 -6 86 4" stroke="#2b2142" stroke-width="2" fill="none"/>` +
      `<g class="echo-hand-l"><path d="M2 56 Q-10 50 -8 40" stroke="#c79a5b" stroke-width="1.2" fill="none" stroke-dasharray="1.6 1.2"/><circle cx="2" cy="68" r="10" fill="#f3ead2" stroke="#c79a5b" stroke-width="2"/><rect x="0" y="55" width="4" height="3.4" rx="1" fill="#c79a5b"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => `<path d="M2 ${60.6} V${i % 3 ? 61.6 : 62.6}" transform="rotate(${i * 30} 2 68)" stroke="#9c7440" stroke-width=".8"/>`).join("")}<g class="xck-hand"><path d="M2 68 V61.2" stroke="#2b2142" stroke-width="1.3" stroke-linecap="round"/></g><path d="M2 68 L6 70" stroke="#2b2142" stroke-width="1.1" stroke-linecap="round"/><circle cx="2" cy="68" r="1" fill="#2b2142"/>${mitt(3, 80, 20)}</g>` +
      `<g class="echo-hand-r"><g class="xck-glass"><rect x="91" y="52" width="16" height="2.6" rx="1" fill="#c79a5b"/><rect x="91" y="76" width="16" height="2.6" rx="1" fill="#c79a5b"/><path d="M93 54.6 Q99 64 93 76 M105 54.6 Q99 64 105 76" stroke="#d4e3f0" stroke-width="1.2" fill="#a6e9ff" fill-opacity=".18"/><path d="M95 58 Q99 63 103 58 Z" fill="#ffc566"/><path d="M96 75.5 Q99 70 102 75.5 Z" fill="#ffc566"/></g>${mitt(95.5, 76)}</g>`;
  }
  if (acc === "payday" || acc === "stamp" || acc === "hurdle" || acc === "assemble" || acc === "book") {
    accDefs += `<clipPath id="${k}cl"><rect x="-16" y="-22" width="132" height="138"/></clipPath>`;
    accExtra = `<g clip-path="url(#${k}cl)">${accExtra}</g>`;
  }
  let extras = "";
  if (pose === "cheer") extras = spark(-6, 8, 1, "#4fd2ff", 0) + spark(104, 2, .9, "#fff", .18) + spark(-12, 46, .7, "#b8a6ff", .36) + spark(110, 40, .8, "#ffb23f", .54);
  if (pose === "run" && acc !== "camper") extras = `<rect class="echo-speed" x="-22" y="44" width="16" height="2.6" rx="1.3" fill="#4fd2ff"/><rect class="echo-speed" style="animation-delay:.12s" x="-19" y="60" width="13" height="2.6" rx="1.3" fill="#4fd2ff"/><rect class="echo-speed" style="animation-delay:.24s" x="-16" y="76" width="10" height="2.6" rx="1.3" fill="#4fd2ff"/>`;
  if (pose === "dance") extras = `<text class="echo-note" x="100" y="10" font-size="14" fill="#4fd2ff">♪</text><text class="echo-note" style="animation-delay:.5s" x="-14" y="22" font-size="12" fill="#b8a6ff">♫</text>`;
  if (pose === "swim") extras = `<circle class="echo-bubble" cx="94" cy="30" r="3" fill="none" stroke="#a6e9ff" stroke-width=".9"/><circle class="echo-bubble" style="animation-delay:.6s" cx="100" cy="12" r="2" fill="none" stroke="#a6e9ff" stroke-width=".9"/><circle class="echo-bubble" style="animation-delay:1.2s" cx="90" cy="0" r="1.6" fill="none" stroke="#a6e9ff" stroke-width=".9"/>`;
  if (sleep) extras = `<text class="echo-z" x="92" y="6" font-size="11" font-weight="800" fill="#b8a6ff">z</text><text class="echo-z" style="animation-delay:1.1s" x="100" y="-6" font-size="8" font-weight="800" fill="#b8a6ff">z</text>`;
  if (bare) { accExtra = ""; extras = ""; }
  const a11y = label ? `role="img" aria-label="${label}"` : `aria-hidden="true" focusable="false"`;
  return `<svg class="echo echo-${pose}" viewBox="-16 -22 132 138" xmlns="http://www.w3.org/2000/svg" ${a11y}><defs><radialGradient id="${k}b" cx="35%" cy="18%" r="85%"><stop offset="0" stop-color="#b7a6ff"/><stop offset=".5" stop-color="#8f76ff"/><stop offset="1" stop-color="#6c4ff2"/></radialGradient><radialGradient id="${k}w" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#fff"/><stop offset=".75" stop-color="#f7f4ff"/><stop offset="1" stop-color="#e6dfff"/></radialGradient><linearGradient id="${k}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efeaff"/><stop offset="1" stop-color="#d6c9ff"/></linearGradient><radialGradient id="${k}n" cx="30%" cy="30%" r="90%"><stop offset="0" stop-color="#9d86ff"/><stop offset="1" stop-color="#6547ec"/></radialGradient>${accDefs}</defs>${accBack}${dangle || bare || ownShadow ? "" : `<ellipse class="echo-shadow" cx="50" cy="110.5" rx="36" ry="3.2" fill="#000" opacity=".22"/>`}<g class="echo-all">${accUnder}<path class="echo-fin-l" d="${finL}" fill="url(#${k}n)"/>${hideFinR ? "" : `<path class="echo-fin-r" d="${finR}" fill="url(#${k}n)"/>`}<path d="M6 34 C6 12 26 0.5 50 0.5 C74 0.5 94 12 94 34 L93.5 84 C93.5 92 80 95 50 95 C20 95 6.5 92 6.5 84 Z" fill="url(#${k}b)"/><path d="M7.6 40.5 H10.4 M7.6 43.6 H10.4 M89.6 40.5 H92.4 M89.6 43.6 H92.4" stroke="#4f33c8" stroke-width=".9" stroke-linecap="round" opacity=".7"/>${dangle ? `<ellipse class="echo-foot-l" cx="31" cy="106" rx="12.5" ry="13.5" fill="url(#${k}f)" stroke="#6c4ff2" stroke-opacity=".55" stroke-width="1.2"/><ellipse class="echo-foot-r" cx="69" cy="106" rx="12.5" ry="13.5" fill="url(#${k}f)" stroke="#6c4ff2" stroke-opacity=".55" stroke-width="1.2"/>` : `<ellipse class="echo-foot-l" cx="29.5" cy="98" rx="20.5" ry="12.5" fill="url(#${k}f)"/><ellipse class="echo-foot-r" cx="70.5" cy="98" rx="20.5" ry="12.5" fill="url(#${k}f)"/>`}<path d="M12.5 34 C12 14 24 3.2 50 3.2 C76 3.2 88 14 87.5 34 L87.5 80 C84 94 64 102.5 50 102.5 C36 102.5 16 94 12.5 80 Z" fill="url(#${k}w)"/><path d="M12.5 80 C16 94 36 102.5 50 102.5 C64 102.5 84 94 87.5 80" stroke="#ddd3fb" stroke-width="1.2" fill="none" stroke-linecap="round"/><ellipse cx="40.5" cy="6.6" rx="1.2" ry=".85" fill="#d5cbf7"/><ellipse cx="59.5" cy="6.6" rx="1.2" ry=".85" fill="#d5cbf7"/>${sleep ? VISOR_SLEEP : VISOR_AWAKE}<g class="echo-eyes">${sleep ? EYES_SHUT : EYES_OPEN}</g>${accIn}</g>${accExtra}${extras}</svg>`;
}
function mountEchoes(root = document) {
  $$("[data-echo]", root).forEach(el => {
    const tpl = document.createElement("template");
    tpl.innerHTML = echo({ pose: el.dataset.echo, acc: el.dataset.acc || null, label: el.dataset.label || "" }).trim();
    const svg = tpl.content.firstElementChild;
    el.classList.forEach(c => svg.classList.add(c));
    el.replaceWith(svg);
  });
}
const US48 = "M383 51 407 45 407 42 411 41 413 34 413 25 416 16 419 18 423 15 427 16 431 30 434 31 435 34 438 34 440 38 434 44 430 44 431 47 428 47 428 44 427 50 424 53 423 52 423 54 421 54 420 56 418 66 420 68 418 72 420 72 424 77 427 75 425 73 428 76 423 79 422 78 419 81 418 78 416 78 417 83 406 86 399 94 398 89 399 92 398 97 400 98 401 104 400 102 397 114 396 115 396 112 390 110 390 107 392 104 389 108 396 120 392 135 393 126 391 126 390 122 389 124 387 122 386 121 388 120 385 120 386 118 385 117 385 114 387 110 386 110 384 114 382 114 386 123 383 122 387 126 381 123 379 124 379 119 378 122 379 125 388 128 386 131 380 127 389 133 388 135 385 133 389 136 389 138 386 136 381 136 386 136 388 139 392 138 398 149 393 140 395 146 392 145 393 146 389 148 387 146 388 149 394 148 394 151 395 148 396 149 394 155 386 154 391 156 390 159 387 158 388 159 393 159 393 160 386 164 385 163 386 165 382 172 381 170 382 173 375 176 373 182 372 180 372 183 367 188 367 189 361 192 363 192 362 194 360 193 361 195 358 199 357 205 356 211 360 221 369 234 371 240 368 234 368 236 366 232 367 235 377 251 378 261 376 267 370 270 369 268 371 268 366 263 361 260 359 257 360 255 358 256 358 252 355 253 350 247 353 243 350 242 351 245 349 244 349 233 338 223 332 222 332 224 323 227 319 223 320 221 318 223 312 221 315 221 314 220 305 222 307 220 305 222 298 224 300 223 298 219 297 223 290 223 284 226 279 224 277 225 276 227 278 228 282 226 282 228 283 229 285 227 286 229 283 232 290 236 286 238 286 236 279 233 280 235 279 238 277 236 274 238 268 236 270 236 269 233 266 233 263 231 259 234 251 232 245 232 245 230 244 233 236 236 238 234 236 234 236 232 234 233 235 236 231 241 223 246 225 244 219 243 221 246 214 249 215 251 211 253 213 254 211 258 208 256 211 259 211 267 214 272 211 273 203 271 195 267 192 260 191 255 175 231 166 229 157 238 147 231 143 220 131 206 115 204 114 208 89 205 58 186 59 184 38 182 37 173 32 167 30 166 29 163 13 153 14 147 8 132 10 127 6 122 6 118 7 116 9 120 9 114 15 115 9 112 7 115 3 112 5 110 1 101 2 92 0 85 6 74 6 59 12 51 21 26 26 28 21 25 23 21 22 19 24 18 22 18 23 2 27 6 35 9 35 12 31 16 32 16 32 15 36 11 34 18 33 18 33 17 31 18 33 19 36 17 39 11 37 9 38 8 37 6 39 4 38 0 91 13 148 22 220 27 231 27 231 23 232 23 234 29 241 31 246 30 250 34 253 33 257 36 261 34 271 35 262 40 253 49 254 50 262 47 262 51 266 51 278 43 280 47 281 46 285 46 288 50 293 50 297 47 305 45 305 48 310 48 314 53 309 53 308 55 302 53 297 55 294 59 295 56 292 58 291 56 285 70 285 71 288 68 290 68 287 85 289 96 293 102 298 99 300 94 300 87 297 75 299 66 303 62 303 67 304 61 307 60 306 58 306 56 312 57 319 61 321 69 317 76 319 77 324 72 326 73 329 86 328 88 327 87 323 97 330 99 327 100 331 100 337 98 353 86 357 80 355 76 361 73 371 73 375 69 374 65 376 64 373 63 380 53Z";
const STARGATE = [
  ["Abilene, TX", 191.4, 202.8, 1.2, -10, -18, "end", "1.2 GW · 0.3 live"],
  ["Shackelford Co., TX", 195.3, 199.9, 2.0, 12, -22, "start"],
  ["Milam Co., TX", 215.6, 222.6, 1.2, 13, 14, "start"],
  ["Doña Ana Co., NM", 129.2, 204.4, 2.2, 0, 24, "middle"],
  ["Port Washington, WI", 287.1, 83.3, 1.3, -12, -4, "end"],
  ["Saline Twp., MI", 320.2, 92.9, 1.4, 4, -24, "start"],
  ["Lordstown, OH", 344.5, 100.2, 0.3, 12, 12, "start", "under 0.3 GW"]
];
const VIZ = {}, VIZ_INIT = {};
window.__APP = { get $() { return $; }, get $$() { return $$; }, get ICON() { return ICON; }, get STARGATE() { return STARGATE; }, get US48() { return US48; }, get board() { return board; }, get byId() { return byId; }, get calm() { return calm; }, get echo() { return echo; }, get memo() { return memo; }, get mono() { return mono; }, get near() { return near; }, get route() { return route; }, get stop() { return stop; }, get tally() { return tally; }, get track() { return track; }, get words() { return words; }, get VIZ() { return VIZ; }, get VIZ_INIT() { return VIZ_INIT; }, get motionPaused() { return motionPaused; } };
let vizReady = false, vizWait = null;
// the slide visuals and their styles, fetched as soon as the app starts; a thesis opens once both are in
function loadViz() {
  if (!vizWait) vizWait = new Promise((ok, fail) => {
    let left = 2;
    const done = () => { if (--left === 0) { vizReady = true; ok(); } };
    const bad = el => () => { el.remove(); vizWait = null; fail(); };
    const l = document.createElement("link"); l.rel = "stylesheet"; l.href = "viz.13f3a6c536.css"; l.onload = done; l.onerror = bad(l);
    const s = document.createElement("script"); s.src = "viz.1e94726758.js"; s.async = false; s.onload = done; s.onerror = bad(s);
    document.head.appendChild(l); document.body.appendChild(s);
  });
  return vizWait;
}
loadViz().catch(() => {});

function renderHome() {
  $$("[data-name]").forEach(el => (el.textContent = CONFIG.name));
  { const lm = new Date(document.lastModified); if (!isNaN(lm)) $$("[data-upd]").forEach(el => (el.textContent = `Theses updated ${lm.toLocaleDateString("en-US", { month: "long", year: "numeric" })}.`)); }
  $$("[data-href]").forEach(el => (el.href = CONFIG[el.dataset.href]));
  $("#receipts").innerHTML = RECEIPTS.map(r => {
    const t = byId[r.id], b = BINS[t.stance];
    return `<li><a class="feat" href="#${r.id}" style="--bin:${b.css}" aria-label="${t.title} ${r.v}: ${r.t} Open the thesis.">
      <span class="feat-scan" aria-hidden="true"></span>
      <span class="feat-top"><span>Die ${dieLabel(t.die)}</span><span class="bin" style="--bin:${b.css}">${b.label}</span>${r.fresh ? `<span class="feat-new">New</span>` : ""}</span>
      <b class="feat-v">${r.v}</b>
      <span class="feat-t">${r.t}</span>
      <span class="feat-title${r.tight ? " tight" : ""}">${sentences(r.h || t.h2 || t.title)}</span>
      <span class="feat-go">Open thesis <i>→</i></span>
      <span class="feat-echo" aria-hidden="true">${echo(t.echo)}</span>
    </a></li>`;
  }).join("");
  const feats = $$("#receipts .feat");
  let fi = 0, featHold = false;
  $("#receipts").addEventListener("pointerenter", () => (featHold = true));
  $("#receipts").addEventListener("pointerleave", () => (featHold = false));
  $("#receipts").addEventListener("focusin", () => (featHold = true));
  $("#receipts").addEventListener("focusout", () => (featHold = false));
  setInterval(() => {
    if (featHold || calm || motionPaused || document.hidden) return;
    feats.forEach(f => f.classList.remove("ping"));
    void $("#receipts").offsetWidth;
    feats[fi++ % feats.length].classList.add("ping");
  }, 2200);
  $("#readout").innerHTML = `Probe idle. <b>${THESES.length} dies binned</b>, ${PROBES.length} in probe.`;
  $("#legend").innerHTML = Object.values(BINS).map(b => `<span class="bin" style="--bin:${b.css}">${b.label}</span>`).join("") + `<span class="bin probe">In probe</span>`;
  const spanH = $("#theses-h"), spanT = $(".span-t", spanH), indexSub = $("#index-sub");
  const spanDies = document.createElement("span");
  spanDies.className = "span-dies"; spanDies.setAttribute("aria-hidden", "true");
  spanH.appendChild(spanDies);
  const LIT_DIES = [[.13, 1, "beat"], [.27, 3, "amber"], [.41, 0, "coral"], [.55, 2, "amber"], [.68, 4, "violet"], [.8, 1, "amber"], [.9, 3, "beat"]];
  const cast = {};
  const castEl = (name, html) => {
    const el = document.createElement("span");
    el.className = "sc sc-" + name; el.setAttribute("aria-hidden", "true"); el.innerHTML = html;
    spanH.appendChild(el); return (cast[name] = el);
  };
  castEl("sit", echo({ pose: "sit", acc: "hardhat", bare: true }));
  const sleeper = echo({ pose: "sleep", bare: true }).replace('<svg class="echo ', '<svg x="-66" y="-69" width="132" height="138" overflow="visible" class="sc-echo ');
  castEl("nap", `<svg class="sc-bed" viewBox="-80 -70 150 120" aria-hidden="true">
    <g transform="rotate(-14 -52 24)"><path d="M-75 6 Q-52 13 -29 6 Q-23 24 -29 42 Q-52 35 -75 42 Q-81 24 -75 6 Z" fill="#cfc6f5" stroke="#9b83ff" stroke-width="1.4" stroke-linejoin="round"/><path d="M-70 12 Q-52 17 -34 12" stroke="#fff" stroke-opacity=".75" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M-52 16 V34" stroke="#9b83ff" stroke-opacity=".5" stroke-width="1" stroke-dasharray="2 2.4"/></g>
    <g transform="translate(6 -4) rotate(-72)">${sleeper}</g>
  </svg><i class="sc-z">z</i><i class="sc-z">z</i><i class="sc-z">z</i>`);
  castEl("burn", "");
  const JET_FLAMES = [0.5, 99.5].map((x, i) => `<path class="echo-flame" style="animation-delay:${i * .12}s" d="M${x - 7} 72 Q${x} 168 ${x + 7} 72 Z" fill="#ffb23f" opacity=".9"/><path class="echo-flame" style="animation-delay:${i * .12}s" d="M${x - 3.4} 72 Q${x} 142 ${x + 3.4} 72 Z" fill="#fff4d6"/>`).join("");
  castEl("jet", echo({ pose: "float", acc: "jet", bare: true }).replace('<g class="echo-all">', `<g class="echo-all"><g class="sc-flames">${JET_FLAMES}</g>`));
  const gctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  const glyph = (ch, font, fs) => {
    const W = Math.ceil(fs * 1.4), H = Math.ceil(fs * 1.3), ox = Math.round(fs * .2), by = Math.round(fs * 1.05);
    gctx.canvas.width = W; gctx.canvas.height = H;
    gctx.font = font; gctx.fillStyle = "#000"; gctx.fillText(ch, ox, by);
    const d = gctx.getImageData(0, 0, W, H).data;
    return h => {
      const y = Math.min(H - 1, Math.max(0, Math.round(by - h)));
      let l = -1, r = -1;
      for (let x = 0; x < W; x++) if (d[(y * W + x) * 4 + 3] > 110) { if (l < 0) l = x; r = x + 1; }
      return l < 0 ? null : [l - ox, r - ox];
    };
  };
  const place = (el, x, y, w, h) => {
    el.style.left = x.toFixed(1) + "px"; el.style.top = y.toFixed(1) + "px";
    el.style.width = w.toFixed(1) + "px"; el.style.height = h.toFixed(1) + "px";
    el.classList.add("on");
  };
  const placeCast = fs => {
    Object.values(cast).forEach(el => el.classList.remove("on"));
    const tn = spanT.firstChild, txt = tn && tn.data;
    if (!txt || txt !== "Theses on the wafer") return;
    const cs = getComputedStyle(spanH), font = `${cs.fontWeight} ${fs}px ${cs.fontFamily}`;
    gctx.font = font;
    const hr = spanH.getBoundingClientRect();
    const at = i => { const r = document.createRange(); r.setStart(tn, i); r.setEnd(tn, i + 1); const b = r.getBoundingClientRect(); return { x: b.left - hr.left, top: b.top - hr.top, h: b.height }; };
    const m0 = gctx.measureText("x"), a0 = at(0);
    const baseline = a0.top + (m0.fontBoundingBoxAscent || a0.h * .82);
    const xh = m0.actualBoundingBoxAscent;
    const g = {}, G = (i, ch) => (g[i] = g[i] || glyph(ch, font, fs));
    const edge = (i, h) => { const e = G(i, txt[i])(h); const x = at(i).x; return e ? [x + e[0], x + e[1]] : null; };
    const topOf = i => baseline - gctx.measureText(txt[i]).actualBoundingBoxAscent;
    const box = 132 / 138, zm = zoom();
    {
      const W = Math.max(32 * zm, fs * .44), u = W / 132, tTop = topOf(0), bar = edge(0, baseline - tTop - fs * .02);
      if (bar) place(cast.sit, (bar[0] + bar[1]) / 2 + W * .06 - 66 * u, tTop + 1 - 117 * u, W, W / box);
    }
    {
      const u = Math.max(.23 * zm, fs * .0036), nR = edge(8, xh * .4), tL = edge(10, xh * .4);
      if (nR && tL) {
        const gapX = (nR[1] + tL[0]) / 2, floor = spanH.offsetHeight - 1;
        place(cast.nap, gapX - 56 * u, floor - 120 * u, 150 * u, 120 * u);
        $$(".sc-z", cast.nap).forEach((z, i) => {
          z.style.fontSize = Math.max(11 * zm, fs * (.09 + i * .03)).toFixed(1) + "px";
          z.style.left = ((28 + i * 8) * u).toFixed(1) + "px"; z.style.top = ((-6 - i * 22) * u).toFixed(1) + "px";
        });
      }
    }
    {
      const W = Math.max(30 * zm, fs * .4), u = W / 132, rTop = topOf(18), arm = edge(18, xh - fs * .03);
      const room = document.documentElement.clientWidth - hr.right;
      const rL = edge(18, xh * .5);
      const cx = arm && rL ? (rL[0] + arm[1]) / 2 + 3 * u : 0;
      if (arm && rL && cx + 60 * u - hr.width < room - 2) {
        place(cast.jet, cx - 66 * u, rTop - fs * .03 - 132.5 * u, W, W / box);
        place(cast.burn, rL[0] - 16 * u, rTop - 8 * u, arm[1] - rL[0] + 32 * u, 18 * u);
      }
    }
  };
  const fitSpan = () => {
    spanH.style.fontSize = "";
    const base = parseFloat(getComputedStyle(spanH).fontSize), w = spanH.clientWidth, tw = spanT.getBoundingClientRect().width;
    if (!w || !tw) return;
    const zm = zoom(), fs = Math.min(240 * zm, base * w / tw * .998);
    spanH.style.fontSize = fs.toFixed(2) + "px";
    const pitch = Math.max(Math.round(10 * zm), Math.round(fs * .2)), rows = Math.max(1, Math.floor(spanH.offsetHeight / pitch)), cols = Math.floor(w / pitch);
    spanH.style.setProperty("--pitch", pitch + "px");
    const gap = 3 * zm;
    spanDies.innerHTML = LIT_DIES.map(([x, r, c]) => `<i style="--bin:var(--${c});left:${Math.round(x * cols) * pitch + gap}px;top:${Math.min(r, rows - 1) * pitch + gap}px;width:${pitch - gap}px;height:${pitch - gap}px"></i>`).join("");
    try { placeCast(fs); } catch (e) {}
    const tn = spanT.firstChild, hr = spanH.getBoundingClientRect();
    if (tn && tn.data.indexOf(" wafer") > 0) {
      const inkL = i => { const r = document.createRange(); r.setStart(tn, i); r.setEnd(tn, i + 1); gctx.font = `${getComputedStyle(spanH).fontWeight} ${fs}px ${getComputedStyle(spanH).fontFamily}`; return r.getBoundingClientRect().left - hr.left - gctx.measureText(tn.data[i]).actualBoundingBoxLeft; };
      const c1 = inkL(tn.data.indexOf(" on ") + 1), c2 = inkL(tn.data.indexOf(" wafer") + 1);
      indexSub.style.setProperty("--c1", c1.toFixed(1) + "px");
      indexSub.style.setProperty("--c2", (c2 - c1).toFixed(1) + "px");
    }
  };
  fitSpan();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitSpan);
  let spanRaf = 0;
  addEventListener("resize", () => { cancelAnimationFrame(spanRaf); spanRaf = requestAnimationFrame(fitSpan); });
  $("#tlist").innerHTML = LISTED.map(t => {
    const b = BINS[t.stance];
    return `<li><a class="t-item" href="#${t.id}" data-id="${t.id}" style="--bin:${b.css}"><span class="t-die">Die ${dieLabel(t.die)}${dieLoc(t.die)}${lastUpd(t) ? `<span class="t-upd"><span class="t-upd-k">Updated </span>${lastUpd(t).tag}</span>` : ""}</span><span class="t-title">${sentences(t.h2 || t.title)}</span><span class="t-hook">${t.hook}</span><span class="bin">${b.label}</span></a></li>`;
  }).join("") + PROBES.map((p, i) => `<li><div class="t-item probe" data-id="probe${i}" tabindex="0"><span class="t-die">Die ${dieLabel(p.die)}${dieLoc(p.die)}</span><span class="t-title">${p.title}</span><span class="t-hook">${p.hook}</span>${p.note ? `<span class="t-hook t-note">${p.note}</span>` : ""}<span class="bin probe">In probe</span></div></li>`).join("");
  const pins = [
    CONFIG.linkedin && { tag: "in", name: "LinkedIn", handle: "in/andrewrngai", role: "Work and intros.", href: CONFIG.linkedin, ext: 1 },
    CONFIG.instagram && { tag: "ig", name: "Instagram", handle: "@andrew.ngai_", role: "The side channel. Life outside the theses.", href: CONFIG.instagram, ext: 1 },
    CONFIG.echotempoSite && { tag: "et", name: "EchoTempo", handle: "echotempo.github.io", role: "What I’m building.", href: CONFIG.echotempoSite, ext: 1 },
    CONFIG.email && { tag: "@", name: "Email", handle: CONFIG.email, role: "Tell me where I’m wrong.", href: `mailto:${CONFIG.email}` }
  ].filter(Boolean);
  const CHIPKEY = `<svg class="chipkey" viewBox="0 0 26 22"><path d="M1.5 7H5M1.5 11H5M1.5 15H5M21 7h3.5M21 11h3.5M21 15h3.5"/><rect x="5" y="3" width="16" height="16" rx="2.5"/><path class="ar" d="M10 14l6-6M11.2 8H16v4.8"/></svg>`;
  $("#contactLinks").innerHTML = `
    <div class="pinout-head"><span>Pinout</span><span>AN-01 · ${pins.length} I/O<span class="po-extra"> · all pins open</span></span></div>
    <div class="pinout-body" style="--n:${pins.length}">
      <div class="io-pkg" aria-hidden="true">
        <span class="pkg-id">AN-01</span>
        <span class="pkg-name">${CONFIG.name}<small>2640 · Signal grade</small></span>
        <svg class="pkg-beat" viewBox="0 0 600 40" preserveAspectRatio="none"><path class="base" d="M0 20H210l12-12 10 26 12-30 12 26 8-10H600"/><path class="run" d="M0 20H210l12-12 10 26 12-30 12 26 8-10H600"/></svg>
        <span class="pkg-pads">${pins.map(() => "<i></i>").join("")}</span>
      </div>
      <ol class="pins">${pins.map((p, i) => `
        <li><a class="pin" href="${p.href}"${p.ext ? ` target="_blank" rel="noopener"` : ""}>
          <span class="leg" aria-hidden="true"></span>
          <span class="pin-no">${String(i + 1).padStart(2, "0")}</span>
          <span class="pin-tag" aria-hidden="true">${p.tag}</span>
          <span class="pin-id"><b>${p.name}</b><span>${p.handle}</span></span>
          <span class="pin-role">${p.role}</span>
          <span class="pin-go" aria-hidden="true">${CHIPKEY}</span>
        </a></li>`).join("")}
      </ol>
    </div>`;
  const pads = $$("#contactLinks .pkg i");
  $$("#contactLinks .pin").forEach((a, i) => {
    const on = v => () => pads[i] && pads[i].classList.toggle("hot", v);
    a.addEventListener("mouseenter", on(true)); a.addEventListener("mouseleave", on(false));
    a.addEventListener("focus", on(true)); a.addEventListener("blur", on(false));
  });
  if (CONFIG.email) {
    const note = $("#mailNote");
    note.hidden = false;
    note.innerHTML = `Or copy it: <span>${CONFIG.email}</span>`;
  }
}
const ISLE = { A: ["APPS", "#b49cff"], M: ["MODELS", "#ff86c8"], I: ["INFRA", "#59c8ff"], C: ["CHIPS", "#b9c6d3"], E: ["ENERGY", "#ffa04d"], S: ["SECURITY", "#ff6170"], F: ["MONEY", "#69e39a"] };
let readoutIdle = () => {};
function buildMap() {
  const svg = $("#wmap");
  const ds = 24, R = 11.63 * ds, lim = R * 0.955, N = 13;
  const taken = new Map();
  THESES.forEach(t => taken.set(t.die.join(","), { type: "t", t }));
  PROBES.forEach((p, i) => taken.set(p.die.join(","), { type: "p", p, i }));
  let base = "", hits = "";
  for (let i = -N; i <= N; i++) for (let j = -N; j <= N; j++) {
    const x0 = (i - .5) * ds, x1 = (i + .5) * ds, y0 = (j - .5) * ds, y1 = (j + .5) * ds;
    const mr = Math.max(Math.hypot(x0, y0), Math.hypot(x1, y0), Math.hypot(x0, y1), Math.hypot(x1, y1));
    if (mr > (taken.has(i + "," + j) ? R : lim)) continue;
    const rect = `<rect x="${x0 + 1.5}" y="${-y1 + 1.5}" width="${ds - 3}" height="${ds - 3}" rx="1.5"/>`;
    const k = taken.get(i + "," + j);
    if (!k) { base += rect.replace("<rect", `<rect class="wm-die"`); continue; }
    if (k.type === "t") {
      const b = BINS[k.t.stance];
      hits += `<a class="wm-hit" href="#${k.t.id}" data-id="${k.t.id}" style="--bin:${b.css}" aria-label="Die ${dieLabel(k.t.die)}: ${k.t.title} Bin: ${b.label}.">${rect}</a>`;
    } else {
      hits += `<g class="wm-probe-die" data-id="probe${k.i}" tabindex="0" aria-label="Die ${dieLabel(k.p.die)}, in probe: ${k.p.title}"><title>In probe: ${k.p.title}</title>${rect}</g>`;
    }
  }
  const ISL = {};
  {
    const by = {};
    [...THESES, ...PROBES].forEach(t => (by[t.layer] = by[t.layer] || []).push(t.die));
    Object.keys(ISLE).filter(k => by[k]).forEach(k => {
      const xs = by[k].map(q => q[0]), ys = by[k].map(q => q[1]), p = .74;
      const f = { x0: (Math.min(...xs) - p) * ds, x1: (Math.max(...xs) + p) * ds, y0: -(Math.max(...ys) + p) * ds, y1: -(Math.min(...ys) - p) * ds };
      f.cx = (f.x0 + f.x1) / 2;
      ISL[k] = f;
    });
  }
  const fields = Object.entries(ISL).map(([k, f]) => {
    const c = 8, marks = `M${f.x0} ${f.y0 + c}V${f.y0}H${f.x0 + c}M${f.x1 - c} ${f.y0}H${f.x1}V${f.y0 + c}M${f.x1} ${f.y1 - c}V${f.y1}H${f.x1 - c}M${f.x0 + c} ${f.y1}H${f.x0}V${f.y1 - c}`;
    return `<g class="wm-field" data-layer="${k}" style="--lc:${ISLE[k][1]}"><rect x="${f.x0}" y="${f.y0}" width="${f.x1 - f.x0}" height="${f.y1 - f.y0}" rx="5"/><path d="${marks}"/></g>`;
  }).join("");
  svg.innerHTML = `<defs><filter id="wmGlow" x="-40%" y="-120%" width="180%" height="340%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <linearGradient id="wmScan" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#ffe3e6"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><clipPath id="wmGlintClip"></clipPath></defs>
    <circle class="wm-edge" r="${R}" fill="var(--ink-2)"/><circle class="wm-excl" r="${lim}" stroke-dasharray="2 6"/>${base}<g aria-hidden="true">${fields}</g>${hits}
    <circle cx="0" cy="${R}" r="10" fill="var(--ink)"/><path d="M-10 ${R} A10 10 0 0 1 10 ${R}" fill="none" stroke="var(--rule)" stroke-width="2"/>
    <g id="probe" style="transform:translate(0px,0px);opacity:.35"><circle r="19"/><line x1="-34" y1="0" x2="-22" y2="0"/><line x1="22" y1="0" x2="34" y2="0"/><line x1="0" y1="-34" x2="0" y2="-22"/><line x1="0" y1="22" x2="0" y2="34"/></g><g class="wm-isles" aria-hidden="true"></g>`;
  let isleFs = 0;
  function sizeIsles() {
    const k = svg.getBoundingClientRect().width / 620;
    if (!k) return;
    const fs = Math.max(11, 9.5 / k);
    if (Math.abs(fs - isleFs) < .05) return;
    isleFs = fs;
    const nf = fs * 1.15, wrap = svg.querySelector(".wm-isles"), lit = wrap.querySelector(".wm-isle.on");
    const on = lit && lit.dataset.layer, n = v => v.toFixed(1);
    wrap.innerHTML = "";
    Object.entries(ISL).forEach(([L, f]) => {
      const [name, col] = ISLE[L], cx = f.cx, cy = f.y0 - fs * 1.2, y = n(cy + nf * .36);
      const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
      g.setAttribute("class", "wm-isle" + (L === on ? " on" : ""));
      g.dataset.layer = L;
      g.style.setProperty("--lc", col);
      const word = L === "E" ? `ENE<tspan class="wi-flick">R</tspan>GY` : name;
      const T = (c, extra = "") => `<text class="${c}" x="${n(cx)}" y="${y}" font-size="${n(nf)}"${extra}>${word}</text>`;
      g.innerHTML = T("wi-halo") + T("wi-glow", ` filter="url(#wmGlow)"`) + T("wi-t");
      wrap.appendChild(g);
      const bb = g.lastChild.getBBox(), lx = bb.x, rx = bb.x + bb.width;
      let fx = "", top = "";
      if (L === "A") { // a notification ping pulses out
        const bx = n(rx + fs * .75), by = n(cy - fs * .55);
        fx = `<circle class="wi-ping" cx="${bx}" cy="${by}" r="${n(fs * .62)}"/><circle class="wi-dot" cx="${bx}" cy="${by}" r="${n(fs * .3)}"/>`;
      }
      if (L === "M") { // three nodes fire in turn
        const ny = cy - fs * 1.05, s = fs * 1.1;
        fx = `<path class="wi-link" d="M${n(cx - s)} ${n(ny)}L${n(cx)} ${n(ny - fs * .35)}L${n(cx + s)} ${n(ny)}"/>` +
          [[-s, 0], [0, -fs * .35], [s, 0]].map(([dx, dy], i) => `<circle class="wi-node" style="--d:${i * .5}s" cx="${n(cx + dx)}" cy="${n(ny + dy)}" r="${n(fs * .2)}"/>`).join("");
      }
      if (L === "I") { // LEDs chase underneath
        for (let i = 0; i < 5; i++) fx += `<rect class="wi-led" style="--d:${(i * .2).toFixed(1)}s" x="${n(cx - fs * 1.6 + i * fs * .75)}" y="${n(cy + fs * .75)}" width="${n(fs * .45)}" height="${n(fs * .2)}" rx=".8"/>`;
      }
      if (L === "C") { // pins blink like a chip under test
        for (let x = lx + 1, i = 0; x < rx - 1; x += fs * .62, i++) [[cy - fs * .95, 0], [cy + fs * .62, 1.4]].forEach(([py, d]) =>
          fx += `<rect class="wi-pin" style="--d:${(i * .14 + d).toFixed(2)}s" x="${n(x)}" y="${n(py)}" width="${n(fs * .2)}" height="${n(fs * .3)}"/>`);
      }
      if (L === "E") { // the sign flickers and its bolts surge
        const s = fs / 11, bolt = (x, d) => `<path class="wi-bolt" style="--d:${d}s" d="M${n(x + 3 * s)} ${n(cy - 7 * s)}L${n(x - 2 * s)} ${n(cy + s)}H${n(x + s)}L${n(x - s)} ${n(cy + 7 * s)}L${n(x + 4 * s)} ${n(cy - s)}H${n(x + s)}Z"/>`;
        fx = bolt(lx - fs * .75, 0) + bolt(rx + fs * .55, 1.1);
      }
      if (L === "S") { // a scan line sweeps inside the brackets
        const c = fs * .45, x0 = lx - fs * .5, x1 = rx + fs * .5, y0 = cy - fs, y1 = cy + fs * .8;
        fx = `<path class="wi-brk" d="M${n(x0)} ${n(y0 + c)}V${n(y0)}H${n(x0 + c)}M${n(x1 - c)} ${n(y0)}H${n(x1)}V${n(y0 + c)}M${n(x1)} ${n(y1 - c)}V${n(y1)}H${n(x1 - c)}M${n(x0 + c)} ${n(y1)}H${n(x0)}V${n(y1 - c)}"/>` +
          "";
        g.insertAdjacentHTML("afterbegin", `<rect class="wi-scan" filter="url(#wmGlow)" style="--sy:${n(y1 - y0 - 6)}px" x="${n(x0 + 2)}" y="${n(y0 + 2)}" width="${n(x1 - x0 - 4)}" height="1.6"/>`);
      }
      if (L === "F") { // a glint slides across, and two sparkles twinkle
        const star = (x, yy, r, d) => `<path class="wi-spark" style="--d:${d}s" d="M${n(x)} ${n(yy - r)}Q${n(x)} ${n(yy)} ${n(x + r)} ${n(yy)}Q${n(x)} ${n(yy)} ${n(x)} ${n(yy + r)}Q${n(x)} ${n(yy)} ${n(x - r)} ${n(yy)}Q${n(x)} ${n(yy)} ${n(x)} ${n(yy - r)}Z"/>`;
        fx = star(rx + fs * .3, cy - fs * .7, fs * .38, 0) + star(lx - fs * .25, cy + fs * .4, fs * .26, 1.2);
        svg.querySelector("#wmGlintClip").innerHTML = T("wi-clip").replace("<text", `<text style="font-family:var(--label);font-weight:800;letter-spacing:.14em;text-anchor:middle"`);
        const gx = lx - fs * 1.4, w = fs * .8, sk = fs * .5;
        top = `<g clip-path="url(#wmGlintClip)"><path class="wi-glint" style="--gx:${n(bb.width + fs * 2.6)}px" d="M${n(gx + sk)} ${n(cy - nf)}h${n(w)}L${n(gx + w)} ${n(cy + nf)}h${n(-w)}Z"/></g>`;
      }
      g.insertAdjacentHTML("beforeend", `<g class="wi-fx" filter="url(#wmGlow)">${fx}</g>${top}`);
    });
  }
  sizeIsles();
  if (document.fonts) document.fonts.ready.then(() => { isleFs = 0; sizeIsles(); });
  if (window.ResizeObserver) new ResizeObserver(sizeIsles).observe(svg);
  const probe = $("#probe"), readout = $("#readout"), tag = $("#dieTag"), wm = $(".wafermap"), decho = $("#dieEcho");
  const grid = $(".index-grid"), col = $(".map-col"), line = $("#linkLine");
  let idle = readout.innerHTML;
  const idle0 = idle;
  readoutIdle = html => { idle = html || idle0; if (!active) readout.innerHTML = idle; };
  const desktop = () => getComputedStyle(col).position === "sticky";
  let active = null, alignTimer = 0, offTimer = 0;
  const info = id => {
    const isProbe = id.startsWith("probe");
    const t = isProbe ? PROBES[+id.slice(5)] : byId[id];
    return { t, isProbe, css: isProbe ? "var(--faint)" : BINS[t.stance].css, bin: isProbe ? "In probe" : BINS[t.stance].label, spec: isProbe ? { pose: "sleep", name: "Snoozing" } : t.echo };
  };
  const dieEl = id => $(`#wmap [data-id="${id}"] rect`);
  const itemEl = id => $(`.t-item[data-id="${id}"]`);
  let echoFor = null;
  function showTag(id) {
    const { t, isProbe, css, bin, spec } = info(id), d = dieEl(id);
    if (!d) return;
    const wr = wm.getBoundingClientRect(), dr = d.getBoundingClientRect(), cx = dr.left + dr.width / 2 - wr.left;
    if (echoFor !== id) {
      echoFor = id;
      decho.innerHTML = echo(spec);
      decho.classList.remove("land"); void decho.offsetWidth; decho.classList.add("land");
    }
    const pw = decho.offsetWidth, ph = pw * 138 / 132;
    const pTop = dr.top - wr.top + dr.height * .35 - ph * .96;
    decho.style.left = (cx - pw / 2) + "px";
    decho.style.top = pTop + "px";
    decho.classList.add("show");
    tag.style.setProperty("--bin", css);
    tag.innerHTML = `<span class="dt-row"><span>Die ${dieLabel(t.die)}</span><span class="bin${isProbe ? " probe" : ""}" style="--bin:${css}">${bin}</span></span><b class="dt-t">${t.h2 ? sentences(t.h2) : t.title}</b><span class="dt-go">${isProbe ? "Still testing this one." : `${spec.name} Echo is on it. Click the die to open.`}</span>`;
    const w = tag.offsetWidth, h = tag.offsetHeight;
    const left = Math.max(-8, Math.min(wr.width - w + 8, cx - w / 2));
    let top = pTop - h - 4;
    if (top < -24) top = dr.bottom - wr.top + 12;
    tag.style.left = left + "px";
    tag.style.top = top + "px";
    tag.classList.add("show");
  }
  function drawLine() {
    if (!active || !desktop()) { line.innerHTML = ""; return; }
    const d = dieEl(active), it = itemEl(active);
    if (!d || !it) { line.innerHTML = ""; return; }
    const gr = grid.getBoundingClientRect(), dr = d.getBoundingClientRect(), tr = it.querySelector(".t-title").getBoundingClientRect();
    const x1 = dr.right - gr.left, y1 = dr.top + dr.height / 2 - gr.top;
    const zm = zoom(), x2 = it.getBoundingClientRect().left - 17 * zm - gr.left, y2 = tr.top + Math.min(tr.height / 2, 20 * zm) - gr.top;
    const mx = x1 + (x2 - x1) * .55;
    const path = `M${x1.toFixed(1)} ${y1.toFixed(1)} C${mx.toFixed(1)} ${y1.toFixed(1)} ${mx.toFixed(1)} ${y2.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
    line.style.setProperty("--bin", info(active).css);
    line.innerHTML = `<path class="ll-glow" d="${path}"/><path class="ll" d="${path}"/><circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="3"/><circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="4.5"/>`;
  }
  function align(id) {
    const it = itemEl(id), d = dieEl(id);
    if (!it || !d || !desktop()) return;
    const tr = it.querySelector(".t-title").getBoundingClientRect(), dr = d.getBoundingClientRect();
    const delta = tr.top + Math.min(tr.height / 2, 20 * zoom()) - (dr.top + dr.height / 2);
    const stick = parseFloat(getComputedStyle(col).top) || 0, gr = grid.getBoundingClientRect();
    const minY = scrollY + gr.top - stick, maxY = scrollY + gr.bottom - stick - col.offsetHeight;
    glide(Math.max(minY, Math.min(maxY, scrollY + delta)));
  }
  let tween = 0, gliding = false;
  const root = document.documentElement;
  const stopGlide = () => { if (!gliding) return; gliding = false; cancelAnimationFrame(tween); root.style.scrollBehavior = ""; };
  ["wheel", "touchstart", "keydown"].forEach(ev => addEventListener(ev, stopGlide, { passive: true }));
  function glide(target) {
    stopGlide();
    const start = scrollY, dist = target - start;
    if (Math.abs(dist) < 6) return;
    root.style.scrollBehavior = "auto";
    if (calm) { window.scrollTo(0, target); root.style.scrollBehavior = ""; return; }
    const dur = Math.min(720, 300 + Math.abs(dist) * .22), t0 = performance.now();
    gliding = true;
    const step = now => {
      if (!gliding) return;
      const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      window.scrollTo(0, start + dist * e);
      if (k < 1) tween = requestAnimationFrame(step); else stopGlide();
    };
    tween = requestAnimationFrame(step);
  }
  function activate(id, on, from) {
    clearTimeout(alignTimer);
    if (!on) {
      clearTimeout(offTimer);
      offTimer = setTimeout(() => {
        active = null;
        $$(".wm-hit, .t-item, .wm-probe-die").forEach(el => el.classList.remove("on", "scan"));
        svg.querySelectorAll(".wm-isle, .wm-field").forEach(g => g.classList.remove("on"));
        readout.innerHTML = idle; probe.style.opacity = ".35"; tag.classList.remove("show"); line.innerHTML = "";
        decho.classList.remove("show"); echoFor = null;
      }, 120);
      return;
    }
    clearTimeout(offTimer);
    const changed = active !== id;
    active = id;
    const { t, isProbe, bin } = info(id);
    $$(".wm-hit, .t-item, .wm-probe-die").forEach(el => el.classList.toggle("on", el.dataset.id === id));
    svg.querySelectorAll(".wm-isle, .wm-field").forEach(g => g.classList.toggle("on", g.dataset.layer === t.layer));
    if (changed && from === "die") {
      const it = itemEl(id);
      if (it) { it.classList.remove("scan"); void it.offsetWidth; it.classList.add("scan"); }
    }
    probe.style.transform = `translate(${t.die[0] * ds}px,${-t.die[1] * ds}px)`;
    probe.style.opacity = "1";
    readout.innerHTML = `<b>${t.title}</b><br>${t.hook}`;
    showTag(id);
    drawLine();
    if (from === "die") alignTimer = setTimeout(() => align(id), 160);
  }
  $$(".wm-hit, .wm-probe-die").forEach(el => {
    const id = el.dataset.id;
    el.addEventListener("mouseenter", () => activate(id, true, "die"));
    el.addEventListener("mouseleave", () => activate(id, false));
    el.addEventListener("focus", () => activate(id, true, "focus"));
    el.addEventListener("blur", () => activate(id, false));
  });
  const canHover = matchMedia("(hover: hover)").matches;
  $$(".t-item").forEach(el => {
    const id = el.dataset.id;
    if (canHover) {
      el.addEventListener("mouseenter", () => activate(id, true, "list"));
      el.addEventListener("mouseleave", () => activate(id, false));
    }
    el.addEventListener("focus", () => activate(id, true, "list"));
    el.addEventListener("blur", () => activate(id, false));
    if (el.tagName === "A") el.addEventListener("click", e => {
      if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      if (location.hash.slice(1) === id) route(); else location.hash = id;
    });
  });
  let raf = 0;
  const follow = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { if (active) { drawLine(); showTag(active); } }); };
  addEventListener("scroll", follow, { passive: true });
  addEventListener("resize", follow);
}
const memo = $("#memo");
const BASE_TITLE = document.title;
const tabTitle = s => { const d = document.createElement("textarea"); d.innerHTML = plain(s); return `${BASE_TITLE} · ${d.value.trim()}`; };
let memoId = null, lastFocus = null, memoKeys = null, markMore = () => {}, refitWired = () => {}, refitSlides = () => {}, dropLift = () => {};
const plain = s => s.replace(/<[^>]+>/g, "").replace(/\s*\|\s*/g, " ");
const phrases = (txt, tail = "") => {
  const bits = txt.replace(/—(?!\|)/g, "⁠—⁠").split("|");
  return bits.map((b, i) => {
    const joint = i === 0 ? "" : /\s$/.test(bits[i - 1]) || /^\s/.test(b) ? " " : "<wbr>";
    return `${joint}<span class="ph">${b.trim()}${i === bits.length - 1 ? tail : ""}</span>`;
  }).join("");
};
const sentences = (txt, tail = "") => {
  const ss = txt.split(/(?<=[.!?…])(?:\s*\|\s*|\s+)(?=[A-Z“"])/);
  return ss.map((x, i) => `<span class="sen">${phrases(x, i === ss.length - 1 ? tail : "")}</span>`).join(" ");
};
const tidySignal = html => html
  .replace(/<blockquote class="pull">([\s\S]*?)<\/blockquote>/g, (m, q) => {
    const n = plain(q).length;
    return `<blockquote class="pull ${n > 80 ? "q-l" : n > 48 ? "q-m" : "q-s"}"><span class="qo" aria-hidden="true">“</span>${phrases(q, '<span class="qc" aria-hidden="true">”</span>')}</blockquote>`;
  })
  .replace(/<p class="claim">([\s\S]*?)<\/p>/g, (m, c) => `<p class="claim">${sentences(c)}</p>`);
const typeSrc = new WeakMap();
function setType(root) {
  $$(".slide h2, blockquote.pull, p.claim", root).forEach(el => {
    if (!typeSrc.has(el)) typeSrc.set(el, el.innerHTML);
    el.innerHTML = typeSrc.get(el);
    const ph = $$(".ph", el), n = ph.length;
    if (n < 2 || n > 12) return;
    const cs = getComputedStyle(el);
    const W = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    if (!(W > 0)) return;
    const probe = document.createElement("span");
    probe.style.cssText = "white-space:pre;display:inline-block";
    probe.textContent = " ";
    el.appendChild(probe);
    const sp = probe.getBoundingClientRect().width;
    probe.remove();
    const w = ph.map(p => p.getBoundingClientRect().width);
    const gap = ph.map((p, i) => (i && p.previousSibling && p.previousSibling.nodeName === "WBR" ? 0 : sp));
    const senStart = ph.map((p, i) => i > 0 && p.parentNode.classList.contains("sen") && p === p.parentNode.querySelector(".ph"));
    const senEnd = ph.map(p => ph.indexOf(p.parentNode.classList.contains("sen") ? [...p.parentNode.querySelectorAll(".ph")].pop() : p));
    let best = null;
    for (let mask = 0; mask < 1 << (n - 1); mask++) {
      const lines = [];
      let cur = [0];
      for (let i = 1; i < n; i++) {
        if (mask & (1 << (i - 1))) { lines.push(cur); cur = [i]; } else cur.push(i);
      }
      lines.push(cur);
      let ok = true, cost = 0;
      const lw = lines.map(l => {
        const x = l.reduce((s, i, k) => s + w[i] + (k ? gap[i] : 0), 0);
        if (l.length > 1 && x > W + .5) ok = false;
        l.slice(1).forEach(i => { if (senStart[i]) cost += senEnd[i] > l[l.length - 1] ? 2 : .1; });
        return Math.min(x, W);
      });
      if (!ok) continue;
      const top = Math.max(...lw);
      lw.forEach((x, k) => {
        const s = (top - x) / W;
        cost += (k === lw.length - 1 ? .5 : 1) * s * s;
      });
      cost += .08 * lines.length + (1 - top / W) ** 2;
      if (!best || cost < best.cost - 1e-9) best = { cost, lines, lw };
    }
    if (!best || best.lines.length < 2 && best.lw[0] < W) return;
    const qo = $(".qo", el);
    el.innerHTML = (qo ? qo.outerHTML : "") + best.lines.map((l, k) =>
      `<span class="ln${l.length === 1 && best.lw[k] >= W ? " wide" : ""}">${l.map((i, j) => (j ? (gap[i] ? " " : "") : "") + ph[i].innerHTML).join("")}</span>`
    ).join("<br>");
  });
}
const lastUpd = t => (t.updates && t.updates.length ? t.updates[t.updates.length - 1] : null);
const shareUrl = id => `${location.origin}/t/${id}/`;
async function shareThesis(t, btn) {
  const url = shareUrl(t.id);
  if (navigator.share && matchMedia("(pointer: coarse)").matches) {
    try { await navigator.share({ title: plain(t.title), url }); } catch (e) {}
    return;
  }
  let ok = false;
  try { await navigator.clipboard.writeText(url); ok = true; } catch (e) {
    const ta = Object.assign(document.createElement("textarea"), { value: url });
    ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;opacity:0";
    document.body.appendChild(ta); ta.select();
    try { ok = document.execCommand("copy"); } catch (e2) {}
    ta.remove();
  }
  shareToast(btn, ok ? "Link copied" : "Couldn’t copy the link", ok ? `Opens on die ${dieLabel(t.die)}` : url);
}
function shareToast(btn, head, sub) {
  let el = $("#shareToast");
  if (!el) {
    el = Object.assign(document.createElement("div"), { id: "shareToast", className: "share-toast" });
    el.setAttribute("role", "status");
    document.body.appendChild(el);
  }
  el.innerHTML = `<b>${head}</b><span>${sub}</span>`;
  el.classList.remove("on");
  const r = btn.getBoundingClientRect(), w = el.offsetWidth;
  el.style.left = `${Math.max(12, Math.min(innerWidth - w - 12, r.left + r.width / 2 - w / 2))}px`;
  el.style.top = `${r.bottom + 10}px`;
  requestAnimationFrame(() => el.classList.add("on"));
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove("on"), 2400);
}
const wiredLinks = (t, cls) => wiresOf(t.id).map(o => { const u = byId[o]; return `<a class="${cls}" href="#${o}" style="--bin:${BINS[u.stance].css}"><i aria-hidden="true"></i>${u.short}</a>`; }).join("");
const SHARE_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5"/><path d="M5 12v6.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V12"/></svg>`;
function memoHTML(t) {
  const b = BINS[t.stance];
  const u = lastUpd(t);
  const idx = LISTED.indexOf(t);
  const next = LISTED[(idx + 1) % LISTED.length];
  const wired = wiresOf(t.id).length;
  return `<div class="memo-head" style="--bin:${b.css}">
      <button class="btn memo-close" id="memoClose" type="button">Close</button>
      <div class="memo-meta"><span class="m-die">Die ${dieLabel(t.die)}&nbsp;&nbsp;<span class="bin">${b.label}</span>${u ? `<button type="button" class="m-upd" id="memoUpdBtn" aria-expanded="false" aria-controls="memoUpd">Updated ${u.tag}</button>` : ""}</span><span class="m-title" id="memoTitle">${t.title}</span></div>
      <div class="memo-prog" aria-hidden="true"><i class="on"></i><i></i><i></i></div>
      <button class="btn memo-share" id="memoShare" type="button" title="Share this thesis">${SHARE_ICON}<span class="ms-l" aria-live="polite">Share</span></button>
      <div class="memo-src">
        <button class="btn memo-src-btn" id="memoSrcBtn" type="button" aria-expanded="false" aria-controls="memoSrc">Receipts <span class="memo-src-n">${t.receipts.length}</span></button>
        <div class="memo-src-panel" id="memoSrc" hidden>
          <p class="memo-src-k">Receipts for this thesis</p>
          <ul>${t.receipts.map(([l, h]) => `<li><a href="${h}" target="_blank" rel="noopener">${l}</a></li>`).join("")}</ul>
        </div>
      </div>
      ${u ? `<div class="memo-upd-panel" id="memoUpd" hidden><p class="upd-k">What changed</p><ul>${t.updates.slice().reverse().map(x => `<li><b>Updated ${x.tag} · ${x.on}</b><span>${x.why}</span>${x.was ? `<span class="upd-was">${x.was}</span>` : ""}</li>`).join("")}</ul></div>` : ""}
    </div>
    <div class="memo-body" style="--bin:${b.css}">
      <div class="slides" id="slides" tabindex="0" aria-label="Thesis slides. Use the arrow keys to move between them.">
        <section class="slide" aria-label="Slide 1 of 3, the signal">
          <p class="slide-k">The signal</p>
          <h2>${sentences(t.h2 || t.title)}</h2>
          <div class="ref"><span class="ref-k">Reference design</span><a href="${t.ref.href}" target="_blank" rel="noopener">${t.ref.label}</a></div>
          ${tidySignal(t.signal)}
        </section>
        <section class="slide" aria-label="Slide 2 of 3, my take">
          <p class="slide-k">My take</p>
          <ol class="takes">${t.takes.map(([h, p]) => `<li><b>${h}</b><span>${p}</span></li>`).join("")}</ol>
        </section>
        <section class="slide" aria-label="Slide 3 of 3, the bet">
          <p class="slide-k">The bet</p>
          <p class="bet${t.bet.replace(/<[^>]+>/g, "").length > 480 ? " long" : ""}">${t.bet}</p>
          <div class="wrong"><b>I’m wrong if</b>${t.wrong}</div>
          ${wired ? `<nav class="wired" aria-label="Wired to"><p class="wd-k">Wired to</p>${wiredLinks(t, "wd-a")}</nav>` : ""}
          <button class="btn memo-share memo-share-end" type="button">${SHARE_ICON}<span class="ms-l" aria-live="polite">Share this thesis</span></button>
          <div class="bet-row"><figure class="bet-echo">${echo(t.echo)}<figcaption>${t.echo.name} Echo</figcaption></figure>${t.extraCta ? `<div class="ctas">${t.extraCta}</div>` : ""}${watchLink(t.id)}${modelLink(t.id)}<p class="memo-note">${t.note || "Not investment advice."}</p></div>
        </section>
      </div>
      <button class="slides-more" id="slidesMore" type="button" tabindex="-1" aria-hidden="true" hidden>More <span>↓</span></button>
      <button class="slides-more slides-fig" id="slidesFig" type="button" tabindex="-1" aria-hidden="true" hidden>Figure <span>↑</span></button>
      <div class="viz-pane">${VIZ[t.viz]()}</div>
    </div>
    <div class="memo-foot">
      <button class="btn" id="memoPrev" type="button">Back</button>
      <span class="count" id="memoCount">1 of 3</span>
      ${wired ? `<nav class="mf-wired" id="memoWired" aria-label="Wired to" hidden><span class="mf-k">Wired to</span>${wiredLinks(t, "mf-a")}</nav>` : ""}
      <a class="btn memo-ask" href="#contact">Tell me I’m wrong</a>
      <button class="btn primary" id="memoNext" type="button" data-next="${next.id}">Next</button>
    </div>`;
}
function freezeSvg(s) {
  if (!s.pauseAnimations) return;
  s.pauseAnimations();
  const at = parseFloat(s.dataset.freezeAt);
  try { s.setCurrentTime(isNaN(at) ? s.getCurrentTime() : at); } catch (e) {}
}
function hideStuckMovers(root) {
  setTimeout(() => $$("animateMotion", root).forEach(a => {
    const el = a.parentNode, m = el.getCTM && el.getCTM(), pm = el.parentNode.getCTM && el.parentNode.getCTM();
    if (m && pm && Math.abs(m.e - pm.e) < .01 && Math.abs(m.f - pm.f) < .01) el.style.visibility = "hidden";
  }), 700);
}
function shapeSvgs(root) {
  $$(".viz .frame svg[viewBox]", root).forEach(s => {
    if (s.parentElement.classList.contains("frame") || s.closest("[data-flex]") || s.style.aspectRatio) return;
    const vb = s.viewBox.baseVal;
    if (vb && vb.width && vb.height) s.style.aspectRatio = `${vb.width} / ${vb.height}`;
  });
}
function sizePane(root) {
  const mb = $(".memo-body", root), pane = $(".viz-pane", root);
  if (!mb || !pane) return;
  if (!matchMedia("(max-width: 860px)").matches || matchMedia("(orientation: landscape) and (max-height: 520px)").matches) { mb.style.removeProperty("grid-template-rows"); return; }
  const H = innerHeight, cap = Math.round(H * .48), soft = H * .34;
  mb.style.gridTemplateRows = `${cap}px minmax(0,1fr)`;
  const ps = getComputedStyle(pane), padY = parseFloat(ps.paddingTop) + parseFloat(ps.paddingBottom);
  let need = 0;
  $$(".viz .frame", pane).forEach(fr => {
    const body = fr.firstElementChild, capEl = fr.querySelector(":scope > .cap");
    if (!body) return;
    const capH = capEl && capEl !== body ? capEl.getBoundingClientRect().height + 10 : 0;
    let h;
    if (body.matches("svg")) { const vb = body.viewBox && body.viewBox.baseVal; h = Math.min(soft, vb && vb.width ? fr.clientWidth * vb.height / vb.width : soft); }
    else if (body.matches("[data-flex]")) h = soft;
    else {
      ["transform", "transform-origin", "width", "height", "align-self"].forEach(k => body.style.removeProperty(k));
      body.style.height = "auto"; body.style.alignSelf = "start";
      h = body.getBoundingClientRect().height;
      body.style.removeProperty("height"); body.style.removeProperty("align-self");
    }
    need = Math.max(need, h + capH);
  });
  const rows = Math.round(Math.max(Math.min(220, cap), Math.min(cap, need + padY + 4)));
  mb.style.gridTemplateRows = `${rows}px minmax(0,1fr)`;
}
function fitFrames(root) {
  $$(".viz .frame", root).forEach(fr => {
    const body = fr.firstElementChild;
    if (!body || body.matches("svg, .cap, [data-flex]")) return;
    ["transform", "transform-origin", "width", "height", "align-self"].forEach(k => body.style.removeProperty(k));
    const slot = body.getBoundingClientRect().height;
    const natural = () => {
      body.style.height = "auto"; body.style.alignSelf = "start";
      const h = body.getBoundingClientRect().height;
      body.style.removeProperty("height"); body.style.removeProperty("align-self");
      return h;
    };
    let need = natural();
    if (!slot || need <= slot + 1) return;
    let s = 1;
    const floor = innerWidth < 600 ? .42 : innerHeight < 520 ? .3 : .5;
    for (let k = 0; k < 4; k++) {
      s = Math.max(floor, Math.min(1, slot / need));
      body.style.width = (100 / s).toFixed(3) + "%";
      need = natural();
    }
    s = Math.max(floor, Math.min(1, slot / need));
    body.style.width = "";
    const asIs = natural(), s2 = Math.min(1, slot / asIs);
    if (need * s > slot + 1 || s2 > s) {
      body.style.height = (slot / s2).toFixed(1) + "px";
      body.style.transformOrigin = "50% 0";
      body.style.transform = `scale(${s2.toFixed(4)})`;
      return;
    }
    body.style.width = (100 / s).toFixed(3) + "%";
    body.style.height = (slot / s).toFixed(1) + "px";
    body.style.transformOrigin = "0 0";
    body.style.transform = `scale(${s.toFixed(4)})`;
  });
}
function fitPkg(root) {
  const pkg = $(".pkg", root), rot = $(".pkg-rot", root);
  if (!pkg || !rot) return;
  pkg.style.removeProperty("padding-top"); rot.style.removeProperty("--ps");
  if (innerWidth > 860) return;
  const ps = Math.max(.3, Math.min(.62, pkg.clientWidth / 312 * .92, pkg.clientHeight / 273 * .88));
  rot.style.setProperty("--ps", ps.toFixed(3));
  pkg.style.paddingTop = (111 * ps).toFixed(1) + "px";
}
const hugPills = root => root.querySelectorAll(".hug").forEach(g => {
  const t = g.querySelector("text"), r = g.querySelector("rect"), x = +t.getAttribute("x"), pad = 15, max = +g.dataset.max || Infinity;
  t.removeAttribute("textLength"); t.removeAttribute("lengthAdjust");
  const w = t.getComputedTextLength();
  if (!w) return;
  if (x + w + pad > max) { t.setAttribute("textLength", max - x - pad); t.setAttribute("lengthAdjust", "spacingAndGlyphs"); }
  r.setAttribute("width", Math.ceil(Math.min(x + w + pad, max)));
});
const fitViz = root => { setType(root); shapeSvgs(root); sizePane(root); fitFrames(root); fitPkg(root); hugPills(root); };
let fitRaf = 0;
let liftW = innerWidth;
addEventListener("resize", () => { if (memo.hidden) return; if (innerWidth !== liftW) { liftW = innerWidth; dropLift(); } cancelAnimationFrame(fitRaf); fitRaf = requestAnimationFrame(() => { fitViz(memo); refitSlides(); refitWired(); }); });
function track(name, title, tries = 0) {
  const gc = window.goatcounter;
  if (gc && gc.count) { try { gc.count({ path: name, title, event: true }); } catch (e) {} return; }
  if (tries < 20) setTimeout(() => track(name, title, tries + 1), 500);
}
let lastTracked = "";
const trackOnce = (name, title) => { if (name === lastTracked) return; lastTracked = name; track(name, title); };
function openMemo(id) {
  if (!vizReady) {
    loadViz().then(() => { if (decodeURIComponent(location.hash.slice(1)) === id) openMemo(id); }, () => {});
    return;
  }
  const t = byId[id];
  if (!t) return;
  trackOnce(`thesis/${id}`, t.title);
  if (memo.hidden) lastFocus = document.activeElement;
  memoId = id;
  document.title = tabTitle(t.title);
  dropLift = () => {};
  memo.classList.remove("reading");
  memo.innerHTML = memoHTML(t);
  memo.hidden = false;
  if (VIZ_INIT[t.viz]) VIZ_INIT[t.viz](memo);
  fitViz(memo);
  if (document.fonts && document.fonts.status !== "loaded") document.fonts.ready.then(() => { if (!memo.hidden) { fitViz(memo); markMore(); } });
  if (calm || motionPaused) $$("svg", memo).forEach(freezeSvg);
  hideStuckMovers(memo);
  document.documentElement.style.overflow = "hidden";
  if (wafer) wafer.hold(true);
  const slides = $("#slides"), viz = $(".viz", memo), prev = $("#memoPrev"), next = $("#memoNext"), count = $("#memoCount"), prog = $$(".memo-prog i", memo);
  const nextT = byId[next.dataset.next];
  let step = 0;
  const set = s => {
    if (s === step) return;
    step = s;
    dropLift();
    if (viz) viz.dataset.step = s;
    setTimeout(() => { if (!memo.hidden) { fitViz(memo); markMore(); } }, 650);
    prog.forEach((p, i) => p.classList.toggle("on", i < s));
    count.textContent = `${s} of 3`;
    prev.disabled = s === 1;
    next.textContent = s === 3 ? (innerWidth < 600 ? "Next thesis" : `Next thesis: ${nextT.short}`) : "Next";
    fitWired();
  };
  const wiredBar = $("#memoWired"), foot = $(".memo-foot", memo);
  function fitWired() {
    if (!wiredBar) return;
    wiredBar.hidden = step !== 3;
    if (wiredBar.hidden) return;
    const links = $$(".mf-a", wiredBar);
    links.forEach(a => (a.hidden = false));
    for (let i = links.length - 1; i >= 0 && foot.scrollWidth > foot.clientWidth + 1; i--) links[i].hidden = true;
    wiredBar.hidden = links.every(a => a.hidden);
  }
  refitWired = fitWired;
  set(1);
  let goT = 0, touched = false;
  ["pointerdown", "wheel", "touchstart"].forEach(ev => slides.addEventListener(ev, () => { touched = true; }, { passive: true }));
  const go = s => {
    touched = false;
    dropLift();
    slides.scrollTo({ left: (s - 1) * slides.clientWidth, behavior: calm ? "auto" : "smooth" });
    clearTimeout(goT);
    goT = setTimeout(() => { if (!memo.hidden && !touched && Math.round(slides.scrollLeft / slides.clientWidth) + 1 !== s) slides.scrollTo({ left: (s - 1) * slides.clientWidth, behavior: "auto" }); }, 1100);
  };
  slides.addEventListener("scroll", () => { set(Math.min(3, Math.max(1, Math.round(slides.scrollLeft / slides.clientWidth) + 1))); markMore(); }, { passive: true });
  const slideEls = $$(".slide", slides), more = $("#slidesMore");
  const cur = () => slideEls[step - 1];
  markMore = () => {
    if (memo.hidden) return;
    slideEls.forEach(s => s.classList.toggle("more", s.scrollHeight - s.clientHeight - s.scrollTop > 28));
    more.hidden = !cur().classList.contains("more");
  };
  const pane = $(".viz-pane", memo), figBtn = $("#slidesFig");
  let lift = 0;
  const stacked = () => matchMedia("(max-width: 860px)").matches && !matchMedia("(orientation: landscape) and (max-height: 520px)").matches;
  const setLift = px => {
    px = Math.max(0, Math.round(px));
    if (px === lift) return;
    lift = px;
    slides.style.marginTop = px ? `${-px}px` : "";
    memo.classList.toggle("reading", px > 0);
    figBtn.hidden = !px;
  };
  dropLift = () => setLift(0);
  const readLift = s => {
    if (!lift) {
      if (s.scrollTop < 16 || !stacked()) return;
      const want = Math.min(pane.getBoundingClientRect().height, s.scrollHeight - s.clientHeight - 40);
      if (want >= 80) setLift(want);
    } else if (s.scrollTop <= 2 || !stacked()) setLift(0);
  };
  slideEls.forEach(s => s.addEventListener("scroll", () => { markMore(); if (s === cur()) readLift(s); }, { passive: true }));
  more.addEventListener("click", () => cur().scrollBy({ top: cur().clientHeight * .8, behavior: calm ? "auto" : "smooth" }));
  figBtn.addEventListener("click", () => cur().scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" }));
  const over = s => s.scrollHeight - s.clientHeight > 28;
  const fitSlides = () => {
    if (memo.hidden) return;
    const wide = matchMedia("(min-width: 861px) and (min-height: 561px)").matches;
    slideEls.forEach(s => {
      const was = s.classList.contains("fit2") ? 2 : s.classList.contains("fit1") ? 1 : 0;
      s.classList.remove("fit1", "fit2");
      if (was) setType(s);
      if (!wide || !over(s)) return;
      s.classList.add("fit1"); setType(s);
      if (over(s)) { s.classList.replace("fit1", "fit2"); setType(s); }
    });
    markMore();
  };
  requestAnimationFrame(fitSlides);
  setTimeout(fitSlides, 700);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitSlides);
  refitSlides = fitSlides;
  const srcBtn = $("#memoSrcBtn"), srcPanel = $("#memoSrc");
  const updBtn = $("#memoUpdBtn"), updPanel = $("#memoUpd");
  const setUpd = open => { if (!updPanel) return; updPanel.hidden = !open; updBtn.setAttribute("aria-expanded", String(open)); };
  const setSrc = open => { srcPanel.hidden = !open; srcBtn.setAttribute("aria-expanded", String(open)); if (open) setUpd(false); };
  srcBtn.addEventListener("click", () => setSrc(srcPanel.hidden));
  [...memo.children].forEach(el => el.addEventListener("click", e => { if (!srcPanel.hidden && !e.target.closest(".memo-src")) setSrc(false); }));
  if (updPanel) {
    updBtn.addEventListener("click", () => { setUpd(updPanel.hidden); if (!updPanel.hidden) setSrc(false); });
    [...memo.children].forEach(el => el.addEventListener("click", e => { if (!updPanel.hidden && !e.target.closest(".m-upd, .memo-upd-panel")) setUpd(false); }));
  }
  prev.addEventListener("click", () => step > 1 && go(step - 1));
  next.addEventListener("click", () => (step < 3 ? go(step + 1) : (location.hash = nextT.id)));
  $("#memoClose").addEventListener("click", () => closeMemo(true));
  $$(".memo-share", memo).forEach(b => b.addEventListener("click", () => shareThesis(t, b)));
  if (memoKeys) document.removeEventListener("keydown", memoKeys);
  memoKeys = e => {
    if (memo.hidden || (theater && !theater.hidden)) return;
    if (e.key === "Escape" && !srcPanel.hidden) { setSrc(false); srcBtn.focus(); }
    else if (e.key === "Escape" && updPanel && !updPanel.hidden) { setUpd(false); updBtn.focus(); }
    else if (e.key === "Escape") closeMemo(true);
    else if (e.target === slides && ["ArrowDown", "ArrowUp", "PageDown", "PageUp", " ", "Home", "End"].includes(e.key)) {
      e.preventDefault();
      const s = cur(), page = s.clientHeight * .85, line = 60;
      const by = { ArrowDown: line, ArrowUp: -line, PageDown: page, " ": e.shiftKey ? -page : page, PageUp: -page, Home: -s.scrollHeight, End: s.scrollHeight }[e.key];
      s.scrollBy({ top: by, behavior: calm ? "auto" : "smooth" });
    }
    else if (e.key === "ArrowRight" && !e.target.matches("input,textarea")) { e.preventDefault(); step < 3 ? go(step + 1) : null; }
    else if (e.key === "ArrowLeft") { e.preventDefault(); step > 1 && go(step - 1); }
  };
  document.addEventListener("keydown", memoKeys);
  const rot = $("#pkgRot", memo);
  if (rot) {
    $(".viz-pane", memo).addEventListener("pointermove", e => {
      const r = e.currentTarget.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      rot.style.setProperty("--rz", `${-38 + px * 40}deg`);
      rot.style.setProperty("--rx", `${58 - py * 24}deg`);
    });
  }
  $("#memoClose").focus({ preventScroll: true });
}
function closeMemo(updateUrl) {
  if (memo.hidden) return;
  memo.hidden = true;
  memo.innerHTML = "";
  memoId = null;
  document.title = BASE_TITLE;
  const st = $("#shareToast"); if (st) st.classList.remove("on");
  document.documentElement.style.overflow = "";
  if (wafer) wafer.hold(false);
  if (updateUrl && boardBack) { boardBack = false; location.hash = "tldr"; return; }
  if (updateUrl) {
    try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
  }
  if (lastFocus && document.contains(lastFocus) && !matchMedia("(hover: none) and (pointer: coarse)").matches) lastFocus.focus({ preventScroll: true });
  else if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
}
const BOARD = {
  stack: [
    { k: "A", n: "Apps", s: "who uses it", c: "#1f5fbf" },
    { k: "M", n: "Models", s: "the brain", c: "#6b4fd8" },
    { k: "I", n: "Infra", s: "where it runs", c: "#1d8a5c" },
    { k: "C", n: "Chips", s: "what it runs on", c: "#26303a" },
    { k: "E", n: "Energy", s: "what it eats", c: "#e8822a" }
  ],
  side: [
    { k: "S", n: "Secure it", s: "the race is won or lost at the vault", c: "#d23c3c" },
    { k: "F", n: "Fund it", s: "who pays for the buildout, and where the money moves", c: "#1d8a5c" }
  ],
  marks: { agree: ["✔", "#1f5fbf"], build: ["+", "#1d8a5c"], push: ["✗", "#d23c3c"], original: ["★", "#26303a"] },
  idea: ["Value moves to whatever is scarce:", "power slots → packaging → memory → badges for agents → people’s time"],
  bets: ["Delivery slots: onsite + DC power", "Packaging, HBM and cooling", "Neoclouds that sell tokens", "Badges for agents: identity + permissions", "Post-quantum + hardware security", "Consumer AI that gives time back"]
};
const board = $("#board");
let boardBack = false, boardFocus = null, boardKeys = null;
const dieDoodle = d => `<path d="M34 16 h52 v52 h-52 Z M34 33 h52 M34 50 h52 M51 16 v52 M68 16 v52" stroke="#26303a" stroke-width="2.4"/><text x="60" y="92" fill="#26303a" font-size="17" text-anchor="middle">die ${dieLabel(d)}</text>`;
function tally(n) {
  let d = "";
  for (let g = 0; g * 5 < n; g++) {
    const x = g * 27, k = Math.min(5, n - g * 5);
    for (let i = 0; i < Math.min(k, 4); i++) d += `M${x + 3 + i * 5} 4 V28 `;
    if (k === 5) d += `M${x} 22 L${x + 22} 9 `;
  }
  const g = Math.floor(n / 5), r = n % 5, nx = r === 4 ? `M${g * 27} 22 L${g * 27 + 22} 9` : `M${g * 27 + 3 + r * 5} 4 V28`;
  const w = Math.ceil((n + 1) / 5) * 27;
  return `<svg class="wb-tally-s" viewBox="-2 0 ${w} 32" width="${w}" height="32" aria-hidden="true"><g filter="url(#wob)"><path d="${d}" stroke="#26303a" stroke-width="2.6" fill="none" stroke-linecap="round"/><path class="wb-next" d="${nx}" stroke="#d23c3c" stroke-width="2.6" stroke-dasharray="3 4" fill="none" stroke-linecap="round"/></g></svg>`;
}
let BW = null;
function boardWhite() {
  const N = THESES.length, newest = THESES[N - 1];
  const lm = new Date(document.lastModified);
  const when = isNaN(lm) ? "" : lm.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  const known = new Set([...BOARD.stack, ...BOARD.side].map(l => l.k));
  let i = 0;
  const card = t => {
    const [m, c] = BOARD.marks[t.stance] || ["•", "#26303a"];
    const [title, note] = t.tldr || [t.title, t.hook];
    return `<a class="wb-card" href="#${t.id}" data-s="${t.stance}" style="--i:${i++}">
        ${t === newest ? `<span class="wb-new">new</span>` : ""}
        <svg class="wb-doo" viewBox="${doodleVB(t.id)}" aria-hidden="true"><g filter="url(#wob)">${DOODLES[t.id] || dieDoodle(t.die)}</g></svg>
        <span class="wb-tx"><span class="wb-ct"><i style="color:${c}">${m}</i> ${title}</span><span class="wb-cn">${note}</span></span>
      </a>`;
  };
  const slot = `<div class="wb-slot" aria-hidden="true"><span>+ next thesis<br>lands here</span></div>`;
  const band = L => `<section class="wb-band" style="--bc:${L.c}" aria-label="${L.n}, ${L.s}">
      <div class="wb-bl"><b>${L.k}</b><span>${L.n}</span><small>${L.s}</small></div>
      <div class="wb-cards">${THESES.filter(t => t.layer === L.k).map(card).join("")}${slot}</div>
    </section>`;
  const box = L => `<section class="wb-box" style="--bc:${L.c}" aria-label="${L.n}, ${L.s}">
      <h3>${L.n}<small>${L.s}</small></h3>
      <div class="wb-rows">${THESES.filter(t => t.layer === L.k).map(card).join("")}${slot}</div>
    </section>`;
  const loose = THESES.filter(t => !known.has(t.layer));
  const pressed = s => `aria-pressed="false" data-f="${s}"`;
  const marker = (s, lab) => { const c = BOARD.marks[s][1]; return `<button type="button" class="wb-mk" ${pressed(s)} style="--mc:${c}"><svg viewBox="0 0 120 24" aria-hidden="true"><path d="M4 12 L14 7 H22 V17 H14 Z" fill="${c}"/><rect x="22" y="5" width="66" height="14" rx="3" fill="#f6f8fa" stroke="#aab4be"/><rect x="40" y="8" width="30" height="8" rx="1.5" fill="${c}"/><rect x="86" y="4" width="30" height="16" rx="4" fill="${c}"/></svg><span>${BOARD.marks[s][0]} ${lab}</span></button>`; };
  const top = `        <header class="wb-top">
          <div class="wb-hd">
            <h2 class="wb-title">The AI stack, bottom up</h2>
            <svg class="wb-ul" viewBox="0 0 400 12" preserveAspectRatio="none" aria-hidden="true"><path d="M3 8 Q110 2 210 7 T397 5" stroke="#1d8a5c" stroke-width="3.4" fill="none" stroke-linecap="round" filter="url(#wob)"/></svg>
            <p class="wb-sub">${N} theses on where AI’s value lands · <span class="nw">Andrew Ngai</span></p>
            <p class="wb-key"><span><i style="color:#1f5fbf">✔</i> agree</span><span><i style="color:#1d8a5c">+</i> build on</span><span><i style="color:#d23c3c">✗</i> push back</span><span><i>★</i> my read</span><span class="wb-flow">E ⇒ C ⇒ I ⇒ M ⇒ A</span></p>
          </div>
          <div class="wb-note wb-idea"><i class="mag" style="--mg:#d23c3c"></i><b>${BOARD.idea[0]}</b> ${BOARD.idea[1]}</div>
          <div class="wb-note wb-wip" role="note"><i class="mag" style="--mg:#1f5fbf"></i>
            <b class="wb-wip-h">Still drawing</b>
            <p>This board is a work in progress. It redraws itself, so every new thesis gets pinned here the day it’s published.</p>
            <div class="wb-tally">${tally(N)}<span>${N} pinned so far</span></div>
            ${PROBES.length ? `<p class="wb-bench"><b>On the bench:</b> ${PROBES.map(x => `“${x.title.replace(/\.$/, "")}”`).join(", ")}</p>` : ""}
            ${when ? `<p class="wb-when">Last redrawn ${when}</p>` : ""}
          </div>
        </header>
`;
  const tray = `        <div class="wb-tray" role="group" aria-label="Pick a marker to highlight theses by stance">
          <span class="wb-tray-k">Pick a marker</span>
          ${marker("agree", "Agree")}${marker("build", "Build on")}${marker("push", "Push back")}${marker("original", "My read")}
          <button type="button" class="wb-eraser" data-f="" aria-pressed="true"><i></i><span>Show all</span></button>
          <div class="wb-sketch wb-sketch-t" aria-hidden="true"><span class="wb-say">still drawing…<br>more theses coming!</span>${echo({ pose: "draw", acc: "marker" })}</div>
        </div>
`;
  BW = { top, tray, card, slot, marker };
  return `<div class="bd-head">
      <button class="btn" id="boardClose" type="button">Close</button>
      <div class="bd-meta"><span class="bd-k">TL;DR</span><span class="bd-t" id="boardTitle">Every thesis, on one whiteboard</span></div>
      <span class="bd-wip"><i></i><b>Work in progress</b><span class="bd-wip-l">· ${N} theses so far, more on the way</span></span>
    </div>
    <div class="bd-scroll" id="boardScroll" tabindex="-1">
      <div class="wb" id="wb">
        <svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="wob" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="2.4"/></filter></svg>
        ${top}
        ${loose.length ? `<section class="wb-box wb-loose" style="--bc:#d23c3c" aria-label="Just pinned"><h3>Just pinned<small>not sorted onto the stack yet</small></h3><div class="wb-rows">${loose.map(card).join("")}</div></section>` : ""}
        <div class="wb-main">
          <div class="wb-stack"><span class="wb-up" aria-hidden="true">value flows up</span>${BOARD.stack.map(band).join("")}</div>
          <aside class="wb-side">
            ${BOARD.side.map(box).join("")}
            <div class="wb-note wb-bets"><i class="mag" style="--mg:#1f5fbf"></i><b class="wb-bets-h">My bets, so far</b><ul>${BOARD.bets.map(b => `<li>${b}</li>`).join("")}</ul></div>
            <div class="wb-sketch wb-sketch-s"><span class="wb-say">still drawing…<br>more theses coming!</span>${echo({ pose: "draw", acc: "marker" })}</div>
          </aside>
        </div>
        ${tray}
      </div>
    </div>`;
}
const WOB = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="wob" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="2.4"/></filter></svg>`;
const NEON = { "#26303a": "#eef4f8", "#1d8a5c": "#3fd6c8", "#1f5fbf": "#6aa8ff", "#d23c3c": "#f4977a", "#e8822a": "#ffc566", "#6b4fd8": "#b8a6ff", "#9aa6b2": "#62798d", "#4fb8e8": "#4fd2ff", "#aab4be": "#3a5876", "#f6f8fa": "#14283f" };
const neon = s => s.replace(/#[0-9a-f]{6}/gi, m => NEON[m.toLowerCase()] || m);
const mono = (s, c) => s.replace(/#[0-9a-f]{6}/gi, c);
const BINC = { agree: "var(--beat)", build: "var(--amber)", push: "var(--coral)", original: "var(--violet)" };
const LAYC = { A: "#6aa8ff", M: "#b8a6ff", I: "#3fd6c8", C: "#d4e3f0", E: "#ffb86b", S: "#f4977a", F: "#7ee0a1" };
const boardMeta = () => {
  const N = THESES.length, newest = THESES[N - 1], lm = new Date(document.lastModified);
  return { N, newest, when: isNaN(lm) ? "" : lm.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) };
};
const boardHead = () => "";
const binFilters = (cls) => `${Object.entries(BINS).map(([k, b]) => `<button type="button" class="${cls} bin" data-f="${k}" aria-pressed="false" style="--bin:${b.css}">${b.label}</button>`).join("")}<button type="button" class="${cls} ${cls}-all" data-f="" aria-pressed="true">Show all</button>`;
const tdr = t => t.tldr || [t.title, t.hook];
function boardGlass() {
  return neon(boardWhite()).replace('class="wb" id="wb"', 'class="wb glass" id="wb"').replace(/Every thesis, on one whiteboard/, "Every thesis, on one glass board");
}
function boardFloor() {
  const { N, newest, when } = boardMeta();
  const all = [...BOARD.stack, ...BOARD.side];
  const cell = t => {
    const b = BINS[t.stance] || BINS.original, [title, note] = tdr(t);
    return `<a class="fp-cell" href="#${t.id}" data-s="${t.stance}" style="--bin:${b.css}">
      <svg class="fp-doo" viewBox="${doodleVB(t.id)}" aria-hidden="true">${mono(DOODLES[t.id] || dieDoodle(t.die), "#d4e3f0")}</svg>
      <span class="fp-top"><span class="bin">${b.label}</span><span class="fp-xy">${dieLabel(t.die)}</span></span>
      <b class="fp-t">${title}</b><span class="fp-n">${note}</span>
      ${t === newest ? `<span class="fp-new">Just placed</span>` : ""}
    </a>`;
  };
  const resv = `<div class="fp-cell fp-resv" aria-hidden="true"><span>Reserved</span><small>next thesis</small></div>`;
  const blk = (L, side) => { const ts = THESES.filter(t => t.layer === L.k); return `<section class="fp-blk${side ? " side" : ""}" style="--bc:${LAYC[L.k]}" aria-label="${L.n}">
      <header><b>${L.k}</b><span>${L.n}</span><small>${L.s}</small><em>${ts.length} cells</em></header>
      <div class="fp-cells">${ts.map(cell).join("")}${resv}</div></section>`; };
  const path = BOARD.idea[1].split(" → ");
  return `<div class="bd-scroll" tabindex="-1"><div class="fp" id="wb">
      <i class="fp-mk tl"></i><i class="fp-mk tr"></i><i class="fp-mk bl"></i><i class="fp-mk br"></i><div class="fp-scan" aria-hidden="true"></div>
      <header class="fp-head">
        <div><p class="fp-k">TL;DR · the floor plan</p><h2 class="fp-title">The AI stack, bottom up</h2>
          <p class="fp-sub">${N} theses, each placed as a cell in the layer it’s about. Value flows up the die: E → C → I → M → A.</p></div>
        <div class="fp-rev" role="note"><p class="fp-rev-h"><b>Rev ${N}</b><span>Work in progress</span><i></i></p>
          <p>This chip never tapes out. Every new thesis gets placed here as a new cell the day it’s published.</p>
          <ul><li><b>${N}</b> cells placed</li>${PROBES.length ? `<li><b>${PROBES.length}</b> in probe: ${PROBES.map(p => p.title).join(" ")}</li>` : ""}<li>Last placed: ${newest.short}</li></ul>
          ${when ? `<p class="fp-when">Updated ${when}</p>` : ""}</div>
      </header>
      <div class="fp-path" aria-label="${BOARD.idea.join(" ")}"><span class="fp-path-k">Critical path</span><span class="fp-path-l">${BOARD.idea[0]}</span>${path.map((x, i) => `${i ? `<i></i>` : ""}<span class="fp-node">${x}</span>`).join("")}</div>
      <div class="fp-legend" role="group" aria-label="Highlight by stance">${binFilters("fp-f")}<span class="bin probe">Reserved: next thesis</span></div>
      <div class="fp-main"><div class="fp-stack">${BOARD.stack.map(L => blk(L)).join("")}</div>
        <aside class="fp-side">${BOARD.side.map(L => blk(L, true)).join("")}
          <section class="fp-blk side fp-out" style="--bc:var(--amber)"><header><b>⇥</b><span>Outputs</span><small>my bets, so far</small></header><ul>${BOARD.bets.map(b => `<li>${b}</li>`).join("")}</ul></section>
          <div class="fp-echo">${echo({ pose: "inspect", acc: null })}<span>Probe’s still running. New cells land as I publish.</span></div>
        </aside></div>
    </div></div>`;
}
const STACK7 = [["F", "Substrate"], ["E", ""], ["C", ""], ["I", ""], ["M", ""], ["A", ""], ["S", "Lid"]];
function boardStack() {
  const { N, newest, when } = boardMeta();
  const all = Object.fromEntries([...BOARD.stack, ...BOARD.side].map(l => [l.k, l]));
  const iso = (x, y, z) => `${(54 + x + y * .55).toFixed(1)},${(472 - z - y * .36).toFixed(1)}`;
  const W = 300, D = 80, T = 10, GAP = 58;
  const slab = ([k, role], i) => {
    const z = i * GAP, L = all[k], c = LAYC[k], ts = THESES.filter(t => t.layer === k);
    const die = (x, cls, extra = "") => `<polygon ${cls} points="${iso(x, 20, z)} ${iso(x + 28, 20, z)} ${iso(x + 28, 62, z)} ${iso(x, 62, z)}"${extra}/>`;
    const dies = ts.map((t, j) => { const b = BINS[t.stance] || BINS.original;
      return `<a href="#${t.id}" class="st-die${t === newest ? " new" : ""}" style="--bin:${b.css}"><title>${tdr(t)[0]}</title>${die(12 + j * 36, "")}</a>`; }).join("");
    return `<g class="st-slab" data-k="${k}" style="--c:${c}" tabindex="0" role="button" aria-label="${L.n}: ${ts.length} theses">
      <polygon class="st-l" points="${iso(0, 0, z)} ${iso(W, 0, z)} ${iso(W, 0, z - T)} ${iso(0, 0, z - T)}"/>
      <polygon class="st-r" points="${iso(W, 0, z)} ${iso(W, D, z)} ${iso(W, D, z - T)} ${iso(W, 0, z - T)}"/>
      <polygon class="st-top" points="${iso(0, 0, z)} ${iso(W, 0, z)} ${iso(W, D, z)} ${iso(0, D, z)}"/>
      ${dies}${die(12 + ts.length * 36, 'class="st-empty"')}
      <text x="${(54 + W + D * .55 + 16).toFixed(1)}" y="${(472 - z - D * .36 + 14).toFixed(1)}" class="st-lab"><tspan class="st-lk">${k === "S" || k === "F" ? "" : k + " "}</tspan>${L.n}</text>
      ${role ? `<text x="${(54 + W + D * .55 + 16).toFixed(1)}" y="${(472 - z - D * .36 + 30).toFixed(1)}" class="st-role">${role}</text>` : `<text x="${(54 + W + D * .55 + 16).toFixed(1)}" y="${(472 - z - D * .36 + 30).toFixed(1)}" class="st-role">${L.s}</text>`}
    </g>`;
  };
  const top = 6 * GAP;
  return `<div class="bd-scroll" tabindex="-1"><div class="st" id="wb">
      <header class="st-head">
        <div><p class="fp-k">TL;DR · the stack, exploded</p><h2 class="fp-title">The AI stack, bottom up</h2>
          <p class="fp-sub">${N} theses as dies on a chip stack: who pays at the bottom, what it eats, what it runs on, where it runs, the brain, who uses it, and the lid that keeps it safe. Pick a layer.</p></div>
        <div class="fp-rev" role="note"><p class="fp-rev-h"><b>${N} dies</b><span>Still stacking</span><i></i></p>
          <p>This stack is a work in progress. Every new thesis is placed as a new die the day it’s published, so the empty sockets keep filling.</p>
          <ul>${PROBES.length ? `<li><b>Next die:</b> ${PROBES.map(p => p.title).join(" ")}</li>` : ""}<li>Last placed: ${newest.short}</li></ul>
          ${when ? `<p class="fp-when">Updated ${when}</p>` : ""}</div>
      </header>
      <div class="st-main">
        <div class="st-fig">
          <svg class="st-svg" viewBox="0 0 560 500" role="img" aria-label="The AI stack as seven layers of a chip stack, each thesis a die.">
            <defs><marker id="stA" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#3fd6c8"/></marker></defs>
            <path d="M24 470 V110" class="st-flow" marker-end="url(#stA)"/><text x="14" y="300" class="st-flow-t" transform="rotate(-90 14 300)">value flows up</text>
            ${STACK7.map(slab).join("")}
            <g class="st-pnp" aria-hidden="true"><path d="M${(54 + 210 + 41 * .55).toFixed(0)} 0 V${(472 - top - 92 - 41 * .36 - 30).toFixed(0)}" class="st-arm"/>
              <rect x="${(54 + 210 + 41 * .55 - 14).toFixed(0)}" y="${(472 - top - 92 - 41 * .36 - 32).toFixed(0)}" width="28" height="10" rx="3" class="st-noz"/>
              <polygon class="st-carry" points="${iso(196, 20, top + 92)} ${iso(224, 20, top + 92)} ${iso(224, 62, top + 92)} ${iso(196, 62, top + 92)}"/>
              <text x="${(54 + 240 + 41 * .55).toFixed(0)}" y="${(472 - top - 92 - 41 * .36 - 16).toFixed(0)}" class="st-pnp-t">placing the next thesis…</text></g>
          </svg>
          <div class="st-tabs" role="tablist" aria-label="Layers">${STACK7.slice().reverse().map(([k]) => `<button type="button" role="tab" class="st-tab" data-k="${k}" style="--c:${LAYC[k]}">${k === "S" || k === "F" ? all[k].n : k + " · " + all[k].n}</button>`).join("")}</div>
        </div>
        <div class="st-panel" id="stPanel" aria-live="polite"></div>
      </div>
      <div class="st-foot">
        <div class="st-idea"><span class="fp-path-k">The thread</span><b>${BOARD.idea[0]}</b> ${BOARD.idea[1]}</div>
        <div class="st-bets"><span class="fp-path-k">My bets, so far</span><ul>${BOARD.bets.map(b => `<li>${b}</li>`).join("")}</ul></div>
      </div>
    </div></div>`;
}
function initStack(root) {
  const panel = $("#stPanel", root);
  if (!panel) return;
  const all = Object.fromEntries([...BOARD.stack, ...BOARD.side].map(l => [l.k, l])), newest = THESES[THESES.length - 1];
  const pick = k => {
    const L = all[k], ts = THESES.filter(t => t.layer === k);
    $$(".st-slab", root).forEach(g => g.classList.toggle("on", g.dataset.k === k));
    $$(".st-tab", root).forEach(b => b.setAttribute("aria-selected", String(b.dataset.k === k)));
    panel.style.setProperty("--c", LAYC[k]);
    panel.innerHTML = `<header class="st-ph"><b>${k === "S" || k === "F" ? "◆" : k}</b><div><h3>${L.n}</h3><small>${L.s} · ${ts.length} ${ts.length === 1 ? "thesis" : "theses"}</small></div></header>
      <div class="st-cards">${ts.map((t, i) => { const b = BINS[t.stance] || BINS.original, [title, note] = tdr(t);
        return `<a class="st-card" href="#${t.id}" style="--bin:${b.css};--i:${i}"><svg viewBox="${doodleVB(t.id)}" aria-hidden="true"><g filter="url(#wob)">${neon(DOODLES[t.id] || dieDoodle(t.die))}</g></svg><span><span class="bin">${b.label}</span>${t === newest ? `<em>Just placed</em>` : ""}<b>${title}</b><small>${note}</small></span></a>`; }).join("")}
        <div class="st-card st-next" aria-hidden="true"><span>+ empty socket<br><small>the next thesis lands here</small></span></div></div>`;
  };
  let locked = false;
  const lock = k => { locked = true; pick(k); root.querySelector(".st") && $(".st", root).classList.add("locked"); };
  $$(".st-slab", root).forEach(g => { g.addEventListener("click", e => { if (!e.target.closest("a")) lock(g.dataset.k); }); g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); lock(g.dataset.k); } }); g.addEventListener("pointerenter", () => { if (!locked && matchMedia("(hover: hover)").matches) pick(g.dataset.k); }); });
  $$(".st-tab", root).forEach(b => b.addEventListener("click", () => lock(b.dataset.k)));
  pick(newest.layer || "A");
}
const L7 = [["F", "substrate"], ["E", ""], ["C", ""], ["I", ""], ["M", ""], ["A", ""], ["S", "lid"]]; // bottom to top
const layerOf = k => [...BOARD.stack, ...BOARD.side].find(l => l.k === k);
const layerTs = k => THESES.filter(t => t.layer === k);
function slabSVG(k, { w = 300, d = 80, t = 10 } = {}) {
  const ts = layerTs(k), newest = THESES[THESES.length - 1], oy = 6 + d * .36, W = w + d * .55 + 12, H = oy + t + 6;
  const P = (x, y, z = 0) => `${(6 + x + y * .55).toFixed(1)},${(oy - y * .36 - z).toFixed(1)}`;
  const step = (w - 24) / 8, sz = step * .78, y0 = d * .22, y1 = d * .8;
  const die = (j, inner) => `<polygon points="${P(12 + j * step, y0)} ${P(12 + j * step + sz, y0)} ${P(12 + j * step + sz, y1)} ${P(12 + j * step, y1)}"${inner}/>`;
  return `<svg class="slab" viewBox="0 0 ${W.toFixed(0)} ${H.toFixed(0)}" style="--c:${LAYC[k]}" aria-hidden="true">
    <polygon class="st-l" points="${P(0, 0)} ${P(w, 0)} ${P(w, 0, -t)} ${P(0, 0, -t)}"/><polygon class="st-r" points="${P(w, 0)} ${P(w, d)} ${P(w, d, -t)} ${P(w, 0, -t)}"/>
    <polygon class="st-top" points="${P(0, 0)} ${P(w, 0)} ${P(w, d)} ${P(0, d)}"/>
    ${ts.map((x, j) => `<g class="sd${x === newest ? " new" : ""}" data-id="${x.id}" style="--bin:${(BINS[x.stance] || BINS.original).css}">${die(j, "")}</g>`).join("")}${die(ts.length, ' class="st-empty"')}
  </svg>`;
}
function stackSVG() {
  const W = 300, D = 80, T = 10, GAP = 58, top = 6 * GAP;
  const iso = (x, y, z) => `${(54 + x + y * .55).toFixed(1)},${(472 - z - y * .36).toFixed(1)}`;
  const slab = ([k, role], i) => { const z = i * GAP, L = layerOf(k), ts = layerTs(k), step = 34, die = (j, a) => `<polygon points="${iso(12 + j * step, 20, z)} ${iso(40 + j * step, 20, z)} ${iso(40 + j * step, 62, z)} ${iso(12 + j * step, 62, z)}"${a}/>`;
    return `<g class="st-slab" data-k="${k}" style="--c:${LAYC[k]}"><polygon class="st-l" points="${iso(0, 0, z)} ${iso(W, 0, z)} ${iso(W, 0, z - T)} ${iso(0, 0, z - T)}"/><polygon class="st-r" points="${iso(W, 0, z)} ${iso(W, D, z)} ${iso(W, D, z - T)} ${iso(W, 0, z - T)}"/><polygon class="st-top" points="${iso(0, 0, z)} ${iso(W, 0, z)} ${iso(W, D, z)} ${iso(0, D, z)}"/>
      ${ts.map((x, j) => `<g class="sd" data-id="${x.id}" style="--bin:${(BINS[x.stance] || BINS.original).css}">${die(j, "")}</g>`).join("")}${die(ts.length, ' class="st-empty"')}
      <text x="${(54 + W + D * .55 + 16).toFixed(1)}" y="${(472 - z - D * .36 + 14).toFixed(1)}" class="st-lab">${k === "S" || k === "F" ? "" : `<tspan class="st-lk">${k} </tspan>`}${L.n}</text><text x="${(54 + W + D * .55 + 16).toFixed(1)}" y="${(472 - z - D * .36 + 30).toFixed(1)}" class="st-role">${role || L.s}</text></g>`; };
  return `<svg class="st-svg" viewBox="0 0 560 500" role="img" aria-label="The AI stack as seven layers, each thesis a die.">
    <path d="M24 470 V110" class="st-flow"/><text x="14" y="300" class="st-flow-t" transform="rotate(-90 14 300)">value flows up</text>
    ${L7.map(slab).join("")}
    <g class="st-pnp"><path d="M286 0 V${(472 - top - 92 - 15 - 30).toFixed(0)}" class="st-arm"/><rect x="272" y="${(472 - top - 92 - 15 - 32).toFixed(0)}" width="28" height="10" rx="3" class="st-noz"/>
      <polygon class="st-carry" points="${iso(196, 20, top + 92)} ${iso(224, 20, top + 92)} ${iso(224, 62, top + 92)} ${iso(196, 62, top + 92)}"/><text x="316" y="${(472 - top - 92 - 30).toFixed(0)}" class="st-pnp-t">placing the next thesis…</text></g>
  </svg>`;
}
const glassShell = (cls, inner, title) => { boardWhite(); const { N } = boardMeta();
  return neon(`<div class="bd-scroll" tabindex="-1"><div class="wb glass ${cls}" id="wb">${WOB}${BW.top}${inner}${BW.tray}</div></div>`); };
const sideBlock = k => { const L = layerOf(k); return `<section class="wb-box" style="--bc:${neon(LAYC[k] === "#f4977a" ? "#d23c3c" : "#1d8a5c")}" aria-label="${L.n}"><div class="e-boxslab">${slabSVG(k, { w: 170, d: 46 })}</div><h3>${L.n}<small>${L.s}</small></h3><div class="wb-rows">${layerTs(k).map(BW.card).join("")}${BW.slot}</div></section>`; };
function boardCallout() {
  boardWhite();
  const newest = THESES[THESES.length - 1];
  const co = t => { const b = BINS[t.stance] || BINS.original, [title, note] = tdr(t);
    return `<a class="d-co" href="#${t.id}" data-id="${t.id}" data-s="${t.stance}" style="--bin:${b.css}"><svg viewBox="${doodleVB(t.id)}" aria-hidden="true"><g filter="url(#wob)">${DOODLES[t.id] || dieDoodle(t.die)}</g></svg><span><span class="bin">${b.label}</span>${t === newest ? `<em>new</em>` : ""}<b>${title}</b><small>${note}</small></span></a>`; };
  const nextCo = `<div class="d-co d-next" data-id="next"><span><b>+ empty socket</b><small>the next thesis lands here</small></span></div>`;
  const row = ([k, role]) => { const L = layerOf(k), ts = layerTs(k), l = ts.filter((_, i) => i % 2 === 0), r = ts.filter((_, i) => i % 2 === 1);
    (r.length < l.length ? r : l).push(null);
    return `<section class="d-row" data-k="${k}" style="--c:${LAYC[k]}" aria-label="${L.n}"><svg class="d-lead" aria-hidden="true"></svg>
      <div class="d-side d-l">${l.map(t => t ? co(t) : nextCo).join("")}</div>
      <div class="d-mid">${slabSVG(k)}<p class="d-lab"><b>${k === "S" || k === "F" ? "" : k + " · "}${L.n}</b><span>${role ? role + " · " : ""}${L.s}</span></p></div>
      <div class="d-side d-r">${r.map(t => t ? co(t) : nextCo).join("")}</div></section>`; };
  const inner = `<div class="d-dia"><span class="d-flow" aria-hidden="true">value flows up</span>${L7.slice().reverse().map(row).join("")}</div>
    <div class="st-foot"><div class="wb-note wb-bets"><i class="mag" style="--mg:#1f5fbf"></i><b class="wb-bets-h">My bets, so far</b><ul>${BOARD.bets.map(b => `<li>${b}</li>`).join("")}</ul></div></div>`;
  return glassShell("d", inner, "Every thesis, on one exploded stack");
}
function initCallout(root) {
  const dia = $(".d-dia", root);
  if (!dia) return;
  const draw = () => $$(".d-row", root).forEach(row => {
    const svg = $(".d-lead", row), R = row.getBoundingClientRect();
    if (getComputedStyle(svg).display === "none") return;
    svg.setAttribute("viewBox", `0 0 ${R.width.toFixed(0)} ${R.height.toFixed(0)}`);
    svg.innerHTML = $$(".d-co", row).map(c => {
      const id = c.dataset.id, d = id === "next" ? $(".st-empty", row) : $(`.sd[data-id="${id}"] polygon`, row);
      if (!d) return "";
      const a = c.getBoundingClientRect(), b = d.getBoundingClientRect(), left = c.closest(".d-l");
      const x1 = (left ? a.right : a.left) - R.left, y1 = a.top + Math.min(34, a.height / 2) - R.top, x2 = b.left + b.width / 2 - R.left, y2 = b.top + b.height / 2 - R.top;
      const xm = left ? x1 + 22 : x1 - 22, col = id === "next" ? "var(--faint)" : getComputedStyle(c).getPropertyValue("--bin");
      return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} H${xm.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="${col}" class="d-ln${id === "next" ? " nx" : ""}" data-id="${id}"/><circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="2.6" fill="${col}"/>`;
    }).join("");
  });
  draw(); setTimeout(draw, 300);
  if (document.fonts) document.fonts.ready.then(draw);
  const ro = new ResizeObserver(draw); ro.observe(dia); boardObs.push(ro);
}
function boardSpine() {
  boardWhite();
  const band = L => `<section class="wb-band e-band" style="--bc:${neon(BOARD.stack.find(x => x.k === L.k).c)}" aria-label="${L.n}, ${L.s}">
      <div class="e-spine">${slabSVG(L.k, { w: 170, d: 46 })}<div class="wb-bl"><b>${L.k}</b><span>${L.n}</span><small>${L.s}</small></div></div>
      <div class="wb-cards">${layerTs(L.k).map(BW.card).join("")}${BW.slot}</div></section>`;
  const inner = `<div class="wb-main"><div class="wb-stack e-stack"><span class="wb-up" aria-hidden="true">value flows up</span>${BOARD.stack.map(band).join("")}</div>
    <aside class="wb-side">${BOARD.side.map(L => sideBlock(L.k)).join("")}
      <div class="wb-note wb-bets"><i class="mag" style="--mg:#1f5fbf"></i><b class="wb-bets-h">My bets, so far</b><ul>${BOARD.bets.map(b => `<li>${b}</li>`).join("")}</ul></div></aside></div>`;
  return glassShell("e", inner, "Every thesis, on one glass board");
}
function boardBuild() {
  boardWhite();
  const { N } = boardMeta();
  const sec = ([k, role], i) => { const L = layerOf(k), ts = layerTs(k);
    return `<section class="f-sec" data-k="${k}" style="--bc:${LAYC[k]}" aria-label="${L.n}">
      <header><span class="f-n">Layer ${i + 1} of 7${role ? " · " + role : ""}</span><h3><b>${k === "S" || k === "F" ? "◆" : k}</b>${L.n}</h3><small>${L.s} · ${ts.length} ${ts.length === 1 ? "thesis" : "theses"}</small></header>
      <div class="wb-cards">${ts.map(BW.card).join("")}${BW.slot}</div></section>`; };
  const inner = `<div class="f-main"><div class="f-fig"><div class="f-pin">${stackSVG()}<p class="f-cap">Scroll down: the stack builds from the bottom up.</p></div></div>
    <div class="f-secs">${L7.map(sec).join("")}
      <section class="f-sec f-end" data-k="next"><header><span class="f-n">Layer 8?</span><h3><b>+</b>Not finished</h3><small>The lid isn’t sealed. New theses keep getting placed, and the stack keeps growing.</small></header>
      <div class="wb-note wb-bets"><i class="mag" style="--mg:#1f5fbf"></i><b class="wb-bets-h">My bets, so far</b><ul>${BOARD.bets.map(b => `<li>${b}</li>`).join("")}</ul></div></section></div></div>`;
  return glassShell("f", inner, "Every thesis, one layer at a time");
}
function initBuild(root) {
  const secs = $$(".f-sec", root), sc = $(".bd-scroll", board);
  if (!secs.length || !sc) return;
  const order = L7.map(([k]) => k);
  const set = k => {
    const n = k === "next" ? 7 : order.indexOf(k);
    $$(".f-fig .st-slab", root).forEach(g => { const i = order.indexOf(g.dataset.k); g.classList.toggle("placed", i <= n); g.classList.toggle("on", i === n); g.classList.toggle("ghost", i > n); });
    $(".f-fig", root).classList.toggle("done", n >= 7);
  };
  const io = new IntersectionObserver(es => { const v = es.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]; if (v) set(v.target.dataset.k); }, { root: sc, rootMargin: "-35% 0px -55% 0px" });
  secs.forEach(s => io.observe(s)); boardObs.push(io);
  set("F");
}
function initLinks(root) {
  $$("[data-id]", root).forEach(el => {
    const id = el.dataset.id;
    el.addEventListener("pointerenter", () => $$(`[data-id="${id}"], a[href="#${id}"]`, root).forEach(x => x.classList.add("hot")));
    el.addEventListener("pointerleave", () => $$(".hot", root).forEach(x => x.classList.remove("hot")));
  });
  $$(".wb-card", root).forEach(a => { const id = a.getAttribute("href").slice(1);
    a.addEventListener("pointerenter", () => $$(`[data-id="${id}"]`, root).forEach(x => x.classList.add("hot")));
    a.addEventListener("pointerleave", () => $$(".hot", root).forEach(x => x.classList.remove("hot"))); });
  $$(".sd", root).forEach(g => g.addEventListener("click", () => { location.hash = g.dataset.id; }));
}
const plainShell = (cls, inner, title) => { const { N } = boardMeta(); return `<div class="bd-scroll" tabindex="-1"><div class="${cls}" id="wb">${inner}</div></div>`; };
const SYM = { tpu: "Tp", automate: "Au", agent: "Ag", weights: "Wt", ooms: "Om", molecules: "Mo", bloom: "Bl", fleet: "Fl", gpulife: "Gl", saas: "Sa", neocloud: "Nc", builders: "Bu", moat: "Mt", memory: "Me", backend: "Bk", heat: "He", screentime: "St", quantum: "Qu", tokens: "Tk", factory: "Fa", chipnames: "Cn", openclaw: "Oc", race: "Ra", silicon: "Si", paycheck: "Pc", contracts: "Ct", light: "Ph", cuda: "Cd", circular: "Lp", robots: "Rb", physical: "Pa", ledger: "Lk", asic: "As", bias: "Bi", health: "Rx", aging: "Ge", terafab: "Tf" };
function symbols() {
  const used = new Set(Object.values(SYM)), out = {};
  THESES.forEach(t => { if (SYM[t.id]) { out[t.id] = SYM[t.id]; return; }
    const w = t.id.replace(/[^a-z]/g, ""); let s = "";
    for (let i = 1; i < w.length && !s; i++) { const c = w[0].toUpperCase() + w[i]; if (!used.has(c)) s = c; }
    s = s || w[0].toUpperCase() + "x"; used.add(s); out[t.id] = s; });
  return out;
}
function boardTable() {
  const { N, newest, when } = boardMeta(), S = symbols();
  const tile = t => { const b = BINS[t.stance] || BINS.original, n = THESES.indexOf(t) + 1;
    return `<button type="button" class="pt-el${t === newest ? " new" : ""}" data-id="${t.id}" data-s="${t.stance}" style="--bin:${b.css}" aria-label="No. ${n}, ${tdr(t)[0]}"><i>${n}</i><b>${S[t.id]}</b><span>${t.short}</span></button>`; };
  const gap = `<div class="pt-el pt-gap" aria-hidden="true"><i>${N + 1}+</i><b>?</b><span>not discovered yet</span></div>`;
  const row = (L, x) => `<div class="pt-row${x ? " x" : ""}" style="--bc:${LAYC[L.k]}"><div class="pt-per"><b>${L.k === "S" || L.k === "F" ? "◆" : L.k}</b><span>${L.n}</span><small>${L.s}</small></div><div class="pt-els">${layerTs(L.k).map(tile).join("")}${gap}</div></div>`;
  const inner = `<header class="pt-head">
      <div><p class="fp-k">TL;DR · the periodic table of my theses</p><h2 class="fp-title">The AI stack, bottom up</h2>
        <p class="fp-sub">Every thesis is an element, numbered in the order I published it. Each row is a layer of the stack, top to bottom: who uses AI, the brain, where it runs, what it runs on, what it eats. Pick an element.</p></div>
      <div class="fp-rev pt-rev" role="note"><p class="fp-rev-h"><b>${N} elements</b><span>Work in progress</span><i></i></p>
        <p>Like Mendeleev’s first table, this one leaves gaps on purpose. The next theses haven’t been discovered yet, and each one lands in its row the day it’s published.</p>
        ${PROBES.length ? `<div class="pt-pred"><div class="pt-el pt-gap probe"><i>${N + 1}</i><b>?</b><span>in probe</span></div><p><b>Predicted next:</b> ${PROBES[0].title}</p></div>` : ""}
        ${when ? `<p class="fp-when">Updated ${when}</p>` : ""}</div>
    </header>
    <div class="pt-legend" role="group" aria-label="Highlight by stance">${binFilters("fp-f")}<span class="bin probe">Gap: next thesis</span></div>
    <div class="pt-main"><div class="pt-grid">${BOARD.stack.map(L => row(L)).join("")}<p class="pt-xk">Two series that sit across the whole stack</p>${BOARD.side.map(L => row(L, true)).join("")}</div>
      <aside class="pt-card" id="ptCard" aria-live="polite"></aside></div>
    <div class="st-foot"><div class="st-idea"><span class="fp-path-k">The thread</span><b>${BOARD.idea[0]}</b> ${BOARD.idea[1]}</div><div class="st-bets"><span class="fp-path-k">My bets, so far</span><ul>${BOARD.bets.map(b => `<li>${b}</li>`).join("")}</ul></div></div>`;
  return plainShell("pt", inner, "Every thesis, as an element");
}
function initTable(root) {
  const card = $("#ptCard", root);
  if (!card) return;
  const S = symbols(), all = Object.fromEntries([...BOARD.stack, ...BOARD.side].map(l => [l.k, l])), els = $$(".pt-el[data-id]", root);
  let locked = null, shown = null;
  const pick = id => { shown = id; const t = byId[id], b = BINS[t.stance] || BINS.original, [title, note] = tdr(t), L = all[t.layer] || { n: "Just pinned", s: "" }, n = THESES.indexOf(t) + 1;
    els.forEach(e => { e.classList.toggle("on", e.dataset.id === id); e.classList.toggle("lock", e.dataset.id === locked); e.setAttribute("aria-pressed", String(e.dataset.id === locked)); });
    card.classList.toggle("locked", locked === id);
    card.style.setProperty("--bin", b.css);
    card.innerHTML = `<button type="button" class="pt-x" aria-label="Close this element">Close</button><div class="pt-big"><i>${n}</i><b>${S[id]}</b><span>${t.short}</span></div>
      ${locked === id ? "" : `<p class="pt-pin"><span class="on-hover">Click</span><span class="on-touch">Tap</span> an element to lock it here</p>`}
      <p class="pt-l">${L.n} · ${L.s}</p><span class="bin">${b.label}</span><h3>${title}</h3><p class="pt-n">${note}</p><a class="btn primary pt-go" href="#${id}">Open the thesis <i aria-hidden="true">→</i></a>`; };
  const sheet = matchMedia("(max-width: 700px)"), hover = matchMedia("(hover: hover)");
  els.forEach(e => {
    e.addEventListener("click", () => {
      const id = e.dataset.id;
      locked = locked === id && !sheet.matches ? null : id;
      pick(id);
      if (sheet.matches) card.classList.add("open");
    });
    e.addEventListener("pointerenter", () => { if (hover.matches && !locked) pick(e.dataset.id); });
  });
  card.addEventListener("click", e => {
    if (e.target.closest(".pt-x")) { card.classList.remove("open"); locked = null; els.forEach(x => { x.classList.remove("lock"); x.setAttribute("aria-pressed", "false"); }); }
  });
  pick(THESES[THESES.length - 1].id);
}
const FLAP = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
function boardFlaps() {
  const { N, newest, when } = boardMeta(), all = Object.fromEntries([...BOARD.stack, ...BOARD.side].map(l => [l.k, l]));
  const flaps = (s, cls = "") => `<span class="fl${cls}" aria-hidden="true">${s.toUpperCase().split(" ").map(w => `<span class="fw">${[...w].map(c => `<i data-c="${c}">${c}</i>`).join("")}</span>`).join(`<i class="sp"> </i>`)}</span><span class="fd-sr">${s}</span>`;
  const row = t => { const b = BINS[t.stance] || BINS.original, L = all[t.layer] || { n: "New" }, [title, note] = tdr(t);
    return `<a class="fd-row${t === newest ? " new" : ""}" href="#${t.id}" data-s="${t.stance}" style="--bin:${b.css};--bc:${LAYC[t.layer] || "#d4e3f0"}">
      <span class="fd-gate">${flaps(t.layer || "?")}<small>${L.n}</small></span>
      <span class="fd-t">${flaps(t.short)}<small>${note}</small></span>
      <span class="fd-st"><i class="lamp"></i>${flaps(b.label)}</span></a>`; };
  const order = ["A", "M", "I", "C", "E", "S", "F"];
  const rows = order.flatMap(k => layerTs(k)).concat(THESES.filter(t => !order.includes(t.layer)));
  const inner = `<header class="fd-head"><div><p class="fp-k">TL;DR · departures</p><h2 class="fp-title">Theses, now boarding</h2>
        <p class="fp-sub">Every thesis on one board, by the layer of the AI stack it’s about. Gate A is apps, M the models, I the infra, C the chips, E energy; S is security and F is money. <span class="on-hover">Click</span><span class="on-touch">Tap</span> a row to board.</p></div>
      <div class="fd-clock"><span>Local time</span><b id="fdClock">--:--</b><small>${N} departures listed</small></div></header>
    <div class="fd-board" role="list">
      <div class="fd-row fd-cols" aria-hidden="true"><span>Gate</span><span>Thesis</span><span>Status</span></div>
      ${rows.map(row).join("")}
      ${PROBES.map(p => `<div class="fd-row fd-next"><span class="fd-gate">${flaps("?")}<small>tbd</small></span><span class="fd-t">${flaps(p.title.replace(/\.$/, ""))}<small>In probe. It gets a gate the day it’s published.</small></span><span class="fd-st"><i class="lamp blink"></i>${flaps("Boarding soon")}</span></div>`).join("")}
      <div class="fd-row fd-next fd-blank"><span class="fd-gate">${flaps("-")}</span><span class="fd-t">${flaps("More theses scheduled")}<small>This board is a work in progress and updates itself as new theses are published.</small></span><span class="fd-st"><i class="lamp"></i>${flaps("TBA")}</span></div>
    </div>
    <div class="fd-filter" role="group" aria-label="Highlight by status"><span class="fp-path-k">Status</span>${binFilters("fp-f")}</div>
    <div class="fd-tick" aria-hidden="true"><span>Work in progress · ${N} theses so far · ${PROBES.length ? `next: ${PROBES[0].title.replace(/\.$/, "")} · ` : ""}${when ? `updated ${when} · ` : ""}${BOARD.idea.join(" ")} · my bets: ${BOARD.bets.join(" · ")} · </span><span>Work in progress · ${N} theses so far · ${PROBES.length ? `next: ${PROBES[0].title.replace(/\.$/, "")} · ` : ""}${when ? `updated ${when} · ` : ""}${BOARD.idea.join(" ")} · my bets: ${BOARD.bets.join(" · ")} · </span></div>`;
  return plainShell("fd", inner, "Every thesis, now boarding");
}
function initFlaps(root) {
  const cells = $$(".fl i[data-c]", root);
  if (!cells.length) return;
  const clk = $("#fdClock", root), tick = () => { if (!clk.isConnected) return; clk.textContent = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }); };
  tick(); const iv = setInterval(() => (clk.isConnected ? tick() : clearInterval(iv)), 15000);
  if (calm || motionPaused) return;
  const t0 = performance.now(), rows = $$(".fd-row", root);
  const until = cells.map(c => { const r = rows.indexOf(c.closest(".fd-row")); return 250 + r * 70 + Math.random() * 500; });
  cells.forEach(c => c.classList.add("spin"));
  const step = now => {
    let live = 0;
    cells.forEach((c, i) => { if (!c.classList.contains("spin")) return; if (now - t0 > until[i]) { c.textContent = c.dataset.c; c.classList.remove("spin"); } else { live++; c.textContent = FLAP[(Math.random() * FLAP.length) | 0]; } });
    if (live && board && !board.hidden) setTimeout(() => requestAnimationFrame(step), 55);
  };
  requestAnimationFrame(step);
}
const VIEWS = [
  { k: "table", n: "Periodic table", d: "Each thesis an element, with gaps left for the next ones", t: "Every thesis, as an element", f: () => boardTable() },
  { k: "flaps", n: "Departures", d: "A split-flap board; the next thesis is boarding soon", t: "Every thesis, now boarding", f: () => boardFlaps() },
  { k: "glass", n: "Glass board", d: "My office whiteboard, after dark", t: "Every thesis, on one glass board", f: () => boardGlass() },
  { k: "floor", n: "Floor plan", d: "Each layer a block on a chip, each thesis a cell", t: "Every thesis, on one die", f: () => boardFloor() },
  { k: "stack", n: "Chip stack", d: "Seven layers of a chip stack; pick one to read it", t: "Every thesis, layer by layer", f: () => boardStack().replace('<div class="st" id="wb">', '<div class="st" id="wb">' + WOB) },
  { k: "callout", n: "Callouts", d: "The stack, with every thesis wired to its die", t: "Every thesis, on one exploded stack", f: () => boardCallout() },
  { k: "spine", n: "Stack spine", d: "The glass board, built around the stack", t: "Every thesis, around the stack", f: () => boardSpine() },
  { k: "build", n: "Build it up", d: "The stack assembles as you scroll", t: "Every thesis, one layer at a time", f: () => boardBuild() }
];
const VIEW_ICON = {
  table: `<rect x="2.5" y="2.5" width="8.5" height="8.5" rx="1"/><rect x="13" y="2.5" width="8.5" height="8.5" rx="1"/><rect x="2.5" y="13" width="8.5" height="8.5" rx="1"/><rect x="13" y="13" width="8.5" height="8.5" rx="1" stroke-dasharray="2 2"/>`,
  flaps: `<rect x="2" y="5" width="9" height="14" rx="1.5"/><rect x="13" y="5" width="9" height="14" rx="1.5"/><path d="M2 12h20"/>`,
  glass: `<path d="M4 20l3-1 11-11-2-2L5 17z"/><path d="M14.5 6.5l2 2M3 22h6"/>`,
  floor: `<rect x="4" y="4" width="16" height="16" rx="1"/><path d="M4 11h16M11 11v9M1.5 8h2M1.5 16h2M20.5 8h2M20.5 16h2"/>`,
  stack: `<path d="M3 8l9-4 9 4-9 4zM3 12.5l9 4 9-4M3 17l9 4 9-4"/>`,
  callout: `<path d="M7 11l5-2.5 5 2.5-5 2.5z"/><path d="M2 5h4l3 4M22 18h-4l-3-4"/>`,
  spine: `<path d="M12 2v20"/><path d="M6 6.5l6-2.5 6 2.5-6 2.5zM6 16l6-2.5 6 2.5-6 2.5z"/>`,
  build: `<path d="M3 18l9 3.5 9-3.5-9-3.5z"/><path d="M12 12V3M8.5 6.5L12 3l3.5 3.5"/>`
};
const viewIcon = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${VIEW_ICON[k]}</svg>`;
let boardView = (() => { try { const v = localStorage.getItem("tldrView"); return VIEWS.some(x => x.k === v) ? v : "table"; } catch (e) { return "table"; } })();
let boardObs = [];
function boardHTML() {
  const N = THESES.length, v = VIEWS.find(x => x.k === boardView) || VIEWS[0];
  return `<div class="bd-head">
      <button class="btn" id="boardClose" type="button">Close</button>
      <div class="bd-meta"><span class="bd-k">TL;DR</span><span class="bd-t" id="boardTitle">${v.t}</span></div>
      <a class="bd-watch" href="#watch/field-trip"><span class="bd-wp" aria-hidden="true"></span><span class="bd-wt"><small>Watch the stack</small><b>Echo’s field trip</b></span><span class="bd-wl">${FILMS[0].len}</span></a>
      <div class="bd-view">
        <button type="button" class="bd-vbtn" id="bdView" aria-haspopup="true" aria-expanded="false" aria-controls="bdMenu"><span class="bd-vi" id="bdViewI">${viewIcon(v.k)}</span><span class="bd-vt"><small>View</small><b id="bdViewN">${v.n}</b></span><i class="bd-chev" aria-hidden="true"></i></button>
        <div class="bd-menu" id="bdMenu" hidden>
          <p class="bd-mk">Same ${N} theses, ${VIEWS.length} ways to see them</p>
          <div class="bd-opts" role="menu" aria-label="Views">${VIEWS.map((x, i) => `<button type="button" role="menuitemradio" class="bd-opt" data-v="${x.k}" aria-checked="${x.k === v.k}" style="--i:${i}"><span class="bd-oi">${viewIcon(x.k)}</span><b>${x.n}</b><small>${x.d}</small></button>`).join("")}</div>
          <p class="bd-mf">Every view is a draft too, so these will keep changing. Your pick is saved on this device.</p>
        </div>
      </div>
      <span class="bd-wip"><i></i><b>Work in progress</b><span class="bd-wip-l">· ${N} theses so far, more on the way</span></span>
    </div>
    <div class="bd-body" id="boardBody"></div>`;
}
function renderView(k) {
  const v = VIEWS.find(x => x.k === k) || VIEWS[0], body = $("#boardBody", board);
  if (!body) return;
  boardView = v.k;
  try { localStorage.setItem("tldrView", v.k); } catch (e) {}
  boardObs.forEach(o => o.disconnect()); boardObs = [];
  const html = v.f();
  body.innerHTML = html.slice(html.indexOf('<div class="bd-scroll"'));
  body.dataset.view = v.k;
  $("#boardTitle", board).textContent = v.t;
  $("#bdViewN", board).textContent = v.n;
  $("#bdViewI", board).innerHTML = viewIcon(v.k);
  $$(".bd-opt", board).forEach(o => o.setAttribute("aria-checked", String(o.dataset.v === v.k)));
  const wb = $("#wb", body), btns = $$("[data-f]", body);
  btns.forEach(b => b.addEventListener("click", () => {
    const f = wb.dataset.f === b.dataset.f ? "" : b.dataset.f;
    wb.dataset.f = f;
    btns.forEach(x => x.setAttribute("aria-pressed", String(x.dataset.f === f)));
  }));
  initStack(body); initCallout(body); initBuild(body); initLinks(body); initTable(body); initFlaps(body);
  if (calm || motionPaused) $$("svg", body).forEach(freezeSvg);
  body.classList.remove("swap"); void body.offsetWidth; body.classList.add("swap");
}
function openBoard() {
  trackOnce("tldr", "TL;DR board");
  if (!board) return;
  if (board.hidden) boardFocus = document.activeElement;
  board.innerHTML = boardHTML();
  board.hidden = false;
  document.documentElement.style.overflow = "hidden";
  if (wafer) wafer.hold(true);
  renderView(boardView);
  const vbtn = $("#bdView", board), menu = $("#bdMenu", board), opts = $$(".bd-opt", menu);
  const setMenu = open => {
    menu.hidden = !open;
    vbtn.setAttribute("aria-expanded", String(open));
    if (open) ($('.bd-opt[aria-checked="true"]', menu) || opts[0]).focus();
  };
  vbtn.addEventListener("click", () => setMenu(menu.hidden));
  opts.forEach(o => o.addEventListener("click", () => {
    setMenu(false);
    if (o.dataset.v !== boardView) { renderView(o.dataset.v); const sc = $(".bd-scroll", board); if (sc) sc.scrollTop = 0; }
    vbtn.focus();
  }));
  menu.addEventListener("keydown", e => {
    const i = opts.indexOf(document.activeElement), n = opts.length;
    const to = { ArrowDown: i + 2, ArrowRight: i + 1, ArrowUp: i - 2, ArrowLeft: i - 1, Home: 0, End: n - 1 }[e.key];
    if (to !== undefined) { e.preventDefault(); opts[(to + n) % n].focus(); }
  });
  board.addEventListener("click", e => { if (!menu.hidden && !e.target.closest(".bd-view")) setMenu(false); });
  $("#boardClose", board).addEventListener("click", () => closeBoard(true));
  if (boardKeys) document.removeEventListener("keydown", boardKeys);
  boardKeys = e => {
    if (board.hidden || !memo.hidden || e.key !== "Escape") return;
    if (!menu.hidden) { setMenu(false); vbtn.focus(); } else closeBoard(true);
  };
  document.addEventListener("keydown", boardKeys);
  $("#boardClose", board).focus({ preventScroll: true });
}
function closeBoard(updateUrl) {
  if (!board || board.hidden) return;
  board.hidden = true;
  boardObs.forEach(o => o.disconnect()); boardObs = [];
  board.innerHTML = "";
  if (memo.hidden) { document.documentElement.style.overflow = ""; if (wafer) wafer.hold(false); }
  if (updateUrl) {
    try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
    if (boardFocus && document.contains(boardFocus)) boardFocus.focus({ preventScroll: true });
  }
}
const FILMS = [
  {
    id: "field-trip", title: "Echo’s Field Trip", short: "Field Trip", kind: "The feature", len: "3:57",
    src: "media/echo-field-trip.mp4", poster: "media/echo-field-trip.webp", preview: "media/echo-field-trip-preview.mp4",
    tag: "What is one second of AI made of? Echo rides one answer all the way down.",
    log: "You ask a chatbot something, and a second later there’s an answer. Echo dives into that second and rides it down, floor by floor, from the group chat to the gas well.",
    stops: [
      [0, "The question", "Up top"],
      [9.6, "molecules", "Ground floor · power"], [16, "bloom"],
      [21.8, "terafab", "Chips"], [28.2, "moat"], [34.4, "heat"], [40.2, "chipnames"], [46, "memory"], [51.8, "backend"], [58, "asic"], [64.2, "cuda"],
      [70.4, "ooms", "Infra"], [76.6, "light"], [82.8, "fleet"], [88.8, "neocloud"], [94.6, "gpulife"], [100.2, "tokens"], [106.2, "factory"],
      [112.4, "automate", "The lab"], [118.6, "race"], [124.6, "bias"], [130.8, "physical"], [137, "robots"],
      [143.4, "weights", "The vault"], [149.4, "silicon"], [155.2, "quantum"],
      [160.8, "agent", "Apps"], [167.2, "openclaw"], [173.2, "droids"], [179.4, "saas"], [185.4, "health"],
      [191.4, "paycheck", "Top floor · money"], [197.6, "contracts"], [203.8, "circular"],
      [210, "builders", "Step back"], [217.2, "screentime", "The campsite"]
    ]
  },
  {
    id: "zoom-out", title: "Zoom Out", short: "Zoom Out", kind: "Short film", len: "1:04",
    src: "media/zoom-out.mp4", poster: "media/zoom-out.webp", preview: "media/zoom-out-preview.mp4",
    tag: "From a transistor to a continent, in one unbroken shot.",
    log: "One continuous pull-back, from a transistor gate to the whole map. Fourteen orders of magnitude in about a minute.",
    stops: [
      [0, "The title"], [2.73, "moat", "Transistor"], [10.91, "memory", "Chip"], [19.09, "heat", "Rack"],
      [27.27, "ooms", "Campus"], [35.45, "molecules", "Region"], [38.35, "bloom"], [43.64, "fleet", "Continent"], [49.09, "×100,000,000,000,000", "The count"]
    ]
  },
  {
    id: "one-circle", title: "One Circle", short: "One Circle", kind: "Short film", len: "1:11",
    src: "media/one-circle.mp4", poster: "media/one-circle.webp", preview: "media/one-circle-preview.mp4",
    tag: "One ring turns into eleven things, from the send button to the moon.",
    log: "One ring never leaves the screen. It turns into eleven things, from the send button to the moon, over a waltz, because it goes round.",
    stops: [
      [2.73, "Send", "The button"], [8.18, "moat", "The lens"], [13.64, "backend", "The wafer"], [19.09, "heat", "The fan, retired"],
      [24.55, "molecules", "The turbine"], [30, "bloom", "The stopwatch"], [35.45, "tokens", "The coin"], [40.91, "weights", "The vault"],
      [46.36, "quantum", "The lock"], [51.82, "screentime", "The clock"], [57.27, "Time back", "The moon"]
    ]
  },
  {
    id: "the-drop", title: "The Drop", short: "The Drop", kind: "Short · vertical", len: "0:27", tall: true,
    src: "media/the-drop.mp4", poster: "media/the-drop.webp", preview: "media/the-drop-preview.mp4",
    tag: "How deep does one AI answer go? Five floors in twenty seconds.",
    log: "How deep does one AI answer go? Echo jumps through the glass and falls five floors, then lands hard.",
    stops: [
      [0, "The question", "The hook"], [2, "agent", "Floor −1 · apps"], [6, "weights", "Floor −2 · models"], [10, "ooms", "Floor −3 · infra"],
      [14, "moat", "Floor −4 · chips"], [18, "molecules", "Floor −5 · power"], [22, "The landing", "The bottom"]
    ]
  }
];
const filmBy = id => FILMS.find(f => f.id === id) || FILMS[0];
const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const stopName = k => byId[k] ? (byId[k].tldr || [byId[k].title])[0] : k;
const tripAt = id => { const s = FILMS[0].stops.find(x => x[1] === id); return s ? s[0] : null; };
const MODEL = { ooms: "", molecules: "?src=7ha", bloom: "?t=1e12&src=bloom" };
const modelLink = id => id in MODEL ? `<a class="memo-model" href="model/${MODEL[id]}"><span class="mm-c" aria-hidden="true"></span><span>Run the numbers in 3D</span></a>` : "";
const watchLink = id => { const t = tripAt(id); return t === null ? "" : `<a class="memo-watch" href="#watch/field-trip/${t}"><span class="mw-p" aria-hidden="true"></span><span>See it on Echo’s field trip <b>${mmss(t)}</b></span></a>`; };
const theater = $("#theater");
let thFocus = null, thKeys = null, routeHash = "";
function theaterHTML(f) {
  const rows = f.stops.map(([t, k, g]) => {
    const th = byId[k], n = stopName(k);
    return `<li class="th-row" data-t="${t}">${g ? `<span class="th-gk">${g}</span>` : ""}<div class="th-line">
        <button type="button" class="th-jump" data-t="${t}"><span class="th-time">${mmss(t)}</span><span class="th-n">${n}</span></button>
        ${th ? `<a class="th-read" href="#${k}">Read<span class="sr"> the thesis: ${n}</span></a>` : ""}</div></li>`;
  }).join("");
  return `<div class="th-head">
      <button class="btn" id="thClose" type="button">Close</button>
      <div class="th-meta"><span class="th-k">Now playing · ${f.kind}</span><span class="th-t" id="thTitle">${f.title}</span></div>
      <div class="th-reels" role="group" aria-label="Pick a film">${FILMS.map(x => `<button type="button" class="th-reel" data-film="${x.id}" aria-pressed="${x === f}"><b>${x.short}</b><small>${x.len}</small></button>`).join("")}</div>
    </div>
    <div class="th-body${f.tall ? " tall" : ""}">
      <div class="th-stage">
        <div class="th-screen"><video id="thVideo" controls playsinline preload="metadata" poster="${f.poster}"><source src="${f.src}" type="video/mp4"></video></div>
        <p class="th-log">${f.log}</p>
      </div>
      <aside class="th-stops" aria-label="Stops in ${f.title}">
        <p class="th-sk">Stops on this trip<small>Pick one to jump there. Each thesis opens from its stop.</small></p>
        <ol class="th-list" id="thList">${rows}</ol>
      </aside>
    </div>`;
}
function openTheater(id, at = 0) {
  if (!theater) return;
  const f = filmBy(id);
  trackOnce(`film/${f.id}`, f.title);
  if (theater.hidden) thFocus = document.activeElement;
  theater.innerHTML = theaterHTML(f);
  theater.hidden = false;
  document.documentElement.style.overflow = "hidden";
  if (wafer) wafer.hold(true);
  const v = $("#thVideo", theater), list = $("#thList", theater), rows = $$(".th-row", list);
  const go = s => {
    const play = () => { try { v.currentTime = s; } catch (e) {} v.play().catch(() => {}); };
    if (v.readyState >= 1) play(); else v.addEventListener("loadedmetadata", play, { once: true });
  };
  $$(".th-jump", list).forEach(b => b.addEventListener("click", () => go(+b.dataset.t)));
  $$(".th-read", list).forEach(a => a.addEventListener("click", () => closeTheater(false)));
  $$(".th-reel", theater).forEach(b => b.addEventListener("click", () => {
    if (b.getAttribute("aria-pressed") === "true") return;
    try { history.replaceState(null, "", `#watch/${b.dataset.film}`); } catch (e) {}
    openTheater(b.dataset.film);
    const r = $(`.th-reel[data-film="${b.dataset.film}"]`, theater); if (r) r.focus({ preventScroll: true });
  }));
  let on = -1;
  v.addEventListener("timeupdate", () => {
    let k = -1;
    rows.forEach((r, i) => { if (v.currentTime + .05 >= +r.dataset.t) k = i; });
    if (k === on) return;
    if (on >= 0) rows[on].classList.remove("on");
    on = k;
    if (k < 0) return;
    const r = rows[k];
    r.classList.add("on");
    if (list.scrollHeight > list.clientHeight + 4 && (r.offsetTop < list.scrollTop || r.offsetTop + r.offsetHeight > list.scrollTop + list.clientHeight))
      list.scrollTo({ top: r.offsetTop - list.clientHeight / 3, behavior: calm ? "auto" : "smooth" });
  });
  $("#thClose", theater).addEventListener("click", () => closeTheater(true));
  if (thKeys) document.removeEventListener("keydown", thKeys, true);
  thKeys = e => {
    if (theater.hidden || e.key !== "Escape") return;
    e.preventDefault(); e.stopImmediatePropagation();
    closeTheater(true);
  };
  document.addEventListener("keydown", thKeys, true);
  go(at);
  $("#thClose", theater).focus({ preventScroll: true });
}
function closeTheater(updateUrl) {
  if (!theater || theater.hidden) return;
  const v = $("#thVideo", theater);
  if (v) { v.pause(); v.removeAttribute("src"); $$("source", v).forEach(x => x.remove()); v.load(); }
  theater.hidden = true;
  theater.innerHTML = "";
  if (thKeys) { document.removeEventListener("keydown", thKeys, true); thKeys = null; }
  if (memo.hidden && (!board || board.hidden)) { document.documentElement.style.overflow = ""; if (wafer) wafer.hold(false); }
  if (updateUrl) { try { history.replaceState(null, "", routeHash || location.pathname + location.search); } catch (e) {} }
  if (thFocus && document.contains(thFocus)) thFocus.focus({ preventScroll: true });
}
const filmSecs = f => { const [m, x] = f.len.split(":"); return m * 60 + +x; };
const stopBin = k => byId[k] ? BINS[byId[k].stance].css : "var(--faint)";
const stopAttr = k => stopName(k).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
function ticksHTML(f, live) {
  const d = filmSecs(f);
  return f.stops.map(([t, k]) => {
    const at = `left:${(t / d * 100).toFixed(2)}%;--bin:${stopBin(k)}`;
    return live ? `<a href="#watch/${f.id}/${t}" style="${at}" data-t="${mmss(t)}" data-n="${stopAttr(k)}" aria-label="Play from ${mmss(t)}: ${stopAttr(k)}"></a>` : `<i style="${at}"></i>`;
  }).join("");
}
function renderFilms() {
  const grid = $("#filmsGrid");
  if (!grid) return;
  const [feat, ...rest] = FILMS;
  const no = i => String(i + 1).padStart(2, "0");
  const meta = $("#filmsMeta");
  if (meta) meta.textContent = `${FILMS.length} films · ${mmss(FILMS.reduce((a, f) => a + filmSecs(f), 0))} of footage · sound on`;
  grid.innerHTML = `<article class="scope" data-card>
      <div class="sc-head"><span>Trip 01 · ${feat.kind}</span><span>${feat.len} · ${feat.stops.length} stops</span></div>
      <button type="button" class="sc-open" data-film="${feat.id}" aria-label="Play ${feat.title}, ${feat.len}">
        <span class="sc-screen"><img src="${feat.poster}" alt="" width="1280" height="720" loading="lazy"><video class="pv" muted loop playsinline preload="none" src="${feat.preview}" aria-hidden="true"></video><span class="sc-fid" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="sc-play" aria-hidden="true"></span></span>
      </button>
      <div class="sc-strip"><div class="ticks">${ticksHTML(feat, true)}</div></div>
      <p class="sc-read" aria-hidden="true"><b></b><span></span></p>
      <div class="sc-cap"><b>${feat.title}</b><span>${feat.tag}</span><em class="sc-go">Play the feature <i>→</i></em></div>
    </article>
    <ul class="reels" aria-label="Short films">${rest.map((f, i) => `<li><button type="button" class="reel${f.tall ? " tall" : ""}" data-card data-film="${f.id}" aria-label="Play ${f.title}, ${f.len}">
        <span class="rl-thumb"><img src="${f.poster}" alt="" loading="lazy"><video class="pv" muted loop playsinline preload="none" src="${f.preview}" aria-hidden="true"></video><span class="rl-play" aria-hidden="true"></span></span>
        <span class="rl-tx"><small><em>Trip ${no(i + 1)}</em> · ${f.len}${f.tall ? " · vertical" : ""}</small><b>${f.title}</b><span class="rl-tag">${f.tag}</span><span class="ticks" aria-hidden="true">${ticksHTML(f, false)}</span></span>
      </button></li>`).join("")}</ul>`;
  $$("[data-film]", grid).forEach(b => b.addEventListener("click", () => { location.hash = `watch/${b.dataset.film}`; }));
  const hover = matchMedia("(hover: hover) and (pointer: fine)");
  $$("[data-card]", grid).forEach(c => {
    const v = $(".pv", c);
    v.addEventListener("playing", () => v.classList.add("on"));
    v.addEventListener("pause", () => v.classList.remove("on"));
    const start = () => { if (!hover.matches || calm || motionPaused) return; if (v.preload === "none") v.preload = "auto"; v.play().catch(() => {}); };
    const stop = () => { v.pause(); };
    c.addEventListener("pointerenter", start); c.addEventListener("pointerleave", stop);
    c.addEventListener("focusin", start); c.addEventListener("focusout", stop);
  });
  const read = $(".sc-read", grid), [rb, rs] = read.children;
  const idle = () => {
    read.classList.remove("live"); read.style.removeProperty("--bin");
    rb.textContent = `${feat.stops.length} stops`;
    rs.textContent = hover.matches ? "Hover a tick for the stop. Click it to start there." : "One for every thesis, after the question.";
  };
  idle();
  $$(".sc-strip a", grid).forEach(a => {
    const show = () => { read.classList.add("live"); read.style.setProperty("--bin", a.style.getPropertyValue("--bin")); rb.textContent = a.dataset.t; rs.textContent = a.dataset.n; };
    a.addEventListener("pointerenter", show); a.addEventListener("pointerleave", idle);
    a.addEventListener("focus", show); a.addEventListener("blur", idle);
  });
}
const nav = $("#nav");
if (nav) {
  const navH = () => document.documentElement.style.setProperty("--nav-h", `${nav.offsetHeight}px`);
  navH(); addEventListener("resize", navH);
  if (document.fonts) document.fonts.ready.then(navH);
}
function route() {
  const h = decodeURIComponent(location.hash.slice(1));
  if (h === "watch" || h.startsWith("watch/")) {
    const [, id, at] = h.split("/");
    openTheater(id, parseFloat(at) || 0);
    return;
  }
  closeTheater(false);
  routeHash = location.hash;
  if (h === "tldr") {
    boardBack = false;
    closeMemo(false);
    openBoard();
    return;
  }
  if (byId[h]) {
    if (board && !board.hidden) { boardBack = true; closeBoard(false); }
    openMemo(h);
    return;
  }
  boardBack = false;
  closeBoard(false);
  closeMemo(false);
  onScroll();
}
let wafer = null;
const depthEls = $$("[data-depth]");
const heroEl = $(".hero");
let canvas = $("#wafer");
const touch = matchMedia("(hover: none) and (pointer: coarse)");
function onScroll() {
  const y = window.scrollY;
  nav.classList.toggle("solid", y > 40);
  if (calm || motionPaused) return;
  const hh = heroEl.offsetHeight;
  if (y < hh * 1.2) {
    if (!touch.matches) canvas.style.transform = `translate3d(0,${(y * 0.38).toFixed(1)}px,0)`;
    else if (canvas.style.transform) canvas.style.transform = "";
    if (hqLayer) {
      hqLayer.style.transform = canvas.style.transform;
      const q = hqLayer.querySelector(".hero-q"), f = $(".feat-wrap");
      const o = q && f ? Math.min(1, Math.max(0, (f.getBoundingClientRect().top - q.getBoundingClientRect().bottom) / 40)) : 1;
      hqLayer.style.opacity = o < 1 ? o.toFixed(2) : "";
      hqLayer.style.visibility = o > 0 ? "" : "hidden";
    }
    if (wafer) wafer.setScroll(Math.min(1, y / hh));
  }
  for (const el of depthEls) {
    const r = el.parentElement.getBoundingClientRect();
    if (r.bottom < -200 || r.top > innerHeight + 200) continue;
    const c = r.top + r.height / 2 - innerHeight / 2;
    el.style.transform = `translate3d(0,${(-c * parseFloat(el.dataset.depth)).toFixed(1)}px,0)`;
  }
}
const LIT = Array.from({ length: 32 }, (_, i) => THESES[i] || null);
const TABLET_TALL = matchMedia("(min-width: 701px) and (max-width: 1100px) and (orientation: portrait)");
function waferLayout(w, h) {
  const fw = $(".feat-wrap", heroEl), nav = $("#nav"), zm = zoom();
  const stageH = Math.max(320 * zm, h - (fw ? fw.offsetHeight : 0));
  const top = nav ? nav.offsetHeight : 72 * zm;
  let R, cx, cy;
  if (w > 700 && !TABLET_TALL.matches) {
    const gutter = parseFloat(getComputedStyle($(".hero-copy", heroEl)).paddingLeft) || 32 * zm;
    const right = Math.min(w, (w + 1240 * zm) / 2) - gutter;
    R = Math.min((stageH - top) * .44, w * .26, 520 * zm);
    cx = Math.min(right - R * .6, w - R * .8);
    cy = waferY(R, top + 18 * zm, stageH - 18 * zm, w, zm, true);
    const fit = clearOfCopy(w, top, stageH, R, cx, cy, zm);
    if (fit) ({ R, cx, cy } = fit);
  } else if (w > 700) {
    const pad = parseFloat(getComputedStyle(heroEl).paddingTop) || 420 * zm;
    R = Math.min(w * .3, (pad - top) * .62, 340 * zm);
    cx = w * .58;
    cy = top + (pad - top) * .48;
  } else {
    R = Math.min(w * .44, 200 * zm);
    cx = w * .56;
    cy = (parseFloat(getComputedStyle(heroEl).paddingTop) || 300) * .5;
  }
  const center = [(cx - w / 2) / h, (h / 2 - cy) / h];
  return { R, center, dist: 1.75 * h / R, cx, cy, w, h };
}
const WAFER_UP = .48, WAFER_DOWN = .63;
function waferY(R, y0, y1, w, zm, quote) {
  const hb = heroEl.getBoundingClientRect(), a = $(".who", heroEl), b = $(".ctas", heroEl);
  const lo = y0 + WAFER_UP * R, hi = y1 - WAFER_DOWN * R - (quote && w >= 1000 ? 120 * zm : 0);
  if (!a || !b || lo > hi) return (y0 + y1) / 2;
  const t = a.getBoundingClientRect().top - hb.top, bot = b.getBoundingClientRect().bottom - hb.top;
  const want = (t + bot) / 2 + (bot - t) * .05 - (WAFER_DOWN - WAFER_UP) / 2 * R;
  return Math.max(lo, Math.min(want, hi));
}
function clearOfCopy(w, top, stageH, R0, cx0, cy0, zm) {
  const hb = heroEl.getBoundingClientRect();
  const box = el => {   // the words themselves, not the element's box: a headline line can stop well short of its box
    if (!el) return null;
    const rg = document.createRange(); rg.selectNodeContents(el);
    const rs = [...rg.getClientRects()].filter(r => r.width > 1);
    if (!rs.length) return null;
    return { l: Math.min(...rs.map(r => r.left)) - hb.left, r: Math.max(...rs.map(r => r.right)) - hb.left, t: Math.min(...rs.map(r => r.top)) - hb.top, b: Math.max(...rs.map(r => r.bottom)) - hb.top };
  };
  const h1 = box($("h1", heroEl)), le = box($(".lede", heroEl));
  if (!h1 || !le) return null;
  const pad = 18 * zm, AX = .95, AY = .5, CLIP = .25;
  const hits = (cx, cy, R, b) => cx - AX * R < b.r + pad && cx + AX * R > b.l - pad && cy + AY * R > b.t - pad && cy - AY * R < b.b + pad;
  if (!hits(cx0, cy0, R0, h1) && !hits(cx0, cy0, R0, le)) return null;
  const fits = [{ x0: h1.r + pad, y0: top + pad, y1: le.t - pad, quote: false }, { x0: Math.max(h1.r, le.r) + pad, y0: top + pad, y1: stageH - pad, quote: true }].map(g => {
    const R = Math.min(R0, (w - g.x0) / (2 * AX - CLIP), (g.y1 - g.y0) / (2 * AY));
    return R > 0 ? { R, cx: Math.max(g.x0 + AX * R, Math.min(cx0, w + CLIP * R - AX * R)), cy: g.quote ? waferY(R, g.y0, g.y1, w, zm, true) : Math.max((g.y0 + g.y1) / 2, waferY(R, g.y0, g.y1, w, zm, false)) } : null;
  });
  const [above, beside] = fits, best = beside && (!above || beside.R >= .9 * above.R) ? beside : above;
  return best && best.R >= .55 * R0 ? best : null;
}
function makeGL(cv, st, force) {
  let gl = null;
  try { gl = cv.getContext("webgl", { antialias: false, alpha: false, powerPreference: "high-performance", failIfMajorPerformanceCaveat: !force }); } catch (e) {}
  if (!gl) return null;
  const vs = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
  const fs = `precision highp float;
uniform vec2 uRes;uniform float uTime;uniform vec2 uMouse;uniform float uScroll;uniform float uExpose;uniform vec2 uCenter;uniform float uDist;
uniform vec2 uDies[32];uniform vec3 uBins[32];
mat3 rx(float a){float c=cos(a),s=sin(a);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);}
mat3 ry(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}
mat3 rz(float a){float c=cos(a),s=sin(a);return mat3(c,s,0.,-s,c,0.,0.,0.,1.);}
float h21(vec2 p){p=fract(p*vec2(233.34,851.73));p+=dot(p,p+23.45);return fract(p.x*p.y);}
vec3 env(vec3 r){
  vec3 b=mix(vec3(.02,.04,.07),vec3(.12,.27,.40),smoothstep(-.3,.9,r.y));
  float lamp=pow(max(dot(r,normalize(vec3(-.55,.65,.55))),0.),40.);
  float cool=pow(max(dot(r,normalize(vec3(.75,.15,.65))),0.),20.);
  return b+vec3(1.,.8,.64)*lamp*1.5+vec3(.25,.85,.85)*cool*.6;
}
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*uRes)/uRes.y-uCenter;
  vec3 ro=vec3(0.,0.,uDist);
  vec3 rd=normalize(vec3(uv,-1.75));
  float tilt=mix(1.0,.3,uScroll)+uMouse.y*.14;
  float yaw=-.38+uMouse.x*.22;
  mat3 R=ry(yaw)*rx(-tilt)*rz(uTime*.03);
  vec3 ex=R*vec3(1.,0.,0.),ey=R*vec3(0.,1.,0.),n=R*vec3(0.,0.,1.);
  float d=length(uv);
  float dw=d*uDist/1.75;
  float land=smoothstep(.55,1.,uRes.x/uRes.y),glow=exp(-dw*dw*.162);
  // a deep night-blue backdrop, easing into the page ink lower down; wide screens add a faint teal halo behind the wafer
  vec3 col=mix(vec3(.024,.078,.14),vec3(.027,.063,.114),smoothstep(.4,.72,gl_FragCoord.y/uRes.y));
  col+=vec3(.04,.24,.30)*glow*.32*land;
  col+=vec3(.95,.66,.48)*.03*exp(-length(uv+uCenter-vec2(-.9,.55))*1.6)*land;
  vec2 gp=gl_FragCoord.xy/uRes.y*30.;
  col+=vec3(.5,.78,.95)*smoothstep(.08,0.,length(fract(gp)-.5))*.05*exp(-d*1.1)*mix(.35,1.,land);
  float dn=dot(rd,n);
  if(abs(dn)>1e-4){
    float tt=-dot(ro,n)/dn;
    float tb=(-.024-dot(ro,n))/dn;
    vec3 pt=ro+rd*tt;vec2 qt=vec2(dot(pt,ex),dot(pt,ey));
    vec3 pb=ro+rd*tb;vec2 qb=vec2(dot(pb,ex),dot(pb,ey));
    bool hitT=tt>0.&&length(qt)<1.&&length(qt-vec2(0.,-1.))>.03;
    bool hitB=tb>0.&&length(qb)<1.&&length(qb-vec2(0.,-1.))>.03;
    if(hitT){
      float r=length(qt);
      float c=abs(dn);
      vec3 E=env(reflect(rd,n));
      float fres=pow(1.-c,4.);
      vec3 si=vec3(.035,.05,.075)+E*.5;
      float ds=.086;
      vec2 g=qt/ds+.5;
      vec2 id=floor(g);vec2 f=fract(g);
      vec2 c0=(id-.5)*ds,c1=(id+.5)*ds;
      float mr=max(max(length(c0),length(vec2(c1.x,c0.y))),max(length(vec2(c0.x,c1.y)),length(c1)));
      float full=step(mr,.955);
      float inDie=step(.06,f.x)*step(f.x,.94)*step(.06,f.y)*step(f.y,.94);
      vec2 bid=floor(f*vec2(3.,4.));
      float hb=h21(bid+id*1.37);
      vec3 Lr=reflect(rd,n);
      float hue=dot(Lr,normalize(vec3(-.4,.6,.7)))*2.1+qt.x*.5-qt.y*.22+.05*hb+.03*h21(id);
      vec3 rb=vec3(.25,.56,.86)+vec3(.2,.3,.14)*cos(6.28318*(hue+vec3(0.,.16,.32)));
      float arr=step(.2,f.x)*step(f.x,.8)*step(.18,f.y)*step(f.y,.82);
      float lines=1.-.22*arr*step(.5,fract(f.y*28.));
      vec3 dieCol=mix(vec3(.10,.15,.21),rb,.58)*(.62+.3*hb)*lines+E*.3;
      float sx=(qt.x+qt.y*.35+1.25)/2.5;
      float exposed=smoothstep(uExpose,uExpose-.06,sx);
      vec3 surf=mix(si,dieCol,full*inDie*exposed);
      surf+=vec3(.35,.95,.88)*exp(-pow((sx-uExpose)*55.,2.))*step(uExpose,1.05)*.9;
      for(int i=0;i<32;i++){
        float m=step(abs(id.x-uDies[i].x)+abs(id.y-uDies[i].y),.5)*inDie*full;
        surf=mix(surf,uBins[i]*(.78+.22*sin(uTime*2.2+float(i)*1.7))+E*.12,m*.9*exposed);
      }
      surf+=smoothstep(.975,1.,r)*.3;
      surf+=E*fres*.8;
      col=surf;
    } else if(hitB){
      vec3 E=env(reflect(rd,n));
      col=vec3(.24,.32,.42)*(.45+.55*E.b);
    }
  }
  col*=1.-.3*smoothstep(.7,1.6,length(uv+uCenter));
  gl_FragColor=vec4(pow(col,vec3(.93)),1.);
}`;
  const sh = (type, src) => { const x = gl.createShader(type); gl.shaderSource(x, src); gl.compileShader(x); return gl.getShaderParameter(x, gl.COMPILE_STATUS) ? x : null; };
  const v = sh(gl.VERTEX_SHADER, vs), f = sh(gl.FRAGMENT_SHADER, fs);
  if (!v || !f) return null;
  const pr = gl.createProgram();
  gl.attachShader(pr, v); gl.attachShader(pr, f); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = name => gl.getUniformLocation(pr, name);
  const u = { res: U("uRes"), time: U("uTime"), mouse: U("uMouse"), scroll: U("uScroll"), expose: U("uExpose"), center: U("uCenter"), dist: U("uDist") };
  const hex3 = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  gl.uniform2fv(U("uDies"), new Float32Array(LIT.flatMap(t => (t ? t.die : [99, 99]))));
  gl.uniform3fv(U("uBins"), new Float32Array(LIT.flatMap(t => (t ? hex3(BINS[t.stance].hex) : [0, 0, 0]))));
  let W = 1, H = 1, L = null;
  return {
    kind: "gl",
    resize(w, h, sc) {
      const nW = Math.max(1, Math.round(w * sc)), nH = Math.max(1, Math.round(h * sc));
      if (nW !== W || nH !== H) { W = nW; H = nH; cv.width = W; cv.height = H; gl.viewport(0, 0, W, H); }
      L = waferLayout(w, h);
    },
    draw(t) {
      gl.uniform2f(u.res, W, H);
      gl.uniform1f(u.time, t);
      gl.uniform2f(u.mouse, st.mouse[0], st.mouse[1]);
      gl.uniform1f(u.scroll, calm ? 0 : st.scroll);
      gl.uniform1f(u.expose, calm ? 1.3 : Math.min(1.3, 0.05 + t / 2.6));
      gl.uniform2f(u.center, L.center[0], L.center[1]);
      gl.uniform1f(u.dist, L.dist);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
  };
}
function make2D(cv, st) {
  let ctx = null;
  try { ctx = cv.getContext("2d", { alpha: false }); } catch (e) {}
  if (!ctx) return null;
  const ds = 1 / 11.63, N = 12, dies = [];
  for (let i = -N; i <= N; i++) for (let j = -N; j <= N; j++) {
    const x0 = (i - .5) * ds, x1 = (i + .5) * ds, y0 = (j - .5) * ds, y1 = (j + .5) * ds;
    if (Math.max(Math.hypot(x0, y0), Math.hypot(x1, y0), Math.hypot(x0, y1), Math.hypot(x1, y1)) > .955) continue;
    const k = LIT.findIndex(t => t && t.die[0] === i && t.die[1] === j);
    const hs = Math.abs(Math.sin(i * 127.1 + j * 311.7) * 43758.5453) % 1;
    dies.push({ x: i * ds, y: -j * ds, sx: (i * ds + j * ds * .35 + 1.25) / 2.5, h: hs, lit: k >= 0 ? BINS[LIT[k].stance].hex : null, k });
  }
  const TAU = Math.PI * 2, sz = ds * .88;
  let sc = 1, L = null;
  const disc = () => { ctx.beginPath(); ctx.arc(0, 0, 1, 0, TAU); };
  return {
    kind: "2d",
    resize(w, h, s) {
      sc = s;
      const nW = Math.max(1, Math.round(w * s)), nH = Math.max(1, Math.round(h * s));
      if (cv.width !== nW || cv.height !== nH) { cv.width = nW; cv.height = nH; }
      L = waferLayout(w, h);
    },
    draw(t) {
      const { cx, cy, R, w, h } = L;
      ctx.setTransform(sc, 0, 0, sc, 0, 0);
      ctx.fillStyle = "#07101d";
      ctx.fillRect(0, 0, w, h);
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.9);
      glow.addColorStop(0, "rgba(30,110,150,.5)");
      glow.addColorStop(1, "rgba(7,16,29,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);
      const tilt = (1.0 - .7 * (calm ? 0 : st.scroll)) + st.mouse[1] * .14;
      const yaw = -.38 + st.mouse[0] * .22, sq = Math.max(.12, Math.cos(tilt)), spin = t * .03;
      const expose = calm ? 2 : Math.min(2, .05 + t / 2.6);
      const base = (dy = 0) => { ctx.setTransform(sc, 0, 0, sc, 0, 0); ctx.translate(cx, cy + dy); ctx.rotate(yaw * .5); ctx.scale(R, R * sq); };
      base(R * .05 * Math.sin(tilt)); disc(); ctx.fillStyle = "#1a2c40"; ctx.fill();
      base();
      const surf = ctx.createLinearGradient(-1, -1, 1, 1);
      surf.addColorStop(0, "#1d3a57"); surf.addColorStop(.5, "#0f2236"); surf.addColorStop(1, "#173550");
      disc(); ctx.fillStyle = surf; ctx.fill();
      ctx.rotate(spin);
      const cs = Math.cos(spin), sn = Math.sin(spin), m = st.mouse[0];
      for (const d of dies) {
        if (d.sx > expose) continue;
        if (d.lit) { ctx.globalAlpha = .82 + .18 * Math.sin(t * 2.2 + d.k * 1.7); ctx.fillStyle = d.lit; }
        else {
          const wx = d.x * cs - d.y * sn, wy = d.x * sn + d.y * cs;
          const hue = 200 + 30 * Math.sin(wx * 2.1 - wy * 1.3 + m * .8 + d.h * .5) + 12 * wy;
          ctx.globalAlpha = 1;
          ctx.fillStyle = `hsl(${hue.toFixed(0)},58%,${(36 + 18 * d.h).toFixed(0)}%)`;
        }
        ctx.fillRect(d.x - sz / 2, d.y - sz / 2, sz, sz);
      }
      ctx.globalAlpha = 1;
      ctx.beginPath(); ctx.arc(0, 1, .035, 0, TAU); ctx.fillStyle = "#07101d"; ctx.fill();
      base();
      ctx.lineWidth = .012; ctx.strokeStyle = "rgba(206,226,245,.55)"; disc(); ctx.stroke();
      const sheen = ctx.createLinearGradient(-1, -.5, .7, .6);
      sheen.addColorStop(0, "rgba(255,255,255,0)"); sheen.addColorStop(.45, "rgba(255,255,255,.1)"); sheen.addColorStop(.62, "rgba(255,255,255,0)");
      disc(); ctx.fillStyle = sheen; ctx.fill();
    }
  };
}
let hqLayer = null;
function makeTag() {
  const btn = $(".hero-q"), home = $(".hero-copy", heroEl);
  if (!btn || !home) return null;
  const layer = hqLayer = document.createElement("div");
  layer.className = "hq-layer";
  layer.innerHTML = `<svg class="hq-trace" aria-hidden="true"><path class="hq-tr"/><path class="hq-pl" pathLength="100"/><circle class="hq-nr" r="5.5"/><circle class="hq-nd" r="1.8"/></svg>`;
  home.after(layer); // after the copy, so Tab reaches the buttons first
  const svg = $("svg", layer), path = $(".hq-tr", layer), pulse = $(".hq-pl", layer), ring = $(".hq-nr", layer), dot = $(".hq-nd", layer);
  const wide = matchMedia("(min-width: 1000px)"), N = 120, TAU = Math.PI * 2;
  let on = false, L = null, bw = 0, minX = 0, zm = 1, dir = 0;
  const place = () => {
    if (wide.matches === on) return;
    on = wide.matches;
    heroEl.classList.toggle("hq-hung", on);
    if (on) layer.appendChild(btn);
    else { btn.style.transform = ""; $(".ctas", home).after(btn); }
  };
  const proj = (kind, st, t, a, b, low) => {
    const scroll = calm ? 0 : st.scroll, tilt = (1 - .7 * scroll) + st.mouse[1] * .14, yaw = -.38 + st.mouse[0] * .22;
    if (kind === "gl") {
      const sp = t * .03, cs = Math.cos(sp), sn = Math.sin(sp);
      let x = a * cs - b * sn, y = a * sn + b * cs, z = low ? -.024 : 0;
      const ct = Math.cos(-tilt), st2 = Math.sin(-tilt);
      [y, z] = [y * ct - z * st2, y * st2 + z * ct];
      const cy = Math.cos(yaw), sy = Math.sin(yaw);
      [x, z] = [x * cy + z * sy, -x * sy + z * cy];
      const k = 1.75 / (L.dist - z);
      return [(x * k + L.center[0]) * L.h + L.w / 2, L.h / 2 - (y * k + L.center[1]) * L.h];
    }
    const sp = t * .03, cs = Math.cos(sp), sn = Math.sin(sp), sq = Math.max(.12, Math.cos(tilt)), f = yaw * .5;
    const x = (a * cs - b * sn) * L.R, y = (a * sn + b * cs) * L.R * sq;
    return [L.cx + x * Math.cos(f) - y * Math.sin(f), L.cy + (low ? L.R * .05 * Math.sin(tilt) : 0) + x * Math.sin(f) + y * Math.cos(f)];
  };
  return {
    resize(w, h) {
      place();
      L = waferLayout(w, h);
      zm = zoom();
      svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
      if (!on) return;
      bw = btn.offsetWidth;
      const hl = heroEl.getBoundingClientRect().left;
      minX = Math.max(...[$(".lede", home), $(".ctas > :last-child", home)].map(e => e ? e.getBoundingClientRect().right - hl : 0)) + 28 * zm;
    },
    frame(t, st, kind) {
      if (!on || !L) return;
      const nTh = kind === "gl" ? -Math.PI / 2 : Math.PI / 2, rr = 1 + 7 / L.R;
      const rimY = th => proj(kind, st, t, Math.cos(th) * rr, Math.sin(th) * rr, true)[1], sp = t * .03, step = TAU / N;
      let bi = 0, by = -1e9;
      for (let i = 0; i < N; i++) { const y = rimY(i * step - sp); if (y > by) { by = y; bi = i; } }
      const ya = rimY((bi - 1) * step - sp), yb = rimY((bi + 1) * step - sp), den = ya - 2 * by + yb;
      const lowTh = (bi + (den < 0 ? .5 * (ya - yb) / den : 0)) * step - sp;
      let d = ((lowTh - nTh) % TAU + TAU * 1.5) % TAU - Math.PI;
      if (dir && Math.sign(d) !== dir && Math.abs(d) > Math.PI - .4) d -= Math.sign(d) * TAU;
      if (Math.abs(d) > .05) dir = Math.sign(d);
      const steps = Math.max(2, Math.ceil(Math.abs(d) / .04)), pts = [];
      const n0 = proj(kind, st, t, 0, kind === "gl" ? -1 : 1, false);
      for (let i = 0; i <= steps; i++) {
        const th = nTh + d * i / steps;
        pts.push(proj(kind, st, t, Math.cos(th) * rr, Math.sin(th) * rr, true));
      }
      const [lx, ly] = pts[pts.length - 1], drop = 26 * zm;
      const dd = `M${n0[0].toFixed(1)} ${n0[1].toFixed(1)}` + pts.map(([x, y]) => `L${x.toFixed(1)} ${y.toFixed(1)}`).join("") + `L${lx.toFixed(1)} ${(ly + drop).toFixed(1)}`;
      path.setAttribute("d", dd);
      pulse.setAttribute("d", dd);
      ring.setAttribute("cx", n0[0].toFixed(1)); ring.setAttribute("cy", n0[1].toFixed(1));
      dot.setAttribute("cx", n0[0].toFixed(1)); dot.setAttribute("cy", n0[1].toFixed(1));
      const x = Math.min(Math.max(lx, minX + bw / 2), L.w - 24 * zm - bw / 2);
      btn.style.transform = `translate(${(x - bw / 2).toFixed(1)}px,${(ly + drop + 2 * zm).toFixed(1)}px)`;
    }
  };
}
function initWafer() {
  const st = { mouse: [0, 0], target: [0, 0], scroll: 0, scrollTo: 0 };
  const t0 = performance.now();
  const q = location.search;
  const fresh = () => { const c = canvas.cloneNode(false); canvas.replaceWith(c); canvas = c; return c; };
  let r = /[?&]gl=0\b/.test(q) ? null : makeGL(canvas, st, /[?&]gl=1\b/.test(q));
  if (!r) r = make2D(fresh(), st);
  if (!r) { heroEl.classList.add("no-gl"); return null; }
  heroEl.dataset.renderer = r.kind;
  const tag = makeTag();
  let running = false, raf = 0, visible = false, held = false, last = 0, frames = 0, slow = 0;
  const size = () => {
    const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight;
    let s = Math.min(window.devicePixelRatio || 1, r.kind === "gl" ? 1.5 : 2);
    const cap = r.kind === "gl" ? 1.6e6 : 4e6;
    if (w * h * s * s > cap) s = Math.sqrt(cap / (w * h));
    r.resize(w, h, s);
    if (tag) tag.resize(w, h);
  };
  const frame = now => {
    st.mouse[0] += (st.target[0] - st.mouse[0]) * .05;
    st.mouse[1] += (st.target[1] - st.mouse[1]) * .05;
    st.scroll += (st.scrollTo - st.scroll) * .3;
    const t = (now - t0) / 1000;
    r.draw(t);
    if (tag) tag.frame(t, st, r.kind);
  };
  const sync = () => {
    if (!r) return;
    const want = visible && !held && !motionPaused;
    if (want && !running) { running = true; last = 0; raf = requestAnimationFrame(loop); }
    else if (!want && running) { running = false; cancelAnimationFrame(raf); }
    if (!running) frame(performance.now());
  };
  const fallback = () => {
    running = false;
    cancelAnimationFrame(raf);
    r = make2D(fresh(), st);
    if (!r) { heroEl.classList.add("no-gl"); return; }
    heroEl.dataset.renderer = "2d";
    size();
    sync();
  };
  function loop(now) {
    if (!running || !r) return;
    raf = requestAnimationFrame(loop);
    if (last && now - last < 10) return;
    if (r.kind === "gl" && last) {
      frames++;
      if (frames > 10 && now - last > 50) slow++;
      if (frames === 70 && slow > 30) { fallback(); return; }
    }
    last = now;
    frame(now);
  }
  addEventListener("resize", () => { if (!r) return; size(); if (!running) frame(performance.now()); });
  if (window.ResizeObserver) new ResizeObserver(() => { if (!r) return; size(); if (!running) frame(performance.now()); }).observe(heroEl);
  addEventListener("pointermove", e => { st.target[0] = e.clientX / innerWidth * 2 - 1; st.target[1] = -(e.clientY / innerHeight * 2 - 1); }, { passive: true });
  if (r.kind === "gl") canvas.addEventListener("webglcontextlost", e => { e.preventDefault(); fallback(); });
  size();
  frame(performance.now());
  if (document.fonts) document.fonts.ready.then(() => { size(); frame(performance.now()); });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }).observe(heroEl);
  return { setScroll(p) { st.scrollTo = p; if (!running) st.scroll = p; }, hold(v) { held = v; sync(); }, sync };
}
const ECHO_CLASSICS = [
  { pose: "wave", n: "Wave", d: "Hi, I’m Echo!" },
  { pose: "idle", n: "Idle", d: "Set your echo" },
  { pose: "swim", n: "Swim", d: "Finding the overlap" },
  { pose: "sleep", n: "Snooze", d: "Quiet means quiet" },
  { pose: "cheer", n: "Cheer", d: "It’s a tempo!" },
  { pose: "run", n: "Run", d: "Free now" },
  { pose: "dance", n: "Dance", d: "That happened" }
];
const ECHO_CREW = [
  { pose: "idle", acc: "wafer", n: "Wafer", d: "Hosting the theses map", go: "#theses", goText: "See the wafer map" },
  { pose: "idle", acc: "memo", n: "Analyst", d: "Grading Situational Awareness", go: "#scorecard", goText: "See the grades" },
  { pose: "spacewalk", acc: "spacewalk", n: "Astronaut", d: "For thinking big" }
];
function buildLine() {
  const stage = $("#lineStage"), track = $("#lineTrack"), readout = $("#lineReadout"), count = $("#lineCount");
  if (!stage) return;
  const thesis = THESES.map(t => ({ ...t.echo, n: t.echo.name, t }));
  const classic = ECHO_CLASSICS.map(p => ({ ...p, kind: "classic" }));
  const crew = ECHO_CREW.map(p => ({ ...p, kind: "crew" }));
  const others = [...classic.slice(1), ...crew];
  const cast = [classic[0]];
  thesis.forEach((p, i) => { cast.push(p); if (others[i]) cast.push(others[i]); });
  others.slice(thesis.length).forEach(p => cast.push(p));
  const N = cast.length;
  const order = cast.map((_, i) => N - 1 - i);
  const tag = p => p.t ? `<span class="bin" style="--bin:${BINS[p.t.stance].css}">${BINS[p.t.stance].label}</span>`
    : p.kind === "classic" ? `<span class="bin" style="--bin:var(--violet)">EchoTempo app</span>` : `<span class="bin" style="--bin:var(--dim)">Site crew</span>`;
  const item = (p, k, ghost) => {
    const inner = `<span class="li-echo">${echo(p)}</span><span class="li-tray"></span><span class="li-tag"><b>${p.n}</b>${tag(p)}</span>`;
    const hit = p.t
      ? `<a class="li-hit" href="#${p.t.id}" draggable="false"${ghost ? ` tabindex="-1"` : ""} aria-label="${p.n} Echo: open “${p.t.short}”">${inner}</a>`
      : `<div class="li-hit">${inner}</div>`;
    return `<li class="li-item${p.t ? " is-link" : ""}" data-k="${k}">${hit}</li>`;
  };
  const set = ghost => `<ol class="li-set"${ghost ? ` aria-hidden="true"` : ` aria-label="Echoes on the test line"`}>${order.map(i => item(cast[i], i, ghost)).join("")}</ol>`;
  track.innerHTML = set(true) + set(false);
  const byK = k => $$(`.li-item[data-k="${k}"]`, track);
  const say = (k, how) => {
    const p = cast[k];
    const head = `<p class="lr-k">${how} · Unit ${String(k + 1).padStart(2, "0")} of ${N}</p><p class="lr-n">${p.n} Echo</p>`;
    let body, go = "";
    if (p.t) {
      body = `<p class="lr-d">${tag(p)} <span>Die ${dieLabel(p.t.die)} · ${p.t.short}</span></p>`;
      go = `<a class="lr-go" href="#${p.t.id}">Open the thesis →</a>`;
    } else {
      body = `<p class="lr-d">${tag(p)} <span>${p.d}</span></p>`;
      if (p.go) go = `<a class="lr-go" href="${p.go}">${p.goText} →</a>`;
      else if (p.kind === "classic") go = `<a class="lr-go" href="${CONFIG.echotempoSite}" target="_blank" rel="noopener">Meet EchoTempo →</a>`;
    }
    readout.innerHTML = head + body + go;
    count.textContent = `${k + 1} / ${N}`;
  };
  let sp = 0, W = 0, S = 0, x = 0, v = 0, last = 0, raf = 0;
  let real = false, visible = false, hover = false, focusK = -1, drag = null, glideTo = null, under = -1, shown = -1, suppress = false;
  const mod = (a, m) => ((a % m) + m) % m;
  const measure = () => {
    const first = $(".li-item", track);
    const w = first ? first.getBoundingClientRect().width : 0;
    real = w > 0 && stage.clientWidth > 0;
    sp = w || 170; W = sp * N; S = stage.clientWidth || innerWidth;
  };
  const centerOf = k => mod(x + (N - 1 - k) * sp + sp / 2 - S / 2 + W / 2, W) - W / 2 + S / 2;
  const xFor = k => mod(S / 2 - (N - 1 - k) * sp - sp / 2, W);
  const apply = () => {
    track.style.transform = `translate3d(${(mod(x, W) - W).toFixed(1)}px,0,0)`;
    stage.style.setProperty("--bx", `${mod(x, 40 * zoom()).toFixed(1)}px`);
  };
  const probe = () => {
    let best = -1, bd = Infinity;
    for (let k = 0; k < N; k++) { const d = Math.abs(centerOf(k) - S / 2); if (d < bd) { bd = d; best = k; } }
    const k = bd < sp * .3 ? best : -1;
    if (k !== under) {
      if (under >= 0) byK(under).forEach(el => el.classList.remove("under"));
      under = k;
      if (k >= 0) byK(k).forEach(el => el.classList.add("under"));
      stage.classList.toggle("scanning", k >= 0);
      if (k >= 0 && !hover && focusK < 0 && k !== shown) { shown = k; say(k, "Probing"); }
    }
  };
  const still = () => calm || motionPaused;
  const tick = now => {
    raf = 0;
    const dt = Math.min(.1, (now - (last || now)) / 1000); last = now;
    if (drag) {
    } else if (glideTo !== null) {
      const diff = mod(glideTo - x + W / 2, W) - W / 2;
      x += diff * Math.min(1, dt * 7);
      if (Math.abs(diff) < .5) { x = glideTo; glideTo = null; v = 0; }
    } else {
      const zm = zoom(), target = still() || hover || focusK >= 0 ? 0 : (S < 700 * zm ? 34 : 46) * zm;
      v += (target - v) * Math.min(1, dt * (Math.abs(v) > Math.abs(target) ? 2.2 : 1.2));
      x += v * dt;
    }
    x = mod(x, W);
    apply(); probe();
    if (visible) raf = requestAnimationFrame(tick);
  };
  const wake = () => { if (visible && !raf) { last = 0; raf = requestAnimationFrame(tick); } };
  const goTo = k => { glideTo = xFor(mod(k, N)); shown = -1; wake(); };
  stage.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") hover = true; });
  stage.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") { hover = false; shown = -1; } });
  stage.addEventListener("pointerover", e => {
    const li = e.target.closest(".li-item");
    if (li && e.pointerType === "mouse" && !drag) { $$(".li-item.hot", track).forEach(el => el.classList.remove("hot")); byK(li.dataset.k).forEach(el => el.classList.add("hot")); shown = +li.dataset.k; say(+li.dataset.k, "Inspecting"); }
  });
  stage.addEventListener("pointerout", e => {
    const li = e.target.closest(".li-item");
    if (li && !li.contains(e.relatedTarget)) byK(li.dataset.k).forEach(el => el.classList.remove("hot"));
  });
  stage.addEventListener("pointerdown", e => {
    if (e.button !== 0) return;
    drag = { x0: e.clientX, from: x, moved: 0, lx: e.clientX, lt: performance.now(), vx: 0, id: e.pointerId };
    glideTo = null;
  });
  addEventListener("pointermove", e => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x0;
    if (!drag.moved && Math.abs(dx) > 6) { drag.moved = 1; stage.classList.add("dragging"); try { stage.setPointerCapture(e.pointerId); } catch (_) {} }
    if (drag.moved) {
      const now = performance.now(), dt = Math.max(1, now - drag.lt);
      drag.vx = drag.vx * .6 + ((e.clientX - drag.lx) / dt * 1000) * .4;
      drag.lx = e.clientX; drag.lt = now;
      x = mod(drag.from + dx, W); wake();
    }
  });
  const release = e => {
    if (!drag || (e && e.pointerId !== drag.id)) return;
    if (drag.moved) { suppress = true; v = Math.max(-1600 * zoom(), Math.min(1600 * zoom(), drag.vx)); setTimeout(() => (suppress = false), 0); }
    stage.classList.remove("dragging");
    drag = null; wake();
  };
  addEventListener("pointerup", release);
  addEventListener("pointercancel", release);
  stage.addEventListener("click", e => { if (suppress) { e.preventDefault(); e.stopPropagation(); suppress = false; } }, true);
  stage.addEventListener("dragstart", e => e.preventDefault());
  stage.addEventListener("focusin", e => {
    const li = e.target.closest(".li-item"); if (!li) return;
    focusK = +li.dataset.k; byK(focusK).forEach(el => el.classList.add("focus")); say(focusK, "Selected"); goTo(focusK);
  });
  stage.addEventListener("focusout", e => {
    const li = e.target.closest(".li-item"); if (li) byK(li.dataset.k).forEach(el => el.classList.remove("focus"));
    focusK = -1; shown = -1; wake();
  });
  const current = () => under >= 0 ? under : (shown >= 0 ? shown : 0);
  $("#lineNext").addEventListener("click", () => { const k = mod(current() + 1, N); say(k, "Selected"); shown = k; goTo(k); });
  $("#lineBack").addEventListener("click", () => { const k = mod(current() - 1, N); say(k, "Selected"); shown = k; goTo(k); });
  const layout = () => { const k = current(); measure(); x = xFor(k); apply(); probe(); };
  addEventListener("resize", () => { layout(); wake(); });
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && (!real || stage.clientWidth !== S)) layout();
    wake();
  }, { rootMargin: "120px" }).observe(stage);
  measure(); x = xFor(0); apply(); say(0, "Probing"); shown = 0; probe();
  buildLine.wake = wake;
}
const RIM_QUOTE = {
  q: ["If you have zero sum economics with no growth, you have to have zero sum politics.", "In a high growth environment, you have positive sum economics, which means you have positive sum politics."],
  who: "Marc Andreessen",
  where: "on Uncommon Knowledge with Peter Robinson, January 2025",
  href: "https://www.hoover.org/plus/research/marc-andreessen-its-morning-again-america",
  mine: "The way out of a fight over slices is a bigger pie, and pies grow at the frontier. Every die on this wafer is a bet on one.",
  creed: "And I think one of the most patriotic things a person can do for their country is fight for the positive sum, through innovation, so the country grows its way out of the fights that divide it."
};
function buildRimQuote() {
  const svg = $("#wmap"), wm = $(".wafermap"), R = 11.63 * 24;
  if (!svg || !wm) return;
  const sq = document.createElement("button");
  sq.type = "button";
  sq.className = "scribe sq";
  sq.setAttribute("aria-haspopup", "dialog");
  sq.setAttribute("aria-label", `Always play for the positive sum: open a quote from ${RIM_QUOTE.who}`);
  const rad = a => a * Math.PI / 180, at = (r, a) => [r * Math.cos(rad(a)), r * Math.sin(rad(a))];
  const arc = (r, a0, a1) => `M${at(r, a0).map(v => v.toFixed(1)).join(" ")}A${r} ${r} 0 0 0 ${at(r, a1).map(v => v.toFixed(1)).join(" ")}`;
  const START = 84.5, LABEL = "ALWAYS PLAY FOR THE POSITIVE SUM";
  sq.innerHTML = `<svg viewBox="-310 -310 620 620" aria-hidden="true"><path id="quoteArc" fill="none"/><path class="sb-hit"/>` +
    `<g class="sq-mark"><circle class="sq-ring"/><path class="sq-cross"/></g>` +
    `<text class="sb-t"><textPath href="#quoteArc">${LABEL}</textPath></text></svg>`;
  wm.appendChild(sq);
  const t = $(".sb-t", sq), mark = $(".sq-mark", sq), hit = $(".sb-hit", sq);
  let fs0 = 0;
  const size = () => {
    const k = svg.getBoundingClientRect().width / 620;
    if (!k) return;
    const fs = Math.max(13, 11 / k);
    if (Math.abs(fs - fs0) < .05) return;
    fs0 = fs;
    t.setAttribute("font-size", fs.toFixed(1));
    const RT = R + 8 + fs * .95, deg = len => len * 180 / Math.PI / RT;
    const aMark = START - deg(fs * .9), aText = aMark - deg(fs * 1.1), aEnd = aText - deg(fs * 22);
    $("#quoteArc", sq).setAttribute("d", arc(RT, aText, aEnd - 2));
    const [x, y] = at(RT - fs * .36, aMark), r = fs * .55;
    mark.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
    $(".sq-ring", sq).setAttribute("r", r.toFixed(1));
    $(".sq-cross", sq).setAttribute("d", `M${-r * 1.6} 0H${r * 1.6}M0 ${-r * 1.6}V${r * 1.6}`);
    hit.setAttribute("d", arc(RT - fs * .4, START, aEnd));
    hit.style.strokeWidth = Math.max(30, fs * 2.6);
  };
  size();
  if (document.fonts) document.fonts.ready.then(() => { fs0 = 0; size(); });
  if (window.ResizeObserver) new ResizeObserver(size).observe(svg);
  const card = document.createElement("div");
  card.className = "sq-card";
  card.hidden = true;
  card.setAttribute("role", "dialog");
  card.setAttribute("aria-label", `Quote from ${RIM_QUOTE.who}`);
  card.innerHTML = `<span class="sq-c sq-c1"></span><span class="sq-c sq-c2"></span><span class="sq-c sq-c3"></span><span class="sq-c sq-c4"></span>` +
    `<button type="button" class="sq-x" aria-label="Close">×</button>` +
    `<p class="sq-k">Etched on the rim</p>` +
    `<svg class="sq-wafers" viewBox="0 0 340 146" aria-hidden="true"><g class="sq-zero"><circle class="sq-wf" cx="80" cy="58" r="33"/><circle class="sq-notch" cx="80" cy="91" r="3.2"/><rect class="sq-da" x="52.9" y="46.9" width="6.2" height="6.2" rx="1"/><rect class="sq-da" x="52.9" y="54.9" width="6.2" height="6.2" rx="1"/><rect class="sq-da" x="52.9" y="62.9" width="6.2" height="6.2" rx="1"/><rect class="sq-da" x="60.9" y="38.9" width="6.2" height="6.2" rx="1"/><rect class="sq-da" x="60.9" y="46.9" width="6.2" height="6.2" rx="1"/><rect class="sq-da" x="60.9" y="54.9" width="6.2" height="6.2" rx="1"/><rect class="sq-da" x="60.9" y="62.9" width="6.2" height="6.2" rx="1"/><rect class="sq-da" x="60.9" y="70.9" width="6.2" height="6.2" rx="1"/><rect class="sq-db" x="84.9" y="30.9" width="6.2" height="6.2" rx="1"/><rect class="sq-db" x="84.9" y="38.9" width="6.2" height="6.2" rx="1"/><rect class="sq-db" x="84.9" y="46.9" width="6.2" height="6.2" rx="1"/><rect class="sq-db" x="84.9" y="54.9" width="6.2" height="6.2" rx="1"/><rect class="sq-db" x="84.9" y="62.9" width="6.2" height="6.2" rx="1"/><rect class="sq-db" x="84.9" y="70.9" width="6.2" height="6.2" rx="1"/><rect class="sq-db" x="84.9" y="78.9" width="6.2" height="6.2" rx="1"/><rect class="sq-db" x="92.9" y="38.9" width="6.2" height="6.2" rx="1"/><rect class="sq-db" x="92.9" y="46.9" width="6.2" height="6.2" rx="1"/><rect class="sq-db" x="92.9" y="54.9" width="6.2" height="6.2" rx="1"/><rect class="sq-db" x="92.9" y="62.9" width="6.2" height="6.2" rx="1"/><rect class="sq-db" x="92.9" y="70.9" width="6.2" height="6.2" rx="1"/><rect class="sq-db" x="100.9" y="46.9" width="6.2" height="6.2" rx="1"/><rect class="sq-db" x="100.9" y="54.9" width="6.2" height="6.2" rx="1"/><rect class="sq-db" x="100.9" y="62.9" width="6.2" height="6.2" rx="1"/><rect class="sq-da sq-flip" style="--k:0" x="68.9" y="30.9" width="6.2" height="6.2" rx="1"/><rect class="sq-da sq-flip" style="--k:1" x="76.9" y="30.9" width="6.2" height="6.2" rx="1"/><rect class="sq-da sq-flip" style="--k:2" x="68.9" y="38.9" width="6.2" height="6.2" rx="1"/><rect class="sq-da sq-flip" style="--k:3" x="76.9" y="38.9" width="6.2" height="6.2" rx="1"/><rect class="sq-da sq-flip" style="--k:4" x="68.9" y="46.9" width="6.2" height="6.2" rx="1"/><rect class="sq-da sq-flip" style="--k:5" x="76.9" y="46.9" width="6.2" height="6.2" rx="1"/><rect class="sq-da sq-flip" style="--k:6" x="68.9" y="54.9" width="6.2" height="6.2" rx="1"/><rect class="sq-db sq-flip" style="--k:7" x="76.9" y="54.9" width="6.2" height="6.2" rx="1"/><rect class="sq-da sq-flip" style="--k:8" x="68.9" y="62.9" width="6.2" height="6.2" rx="1"/><rect class="sq-db sq-flip" style="--k:9" x="76.9" y="62.9" width="6.2" height="6.2" rx="1"/><rect class="sq-da sq-flip" style="--k:10" x="68.9" y="70.9" width="6.2" height="6.2" rx="1"/><rect class="sq-db sq-flip" style="--k:11" x="76.9" y="70.9" width="6.2" height="6.2" rx="1"/><rect class="sq-da sq-flip" style="--k:12" x="68.9" y="78.9" width="6.2" height="6.2" rx="1"/><rect class="sq-db sq-flip" style="--k:13" x="76.9" y="78.9" width="6.2" height="6.2" rx="1"/></g><g class="sq-pos"><circle class="sq-wf sq-grow" cx="258" cy="58" r="50"/><circle class="sq-notch" cx="258" cy="108" r="3.2"/><rect class="sq-dp" x="230.9" y="46.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp" x="230.9" y="54.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp" x="230.9" y="62.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp" x="238.9" y="38.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp" x="238.9" y="46.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp" x="238.9" y="54.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp" x="238.9" y="62.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp" x="238.9" y="70.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp" x="246.9" y="30.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp" x="246.9" y="38.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp" x="246.9" y="46.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp" x="246.9" y="54.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp" x="246.9" y="62.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp" x="246.9" y="70.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp" x="246.9" y="78.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp" x="254.9" y="30.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp" x="254.9" y="38.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp" x="254.9" y="46.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp" x="254.9" y="54.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp" x="254.9" y="62.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp" x="254.9" y="70.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp" x="254.9" y="78.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp" x="262.9" y="30.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp" x="262.9" y="38.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp" x="262.9" y="46.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp" x="262.9" y="54.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp" x="262.9" y="62.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp" x="262.9" y="70.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp" x="262.9" y="78.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp" x="270.9" y="38.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp" x="270.9" y="46.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp" x="270.9" y="54.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp" x="270.9" y="62.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp" x="270.9" y="70.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp" x="278.9" y="46.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp" x="278.9" y="54.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp" x="278.9" y="62.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:0" x="230.9" y="38.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:1" x="230.9" y="70.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:2" x="238.9" y="30.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:3" x="238.9" y="78.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:4" x="270.9" y="30.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:5" x="270.9" y="78.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:6" x="278.9" y="38.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:7" x="278.9" y="70.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:8" x="222.9" y="54.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:9" x="254.9" y="22.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:10" x="254.9" y="86.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:11" x="286.9" y="54.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:12" x="222.9" y="46.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:13" x="222.9" y="62.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:14" x="246.9" y="22.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:15" x="246.9" y="86.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:16" x="262.9" y="22.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:17" x="262.9" y="86.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:18" x="286.9" y="46.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:19" x="286.9" y="62.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:20" x="230.9" y="30.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:21" x="230.9" y="78.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:22" x="278.9" y="30.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:23" x="278.9" y="78.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:24" x="222.9" y="38.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:25" x="222.9" y="70.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:26" x="238.9" y="22.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:27" x="238.9" y="86.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:28" x="270.9" y="22.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:29" x="270.9" y="86.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:30" x="286.9" y="38.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:31" x="286.9" y="70.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:32" x="214.9" y="54.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:33" x="222.9" y="30.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:34" x="222.9" y="78.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:35" x="230.9" y="22.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:36" x="230.9" y="86.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:37" x="254.9" y="14.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:38" x="254.9" y="94.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:39" x="278.9" y="22.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:40" x="278.9" y="86.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:41" x="286.9" y="30.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:42" x="286.9" y="78.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:43" x="294.9" y="54.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:44" x="214.9" y="46.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:45" x="214.9" y="62.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:46" x="246.9" y="14.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:47" x="246.9" y="94.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:48" x="262.9" y="14.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:49" x="262.9" y="94.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:50" x="294.9" y="46.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:51" x="294.9" y="62.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:52" x="214.9" y="38.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:53" x="214.9" y="70.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:54" x="238.9" y="14.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:55" x="238.9" y="94.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:56" x="270.9" y="14.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:57" x="270.9" y="94.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:58" x="294.9" y="38.9" width="6.2" height="6.2" rx="1"/><rect class="sq-dp sq-new" style="--k:59" x="294.9" y="70.9" width="6.2" height="6.2" rx="1"/><circle class="sq-wf sq-wf-ghost" cx="258" cy="58" r="33"/></g><g class="sq-lz"><text class="sq-h" x="80" y="124" text-anchor="middle">Zero sum · same wafer</text><text x="80" y="140" text-anchor="middle">a die won is a die lost</text></g><g class="sq-lp"><text class="sq-h" x="258" y="124" text-anchor="middle">Positive sum · bigger wafer</text><text x="258" y="140" text-anchor="middle">more dies for everyone</text></g><path class="sq-arw"/><text class="sq-arw-t">innovate</text></svg>` +
    `<blockquote class="sq-q"><p></p></blockquote>` +
    `<p class="sq-who"><b>${RIM_QUOTE.who}</b>, <a href="${RIM_QUOTE.href}" target="_blank" rel="noopener">${RIM_QUOTE.where}</a></p>` +
    `<div class="sq-mine"><p>${RIM_QUOTE.mine}</p><p class="sq-creed">${RIM_QUOTE.creed}</p><p class="sq-sig">Andrew</p></div>`;
  wm.appendChild(card);
  const modals = [...document.querySelectorAll(".hero-q")], back = document.createElement("div");
  back.className = "sq-back";
  back.hidden = true;
  document.body.appendChild(back);
  const qEl = $(".sq-q p", card), FULL = `“${RIM_QUOTE.q.join(" … ")}”`, cut = FULL.lastIndexOf("politics");
  const HEAD = FULL.slice(0, cut), TAIL = FULL.slice(cut), DRAFTS = ["innovation", "progress"];
  qEl.innerHTML = `<span class="hq-sr">${FULL}</span><span class="sq-typed" aria-hidden="true"></span><span class="sq-caret" aria-hidden="true"></span><span class="sq-rest" aria-hidden="true"></span>`;
  const typed = $(".sq-typed", qEl), rest = $(".sq-rest", qEl);
  let run = 0, shown = "";
  const set = (text, after) => {
    let n = 0;
    while (n < shown.length && n < text.length && shown[n] === text[n]) n++;
    for (let i = shown.length; i > n; i--) typed.lastChild.remove();
    for (let i = n; i < text.length; i++) { const c = document.createElement("span"); c.textContent = text[i]; typed.appendChild(c); }
    shown = text;
    rest.textContent = after;
  };
  const halt = () => { run++; typed.textContent = FULL; shown = ""; rest.textContent = ""; qEl.className = "sq-done"; };
  const steps = [];
  {
    let t = 650;
    const at = (a, b, c = "sq-typing") => steps.push([t, a, b, c]);
    const rnd = (lo, hi) => lo + Math.random() * (hi - lo);
    const write = (base, text, after, pace = 1) => {
      let out = base, speed = rnd(.85, 1.2);
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        out += ch;
        at(out, after(i + 1));
        let d = (16 + rnd(0, 14)) * speed * pace;
        if (ch === " ") {
          speed = rnd(.8, 1.25);
          d += rnd(20, 45);
          if ((text.slice(i + 1).split(" ")[0] || "").length > 7 && Math.random() < .35) d += rnd(60, 120);
        }
        if (ch === ",") d += rnd(160, 220);
        if (ch === ".") d += rnd(300, 380);
        if (ch === "…") d += rnd(380, 480);
        t += d;
      }
      return out;
    };
    const line = write("", HEAD, n => FULL.slice(n));
    t += 250;
    for (const w of DRAFTS) {
      write(line, w, () => TAIL, 1.3);
      at(line + w, TAIL, ""); t += rnd(620, 720);
      for (let i = w.length - 1, k = 0; i >= 0; i--, k++) { at(line + w.slice(0, i), TAIL); t += k < 2 ? 110 : 42; }
      at(line, TAIL, ""); t += rnd(320, 400);
    }
    write(line, TAIL, n => TAIL.slice(n), 1.5);
    at(FULL, "", ""); t += 2200;
    at(FULL, "", "sq-done");
  }
  const typeQuote = () => {
    const id = ++run, t0 = performance.now();
    if (calm || motionPaused) { halt(); return; }
    typed.textContent = ""; shown = ""; rest.textContent = FULL;
    qEl.className = "sq-typing";
    let k = -1;
    const tick = now => {
      if (id !== run || card.hidden) return;
      let j = k;
      while (j + 1 < steps.length && steps[j + 1][0] <= now - t0) j++;
      if (j !== k) { k = j; const [, a, b, c] = steps[j]; set(a, b); qEl.className = c; }
      if (k < steps.length - 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  halt();
  const side = matchMedia("(min-width: 901px)");
  const fitRim = () => {
    card.style.removeProperty("--u");
    card.style.top = "";
    if (!side.matches) return;
    const nav = $("#nav"), navB = nav ? Math.max(0, nav.getBoundingClientRect().bottom) : 0, pad = 16;
    let h = card.offsetHeight;
    const k = Math.max(.7, Math.min(1, (innerHeight - navB - pad * 2) / h));
    if (k < 1) { card.style.setProperty("--u", `${k.toFixed(3)}px`); h = card.offsetHeight; }
    const m = wm.getBoundingClientRect(), lo = navB + pad - m.top, hi = innerHeight - pad - h - m.top;
    card.style.top = `${Math.round(Math.min(Math.max(m.height / 2 - h / 2, lo), Math.max(lo, hi)))}px`;
  };
  addEventListener("resize", () => { if (!card.hidden && opener === sq) fitRim(); });
  let opener = sq;
  const wf = $(".sq-wafers", card), tall = matchMedia("(min-width: 760px)");
  const LAY = {
    row: { vb: "0 0 340 146", z: "", lz: "", p: "", lp: "", arw: "M121 58H195M189 53L195 58L189 63", t: [158, 50, "middle"] },
    col: { vb: "0 0 200 300", z: "translate(20 -14)", lz: "translate(20 -20)", p: "translate(-158 152)", lp: "translate(-158 156)", arw: "M100 125V153M95 147L100 153L105 147", t: [109, 143, "start"] }
  };
  const lay = () => {
    const L = card.classList.contains("sq-modal") && tall.matches ? LAY.col : LAY.row;
    wf.setAttribute("viewBox", L.vb);
    [["sq-zero", L.z], ["sq-lz", L.lz], ["sq-pos", L.p], ["sq-lp", L.lp]].forEach(([c, tr]) => $("." + c, wf).setAttribute("transform", tr));
    $(".sq-arw", wf).setAttribute("d", L.arw);
    const t = $(".sq-arw-t", wf);
    t.setAttribute("x", L.t[0]); t.setAttribute("y", L.t[1]); t.setAttribute("text-anchor", L.t[2]);
  };
  const open = (on, from = opener) => {
    if (on) {
      opener = from;
      const modal = from !== sq;
      card.classList.toggle("sq-modal", modal);
      $(".sq-k", card).textContent = modal ? "Always play for the positive sum" : "Etched on the rim";
      card.setAttribute("aria-modal", String(modal));
      lay();
      (modal ? document.body : wm).appendChild(card);
      back.hidden = !modal;
      wm.classList.toggle("sq-open", !modal);
    } else {
      back.hidden = true;
      wm.classList.remove("sq-open");
    }
    card.hidden = !on;
    if (on) typeQuote(); else halt();
    if (on && opener === sq) fitRim();
    else if (on) { card.style.removeProperty("--u"); card.style.top = ""; }
    if (wafer) wafer.hold(on && opener !== sq);
    [sq, ...modals].forEach(b => b.setAttribute("aria-expanded", String(on && b === opener)));
    if (!on) return;
    $(".sq-x", card).focus({ preventScroll: true });
    if (opener !== sq) return;
    const r = card.getBoundingClientRect(), top = 84, vh = innerHeight;
    if (r.top < top || r.bottom > vh) scrollBy({ top: r.top < top || r.height > vh - top ? r.top - top : r.bottom - vh + 16, behavior: calm ? "auto" : "smooth" });
  };
  const shut = () => { open(false); opener.focus({ preventScroll: true }); };
  tall.addEventListener("change", () => { if (!card.hidden) lay(); });
  lay();
  sq.setAttribute("aria-expanded", "false");
  sq.addEventListener("click", e => { e.stopPropagation(); open(card.hidden || opener !== sq, sq); });
  modals.forEach(b => b.addEventListener("click", e => { e.stopPropagation(); open(card.hidden || opener !== b, b); }));
  $(".sq-x", card).addEventListener("click", shut);
  back.addEventListener("click", shut);
  card.addEventListener("click", e => e.stopPropagation());
  document.addEventListener("click", () => { if (!card.hidden) open(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !card.hidden) shut(); });
  hit.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") sq.classList.add("hov"); });
  hit.addEventListener("pointerleave", () => sq.classList.remove("hov"));
}
function buildWiring() {
  const svg = $("#wmap"), ds = 24, R = 11.63 * ds, wm = $(".wafermap"), readout = $("#readout");
  const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
  g.setAttribute("class", "wires");
  g.setAttribute("aria-hidden", "true");
  svg.insertBefore(g, svg.querySelector(".wm-hit"));
  const pos = id => [byId[id].die[0] * ds, -byId[id].die[1] * ds];
  const route = (a, b) => {
    const [ax, ay] = pos(a), [bx, by] = pos(b), dx = bx - ax, dy = by - ay, d = Math.min(Math.abs(dx), Math.abs(dy));
    return `M${ax} ${ay}H${(bx - Math.sign(dx) * d).toFixed(1)}L${bx} ${by}`;
  };
  const pairs = new Map();
  THESES.forEach(t => wiresOf(t.id, 9).forEach(o => { const k = [t.id, o].sort().join(" "); if (!pairs.has(k)) pairs.set(k, [t.id, o]); }));
  g.innerHTML = [...pairs.values()].map(([a, b]) => {
    const d = Math.round(Math.hypot(...pos(a)) + Math.hypot(...pos(b)));
    return `<path class="net" style="--d:${d}" data-a="${a}" data-b="${b}" d="${route(a, b)}"/>`;
  }).join("");
  const sw = document.createElement("button");
  sw.type = "button";
  sw.className = "scribe";
  sw.setAttribute("role", "switch");
  sw.setAttribute("aria-checked", "false");
  sw.setAttribute("aria-label", "Wiring: show which theses lean on each other");
  const rad = a => a * Math.PI / 180, at = (r, a) => [r * Math.cos(rad(a)), r * Math.sin(rad(a))];
  const arc = (r, a0, a1) => `M${at(r, a0).map(v => v.toFixed(1)).join(" ")}A${r} ${r} 0 0 0 ${at(r, a1).map(v => v.toFixed(1)).join(" ")}`;
  const END = 95.5;
  sw.innerHTML = `<svg viewBox="-310 -310 620 620" aria-hidden="true"><path id="scribeArc" fill="none"/><path class="sb-hit"/>` +
    `<g class="sb-sw"><rect class="sb-track"/><circle class="sb-knob"/></g>` +
    `<text class="sb-t"><textPath href="#scribeArc">WIRING · <tspan class="sb-s">OFF</tspan></textPath></text></svg>`;
  wm.appendChild(sw);
  const t = $(".sb-t", sw), tog = $(".sb-sw", sw), hit = $(".sb-hit", sw);
  let fs0 = 0;
  const size = () => {
    const k = svg.getBoundingClientRect().width / 620;
    if (!k) return;
    const fs = Math.max(13, 11 / k);
    if (Math.abs(fs - fs0) < .05) return;
    fs0 = fs;
    t.setAttribute("font-size", fs.toFixed(1));
    const RT = R + 8 + fs * .95;
    $("#scribeArc", sw).setAttribute("d", arc(RT, 175, END));
    const deg = len => len * 180 / Math.PI / RT, w = fs * 2.1, h = fs * 1.1;
    const aText = END + deg(fs * 7.6), aT = aText + deg(fs * .7 + w / 2), rs = RT - fs * .36;
    $("textPath", t).setAttribute("startOffset", ((175 - aText) * Math.PI / 180 * RT).toFixed(1));
    const [x, y] = at(rs, aT);
    tog.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(aT - 90).toFixed(1)})`);
    $(".sb-track", sw).setAttribute("x", -w / 2); $(".sb-track", sw).setAttribute("y", -h / 2);
    $(".sb-track", sw).setAttribute("width", w); $(".sb-track", sw).setAttribute("height", h); $(".sb-track", sw).setAttribute("rx", h / 2);
    const kn = $(".sb-knob", sw);
    kn.setAttribute("r", (h / 2 - fs * .14).toFixed(1));
    kn.style.setProperty("--kx", `${(w / 2 - h / 2).toFixed(1)}px`);
    hit.setAttribute("d", arc(RT - fs * .4, aT + (w / 2 + fs * .6) * 180 / Math.PI / RT, END - .5));
    hit.style.strokeWidth = Math.max(30, fs * 2.6);
  };
  size();
  if (document.fonts) document.fonts.ready.then(() => { fs0 = 0; size(); });
  if (window.ResizeObserver) new ResizeObserver(size).observe(svg);
  const peek = on => { wm.classList.toggle("peek", on && sw.getAttribute("aria-checked") !== "true"); sw.classList.toggle("hov", on); probeSearch.say(); };
  hit.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") peek(true); });
  hit.addEventListener("pointerleave", () => peek(false));
  sw.addEventListener("focus", () => { if (sw.matches(":focus-visible")) peek(true); });
  sw.addEventListener("blur", () => peek(false));
  sw.addEventListener("click", () => {
    const on = sw.getAttribute("aria-checked") !== "true";
    sw.setAttribute("aria-checked", String(on));
    $(".sb-s", sw).textContent = on ? "ON" : "OFF";
    wm.classList.remove("peek");
    wm.classList.toggle("netlist", on);
    probeSearch.say();
  });
  if (!calm && window.IntersectionObserver) {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      setTimeout(() => { if (sw.getAttribute("aria-checked") !== "true") { sw.classList.add("nudge"); setTimeout(() => sw.classList.remove("nudge"), 1600); } }, 700);
    }, { threshold: .6 });
    io.observe(wm);
  }
  const tell = ids => {
    if (!ids.length || readout.querySelector(".rd-wires")) return;
    readout.insertAdjacentHTML("beforeend", `<span class="rd-wires"><span class="rd-k">Wired to</span>${ids.map(o => `<span style="--bin:${BINS[byId[o].stance].css}">${byId[o].short}</span>`).join("")}</span>`);
  };
  const hi = id => {
    if (!wm.classList.contains("netlist")) return;
    const to = [];
    $$(".net", g).forEach(n => { const on = n.dataset.a === id || n.dataset.b === id; n.classList.toggle("hot", on); if (on) to.push(n.dataset.a === id ? n.dataset.b : n.dataset.a); });
    g.style.setProperty("--wc", BINS[byId[id].stance].css);
    wm.classList.add("net-hot");
    $$(".wm-hit", svg).forEach(a => a.classList.toggle("wired", to.includes(a.dataset.id)));
    tell([...wiresOf(id, 9).filter(o => to.includes(o)), ...to.filter(o => !wiresOf(id, 9).includes(o))].slice(0, 4));
  };
  const lo = () => { $$(".net.hot", g).forEach(n => n.classList.remove("hot")); wm.classList.remove("net-hot"); $$(".wm-hit.wired", svg).forEach(a => a.classList.remove("wired")); };
  $$(".wm-hit", svg).forEach(a => {
    a.addEventListener("mouseenter", () => hi(a.dataset.id)); a.addEventListener("focus", () => hi(a.dataset.id));
    a.addEventListener("mouseleave", lo); a.addEventListener("blur", lo);
  });
}
const ICON = {
  search: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>`,
  wafer: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 8h3v3H8zM13 8h3v3h-3zM8 13h3v3H8zM13 13h3v3h-3z"/></svg>`,
  grid: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/></svg>`,
  play: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path class="f" d="M10 8.5v7l6-3.5z"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="4" width="10" height="16" rx="2"/><path d="M4 8h3M4 12h3M4 16h3M17 8h3M17 12h3M17 16h3"/></svg>`,
  model: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 20 7.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/></svg>`,
  score: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M8.5 10l1.5 1.5 2.5-3M14 10h2M8.5 16l1.5 1.5 2.5-3M14 16h2"/></svg>`,
  fan: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect class="fl" x="4" y="7" width="8.5" height="12.5" rx="1.6"/><rect class="fr" x="11.5" y="7" width="8.5" height="12.5" rx="1.6"/><rect class="fc" x="7.75" y="5" width="8.5" height="13.5" rx="1.6"/><path class="fc-f" d="M10.6 9.4v4.2l3.6-2.1z"/></svg>`
};
const words = s => String(s || "").replace(/<[^>]+>/g, " ").replace(/\|/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&[a-z#0-9]+;/gi, " ").replace(/[’‘]/g, "'").replace(/\s+/g, " ").trim();
const escHTML = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const layerName = k => ISLE[k][0][0] + ISLE[k][0].slice(1).toLowerCase();
const stop = x => (!x || /[.!?…:;,]$/.test(x) ? x : x + ".");
const RELATED = `
elon musk, musk, elon > Musk, Tesla, SpaceX, xAI, Optimus, Starlink, Starship, Starmind, Terafab, Grok, robotaxi, Neuralink
sam altman, altman > Altman, OpenAI, ChatGPT, Stargate, Retro Biosciences
jensen huang, jensen, huang > Huang, Nvidia, CUDA, Blackwell, Rubin, GTC
dario amodei, amodei > Amodei, Anthropic, Claude, country of geniuses
demis hassabis, hassabis, demis > Hassabis, DeepMind, Isomorphic, AlphaFold, Gemini
satya nadella, nadella, satya > Nadella, Microsoft, Azure
sundar pichai, pichai > Google, Alphabet, Gemini, TPU, DeepMind
mark zuckerberg, zuckerberg, zuck > Meta, Llama, MTIA
jeff bezos, bezos, andy jassy, jassy > Amazon, AWS, Trainium
lisa su > AMD, ROCm
leopold aschenbrenner, aschenbrenner, leopold, situational awareness > Aschenbrenner, Situational Awareness, OOMs, AGI
michael burry, burry, big short > Burry, depreciation, useful life
vlad tenev, tenev > Tenev, Robinhood
marc benioff, benioff > Benioff, Salesforce, Agentforce
gordon moore > Moore’s law
chris miller, chip war > Chip War, TSMC, semiconductor
peter steinberger, steinberger > Steinberger, OpenClaw
leo jiang > Leo Jiang, transceiver, CUDA, laser
jonathan ross > Groq
david sinclair, sinclair > Sinclair, aging, rejuvenation
tim cook, apple, iphone, mac > Apple, iPhone, phone, screen time
larry ellison, ellison, oracle > Oracle, Stargate, Bloom
masayoshi son, softbank > SoftBank, Stargate, OpenAI
marc andreessen, andreessen, a16z, andreessen horowitz > Andreessen Horowitz, venture
trump, donald trump, white house, president > Trump, White House, Genesis Mission, export controls, policy
tesla, tsla > Tesla, Optimus, Musk, EV, Terafab, robotaxi, self-driving, Model S
spacex, space x > SpaceX, Starlink, Starship, Starmind, Terafab, Musk, satellite, orbit
xai, grok > xAI, Grok, SpaceX, Musk
starlink, starship > Starlink, Starship, SpaceX, satellite, orbit
openai, open ai, chatgpt, gpt, gpt-5, gpt-4, codex > OpenAI, ChatGPT, GPT, Altman, Codex, Stargate
anthropic, claude, claude code > Anthropic, Claude, Claude Code, Amodei
google, alphabet, deepmind, gemini, goog > Google, Alphabet, DeepMind, Gemini, TPU, Waymo, Isomorphic, Willow
meta, facebook, instagram, llama > Meta, Llama, MTIA
microsoft, azure, msft > Microsoft, Azure, Nadella, OpenAI
amazon, aws, amzn > Amazon, AWS, Trainium
nvidia, nvda > Nvidia, GPU, CUDA, Huang, Blackwell, Rubin, Hopper, H100, GB200
amd > AMD, ROCm
intel > Intel, foundry, Terafab
tsmc, taiwan semiconductor > TSMC, CoWoS, N2, A16, Arizona, Taiwan, foundry
asml > ASML, EUV, High-NA, lithography
samsung > Samsung, HBM, foundry
sk hynix, hynix > SK hynix, HBM, memory
micron, sandisk > Micron, SanDisk, HBM, memory, DRAM
broadcom, avgo > Broadcom, ASIC, TPU, custom chip, Ethernet
marvell, mediatek > Marvell, MediaTek, ASIC, custom chip
coreweave > CoreWeave, neocloud
nebius > Nebius, neocloud, Token Factory
robinhood, hood > Robinhood, Tenev, brokerage, prediction market
revolut > Revolut, neobank
kalshi, polymarket > Kalshi, Polymarket, prediction market, event contract
salesforce, slack, agentforce > Salesforce, Agentforce, Slack, Benioff
servicenow, hubspot, snowflake, workday > ServiceNow, HubSpot, Snowflake, SaaS, system of record
crowdstrike, okta, palo alto, zscaler, cyberark, wiz > CrowdStrike, Okta, Palo Alto Networks, Zscaler, CyberArk, Wiz, identity
waymo > Waymo, robotaxi, self-driving
unitree > Unitree, humanoid
figure ai, figure robot > Figure, humanoid
bloom energy, bloom > Bloom, fuel cell
ge vernova, vernova, siemens energy > GE Vernova, turbine
cognition, devin, windsurf > Cognition, Devin, Windsurf
factory ai, droid, droids > Factory, Droid
cursor > Cursor
lumentum, coherent > Lumentum, Coherent, laser, transceiver
groq > Groq, inference chip
isomorphic, isomorphic labs, alphafold > Isomorphic, AlphaFold, DeepMind, drug
insilico > Insilico, Rentosertib
arc institute > Arc Institute, virtual cell
deepseek, kimi, moonshot, qwen, alibaba, minimax > DeepSeek, Kimi, Moonshot, MiniMax, China, open-weight
huawei > China, export controls
stargate > Stargate, OpenAI, Oracle, Abilene
intercom, fin > Fin, Intercom
schwab, td ameritrade > Schwab, TD Ameritrade, brokerage
citadel > Citadel
ibm, quantinuum, quera > IBM, Quantinuum, QuEra, quantum
amkor > Amkor, ASE, packaging
epic, epic systems > Epic, AI scribe
healthcare, health care, health, medicine, medical, doctor, hospital, patient, clinic > health, medicine, medical, drug, FDA, clinical, patient, hospital, Medicare, disease, virtual cell, biotech, aging, CRISPR, AI scribe, prior authorization
biotech, biology, bio, pharma, pharmaceutical, drug, drug discovery, life sciences, molecule, protein > drug, biotech, biology, FDA, clinical, protein, virtual cell, AlphaFold, Isomorphic, Insilico, CRISPR, rejuvenation
clinical trial, trial, fda, approval > clinical, Phase II, FDA, trial
gene editing, crispr, genetics, dna, genomics, gene > CRISPR, base editor, DNA, gene
longevity, aging, ageing, lifespan, anti-aging, rejuvenation, old age > aging, longevity, rejuvenation, geroscience, lifespan
cancer, disease, alzheimer, dementia > cancer, disease, Alzheimer, drug, clinical trial, medicine, biotech
insurance, insurer, billing, medicare, medicaid > billing, insurer, Medicare, prior authorization, downcoding
energy, power, electricity, grid, utility, utilities, watt > power, electricity, grid, gas, turbine, Bloom, GW, fuel cell, nuclear, transformer, utility
nuclear, smr, fission, fusion, uranium, reactor > nuclear, reactor, uranium
natural gas, gas, turbine, oil, shale > gas, turbine, GE Vernova, Marcellus
solar, renewable, wind, battery, batteries > solar, battery, renewable
climate, emission, carbon, pollution > emission, NOx, climate, carbon
data center, datacenter, data centre, infrastructure, buildout, hyperscaler, capex, campus > data center, hyperscaler, capex, campus, Stargate, GW, buildout, rack, cluster
cloud, cloud computing > cloud, AWS, Azure, Google Cloud, neocloud, GPU-hour
chip, semiconductor, semis, semi, silicon, foundry, fab, wafer, microchip > chip, semiconductor, TSMC, wafer, fab, foundry, Moore’s law, Nvidia, HBM, packaging, ASIC
gpu, graphics card, accelerator > GPU, Nvidia, H100, Blackwell, Rubin, AMD, TPU
memory, hbm, dram, storage, ram > HBM, memory, DRAM, SK hynix, Micron, Samsung
packaging, cowos, chiplet > packaging, CoWoS, Amkor, chiplet
lithography, euv > EUV, ASML, lithography
moore’s law, moores law, moore law, transistor, node > Moore’s law, transistor, N2, A16
cooling, heat, thermal, liquid cooling > cooling, heat, thermal, liquid
optic, optics, photonics, laser, networking, network, interconnect, ethernet, transceiver, fiber > laser, optic, transceiver, co-packaged, Ethernet, photonics, Lumentum
custom chip, asic, tpu, trainium, inference chip > ASIC, TPU, Trainium, MTIA, Broadcom, Groq, custom chip
systolic, systolic array, ironwood, gemini chip, google chip, tpu 8, 8t, 8i > TPU, systolic, Ironwood, 8t, 8i, Gemini
software, saas, enterprise software, software stock, b2b > SaaS, software, Salesforce, ServiceNow, seat, CRM, ERP, SaaSpocalypse
cybersecurity, security, hack, hacking, hacker, cyber, vulnerability, zero-day, exploit, malware > security, hack, vulnerability, CrowdStrike, Wiz, attack, patch, NSA, CISA, exploit
encryption, cryptography, keys, password > encryption, cryptography, keys, post-quantum
national security, defense, defence, military, war, espionage, spy, weapon, pentagon, ukraine, israel, conflict, drone, drones > national security, military, NSA, espionage, defense, weapon, Stuxnet, drone
china, chinese, beijing, us-china, geopolitics, ccp > China, Chinese, export controls, DeepSeek, Taiwan, Unitree
taiwan > Taiwan, TSMC
policy, regulation, government, congress, law, regulator, regulatory > policy, regulation, government, FDA, FCC, Congress, Federal, Genesis Mission, export controls
export control, export controls, sanctions > export controls, China
agent, ai agent, agentic, assistant, copilot, autonomous agent > agent, Claude Code, Codex, OpenClaw, Devin, assistant, harness, Droid
coding, programming, developer, software engineer, code, dev, engineer > coding, code, developer, Claude Code, Codex, Cursor, Devin, engineer, GitHub
robot, robotics, humanoid, robot arm > robot, humanoid, Optimus, Figure, Unitree, actuator, teleoperation
self-driving, self driving, autonomous vehicle, robotaxi, driverless, autonomy > Waymo, self-driving, robotaxi, Tesla
ev, electric vehicle, car, cars, automotive, auto > EV, Tesla, electric, car
space, rocket, satellite, orbit, aerospace, nasa > SpaceX, orbit, satellite, Starship, Starlink, space
finance, fintech, banking, bank, neobank, money, deposit > Robinhood, Revolut, bank, deposit, brokerage, fintech, credit, payment
investing, investor, investment, stock, stocks, stock market, market, wall street, equities, shares, ipo, going public, public markets > stock, investor, market, valuation, IPO, Wall Street, share, fund
venture capital, vc, venture, startup, startups, founder, fundraising, valuation, funding, raise > venture, startup, raised, valuation, Series, round, Andreessen Horowitz, Accel, Sequoia, Thrive
bubble, ai bubble, bust, crash, dot-com, dotcom, overvalued > bubble, bust, dot-com, WorldCom, Lucent, bankruptcy, circular
debt, credit, leverage, financing, loan, lending > debt, leverage, financing, credit, loan
trading, trade, option, options, derivative, betting, bet, gambling, sports betting, prediction market > option, prediction market, Kalshi, Polymarket, contract, zero-day, trade
crypto, bitcoin, ethereum, blockchain, stablecoin, btc, eth > Bitcoin, Ethereum, crypto, Satoshi
quantum, quantum computing, qubit, quantum computer > quantum, qubit, Willow, IBM, Quantinuum, Q-day
agi, superintelligence, asi, singularity, intelligence explosion, transformative ai > AGI, superintelligence, Aschenbrenner, OOMs, Situational Awareness, automated researcher
ai safety, safety, alignment, ethics, fairness, bias, stereotype, racism, sexism > bias, alignment, stereotype, safety, ethics, drift
open source, open-source, open weight, open weights, open model > open-source, open-weight, Llama, DeepSeek, OpenClaw, Kimi
llm, language model, model, chatbot, frontier model, foundation model > model, LLM, GPT, Claude, Gemini, Llama, frontier
training, pretraining, compute, scaling law, scaling > training, compute, OOMs, cluster, scaling
inference, token, tokens, serving > inference, token, serving
job, jobs, labor, labour, employment, work, worker, economy, future of work, automation, layoff, unemployment > labor, worker, workforce, automate, economy, researcher, seat
consumer, social media, social, app, apps, phone, screen time, attention, loneliness, friend > consumer, feed, screen, social, attention, friend, phone, EchoTempo
mental health, wellbeing, well-being, wellness, happiness, therapy, therapist, depression, anxiety, lonely, loneliness > mental health, loneliness, Surgeon General, wellbeing, screen time, friend
payment, shopping, ecommerce, e-commerce, checkout, commerce, buy > checkout, payment, shopping, AP2, commerce
supply chain, manufacturing, factories, reshoring, onshoring, made in america, industrial > manufacturing, supply chain, factory, Arizona, reshoring, Texas
rare earth, rare earths, magnet, mineral, mining > rare earth, magnet, MP Materials
telecom, telecoms, internet bubble > telecom, Lucent, Nortel, WorldCom, Cisco
europe, eu, uk, britain, sovereign ai, sovereignty, sovereign > sovereign, Europe, UK, sovereignty, border, Civo
privacy, data privacy, surveillance, personal data, tracking > privacy, permission, identity, security, confidential
education, school, students, learning, teacher, tutor > learning, student, intern, junior, taste
iran > Iran, Stuxnet
russia > Russia, Yandex
india > India, Reliance Jio
tariff, tariffs, trade war, trade policy, protectionism, ban, bans > export controls, China, Commerce, reshoring, manufacturing, Huawei, Taiwan
interest rate, interest rates, rates, the fed, federal reserve, inflation, recession, macro, treasury, bond, bonds, yield > debt, bond, credit, financing, bubble, capex, leverage
lawyer, lawyers, attorney, legal, law firm, lawsuit, lawsuits, sue, sued, court, courts, litigation, copyright, intellectual property > lawsuit, court, legal, copyright, regulation, seat, systems of record
hiring, recruiting, resume, résumé, interview, hr > résumé, hiring, bias, intern, junior, seat
productivity, efficiency, ai adoption, enterprise ai > productivity, seat, agent, automate, enterprise
jack altman, uncapped > Uncapped
cogs, cost of goods, cost advantage, low cost, low-cost, cheapest, unit economics > cost, gross margin, war chest, cheapest, TCO
pricing, pricing power, price war, prices, undercut > pricing power, price war, war chest, cheapest
gmail, email, e-mail, hotmail, inbox > Gmail, Hotmail, email
mercor, brendan foody > Mercor, wearable-camera, Figure, Index
`.trim().split("\n").map(line => {
  const [k, v] = line.split(">");
  return { keys: k.split(",").map(s => s.trim().toLowerCase()).filter(Boolean), terms: v.split(",").map(s => s.trim()).filter(Boolean) };
});
const ABOUT = {
  automate: "AI research automation, automated researcher, AGI, superintelligence, intelligence explosion, AI labs, OpenAI, research, scientists, experiments, compute, taste, jobs, future of work, economy, Aschenbrenner",
  agent: "AI agents, agentic AI, assistants, ChatGPT, OpenAI, Anthropic, Claude, Google, payments, checkout, shopping, ecommerce, consumer AI, apps, personal assistant, computer use",
  weights: "AI security, model weights, cybersecurity, national security, espionage, China, theft, distillation, open-weight models, DeepSeek, Llama, Meta, Anthropic, RAND, insider threat, frontier models, training cost",
  ooms: "data centers, compute, scaling, AGI, Aschenbrenner, Situational Awareness, orders of magnitude, Nvidia, Stargate, OpenAI, Google TPU, racks, power, infrastructure, hyperscalers, buildout, AI infrastructure",
  molecules: "energy, power, electricity, fossil fuels, emissions, natural gas, gas turbines, GE Vernova, grid, utilities, power plants, data center power, shale, Microsoft, Aschenbrenner, supply chain, bottleneck",
  bloom: "Bloom Energy, fuel cells, clean energy, emissions, onsite power, behind the meter, energy, power, electricity, data center power, Oracle, Nvidia, DC power, transformers, natural gas, grid, utilities",
  fleet: "data centers, AI infrastructure, capex, hyperscalers, Amazon, Microsoft, Google, Alphabet, Meta, OpenAI, Stargate, clusters, inference, training, spending, investment, Aschenbrenner",
  gpulife: "GPUs, depreciation, Michael Burry, Nvidia, H100, GPU prices, GPU rental, cloud pricing, CoreWeave, Nebius, accounting, useful life, AI bubble, hardware, secondary market",
  saas: "software, SaaS, enterprise software, SaaSpocalypse, seats, pricing, Salesforce, ServiceNow, Klarna, Anthropic, agents, systems of record, CRM, software stocks, Microsoft, business models, outcome-based pricing",
  neocloud: "neoclouds, Nebius, CoreWeave, GPU cloud, cloud computing, AWS, Microsoft, Meta, hyperscalers, GPU rental, pricing, data centers, AI infrastructure",
  builders: "investing, venture capital, hedge funds, Aschenbrenner, public markets, stocks, AI bubble, bust, leverage, debt, bankruptcy, dot-com bubble, telecom bubble, picks and shovels, CoreWeave, Micron, Bloom Energy, portfolio",
  moat: "semiconductors, chips, Moore’s law, TSMC, ASML, EUV, lithography, Intel, Samsung, manufacturing, fabs, foundry, competition, moats, Taiwan, Chip War",
  memory: "memory, HBM, DRAM, SK hynix, Samsung, Micron, packaging, TSMC, chips, semiconductors, bottleneck, AI agents, inference, margins, memory chips",
  backend: "advanced packaging, CoWoS, TSMC, Amkor, Arizona, reshoring, supply chain, Taiwan, manufacturing, Made in America, Nvidia, chips, semiconductors, Chip War, glass",
  heat: "cooling, heat, thermal management, liquid cooling, 3D chips, chip stacking, Moore’s law, TSMC, HBM, data centers, Nvidia, semiconductors, chips, Microsoft",
  screentime: "consumer AI, social media, screen time, attention, apps, phones, loneliness, friends, family, wellbeing, mental health, feeds, social apps, community, EchoTempo",
  quantum: "quantum computing, cryptography, encryption, Bitcoin, crypto, Ethereum, post-quantum cryptography, security, Google, IBM, Nvidia, cybersecurity",
  tokens: "tokens, inference, Nebius, token factory, AI cloud, GPU cloud, APIs, pricing, margins, business models, CoreWeave, inference providers, neoclouds, open models",
  factory: "token factory, AI factories, data centers, Nvidia, Jensen Huang, Dario Amodei, inference, tokens, sovereign AI, countries, borders, Nebius, UK, Europe, labor, work",
  chipnames: "Nvidia, GPUs, Blackwell, Rubin, Hopper, H100, TPU, Google, product roadmap, chips, semiconductors, scientists, history, memory, HBM",
  openclaw: "AI agents, open source, OpenClaw, group chats, messaging, assistants, permissions, security, identity, enterprise, startups, GitHub, Nvidia, Microsoft",
  race: "China, US-China, geopolitics, national security, AI race, America, policy, government, military, defense, cybersecurity, OpenAI, Sam Altman, Aschenbrenner, compute, capital, export controls, DeepSeek",
  silicon: "chip security, hardware security, cybersecurity, vulnerabilities, hacking, Intel, AMD, Nvidia, Sam Altman, superintelligence, data center security, Stuxnet, Iran, nation states, national security",
  paycheck: "fintech, banking, Robinhood, Revolut, Vlad Tenev, brokerage, trading, direct deposit, neobanks, Schwab, payments, consumer finance, retail investors, stocks, credit cards",
  contracts: "prediction markets, Kalshi, Polymarket, options, derivatives, trading, Robinhood, Vlad Tenev, exchanges, betting, gambling, sports betting, elections, finance, fintech, markets",
  light: "optics, photonics, lasers, co-packaged optics, transceivers, networking, Lumentum, Coherent, Broadcom, Nvidia, Ethernet, data centers, interconnect, bandwidth",
  cuda: "CUDA, Nvidia, software moats, AMD, TPU, Google, Trainium, Amazon, Anthropic, OpenAI, Meta, switching costs, developers, Jensen Huang, AI coding, GPUs, competition",
  circular: "circular deals, vendor financing, AI bubble, Nvidia, OpenAI, Anthropic, Microsoft, Oracle, CoreWeave, AMD, telecom bubble, dot-com bubble, financing, debt, investing",
  robots: "robots, robotics, humanoid robots, Tesla, Optimus, Elon Musk, Unitree, China, Figure, electric vehicles, Waymo, self-driving cars, robotaxis, actuators, rare earth magnets, manufacturing, supply chain",
  physical: "physical AI, robotics, robots, humanoids, robot data, teleoperation, Figure, Tesla, Optimus, Elon Musk, Waymo, self-driving, world models, training data, Meta, embodied AI, Mercor, wearable cameras, egocentric video",
  ledger: "software, SaaS, cybersecurity, identity, CrowdStrike, Okta, Palo Alto Networks, Zscaler, CyberArk, ServiceNow, Salesforce, systems of record, AI agents, permissions, software stocks, Anthropic",
  tpu: "TPU, TPUs, energy efficiency, tokens per watt, cost per token, total cost of ownership, TCO, Trainium, Maia, MTIA, vertical integration, Google, Gemini, Gemini 3, systolic array, matrix multiplication, Ironwood, Trillium, TPU 8t, TPU 8i, 8tx, training, inference, memory-bound, compute-bound, KV cache, SRAM, HBM, bfloat16, XLA, JAX, Pathways, optical circuit switch, Boardfly, mixture of experts, Nvidia, Rubin, NVL72, Groq, Anthropic, Meta, Blackstone, Broadcom, MediaTek, GPU vs TPU, CPU vs GPU",
  asic: "ASICs, custom chips, TPU, Google, Trainium, Amazon, Meta, OpenAI, Broadcom, Marvell, Groq, Nvidia, inference, chips, semiconductors, chip design, energy efficiency, memory, CPU, CPU vs GPU, cores, parallel computing, matrix multiplication, Bitcoin mining",
  bias: "AI bias, fairness, ethics, stereotypes, alignment, AI safety, prompting, Anthropic, OpenAI, language models, LLMs, research, chatbots",
  health: "healthcare, health, medicine, medical, biotech, biology, pharma, drug discovery, drugs, clinical trials, FDA, virtual cells, Arc Institute, Insilico, Isomorphic Labs, AlphaFold, Demis Hassabis, Google DeepMind, CRISPR, gene editing, rare diseases, hospitals, billing, insurance, Medicare, doctors, patients",
  aging: "aging, longevity, healthcare, health, medicine, biology, biotech, cells, rejuvenation, lifespan, disease, cancer, Sam Altman, OpenAI, Retro Biosciences, drug discovery",
  terafab: "Terafab, SpaceX, Tesla, Elon Musk, xAI, chip fabs, chip manufacturing, semiconductors, chips, Intel, TSMC, ASML, EUV, space, orbit, satellites, Starlink, Starship, Texas, memory, data centers in space",
  droids: "AI coding, coding agents, software engineering, developer tools, Cognition, Devin, Windsurf, Factory, Claude Code, Codex, Cursor, Anthropic, OpenAI, enterprise software, startups, venture capital, valuations, tokens",
};
const ABOUT_PROBE = { "Nuclear is": "nuclear power, nuclear, energy, power, electricity, reactors, uranium, data center power, grid" };
let searchIndex = null, searchVocab = null;
const qnorm = s => String(s || "").toLowerCase().replace(/[’‘\u0060]/g, "'").replace(/[^a-z0-9'&+.\- ]+/g, " ").replace(/\s+/g, " ").trim();
const stem = w => w.length > 4 && w.endsWith("ies") ? w.slice(0, -3) + "y" : w.length > 4 && /(sh|ch|x|ss)es$/.test(w) ? w.slice(0, -2) : w.length > 3 && w.endsWith("'s") ? w.slice(0, -2) : w.length > 3 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w;
function near(a, b, max) { // edit distance, give up past max
  if (Math.abs(a.length - b.length) > max) return false;
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i]; let low = i;
    for (let j = 1; j <= b.length; j++) { cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); low = Math.min(low, cur[j]); }
    if (low > max) return false;
    prev = cur;
  }
  return prev[b.length] <= max;
}
const slack = w => w.length >= 8 ? 2 : w.length >= 5 ? 1 : 0;
const termRe = new Map();
const reFor = t => {
  if (!termRe.has(t)) { const e = qnorm(t).replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/ /g, "[\\s-]+"); termRe.set(t, new RegExp(`(^|[^a-z0-9])(${e})(s|es|'s)?(?![a-z0-9])`, "g")); }
  const r = termRe.get(t); r.lastIndex = 0; return r;
};
const countIn = (low, t) => { const r = reFor(t); let n = 0; while (r.exec(low) && n < 9) n++; return n; };
const startRe = new Map();
const reStart = w => { if (!startRe.has(w)) startRe.set(w, new RegExp(`(^|[^a-z0-9])${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "g")); const r = startRe.get(w); r.lastIndex = 0; return r; };
const countStart = (low, w) => { if (w.length <= 3) return countIn(low, w); const r = reStart(w); let n = 0; while (r.exec(low) && n < 9) n++; return n; };
function searchDocs() {
  const docs = THESES.map(t => ({ t, f: [
    [`${words(t.title)} ${words(t.h2)} ${words(t.short)}`, 6],
    [`${stop(words(t.hook))} ${(t.tldr || []).map(x => stop(words(x))).join(" ")}`, 4],
    [t.takes.map(([h, p]) => `${stop(words(h))} ${words(p)}`).join(" "), 2],
    [`${words(t.bet)} ${words(t.wrong)}`, 2],
    [words(t.signal), 1],
    [t.receipts.map(r => words(r[0])).join(" · "), 1],
    [words(t.ref && t.ref.label), 2]
  ], about: ABOUT[t.id] }));
  PROBES.forEach((p, i) => docs.push({ t: p, probe: i, f: [[words(p.title), 6], [stop(words(p.hook)), 4]],
    about: ABOUT[p.id] || (Object.entries(ABOUT_PROBE).find(([k]) => p.title.startsWith(k)) || [])[1] }));
  docs.forEach(d => {
    d.low = d.f.map(([x]) => qnorm(x));
    d.all = d.low.join(" ");
    d.ab = (d.about || "").split(",").map(s => s.trim()).filter(Boolean).map(s => ({ s, n: qnorm(s), w: qnorm(s).split(" ").map(stem) }));
  });
  return docs;
}
function searchFor(q) {
  const qn = qnorm(q), toks = qn.split(" ").filter(Boolean), st = toks.map(stem);
  if (!toks.length) return [];
  searchIndex = searchIndex || searchDocs();
  const hit = new Map(), sq = ` ${qn} `, sst = ` ${st.join(" ")} `;
  if (!searchVocab) { searchVocab = new Set(); searchIndex.forEach(d => d.all.split(" ").forEach(w => searchVocab.add(stem(w)))); RELATED.forEach(g => g.keys.forEach(k => k.split(" ").forEach(w => searchVocab.add(stem(w))))); }
  const typo = st.map(s => s.length >= 5 && !searchVocab.has(s));
  const covered = new Set();
  RELATED.forEach(g => g.keys.forEach(k => { if (!k.includes(" ")) return; const ks = k.split(" ").map(stem).join(" "); if (sq.includes(` ${k} `) || sst.includes(` ${ks} `)) ks.split(" ").forEach(w => covered.add(w)); }));
  RELATED.forEach((g, gi) => g.keys.forEach(k => {
    const ks = k.split(" ").map(stem).join(" ");
    let w = 0;
    if (!k.includes(" ") && covered.has(ks)) return;
    if (sq.includes(` ${k} `) || sst.includes(` ${ks} `)) w = 1;
    else if (!k.includes(" ") && st.some((s, i) => typo[i] && near(s, ks, slack(ks)))) w = .7;
    if (w) g.terms.forEach((t, ti) => hit.set(t, Math.max(hit.get(t) || 0, w * (ti < 2 ? 1.4 : 1))));
  }));
  const terms = [...hit.entries()];
  return searchIndex.map(d => {
    const { f, low, all, ab } = d;
    const direct = toks.every(w => countStart(all, w) > 0);
    let score = 0, snip = "", why = [];
    if (direct) f.forEach(([x, w], i) => { const n = toks.reduce((s, w2) => s + countStart(low[i], w2), 0); if (n) score += w * Math.min(n, 4); });
    let rel = 0;
    const aboutHits = ab.filter(a => a.n === qn || (qn.length >= 3 && ` ${a.n} `.includes(` ${qn} `)) || (a.n.length >= 4 && sq.includes(` ${a.n} `) && !(a.w.length === 1 && covered.has(a.w[0]))) ||
      (toks.length === 1 && a.w.length === 1 && (a.w[0] === st[0] || (typo[0] && near(st[0], a.w[0], slack(a.w[0]))))) ||
      (toks.length > 1 && a.w.join(" ") === st.join(" ")));
    rel += Math.min(aboutHits.length, 2) * 10;
    why.push(...aboutHits.slice(0, 2).map(a => a.s));
    const gained = [];
    terms.forEach(([t, w]) => {
      let s = 0;
      f.forEach(([, fw], i) => { const n = countIn(low[i], t); if (n) s += fw * Math.min(n, 3); });
      const tw = qnorm(t).split(" ").map(stem).join(" ");
      if (ab.some(a => a.w.join(" ") === tw)) s += w >= 1 ? 8 : 4;
      if (s) gained.push([t, Math.min(s, 12) * .5 * w]);
    });
    gained.sort((a, b) => b[1] - a[1]);
    rel += gained.slice(0, 6).reduce((s, [, v]) => s + v, 0);
    if (!direct && toks.length > 1) toks.forEach(w => { if (w.length >= 3 && !covered.has(stem(w))) { let s = 0; f.forEach(([, fw], i) => { if (countIn(low[i], w)) s += fw; }); rel += s * .4; if (s) gained.unshift([w, s]); } });
    gained.forEach(([t]) => { if (why.length < 3 && !why.some(x => qnorm(x) === qnorm(t)) && !toks.includes(qnorm(t))) why.push(t); });
    if (!direct && rel < 6) return null;
    const kind = d.probe != null ? "probe" : direct ? "match" : "related";
    const relTerms = gained.map(([t]) => t), body = i => i !== 5, any = () => true;
    const passes = direct ? [[toks, body, true], [relTerms, body, false], [toks, any, true]] : [[relTerms, body, false], [relTerms, any, false]];
    let pass = 0;
    for (const [list, ok, exact] of passes) {
      for (let i = 1; i < f.length && !snip; i++) {
        if (!ok(i)) continue;
        for (const t of list) {
          const m = (exact && t.length > 3 ? reStart(t) : reFor(t)).exec(low[i]);
          if (!m) continue;
          const at = m.index + m[1].length, x = f[i][0], a = Math.max(0, x.lastIndexOf(" ", Math.max(0, at - 60)) + 1), b = x.indexOf(" ", Math.min(x.length, at + 90));
          snip = (a > 0 ? "…" : "") + x.slice(a, b < 0 ? x.length : b).trim() + (b > 0 ? "…" : "");
          break;
        }
      }
      if (snip) break;
      pass++;
    }
    const soft = direct && pass === 1;
    if (!snip) { const h = (f[1] || f[0])[0]; snip = h.length > 150 ? h.slice(0, h.lastIndexOf(" ", 150)) + "…" : h; }
    return { t: d.t, probe: d.probe, kind, score: (direct ? 1000 + score : 0) + rel, snip, soft, why: kind === "match" && !soft ? [] : why, marks: direct && !soft ? toks : relTerms.slice(0, 6) };
  }).filter(Boolean).sort((a, b) => b.score - a.score);
}
const markTerms = (s, q) => q.split(/\s+/).filter(Boolean).reduce((out, w) =>
  out.replace(new RegExp(`(${escHTML(w).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})(?![^<]*>)`, "ig"), "<mark>$1</mark>"), escHTML(s));
const markWhy = (s, r, q) => {
  if (r.kind === "match" && !r.soft) return markTerms(s, q);
  const alt = [...new Set(r.marks)].sort((a, b) => b.length - a.length).map(w => escHTML(w).replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/ /g, "[\\s-]+")).join("|");
  return alt ? escHTML(s).replace(new RegExp(`(^|[^\\p{L}\\d])((?:${alt})(?:s|es|’s|'s)?)(?![\\p{L}\\d])(?![^<]*>)`, "giu"), "$1<mark>$2</mark>") : escHTML(s);
};
const whyLine = r => r.kind === "match" && !r.soft ? "" : `<span class="why">${r.kind === "probe" ? "In probe" : "Related"}${r.why.length ? `: ${r.why.map(escHTML).join(" · ")}` : ""}</span>`;
const resKey = r => r.probe != null ? `probe${r.probe}` : r.t.id;
let openSearch = () => {};
function buildSearch() {
  const ps = document.createElement("div");
  ps.className = "psearch";
  ps.id = "search";
  ps.hidden = true;
  ps.setAttribute("role", "dialog");
  ps.setAttribute("aria-modal", "true");
  ps.setAttribute("aria-label", "Search the theses");
  ps.innerHTML = `<div class="ps-box">
    <div class="ps-in"><label class="ps-prompt" for="psQ">probe&nbsp;›</label><input id="psQ" type="search" autocomplete="off" spellcheck="false" enterkeyhint="go" aria-controls="psRes" aria-describedby="psRead" placeholder="Search ${THESES.length} theses: a company, a chip, a person, an idea"><button type="button" class="ps-x"><span class="ps-kb">esc</span><span class="ps-tx">Close</span></button></div>
    <div class="ps-body">
      <div class="ps-map"><div class="ps-wafer" aria-hidden="true"></div><p class="ps-read" id="psRead" aria-live="polite"></p></div>
      <ol class="ps-res" id="psRes" aria-label="Results"></ol>
    </div>
  </div>`;
  document.body.appendChild(ps);
  const input = $("#psQ"), list = $("#psRes"), read = $("#psRead"), map = $(".ps-wafer", ps);
  let results = [], sel = 0, from = null, q = "";
  const copyWafer = () => {
    if (map.firstChild) return;
    const c = $("#wmap").cloneNode(true);
    ["id", "role", "aria-label"].forEach(a => c.removeAttribute(a));
    c.querySelectorAll("#probe, .wires, .wire-sw").forEach(n => n.remove());
    c.querySelectorAll("[id]").forEach(n => n.removeAttribute("id"));
    c.querySelectorAll(".on, .scan, .wired").forEach(n => n.classList.remove("on", "scan", "wired"));
    c.querySelectorAll("a, [tabindex]").forEach(n => n.setAttribute("tabindex", "-1"));
    map.appendChild(c);
  };
  const paintSel = () => $$(".ps-res a", list).forEach((a, i) => a.classList.toggle("sel", i === sel));
  function run(text) {
    q = text.trim();
    results = searchFor(q);
    sel = 0;
    const kinds = new Map(results.map(r => [resKey(r), r.kind])), layers = [...new Set(results.filter(r => r.kind !== "probe").map(r => r.t.layer))];
    $$(".wm-hit, .wm-probe-die", map).forEach(a => { const k = kinds.get(a.dataset.id); a.classList.toggle("hit", !!k); a.classList.toggle("rel", k === "related" || k === "probe"); a.classList.toggle("dim", !!q && !k); });
    $$(".wm-field, .wm-isle", map).forEach(d => d.classList.toggle("pick", layers.includes(d.dataset.layer)));
    const n = results.length, across = layers.map(layerName), nRel = results.filter(r => r.kind !== "match" || r.soft).length;
    read.innerHTML = !q ? "Type to probe the wafer. Every lit die is a thesis."
      : n ? `<b>${n}</b> ${n === 1 ? "die lights" : "dies light"} up for “${escHTML(q)}”${nRel ? `, ${nRel === n ? (n === 1 ? "a related one" : "all related") : `${nRel} of them related`}` : ""}${across.length ? `, in ${across.length > 1 ? across.slice(0, -1).join(", ") + " and " + across.at(-1) : across[0]}` : ""}.`
      : `Nothing lights up for “${escHTML(q)}”. Try a company, a chip or a person.`;
    list.innerHTML = results.map(r => {
      const { t, snip, kind } = r;
      if (kind === "probe") return `<li><a class="rel probe" href="#theses" data-probe="${r.probe}" style="--bin:var(--faint)"><span class="pr-top"><span>Die ${dieLabel(t.die)}</span><span class="pr-l" style="--lc:${ISLE[t.layer][1]}">${layerName(t.layer)}</span><span class="bin probe" style="--bin:var(--faint)">In probe</span></span><b>${markWhy(words(t.title), r, q)}</b><span class="pr-snip">${markWhy(snip, r, q)}</span>${whyLine(r)}</a></li>`;
      const b = BINS[t.stance];
      return `<li><a href="#${t.id}"${kind === "related" ? ` class="rel"` : ""} style="--bin:${b.css}"><span class="pr-top"><span>Die ${dieLabel(t.die)}</span><span class="pr-l" style="--lc:${ISLE[t.layer][1]}">${layerName(t.layer)}</span><span class="bin" style="--bin:${b.css}">${b.label}</span></span><b>${markWhy(words(t.h2 || t.title), r, q)}</b><span class="pr-snip">${markWhy(snip, r, q)}</span>${whyLine(r)}</a></li>`;
    }).join("");
    list.scrollTop = 0;
    paintSel();
  }
  const isOpen = () => !ps.hidden;
  function close(restore = true) {
    if (ps.hidden) return;
    ps.hidden = true;
    document.documentElement.classList.remove("ps-open");
    if (wafer && memo.hidden) wafer.hold(false);
    if (restore && from && document.contains(from)) from.focus({ preventScroll: true });
  }
  const go = id => { close(); location.hash = id; };
  openSearch = (text = "") => {
    if (isOpen()) { input.focus(); return; }
    from = document.activeElement;
    copyWafer();
    ps.hidden = false;
    document.documentElement.classList.add("ps-open");
    if (wafer) wafer.hold(true);
    input.value = text;
    run(text);
    input.focus({ preventScroll: true });
  };
  input.addEventListener("input", () => run(input.value));
  input.addEventListener("keydown", e => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      if (!results.length) return;
      e.preventDefault();
      sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + results.length) % results.length;
      paintSel();
      const a = $$(".ps-res a", list)[sel];
      if (a) a.scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter" && results[sel]) { e.preventDefault(); go(results[sel].kind === "probe" ? "theses" : results[sel].t.id); }
  });
  ps.addEventListener("keydown", e => {
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); return; }
    if (e.key !== "Tab") return;
    const f = $$("input, button, .ps-res a", ps).filter(el => el.offsetParent !== null);
    const i = f.indexOf(document.activeElement);
    if (e.shiftKey && i <= 0) { e.preventDefault(); f.at(-1).focus(); }
    else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
  });
  ps.addEventListener("click", e => {
    if (e.target === ps || e.target.closest(".ps-x")) { close(); return; }
    const a = e.target.closest("a[href^='#']");
    if (a) { e.preventDefault(); go(a.getAttribute("href").slice(1)); }
  });
  list.addEventListener("pointermove", e => {
    const a = e.target.closest("a");
    if (!a) return;
    const i = $$(".ps-res a", list).indexOf(a);
    if (i !== sel) { sel = i; paintSel(); }
  });
  addEventListener("keydown", e => {
    if (isOpen() || e.defaultPrevented || e.altKey) return;
    const k = e.key === "/" && !e.metaKey && !e.ctrlKey, cmd = e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey);
    if (!k && !cmd) return;
    if (/^(input|textarea|select)$/i.test((document.activeElement || {}).tagName || "") || document.activeElement.isContentEditable) return;
    if (!memo.hidden || !board.hidden || !theater.hidden) return;
    e.preventDefault();
    if (probeSearch.shown()) probeSearch.focus(); else openSearch();
  });
  document.addEventListener("click", e => { if (e.target.closest("[data-search]")) openSearch(); });
}
const probeSearch = { shown: () => false, focus() {}, say() {} };
function buildProbeSearch() {
  const ro = $(".readout"), text = $("#readout"), svg = $("#wmap"), list = $("#tlist"), grid = $(".index-grid");
  const col = document.createElement("div");
  col.className = "ro-col";
  col.innerHTML = `<div class="probe-q"><label class="pq-k" for="probeQ">probe&nbsp;›</label><input id="probeQ" type="search" autocomplete="off" spellcheck="false" enterkeyhint="go" placeholder="search the wafer" aria-describedby="pqN"><span class="pq-n" id="pqN" aria-live="polite"></span><button type="button" class="pq-x" aria-label="Clear the search" hidden>Clear</button><kbd class="pq-kb" aria-hidden="true">/</kbd></div>`;
  ro.insertBefore(col, ro.firstChild);
  col.appendChild(text);
  const box = $(".probe-q", col), input = $("#probeQ"), count = $("#pqN"), clear = $(".pq-x", col);
  const items = $$("#tlist > li").map(li => ({ li, a: $(".t-item", li), hook: $(".t-hook", li) }));
  items.forEach(it => { if (it.a) it.a.insertAdjacentHTML("beforeend", `<span class="t-snip" hidden></span>`); });
  const none = document.createElement("li");
  none.className = "t-none";
  none.hidden = true;
  list.appendChild(none);
  let q = "", top = null, lit = [];
  const and = a => a.length > 1 ? `${a.slice(0, -1).join(", ")} and ${a.at(-1)}` : a[0];
  function say() {
    const wm = $(".wafermap"), wiring = wm.classList.contains("netlist");
    if ($(".scribe.hov")) { readoutIdle(wiring ? "<b>Wiring on.</b> Click the switch to hide it." : "<b>Wiring.</b> Click the switch to show which theses lean on each other."); return; }
    readoutIdle(q && lit.length ? `Lit in <b>${and(lit)}</b>. Enter opens the top match.`
      : q ? "No die lights up."
      : wiring ? `<b>Wiring on.</b> Each trace joins two theses that lean on each other.${matchMedia("(hover: hover)").matches ? " Point at a die to light its own." : ""}` : "");
  }
  probeSearch.say = say;
  function run(v) {
    q = v.trim();
    const res = q ? searchFor(q) : [], hit = new Map(res.map(r => [resKey(r), r]));
    svg.classList.toggle("q", !!q);
    list.classList.toggle("q", !!q);
    box.classList.toggle("on", !!q);
    clear.hidden = !q;
    $$(".wm-hit, .wm-probe-die", svg).forEach(a => { const r = hit.get(a.dataset.id); a.classList.toggle("hit", !!r); a.classList.toggle("rel", !!r && r.kind !== "match"); });
    const layers = new Set(res.filter(r => r.kind !== "probe").map(r => r.t.layer));
    $$(".wm-field, .wm-isle", svg).forEach(d => d.classList.toggle("pick", !!q && layers.has(d.dataset.layer)));
    items.forEach(({ li, a }) => {
      const r = a && hit.get(a.dataset.id);
      li.hidden = !!q && !r;
      if (!a) return;
      const sn = $(".t-snip", a);
      sn.hidden = !r;
      a.classList.toggle("rel", !!r && r.kind !== "match");
      if (r) sn.innerHTML = markWhy(r.snip, r, q) + whyLine(r);
    });
    if (q) res.slice().reverse().forEach(r => { const it = items.find(i => i.a && i.a.dataset.id === resKey(r)); if (it) list.prepend(it.li); });
    else items.forEach(it => list.insertBefore(it.li, none));
    const nRel = res.filter(r => r.kind !== "match" || r.soft).length, nHit = res.length - nRel, first = res.find(r => r.kind !== "probe");
    top = first ? first.t.id : null;
    count.textContent = !q ? "" : nHit && nRel ? `${nHit} + ${nRel} related` : nRel ? `${nRel} related` : `${nHit} of ${THESES.length}`;
    lit = [...layers].map(layerName);
    say();
    none.hidden = !q || res.length > 0;
    none.innerHTML = `Nothing on the wafer for “${escHTML(q)}”. Try a company, a chip or a person.`;
    if (q && grid.getBoundingClientRect().top < 0) window.scrollTo({ top: scrollY + grid.getBoundingClientRect().top - 96 * zoom(), behavior: "auto" });
  }
  input.addEventListener("input", () => run(input.value));
  input.addEventListener("keydown", e => {
    if (e.key === "Escape") { e.preventDefault(); input.value = ""; run(""); input.blur(); }
    else if (e.key === "Enter" && top) { e.preventDefault(); location.hash = top; }
    else if (e.key === "ArrowDown") { const f = items.find(i => !i.li.hidden && i.a); if (f) { e.preventDefault(); f.a.focus(); } }
  });
  clear.addEventListener("click", () => { input.value = ""; run(""); input.focus(); });
  probeSearch.shown = () => getComputedStyle(box).display !== "none" && !!box.offsetParent;
  probeSearch.focus = () => {
    const r = ro.getBoundingClientRect();
    if (r.top < 0 || r.bottom > innerHeight) window.scrollTo({ top: scrollY + grid.getBoundingClientRect().top - 96 * zoom(), behavior: calm ? "auto" : "smooth" });
    input.focus({ preventScroll: true });
  };
}
function buildDock() {
  const d = document.createElement("nav");
  d.className = "dock";
  d.setAttribute("aria-label", "Sections");
  const link = ([h, l, ic, k]) => h ? `<a href="${h}" data-k="${k}">${ic}<span>${l}</span></a>` : `<button type="button" data-search>${ic}<span>${l}</span></button>`;
  const reelBar = () => {
    const secs = FILMS.map(f => f.len.split(":").reduce((m, x) => m * 60 + +x, 0)), tot = secs.reduce((a, b) => a + b, 0);
    let at = 0;
    return "linear-gradient(90deg," + secs.map((t, i) => {
      const a = at, b = at + t / tot * 100, c = `rgba(63,214,200,${(1 - .68 * i / Math.max(1, secs.length - 1)).toFixed(2)})`;
      at = b;
      return i === secs.length - 1 ? `${c} ${a.toFixed(2)}% 100%` : `${c} ${a.toFixed(2)}% calc(${b.toFixed(2)}% - 2px),transparent calc(${b.toFixed(2)}% - 2px) ${b.toFixed(2)}%`;
    }).join(",") + ")";
  };
  const VIS = [["#films", "Watch", ICON.play, "Field trips with Echo"], ["model/", "Model", ICON.model, "Turbines and chips"], ["map/", "Scorecard", ICON.score, "Hot to cold"]];
  d.innerHTML = [["#theses", "Theses", ICON.wafer, "theses"], ["#tldr", "TL;DR", ICON.grid, ""], ["", "Search", ICON.search, ""]].map(link).join("")
    + `<button type="button" class="dk-vis" data-k="films" aria-expanded="false" aria-controls="dkPop">${ICON.fan}<span>Visuals</span></button>`
    + link(["#contact", "Contact", ICON.pin, "contact"])
    + `<div class="dk-pop" id="dkPop" role="group" aria-label="Visuals">${VIS.map(([h, l, ic, sub], i) => `<a href="${h}" class="dk-c${{ "map/": " heat", "#films": " dk-reel", "model/": " dk-grow" }[h] || ""}" style="--i:${i}${h === "#films" ? `;--reel:${reelBar()}` : ""}" tabindex="-1">${ic}<b>${l}</b><small>${sub}</small></a>`).join("")}<i class="dk-notch"></i></div>`
    + `<i class="dk-probe" aria-hidden="true"></i>`;
  document.body.appendChild(d);
  const vis = $(".dk-vis", d), pop = $(".dk-pop", d), cards = $$(".dk-c", pop);
  let openY = 0;
  const setVis = open => {
    if (open === (vis.getAttribute("aria-expanded") === "true")) return;
    if (open) {
      const b = vis.getBoundingClientRect(), p = d.getBoundingClientRect(), bx = b.left + b.width / 2;
      pop.style.setProperty("--nx", `${bx - p.left}px`);
      cards.forEach(c => { pop.classList.add("measure"); const r = c.getBoundingClientRect(); c.style.setProperty("--dx", `${bx - (r.left + r.width / 2)}px`); });
      pop.classList.remove("measure");
      openY = scrollY;
    }
    vis.setAttribute("aria-expanded", open);
    pop.classList.toggle("open", open);
    cards.forEach(c => (c.tabIndex = open ? 0 : -1));
  };
  vis.addEventListener("click", () => setVis(vis.getAttribute("aria-expanded") !== "true"));
  cards.forEach(c => c.addEventListener("click", () => setVis(false)));
  document.addEventListener("click", e => { if (!e.target.closest(".dk-vis, .dk-pop")) setVis(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && vis.getAttribute("aria-expanded") === "true") { setVis(false); vis.focus(); } });
  addEventListener("scroll", () => { if (Math.abs(scrollY - openY) > 80) setVis(false); }, { passive: true });
  const secs = ["theses", "films", "contact"].map(id => document.getElementById(id)).filter(Boolean), pr = $(".dk-probe", d);
  let raf = 0;
  const mark = () => {
    raf = 0;
    if (getComputedStyle(d).display === "none") return;
    let on = null;
    secs.forEach(s => { const r = s.getBoundingClientRect(); if (r.top < innerHeight * .5 && r.bottom > innerHeight * .3) on = s.id; });
    $$("[data-k]", d).forEach(a => { const hit = a.dataset.k === on; a.classList.toggle("on", hit); if (hit && a.tagName === "A") a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current"); });
    cards[0].classList.toggle("on", on === "films");
    const el = $("[data-k].on", d);
    pr.style.opacity = el ? 1 : 0;
    if (el) pr.style.transform = `translateX(${el.offsetLeft + el.offsetWidth / 2 - 3}px)`;
  };
  addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(mark); }, { passive: true });
  addEventListener("resize", () => { mark(); setVis(false); });
  mark();
  const ctas = $(".hero .ctas");
  if (ctas && window.IntersectionObserver) new IntersectionObserver(([e]) => { const up = !e.isIntersecting && e.boundingClientRect.top < 0; d.classList.toggle("up", up); if (!up) setVis(false); }).observe(ctas);
  else d.classList.add("up");
}
function setMotion(paused, save) {
  motionPaused = paused;
  document.documentElement.classList.toggle("paused", paused);
  $$("[data-motion]").forEach(b => (b.textContent = paused ? "Play motion" : "Pause motion"));
  if (save) { try { localStorage.setItem("motion", paused ? "paused" : "on"); } catch (e) {} }
  if (wafer) wafer.sync();
  $$("svg", memo).forEach(s => (paused || calm ? freezeSvg(s) : s.unpauseAnimations && s.unpauseAnimations()));
  if (buildLine.wake) buildLine.wake();
  if (paused) $$(".films .pv").forEach(v => v.pause());
}
renderHome();
renderFilms();
buildMap();
buildWiring();
buildRimQuote();
buildSearch();
buildProbeSearch();
buildDock();
buildLine();
mountEchoes();
wafer = initWafer();
$$("[data-motion]").forEach(b => b.addEventListener("click", () => setMotion(!motionPaused, true)));
setMotion(motionPaused, false);
let scrollQueued = false;
addEventListener("scroll", () => { if (scrollQueued) return; scrollQueued = true; requestAnimationFrame(() => { scrollQueued = false; onScroll(); }); }, { passive: true });
addEventListener("hashchange", route);
route();
})();
