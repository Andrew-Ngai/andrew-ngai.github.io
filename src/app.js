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
// An OS "reduce motion" setting (common on managed work laptops) keeps gentle loops but drops
// parallax, scroll-linked motion and the load sweep. The footer button pauses everything.
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
// The page's scale: CSS px per design px (1 unless --u-max is raised; see the top of style.css).
// Fixed sizes in this file are design px, so multiply them by zoom() before comparing with measured ones.
const zoom = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--u")) || 1;
let motionPaused = false;
try { motionPaused = localStorage.getItem("motion") === "paused"; } catch (e) {}

/* ---------------------------------------------------------------- sources */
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
  exportCtlOn: "https://www.aljazeera.com/economy/2026/6/14/us-orders-anthropic-to-disable-ai-models-for-all-foreign-nationals",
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
  skh3: "https://news.skhynix.com/en/q3-2026-business-results/",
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
  mi300: "https://spectrum.ieee.org/amd-mi300",
  smicN3: "https://www.design-reuse.com/news/202529830-chinese-smic-achieves-5-nm-production-on-n-3-node-without-euv-tools",
  qQuera: "https://www.quera.com/blog-posts/the-core-architecture-is-validated-now-we-go",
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
  motors30: "https://humanoid.guide/rare-earth-magnets-humanoid-robot-joints/",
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
  nvQ3q: "https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000101/nvda-20261025.htm",
  avgoQ4: "https://www.sdxcentral.com/news/broadcom-posts-record-q4-revenue-driven-by-booming-ai-chip-and-software-demand/",
  waymo2026: "https://waymo.com/blog/2026/12/2026-year-in-review/",
  waymoRA: "https://techcrunch.com/2026/02/22/techcrunch-mobility-waymo-makes-its-defense/",
  lkDec: "https://fourweekmba.com/ai-the-2026-saas-scorecard-who-won-who-lost/",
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
  tfElectrek: "https://electrek.co/2026/12/02/tesla-spacex-terafab-merger-delay-asml-intel/",
  tfMergeOff: "https://6abc.com/story/spacex-tesla-end-merger-discussions-says-sec-filing/20127810/",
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
  fyCog78: "https://valueaddvc.com/pulse/cognition-3b-round-78b-valuation-2026",
  fyCog1b: "https://www.unite.ai/cognition-says-annualized-revenue-run-rate-has-passed-1b/",
  fyFac5: "https://www.thestar.com.my/tech/tech-news/2026/09/16/ai-coding-agent-startup-factory-triples-valuation-to-5-billion-in-latest-funding-round",
  fyFacPr: "https://www.hpcwire.com/aiwire/2026/09/15/factory-raises-200m-at-5b-valuation-to-scale-enterprise-software-platform/",
  fyF2: "https://factory.com/news/software-factory",
  fyCogD: "https://cognition.com/blog/series-d",
  fySacra: "https://sacra.com/research/cognition",
  fyBurn: "https://cryptobriefing.com/cognition-900m-arr-800m-cash-burn/",
  fyPrice: "https://www.withorb.com/pricing-atlas/factory",
  fyFpn: "https://factory.com/news/factory-partner-network",
  fyMkt: "https://factory.com/news/claude-marketplace",
  fyTb1: "https://factory.com/news/terminal-bench",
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
  // the search box becomes the agent
  gqEp: "https://open.spotify.com/episode/74s22hdMZOe100KyLfD0sB",
  gqEpT: "https://www.iheart.com/podcast/269-in-the-loop-ai-285792434/episode/i-was-wrong-about-google-how-gemini-neon-tpus-and-sergey-brin-put-google-at-number-two-in-ai-351302023/",
  gqShake: "https://axios.com/2026/08/05/google-deepmind-demis-hassabis-ai",
  gqBrin: "https://oodaloop.com/briefs/technology/googles-ai-shake-up-boosts-brin-as-deepminds-hassabis-steps-aside/",
  gqQ3: "https://www.verdict.co.uk/news/alphabet-reports-25-revenue-growth-q3-2026/",
  gqQ3ceo: "https://blog.google/company-news/inside-google/message-ceo/alphabet-earnings-q3-2026/",
  gqTok: "https://ppc.land/gemini-app-gains-350m-users-in-a-year-to-pass-1bn-alphabet-says/",
  gqAds: "https://techcrunch.com/2026/10/28/google-expands-ai-search-ads-globally-as-core-ad-growth-slows/",
  gqFcf: "https://www.neoteo.com/en/alphabets-q3-2026-results-search-and-cloud-grow-free-cash-flow-is-negative",
  gqLineup: "https://labellerr.com/blog/gemini-4-models-argon-carbon-hydrogen-and-neon-compared",
  gqNeon: "https://9to5google.com/2026/11/18/gemini-4-neon-announcement/",
  gqAiMode: "https://en.wikipedia.org/wiki/AI_Mode",
  gqSoai: "https://openrouter.ai/state-of-ai/2026",
  gqCloud: "https://fourweekmba.com/ai-google-cloud-revenue-doubles-to-30-7b-as-capex-hits-51-4b/",
  gqOr: "https://techstartups.com/2026/11/30/google-overtakes-anthropic-in-ai-model-spending-for-the-first-time-in-2026-openrouter-finds/",
  gqOrDay: "https://thenewstack.io/google-overtakes-anthropic-openrouter/",
  gqRoadmap: "https://www.benzinga.com/markets/tech/26/12/63779793/google-is-planning-its-next-big-move-for-search-in-2027-a-personal-ai-agent-that-knows-you-and-acts-on-your-behalf-report",
  gqKnow: "https://www.thekeyword.co/news/google-search-personal-ai-agent",
  gqAgent: "https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/",
  gqAgent9: "https://9to5google.com/2026/12/14/gemini-app-agent/",
  gqPi: "https://blog.google/innovation-and-ai/products/gemini-app/personal-intelligence/",
  gq5t: "https://searchengineland.com/google-5-trillion-searches-per-year-452928",
  gqTac: "https://www.cnbc.com/2023/10/27/google-paid-26-billion-in-2021-to-become-a-default-search-engine.html",
  gqGpt1b: "https://techcrunch.com/2026/07/23/google-closes-in-on-another-billion-user-product-with-gemini/",
  gqMuse: "https://techcrunch.com/2026/10/21/meta-says-muse-has-over-10m-users-with-shopping-a-top-activity/",
  gqMeta36: "https://www.mobileworldlive.com/?p=516244",
  gqSpx: "https://techcrunch.com/2026/06/05/google-will-pay-spacex-920m-per-month-for-compute/",
  gqCapex: "https://news.bloomberglaw.com/artificial-intelligence/alphabets-205-billion-spending-target-fuels-ai-cost-fears-2",
  gqCapex27: "https://thenextweb.com/news/google-spacex-920-million-month-compute-deal",
  gqOai: "https://tech-insider.org/openai-cuts-funding-target-10-billion-1-25-trillion-valuation-2026/",
  gqGenie: "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/introducing-genie-4/",
  gqCrux: "https://fourweekmba.com/ai-google-tpus-head-to-oracle-and-a-5b-blackstone-venture/",
  gqMs: "https://techblog.comsoc.org/2026/09/08/googles-tpu-business-outpaces-rivals-as-hyperscalers-accelerate-custom-ai-silicon-strategies/",
};

const BINS = {
  agree:    { label: "Agree",     css: "var(--beat)",   hex: "#6aa8ff" },
  build:    { label: "Build on",  css: "var(--amber)",  hex: "#3fd6c8" },
  push:     { label: "Push back", css: "var(--coral)",  hex: "#f4977a" },
  original: { label: "My read",   css: "var(--violet)", hex: "#d4e3f0" }
};

/* ---------------------------------------------------------------- theses */
const ALL_THESES = [
  {
    id: "automate", die: [8, 5], stance: "agree",
    updates: [{ on: "Dec 10, 2026", tag: "post-Rogo round", why: "Rogo raised $400 million at a $3.75 billion valuation, with ARR past $100 million. Take 3 now names it: when a machine makes the first draft, the junior job moves from making to checking.", was: "Originally written without Rogo." }],
    layer: "M", tldr: ["Automate the researcher, not the economy", "Automate the AI researcher and you get recursive self-improvement (RSI). OpenAI: 3.1 agent-workdays per human workday. Experiment compute is the speed limit; taste is the scarce input."],
    title: "Automate the researcher, not the economy.",
    h2: "Automate the researcher, | not the economy.",
    short: "Automate the researcher",
    hook: "The fastest path to transformative AI runs through one job. The labs are already on it.",
    ref: { label: "Leopold Aschenbrenner, Situational Awareness, ch. II, “From AGI to Superintelligence” (June 2024)", href: SRC.saII },
    signal: `<blockquote class="pull">We don’t need | to automate everything—|just AI research.</blockquote>
      <p>In 2024 that read like science fiction. On September 6, 2026, OpenAI said it had reached its goal of an “automated research intern” on schedule, and that its research org now logs 3.1 agent-workdays for every human workday.</p>
      <p>That’s recursive self-improvement (RSI) starting to turn: AI doing the research that builds the next AI. Automate the researcher, and each model helps make its successor.</p>`,
    takes: [
      ["The loop is closing at the intern level.", "Agents already run multi-day, well-scoped research tasks. Getting from intern to researcher, the step where RSI starts to compound, is a judgment problem, not a labor problem."],
      ["Experiment compute sets the speed limit.", "Aschenbrenner calls limited compute for experiments probably the most important bottleneck, then argues the loop runs anyway. I think it sets the pace. When agent labor is nearly free, every idea gets tried, and the GPU queue becomes the research queue."],
      ["Taste becomes the scarcest input.", "OpenAI says humans still set priorities and judge results. One researcher with great taste, supervising a hundred agents, is the new unit of a frontier lab. The same shape is spreading past the labs. Rogo, whose agent drafts finance analysts’ first models and memos, passed $100 million of ARR in 2026; when a machine makes the first draft, the junior job moves from making to checking."]
    ],
    bet: "Back the tooling that runs the RSI loop: experiment schedulers, evals that agents can’t game, and verification that lets one person trust a hundred agents’ results.",
    wrong: "Agent-workdays grow 10x and the pace of frontier releases doesn’t change. Then labor was never the bottleneck.",
    receipts: [["Situational Awareness, ch. II", SRC.saII], ["OpenAI, Research acceleration (Sept 2026)", SRC.openai], ["Finimize: Rogo passes $100M ARR (Dec 2026)", "https://finimize.com/content/rogo-hits-100-million-arr-as-banks-put-ai-to-work"], ["Unite.AI: Rogo’s $400M Series E at $3.75B (Dec 2026)", "https://www.unite.ai/rogo-raises-400m-series-e-at-3-75b-valuation-to-expand-financial-ai/"]],
    viz: "automate", echo: { pose: "labcoat", acc: "labcoat", name: "Researcher" }
  },
  {
    id: "agent", die: [-3, 8], stance: "build",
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
      ["The body grows in three steps: ask, anticipate, act.", "Ask works today: say “camping next weekend” and it plans. Anticipate is arriving: ChatGPT Pulse can read a connected calendar overnight and suggest what to do before an upcoming trip. Act has started: since December 14, Google’s Gemini agent can buy for you in the US with Google Pay, within a budget you set, once you approve."],
      ["The confirm button closes the loop.", "Google’s AP2 turns approval into a signed “mandate”: you approve the exact cart, or set rules ahead of time, like buying tickets the moment they go on sale under a price limit. That’s the full circle. The model decides, the harness acts, and you only say yes."]
    ],
    bet: "Back the body. The next wave of agent value is in the harness: permissions and identity for agents, payment mandates, connectors to calendars and stores, and memory that survives between sessions. A better brain makes every body more useful, but only a better body lets it act.",
    wrong: "By 2028, most people still won’t let an agent check out for them, even with a confirm button.",
    receipts: [["Anthropic, Building effective agents (Dec 2024)", SRC.bea], ["Anthropic, Effective harnesses for long-running agents (Nov 2025)", SRC.harness], ["OpenAI, Introducing ChatGPT Pulse (Sept 2025)", SRC.cpulse], ["Google Cloud, Announcing AP2 (Sept 2025)", SRC.ap2], ["Axios on Instant Checkout (Sept 2025)", SRC.axios], ["Hypotenuse on its retirement (2026)", SRC.hypo], ["Google: meet the new Gemini agent (Dec 14, 2026)", SRC.gqAgent], ["9to5Google: purchases with Google Pay once you approve, in the US (Dec 2026)", SRC.gqAgent9]],
    updates: [{ on: "Dec 24, 2026", tag: "post-Gemini agent", why: "On December 14, Google launched a free Gemini agent that, in the US, makes purchases with Google Pay once you approve, within a budget you set. Take 2 and slide 2 now say act has started.", was: "Take 2 originally ended “Act is next: it buys, and you approve.”" }],
    viz: "agent", echo: { pose: "trail", acc: "trail", name: "Camper" }
  },
  {
    id: "weights", die: [-8, -5], stance: "agree",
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
      ["The race is already working around the vault.", "Meta’s first LLaMA weights leaked online about a week after release in 2023. In February 2026, Anthropic said DeepSeek, Moonshot and MiniMax used more than 24,000 fake accounts and 16 million exchanges to distill Claude’s skills, and by September it had named seven China-based labs. In between, on June 12, 2026, the Commerce Department used an export-control directive to bar all foreign nationals, Anthropic’s own staff included, from Fable 5 and Mythos 5; Anthropic switched both off for everyone until the order was lifted 18 days later, once it agreed to security conditions."]
    ],
    bet: "Frontier weights get treated like fissile material: a national asset with government-grade protection. Expect SL4 and SL5 data centers built with the national security community, confidential computing down to the GPU, insider-risk programs, and anti-distillation detection as a standard product. Back the companies that make weights hard to steal and capabilities hard to copy.",
    wrong: "By 2028, open or distilled models match the frontier within months without any stolen weights, so locking down one file stops mattering.",
    receipts: [["RAND, Securing AI Model Weights (2024)", SRC.rand], ["Epoch AI on training costs (Cottier et al.)", SRC.epochCost], ["Vaswani et al., Attention Is All You Need (2017)", SRC.attention], ["Ivanov et al., Data Movement Is All You Need (2021): matrix multiplies are over 99% of a transformer layer’s math", SRC.matmul99], ["The Batch on the LLaMA leak (2023)", SRC.llamaLeak], ["TechCrunch on distillation (Feb 2026)", SRC.distill], ["The Hacker News on seven labs (Sept 2026)", SRC.distill7], ["Al Jazeera: the US orders Anthropic to disable Fable 5 and Mythos 5 for all foreign nationals (June 13, 2026)", SRC.exportCtlOn], ["Al Jazeera on the export controls (July 2026)", SRC.exportCtl]],
    viz: "weights", echo: { pose: "guard", acc: "guard", name: "Keeper" }
  },
  {
    id: "ooms", die: [0, 2], stance: "build",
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
    id: "molecules", die: [6, -3], stance: "build",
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
    id: "bloom", die: [6, -5], stance: "build",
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
      ["Speed is the product.", "Bloom delivered a working fuel cell system to Oracle in 55 days, more than a month early. A gas turbine ordered today ships around 2032. Oracle has since agreed to buy up to 2.8 GW, and Bloom’s quarterly revenue has topped $1 billion two quarters running: $1.24 billion in Q3 2026, up 138%. Used batteries are racing the turbine too: in Nevada, Redwood Materials built a microgrid of retired EV packs that powers a 2,000-GPU data center for Crusoe, from bare ground to running in under four months. Redwood already holds about 2 gigawatt-hours of them."],
      ["It scales like compute, not like a power plant.", "Each Energy Server is a 325 kW block about 9 meters long, so capacity grows as racks arrive, and Bloom set out to double production capacity to 2 GW a year by the end of 2026; it now talks about going beyond 5 GW. No combustion, almost no NOx, no water in normal operation. The catch: it runs mostly on natural gas, and efficiency fades from 65% to 53% as the cells age."],
      ["DC is the sleeper.", "A fuel cell can feed DC straight to the row, skipping transformers and switchgear that are themselves backlogged. Bloom says that cuts non-compute capex for a 1 GW site by $3.6 billion, about 27%. That’s the company’s own math, but the direction is right."]
    ],
    bet: "Onsite power stops being a stopgap and becomes how AI campuses are designed: factory-built, modular and DC from the start. Fuel cells are the clearest early winner. Back the DC stack around it: 800 V distribution, solid-state transformers, DC protection, and storage that smooths GPU load swings.",
    wrong: "By 2028, turbine and grid lead times fall back under two years, fuel-cell power still costs more per MWh, and Bloom goes back to being backup power.",
    updates: [{ on: "Oct 22, 2026", tag: "post-Q3", why: "Bloom’s Q3 results: revenue of $1.24 billion, up 138%. Take 1 now cites two straight quarters above $1 billion.", was: "Originally written with Q2 results, Bloom’s first $1 billion quarter, up 166%." }, { on: "Dec 10, 2026", tag: "turbine queue", why: "GE Vernova said on Dec 3 that it’s already selling gas turbine slots into 2032. Take 1 and slide 2 now say a turbine ordered today ships around 2032, matching the molecules thesis.", was: "Originally said around 2031, from GE Vernova’s mid-2026 backlog." }],
    receipts: [["NVIDIA on 800 VDC (May 2025)", SRC.nv800], ["Bloom and Oracle (Apr 2026)", SRC.bloomOracle], ["Bloom Q3 2026 results (Oct 2026)", SRC.bloomQ3], ["Bloom Q2 2026 results (July 2026)", SRC.bloomQ2], ["Utility Dive on Bloom’s 2 GW plan (Oct 2025)", SRC.bloomCap], ["Energy Server 6.5 datasheet (Feb 2026)", SRC.bloomSheet], ["Bloom on 800 V DC power (Sept 2026)", SRC.bloomDC], ["Utility Dive on GE Vernova (July 2026)", SRC.utility], ["GE Vernova at Goldman Sachs, transcript (Dec 2026)", SRC.gevGs], ["TechCrunch: Redwood’s energy business starts with a Crusoe data center (June 2025)", "https://techcrunch.com/2025/06/26/redwood-materials-launches-energy-storage-business-and-its-first-target-is-ai-data-centers"], ["Energy-Storage.news: Redwood’s 63 MWh second-life microgrid", "https://www.energy-storage.news/recycler-redwood-builds-63mwh-second-life-ev-battery-microgrid-for-ai-data-centre/"], ["SEIA: built in under four months", "https://seia.org/?p=15129"], ["S&P Global: Redwood’s 2 GWh of used packs (Nov 2026)", "https://www.spglobal.com/energy/en/news-research/latest-news/metals/111626-redwood-builds-2-gwh-ev-battery-reserve-for-grid-storage-push"]],
    viz: "bloom", echo: { pose: "plugin", acc: "plugin", name: "Power Plant" }
  },
  {
    id: "fleet", die: [0, -2], stance: "push",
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
    id: "gpulife", die: [2, -2], stance: "push",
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
    bet: "Treat a GPU like an airplane, not a phone. Jets fly flagship routes, then regional ones, then cargo, and lessors price every stage. GPUs are getting the same ladder. The neoclouds built to last sign contracts that pay back the chip before the next generation lands, then run it down the menu: Nebius depreciates over five years (it stretched that from four in early 2026) and signed Microsoft for five. Back the plumbing of a GPU’s second and third lives: rental and residual-value indexes, compute futures, schedulers that send cheap work to old chips, resale, and lenders who underwrite GPUs on contracted cash instead of book value.",
    wrong: "H100 rental prices fall below $1 an hour by 2028 while the newest chips are still sold out, or neoclouds start selling old GPUs for parts. Then the second life was a shortage, not a market.",
    updates: [{ on: "Nov 10, 2026", tag: "post-Nov index", why: "Silicon Data’s H100 index read $3.06 on November 10, up 53% from $2.00 in December 2025, so the price kept going up. Takes 2 and 3 and the charts now use it.", was: "Originally written with the October reading of $2.82." }],
    receipts: [["StreetInsider on Burry’s $176B estimate (Nov 2025)", SRC.burry], ["Benzinga on Burry’s 1960s comparison (Oct 2026)", SRC.burry60s], ["Dow Jones on GPU useful lives and resale (Dec 2025)", SRC.depDj], ["NVIDIA on Vera Rubin (July 2026)", SRC.rubin], ["TheStreet on Huang and CoreWeave’s A100s (Sept 2026)", SRC.a100Huang], ["Benzinga on A100 values (Sept 2026)", SRC.a100Val], ["Silicon Data H100 index (Nov 2026)", SRC.h100idx], ["Rillor on H100 price history (Nov 2026)", SRC.h100Nov], ["Silicon Data on the H100 spike (Jan 2026)", SRC.h100Spike], ["SemiAnalysis, The Great GPU Shortage (Apr 2026)", SRC.semiShort], ["Nebius H1 2026 results on useful lives (Aug 2026)", SRC.nbDep], ["DCD on Microsoft and Nebius (Sept 2025)", SRC.nbMsft], ["NVIDIA DGX H100 guide (power)", SRC.dgxH100]],
    viz: "gpulife", echo: { pose: "idle", acc: "waiter", name: "Maître d’" }
  },
  {
    id: "saas", die: [1, 6], stance: "push",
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
    id: "neocloud", die: [-2, 0], stance: "build",
    layer: "I", tldr: ["The clouds rent from the neoclouds", "Microsoft → Nebius $17.4B. Meta up to $27B. Cheapest GPU-hour wins."],
    title: "The clouds are renting from the neoclouds.",
    h2: "The clouds are renting | from the neoclouds.",
    short: "Clouds renting from neoclouds",
    hook: "Nebius rents out GPU-hours for less than the big clouds charge, and the big clouds are its biggest customers.",
    ref: { label: "Microsoft’s $17.4 billion, five-year GPU contract with Nebius (September 2025)", href: SRC.nbMsft },
    signal: `<p>In September 2025, Microsoft, which runs the world’s second-largest cloud, agreed to pay Nebius $17.4 billion over five years, up to $19.4 billion, for dedicated GPU capacity at a new data center in Vineland, New Jersey. In March 2026, Meta signed with Nebius for up to $27 billion.</p>
      <p>The hyperscalers aren’t only competing with the neoclouds. They’re buying from them.</p>`,
    takes: [
      ["A neocloud sells one thing: the GPU-hour.", "It builds or leases data center space and power, fills it with Nvidia GPUs and the networking and software to run them, and rents the result by the hour. Nebius, which grew out of Yandex’s international business in 2024, owns its Finnish site, is building its own campus in Missouri, and leases space elsewhere. Revenue grew 571% to $981 million in Q3 2026, about a third of it one-time, while delays at sites it leases pushed some capacity into 2027 and capex for the year rose to about $27 billion."],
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
    id: "builders", die: [-8, 5], stance: "build",
    layer: "F", tldr: ["Back the builders. Survive the bust.", "Situational Awareness fund: $255M → ~$20B → $1.6B. Bankruptcies don’t break the thesis. Leverage does."],
    title: "Back the builders. Survive the bust.",
    h2: "Back the builders. Survive the bust.",
    short: "Back the builders",
    hook: "Aschenbrenner turned his paper into a fund with the simplest possible thesis. A bust can’t break it. Leverage can.",
    ref: { label: "Situational Awareness LP, Leopold Aschenbrenner’s fund, as disclosed in its 13F filings (2025–2026)", href: SRC.f13 },
    signal: `<p class="claim">If AI keeps scaling, | someone has to build it. Sometimes the simple thesis | is the best one.</p>
      <p>That’s the trade Aschenbrenner’s fund makes in public. Its disclosed US positions went from $255 million in its first filing to about $20 billion in August 2026, led by memory makers SanDisk and Micron, with builders like Bloom Energy, CoreWeave and IREN across its 2026 filings. By August, its large semiconductor hedges were gone.</p>
      <p>Then leverage caught up with it. After margin calls in the July 2026 AI sell-off, the fund sold most of its stock portfolio to Citadel on July 30. Its November filing, for the quarter to September, reported $1.6 billion, mostly options.</p>`,
    takes: [
      ["You don’t have to pick the winning lab.", "Every lab’s scaling plan buys the same four things: chips, memory, data centers and power. Owning the builders is a bet on scaling itself."],
      ["Bankruptcies don’t break it.", "The 1990s telecom boom put over $500 billion, mostly debt, into fiber and networks. WorldCom and Global Crossing collapsed; WorldCom’s senior bondholders got back about 36 cents on the dollar. The fiber stayed in the ground and carried the internet’s next decade."],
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
    id: "moat", die: [-4, -7], stance: "build",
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
    trip: { k: "watch", why: "SMIC reached volume production of a 5 nm-class node in December 2025 using older DUV tools, no EUV. That’s about two generations behind TSMC’s N2, so I don’t count it as leading edge yet. It’s the one to watch." },
    receipts: [["Chip War (Wikipedia)", SRC.chipwar], ["The video behind this note", SRC.video], ["Epoch AI on training compute (May 2024)", SRC.epochTrend], ["TechTimes on High-NA EUV (Sept 2026)", SRC.highna], ["Wikipedia, 3 nm process", SRC.n3], ["Design & Reuse on SMIC’s 5 nm-class N+3 without EUV (Dec 2025)", SRC.smicN3]],
    viz: "moat", echo: { pose: "croc", acc: "croc", name: "Moat Keeper" }
  },
  {
    id: "memory", die: [4, -7], stance: "original",
    layer: "C", tldr: ["The bottleneck moved below the GPU", "HBM is where the margin went. Agents are memory-bound."],
    title: "The bottleneck moved below the GPU.",
    h2: "The bottleneck moved | below the GPU.",
    short: "Below the GPU",
    hook: "The GPU is the brand. Memory is the moat.",
    ref: { k: "Reference design", label: "My own read of 2026 supplier results: SK hynix’s Q3 2026 report and TrendForce’s CoWoS tracking", href: SRC.skh3 },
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
    receipts: [["Korea Times on SK hynix’s Q3 2026 results (Oct 2026)", SRC.skhQ3], ["SK hynix Q3 2026 results", SRC.skh3], ["SK hynix Q2 2026 results", SRC.skh], ["TrendForce on CoWoS (June 2026)", SRC.trend]],
    viz: "memory", echo: { pose: "stacker", acc: "stacker", name: "HBM Stack" }
  },
  {
    id: "backend", die: [-2, -7], stance: "build",
    layer: "C", tldr: ["Packaging: first job offshored, now the bottleneck", "Through 2028, count chips in packaging capacity, not wafers."],
    title: "Packaging was the first job we sent offshore. Now it’s the bottleneck.",
    h2: "Packaging was | the first job | we sent offshore. Now it’s | the bottleneck.",
    short: "The back end is the bottleneck",
    hook: "A finished wafer isn’t a chip yet. The steps after the fab now decide how many AI chips ship, and where they’re made.",
    ref: { label: "Chris Miller, Chip War (2022), ch. 10, “Transistor Girls”", href: SRC.chipwar },
    signal: `<p>In 1963, Fairchild opened an assembly plant in Hong Kong. Assembly meant packaging: wiring each chip into its case, mostly by hand, at about a tenth of American wages. Miller marks it as the start of the industry’s move to Asia. Packaging went first because it was the cheapest step.</p>
      <p>Sixty years later, it’s the step AI is waiting on.</p>`,
    takes: [
      ["The choke point moved downstream.", "Nvidia has reportedly reserved 800,000 to 850,000 wafers of TSMC’s CoWoS packaging for 2026, more than half of it, and demand ran about 20% ahead of supply in mid-2026, and TrendForce saw the gap narrowing to about 10% by year-end. TSMC is reportedly outsourcing more of the chip-on-wafer step, where dies are placed on the interposer, to packaging houses such as ASE."],
      ["Bigger packages, more ways to fail.", "An AI package holds a GPU and its HBM stacks on an interposer, and the GPU silicon alone has roughly doubled, from Hopper’s 814 mm² die to about 1,700 mm² across Blackwell’s two. One bad die scraps the whole package, so testing before assembly decides the yield. Even the substrate’s glass cloth is short: Nittobo makes about 90% of the specialist low-expansion cloth, and new supply lands in mid-2027."],
      ["A US chip isn’t made in the US until it’s packaged.", "The first US-made Blackwell wafer came off TSMC’s Arizona line in October 2025 and still flew to Taiwan for CoWoS. TSMC has started building an Arizona packaging plant for CoWoS before 2029, and Amkor raised its Arizona campus to about $12 billion, alongside a $1.5 billion multiyear Nvidia deal that includes a prepayment."]
    ],
    bet: "Through 2028, AI chip supply will be counted in packaging capacity, not wafer starts. As CoWoS slots loosen, the squeeze moves to what surrounds them: substrates, test and US capacity. Back the back end: packaging and test houses, substrate materials, and the bonding and inspection tools that make big packages yield.",
    wrong: "By 2028, CoWoS, substrates and test all keep up with demand while AI chip shipments keep growing, and wafer starts are the limit again.",
    receipts: [["Chip War (2022)", SRC.chipwar], ["TrendForce on CoWoS supply (June 2026)", SRC.trend], ["TrendForce on CoWoS outsourcing (Aug 2026)", SRC.cowosOut], ["Tom’s Hardware on T-glass (Mar 2026)", SRC.tglass], ["DCD on the Arizona Blackwell wafer (Oct 2025)", SRC.bwWafer], ["DCD on TSMC’s Arizona packaging (Apr 2026)", SRC.tsmcAp], ["AZ Big Media on Amkor (Sept 2026)", SRC.amkor], ["Yahoo Finance on Amkor and Nvidia (July 2026)", SRC.amkorNv]],
    viz: "backend", echo: { pose: "pickplace", acc: "pickplace", name: "Packager" }
  },
  {
    id: "heat", die: [0, -7], stance: "build",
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
    trip: { k: "met", why: "Read literally, this was met before I wrote it. AMD’s MI300, shipping since December 2023, stacks its compute chiplets on top of its I/O dies, and it runs at scale on ordinary cold plates and even air. What I meant is narrower: stacks of hot compute layers at a kilowatt and up. I should have said so." },
    updates: [{ on: "Dec 30, 2026", tag: "kill test", why: "AMD’s MI300 already stacks logic on logic and ships at scale on ordinary cooling, so the “I’m wrong if” test, read literally, is met. It’s marked under the test on slide 3." }],
    receipts: [["Moore, Electronics (1965)", SRC.moore], ["TechSpot on TSMC N2 (Dec 2025)", SRC.n2], ["TrendForce on TSMC A16 (Apr 2026)", SRC.a16], ["DCD on Nvidia rack density (Mar 2025)", SRC.dcd], ["Microsoft on microfluidics (Sept 2025)", SRC.msft], ["IEEE Spectrum on AMD’s MI300 3D stack (Dec 2023)", SRC.mi300]],
    viz: "heat", echo: { pose: "overheat", acc: "overheat", name: "Thermometer" }
  },
  {
    id: "screentime", die: [3, 8], stance: "original",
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
    id: "quantum", die: [-6, -3], stance: "build",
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
      ["The hardware works, and it’s still tiny.", "In December 2024, Google’s 105-qubit Willow chip showed error correction getting better as it added qubits, the threshold that makes scaling worth it. In October 2025, a 65-qubit run of its “Quantum Echoes” experiment beat the Frontier supercomputer about 13,000× on one physics problem: 2.1 hours versus roughly 3.2 years. Caltech held a record 6,100 atom qubits in September 2025, but hasn’t yet made them work together. Error-corrected “logical” qubits are still counted in dozens: Quantinuum’s Helios ran 48 in November 2025, as many as Harvard and QuEra showed in 2023, and IBM is aiming for 200 by 2029. Breaking a Bitcoin key takes about 1,200."],
      ["AI helps quantum more than quantum helps AI.", "Training a frontier model means pushing trillions of tokens through matrix math, and quantum computers have no known edge at either. They can’t even load that much data. The help runs the other way: error correction needs a classical computer to read the qubits and decide fixes within microseconds, so Nvidia’s NVQLink, launched in October 2025, wires GPUs to quantum processors from 17 builders with a round trip under 4 µs. Quantum’s eventual gift to AI is data: simulations of molecules and materials no GPU can run, for drugs, batteries and chips."],
      ["The AI race meets the quantum clock at the locks.", "About 6.26 million bitcoin, 31% of supply, sit in addresses whose public keys are already visible, including roughly 1.1 million attributed to Satoshi. Anything encrypted today can be recorded now and read later, which is why Google set itself a 2029 deadline to move to post-quantum cryptography and the NSA wants new national security systems using it by 2030 and all of them by 2035. The first key-breaking machine would open years of other people’s secrets, including the ones that guard AI labs."]
    ],
    bet: `Quantum’s first trillion-dollar consequence is a migration, not a computer. Back the post-quantum switchover: tools that find everywhere a company uses breakable encryption, post-quantum libraries and hardware security modules, wallet and custody upgrades for crypto, and the GPU-side control stack (decoders and low-latency links) that every quantum builder needs, whichever qubit type wins.`,
    wrong: "A quantum computer trains or serves a frontier AI model faster than GPUs before any quantum computer breaks a 256-bit elliptic-curve key.",
    receipts: [["Google Quantum AI on cryptocurrency (Mar 2026)", SRC.qGoogle], ["Forbes on Google’s paper (Mar 2026)", SRC.qForbes], ["The Quantum Insider on Quantum Echoes (Oct 2025)", SRC.qEchoes], ["Caltech’s 6,100-qubit array (Sept 2025)", SRC.qCaltech], ["QuEra on its 48 logical qubits (Jan 2026)", SRC.qQuera], ["DCD on IBM’s Starling roadmap (2025)", SRC.qIbm], ["Quantum Computing Report on NVQLink (Oct 2025)", SRC.qNvq], ["ForkLog on Glassnode’s exposed-key count (Oct 2026)", SRC.btcExposed]],
    viz: "quantum", echo: { pose: "superpose", acc: "qubit", name: "Qubit" }
  },
  {
    id: "tokens", die: [-2, -2], stance: "agree",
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
    id: "factory", die: [0, 0], stance: "build",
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
      ["Raw materials in, finished work out.", "A token factory takes in electricity, chips and a trained model and ships tokens: answers, code, plans. So measure it like a factory. Latency is the wait for the first token, throughput is tokens per second after that, efficiency is tokens per watt, and the price list is per token. Nebius named its inference product Token Factory, and one customer, Prosus, runs up to 200 billion tokens a day through it."],
      ["It’s a country, with strange labor laws.", "Dario Amodei’s version: the cluster that trains a model can then run millions of copies of it, each working at roughly 10× to 100× human speed, a “country of geniuses in a datacenter.” These experts never sleep, can be copied on demand and switch specialties between requests. Every hour they work is metered in tokens, and every token has a power bill."],
      ["Countries have borders, so token factories do too.", "Tokens carry the data they work on, so regulated firms want the factory in-country. At the same event, Civo unveiled a liquid-cooled UK edge data center built on Nvidia’s Vera Rubin, with 72 Rubin GPUs per rack and 40 UK sites planned. In October 2026, Gigatokens began selling per-token AI from Civo’s UK GPUs with zero data retention by default. Sovereignty used to be a policy. Now it’s an address."]
    ],
    bet: "Count AI capacity like an economy, not a server room: how many experts are on staff (agents running at once), how many hours they work (tokens), and how productive they are (tokens per watt). Back what raises output per megawatt: inference engines, smarter routing and caching, smaller distilled models, and in-country token factories for banks, hospitals and governments.",
    wrong: "By 2028, tokens per watt stop improving and per-token prices stop falling, so a token factory behaves like a utility with fixed output instead of an economy whose workforce keeps growing.",
    receipts: [["Dario Amodei, Machines of Loving Grace (Oct 2024)", SRC.amodeiMlg], ["Fortune on “a country of geniuses” (Jan 2026)", SRC.amodeiAdol], ["Civo Navigate London 2026 wrap-up (Sept 2026)", SRC.civoWrap], ["SiliconANGLE on Huang at GTC (Mar 2026)", SRC.gtc26], ["Google I/O 2026 keynote (May 2026)", SRC.googTok], ["Gigatokens and Civo (Oct 2026)", SRC.gigatokens], ["Nebius launches Token Factory (Nov 2025)", SRC.nbTf]],
    viz: "factory", echo: { pose: "foreman", acc: "hivis", name: "Foreman" }
  },
  {
    id: "chipnames", die: [-4, -9], stance: "original",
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
      ["Google’s TPUs went the other way: one customer, then everyone.", "TPU v1 (2015) only ran models inside Google. v2 (2017) added training and the bfloat16 number format now used across AI. v4 (2021) linked 4,096 chips in a pod. Ironwood, TPU v7, reached general availability in November 2025 with 192 GB per chip and pods of 9,216 chips. Google then split the eighth generation into TPU 8t for training and 8i for inference, and sells to outside labs: Anthropic signed for up to a million TPUs."]
    ],
    bet: "Ignore the name on the box and read three numbers: memory per chip, memory bandwidth, and how many chips act as one machine, 72 in an NVL72 rack or 9,216 in an Ironwood pod. That’s where the generations really differ. Back what wins whichever name is on the box: HBM suppliers, the interconnect that makes thousands of chips act as one, and software that moves models between GPUs and TPUs without a rewrite.",
    wrong: "By 2028, a chip with less memory and a smaller scale-up domain than its rivals wins the frontier on raw compute alone.",
    receipts: [["Wikipedia, eponyms of Nvidia GPU architectures", SRC.nvNames], ["Baseten, GPU architecture generations", SRC.gpuGens], ["Bizon on GTC 2026 and Vera Rubin specs (Apr 2026)", SRC.gtcBuy], ["Tom’s Hardware, Nvidia’s data-center roadmap", SRC.nvRoad], ["NVIDIA on Vera Rubin (July 2026)", SRC.rubin], ["NVIDIA, T4 specs", SRC.nvT4], ["NVIDIA, A100 specs", SRC.nvA100], ["NVIDIA, L40S specs", SRC.nvL40s], ["Meta on its H100 clusters for Llama 3 (Mar 2024)", SRC.metaH100], ["Tom’s Hardware on B200 vs H100 (Mar 2024)", SRC.b200Toms], ["NVIDIA, GB200 NVL72 specs", SRC.gb200], ["Tom’s Hardware on B300 (Mar 2025)", SRC.b300Toms], ["HotHardware on the Vera Rubin superchip (Oct 2025)", SRC.vrSuper], ["Wikipedia, Tensor Processing Unit", SRC.tpuWiki], ["Google Cloud, TPU7x (Ironwood) docs", SRC.tpu7], ["Google Cloud, TPU v4 docs", SRC.tpuV4], ["Google Cloud, TPU v5p docs", SRC.tpuV5p], ["Google Cloud, TPU v6e (Trillium) docs", SRC.tpuV6e], ["DCD on TPU 8t and 8i (Apr 2026)", SRC.tpu8], ["Tom’s Hardware on Anthropic’s TPUs (Oct 2025)", SRC.anthTpu]],
    viz: "chipnames", echo: { pose: "conjure", acc: "cubes", name: "Conjurer" }
  },
  {
    id: "openclaw", die: [-1, 8], stance: "build",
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
      ["Commercially, the leader sets the defaults.", "Whoever’s models, chips and clouds the world builds on collects the rent and writes the standards, the way the US did with the internet. The US hosts 5,427 data centers, more than ten times any other country, and about 72% of the world’s AI compute. China leads where AI meets the physical world: it installed 295,000 industrial robots in 2024 to America’s 34,200, and filed 69.7% of AI patents. Once models converge, compute and capital are the moat, and both can be lost."],
      ["For security, AI now finds the weapons.", "In October 2026, AI models helped find two flaws that had sat unnoticed for over a decade in PHP, which runs about 70% of websites, and governments took sites offline to patch. In August, the NSA, CISA, FBI, Energy Department and EPA warned that attackers are using AI to write exploits for Siemens controllers in water and energy systems. The side with the better models finds the holes first, in its own systems or someone else’s."],
      ["Racing has a cost, so a lead has to buy something.", "Aschenbrenner’s argument is that a healthy lead buys room to be careful, where a neck-and-neck race invites cutting corners. Sam Altman reportedly told OpenAI staff in October 2026 that he favors an IAEA-style international watchdog, but that OpenAI can’t afford to cede ground while it waits. Others argue the race itself is the danger and only coordination makes it safe. Either way, a lead is only worth having if it’s spent on safety and standards."]
    ],
    bet: "Treat frontier AI as a strategic industry, the way the US treated chips in the 1980s and space in the 1960s: secure the inputs (power, fabs, packaging, talent), secure the outputs (model weights and access), and use the lead to set the safety rules everyone else has to meet. The Genesis Mission, the November 2025 order putting the Energy Department’s national labs behind AI for science, is a start. Back what the buildout and its defense need: power and grid, domestic packaging, AI-native cyber defense and secure compute for government.",
    wrong: "By 2028, Chinese models lead American ones for a full year, and US companies and defenses are no worse off for it. Then it was a market, not a race.",
    receipts: [["Situational Awareness, ch. IIId", SRC.saIIId], ["Stanford HAI, 2026 AI Index Report (Apr 2026)", SRC.aiIndex], ["OfficeChai on Epoch AI’s compute shares (Oct 2026)", SRC.epochShare], ["Wiz Research on the PHP2Shell flaws (Oct 2026)", SRC.phpWiz], ["NSA, CISA, FBI, DOE and EPA advisory on Siemens S7 PLCs (Aug 2026)", SRC.plcAi], ["The Information on Altman’s three endgames (Oct 2026)", SRC.altman3], ["Federal Register, Launching the Genesis Mission (Nov 2025)", SRC.genesis]],
    viz: "race", echo: { pose: "sprint", acc: "baton", name: "Relay" }
  },
  {
    id: "silicon", die: [-6, -5], stance: "original",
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
    id: "paycheck", die: [-6, 5], stance: "build",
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
    id: "light", die: [2, 0], stance: "build",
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
      ["The nerves are outgrowing the brain.", "A bigger cluster means more racks talking to each other, and every link between racks is light. So optics are growing faster than the spending that pays for them: LightCounting expects 120% growth in Ethernet transceiver sales in 2026; for 2027, Nvidia expects cloud capex to grow about 70% and LightCounting assumes 50%. Transceivers are the razor blades: one at each end of every fiber, replaced every upgrade cycle."],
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
    id: "cuda", die: [2, -9], stance: "push",
    layer: "C", tldr: ["The CUDA moat is deepest where the money isn’t", "Switching costs are fixed costs. Nvidia’s top three customers were 44% of its sales in the first half of fiscal 2027 (36% in Q3), and buyers that size already build bridges: Gemini 3 trained on TPUs, Meta rents TPUs, OpenAI is turning on AMD."],
    title: "The CUDA moat is deepest where the money isn’t.",
    h2: "The CUDA moat | is deepest | where the money isn’t.",
    short: "Where the money isn’t",
    hook: "Leo Jiang calls CUDA a 20-year trap. But switching costs barely scale, and most of Nvidia’s money comes from the few who can pay them.",
    ref: { label: "Leo Jiang, “Who’s Making Trillions Off the AI Boom?” (2026): CUDA’s 20 years of trained developers, and why switching is so hard", href: SRC.leoVid },
    signal: `<p class="claim">A moat stops armies | that can’t afford | a bridge.</p>
      <p>The case for CUDA is real. Nvidia has trained developers on it for about 20 years, every framework is tuned for it first, and leaving means rewriting code, retraining engineers and risking a training run that costs hundreds of millions of dollars.</p>
      <p>But the money is concentrated. Nvidia’s three biggest customers were 44% of its sales in the first half of fiscal 2027, by The Information’s count from its filings. Buyers that size can build bridges, and in 2026 they did: Meta reportedly signed to rent Google’s TPUs for training, OpenAI brought its first AMD Helios racks online in Q3 2026, the start of a 6-gigawatt deal, and Gemini 3 and Claude Opus 4.5 were trained mostly off Nvidia.</p>`,
    takes: [
      ["Switching costs are fixed costs.", "Rewriting kernels, retraining a team and de-risking one big run cost about the same whether you spend $10 million a year on compute or $10 billion. For a startup that bill is fatal. For a lab spending tens of billions it’s a rounding error, and the payoff, a second supplier and leverage on price, grows with the spend. Anthropic hired former Google TPU and compiler engineers, and now trains and serves across TPUs, Amazon’s Trainium and GPUs. Nvidia is also buying the place the long tail starts: in September it agreed to pay $12.93 billion, about 86 times revenue, for Hugging Face, where most open models are downloaded and tuned for their first chip."],
      ["The few have already left once.", "Google trained Gemini 3 on its own TPUs, and Anthropic’s deal covers up to a million of them. Meta, one of Nvidia’s biggest buyers, reportedly signed in February 2026 to rent TPUs for training, the same week AMD said it would sell Meta up to $60 billion of chips. OpenAI’s 6-gigawatt AMD deal starts with a gigawatt in the second half of 2026, and on November 3 AMD said OpenAI and Anthropic were among the first customers to bring its Helios racks online. Jensen Huang’s retort was that TPU growth was “100% Anthropic.” That’s the point: one buyer with the right engineers is enough to make a second ecosystem real."],
      ["Agents are eating two of the three costs.", "Leo Jiang asserts that switching off CUDA costs three things: rewriting code, retraining engineers and risking the run. Coding agents now chip away at the first two. AMD runs agents that write and tune kernels for its GPUs, a Google team open-sourced one that writes TPU kernels, and in January 2026 a developer used Claude Code to port a CUDA backend to AMD’s ROCm in about 30 minutes: simple kernels, but a sign of where this goes. What’s left is the risk of the run, and that lives in the whole system: racks, networking, supply. My read: Nvidia’s moat is moving from the software to the rack."]
    ],
    bet: `The next CUDA is a translator. Back what makes chips interchangeable, like kernel agents, compilers and inference runtimes that run one model on any hardware. They sell the many what the few built in-house. Be wary of startups whose only edge is knowing one vendor’s stack best. And if the moat is moving into the rack, follow it into the wiring: <a href="#light">Silicon can’t make light</a>.`,
    wrong: "OpenAI’s AMD gigawatt slips, Meta’s TPUs stay a pilot, and the next frontier model trains only on Nvidia because nothing else keeps up. Then the moat held even at the top.",
    updates: [{ on: "Nov 3, 2026", tag: "post-AMD Q3", why: "On its Q3 call AMD said OpenAI and Anthropic were among the first customers to bring its Helios racks online. The signal and take 2 now say the AMD gigawatt has started, not that it’s due.", was: "Originally written when OpenAI’s first AMD gigawatt was still due in the second half of 2026." }],
    note: "Not investment advice. The 44% is The Information’s count from Nvidia’s filings; the switching cost on the slide is illustrative.",
    receipts: [["Leo Jiang, “Who’s Making Trillions Off the AI Boom?”", SRC.leoVid], ["The Information, via Herald Corp: Nvidia’s top three customers at 44% of sales", SRC.nvTop3], ["Nvidia’s Q3 FY2027 10-Q: three direct customers at 14%, 11% and 11% of the quarter (Dec 2026)", SRC.nvQ3q], ["SemiAnalysis: TPUv7 and the Anthropic deal", SRC.tpuV7], ["VentureBeat: Gemini 3 and Claude Opus 4.5 trained on TPUs", SRC.vbTpu], ["SiliconANGLE: Meta to rent Google TPUs (Feb 2026)", SRC.metaTpu], ["Reuters, via Free Malaysia Today: Meta’s AMD and Google deals", SRC.metaAmd], ["OpenAI and AMD: 6 gigawatts, the first in 2H 2026", SRC.oaAmd], ["Constellation Research: AMD’s Q3 2026, first Helios racks online (Nov 2026)", SRC.amdQ3], ["AIM: Jensen Huang on TPU growth", SRC.tpuAnt], ["AIM: Anthropic’s TPU and compiler engineers", SRC.tpuEng], ["AMD’s GEAK kernel agents", SRC.geak], ["MaxKernel: agentic kernel generation for TPUs", SRC.maxKernel], ["Wccftech: Claude Code ports a CUDA backend to ROCm", SRC.ccRocm], ["TNW: Nvidia agrees to buy Hugging Face (Sept 2026)", "https://thenextweb.com/news/hugging-face-nvidia-acquisition-thomas-wolf-interview"], ["Dealroom: Hugging Face at about 86× revenue", "https://dealroom.co/companies/hugging-face/"]],
    viz: "cuda", echo: { pose: "keynote", acc: "keynote", name: "Keynote Chef" }
  },
  {
    id: "circular", die: [-6, 1], stance: "push",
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
      ["This loop has an exit, and it’s tightening in public.", "The end of this loop pays, which is Andreessen’s case for why this isn’t 2000: the spenders are “the bluest chip of companies,” and money spent on running GPUs turns into revenue right away. Anthropic’s revenue grew more than 13-fold in a year, and the oldest chips in the loop rent for more, not less. When a number looked too big, it shrank before anything broke: Nvidia’s $100 billion OpenAI letter of intent became a $30 billion equity check, and its proposed guarantee for OpenAI’s data center project fell from $250 billion to under $120 billion. Then Anthropic’s IPO brought in about $93 billion from public investors who sell it nothing, once its underwriters bought their extra shares, alongside $26 billion from partners."]
    ],
    bet: `Separate the loop from the leverage. Back the businesses where outside money enters: products that people and companies pay for out of their own budgets, and suppliers that fund customers out of cash flow. Be wary of the borrowed middle, like a neocloud or project company whose debt only works if one customer’s contract does. It’s the same line as <a href="#builders">Back the builders</a>: busts break leverage, not the network.`,
    wrong: "The exit narrows: Anthropic’s and OpenAI’s revenue goes flat for two quarters while their compute commitments keep climbing, and rents for older chips start to fall. Then the loop has no way out, and it’s Lucent with bigger numbers.",
    note: "Not investment advice. The IMF’s $1.4 trillion is future revenue promised in the deals, not money invested.",
    updates: [{ on: "Nov 18, 2026", tag: "post-IPO pricing", why: "Anthropic priced its IPO at $83 a share, above its marketed range, so public investors put in about $81 billion, alongside $26 billion from partners. Take 3 now uses it.", was: "Originally said about $68 billion from public investors." }, { on: "Dec 30, 2026", tag: "post-IPO close", why: "Anthropic’s IPO closed with its underwriters buying their full extra allotment, so public investors put in about $93 billion, not the $81 billion of pricing day. Take 3 now uses the closing figure.", was: "Said about $81 billion, the pricing-day figure." }],
    receipts: [["Congressional Research Service: The Role of Circular Finance in Funding AI Investment (Nov 2026)", SRC.crsCirc], ["TNW on the IMF’s Global Financial Stability Report (Oct 2026)", SRC.imfCirc], ["Reuters, via The Star: the chip slide and Nvidia’s financing deals", SRC.semisDown], ["SemiAnalysis: H100 one-year rentals up almost 40%", SRC.h100Rent], ["Calcalist: Anthropic’s nine-month revenue", SRC.ant9m], ["Fortune: Anthropic prices its IPO (Nov 18, 2026)", SRC.antIpo], ["Business Standard on the FT: Nvidia’s $30B in place of $100B", SRC.nvOai30], ["TNW on the WSJ: Nvidia halves its OpenAI guarantee", SRC.nvBackstop], ["Onmanorama on Reuters: Colette Kress and the financing deals", SRC.kress], ["American rails: bonds paid for British iron", SRC.rails], ["Ward’s Auto: a century of GM’s car loans", SRC.gmac], ["Tomasz Tunguz: Lucent, Nortel and Cisco’s vendor loans", SRC.lucent], ["eWeek (2001): Vendor financing backfires", SRC.winstar], ["Cheeky Pint: Marc Andreessen on 2000 as a telecom credit bubble (Oct 2025)", SRC.andCheeky], ["Latent Space: Marc Andreessen on the fiber overbuild and today’s spenders (Apr 2026)", SRC.andLatent], ["EKN: the export credit behind Jio’s 5G with Ericsson", SRC.jioEkn], ["Finnvera: $1.5B guarantee for Nokia’s 5G deliveries to Jio", SRC.jioFinn], ["AI Magazine: OpenAI’s paying subscribers", SRC.oaSubs]],
    viz: "circular", echo: { pose: "wheel", acc: "wheel", name: "Loop Runner" }
  },
  {
    id: "robots", die: [8, 3], stance: "original",
    probeHook: "China builds the bodies. Waymo shows the factory was never the hard part.",
    layer: "M", tldr: ["A humanoid is an EV with legs. Building it is the easy part.", "Same parts list as an electric car, so China ships 97% of humanoids and makes the magnets in every joint. But a factory isn’t a market: Waymo ordered up to 82,000 cars in 2018 and runs just over 7,000 today. Optimus has the line. It hasn’t started the curve."],
    title: "A humanoid is an EV with legs. Building it is the easy part.",
    h2: "A humanoid is | an EV with legs. | Building it is | the easy part.",
    short: "An EV with legs",
    hook: "A humanoid’s parts list reads like an EV’s, so China ships nearly all of them. But Waymo ordered up to 82,000 cars in 2018 and runs just over 7,000.",
    ref: { k: "Reference design", label: "My own read of 2026 humanoid shipments (Smart Analytics Global), the IEA’s Global EV Outlook and Waymo’s ten-year ramp", href: SRC.sagH1 },
    signal: `<p class="claim">Strip off the skin | and a humanoid | is an EV parts list.</p>
      <p>Chinese makers shipped more than 97% of the world’s humanoid robots in the first half of 2026, by Smart Analytics Global’s count.</p>
      <p><b>Where Optimus fits.</b> America’s biggest bet is built on a car factory. Tesla turned its Model S and X line at Fremont into an Optimus line, started early production in October 2026, and Musk says 20,000 a week is about a year away. That’s the easy part. The slow part hasn’t started: in January 2026, Musk admitted no Optimus was doing useful work at Tesla, and sales are planned for the end of 2027. Waymo is the curve: it ordered up to 82,000 cars in 2018 and runs just over 7,000 today.</p>`,
    takes: [
      ["The parts list is an EV’s.", "A humanoid moves on roughly 30 joint motors, each with a rare-earth magnet, a gearbox and a driver, all fed by a battery pack and power electronics. That’s an electric car’s supply chain, shrunk and multiplied. China made about 16 million of the world’s 22 million electric cars in 2025 and over 80% of the battery cells, per the IEA, and it’s riding the same cost curve with robots: Unitree’s R1 starts at $5,900, under a third of the $20,000-plus expected for Optimus, and Unitree makes money doing it."],
      ["The joint is the choke point.", "Actuators, the motor-and-gear joints, are 40% to 60% of a humanoid’s bill of materials, McKinsey estimates, and China makes over 90% of the rare-earth magnets inside them. When China started licensing magnet exports in 2025, Musk told investors within weeks that Optimus production had been hit. America’s fixes are slow: MP Materials’ second Texas magnet plant isn’t due to start commissioning until 2028. And in July 2026 the FCC barred new foreign-made robots from US authorization, which keeps Chinese robots out but not Chinese parts."],
      ["The factory is the easy part.", "When Waymo opened driverless rides to the public in Phoenix in 2020, it had just over 300 vans, and its CEO said it had taken two years to run three cars driverless at the same time and another year to reach a hundred. It went deep in one city for years, then got fast: 500,000 paid rides a week by spring 2026 and 15 US cities by October. The bottleneck was never the assembly line. It was proving each car safe on each street. Humanoids need their Phoenix too: one kind of building, one job, one paying customer. A home is the hardest city there is."]
    ],
    bet: `Back the joint, not the humanoid. Every robot, humanoid or not, runs on motors, magnets and gearboxes, and today they come mostly from China. Back actuator makers and magnet supply outside it, and motor designs that need fewer heavy rare earths. Then back robots that pick a Phoenix: a narrow job with a paying customer, where the help each robot needs falls week by week. Be wary of humanoid makers valued on production targets; Figure was valued at $39 billion in 2025, more than four times Unitree’s $9 billion IPO valuation, though Unitree, which ships robots at a profit, closed its first day worth about $66 billion. A factory is a line, trust is a curve, and <a href="#physical">There’s no internet for hands</a> is what bends it.`,
    wrong: "Magnet and actuator capacity outside China ramps fast, and general-purpose humanoids work in ordinary homes by 2028 with almost no human help. Then bodies are a commodity, the one-city years get skipped, and whoever builds the most wins.",
    note: "Not investment advice. Shipment shares are Smart Analytics Global’s estimates; the actuator share is McKinsey’s; ride counts are Waymo’s; production targets are Musk’s.",
    receipts: [["TechRepublic on Smart Analytics Global: Chinese vendors shipped 97% of humanoids (H1 2026)", SRC.sagH1], ["Unitree’s IPO pricing and first-half estimates", SRC.unitreeH1], ["Engadget: Unitree’s R1 for under $6,000, Optimus at $20,000-plus", SRC.unitreeR1], ["Fortune: Unitree’s debut against Figure’s $39 billion", SRC.figure39], ["IEA Global EV Outlook 2026: manufacturing and trade", SRC.ieaEv], ["IEA: China makes over 80% of battery cells", SRC.ieaCells], ["TNW: actuators are 40–60% of a humanoid’s bill of materials", SRC.actBom], ["Humanoid Guide: 30 or more joint motors per robot, and China’s magnet licenses", SRC.motors30], ["FCC: foreign-made robots added to the Covered List (July 2026)", SRC.fccRobots], ["Zacks: MP Materials’ 10X plant to start commissioning in 2028", SRC.mp10x], ["Drive Tesla Canada: Fremont’s S/X line becomes Optimus’s, with 20,000 a week ‘about a year away’", SRC.teslaLine], ["TechCrunch: Tesla starts Optimus production (Oct 2026)", SRC.teslaQ3], ["CNN via RNZ: Optimus for sale by the end of 2027", SRC.optSale], ["Electrek: Musk says no Optimus does useful work yet (Jan 2026)", SRC.muskUseful], ["The Drive: Waymo orders up to 62,000 minivans, with up to 20,000 Jaguars on option (2018)", SRC.waymoOrder], ["Bloomberg: Waymo opens fully driverless rides in Phoenix (Oct 2020)", SRC.waymo2020], ["TechCrunch: Waymo’s ridership, 50K → 500K a week", SRC.waymo500], ["Alphabet Q3 2026: 300 million autonomous miles, 15 cities", SRC.waymoQ3], ["TechCrunch: Waymo’s fleet of about 3,000 and its remote helpers", SRC.waymoRA], ["Waymo’s 2026 year in review: over 7,000 cars, 15 cities, 925,000+ rides a week (Dec 2026)", SRC.waymo2026], ["TechCrunch: Waymo’s fleet data, about 4,000 robotaxis (Sept 2026)", SRC.waymoFleet]],
    updates: [{ on: "Sept 24, 2026", tag: "post-fleet count", why: "TechCrunch’s read of Waymo’s fleet data put it at about 4,000 robotaxis, up from the roughly 3,000 Waymo had cited since late 2025. Eight years after its order, that’s still about one car in twenty of the 82,000.", was: "Originally written with “runs about 3,000.”" }, { on: "Dec 30, 2026", tag: "post-Waymo year in review", why: "Waymo’s 2026 year in review (Dec 22) puts its fleet at over 7,000 cars in 15 cities, with more than 925,000 rides in the last week. That’s still under one car in eleven of the 82,000 it ordered.", was: "Last written with about 4,000 robotaxis, from TechCrunch’s September read of Waymo’s fleet data." }],
    viz: "robots", echo: { pose: "assemble", acc: "assemble", name: "Builder" }
  },
  {
    id: "physical", die: [6, 5], stance: "build",
    updates: [{ on: "Nov 10, 2026", tag: "post-Mercor round", why: "Mercor raised $750 million at a $20 billion valuation. Take 2 now names it: it pays experts to show AI models how their jobs are done, and pays businesses for wearable-camera video of their staff at work, which it licenses to AI and robotics companies.", was: "Originally written without Mercor." }],
    probeHook: "Robots have no internet to learn from. The first real business is filming one.",
    layer: "M", tldr: ["There’s no internet for hands. Physical AI has to film one.", "Robot models scale with physical data, and there’s none to scrape. Generalist: 270K → 500K hours, 64% → 99% success. Figure pays people to film their chores. The scoreboard: Waymo ran about one remote helper per 40 cars in early 2026; humanoids are still at one per robot."],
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
      ["The remote human is the scoreboard.", "Waymo started with a safety driver in every car. In February 2026 it kept about 70 remote assistance agents on duty for a fleet of about 3,000, roughly one helper for every 40 cars, and they advise stuck cars rather than drive them. The fleet has since passed 7,000; Waymo hasn’t said how many helpers it runs now. Humanoids start back at one person per robot. Every hour a helper spends teaching is data, and every hour the robot doesn’t need one is margin. The business works when that ratio falls the way Waymo’s did."]
    ],
    bet: `Back the data engine. Tools that capture human hands cheaply, like wearable cameras, gloves and phone apps; teleoperation and remote-assistance platforms that turn every stuck robot into a training example; and robots placed in paid but forgiving jobs, where every working hour is also a data hour. Then watch the number nobody publishes yet: minutes of human help per robot per day. When it falls, the engine is working, and <a href="#robots">A humanoid is an EV with legs</a> is why the bodies will be cheap enough to run this way.`,
    wrong: "World models and simulation get good enough that real robot data stops mattering, or human video alone turns out to be enough. Then recorded robot hours stop being scarce, and the data moat drains.",
    note: "Not investment advice. Hours and success rates are Generalist’s; Index figures are Figure’s own; Mercor’s expert count is its own; the helper ratio is worked out from TechCrunch’s figures.",
    receipts: [["Generalist: GEN-0 and scaling laws for robot data (Nov 2025)", SRC.gen0], ["Generalist: GEN-1 and half a million hours (Apr 2026)", SRC.gen1], ["The Robot Report: GEN-1 lifts success from 64% to 99%", SRC.gen1rr], ["Meta: Llama 3 pretrained on over 15T tokens", SRC.llama3], ["Figure: Introducing Index (Aug 2026)", SRC.figIndex], ["Figure: Project Go-Big, navigation from human video", SRC.goBig], ["1X: NEO and Scheduled Expert Mode", SRC.neoOrder], ["Electrek: Musk says no Optimus does useful work yet (Jan 2026)", SRC.muskUseful], ["Bloomberg: Waymo goes fully driverless in Phoenix (Oct 2020)", SRC.waymo2020], ["TechCrunch: about 70 remote assistance agents for about 3,000 cars", SRC.waymoRA], ["Mercor: host robotics data collection at your business", SRC.mercorBot], ["Ventureburn: Mercor raises $750 million at a $20 billion valuation (Nov 2026)", SRC.mercorD]],
    viz: "physical", echo: { pose: "mocap", acc: "mocap", name: "Mocap" }
  },
  {
    id: "ledger", die: [3, 6], stance: "original", probe: true,
    probeHook: "The screens fell. The lock took off. The ledger is next.",
    layer: "A", tldr: ["SaaS that survives AI is a ledger or a lock", "The screens fell further: HubSpot and monday.com about −50% by December. The locks held: Okta +143%, CrowdStrike +104%, because every agent is a new key to guard. The ledger didn’t survive the market: Salesforce −27%, sold like a screen. That gap is the bet."],
    title: "SaaS that survives AI is a ledger or a lock.",
    h2: "SaaS that survives | AI is a ledger | or a lock.",
    short: "The ledger and the lock",
    hook: "The SaaSpocalypse sorted software by one question: does an agent still need you? It needs the record it writes to and the lock that decides what it may touch. Everything else was a screen.",
    ref: { k: "Reference design", label: "My own read of 2026’s software split (SaaStr’s winners and losers), CrowdStrike’s record quarter and Palo Alto Networks’ 2026 identity survey", href: SRC.lkSaastr },
    signal: `<p class="claim">AI ate the screens. | It made the ledger | and the lock | worth more.</p>
      <p>Early in 2026, about $2 trillion came off software stocks on the fear that AI agents would do the work software seats were sold for. By September the software index had bounced about 40% from its April low, but the companies didn’t move together. CrowdStrike was up 83% for the year and Snowflake 73%; HubSpot was down 33%, monday.com 36% and Figma 35%. Twilio and monday.com had both grown 22% the quarter before, and finished 109 points apart.</p>
      <p>By late October the gap was wider. Okta, which guards logins, was up 146% for the year and CrowdStrike 120%. In August CrowdStrike reported a record $333 million of new annual recurring revenue for the quarter, up 51%, and its CEO said the market had accepted “that AI adoption needs security.” Salesforce, the system of record for sales, was up 4% through early September.</p>
      <p>By December the market had stopped telling the ledger from the screens. To the December 2 close, HubSpot and monday.com were each down about 50% for the year and Salesforce 27%, while Okta held +143% and CrowdStrike +104%. The lock got paid. The ledger didn’t, yet.</p>`,
    takes: [
      ["Everything between the ledger and the lock is a screen.", "A ledger is the record an agent has to read and write: the customer list, the books, the patient chart. A lock decides who and what may touch it. Most other SaaS was a screen for people to click, sold by the seat, and seats are the line CIOs cut first when budget moves to AI. Even security got punished when it billed by the head: Zscaler, which charges per user, fell about 31% on its May results. Its new product for agent traffic is priced by traffic and requests, and non-seat deals went from about 25% to 30% of its new contract value in a single quarter."],
      ["Every agent is a new key to guard.", "Palo Alto Networks counts 109 machine identities for every human in the average company, up from 82 a year earlier, and companies expect their AI agents to grow 85% in the next year. Each one is a login that can be stolen, and attackers get the same models: in a month, Anthropic’s Mythos Preview and about 50 partners found more than 10,000 high- or critical-severity flaws in the world’s most important software. So the lock is the rare SaaS whose market grows with agents, not employees. CrowdStrike’s ARR from customers on Falcon Flex, its draw-down plan, passed $2.29 billion, up 101%, and its identity business grew 34%."],
      ["The ledger and the lock are merging.", "This year the record-keepers bought locks and the lock-makers bought keys. ServiceNow, which runs IT and service records for big companies, bought Veza, which maps who and what can reach each system, then Armis for about $7.75 billion. Palo Alto closed its $25 billion purchase of CyberArk to secure “every identity — human, machine, and agent,” and Google closed its $32 billion purchase of Wiz. Ledgers are fencing their data too: in 2025 Salesforce changed Slack’s terms so outside AI tools like Glean can’t store or index its messages. Rippling was built that way from the start: more than 25 products run on one employee record, and its AI Governance uses that same record to set what each person and each agent may access and spend. It passed $1 billion of ARR in March, up 78%. My read: the decade’s winners own both halves, the record of what’s true and the rules for who may change it."]
    ],
    bet: `Back the ledger the market hasn’t paid for yet, and the lock it already has. Systems of record that charge agents to read and write, per call or per action rather than per seat, above all in regulated records like health, finance and government. Identity and runtime security for agents, priced by what it protects. And the tools that join the two: permissions, audit trails and the policies that decide what each agent may do. Be wary of seat-priced apps whose product is mostly a screen, and of security still billed per employee. <a href="#saas">AI eats the seat, not the software</a> covers how the ledger gets paid.`,
    wrong: "AI labs become the lock and agents keep their own records. If models that find and fix flaws on their own turn security into a feature, a fear that helped knock CrowdStrike and Okta down about 10% on November 5, and companies let agents rebuild their records in-house, neither half needs a SaaS company.",
    updates: [{ on: "Dec 30, 2026", tag: "post-December closes", why: "To the December 2 close, Salesforce was down 27% for the year, and HubSpot and monday.com about 50%. “The ledger survived” no longer held, so the TL;DR and the signal now say the market sold the ledger with the screens. The chart on slide 1 stays dated to early September.", was: "Originally said the ledger survived: Salesforce +4%, HubSpot −33%, monday.com −36%, Okta +146%, CrowdStrike +120%." }],
    note: "Not investment advice. Stock moves are year to date at the dates shown, from SaaStr, the I/O Fund and FourWeekMBA; ARR figures are CrowdStrike’s; identity counts are from Palo Alto Networks’ survey.",
    receipts: [["Kiplinger: the roughly $2 trillion SaaSpocalypse", SRC.lkKip], ["SaaStr: the winners and losers of 2026 so far (Sept 2026)", SRC.lkSaastr], ["I/O Fund: Okta +146%, CrowdStrike +120% (Oct 2026)", SRC.lkIo], ["FourWeekMBA: the 2026 SaaS scorecard, to the Dec 2 close", SRC.lkDec], ["CrowdStrike: record Q2 fiscal 2027 (Aug 2026)", SRC.lkCrwd], ["CrowdStrike Q2 call: identity ARR up 34%", SRC.lkCrwdCall], ["TIKR on Zscaler’s per-user pricing and its May drop", SRC.lkZs], ["Palo Alto Networks: 2026 Identity Security Landscape, 109 to 1", SRC.lkPanwId], ["Help Net Security: machines +77%, people +56% expected", SRC.lkHns], ["VentureBeat: CyberArk’s 2025 count, 82 to 1", SRC.lkVb82], ["Anthropic: Project Glasswing and Mythos Preview", SRC.lkGlass], ["Anthropic: Glasswing’s first update, 10,000+ flaws", SRC.lkGlassUpd], ["SecurityBrief: ServiceNow completes its $7.75 billion Armis deal, after Veza (Apr 2026)", SRC.lkArmis], ["ITPro: Palo Alto closes its $25 billion CyberArk deal", SRC.lkCyberArk], ["SecurityWeek: Google closes its $32 billion Wiz deal", SRC.lkWiz], ["Reuters: Salesforce blocks AI rivals from Slack data (2025)", SRC.lkSlack], ["MarketWatch, via Morningstar: cybersecurity’s November 5 rout", SRC.lkNov5], ["Value Add VC: Rippling passes $1B ARR, up 78% (2026)", "https://valueaddvc.com/blog/how-does-rippling-make-money-pepm-pricing-peo-margins-and-the-business-model-breakdown"], ["SaaStr: how Rippling built 25 products on one record", "https://www.saastr.com/the-end-of-point-solutions-how-rippling-built-25-products-in-9-years-by-breaking-every-rule-of-b2b-with-vp-product-anique-drumright"], ["Stock Analysis: Rippling AI Governance", "https://stockanalysis.com/private/rippling/"]],
    viz: "ledger", echo: { pose: "book", acc: "book", name: "Bookkeeper" }
  },
  {
    id: "asic", die: [2, -7], stance: "build",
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
    bet: `Back the picks and shovels of custom silicon, not the chips. The design partners that turn a buyer’s spec into silicon: Broadcom (which in December raised its fiscal 2027 AI revenue outlook to $125 billion, with four custom chips deployed or on the way at four customers), MediaTek, Marvell and Alchip. The AI tools that cut a chip’s design clock from years to months. And the compilers and runtimes that make a new chip useful the day it ships. Be wary of chip startups racing Nvidia on training, or betting one chip on one model shape. <a href="#cuda">The CUDA moat is deepest where the money isn’t</a> is why the buyers who can pay the fee already are.`,
    wrong: "Models change faster than chips. If the next leap reshapes the work, say a new architecture or reasoning that leans on memory more than math, a chip frozen for last year’s models is stranded and the GPU’s flexibility pays for itself. Or Nvidia keeps absorbing ASIC ideas, as it did with Groq, and sells the speed without the lock-in.",
    note: "Not investment advice. Energy figures are Horowitz’s 45 nm numbers; shipment forecasts are TrendForce’s and Omdia’s; per-chip SRAM bandwidth is worked out from Tom’s Hardware’s rack figures; the design-fee share on the slide is illustrative.",
    receipts: [["Mark Horowitz, “Computing’s Energy Problem” (ISSCC 2014)", SRC.axHorowitz], ["Jouppi et al., the first TPU’s 65,536-multiplier array (2017)", SRC.axTpu1], ["TrendForce: TPUs nearly 78% of Google’s AI servers in 2026", SRC.axTfGoogle], ["Tom’s Hardware: custom ASICs +44.6% vs GPUs +16.1% (May 2026)", SRC.axToms], ["Omdia: custom AI chips outship GPUs in 2028 (Aug 2026)", SRC.axOmdia], ["Amazon: $225 billion of Trainium commitments (Q1 2026)", SRC.axAmznQ1], ["Amazon: Trainium3’s tokens per megawatt (July 2026)", SRC.axAmznChips], ["Tom’s Hardware: four MTIA chips on a six-month cadence", SRC.axMtiaCadence], ["TechRepublic: Meta cancels Olympus, the 30% premium", SRC.axOlympus], ["Bizon on Vera Rubin specs (Apr 2026)", SRC.gtcBuy], ["Tom’s Hardware: Groq 3 LPX and its first benchmark (Aug 2026)", SRC.axLpx], ["TechCrunch: Nvidia licenses Groq’s tech (Dec 2025)", SRC.axGroq], ["CTV News, via Reuters: Groq’s founder and Google’s TPU", SRC.axGroqRoss], ["CSIS: about $725 million to design a 2 nm chip", SRC.axDesign], ["HotHardware: Jalapeño versus the usual two to three years", SRC.axJalTime], ["OpenAI and Broadcom: Jalapeño in nine months (June 2026)", SRC.axJalapeno], ["Broadcom Q3 FY2026 call: $58 billion AI year, six XPU customers", SRC.axAvgo], ["SDxCentral: Broadcom’s Q4 FY2026, a $125B AI outlook for fiscal 2027 and four XPUs at four customers (Dec 2026)", SRC.avgoQ4], ["FourWeekMBA on Jensen Huang: $40 billion-plus per gigawatt", SRC.axNvGw]],
    viz: "asic", echo: { pose: "stamp", acc: "stamp", name: "Stamper" }
  },
  {
    id: "tpu", die: [4, -9], stance: "push",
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
    id: "terafab", die: [-2, -9], stance: "original",
    updates: [{ on: "Dec 30, 2026", tag: "merger off", why: "Tesla and SpaceX ended their merger talks on December 7, so the note now records that my merger call was wrong. ASML’s first EUV tool for Terafab slipped from end-2026 into early 2027, and the S-1’s $55 billion first phase now sits beside the $16.8 billion Gibbons Creek figure.", was: "Originally called a Tesla–SpaceX merger close to inevitable by the end of Q1 2027." }],
    probeHook: "SpaceX just won approval for a million AI satellites. The world doesn’t make enough chips to fill them. That’s why it’s building Terafab.",
    layer: "C", tldr: ["SpaceX can launch the compute. Terafab has to make it.", "On the ground AI is short of power, so SpaceX is going to orbit: Starmind, a million FCC-approved satellites on sunlight. In orbit the limit becomes chips: a terawatt a year is ~30× the world’s 2027 output. Terafab, the fab SpaceX is building with Tesla, is the bet on that. Test chip mid-2027, volume aimed at Q3 2028."],
    title: "SpaceX can launch the compute. Terafab has to make it.",
    h2: "SpaceX can launch | the compute. Terafab | has to make it.",
    short: "SpaceX needs Terafab",
    hook: "SpaceX owns every stage, from rockets to its AI lab, except the chip. Terafab, its fab with Tesla, bets that’s where AI’s limit moves next.",
    ref: { label: "SpaceX’s Q3 2026 earnings call: a first Terafab test chip around May or June 2027, and volume production aimed at Q3 2028", href: SRC.tfQ3call },
    signal: `<p class="claim">Rockets it builds. | Chips it buys.</p>
      <p>On November 25, 2026, the FCC approved Starmind, SpaceX’s plan for up to a million AI satellites, the first license of its kind: one must be working by 2033 and all million by 2040. The first ones, due to start launching in late 2027, run on Nvidia chips. Most of the rest are meant to run on D3, a chip of SpaceX’s own from Terafab, the fab it is building with Tesla in Texas. A research fab in Austin is due to make its first test chip around May or June 2027. The main fab, at Gibbons Creek in Grimes County, has $16.8 billion of planned investment in its first phase, by the Texas governor’s count, meant to be built by 2028; SpaceX’s S-1 puts Terafab’s first phase at $55 billion and the full build at up to $119 billion. SpaceX is aiming for volume production around Q3 2028.</p>
      <p>The reason is arithmetic. By Musk’s count the world will make about 20 to 25 gigawatts of AI chips in 2026. He wants a terawatt a year, about 30 times the 2027 output, with some 80% of it for orbit. His summary: “We either build the Terafab, or we don’t have the chips.”</p>`,
    takes: [
      ["The thesis: own every stage, from sand to orbit.", "The overarching bet runs in three steps. On the ground, AI is short of power: on SpaceX’s Q3 call Musk said the limit today is “more in power and cooling” than chips. SpaceX’s answer is orbit, where Starmind runs on sunlight and Starship is meant to take launch below $100 a kilogram. But at a terawatt the limit flips back to chips, and the world doesn’t make enough. So SpaceX does what it does with any part it can’t buy fast enough: it makes it. Close that last gap and one company owns the whole loop. Terafab makes the chips, Starship launches them, Starmind runs them, Starlink’s lasers carry the answers down, and xAI sells them."],
      ["The bulls have seven reasons. Most aren’t about space.", "Pay: SpaceX says new compute pays back in under a year, so every gigawatt it can’t bring online is revenue it doesn’t book. Speed: with masks, wafers and packaging under one roof, Musk says a chip cycle that takes a year could take a month. A niche: a chip for orbit has to run hot, to save radiator mass, and no big foundry builds that at volume. Memory: Terafab reportedly told toolmakers it wants 700,000 memory wafers a month from 2032, into a DRAM shortage that could run past 2028. Supply: even with every announced US fab built, Musk puts US capacity at optimistically 10% of Asia’s. Scale: nobody can sell a terawatt. And orbit: below $100 a kilogram, ARK argues, compute in space gets cheaper than on the ground."],
      ["The skeptics’ math is real too.", "Bernstein says a terawatt of chips a year would take 142 to 358 fabs and about $5 trillion; Morgan Stanley called even one fab a Herculean task. ASML, the only maker of EUV machines, shipped 48 in all of 2025, and demand for them runs ahead of supply through 2028; Terafab’s first one, due by the end of 2026, has slipped into early 2027 because the test line isn’t ready. SpaceX’s S-1 calls Terafab a “general framework”, with no financial terms or binding commitments yet. And the space half is unproven: the GAO says cooling at data-center scale hasn’t been shown in orbit, and Sam Altman calls orbital data centers ridiculous for now."]
    ],
    bet: `Power is AI’s limit on the ground, orbit is SpaceX’s way around it, and up there the limit is chips. Terafab doesn’t need a terawatt to pay off. A few hundred thousand wafers a month of its own designs, on its own schedule, would make SpaceX the only AI company that controls its chips, its launches and its power. Watch the proof in order: a working test chip from Austin in mid-2027, EUV tools on the floor at Gibbons Creek, then a funding deal between SpaceX and Tesla. Long before Terafab pays SpaceX, its money flows to whoever equips the fab: toolmakers, cleanroom builders and Texas power.`,
    wrong: "Austin has no working test chip by the end of 2027, or Gibbons Creek misses volume production through 2028, and SpaceX keeps buying all of its AI chips from Nvidia and the big foundries.",
    note: "I called a Tesla–SpaceX merger close to inevitable by the end of Q1 2027. On December 7, 2026, both companies told the SEC the talks had ended without agreement on price and other terms, and SpaceX dissolved its special committee. That call was wrong. Terafab, a plant both companies need and neither has agreed to fund alone, now needs a funding deal between two separate companies, which makes that deal the step to watch. Not investment advice. Figures are from SpaceX’s S-1 and earnings calls, Musk’s public remarks, the FCC, and the analysts named.",
    receipts: [["SiliconANGLE: the FCC clears up to 1 million Starmind satellites (Nov 2026)", SRC.tfFcc], ["ABC News: SpaceX and Tesla end merger talks, per SEC filings (Dec 7, 2026)", SRC.tfMergeOff], ["Electrek: Terafab’s first EUV tool slips to early 2027; the S-1’s $55B first phase (Dec 2026)", SRC.tfElectrek], ["SpaceX Q3 2026 earnings call transcript", SRC.tfQ3call], ["Reuters, via The Standard: Terafab targets volume production in Q3 2028 (Oct 2026)", SRC.tfQ3], ["Constellation Research: SpaceX’s Q3 and its payback of under a year", SRC.tfPayback], ["Musk and Ron Baron at the Baron Investment Conference (Nov 2026)", SRC.tfBaron], ["TechCrunch: Musk unveils Terafab (Mar 2026)", SRC.tfAnnounce], ["Fortune: “we either build the Terafab” (Mar 2026)", SRC.tfFortune], ["Fox Business, via AOL: a space chip that runs hotter (Mar 2026)", SRC.tfD3], ["HotHardware: D3, and 80% of output for orbit (Mar 2026)", SRC.tfSplit], ["MarketWatch, via Morningstar: the first Starmind satellites, on Nvidia (Aug 2026)", SRC.tfNvidia], ["Texas governor’s office: SpaceX in Grimes County", SRC.tfGrimes], ["Manufacturing Dive: the $16.8B first phase (Aug 2026)", SRC.tfMfg], ["Wikipedia: Terafab", SRC.tfWiki], ["Nikkei via TrendForce: 1M wafers a month by 2032, ~700K of it memory (Nov 2026)", SRC.tfNikkei], ["PC Gamer: the DRAM shortage could run past 2028", SRC.tfMem], ["Jon Peddie Research on Terafab", SRC.tfPeddie], ["Crypto Briefing on ARK Invest’s case for Starship and orbital compute", SRC.tfArk], ["Forbes: Intel joins Terafab (Apr 2026)", SRC.tfIntel], ["Electrek: what SpaceX’s S-1 says about Terafab (May 2026)", SRC.tfS1], ["Tom’s Hardware on Bernstein’s estimate (Mar 2026)", SRC.tfBernstein], ["Yahoo Finance: Morgan Stanley on a Herculean task", SRC.tfMs], ["Tom’s Hardware: ASML’s roadmap and 2025 EUV shipments", SRC.tfAsml], ["TrendForce: the Q3 2028 target, and EUV supply (Oct 2026)", SRC.tfEuv], ["GAO: orbital data centers (Apr 2026)", SRC.tfGao], ["Tom’s Hardware: Sam Altman on space data centers", SRC.tfAltman], ["TechCrunch: SpaceX and Tesla boards form special committees (Oct 2026)", SRC.tfMerger]],
    viz: "terafab", echo: { pose: "launch", acc: "launch", name: "Fab Tech" }
  },
  {
    id: "droids", die: [-1, 6], stance: "original",
    updates: [{ on: "Dec 30, 2026", tag: "post-Cognition round", why: "On December 3, Cognition raised more than $3 billion at $78 billion, with its run rate past $1.4 billion. The September numbers stay as the story of that week; the TL;DR and the bet now use the new ones.", was: "Originally written at Cognition’s $48 billion September round, with a run rate just past $1 billion." }],
    layer: "A", tldr: ["Cognition sells an engineer. Factory sells the factory. Back the factory.", "Same $20 and $200 plans. Cognition: $78B, a $1.4B+ run rate, its own models and a reported $800M burn in 2026. Factory: $5B, and a router that sends each task to the cheapest model that can do it."],
    title: "Cognition sells an engineer. Factory sells the factory.",
    h2: "Cognition sells | an engineer. | Factory sells the factory.",
    short: "The factory, not the engineer",
    hook: "Both sell AI that writes code. Cognition builds a better engineer; Factory builds the line every engineer works on. I’d rather own the line.",
    ref: { k: "Reference design", label: "My own read of Cognition’s and Factory’s September 2026 rounds, Factory 2.0 and Cognition’s “agent lab” pitch", href: SRC.fyCogE },
    signal: `<p class="claim">One week in September: | $48B for the engineer. | $5B for the factory.</p>
      <p>On September 8, 2026, Cognition raised more than $2 billion at a $48 billion valuation, led by Andreessen Horowitz and Accel, with run-rate revenue near $900 million. On September 25 it said it had passed $1 billion. On September 15, Factory raised $200 million at $5 billion, more than triple its April price. Both sell autonomous coding agents to big companies, at almost the same prices. Underneath, they’re building different businesses.</p>`,
    takes: [
      ["Devin is a worker. Factory is a line.", "You hand Devin a ticket and it works alone in its own cloud sandbox: it plans, codes, tests and opens a pull request. Cognition wraps it in Devin Desktop, built on the Windsurf editor it bought in 2025, and runs it partly on its own models. Factory’s Droids work wherever the work already is: the terminal, the IDE, Slack and CI. Factory 2.0 ties them into one governed system that turns requirements and bug reports into shipped code, on whichever models the customer picks, in the cloud, on-premises or fully air-gapped."],
      ["Cognition pays to be a lab. Factory rents the labs.", "Cognition post-trains its own models on open weights (SWE-1.7, in July 2026, sits on Moonshot’s Kimi) and reportedly planned to burn about $800 million in 2026, mostly leasing Nvidia servers, on enterprise gross margins near 50%. Factory doesn’t ship a model. Its Router sends each task to the cheapest model that can do it, which Factory says cuts token spend by more than 60%. It sells through others, too: integrators like Wipro, and Anthropic’s Claude Marketplace, where enterprises spend Claude budget they’ve already committed. Two coding apps show what that choice is worth. Cursor’s own Composer model helped make it gross-margin profitable before SpaceX bought it for $60 billion in June; Lovable still rents its models, and its gross margin was 36% in May 2025."],
      ["The labs are coming for the worker.", "Anthropic and OpenAI now ship coding agents of their own, and the top three spots on Terminal-Bench 2.1 belong to Codex CLI and Claude Code. Factory’s Droid was #1 on the first Terminal-Bench in September 2025. That lead is gone, and Factory doesn’t need it. A worker has to beat Claude Code and Codex head-on, every quarter. A factory puts the quarter’s best model to work beside the rest. Big companies won’t want one lab’s agent; they’ll want one place to run all of them."]
    ],
    bet: `Back the factory, not the engineer. At $78 billion, Cognition has to out-build Anthropic and OpenAI on agents and models, and Cursor on editors, while it burns. At $5 billion, Factory only has to be where a company’s software gets made, whichever model wins the quarter. A new frontier model plugs straight into Factory’s line; for Cognition, it’s one more model its own has to keep up with. It’s the coding version of <a href="#tokens">Sell tokens to win</a>: own the spread between the model and the work, not the model.`,
    wrong: "By the end of 2027, Factory’s revenue is still under a tenth of Cognition’s, or most big companies have standardized on one lab’s own agent, like Claude Code or Codex, instead of a neutral layer.",
    note: "Not investment advice. Valuations and run rates are as reported by the companies and the press named in the receipts.",
    receipts: [["SiliconANGLE, Cognition raises $2B at $48B (Sept 2026)", SRC.fyCogE], ["Value Add VC on TechCrunch’s report: Cognition raises $3B+ at $78B, run rate past $1.4B (Dec 2026)", SRC.fyCog78], ["Unite.AI, Cognition passes a $1B run rate (Sept 2026)", SRC.fyCog1b], ["Reuters via The Star, Factory triples its valuation to $5B (Sept 2026)", SRC.fyFac5], ["Factory’s $5B announcement: Router, air-gapped deployments (Sept 2026)", SRC.fyFacPr], ["Factory, From coding agents to software factories", SRC.fyF2], ["Cognition, the agent-lab pitch (May 2026)", SRC.fyCogD], ["Sacra on Cognition: Devin Desktop, SWE models, pricing (2026)", SRC.fySacra], ["Crypto Briefing on Cognition’s run rate and cash burn (2026)", SRC.fyBurn], ["Orb Pricing Atlas, Factory’s plans (Nov 2026)", SRC.fyPrice], ["Factory Partner Network, $100M (Aug 2026)", SRC.fyFpn], ["Factory on Anthropic’s Claude Marketplace (Sept 2026)", SRC.fyMkt], ["Factory, Droid #1 on Terminal-Bench (Sept 2025)", SRC.fyTb1], ["Snorkel, Terminal-Bench 2.1 leaderboard", SRC.fyTb21], ["Sacra on Cursor: acquired by SpaceX; gross-margin profitable on Composer", "https://sacra.com/c/cursor"], ["Sacra on Lovable: 36% gross margin (May 2025)", "https://www.sacra.com/c/lovable"]],
    viz: "droids", echo: { pose: "slotin", acc: "slotin", name: "Router" }
  },
  {
    id: "searchbox", die: [1, 8], stance: "build",
    probeHook: "The labs need you to switch apps. Google only needs you to keep typing.",
    layer: "A", tldr: ["The labs are teaching chatbots to search. Google can teach search to act.", "OpenAI and Anthropic have to pull people into a new app. Google can flip a default in a box that sees 5 trillion searches a year, already signed in. Convert those searchers into agent users and Google wins twice: a top-two model provider by usage, and one of the biggest AI compute landlords, because the same TPUs serve its agent and its tenants."],
    title: "The labs are teaching chatbots to search. Google can teach search to act.",
    h2: "The labs are teaching | chatbots to search. | Google can teach | search to act.",
    short: "Teach search to act",
    hook: "The labs turn chatbot users into searchers. Google can turn billions of searchers into agent users, and that one conversion makes it a top-two model maker and a top compute landlord at once.",
    ref: { k: "Reference design", label: "Ejaaz Ahamadeen, In the Loop AI (Yahoo Finance), “I Was Wrong About Google” (Dec 2026): Google is back at number two, and a Search that acts for you would make it the number one agent company", href: SRC.gqEp },
    signal: `<p class="claim">5 trillion searches a year. | Each one could | become an errand.</p>
      <p>In August, Google looked stuck: Demis Hassabis gave up running Google DeepMind, chief scientist Jeff Dean left, and Sergey Brin took a firmer hand on Gemini. In October, Search revenue grew 12% while queries grew at their fastest pace in five years, partly because AI Mode’s answers earn less than ads beside links. Then four Gemini 4 models, named for elements, reached general release in five weeks: Argon, Carbon, Hydrogen and Neon. On OpenRouter, Google’s share of spend across the four closed-model labs rose from 19% in the week of November 9 to 34% two weeks later, while OpenAI’s fell from 36% to 22%, and on November 29 Google’s models outsold Anthropic’s for the first time in 2026. One marketplace, but Ejaaz Ahamadeen, who had doubted Google could catch up, now ranks it second only to Anthropic, for its models, chips and reach, and science bets like Isomorphic Labs and Genie 4’s worlds for training robots.</p>
      <p>Then came the product. On December 1, Business Insider reported an internal roadmap from Search chief Liz Reid that turns Search into a personal agent from 2027, one that learns your interests, subscriptions and apps and acts on them; Reid told staff Google wants Search to go “from primarily finding to also doing.” On December 14, Google launched a free Gemini agent in four countries: one running conversation that reads your Gmail and Calendar once you link them, with no separate sign-in, sends a morning briefing and, in the US, checks out with Google Pay once you approve.</p>`,
    takes: [
      ["The labs turn chatbot users into searchers. Google can run the funnel backwards.", "ChatGPT and Claude added search to win the questions people used to type into Google, so every user has to be talked into a new app and a new habit; ChatGPT took until June 2026 to reach a billion monthly users. Google’s funnel runs the other way. Its box sees more than 5 trillion searches a year, AI Mode has answered with Gemini 4 Hydrogen since November 12, and most of the people it would convert already have the app, the sign-in, and their mail, calendar and cards with Google. Ejaaz Ahamadeen argues a Search that acts would make Google the biggest agent company almost overnight. Meta’s Muse shows the playbook: launched inside apps people already use, it passed 10 million users in about six weeks. And every searcher converted is also a model user: the funnel is how Google climbs to the top two model providers by usage without winning a single new customer. The labs feel the gap: OpenAI cut its latest raise from about $30 billion to $20 billion."],
      ["Search forgets you. An agent can’t. That’s the moat.", "Search was always easy to leave: one tap to another engine, which is why Google paid $26.3 billion in 2021 to be the default. An agent works the other way. Google’s own roadmap admits the most personal agent has to know you intimately, and every errand teaches it more: the seat you book, the dinner budget, the standing meeting, the card it may spend. Leaving means teaching a stranger your life again. It’s why people stay in Gmail and Photos, applied to everything they ask for, and Ejaaz expects ordinary users to find it addictive. The open question is money: AI Mode’s answers earn less than ads beside links, and Ejaaz notes no lab has cracked AI advertising yet. He bets the company with the most to lose is best placed to, and Google is already scaling ads inside AI Mode."],
      ["An agent eats compute. Google becomes the landlord and its own best tenant.", "A search is one quick answer. An agent’s errand runs for minutes, calling the model again and again in isolated virtual machines on Google’s cloud. Put that in front of Search’s users and the agent becomes Google’s biggest compute customer, which justifies an ever-bigger TPU fleet. Ejaaz credits Sergey Brin with seeing it: Google had been renting too much compute to rivals, so Brin kept more for Gemini and had the training stack rebuilt. The landlord business is booming anyway: Google Cloud revenue doubled to $30.7 billion in the third quarter, its backlog reached $561 billion, Anthropic and Meta rent its TPUs, Oracle now offers them on its own cloud, and a Blackstone joint venture, Crux AI, sells them as a service. Morgan Stanley estimates $84 billion of TPU sales outside Google’s cloud rentals in 2027. It still can’t build fast enough: it pays SpaceX about $920 million a month for some 110,000 Nvidia GPUs, plans $195–205 billion of capex in 2026 and more in 2027, and its model APIs went from 7 billion to nearly 32 billion tokens a minute in a year. A free agent for a billion people only works at the lowest cost per token: SemiAnalysis puts an Ironwood TPU’s cost to Google about 44% below a comparable Nvidia server, and Ejaaz puts its price at a little over half."]
    ],
    bet: `Converting searchers into agent users makes Google a top-two model provider by usage and one of the top AI compute providers, the only company positioned to win both races at once. The agent brings volume no lab can buy; that volume pays for the biggest TPU fleet; and the cheapest tokens on that fleet win both Google’s own users and the labs that rent it. Within a year of the agent shipping inside Search, it’s the most-used personal agent in the world and Google’s stickiest product since Gmail. Back what the conversion consumes: TPU serving capacity and the chips and memory behind it (<a href="#tpu">A TPU isn’t a faster GPU</a>), and the merchants, apps and payment rails that give an agent something to do (<a href="#agent">An agent is a brain with a body</a>). Be wary of consumer agents that have to win users from a blank text box, against a free one that’s already signed in.`,
    wrong: "By the end of 2027, Google is still third or lower in model usage behind OpenAI and Anthropic, or its cloud growth comes from reselling Nvidia rather than its own TPUs. Or the agent is inside Search and a rival’s still has more weekly users, most likely Meta’s Muse, riding apps 3.6 billion people use every day. Or the ads don’t follow and Google holds the agent back to protect Search, the cannibalization Ejaaz Ahamadeen flags. Or the compute runs short, and Google is still renting rivals’ GPUs in 2028 and rationing its free agent.",
    note: "Not investment advice. OpenRouter shares are approximate, read from its chart; Ejaaz Ahamadeen’s TPU and Nvidia costs are his estimates; the 2027 roadmap is Business Insider’s reporting. OpenRouter covers one marketplace, not the whole market. The slides’ spill rates, orbits and sand levels are illustrative.",
    receipts: [["Ejaaz Ahamadeen, In the Loop AI, “I Was Wrong About Google” (podcast, Dec 2, 2026)", SRC.gqEp], ["The episode’s transcript (iHeart)", SRC.gqEpT], ["Axios: Hassabis steps aside, Jeff Dean leaves (Aug 2026)", SRC.gqShake], ["OODA Loop: the shake-up cements Sergey Brin’s influence (Aug 2026)", SRC.gqBrin], ["Verdict: Alphabet’s Q3 2026, Search +12%, Cloud +103%", SRC.gqQ3], ["Neoteo: AI Mode’s lower monetization, $51.4B of capex, negative free cash flow (Q3 2026)", SRC.gqFcf], ["Google: Q3 2026 CEO remarks, a billion Gemini app users", SRC.gqQ3ceo], ["PPC Land: 7 billion to nearly 32 billion tokens a minute in a year", SRC.gqTok], ["TechCrunch: Google scales ads in AI Overviews and AI Mode (Oct 2026)", SRC.gqAds], ["Labellerr: the Gemini 4 timeline, Argon to Neon", SRC.gqLineup], ["9to5Google: Gemini 4 Neon (Nov 2026)", SRC.gqNeon], ["Wikipedia: Hydrogen becomes AI Mode’s default (Nov 12, 2026)", SRC.gqAiMode], ["OpenRouter, State of AI 2026: Google 19% → 34% of frontier-lab spend in two weeks", SRC.gqSoai], ["FourWeekMBA: Google Cloud $30.7B, +103%; backlog $561B; TPU ramp in 2027 (Q3 2026)", SRC.gqCloud], ["FourWeekMBA: Google’s TPUs head to Oracle and a $5B Blackstone venture (Oct 2026)", SRC.gqCrux], ["IEEE ComSoc Technology Blog: Morgan Stanley’s $84 billion TPU estimate for 2027 (Sept 2026)", SRC.gqMs], ["TechStartups: Google passes Anthropic in OpenRouter spend (Nov 30, 2026)", SRC.gqOr], ["The New Stack: for just one day", SRC.gqOrDay], ["Benzinga, on Business Insider: Search as a personal agent from 2027 (Dec 2026)", SRC.gqRoadmap], ["The Keyword: why the agent has to know you (Dec 2026)", SRC.gqKnow], ["Google: meet the new Gemini agent (Dec 14, 2026)", SRC.gqAgent], ["9to5Google: no separate sign-in, Google Pay checkout (Dec 2026)", SRC.gqAgent9], ["Google: Personal Intelligence connects Gmail and Photos (Jan 2026)", SRC.gqPi], ["Search Engine Land: more than 5 trillion searches a year (2025)", SRC.gq5t], ["CNBC: $26.3 billion to be the default (2021)", SRC.gqTac], ["TechCrunch: ChatGPT’s billion monthly users (July 2026)", SRC.gqGpt1b], ["TechCrunch: Meta’s Muse passes 10 million users (Oct 2026)", SRC.gqMuse], ["Mobile World Live: Meta’s apps reach 3.6 billion people a day (Q3 2026)", SRC.gqMeta36], ["TechCrunch: Google pays SpaceX $920M a month for compute (June 2026)", SRC.gqSpx], ["Bloomberg Law: $195–205 billion of capex in 2026", SRC.gqCapex], ["The Next Web: capex to rise significantly again in 2027", SRC.gqCapex27], ["The Decoder: TPUs about 44% cheaper to own, per SemiAnalysis", SRC.tpDecoder], ["Anthropic: up to one million TPUs (Oct 2025)", SRC.tpAnth1m], ["SiliconANGLE: Meta to rent Google’s TPUs (Feb 2026)", SRC.tpMeta], ["Tech Insider, on the FT: OpenAI cuts its raise to $20 billion (Oct 2026)", SRC.gqOai], ["MobiHealthNews: Isomorphic Labs raises $5 billion (Nov 2026)", SRC.rxIsoC], ["Google DeepMind: Genie 4 (Oct 2026)", SRC.gqGenie]],
    viz: "searchbox", echo: { pose: "lucky", acc: "lucky", name: "Feeling Lucky" }
  }
,
  {
    id: "barbell", die: [-8, 3], stance: "build",
    layer: "F", tldr: ["Venture became two businesses.", "Funds over $1B raised ~72% of 2026’s venture capital; rounds of $100M+ took 87.5% of US venture dollars. One end is AI infrastructure finance; the other is seed craft. The middle is a trap."],
    title: "Venture became two businesses.",
    h2: "Venture became | two businesses.",
    short: "Venture split in two",
    hook: "Andreessen called it in 2025: in venture you’re Gucci or Walmart, and the middle is dead. In 2026 the numbers caught up.",
    ref: { label: "Marc Andreessen on Uncapped with Jack Altman, episode 12 (June 2025): the venture barbell, and the death of the middle", href: "https://podbay.fm/p/uncapped-with-jack-altman/e/1749632400" },
    signal: `<p class="claim">Gucci or Walmart. | The middle is dead.</p>
      <p>Andreessen’s barbell: firms win by scale or by specialization, and the mid-sized firm in between struggles. In 2026 the money split exactly that way. Funds over $1 billion took almost 72% of all venture capital raised in the first half, PitchBook found; first-time managers got under 10%. In the first quarter, five firms raised 73.1% of all new commitments.</p>
      <p>On the spending side, rounds of $100 million or more took 87.5% of US venture dollars in the first half. Four rounds, OpenAI’s $122 billion, Anthropic’s $30 billion, xAI’s $20 billion and Waymo’s $16 billion, were nearly 65% of all the venture money invested worldwide in the first quarter.</p>`,
    takes: [
      ["One end is infrastructure finance.", "A $30 billion round buys chips, power and data centers. It’s priced against public comps and repaid in years, not a power-law moonshot. SVB’s investors say even the most celebrated rounds “don’t feel like venture.” The firms that play here look more like asset managers: big funds, platform teams and access to the five or six companies that move the whole market."],
      ["The other end is still a craft.", "At seed, 75% of tech dollars already go to AI, but the price hasn’t been set by a megaround yet. A small fund that picks well before the big money arrives can return the fund on one company, the old power-law math. Its edge is judgment and access to founders early, not balance sheet."],
      ["The middle is a trap.", "A $500 million fund is too big to live on seed checks and too small to lead a $10 billion round. Limited partners know it: experienced managers took 90.9% of capital raised in the first quarter of 2026, a record. In December, a16z’s David George argued the barbell isn’t an accident of too much capital; it’s what founders choose, the giant platform or the trusted specialist."]
    ],
    bet: `Pick an end. For investors, the alpha is at the seed end, where valuations haven’t yet priced the megaround that may follow. For anyone building a career in venture, the platforms teach how AI-scale capital actually moves, and the specialist funds teach judgment; the generalist middle teaches neither. And watch exits: until IPOs return money to limited partners, the middle keeps shrinking. The flip side of the same concentration is in <a href="#builders">Back the builders</a>.`,
    wrong: "Funds between $300 million and $1 billion raise more in 2027 than in 2025, and their returns beat both ends of the barbell.",
    note: "Not investment advice. Figures are PitchBook’s, NVCA’s, Crunchbase’s and CB Insights’, as reported.",
    receipts: [["Uncapped #12: Marc Andreessen from a16z (June 2025)", "https://podbay.fm/p/uncapped-with-jack-altman/e/1749632400"], ["Podwise summary: the barbell, scale vs. specialization", "https://podwise.ai/episodes/5393724"], ["Fortune: funds over $1B took ~72% of 2026 fundraising", "https://fortune.com/2026/06/24/the-spacex-ipo-marks-a-lopsided-win-for-venture/"], ["GamesBeat on PitchBook-NVCA: five firms took 73.1% (Q1 2026)", "https://gamesbeat.com/q1-2026-hit-big-vc-records-but-top-5-ai-deals-were-most-of-the-funding-pitchbook-nvca/"], ["TNW: megadeals took 87.5% of US venture dollars (H1 2026)", "https://thenextweb.com/news/pitchbook-q2-2026-megadeals-87-percent-us-venture-vintage-discount"], ["Crunchbase: four rounds, ~65% of global venture (Q1 2026)", "https://news.crunchbase.com/venture/capital-concentrated-ai-global-q1-2026/"], ["Mayfield: the AI power law, 90.9% to experienced managers", "https://www.mayfield.com/the-ai-power-law/"], ["SVB: State of the Markets, the barbell effect", "https://www.svb.com/business-growth/access-to-capital/investor-reflections-on-svb-state-of-the-markets/?site=pb"], ["a16z, David George: The Venture Barbell is a Founder Preference (Dec 2026)", "https://a16z.com/the-venture-barbell-is-a-founder-preference/"]],
    viz: "barbell", echo: { pose: "pickend", acc: "pickend", name: "Gucci or Walmart" }
  },
  {
    id: "fasttok", die: [0, -9], stance: "original", probe: true,
    probeHook: "A dozen hosts sell the same open model. Only a few can sell it fast.",
    layer: "C", tldr: ["Routers book the seat. Fast tokens fly first class.","OpenRouter owns no GPUs: it books each call onto a host and keeps a fee. Fireworks, Baseten and Parasail fly the calls on their own fleets. The same model now sells in fare classes, from :floor to Ultra-fast, and fast tokens need chips most hosts lack, so they keep a premium. Agents make booking each call the product, which is why Stripe paid a reported $7.5 billion for OpenRouter."],
    title: "Routers book the seat. Fast tokens fly first class.",
    h2: "Routers book | the seat. Fast | tokens fly | first class.",
    short: "Routers & fast tokens",
    hook: "OpenRouter, Fireworks, Baseten and Parasail can all serve the same open model. What separates them is how each books and prices a call, and speed has become a product of its own.",
    ref: { label: "Stripe agrees to buy OpenRouter (Aug 2026), reported at $7.5 billion: Patrick Collison’s bet that tokens are becoming the currency AI companies budget in", href: "https://stripe.com/newsroom/news/stripe-agrees-to-acquire-openrouter" },
    signal: `<p class="claim">Same model. | Four ways to buy it. | Speed is its own price.</p>
      <p>In August, Stripe agreed to buy OpenRouter for a reported $7.5 billion, about three months after it raised at $1.3 billion. OpenRouter owns no GPUs. It is one API in front of more than 400 models and the many hosts that serve them, and it keeps a fee on the spend that flows through. In the last full week of November, 250 trillion tokens went through it, and agents’ API keys sent 79% of them, up from 19% a year earlier. The hosts are booming too. Fireworks passed $1 billion of annualized revenue in July at 40 trillion tokens a day and is reportedly raising at close to $32 billion; Baseten raised $3 billion at $30 billion on December 3 after tripling its run rate since June; Parasail pools GPUs from 40 data centers in 15 countries and sells their output by the token.</p>
      <p>Each now sells speed as its own line. Add “:nitro” to a model on OpenRouter and it books the highest-throughput host, priority tiers included; add “:floor” and it books the cheapest, flex tiers included. Fireworks sells one model in speed grades, from Flex at half price through Standard, Priority and Fast, above 100 tokens a second, to Ultra-fast, at three to six times Standard’s speed and roughly 2.5 to 4 times its price. The labs do the same: OpenAI and Anthropic charge about twice standard for fast mode and half for batch, and in August OpenAI previewed Ultrafast on Cerebras chips, 750 tokens a second, 14 times standard. In July, Parasail added d-Matrix accelerators beside its Nvidia GPUs to write answers up to 10 times faster; d-Matrix’s CEO says fast tokens already sell for as much as 10 times standard ones.</p>`,
    takes: [
      ["One API, two businesses: the booking site and the airlines.","OpenRouter is the booking site. It holds the customer’s credits, picks a host for every call by price, throughput, latency and uptime, retries a failed call somewhere else, and keeps a fee for the trouble. It never buys a GPU, so its revenue scales with traffic: Sacra estimates about $50 million a year at the end of 2025 and $160 million by August. Fireworks, Baseten and Parasail are the airlines, and each sells a seat its own way. Fireworks sells serverless tokens by the million and GPUs by the second. Baseten mostly rents dedicated deployments by the GPU-minute, an H100 for about $6.50 an hour, to customers like Cognition and Canva, and its existing customers more than quadrupled their spend over the past year. Parasail rents capacity it doesn’t own and resells it per token, with no contracts. Together sells tokens and rents out whole GPU servers; Modal rents GPUs to developers who bring their own code; fal does both for image and video models. The router’s margin is a fee on someone else’s GPUs; the airline’s is whatever is left after the GPU bill, and Fireworks has told investors it targets 60% gross margins."],
      ["A fast token isn’t a quicker standard token. It’s a different product.","A standard token is a commodity: a dozen hosts serve the same open model, and “:floor” moves the call to whichever is cheapest this minute. A fast token can’t be swapped that easily, because it needs hardware most hosts don’t have. A GPU earns its keep by batching many users at once, cheap per token but slow per user. SRAM chips keep the whole model next to the math, so one stream flies: Cerebras ran Kimi K2.6, a trillion-parameter model, at 981 tokens a second in Artificial Analysis’s tests, 6.7 times the next-fastest GPU cloud. So the fast lane gets built as a split, because serving a model is two jobs. Prefill sets up the context: one pass over the whole input that builds the KV cache. Decode generates the output, token by token, and that’s what reaches the user. At Parasail, GPUs prefill and d-Matrix chips decode, and Nvidia paid about $20 billion for Groq’s technology to do the same in one rack. Scarce supply, a speed guarantee and a buyer who’s waiting: that’s why the fast cabin holds a price the standard one can’t."],
      ["Agents turn the router into the purchasing department.","A person picks a model once. An agent makes dozens of calls in a row, each with its own deadline: the step a user is watching has to land in half a second, while the overnight eval can wait until morning. Fifty steps at two seconds each is almost two minutes; at half a second it’s 25 seconds, the difference between a tool you wait for and one you work with. So booking each call becomes the product: the watched step goes “:nitro”, the background step goes “:floor”. Agents already send 79% of OpenRouter’s tokens, and inference went from about a third of AI compute in 2023 to an estimated two-thirds in 2026. Whoever books those calls sees demand for every class first and decides which host gets it. That’s what Stripe bought: Patrick Collison’s pitch is that tokens are becoming the main currency of companies built on AI. And Stripe isn’t a lab, which matters: when Meta bought 49% of Scale AI in 2025, OpenAI and Google pulled back, because no lab wants its work passing through a rival’s hands."]
    ],
    bet: `Inference is splitting into fare classes, and the money sits at the two ends: the router that books every call, and the fast cabin. Back routers that sell by deadline as well as by model, OpenRouter inside Stripe first among them; clouds that run mixed fleets and sell speed as its own line, like Parasail’s GPU-and-d-Matrix split and Fireworks’ Ultra-fast tier; and the SRAM chips that keep fast tokens scarce: Cerebras, d-Matrix and Groq’s design inside Nvidia. Be wary of a cloud that only sells standard tokens: on a router it’s one price on a leaderboard, one “:floor” away from losing the call. Watch for Fireworks or Baseten to break out fast-tier revenue, and for what happens to OpenRouter’s fee inside Stripe. It’s the speed axis of <a href="#tokens">Sell tokens to win</a>.`,
    wrong: "By 2028 the routers are squeezed from both sides: the labs keep their best models direct-only, and the clouds run their own gateways (Baseten already sells one to model labs), so the routing fee falls toward zero. Or GPUs close the speed gap, fast tiers stay a rounding error and the premium shrinks to nothing. Then speed was a feature, not a product, and routing a free button on every cloud.",
    note: "Not investment advice. OpenRouter’s revenue and fee are Sacra’s estimates; the request-flow and four-factor frameworks follow the “Inference Providers in 2026” video; the Stripe price and Fireworks’ new round are as reported; chip figures are Cerebras’s and d-Matrix’s, the 981-token test is Artificial Analysis’s, and prices are the companies’ published rates.",
    receipts: [["Stripe: Stripe agrees to acquire OpenRouter (Aug 2026)","https://stripe.com/newsroom/news/stripe-agrees-to-acquire-openrouter"],["Dealroom: the deal at $7.5 billion, months after a $113M raise","https://dealroom.co/news/145922-stripe-agrees-to-acquire-openrouter/"],["TechCrunch: OpenRouter more than doubles its valuation to $1.3B (May 2026)","https://techcrunch.com/2026/05/26/openrouter-more-than-doubles-valuation-to-1-3b-in-a-year"],["Sacra: OpenRouter’s revenue and its fee of about 5%","https://sacra.com/c/openrouter/"],["OpenRouter docs: provider routing, “:nitro” and “:floor”","https://openrouter.ai/docs/features/provider-routing"],["OpenRouter: State of AI 2026, 250 trillion tokens a week, 79% from agents","https://openrouter.ai/state-of-ai/2026"],["YouTube: Inference Providers in 2026: fal vs Baseten vs Together vs Fireworks vs Modal","https://www.youtube.com/watch?v=VjQA3WrLZ8A"],["Fireworks: Series D and $1B ARR (July 2026)","https://fireworks.ai/blog/fireworks-series-d-funding"],["Fireworks: pricing, from Flex to Ultra-fast","https://fireworks.ai/pricing"],["Sacra: Fireworks targets 60% gross margins","https://sacra.com/c/fireworks-ai/"],["FourWeekMBA, on The Information: Fireworks nears a $32B valuation (Dec 2026)","https://fourweekmba.com/ai-fireworks-ai-nears-32b-valuation-1-8x-its-july-mark/"],["Unite.AI: Baseten raises $3B at $30B; net dollar retention above 400% (Dec 2026)","https://unite.ai/baseten-raises-3b-series-g-at-30b-valuation-to-build-durable-ai"],["Baseten: pricing, dedicated GPUs by the minute","https://www.baseten.co/pricing/"],["StockAnalysis: Baseten’s Frontier Gateway for model labs (June 2026)","https://stockanalysis.com/private/baseten/"],["SiliconANGLE: Parasail raises $32M for its pay-per-token inference cloud (Apr 2026)","https://siliconangle.com/2026/04/15/parasail-raises-32m-pay-per-token-inference-cloud/"],["Let’s Data Science: Parasail’s 40 data centers in 15 countries","https://letsdatascience.com/news/parasail-raises-32m-to-build-ai-supercloud-890f0582"],["Sacra: Together AI earns from per-token APIs and GPU server rentals","https://sacra.com/c/together-ai/"],["SiliconANGLE: Modal raises $750M at $15.75B (Oct 2026)","https://siliconangle.com/2026/10/14/ai-cloud-startup-modal-raises-750m-at-15-75b-valuation/"],["Magic Hour: fal for image and video inference (2026)","https://magichour.ai/blog/best-ai-inference-providers-2026"],["SiliconANGLE: Parasail and d-Matrix, and fast tokens at up to 10× (July 2026)","https://siliconangle.com/2026/07/09/fast-token-generation-accelerates-enterprise-ai-inference-raisesummit/"],["TechCrunch: Nvidia licenses Groq’s tech and hires its CEO (Dec 2025)","https://techcrunch.com/2025/12/24/nvidia-acquires-ai-chip-challenger-groq-for-20b-report-says/"],["OpenAI: Fast mode for API customers","https://openai.com/api-fast-mode/"],["OpenAI: previewing Ultrafast, powered by Cerebras (Aug 2026)","https://openai.com/index/previewing-ultrafast/"],["Anthropic: fast mode and batch pricing","https://platform.claude.com/docs/en/about-claude/pricing"],["VentureBeat: 981 tokens a second on Kimi K2.6, verified by Artificial Analysis (May 2026)","https://venturebeat.com/ai/cerebras-says-its-chips-run-a-trillion-parameter-ai-model-nearly-7-times-faster-than-gpu-clouds"],["Digital Applied: 50% batch lanes at Google, OpenAI and Anthropic (Aug 2026)","https://www.digitalapplied.com/blog/llm-batch-api-pricing-landscape-2026"],["Contrary Research: inference’s share of AI compute","https://research.contrary.com/company/fal-ai"], ["Sacra on Scale AI: Meta’s 49% and the labs that left", "https://sacra.com/research/scale-ai"]],
    viz: "fasttok", echo: { pose: "marshal", acc: "marshal", name: "Marshaller" }
  }
];

// A thesis marked probe: true is written in full but shows only as a probe die. Remove the flag and it publishes with everything above.
const THESES = ALL_THESES.filter(t => !t.probe);

const PROBE_ORDER = ["fasttok", "ledger", "aging"];
const probeRank = id => { const i = PROBE_ORDER.indexOf(id); return i < 0 ? PROBE_ORDER.length : i; };
const PROBES = [
  { die: [8, -5], layer: "E", title: "Nuclear is the 2030s answer to a 2020s problem.", hook: "Restarts land this decade. Most new reactors land in the next one." },
  // held-back theses show a one-line teaser while in probe, not their full hook or notes; PROBE_ORDER sets their order, any others follow
  ...ALL_THESES.filter(t => t.probe).sort((a, b) => probeRank(a.id) - probeRank(b.id)).map(t => ({ ...t, hook: t.probeHook || t.hook, note: "" }))
];

// featured theses in the hero: one number each, drawn as chips fresh off the line (h and tight: break the title earlier where the card's mascot needs room)
const RECEIPTS = [
  { v: "17–150×", t: "The spread between making a million tokens and selling them. GPU-hours earn 20–30% after depreciation.", id: "tokens", fresh: 1 },
  { v: "22 TB/s", t: "Memory bandwidth per Rubin GPU, nearly 3× B300’s. Read the memory, not the name.", id: "chipnames" },
  { v: "44%", t: "Of Nvidia’s first-half sales went to its top three customers. Buyers that size already build bridges off CUDA.", id: "cuda", h: "The CUDA moat | is deepest where | the money isn’t.", tight: 1, fresh: 1 },
  { v: "~30×", t: "A terawatt of AI chips a year, most of it for orbit, is about 30× what the world will make in 2027.", id: "terafab" }
];

// Marker doodles for the TL;DR whiteboard, one per thesis, each drawn in a 120 x 100 box.
const DOODLES = {
  barbell: "<path d=\"M20 56 H100\" stroke=\"#26303a\" stroke-width=\"2.4\" /><path d=\"M10 34 h10 v44 h-10 Z M100 34 h10 v44 h-10 Z\" stroke=\"#1f5fbf\" stroke-width=\"3.4\" /><path d=\"M2 42 h8 v28 h-8 Z M110 42 h8 v28 h-8 Z\" stroke=\"#1f5fbf\" stroke-width=\"2.6\" /><path d=\"M52 50 h16 v12 h-16 Z\" stroke=\"#d23c3c\" stroke-width=\"2\" /><text x=\"60\" y=\"82\" fill=\"#d23c3c\" font-size=\"13\" text-anchor=\"middle\">mid?</text><text x=\"15\" y=\"96\" fill=\"#1d8a5c\" font-size=\"12\" text-anchor=\"middle\">seed</text><text x=\"105\" y=\"96\" fill=\"#1d8a5c\" font-size=\"12\" text-anchor=\"middle\">mega</text>",
  fasttok: "<path d=\"M14 72 A46 46 0 0 1 106 72\" stroke=\"#26303a\" stroke-width=\"3\" /><path d=\"M60 72 L92 40\" stroke=\"#d23c3c\" stroke-width=\"3.6\" /><path d=\"M30 50 l5 4 M60 30 v6 M90 50 l-5 4\" stroke=\"#26303a\" stroke-width=\"2\" /><text x=\"30\" y=\"92\" fill=\"#1f5fbf\" font-size=\"13\" text-anchor=\"middle\">slow</text><text x=\"92\" y=\"92\" fill=\"#d23c3c\" font-size=\"13\" text-anchor=\"middle\">fast</text><text x=\"60\" y=\"96\" fill=\"#1d8a5c\" font-size=\"13\" text-anchor=\"middle\">$$</text>",
  searchbox: "<path d=\"M10 30 h100 a12 12 0 0 1 0 24 h-100 a12 12 0 0 1 0 -24 Z\" stroke=\"#26303a\" stroke-width=\"3\" /><path d=\"M14 42 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M18.5 46.5 L23 51\" stroke=\"#1f5fbf\" stroke-width=\"2.6\" /><path d=\"M32 42 H72\" stroke=\"#9aa6b2\" stroke-width=\"2.2\" /><path d=\"M92 42 l6 6 l12 -13\" stroke=\"#1d8a5c\" stroke-width=\"3.4\" /><path d=\"M60 62 v14 M52 70 l8 8 l8 -8\" stroke=\"#26303a\" stroke-width=\"2.6\" /><text x=\"60\" y=\"96\" fill=\"#1d8a5c\" font-size=\"15\" text-anchor=\"middle\">done</text>",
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

// Some doodles spill past their 120 x 100 box (a long label, a wide arrow); these boxes are widened to fit them, measured once
const DOODLE_VB = {"weights": "0 0 120 109.4", "quantum": "0 0 120.4 110.5", "silicon": "0 0 120 110.5", "agent": "0 0 120 107.4", "openclaw": "0 0 120 103.4", "automate": "-16.4 -7.8 156.7 108.3", "race": "-4 0 128 102", "ooms": "-5.5 0 130.2 108.6", "fleet": "-8.5 0 138.3 110.5", "gpulife": "0 0 132.8 100", "neocloud": "0 0 125.5 101.5", "tokens": "-12.1 0 132.1 100", "factory": "0 -4 127.2 104", "moat": "0 0 120 108.5", "memory": "0 0 120 104.4", "backend": "0 0 120 114.4", "heat": "0 0 120 110.5", "chipnames": "-7.1 0 135.2 106.4", "molecules": "0 0 128.8 114.4", "bloom": "0 -4.3 120 104.3", "builders": "0 -1 120 111.5", "ledger": "-15.7 0 152.1 106", "health": "-1.5 0 121.5 104", "robots": "0 0 120 104", "physical": "0 0 120 106", "bias": "0 0 120 111", "light": "0 0 120 106", "cuda": "-9.3 0 138.6 105", "asic": "0 0 120 104", "tpu": "0 0 120 112", "paycheck": "0 0 120 105", "contracts": "-0.8 0 122.2 105", "circular": "0 0 121.1 106"};
const doodleVB = id => DOODLE_VB[id] || "0 0 120 100";

const byId = Object.fromEntries(THESES.map(t => [t.id, t]));
// The order the theses list shows them in. A thesis not named here (a new one) goes on top.
const LIST_ORDER = ["tokens", "terafab", "chipnames", "cuda", "asic", "tpu", "light", "quantum", "silicon", "circular", "health", "robots", "droids", "saas", "memory", "gpulife", "physical", "neocloud", "molecules", "bloom", "ooms", "backend", "fleet", "factory", "bias", "builders", "paycheck", "contracts", "screentime", "openclaw", "heat", "moat", "agent", "weights", "automate", "race", "searchbox", "barbell", "fasttok"];
const LISTED = [...THESES.filter(t => !LIST_ORDER.includes(t.id)), ...LIST_ORDER.map(id => byId[id]).filter(Boolean)];
// Wiring: each thesis's closest neighbours, strongest first. The end of a thesis offers the first three.
const WIRES = {
  barbell: ["builders", "circular", "tokens"],
  fasttok: ["tokens", "asic", "tpu", "chipnames"],
  searchbox: ["agent", "tpu", "neocloud", "memory", "screentime"],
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
// a small crosshair map beside each coordinate in the thesis list, plotting where that die sits on the wafer
const dieLoc = d => {
  const x = (17 + d[0] * 1.3).toFixed(1), y = (17 - d[1] * 1.3).toFixed(1);
  return `<svg class="t-loc" viewBox="0 0 34 34" aria-hidden="true" focusable="false"><path class="ax" d="M17 3V31M3 17H31"/><path class="ah" d="M17 3l-2 3h4zM31 17l-3-2v4z"/><path class="ld" d="M${x} 17V${y}M17 ${y}H${x}"/><circle cx="${x}" cy="${y}" r="2.4"/></svg>`;
};

/* ---------------------------------------------------------------- Echo */
let echoN = 0;
const FIN_DOWN_L = "M11 33 C4 37 -0.5 52 0 66 C0.5 79 4 87.5 9 88.5 C14 89.5 16 84 16 72 C16 56 16.5 40 11 33 Z";
const FIN_DOWN_R = "M89 33 C96 37 100.5 52 100 66 C99.5 79 96 87.5 91 88.5 C86 89.5 84 84 84 72 C84 56 83.5 40 89 33 Z";
// The venture uniform: a zipped fleece vest with quilted panels, a chest patch with no logo, and a blue button-down
// collar in the V. echoVest(k, "defs") returns the clip the quilting needs; echoVest(k) returns the vest itself.
function echoVest(k, part) {
  const X = (x, s) => +(s < 0 ? x : 100 - x).toFixed(2);
  const half = s => `M50 57 L${X(41, s)} 49.4 C${X(31, s)} 49.8 ${X(20, s)} 48.2 ${X(12, s)} 44.8 C${X(9, s)} 43.6 ${X(7, s)} 42.6 ${X(5.1, s)} 41.8 L${X(5.5, s)} 84.4 C${X(5.7, s)} 92.8 ${X(22, s)} 97.4 50 98 Z`;
  if (part === "defs") return `<clipPath id="${k}vs"><path d="${half(-1)} ${half(1)}"/></clipPath>`;
  return `<path d="M41 49.2 L50 46.6 L59 49.2 L50 58 Z" fill="#a9c6ec"/><path d="M41 49.2 L50 52.4 L45.8 56.4 Z M59 49.2 L50 52.4 L54.2 56.4 Z" fill="#cfe0f6" stroke="#7d9fcf" stroke-width=".6" stroke-linejoin="round"/>` +
    `<path d="${half(-1)}" fill="#1f2b3e"/><path d="${half(1)}" fill="#1f2b3e"/>` +
    `<g clip-path="url(#${k}vs)" stroke="#3a4d6b" stroke-width=".8" fill="none">${[58, 65.5, 73, 80.5, 88].map(y => `<path d="M4 ${y} Q27 ${y + 2.6} 50 ${y + .6} Q73 ${y + 2.6} 96 ${y}"/>`).join("")}</g>` +
    `<path d="${half(-1)}" fill="none" stroke="#111a28" stroke-width=".8" stroke-linejoin="round"/><path d="${half(1)}" fill="none" stroke="#111a28" stroke-width=".8" stroke-linejoin="round"/>` +
    `<path d="M12 44.8 C20 48.2 31 49.8 41 49.4 L50 57 L59 49.4 C69 49.8 80 48.2 88 44.8" stroke="#33465f" stroke-width="2.2" fill="none" stroke-linejoin="round"/>` +
    `<path d="M50 57.6 V97.4" stroke="#c3cad5" stroke-width="1.1" stroke-dasharray=".8 .7"/><path d="M48.6 57 h2.8 v4.2 h-2.8 Z" fill="#c3cad5"/>` +
    `<rect x="18" y="55.6" width="10" height="5" rx="1.2" fill="#d7dee8" opacity=".85"/><path d="M8.4 52 C7.2 62 7.2 74 8.4 86" stroke="#fff" stroke-opacity=".12" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
}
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
  // Echoes standing on a prop, riding something or drawing their own shadow skip the floor shadow
  const ownShadow = pose === "bitflip" || pose === "pacer" || pose === "stamp" || pose === "hurdle" || pose === "surf" || pose === "assemble";
  // sitting or dozing on a ledge: no floor, so no shadow, and the feet dangle over the edge
  const dangle = pose === "sit" || pose === "doze";
  const sleep = pose === "sleep" || pose === "doze";
  let accDefs = "", accIn = "", accBack = "", accUnder = "", accExtra = "", hideFinR = false;
  // a prop held in a fin rides in an .echo-hand-* group that turns with that fin; a fin-colored mitt wraps the grip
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
    // a maître d' with a bow tie, serving a GPU on a tray: today's special, or tomorrow's value menu
    accIn = `<g transform="translate(50 50)"><path d="M0 0 L-9 -5 V5 Z M0 0 L9 -5 V5 Z" fill="#211a32" stroke="#ff6b80" stroke-width=".8" stroke-linejoin="round"/><circle r="2.2" fill="#ff6b80"/></g>` +
      `<g transform="translate(99 30)"><path d="M-1 4 L-4 26" stroke="#cfc6f5" stroke-width="1.6" stroke-linecap="round"/><ellipse cx="0" cy="4" rx="19" ry="3.4" fill="#e9e4f7" stroke="#b8a6ff"/><g transform="translate(0 -4)"><rect x="-14" y="-6" width="28" height="11" rx="1.6" fill="#211a32" stroke="#9b83ff"/><circle class="echo-spin" cx="-6.5" cy="-.5" r="3.6" fill="#30234d" stroke="#4fd2ff" stroke-width=".9"/><circle class="echo-spin" cx="6.5" cy="-.5" r="3.6" fill="#30234d" stroke="#4fd2ff" stroke-width=".9"/><path d="M-11 5 V7 M-7 5 V7 M-3 5 V7 M1 5 V7 M5 5 V7" stroke="#ffc566" stroke-width="1.2"/></g><g transform="translate(14 -16) rotate(12)"><rect x="-8" y="-5" width="16" height="10" rx="1.5" fill="#ffb23f"/><text x="0" y="2.6" text-anchor="middle" font-size="6.5" font-weight="900" fill="#211a32">$/hr</text></g></g>`;
  } else if (acc === "jet") {
    // a jetpack for orbit and a share certificate for the next deal
    accUnder = `<path class="echo-flame" d="M-4.5 70 Q.5 106 5.5 70 Z" fill="#ffb23f"/><path class="echo-flame" style="animation-delay:.12s" d="M94.5 70 Q99.5 106 104.5 70 Z" fill="#ffb23f"/><path class="echo-flame" d="M-2 70 Q.5 94 3 70 Z" fill="#fff4d6"/><path class="echo-flame" style="animation-delay:.12s" d="M97 70 Q99.5 94 102 70 Z" fill="#fff4d6"/><rect x="-6" y="40" width="13" height="34" rx="5" fill="#cfc6f5" stroke="#9b83ff"/><rect x="93" y="40" width="13" height="34" rx="5" fill="#cfc6f5" stroke="#9b83ff"/>`;
    accIn = `<g transform="translate(86 70) rotate(-12)"><rect x="-15" y="-10.5" width="30" height="21" rx="2" fill="#fbfaff" stroke="#ffb23f" stroke-width="1.3"/><rect x="-12" y="-7.5" width="24" height="15" rx="1" fill="none" stroke="#ffd98a" stroke-width=".8"/><text x="0" y="1.6" text-anchor="middle" font-size="7" font-weight="900" fill="#211a32">SPCX</text><path d="M-6 5 H6" stroke="#cfc6f5" stroke-width="1"/><path d="M11 -15 L15 -21 L19 -15 M15 -21 V-11" stroke="#2fb87a" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    accBack = spark(-10, 4, .5, "#fff", 0) + spark(112, 24, .45, "#fff", .6) + spark(110, 84, .55, "#ffd98a", 1.1);
  } else if (acc === "labcoat") {
    // Researcher: a lab coat; pipettes into a rack of test tubes that fill and light up one after another
    const coat = s => `<path d="M${50 + s * 36} 49 C${50 + s * 31} 46 ${50 + s * 22} 45 ${50 + s * 14} 47 L${50 + s * 16} 95 C${50 + s * 24} 95 ${50 + s * 31} 92 ${50 + s * 35} 87 Z" fill="#f4f7fd" stroke="#b8c4da" stroke-width=".9"/>`;
    accIn = coat(-1) + coat(1) + `<path d="M36 47 L44 60 M64 47 L56 60" stroke="#b8c4da" stroke-width="1.3" stroke-linecap="round"/><rect x="69" y="63" width="11" height="9" rx="1.5" fill="#e6ecf6" stroke="#b8c4da" stroke-width=".8"/><rect x="71" y="57.5" width="2.2" height="7" rx="1" fill="#ffb23f"/><rect x="74.6" y="58.5" width="2.2" height="6" rx="1" fill="#4fd2ff"/><circle cx="33.5" cy="74" r="1.3" fill="#b8c4da"/><circle cx="33.5" cy="83" r="1.3" fill="#b8c4da"/>` +
      `<g class="echo-hand-l"><ellipse cx="4.5" cy="62" rx="3.6" ry="4.4" fill="#ff8a9a"/><rect x="3" y="65.5" width="3" height="27" rx="1.2" fill="#f2fbff" stroke="#bfe9ff" stroke-width=".7"/><path d="M3 92.5 L4.5 97.5 L6 92.5 Z" fill="#bfe9ff"/>${mitt(5, 79, 20)}</g>`;
    accExtra = `<rect x="-16" y="101" width="26" height="4" rx="1.5" fill="#cfc6f5"/><rect x="-16" y="91.5" width="26" height="2.4" rx="1" fill="#cfc6f5" opacity=".7"/>` +
      [-11, -4, 3].map((x, i) => `<rect x="${x - 2.4}" y="84" width="4.8" height="18" rx="2.4" fill="#f2fbff" fill-opacity=".22" stroke="#bfe9ff" stroke-width=".8"/><rect class="xfb-fill xfb-${i + 1}" x="${x - 1.6}" y="90" width="3.2" height="11.4" rx="1.6" fill="#4fd2ff"/>`).join("");
  } else if (acc === "trail") {
    // Camper: a steady trail march with a walking stick; the headlamp beam sweeps the path ahead
    accDefs = `<linearGradient id="${k}lb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffd98a" stop-opacity=".6"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></linearGradient>`;
    accUnder = `<rect x="-13" y="34" width="24" height="46" rx="7" fill="#2fb87a"/><rect x="-9" y="56" width="16" height="14" rx="3" fill="#249566"/><rect x="-15" y="25" width="28" height="11" rx="5.5" fill="#ffb23f"/><path d="M-7 25 V36 M5 25 V36" stroke="#d98a12" stroke-width="1.4"/>`;
    accIn = `<g class="xca-beam"><path d="M55 4 L122 -18 L122 26 Z" fill="url(#${k}lb)"/></g><path d="M13 10 Q50 0 87 10" stroke="#30234d" stroke-width="3.2" fill="none" stroke-linecap="round"/><circle cx="50" cy="4.5" r="4.4" fill="#ffd98a" stroke="#d98a12"/>` +
      `<g class="echo-hand-r"><path d="M102 56 L88.5 113" stroke="#9c7440" stroke-width="3.2" stroke-linecap="round"/><circle cx="102" cy="56" r="2.6" fill="#c79a5b"/>${mitt(96, 81)}</g>`;
    accExtra = `<path class="xca-trail" d="M-16 112.5 H116" stroke="#cfc6f5" stroke-opacity=".55" stroke-width="1.6" stroke-dasharray="6 6"/>`;
  } else if (acc === "guard") {
    // Keeper: a night guard with a flashlight; the weights sit on a pedestal behind blinking lasers
    accDefs = `<linearGradient id="${k}fl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff3a8" stop-opacity=".65"/><stop offset="1" stop-color="#fff3a8" stop-opacity="0"/></linearGradient>`;
    accIn = `<path d="M24 5 C24 -12 76 -12 76 5 Z" fill="#2b3a6b" stroke="#1b2550" stroke-width="1"/><path d="M18 5 Q50 13 82 5 L80 9 Q50 18 20 9 Z" fill="#1b1530"/><path d="M50 -9 L52 -4.6 L56.8 -4.4 L53 -1.4 L54.4 3.2 L50 .6 L45.6 3.2 L47 -1.4 L43.2 -4.4 L48 -4.6 Z" fill="#ffc566"/>` +
      `<g class="echo-hand-r"><g class="xvb-beam"><path d="M108 77.5 L126 62 L126 94 Z" fill="url(#${k}fl)"/></g><rect x="92" y="74" width="14" height="7" rx="2" fill="#30234d" stroke="#8a93a8" stroke-width=".8"/><rect x="104.5" y="72.4" width="4" height="10.2" rx="1.2" fill="#8a93a8"/><circle cx="108.6" cy="77.5" r="2.4" fill="#fff3a8"/>${mitt(95.5, 80)}</g>`;
    accExtra = `<rect x="-14" y="92" width="16" height="16" rx="1.5" fill="#cfc6f5" stroke="#9b83ff"/><rect x="-16" y="90" width="20" height="4" rx="1" fill="#b8a6ff"/><g class="xvb-gem"><path d="M-6 73 L1 79.5 L-6 89 L-13 79.5 Z" fill="#4fd2ff" stroke="#a6e9ff" stroke-width=".8"/><path d="M-13 79.5 H1 M-9.5 79.5 L-6 73 L-2.5 79.5 L-6 89" stroke="#fff" stroke-opacity=".6" stroke-width=".6" fill="none"/></g><g class="xvb-laser" stroke="#ff6b80" stroke-width="1" stroke-linecap="round"><path d="M-16 68 L6 92 M6 68 L-16 92 M-16 80 H7"/></g>`;
  } else if (acc === "rackup") {
    // Rack: slides a server blade into the rack beside it; the new slot lights up and the LEDs ripple
    accBack = `<g transform="translate(99 26)"><rect width="17" height="84" rx="2" fill="#211a32" stroke="#9b83ff"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => i === 5 ? `<rect x="2.5" y="54" width="12" height="7" rx="1" fill="#30234d" stroke="#9b83ff" stroke-dasharray="1.5 1.5" stroke-width=".6"/><g class="xra-slot"><rect x="1.5" y="53" width="14" height="9" rx="1" fill="#cfc6f5" stroke="#ffd98a" stroke-width="1.2"/><circle cx="5" cy="57.5" r="1.5" fill="#2fb87a"/><circle cx="9.5" cy="57.5" r="1.5" fill="#ffb23f"/></g>` : `<rect x="2.5" y="${4 + i * 10}" width="12" height="7" rx="1" fill="#30234d"/><circle class="xra-led" style="animation-delay:${(i * .12).toFixed(2)}s" cx="5.5" cy="${7.5 + i * 10}" r="1.2" fill="#4fd2ff"/>`).join("")}</g>`;
    accIn = `<g class="echo-hand-r"><g class="xra-blade"><rect x="84" y="78" width="22" height="10" rx="1.4" fill="#cfc6f5" stroke="#7b5cfa" stroke-width="1"/><path d="M87 81 H97 M87 83 H97 M87 85 H97" stroke="#7b5cfa" stroke-width=".7"/><circle cx="101" cy="81.4" r="1.4" fill="#2fb87a"/><circle cx="101" cy="85" r="1.4" fill="#ffb23f"/></g>${mitt(92.5, 84, -10)}</g>`;
  } else if (acc === "machinist") {
    // Hard hat: a hard hat with a lamp, tightening a bolt on a machine whose gauge swings, gears turn and steam puffs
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
    // Power plant: plugs into a server; a pulse runs down the cable from the bloom, and the rack wakes up
    const petals = [0, 60, 120, 180, 240, 300].map((a, i) => `<ellipse cx="0" cy="-8.5" rx="4.6" ry="7.6" transform="rotate(${a})" fill="${i % 2 ? "#ffb23f" : "#b8a6ff"}" stroke="#fff" stroke-opacity=".55" stroke-width=".6"/>`).join("");
    accIn = `<path d="M60 9 C62 2 64 -4 68 -9" stroke="#2fb87a" stroke-width="2.6" fill="none" stroke-linecap="round"/><g transform="translate(69 -14)"><g class="xba-pet">${petals}</g><circle r="6" fill="#211a32" stroke="#4fd2ff" stroke-width="1.2"/><circle class="xba-core" r="6" fill="#4fd2ff"/><path d="M1 -4 L-2.4 .6 H.6 L-1 4 L2.6 -.8 H-.4 Z" fill="#fff"/></g>` +
      `<path d="M74 -10 C96 -8 104 14 102 40 C101 56 101 64 100 70" stroke="#30234d" stroke-width="2.4" fill="none" stroke-linecap="round"/><path class="xba-flow" d="M74 -10 C96 -8 104 14 102 40 C101 56 101 64 100 70" stroke="#4fd2ff" stroke-width="1.4" fill="none" stroke-dasharray="3 5" stroke-linecap="round"/>` +
      `<g class="echo-hand-r"><rect x="95" y="70" width="10" height="11" rx="2.5" fill="#cfc6f5" stroke="#9b83ff" stroke-width=".8"/><path d="M105 73 H109 M105 78 H109" stroke="#ffc566" stroke-width="1.6" stroke-linecap="round"/>${mitt(96, 80)}</g>`;
    accExtra = `<rect x="108" y="60" width="9" height="36" rx="1.5" fill="#211a32" stroke="#9b83ff"/>${[0, 1, 2].map(i => `<circle class="xba-led" style="animation-delay:${(i * .15).toFixed(2)}s" cx="112.5" cy="${80 + i * 5}" r="1.3" fill="#4fd2ff"/>`).join("")}<rect x="109.5" y="69" width="6" height="8" rx="1" fill="#30234d"/>`;
  } else if (acc === "lookout") {
    // Captain: in a little boat, telescope up, watching a fleet of data-center ships bob along the horizon
    accIn = `<path d="M22 8 C22 -10 78 -10 78 8 Z" fill="#f8f6ff" stroke="#cfc6f5"/><rect x="20" y="2" width="60" height="7" rx="2" fill="#211a32"/><path d="M16 8 Q50 17 84 8 L82 11.5 Q50 21 18 11.5 Z" fill="#1b1530"/><g transform="translate(50 -3)" fill="none" stroke="#ffb23f" stroke-width="1.6" stroke-linecap="round"><path d="M0 -3 V5 M-4 2 Q0 7 4 2 M-3 -1 H3"/><circle cy="-4.6" r="1.4"/></g>` +
      `<g class="echo-hand-r"><path d="M89 19 L104 13" stroke="#d98a12" stroke-width="6.4" stroke-linecap="round"/><g class="xcpa-tube"><path d="M101 14 L113 9.2" stroke="#ffc566" stroke-width="4.4" stroke-linecap="round"/></g><circle cx="113.4" cy="9" r="2.4" fill="#a6e9ff"/>${mitt(95.5, 16, 0)}</g>`;
    accBack = `<path d="M-16 50 H116" stroke="#a6e9ff" stroke-opacity=".3" stroke-width="1"/>` + [[-12, 0], [-3, .8], [106, 1.6]].map(([x, d]) => `<g class="xcpa-ship" style="animation-delay:${d}s"><path d="M${x - 6} 45 H${x + 6} L${x + 4} 49 H${x - 4} Z" fill="#cfc6f5"/><rect x="${x - 3.5}" y="39.5" width="7" height="5.5" rx=".6" fill="#9b83ff"/><circle cx="${x - 1.6}" cy="42" r=".8" fill="#4fd2ff"/><circle cx="${x + 1.4}" cy="42" r=".8" fill="#ffb23f"/></g>`).join("");
    accExtra = `<g class="xcpa-boat"><path d="M-10 82 H110 L99 107 Q50 113 1 107 Z" fill="#c94a5e" stroke="#8a2f3e" stroke-width="1.2"/><path d="M-7 89 H107" stroke="#fbfaff" stroke-width="2.4"/>${[16, 34, 66, 84].map(x => `<circle cx="${x}" cy="98" r="3" fill="#a6e9ff" stroke="#fbfaff" stroke-width="1"/>`).join("")}</g><path class="echo-water" d="M-28 110 q6 -4 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0" fill="none" stroke="#4fd2ff" stroke-width="1.8" stroke-linecap="round"/>`;
  } else if (acc === "chomp") {
    // Record keeper: an AI chomper eats the office chair piece by piece while Echo hugs the database, untouched
    accIn = `<g class="echo-hand-r"><g transform="translate(97 70) rotate(6)"><path d="M-11 -12 V11 A11 4 0 0 0 11 11 V-12 Z" fill="#fbfaff" stroke="#cfc6f5"/><path d="M-11 -4 A11 4 0 0 0 11 -4 M-11 4 A11 4 0 0 0 11 4" stroke="#ffb23f" stroke-width="1.6" fill="none"/><ellipse cy="-12" rx="11" ry="4" fill="#ffd98a" stroke="#d98a12" stroke-width=".8"/><circle class="echo-led" cx="-5.5" cy="0" r="1.3" fill="#4fd2ff"/><circle class="echo-led" style="animation-delay:.5s" cx="-5.5" cy="8" r="1.3" fill="#4fd2ff"/></g>${mitt(94, 80)}</g>`;
    accExtra = `<g class="xsa-p1"><rect x="-12" y="70" width="14" height="16" rx="4" fill="#ff6b80"/></g><g class="xsa-p2"><rect x="-6.2" y="86" width="2.6" height="4.6" fill="#c94a5e"/><rect x="-14" y="90" width="18" height="5.4" rx="2.7" fill="#ff8a9a"/></g><g class="xsa-p3"><rect x="-6.2" y="95" width="2.4" height="8" fill="#cfc6f5"/><path d="M-13 106 L-5 103.5 L3 106" stroke="#cfc6f5" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="-13" cy="107.5" r="1.7" fill="#cfc6f5"/><circle cx="3" cy="107.5" r="1.7" fill="#cfc6f5"/></g>` +
      `<g class="xsa-chomp"><g class="xsa-top"><path d="M-7 0 A7 7 0 0 1 7 0 Z" transform="translate(-26 88)" fill="#ffb23f"/></g><g class="xsa-bot"><path d="M-7 0 A7 7 0 0 0 7 0 Z" transform="translate(-26 88)" fill="#ffb23f"/></g><circle cx="-27.5" cy="84" r="1.2" fill="#211a32"/></g>`;
  } else if (acc === "forrent") {
    // Neocloud: rides a see-through cloud full of GPUs, waving a FOR RENT sign
    accUnder = `<g transform="translate(50 104)"><path d="M-44 6 C-50 -6 -36 -14 -26 -8 C-22 -20 -4 -22 2 -12 C8 -22 28 -20 30 -6 C42 -10 52 2 44 10 C46 18 36 20 30 16 H-36 C-48 18 -54 10 -44 6 Z" fill="#f2eefb" fill-opacity=".9" stroke="#cfc6f5"/></g>`;
    accIn = `<g class="echo-hand-l"><path d="M9 5 V-7" stroke="#9c7440" stroke-width="2.2" stroke-linecap="round"/><rect x="-14" y="-21.5" width="46" height="14" rx="2.2" fill="#fbfaff" stroke="#ff6b80" stroke-width="1.3"/><text x="9" y="-11.6" text-anchor="middle" font-size="8" font-weight="900" fill="#c94a5e" textLength="38" lengthAdjust="spacingAndGlyphs">FOR RENT</text>${mitt(9, 5, 0)}</g>`;
    accExtra = [-2, 88].map((x, i) => `<rect class="xcb2-gpu" style="animation-delay:${(i * .5).toFixed(1)}s" x="${x}" y="108" width="14" height="6" rx="1" fill="#211a32" stroke="#4fd2ff" stroke-width=".9"/><circle cx="${x + 4}" cy="111" r="1.4" fill="#4fd2ff"/><circle cx="${x + 10}" cy="111" r="1.4" fill="#4fd2ff"/>`).join("") + [[-12, 96, 0], [110, 92, .7]].map(([x, y, d]) => `<path class="echo-led" style="animation-delay:${d}s" d="M${x + 1.5} ${y - 6} L${x - 1.5} ${y} H${x + .8} L${x - .8} ${y + 5} L${x + 2.8} ${y - 1.4} H${x + .4} Z" fill="#ffd98a"/>`).join("");
  } else if (acc === "bricks") {
    // Parachute: keeps laying bricks with the chute packed on its back, even as the chart behind it crashes
    accDefs = `<linearGradient id="${k}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd98a"/><stop offset="1" stop-color="#ffb23f"/></linearGradient>`;

    accUnder = `<rect x="-14" y="30" width="24" height="44" rx="8" fill="#ffb23f" stroke="#d98a12"/><path d="M-10 40 H6 M-10 50 H6" stroke="#f8f6ff" stroke-width="3"/><circle cx="-2" cy="64" r="3.6" fill="none" stroke="#ff6b80" stroke-width="2"/>`;
    accIn = `<path d="M17 4 C17 -17 83 -17 83 4 Z" fill="url(#${k}h)"/><rect x="8" y="1.5" width="84" height="7" rx="3.5" fill="#f2a12a"/>` +
      `<g class="echo-hand-r"><path d="M95 82 L99 90" stroke="#9c7440" stroke-width="2.4" stroke-linecap="round"/><path d="M96 89 L110 92 L101 98 Z" fill="#cfd6e4" stroke="#8a93a8" stroke-width=".7"/>${mitt(95.5, 80)}</g>`;
    accExtra = `<rect x="97" y="18" width="22" height="20" rx="2.4" fill="#211a32" stroke="#9b83ff"/><polyline class="xcb3-line" points="100,22 104,21 106,26 109,25 112,32 116,34" fill="none" stroke="#ff6b80" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" pathLength="100"/>` + [[98, 104, 1], [110, 104, 2], [104, 97, 3], [98, 90, 4], [110, 90, 5]].map(([x, y, n]) => `<rect class="xcb3-b xcb3-b${n}" x="${x - 5.6}" y="${y}" width="11.2" height="6" rx="1" fill="#e06a1f" stroke="#a84a14" stroke-width=".7"/>`).join("");
  } else if (acc === "croc") {
    // Moat keeper: waist-deep in the moat with a castle hat and pennant; a crocodile surfaces and snaps
    accIn = `<path d="M26 7 V-9 H33 V-3 H40 V-9 H47 V-3 H53 V-9 H60 V-3 H67 V-9 H74 V7 Z" fill="#b8a6ff" stroke="#7b5cfa"/><path d="M45 7 V2 A5 5 0 0 1 55 2 V7 Z" fill="#2b2142"/><path d="M50 -9 V-21" stroke="#7b5cfa" stroke-width="1.2"/><path class="xmb-flag" d="M50 -21 L60 -18 L50 -15 Z" fill="#ff6b80"/>`;
    accExtra = `<g class="xmb-croc"><path d="M88 96 Q100 88 116 92 L116 98 Q104 100 88 100 Z" fill="#2fb87a" stroke="#1f8a5a"/><g class="xmb-jaw"><path d="M88 96 Q100 84 116 86 L116 90 Q102 91 88 96 Z" fill="#3fcf8e" stroke="#1f8a5a"/><path d="M96 91 l1.2 2 l1.2 -2 M102 89.4 l1.2 2 l1.2 -2 M108 88.6 l1.2 2 l1.2 -2" stroke="#fbfaff" stroke-width=".9" fill="none"/></g><circle cx="94" cy="88" r="2.6" fill="#3fcf8e" stroke="#1f8a5a"/><circle cx="94.4" cy="87.6" r="1" fill="#211a32"/></g>` +
      `<path d="M-16 92 H116 V116 H-16 Z" fill="#4fd2ff" fill-opacity=".32"/><path class="echo-water" d="M-28 92 q6 -4 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0" fill="none" stroke="#a6e9ff" stroke-width="1.6" stroke-linecap="round"/>`;
  } else if (acc === "stacker") {
    // HBM stack: memory dies drop onto the stack one at a time, each one landing with a bump, then the TSVs light up
    accIn = `<rect x="34" y="-1.2" width="32" height="2.6" rx="1" fill="#4fd2ff"/>` + [0, 1, 2, 3].map(i => `<g class="xhm-l xhm-l${i}"><rect x="30" y="${(-5.6 - i * 4.8).toFixed(1)}" width="40" height="4" rx="1" fill="${i % 2 ? "#ffc566" : "#ffb23f"}" stroke="#d98a12" stroke-width=".6"/></g>`).join("") +
      `<g class="xhm-tsv" stroke="#4fd2ff" stroke-width="1.4" stroke-linecap="round"><path d="M38 0 V-24 M46 0 V-24 M54 0 V-24 M62 0 V-24"/></g>`;
  } else if (acc === "pickplace") {
    // Packager: pick and place: a suction tool sets the GPU die between two HBM stacks on the interposer
    accIn = `<rect x="25" y="82" width="50" height="7" rx="1.4" fill="#1b1530" stroke="#ffc566" stroke-width="1"/>` + [30, 60].map(x => [0, 1, 2, 3].map(i => `<rect x="${x}" y="${79 - i * 3.6}" width="10" height="3" rx=".6" fill="${i % 2 ? "#ffc566" : "#ffb23f"}" stroke="#d98a12" stroke-width=".5"/>`).join("")).join("") +
      `<rect x="43" y="69" width="14" height="13" rx="1" fill="none" stroke="#4fd2ff" stroke-width=".8" stroke-dasharray="2 1.6"/><g class="xpb-ok"><circle cx="50" cy="62" r="4.6" fill="#2fb87a" stroke="#fff" stroke-width=".9"/><path d="M47.8 62 L49.4 63.6 L52.4 60.4" stroke="#fff" stroke-width="1.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>` +
      `<g class="echo-hand-r"><path d="M95 84 L87 62" stroke="#dfe5f0" stroke-width="2.2" stroke-linecap="round"/><path d="M83.4 60 H90.6 L89.4 63 H84.6 Z" fill="#8a93a8"/>${mitt(95.5, 82)}</g>` +
      `<g class="xpb-x"><g class="xpb-y"><rect x="81" y="64" width="12" height="11" rx="1" fill="#211a32" stroke="#4fd2ff" stroke-width=".9"/><rect class="echo-led" x="84" y="67" width="6" height="5" fill="#4fd2ff"/></g></g>`;
  } else if (acc === "overheat") {
    // Thermometer: the mercury climbs, steam rises, sweat flies, and Echo fans itself with a paper fan
    accIn = `<g class="xth-heat"><ellipse cx="50" cy="30" rx="44" ry="34" fill="#ff6b80"/></g>` + [0, .6, 1.2].map((d, i) => `<path class="xth-steam" style="animation-delay:${d}s" d="M${38 + i * 12} -2 q-3 -4 0 -8 q3 -4 0 -8" stroke="#e8f4ff" stroke-width="1.6" fill="none" stroke-linecap="round"/>`).join("") +
      `<g class="echo-hand-l"><g class="xth-fan"><path d="M9 3 L-6 -12 A21 21 0 0 1 24 -12 Z" fill="#ffd98a" stroke="#d98a12" stroke-width=".8"/><path d="M9 3 L-1 -16 M9 3 L4 -18 M9 3 L9 -18.4 M9 3 L14 -18 M9 3 L19 -16" stroke="#d98a12" stroke-width=".6"/></g>${mitt(9, 5, 0)}</g>` +
      `<g class="echo-hand-r"><rect x="95.5" y="46" width="8" height="34" rx="4" fill="#fff" stroke="#cfc6f5"/><rect class="xth-merc" x="98" y="52" width="3" height="26" rx="1.5" fill="#ff6b80"/><circle cx="99.5" cy="83" r="6" fill="#ff6b80" stroke="#fff" stroke-width="1.4"/><path d="M104 56 h2.6 M104 63 h2.6 M104 70 h2.6" stroke="#cfc6f5" stroke-width="1"/>${mitt(95.5, 84)}</g>`;
    accExtra = [[96, 22, 0], [-6, 30, .5], [102, 40, 1]].map(([x, y, d]) => `<path class="xth-drop" style="animation-delay:${d}s" d="M${x} ${y} c0 0 -2.6 3.2 -2.6 4.8 a2.6 2.6 0 0 0 5.2 0 c0 -1.6 -2.6 -4.8 -2.6 -4.8 Z" fill="#a6e9ff"/>`).join("");
  } else if (acc === "giftclock") {
    // Timekeeper: hands you an alarm clock tied with a bow, its hands spinning backward, under a little confetti
    accIn = `<g class="echo-hand-r"><path d="M93 64 L91 60 M109 64 L111 60" stroke="#c94a5e" stroke-width="1.6" stroke-linecap="round"/><circle cx="91" cy="59" r="3.4" fill="#ff8a9a" stroke="#c94a5e" stroke-width=".8"/><circle cx="111" cy="59" r="3.4" fill="#ff8a9a" stroke="#c94a5e" stroke-width=".8"/><circle cx="101" cy="73" r="10.4" fill="#fbfaff" stroke="#ff6b80" stroke-width="2"/>${[0, 90, 180, 270].map(a => `<path d="M101 64.6 V66.4" stroke="#b8a6ff" stroke-width="1.2" transform="rotate(${a} 101 73)"/>`).join("")}<g class="xhgb-min"><path d="M101 73 V65.6" stroke="#211a32" stroke-width="1.3" stroke-linecap="round"/></g><g class="xhgb-hr"><path d="M101 73 H106" stroke="#211a32" stroke-width="1.8" stroke-linecap="round"/></g><circle cx="101" cy="73" r="1.3" fill="#ff6b80"/><path d="M101 62.6 C96 57 92 61 97 63 Z M101 62.6 C106 57 110 61 105 63 Z" fill="#4fd2ff" stroke="#1f86b0" stroke-width=".6"/>${mitt(96, 84)}</g>`;
    accExtra = [[-10, "#ffb23f", 0], [6, "#4fd2ff", .5], [86, "#ff6b80", .9], [110, "#b8a6ff", .3], [30, "#2fb87a", 1.2], [66, "#ffd98a", .7]].map(([x, c, d]) => `<rect class="xhgb-conf" style="animation-delay:${d}s" x="${x}" y="-18" width="3.4" height="2" rx=".5" fill="${c}"/>`).join("");
  } else if (acc === "spacewalk") {
    // Astronaut: a slow spacewalk on a tether to a satellite, past a ringed planet and twinkling stars
    accDefs = `<radialGradient id="${k}g" cx="50%" cy="45%" r="55%"><stop offset=".72" stop-color="#bfe9ff" stop-opacity="0"/><stop offset=".95" stop-color="#bfe9ff" stop-opacity=".26"/><stop offset="1" stop-color="#e8f8ff" stop-opacity=".5"/></radialGradient>`;
    accIn = `<circle cx="50" cy="50" r="60" fill="url(#${k}g)" stroke="#bfe9ff" stroke-opacity=".7" stroke-width="1.6"/><path class="echo-glint" d="M12 32 A46 46 0 0 1 38 7" stroke="#fff" stroke-width="3.6" fill="none" stroke-linecap="round"/>`;
    accBack = `<g class="xhb3-sat"><rect x="-14" y="-18" width="10" height="8" rx="1" fill="#cfd6e4" stroke="#8a93a8"/><rect x="-26" y="-16" width="11" height="4" fill="#4fd2ff" stroke="#1f86b0" stroke-width=".5"/><rect x="-3" y="-16" width="11" height="4" fill="#4fd2ff" stroke="#1f86b0" stroke-width=".5"/></g><path class="xhb3-teth" d="M-9 -10 C-20 20 -4 40 4 56" stroke="#cfd6e4" stroke-width="1.2" fill="none" stroke-dasharray="3 2"/>` +
      `<g class="xhb3-planet"><circle cx="112" cy="98" r="7" fill="#ffb23f"/><ellipse cx="112" cy="98" rx="12" ry="3" fill="none" stroke="#ffd98a" stroke-width="1.4" transform="rotate(-18 112 98)"/></g>` + spark(-10, 80, .5, "#fff", 0) + spark(110, 20, .45, "#fff", .4) + spark(96, -14, .4, "#ffd98a", .8);
  } else if (acc === "marker") {
    // the Sketcher (TL;DR whiteboard): a whiteboard marker held up high, mid-scribble; the board is never finished
    accIn = `<g class="echo-hand-r"><path d="M89 20 L106 -11" stroke="#9aa6b2" stroke-width="10" stroke-linecap="round"/><path d="M89 20 L106 -11" stroke="#f6f8fa" stroke-width="8" stroke-linecap="round"/><path d="M95.5 8 L100.5 -1" stroke="#1d8a5c" stroke-width="8.2"/><path d="M87.6 22.5 L91 16.4" stroke="#1d8a5c" stroke-width="9" stroke-linecap="round"/><path d="M105 -12 L110.5 -20 L109.6 -9.6 Z" fill="#1d8a5c" stroke="#1d8a5c" stroke-width="2.4" stroke-linejoin="round"/>${mitt(92, 12, 28)}</g>`;
    accExtra = `<path class="xdr-line" d="M113 -21 q4 -7 8 -1 t8 -2" stroke="#1d8a5c" stroke-width="2.4" fill="none" stroke-linecap="round" pathLength="10"/>`;
  } else if (acc === "qubit") {
    // superposition: two ghost Echoes split off and collapse back in a flash; a Bloch sphere in hand; an entangled pair orbits the head
    const ghost = (c, col) => `<g class="${c}"><path d="${ECHO_SHELL}" fill="${col}" fill-opacity=".38" stroke="${col}" stroke-width="1.3"/><ellipse cx="29.5" cy="98" rx="20.5" ry="12.5" fill="${col}" fill-opacity=".32"/><ellipse cx="70.5" cy="98" rx="20.5" ry="12.5" fill="${col}" fill-opacity=".32"/><path d="M12.5 34 C12 14 24 3.2 50 3.2 C76 3.2 88 14 87.5 34 L87.5 80 C84 94 64 102.5 50 102.5 C36 102.5 16 94 12.5 80 Z" fill="${col}" fill-opacity=".3"/></g>`;
    accBack = ghost("echo-ghost-l", "#4fd2ff") + ghost("echo-ghost-r", "#ffd98a") + `<circle class="echo-collapse" cx="50" cy="52" r="46" fill="none" stroke="#a6e9ff" stroke-width="1.8"/>`;
    accIn = `<g class="echo-hand-r"><g transform="translate(99 69)"><circle r="11.5" fill="#bfe9ff" fill-opacity=".22" stroke="#a6e9ff" stroke-width="1.2"/><ellipse rx="11.5" ry="3.8" fill="none" stroke="#a6e9ff" stroke-width=".9" stroke-dasharray="2 2"/><path d="M0 -11.5 V11.5" stroke="#a6e9ff" stroke-width=".7" opacity=".6"/><g class="echo-spin" style="animation-duration:2.6s"><circle r="11.5" fill="none"/><path d="M0 0 L6.6 -7.6" stroke="#ffd98a" stroke-width="2" stroke-linecap="round"/><circle cx="6.6" cy="-7.6" r="2.2" fill="#ffd98a"/></g><circle r="1.5" fill="#fff"/></g>${mitt(95.5, 82)}</g>` +
      `<ellipse cx="50" cy="-5" rx="42" ry="6" fill="none" stroke="#a6e9ff" stroke-opacity=".35" stroke-width=".8" stroke-dasharray="3 3"/>` +
      [["#4fd2ff", 0], ["#ffd98a", 1]].map(([c, h]) => `<g class="echo-orb-x" style="animation-delay:${-1.1 * h}s"><g class="echo-orb-y" style="animation-delay:${(-.55 - 1.1 * h).toFixed(2)}s"><circle cx="50" cy="-5" r="5.2" fill="${c}" opacity=".25"/><circle cx="50" cy="-5" r="2.8" fill="${c}"/></g></g>`).join("");
  } else if (acc === "chain") {
    // Ledger: hashes the block in hand, adds it to the chain stacked beside it, and nods it through
    const cube = (x, y, c) => `<g transform="translate(${x} ${y})"><path d="M-9 -4 L0 -9 L9 -4 L0 1 Z" fill="${c}"/><path d="M-9 -4 V7 L0 12 V1 Z" fill="${c}" opacity=".72"/><path d="M9 -4 V7 L0 12 V1 Z" fill="${c}" opacity=".5"/><path d="M-9 -4 L0 1 L9 -4 M0 1 V12" stroke="#fff" stroke-opacity=".5" stroke-width=".6" fill="none"/></g>`;
    accIn = `<g class="echo-hand-r"><g class="echo-mint-held">${cube(99, 70, "#ffb23f")}</g><text class="echo-mint-hash" x="99" y="57" text-anchor="middle" font-size="11" font-weight="900" fill="#ffd98a">#</text>${mitt(95.5, 82)}</g>`;
    accExtra = cube(-6, 97, "#4fd2ff") + cube(-6, 86, "#a08bff") + `<g class="echo-mint-drop">${cube(-6, 75, "#ffb23f")}</g>` +
      `<g class="echo-mint-link"><rect x="5" y="76" width="7" height="4.4" rx="2.2" fill="none" stroke="#cfc6f5" stroke-width="1.4" transform="rotate(-35 8.5 78.2)"/><rect x="9" y="72.6" width="7" height="4.4" rx="2.2" fill="none" stroke="#ffd98a" stroke-width="1.4" transform="rotate(-35 12.5 74.8)"/></g>`;
  } else if (acc === "goggles") {
    // Chip designer: brass goggles; lifts the die in tweezers, leans in, flips the loupe down, and signs it off
    accIn = `<path d="M7 20 C9 -1 91 -1 93 20" stroke="#2b2142" stroke-width="3" fill="none"/>` +
      [11.6, 88.4].map(x => `<circle cx="${x}" cy="18.5" r="7.4" fill="#a6e9ff" fill-opacity=".3" stroke="#ffb23f" stroke-width="2.6"/><circle cx="${x}" cy="18.5" r="7.4" fill="none" stroke="#d98a12" stroke-width=".7"/><path d="M${(x - 4.4).toFixed(1)} 15.6 A5.2 5.2 0 0 1 ${(x - .6).toFixed(1)} 13.3" stroke="#fff" stroke-width="1.3" fill="none" opacity=".85"/>`).join("") +
      `<g class="echo-loupe"><path d="M95.5 12 L92.6 14.9" stroke="#ffb23f" stroke-width="2.4" stroke-linecap="round"/><circle cx="88.4" cy="18.5" r="6.2" fill="#bfe9ff" fill-opacity=".55" stroke="#d98a12" stroke-width="2.2"/><circle cx="86.5" cy="16.6" r="1.5" fill="#fff"/><circle cx="95.5" cy="12" r="2" fill="#d98a12"/></g>` +
      `<g class="echo-hand-r"><path d="M93 82 L104.2 62.4 M93 82 L107.6 64.4" stroke="#dfe5f0" stroke-width="1.9" stroke-linecap="round"/><g transform="translate(108.2 59.6) rotate(-30)"><rect x="-5.2" y="-5.2" width="10.4" height="10.4" rx="1.2" fill="#211a32" stroke="#4fd2ff" stroke-width="1.1"/><rect class="echo-die-led" x="-2.5" y="-2.5" width="5" height="5" fill="#4fd2ff"/></g><g class="echo-ok"><circle cx="108" cy="45" r="5" fill="#2fb87a" stroke="#fff" stroke-width="1"/><path d="M105.6 45 L107.4 46.8 L110.6 43.4" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>${mitt(95.5, 82)}</g>`;
  } else if (acc === "tokens") {
    // Token seller: hawks a TOKENS sign with one fin and flips a token off the stack in the other
    const coin = y => `<ellipse cx="97" cy="${y + 1.3}" rx="8.2" ry="3.1" fill="#c47a0e"/><ellipse cx="97" cy="${y}" rx="8.2" ry="3.1" fill="#ffb23f" stroke="#d98a12" stroke-width=".6"/>`;
    accIn = `<g class="echo-hand-l"><path d="M9 6 V-9" stroke="#9c7440" stroke-width="2.2" stroke-linecap="round"/><rect x="-12" y="-22" width="42" height="13.5" rx="2.2" fill="#fbfaff" stroke="#ffb23f" stroke-width="1.3"/><text x="4.4" y="-12.4" text-anchor="middle" font-size="7.4" font-weight="900" fill="#211a32" textLength="25" lengthAdjust="spacingAndGlyphs">TOKENS</text><rect x="19" y="-20" width="9" height="9.5" rx="1.6" fill="#ffb23f"/><text x="23.5" y="-13.4" text-anchor="middle" font-size="4.8" font-weight="900" fill="#211a32" textLength="7.2" lengthAdjust="spacingAndGlyphs">$/M</text>${mitt(9, 5, 0)}</g>` +
      `<g class="echo-hand-r">${coin(78)}${coin(74)}${coin(70)}<g class="echo-toss"><g class="echo-coin"><circle cx="97" cy="66" r="7.4" fill="#ffb23f" stroke="#d98a12" stroke-width="1.1"/><circle cx="97" cy="66" r="4.6" fill="none" stroke="#ffd98a" stroke-width="1.2"/></g></g><g class="echo-ching">${[[87, 58, .5], [108, 60, .42], [100, 50, .36]].map(([x, y, s]) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -5 C.7 -.7 .7 -.7 5 0 C.7 .7 .7 .7 0 5 C-.7 .7 -.7 .7 -5 0 C-.7 -.7 -.7 -.7 0 -5 Z" fill="#ffd98a"/>`).join("")}</g>${mitt(96, 84)}</g>`;
  } else if (acc === "hivis") {
    // Foreman: hi-vis vest and a bright headset; points the shift where to go, radios it in, and ticks off the tally
    const panel = s => `<path d="M${50 + s * 35} 50 C${50 + s * 30} 47 ${50 + s * 22} 46 ${50 + s * 16} 47 L${50 + s * 18} 93 C${50 + s * 24} 93 ${50 + s * 30} 90 ${50 + s * 34} 86 Z" fill="#ff8a3d" stroke="#e06a1f" stroke-width=".9"/><path d="M${50 + s * 34.6} 64 L${50 + s * 16.7} 64 L${50 + s * 16.9} 68.5 L${50 + s * 34.5} 68.5 Z M${50 + s * 34.3} 76 L${50 + s * 17.2} 76 L${50 + s * 17.4} 80.5 L${50 + s * 34.2} 80.5 Z" fill="#fff3a8"/>`;
    accIn = panel(-1) + panel(1) +
      `<path d="M3 24 C2 -8 98 -8 97 24" stroke="#1f86b0" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M3 24 C2 -8 98 -8 97 24" stroke="#4fd2ff" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M16 3 C32 -6 68 -6 84 3" stroke="#fff" stroke-opacity=".6" stroke-width="1" fill="none" stroke-linecap="round"/>` +
      `<rect x="-3" y="15.5" width="11" height="17" rx="5" fill="#4fd2ff" stroke="#1f86b0" stroke-width="1.3"/><rect x="92" y="15.5" width="11" height="17" rx="5" fill="#4fd2ff" stroke="#1f86b0" stroke-width="1.3"/><path d="M-.5 19 V28 M100.5 19 V28" stroke="#fff" stroke-opacity=".6" stroke-width="1.2" stroke-linecap="round"/>` +
      `<path d="M3 31 C2 46 12 51 22 50" stroke="#1f86b0" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M3 31 C2 46 12 51 22 50" stroke="#4fd2ff" stroke-width="1.8" fill="none" stroke-linecap="round"/><ellipse class="echo-mic" cx="24.5" cy="50" rx="3.8" ry="3.2" fill="#ffd23f" stroke="#d98a12" stroke-width=".8"/>` +
      `<g class="echo-hand-r"><g transform="rotate(8 99 68)"><rect x="88" y="54" width="22" height="28" rx="2" fill="#c79a5b" stroke="#9c7440"/><rect x="90.5" y="58" width="17" height="21.5" rx="1" fill="#fbfaff"/><rect x="94" y="52" width="10" height="5" rx="1.5" fill="#cfd6e4" stroke="#8a93a8" stroke-width=".7"/><text x="99" y="63.6" text-anchor="middle" font-size="4.6" font-weight="900" fill="#211a32" textLength="13" lengthAdjust="spacingAndGlyphs">TOKENS</text>${[0, 1, 2].map(i => `<path class="echo-chk echo-chk${i + 1}" d="M92.4 ${(67.4 + i * 4.2).toFixed(1)} l1.6 1.6 l3 -3" stroke="#2fb87a" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M98.6 ${(68.3 + i * 4.2).toFixed(1)} H105.4" stroke="#cfc6f5" stroke-width="1.1"/>`).join("")}</g>${mitt(95, 83)}</g>`;
    accExtra = `<g class="echo-radio">${[0, 1, 2].map(i => `<path style="animation-delay:${(i * .09).toFixed(2)}s" d="M${-6 - i * 4} ${16 - i * 2} Q${-10 - i * 5} 24 ${-6 - i * 4} ${32 + i * 2}" stroke="#4fd2ff" stroke-width="1.6" fill="none" stroke-linecap="round"/>`).join("")}</g>`;
  } else if (acc === "cubes") {
    // Conjurer: passes the namesakes from fin to fin by telekinesis. Each neon cube appears at the right fin, floats up
    // and over Echo's head and settles into the left fin, oldest first: Turing, Ampere, Hopper, Blackwell, Rubin.
    // each cube: initial, year, neon color, and the bright core its label glows with
    const CUBES = [["T", "2018", "#3ee69a", "#c4f8dd"], ["A", "2020", "#74b4ff", "#d6e8ff"], ["H", "2022", "#4fe6d8", "#c8f8f3"], ["B", "2024", "#a48dff", "#e1daff"], ["R", "2026", "#ff9a7e", "#ffd9cd"]];
    const LB = `font-family="Big Shoulders Text, Arial Narrow, sans-serif"`, LD = `font-family="Big Shoulders Display, Arial Narrow, sans-serif"`;
    // a see-through cube: tinted glass faces, the hidden edges faint behind, neon edges in front
    const FRONT = "M-7.5 -7.5 H7.5 V7.5 H-7.5 Z", TOP = "M-7.5 -7.5 L-3.5 -11.5 H11.5 L7.5 -7.5 Z", SIDE = "M7.5 -7.5 L11.5 -11.5 V3.5 L7.5 7.5 Z";
    const EDGES = "M-7.5 -7.5 H7.5 V7.5 H-7.5 Z M-7.5 -7.5 L-3.5 -11.5 H11.5 V3.5 L7.5 7.5 M7.5 -7.5 L11.5 -11.5";
    const cube = (L, yr, c) => `<path d="M-3.5 -11.5 V3.5 H11.5 M-3.5 3.5 L-7.5 7.5" fill="none" stroke="${c}" stroke-opacity=".35" stroke-width=".6" stroke-dasharray="1.2 1"/>` +
      `<path d="${SIDE}" fill="${c}" fill-opacity=".08"/><path d="${TOP}" fill="${c}" fill-opacity=".16"/><path d="${FRONT}" fill="${c}" fill-opacity=".08"/>` +
      `<path d="${EDGES}" fill="none" stroke="${c}" stroke-opacity=".35" stroke-width="2.6" stroke-linejoin="round"/><path d="${EDGES}" fill="none" stroke="${c}" stroke-width="1" stroke-linejoin="round"/>` +
      "";
    // the label stays crisp outside the glow filter, with a soft halo of its own
    const label = (L, yr, c, core) => `<text y="2.8" text-anchor="middle" ${LD} font-size="10.5" font-weight="900" fill="${core}" stroke="${c}" stroke-opacity=".55" stroke-width="2" paint-order="stroke">${L}</text><text y="6.5" text-anchor="middle" ${LB} font-size="3.2" font-weight="800" fill="${core}" stroke="${c}" stroke-opacity=".4" stroke-width=".8" paint-order="stroke">${yr}</text>`;
    accDefs = `<radialGradient id="${k}mg"><stop offset="0" stop-color="#bff7f1" stop-opacity=".95"/><stop offset=".45" stop-color="#3fd6c8" stop-opacity=".45"/><stop offset="1" stop-color="#3fd6c8" stop-opacity="0"/></radialGradient>` +
      CUBES.map(([, , c], i) => `<radialGradient id="${k}g${i}"><stop offset="0" stop-color="${c}" stop-opacity=".55"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join("");
    // both fins glow: the right one conjures each cube, the left one catches it
    accIn = `<g class="echo-hand-r"><circle class="xcj-tip" cx="95" cy="84" r="9" fill="url(#${k}mg)"/></g><g class="echo-hand-l"><circle class="xcj-tip xcj-tip-l" cx="5" cy="84" r="9" fill="url(#${k}mg)"/></g>`;
    accExtra = `<g class="xcj-ring"><ellipse cx="101" cy="74" rx="9" ry="9" fill="none" stroke="#3fd6c8" stroke-width="1"/></g>` +
      CUBES.map(([L, yr, c, core], i) => `<g class="xcj-c xcj-c${i}"><g transform="scale(.86)"><circle class="xcj-aura" cx="2" cy="-2" r="15" fill="url(#${k}g${i})"/><g class="xcj-neon" style="--c:${c}">${cube(L, yr, c)}</g>${label(L, yr, c, core)}</g></g>` +
        [0, 1].map(j => `<g class="xcj-t xcj-t${i}-${j}"><circle r="${1.3 - j * .4}" fill="${c}"/></g>`).join("")).join("") +
      `<g class="xcj-catch">${spark(-4, 70, .5, "#bff7f1", 0)}${spark(4, 64, .36, "#fff", .2)}${spark(-10, 78, .3, "#a48dff", .4)}</g>`;
  } else if (acc === "claw") {
    // Claw: the whole right arm is a lobster claw; crab-shuffles, raises the claw, and snaps twice; antennae twitch while the agent types
    hideFinR = true;
    accIn = `<g class="echo-ant-l"><path d="M38 3 C34 -8 26 -14 18 -16" stroke="#ff6b80" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="18" cy="-16" r="2.4" fill="#ff6b80"/></g><g class="echo-ant-r"><path d="M62 3 C66 -8 74 -14 82 -16" stroke="#ff6b80" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="82" cy="-16" r="2.4" fill="#ff6b80"/></g>` +
      `<g class="echo-claw-arm"><path d="M90 50 C99 52 106 49 107 41 L107.5 29" stroke="#c94a5e" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M90 50 C99 52 106 49 107 41 L107.5 29" stroke="#ff6b80" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M98.6 46.4 l-1.4 6.2 M103 39.4 l6.4 -.4" stroke="#c94a5e" stroke-width="1.3" stroke-linecap="round"/><g transform="translate(104.5 15) rotate(10)"><path class="echo-pincer" d="M-2.4 0 C-8.6 -5 -9 -15 -3.6 -23.5 C-2 -16 -.6 -8.4 1.8 -1.4 Z" fill="#ff8a9a" stroke="#c94a5e" stroke-width=".9" stroke-linejoin="round"/><path d="M-6 13 C-11 9 -10 1 -3.5 -1 C1 -2.4 5 -8 6.4 -24.6 C11.4 -17 13 -6 10.6 3 C9 10.4 1.6 16.6 -6 13 Z" fill="#ff6b80" stroke="#c94a5e" stroke-width=".9" stroke-linejoin="round"/><path d="M4.6 -6 l-2.2 -.4 M5.6 -12 l-2.2 -.2 M6 -18 l-2 0" stroke="#c94a5e" stroke-width="1" stroke-linecap="round"/><ellipse cx="2" cy="5" rx="3.4" ry="2" fill="#fff" opacity=".45" transform="rotate(-40 2 5)"/><g class="echo-snapfx" stroke="#ffd98a" stroke-width="1.5" stroke-linecap="round"><path d="M1 -28 V-33 M-4.6 -27 L-7.4 -31 M6.6 -27 L9.4 -31"/></g></g></g>`;
    accExtra = `<g transform="translate(-9 32)"><rect x="-8.5" y="-6.5" width="17" height="13" rx="4.5" fill="#4fd2ff"/><path d="M-4 6.4 L-6.4 10.6 L.4 6.4" fill="#4fd2ff"/>${[-4, 0, 4].map((x, i) => `<circle class="echo-type" style="animation-delay:${(i * .15).toFixed(2)}s" cx="${x}" cy="0" r="1.25" fill="#211a32"/>`).join("")}</g>`;
  } else if (acc === "baton") {
    // Relay: sprints with the baton actually in hand, pumping both fins, and reaches it forward for the hand-off every few strides
    accIn = `<g class="echo-hand-r"><g transform="translate(97 80) rotate(28)"><rect x="-4.2" y="-17" width="8.4" height="34" rx="4.2" fill="#ffb23f" stroke="#d98a12" stroke-width=".8"/><path d="M-4.2 -9 H4.2 M-4.2 9 H4.2" stroke="#fff" stroke-opacity=".8" stroke-width="1.6"/></g><g class="echo-passfx" stroke="#ffd98a" stroke-width="1.6" stroke-linecap="round"><path d="M108 58 l4 -4 M110.6 63.4 h5.6 M104.4 55.2 v-5.4"/></g>${mitt(95.5, 82)}</g>`;
    accExtra = `<g transform="translate(-6 4)"><rect x="-2" y="-14" width="4" height="4" rx="1" fill="#cfc6f5"/><circle r="9" fill="#fbfaff" stroke="#9b83ff" stroke-width="1.4"/><g class="echo-spin" style="animation-duration:2s"><circle r="6.5" fill="none"/><path d="M0 0 V-6.5" stroke="#ff6b80" stroke-width="1.4" stroke-linecap="round"/></g><circle r="1.3" fill="#211a32"/></g>` +
      [[-24, 46, 17, "#4fd2ff", 0], [-20, 62, 13, "#ff6b80", .1], [-17, 78, 10, "#fbfaff", .2]].map(([x, y, w, c, d]) => `<rect class="echo-speed" style="animation-delay:${d}s" x="${x}" y="${y}" width="${w}" height="2.6" rx="1.3" fill="${c}"/>`).join("") +
      [[6, 104, 0], [16, 107, .25]].map(([x, y, d]) => `<circle class="echo-dust" style="animation-delay:${d}s" cx="${x}" cy="${y}" r="4" fill="#cfc6f5"/>`).join("");
  } else if (acc === "bitflip") {
    // Bit flip: stands on a memory chip while a hammer pounds the next row; a bit flips, Echo gets flipped with it,
    // lands dizzy, slaps a bandage on the bit, and the red glows straight through. Silicon can't be patched.
    const cells = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<rect x="${-3 + i * 11}" y="104.5" width="8.6" height="8.6" rx="1.2" fill="#30234d"/><text x="${1.3 + i * 11}" y="111.2" text-anchor="middle" font-family="Big Shoulders Text, Arial Narrow, sans-serif" font-size="6.6" font-weight="800" fill="#8de8df" fill-opacity=".75">0</text>`).join("");
    accBack = `<path d="M-12 99 H112 L108.5 103 H-8.5 Z" fill="#3a2d63"/><rect x="-8.5" y="103" width="117" height="11.5" rx="2" fill="#1b1530" stroke="#4a3f86"/>${cells}` +
      [-4, 5, 14, 23, 32, 41, 50, 59, 68, 77, 86, 95, 104].map(x => `<rect x="${x}" y="114.5" width="3" height="2.2" fill="#9fb3c4"/>`).join("") +
      `<ellipse cx="50" cy="100.5" rx="30" ry="2.2" fill="#000" opacity=".35"/>`;
    accIn = `<g transform="translate(50 -9) scale(1 .34)"><g class="xbf-orbit">${[0, 120, 240].map(a => `<path transform="rotate(${a}) translate(30 0)" d="M0 -6 L1.6 -1.6 L6 0 L1.6 1.6 L0 6 L-1.6 1.6 L-6 0 L-1.6 -1.6 Z" fill="#ffd98a"/>`).join("")}</g></g>`;
    accExtra = `<g class="xbf-one"><rect x="74" y="104.5" width="8.6" height="8.6" rx="1.2" fill="#5a1e2e" stroke="#ff6b80" stroke-width=".9"/><text x="78.3" y="111.2" text-anchor="middle" font-family="Big Shoulders Text, Arial Narrow, sans-serif" font-size="6.6" font-weight="900" fill="#ff8a9a">1</text></g>` +
      `<g class="xbf-zap" stroke="#ff8a9a" stroke-width="1.5" stroke-linecap="round"><path d="M78 101 V95 M84 102 L88 97 M72 102 L68 97 M86 108 H92"/></g>` +
      `<g class="xbf-aid"><g transform="rotate(-24 78.3 108.8)"><rect x="70.3" y="105.6" width="16" height="6.4" rx="3.2" fill="#ffd9b8" stroke="#d9a072" stroke-width=".6"/><rect x="75.6" y="105.6" width="5.4" height="6.4" fill="#f2c096"/></g></g>` +
      `<rect class="xbf-glow" x="73" y="103.5" width="10.6" height="10.6" rx="2" fill="#ff6b80"/>` +
      `<g class="xbf-ham"><path d="M-13 70 L-5 96" stroke="#9c7440" stroke-width="2.6" stroke-linecap="round"/><g transform="rotate(-20 -5 96)"><rect x="-13" y="92" width="16" height="8" rx="2" fill="#9fb3c4" stroke="#7d94a8"/><rect x="-6" y="92" width="2.4" height="8" fill="#7d94a8"/></g></g>` +
      `<g class="xbf-bang" stroke="#d4e3f0" stroke-width="1.3" stroke-linecap="round"><path d="M-12 104 l-3 3 M-2 104 l2 4 M-7 106 v4"/></g>`;
  } else if (acc === "payday") {
    // Payday: crouches, leaps and snatches a paper-plane paycheck out of the air, lands, and shows off the check as coins pop
    const plane = `<path d="M0 6 L28 0 L9 9 Z" fill="#fbfaff" stroke="#cfc6f5" stroke-width=".7" stroke-linejoin="round"/><path d="M9 9 L28 0 L11 14 Z" fill="#e2dbf6" stroke="#cfc6f5" stroke-width=".7" stroke-linejoin="round"/><path d="M3 6.2 L20 2.6" stroke="#2fb87a" stroke-width="1.6"/>`;
    accIn = `<g class="xpd-held"><g transform="translate(36 -16) rotate(-8)">${plane}</g></g>` +
      `<g class="xpd-check"><g transform="rotate(-6 50 70)"><rect x="25" y="57" width="50" height="27" rx="2.4" fill="#fbfaff" stroke="#cfc6f5"/><rect x="25" y="57" width="50" height="6" rx="2" fill="#2fb87a"/><text x="29" y="62.2" font-family="Big Shoulders Text, Arial Narrow, sans-serif" font-size="4.8" font-weight="900" fill="#fff" letter-spacing=".6">PAYCHECK</text>` +
      `<text x="29" y="75" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-size="11" font-weight="900" fill="#211a32">$</text><path d="M37 72.5 H70 M37 77.5 H58" stroke="#b8a6ff" stroke-width="1.4" stroke-linecap="round"/><path d="M58 80.5 q3 -4 6 0 t6 0" stroke="#4f7fd6" stroke-width="1" fill="none"/></g></g>`;
    accExtra = `<g class="xpd-fly"><g class="xpd-path">${plane}</g></g>` +
      `<path class="xpd-trail" d="M-14 36 Q14 2 40 -10" stroke="#d4e3f0" stroke-opacity=".45" stroke-width="1.2" stroke-dasharray="2 3" fill="none"/>` +
      [[30, 54, 0], [68, 50, .12], [50, 44, .24]].map(([x, y, d]) => `<g class="xpd-coin" style="animation-delay:${d}s"><circle cx="${x}" cy="${y}" r="4.2" fill="#ffc566" stroke="#d98a12" stroke-width=".8"/><path d="M${x} ${y - 2.2} V${y + 2.2}" stroke="#d98a12" stroke-width=".9"/></g>`).join("") +
      spark(10, 30, .55, "#8de8df", 0) + spark(92, 24, .5, "#fff", .4);
  } else if (acc === "pounce") {
    // Laser chaser: stalks a red dot like a cat, wiggles, pounces, misses when it zips up the wall, and looks up, baffled
    accExtra = `<g class="xlc-dot"><circle r="10" fill="#ff6b6b" opacity=".14"/><circle r="5.6" fill="#ff6b6b" opacity=".4"/><circle r="2.8" fill="#ffe1e1"/></g>` +
      `<text class="xlc-q" x="84" y="2" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-size="17" font-weight="900" fill="#d4e3f0">?</text>` +
      `<g class="xlc-fx" stroke="#d4e3f0" stroke-opacity=".7" stroke-width="1.4" stroke-linecap="round"><path d="M-6 66 h10 M-10 78 h12 M-4 90 h8"/></g>`;
  } else if (acc === "keynote") {
    // Keynote chef: a black leather jacket worn open, green oven mitts and a sheet pan of GPUs fresh out of the oven (the 2020
    // teaser where a DGX A100 came out of a kitchen oven). Steam rises, cameras flash, and Echo does a little ta-da.
    // The jacket follows Echo's outline and the fins are drawn as leather sleeves (see .echo-keynote in the CSS).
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
    // Loop runner: runs in a hamster wheel while coins ride the rim around and around, and keeps glancing at the EXIT sign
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
    // Mocap: in a motion-capture suit, folding laundry for the camera while the hours counter climbs
    const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#eafcff" stroke="#3fd6c8" stroke-width="1.1"/>`;
    accIn = `<path d="M50 3 L50 40 M50 40 L13 38 M50 40 L87 38 M50 40 L50 64 M50 64 L30 98 M50 64 L70 98" stroke="#3fd6c8" stroke-opacity=".55" stroke-width="1" stroke-dasharray="2 2" fill="none"/>` +
      dot(50, 3) + dot(50, 40) + dot(13, 38) + dot(87, 38) + dot(50, 64) + dot(30, 98) + dot(70, 98) +
      `<g class="echo-hand-l">${dot(4, 84)}</g><g class="echo-hand-r">${dot(96, 84)}</g>` +
      `<g class="xmo-towel"><rect x="14" y="66" width="72" height="30" rx="2" fill="#e9f0f6" stroke="#9fb3c4" stroke-width=".8"/><path d="M14 72 H86 M14 90 H86" stroke="#6aa8ff" stroke-width="2.6"/><path d="M50 66 V96" stroke="#9fb3c4" stroke-opacity=".5" stroke-dasharray="2 2"/></g>`;
    accExtra = `<g class="xmo-stack"><rect x="98" y="104" width="18" height="5" rx="1.4" fill="#e9f0f6" stroke="#9fb3c4" stroke-width=".7"/><rect x="99" y="99.4" width="17" height="5" rx="1.4" fill="#d4e3f0" stroke="#9fb3c4" stroke-width=".7"/><path d="M99 106.5 H116 M100 101.9 H116" stroke="#6aa8ff" stroke-width="1.2"/></g>` +
      `<path d="M-14 116 L-6 88 L2 116 M-6 88 V116" stroke="#7d94a8" stroke-width="1.6" fill="none"/><rect x="-15" y="76" width="18" height="12" rx="2.4" fill="#26303a" stroke="#9fb3c4" stroke-width=".9"/><circle cx="3.6" cy="82" r="4" fill="#0c1a2b" stroke="#6aa8ff" stroke-width="1.4"/><circle class="xmo-rec" cx="-11" cy="79.4" r="1.5" fill="#ff4d4d"/>` +
      `<path d="M-12 -18 h7 M-12 -18 v7 M112 -18 h-7 M112 -18 v7" stroke="#d4e3f0" stroke-opacity=".6" stroke-width="1.4" fill="none"/>` +
      `<circle class="xmo-rec" cx="-6" cy="-9" r="2" fill="#ff4d4d"/><text x="-2" y="-6.6" font-family="Big Shoulders Text, Arial Narrow, sans-serif" font-size="6.4" font-weight="900" fill="#ff8a9a">REC</text>` +
      `<text x="111" y="-6.6" text-anchor="end" font-family="Big Shoulders Text, Arial Narrow, sans-serif" font-size="5" font-weight="800" fill="#9fb3c4">HOURS</text>` +
      ["270K", "340K", "420K", "500K"].map((h, i) => `<text class="xmo-h xmo-h${i}" x="111" y="1.6" text-anchor="end" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-size="8.4" font-weight="900" fill="#8de8df">${h}</text>`).join("");
  } else if (acc === "stamp") {
    // Stamper: pulls the lever, the ASIC press slams down, and identical chips march off the belt, one per stroke
    const chip = (x, cls) => `<g class="${cls}"><rect x="${x - 9}" y="91" width="18" height="10" rx="1.4" fill="#1b1530" stroke="#6aa8ff" stroke-width=".9"/><rect x="${x - 4}" y="93.5" width="8" height="5" rx=".8" fill="#3fd6c8" fill-opacity=".85"/>${[-6, -2, 2, 6].map(d => `<rect x="${x + d - .7}" y="101" width="1.4" height="1.6" fill="#9fb3c4"/>`).join("")}</g>`;
    accBack = `<ellipse cx="22" cy="105" rx="28" ry="2.4" fill="#000" opacity=".3"/>`;
    accExtra = `<rect x="-14" y="103" width="130" height="6" rx="3" fill="#14283f" stroke="#3a5576" stroke-width=".8"/><path class="xst-belt" d="M-12 103.2 H114" stroke="#7d94a8" stroke-width="1.2" stroke-dasharray="4 4"/>${[-8, 20, 48, 76, 104].map(x => `<circle cx="${x}" cy="106" r="2" fill="#0c1a2b" stroke="#3a5576" stroke-width=".7"/>`).join("")}` +
      `<g class="xst-row">${chip(91, "xst-new")}${chip(60, "")}${chip(29, "")}${chip(-2, "xst-out")}</g>` +
      `<rect x="72" y="-6" width="5" height="92" rx="1.4" fill="#22384f" stroke="#3a5576"/><rect x="106" y="-6" width="5" height="92" rx="1.4" fill="#22384f" stroke="#3a5576"/><rect x="68" y="-12" width="47" height="9" rx="2" fill="#2d4a68" stroke="#6aa8ff" stroke-width=".9"/>` +
      `<g class="xst-ram"><rect x="87.5" y="-3" width="8" height="40" fill="#9fb3c4" stroke="#7d94a8"/><rect x="78" y="37" width="27" height="12" rx="2" fill="#3fd6c8" stroke="#1d8a7c"/><text x="91.5" y="45.6" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-size="7.4" font-weight="900" fill="#0c1a2b">ASIC</text></g>` +
      `<g class="xst-chunk" stroke="#d4e3f0" stroke-width="1.3" stroke-linecap="round"><path d="M76 86 l-5 -3 M107 86 l5 -3 M75 92 h-6 M108 92 h6"/></g>` +
      `<g class="xst-lever"><path d="M66 102 L60 72" stroke="#9fb3c4" stroke-width="2.6" stroke-linecap="round"/><circle cx="60" cy="71" r="3.6" fill="#f4977a"/></g><circle cx="66" cy="102" r="2.6" fill="#22384f" stroke="#9fb3c4"/>`;
  } else if (acc === "pacer") {
    // Cardiologist: listens to a TPU whose grid beats in a diagonal wave, an ECG keeping time on the monitor
    const cells = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) cells.push(`<rect class="xpc-c" style="animation-delay:${((r + c) * .1).toFixed(1)}s" x="${f1n(74.6 + c * 8.4)}" y="${f1n(65.6 + r * 8.4)}" width="7" height="7" rx="1.2"/>`);
    const ecg = "M65 2 H76 l2 -3 l2 3 H85 l2 4 l3 -16 l3 20 l2 -8 H99 l2 -3 l3 3 H111";
    accBack = `<ellipse cx="15" cy="108.5" rx="27" ry="2.4" fill="#000" opacity=".24"/><ellipse cx="89" cy="108.5" rx="24" ry="2.2" fill="#000" opacity=".22"/>`;
    // stethoscope in use: tips in his ears, metal tubes meeting under the visor, tubing out to the chestpiece on the chip
    const ss = `stroke-linecap="round" fill="none"`;
    accIn = `<path d="M8.4 43 C10 53 30 60 47.6 65.2 M91.6 43 C90 53 70 60 52.4 65.2" stroke="#7d94a8" stroke-width="2.6" ${ss}/><path d="M8.4 43 C10 53 30 60 47.6 65.2 M91.6 43 C90 53 70 60 52.4 65.2" stroke="#c9d6e2" stroke-width="1.3" ${ss}/>` +
      `<ellipse cx="7.4" cy="41.6" rx="2.6" ry="3" fill="#2b3b4f"/><ellipse cx="92.6" cy="41.6" rx="2.6" ry="3" fill="#2b3b4f"/><circle cx="50" cy="66" r="2.6" fill="#c9d6e2" stroke="#7d94a8" stroke-width="1"/>`;
    accExtra = `<g class="xpc-chip"><rect x="68" y="59" width="42" height="42" rx="4" fill="#0f3a40" stroke="#3fd6c8" stroke-width="1.2"/>${[0, 1, 2, 3].map(i => `<path d="M${74 + i * 9.5} 59 v-4 M${74 + i * 9.5} 101 v4 M68 ${65 + i * 9.5} h-4 M110 ${65 + i * 9.5} h4" stroke="#9fb3c4" stroke-width="1.4"/>`).join("")}${cells.join("")}</g>` +
      `<path d="M28 82.4 C29 92 48 96 62 91.6 C70 89 75 85.6 78.6 82.6" stroke="#2b3b4f" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M77.4 83.4 L80.6 81.2" stroke="#7d94a8" stroke-width="2.6" stroke-linecap="round"/><circle cx="84" cy="80" r="5.6" fill="#d4e3f0" stroke="#7d94a8" stroke-width="1.3"/><circle cx="84" cy="80" r="3.2" fill="none" stroke="#9fb3c4" stroke-width=".9"/>` +
      `<g><rect x="61" y="-18" width="53" height="31" rx="3" fill="#050b14" stroke="#22405c"/><path d="${ecg}" stroke="#3fd6c8" stroke-opacity=".28" stroke-width="1.4" fill="none"/><path class="xpc-ecg" pathLength="100" d="${ecg}" stroke="#8de8df" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="64" y="-10" font-family="Big Shoulders Text, Arial Narrow, sans-serif" font-size="6" font-weight="800" fill="#3fd6c8">♥ 16,384</text><path d="M88 13 V20" stroke="#22405c" stroke-width="2"/></g>`;
  } else if (acc === "hurdle") {
    // Hurdler: clears the low Phase I hurdle in stride, then meets Phase II, goes over backward, and sits there seeing stars
    const hurdle = (cls, h, c, label) => `<g class="${cls}"><g class="${cls}-tip"><path d="M0 110 V${110 - h} M30 110 V${110 - h}" stroke="#9fb3c4" stroke-width="1.8"/><rect x="-3" y="${108 - h}" width="36" height="6" rx="1" fill="${c}"/><path d="M5 ${108 - h} v6 M14 ${108 - h} v6 M23 ${108 - h} v6" stroke="#fff" stroke-opacity=".7" stroke-width="2"/><path d="M-4 110 h8 M26 110 h8" stroke="#9fb3c4" stroke-width="2"/>` +
      `<text x="15" y="${102 - h}" text-anchor="middle" font-family="Big Shoulders Text, Arial Narrow, sans-serif" font-size="6" font-weight="900" fill="${c}">${label}</text></g></g>`;
    accBack = `<path d="M-16 111 H116" stroke="#3a5576" stroke-width="1.6"/><path class="xhu-lane" d="M-16 115 H116" stroke="#d4e3f0" stroke-opacity=".35" stroke-width="1.4" stroke-dasharray="8 8"/><ellipse class="xhu-shadow" cx="44" cy="110.6" rx="26" ry="2.4" fill="#000" opacity=".3"/>`;
    accIn = `<g transform="translate(50 -6) scale(1 .34)"><g class="xbf-orbit xhu-stars">${[0, 120, 240].map(a => `<path transform="rotate(${a}) translate(30 0)" d="M0 -6 L1.6 -1.6 L6 0 L1.6 1.6 L0 6 L-1.6 1.6 L-6 0 L-1.6 -1.6 Z" fill="#ffd98a"/>`).join("")}</g></g>`;
    accExtra = hurdle("xhu-h1", 14, "#3fd6c8", "PHASE I") + hurdle("xhu-h2", 44, "#f4977a", "PHASE II") +
      `<text class="xhu-ok" x="38" y="44" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-size="13" font-weight="900" fill="#3fd6c8">✓</text>`;
  } else if (acc === "surf") {
    // Market maker, surfing the odds: rides the tip of a live YES price as it climbs and drops, and the quote rides along
    const P = [92, 78, 86, 68, 76, 88], f = X => { const m = ((X % 132) + 132) % 132, i = Math.floor(m / 22); return P[i] + (P[(i + 1) % 6] - P[i]) * (m - i * 22) / 22; };
    const pts = []; for (let X = -22; X <= 198; X += 22) pts.push([X, f(X)]);
    const line = "M" + pts.map(p => p.join(" ")).join(" L");
    accDefs = `<clipPath id="${k}sc"><rect x="-16" y="-22" width="67" height="138"/></clipPath><linearGradient id="${k}sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3fd6c8" stop-opacity=".3"/><stop offset="1" stop-color="#3fd6c8" stop-opacity="0"/></linearGradient>`;
    const lab = `font-family="Big Shoulders Text, Arial Narrow, sans-serif" font-size="6" font-weight="800" fill="#7d94a8" text-anchor="end"`;
    accBack = `<path d="M-16 72.7 H116 M-16 81 H116 M-16 89.3 H116" stroke="#22405c" stroke-width=".8" stroke-dasharray="3 3"/><text x="115" y="70.7" ${lab}>80¢</text><text x="115" y="79" ${lab}>70¢</text><text x="115" y="87.3" ${lab}>60¢</text>` +
      `<g clip-path="url(#${k}sc)"><g class="xsf-line"><path d="${line} V118 H-22 Z" fill="url(#${k}sg)"/><path d="${line}" stroke="#3fd6c8" stroke-width="2.2" fill="none" stroke-linejoin="round"/>${pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#8de8df"/>`).join("")}</g></g>`;
    accUnder = `<path d="M-4 112 Q50 103 104 112 Q50 119 -4 112 Z" fill="#6aa8ff" stroke="#2b4fa0" stroke-width="1.4"/><path d="M6 111.4 Q50 106 94 111.4" stroke="#fbfaff" stroke-opacity=".7" stroke-width="2" fill="none"/>`;
    accIn = `<g transform="translate(50 -22)"><path d="M0 12 V22" stroke="#3fd6c8" stroke-opacity=".6" stroke-width="1.6"/><rect x="-33" y="-12" width="66" height="24" rx="3.4" fill="#fbfaff" stroke="#3fd6c8" stroke-width="1.6"/><text x="-28" y="4.4" font-family="Big Shoulders Text, Arial Narrow, sans-serif" font-size="10" font-weight="900" fill="#1d8a5c">YES</text>` +
      ["64¢", "86¢", "76¢", "62¢", "57¢", "74¢", "64¢"].map((p, i) => `<text class="xsf-p xsf-p${i}" x="16" y="7" text-anchor="end" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-size="19" font-weight="900" fill="#211a32">${p}</text>`).join("") +
      `<path class="xsf-up" d="M19 2 l4.4 -5.6 l4.4 5.6" stroke="#2fb87a" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path class="xsf-dn" d="M19 -3.6 l4.4 5.6 l4.4 -5.6" stroke="#f4977a" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  } else if (acc === "rc") {
    // Driver, by remote: the "1st prompt" is the controller. Echo works the sticks, and the little car laps it wherever it's steered.
    const car = cls => `<g class="${cls}"><g class="xrc-x"><g class="xrc-z"><ellipse cx="0" cy="6.6" rx="15" ry="2.3" fill="#000" opacity=".35"/><g class="xrc-dir">` +
      `<path d="M19 -2 h9 M18 2.6 h12" stroke="#d4e3f0" stroke-opacity=".6" stroke-width="1.2" stroke-linecap="round"/>` +
      `<path d="M-15 2.4 Q-15 -3.6 -8.6 -4.6 L-3 -9.4 H5.4 L9.6 -4.6 H13 Q15.6 -4.6 15.6 -.6 V3.4 H-15 Z" fill="#3fd6c8" stroke="#1d8a7c" stroke-width=".9"/><path d="M-1.6 -8.4 H5 L7.8 -4.8 H-5 Z" fill="#0c1a2b"/>` +
      `<path d="M11 -9 h5.6 v2.2 h-5.6 Z M13 -6.8 v2.2" stroke="#f4977a" stroke-width="1.2" fill="#f4977a"/><circle cx="-8" cy="3.6" r="3.6" fill="#0d141c" stroke="#7d94a8"/><circle cx="9" cy="3.6" r="3.6" fill="#0d141c" stroke="#7d94a8"/></g></g></g></g>`;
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
    // Bookkeeper: hugs a ledger with a combination strap. It dials the code, the strap swings free, the cover opens on a
    // glow, agents' slips fly in and become new rows, and it shuts and locks again. The record is the moat.
    accDefs = `<radialGradient id="${k}bg" cx="50%" cy="60%" r="55%"><stop offset="0" stop-color="#3fd6c8" stop-opacity=".55"/><stop offset="1" stop-color="#3fd6c8" stop-opacity="0"/></radialGradient>`;
    const slip = cls => `<g class="xbk-slip ${cls}"><path d="M-6 -4 h12 v8 h-12 Z" fill="#fbfaff" stroke="#9fb3c4" stroke-width=".6"/><path d="M-3.6 -1.4 h7.2 M-3.6 1.4 h4.6" stroke="#3fd6c8" stroke-width="1"/></g>`;
    accIn = `<ellipse class="xbk-glow" cx="50" cy="56" rx="40" ry="34" fill="url(#${k}bg)"/>` +
      `<rect x="21" y="45" width="58" height="54" rx="3" fill="#1d1534" stroke="#d4e3f0" stroke-width="1"/><rect x="23.4" y="47.4" width="53.2" height="49.2" fill="#e9f0f6"/><path d="M50 47.4 V96.6" stroke="#9fb3c4" stroke-width=".8"/>` +
      `<text x="36.6" y="55" text-anchor="middle" font-family="Big Shoulders Text, Arial Narrow, sans-serif" font-size="4.6" font-weight="900" fill="#7d94a8" letter-spacing=".4">LEDGER</text>` +
      `<path d="M27 61 H46 M27 67 H44 M27 73 H46 M27 79 H42 M27 85 H45 M27 91 H40" stroke="#9fb3c4" stroke-width="1.1" stroke-linecap="round"/>` +
      [61, 69, 77].map((y, i) => `<g class="xbk-row xbk-row${i}"><circle cx="56" cy="${y}" r="2" fill="#6aa8ff"/><path d="M60 ${y} H72" stroke="#1d8a7c" stroke-width="1.3" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1"/></g>`).join("") +
      [0, 1, 2, 3].map(i => `<rect class="xbk-fly xbk-fly${i}" x="${30 + i * 12}" y="60" width="3.4" height="2.4" rx=".6" fill="#8de8df"/>`).join("") +
      `<g class="xbk-cover"><g class="xbk-out"><rect x="21" y="45" width="58" height="54" rx="3" fill="#2a1f4a" stroke="#d4e3f0" stroke-width="1"/><rect x="25" y="49" width="50" height="46" rx="2" fill="none" stroke="#c79a5b" stroke-opacity=".6" stroke-width=".8"/>` +
      `<path d="M21 52 L28 45 M79 52 L72 45 M21 92 L28 99 M79 92 L72 99" stroke="#c79a5b" stroke-width="2"/><text x="44" y="64" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-size="10" font-weight="900" fill="#c79a5b" letter-spacing=".6">LEDGER</text><path d="M32 69 H56" stroke="#c79a5b" stroke-opacity=".6"/></g>` +
      `<g class="xbk-inside"><rect x="21" y="45" width="58" height="54" rx="3" fill="#3a2d63" stroke="#d4e3f0" stroke-width="1"/><rect x="24" y="48" width="52" height="48" rx="2" fill="#2a1f4a"/></g></g>` +
      `<g class="xbk-strap"><rect x="58" y="66" width="26" height="15" rx="3.4" fill="#7d94a8" stroke="#22405c"/><g class="xbk-dial"><circle cx="68" cy="73.5" r="6" fill="#c79a5b" stroke="#8a6a3a"/>${[0, 60, 120, 180, 240, 300].map(a => `<path transform="rotate(${a} 68 73.5)" d="M68 68.4 V69.8" stroke="#3a2a10" stroke-width=".9"/>`).join("")}<path d="M68 70 V73.5" stroke="#3a2a10" stroke-width="1.4" stroke-linecap="round"/></g><circle cx="81" cy="73.5" r="1.6" fill="#22405c"/></g>`;
    accExtra = slip("xbk-s0") + slip("xbk-s1") + `<g class="xbk-fx">${spark(84, 58, .6, "#8de8df", 0)}${spark(16, 50, .5, "#fff", .3)}</g>`;
  } else if (acc === "assemble") {
    // Builder: wrench in fin, Echo bolts a humanoid together from EV parts: motor legs, a battery torso, arms, a camera head.
    // It snaps together in seconds and boots up... and then just stands there, thinking. Building the body is the easy part.
    accBack = `<ellipse cx="20" cy="110.6" rx="22" ry="2.6" fill="#000" opacity=".3"/><ellipse class="xas-sh" cx="85" cy="111.4" rx="20" ry="2.4" fill="#000" opacity=".3"/>`;
    accIn = `<g class="echo-hand-r">${mitt(95, 85, 20)}<g transform="translate(94 90) rotate(-30)"><rect x="-1.7" y="0" width="3.4" height="17" rx="1.4" fill="#9fb3c4" stroke="#7d94a8" stroke-width=".5"/><path d="M-5 17 a5.4 5.4 0 1 0 10 0 l-2.4 0 v3.4 h-5.2 v-3.4 Z" fill="#9fb3c4" stroke="#7d94a8" stroke-width=".5"/></g></g>`;
    accExtra = `<g class="xas-p xas-p0"><rect x="72" y="84" width="26" height="6" rx="2" fill="#7d94a8" stroke="#22405c"/>${[78.5, 91.5].map(x => `<rect x="${x - 3.6}" y="90" width="7.2" height="17" rx="2.6" fill="#9fb3c4" stroke="#22405c"/><circle cx="${x}" cy="98" r="3.2" fill="#3fd6c8" stroke="#14283f"/><rect x="${x - 6.6}" y="106" width="13.2" height="5.4" rx="2.4" fill="#22384f" stroke="#6aa8ff" stroke-width=".7"/>`).join("")}</g>` +
      `<g class="xas-p xas-p2">${[64.5, 105.5].map(x => `<rect x="${x - 3.4}" y="55" width="6.8" height="24" rx="2.8" fill="#9fb3c4" stroke="#22405c"/><path d="M${x - 2.8} 79 l-1.6 4.6 M${x + 2.8} 79 l1.6 4.6" stroke="#d4e3f0" stroke-width="2" stroke-linecap="round"/>`).join("")}</g>` +
      `<g class="xas-p xas-p1"><rect x="69" y="52" width="32" height="33" rx="4" fill="#22384f" stroke="#6aa8ff" stroke-width="1.1"/>${[0, 1, 2, 3].map(i => `<rect x="${73.4 + i * 6.4}" y="63" width="4.6" height="17" rx="1" fill="#3fd6c8" fill-opacity=".85"/>`).join("")}<text x="85" y="60.4" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-size="6.6" font-weight="900" fill="#8de8df">EV BATTERY</text></g>` +
      `<g class="xas-p xas-p3"><g class="xas-head"><rect x="81" y="48" width="8" height="5" fill="#7d94a8"/><rect x="73" y="30" width="24" height="19" rx="6" fill="#9fb3c4" stroke="#7d94a8"/><rect x="76" y="34.4" width="18" height="10" rx="3" fill="#0c1a2b"/><circle class="xas-eye" cx="85" cy="39.4" r="3"/></g></g>` +
      `<g class="xas-spin"><circle cx="85" cy="18" r="5.4" fill="none" stroke="#3a5576" stroke-width="1.8"/><g class="xas-spinr"><path d="M85 12.6 a5.4 5.4 0 0 1 5.4 5.4" stroke="#8de8df" stroke-width="1.8" fill="none" stroke-linecap="round"/></g></g>` +
      `<text class="xas-q" x="85" y="23" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-size="18" font-weight="900" fill="#d4e3f0">?</text>`;
  } else if (acc === "launch") {
    // Fab tech: mission patch on, in cleanroom gloves and booties; a finished chip goes into the rocket's payload bay,
    // the countdown lights, liftoff, and Echo waves it up to orbit while the next rocket rolls out
    const chip = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-7" y="-7" width="14" height="14" rx="1.6" fill="#1b2a40" stroke="#6aa8ff" stroke-width=".9"/><rect x="-3.6" y="-3.6" width="7.2" height="7.2" rx="1" fill="#3fd6c8"/>${[-4, 0, 4].map(d => `<path d="M${d} -7 V-9 M${d} 7 V9 M-7 ${d} H-9 M7 ${d} H9" stroke="#9fb3c4" stroke-width=".9"/>`).join("")}</g>`;
    const glove = (x, y, r = -20) => `<ellipse cx="${x}" cy="${y}" rx="5.2" ry="5.8" transform="rotate(${r} ${x} ${y})" fill="#eef4f8" stroke="#cfd6e6" stroke-width=".8"/>`;
    accIn = `<ellipse cx="28" cy="101.5" rx="16" ry="7.6" fill="#f4f7fd" stroke="#cfd6e6"/><ellipse cx="72" cy="101.5" rx="16" ry="7.6" fill="#f4f7fd" stroke="#cfd6e6"/>` +
      `<g transform="translate(71 62)"><circle r="7.4" fill="#14283f" stroke="#9fb3c4" stroke-width="1"/><path d="M0 -4.6 C2 -2.6 2 1.6 1.6 3.2 H-1.6 C-2 1.6 -2 -2.6 0 -4.6 Z" fill="#eef4f8"/><path d="M-4.6 2.4 Q0 -3.4 5 -1" stroke="#3fd6c8" stroke-width=".9" fill="none"/></g>` +
      `<g class="echo-hand-l">${glove(4.5, 82, 20)}</g><g class="echo-hand-r"><g class="xlf-held">${chip(99, 74, .78)}</g>${glove(95.5, 82)}</g>`;
    accExtra = `<rect x="74" y="100" width="40" height="6" rx="2" fill="#22405c" stroke="#3a5576" stroke-width=".8"/><path d="M80 100 V86 M108 100 V86" stroke="#3a5576" stroke-width="2"/>` +
      `<g class="xlf-pad">${[0, 1, 2].map(i => `<circle class="xlf-c xlf-c${i}" cx="${86 + i * 8}" cy="103" r="1.6"/>`).join("")}</g>` +
      `<g class="xlf-rocket"><g class="xlf-flame"><path d="M89 96 Q94 116 99 96 Z" fill="#f4977a"/><path d="M91.5 96 Q94 108 96.5 96 Z" fill="#fff"/></g>` +
      `<path d="M94 40 C101 48 103 60 103 72 V94 H85 V72 C85 60 87 48 94 40 Z" fill="#eef4f8" stroke="#9fb3c4" stroke-width=".9"/><path d="M85 82 L79 96 H85 Z M103 82 L109 96 H103 Z" fill="#6aa8ff"/>` +
      `<rect x="88" y="60" width="12" height="13" rx="1.6" fill="#0c1a2b" stroke="#7d94a8" stroke-width=".8"/><g class="xlf-in">${chip(94, 66.5, .62)}</g><rect class="xlf-door" x="88" y="60" width="12" height="13" rx="1.6" fill="#cfd6e6" stroke="#9fb3c4" stroke-width=".8"/>` +
      `<circle cx="94" cy="52" r="2.6" fill="#a6e9ff" stroke="#9fb3c4" stroke-width=".7"/><path d="M85 88 H103" stroke="#f4977a" stroke-width="2"/></g>` +
      [0, 1, 2].map(i => `<circle class="xlf-puff xlf-p${i}" cx="${86 + i * 8}" cy="104" r="4.5" fill="#cfd6e6"/>`).join("") +
      `<g class="xlf-fly">${chip(0, 0, .62)}</g>` +
      `<path class="xlf-star" d="M94 -16 C94.5 -12.5 94.5 -12.5 98 -12 C94.5 -11.5 94.5 -11.5 94 -8 C93.5 -11.5 93.5 -11.5 90 -12 C93.5 -12.5 93.5 -12.5 94 -16 Z" fill="#d4e3f0"/>`;
  } else if (acc === "slotin") {
    // Router: a router for a hat and a rack of models on its front; a new model parachutes in, Echo slots it into the
    // empty bay, and the lights start routing to it
    const TIERC = ["#7fe0d4", "#3fd6c8", "#6aa8ff"];
    accIn = `<rect x="31" y="-9.5" width="38" height="11" rx="3" fill="#1d2b3f" stroke="#4fd2ff" stroke-opacity=".6" stroke-width="1"/>` +
      `<path d="M37 -9.5 L33.5 -17.6 M50 -9.5 V-18.4 M63 -9.5 L66.5 -17.6" stroke="#9fb3c4" stroke-width="1.8" stroke-linecap="round"/>` +
      [[33.2, -18.6], [50, -19.4], [66.8, -18.6]].map(([x, y], i) => `<circle class="xnm-tip xnm-t${i}" cx="${x}" cy="${y}" r="2.2"/>`).join("") +
      `<rect x="22" y="55" width="56" height="34" rx="4" fill="#1d2b3f" stroke="#4fd2ff" stroke-opacity=".7"/>` +
      [0, 1, 2, 3].map(i => { const x = 27 + i * 12.5; return `<rect x="${x}" y="60" width="9.5" height="15" rx="1.4" fill="#0a1626" stroke="#7d94a8" stroke-width=".7" ${i === 3 ? 'stroke-dasharray="1.6 1.4"' : ""}/>` +
        (i < 3 ? `<rect x="${x + .8}" y="61" width="7.9" height="13" rx="1" fill="#2c3e55"/><rect x="${x + .8}" y="61" width="7.9" height="3.6" rx="1" fill="${TIERC[i]}"/>` : `<g class="xnm-slot"><rect x="${x + .8}" y="61" width="7.9" height="13" rx="1" fill="#2c3e55"/><rect x="${x + .8}" y="61" width="7.9" height="3.6" rx="1" fill="#f4977a"/></g>`) +
        `<circle class="xnm-led xnm-d${i}" cx="${x + 4.75}" cy="82" r="1.9" fill="${i < 3 ? TIERC[i] : "#f4977a"}"/>`; }).join("") +
      `<circle class="xnm-ring" cx="70.5" cy="67.5" r="9" fill="none" stroke="#f4977a" stroke-width="1.4"/>` +
      `<g class="echo-hand-l">${mitt(4.5, 82, 20)}</g>` +
      `<g class="echo-hand-r"><g class="xnm-held"><rect x="83" y="66" width="7.9" height="13" rx="1" fill="#2c3e55" stroke="#9fb3c4" stroke-width=".6"/><rect x="83" y="66" width="7.9" height="3.6" rx="1" fill="#f4977a"/></g>${mitt(95.5, 81)}</g>`;
    accExtra = `<g class="xnm-fall"><rect x="-4" y="-6.5" width="7.9" height="13" rx="1" fill="#2c3e55" stroke="#9fb3c4" stroke-width=".6"/><rect x="-4" y="-6.5" width="7.9" height="3.6" rx="1" fill="#f4977a"/><path d="M-10 -14 L0 -8 L10 -14" stroke="#9fb3c4" stroke-width=".6" fill="none"/><path d="M-12 -14 Q0 -26 12 -14 Z" fill="#eef4f8" stroke="#9fb3c4" stroke-width=".6"/></g>` +
      `<text class="xnm-plus" x="104" y="44" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-size="11" font-weight="900" fill="#f4977a">+1</text>`;
  } else if (acc === "concierge") {
    // Concierge: a pillbox cap and a front desk; a question comes in on the desk's search bar, Echo rings the bell,
    // the bar's magnifier turns into a check and a "done" slip pops up: from finding to doing
    accIn = `<g transform="translate(50 1) rotate(-9)"><path d="M-14.5 0 L-12.5 -12.5 H12.5 L14.5 0 Z" fill="#1b6f68"/><ellipse cy="-12.5" rx="12.5" ry="3.2" fill="#2a9a90"/><rect x="-14.6" y="-4.6" width="29.2" height="3" fill="#ffc566"/><ellipse cy="0" rx="14.5" ry="2.4" fill="#144f4a"/><circle cx="0" cy="-8.4" r="1.6" fill="#ffc566"/></g>` +
      `<rect x="10" y="86" width="86" height="3.4" rx="1.6" fill="#2c3e55"/><rect x="13" y="89.4" width="80" height="19" rx="2" fill="#13263b" stroke="#4fd2ff" stroke-opacity=".45" stroke-width=".8"/>` +
      `<rect x="20" y="94.2" width="54" height="9" rx="4.5" fill="#0a1626" stroke="#7d94a8" stroke-width=".8"/>` +
      `<g class="xcg-find"><circle cx="26" cy="98.4" r="2.3" fill="none" stroke="#6aa8ff" stroke-width="1.2"/><path d="M27.7 100.1 L29.6 102" stroke="#6aa8ff" stroke-width="1.2" stroke-linecap="round"/><path d="M33 98.7 H58" stroke="#7d94a8" stroke-width="1.4" stroke-linecap="round" stroke-dasharray="3 2"/></g>` +
      `<g class="xcg-done"><path d="M24 98.6 L26.2 100.8 L30 96.4" stroke="#3fd6c8" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="34" y="101.2" font-family="Big Shoulders Text, Arial Narrow, sans-serif" font-size="6.6" font-weight="800" fill="#3fd6c8">BOOKED · 7 PM</text></g>` +
      `<ellipse cx="80" cy="86.2" rx="9.5" ry="1.8" fill="#8a6a3c"/><path d="M72 86 Q72 78 80 77.6 Q88 78 88 86 Z" fill="#ffc566" stroke="#d98a12" stroke-width=".8"/><path d="M75 82 Q76.5 79.6 79 79" stroke="#fff" stroke-opacity=".7" stroke-width="1" fill="none" stroke-linecap="round"/>` +
      `<g class="xcg-knob"><rect x="79.1" y="74.6" width="1.8" height="3.4" fill="#d98a12"/><ellipse cx="80" cy="74.4" rx="2.2" ry="1.2" fill="#ffd98a" stroke="#d98a12" stroke-width=".5"/></g>` +
      `<g class="echo-hand-r">${mitt(95.5, 81)}</g>`;
    accExtra = `<g class="xcg-ring"><path d="M70 70 Q66 74 67 79 M90 70 Q94 74 93 79" stroke="#ffc566" stroke-width="1.3" fill="none" stroke-linecap="round"/></g>` +
      `<text class="xcg-ding" x="98" y="64" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-size="11" font-weight="900" fill="#ffc566">ding</text>` +
      `<g class="xcg-slip"><rect x="94" y="72" width="22" height="13" rx="2" fill="#eef4f8" stroke="#3fd6c8" stroke-width=".8"/><path d="M98 78.6 L100.4 81 L104.4 76.4" stroke="#1d8a5c" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M106.5 77.4 H113 M106.5 80.6 H111" stroke="#9aa6b2" stroke-width="1" stroke-linecap="round"/></g>`;
  } else if (acc === "clockmaker") {
    // Clockmaker: a jeweler's loupe over one eye; a pocket watch whose hand runs backward in one fin, an hourglass that keeps flipping in the other
    accIn = `<g transform="translate(70 30)"><circle r="9" fill="#a6e9ff" fill-opacity=".25" stroke="#c79a5b" stroke-width="2.6"/><circle r="5.6" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1"/><path d="M8 -6 L18 -14" stroke="#c79a5b" stroke-width="2.2" stroke-linecap="round"/></g><path d="M14 4 Q50 -6 86 4" stroke="#2b2142" stroke-width="2" fill="none"/>` +
      `<g class="echo-hand-l"><path d="M2 56 Q-10 50 -8 40" stroke="#c79a5b" stroke-width="1.2" fill="none" stroke-dasharray="1.6 1.2"/><circle cx="2" cy="68" r="10" fill="#f3ead2" stroke="#c79a5b" stroke-width="2"/><rect x="0" y="55" width="4" height="3.4" rx="1" fill="#c79a5b"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => `<path d="M2 ${60.6} V${i % 3 ? 61.6 : 62.6}" transform="rotate(${i * 30} 2 68)" stroke="#9c7440" stroke-width=".8"/>`).join("")}<g class="xck-hand"><path d="M2 68 V61.2" stroke="#2b2142" stroke-width="1.3" stroke-linecap="round"/></g><path d="M2 68 L6 70" stroke="#2b2142" stroke-width="1.1" stroke-linecap="round"/><circle cx="2" cy="68" r="1" fill="#2b2142"/>${mitt(3, 80, 20)}</g>` +
      `<g class="echo-hand-r"><g class="xck-glass"><rect x="91" y="52" width="16" height="2.6" rx="1" fill="#c79a5b"/><rect x="91" y="76" width="16" height="2.6" rx="1" fill="#c79a5b"/><path d="M93 54.6 Q99 64 93 76 M105 54.6 Q99 64 105 76" stroke="#d4e3f0" stroke-width="1.2" fill="#a6e9ff" fill-opacity=".18"/><path d="M95 58 Q99 63 103 58 Z" fill="#ffc566"/><path d="M96 75.5 Q99 70 102 75.5 Z" fill="#ffc566"/></g>${mitt(95.5, 76)}</g>`;
  } else if (acc === "lifter") {
    // Lifter: a sweatband and a barbell with one heavy end and one light one, pressed up and down
    accIn = `<path d="M24 4 Q50 -4 76 4" stroke="#ff6b80" stroke-width="4" fill="none" stroke-linecap="round"/>` +
      `<g class="xlf2-bar"><path d="M-12 70 H112" stroke="#8a93a8" stroke-width="3" stroke-linecap="round"/>` +
      `<rect x="-14" y="54" width="7" height="32" rx="1.6" fill="#4fd2ff"/><rect x="-6" y="58" width="5" height="24" rx="1.4" fill="#4fd2ff" opacity=".8"/><rect x="107" y="54" width="7" height="32" rx="1.6" fill="#4fd2ff"/><rect x="101" y="58" width="5" height="24" rx="1.4" fill="#4fd2ff" opacity=".8"/>` +
      `<rect x="44" y="66.5" width="12" height="7" rx="1.4" fill="#ff6b80" opacity=".9"/>${mitt(10, 70, 0)}${mitt(90, 70, 0)}</g>`;
  } else if (acc === "pitcrew") {
    // Pit Crew: a racing helmet and a checkered flag; tokens streak past
    accIn = `<path d="M8 22 C8 -6 30 -16 50 -16 C70 -16 92 -6 92 22 L88 22 C86 4 70 -10 50 -10 C30 -10 14 4 12 22 Z" fill="#ff6b80"/><path d="M44 -15.6 H56 V-10 H44 Z" fill="#fbfaff"/>` +
      `<g class="echo-hand-r"><g class="xpc-flag"><path d="M100 80 V34" stroke="#cfc6f5" stroke-width="1.8"/><g transform="translate(100 34)">${[0, 1, 2].map(r => [0, 1, 2, 3].map(c => `<rect x="${c * 4.5}" y="${r * 4.5}" width="4.5" height="4.5" fill="${(r + c) % 2 ? "#211a32" : "#fbfaff"}"/>`).join("")).join("")}</g></g>${mitt(95.5, 81)}</g>`;
    accExtra = [0, 1, 2].map(i => `<rect class="xpc-tk" style="animation-delay:${i * .25}s" x="-16" y="${52 + i * 9}" width="5" height="5" rx="1.2" fill="#4fd2ff"/>`).join("");
  } else if (acc === "lucky") {
    // Feeling Lucky: Echo stands behind the most famous search box on the web and presses "I'm Feeling Lucky". In place
    // of one blue link, three finished errands pop out: Friday's table, a ticket, a delivered order. Search that acts.
    // The fin that presses is drawn a second time over the buttons, clipped to the part that shows past Echo's outline,
    // so the press reads as the same fin coming down on the button.
    const G4 = ["#4285f4", "#ea4335", "#fbbc05", "#34a853"];
    const ok = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#34a853"/><path d="M${x - r * .48} ${y} L${x - r * .12} ${y + r * .38} L${x + r * .52} ${y - r * .36}" stroke="#fff" stroke-width="${(r * .34).toFixed(2)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    const mic = `<g transform="translate(84 74.5)"><rect x="-1.9" y="-5" width="3.8" height="6.4" rx="1.9" fill="${G4[0]}"/><path d="M-3.4 -.6 A3.4 3.4 0 0 0 3.4 -.6" stroke="${G4[1]}" stroke-width="1.1" fill="none"/><path d="M0 2.8 V4.6" stroke="${G4[2]}" stroke-width="1.1"/><path d="M-1.8 4.8 H1.8" stroke="${G4[3]}" stroke-width="1.2" stroke-linecap="round"/></g>`;
    const card = (t, c) => t === "cal" ? `<rect x="-10" y="-9" width="20" height="18" rx="2.2" fill="#fbfaff" stroke="${c}" stroke-width="1.2"/><rect x="-10" y="-9" width="20" height="5.4" rx="2.2" fill="${c}"/><rect x="-10" y="-5.4" width="20" height="1.8" fill="${c}"/><text y="6.4" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-size="8.6" font-weight="900" fill="#3c4043">FRI</text>`
      : t === "tkt" ? `<path d="M-11 -7 H11 V-2.4 A2.4 2.4 0 0 0 11 2.4 V7 H-11 V2.4 A2.4 2.4 0 0 0 -11 -2.4 Z" fill="#fbfaff" stroke="${c}" stroke-width="1.2"/><path d="M-3.4 -7 V7" stroke="${c}" stroke-width=".8" stroke-dasharray="1.2 1"/><path d="M-8.6 -2 h3.4 M-8.6 1.4 h2.4 M0 -1.6 h7 M0 1.8 h5" stroke="${c}" stroke-width="1"/>`
      : `<path d="M-9 -4.6 H9 L7.8 9 H-7.8 Z" fill="#fbfaff" stroke="${c}" stroke-width="1.2" stroke-linejoin="round"/><path d="M-4.4 -4.6 Q-4.4 -10.4 0 -10.4 Q4.4 -10.4 4.4 -4.6" stroke="${c}" stroke-width="1.2" fill="none"/>`;
    accDefs = `<clipPath id="${k}lo"><path clip-rule="evenodd" d="M-16 -22 H116 V116 H-16 Z M6 34 C6 12 26 0.5 50 0.5 C74 0.5 94 12 94 34 L93.5 84 C93.5 92 80 95 50 95 C20 95 6.5 92 6.5 84 Z"/></clipPath>`;
    accIn = `<rect x="8" y="67" width="84" height="15" rx="7.5" fill="#fbfaff" stroke="#c9cfd8" stroke-width="1"/>` +
      `<circle cx="16" cy="74.5" r="2.8" fill="none" stroke="#80868b" stroke-width="1.2"/><path d="M18 76.5 L19.8 78.3" stroke="#80868b" stroke-width="1.3" stroke-linecap="round"/>` +
      [0, 1, 2, 3, 4, 5].map(i => `<rect class="xlk-ty" style="animation-delay:${(i * .09).toFixed(2)}s" x="${24 + i * 7.6}" y="73.4" width="6" height="2.2" rx="1.1" fill="#5f6368"/>`).join("") + mic +
      `<rect x="13" y="88" width="28" height="11" rx="2.4" fill="#f1f3f4" stroke="#c9cfd8" stroke-width=".8"/><text x="27" y="95.8" text-anchor="middle" font-family="Big Shoulders Text, Arial Narrow, sans-serif" font-size="6.6" font-weight="800" fill="#3c4043">Search</text>` +
      `<g class="xlk-btn"><rect x="45" y="88" width="50" height="11" rx="2.4" fill="#f1f3f4" stroke="#c9cfd8" stroke-width=".8"/><text x="69.5" y="95.8" text-anchor="middle" font-family="Big Shoulders Text, Arial Narrow, sans-serif" font-size="6.6" font-weight="800" fill="#3c4043">I’m Feeling Lucky</text></g>` +
      `<g clip-path="url(#${k}lo)"><g class="echo-hand-r"><path d="${FIN_DOWN_R}" fill="url(#${k}n)"/></g></g>`;
    accExtra = [["cal", G4[0], -4, 16], ["tkt", G4[1], 105, 30], ["bag", G4[3], 98, -8]].map(([t, c, x, y], i) => `<g class="xlk-card xlk-c${i}" style="--x:${(x - 72).toFixed(1)}px;--y:${(y - 94).toFixed(1)}px;transform-origin:72px 94px"><g transform="translate(72 94)">${card(t, c)}${ok(9.4, -8.4, 3.8)}</g></g>`).join("") +
      G4.map((c, i) => `<circle class="xlk-sp" style="animation-delay:${(.05 * i).toFixed(2)}s;--dx:${(i - 1.5) * 6}px;transform-origin:${60 + i * 6}px 87px" cx="${60 + i * 6}" cy="87" r="1.6" fill="${c}"/>`).join("");
  } else if (acc === "pickend") {
    // Gucci or Walmart: Andreessen's line for where venture went, be Gucci or Walmart, the middle is dead. Echo wears the
    // venture uniform (a fleece vest over a blue button-down; the fins become shirt sleeves in the CSS), carries a tiny
    // luxury bag in one fin, pushes a cart piled with data center gear with the other, and between them stands a
    // headstone for the mid-sized fund.
    accDefs = echoVest(k, "defs");
    accIn = echoVest(k) +
      `<g class="echo-hand-l"><g class="xpe-bag" style="transform-origin:7px 86px"><path d="M2.6 90 Q7 82.6 11.4 90" stroke="#d9b45c" stroke-width="1.1" fill="none"/>` +
      `<path d="M-1 90 H15 L14 104 H0 Z" fill="#121016" stroke="#d9b45c" stroke-width=".8" stroke-linejoin="round"/><path d="M-.6 94.6 H14.6" stroke="#d9b45c" stroke-width="1.2"/>` +
      `<path d="M7 94.6 l-3.6 -2.8 v5.6 Z M7 94.6 l3.6 -2.8 v5.6 Z" fill="#f0cf74"/><circle cx="7" cy="94.6" r="1" fill="#f0cf74"/><path d="M1.6 98 L2.6 102" stroke="#fff" stroke-opacity=".25" stroke-width="1.2" stroke-linecap="round"/></g>${mitt(8, 86, 0)}</g>`;
    accExtra = `<path class="xpe-tw" style="transform-origin:-8px 82px" d="M-8 77 L-6.8 80.8 L-3 82 L-6.8 83.2 L-8 87 L-9.2 83.2 L-13 82 L-9.2 80.8 Z" fill="#ffe7a3"/>` +
      `<g class="xpe-cart"><path d="M86 84 H92 L96.6 104 H114" stroke="#c9cfd8" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<path d="M92.6 86 H116 L113.4 101 H96 Z" fill="#1d2b3f" stroke="#c9cfd8" stroke-width="1.2" stroke-linejoin="round"/><path d="M98.4 86 L99.4 101 M104.4 86 V101 M110.4 86 L109.6 101 M93.6 91 H115.2 M94.8 96 H114.4" stroke="#c9cfd8" stroke-opacity=".45" stroke-width=".7"/>` +
      `<rect x="94" y="55" width="11" height="31" rx="1.2" fill="#14273b" stroke="#3fd6c8" stroke-width=".8"/>${[0, 1, 2, 3, 4, 5].map(r => `<rect x="96" y="${58.6 + r * 4.4}" width="7" height="2.2" rx=".4" fill="#3fd6c8" opacity="${(.4 + (r % 2) * .45).toFixed(2)}"/>`).join("")}` +
      `<rect x="105" y="73" width="11" height="13" rx="1" fill="#ffd98a" stroke="#d98a12" stroke-width=".8"/><text x="110.5" y="81.8" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-size="5.4" font-weight="900" fill="#5a4320">$10B</text>` +
      `<rect x="105" y="62" width="11" height="11" rx="1" fill="#6aa8ff" stroke="#2a5fbf" stroke-width=".8"/><text x="110.5" y="69.6" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-size="5" font-weight="900" fill="#0b1826">GPU</text>` +
      `<rect x="106" y="52" width="9" height="10" rx="1" fill="#b8a6ff" stroke="#6c4ff2" stroke-width=".8"/><path d="M108 57 h5 M110.5 54.5 v5" stroke="#2b2142" stroke-width="1"/>` +
      `<circle cx="100" cy="108.4" r="3.4" fill="#2b2142" stroke="#c9cfd8" stroke-width="1.1"/><circle cx="111.6" cy="108.4" r="3.4" fill="#2b2142" stroke="#c9cfd8" stroke-width="1.1"/></g>` +
      `<g class="echo-hand-r">${mitt(91.6, 85.4, -20)}</g>` +
      `<g class="xpe-rip"><path d="M40 113 V101.4 Q40 92.4 50 92.4 Q60 92.4 60 101.4 V113 Z" fill="#8f98a8" stroke="#5d667a" stroke-width=".9"/><path d="M42.4 100 Q43 94.6 50 94.4" stroke="#fff" stroke-opacity=".35" stroke-width="1" fill="none"/>` +
      `<text x="50" y="102.6" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-size="6.6" font-weight="900" fill="#2b2142">RIP</text><text x="50" y="108.6" text-anchor="middle" font-family="Big Shoulders Text, Arial Narrow, sans-serif" font-size="3.9" font-weight="800" fill="#2b2142">THE MIDDLE</text>` +
      `<path d="M36 113.4 q2 -3 4 0 q1.6 -2.4 3.2 0 M56.8 113.4 q1.6 -2.6 3.2 0 q2 -3 4 0" stroke="#2fb87a" stroke-width="1.1" fill="none" stroke-linecap="round"/></g>`;
  } else if (acc === "marshal") {
    // Marshaller: ear defenders, an open hi-vis vest that follows Echo's outline and two lit wands. Echo waves each call
    // onto its runway: agent steps to the FAST strip, eval runs to BATCH. The router as ground control.
    const X = (x, s) => +(s < 0 ? x : 100 - x).toFixed(2);
    const half = s => `M${X(36, s)} 48.6 C${X(28, s)} 49.2 ${X(19, s)} 47.8 ${X(12, s)} 44.6 C${X(9, s)} 43.4 ${X(7, s)} 42.4 ${X(5.1, s)} 41.6 L${X(5.5, s)} 84.4 C${X(5.7, s)} 92.8 ${X(18, s)} 96.6 ${X(33.6, s)} 97.4 C${X(34.2, s)} 82 ${X(35.8, s)} 64 ${X(36, s)} 48.6 Z`;
    const panel = s => `<path d="${half(s)}" fill="#d4f04a" stroke="#93ab1c" stroke-width=".8" stroke-linejoin="round"/>` +
      `<g clip-path="url(#${k}hv${s < 0 ? "l" : "r"})">${[66, 81].map(y => `<rect x="0" y="${y}" width="100" height="4.6" fill="#dfe5ec"/><rect x="0" y="${y + 1.5}" width="100" height="1.6" fill="#fff"/>`).join("")}</g>` +
      `<path d="M${X(9.6, s)} 50 C${X(8.2, s)} 60 ${X(8.2, s)} 72 ${X(9.4, s)} 84" stroke="#fff" stroke-opacity=".3" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    const wand = (x, y, s) => `<g class="xms-w${s < 0 ? "l" : "r"}" style="transform-origin:${x}px ${y}px"><ellipse cx="${x}" cy="${y - 19}" rx="7" ry="13" fill="url(#${k}gw)"/><rect x="${x - 2.4}" y="${y - 27}" width="4.8" height="27" rx="2.4" fill="#ff6b2c"/><rect x="${x - 2.4}" y="${y - 27}" width="4.8" height="15" rx="2.4" fill="#ffb27a"/><rect x="${x - 1}" y="${y - 25}" width="1.4" height="10" rx=".7" fill="#fff" opacity=".7"/><rect x="${x - 3}" y="${y - 3}" width="6" height="4" rx="1.2" fill="#2b2142"/></g>`;
    const plane = "M-9 0 L-3 -1.6 L2 -1.6 L6 -6 L8.5 -6 L6.5 -1.6 L10 -1.4 Q12 0 10 1.4 L6.5 1.6 L8.5 6 L6 6 L2 1.6 L-3 1.6 Z";
    accDefs = `<clipPath id="${k}hvl"><path d="${half(-1)}"/></clipPath><clipPath id="${k}hvr"><path d="${half(1)}"/></clipPath><radialGradient id="${k}gw"><stop offset="0" stop-color="#ff8a4a" stop-opacity=".55"/><stop offset="1" stop-color="#ff8a4a" stop-opacity="0"/></radialGradient>`;
    accIn = panel(-1) + panel(1) +
      `<path d="M3 32 C3 -14 97 -14 97 32" stroke="#2b2142" stroke-width="3.6" fill="none"/><path d="M5 30 C5 -10 95 -10 95 30" stroke="#4a4560" stroke-width="1" fill="none"/>` +
      `<rect x="-3.6" y="21" width="12" height="19" rx="5.4" fill="#ff7a1a" stroke="#2b2142" stroke-width="1.6"/><rect x="91.6" y="21" width="12" height="19" rx="5.4" fill="#ff7a1a" stroke="#2b2142" stroke-width="1.6"/><path d="M-.6 25 v11 M94.6 25 v11" stroke="#fff" stroke-opacity=".35" stroke-width="1.4" stroke-linecap="round"/>` +
      `<g class="echo-hand-l">${wand(8, 84, -1)}${mitt(8, 84, 0)}</g><g class="echo-hand-r">${wand(92, 84, 1)}${mitt(92, 84, 0)}</g>`;
    accExtra = `<path d="M-16 112.6 H116" stroke="#ffd98a" stroke-opacity=".7" stroke-width="1.2" stroke-dasharray="5 4"/>` +
      `<text x="-14" y="108.6" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-size="7" font-weight="900" fill="#3fd6c8">FAST</text><text x="115" y="108.6" text-anchor="end" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-size="7" font-weight="900" fill="#ffc566">BATCH</text>` +
      [["#3fd6c8", -1], ["#ffc566", 1]].map(([c, d], i) => `<g class="xms-pl xms-p${i}"><path transform="translate(${50 + d * 22} 112.6) scale(${d * .78} .78)" d="${plane}" fill="${c}" stroke="#07101d" stroke-width=".6"/></g>`).join("");
  }
  // scenes that slide props in from past the edge keep them inside the drawing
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

/* ---------------------------------------------------------------- map data */
// Lower-48 outline (Natural Earth, public domain), Albers equal-area, fit to 440 units wide
const US48 = "M383 51 407 45 407 42 411 41 413 34 413 25 416 16 419 18 423 15 427 16 431 30 434 31 435 34 438 34 440 38 434 44 430 44 431 47 428 47 428 44 427 50 424 53 423 52 423 54 421 54 420 56 418 66 420 68 418 72 420 72 424 77 427 75 425 73 428 76 423 79 422 78 419 81 418 78 416 78 417 83 406 86 399 94 398 89 399 92 398 97 400 98 401 104 400 102 397 114 396 115 396 112 390 110 390 107 392 104 389 108 396 120 392 135 393 126 391 126 390 122 389 124 387 122 386 121 388 120 385 120 386 118 385 117 385 114 387 110 386 110 384 114 382 114 386 123 383 122 387 126 381 123 379 124 379 119 378 122 379 125 388 128 386 131 380 127 389 133 388 135 385 133 389 136 389 138 386 136 381 136 386 136 388 139 392 138 398 149 393 140 395 146 392 145 393 146 389 148 387 146 388 149 394 148 394 151 395 148 396 149 394 155 386 154 391 156 390 159 387 158 388 159 393 159 393 160 386 164 385 163 386 165 382 172 381 170 382 173 375 176 373 182 372 180 372 183 367 188 367 189 361 192 363 192 362 194 360 193 361 195 358 199 357 205 356 211 360 221 369 234 371 240 368 234 368 236 366 232 367 235 377 251 378 261 376 267 370 270 369 268 371 268 366 263 361 260 359 257 360 255 358 256 358 252 355 253 350 247 353 243 350 242 351 245 349 244 349 233 338 223 332 222 332 224 323 227 319 223 320 221 318 223 312 221 315 221 314 220 305 222 307 220 305 222 298 224 300 223 298 219 297 223 290 223 284 226 279 224 277 225 276 227 278 228 282 226 282 228 283 229 285 227 286 229 283 232 290 236 286 238 286 236 279 233 280 235 279 238 277 236 274 238 268 236 270 236 269 233 266 233 263 231 259 234 251 232 245 232 245 230 244 233 236 236 238 234 236 234 236 232 234 233 235 236 231 241 223 246 225 244 219 243 221 246 214 249 215 251 211 253 213 254 211 258 208 256 211 259 211 267 214 272 211 273 203 271 195 267 192 260 191 255 175 231 166 229 157 238 147 231 143 220 131 206 115 204 114 208 89 205 58 186 59 184 38 182 37 173 32 167 30 166 29 163 13 153 14 147 8 132 10 127 6 122 6 118 7 116 9 120 9 114 15 115 9 112 7 115 3 112 5 110 1 101 2 92 0 85 6 74 6 59 12 51 21 26 26 28 21 25 23 21 22 19 24 18 22 18 23 2 27 6 35 9 35 12 31 16 32 16 32 15 36 11 34 18 33 18 33 17 31 18 33 19 36 17 39 11 37 9 38 8 37 6 39 4 38 0 91 13 148 22 220 27 231 27 231 23 232 23 234 29 241 31 246 30 250 34 253 33 257 36 261 34 271 35 262 40 253 49 254 50 262 47 262 51 266 51 278 43 280 47 281 46 285 46 288 50 293 50 297 47 305 45 305 48 310 48 314 53 309 53 308 55 302 53 297 55 294 59 295 56 292 58 291 56 285 70 285 71 288 68 290 68 287 85 289 96 293 102 298 99 300 94 300 87 297 75 299 66 303 62 303 67 304 61 307 60 306 58 306 56 312 57 319 61 321 69 317 76 319 77 324 72 326 73 329 86 328 88 327 87 323 97 330 99 327 100 331 100 337 98 353 86 357 80 355 76 361 73 371 73 375 69 374 65 376 64 373 63 380 53Z";
// Stargate's US sites per Epoch AI (April 2026): name, map x, map y, planned GW, label offset and anchor
const STARGATE = [
  ["Abilene, TX", 191.4, 202.8, 1.2, -10, -18, "end", "1.2 GW · 0.3 live"],
  ["Shackelford Co., TX", 195.3, 199.9, 2.0, 12, -22, "start"],
  ["Milam Co., TX", 215.6, 222.6, 1.2, 13, 14, "start"],
  ["Doña Ana Co., NM", 129.2, 204.4, 2.2, 0, 24, "middle"],
  ["Port Washington, WI", 287.1, 83.3, 1.3, -12, -4, "end"],
  ["Saline Twp., MI", 320.2, 92.9, 1.4, 4, -24, "start"],
  ["Lordstown, OH", 344.5, 100.2, 0.3, 12, 12, "start", "under 0.3 GW"]
];

/* ---------------------------------------------------------------- visuals */
const VIZ = {
  automate() {
    const nodes = [[200, 72, "Agents"], [311, 264, "AI research"], [89, 264, "Better models"]];
    const tx = t => 40 + (t - 2024.2) * (320 / 4.2);
    return `<div class="viz" data-step="1">
      <div class="frame f1"><svg viewBox="0 0 400 400" role="img" aria-label="A loop: agents run AI research, which produces better models, which become better agents.">
        <circle class="v-ring" cx="200" cy="200" r="130"/>
        <circle class="v-run" cx="200" cy="200" r="130" transform="rotate(-90 200 200)"/>
        ${nodes.map(([x, y, l]) => `<g class="v-node"><circle cx="${x}" cy="${y}" r="56"/><text x="${x}" y="${y + 6}">${l}</text></g>`).join("")}
        <text x="200" y="196" text-anchor="middle" class="t-strong" font-size="22">Automate</text>
        <text x="200" y="222" text-anchor="middle" font-size="17">one job</text>
      </svg><p class="cap">Aschenbrenner’s shortcut: automate the one job whose output improves every other job.</p></div>
      <div class="frame f2"><div class="ratio" role="img" aria-label="3.1 agent-workdays for every human workday">
        <div class="r-row"><span class="r-l">Human workdays</span><div class="r-blocks"><i class="h">8h</i></div></div>
        <div class="r-row"><span class="r-l">Agent workdays</span><div class="r-blocks"><i>8h</i><i>8h</i><i>8h</i><i class="sliver"></i></div></div>
        <p class="r-big">3.1 : 1</p>
      </div><p class="cap">OpenAI’s research org, mid-August 2026. Each block is an eight-hour workday; agent days are machine runtime.</p></div>
      <div class="frame f3"><svg viewBox="0 0 400 270" role="img" aria-label="Timeline from Situational Awareness in June 2024 to an automated research intern in September 2026 to a targeted automated AI researcher in March 2028.">
        <line class="ax" x1="30" y1="135" x2="372" y2="135"/>
        ${[2025, 2026, 2027, 2028].map(y => `<line class="ax" x1="${tx(y)}" y1="130" x2="${tx(y)}" y2="140"/><text x="${tx(y)}" y="158" text-anchor="middle" font-size="13">${y}</text>`).join("")}
        <circle cx="${tx(2024.42)}" cy="135" r="7" fill="var(--paper)"/>
        <text x="40" y="96" class="t-strong" font-size="17">Jun 2024</text><text x="40" y="116" font-size="15">Situational Awareness</text>
        <circle cx="${tx(2026.67)}" cy="135" r="10" fill="var(--beat)" style="filter:drop-shadow(0 0 8px var(--beat))"/>
        <text x="${tx(2026.67)}" y="196" text-anchor="middle" class="t-strong" font-size="17">Sep 2026</text><text x="${tx(2026.67)}" y="216" text-anchor="middle" font-size="15">Automated research intern</text><text x="${tx(2026.67)}" y="236" text-anchor="middle" font-size="15" style="fill:var(--beat)">Reached</text>
        <circle cx="${tx(2028.17)}" cy="135" r="10" fill="var(--ink)" stroke="var(--beat)" stroke-width="2" stroke-dasharray="4 3"/>
        <text x="372" y="76" text-anchor="end" class="t-strong" font-size="17">Mar 2028</text><text x="372" y="96" text-anchor="end" font-size="15">Automated AI researcher</text><text x="372" y="116" text-anchor="end" font-size="15" style="fill:var(--beat)">Target</text>
      </svg><p class="cap">OpenAI’s stated milestones, September 6, 2026.</p></div>
    </div>`;
  },

  molecules() {
    const X = t => 60 + (t - 2026) * 72;
    const nodes = [[50, "Gas well", "amber"], [155, "Turbine", "coral"], [260, "Transformer", "coral"], [365, "Substation", "coral"], [470, "Rack", "beat"]];
    const icon = i => [
      `<path d="M-11 14 L0 -14 L11 14 M-7 3 H7 M-4 -5 H4"/>`,
      `<circle r="12"/><path d="M0 0 L0 -11 M0 0 L9.5 5.5 M0 0 L-9.5 5.5"/>`,
      `<circle cx="-5" r="8"/><circle cx="5" r="8"/>`,
      `<path d="M-12 13 V-6 M12 13 V-6 M-12 -6 H12 M-12 4 H12 M-6 -13 V-6 M6 -13 V-6"/>`,
      `<rect x="-10" y="-14" width="20" height="28"/><path d="M-6 -7 H6 M-6 0 H6 M-6 7 H6"/>`
    ][i];
    return `<div class="viz" data-step="1">
      <div class="frame f1"><svg viewBox="0 0 520 280" role="img" aria-label="A field of 1,200 dots, one per well, fills in under a year of drilling, next to a nodding pump jack.">
        <defs><pattern class="ml-pat" id="mlWell" x="24" y="70" width="6.4" height="6.4" patternUnits="userSpaceOnUse"><circle cx="3.2" cy="3.2" r="2"/></pattern><clipPath id="mlClip"><rect class="ml-reveal" x="24" y="70" width="256" height="192"/></clipPath></defs>
        <text x="24" y="32" class="t-strong" font-size="17">Drill the gas: ~1,200 wells</text>
        <text x="24" y="52" font-size="13">One dot per well</text>
        <rect x="24" y="70" width="256" height="192" fill="url(#mlWell)" class="ml-ghost"/>
        <rect x="24" y="70" width="256" height="192" fill="url(#mlWell)" class="ml-done" clip-path="url(#mlClip)"/>
        <g class="ml-jack" transform="translate(402 150)">
          <line x1="-58" y1="0" x2="58" y2="0" class="ml-ground"/>
          <path d="M-16 0 L0 -58 L16 0 M-9 -26 H9" class="ml-frame"/>
          <path d="M-64 -46 V0 M-70 0 H-58 V-8 H-70 Z" class="ml-rod"/>
          <g class="ml-beam" style="transform-origin:0px -58px"><rect x="-56" y="-62" width="104" height="8" rx="2"/><path d="M-56 -66 C-72 -60 -72 -42 -62 -38 L-56 -46 C-60 -50 -60 -56 -54 -58 Z"/><circle cx="0" cy="-58" r="3.5" class="ml-pin"/></g>
          <line x1="44" y1="-54" x2="40" y2="-22" class="ml-frame"/>
          <g class="ml-crank" style="transform-origin:40px -22px"><circle cx="40" cy="-22" r="11"/><rect x="36" y="-38" width="8" height="16" rx="2"/></g>
        </g>
        <text x="312" y="204" class="ml-big">1,200</text><text x="430" y="204" font-size="15" class="t-strong">wells</text>
        <line x1="312" y1="232" x2="500" y2="232" class="ml-track"/>
        <line x1="312" y1="232" x2="${(312 + 188 * 11 / 12).toFixed(1)}" y2="232" class="ml-fill"/>
        <text x="312" y="252" font-size="12">0</text><text x="500" y="252" text-anchor="end" font-size="12">12 months</text>
        <text x="${(312 + 188 * 11 / 12).toFixed(1)}" y="222" text-anchor="end" font-size="13" class="ml-under">under a year</text>
      </svg><p class="cap">Fuel: about 1,200 new wells, under a year of drilling, could supply 100 GW (Aschenbrenner, 2024).</p></div>
      <div class="frame f2"><svg viewBox="0 0 520 280" role="img" aria-label="A conveyor line of gas turbines waiting their turn. An order placed now gets a slot around 2032, while the fuel is drilled in under a year.">
        <text x="24" y="32" class="t-strong" font-size="17">Gas turbine delivery slot</text>
        <text x="24" y="52" font-size="13">GE Vernova’s backlog: 122 GW</text>
        <g transform="translate(318 18)" class="ml-fuel"><rect width="182" height="28" rx="14"/><path d="M14 14 l4 4 l8 -9" fill="none" stroke="var(--amber)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><text x="34" y="18.5" font-size="12.5" class="t-strong">Fuel: drilled in under a year</text></g>
        <path d="M${X(2026.75)} 104 V96 H${X(2032) + 2} V104" fill="none" stroke="var(--coral)" stroke-width="1.5"/>
        <text x="${(X(2026.75) + X(2032)) / 2}" y="88" text-anchor="middle" font-size="14" class="t-strong ml-wait">about five years in line</text>
        <rect x="40" y="186" width="466" height="16" rx="8" class="ml-belt"/>
        <line x1="48" y1="194" x2="498" y2="194" class="ml-roll"/>
        <line x1="40" y1="112" x2="40" y2="230" class="ml-dock"/><text x="46" y="122" font-size="12" class="ml-now">now</text><text x="46" y="136" font-size="12" class="ml-now">shipping</text>
        ${Array.from({ length: 11 }, (_, i) => { const x = 86 + i * 39.4, me = i === 10; return `<g transform="translate(${x.toFixed(1)} 172)"><g class="ml-tb${me ? " me" : ""}" style="--d:${(i * .12).toFixed(2)}s"><path d="M-13 -6 L8 -8.5 L15 -4.5 V4.5 L8 8.5 L-13 6 Z"/><ellipse cx="-13" cy="0" rx="3.2" ry="8"/><path d="M-4 -7 V7 M3 -8 V8" class="ml-fan"/><rect x="-11" y="9" width="22" height="4" rx="1"/></g></g>`; }).join("")}
        <g transform="translate(${(86 + 10 * 39.4 - 30).toFixed(1)} 118)"><g class="ml-ticket"><path d="M0 0 H60 V12 a4 4 0 0 0 0 8 V32 H0 V20 a4 4 0 0 0 0 -8 Z"/><text x="30" y="13" text-anchor="middle" font-size="9" class="ml-tk-k">YOUR SLOT</text><text x="30" y="27" text-anchor="middle" font-size="13" class="ml-tk-v">2032</text></g></g>
        <line class="ax" x1="60" y1="236" x2="500" y2="236"/>
        ${[2026, 2027, 2028, 2029, 2030, 2031, 2032].map(y => `<line class="ax" x1="${X(y)}" y1="232" x2="${X(y)}" y2="240"/><text x="${X(y)}" y="258" text-anchor="middle" font-size="13">${y}</text>`).join("")}
      </svg><p class="cap">Machines: GE Vernova’s gas turbine backlog and slot reservations hit 122 GW in Q3 2026, and it’s already selling slots into 2032.</p></div>
      <div class="frame f3"><svg viewBox="0 0 520 240" role="img" aria-label="Chain from gas well to turbine, transformer, substation and rack. The queue sits in the middle three.">
        <path d="M110 58 V46 H410 V58" fill="none" stroke="var(--coral)" stroke-width="1.5"/><text x="260" y="36" text-anchor="middle" font-size="16" style="fill:var(--coral);font-weight:700">the queue lives here</text>
        <line class="ax" x1="50" y1="120" x2="470" y2="120"/>
        ${nodes.map(([x, l, c], i) => `<g transform="translate(${x} 120)"><circle r="36" fill="var(--ink-2)" stroke="var(--${c})" stroke-width="2"/><g fill="none" stroke="var(--${c})" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icon(i)}</g></g><text x="${x}" y="182" text-anchor="middle" font-size="16" class="t-strong">${l}</text>`).join("")}
        ${[0, .5, 1, 1.5].map(d => `<circle class="flow-dot" cx="86" cy="120" r="5" style="--to:24px;animation-delay:${d}s"/>`).join("")}
      </svg><p class="cap">Where the queue lives: between the molecule and the rack.</p></div>
    </div>`;
  },

  fleet() {
    const Y = L => 300 - (L - 1) * 62, X = yr => 96 + (yr - 2022) * 42;
    const ladder = [[2022, 1], [2024, 2], [2026, 3], [2028, 4], [2030, 5]];
    const labels = ["10 MW", "100 MW", "1 GW", "10 GW", "100 GW"];
    const live = Math.log10(300), plan = Math.log10(1200);
    // slides 2 and 3: Stargate's seven sites on a dot map of the lower 48
    const MS = .92, MX = 28, MY = 40;
    const S = STARGATE.map(([name, x, y, gw, dx, dy, anchor, note]) => ({ name, gw, dx, dy, anchor, note, x: MX + x * MS, y: MY + y * MS }));
    const usMap = id => `<defs><pattern class="fl-pat" id="${id}d" width="8" height="13.86" patternUnits="userSpaceOnUse"><circle cx="4" cy="3.46" r="1.3"/><circle cx="0" cy="10.39" r="1.3"/><circle cx="8" cy="10.39" r="1.3"/></pattern><clipPath id="${id}c"><path d="${US48}" transform="translate(${MX} ${MY}) scale(${MS})"/></clipPath></defs>
        <path class="fl-land" d="${US48}" transform="translate(${MX} ${MY}) scale(${MS})"/>
        <rect class="fl-dots" x="${MX - 4}" y="${MY - 4}" width="412" height="262" fill="url(#${id}d)" clip-path="url(#${id}c)"/>`;
    const siteMark = (s, i, cls) => `<g transform="translate(${s.x.toFixed(1)} ${s.y.toFixed(1)})"><g class="fl-site ${cls}" style="--d:${(0.55 + i * 0.12).toFixed(2)}s"><circle class="fl-halo" r="${(6.5 * Math.sqrt(s.gw)).toFixed(1)}"/><circle class="fl-core${i === 0 ? " live" : ""}" r="3.4"/></g></g>`;
    const siteLabel = (s, i) => { const x = s.x + s.dx, y = s.y + s.dy; return `<g class="fl-lab" style="--d:${(0.9 + i * 0.12).toFixed(2)}s"><text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${s.anchor}" class="t-strong" font-size="11.5">${s.name}</text><text x="${x.toFixed(1)}" y="${(y + 12).toFixed(1)}" text-anchor="${s.anchor}" font-size="11" class="fl-gw">${s.note || s.gw.toFixed(1) + " GW"}</text></g>`; };
    const total = S.reduce((a, s) => a + s.gw, 0);
    let bx = 20;
    const strip = [...S].sort((a, b) => b.gw - a.gw).map(s => { const w = s.gw / total * 420, x = bx; bx += w; return `<rect x="${(x + .6).toFixed(1)}" y="314" width="${(w - 1.2).toFixed(1)}" height="9" rx="1.5" class="fl-seg"/>${s.name.startsWith("Abilene") ? `<rect x="${(x + .6).toFixed(1)}" y="314" width="${(.3 / total * 420).toFixed(1)}" height="9" rx="1.5" fill="var(--beat)"/>` : ""}`; }).join("");
    const curve = (a, b, k) => { const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2; return `M${a.x.toFixed(1)} ${a.y.toFixed(1)} Q${(mx + (b.y - a.y) * k).toFixed(1)} ${(my - (b.x - a.x) * k).toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`; };
    // fiber between sites, always drawn west to east so every arc bows north
    const LINKS = [[3, 0, .3], [0, 2, .3], [1, 4, .14], [2, 5, .16], [4, 5, .4], [5, 6, .5], [2, 6, .12], [3, 4, .12]].map(([a, b, k]) => curve(S[a], S[b], k));
    const PKT = [[0, 2.6, 0, "t"], [2, 3.4, -1.1, "t"], [3, 3.2, -2.2, "s"], [5, 1.8, -.6, "s"], [6, 3.6, -1.7, "t"], [7, 4.2, -3, "s"], [1, 2.2, -1.4, "s"]];
    const chips = [["Placed by power", `<path d="M2 -6 L-3 1 H1 L-1 6 L4 -1 H0 Z" fill="var(--amber)"/>`], ["Linked by fiber", `<path d="M-6 0 Q-3 -5 0 0 T6 0" fill="none" stroke="var(--beat)" stroke-width="1.8" stroke-linecap="round"/>`], ["Scheduled by software", `<rect x="-5" y="-5" width="10" height="10" rx="2" fill="none" stroke="var(--paper)" stroke-width="1.5"/><path d="M-2 -7.5 V-5 M2 -7.5 V-5 M-2 5 V7.5 M2 5 V7.5 M-7.5 -2 H-5 M-7.5 2 H-5 M5 -2 H7.5 M5 2 H7.5" stroke="var(--paper)" stroke-width="1.2"/>`]];
    const jobs = [["TRAIN", "shard 14 → Doña Ana, NM"], ["SERVE", "agents → Saline Twp., MI"], ["SYNC", "weights → Port Washington"]];
    return `<div class="viz" data-step="1">
      <div class="frame f1"><svg viewBox="0 0 460 396" role="img" aria-label="Log-scale ladder of cluster power from 10 megawatts in 2022 to 100 gigawatts in 2030, with Stargate Abilene at 0.3 gigawatts live and 1.2 planned in April 2026.">
        ${labels.map((l, i) => `<line class="gridl" x1="88" y1="${Y(i + 1)}" x2="450" y2="${Y(i + 1)}"/><text x="80" y="${Y(i + 1) + 5}" text-anchor="end" font-size="14">${l}</text>`).join("")}
        <polyline points="${ladder.map(([y, L]) => `${X(y)},${Y(L)}`).join(" ")}" fill="none" stroke="var(--paper)" stroke-width="1.5" stroke-dasharray="5 5" opacity=".7"/>
        ${ladder.map(([y, L]) => `<circle cx="${X(y)}" cy="${Y(L)}" r="6" fill="var(--paper)"/><text x="${X(y)}" y="330" text-anchor="middle" font-size="14">${y}</text>`).join("")}
        <text x="${X(2030) - 14}" y="${Y(5) + 5}" text-anchor="end" font-size="14">more than 20% of US power</text>
        <line x1="${X(2026.29)}" y1="${Y(live)}" x2="${X(2026.29)}" y2="${Y(plan)}" stroke="var(--beat)" stroke-width="1.5"/>
        <circle cx="${X(2026.29)}" cy="${Y(live)}" r="7" fill="var(--beat)"/>
        <circle cx="${X(2026.29)}" cy="${Y(plan)}" r="7" fill="var(--ink)" stroke="var(--beat)" stroke-width="2" stroke-dasharray="3 3"/>
        <text x="${X(2026.29) + 14}" y="${Y(live) + 5}" font-size="14" style="fill:var(--beat)">Abilene live, Apr 2026: 0.3 GW</text>
        <text x="${X(2026.29) + 14}" y="${Y(plan) + 18}" font-size="14" style="fill:var(--beat)">planned: 1.2 GW</text>
        <g transform="translate(96 360)"><line x1="0" y1="0" x2="22" y2="0" stroke="var(--paper)" stroke-dasharray="5 4"/><text x="30" y="5" font-size="14">Aschenbrenner’s ladder (2024)</text><circle cx="11" cy="22" r="5" fill="var(--beat)"/><text x="30" y="27" font-size="14">Stargate Abilene (Epoch AI)</text></g>
      </svg><p class="cap">One cluster per rung, ten times bigger every two years (dashed). Abilene in April 2026, per Epoch AI (blue).</p></div>
      <div class="frame f2"><svg viewBox="0 0 460 336" role="img" aria-label="Map of Stargate’s seven US sites: Abilene, Shackelford County and Milam County in Texas, Doña Ana County in New Mexico, Port Washington in Wisconsin, Saline Township in Michigan and Lordstown in Ohio, with over 9 GW planned in total.">
        ${usMap("fl2")}
        <text x="20" y="22" class="t-strong" font-size="17">Not one 100 GW campus. Seven sites.</text>
        <g class="fl-ghost" style="transform-origin:${S[0].x.toFixed(1)}px ${S[0].y.toFixed(1)}px"><circle cx="${S[0].x.toFixed(1)}" cy="${S[0].y.toFixed(1)}" r="150"/></g>
        ${S.map((s, i) => siteMark(s, i, "pop")).join("")}
        ${S.map(siteLabel).join("")}
        <text x="20" y="306" class="t-strong" font-size="12">9+ GW planned across the seven</text>
        <g transform="translate(440 302)"><circle cx="-128" cy="0" r="3.4" fill="var(--beat)"/><text x="-120" y="4" font-size="11.5">live today</text><circle cx="-56" cy="0" r="3.4" fill="var(--amber)"/><text x="-48" y="4" font-size="11.5">planned</text></g>
        ${strip}
      </svg><p class="cap">Stargate today, per Epoch AI (Apr 2026): seven US sites, 9+ GW planned by 2029. OpenAI moved Abilene’s extra 2.1 GW to other sites.</p></div>
      <div class="frame f3"><svg viewBox="0 0 460 352" role="img" aria-label="The same seven sites linked by long-haul fiber, with training and inference jobs flowing between them and a scheduler routing work by power.">
        ${usMap("fl3")}
        <text x="20" y="22" class="t-strong" font-size="17">One fleet, scheduled like one computer</text>
        ${LINKS.map((d, i) => `<path class="fl-fiber" d="${d}"/><path class="fl-fiber-glow" d="${d}" style="animation-delay:${(i * -.35).toFixed(2)}s"/>`).join("")}
        ${S.map((s, i) => siteMark(s, i, "glow")).join("")}
        ${PKT.map(([l, dur, begin, kind]) => `<circle r="2.8" class="fl-pkt ${kind}"><animateMotion dur="${dur}s" begin="${begin}s" repeatCount="indefinite" path="${LINKS[l]}"/></circle>`).join("")}
        <g transform="translate(12 252)"><rect width="164" height="62" rx="6" class="fl-card"/><text x="10" y="15" font-size="9.5" class="fl-k">FLEET SCHEDULER</text><rect class="fl-hl" x="5" y="20" width="154" height="13" rx="3"/>${jobs.map(([k, v], i) => `<text x="10" y="${30 + i * 13}" font-size="9.5" class="fl-tag ${k.toLowerCase()}">${k}</text><text x="44" y="${30 + i * 13}" font-size="10" class="t-strong">${v}</text>`).join("")}</g>
        ${chips.map(([l, ic], i) => `<g class="fl-chip" style="--cd:${i * 1.5}s" transform="translate(${12 + i * 147} 328)"><rect width="141" height="22" rx="11"/><g transform="translate(15 11)">${ic}</g><text x="28" y="15" font-size="12" class="t-strong">${l}</text></g>`).join("")}
      </svg><p class="cap">The fleet: placed by power, linked by fiber, scheduled by software. Links and jobs are illustrative.</p></div>
    </div>`;
  },

  memory() {
    const stacks = [[30, 36], [30, 112], [170, 36], [170, 112]];
    return `<div class="viz" data-step="1"><div class="pkg-wrap">
      <div class="pkg" id="pkg" role="img" aria-label="An AI accelerator package: substrate, silicon interposer, logic die and four HBM memory stacks.">
        <div class="pkg-rot" id="pkgRot">
          <div class="ly l-sub"></div>
          <div class="ly l-int"></div>
          <div class="ly l-die"></div>
          ${stacks.map(([x, y]) => `<div class="hbm" style="left:${x}px;top:${y}px">${Array.from({ length: 8 }, (_, i) => `<div class="hb" style="--i:${i}"></div>`).join("")}</div>`).join("")}
        </div>
      </div>
      <div>
        <div class="pkg-legend"><span><i style="background:var(--amber)"></i>HBM stacks</span><span><i style="background:var(--beat)"></i>Logic die</span><span><i style="background:var(--violet)"></i>Interposer (CoWoS)</span><span><i style="background:#2a4d70"></i>Substrate</span></div>
        <div class="cap-set" style="margin-top:calc(8 * var(--u))"><p class="cap c1">An AI accelerator package, assembled. Move your pointer to turn it.</p><p class="cap c2">Memory: SK hynix ran an 80% operating margin in Q3 2026, and more than half of its 2027–28 capacity is under long-term agreements.</p><p class="cap c3">Packaging: TrendForce sees the CoWoS shortfall narrowing from ~20% to ~10% by end-2026.</p></div>
      </div>
    </div></div>`;
  },

  agent() {
    const ports = [["Tools", 230, 44], ["Permissions", 356, 146], ["Payments", 230, 248], ["Memory", 104, 146]];
    const cards = [
      ["Ask", "Today", "var(--beat)", `<rect x="10" y="26" width="110" height="62" rx="12" fill="var(--ink-3)"/><text x="20" y="48" font-size="13" class="t-strong">Camping next</text><text x="20" y="64" font-size="13" class="t-strong">weekend. What</text><text x="20" y="80" font-size="13" class="t-strong">do I need?</text><text x="10" y="116" font-size="12">It plans a gear list.</text>`],
      ["Anticipate", "Arriving", "var(--amber)", `<rect x="10" y="26" width="110" height="44" rx="6" fill="var(--ink-3)" stroke="var(--amber)" stroke-opacity=".6"/><rect x="10" y="26" width="110" height="12" rx="6" fill="var(--amber)" fill-opacity=".8"/><text x="20" y="57" font-size="13" class="t-strong">Sat, Oct 17</text><text x="10" y="88" font-size="12">Yosemite trip on</text><text x="10" y="104" font-size="12">your calendar. Gear</text><text x="10" y="120" font-size="12">list drafted early.</text>`],
      ["Act", "Next", "var(--coral)", `<text x="10" y="40" font-size="12">Tent stakes</text><text x="10" y="56" font-size="12">Headlamp</text><text x="10" y="72" font-size="12">Stove fuel</text><line x1="10" y1="80" x2="120" y2="80" class="ax"/><rect x="6" y="90" width="118" height="28" rx="14" fill="var(--amber)"/><text x="65" y="108.5" text-anchor="middle" font-size="12" style="fill:var(--ink);font-weight:700">Confirm purchase</text><text x="10" y="140" font-size="12">You tap once.</text>`]
    ];
    const nodes = [["You", "“camping trip”", 230, 52, "var(--paper)"], ["Model", "plans the list", 340, 158, "var(--violet)"], ["Harness", "carts the gear", 230, 264, "var(--beat)"], ["You", "tap confirm", 120, 158, "var(--amber)"]];
    return `<div class="viz" data-step="1">
      <div class="frame f1"><svg viewBox="0 0 460 300" role="img" aria-label="An agent drawn as a brain inside a body: the model at the center, connected to the harness’s tools, permissions, payments and memory.">
        <rect x="104" y="44" width="252" height="204" rx="48" fill="none" stroke="var(--amber)" stroke-width="1.5" stroke-dasharray="6 6"/>
        ${ports.map(([n, x, y]) => `<line class="link" x1="230" y1="146" x2="${x}" y2="${y}" style="stroke:var(--amber)"/>`).join("")}
        <circle cx="230" cy="146" r="52" fill="var(--violet)" fill-opacity=".22" stroke="var(--violet)" stroke-width="2"/>
        <circle cx="230" cy="146" r="64" fill="none" stroke="var(--violet)" stroke-opacity=".3" class="brain-glow"/>
        <text x="230" y="142" text-anchor="middle" class="t-strong" font-size="19">Model</text>
        <text x="230" y="162" text-anchor="middle" font-size="14">the brain</text>
        ${ports.map(([n, x, y]) => `<rect x="${x - 50}" y="${y - 15}" width="100" height="30" rx="15" fill="var(--ink-2)" stroke="var(--amber)"/><text x="${x}" y="${y + 5}" text-anchor="middle" class="t-strong" font-size="14">${n}</text>`).join("")}
        <text x="230" y="290" text-anchor="middle" font-size="14" style="fill:var(--amber)">Harness: the body</text>
      </svg><p class="cap">The model decides. The harness is how it reaches the world.</p></div>
      <div class="frame f2"><svg viewBox="0 0 460 300" role="img" aria-label="Three steps toward buying camping gear: ask, anticipate from your calendar, then act with a confirm purchase button.">
        ${cards.map(([n, st, c, body], i) => { const x = 14 + i * 150; return `<g transform="translate(${x} 40)"><text x="0" y="0" class="t-strong" font-size="16"><tspan style="fill:var(--amber)">${i + 1}</tspan> ${n}</text><rect x="0" y="12" width="130" height="200" rx="8" fill="var(--ink-2)" stroke="var(--rule)"/><g transform="translate(0 0)">${body}</g><text x="10" y="200" font-size="12" style="fill:${c};font-weight:700">${st}</text></g>${i < 2 ? `<path d="M${x + 134} 150 h10 m-5 -5 l5 5 l-5 5" fill="none" stroke="var(--faint)" stroke-width="1.6"/>` : ""}`; }).join("")}
      </svg><p class="cap">My camping-trip example. Ask works today, ChatGPT Pulse shows anticipate arriving, and act is still being built.</p></div>
      <div class="frame f3"><svg viewBox="0 0 460 320" role="img" aria-label="A loop: you mention camping, the model plans, the harness finds and carts the gear, and you tap confirm.">
        <circle class="v-ring" cx="230" cy="158" r="106"/>
        <circle class="v-run2" cx="230" cy="158" r="106" transform="rotate(-90 230 158)"/>
        <text x="230" y="143" text-anchor="middle" font-size="14">agent =</text>
        <text x="230" y="162" text-anchor="middle" class="t-strong" font-size="15">model +</text>
        <text x="230" y="180" text-anchor="middle" class="t-strong" font-size="15">harness</text>
        ${nodes.map(([a, b, x, y, c]) => `<g><circle cx="${x}" cy="${y}" r="46" fill="var(--ink-2)" stroke="${c}" stroke-width="${c === "var(--amber)" ? 2.5 : 1.5}"/><text x="${x}" y="${y - 3}" text-anchor="middle" class="t-strong" font-size="15">${a}</text><text x="${x}" y="${y + 15}" text-anchor="middle" font-size="11.5">${b}</text></g>`).join("")}
      </svg><p class="cap">Full circle: the model decides, the harness acts, and you only say yes.</p></div>
    </div>`;
  },

  ooms() {
    const Y = o => 280 - o * 20, X = { 2019: 100, 2023: 250, 2027: 400 };
    const LV = [["Chip", "1 GPU", 3, "~1 kW"], ["Server", "8 GPUs", Math.log10(14300), "14.3 kW"], ["Rack", "72 GPUs", Math.log10(1.2e5), "~120 kW"], ["Cluster", "~100k GPUs", Math.log10(1.2e8), "~120 MW"], ["Campus", "Abilene, planned", Math.log10(1.2e9), "1.2 GW"]];
    const LX = lg => 130 + (lg - 2) * 38;
    return `<div class="viz" data-step="1">
      <div class="frame f1"><svg viewBox="0 0 460 320" role="img" aria-label="Effective compute in OOMs above GPT-2: GPT-4 about 4.5 to 6 OOMs higher in 2023, and Aschenbrenner’s 2027 projection about 7.5 to 12.">
        ${[0, 2, 4, 6, 8, 10, 12].map(o => `<line class="gridl" x1="56" y1="${Y(o)}" x2="440" y2="${Y(o)}"/><text x="48" y="${Y(o) + 5}" text-anchor="end" font-size="13">${o}</text>`).join("")}
        <text x="16" y="${Y(6)}" font-size="13" transform="rotate(-90 16 ${Y(6)})" text-anchor="middle">OOMs above GPT-2</text>
        <text x="64" y="26" class="t-strong" font-size="15">AGI is the starting line, not the finish line.</text>
        <line x1="${X[2019]}" y1="${Y(0)}" x2="${X[2023]}" y2="${Y(5.25)}" stroke="var(--paper)" stroke-width="1.5"/>
        <line x1="${X[2023]}" y1="${Y(5.25)}" x2="${X[2027]}" y2="${Y(10.25)}" stroke="var(--amber)" stroke-width="1.5" stroke-dasharray="5 5"/>
        <circle cx="${X[2019]}" cy="${Y(0)}" r="7" fill="var(--paper)"/>
        <text x="${X[2019]}" y="244" text-anchor="middle" class="t-strong" font-size="16">GPT-2</text>
        <text x="${X[2019]}" y="262" text-anchor="middle" font-size="14">preschooler</text>
        <rect x="${X[2023] - 6}" y="${Y(6)}" width="12" height="${Y(4.5) - Y(6)}" fill="var(--paper)" opacity=".3"/>
        <circle cx="${X[2023]}" cy="${Y(5.25)}" r="7" fill="var(--paper)"/>
        <text x="${X[2023] + 14}" y="${Y(5.25) - 4}" class="t-strong" font-size="16">GPT-4</text>
        <text x="${X[2023] + 14}" y="${Y(5.25) + 14}" font-size="14">smart high schooler</text>
        <rect x="${X[2027] - 6}" y="${Y(12)}" width="12" height="${Y(7.5) - Y(12)}" fill="none" stroke="var(--amber)" stroke-dasharray="4 3"/>
        <circle cx="${X[2027]}" cy="${Y(10.25)}" r="8" fill="var(--ink)" stroke="var(--amber)" stroke-width="2"/>
        <text x="${X[2027] + 14}" y="${Y(10.25) + 5}" class="t-strong" font-size="16" style="fill:var(--amber)">AGI?</text>
        ${[2019, 2023, 2027].map(y => `<text x="${X[y]}" y="304" text-anchor="middle" font-size="14">${y}</text>`).join("")}
      </svg><p class="cap">Aschenbrenner’s count of effective compute. Bars are his ranges; 2027 is his projection.</p></div>
      <div class="frame f2"><svg viewBox="0 0 460 310" role="img" aria-label="Power per level on a log scale: chip about 1 kW, server 14.3 kW, rack about 120 kW, cluster about 120 MW, campus 1.2 GW.">
        <path d="M${LX(3)} 32 V24 H${LX(LV[4][2])} V32" fill="none" stroke="var(--amber)" stroke-width="1.5"/>
        <text x="${(LX(3) + LX(LV[4][2])) / 2}" y="16" text-anchor="middle" class="t-strong" font-size="14">about six OOMs, chip to campus</text>
        ${LV.map(([n, sub, lg, v], i) => { const y = 64 + i * 50; return `<text x="118" y="${y - 1}" text-anchor="end" class="t-strong" font-size="16">${n}</text><text x="118" y="${y + 16}" text-anchor="end" font-size="12">${sub}</text><rect x="130" y="${y - 12}" width="${(LX(lg) - 130).toFixed(1)}" height="24" fill="var(--amber)" opacity="${(0.4 + i * 0.13).toFixed(2)}"/><text x="${(LX(lg) + 8).toFixed(1)}" y="${y + 5}" class="t-strong" font-size="14">${v}</text>`; }).join("")}
        <line class="ax" x1="130" y1="292" x2="440" y2="292"/>
        ${[[3, "1 kW"], [6, "1 MW"], [9, "1 GW"]].map(([lg, l]) => `<line class="ax" x1="${LX(lg)}" y1="288" x2="${LX(lg)}" y2="296"/><text x="${LX(lg)}" y="309" text-anchor="middle" font-size="12">${l}</text>`).join("")}
      </svg><p class="cap">Power per level, log scale. The cluster is my estimate, scaled from Epoch AI’s Abilene figures.</p></div>
      <div class="frame f3"><div class="oomcalc">
        <label class="oc-l" for="oomRange">Multiply one GPU’s power (about 1 kW) by</label>
        <output class="oc-x" id="oomX" for="oomRange">×1,000</output>
        <input class="oc-range" type="range" id="oomRange" min="0" max="6" step="0.5" value="3" aria-describedby="oomRead">
        <p class="oc-o" id="oomRead">3 OOMs. About 1 MW, between a rack and a cluster.</p>
        <ol class="oc-levels">${LV.map(l => `<li>${l[0]}</li>`).join("")}</ol>
      </div><p class="cap">OOMs = log₁₀ of the multiple. 10× is one OOM, 3× about half of one, 30× about one and a half.</p></div>
    </div>`;
  },

  builders() {
    const D = [["Feb ’25", .25], ["May ’25", 1.0], ["Aug ’25", 2.1], ["Nov ’25", 4.1], ["Feb ’26", 5.5], ["May ’26", 13.7], ["Aug ’26", 20.2], ["Nov ’26", 1.6]];
    const Y = v => 270 - v * 10;
    // slide 2: every lab's plan lands on the same four-layer stack, drawn in isometric
    const SW = 176, SH = 62, ST = 16, CX = 168, CY = [108, 154, 200, 246];
    const STACK = [
      ["Chips", "TSMC", "#6aa8ff", [0, 1, 2].map(i => [0, 1, 2].map(j => `<rect x="${18 + i * 24}" y="${18 + j * 24}" width="16" height="16" rx="2"/>`).join("")).join("")],
      ["Memory", "Micron, SanDisk", "#3fd6c8", [0, 1, 2, 3].map(k => `<rect x="12" y="${14 + k * 19}" width="76" height="12" rx="2"/>`).join("")],
      ["Datacenters", "CoreWeave, IREN, Nebius", "#d4e3f0", [0, 1, 2, 3, 4].map(k => `<rect x="${10 + k * 17}" y="14" width="12" height="72" rx="2"/>`).join("")],
      ["Power", "Bloom Energy", "#ffd98a", `<path d="M58 8 L26 56 H48 L40 92 L74 40 H52 Z"/>`]
    ];
    const slab = (cy, i, c, ic) => {
      const t = `${CX},${cy - SH / 2} ${CX + SW / 2},${cy} ${CX},${cy + SH / 2} ${CX - SW / 2},${cy}`;
      const l = `${CX - SW / 2},${cy} ${CX},${cy + SH / 2} ${CX},${cy + SH / 2 + ST} ${CX - SW / 2},${cy + ST}`;
      const r = `${CX},${cy + SH / 2} ${CX + SW / 2},${cy} ${CX + SW / 2},${cy + ST} ${CX},${cy + SH / 2 + ST}`;
      return `<g class="bd-slab" style="--c:${c};--d:${(.1 + (3 - i) * .15).toFixed(2)}s"><polygon points="${l}" class="l"/><polygon points="${r}" class="r"/><polygon points="${t}" class="t"/><g transform="matrix(${SW / 200} ${SH / 200} ${-SW / 200} ${SH / 200} ${CX} ${cy - SH / 2})" class="ic">${ic}</g></g>`;
    };
    const LABS = ["Lab A", "Lab B", "Lab C"];
    const FLOWS = [`M98 58 Q100 70 ${CX - 22} ${CY[0] - SH / 2 + 12}`, `M${CX} 58 V${CY[0] - SH / 2 + 2}`, `M238 58 Q236 70 ${CX + 22} ${CY[0] - SH / 2 + 12}`];
    return `<div class="viz" data-step="1">
      <div class="frame f1"><svg viewBox="0 0 460 310" role="img" aria-label="Situational Awareness LP’s disclosed US positions by 13F filing date, rising from about $0.25 billion in February 2025 to $20.2 billion in August 2026, then falling to $1.6 billion in November 2026 after a forced sale.">
        ${[0, 5, 10, 15, 20].map(v => `<line class="gridl" x1="56" y1="${Y(v)}" x2="440" y2="${Y(v)}"/><text x="48" y="${Y(v) + 5}" text-anchor="end" font-size="13">${v ? "$" + v + "B" : "$0"}</text>`).join("")}
        <line class="ax" x1="56" y1="${Y(0)}" x2="440" y2="${Y(0)}"/>
        ${D.map(([l, v], i) => { const x = 66 + i * 47; return `<rect x="${x}" y="${Y(v)}" width="38" height="${(v * 10).toFixed(1)}" fill="var(--amber)" opacity="${(0.5 + i * 0.08).toFixed(2)}"/><text x="${x + 19}" y="${Y(v) - 8}" text-anchor="middle" class="t-strong" font-size="13">${v < 1 ? "$0.25B" : "$" + v.toFixed(1) + "B"}</text><text x="${x + 19}" y="292" text-anchor="middle" font-size="12">${l}</text>`; }).join("")}
      </svg><p class="cap">US positions disclosed in each 13F filing, by filing date. Not total assets; shorts and non-US holdings aren’t shown.</p></div>
      <div class="frame f2"><svg viewBox="0 0 460 300" role="img" aria-label="Three rival labs all feed into the same four-layer stack: chips, memory, data centers and power, with example companies from the fund’s filings.">
        <text x="16" y="17" class="t-strong" font-size="15">Whoever wins the lab race…</text>
        ${LABS.map((l, i) => `<g transform="translate(${70 + i * 70} 36)"><rect width="56" height="22" rx="11" class="bd-lab"/><text x="28" y="15.5" text-anchor="middle" font-size="12" class="t-strong">${l}</text></g>`).join("")}
        <g transform="translate(168 28)" class="bd-crown"><path d="M-9 4 L-9 -4 L-4.5 0 L0 -6 L4.5 0 L9 -4 L9 4 Z"/><text x="0" y="3" text-anchor="middle" font-size="7" class="bd-q">?</text></g>
        ${FLOWS.map(d => `<path d="${d}" class="bd-flow"/>`).join("")}
        ${FLOWS.map((d, i) => `<circle r="2.6" class="bd-cash"><animateMotion dur="1.8s" begin="${(-i * .6).toFixed(1)}s" repeatCount="indefinite" path="${d}"/></circle>`).join("")}
        ${[...STACK].reverse().map(([n, ex, c, ic], k) => slab(CY[3 - k], 3 - k, c, ic)).join("")}
        ${STACK.map(([n, ex, c], i) => `<g class="bd-lbl" style="--d:${(.5 + i * .15).toFixed(2)}s"><line x1="${CX + SW / 2 + 4}" y1="${CY[i] + 8}" x2="${CX + SW / 2 + 16}" y2="${CY[i] + 8}" stroke="${c}"/><text x="${CX + SW / 2 + 22}" y="${CY[i] + 6}" class="t-strong" font-size="16">${n}</text><text x="${CX + SW / 2 + 22}" y="${CY[i] + 22}" font-size="12.5">${ex}</text></g>`).join("")}
        <text x="${CX + SW / 2 + 22}" y="292" class="t-strong bd-all" font-size="15">…buys all four.</text>
      </svg><p class="cap">Examples from the fund’s 2026 filings, by the layer they build. Not investment advice.</p></div>
      <div class="frame f3"><svg viewBox="0 0 460 300" role="img" aria-label="In the 1990s telecom bust, every dollar of bonds paid back about 20 cents and WorldCom and Global Crossing went bankrupt, but the fiber stayed in the ground, still lit.">
        <defs><linearGradient id="bdSoil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14283f" stop-opacity=".9"/><stop offset="1" stop-color="#07101d" stop-opacity="0"/></linearGradient></defs>
        <text x="16" y="22" class="t-strong" font-size="16">The 1990s telecom boom</text>
        <g transform="translate(18 40)"><g class="bd-bond"><rect width="128" height="74" rx="3"/><rect x="5" y="5" width="118" height="64" rx="2" class="in"/><text x="64" y="22" text-anchor="middle" font-size="10" class="bd-bk">TELECOM BOND</text><text x="64" y="52" text-anchor="middle" class="bd-bv">$1.00</text></g></g>
        <path d="M152 77 H196 m-7 -6 l7 6 l-7 6" class="bd-arrow"/>
        <g class="bd-coin"><circle cx="228" cy="77" r="26"/><text x="228" y="83" text-anchor="middle" class="bd-cv">20¢</text></g>
        <text x="228" y="122" text-anchor="middle" font-size="12.5">paid back after the bust</text>
        ${[["WorldCom", 300, 66, 44, 104], ["Global Crossing", 370, 86, 64, 84]].map(([n, x, y, w, h], i) => `<g class="bd-bldg"><rect x="${x}" y="${y}" width="${w}" height="${h}"/>${Array.from({ length: Math.floor((h - 12) / 12) * Math.floor((w - 8) / 10) }, (_, k) => { const cols = Math.floor((w - 8) / 10), cx = x + 6 + (k % cols) * 10, cy = y + 8 + Math.floor(k / cols) * 12; return `<rect x="${cx}" y="${cy}" width="5" height="6" class="${(k * 7 + i) % 5 ? "w" : "w lit"}"/>`; }).join("")}<text x="${x + w / 2}" y="186" text-anchor="middle" font-size="12" class="t-strong">${n}</text></g><g class="bd-stamp" style="--d:${(.6 + i * .35).toFixed(2)}s;transform-origin:${x + w / 2}px ${y + h / 2}px"><rect x="${x + w / 2 - 38}" y="${y + h / 2 - 11}" width="76" height="22" rx="3" transform="rotate(-14 ${x + w / 2} ${y + h / 2})"/><text x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle" transform="rotate(-14 ${x + w / 2} ${y + h / 2})">BANKRUPT</text></g>`).join("")}
        <rect x="0" y="170" width="460" height="130" fill="url(#bdSoil)"/>
        <line x1="0" y1="170" x2="460" y2="170" class="bd-ground"/>
        <path d="M0 206 H460 M0 262 H460" class="bd-strata"/>
        <rect x="-6" y="222" width="472" height="16" rx="8" class="bd-pipe"/>
        <line x1="0" y1="230" x2="460" y2="230" class="bd-fiber"/>
        <line x1="0" y1="230" x2="460" y2="230" class="bd-light"/>
        <text x="230" y="288" text-anchor="middle" class="t-strong" font-size="16">The fiber stayed in the ground.</text>
      </svg><p class="cap">Telecoms crash, 2001: $500B+ invested, mostly debt. WorldCom and Global Crossing went bankrupt.</p></div>
    </div>`;
  },

  moat() {
    const X = y => 70 + (y - 2010) * 25, Y = o => 270 - o * 22;
    const yr = 14, lo = yr * Math.log10(4), hi = yr * Math.log10(5), mid = yr * Math.log10(4.5), moore = yr * Math.log10(Math.SQRT2);
    const mk = [["TSMC", 70], ["Samsung", 176], ["SK hynix", 284], ["Intel", 390]];
    const layer = (y, c, o) => `<polygon points="40,${y} 150,${y - 36} 260,${y} 150,${y + 36}" fill="${c}" fill-opacity="${o}" stroke="var(--paper)" stroke-opacity=".35"/>`;
    return `<div class="viz" data-step="1">
      <div class="frame f1"><svg viewBox="0 0 460 310" role="img" aria-label="Growth since 2010 in OOMs: frontier AI training compute at 4 to 5 times a year reaches about 9 OOMs by 2024, while Moore’s pace reaches about 2.">
        ${[0, 2, 4, 6, 8, 10].map(o => `<line class="gridl" x1="62" y1="${Y(o)}" x2="424" y2="${Y(o)}"/><text x="54" y="${Y(o) + 5}" text-anchor="end" font-size="13">${o}</text>`).join("")}
        <text x="16" y="${Y(5)}" font-size="13" transform="rotate(-90 16 ${Y(5)})" text-anchor="middle">OOMs since 2010</text>
        <polygon points="${X(2010)},${Y(0)} ${X(2024)},${Y(lo).toFixed(1)} ${X(2024)},${Y(hi).toFixed(1)}" fill="var(--beat)" fill-opacity=".22"/>
        <line x1="${X(2010)}" y1="${Y(0)}" x2="${X(2024)}" y2="${Y(mid).toFixed(1)}" stroke="var(--beat)" stroke-width="2.5"/>
        <line x1="${X(2010)}" y1="${Y(0)}" x2="${X(2024)}" y2="${Y(moore).toFixed(1)}" stroke="var(--paper)" stroke-width="2" stroke-dasharray="6 5"/>
        <text x="412" y="28" text-anchor="end" class="t-strong" font-size="15" style="fill:var(--beat)">Frontier AI training compute, 4–5× a year</text>
        <text x="412" y="46" text-anchor="end" font-size="14">about 9 OOMs since 2010</text>
        <text x="412" y="212" text-anchor="end" class="t-strong" font-size="14">Moore’s pace: about 2 OOMs</text>
        ${[2010, 2015, 2020, 2024].map(y => `<text x="${X(y)}" y="292" text-anchor="middle" font-size="13">${y}</text>`).join("")}
      </svg><p class="cap">Growth rates, not model-by-model data: Epoch AI’s 4–5× a year vs. a doubling every two years, 2010–2024.</p></div>
      <div class="frame f2"><svg viewBox="0 0 460 310" role="img" aria-label="Four chipmakers, TSMC, Samsung, SK hynix and Intel, all depend on one supplier, ASML, for the newest EUV machines.">
        <text x="230" y="24" text-anchor="middle" font-size="14">Committed to ASML’s newest EUV machine</text>
        ${mk.map(([n, x]) => `<line class="link" x1="${x}" y1="76" x2="230" y2="190"/>`).join("")}
        ${mk.map(([n, x]) => `<rect x="${x - 44}" y="44" width="88" height="32" rx="16" fill="var(--ink-2)" stroke="var(--beat)"/><text x="${x}" y="65" text-anchor="middle" class="t-strong" font-size="14">${n}</text>`).join("")}
        <circle cx="230" cy="214" r="38" fill="var(--amber)"/>
        <text x="230" y="220" text-anchor="middle" font-size="18" style="fill:var(--ink);font-weight:800">ASML</text>
        <text x="280" y="214" font-size="14" class="t-strong" style="fill:var(--amber)">~$380–400M each</text>
        <text x="230" y="278" text-anchor="middle" class="t-strong" font-size="15">The only seller of EUV machines</text>
        <text x="230" y="297" text-anchor="middle" font-size="14">for the most advanced chips</text>
      </svg><p class="cap">TechTimes, September 2026.</p></div>
      <div class="frame f3"><svg viewBox="0 0 460 290" role="img" aria-label="A stack of chip layers with three possible new chokepoints: hybrid bonding, advanced packaging and inspection.">
        <text x="230" y="24" text-anchor="middle" class="t-strong" font-size="15">Where the next chokepoints could form</text>
        ${layer(210, "var(--coral)", .7)}${layer(180, "var(--amber)", .7)}${layer(150, "var(--beat)", .65)}${layer(120, "var(--violet)", .75)}
        <path d="M236 132 L276 104" stroke="var(--paper)" stroke-width="1"/><text x="282" y="100" class="t-strong" font-size="15">Hybrid bonding</text><text x="282" y="118" font-size="14">fuses stacked layers</text>
        <path d="M260 180 L276 176" stroke="var(--paper)" stroke-width="1"/><text x="282" y="172" class="t-strong" font-size="15">Advanced packaging</text><text x="282" y="190" font-size="14">joins chips in one package</text>
        <path d="M222 226 L276 246" stroke="var(--paper)" stroke-width="1"/><text x="282" y="244" class="t-strong" font-size="15">Inspection</text><text x="282" y="262" font-size="14">finds buried flaws</text>
      </svg><p class="cap">My read of where one-or-two-company steps could form as chips go 3D.</p></div>
    </div>`;
  },

  heat() {
    const fins = (x0, n, y, h) => Array.from({ length: n }, (_, i) => `<rect x="${x0 + i * 22}" y="${y}" width="10" height="${h}" rx="2" fill="var(--ink-3)" stroke="var(--rule)"/>`).join("");
    const up = (x, d) => `<path class="heat-rise" style="animation-delay:${d}s" d="M${x} 64 V24 M${x - 5} 31 L${x} 24 L${x + 5} 31" fill="none" stroke="var(--coral)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
    const vein = "M100 140 H360 M150 140 C170 120 182 96 196 62 M150 140 C170 160 182 184 196 218 M215 140 C236 116 250 92 262 58 M215 140 C236 164 250 188 262 222 M280 140 C298 120 310 100 322 70 M280 140 C298 160 310 180 322 210 M182 104 C200 96 214 92 230 92 M182 176 C200 184 214 188 230 188 M250 100 C266 96 280 96 292 98 M250 180 C266 184 280 184 292 182";
    return `<div class="viz" data-step="1">
      <div class="frame f1"><svg viewBox="0 0 460 260" role="img" aria-label="A flat chip under a heat sink: heat from its single layer of transistors has a short path straight up.">
        ${Array.from({ length: 9 }, (_, i) => up(126 + i * 26, i * .22)).join("")}
        ${fins(96, 13, 70, 56)}
        <rect x="86" y="124" width="288" height="14" rx="2" fill="var(--ink-3)" stroke="var(--rule)"/>
        <rect x="120" y="142" width="220" height="12" fill="var(--violet)"/>
        <rect x="96" y="156" width="268" height="18" fill="#15304a" stroke="#2a4d70"/>
        ${Array.from({ length: 12 }, (_, i) => `<circle cx="${109 + i * 22}" cy="181" r="4" fill="#4a7aa8"/>`).join("")}
        <text x="230" y="216" text-anchor="middle" class="t-strong" font-size="17">One flat layer of transistors</text>
        <text x="230" y="238" text-anchor="middle" font-size="15">Every hot spot sits right under the heat sink.</text>
      </svg><p class="cap">Moore, 1965: flat chips keep a cooling surface close to every source of heat.</p></div>
      <div class="frame f2"><svg viewBox="0 0 460 300" role="img" aria-label="A stacked chip whose bottom layer’s heat must cross every layer above it, next to rack power rising from about 120 kW to about 600 kW.">
        ${fins(42, 8, 30, 30)}
        <rect x="34" y="60" width="184" height="10" rx="2" fill="var(--ink-3)" stroke="var(--rule)"/>
        ${["var(--violet)", "var(--beat)", "var(--amber)", "var(--coral)"].map((c, i) => `<rect x="44" y="${78 + i * 30}" width="164" height="20" fill="${c}" opacity="${(0.5 + i * 0.16).toFixed(2)}"/>`).join("")}
        <path class="heat-path" d="M126 168 V86" stroke="var(--paper)" stroke-width="2.4" stroke-dasharray="5 5"/>
        <path d="M120 93 L126 86 L132 93" fill="none" stroke="var(--paper)" stroke-width="2.4" stroke-linecap="round"/>
        <text x="126" y="214" text-anchor="middle" class="t-strong" font-size="16">Stacked chip</text>
        <text x="126" y="234" text-anchor="middle" font-size="14">The bottom layer’s heat</text>
        <text x="126" y="252" text-anchor="middle" font-size="14">crosses every layer above it.</text>
        <text x="355" y="30" text-anchor="middle" class="t-strong" font-size="16">Power per rack</text>
        <line class="ax" x1="270" y1="250" x2="440" y2="250"/>
        <rect x="276" y="216" width="50" height="34" fill="var(--amber)"/>
        <rect x="380" y="80" width="50" height="170" fill="var(--coral)"/>
        <text x="301" y="206" text-anchor="middle" class="t-strong" font-size="15">~120 kW</text>
        <text x="405" y="70" text-anchor="middle" class="t-strong" font-size="15">~600 kW</text>
        <text x="301" y="270" text-anchor="middle" font-size="12">GB200 NVL72</text>
        <text x="405" y="270" text-anchor="middle" font-size="12">Kyber design</text>
        <text x="405" y="288" text-anchor="middle" font-size="12" style="fill:var(--coral)">liquid only</text>
      </svg><p class="cap">Left: why stacking traps heat. Right: Nvidia rack power, per DCD (March 2025).</p></div>
      <div class="frame f3"><svg viewBox="0 0 460 290" role="img" aria-label="Top view of a chip with branching coolant channels, shaped like leaf veins, etched into the back of the silicon and flowing past hot spots.">
        <rect x="100" y="40" width="260" height="200" rx="6" fill="var(--ink-2)" stroke="var(--violet)" stroke-width="1.5"/>
        <circle cx="200" cy="100" r="30" fill="var(--coral)" opacity=".22"/><circle cx="276" cy="186" r="34" fill="var(--coral)" opacity=".2"/><circle cx="160" cy="196" r="22" fill="var(--coral)" opacity=".18"/>
        <path d="${vein}" fill="none" stroke="var(--beat)" stroke-width="6" stroke-linecap="round" opacity=".18"/>
        <path class="coolant" d="${vein}" fill="none" stroke="var(--beat)" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M40 140 H92 M84 133 L92 140 L84 147" fill="none" stroke="var(--beat)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M368 140 H420 M412 133 L420 140 L412 147" fill="none" stroke="var(--beat)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="40" y="126" font-size="14">coolant in</text>
        <text x="420" y="126" text-anchor="end" font-size="14">out</text>
        <text x="230" y="272" text-anchor="middle" class="t-strong" font-size="16">Up to 3× better heat removal than cold plates</text>
      </svg><p class="cap">Microsoft, 2025: channels etched into the back of the silicon, shaped like leaf veins.</p></div>
    </div>`;
  },

  neocloud() {
    // ---- frame 1: who rents from whom, as a building cross-section
    const racks = Array.from({ length: 8 }, (_, i) => `<rect x="${92 + i * 36}" y="128" width="26" height="54" rx="2" fill="#11263c" stroke="var(--violet)"/>${[0, 1, 2, 3].map(k => `<rect class="nc-led" style="animation-delay:${((i * 4 + k) * .13 % 1.6).toFixed(2)}s" x="${96 + i * 36}" y="${134 + k * 12}" width="18" height="5" rx="1" fill="var(--beat)"/>`).join("")}`).join("");
    const tenants = [["AI labs", 70], ["Startups", 168], ["Microsoft", 266], ["Meta", 364]];
    const roof = tenants.map(([n, x], i) => `<rect x="${x - 40}" y="22" width="80" height="34" rx="5" fill="var(--ink-2)" stroke="${i > 1 ? "var(--amber)" : "var(--rule)"}" stroke-width="${i > 1 ? 1.6 : 1}"/><text x="${x}" y="44" text-anchor="middle" font-size="13" class="t-strong" ${i > 1 ? `style="fill:var(--amber)"` : ""}>${n}</text>`).join("");
    const up = tenants.map(([, x], i) => `<path id="ncUp${i}" d="M${x} 118 V60" fill="none"/><circle r="3.6" fill="var(--beat)"><animateMotion dur="1.8s" begin="-${(i * .45).toFixed(2)}s" repeatCount="indefinite"><mpath href="#ncUp${i}"/></animateMotion></circle>`).join("");
    const down = tenants.map(([, x], i) => `<path id="ncDn${i}" d="M${x + 14} 60 V118" fill="none"/><text font-size="12" font-weight="800" style="fill:var(--amber)" text-anchor="middle">$<animateMotion dur="1.8s" begin="-${(i * .45 + .9).toFixed(2)}s" repeatCount="indefinite"><mpath href="#ncDn${i}"/></animateMotion></text>`).join("");
    const F1 = `<svg viewBox="0 -8 460 308" role="img" aria-label="A building cross-section. On the bottom floor, a landlord supplies the shell and power. On the middle floor, the neocloud runs racks of GPUs. On the roof, tenants rent GPU-hours: AI labs, startups, and the hyperscalers Microsoft and Meta. GPU-hours flow up and dollars flow down.">
        ${roof}
        <path d="M228 14 V8 H402 V14" fill="none" stroke="var(--amber)" stroke-width="1.2"/><text x="315" y="4" text-anchor="middle" font-size="11" font-weight="700" style="fill:var(--amber);letter-spacing:.12em">HYPERSCALERS, RENTING</text>
        ${up}${down}
        <rect x="70" y="118" width="320" height="86" rx="4" fill="none" stroke="var(--violet)" stroke-width="1.4"/>
        ${racks}
        <text x="230" y="198" text-anchor="middle" font-size="12" class="t-strong" style="fill:var(--violet)">NEOCLOUD: GPUs, network, software</text>
        <rect x="50" y="208" width="360" height="54" rx="3" fill="var(--ink-2)" stroke="var(--rule)"/>
        <path d="M70 262 V226 H130 V262" fill="none" stroke="var(--rule)"/>
        <path class="nc-bolt" d="M362 216 L348 238 H360 L352 256 L374 230 H362 L370 216 Z" fill="var(--amber)"/>
        <text x="230" y="234" text-anchor="middle" font-size="12" class="t-strong">LANDLORD: land, shell, power</text>
        <text x="230" y="250" text-anchor="middle" font-size="11">owned or leased</text>
        <line class="ax" x1="20" y1="262" x2="440" y2="262"/>
        <text x="230" y="288" text-anchor="middle" font-size="13"><tspan style="fill:var(--beat)" font-weight="700">● GPU-hours</tspan> go up. <tspan style="fill:var(--amber)" font-weight="700">$</tspan> comes down.</text>
      </svg>`;

    // ---- frame 2: the price board and a cluster bill calculator
    const ROWS = [["AWS, on demand", 6.88, "var(--coral)"], ["Nebius, Oct 2026", 4.50, "var(--violet)"], ["Nebius, May 2026", 2.95, "var(--violet)"], ["Neocloud average", 3.06, "var(--beat)"]];
    const board = ROWS.map(([n, v, c], i) => `<li style="--w:${(v / 6.88 * 100).toFixed(1)}%;--c:${c}"><span class="n">${n}</span><span class="b"><i></i></span><span class="v">$${v.toFixed(2)}</span></li>`).join("");
    const F2 = `<div class="nccalc">
        <p class="nc-k">One H100, one hour</p>
        <ol class="nc-board">${board}</ol>
        <label class="oc-l" for="ncRange">Rent <b id="ncN">1,000</b> H100s for 30 days</label>
        <input class="oc-range" type="range" id="ncRange" min="100" max="10000" step="100" value="1000">
        <div class="nc-bills" id="ncBills"></div>
      </div>`;

    // ---- frame 3: whose money, and on what terms
    const arc = (from, to, r, c, w) => { const a0 = (from / 100) * 2 * Math.PI - Math.PI / 2, a1 = (to / 100) * 2 * Math.PI - Math.PI / 2; const p = a => [140 + r * Math.cos(a), 150 + r * Math.sin(a)]; const [x0, y0] = p(a0), [x1, y1] = p(a1); return `<path d="M${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 ${to - from > 50 ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="${c}" stroke-width="${w}"/>`; };
    const F3 = `<svg viewBox="0 0 460 300" role="img" aria-label="Nebius has more than 40 billion dollars of contracted revenue; about 32 billion, roughly four fifths, comes from Microsoft and Meta. Microsoft pays whether or not it uses the capacity. Nebius targets 5 gigawatts of contracted power by the end of 2026.">
        <text x="20" y="26" class="t-strong" font-size="15">Nebius contracted revenue: $40B+</text>
        <circle cx="140" cy="150" r="86" fill="none" stroke="var(--ink-3)" stroke-width="30"/>
        <g class="nc-donut">${arc(0, 48, 86, "var(--amber)", 30)}${arc(48.6, 79.4, 86, "var(--coral)", 30)}${arc(80, 99.4, 86, "var(--beat)", 30)}</g>
        <text x="140" y="146" text-anchor="middle" class="t-strong" font-size="24">~80%</text>
        <text x="140" y="166" text-anchor="middle" font-size="12">from two buyers</text>
        ${[["Microsoft", "$17.4B–19.4B, 5 yrs", "var(--amber)"], ["Meta", "$3B, then $12B firm (up to $27B)", "var(--coral)"], ["Everyone else", "the remaining ~20%", "var(--beat)"]].map(([a, b, c], i) => `<rect x="262" y="${78 + i * 46}" width="12" height="12" rx="2" fill="${c}"/><text x="282" y="${88 + i * 46}" class="t-strong" font-size="14">${a}</text><text x="282" y="${105 + i * 46}" font-size="12">${b}</text>`).join("")}
        <text x="20" y="272" font-size="13"><tspan class="t-strong" style="fill:var(--amber)">Take-or-pay:</tspan> Microsoft pays whether or not it uses the GPUs.</text>
        <text x="20" y="292" font-size="13"><tspan class="t-strong" style="fill:var(--beat)">Next:</tspan> 5 GW of contracted power targeted by end of 2026.</text>
      </svg>`;

    return `<div class="viz" data-step="1">
      <div class="frame f1">${F1}<p class="cap">How a neocloud stacks up. Microsoft and Meta are on the roof as tenants, not landlords.</p></div>
      <div class="frame f2">${F2}<p class="cap">Per H100-hour. AWS and Nebius list prices; neocloud average from Silicon Data. Contracts get discounts.</p></div>
      <div class="frame f3">${F3}<p class="cap">Firm commitments only, approximate, from Motley Fool’s read of Nebius filings (Oct 2026).</p></div>
    </div>`;
  },

  saas() {
    // ---- frame 1: the sell-off and the round trip, drawn as a schematic index line
    const X = m => 40 + m * 39, Y = v => 250 - (v - 70) * 4.5, P = (m, v) => `${X(m).toFixed(1)} ${Y(v).toFixed(1)}`;
    const PTS = [[0, 100], [.4, 101], [.85, 102], [1.1, 92], [1.5, 88], [2, 84], [2.5, 86], [3, 79], [3.4, 75.4], [4, 80], [4.6, 84], [5.05, 82], [5.6, 85], [6, 86], [6.8, 92], [7.85, 97], [8.5, 100], [9, 103], [9.2, 105]];
    const d = PTS.map(([m, v], i) => `${i ? "L" : "M"}${P(m, v)}`).join(" ");
    const months = "JFMAMJJASO".split("").map((c, i) => `<text x="${(X(i) + 19.5).toFixed(1)}" y="276" text-anchor="middle" font-size="12">${c}</text>`).join("");
    const F1 = `<svg viewBox="0 0 460 290" role="img" aria-label="Schematic of the S&amp;P 500 software and services index in 2026. It fell after Anthropic’s Cowork plug-ins in early February, bottomed in April more than 26% below its late-January level, recovered after Salesforce and Anthropic launched Claudeforce in August, and on October 6 hit its highest level since November 2025.">
        <defs><linearGradient id="spLine" gradientUnits="userSpaceOnUse" x1="40" y1="0" x2="400" y2="0"><stop offset=".55" stop-color="#f4977a"/><stop offset=".85" stop-color="#6aa8ff"/></linearGradient>
        <linearGradient id="spFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4977a" stop-opacity=".22"/><stop offset="1" stop-color="#f4977a" stop-opacity="0"/></linearGradient></defs>
        <path class="sp-area" d="${d} L${X(9.2).toFixed(1)} 256 L40 256 Z" fill="url(#spFill)"/>
        <line class="ax" x1="40" y1="256" x2="430" y2="256"/>${months}
        <path class="sp-line" d="${d}" pathLength="100" fill="none" stroke="url(#spLine)" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
        <g class="sp-early"><path d="M${X(1.1).toFixed(1)} 62 V${(Y(92) - 8).toFixed(1)}" stroke="var(--faint)" stroke-dasharray="3 3"/><circle cx="${X(1.1).toFixed(1)}" cy="${Y(92).toFixed(1)}" r="5" fill="#f4977a"/>
          <text x="78" y="40" class="t-strong" font-size="13">Feb 3: Cowork plug-ins</text><text x="78" y="56" font-size="12">Thomson Reuters’ worst day</text>
          <circle cx="${X(3.4).toFixed(1)}" cy="${Y(75.4).toFixed(1)}" r="5" fill="#f4977a"/><text x="${X(3.4).toFixed(1)}" y="246" text-anchor="middle" font-size="12" font-weight="700" style="fill:var(--coral)">April low: −26%+</text></g>
        <g transform="translate(205 100) rotate(-8)"><g class="sp-stamp"><rect x="-82" y="-17" width="164" height="34" rx="4" fill="rgba(7,16,29,.6)" stroke="#f4977a" stroke-width="2.4"/><text y="7" text-anchor="middle" font-size="20" font-weight="900" textLength="146" lengthAdjust="spacingAndGlyphs" style="fill:#f4977a">SAASPOCALYPSE</text></g></g>
        <g class="sp-late"><path d="M${X(7.85).toFixed(1)} ${(Y(97) + 8).toFixed(1)} V158" stroke="var(--faint)" stroke-dasharray="3 3"/><circle cx="${X(7.85).toFixed(1)}" cy="${Y(97).toFixed(1)}" r="5" fill="#6aa8ff"/>
          <text x="362" y="174" text-anchor="middle" class="t-strong" font-size="13">Aug 26: Claudeforce</text><text x="362" y="190" text-anchor="middle" font-size="12">Anthropic + Salesforce</text>
          <circle class="sp-ping" cx="${X(9.2).toFixed(1)}" cy="${Y(105).toFixed(1)}" r="6" fill="none" stroke="#6aa8ff" stroke-width="2"/><circle cx="${X(9.2).toFixed(1)}" cy="${Y(105).toFixed(1)}" r="6" fill="#6aa8ff"/>
          <text x="440" y="48" text-anchor="end" class="t-strong" font-size="13" style="fill:var(--beat)">Oct 6: highest since Nov 2025</text><text x="440" y="64" text-anchor="end" font-size="12">up 5% on the year</text></g>
      </svg>`;

    // ---- frame 2: the stack. Agents skip the screen and go straight to the record, through its rules
    const slab = (y, h, c, title, sub, tag, tc, extra = "") => `<rect x="100" y="${y}" width="340" height="${h}" rx="6" fill="var(--ink-2)" stroke="${c}" stroke-width="1.5" ${extra}/><text x="116" y="${y + (sub ? 24 : 20)}" class="t-strong" font-size="15">${title}</text>${sub ? `<text x="116" y="${y + 42}" font-size="12">${sub}</text>` : ""}${tag ? `<text x="428" y="${y + (sub ? 24 : 20)}" text-anchor="end" font-size="13" font-weight="800" style="fill:${tc}">${tag}</text>` : ""}`;
    const dn = "M100 96 H52 V266 H100", upP = "M100 278 H68 V108 H100";
    const dots = (id, n, dur, fill) => Array.from({ length: n }, (_, i) => `<circle r="3.6" fill="${fill}"><animateMotion dur="${dur}s" begin="-${(i * dur / n).toFixed(2)}s" repeatCount="indefinite"><mpath href="#${id}"/></animateMotion></circle>`).join("");
    const F2 = `<svg viewBox="0 0 460 312" role="img" aria-label="A stack of layers. The model, the brain, is paid by the token. The agent decides and acts. The screen layer of menus, forms and dashboards falls away, because agents skip it. Agents go straight to the system of record through its rules: permissions, approvals and audit. The system of record is paid by the outcome.">
        ${slab(8, 52, "var(--violet)", "MODEL: the brain", "Anthropic, OpenAI, Google", "$ per token", "var(--violet)")}
        ${slab(72, 52, "var(--beat)", "AGENT: decides and acts", "calls tools instead of clicking", "", "")}
        <g class="sp-screen">${slab(136, 52, "var(--coral)", "SCREEN: menus and forms", "built for people clicking", "", "", `stroke-dasharray="6 5" opacity=".9"`)}<text x="428" y="178" text-anchor="end" font-size="13" font-weight="800" style="fill:var(--coral)">✕ collapses</text></g>
        ${slab(200, 30, "var(--amber)", "RULES: permissions, approvals, audit", "", "", "")}
        <rect x="100" y="240" width="340" height="62" rx="6" fill="rgba(63,214,200,.1)" stroke="var(--amber)" stroke-width="1.5"/>
        <text x="116" y="266" class="t-strong" font-size="16">SYSTEM OF RECORD</text><text x="116" y="286" font-size="12">customers, contracts, who can approve</text>
        <text x="428" y="266" text-anchor="end" font-size="13" font-weight="800" style="fill:var(--amber)">$ per outcome</text>
        <path id="spDn" d="${dn}" fill="none" stroke="var(--beat)" stroke-opacity=".45" stroke-dasharray="4 4"/>
        <path id="spUp" d="${upP}" fill="none" stroke="var(--amber)" stroke-opacity=".45" stroke-dasharray="4 4"/>
        ${dots("spDn", 3, 2.4, "#6aa8ff")}${dots("spUp", 3, 2.4, "#3fd6c8")}
        <g transform="translate(60 215)"><path d="M-5 -2 V-6 A5 5 0 0 1 5 -6 V-2" fill="none" stroke="var(--amber)" stroke-width="2"/><rect x="-8" y="-3" width="16" height="12" rx="2.5" fill="var(--amber)"/><path d="M-3 3 L-1 5 L3.5 .5" stroke="var(--ink)" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
        <text x="30" y="185" text-anchor="middle" font-size="12" font-weight="700" transform="rotate(-90 30 185)" style="fill:var(--beat);letter-spacing:.12em">API · MCP</text>
      </svg>`;

    // ---- frame 3: the meter. Hand work to agents and watch seat revenue shrink while outcome revenue grows
    const F3 = `<div class="spcalc">
        <p class="nc-k sp-k">One support team, one month</p>
        <label class="oc-l" for="spRange">Agents resolve <b id="spPct">40%</b> of 100,000 conversations</label>
        <input class="oc-range sp-range" type="range" id="spRange" min="0" max="80" step="5" value="40">
        <div class="sp-seats" id="spSeats" aria-hidden="true">${"<i></i>".repeat(100)}</div>
        <p class="sp-leg" aria-hidden="true"><span class="p"></span>a person’s seat <span class="a"></span>work done by agents</p>
        <div class="nc-bills" id="spBills"></div>
        <p class="nc-save" id="spRead"></p>
      </div>`;

    return `<div class="viz" data-step="1">
      <div class="frame f1">${F1}<p class="cap">Graph: the S&amp;P 500 software and services index in 2026, drawn as a schematic from Reuters figures. Down 26%+ from late January to the April low, up 5% on the year by October 6.</p></div>
      <div class="frame f2">${F2}<p class="cap">Nadella’s half: agents skip the screen. My half: they hit the record and its rules far more often than people ever did.</p></div>
      <div class="frame f3">${F3}<p class="cap"><span class="cap-l">Illustrative: 100 people, 1,000 conversations each, and every conversation an agent resolves billed as one outcome. Fin (formerly Intercom) list prices: $85 a seat a month (Advanced, billed annually), from $0.99 per Fin outcome.</span><span class="cap-s">Illustrative. Fin (formerly Intercom) list prices: $85 a seat a month, from $0.99 per outcome.</span></p></div>
    </div>`;
  },

  gpulife() {
    // ---- frame 1: two clocks. The books' straight line, Burry's 2–3 year band, and what the market actually paid
    const X = a => 50 + a * 40, Y = v => 236 - v * 1.7, P = (a, v) => `${X(a)} ${Y(v).toFixed(1)}`;
    const gens = Array.from({ length: 9 }, (_, i) => `<rect x="${X(i + 1) - 5}" y="34" width="10" height="10" rx="2" fill="var(--ink-3)" stroke="var(--violet)"/><path d="M${X(i + 1) - 2} 34 V31 M${X(i + 1) + 2} 34 V31 M${X(i + 1) - 2} 44 V47 M${X(i + 1) + 2} 44 V47" stroke="var(--violet)"/>`).join("");
    const xt = [0, 3, 6, 9].map(a => `<line class="ax" x1="${X(a)}" y1="236" x2="${X(a)}" y2="241"/><text x="${X(a)}" y="256" text-anchor="middle" font-size="12">${a}</text>`).join("");
    const F1 = `<svg viewBox="0 0 460 290" role="img" aria-label="Share of a GPU's original value by age. The books write it down in a straight line over six years. Burry says two to three years. The market: an H100 system in its third year resold for about 45 percent of a new one in late 2025, and one A100 contract runs to age nine, through 2029. Nvidia releases a new flagship every year.">
        <text x="50" y="22" font-size="12" font-weight="700" style="fill:var(--violet)">A new Nvidia flagship every year</text>${gens}
        <line class="ax" x1="50" y1="236" x2="420" y2="236"/><line class="ax" x1="50" y1="66" x2="50" y2="236"/>
        <text x="44" y="${Y(100) + 4}" text-anchor="end" font-size="11">100%</text><text x="44" y="${Y(50) + 4}" text-anchor="end" font-size="11">50%</text><text x="44" y="240" text-anchor="end" font-size="11">0</text>
        ${xt}<text x="235" y="278" text-anchor="middle" font-size="12">Age of the GPU, years</text>
        <path class="gl-draw gl-burry" d="M${P(0, 100)} L${P(2, 0)} L${P(3, 0)} Z" pathLength="100" fill="rgba(244,151,122,.16)" stroke="var(--coral)" stroke-width="2" stroke-linejoin="round"/>
        <text x="56" y="196" font-size="12" font-weight="800" style="fill:var(--coral)">Burry:</text><text x="56" y="212" font-size="12" font-weight="800" style="fill:var(--coral)">2–3 years</text>
        <path class="gl-draw" d="M${P(0, 100)} L${P(6, 0)}" pathLength="100" fill="none" stroke="var(--amber)" stroke-width="2.4" stroke-dasharray="7 5"/>
        <text x="226" y="165" font-size="13" font-weight="800" style="fill:var(--amber)">Books: 6 years</text>
        <g class="gl-mkt"><circle class="sp-ping" cx="${X(2.5)}" cy="${Y(45)}" r="7" fill="none" stroke="var(--beat)" stroke-width="2"/><circle cx="${X(2.5)}" cy="${Y(45)}" r="7" fill="var(--beat)"/>
          <path d="M${X(2.5) + 4} ${Y(45) - 8} L168 118" stroke="var(--beat)" stroke-dasharray="3 3"/><text x="172" y="100" class="t-strong" font-size="13" style="fill:var(--beat)">H100 system, year 3:</text><text x="172" y="116" font-size="12">resold for ~45% of new</text>
          <path d="M${X(6)} ${Y(14)} H${X(9)}" stroke="var(--beat)" stroke-width="3" stroke-linecap="round"/><path d="M${X(9) - 7} ${Y(14) - 5} L${X(9)} ${Y(14)} L${X(9) - 7} ${Y(14) + 5}" fill="none" stroke="var(--beat)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="${X(7.5)}" y="${Y(14) - 10}" text-anchor="middle" class="t-strong" font-size="12" style="fill:var(--beat)">A100: rented to age 9</text></g>
      </svg>`;

    // ---- frame 2: the compute menu. A chip works its way down from the specials to the value menu
    const MENU = [["Frontier training", "Rubin, Blackwell", "MP"], ["Frontier serving", "Blackwell, H200", "MP"], ["Everyday inference, fine-tuning", "H100, age 3–4", "$3.06"], ["Batch jobs, research, second owners", "A100, age 6", "$1.29"]];
    const F2 = `<div class="gm">
        <div class="gm-board">
          <p class="gm-h">Today’s compute menu</p>
          <ol class="gm-list">${MENU.map(([it, ch, pr], i) => `<li style="--i:${i}"><span class="it">${it}<small>${ch}</small></span><span class="dots" aria-hidden="true"></span><span class="pr">${pr}</span></li>`).join("")}</ol>
          <span class="gm-chip" aria-hidden="true"><i></i><b>GPU</b></span>
          <p class="gm-foot">Per GPU-hour, Silicon Data indexes. MP = market price. One A100 contract runs through 2029.</p>
        </div>
      </div>`;

    // ---- frame 3: does one H100 pay for itself? Drag the yearly price change
    const F3 = `<div class="glcalc">
        <p class="nc-k gl-k">One H100, six years</p>
        <label class="oc-l" for="glRange">Its rental price changes <b id="glG">−25%</b> a year</label>
        <div class="sx-rw"><input class="oc-range gl-range" type="range" id="glRange" min="-60" max="20" step="5" value="-25">
          <div class="sx-ticks" aria-hidden="true"><span style="--p:${(10 / 80 * 100).toFixed(1)}%">Burry’s world</span><span class="end" style="--p:${(80 / 80 * 100).toFixed(1)}%">2026: rising</span></div></div>
        <svg class="gl-chart" id="glChart" viewBox="0 0 460 150" role="img" aria-label="Cash earned each year by one H100 and the running total against its cost."></svg>
        <p class="sx-out gl-out" id="glOut"></p>
      </div>`;

    return `<div class="viz" data-step="1">
      <div class="frame f1">${F1}<p class="cap">Straight-line book value versus market evidence. Resale from Silicon Data via Dow Jones (Dec 2025); A100 contract from CoreWeave (Aug 2026).</p></div>
      <div class="frame f2">${F2}<p class="cap">The newest chips sell at whatever the market bears. Older ones move down to cheaper work, and still get paid.</p></div>
      <div class="frame f3">${F3}<p class="cap"><span class="cap-l">Illustrative: $35,000 all-in per H100 (chip plus its share of server and network), starting at the $3.06 index rate of November 10, 70% utilized, about 40 cents an hour for power and data-center space.</span><span class="cap-s">Illustrative: $35K all-in, $3.06/hr start, 70% utilized.</span></p></div>
    </div>`;
  },

  weights() {
    // ---- frame 2: compute in, one file out, three ways out
    const yr = [2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027];
    const bars = yr.map((y, i) => { const h = 6 + Math.pow(2.4, i) / Math.pow(2.4, 7) * 128; return `<rect class="g-bar grow v" x="${24 + i * 22}" y="${190 - h}" width="15" height="${h}" fill="var(--amber)" opacity="${(.35 + i * .09).toFixed(2)}"/>`; }).join("");
    const grid = Array.from({ length: 48 }, (_, i) => `<rect x="${336 + (i % 8) * 11}" y="${84 + Math.floor(i / 8) * 11}" width="9" height="9" rx="1" fill="var(--violet)" opacity="${(.25 + ((i * 37) % 11) / 14).toFixed(2)}"/>`).join("");
    const F2 = `<svg viewBox="0 0 460 320" role="img" aria-label="Frontier training costs grow about 2.4 times a year, reaching about a billion dollars per run by 2027. The output is one file holding the W in out equals W times x plus b: a trillion weights at 16 bits is about 2 terabytes. Capability can leave by theft of the file, by distillation through the API, or through an insider.">
        <text x="20" y="22" class="t-strong" font-size="15">Training bill per frontier run</text>
        <text x="20" y="40" font-size="12">~2.4× a year (Epoch AI)</text>
        ${bars}
        <line class="ax" x1="18" y1="190" x2="200" y2="190"/>
        <text x="27" y="206" font-size="11">2020</text><text x="178" y="206" text-anchor="middle" font-size="11">2027</text>
        <text x="178" y="50" text-anchor="middle" font-size="12" style="fill:var(--amber)" font-weight="700">~$1B</text>
        <path class="wt-flow" d="M206 120 H318" stroke="var(--paper)" stroke-width="2" stroke-dasharray="6 6" fill="none"/>
        <path d="M310 113 L318 120 L310 127" stroke="var(--paper)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="262" y="108" text-anchor="middle" font-size="12">compressed into</text>
        <path d="M328 72 H408 L428 92 V160 H328 Z" fill="var(--ink-2)" stroke="var(--violet)" stroke-width="1.5"/><path d="M408 72 V92 H428" fill="none" stroke="var(--violet)" stroke-width="1.5"/>
        ${grid}
        <text x="378" y="60" text-anchor="middle" class="t-strong" font-size="14" font-style="italic" font-family="var(--serif)">out = <tspan style="fill:var(--amber)" font-weight="800">W</tspan> · x + b</text>
        <text x="378" y="182" text-anchor="middle" class="t-strong" font-size="14">weights.bin ≈ 2 TB</text>
        <text x="378" y="198" text-anchor="middle" font-size="11">1 trillion weights × 2 bytes</text>
        <line class="ax" x1="20" y1="226" x2="440" y2="226"/>
        <text x="20" y="248" class="t-strong" font-size="14">Three ways the capability leaves</text>
        ${[["Copy the file", "theft or a leak", "var(--coral)"], ["Distill it", "16M+ exchanges", "var(--amber)"], ["Walk it out", "an insider", "var(--violet)"]].map(([a, b, c], i) => `<rect x="${20 + i * 142}" y="260" width="132" height="50" rx="5" fill="var(--ink-2)" stroke="${c}"/><text x="${86 + i * 142}" y="281" text-anchor="middle" class="t-strong" font-size="13">${a}</text><text x="${86 + i * 142}" y="299" text-anchor="middle" font-size="11">${b}</text>`).join("")}
      </svg>`;

    // ---- frame 3: RAND's five levels as vault rings around the weights
    const LV = [["SL1", "Hobbyist hackers"], ["SL2", "Professional opportunists"], ["SL3", "Crime groups, insiders"], ["SL4", "Standard state operations"], ["SL5", "Top nation-state operations"]];
    const rings = LV.map(([n], i) => { const r = 128 - i * 22, last = i === 4; return `<circle cx="140" cy="160" r="${r}" fill="none" stroke="${last ? "var(--coral)" : "var(--violet)"}" stroke-width="${last ? 2 : 6}" opacity="${last ? 1 : (.25 + i * .14).toFixed(2)}" ${last ? `stroke-dasharray="4 6" class="wt-ring5"` : ""}/>`; }).join("");
    const labels = LV.map(([n, d], i) => { const y = 72 + i * 42, last = i === 4, r = 128 - i * 22, a = Math.atan2(y - 10 - 160, 300 - 140); return `<line x1="${(140 + r * Math.cos(a)).toFixed(1)}" y1="${(160 + r * Math.sin(a)).toFixed(1)}" x2="300" y2="${y - 10}" stroke="var(--faint)" stroke-width=".8"/><text x="306" y="${y - 6}" class="t-strong" font-size="13" ${last ? `style="fill:var(--coral)"` : ""}>${n}</text><text x="306" y="${y + 9}" font-size="11">${d}</text>`; }).join("");
    const F3 = `<svg viewBox="0 0 460 320" data-freeze-at="2.2" role="img" aria-label="RAND's five security levels drawn as rings around the weights. Levels 1 to 4 stop attackers up to standard state operations. Level 5, against top-priority nation-state operations, is drawn dashed because RAND says it is not currently achievable.">
        ${rings}
        <circle cx="140" cy="160" r="26" fill="var(--amber)" opacity=".18"/><circle class="wt-core" cx="140" cy="160" r="16" fill="var(--amber)"/>
        <text x="140" y="164" text-anchor="middle" font-size="10" style="fill:var(--ink)" font-weight="800">W</text>
        <g class="wt-attacker"><animateMotion dur="5s" repeatCount="indefinite" path="M24 52 L140 160" keyPoints="0;.51;.51;.87;.87" keyTimes="0;.35;.55;.8;1" calcMode="linear"/><animate attributeName="opacity" dur="5s" repeatCount="indefinite" values="0;1;1;0" keyTimes="0;.08;.9;1"/><circle r="5" fill="var(--coral)"/><text x="-9" y="-8" text-anchor="end" font-size="11" font-weight="700" style="fill:var(--coral)">Attacker</text></g>
        ${labels}
        <text x="306" y="290" font-size="12" style="fill:var(--coral)" font-weight="700">SL5: “currently not possible”</text>
        <text x="306" y="306" font-size="11">5+ years, per labs RAND spoke to</text>
      </svg>`;

    return `<div class="viz" data-step="1">
      <div class="frame f1"><div class="nt">
        <p class="nt-k" id="ntK">Pass 1</p>
        <div class="nt-row" id="ntRow" aria-live="off"></div>
        <svg class="nt-net" viewBox="0 0 460 70" aria-hidden="true">${Array.from({ length: 23 }, (_, i) => `<line x1="${10 + i * 20}" y1="0" x2="${150 + i * 7}" y2="60"/>`).join("")}<rect x="140" y="58" width="180" height="10" rx="3"/></svg>
        <p class="nt-w">The weights score every possible next token</p>
        <ol class="nt-cands" id="ntCands"></ol>
        <div class="nt-ctrl"><button type="button" id="ntStep">Next token</button><button type="button" id="ntPlay" aria-label="Pause">❚❚</button><button type="button" id="ntReset">Start over</button></div>
      </div><p class="cap">Illustrative probabilities. Real models pick from tens of thousands of tokens on every pass.</p></div>
      <div class="frame f2">${F2}<p class="cap">Costs: Cottier et al., Epoch AI. File size is arithmetic: 10¹² weights at 2 bytes each.</p></div>
      <div class="frame f3">${F3}<p class="cap">RAND, “Securing AI Model Weights” (2024). The attacker gets past rings that don’t exist yet.</p></div>
    </div>`;
  },

  backend() {
    // ---- shared wafer for probe and dice
    const CX = 230, CY = 126, R = 104, P = 18, S = 15;
    const dies = [];
    for (let jy = -5; jy <= 5; jy++) for (let ix = -5; ix <= 5; ix++) {
      const x = CX + ix * P, y = CY + jy * P, h = S / 2;
      if (Math.max(Math.hypot(x - h - CX, y - h - CY), Math.hypot(x + h - CX, y - h - CY), Math.hypot(x - h - CX, y + h - CY), Math.hypot(x + h - CX, y + h - CY)) > R - 6) continue;
      const bad = (ix * 3 + jy * 5 + 40) % 13 === 0;
      dies.push({ x: x - h, y: y - h, bad, o: (jy + 5) * 11 + (ix + 5) });
    }
    const dieRects = lit => dies.map(d => `<rect class="bk-d" x="${d.x}" y="${d.y}" width="${S}" height="${S}" rx="1.5" style="--o:${d.o};--c:${d.bad ? "var(--coral)" : "var(--beat)"}${lit ? `;fill:var(--c);fill-opacity:${d.bad ? .9 : .55}` : ""}"/>`).join("");
    const wafer = (lit, extra = "") => `<circle cx="${CX}" cy="${CY}" r="${R}" fill="var(--ink-2)" stroke="var(--rule)" stroke-width="1.5"/><path d="M${CX - 10} ${CY + R} A10 10 0 0 1 ${CX + 10} ${CY + R}" fill="var(--ink)" stroke="var(--rule)"/><g class="bk-dies">${dieRects(lit)}</g>${extra}`;
    // saw streets
    const streets = [];
    for (let i = -6; i <= 5; i++) {
      const off = (i + .5) * P; if (Math.abs(off) >= R - 4) continue;
      const half = Math.sqrt(R * R - off * off) - 2;
      streets.push(`<line class="bk-cut" style="--k:${streets.length}" x1="${CX + off}" y1="${CY - half}" x2="${CX + off}" y2="${CY + half}" pathLength="1"/>`);
      streets.push(`<line class="bk-cut" style="--k:${streets.length}" x1="${CX - half}" y1="${CY + off}" x2="${CX + half}" y2="${CY + off}" pathLength="1"/>`);
    }
    const blade = `<g class="bk-blade"><circle r="16" fill="none" stroke="#c9d8e6" stroke-width="3" stroke-dasharray="2.6 2.6"/><circle r="12" fill="#15304a" stroke="#7f95a8"/><circle r="3" fill="#c9d8e6"/></g>`;
    // ---- shared cross-section for bond and seal
    const xsec = (landed) => {
      const balls = Array.from({ length: 12 }, (_, i) => `<circle cx="${130 + i * 20}" cy="241" r="5" fill="#7f95a8"/>`).join("");
      const c4 = Array.from({ length: 13 }, (_, i) => `<circle cx="${142 + i * 16}" cy="209" r="2.6" fill="#c9d8e6"/>`).join("");
      const hbm = x => Array.from({ length: 7 }, (_, k) => `<rect x="${x}" y="${180 - k * 8}" width="40" height="6.4" rx="1" fill="${k % 2 ? "#3d7fa3" : "#2f6688"}"/>`).join("");
      const mb = xs => xs.map(x => `<circle class="bk-mb" cx="${x}" cy="191.5" r="2.2"/>`).join("");
      return `<rect x="120" y="214" width="240" height="20" rx="2" fill="#1d5a49" stroke="#2f8a6f"/>${balls}${c4}
        <rect x="136" y="196" width="208" height="9" rx="1.5" fill="#2a4d70" stroke="var(--violet)"/>
        <g class="bk-hbm ${landed ? "" : "drop"}">${hbm(144)}${hbm(296)}</g>
        ${mb([150, 160, 170, 178, 202, 214, 226, 238, 250, 262, 274, 302, 312, 322, 330])}
        <g class="bk-gpu ${landed ? "" : "flip"}"><rect x="194" y="160" width="92" height="28" rx="2" fill="#11263c" stroke="var(--amber)" stroke-width="1.4"/><rect x="198" y="162" width="84" height="3" rx="1" fill="var(--amber)" opacity=".85"/></g><text class="bk-gpu-l t-strong" x="240" y="178" text-anchor="middle" font-size="11">GPU</text>`;
    };
    const lbl = (x, y, s, x2, y2, end) => `<line x1="${x2}" y1="${y2}" x2="${end ? x + 4 : x - 4}" y2="${y - 4}" stroke="var(--faint)"/><text x="${x}" y="${y}" font-size="12" ${end ? `text-anchor="end"` : ""}>${s}</text>`;

    const S1 = `<g class="bk-s on" data-s="0">${wafer(false, `<g transform="translate(${CX} ${CY})"><g class="bk-probe"><rect x="-3" y="-140" width="6" height="120" fill="#1d3a57"/><rect x="-14" y="-26" width="28" height="12" rx="2" fill="#2a4d70" stroke="#7f95a8"/><path d="M-8 -14 L-1 -1 M0 -14 L0 -1 M8 -14 L1 -1" stroke="#c9d8e6" stroke-width="1.2"/><circle r="3.4" fill="var(--amber)"/></g></g>`)}
      <text x="${CX}" y="258" text-anchor="middle" font-size="13">Blue passes, orange gets flagged</text></g>`;
    const S2 = `<g class="bk-s" data-s="1">${wafer(true, `<g class="bk-cuts">${streets.join("")}</g><g transform="translate(${CX} ${CY})">${blade}</g>`)}
      <text x="${CX}" y="258" text-anchor="middle" font-size="13">The saw runs down the streets between dies</text></g>`;
    const grid = Array.from({ length: 30 }, (_, i) => { const c = i % 6, r = Math.floor(i / 6), bad = i === 8 || i === 22; return `<rect x="${34 + c * 24}" y="${44 + r * 24}" width="17" height="17" rx="1.5" fill="${bad ? "var(--coral)" : "var(--beat)"}" fill-opacity="${bad ? .9 : .55}"/>`; }).join("");
    const tray = Array.from({ length: 15 }, (_, i) => { const c = i % 5, r = Math.floor(i / 5); return `<rect x="${300 + c * 26}" y="${50 + r * 26}" width="20" height="20" rx="2" fill="${i < 9 ? "var(--beat)" : "none"}" fill-opacity=".55" stroke="#2c6f8f"/>`; }).join("");
    const S3 = `<g class="bk-s" data-s="2">${grid}
      <rect x="290" y="38" width="146" height="94" rx="4" fill="none" stroke="var(--beat)" stroke-width="1.4"/>${tray}
      <text x="363" y="150" text-anchor="middle" font-size="12" class="t-strong">Known-good dies</text>
      <rect x="300" y="176" width="126" height="46" rx="4" fill="rgba(244,151,122,.08)" stroke="var(--coral)" stroke-width="1.4"/>
      <rect x="318" y="196" width="17" height="17" rx="1.5" fill="var(--coral)" opacity=".9"/>
      <text x="363" y="240" text-anchor="middle" font-size="12" class="t-strong">Failed dies</text>
      <g class="bk-pick a"><path d="M0 -56 V-12" stroke="#7f95a8" stroke-width="3"/><rect x="-6" y="-14" width="12" height="6" rx="1" fill="#c9d8e6"/><rect x="-8.5" y="-8" width="17" height="17" rx="1.5" fill="var(--beat)" fill-opacity=".75"/></g>
      <g class="bk-pick b"><path d="M0 -56 V-12" stroke="#7f95a8" stroke-width="3"/><rect x="-6" y="-14" width="12" height="6" rx="1" fill="#c9d8e6"/><rect x="-8.5" y="-8" width="17" height="17" rx="1.5" fill="var(--coral)"/></g>
      <text x="102" y="200" text-anchor="middle" font-size="13">Diced dies, still on tape</text></g>`;
    const S4 = `<g class="bk-s" data-s="3">${xsec(false)}
      ${lbl(372, 146, "HBM stack", 336, 150, false)}${lbl(372, 172, "GPU, face down", 286, 172, false)}
      ${lbl(112, 202, "Interposer", 136, 200, true)}${lbl(112, 228, "Substrate", 120, 224, true)}
      <text x="240" y="272" text-anchor="middle" font-size="13" class="t-strong" style="fill:var(--amber)">Chip-on-wafer-on-substrate: CoWoS, the choke point</text></g>`;
    const S5 = `<g class="bk-s" data-s="4">${xsec(true)}
      <path class="bk-fill" d="M190 190 H290 L296 196 H184 Z M140 190 H188 L184 196 H138 Z M292 190 H340 L342 196 H296 Z" fill="var(--amber)" opacity=".55"/>
      <g class="bk-lid"><path d="M124 214 V128 Q124 122 130 122 H350 Q356 122 356 128 V214 H346 V134 H134 V214 Z" fill="#8fa3b6" stroke="#c9d8e6"/><rect x="134" y="122" width="212" height="6" fill="#c9d8e6" opacity=".6"/></g>
      <text x="240" y="110" text-anchor="middle" font-size="12">Lid and heat spreader</text>${lbl(112, 186, "Underfill", 140, 192, true)}
      <text x="240" y="272" text-anchor="middle" font-size="13">Sealed against moisture, stress and heat</text></g>`;
    const pins = Array.from({ length: 9 }, (_, i) => `<circle cx="${172 + i * 14.5}" cy="54" r="2.4"/><circle cx="${172 + i * 14.5}" cy="186" r="2.4"/><circle cx="164" cy="${62 + i * 14.5}" r="2.4"/><circle cx="296" cy="${62 + i * 14.5}" r="2.4"/>`).join("");
    const done = Array.from({ length: 6 }, (_, i) => `<rect x="${352 + (i % 2) * 40}" y="${60 + Math.floor(i / 2) * 40}" width="30" height="30" rx="3" fill="#08131f" stroke="#2a4d70"/><rect x="${359 + (i % 2) * 40}" y="${67 + Math.floor(i / 2) * 40}" width="16" height="16" rx="2" fill="#8fa3b6"/>`).join("");
    const S6 = `<g class="bk-s" data-s="5">
      <rect x="150" y="40" width="160" height="160" rx="8" fill="var(--ink-2)" stroke="var(--rule)" stroke-width="1.5"/><g fill="#8de8df" opacity=".7">${pins}</g>
      <rect x="176" y="66" width="108" height="108" rx="5" fill="#08131f" stroke="#2a4d70"/><rect x="196" y="86" width="68" height="68" rx="3" fill="#8fa3b6"/>
      <g class="bk-head"><rect x="186" y="-30" width="88" height="60" rx="4" fill="#1d3a57" stroke="#7f95a8"/><rect x="222" y="-70" width="16" height="40" fill="#1d3a57"/></g>
      <text class="bk-pass t-strong" x="230" y="226" text-anchor="middle" font-size="18">PASS</text>
      <rect x="340" y="48" width="96" height="134" rx="4" fill="none" stroke="var(--rule)" stroke-dasharray="4 3"/>${done}
      <text x="388" y="200" text-anchor="middle" font-size="12">Ready to ship</text>
      <text x="230" y="258" text-anchor="middle" font-size="13">Runs at full speed in a socket. Now it’s a chip.</text></g>`;
    const STEPS = ["Probe", "Dice", "Sort", "Bond", "Seal", "Test"];

    return `<div class="viz" data-step="1">
      <div class="frame f1"><div class="bk">
        <svg class="bk-stage" viewBox="0 0 460 280" role="img" aria-label="Animated back-end line, from finished wafer to finished chip, in six steps: probe, dice, sort, bond, seal and test.">${S1}${S2}${S3}${S4}${S5}${S6}</svg>
        <div class="bk-steps" role="group" aria-label="Back-end steps">${STEPS.map((s, i) => `<button type="button" data-s="${i}" aria-pressed="${i === 0}"><b>${i + 1}</b>${s}</button>`).join("")}<button type="button" class="bk-play" aria-label="Pause the line">❚❚</button></div>
      </div><p class="cap" id="bkCap">Probe. Needles touch every die on the finished wafer, and bad ones are flagged before anyone pays to package them.</p></div>
      <div class="frame f2"><div class="ep">
      <svg viewBox="0 0 460 290" class="ep-svg" aria-label="An AI package exploded into layers: GPU dies and HBM stacks on top, a silicon interposer, and an organic substrate with glass cloth inside.">
        <g class="ep-l l3" data-l="3"><g class="ep-sub"><polygon class="ef" points="45.6,210.0 184.8,290.0 184.8,302.0 45.6,222.0"/><polygon class="er" points="289.2,230.0 184.8,290.0 184.8,302.0 289.2,242.0"/><polygon class="et" points="150.0,150.0 289.2,230.0 184.8,290.0 45.6,210.0"/></g><path d="M150.0,164.0 L271.8,234.0" class="ep-cloth"/></g>
        <g class="ep-l l2" data-l="2"><g class="ep-int"><polygon class="ef" points="56.9,146.5 187.4,221.5 187.4,227.5 56.9,152.5"/><polygon class="er" points="277.9,169.5 187.4,221.5 187.4,227.5 277.9,175.5"/><polygon class="et" points="147.4,94.5 277.9,169.5 187.4,221.5 56.9,146.5"/></g></g>
        <g class="ep-l l1" data-l="1"><g class="ep-gpu"><polygon class="ef" points="122.2,82.0 153.5,100.0 153.5,108.0 122.2,90.0"/><polygon class="er" points="193.5,77.0 153.5,100.0 153.5,108.0 193.5,85.0"/><polygon class="et" points="162.2,59.0 193.5,77.0 153.5,100.0 122.2,82.0"/></g><g class="ep-gpu"><polygon class="ef" points="157.0,102.0 188.3,120.0 188.3,128.0 157.0,110.0"/><polygon class="er" points="228.3,97.0 188.3,120.0 188.3,128.0 228.3,105.0"/><polygon class="et" points="197.0,79.0 228.3,97.0 188.3,120.0 157.0,102.0"/></g><g class="ep-hbm"><polygon class="ef" points="129.1,42.0 141.3,49.0 141.3,61.0 129.1,54.0"/><polygon class="er" points="155.2,41.0 141.3,49.0 141.3,61.0 155.2,53.0"/><polygon class="et" points="143.0,34.0 155.2,41.0 141.3,49.0 129.1,42.0"/></g><g class="ep-hbm"><polygon class="ef" points="231.8,101.0 244.0,108.0 244.0,120.0 231.8,113.0"/><polygon class="er" points="257.9,100.0 244.0,108.0 244.0,120.0 257.9,112.0"/><polygon class="et" points="245.7,93.0 257.9,100.0 244.0,108.0 231.8,101.0"/></g><g class="ep-hbm"><polygon class="ef" points="112.6,51.5 124.8,58.5 124.8,70.5 112.6,63.5"/><polygon class="er" points="138.7,50.5 124.8,58.5 124.8,70.5 138.7,62.5"/><polygon class="et" points="126.5,43.5 138.7,50.5 124.8,58.5 112.6,51.5"/></g><g class="ep-hbm"><polygon class="ef" points="215.3,110.5 227.4,117.5 227.4,129.5 215.3,122.5"/><polygon class="er" points="241.3,109.5 227.4,117.5 227.4,129.5 241.3,121.5"/><polygon class="et" points="229.2,102.5 241.3,109.5 227.4,117.5 215.3,110.5"/></g><g class="ep-hbm"><polygon class="ef" points="96.1,61.0 108.2,68.0 108.2,80.0 96.1,73.0"/><polygon class="er" points="122.2,60.0 108.2,68.0 108.2,80.0 122.2,72.0"/><polygon class="et" points="110.0,53.0 122.2,60.0 108.2,68.0 96.1,61.0"/></g><g class="ep-hbm"><polygon class="ef" points="198.7,120.0 210.9,127.0 210.9,139.0 198.7,132.0"/><polygon class="er" points="224.8,119.0 210.9,127.0 210.9,139.0 224.8,131.0"/><polygon class="et" points="212.6,112.0 224.8,119.0 210.9,127.0 198.7,120.0"/></g><g class="ep-hbm"><polygon class="ef" points="79.5,70.5 91.7,77.5 91.7,89.5 79.5,82.5"/><polygon class="er" points="105.6,69.5 91.7,77.5 91.7,89.5 105.6,81.5"/><polygon class="et" points="93.5,62.5 105.6,69.5 91.7,77.5 79.5,70.5"/></g><g class="ep-hbm"><polygon class="ef" points="182.2,129.5 194.4,136.5 194.4,148.5 182.2,141.5"/><polygon class="er" points="208.3,128.5 194.4,136.5 194.4,148.5 208.3,140.5"/><polygon class="et" points="196.1,121.5 208.3,128.5 194.4,136.5 182.2,129.5"/></g></g>
        <g class="ep-tags">
          <g class="ep-tag" data-l="1"><line x1="296" y1="54" x2="310" y2="54"/><text x="314" y="50" class="t-strong" font-size="13">GPU dies + HBM</text><text x="314" y="66" font-size="11.5">814 → ~1,700 mm² of GPU</text></g>
          <g class="ep-tag" data-l="2"><line x1="296" y1="140" x2="310" y2="140"/><text x="314" y="136" class="t-strong" font-size="13">Interposer: CoWoS</text><text x="314" y="152" font-size="11.5">Nvidia holds over half</text></g>
          <g class="ep-tag" data-l="3"><line x1="296" y1="214" x2="310" y2="214"/><text x="314" y="210" class="t-strong" font-size="13">Substrate</text><text x="314" y="226" font-size="11.5">glass cloth: one supplier</text></g>
        </g>
      </svg>
      <div class="ep-read" id="epRead"></div>
    </div><p class="cap">Simplified Blackwell-style package, not to scale. TrendForce (2026), Tom’s Hardware (Mar 2026).</p></div>
      <div class="frame f3"><svg viewBox="0 0 460 300" class="hg" aria-label="An hourglass. Wafer starts pour into the top and crowd toward a narrow neck, packaging capacity, where only a trickle of AI chips gets through to the bottom. Through 2028, count the neck.">
      <defs><clipPath id="hgClip"><path d="M110 40 H250 C250 100 196 128 188 150 C196 172 250 200 250 260 H110 C110 200 164 172 172 150 C164 128 110 100 110 40 Z"/></clipPath></defs>
      <text x="14" y="22" class="t-strong" font-size="15">Through 2028, count the neck</text>
      <path d="M110 40 H250 C250 100 196 128 188 150 C196 172 250 200 250 260 H110 C110 200 164 172 172 150 C164 128 110 100 110 40 Z" fill="var(--ink-2)"/>
      <g clip-path="url(#hgClip)">
        <path class="hg-fill" d="M110 46 H250 C249 96 202 124 186 144 H174 C158 124 111 96 110 46 Z" fill="var(--beat)" fill-opacity=".1"/>
        <circle class="hg-q" cx="175.5" cy="132" r="5" style="animation-delay:-1.36s"/><circle class="hg-q" cx="184.5" cy="132" r="5" style="animation-delay:-0.93s"/><circle class="hg-q" cx="166.0" cy="122" r="5" style="animation-delay:-0.08s"/><circle class="hg-q" cx="175.3" cy="122" r="5" style="animation-delay:-0.23s"/><circle class="hg-q" cx="184.7" cy="122" r="5" style="animation-delay:-0.89s"/><circle class="hg-q" cx="194.0" cy="122" r="5" style="animation-delay:-0.80s"/><circle class="hg-q" cx="156.8" cy="112" r="5" style="animation-delay:-1.05s"/><circle class="hg-q" cx="166.1" cy="112" r="5" style="animation-delay:-1.30s"/><circle class="hg-q" cx="175.4" cy="112" r="5" style="animation-delay:-0.31s"/><circle class="hg-q" cx="184.6" cy="112" r="5" style="animation-delay:-0.00s"/><circle class="hg-q" cx="193.9" cy="112" r="5" style="animation-delay:-1.29s"/><circle class="hg-q" cx="203.2" cy="112" r="5" style="animation-delay:-0.02s"/><circle class="hg-q" cx="149.5" cy="102" r="5" style="animation-delay:-1.23s"/><circle class="hg-q" cx="159.7" cy="102" r="5" style="animation-delay:-0.16s"/><circle class="hg-q" cx="169.8" cy="102" r="5" style="animation-delay:-1.13s"/><circle class="hg-q" cx="180.0" cy="102" r="5" style="animation-delay:-1.10s"/><circle class="hg-q" cx="190.2" cy="102" r="5" style="animation-delay:-1.23s"/><circle class="hg-q" cx="200.3" cy="102" r="5" style="animation-delay:-0.77s"/><circle class="hg-q" cx="210.5" cy="102" r="5" style="animation-delay:-1.23s"/><circle class="hg-w" cx="135.0" cy="61.4" r="5" style="--dx:44.3px;--dy:84.6px;--sw:-9.3px;animation-duration:4.85s;animation-delay:-2.66s"/><circle class="hg-w" cx="235.0" cy="63.6" r="5" style="--dx:-57.6px;--dy:82.4px;--sw:11.9px;animation-duration:5.21s;animation-delay:-0.55s"/><circle class="hg-w" cx="228.6" cy="60.6" r="5" style="--dx:-46.6px;--dy:85.4px;--sw:19.2px;animation-duration:5.26s;animation-delay:-1.63s"/><circle class="hg-w" cx="203.8" cy="77.1" r="5" style="--dx:-21.7px;--dy:68.9px;--sw:9.2px;animation-duration:6.25s;animation-delay:-4.20s"/><circle class="hg-w" cx="145.6" cy="72.2" r="5" style="--dx:34.2px;--dy:73.8px;--sw:-21.2px;animation-duration:6.76s;animation-delay:-6.37s"/><circle class="hg-w" cx="133.2" cy="85.6" r="5" style="--dx:45.5px;--dy:60.4px;--sw:19.9px;animation-duration:6.02s;animation-delay:-2.49s"/><circle class="hg-w" cx="172.8" cy="76.0" r="5" style="--dx:5.1px;--dy:70.0px;--sw:11.6px;animation-duration:6.71s;animation-delay:-0.54s"/><circle class="hg-w" cx="233.8" cy="70.5" r="5" style="--dx:-53.7px;--dy:75.5px;--sw:17.8px;animation-duration:5.15s;animation-delay:-3.47s"/><circle class="hg-w" cx="227.9" cy="54.7" r="5" style="--dx:-47.1px;--dy:91.3px;--sw:11.9px;animation-duration:5.65s;animation-delay:-4.22s"/><circle class="hg-w" cx="186.5" cy="64.8" r="5" style="--dx:-4.1px;--dy:81.2px;--sw:-19.8px;animation-duration:6.50s;animation-delay:-1.80s"/><circle class="hg-w" cx="217.8" cy="75.3" r="5" style="--dx:-40.1px;--dy:70.7px;--sw:-12.1px;animation-duration:4.86s;animation-delay:-1.74s"/><circle class="hg-w" cx="233.7" cy="55.3" r="5" style="--dx:-54.9px;--dy:90.7px;--sw:8.3px;animation-duration:5.49s;animation-delay:-5.31s"/><circle class="hg-w" cx="171.3" cy="83.0" r="5" style="--dx:11.4px;--dy:63.0px;--sw:-12.1px;animation-duration:5.26s;animation-delay:-2.34s"/><circle class="hg-w" cx="166.4" cy="57.5" r="5" style="--dx:16.4px;--dy:88.5px;--sw:16.0px;animation-duration:5.67s;animation-delay:-2.58s"/><circle class="hg-w" cx="213.6" cy="66.6" r="5" style="--dx:-30.7px;--dy:79.4px;--sw:-14.2px;animation-duration:5.30s;animation-delay:-4.86s"/><circle class="hg-w" cx="129.5" cy="56.5" r="5" style="--dx:51.9px;--dy:89.5px;--sw:-16.5px;animation-duration:6.11s;animation-delay:-3.56s"/><circle class="hg-w" cx="128.3" cy="64.9" r="5" style="--dx:53.7px;--dy:81.1px;--sw:18.8px;animation-duration:5.78s;animation-delay:-5.71s"/><circle class="hg-w" cx="152.2" cy="71.1" r="5" style="--dx:27.3px;--dy:74.9px;--sw:-11.1px;animation-duration:5.86s;animation-delay:-3.80s"/><circle class="hg-w" cx="149.1" cy="69.1" r="5" style="--dx:29.0px;--dy:76.9px;--sw:-11.6px;animation-duration:5.38s;animation-delay:-1.12s"/><circle class="hg-w" cx="221.9" cy="61.3" r="5" style="--dx:-44.0px;--dy:84.7px;--sw:-20.5px;animation-duration:5.55s;animation-delay:-0.65s"/><circle class="hg-w" cx="228.6" cy="74.8" r="5" style="--dx:-47.7px;--dy:71.2px;--sw:-14.9px;animation-duration:5.02s;animation-delay:-1.06s"/><circle class="hg-w" cx="217.4" cy="87.0" r="5" style="--dx:-34.8px;--dy:59.0px;--sw:12.1px;animation-duration:5.93s;animation-delay:-5.34s"/><circle class="hg-w" cx="171.1" cy="64.6" r="5" style="--dx:7.2px;--dy:81.4px;--sw:12.7px;animation-duration:5.74s;animation-delay:-2.85s"/><circle class="hg-w" cx="159.3" cy="86.3" r="5" style="--dx:21.5px;--dy:59.7px;--sw:-8.6px;animation-duration:6.96s;animation-delay:-0.89s"/>
        <rect class="hg-g" x="176" y="146" width="8" height="8" rx="1" fill="var(--amber)" style="animation-delay:0.00s"/><rect class="hg-g" x="176" y="146" width="8" height="8" rx="1" fill="var(--amber)" style="animation-delay:0.95s"/><rect class="hg-g" x="176" y="146" width="8" height="8" rx="1" fill="var(--amber)" style="animation-delay:1.90s"/>
        <path class="hg-pile" d="M112 262 Q180 206 248 262 Z" fill="var(--amber)" fill-opacity=".28" stroke="var(--amber)"/>
        <rect class="hg-chip" x="168" y="246" width="7" height="7" rx="1" fill="var(--amber)" style="animation-delay:0s"/><rect class="hg-chip" x="178" y="240" width="7" height="7" rx="1" fill="var(--amber)" style="animation-delay:0.7s"/><rect class="hg-chip" x="188" y="246" width="7" height="7" rx="1" fill="var(--amber)" style="animation-delay:1.4s"/><rect class="hg-chip" x="158" y="252" width="7" height="7" rx="1" fill="var(--amber)" style="animation-delay:2.1s"/><rect class="hg-chip" x="198" y="252" width="7" height="7" rx="1" fill="var(--amber)" style="animation-delay:2.8s"/>
      </g>
      <circle class="hg-neck" cx="180" cy="150" r="9" fill="var(--coral)"/>
      <path d="M110 40 H250 C250 100 196 128 188 150 C196 172 250 200 250 260 H110 C110 200 164 172 172 150 C164 128 110 100 110 40 Z" fill="none" stroke="var(--violet)" stroke-width="2"/>
      <path class="hg-glint" d="M124 50 C124 86 150 112 168 132" stroke="#fff" stroke-opacity=".25" stroke-width="3" fill="none" stroke-linecap="round"/>
      <rect x="100" y="34" width="160" height="7" rx="3" fill="var(--rule)"/><rect x="100" y="259" width="160" height="7" rx="3" fill="var(--rule)"/>
      <line x1="236" y1="70" x2="262" y2="70" stroke="var(--beat)" stroke-width="1.5"/><text x="268" y="66" class="t-strong" font-size="13">Wafer starts</text><text x="268" y="82" font-size="11.5" style="fill:var(--beat)">plenty</text>
      <text x="180" y="282" text-anchor="middle" font-size="12" style="fill:var(--amber)">AI chips shipped: a trickle</text>
      <line x1="196" y1="150" x2="262" y2="150" stroke="var(--coral)" stroke-width="1.5"/><text x="268" y="146" class="t-strong" font-size="13">Packaging capacity</text><text x="268" y="162" font-size="11.5" style="fill:var(--coral)" class="hg-lab">the neck</text>
      <text x="300" y="196" font-size="12" style="fill:var(--amber)" font-weight="700">BACK THE BACK END</text>
      <g class="hg-b" style="animation-delay:0.4s"><rect x="300" y="206" width="8" height="8" fill="var(--amber)"/><text x="314" y="214" font-size="12.5" style="fill:var(--paper)">Packaging and test houses</text></g><g class="hg-b" style="animation-delay:0.7s"><rect x="300" y="230" width="8" height="8" fill="var(--amber)"/><text x="314" y="238" font-size="12.5" style="fill:var(--paper)">Substrate materials</text></g><g class="hg-b" style="animation-delay:1.0s"><rect x="300" y="254" width="8" height="8" fill="var(--amber)"/><text x="314" y="262" font-size="12.5" style="fill:var(--paper)">Bonding and inspection tools</text></g>
    </svg><p class="cap">The bet: AI chip supply is set by packaging capacity, not wafer starts, through 2028.</p></div>
    </div>`;
  },

  bloom() {
    // ---- frame 1: two power paths into a GPU
    const box = (x, y, w, t1, t2, c, conv) => `<rect x="${x}" y="${y}" width="${w}" height="48" rx="5" fill="var(--ink-2)" stroke="${c}" stroke-width="1.4"/><text x="${x + w / 2}" y="${y + 21}" text-anchor="middle" font-size="12" class="t-strong">${t1}</text><text x="${x + w / 2}" y="${y + 37}" text-anchor="middle" font-size="11">${t2}</text>${conv ? `<circle cx="${x + w - 2}" cy="${y + 2}" r="8" fill="var(--coral)"/><text x="${x + w - 2}" y="${y + 6}" text-anchor="middle" font-size="10" style="fill:var(--ink)" font-weight="800">⟳</text>` : ""}`;
    const AC = [["Grid", "AC", 0], ["Substation", "step down", 1], ["Switchgear", "AC", 0], ["UPS", "AC→DC→AC", 1], ["Rack PSU", "AC→DC", 1]];
    const top = AC.map(([a, b, c], i) => box(14 + i * 74, 52, 64, a, b, "var(--rule)", c)).join("") + box(388, 52, 60, "GPU", "DC", "var(--beat)", 0);
    const bot = box(14, 180, 120, "Fuel cell", "makes DC", "var(--beat)", 0) + box(168, 180, 120, "800 V DC bus", "Kyber, 2027", "var(--beat)", 0) + box(322, 180, 126, "Rack → GPU", "DC", "var(--beat)", 0);
    const flowTop = `<path id="blTop" d="M22 76 H440" fill="none"/>${[0, 1, 2, 3, 4, 5].map(i => `<circle class="bl-dot fade" r="3.4" style="animation-delay:-${(i * .5).toFixed(1)}s"><animateMotion dur="3s" repeatCount="indefinite" begin="-${(i * .5).toFixed(1)}s"><mpath href="#blTop"/></animateMotion></circle>`).join("")}`;
    const flowBot = `<path id="blBot" d="M22 204 H440" fill="none"/>${[0, 1, 2, 3, 4, 5].map(i => `<circle class="bl-dot" r="3.4"><animateMotion dur="2.2s" repeatCount="indefinite" begin="-${(i * .37).toFixed(2)}s"><mpath href="#blBot"/></animateMotion></circle>`).join("")}`;
    const F1 = `<svg viewBox="0 0 460 280" role="img" aria-label="Today, grid power passes a substation, switchgear, a UPS and a rack power supply, converting between AC and DC several times before reaching the GPU as DC. A fuel cell makes DC and can feed an 800-volt DC bus straight to the rack.">
        <text x="14" y="30" class="t-strong" font-size="15">Grid power today</text>
        <text x="446" y="30" text-anchor="end" font-size="12" style="fill:var(--coral)">⟳ = a conversion</text>
        ${flowTop}${top}
        <text x="14" y="158" class="t-strong" font-size="15">Fuel cell, 800 V DC</text>
        ${flowBot}${bot}
        <text x="230" y="266" text-anchor="middle" font-size="13">Fewer boxes, fewer losses, less backlogged gear.</text>
      </svg>`;

    // ---- frame 2: the race to power, and what happens inside the cell
    const yrX = y => 120 + (y - 2027) * 62;
    const ions = Array.from({ length: 7 }, (_, i) => `<circle class="bl-ion" cx="${150 + i * 30}" cy="232" r="3.6" style="animation-delay:${(i * .28).toFixed(2)}s"/>`).join("");
    const F2 = `<svg viewBox="0 0 460 320" role="img" aria-label="Time to power: Bloom delivered to Oracle in 55 days, while a gas turbine ordered in 2026 arrives around 2032. Below, a solid oxide cell: oxygen ions cross a ceramic electrolyte and react with fuel without combustion, releasing electrons as DC.">
        <text x="14" y="24" class="t-strong" font-size="15">Time to power</text>
        ${[2027, 2028, 2029, 2030, 2031, 2032].map(y => `<line class="gridl" x1="${yrX(y)}" y1="36" x2="${yrX(y)}" y2="112"/><text x="${yrX(y)}" y="128" text-anchor="middle" font-size="12">${y}</text>`).join("")}
        <text x="110" y="58" text-anchor="end" font-size="12" class="t-strong">Fuel cells</text>
        <rect class="g-bar grow" x="120" y="46" width="${(55 / 365 * 62).toFixed(1)}" height="16" fill="var(--beat)"/>
        <text x="${(132 + 55 / 365 * 62).toFixed(0)}" y="59" font-size="12" style="fill:var(--beat)" font-weight="700">55 days (Oracle)</text>
        <text x="110" y="94" text-anchor="end" font-size="12" class="t-strong">Gas turbine</text>
        <rect class="g-bar grow" x="120" y="82" width="${5 * 62}" height="16" fill="var(--coral)" opacity=".8"/>
        <text x="${120 + 5 * 62 - 6}" y="95" text-anchor="end" font-size="12" style="fill:var(--ink)" font-weight="700">ordered now, ships ~2032</text>
        <text x="14" y="166" class="t-strong" font-size="15">Inside a solid oxide cell</text>
        <rect x="120" y="178" width="240" height="30" rx="3" fill="#2a4a6a" stroke="#6aa8ff" stroke-opacity=".5"/><text x="240" y="198" text-anchor="middle" font-size="12" class="t-strong">Air side: oxygen in</text>
        <rect x="120" y="212" width="240" height="40" fill="#5a4a2a" fill-opacity=".55" stroke="var(--amber)" stroke-opacity=".6"/><text x="372" y="236" font-size="12">ceramic</text>
        <rect x="120" y="256" width="240" height="30" rx="3" fill="#15304a" stroke="var(--violet)" stroke-opacity=".6"/><text x="240" y="276" text-anchor="middle" font-size="12" class="t-strong">Fuel side: gas in, no flame</text>
        ${ions}
        <text x="110" y="236" text-anchor="end" font-size="12" style="fill:var(--beat)">O²⁻ ions</text>
        <path class="bl-wire" d="M360 272 H420 V192 H360" fill="none" stroke="var(--amber)" stroke-width="2" stroke-dasharray="6 5"/>
        <text x="424" y="236" font-size="12" style="fill:var(--amber)" font-weight="700">DC</text>
        <text x="240" y="310" text-anchor="middle" font-size="12">Electrons take the outside path: that’s the power.</text>
      </svg>`;

    // ---- frame 3: size a campus
    const cells = Array.from({ length: 100 }, (_, i) => `<i style="--i:${i}"></i>`).join("");
    const F3 = `<div class="blcalc">
        <label class="oc-l" for="blRange">Power a campus of</label>
        <output class="oc-x" id="blMW" for="blRange">300 MW</output>
        <input class="oc-range" type="range" id="blRange" min="10" max="1000" step="10" value="300" aria-describedby="blRead">
        <div class="bl-grid" id="blGrid" aria-hidden="true">${cells}</div>
        <p class="oc-o" id="blRead"></p>
      </div>`;

    return `<div class="viz bl" data-step="1">
      <div class="frame f1">${F1}<p class="cap">Simplified. Nvidia moves its racks to 800 V DC with Kyber in 2027; today’s chain converts AC and DC several times.</p></div>
      <div class="frame f2">${F2}<p class="cap">Oracle delivery per Bloom (Apr 2026). Turbine timing per GE Vernova’s reservations, Utility Dive (July 2026).</p></div>
      <div class="frame f3">${F3}<p class="cap">Each square is 10 MW. 325 kW per Energy Server; output at Bloom’s planned 2 GW a year.</p></div>
    </div>`;
  },

  screen() {
    // slide 1: an hour with friends, drawn as a clock that winds back from 60 minutes (2003) to 20 (2020)
    const cx = 136, cy = 166, C = 2 * Math.PI * 46;
    const pt = (m, r) => { const a = (m / 60 * 360 - 90) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
    const ticks = Array.from({ length: 60 }, (_, m) => { const [x1, y1] = pt(m, m % 5 ? 95 : 89), [x2, y2] = pt(m, 100); return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" class="${m % 5 ? "st-tk" : "st-tk5"}"/>`; }).join("");
    const nums = [[0, "0"], [15, "15"], [30, "30"], [45, "45"]].map(([m, l]) => { const [x, y] = pt(m, 124); return `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="middle" font-size="12">${l}</text>`; }).join("");
    const [lx, ly] = pt(40, 60), [wx, wy] = pt(10, 58);
    // slide 2: the same freed-up hour can flow to a feed or to your people
    const top = "M84 160 C150 160 150 92 226 92", bot = "M84 160 C150 160 150 228 226 228";
    const dots = (d, cls) => [0, -.7, -1.4, -2.1].map(b => `<circle r="3.2" class="${cls}"><animateMotion dur="2.8s" begin="${b}s" repeatCount="indefinite" path="${d}"/></circle>`).join("");
    const av = [[232, 219, "#8fb7e6", "MC"], [254, 209, "#f4977a", "RP"], [276, 219, "#ffd98a", "AN"]];
    // slide 3: the group chat flatlines, then EchoTempo turns it into a plan (after the EchoTempo LinkedIn graphic)
    const confetti = [[214, 70, "var(--amber)", 0], [244, 18, "var(--beat)", .4], [300, 8, "#ffd98a", .9], [356, 14, "var(--coral)", .2], [420, 24, "var(--amber)", 1.2], [446, 70, "var(--violet)", .6], [204, 120, "#ffd98a", 1.5], [440, 130, "var(--beat)", 1], [190, 250, "var(--coral)", .3], [300, 224, "var(--amber)", 1.7], [176, 198, "var(--violet)", .8], [452, 196, "#ffd98a", 1.9]];
    const nest = (svg, x, y, w, h) => svg.replace("<svg ", `<svg x="${x}" y="${y}" width="${w}" height="${h}" style="width:${w}px;height:${h}px" `);
    return `<div class="viz" data-step="1">
      <div class="frame f1"><svg viewBox="0 0 440 320" role="img" aria-label="A clock of daily in-person time with friends: a full 60 minutes in 2003, wound back to 20 minutes in 2020. Ages 15 to 24 are down about 70 percent.">
        <defs><pattern id="stHatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="var(--ink-2)"/><line x1="0" y1="0" x2="0" y2="6" stroke="var(--coral)" stroke-opacity=".45" stroke-width="2"/></pattern></defs>
        <circle cx="${cx}" cy="${cy}" r="110" class="st-ring"/>
        <circle cx="${cx}" cy="${cy}" r="100" class="st-face"/>
        <circle cx="${cx}" cy="${cy}" r="46" class="st-lost" stroke="url(#stHatch)" stroke-dasharray="${(C * 2 / 3).toFixed(2)} ${C.toFixed(2)}" stroke-dashoffset="${(-C / 3).toFixed(2)}" transform="rotate(-90 ${cx} ${cy})"/>
        <circle cx="${cx}" cy="${cy}" r="46" class="st-wedge" style="--c:${C.toFixed(2)}" stroke-dasharray="${(C / 3).toFixed(2)} ${C.toFixed(2)}" transform="rotate(-90 ${cx} ${cy})"/>
        ${ticks}${nums}
        <g class="st-hand" style="transform-origin:${cx}px ${cy}px"><line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - 86}"/></g>
        <circle cx="${cx}" cy="${cy}" r="6" fill="var(--paper)"/>
        <g class="st-after"><text x="${wx.toFixed(1)}" y="${(wy + 5).toFixed(1)}" text-anchor="middle" font-size="15" class="st-in">20 min</text><text x="${lx.toFixed(1)}" y="${(ly + 5).toFixed(1)}" text-anchor="middle" font-size="15" class="t-strong st-out">−40 min</text></g>
        <text x="276" y="80" class="st-big"><tspan class="a">60</tspan><tspan class="ar"> → </tspan><tspan class="b">20</tspan></text>
        <text x="276" y="104" font-size="14">minutes a day with friends,</text>
        <text x="276" y="121" font-size="14">in person, 2003 → 2020</text>
        <g transform="translate(276 150)" font-size="13"><rect y="-8" width="16" height="6" rx="3" fill="var(--violet)" opacity=".5"/><text x="24" y="-1">2003: a full hour</text><rect y="12" width="16" height="10" rx="2" fill="var(--coral)"/><text x="24" y="21">2020: 20 minutes</text><rect y="34" width="16" height="10" rx="2" fill="url(#stHatch)" stroke="var(--coral)" stroke-opacity=".5"/><text x="24" y="43">the 40 minutes that went</text></g>
        <text x="276" y="240" class="t-strong" font-size="15" style="fill:var(--coral)">Ages 15 to 24:</text><text x="276" y="258" font-size="15" style="fill:var(--coral)">down about 70%</text>
      </svg><p class="cap">Average daily time with friends in person, U.S. (Surgeon General’s advisory, 2023).</p></div>
      <div class="frame f2"><svg viewBox="0 0 460 320" role="img" aria-label="Illustration: hours that AI hands back can flow to a feed, which counts minutes on screen, or to your people, which counts hours spent together.">
        <text x="16" y="24" class="t-strong" font-size="17">Where do the hours go?</text>
        ${[0, 1, 2].map(i => `<g transform="translate(30 ${120 + i * 28})"><g class="st-tok" style="--d:${(i * .25).toFixed(2)}s"><rect width="46" height="24" rx="6"/><text x="23" y="16.5" text-anchor="middle" font-size="13" class="t-strong">1h</text></g></g>`).join("")}
        <text x="53" y="222" text-anchor="middle" font-size="13">Hours AI</text><text x="53" y="238" text-anchor="middle" font-size="13">hands back</text>
        <path d="${top}" class="st-ch feed"/><path d="${bot}" class="st-ch ppl"/>
        <path d="${top}" class="st-core feed"/><path d="${bot}" class="st-core ppl"/>
        ${dots(top, "st-dot feed")}${dots(bot, "st-dot ppl")}
        <g transform="translate(232 56)"><rect width="44" height="74" rx="9" class="st-phone"/><clipPath id="stFeedClip"><rect x="4" y="9" width="36" height="56" rx="3"/></clipPath><g clip-path="url(#stFeedClip)"><g class="st-scroll">${[0, 1, 2, 3, 4, 5].map(i => `<rect x="7" y="${11 + i * 19}" width="30" height="15" rx="2" class="st-post"/>`).join("")}</g></g><rect x="16" y="4" width="12" height="2.4" rx="1.2" fill="var(--rule)"/></g>
        <text x="290" y="82" class="t-strong" font-size="17">The feed</text>
        <text x="290" y="101" font-size="13.5">counts minutes</text><text x="290" y="117" font-size="13.5">on screen <tspan class="st-up feed">▲</tspan></text>
        <ellipse cx="254" cy="238" rx="27" ry="9" class="st-table"/>
        ${av.map(([x, y, c, t]) => `<g class="st-av"><circle cx="${x}" cy="${y}" r="10" fill="${c}"/><text x="${x}" y="${y + 3.2}" text-anchor="middle" font-size="8.5" style="fill:#0c1a2b;font-weight:800;font-family:var(--sans)">${t}</text></g>`).join("")}
        <text x="292" y="220" class="t-strong st-ppl-t" font-size="17">Your people</text>
        <text x="292" y="239" font-size="13.5">counts hours spent</text><text x="292" y="255" font-size="13.5">together <tspan class="st-up ppl">▲</tspan></text>
        <text x="16" y="302" font-size="14" class="t-strong">Same hour, two scoreboards. <tspan style="fill:var(--amber)">EchoTempo keeps the second.</tspan></text>
      </svg><p class="cap">Illustration, not data. A feed counts minutes on screen; EchoTempo counts hours friends spend together.</p></div>
      <div class="frame f3"><svg viewBox="0 0 460 356" role="img" aria-label="A group chat fades out: we should hang this week, when, idk lmk. Its line goes flat while Echo dozes on it, then spikes into a heartbeat that runs into EchoTempo’s It’s a tempo screen, with Echo cheering and confetti.">
        <defs><clipPath id="stScr"><rect x="283" y="31" width="142" height="310" rx="21"/></clipPath><linearGradient id="stPill" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3fd6c8"/><stop offset="1" stop-color="#6aa8ff"/></linearGradient></defs>
        <text x="16" y="26" class="t-strong" font-size="17">Most plans die in the group chat.</text>
        <text x="16" y="47" class="t-strong" font-size="17" style="fill:var(--amber)">EchoTempo brings them back.</text>
        <g class="st-chat">
          <g class="st-b me"><rect x="44" y="74" width="170" height="26" rx="13"/><text x="129" y="91.5" text-anchor="middle">we should hang this week!!</text></g>
          <g class="st-b them" style="--o:.78"><rect x="16" y="108" width="58" height="26" rx="13"/><text x="45" y="125.5" text-anchor="middle">when?</text></g>
          <g class="st-b them" style="--o:.56"><rect x="16" y="142" width="66" height="26" rx="13"/><text x="49" y="159.5" text-anchor="middle">idk lmk</text></g>
          <text x="214" y="114" text-anchor="end" font-size="10.5" class="st-seen">Seen Tue</text>
        </g>
        ${nest(echo({ pose: "doze" }), 56, 158, 50, 52)}
        <path class="st-flat" d="M16 206 H170"/>
        <text x="16" y="226" font-size="12" class="st-fl-l">flatline</text>
        <path class="st-beat-glow" d="M170 206 H180 L190 178 L202 236 L214 156 L226 224 L236 206 H284"/>
        <path class="st-beat" pathLength="1" d="M170 206 H180 L190 178 L202 236 L214 156 L226 224 L236 206 H284"/>
        <rect x="276" y="24" width="156" height="324" rx="27" class="st-bezel"/>
        <image href="img/echotempo-tempo.webp" x="283" y="31" width="142" height="310" preserveAspectRatio="xMidYMid slice" clip-path="url(#stScr)"/>
        <rect x="333" y="37" width="42" height="11" rx="5.5" fill="#05080f"/>
        <g class="st-pill"><rect x="240" y="116" width="122" height="30" rx="15" fill="url(#stPill)"/><text x="301" y="136.5" text-anchor="middle" class="st-pill-t">It’s a tempo!</text></g>
        ${confetti.map(([x, y, c, d], i) => `<rect class="st-conf" x="${x}" y="${y}" width="${i % 3 ? 5 : 7}" height="${i % 3 ? 9 : 4}" rx="1" fill="${c}" style="animation-delay:${d}s"/>`).join("")}
        ${nest(echo({ pose: "cheer" }), 200, 236, 104, 109)}
        <g transform="translate(16 296)" class="st-north hug" data-max="196"><rect width="196" height="30" rx="15"/><path d="M15 15 l4 4 l8 -9" fill="none" stroke="var(--amber)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><text x="35" y="19.5" font-size="12" class="t-strong">North star: plans that happened</text></g>
      </svg><p class="cap">EchoTempo’s “It’s a tempo!” screen, when friends’ echoes line up. Echo appears courtesy of EchoTempo.</p></div>
    </div>`;
  },

  quantum() {
    // ---- frame 1: how far from a key-breaking machine, on a log ruler of qubits
    const X = n => 60 + Math.log10(n) * 55;
    const ticks = [1, 10, 100, 1e3, 1e4, 1e5, 1e6, 1e7].map((n, i) => `<line class="ax" x1="${X(n).toFixed(1)}" y1="262" x2="${X(n).toFixed(1)}" y2="268"/><text x="${X(n).toFixed(1)}" y="284" text-anchor="middle" font-size="12">${["1", "10", "100", "1K", "10K", "100K", "1M", "10M"][i]}</text>`).join("");
    const dots = Array.from({ length: 14 }, (_, i) => { const a = i * 2.4, r = 5 + (i % 4) * 3.2; return `<circle class="qu-q" style="animation-delay:${(i * .17).toFixed(2)}s" cx="${(X(105) + Math.cos(a) * r).toFixed(1)}" cy="${(96 + Math.sin(a) * r * .7).toFixed(1)}" r="1.7"/>`; }).join("");
    const gap = (x0, x1, y, lab) => `<rect class="qu-gap" x="${x0.toFixed(1)}" y="${y - 6}" width="${(x1 - x0).toFixed(1)}" height="12" rx="3"/><text x="${((x0 + x1) / 2).toFixed(1)}" y="${y - 12}" text-anchor="middle" font-size="13" font-weight="800" class="qu-gapt">${lab}</text>`;
    const F1 = `<svg viewBox="0 0 460 300" role="img" aria-label="Qubits on a log scale. Physical qubits: Google's Willow chip has 105 and runs error-corrected calculations; Caltech held a record 6,100 atom qubits in 2025 but has not yet made them compute together. Google's 2026 estimate to break a 256-bit elliptic-curve key is under 500,000, down from millions in earlier estimates: about 5,000 times Willow and 80 times Caltech's array. Logical qubits: the record is 48, held by Quantinuum's Helios and by Harvard and QuEra, IBM targets 200 by 2029, and the attack needs about 1,200, about 25 times the record.">
        <text x="20" y="26" class="t-strong" font-size="16">Qubits needed to break a Bitcoin key</text>
        <text x="20" y="44" font-size="12">Log scale: each step is 10×</text>
        <text x="20" y="74" font-size="13" class="t-strong qu-row">Physical qubits</text>
        <line class="ax" x1="${X(1)}" y1="96" x2="${X(1e7)}" y2="96" stroke-dasharray="2 4"/>
        <rect class="qu-gap" x="${(X(105) + 10).toFixed(1)}" y="90" width="${(X(5e5) - X(105) - 20).toFixed(1)}" height="12" rx="3"/>
        <text x="${((X(105) + X(6100)) / 2).toFixed(1)}" y="84" text-anchor="middle" font-size="11" font-weight="800" class="qu-gapt">5,000× from 105</text>
        <text x="${((X(6100) + X(5e5)) / 2).toFixed(1)}" y="84" text-anchor="middle" font-size="11" font-weight="800" class="qu-gapt">80× from 6,100</text>
        ${dots}<circle cx="${X(105).toFixed(1)}" cy="96" r="7" class="qu-now"/>
        <text x="${X(105).toFixed(1)}" y="126" text-anchor="middle" font-size="12" class="t-strong">Google Willow: 105</text><text x="${X(105).toFixed(1)}" y="141" text-anchor="middle" font-size="11">computes, error-corrected</text>
        <circle cx="${X(6100).toFixed(1)}" cy="96" r="7" fill="var(--ink)" stroke="var(--violet)" stroke-width="2" stroke-dasharray="3 2"/>
        <path d="M${X(6100).toFixed(1)} 105 V150" stroke="var(--violet)" stroke-opacity=".6" stroke-dasharray="2 3"/>
        <text x="${X(6100).toFixed(1)}" y="163" text-anchor="middle" font-size="12" class="t-strong" style="fill:var(--violet)">Caltech: 6,100</text><text x="${X(6100).toFixed(1)}" y="177" text-anchor="middle" font-size="11">held, not yet computing</text>
        <g class="qu-old"><circle cx="${X(1e7).toFixed(1)}" cy="96" r="6" fill="none" stroke="var(--faint)" stroke-dasharray="2 2"/><text x="${X(1e7).toFixed(1)}" y="62" text-anchor="end" font-size="11">earlier estimates: millions</text></g>
        <g class="qu-need"><circle cx="${X(5e5).toFixed(1)}" cy="96" r="8" class="qu-tgt"/><path d="M${X(5e5).toFixed(1)} 104 V114" stroke="var(--coral)"/><text x="${X(5e5).toFixed(1)}" y="128" text-anchor="middle" font-size="12" class="t-strong" style="fill:var(--coral)">Needed: &lt;500K</text><text x="${X(5e5).toFixed(1)}" y="143" text-anchor="middle" font-size="11">Google, Mar 2026</text></g>
        <text x="20" y="196" font-size="13" class="t-strong qu-row">Error-corrected (logical) qubits</text>
        <line class="ax" x1="${X(1)}" y1="216" x2="${X(1e7)}" y2="216" stroke-dasharray="2 4"/>
        <rect class="qu-gap" x="${(X(48) + 8).toFixed(1)}" y="210" width="${(X(1200) - X(48) - 16).toFixed(1)}" height="12" rx="3"/><text x="${((X(48) + X(1200)) / 2).toFixed(1)}" y="${216 + 20}" text-anchor="middle" font-size="11" font-weight="800" class="qu-gapt">~25×</text>
        <circle cx="${X(48).toFixed(1)}" cy="216" r="6" class="qu-now"/><text x="${X(72).toFixed(1)}" y="240" text-anchor="end" font-size="11"><tspan class="t-strong">48</tspan> Helios · QuEra</text>
        <circle cx="${X(200).toFixed(1)}" cy="216" r="5" fill="none" stroke="var(--beat)" stroke-width="1.6" stroke-dasharray="3 2"/><text x="${X(72).toFixed(1)}" y="254" text-anchor="end" font-size="11"><tspan class="t-strong">200</tspan> IBM, 2029 goal</text>
        <circle cx="${X(1200).toFixed(1)}" cy="216" r="7" class="qu-tgt"/><text x="${(X(1200) + 12).toFixed(1)}" y="240" font-size="11" style="fill:var(--coral)"><tspan font-weight="800">~1,200</tspan> to break a key</text>
        <line class="ax" x1="${X(1)}" y1="262" x2="${X(1e7)}" y2="262"/>${ticks}
      </svg>`;

    // ---- frame 2: who helps whom. A dilution-fridge chandelier, a GPU, and the loop between them
    const tiers = [[70, 92], [104, 74], [138, 56], [172, 40]].map(([y, w], i) => `<rect x="${100 - w / 2}" y="${y}" width="${w}" height="9" rx="2" class="qu-tier"/>${i < 3 ? [-1, 1].map(s => `<line x1="${100 + s * (w / 2 - 10)}" y1="${y + 9}" x2="${100 + s * (w / 2 - 14)}" y2="${y + 34}" class="qu-rod"/>`).join("") : ""}`).join("");
    const grid = Array.from({ length: 9 }, (_, i) => `<circle class="qu-q" style="animation-delay:${(i * .2).toFixed(1)}s" cx="${88 + (i % 3) * 12}" cy="${206 + Math.floor(i / 3) * 10}" r="2.2"/>`).join("");
    const mv = (id, n, dur, cls) => Array.from({ length: n }, (_, i) => `<circle r="4" class="${cls}"><animateMotion dur="${dur}s" begin="-${(i * dur / n).toFixed(2)}s" repeatCount="indefinite"><mpath href="#${id}"/></animateMotion></circle>`).join("");
    const F2 = `<svg viewBox="0 0 460 300" role="img" aria-label="A quantum processor in its refrigerator sends qubit readouts to a GPU, which decodes errors and sends corrections back, over Nvidia's NVQLink in under four microseconds round trip. Seventeen quantum builders support it. Later, quantum computers may send AI something back: simulations of molecules and materials.">
        <text x="20" y="26" class="t-strong" font-size="16">Who needs whom, today</text>
        <line x1="100" y1="44" x2="100" y2="70" class="qu-rod"/>${tiers}
        <rect x="76" y="196" width="48" height="34" rx="3" fill="var(--ink-2)" stroke="var(--beat)"/>${grid}
        <text x="100" y="252" text-anchor="middle" font-size="13" class="t-strong">Quantum chip</text><text x="100" y="267" text-anchor="middle" font-size="11">at ~0.01 K, in its fridge</text>
        <g transform="translate(320 112)"><rect width="110" height="70" rx="5" fill="var(--ink-2)" stroke="var(--amber)" stroke-width="1.5"/>${[0, 1, 2, 3, 4, 5, 6].map(k => `<line x1="${14 + k * 14}" y1="10" x2="${14 + k * 14}" y2="60" stroke="var(--amber)" stroke-opacity=".35"/>`).join("")}<rect x="34" y="20" width="42" height="30" rx="3" fill="var(--ink-3)" stroke="var(--amber)"/><text x="55" y="40" text-anchor="middle" font-size="12" font-weight="800" style="fill:var(--amber)">GPU</text></g>
        <text x="375" y="202" text-anchor="middle" font-size="13" class="t-strong">GPU decoder</text><text x="375" y="217" text-anchor="middle" font-size="11">reads errors, sends fixes</text>
        <path id="quUp" d="M128 120 C200 74 260 74 318 128" fill="none" stroke="var(--beat)" stroke-opacity=".35" stroke-dasharray="4 4"/>
        <path id="quDn" d="M318 168 C260 214 200 214 128 196" fill="none" stroke="var(--amber)" stroke-opacity=".35" stroke-dasharray="4 4"/>
        ${mv("quUp", 4, 1.6, "qu-pk")}${mv("quDn", 4, 1.6, "qu-pk2")}
        <text x="222" y="82" text-anchor="middle" font-size="12" style="fill:var(--beat)" font-weight="700">qubit readouts</text>
        <text x="222" y="222" text-anchor="middle" font-size="12" style="fill:var(--amber)" font-weight="700">corrections</text>
        <g transform="translate(222 150)"><rect x="-78" y="-21" width="156" height="42" rx="21" fill="var(--ink)" stroke="var(--rule)"/><text y="-3" text-anchor="middle" font-size="13" class="t-strong">NVQLink: &lt; 4 µs</text><text y="13" text-anchor="middle" font-size="11">17 quantum builders</text></g>
        <path d="M164 262 C200 270 230 270 262 270 C330 270 372 258 375 228" fill="none" stroke="var(--violet)" stroke-dasharray="2 5" stroke-opacity=".7"/>
        <text x="262" y="294" text-anchor="middle" font-size="11" style="fill:var(--violet)">later: molecule and material simulations, as data for AI</text>
      </svg>`;

    // ---- frame 3: can a quantum thief beat the next block?
    const F3 = `<div class="qucalc">
        <p class="nc-k qu-k">Can a quantum thief beat your transaction?</p>
        <label class="oc-l" for="quRange">Breaking one exposed key takes <b id="quT">9 minutes</b></label>
        <input class="oc-range qu-range" type="range" id="quRange" min="1" max="30" step="1" value="9">
        <svg class="qu-chart" id="quChart" viewBox="0 0 460 140" role="img" aria-label="Chance the attacker breaks the key before the transaction's first confirmation, by minutes needed per key."></svg>
        <p class="sx-out qu-out" id="quOut"></p>
        <div class="qu-rest"><span class="qu-bar" aria-hidden="true"><i></i></span><span><b>6.26M BTC</b> (31%) need no race at all: their public keys are already on-chain.</span></div>
      </div>`;

    return `<div class="viz" data-step="1">
      <div class="frame f1">${F1}<p class="cap">Physical qubits are the hardware; logical qubits are error-corrected ones built from many physical qubits. Google (Mar 2026), Caltech (Sept 2025), Quantinuum and QuEra, IBM roadmap.</p></div>
      <div class="frame f2">${F2}<p class="cap">Error correction needs fast classical decoding, so the GPU sits in the loop. Quantum Computing Report on NVQLink (Oct 2025).</p></div>
      <div class="frame f3">${F3}<p class="cap"><span class="cap-l">Spending bitcoin reveals your public key. Blocks arrive at random, about every 10 minutes, so the thief wins if the key breaks before the first confirmation. Google says “a few minutes” per key; Forbes reports about 9, with the same ~41% odds. Exposed coins: Glassnode (Oct 2026).</span><span class="cap-s">Blocks arrive about every 10 minutes at random. Google: “a few minutes” per key.</span></p></div>
    </div>`;
  },

  tokens() {
    // frame 1: sell the tap, or bottle it. GPU-hours are metered water; tokens are the same water, bottled and labeled
    // frame 2: the commodity aisle (GPU-hours, re-bid monthly) next to the product aisle (Token Factory)
    // frame 3: the same building in 2030, as a landlord in a glut or as a token seller
    return `<div class="viz" data-step="1">
      <div class="frame f1"><svg viewBox="0 0 460 300" class="tw" aria-label="Left: a tap labeled GPU-hour, metered, 20 to 30 percent margin. Right: bottles labeled Token Factory, 10 to 30 cents of water inside, 5 to 15 dollars on the shelf.">
      <text x="14" y="22" class="t-strong" font-size="15">Sell the tap, or bottle it</text>
      <path d="M40 70 h80 q14 0 14 14 v22 h-18 v-14 h-76z" fill="var(--ink-3)" stroke="var(--faint)" stroke-width="1.6"/><rect x="62" y="56" width="14" height="16" rx="2" fill="var(--faint)"/><rect x="52" y="50" width="34" height="8" rx="3" fill="var(--faint)"/>
      <rect x="116" y="104" width="18" height="6" fill="var(--faint)"/>
      <path class="tw-pour" d="M125 112 V214" stroke="#4fd2ff" stroke-width="5" stroke-linecap="round" stroke-dasharray="6 6"/>
      <path d="M100 214 h50 l-6 36 h-38z" fill="#4fd2ff" fill-opacity=".15" stroke="#a6e9ff" stroke-width="1.6"/><path d="M104 232 h42 l-3 18 h-36z" fill="#4fd2ff" fill-opacity=".35"/>
      <g transform="translate(30 130)"><rect width="66" height="44" rx="4" fill="#04080f" stroke="var(--rule)"/><text x="33" y="16" text-anchor="middle" font-size="9" style="fill:var(--faint);letter-spacing:.1em" font-weight="700">METER</text><text x="33" y="35" text-anchor="middle" font-size="15" font-weight="800" class="tw-m" style="fill:var(--paper)">$/hr</text></g>
      <text x="90" y="44" text-anchor="middle" font-size="12.5" font-weight="800" style="fill:var(--dim);letter-spacing:.12em">GPU-HOURS: THE TAP</text>
      <text x="350" y="44" text-anchor="middle" font-size="12.5" font-weight="800" style="fill:var(--amber);letter-spacing:.12em">TOKENS: THE BOTTLE</text>
      <line x1="236" y1="40" x2="236" y2="262" stroke="var(--rule)" stroke-dasharray="3 5"/>
      <g class="tw-b" style="animation-delay:0s"><path d="M272 120 h16 v14 q14 8 14 26 v76 q0 8 -8 8 h-28 q-8 0 -8 -8 v-76 q0 -18 14 -26z" fill="#4fd2ff" fill-opacity=".12" stroke="#a6e9ff" stroke-width="1.6"/><rect x="271" y="114" width="18" height="8" rx="2" fill="var(--amber)"/><rect x="260" y="178" width="40" height="34" rx="2" fill="var(--amber)"/><text x="280" y="192" text-anchor="middle" font-size="8.5" font-weight="800" style="fill:var(--ink)">TOKEN</text><text x="280" y="203" text-anchor="middle" font-size="8.5" font-weight="800" style="fill:var(--ink)">FACTORY</text><path d="M260 222 q20 -6 40 0 v18 h-40z" fill="#4fd2ff" fill-opacity=".35"/></g><g class="tw-b" style="animation-delay:0.3s"><path d="M332 120 h16 v14 q14 8 14 26 v76 q0 8 -8 8 h-28 q-8 0 -8 -8 v-76 q0 -18 14 -26z" fill="#4fd2ff" fill-opacity=".12" stroke="#a6e9ff" stroke-width="1.6"/><rect x="331" y="114" width="18" height="8" rx="2" fill="var(--amber)"/><rect x="320" y="178" width="40" height="34" rx="2" fill="var(--amber)"/><text x="340" y="192" text-anchor="middle" font-size="8.5" font-weight="800" style="fill:var(--ink)">TOKEN</text><text x="340" y="203" text-anchor="middle" font-size="8.5" font-weight="800" style="fill:var(--ink)">FACTORY</text><path d="M320 222 q20 -6 40 0 v18 h-40z" fill="#4fd2ff" fill-opacity=".35"/></g><g class="tw-b" style="animation-delay:0.6s"><path d="M392 120 h16 v14 q14 8 14 26 v76 q0 8 -8 8 h-28 q-8 0 -8 -8 v-76 q0 -18 14 -26z" fill="#4fd2ff" fill-opacity=".12" stroke="#a6e9ff" stroke-width="1.6"/><rect x="391" y="114" width="18" height="8" rx="2" fill="var(--amber)"/><rect x="380" y="178" width="40" height="34" rx="2" fill="var(--amber)"/><text x="400" y="192" text-anchor="middle" font-size="8.5" font-weight="800" style="fill:var(--ink)">TOKEN</text><text x="400" y="203" text-anchor="middle" font-size="8.5" font-weight="800" style="fill:var(--ink)">FACTORY</text><path d="M380 222 q20 -6 40 0 v18 h-40z" fill="#4fd2ff" fill-opacity=".35"/></g>
      <path d="M252 250 H448" stroke="var(--faint)" stroke-width="3"/>
      <g transform="translate(372 62)"><path d="M0 0 h68 v26 h-68 l-10 -13z" fill="var(--paper)"/><text x="34" y="18" text-anchor="middle" font-size="14" font-weight="900" style="fill:var(--ink)">$5–15</text></g>
      <text x="300" y="80" font-size="11.5" style="fill:var(--dim)">inside: 10–30¢</text>
      <line x1="14" y1="266" x2="446" y2="266" stroke="var(--rule)"/>
      <text x="90" y="292" text-anchor="middle" font-size="13" style="fill:var(--dim)">margin <tspan font-weight="800" style="fill:var(--paper)" font-size="18">20–30%</tspan></text>
      <text x="350" y="292" text-anchor="middle" font-size="13" style="fill:var(--dim)">markup <tspan font-weight="800" style="fill:var(--amber)" font-size="18">17–150×</tspan></text>
    </svg><p class="cap">Prices per million tokens from a popular model, from the framework. Nebius’s Token Factory (Nov 2025) is the bottling line.</p></div>
      <div class="frame f2"><div class="ai">
      <div class="ai-col"><p class="ai-h">Commodity aisle <span>GPU-hours</span></p>
        <div class="ai-shelf"><div class="ai-box" style="--i:1"><b>1 GPU-hour</b><small>provider 1</small><i class="ai-tag">re-bid</i></div><div class="ai-box" style="--i:2"><b>1 GPU-hour</b><small>provider 2</small><i class="ai-tag">re-bid</i></div><div class="ai-box" style="--i:3"><b>1 GPU-hour</b><small>provider 3</small><i class="ai-tag">re-bid</i></div><div class="ai-box" style="--i:4"><b>1 GPU-hour</b><small>provider 4</small><i class="ai-tag">re-bid</i></div><div class="ai-box" style="--i:5"><b>1 GPU-hour</b><small>provider 5</small><i class="ai-tag">re-bid</i></div></div>
        <p class="ai-n">Customers keep <b>3–5 providers</b> and re-bid every month. CoreWeave earns about <b>$8–12M a year per megawatt</b>.</p></div>
      <div class="ai-col prod"><p class="ai-h">Product aisle <span>tokens</span></p>
        <div class="ai-big"><b>Token Factory</b><ul><li>40+ open models</li><li>fine-tuning</li><li>distillation</li><li>dedicated endpoints</li><li>99.9% uptime SLA</li></ul>
          <p class="ai-q">Prosus: up to <b>200B tokens a day</b>, costs up to <b>26× lower</b> than proprietary models</p></div>
        <p class="ai-n">A customer wired into an API is harder to re-bid than a rack.</p></div>
    </div><p class="cap">Field interviews and figures as cited in the betteresearch framework; Prosus figures as Nebius reported them.</p></div>
      <div class="frame f3"><svg viewBox="0 0 460 300" class="bb" aria-label="Two data centers in 2030. Left: still renting GPU-hours, FOR LEASE banners, down 70 percent or more. Right: selling tokens, a marquee of tokens sold, cables to apps and agents, about 11 times.">
      <text x="14" y="22" class="t-strong" font-size="15">The same building in 2030</text>
      <rect x="18" y="96" width="170" height="140" rx="3" fill="var(--ink-2)" stroke="var(--faint)" stroke-width="1.6"/>
      <rect x="32" y="140" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="57" y="140" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="82" y="140" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="107" y="140" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="132" y="140" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="157" y="140" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="32" y="162" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="57" y="162" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="82" y="162" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="107" y="162" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="132" y="162" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="157" y="162" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="32" y="184" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="57" y="184" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="82" y="184" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="107" y="184" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="132" y="184" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="157" y="184" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="32" y="206" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="57" y="206" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="82" y="206" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="107" y="206" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="132" y="206" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="157" y="206" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="272" y="96" width="170" height="140" rx="3" fill="var(--ink-2)" stroke="var(--amber)" stroke-width="1.6"/>
      <rect x="286" y="140" width="17" height="12" rx="1" fill="#ffc566" class="bb-w" style="animation-delay:0.00s" opacity="0.8"/><rect x="311" y="140" width="17" height="12" rx="1" fill="var(--amber)" class="bb-w" style="animation-delay:0.13s" opacity="0.8"/><rect x="336" y="140" width="17" height="12" rx="1" fill="var(--amber)" class="bb-w" style="animation-delay:0.26s" opacity="0.8"/><rect x="361" y="140" width="17" height="12" rx="1" fill="#ffc566" class="bb-w" style="animation-delay:0.39s" opacity="0.8"/><rect x="386" y="140" width="17" height="12" rx="1" fill="var(--amber)" class="bb-w" style="animation-delay:0.52s" opacity="0.8"/><rect x="411" y="140" width="17" height="12" rx="1" fill="var(--amber)" class="bb-w" style="animation-delay:0.65s" opacity="0.8"/><rect x="286" y="162" width="17" height="12" rx="1" fill="var(--amber)" class="bb-w" style="animation-delay:0.78s" opacity="0.8"/><rect x="311" y="162" width="17" height="12" rx="1" fill="var(--amber)" class="bb-w" style="animation-delay:0.91s" opacity="0.8"/><rect x="336" y="162" width="17" height="12" rx="1" fill="#ffc566" class="bb-w" style="animation-delay:1.04s" opacity="0.8"/><rect x="361" y="162" width="17" height="12" rx="1" fill="var(--amber)" class="bb-w" style="animation-delay:1.17s" opacity="0.8"/><rect x="386" y="162" width="17" height="12" rx="1" fill="var(--amber)" class="bb-w" style="animation-delay:1.30s" opacity="0.8"/><rect x="411" y="162" width="17" height="12" rx="1" fill="#ffc566" class="bb-w" style="animation-delay:1.43s" opacity="0.8"/><rect x="286" y="184" width="17" height="12" rx="1" fill="var(--amber)" class="bb-w" style="animation-delay:1.56s" opacity="0.8"/><rect x="311" y="184" width="17" height="12" rx="1" fill="#ffc566" class="bb-w" style="animation-delay:1.69s" opacity="0.8"/><rect x="336" y="184" width="17" height="12" rx="1" fill="var(--amber)" class="bb-w" style="animation-delay:1.82s" opacity="0.8"/><rect x="361" y="184" width="17" height="12" rx="1" fill="var(--amber)" class="bb-w" style="animation-delay:1.95s" opacity="0.8"/><rect x="386" y="184" width="17" height="12" rx="1" fill="#ffc566" class="bb-w" style="animation-delay:2.08s" opacity="0.8"/><rect x="411" y="184" width="17" height="12" rx="1" fill="var(--amber)" class="bb-w" style="animation-delay:2.21s" opacity="0.8"/><rect x="286" y="206" width="17" height="12" rx="1" fill="#ffc566" class="bb-w" style="animation-delay:2.34s" opacity="0.8"/><rect x="311" y="206" width="17" height="12" rx="1" fill="var(--amber)" class="bb-w" style="animation-delay:2.47s" opacity="0.8"/><rect x="336" y="206" width="17" height="12" rx="1" fill="var(--amber)" class="bb-w" style="animation-delay:2.60s" opacity="0.8"/><rect x="361" y="206" width="17" height="12" rx="1" fill="#ffc566" class="bb-w" style="animation-delay:2.73s" opacity="0.8"/><rect x="386" y="206" width="17" height="12" rx="1" fill="var(--amber)" class="bb-w" style="animation-delay:2.86s" opacity="0.8"/><rect x="411" y="206" width="17" height="12" rx="1" fill="var(--amber)" class="bb-w" style="animation-delay:2.99s" opacity="0.8"/>
      <rect x="18" y="104" width="170" height="24" fill="#04080f"/><text x="103" y="121" text-anchor="middle" font-size="12" font-weight="800" style="fill:var(--faint);letter-spacing:.1em">GPU-HOURS</text>
      <g transform="rotate(-8 70 180)"><rect x="34" y="166" width="72" height="26" fill="var(--coral)"/><text x="70" y="184" text-anchor="middle" font-size="12" font-weight="900" style="fill:var(--ink)">FOR LEASE</text></g>
      <g transform="rotate(6 150 210)"><rect x="118" y="200" width="64" height="22" fill="var(--coral)" opacity=".85"/><text x="150" y="215" text-anchor="middle" font-size="10.5" font-weight="900" style="fill:var(--ink)">FOR LEASE</text></g>
      <rect x="272" y="104" width="170" height="26" fill="#04080f" stroke="var(--amber)"/><text x="357" y="122" text-anchor="middle" font-size="12.5" font-weight="800" class="bb-n" id="bbN" style="fill:var(--amber)">TOKENS SOLD 0</text>
      <path d="M296 96 C296 70 286 60 280 46" stroke="var(--amber)" stroke-width="1.6" fill="none" stroke-dasharray="3 3" class="bb-c"/><text x="280" y="40" text-anchor="middle" font-size="11" style="fill:var(--paper)">apps</text><path d="M357 96 C357 70 357 60 357 46" stroke="var(--amber)" stroke-width="1.6" fill="none" stroke-dasharray="3 3" class="bb-c"/><text x="357" y="40" text-anchor="middle" font-size="11" style="fill:var(--paper)">agents</text><path d="M418 96 C418 70 428 60 434 46" stroke="var(--amber)" stroke-width="1.6" fill="none" stroke-dasharray="3 3" class="bb-c"/><text x="434" y="40" text-anchor="middle" font-size="11" style="fill:var(--paper)">models</text>
      <line x1="10" y1="236" x2="450" y2="236" stroke="var(--rule)" stroke-width="2"/>
      <text x="103" y="262" text-anchor="middle" font-size="13" style="fill:var(--coral)" font-weight="800">−70% or worse</text><text x="103" y="280" text-anchor="middle" font-size="11.5">stayed a landlord, then the glut</text>
      <text x="357" y="262" text-anchor="middle" font-size="13" style="fill:var(--amber)" font-weight="800">~11×</text><text x="357" y="280" text-anchor="middle" font-size="11.5">sells tokens, keeps the customers</text>
      <g transform="translate(230 150)"><line x1="0" y1="0" x2="0" y2="86" stroke="var(--faint)" stroke-width="3"/><rect x="-34" y="-30" width="68" height="34" rx="3" fill="var(--ink)" stroke="var(--paper)"/><text x="0" y="-15" text-anchor="middle" font-size="10" style="fill:var(--paper)" font-weight="800">CHECKPOINT</text><text x="0" y="-2" text-anchor="middle" font-size="10" style="fill:var(--dim)">end of 2027</text></g>
    </svg><p class="cap">Outcomes from the betteresearch framework’s 2030 scenarios (May 2026). The checkpoint: more revenue per megawatt than CoreWeave’s $8–12M. Illustrative.</p></div>
    </div>`;
  },

  factory() {
    // ---- frame 1: a token factory in cross-section
    const racks = Array.from({ length: 5 }, (_, i) => `<rect x="${146 + i * 36}" y="160" width="24" height="68" rx="2" fill="#11263c" stroke="var(--violet)" stroke-opacity=".7"/>${[0, 1, 2, 3].map(k => `<rect class="nc-led" style="animation-delay:${((i * 4 + k) * .17 % 1.6).toFixed(2)}s" x="${150 + i * 36}" y="${166 + k * 15}" width="16" height="4" rx="1" fill="var(--amber)"/>`).join("")}`).join("");
    const words = ["Th", "ink", "ing", " step", " by", " step", "def", " plan", "()", " yes"];
    const belt = words.map((w, i) => `<g class="fa-tok" style="animation-delay:-${(i * 1.3).toFixed(2)}s"><rect x="0" y="-11" width="${18 + w.length * 6}" height="20" rx="4" fill="var(--ink-2)" stroke="var(--amber)"/><text x="${9 + w.length * 3}" y="3.5" text-anchor="middle" font-size="11.5" class="t-strong">${w.trim() || "·"}</text></g>`).join("");
    const puffs = ["Th", "ink", "ing"].map((w, i) => `<text class="fa-puff" style="animation-delay:${(i * 1.1).toFixed(1)}s" x="309" y="54" text-anchor="middle" font-size="11" font-weight="800">${w}</text>`).join("");
    const inArr = (y, d) => `<path id="faIn${y}" d="M78 ${y} H138" fill="none"/><circle r="3.4" fill="var(--beat)"><animateMotion dur="1.4s" begin="-${d}s" repeatCount="indefinite"><mpath href="#faIn${y}"/></animateMotion></circle>`;
    const F1 = `<svg viewBox="0 0 460 300" role="img" aria-label="A token factory in cross-section. Power, chips and a trained model go in on the left; racks inside run the model; tokens come out on a conveyor on the right and puff from the smokestack. Google processed more than 3.2 quadrillion tokens a month by May 2026.">
        <text x="14" y="24" class="t-strong" font-size="16">In: power, chips, a model. Out: tokens.</text>
        <path d="M134 250 V128 L170 104 V128 L206 104 V128 L242 104 V128 L278 104 V128 L314 104 V250 Z" fill="var(--ink-2)" stroke="var(--rule)" stroke-width="1.5" stroke-linejoin="round"/>
        <rect x="300" y="62" width="18" height="50" fill="var(--ink-3)" stroke="var(--rule)"/>${puffs}
        ${racks}
        <g transform="translate(50 150)"><path class="nc-bolt" d="M4 -16 L-8 3 H2 L-4 18 L12 -3 H2 L8 -16 Z" fill="var(--amber)"/></g><text x="50" y="182" text-anchor="middle" font-size="11">power</text>
        <g transform="translate(50 210)"><rect x="-11" y="-11" width="22" height="22" rx="2" fill="var(--ink-3)" stroke="var(--violet)"/><rect x="-5" y="-5" width="10" height="10" fill="var(--violet)"/></g><text x="50" y="238" text-anchor="middle" font-size="11">chips</text>
        <g transform="translate(50 108)"><path d="M-9 -12 H4 L10 -6 V12 H-9 Z" fill="var(--ink-3)" stroke="var(--beat)"/><path d="M-5 -2 H6 M-5 3 H6 M-5 8 H3" stroke="var(--beat)" stroke-width="1.2"/></g><text x="50" y="134" text-anchor="middle" font-size="11">model</text>
        ${inArr(108, 0)}${inArr(150, .5)}${inArr(210, 1)}
        <line x1="314" y1="250" x2="456" y2="250" stroke="var(--rule)" stroke-width="2"/>
        <defs><clipPath id="faClip"><rect x="316" y="212" width="144" height="40"/></clipPath></defs><g clip-path="url(#faClip)"><g transform="translate(0 236)">${belt}</g></g>
        <text x="386" y="276" text-anchor="middle" font-size="12" class="t-strong" style="fill:var(--amber)">tokens out</text>
        <text x="14" y="292" font-size="12">Google, May 2026: <tspan class="t-strong">3.2 quadrillion tokens a month</tspan>, 7× a year earlier</text>
      </svg>`;

    // ---- frame 2: staff your country of experts
    const F2 = `<div class="facalc">
        <p class="nc-k fa-k">Staff a country of experts</p>
        <label class="oc-l" for="faRange">Copies of the model running at once: <b id="faN">1,000,000</b></label>
        <input class="oc-range fa-range" type="range" id="faRange" min="3" max="7" step=".25" value="6">
        <div class="tk-rate" role="group" aria-label="Speed versus a human"><span>Each works at</span>${[10, 100].map(s => `<button type="button" class="tk-r fa-s${s === 10 ? " on" : ""}" data-s="${s}">${s}× human speed</button>`).join("")}</div>
        <div class="fa-grid" id="faGrid" aria-hidden="true">${"<i></i>".repeat(100)}</div>
        <p class="sx-out fa-out" id="faOut"></p>
      </div>`;

    // ---- frame 3: a year of the meter running, stacked tile by tile
    const tile = (x, i, c, d) => `<rect class="fa-tile" style="animation-delay:${d}s" x="${x}" y="${246 - (i + 1) * 6.2}" width="58" height="5" rx="1" fill="${c}"/>`;
    const may25 = Array.from({ length: 5 }, (_, i) => tile(112, i, "var(--violet)", (i * .05).toFixed(2))).join("");
    const may26 = Array.from({ length: 32 }, (_, i) => tile(276, i, "var(--amber)", (.3 + i * .045).toFixed(2))).join("");
    const F3 = `<svg viewBox="0 0 460 300" role="img" aria-label="Google's monthly tokens, stacked in blocks of 100 trillion: about 480 trillion in May 2025, more than 3.2 quadrillion in May 2026, seven times more.">
        <text x="14" y="24" class="t-strong" font-size="16">The meter, one year apart</text>
        <text x="14" y="42" font-size="12">Google’s tokens per month · each bar = 100 trillion</text>
        <line class="ax" x1="80" y1="247" x2="380" y2="247"/>
        ${may25}${may26}
        <text x="141" y="264" text-anchor="middle" font-size="13" class="t-strong">May 2025</text><text x="141" y="280" text-anchor="middle" font-size="12">~480 trillion</text>
        <text x="305" y="264" text-anchor="middle" font-size="13" class="t-strong">May 2026</text><text x="305" y="280" text-anchor="middle" font-size="12">3.2 quadrillion+</text>
        <g class="fa-x"><path d="M178 200 C200 150 230 100 262 66" fill="none" stroke="var(--amber)" stroke-width="1.6" stroke-dasharray="4 4"/><text x="205" y="118" text-anchor="middle" font-size="26" font-weight="900" style="fill:var(--amber);font-family:var(--display)">7×</text></g>
        <text x="352" y="96" font-size="12" class="t-strong">Gemini app</text><text x="352" y="112" font-size="12">400M → 900M+</text><text x="352" y="128" font-size="12">monthly users</text>
      </svg>`;

    return `<div class="viz" data-step="1">
      <div class="frame f1">${F1}<p class="cap">A token is a piece of a word. Throughput is tokens per second; efficiency is tokens per watt. Google I/O, May 2026.</p></div>
      <div class="frame f2">${F2}<p class="cap"><span class="cap-l">Illustrative: copies × speed gives full-time expert equivalents. Amodei expects clusters able to run millions of copies at 10–100× human speed by about 2027, and pictured that country as about 50 million geniuses (Jan 2026).</span><span class="cap-s">Illustrative: copies × speed. Amodei: millions of copies at 10–100× human speed.</span></p></div>
      <div class="frame f3">${F3}<p class="cap">Google I/O keynotes, May 2025 and May 2026.</p></div>
    </div>`;
  },

  chipnames() {
    // ---- frame 1: the family tree, as element tiles on two lanes
    const X = y => 34 + (y - 2017) * 36.5;
    const T = [[2017, "Vo", "Volta", "V100", "dc"], [2018, "Tu", "Turing", "T4 · RTX 20", "gx"], [2020, "Am", "Ampere", "A100 · RTX 30", "both"], [2022, "Lo", "Lovelace", "L40S · RTX 40", "gx"], [2022, "Ho", "Hopper", "H100 · H200", "dc"], [2024, "Bl", "Blackwell", "B200 · B300 · RTX 50", "both"], [2026, "Ru", "Rubin", "Vera Rubin", "dc"], [2028, "Fe", "Feynman", "due 2028", "dc"]];
    const tile = ([yr, sym, name, chips, lane], i) => { const x = X(yr), both = lane === "both", y = lane === "gx" ? 168 : 72, h = both ? 168 : 72; return `<g class="cn-tile${yr >= 2026 ? " fut" : ""}" style="animation-delay:${(.15 + i * .22).toFixed(2)}s"><rect x="${(x - 25).toFixed(1)}" y="${y}" width="50" height="${h}" rx="4"/><text x="${(x - 20).toFixed(1)}" y="${y + 13}" font-size="9.5" class="cn-yr">${yr}</text><text x="${x.toFixed(1)}" y="${y + (both ? h / 2 + 8 : 46)}" text-anchor="middle" class="cn-sym">${sym}</text><text x="${x.toFixed(1)}" y="${(both ? 252 : lane === "gx" ? 256 : 160)}" text-anchor="middle" font-size="10.5" class="t-strong cn-nm">${name}</text></g>`; };
    const F1 = `<svg viewBox="0 0 460 300" role="img" aria-label="Nvidia's architectures as element tiles on two lanes, data center and graphics. Volta 2017, Turing 2018 (T4, RTX 20), Ampere 2020 across both lanes (A100, RTX 30), Ada Lovelace 2022 for graphics (L40S, RTX 40) and Hopper 2022 for the data center (H100, H200), Blackwell 2024 across both (B200, B300, RTX 50), Rubin 2026 and Feynman due 2028.">
        <text x="14" y="24" class="t-strong" font-size="16">Nvidia’s family tree</text>
        <text x="14" y="62" font-size="10.5" class="cn-lane">DATA CENTER</text><text x="14" y="282" font-size="10.5" class="cn-lane">GRAPHICS &amp; CHEAPER INFERENCE</text>
        <line x1="14" y1="164" x2="446" y2="164" stroke="var(--grid)" stroke-dasharray="3 5"/>
        ${T.map(tile).join("")}
        <g class="cn-split"><path d="M${X(2022) + 28} 108 C${X(2022) + 40} 140 ${X(2022) + 40} 170 ${X(2022) + 28} 196" fill="none" stroke="var(--coral)" stroke-width="1.4" stroke-dasharray="3 3"/><text x="${X(2022) + 34}" y="156" font-size="10.5" text-anchor="end" style="fill:var(--coral)" font-weight="700">split</text></g>
      </svg>`;

    // ---- frame 2: the decoder. Pick a chip; read its name, my whiteboard note on it, and its three numbers
    // Nvidia's GPUs, and a condensed run of Google's TPUs: label on the button, the key it decodes, and its year
    const PICKS = [["T4", "T4", "18"], ["A100", "A100", "20"], ["L40S", "L40S", "23"], ["H100", "H100", "22"], ["H200", "H200", "23"], ["B200", "B200", "24"], ["GB200 NVL72", "GB200 NVL72", "24"], ["B300", "B300", "25"], ["Vera Rubin NVL72", "Vera Rubin NVL72", "26"]];
    const TPUS = [["v1", "TPU v1", "15"], ["v2", "TPU v2", "17"], ["v4", "TPU v4", "21"], ["v5p", "TPU v5p", "23"], ["Trillium", "TPU v6e Trillium", "24"], ["Ironwood", "TPU7x Ironwood", "25"], ["8t", "TPU 8t", "26"], ["8i", "TPU 8i", "26"]];
    const pick = f => ([l, p, y]) => `<button type="button" class="cn-p${p === "GB200 NVL72" ? " on" : ""}" data-f="${f}" data-p="${p}" aria-pressed="${p === "GB200 NVL72"}">${l}<small>’${y}</small></button>`;
    const F2 = `<div class="cn" data-f="nv">
        <div class="cn-top"><p class="nc-k cn-k">Decode a chip name</p><div class="cn-fam" role="group" aria-label="Chip family"><button type="button" class="cn-f on" data-f="nv" aria-pressed="true">Nvidia GPUs</button><button type="button" class="cn-f" data-f="tpu" aria-pressed="false">Google TPUs</button></div></div>
        <div class="cn-picks" role="group" aria-label="Chip names">${PICKS.map(pick("nv")).join("")}${TPUS.map(pick("tpu")).join("")}</div>
        <div class="cn-dec"><p class="cn-name" id="cnName" aria-live="polite"></p><ul class="cn-parts" id="cnParts"></ul></div>
        <div class="cn-wb" id="cnWb">
          <div class="cn-wb-main">
            <span class="cn-wb-k">From my whiteboard</span>
            <p class="cn-wb-t" id="cnWbT"></p>
            <p class="cn-wb-a" id="cnWbA"></p>
            <p class="cn-x" id="cnX"><b></b><span></span></p>
          </div>
          <div class="cn-chip" id="cnChip" aria-hidden="true"></div>
        </div>
        <div class="cn-gs">
          <div class="cn-g"><span class="cn-gk">Memory per <span class="cn-u">GPU</span></span><i class="cn-bar"><b id="cnMemB"></b></i><span class="cn-gv" id="cnMemV"></span></div>
          <div class="cn-g"><span class="cn-gk">Bandwidth per <span class="cn-u">GPU</span></span><i class="cn-bar"><b id="cnBwB"></b></i><span class="cn-gv" id="cnBwV"></span></div>
          <div class="cn-g"><span class="cn-gk"><span class="cn-u">GPU</span>s that act as one</span><i class="cn-dom" id="cnDom">${"<b></b>".repeat(72)}</i><i class="cn-log" id="cnLog"><b id="cnLogB"></b><em style="left:${(Math.log10(72) / 4 * 100).toFixed(1)}%">72</em></i><span class="cn-gv" id="cnDomV"></span></div>
        </div>
      </div>`;

    return `<div class="viz" data-step="1">
      <div class="frame f1">${F1}<p class="cap">Named for Volta, Turing, Ampère, Lovelace, Hopper, Blackwell, Rubin and Feynman. Year = first launch.</p></div>
      <div class="frame f2">${F2}<p class="cap">GPU notes from my whiteboard; multipliers are Nvidia’s own claims. TPU specs from Google Cloud’s docs and Wikipedia.</p></div>
      <div class="frame f3"><div class="nf">
      <div class="nf-pick" role="group" aria-label="Chip"><button type="button" class="cn-p" data-i="0">H100</button><button type="button" class="cn-p" data-i="1">B200</button><button type="button" class="cn-p" data-i="2">GB200 NVL72</button><button type="button" class="cn-p on" data-i="3">B300</button><button type="button" class="cn-p" data-i="4">Vera Rubin NVL72</button><button type="button" class="cn-p g" data-i="5">TPU v5p</button><button type="button" class="cn-p g" data-i="6">Ironwood</button><button type="button" class="cn-p g" data-i="7">TPU 8t</button><button type="button" class="cn-p g" data-i="8">TPU 8i</button></div>
      <div class="nf-row">
        <div class="nf-box"><span class="nf-name" id="nfName"></span><div class="nf-art" id="nfArt" aria-hidden="true"></div><small class="nf-what" id="nfWhat"></small></div>
        <div class="nf-lab"><b class="nf-h">Spec Facts</b><span class="nf-sz">Per chip · what decides the generation</span>
          <div class="nf-r big"><span>Memory</span><b id="nfM"></b></div><div class="nf-r"><span>Bandwidth</span><b id="nfB"></b></div><div class="nf-r"><span>Chips that act as one</span><b id="nfO"></b></div>
          <p class="nf-ft">Memory sets how big a model fits. Bandwidth sets how fast it answers. Scale-up sets how big a job runs as one machine.</p></div>
      </div>
    </div><p class="cap">Specs from Nvidia, Google Cloud’s TPU docs and Wikipedia. GB200 memory is per GPU; TPU 8t’s 9,600 is a superpod.</p></div>
    </div>`;
  },

  openclaw() {
    // ---- frame 1: a lead-gen errand in a chat thread
    const steps = [["Found 20 clinics", "web search"], ["Audited 20 sites: 14 load slowly on phones", "site audit"], ["Added 20 leads to the CRM", "CRM skill"]];
    const F1 = `<div class="ow">
        <div class="ow-phone">
          <div class="ow-top"><svg viewBox="-12 -12 24 24" aria-hidden="true"><path d="M-4 6 C-8 -4 -4 -10 6 -11 C9 -5 7 -2 2 -1 C7 0 10 3 8 8 C3 11 -1 9 -4 6 Z" fill="#f4977a"/></svg><b>OpenClaw</b><span>on your own machine</span></div>
          <div class="ow-thread">
            <p class="ow-m me" style="--d:.2s">Find 20 dental clinics in Austin with no online booking. Audit their sites and add them to our CRM.</p>
            <p class="ow-m bot" style="--d:1s">On it. Skills: web search, site audit, CRM.</p>
            ${steps.map(([t, s], i) => `<p class="ow-m bot step" style="--d:${(1.8 + i * .8).toFixed(1)}s"><i class="ow-tick" aria-hidden="true"></i>${t}<small>${s}</small></p>`).join("")}
            <p class="ow-m bot" style="--d:4.4s">Drafted 20 intro emails. Send them?</p>
            <div class="ow-btns" style="--d:5s"><span>Review first</span><span class="go">Send</span></div>
          </div>
        </div>
      </div>`;

    // ---- frame 2: same agent, two speeds
    const lane = (y, nodes, c, dur, id, dots) => { const xs = nodes.map((_, i) => 40 + i * (380 / (nodes.length - 1))); return `<path id="${id}" d="M${xs[0]} ${y} H${xs[xs.length - 1]}" stroke="var(--rule)" stroke-width="2" fill="none"/>` +
      nodes.map(([n, gate], i) => `<g transform="translate(${xs[i].toFixed(1)} ${y})">${gate ? `<rect x="-17" y="-17" width="34" height="34" rx="6" fill="var(--ink-2)" stroke="${c}" stroke-width="1.5"/><path d="M-5 -2 V-6 A5 5 0 0 1 5 -6 V-2" fill="none" stroke="${c}" stroke-width="1.6"/><rect x="-7" y="-2" width="14" height="10" rx="2" fill="${c}"/>` : `<circle r="14" fill="var(--ink-2)" stroke="var(--paper)" stroke-opacity=".5"/>`}</g><text x="${xs[i].toFixed(1)}" y="${y + 34}" text-anchor="middle" font-size="11.5" class="t-strong">${n}</text>`).join("") +
      Array.from({ length: dots }, (_, k) => `<circle r="5" fill="${c}"><animateMotion dur="${dur}s" begin="-${(k * dur / dots).toFixed(2)}s" repeatCount="indefinite"><mpath href="#${id}"/></animateMotion></circle>`).join(""); };
    const F2 = `<svg viewBox="0 0 460 300" role="img" aria-label="Same agent, two speeds. At a lean startup, a task goes straight to the agent and is done. At a big company, the same task passes gates for identity, a sandbox, approval and an audit log before it's done.">
        <text x="14" y="24" class="t-strong" font-size="16">Same agent, two speeds</text>
        <text x="14" y="64" font-size="12.5" font-weight="800" style="fill:var(--beat)">LEAN STARTUP</text>
        ${lane(96, [["task"], ["agent"], ["done"]], "var(--beat)", 2.4, "owA", 3)}
        <text x="14" y="176" font-size="12.5" font-weight="800" style="fill:var(--amber)">BIG COMPANY</text>
        ${lane(208, [["task"], ["identity", 1], ["sandbox", 1], ["approval", 1], ["agent"], ["audit", 1], ["done"]], "var(--amber)", 6, "owB", 3)}
        <text x="14" y="288" font-size="12">Gates are what NemoClaw and Red Hat’s OpenShell runtime sell: the badge.</text>
      </svg>`;

    // ---- frame 3: the badge. The same agent out of the box (2.0 defaults), then with identity, scopes, vetted skills, a sandbox, a secret store and a log
    const BADGE = [["Identity", "none: it acts as you", "its own, issued by IT"], ["Permissions", "everything you can touch", "read inbox · send needs approval"], ["Skills", "anything on ClawHub", "vetted registry only"], ["Sandbox", "off by default", "on"], ["Secrets", "not encrypted at rest", "in a secret store"], ["Audit log", "none", "every action, logged"]];
    const F3 = `<div class="bd2" data-m="off">
        <div class="bd2-tabs" role="group" aria-label="Badge"><button type="button" class="bd2-t on" data-m="off" aria-pressed="true">Out of the box (2.0)</button><button type="button" class="bd2-t" data-m="on" aria-pressed="false">With a badge</button></div>
        <div class="bd2-lan" aria-hidden="true"></div>
        <div class="bd2-card" aria-live="polite">
          <div class="bd2-top"><div class="bd2-ph"><svg viewBox="0 0 64 64" aria-hidden="true">
            <rect class="cl-box" x="7" y="9" width="50" height="48" rx="5"/>
            <g class="cl-bot"><g class="cl-in">
              <path class="cl-leg" d="M24 41 l-6 7 M28 43 l-3 8 M36 43 l3 8 M40 41 l6 7"/>
              <g class="cl-arm l"><path d="M24 33 C17 31 14 25 15 19"/><path class="cl-pin" d="M15 19 C10 17 9 11 13 9 C15 12 17 13 19 13 C19 16 18 18 15 19 Z"/></g>
              <g class="cl-arm r"><path d="M40 33 C47 31 50 25 49 19"/><path class="cl-pin" d="M49 19 C54 17 55 11 51 9 C49 12 47 13 45 13 C45 16 46 18 49 19 Z"/></g>
              <ellipse class="cl-body" cx="32" cy="35" rx="11" ry="9"/>
              <path class="cl-ant" d="M28 27 C27 22 24 20 22 19 M36 27 C37 22 40 20 42 19"/>
              <circle class="cl-eye" cx="28" cy="34" r="1.8"/><circle class="cl-eye" cx="36" cy="34" r="1.8"/>
              <rect class="cl-tag" x="29" y="39" width="6" height="7" rx="1"/>
            </g></g>
            <text class="cl-warn" x="52" y="15" text-anchor="middle">!</text>
          </svg></div><div><b>OpenClaw agent</b><span class="bd2-st x-off">Visitor · unverified</span><span class="bd2-st x-on">Staff · verified</span></div></div>
          <dl>${BADGE.map(([k, a, b]) => `<div><dt>${k}</dt><dd class="x-off">${a}</dd><dd class="x-on">${b}</dd></div>`).join("")}</dl>
          <div class="bd2-log x-on"><span>09:14 read inbox · allowed</span><span>09:15 draft reply · allowed</span><span>09:15 send · waiting for approval</span></div>
        </div>
      </div>`;

    return `<div class="viz" data-step="1">
      <div class="frame f1">${F1}<p class="cap">An illustrative errand. Lead research, site audits and CRM updates are among the best-documented uses. The send button stays with you.</p></div>
      <div class="frame f2">${F2}<p class="cap">The enterprise version adds a badge at every step. NemoClaw (Nvidia, Mar 2026); OpenShell on Red Hat (Oct 2026).</p></div>
      <div class="frame f3">${F3}<p class="cap">2.0 defaults as reported: sandbox off, secrets unencrypted. About 12% of audited ClawHub skills were malicious. The log is illustrative.</p></div>
    </div>`;
  },

  droids() {
    // ---- frame 1: every step, one agent. A ticket slides into Devin and its steps tick by inside the box; below, the same
    // steps are separate stations on Factory’s line, lit by each piece of work and by the model it was routed to
    const F1 = `<svg viewBox="0 0 460 300" class="fy1" role="img" aria-label="Cognition, valued at 48 billion dollars, builds an engineer: a ticket goes to one agent, Devin, working alone in its own sandbox, and comes out as a pull request. Factory, valued at 5 billion dollars, builds a line: specs, bugs and alerts go to a router, which picks Claude, GPT, Gemini or an open model for each task, then through code, test, review and ship stations.">
        <text x="14" y="22" class="t-strong" font-size="15">What each one builds</text>
        <text x="14" y="52" font-size="12" font-weight="800" style="fill:var(--beat);letter-spacing:.12em">COGNITION · AN ENGINEER</text>
        <text x="446" y="52" text-anchor="end" font-size="14" font-weight="900" style="fill:var(--beat)">$48B</text>
        <path id="fyA" d="M44 96 H418" stroke="var(--rule)" stroke-width="2" fill="none"/>
        
        <g transform="translate(44 96)"><rect x="-24" y="-13" width="48" height="26" rx="4" fill="var(--ink-2)" stroke="var(--faint)"/><text y="4" text-anchor="middle" font-size="10.5" style="fill:var(--dim)">ticket</text></g>
        <g transform="translate(231 96)"><rect x="-80" y="-27" width="160" height="54" rx="9" fill="var(--ink-2)" stroke="var(--beat)" stroke-width="1.6"/><text y="-3" text-anchor="middle" font-size="16" font-weight="800" style="fill:var(--paper)">Devin</text><text class="fya-sub" y="14" text-anchor="middle" font-size="10" style="fill:var(--dim)">one agent, its own sandbox</text><text class="fya-steps" y="14" text-anchor="middle" font-size="10" style="opacity:0"><tspan class="fya-w0">plans</tspan><tspan style="fill:var(--faint)"> · </tspan><tspan class="fya-w1">codes</tspan><tspan style="fill:var(--faint)"> · </tspan><tspan class="fya-w2">tests</tspan><tspan style="fill:var(--faint)"> · </tspan><tspan class="fya-w3">opens a PR</tspan></text><rect x="-66" y="19" width="132" height="2" rx="1" fill="var(--rule)" class="fya-bar0" style="opacity:0"/><rect class="fya-bar" x="-66" y="19" width="132" height="2" rx="1" fill="var(--beat)"/><path class="fya-run" d="M-71 -27 H71 Q80 -27 80 -18 V18 Q80 27 71 27 H-71 Q-80 27 -80 18 V-18 Q-80 -27 -71 -27 Z" pathLength="100" fill="none" stroke="var(--beat)" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="12 88"/></g>
        <g transform="translate(414 96)"><rect x="-34" y="-13" width="68" height="26" rx="4" fill="var(--ink-2)" stroke="var(--faint)"/><text y="4" text-anchor="middle" font-size="10.5" style="fill:var(--dim)">pull request</text></g>
        <text x="231" y="138" text-anchor="middle" font-size="10" style="fill:var(--faint)">partly on its own SWE models · lives in the Windsurf editor</text>
        <line x1="14" y1="152" x2="446" y2="152" stroke="var(--rule)" stroke-dasharray="3 5"/>
        <text x="14" y="176" font-size="12" font-weight="800" style="fill:var(--amber);letter-spacing:.12em">FACTORY · A LINE</text>
        <text x="446" y="176" text-anchor="end" font-size="14" font-weight="900" style="fill:var(--amber)">$5B</text>
        <g class="fy-wire" fill="none" stroke="var(--rule)" stroke-width="1.4">
          <path d="M58 196 L114 222"/><path d="M58 222 L114 222"/><path d="M58 248 L114 222"/><path d="M146 222 L176 190 L224 190 L248 222"/><path d="M146 222 L176 210 L224 210 L248 222"/><path d="M146 222 L176 230 L224 230 L248 222"/><path d="M146 222 L176 250 L224 250 L248 222"/><path d="M248 222 H436"/>
        </g>
        
        <g transform="translate(36 196)"><rect x="-22" y="-9" width="44" height="18" rx="4" fill="var(--ink-2)" stroke="var(--faint)" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9.8" style="fill:var(--paper)">spec</text></g><g transform="translate(36 222)"><rect x="-22" y="-9" width="44" height="18" rx="4" fill="var(--ink-2)" stroke="var(--faint)" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9.8" style="fill:var(--paper)">bug</text></g><g transform="translate(36 248)"><rect x="-22" y="-9" width="44" height="18" rx="4" fill="var(--ink-2)" stroke="var(--faint)" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9.8" style="fill:var(--paper)">alert</text></g>
        <g transform="translate(130 222)"><path d="M0 -15 L15 0 L0 15 L-15 0 Z" fill="var(--ink-2)" stroke="var(--amber)" stroke-width="1.6"/><circle r="3" fill="var(--amber)"/><text y="29" text-anchor="middle" font-size="9.5" font-weight="800" style="fill:var(--amber);letter-spacing:.08em">ROUTER</text></g>
        <g transform="translate(200 190)"><rect x="-24" y="-7.5" width="48" height="15" rx="4" fill="var(--ink-2)" stroke="var(--rule)" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9.8" style="fill:var(--paper)">Claude</text></g><g transform="translate(200 210)"><rect x="-24" y="-7.5" width="48" height="15" rx="4" fill="var(--ink-2)" stroke="var(--rule)" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9.8" style="fill:var(--paper)">GPT</text></g><g transform="translate(200 230)"><rect x="-24" y="-7.5" width="48" height="15" rx="4" fill="var(--ink-2)" stroke="var(--rule)" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9.8" style="fill:var(--paper)">Gemini</text></g><g transform="translate(200 250)"><rect x="-24" y="-7.5" width="48" height="15" rx="4" fill="var(--ink-2)" stroke="var(--rule)" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9.8" style="fill:var(--paper)">open</text></g>
        <g transform="translate(270 222)"><rect x="-20" y="-9" width="40" height="18" rx="4" fill="var(--ink-2)" stroke="var(--amber)" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9.8" style="fill:var(--paper)">code</text></g><g transform="translate(316 222)"><rect x="-20" y="-9" width="40" height="18" rx="4" fill="var(--ink-2)" stroke="var(--amber)" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9.8" style="fill:var(--paper)">test</text></g><g transform="translate(362 222)"><rect x="-20" y="-9" width="40" height="18" rx="4" fill="var(--ink-2)" stroke="var(--amber)" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9.8" style="fill:var(--paper)">review</text></g><g transform="translate(408 222)"><rect x="-20" y="-9" width="40" height="18" rx="4" fill="var(--ink-2)" stroke="var(--amber)" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9.8" style="fill:var(--paper)">ship</text></g>
        <g class="fya-ck"><g transform="translate(442 222)"><circle r="8" fill="var(--amber)"/><path d="M-3.6 0 L-1 2.8 L3.8 -2.6" stroke="var(--ink)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>
        <text x="14" y="288" font-size="10.5" style="fill:var(--dim)">a model picked per task · runs in the cloud, on-premises or air-gapped</text>
      <rect class="fya-m0" x="174" y="181" width="52" height="18" rx="4" fill="var(--amber)" fill-opacity=".2" stroke="var(--amber)" stroke-width="2" style="opacity:0"/><rect class="fya-m1" x="174" y="201" width="52" height="18" rx="4" fill="var(--amber)" fill-opacity=".2" stroke="var(--amber)" stroke-width="2" style="opacity:0"/><rect class="fya-m2" x="174" y="221" width="52" height="18" rx="4" fill="var(--amber)" fill-opacity=".2" stroke="var(--amber)" stroke-width="2" style="opacity:0"/><rect class="fya-m3" x="174" y="241" width="52" height="18" rx="4" fill="var(--amber)" fill-opacity=".2" stroke="var(--amber)" stroke-width="2" style="opacity:0"/><rect class="fya-s0" x="248" y="211" width="44" height="22" rx="4" fill="var(--amber)" fill-opacity=".2" stroke="var(--amber)" stroke-width="2" style="opacity:0"/><rect class="fya-s1" x="294" y="211" width="44" height="22" rx="4" fill="var(--amber)" fill-opacity=".2" stroke="var(--amber)" stroke-width="2" style="opacity:0"/><rect class="fya-s2" x="340" y="211" width="44" height="22" rx="4" fill="var(--amber)" fill-opacity=".2" stroke="var(--amber)" stroke-width="2" style="opacity:0"/><rect class="fya-s3" x="386" y="211" width="44" height="22" rx="4" fill="var(--amber)" fill-opacity=".2" stroke="var(--amber)" stroke-width="2" style="opacity:0"/><rect class="fya-i0" x="12" y="185" width="48" height="22" rx="4" fill="var(--amber)" fill-opacity=".2" stroke="var(--amber)" stroke-width="2" style="opacity:0"/><rect class="fya-i1" x="12" y="211" width="48" height="22" rx="4" fill="var(--amber)" fill-opacity=".2" stroke="var(--amber)" stroke-width="2" style="opacity:0"/><rect class="fya-i2" x="12" y="237" width="48" height="22" rx="4" fill="var(--amber)" fill-opacity=".2" stroke="var(--amber)" stroke-width="2" style="opacity:0"/><path class="fya-r" d="M130 203 L149 222 L130 241 L111 222 Z" fill="var(--amber)" fill-opacity=".25" stroke="var(--amber)" stroke-width="2" style="opacity:0"/><rect class="fya-prg" x="378" y="81" width="72" height="30" rx="5" fill="var(--beat)" fill-opacity=".2" stroke="var(--beat)" stroke-width="2" style="opacity:0"/><rect class="fya-tkg" x="18" y="81" width="52" height="30" rx="5" fill="var(--beat)" fill-opacity=".2" stroke="var(--beat)" stroke-width="2" style="opacity:0"/><circle class="fya-p0" r="3.8" fill="var(--amber)" style="opacity:0"/><circle class="fya-p1" r="3.8" fill="var(--amber)" style="opacity:0"/><circle class="fya-p2" r="3.8" fill="var(--amber)" style="opacity:0"/><g class="fya-tk" style="opacity:0"><rect x="-8" y="-5.5" width="16" height="11" rx="2" fill="var(--ink)" stroke="var(--beat)" stroke-width="1.2"/><path d="M-4.5 -1.6 H4.5 M-4.5 1.6 H2" stroke="var(--beat)" stroke-width="1"/></g><g class="fya-pr" style="opacity:0"><rect x="-8" y="-5.5" width="16" height="11" rx="2" fill="var(--ink)" stroke="var(--beat)" stroke-width="1.2"/><path d="M-4.5 -1.6 H4.5 M-4.5 1.6 H2" stroke="var(--beat)" stroke-width="1"/></g></svg>`;

    // ---- frame 2: forge and switch. Cognition’s racks forge SWE-1.7 layer by layer while the burn smoulders; Factory’s
    // router is a switch whose needle swings to the right tier for each task, and scissors snip 60% off the token bill
    const F2 = `<svg viewBox="0 0 460 300" class="fy2" role="img" aria-label="Both companies charge 20 and 200 dollars a month per developer and 40 dollars a seat for teams. Cognition makes its own cheaper model, SWE-1.7, on an open-weight base, and reportedly planned to burn about 800 million dollars in 2026, mostly on leased Nvidia servers, at enterprise gross margins near 50 percent. Factory routes each task to the cheapest model that can do it: small tasks to open models, hard ones to frontier models, which Factory says cuts token spend by more than 60 percent."><defs><filter id="fybblur" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="3"/></filter></defs>
        <text x="14" y="22" class="t-strong" font-size="15">Same price tag, two ways to cut the token bill</text>
        <g transform="translate(230 48)"><rect x="-182" y="-13" width="364" height="26" rx="13" fill="var(--ink-2)" stroke="var(--rule)"/><text y="4.4" text-anchor="middle" font-size="11.5" style="fill:var(--dim)">Both: <tspan font-weight="800" style="fill:var(--paper)">$20</tspan> and <tspan font-weight="800" style="fill:var(--paper)">$200</tspan> a month per developer · <tspan font-weight="800" style="fill:var(--paper)">$40</tspan> a seat for teams</text></g>
        <line x1="230" y1="76" x2="230" y2="286" stroke="var(--rule)" stroke-dasharray="3 5"/>
        <text x="14" y="94" font-size="12" font-weight="800" style="fill:var(--beat);letter-spacing:.1em">COGNITION · MAKES ITS OWN</text>
        <text x="14" y="109" font-size="10.5" style="fill:var(--dim)">post-trains SWE models on open weights</text>
        <g transform="translate(20 122)"><rect width="24" height="62" rx="2" fill="var(--ink-2)" stroke="var(--faint)"/><rect class="fy-led" x="4" y="6" width="16" height="4" rx="1" style="animation-delay:-0.00s"/><rect class="fy-led" x="4" y="15.4" width="16" height="4" rx="1" style="animation-delay:-0.37s"/><rect class="fy-led" x="4" y="24.8" width="16" height="4" rx="1" style="animation-delay:-0.74s"/><rect class="fy-led" x="4" y="34.2" width="16" height="4" rx="1" style="animation-delay:-1.11s"/><rect class="fy-led" x="4" y="43.6" width="16" height="4" rx="1" style="animation-delay:-1.48s"/><rect class="fy-led" x="4" y="53" width="16" height="4" rx="1" style="animation-delay:-1.85s"/></g><g transform="translate(50 122)"><rect width="24" height="62" rx="2" fill="var(--ink-2)" stroke="var(--faint)"/><rect class="fy-led" x="4" y="6" width="16" height="4" rx="1" style="animation-delay:-0.02s"/><rect class="fy-led" x="4" y="15.4" width="16" height="4" rx="1" style="animation-delay:-0.39s"/><rect class="fy-led" x="4" y="24.8" width="16" height="4" rx="1" style="animation-delay:-0.76s"/><rect class="fy-led" x="4" y="34.2" width="16" height="4" rx="1" style="animation-delay:-1.13s"/><rect class="fy-led" x="4" y="43.6" width="16" height="4" rx="1" style="animation-delay:-1.50s"/><rect class="fy-led" x="4" y="53" width="16" height="4" rx="1" style="animation-delay:-1.87s"/></g><g transform="translate(80 122)"><rect width="24" height="62" rx="2" fill="var(--ink-2)" stroke="var(--faint)"/><rect class="fy-led" x="4" y="6" width="16" height="4" rx="1" style="animation-delay:-0.04s"/><rect class="fy-led" x="4" y="15.4" width="16" height="4" rx="1" style="animation-delay:-0.41s"/><rect class="fy-led" x="4" y="24.8" width="16" height="4" rx="1" style="animation-delay:-0.78s"/><rect class="fy-led" x="4" y="34.2" width="16" height="4" rx="1" style="animation-delay:-1.15s"/><rect class="fy-led" x="4" y="43.6" width="16" height="4" rx="1" style="animation-delay:-1.52s"/><rect class="fy-led" x="4" y="53" width="16" height="4" rx="1" style="animation-delay:-1.89s"/></g>
        <path d="M110 153 H136" stroke="var(--beat)" stroke-width="2"/><path d="M136 147 L144 153 L136 159 Z" fill="var(--beat)"/>
        <g transform="translate(180 153)"><rect x="-34" y="-24" width="68" height="48" rx="7" fill="var(--ink-2)" stroke="var(--beat)" stroke-width="1.6"/></g><rect class="fyb-ly0" x="150" y="170" width="60" height="5.6" rx="1.5" fill="var(--beat)" fill-opacity=".28"/><rect class="fyb-ly1" x="150" y="163.2" width="60" height="5.6" rx="1.5" fill="var(--beat)" fill-opacity=".28"/><rect class="fyb-ly2" x="150" y="156.4" width="60" height="5.6" rx="1.5" fill="var(--beat)" fill-opacity=".28"/><rect class="fyb-ly3" x="150" y="149.6" width="60" height="5.6" rx="1.5" fill="var(--beat)" fill-opacity=".28"/><rect class="fyb-ly4" x="150" y="142.8" width="60" height="5.6" rx="1.5" fill="var(--beat)" fill-opacity=".28"/><rect class="fyb-ly5" x="150" y="136" width="60" height="5.6" rx="1.5" fill="var(--beat)" fill-opacity=".28"/><g transform="translate(180 153)"><rect class="fyb-box" x="-34" y="-24" width="68" height="48" rx="7" fill="none" stroke="var(--beat)" stroke-width="3" style="opacity:0"/><text y="-1" text-anchor="middle" font-size="13" font-weight="800" style="fill:var(--paper)">SWE-1.7</text><text y="14" text-anchor="middle" font-size="9.5" style="fill:var(--dim)">on Kimi</text></g>
        <text class="fyb-glow" x="14" y="222" font-size="26" font-weight="900" style="fill:var(--coral)" filter="url(#b2blur)">~$800M</text><text x="14" y="222" font-size="26" font-weight="900" style="fill:var(--coral)">~$800M</text>
        <text x="14" y="240" font-size="10.5" style="fill:var(--dim)">planned 2026 burn, mostly leasing</text>
        <text x="14" y="253" font-size="10.5" style="fill:var(--dim)">Nvidia servers (reported)</text>
        <text x="14" y="278" font-size="10.5" style="fill:var(--dim)"><tspan font-weight="800" font-size="13" style="fill:var(--paper)">~50%</tspan> enterprise gross margin (reported)</text>
        <text x="244" y="94" font-size="12" font-weight="800" style="fill:var(--amber);letter-spacing:.1em">FACTORY · ROUTES TO THEM</text>
        <text x="244" y="109" font-size="10.5" style="fill:var(--dim)">the cheapest model that can do each task</text>
        <path id="fyR0" d="M330 120.5 L352 157 L390 128" fill="none" stroke="#7fe0d4" stroke-opacity=".22" stroke-width="1.4"/><text x="244" y="124" font-size="10" style="fill:var(--paper)">rename a function</text><path id="fyR1" d="M330 142.5 L352 157 L390 128" fill="none" stroke="#7fe0d4" stroke-opacity=".22" stroke-width="1.4"/><text x="244" y="146" font-size="10" style="fill:var(--paper)">write the tests</text><path id="fyR2" d="M330 164.5 L352 157 L390 157" fill="none" stroke="var(--amber)" stroke-opacity=".22" stroke-width="1.4"/><text x="244" y="168" font-size="10" style="fill:var(--paper)">migrate a service</text><path id="fyR3" d="M330 186.5 L352 157 L390 186" fill="none" stroke="var(--beat)" stroke-opacity=".22" stroke-width="1.4"/><text x="244" y="190" font-size="10" style="fill:var(--paper)">design the schema</text>
        
        <g transform="translate(418 128)"><rect x="-28" y="-9" width="56" height="18" rx="4" fill="var(--ink-2)" stroke="#7fe0d4" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9.8" style="fill:var(--paper)">open</text></g><g transform="translate(418 157)"><rect x="-28" y="-9" width="56" height="18" rx="4" fill="var(--ink-2)" stroke="var(--amber)" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9.8" style="fill:var(--paper)">mid</text></g><g transform="translate(418 186)"><rect x="-28" y="-9" width="56" height="18" rx="4" fill="var(--ink-2)" stroke="var(--beat)" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9.8" style="fill:var(--paper)">frontier</text></g>
        <text x="244" y="218" font-size="10" font-weight="700" style="fill:var(--faint);letter-spacing:.08em">TOKEN SPEND</text>
        <text x="244" y="238" font-size="10.5" style="fill:var(--dim)">all frontier</text><rect x="318" y="229" width="128" height="11" rx="2" fill="var(--faint)" fill-opacity=".55"/>
        <text x="244" y="258" font-size="10.5" style="fill:var(--dim)">routed</text><rect x="318" y="249" width="51" height="11" rx="2" fill="var(--amber)" class="fyb-keep"/><rect class="fyb-off" x="369" y="249" width="77" height="11" rx="2" fill="var(--amber)" fill-opacity=".85"/><text class="fyb-pct" x="380" y="258.5" font-size="12" font-weight="900" style="fill:var(--amber);opacity:0">−60%+</text>
        <text x="244" y="278" font-size="10" style="fill:var(--faint)">Factory’s own claim (Sept 2026)</text>
      <circle class="fyb-e0" cx="24" cy="203" r="1.7" fill="var(--coral)" style="opacity:0"/><circle class="fyb-e1" cx="56" cy="203" r="1.7" fill="var(--coral)" style="opacity:0"/><circle class="fyb-e2" cx="88" cy="203" r="1.7" fill="var(--coral)" style="opacity:0"/><circle class="fyb-e3" cx="40" cy="203" r="1.7" fill="var(--coral)" style="opacity:0"/><circle class="fyb-e4" cx="72" cy="203" r="1.7" fill="var(--coral)" style="opacity:0"/><circle class="fyb-e5" cx="104" cy="203" r="1.7" fill="var(--coral)" style="opacity:0"/><path class="fyb-pa0" d="M330 120.5 L352 157 L390 128" fill="none" stroke="#7fe0d4" stroke-width="2.2" style="opacity:0"/><text class="fyb-pa0" x="244" y="124" font-size="10" style="fill:#7fe0d4;opacity:0">rename a function</text><path class="fyb-pa1" d="M330 142.5 L352 157 L390 128" fill="none" stroke="#7fe0d4" stroke-width="2.2" style="opacity:0"/><text class="fyb-pa1" x="244" y="146" font-size="10" style="fill:#7fe0d4;opacity:0">write the tests</text><path class="fyb-pa2" d="M330 164.5 L352 157 L390 157" fill="none" stroke="var(--amber)" stroke-width="2.2" style="opacity:0"/><text class="fyb-pa2" x="244" y="168" font-size="10" style="fill:var(--amber);opacity:0">migrate a service</text><path class="fyb-pa3" d="M330 186.5 L352 157 L390 186" fill="none" stroke="var(--beat)" stroke-width="2.2" style="opacity:0"/><text class="fyb-pa3" x="244" y="190" font-size="10" style="fill:var(--beat);opacity:0">design the schema</text><rect class="fyb-g0" x="388" y="117" width="60" height="22" rx="4" fill="#7fe0d4" fill-opacity=".2" stroke="#7fe0d4" stroke-width="2" style="opacity:0"/><rect class="fyb-g1" x="388" y="146" width="60" height="22" rx="4" fill="var(--amber)" fill-opacity=".2" stroke="var(--amber)" stroke-width="2" style="opacity:0"/><rect class="fyb-g2" x="388" y="175" width="60" height="22" rx="4" fill="var(--beat)" fill-opacity=".2" stroke="var(--beat)" stroke-width="2" style="opacity:0"/><g class="fyb-nd"><path d="M352 157 L381 157" stroke="var(--amber)" stroke-width="2.4" stroke-linecap="round"/><path d="M383 157 L376 153.2 L376 160.8 Z" fill="var(--amber)"/></g><circle cx="352" cy="157" r="5" fill="var(--ink)" stroke="var(--amber)" stroke-width="1.6"/><circle cx="352" cy="157" r="1.8" fill="var(--amber)"/><circle class="fyb-bp0" r="2.6" fill="var(--beat)" style="opacity:0"/><circle class="fyb-bp1" r="2.6" fill="var(--beat)" style="opacity:0"/><circle class="fyb-bp2" r="2.6" fill="var(--beat)" style="opacity:0"/><circle class="fyb-bp3" r="2.6" fill="var(--beat)" style="opacity:0"/><circle class="fyb-bp4" r="2.6" fill="var(--beat)" style="opacity:0"/><circle class="fyb-bp5" r="2.6" fill="var(--beat)" style="opacity:0"/><circle class="fyb-bp6" r="2.6" fill="var(--beat)" style="opacity:0"/><circle class="fyb-p0" r="3.2" fill="#7fe0d4" style="opacity:0"/><circle class="fyb-p1" r="3.2" fill="#7fe0d4" style="opacity:0"/><circle class="fyb-p2" r="3.2" fill="var(--amber)" style="opacity:0"/><circle class="fyb-p3" r="3.2" fill="var(--beat)" style="opacity:0"/><g class="fyb-sc"><g transform="translate(369 254.5)"><path class="fyb-bl1" d="M0 0 L-13 -3.2" stroke="var(--paper)" stroke-width="1.6" stroke-linecap="round"/><path class="fyb-bl2" d="M0 0 L-13 3.2" stroke="var(--paper)" stroke-width="1.6" stroke-linecap="round"/><circle cx="-16" cy="-4" r="3" fill="none" stroke="var(--paper)" stroke-width="1.4"/><circle cx="-16" cy="4" r="3" fill="none" stroke="var(--paper)" stroke-width="1.4"/></g></g></svg>`;

    // ---- frame 3: three fronts, or one power strip. Cognition fights Claude Code, Codex and Cursor at once while a fuse
    // burns down to the next raise; Factory is the strip the labs plug into, and a new model just plugs in
    const F3 = `<svg viewBox="0 0 460 300" class="fy3" role="img" aria-label="Cognition, valued at 48 billion dollars, fights on three fronts at once while it burns cash: Anthropic’s Claude Code, OpenAI’s Codex and Cursor’s editor. Factory, valued at 5 billion dollars, is the power strip the labs plug into, wired to where a company’s software gets made; a new model just plugs in.">
    <text x="14" y="22" class="t-strong" font-size="15">Three fronts, or one power strip</text>
    <line x1="230" y1="40" x2="230" y2="290" stroke="var(--rule)" stroke-dasharray="3 5"/>
    <text x="14" y="52" font-size="12" font-weight="800" style="fill:var(--beat);letter-spacing:.1em">COGNITION · THREE FRONTS</text>
    <text x="244" y="52" font-size="12" font-weight="800" style="fill:var(--amber);letter-spacing:.1em">FACTORY · THE STRIP</text><line x1="112" y1="172" x2="50" y2="92" stroke="var(--rule)" stroke-width="1.4"/><line x1="112" y1="172" x2="174" y2="92" stroke="var(--rule)" stroke-width="1.4"/><line x1="112" y1="172" x2="112" y2="262" stroke="var(--rule)" stroke-width="1.4"/><circle cx="112" cy="172" r="38" fill="none" stroke="var(--rule)" stroke-width="3"/><circle class="fyc-fuse" cx="112" cy="172" r="38" pathLength="100" fill="none" stroke="var(--coral)" stroke-width="3" stroke-dasharray="100 100" transform="rotate(-90 112 172)"/><g class="fyc-spk"><circle cx="150" cy="172" r="3.4" fill="#fff"/><circle cx="150" cy="172" r="6" fill="var(--coral)" fill-opacity=".4"/></g><text class="fyc-raise" x="112" y="126" text-anchor="middle" font-size="9.5" font-weight="700" style="fill:var(--coral);opacity:0">raise again</text><circle cx="112" cy="172" r="29" fill="var(--ink-2)" stroke="var(--beat)" stroke-width="1.6"/><text x="112" y="170" text-anchor="middle" font-size="12" font-weight="800" style="fill:var(--paper)">Cognition</text><text x="112" y="185" text-anchor="middle" font-size="12" font-weight="900" style="fill:var(--beat)">$48B</text><g transform="translate(50 92)"><rect x="-37" y="-15" width="74" height="30" rx="5" fill="var(--ink-2)" stroke="var(--faint)" stroke-width="1.2"/><text y="-1" text-anchor="middle" font-size="11" font-weight="700" style="fill:var(--paper)">Anthropic</text><text y="10.5" text-anchor="middle" font-size="9" style="fill:var(--dim)">Claude Code</text></g><g class="fyc-k0"><path d="M0 -6 C.8 -.8 .8 -.8 6 0 C.8 .8 .8 .8 0 6 C-.8 .8 -.8 .8 -6 0 C-.8 -.8 -.8 -.8 0 -6 Z" fill="var(--coral)"/></g><g transform="translate(174 92)"><rect x="-37" y="-15" width="74" height="30" rx="5" fill="var(--ink-2)" stroke="var(--faint)" stroke-width="1.2"/><text y="-1" text-anchor="middle" font-size="11" font-weight="700" style="fill:var(--paper)">OpenAI</text><text y="10.5" text-anchor="middle" font-size="9" style="fill:var(--dim)">Codex</text></g><g class="fyc-k1"><path d="M0 -6 C.8 -.8 .8 -.8 6 0 C.8 .8 .8 .8 0 6 C-.8 .8 -.8 .8 -6 0 C-.8 -.8 -.8 -.8 0 -6 Z" fill="var(--coral)"/></g><g transform="translate(112 262)"><rect x="-37" y="-15" width="74" height="30" rx="5" fill="var(--ink-2)" stroke="var(--faint)" stroke-width="1.2"/><text y="-1" text-anchor="middle" font-size="11" font-weight="700" style="fill:var(--paper)">Cursor</text><text y="10.5" text-anchor="middle" font-size="9" style="fill:var(--dim)">the editor</text></g><g class="fyc-k2"><path d="M0 -6 C.8 -.8 .8 -.8 6 0 C.8 .8 .8 .8 0 6 C-.8 .8 -.8 .8 -6 0 C-.8 -.8 -.8 -.8 0 -6 Z" fill="var(--coral)"/></g><g class=""><g transform="translate(262 92)"><rect x="-19" y="-9" width="38" height="18" rx="4" fill="var(--ink-2)" stroke="var(--rule)" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9.8" font-weight="400" style="fill:var(--paper)">Claude</text></g><path class="" d="M262 101 C262 130 262 140 262 168"  stroke="var(--faint)" stroke-width="1.5" fill="none"/><g class=""><rect x="256" y="166" width="12" height="11" rx="2" fill="#cfd6e6" stroke="var(--faint)" stroke-width=".8"/><circle class="fyc-led0" cx="262" cy="171.5" r="2.2" fill="var(--amber)"/></g></g><g class=""><g transform="translate(304 92)"><rect x="-19" y="-9" width="38" height="18" rx="4" fill="var(--ink-2)" stroke="var(--rule)" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9.8" font-weight="400" style="fill:var(--paper)">GPT</text></g><path class="" d="M304 101 C304 130 304 140 304 168"  stroke="var(--faint)" stroke-width="1.5" fill="none"/><g class=""><rect x="298" y="166" width="12" height="11" rx="2" fill="#cfd6e6" stroke="var(--faint)" stroke-width=".8"/><circle class="fyc-led1" cx="304" cy="171.5" r="2.2" fill="var(--amber)"/></g></g><g class=""><g transform="translate(346 92)"><rect x="-19" y="-9" width="38" height="18" rx="4" fill="var(--ink-2)" stroke="var(--rule)" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9.8" font-weight="400" style="fill:var(--paper)">Gemini</text></g><path class="" d="M346 101 C346 130 346 140 346 168"  stroke="var(--faint)" stroke-width="1.5" fill="none"/><g class=""><rect x="340" y="166" width="12" height="11" rx="2" fill="#cfd6e6" stroke="var(--faint)" stroke-width=".8"/><circle class="fyc-led2" cx="346" cy="171.5" r="2.2" fill="var(--amber)"/></g></g><g class=""><g transform="translate(388 92)"><rect x="-19" y="-9" width="38" height="18" rx="4" fill="var(--ink-2)" stroke="var(--rule)" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9.8" font-weight="400" style="fill:var(--paper)">open</text></g><path class="" d="M388 101 C388 130 388 140 388 168"  stroke="var(--faint)" stroke-width="1.5" fill="none"/><g class=""><rect x="382" y="166" width="12" height="11" rx="2" fill="#cfd6e6" stroke="var(--faint)" stroke-width=".8"/><circle class="fyc-led3" cx="388" cy="171.5" r="2.2" fill="var(--amber)"/></g></g><g class="fyc-new"><g transform="translate(430 92)"><rect x="-19" y="-9" width="38" height="18" rx="4" fill="var(--ink-2)" stroke="var(--coral)" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9.8" font-weight="800" style="fill:var(--coral)">new</text></g><path class="fyc-ncord" d="M430 101 C430 130 430 140 430 168" pathLength="1" stroke-dasharray="1 1" stroke="var(--faint)" stroke-width="1.5" fill="none"/><g class="fyc-plug"><rect x="424" y="166" width="12" height="11" rx="2" fill="#cfd6e6" stroke="var(--faint)" stroke-width=".8"/><circle class="fyc-led4" cx="430" cy="171.5" r="2.2" fill="var(--amber)"/></g></g><rect x="248" y="178" width="198" height="24" rx="7" fill="var(--ink-2)" stroke="var(--amber)" stroke-width="1.6"/><rect x="254" y="183" width="16" height="12" rx="2.5" fill="var(--ink)" stroke="var(--rule)"/><path d="M259 186.5 V191.5 M265 186.5 V191.5" stroke="var(--faint)" stroke-width="1.6" stroke-linecap="round"/><rect x="296" y="183" width="16" height="12" rx="2.5" fill="var(--ink)" stroke="var(--rule)"/><path d="M301 186.5 V191.5 M307 186.5 V191.5" stroke="var(--faint)" stroke-width="1.6" stroke-linecap="round"/><rect x="338" y="183" width="16" height="12" rx="2.5" fill="var(--ink)" stroke="var(--rule)"/><path d="M343 186.5 V191.5 M349 186.5 V191.5" stroke="var(--faint)" stroke-width="1.6" stroke-linecap="round"/><rect x="380" y="183" width="16" height="12" rx="2.5" fill="var(--ink)" stroke="var(--rule)"/><path d="M385 186.5 V191.5 M391 186.5 V191.5" stroke="var(--faint)" stroke-width="1.6" stroke-linecap="round"/><rect x="422" y="183" width="16" height="12" rx="2.5" fill="var(--ink)" stroke="var(--rule)"/><path d="M427 186.5 V191.5 M433 186.5 V191.5" stroke="var(--faint)" stroke-width="1.6" stroke-linecap="round"/><text x="248" y="218" font-size="11" font-weight="800" style="fill:var(--amber)">Factory · $5B</text><path d="M420 202 C420 222 400 226 380 236" stroke="var(--rule)" stroke-width="2.4" fill="none"/><path class="fyc-flow" d="M420 202 C420 222 400 226 380 236" stroke="var(--amber)" stroke-width="1.6" fill="none" stroke-dasharray="3 5"/><g transform="translate(330 254)"><rect x="-84" y="-17" width="168" height="34" rx="6" fill="var(--ink-2)" stroke="var(--faint)" stroke-width="1.2"/><text y="-2" text-anchor="middle" font-size="10.5" font-weight="700" style="fill:var(--paper)">where a company’s</text><text y="11" text-anchor="middle" font-size="10.5" font-weight="700" style="fill:var(--paper)">software gets made</text></g><circle class="fyc-click" cx="430" cy="178" r="12" fill="none" stroke="var(--coral)" stroke-width="1.6" style="opacity:0"/><text class="fyc-click" x="430" y="148" text-anchor="middle" font-size="9.5" font-weight="800" style="fill:var(--coral);opacity:0">plugs in</text></svg>`;

    return `<div class="viz" data-step="1">
      <div class="frame f1">${F1}<p class="cap">Simplified from each company’s product pages. Devin can also be started from Slack and Linear; the difference is what each company sells, the agent or the line around it.</p></div>
      <div class="frame f2">${F2}<p class="cap">Self-serve plans as each company listed them in 2026. Cognition’s burn and margin as reported by The Information, via Crypto Briefing. The task mix is illustrative.</p></div>
      <div class="frame f3">${F3}<p class="cap">Valuations from the September 2026 rounds. The three fronts are the rivals the bet names; the fuse and the strip are illustrative.</p></div>
    </div>`;
  },

  race() {
    // ---- frame 1: an iceberg each. Above water the best models are nearly level; below water sit the inputs, area to scale
    const BERG = "M-56 0 L-78 24 L-92 68 L-74 116 L-34 150 L16 146 L64 118 L90 70 L78 24 L56 0 Z";
    const tip = h => `M-44 0 L-29 ${(-h * .52).toFixed(1)} L-13 ${(-h).toFixed(1)} L3 ${(-h * .74).toFixed(1)} L20 ${(-h * .9).toFixed(1)} L44 0 Z`;
    const berg = (id, x, c, h, rating, d) => `<g class="rb-bob" style="animation-delay:${d}s"><g transform="translate(${x} 118)">
        <g class="rb-under" id="rb-${id}"><path d="${BERG}" fill="${c}" fill-opacity=".34" stroke="${c}" stroke-width="1.4"/></g>
        <path d="${tip(h)}" fill="${c}"/><path d="M-13 ${(-h).toFixed(1)} L3 ${(-h * .74).toFixed(1)} L-2 0 L-29 ${(-h * .52).toFixed(1)} Z" fill="#fff" fill-opacity=".22"/>
        <text y="${(-h - 9).toFixed(1)}" text-anchor="middle" font-size="17" font-weight="900" style="fill:${c};font-family:var(--display)">${rating}</text>
        <g class="rb-val" id="rb-${id}-v"><text text-anchor="middle" font-size="14" font-weight="800" style="fill:${c}"></text></g>
      </g></g>`;
    const F1 = `<div class="rbcalc" data-flex>
        <div class="tk-rate rb-pick" role="group" aria-label="What’s under the water">${[["inv", "Investment"], ["comp", "Compute"], ["bots", "Robots"]].map(([k, l], i) => `<button type="button" class="tk-r rb-f${i ? "" : " on"}" data-m="${k}">${l}</button>`).join("")}</div>
        <svg viewBox="0 0 460 300" role="img" aria-label="Two icebergs, the United States and China. Above water, the best models are nearly level: ratings of 1,503 and 1,464. Below water, area to scale: private AI investment in 2025 was 285.9 billion dollars against 12.4 billion; share of the world's AI compute 72.2 percent against 9.6; industrial robots installed 34,200 against 295,000, where China leads.">
          <text x="14" y="22" class="t-strong" font-size="16">Level at the tip. Not underneath.</text>
          <text x="242" y="96" text-anchor="middle" font-size="11.5">best model’s</text><text x="242" y="110" text-anchor="middle" font-size="11.5">rating, Mar 2026</text>
          ${berg("us", 140, "var(--beat)", 64, "1,503", 0)}${berg("cn", 345, "var(--coral)", 62.3, "1,464", -1.7)}
          <rect x="-200" y="118" width="860" height="182" fill="var(--beat)" fill-opacity=".06"/>
          <path class="rb-wave" d="M-204 118 q6 -3 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0" fill="none" stroke="var(--beat)" stroke-opacity=".7" stroke-width="1.6"/>
        </svg>
        <p class="sx-out rb-out" id="rbOut"></p>
      </div>`;

    // ---- frame 2: a head start compounds. How many years would China need to close the compute gap?
    const F2 = `<div class="rccalc">
        <p class="nc-k rc-k">How long would catching up take?</p>
        <div class="tk-rate rc-pick" role="group" aria-label="The US lead in AI compute today">${[["7.52", "Today’s US lead: 7.5×"], ["2", "If the lead were 2×"]].map(([v, l], i) => `<button type="button" class="tk-r rc-f${i ? "" : " on"}" data-r="${v}">${l}</button>`).join("")}</div>
        <label class="oc-l" for="rcRange">China’s compute grows <b id="rcN">30%</b> faster a year than America’s</label>
        <input class="oc-range rc-range" type="range" id="rcRange" min="0" max="100" step="5" value="30">
        <svg class="rc-chart" id="rcChart" viewBox="0 0 460 172" role="img" aria-label="US compute as a multiple of China's, from 2026 to 2040, for the growth gap you choose. Where the line crosses 1 times, China has caught up."></svg>
        <p class="sx-out" id="rcOut"></p>
      </div>`;

    // ---- frame 3: whoever has the better model finds the hole first
    const F3 = `<div class="rfcalc">
        <p class="nc-k rf-k">Who finds the flaw first?</p>
        <label class="oc-l" for="rfRange">The defender’s AI is <b id="rfN">1.5×</b> as strong as the attacker’s</label>
        <input class="oc-range rf-range" type="range" id="rfRange" min="0.5" max="3" step="0.25" value="1.5">
        <div class="rf-grid" id="rfGrid" aria-hidden="true">${"<i></i>".repeat(120)}</div>
        <p class="sp-leg rf-leg" aria-hidden="true"><span class="d"></span>checked by the defender <span class="a"></span>checked by the attacker</p>
        <p class="sx-out rf-out" id="rfOut" aria-live="polite"></p>
      </div>`;

    return `<div class="viz" data-step="1">
      <div class="frame f1">${F1}<p class="cap"><span class="cap-l">Area to scale below the waterline. Stanford AI Index 2026 (investment, ratings, robots); Epoch AI (compute, Q2 2026).</span><span class="cap-s">Area to scale. Stanford AI Index 2026; Epoch AI.</span></p></div>
      <div class="frame f2">${F2}<p class="cap"><span class="cap-l">Illustrative. Starts from Epoch AI’s count of the world’s AI compute (US 72.2%, China 9.6%, Q2 2026). The US took 78% of new compute in the first half of 2026, so for now the gap is widening.</span><span class="cap-s">Illustrative, from Epoch AI’s compute shares (Q2 2026).</span></p></div>
      <div class="frame f3">${F3}<p class="cap"><span class="cap-l">Illustrative: each side checks files at a speed set by its model. PHP2Shell went the defenders’ way: Wiz and Calif found it with AI, and the fix shipped on Oct 21.</span><span class="cap-s">Illustrative. PHP2Shell went the defenders’ way.</span></p></div>
    </div>`;
  },

  silicon() {
    // ---- frame 1: a software bug gets patched; a silicon flaw rides along until the fleet retires
    const F1 = `<div class="slcalc">
        <p class="nc-k si-k">Patch it, or outlive it</p>
        <label class="oc-l" for="slRange">Flaw found <b id="slN">1.5 years</b> into a six-year service life</label>
        <input class="oc-range si-range" type="range" id="slRange" min="0" max="6" step="0.25" value="1.5">
        <svg class="sl-chart" id="slChart" viewBox="0 0 460 176" role="img" aria-label="Two lanes over a six-year service life. A software bug is exposed from the day it's found until a patch about ten weeks later. A silicon flaw stays exposed, with a speed tax for the workaround, until the fleet is retired."></svg>
        <p class="sx-out" id="slOut"></p>
      </div>`;

    // ---- frame 2: flip one bit of one weight
    const F2 = `<div class="bfcalc">
        <p class="nc-k si-k">Flip one bit</p>
        <p class="bf-w">One weight in an image model: <b id="bfVal">0.0127</b></p>
        <div class="bf-bits" id="bfBits" role="group" aria-label="The weight's 16 bits: 1 sign bit, 5 exponent bits, 10 fraction bits">${Array.from({ length: 16 }, (_, i) => `<button type="button" class="bf-b ${i === 0 ? "s" : i < 6 ? "e" : "m"}${i === 1 ? " hint" : ""}" data-i="${i}" aria-label="${i === 0 ? "Sign bit" : i < 6 ? `Exponent bit ${i}` : `Fraction bit ${i - 5}`}"></button>`).join("")}</div>
        <p class="bf-grp" aria-hidden="true"><span class="s">sign</span><span class="e">exponent</span><span class="m">fraction</span></p>
        <div class="bf-acc"><span class="bf-acc-l">Model accuracy</span><span class="bf-bar"><i id="bfBar"></i></span><b id="bfAcc">80%</b></div>
        <p class="sx-out bf-out" id="bfOut" aria-live="polite"></p>
      </div>`;

    // ---- frame 3: where each attack has to stand, from anywhere online down to the memory bus
    const RINGS = [["Site fence", 30, 58, 268, 234, "6 4"], ["Building", 46, 80, 236, 200], ["Data hall", 62, 102, 204, 164], ["Cage", 80, 124, 168, 128, "2 3"], ["Rack", 98, 146, 132, 94], ["Server", 114, 166, 100, 62]];
    const PINS = [[1, 280, 46, "PHP2Shell", "from anywhere online", "Fix: a patch, shipped Oct 21", "var(--amber)"], [2, 264, 91, "AI-written PLC exploits", "the building’s control network", "Fix: isolate and watch it", "var(--beat)"], [3, 133, 205, "GPUHammer", "code on the same GPU", "Fix: ECC, a 3–10% tax", "var(--coral)"], [4, 160, 186, "TEE.fail", "hands on the memory bus", "Fix: keep hands off it", "var(--coral)"]];
    const F3 = `<svg viewBox="0 0 460 300" role="img" aria-label="A data center seen from above, ring inside ring: site fence, building, data hall, cage, rack, server, then the chip and its memory. PHP2Shell needed only an internet connection, and a patch fixed it. AI-written exploits for factory controllers need the building's control network. GPUHammer needs code running on the same GPU, and its fix, ECC, costs 3 to 10 percent of speed. TEE.fail needs hands on the memory bus, and the chipmakers say that's outside their threat model, so the defense is keeping people out.">
        <text x="14" y="22" class="t-strong" font-size="16">Where each attack has to stand</text>
        <text x="14" y="44" font-size="11.5">Anywhere online</text>
        ${RINGS.map(([n, x, y, w, h, dash], i) => `<g class="fp-ring" style="--d:${(i * .55).toFixed(2)}s"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${8 - i}" fill="var(--ink-2)" fill-opacity=".55" stroke="var(--rule)" stroke-width="1.4" ${dash ? `stroke-dasharray="${dash}"` : ""}/><rect class="fp-glow" x="${x}" y="${y}" width="${w}" height="${h}" rx="${8 - i}" fill="none" stroke="var(--amber)" stroke-width="2.4"/><text x="${x + 8}" y="${y + 15}" font-size="11">${n}</text></g>`).join("")}
        <rect x="122" y="192" width="22" height="22" rx="2" fill="#11263c" stroke="var(--violet)" stroke-width="1.2"/><path d="M126 192 v-3 M131 192 v-3 M136 192 v-3 M140 192 v-3 M126 214 v3 M131 214 v3 M136 214 v3 M140 214 v3" stroke="var(--violet)" stroke-opacity=".6"/>
        ${[0, 1, 2, 3].map(k => `<rect x="${178 + k * 7}" y="${190 + k % 2}" width="4.5" height="26" rx="1" fill="var(--ink-3)" stroke="var(--violet)" stroke-opacity=".6" stroke-width=".7"/>`).join("")}
        <path class="fp-bus" d="M145 203 H177" stroke="var(--coral)" stroke-width="2" stroke-dasharray="2 2"/>
        ${PINS.map(([n, x, y, , , , c], i) => `<g class="fp-pin" style="--d:${(.4 + i * .35).toFixed(2)}s"><circle cx="${x}" cy="${y}" r="8.5" fill="${c}" stroke="var(--ink)" stroke-width="1.5"/><text x="${x}" y="${y + 4}" text-anchor="middle" font-size="11" font-weight="900" style="fill:var(--ink)">${n}</text></g>`).join("")}
        ${PINS.map(([n, , , t, a, f, c], i) => { const y = 74 + i * 56; return `<g class="fp-key" style="--d:${(.4 + i * .35).toFixed(2)}s"><circle cx="318" cy="${y - 4}" r="8" fill="${c}"/><text x="318" y="${y}" text-anchor="middle" font-size="10.5" font-weight="900" style="fill:var(--ink)">${n}</text><text x="332" y="${y}" font-size="12.5" class="t-strong">${t}</text><text x="332" y="${y + 15}" font-size="11.5">${a}</text><text x="332" y="${y + 30}" font-size="11.5" style="fill:${c}">${f}</text></g>`; }).join("")}
      </svg>`;

    return `<div class="viz" data-step="1">
      <div class="frame f1">${F1}<p class="cap"><span class="cap-l">Illustrative: a six-year service life, about how long hyperscalers depreciate servers. PHP2Shell went from first report to patch in about ten weeks. GPUHammer hit Nvidia’s A6000 almost five years after it launched.</span><span class="cap-s">Illustrative: a six-year service life.</span></p></div>
      <div class="frame f2">${F2}<p class="cap"><span class="cap-l">A half-precision (FP16) weight. Flipping the exponent’s top bit multiplies it by 65,536. GPUHammer (2025) did this through the memory of an Nvidia A6000: ResNet-50 fell from 80% to 0.08% accuracy.</span><span class="cap-s">FP16 weight. GPUHammer (2025): 80% → 0.08% accuracy.</span></p></div>
      <div class="frame f3">${F3}<p class="cap">The closer an attack gets to the chip, the fewer people can reach it, and the less software can do about it. Intel and AMD say physical attacks are outside their threat model.</p></div>
    </div>`;
  },

  // the two money theses draw all three slides in visuals.js; these are the empty frames it fills
  paycheck() { return `<div class="viz" data-step="1"><div class="frame f1"></div><div class="frame f2"></div><div class="frame f3"></div></div>`; },
  contracts() { return `<div class="viz" data-step="1"><div class="frame f1"></div><div class="frame f2"></div><div class="frame f3"></div></div>`; },
  // optics, CUDA and circular financing draw all three slides in visuals.js too
  light() { return `<div class="viz" data-step="1"><div class="frame f1"></div><div class="frame f2"></div><div class="frame f3"></div></div>`; },
  cuda() { return `<div class="viz" data-step="1"><div class="frame f1"></div><div class="frame f2"></div><div class="frame f3"></div></div>`; },
  circular() { return `<div class="viz" data-step="1"><div class="frame f1"></div><div class="frame f2"></div><div class="frame f3"></div></div>`; },
  // physical AI: the body, the data and the playbook draw all three slides in visuals.js
  robots() { return `<div class="viz" data-step="1"><div class="frame f1"></div><div class="frame f2"></div><div class="frame f3"></div></div>`; },
  physical() { return `<div class="viz" data-step="1"><div class="frame f1"></div><div class="frame f2"></div><div class="frame f3"></div></div>`; },
  ledger() { return `<div class="viz" data-step="1"><div class="frame f1"></div><div class="frame f2"></div><div class="frame f3"></div></div>`; },
  asic() { return `<div class="viz" data-step="1"><div class="frame f1"></div><div class="frame f2"></div><div class="frame f3"></div></div>`; },
  tpu() { return `<div class="viz" data-step="1"><div class="frame f1"></div><div class="frame f2"></div><div class="frame f3"></div></div>`; },
  bias() { return `<div class="viz" data-step="1"><div class="frame f1"></div><div class="frame f2"></div><div class="frame f3"></div></div>`; },
  health() { return `<div class="viz" data-step="1"><div class="frame f1"></div><div class="frame f2"></div><div class="frame f3"></div></div>`; },
  aging() { return `<div class="viz" data-step="1"><div class="frame f1"></div><div class="frame f2"></div><div class="frame f3"></div></div>`; },
  terafab() { return `<div class="viz" data-step="1"><div class="frame f1"></div><div class="frame f2"></div><div class="frame f3"></div></div>`; },
  searchbox() { return `<div class="viz" data-step="1"><div class="frame f1"></div><div class="frame f2"></div><div class="frame f3"></div></div>`; },
  barbell() { return `<div class="viz" data-step="1"><div class="frame f1"></div><div class="frame f2"></div><div class="frame f3"></div></div>`; },
  fasttok() { return `<div class="viz" data-step="1"><div class="frame f1"></div><div class="frame f2"></div><div class="frame f3"></div></div>`; }
};

/* interactive bits inside a memo's visual */
const VIZ_INIT = {
  quantum(root) {
    const r = $("#quRange", root), svg = $("#quChart", root);
    if (!r || !svg) return;
    $(".qu-bar i", root).style.width = "31.2%";
    // Bitcoin blocks arrive at random, about every 10 minutes: P(no confirmation yet after t) = e^(-t/10)
    const P = t => Math.exp(-t / 10), X = t => 40 + t * 13.6, Y = p => 116 - p * 100;
    const curve = Array.from({ length: 61 }, (_, i) => `${X(i / 2).toFixed(1)},${Y(P(i / 2)).toFixed(1)}`).join(" ");
    const base = `<line class="ax" x1="40" y1="116" x2="448" y2="116"/>` +
      [0, 50, 100].map(v => `<text x="34" y="${Y(v / 100) + 4}" text-anchor="end" font-size="11">${v}%</text>`).join("") +
      [0, 10, 20, 30].map(t => `<text x="${X(t)}" y="132" text-anchor="middle" font-size="11">${t} min</text>`).join("") +
      `<polygon points="40,116 ${curve} ${X(30)},116" fill="rgba(244,151,122,.14)"/><polyline points="${curve}" fill="none" stroke="var(--coral)" stroke-width="2.4"/>` +
      `<line x1="${X(10)}" y1="14" x2="${X(10)}" y2="116" stroke="var(--violet)" stroke-dasharray="3 3" opacity=".6"/><text x="${X(10) + 4}" y="24" font-size="10.5" style="fill:var(--violet)">avg. block: 10 min</text>`;
    const upd = () => {
      const t = +r.value, p = P(t);
      $("#quT", root).textContent = `${t} minute${t > 1 ? "s" : ""}`;
      svg.innerHTML = base + `<line x1="${X(t)}" y1="${Y(p)}" x2="${X(t)}" y2="116" stroke="var(--paper)" stroke-opacity=".5"/><circle cx="${X(t)}" cy="${Y(p)}" r="6" fill="var(--coral)" stroke="var(--ink)" stroke-width="2"/>`;
      $("#quOut", root).innerHTML = `<b class="${p > .2 ? "dn" : "up"}">${Math.round(p * 100)}%</b><span>chance the thief breaks your key before your transaction confirms.</span>`;
    };
    r.addEventListener("input", upd);
    upd();
  },
  factory(root) {
    const r = $("#faRange", root);
    if (!r) return;
    let speed = 10;
    const cells = $$("#faGrid i", root), MAX = 5e8;
    const big = v => (v >= 1e9 ? `${(v / 1e9).toFixed(v >= 1e10 ? 0 : 1)} billion` : v >= 1e6 ? `${(v / 1e6).toFixed(v >= 1e7 ? 0 : 1).replace(/\.0$/, "")} million` : `${Math.round(v / 1e3).toLocaleString("en-US")},000`);
    const upd = () => {
      const n = Math.round(Math.pow(10, +r.value)), e = n * speed;
      $("#faN", root).textContent = n.toLocaleString("en-US");
      const lit = Math.min(100, Math.ceil(e / MAX * 100 - 1e-9));
      cells.forEach((c, i) => { c.classList.toggle("a", i < lit); c.classList.toggle("nobel", i === Math.round(5e7 / MAX * 100) - 1); });
      $("#faOut", root).innerHTML = `<b>${big(e)}</b><span>full-time experts’ worth of work${e >= 5e7 ? `, past Amodei’s “50 million”` : `, ${Math.round(e / 5e7 * 100) || "<1"}% of Amodei’s “50 million”`}.</span>`;
    };
    $$(".fa-s", root).forEach(b => b.addEventListener("click", () => {
      $$(".fa-s", root).forEach(x => x.classList.toggle("on", x === b));
      speed = +b.dataset.s; upd();
    }));
    r.addEventListener("input", upd);
    upd();
  },
  chipnames(root) {
    const name = $("#cnName", root);
    if (!name) return;
    // parts of the name; my whiteboard line (arch, year, job); an aside; Nvidia's multiplier;
    // memory per GPU (GB, type), bandwidth per GPU (TB/s), and how many GPUs share one NVLink domain
    const D = {
      "T4": { parts: [["T", "Turing (2018), after Alan Turing"], ["4", "the small, low-power tier"]], arch: "Turing (2018)",
        wb: "for <u>low-power</u> &amp; <u>low-traffic</u> inference", aside: "70 W on a small PCIe card, still common for light serving", mem: [16, "GDDR6"], bw: .32, one: 1, oneT: "alone" },
      "A100": { parts: [["A", "Ampere (2020), after André-Marie Ampère"], ["100", "the flagship tier"]], arch: "Ampere (2020)",
        wb: "the <u>flagship</u> chip behind early ChatGPT-era training", aside: "the H100’s predecessor", mem: [80, "HBM2e"], bw: 2.04, one: 8, oneT: "on a board" },
      "L40S": { parts: [["L", "Ada Lovelace (2022), after Ada Lovelace"], ["40", "the mid tier, for graphics and inference"], ["S", "a boosted version of the L40"]], arch: "Lovelace (2022)",
        wb: "<u>mid-tier</u> graphics &amp; inference, a boosted L40", aside: "no NVLink, so it can’t scale up like an H100", mem: [48, "GDDR6"], bw: .86, one: 1, oneT: "no NVLink" },
      "H100": { parts: [["H", "Hopper (2022), after Grace Hopper"], ["100", "the flagship tier"]], arch: "Hopper (2022)",
        wb: "the <u>flagship</u> for deep learning: training + inference", aside: "the 2023–24 workhorse: Meta trained Llama 3 on two 24,576-GPU H100 clusters", mem: [80, "HBM3"], bw: 3.35, one: 8, oneT: "on a board" },
      "H200": { parts: [["H", "still Hopper: the same chip"], ["200", "the refresh, with more and faster memory"]], arch: "Hopper (2023)",
        wb: "<u>faster memory</u>, same chip", aside: "80 → 141 GB and 3.35 → 4.8 TB/s, via HBM3e", mem: [141, "HBM3e"], bw: 4.8, one: 8, oneT: "on a board" },
      "B200": { parts: [["B", "Blackwell (2024), after David Blackwell"], ["200", "the flagship: two dies in one package"]], arch: "Blackwell (2024)",
        wb: "the <u>flagship</u>, with 2 dies in 1 package", x: ["2.5×", "H100’s FP8 compute"], aside: "208 billion transistors, vs 80 billion on an H100", mem: [192, "HBM3e"], bw: 8, one: 8, oneT: "on a board" },
      "GB200 NVL72": { parts: [["G", "a Grace CPU, one for every two GPUs"], ["B200", "Blackwell GPUs"], ["NVL72", "72 GPUs on one NVLink network: a rack that works as one"]], arch: "Grace Blackwell (2024)",
        wb: "72 Blackwell GPUs + 36 Grace CPUs in <u>one rack</u>", x: ["30×", "faster LLM inference than H100"], aside: "] rack-scale super LLM computer", mem: [186, "HBM3e"], bw: 8, one: 72, oneT: "one rack",
        chip: ["Grace Blackwell superchip", "Grace", "CPU", "Blackwell", "186 GB HBM3e", "NVLink-C2C", ""] },
      "B300": { parts: [["B", "still Blackwell"], ["300", "Blackwell Ultra, the mid-cycle upgrade"]], arch: "Blackwell Ultra (2025)",
        wb: "for <u>reasoning models</u> &amp; agentic pipelines", x: ["+50%", "memory and FP4 compute over B200"], aside: "Blackwell Ultra, the mid-cycle bump", mem: [288, "HBM3e"], bw: 8, one: 8, oneT: "on a board" },
      "Vera Rubin NVL72": { parts: [["Vera", "the Vera CPU, which replaces Grace"], ["Rubin", "Rubin GPUs (2026), after astronomer Vera Rubin"], ["NVL72", "72 Rubin GPUs and 36 Vera CPUs per rack"]], arch: "Vera Rubin (2026)",
        wb: "72 Rubin GPUs + 36 Vera CPUs as <u>one machine</u>", x: ["10×", "tokens per megawatt vs GB200"], aside: "] agentic-AI supercomputer, at a tenth the cost per token", mem: [288, "HBM4"], bw: 22, one: 72, oneT: "one rack",
        chip: ["Vera Rubin superchip", "Vera", "CPU · 88 cores", "Rubin", "288 GB HBM4", "NVLink-C2C", "1.8 TB/s"] },
      // Google's TPUs: no scientists, just generations, then plants, then a training/inference split
      "TPU v1": { tpu: 1, parts: [["TPU", "Tensor Processing Unit: Google’s own AI chip"], ["v1", "the first generation"]], arch: "Google (2015)",
        wb: "ran models <u>inside Google only</u>", aside: "no training yet; v2 added it", mem: [8, "DDR3"], bw: .034, one: 1, oneT: "one chip" },
      "TPU v2": { tpu: 1, parts: [["TPU", "Tensor Processing Unit"], ["v2", "the second generation"]], arch: "Google (2017)",
        wb: "added <u>training</u> and <u>bfloat16</u>, the number format now used across AI", aside: "the first TPU pods, 256 chips each", mem: [16, "HBM"], bw: .6, one: 256, oneT: "a pod" },
      "TPU v4": { tpu: 1, parts: [["TPU", "Tensor Processing Unit"], ["v4", "the fourth generation"]], arch: "Google (2021)",
        wb: "linked <u>4,096 chips</u> in one pod", aside: "16× the v2 pod", mem: [32, "HBM"], bw: 1.2, one: 4096, oneT: "a pod" },
      "TPU v5p": { tpu: 1, gap: [" ", "", ""], parts: [["TPU", "Tensor Processing Unit"], ["v5", "the fifth generation"], ["p", "the big-pod version; v5e is the cost-efficient one"]], arch: "Google (2023)",
        wb: "the <u>big-pod</u> fifth generation", aside: "95 GB per chip, 8,960 chips per pod", mem: [95, "HBM"], bw: 2.77, one: 8960, oneT: "a pod" },
      "TPU v6e Trillium": { tpu: 1, gap: ["", " ", ""], parts: [["v6", "the sixth generation"], ["e", "the cost-efficient version"], ["Trillium", "the first TPU with a name: a flower"]], arch: "Google (2024)",
        wb: "the first <u>named</u> TPU, built to be cheap", aside: "small pods: 256 chips", mem: [32, "HBM"], bw: 1.64, one: 256, oneT: "a pod" },
      "TPU7x Ironwood": { tpu: 1, parts: [["TPU7x", "the seventh generation"], ["Ironwood", "named for a tree"]], arch: "Google (2025)",
        wb: "<u>192 GB</u> per chip, <u>9,216 chips</u> per pod", aside: "unveiled April 2025; generally available April 2026", mem: [192, "HBM"], bw: 7.37, one: 9216, oneT: "a pod" },
      "TPU 8t": { tpu: 1, gap: [" ", "", ""], parts: [["TPU", "Tensor Processing Unit"], ["8", "the eighth generation, split in two"], ["t", "training"]], arch: "Google (2026)",
        wb: "built to <u>train</u> frontier models", aside: "announced April 2026, due later in 2026", mem: [216, "HBM3e"], bw: 6.53, one: 9600, oneT: "a superpod" },
      "TPU 8i": { tpu: 1, gap: [" ", "", ""], parts: [["TPU", "Tensor Processing Unit"], ["8", "the eighth generation, split in two"], ["i", "inference"]], arch: "Google (2026)",
        wb: "built to <u>serve</u> models and agents", aside: "288 GB of HBM plus 384 MB of on-chip SRAM", mem: [288, "HBM3e"], bw: 8.6, one: 1152, oneT: "a pod" }
    };
    const COLORS = ["var(--beat)", "var(--amber)", "var(--coral)"];
    // the superchip from my sticky note: one CPU wired to two GPUs
    const chip = ([t, cpu, cpuS, gpu, gpuS, link, linkS]) => `<svg viewBox="0 0 160 132"><text x="80" y="10" class="sk-t">${t}</text>
      <path class="sk-l" pathLength="40" d="M64 50 C62 62 42 70 40 84 M96 50 C98 62 118 70 120 84"/>
      <rect class="sk-c" x="48" y="20" width="64" height="30" rx="3"/><text x="80" y="33" class="sk-b">${cpu}</text><text x="80" y="44" class="sk-s">${cpuS}</text>
      ${[6, 90].map(x => `<rect class="sk-g" x="${x}" y="84" width="64" height="34" rx="3"/><text x="${x + 32}" y="99" class="sk-b">${gpu}</text><text x="${x + 32}" y="111" class="sk-s">${gpuS}</text>`).join("")}
      <text x="80" y="67" class="sk-s sk-k">${link}</text>${linkS ? `<text x="80" y="77" class="sk-s sk-k">${linkS}</text>` : ""}</svg>`;
    const wb = $("#cnWb", root), cells = $$("#cnDom b", root);
    let t0 = 0;
    const show = p => {
      const d = D[p];
      name.innerHTML = d.parts.map(([s], i) => `<span style="--c:${COLORS[i]}">${s}</span>` + (i < d.parts.length - 1 ? (d.gap ? d.gap[i] : p.includes(" ") ? " " : "") : "")).join("");
      $("#cnParts", root).innerHTML = d.parts.map(([s, x], i) => `<li style="--c:${COLORS[i]}"><b>${s}</b><span>${x}</span></li>`).join("");
      // rewrite the whiteboard note in marker, the way it reads on my board
      $("#cnWbT", root).innerHTML = `<b>${p}:</b> <span class="cn-arch">${d.arch}</span> ${d.wb}`;
      $(".cn-wb-k", root).textContent = d.tpu ? "The short version" : "From my whiteboard";
      const br = d.aside.startsWith("] "), wa = $("#cnWbA", root);
      wa.textContent = br ? d.aside.slice(2) : d.aside;
      wa.classList.toggle("br", br);
      $("#cnX b", root).textContent = d.x ? d.x[0] : "";
      $("#cnX span", root).textContent = d.x ? d.x[1] : "";
      $("#cnChip", root).innerHTML = d.chip ? chip(d.chip) : "";
      wb.classList.toggle("has-x", !!d.x);
      wb.classList.toggle("has-chip", !!d.chip);
      wb.classList.remove("write"); void wb.offsetWidth; wb.classList.add("write");
      // the three numbers that matter
      $("#cnMemB", root).style.width = (d.mem[0] / 288 * 100).toFixed(1) + "%";
      $("#cnMemV", root).innerHTML = `${d.mem[0]} GB <small>${d.mem[1]}</small>`;
      $("#cnBwB", root).style.width = (d.bw / 22 * 100).toFixed(1) + "%";
      $("#cnBwV", root).innerHTML = `${d.bw < .1 ? d.bw.toFixed(3) : d.bw < 1 ? d.bw.toFixed(2) : d.bw} TB/s`;
      $("#cnDomV", root).innerHTML = `${d.one.toLocaleString("en-US")} <small>${d.oneT}</small>`;
      $("#cnLogB", root).style.width = (Math.log10(Math.max(1, d.one)) / 4 * 100).toFixed(1) + "%";
      const now = ++t0;
      cells.forEach((c, i) => c.classList.toggle("on", i < d.one));
      cells.forEach((c, i) => { c.style.transitionDelay = now > 1 ? `${Math.min(i, d.one) * 6}ms` : "0ms"; });
    };
    const pickChip = b => {
      $$(".cn-picks .cn-p", root).forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", String(x === b)); });
      show(b.dataset.p);
    };
    $$(".cn-picks .cn-p", root).forEach(b => b.addEventListener("click", () => pickChip(b)));
    // switching family shows its chips and opens on its flagship: GB200 NVL72, or Ironwood
    const cn = $(".cn", root);
    $$(".cn-f", root).forEach(b => b.addEventListener("click", () => {
      cn.dataset.f = b.dataset.f;
      $$(".cn-f", root).forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", String(x === b)); });
      $$(".cn-u", root).forEach(u => (u.textContent = b.dataset.f === "tpu" ? "chip" : "GPU"));
      pickChip($(`.cn-p[data-p="${b.dataset.f === "tpu" ? "TPU7x Ironwood" : "GB200 NVL72"}"]`, root));
    }));
    show("GB200 NVL72");

    // frame 3: ignore the name on the box, read the Spec Facts label
    // a mini drawing of each design: compute dies (blue), HBM stacks (violet), or for an NVL72 the rack itself.
    // TPU stack counts are drawn only where Google has published them; the rest show HBM as a band.
    const pkg = (dies, hbm, opt = {}) => {
      const W = dies === 2 ? 64 : 44, x0 = 60 - W / 2, die = dies === 2 ? [0, 1].map(k => `<rect x="${x0 + k * 33}" y="34" width="31" height="52" rx="2" class="na-die"/>`).join("") : `<rect x="${x0}" y="34" width="${W}" height="52" rx="2" class="na-die${opt.tpu ? " tpu" : ""}"/>`;
      const side = n => Array.from({ length: n }, (_, k) => k);
      const stacks = hbm ? [-1, 1].map(sd => side(hbm / 2).map(k => { const h = 52 / (hbm / 2) - 3, x = sd < 0 ? x0 - 18 : x0 + W + 4, y = 34 + k * (h + 3); const off = opt.dark && sd > 0 && k === hbm / 2 - 1; return `<rect x="${x}" y="${y.toFixed(1)}" width="14" height="${h.toFixed(1)}" rx="1.5" class="na-hbm${off ? " off" : ""}${opt.tall ? " tall" : ""}"/>`; }).join("")).join("") : `<rect x="${x0 - 18}" y="34" width="14" height="52" rx="2" class="na-band"/><rect x="${x0 + W + 4}" y="34" width="14" height="52" rx="2" class="na-band"/>`;
      return `<svg viewBox="0 0 120 120"><rect x="8" y="16" width="104" height="88" rx="5" class="na-sub"/><rect x="${x0 - 22}" y="28" width="${W + 44}" height="64" rx="3" class="na-int"/>${stacks}${die}${opt.sram ? `<rect x="${x0 + 8}" y="70" width="${W - 16}" height="9" rx="1" class="na-sram"/>` : ""}</svg>`;
    };
    const rack = gpu => `<svg viewBox="0 0 120 120"><rect x="34" y="4" width="52" height="112" rx="3" class="na-rack"/>${Array.from({ length: 27 }, (_, k) => { const sw = k >= 10 && k < 19; return `<rect x="38" y="${7 + k * 4}" width="44" height="3" rx=".6" class="${sw ? "na-sw" : "na-ct " + gpu}"/>`; }).join("")}</svg>`;
    const LABEL = [
      ["H100", 80, 3.35, 8, pkg(1, 6, { dark: 1 }), "1 die · 6 HBM3 sites, 5 in use"],
      ["B200", 192, 8, 8, pkg(2, 8), "2 dies · 8 HBM3e stacks"],
      ["GB200 NVL72", 186, 8, 72, rack(""), "18 compute trays · 9 NVLink switch trays"],
      ["B300", 288, 8, 8, pkg(2, 8, { tall: 1 }), "2 dies · 8 taller HBM3e stacks"],
      ["Vera Rubin NVL72", 288, 22, 72, rack("rubin"), "72 Rubin GPUs, 36 Vera CPUs, one rack"],
      ["TPU v5p", 95, 2.77, 8960, pkg(1, 0, { tpu: 1 }), "one TPU, HBM alongside (schematic)"],
      ["Ironwood", 192, 7.37, 9216, pkg(2, 8), "2 compute dies · 8 HBM3e stacks"],
      ["TPU 8t", 216, 6.53, 9600, pkg(1, 0, { tpu: 1 }), "built to train (schematic)"],
      ["TPU 8i", 288, 8.6, 1152, pkg(1, 0, { tpu: 1, sram: 1 }), "384 MB of on-chip SRAM (schematic)"]
    ];
    const facts = i => {
      const [n, gb, bw, one, art, what] = LABEL[i];
      $("#nfName", root).textContent = n; $("#nfM", root).textContent = `${gb} GB`; $("#nfB", root).textContent = `${bw} TB/s`; $("#nfO", root).textContent = one.toLocaleString("en-US");
      $("#nfArt", root).innerHTML = art; $("#nfWhat", root).textContent = what;
      $$(".nf-pick .cn-p", root).forEach(b => { b.classList.toggle("on", +b.dataset.i === i); b.setAttribute("aria-pressed", String(+b.dataset.i === i)); });
    };
    $$(".nf-pick .cn-p", root).forEach(b => b.addEventListener("click", () => facts(+b.dataset.i)));
    facts(3);
  },
  race(root) {
    const viz = $(".viz", root);
    if (!$("#rbOut", root)) return;
    const shown = n => viz && viz.isConnected && viz.dataset.step === String(n) && !document.documentElement.classList.contains("paused");

    // frame 1: the iceberg toggles, cycling on their own until someone picks one
    const M = {
      inv: ["Private AI investment, 2025", 285.9, 12.4, v => `$${v}B`, " China’s figure likely misses state guidance funds.", "investment: US leads"],
      comp: ["Share of the world’s AI compute", 72.2, 9.6, v => `${v}%`, "", "compute: US leads"],
      bots: ["Industrial robots installed in a year", 34.2, 295, v => `${v}K`, " China leads where AI meets the factory floor.", "robots: China leads"]
    };
    const setBerg = (id, s, txt) => {
      $(`#rb-${id}`, root).style.transform = `scale(${s.toFixed(3)})`;
      const v = $(`#rb-${id}-v`, root);
      v.style.transform = `translateY(${(150 * s + 20).toFixed(1)}px)`;
      $("text", v).textContent = txt;
    };
    let m = "inv", picked = false;
    const show = k => {
      m = k;
      const [l, us, cn, f, note, sh] = M[k], big = Math.max(us, cn), lead = us >= cn;
      setBerg("us", Math.sqrt(us / big), `US ${f(us)}`);
      setBerg("cn", Math.sqrt(cn / big), `China ${f(cn)}`);
      const x = big / Math.min(us, cn);
      $("#rbOut", root).innerHTML = `<b class="${lead ? "up" : "dn"}">${x.toFixed(x < 10 ? 1 : 0)}×</b><span>${l}: ${lead ? "the US" : "China"} leads.${note}</span><span class="s-m">${sh}</span>`;
      $$(".rb-f", root).forEach(b => b.classList.toggle("on", b.dataset.m === k));
    };
    $$(".rb-f", root).forEach(b => b.addEventListener("click", () => { picked = true; show(b.dataset.m); }));
    show("inv");
    const order = ["inv", "comp", "bots"];
    const cyc = setInterval(() => {
      if (!viz.isConnected) return clearInterval(cyc);
      if (!picked && shown(1)) show(order[(order.indexOf(m) + 1) % 3]);
    }, 4200);

    // frame 2: years for China to catch up, given a head start and a growth edge
    const r = $("#rcRange", root);
    let R0 = 7.52;
    const X = t => 46 + t * (400 / 14), Y = v => 16 + (3 - Math.log2(v)) * 34;
    const draw = () => {
      const g = +r.value / 100;
      $("#rcN", root).textContent = `${r.value}%`;
      const pts = [];
      for (let t = 0; t <= 14.001; t += .25) { const v = R0 / Math.pow(1 + g, t); if (v < .5) break; pts.push(`${X(t).toFixed(1)},${Y(v).toFixed(1)}`); }
      const cross = g > 0 ? Math.log(R0) / Math.log(1 + g) : Infinity;
      const in30 = R0 / Math.pow(1 + g, 4);
      $("#rcChart", root).innerHTML =
        `<rect x="46" y="${Y(1)}" width="400" height="${(Y(.5) - Y(1)).toFixed(1)}" fill="var(--coral)" fill-opacity=".08"/>` +
        [8, 4, 2, 1, .5].map(v => `<line class="gridl" x1="46" y1="${Y(v)}" x2="446" y2="${Y(v)}"/><text x="38" y="${Y(v) + 4}" text-anchor="end" font-size="11">${v === .5 ? "½" : v}×</text>`).join("") +
        `<line x1="46" y1="${Y(1)}" x2="446" y2="${Y(1)}" stroke="var(--coral)" stroke-width="1.4" stroke-dasharray="4 3"/>` +
        `<text x="442" y="${Y(1) - 6}" text-anchor="end" font-size="11" style="fill:var(--coral)">parity</text><text x="442" y="${Y(.5) - 6}" text-anchor="end" font-size="11" style="fill:var(--coral)">China ahead</text>` +
        [2026, 2030, 2035, 2040].map(y => `<text x="${X(y - 2026).toFixed(1)}" y="168" text-anchor="middle" font-size="11">${y}</text>`).join("") +
        `<polyline points="${pts.join(" ")}" fill="none" stroke="var(--beat)" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/>` +
        `<circle cx="${X(0)}" cy="${Y(R0).toFixed(1)}" r="4.5" fill="var(--beat)"/><text x="${X(0) + 9}" y="${(Y(R0) - 7).toFixed(1)}" font-size="11.5" class="t-strong">US: ${R0 === 2 ? "2" : "7.5"}× China’s compute</text>` +
        (cross <= 14 ? `<circle cx="${X(cross).toFixed(1)}" cy="${Y(1)}" r="6" fill="var(--ink)" stroke="var(--coral)" stroke-width="2.4"/><text x="${Math.min(X(cross), 400).toFixed(1)}" y="${Y(1) + 20}" text-anchor="middle" font-size="12" font-weight="800" style="fill:var(--coral)">${Math.round(2026 + cross)}</text>` : "");
      $("#rcOut", root).innerHTML = g === 0
        ? `<b class="up">Never</b><span>At the same growth rate the ratio holds, and the gap in chips widens every year.</span><span class="s-m">the gap holds</span>`
        : `<b class="${cross > 8 ? "up" : "dn"}">${cross.toFixed(cross < 10 ? 1 : 0)} years</b><span class="s-m">to catch up, ~${Math.round(2026 + cross)}</span><span>to catch up, around ${Math.round(2026 + cross)}. ${in30 >= 1 ? `In 2030 the US still has ${in30.toFixed(1)}× China’s compute.` : "China is ahead before 2030."}</span>`;
    };
    $$(".rc-f", root).forEach(b => b.addEventListener("click", () => { $$(".rc-f", root).forEach(x => x.classList.toggle("on", x === b)); R0 = +b.dataset.r; draw(); }));
    r.addEventListener("input", draw);
    draw();

    // frame 3: two scanners race through the same 120 files for one hidden flaw
    const fr = $("#rfRange", root), cells = $$("#rfGrid i", root), N = cells.length;
    const shuffle = () => { const a = [...Array(N).keys()]; for (let i = N - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    let race = null, tally = { d: 0, a: 0 }, last = 0;
    const odds = s => Math.round(s / (1 + s) * 100);
    const reset = () => {
      cells.forEach(c => (c.className = ""));
      race = { od: shuffle(), oa: shuffle(), id: 0, ia: 0, cd: 0, ca: 0, flaw: Math.floor(Math.random() * N), done: 0, wait: 0 };
    };
    const label = () => {
      const s = +fr.value;
      $("#rfN", root).textContent = `${s}×`;
      return `With ${s === 1 ? "equal models" : s > 1 ? `a ${s}× stronger model` : `a weaker model (${s}×)`}, the defender finds it first about ${odds(s)}% of the time.`;
    };
    const out = msg => { $("#rfOut", root).innerHTML = `${msg}<span>${label()} Tally: defender ${tally.d}, attacker ${tally.a}.</span><span class="s-m">defender wins ~${odds(+fr.value)}%</span>`; };
    fr.addEventListener("input", () => { tally = { d: 0, a: 0 }; reset(); out(`<b>Scanning…</b>`); });
    reset(); out(`<b>Scanning…</b>`);
    const tick = now => {
      if (!viz.isConnected) return;
      requestAnimationFrame(tick);
      const dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
      if (!shown(3)) return;
      if (race.done) { race.wait += dt; if (race.wait > 2.4) { reset(); out(`<b>Scanning…</b>`); } return; }
      const base = 7, rate = { d: base * +fr.value, a: base };
      for (const side of ["d", "a"]) {
        race["c" + side] += dt * rate[side];
        while (race["c" + side] >= 1 && !race.done) {
          race["c" + side] -= 1;
          const k = race["o" + side][race["i" + side]++];
          if (k === undefined) break;
          cells[k].classList.add(side);
          if (k === race.flaw) {
            race.done = 1; tally[side]++;
            cells[k].classList.add("flaw", side === "d" ? "win-d" : "win-a");
            out(side === "d" ? `<b class="up">Defender first</b><span>Patched before anyone could use it.</span>` : `<b class="dn">Attacker first</b><span>Exploited before the fix.</span>`);
          }
        }
      }
    };
    requestAnimationFrame(tick);
  },
  silicon(root) {
    if (!$("#slRange", root)) return;
    // frame 1: patch it, or outlive it
    const r = $("#slRange", root);
    const X = t => 122 + t * 52;
    const draw = () => {
      const f = +r.value, p = Math.min(6, f + .2);
      $("#slN", root).textContent = `${f % 1 ? f.toFixed(f * 4 % 2 ? 2 : 1) : f} year${f === 1 ? "" : "s"}`;
      const lane = (y, l) => `<text x="12" y="${y + 13}" font-size="12.5" class="t-strong">${l}</text><rect x="${X(0)}" y="${y}" width="${X(6) - X(0)}" height="18" rx="3" fill="var(--ink-3)"/>`;
      $("#slChart", root).innerHTML = `<defs><pattern id="slHatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="var(--coral)" fill-opacity=".55"/><line x1="0" y1="0" x2="0" y2="6" stroke="var(--ink)" stroke-opacity=".55" stroke-width="2"/></pattern></defs>` +
        lane(26, "Software bug") + lane(92, "Silicon flaw") +
        (f < 6 ? `<rect x="${X(f)}" y="26" width="${(X(p) - X(f)).toFixed(1)}" height="18" fill="var(--coral)"/>` + (p < 6 ? `<rect x="${X(p)}" y="26" width="${(X(6) - X(p)).toFixed(1)}" height="18" fill="var(--amber)" fill-opacity=".45"/><text x="${(X(p) + 6).toFixed(1)}" y="39" font-size="11" font-weight="800" style="fill:var(--ink)">${X(6) - X(p) > 70 ? "patched" : ""}</text>` : "") +
          `<rect x="${X(f)}" y="92" width="${(X(6) - X(f)).toFixed(1)}" height="18" fill="url(#slHatch)"/>` + (X(6) - X(f) > 112 ? `<text x="${(X(f) + 6).toFixed(1)}" y="105" font-size="11" font-weight="800" style="fill:var(--paper)">exposed, paying the tax</text>` : "") : "") +
        `<line x1="${X(f)}" y1="14" x2="${X(f)}" y2="118" stroke="var(--coral)" stroke-width="1.6" stroke-dasharray="3 3"/><text x="${Math.min(Math.max(X(f), X(0) + 30), X(6) - 30)}" y="11" text-anchor="middle" font-size="11" font-weight="800" style="fill:var(--coral)">flaw found</text>` +
        `<text x="${X(6) + 2}" y="70" text-anchor="end" font-size="11" style="fill:var(--amber)">retire, replace ↻</text>` +
        [0, 1, 2, 3, 4, 5, 6].map(t => `<line x1="${X(t)}" y1="122" x2="${X(t)}" y2="126" stroke="var(--rule)"/><text x="${X(t)}" y="139" text-anchor="middle" font-size="11">${t ? `yr ${t}` : "deploy"}</text>`).join("") +
        `<path d="M${X(4.75)} 150 l-4 7 h8 z" fill="var(--violet)"/><text x="${X(4.75) - 8}" y="170" text-anchor="end" font-size="11" style="fill:var(--violet)">GPUHammer hit the A6000 ~4.75 years after it launched</text>`;
      $("#slOut", root).innerHTML = f >= 6
        ? `<b class="up">0 years</b><span>Found at retirement: the fleet outlived it.</span><span class="s-m">outlived</span>`
        : `<b class="dn">${(6 - f).toFixed(6 - f < 1 ? 2 : (6 - f) % 1 ? 2 : 0).replace(/\.?0+$/, "")} years</b><span>with the flaw in every chip. The software bug was patched in about ten weeks.</span><span class="s-m">with the flaw in every chip</span>`;
    };
    r.addEventListener("input", draw);
    draw();

    // frame 2: flip one bit of an FP16 weight
    const ORIG = [0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 1];
    let bits = [...ORIG];
    const btns = $$(".bf-b", root);
    const val = b => {
      const s = b[0] ? -1 : 1, e = parseInt(b.slice(1, 6).join(""), 2), m = parseInt(b.slice(6).join(""), 2);
      if (e === 31) return m ? NaN : s * Infinity;
      return e === 0 ? s * Math.pow(2, -14) * (m / 1024) : s * Math.pow(2, e - 15) * (1 + m / 1024);
    };
    const v0 = val(ORIG);
    const fmt = v => !isFinite(v) ? (isNaN(v) ? "NaN" : v > 0 ? "∞" : "−∞") : Math.abs(v) >= 100 ? Math.round(v).toLocaleString("en-US") : Math.abs(v) >= 1 ? v.toFixed(2) : v.toPrecision(3);
    const upd = () => {
      btns.forEach((b, i) => { b.textContent = bits[i]; b.classList.toggle("flip", bits[i] !== ORIG[i]); });
      const v = val(bits), k = Math.abs(v / v0), changed = bits.some((b, i) => b !== ORIG[i]);
      const onlyMsb = changed && bits.every((b, i) => (i === 1 ? b !== ORIG[i] : b === ORIG[i]));
      const broke = !isFinite(v) || k >= 256;
      $("#bfVal", root).textContent = fmt(v);
      $("#bfVal", root).classList.toggle("bad", broke);
      const acc = broke ? (onlyMsb ? .08 : 0) : 80;
      $("#bfBar", root).style.width = `${Math.max(acc / 80 * 100, .6)}%`;
      $("#bfBar", root).classList.toggle("bad", broke);
      $("#bfAcc", root).textContent = broke ? (onlyMsb ? "0.08%" : "~0%") : changed ? "~80%" : "80%";
      $("#bfOut", root).innerHTML = !changed ? `<b>Tap a bit.</b><span>Try the first exponent bit.</span><span class="s-m">try the first exponent bit</span>`
        : onlyMsb ? `<b class="dn">×65,536</b><span>One flipped bit turned 0.0127 into ${fmt(v)}. That’s the GPUHammer flip: ResNet-50 fell to 0.08% accuracy.</span><span class="s-m">0.0127 → ${fmt(v)}</span>`
        : broke ? `<b class="dn">×${k >= 1e6 || !isFinite(k) ? "∞" : Math.round(k).toLocaleString("en-US")}</b><span>The weight blows up, and with it the model.</span>`
        : `<b>×${k < 10 ? k.toFixed(k < 1 ? 3 : 2).replace(/\.?0+$/, "") : Math.round(k)}</b><span>A nudge the model can mostly absorb. The danger is the top of the exponent.</span>`;
    };
    // Show once that the bits are buttons: when this slide opens, the first exponent bit is tapped (a ring pulses
    // out), the weight blows up, and a few seconds later it flips back; then a soft ring keeps calling from that
    // bit until someone taps one.
    let touched = false, demoOn = false, timers = [];
    const press = b => { b.classList.remove("press"); void b.offsetWidth; b.classList.add("press"); };
    btns.forEach((b, i) => b.addEventListener("click", () => {
      if (!touched) { touched = true; timers.forEach(clearTimeout); btns[1].classList.remove("hint", "beckon"); if (demoOn) { demoOn = false; bits[1] ^= 1; } }
      press(b); bits[i] ^= 1; upd(); }));
    upd();
    const viz = $("#bfBits", root).closest(".viz"), fr = $("#bfBits", root).closest(".frame");
    if (viz && fr) {
      const on = () => fr.isConnected && fr.classList.contains("f" + viz.dataset.step);
      let was = false;
      const demo = () => {
        timers.forEach(clearTimeout); btns[1].classList.remove("beckon"); if (demoOn) { demoOn = false; bits[1] ^= 1; upd(); }
        if (document.documentElement.classList.contains("paused")) { btns[1].classList.remove("hint"); btns[1].classList.add("beckon"); return; }
        timers = [setTimeout(() => { if (touched || !on()) return; btns[1].classList.remove("hint"); press(btns[1]); demoOn = true; bits[1] ^= 1; upd(); }, 1300),
          setTimeout(() => { if (touched || !demoOn || !fr.isConnected) return; demoOn = false; bits[1] ^= 1; upd(); }, 5200),
          setTimeout(() => { if (!touched) btns[1].classList.add("beckon"); }, 5600)];
      };
      const chk = () => { const a = on(); if (a && !was && !touched) demo(); was = a; };
      new MutationObserver(chk).observe(viz, { attributes: true, attributeFilter: ["data-step"] }); chk();
    }
  },
  neocloud(root) {
    const r = $("#ncRange", root);
    if (!r) return;
    const RATES = [["AWS, on demand", 6.88, "var(--coral)", "AWS"], ["Nebius, Oct 2026", 4.50, "var(--violet)", "Nebius"], ["Neocloud average", 3.06, "var(--beat)", "Neoclouds"]];
    const fmt = v => v >= 1e6 ? `$${(v / 1e6).toFixed(v >= 1e7 ? 0 : 1)}M` : `$${Math.round(v / 1e3)}K`;
    const upd = () => {
      const n = +r.value, hours = n * 24 * 30;
      $("#ncN", root).textContent = n.toLocaleString("en-US");
      const bills = RATES.map(([l, rate, c, s]) => [l, rate * hours, c, s, rate]);
      const max = bills[0][1];
      $("#ncBills", root).innerHTML = bills.map(([l, v, c, s, rate]) => `<div class="nc-bill" style="--c:${c};--w:${(v / max * 100).toFixed(1)}%"><span class="l"><span class="lg">${l}</span><span class="sm">${s} <em>$${rate.toFixed(2)}/hr</em></span></span><span class="b"><i></i></span><b>${fmt(v)}</b></div>`).join("") +
        `<p class="nc-save">Nebius saves about <b>${fmt(bills[0][1] - bills[1][1])}</b> a month against AWS list price.</p>`;
    };
    r.addEventListener("input", upd);
    upd();
  },
  gpulife(root) {
    const r = $("#glRange", root), svg = $("#glChart", root);
    if (!r || !svg) return;
    const COST = 35000, START = 3.06, RUN = .40, HOURS = .7 * 8760, MAX = 100000;
    const run = g => { let cum = 0; return Array.from({ length: 6 }, (_, i) => { const net = Math.max(0, START * Math.pow(1 + g, i) - RUN) * HOURS; cum += net; return [net, cum]; }); };
    let lo = -.9, hi = 0;
    for (let k = 0; k < 40; k++) { const mid = (lo + hi) / 2; run(mid)[5][1] >= COST ? (hi = mid) : (lo = mid); }
    const be = Math.round(hi * 100), beTxt = `${be < 0 ? "−" : ""}${Math.abs(be)}%`;
    const k$ = v => `$${Math.round(v / 1000)}K`;
    const yv = v => (128 - Math.min(v, MAX) / MAX * 112).toFixed(1);
    const upd = () => {
      const g = +r.value / 100, rows = run(g), pay = rows.findIndex(([, c]) => c >= COST), total = rows[5][1];
      $("#glG", root).textContent = `${g > 0 ? "+" : g < 0 ? "−" : ""}${Math.abs(Math.round(g * 100))}%`;
      const bx = i => 46 + i * 68;
      svg.innerHTML = `<line class="ax" x1="30" y1="128" x2="446" y2="128"/>` +
        rows.map(([n], i) => `<rect x="${bx(i)}" y="${yv(n)}" width="34" height="${(128 - yv(n)).toFixed(1)}" rx="2" fill="var(--violet)" opacity=".75"/><text x="${bx(i) + 17}" y="144" text-anchor="middle" font-size="11">yr ${i + 1}</text>`).join("") +
        `<line x1="30" y1="${yv(COST)}" x2="446" y2="${yv(COST)}" stroke="var(--coral)" stroke-width="1.6" stroke-dasharray="5 4"/><text x="32" y="${yv(COST) - 5}" font-size="11" font-weight="700" style="fill:var(--coral)">cost $35K</text>` +
        `<polyline points="${rows.map(([, c], i) => `${bx(i) + 17},${yv(c)}`).join(" ")}" fill="none" stroke="var(--beat)" stroke-width="2.6" stroke-linejoin="round"/>` +
        rows.map(([, c], i) => `<circle cx="${bx(i) + 17}" cy="${yv(c)}" r="${i === pay ? 6 : 3.4}" fill="${i === pay ? "var(--amber)" : "var(--beat)"}"/>`).join("") +
        `<text x="${bx(5) + 17}" y="${Math.max(12, +yv(total) - 10)}" text-anchor="middle" font-size="12" font-weight="800" style="fill:var(--beat)">${k$(total)}${total > MAX ? " ↑" : ""}</text>`;
      $("#glOut", root).innerHTML = pay >= 0
        ? `<b class="up">Pays back in year ${pay + 1}</b><span>and returns ${(total / COST).toFixed(1)}× its cost by year 6. Break-even is about ${beTxt} a year.</span>`
        : `<b class="dn">Never pays back</b><span>It recovers ${Math.round(total / COST * 100)}% of its cost. Break-even is about ${beTxt} a year.</span>`;
    };
    r.addEventListener("input", upd);
    upd();
  },
  saas(root) {
    const r = $("#spRange", root);
    if (!r) return;
    const cells = $$("#spSeats i", root);
    const SEAT = 85, OUTCOME = .99, CONVOS = 100000, MAX = 81000;
    const fmt = v => `$${(v / 1000).toFixed(1)}K`;
    const upd = () => {
      const pct = +r.value, seats = Math.round(100 * (1 - pct / 100));
      const seatRev = seats * SEAT, both = seatRev + CONVOS * pct / 100 * OUTCOME;
      $("#spPct", root).textContent = `${pct}%`;
      cells.forEach((c, i) => c.classList.toggle("a", i >= seats));
      $("#spBills", root).innerHTML = [["Seats only", seatRev, "var(--violet)"], ["Seats + outcomes", both, "var(--amber)"]].map(([l, v, c]) => `<div class="nc-bill" style="--c:${c};--w:${Math.max(1, v / MAX * 100).toFixed(1)}%"><span class="l">${l}</span><span class="b"><i></i></span><b>${fmt(v)}</b></div>`).join("");
      $("#spRead", root).innerHTML = pct === 0 ? "Drag the slider to hand conversations to agents." : `Per-seat revenue falls ${pct}% to <b class="c">${fmt(seatRev)}</b>. Charging per outcome takes it to <b>${fmt(both)}</b>.`;
    };
    r.addEventListener("input", upd);
    upd();
  },
  weights(root) {
    const row = $("#ntRow", root), cands = $("#ntCands", root), k = $("#ntK", root), viz = $(".viz", root);
    if (!row) return;
    const PROMPT = ["The", "most", "valuable", "file", "in", "AI", "is"];
    const STEPS = [
      [["the", 41], ["its", 22], ["a", 14], ["not", 6]],
      [["model’s", 38], ["chip", 17], ["data", 15], ["training", 9]],
      [["weights", 64], ["code", 11], ["data", 9], ["name", 3]],
      [[".", 71], [",", 12], ["and", 8], ["file", 2]]
    ];
    let n = 0, playing = !(calm || motionPaused), busy = false;
    const draw = () => {
      const gen = STEPS.slice(0, n).map(s => s[0][0]);
      row.innerHTML = PROMPT.map(w => `<span class="tok">${w}</span>`).join("") + gen.map(w => `<span class="tok gen">${w}</span>`).join("") + (n < STEPS.length ? `<span class="tok next">?</span>` : "");
      const total = PROMPT.length + n;
      k.textContent = n < STEPS.length ? `Pass ${n + 1}: read all ${total} tokens, then pick token ${total + 1}` : `Done. ${STEPS.length} passes, each one rereading everything before it.`;
      cands.innerHTML = n < STEPS.length ? STEPS[n].map(([w, p]) => `<li><span class="w">${w}</span><span class="bar"><i style="--p:${p}"></i></span><span class="p">${p}%</span></li>`).join("") : "";
    };
    const step = () => {
      if (busy) return;
      if (n >= STEPS.length) { n = 0; draw(); return; }
      busy = true;
      const toks = $$(".tok:not(.next)", row);
      toks.forEach((el, i) => { el.classList.remove("read"); void el.offsetWidth; el.style.animationDelay = `${i * 60}ms`; el.classList.add("read"); });
      root.querySelector(".nt-net").classList.remove("hum"); void root.offsetWidth; root.querySelector(".nt-net").classList.add("hum");
      const wait = toks.length * 60 + 350;
      setTimeout(() => { cands.classList.add("show"); cands.firstElementChild && cands.firstElementChild.classList.add("win"); }, wait);
      setTimeout(() => { n++; cands.classList.remove("show"); draw(); busy = false; }, wait + 1100);
    };
    const setPlay = v => { playing = v; $("#ntPlay", root).textContent = v ? "❚❚" : "▶"; $("#ntPlay", root).setAttribute("aria-label", v ? "Pause" : "Play"); };
    $("#ntStep", root).addEventListener("click", () => { setPlay(false); step(); });
    $("#ntPlay", root).addEventListener("click", () => setPlay(!playing));
    $("#ntReset", root).addEventListener("click", () => { n = 0; busy = false; draw(); });
    setPlay(playing); draw();
    const timer = setInterval(() => {
      if (!root.contains(row) || memo.hidden) return clearInterval(timer);
      if (playing && !motionPaused && viz.dataset.step === "1") step();
    }, 2600);
  },
  tokens(root) {
    // frame 3: the token seller's marquee keeps counting
    const n = $("#bbN", root);
    if (!n) return;
    let v = 1204551000;
    const iv = setInterval(() => {
      if (!n.isConnected) return clearInterval(iv);
      if (motionPaused || calm) return;
      v += 7300000 + Math.floor(Math.random() * 900000);
      n.textContent = "TOKENS SOLD " + (v / 1e9).toFixed(2) + "B";
    }, 140);
  },
  openclaw(root) {
    const b = $(".bd2", root);
    if (!b) return;
    $$(".bd2-t", root).forEach(t => t.addEventListener("click", () => {
      b.dataset.m = t.dataset.m;
      $$(".bd2-t", root).forEach(x => { x.classList.toggle("on", x === t); x.setAttribute("aria-pressed", String(x === t)); });
    }));
  },
  backend(root) {
    const stage = $(".bk-stage", root), cap = $("#bkCap", root), viz = $(".viz", root);
    if (!stage) return;
    const CAPS = [
      "Probe. Needles touch every die on the finished wafer, and bad ones are flagged before anyone pays to package them.",
      "Dice. A diamond saw or a laser cuts the wafer along the streets between dies.",
      "Sort. Good dies go on to assembly. In an AI package, one bad die scraps the GPU and every HBM stack beside it.",
      "Bond. The GPU is flipped face down onto an interposer beside its HBM, then onto a substrate. That’s TSMC’s CoWoS, and it’s the choke point.",
      "Seal. Underfill, a lid and a heat spreader protect the dies and pull heat out.",
      "Test. The finished package runs at full speed in a socket. Only then is it a chip."
    ];
    const scenes = $$(".bk-s", stage), btns = $$(".bk-steps [data-s]", root), play = $(".bk-play", root);
    let cur = 0, playing = !(calm || motionPaused);
    const show = i => {
      cur = i;
      scenes.forEach(s => s.classList.remove("on"));
      void stage.getBoundingClientRect();
      scenes[i].classList.add("on");
      btns.forEach((b, k) => b.setAttribute("aria-pressed", String(k === i)));
      cap.textContent = CAPS[i];
    };
    const setPlay = v => { playing = v; play.textContent = v ? "❚❚" : "▶"; play.setAttribute("aria-label", v ? "Pause the line" : "Play the line"); };
    btns.forEach(b => b.addEventListener("click", () => { setPlay(false); show(+b.dataset.s); }));
    play.addEventListener("click", () => setPlay(!playing));
    setPlay(playing);
    const timer = setInterval(() => {
      if (!root.contains(stage) || memo.hidden) return clearInterval(timer);
      if (playing && !motionPaused && viz.dataset.step === "1") show((cur + 1) % scenes.length);
    }, 3600);

    // frame 2: the exploded package. Layers take turns until someone clicks one
    const rd = $("#epRead", root);
    const T = {
      1: ["GPU dies + HBM", "The GPU silicon roughly doubled, from Hopper’s 814 mm² die to about 1,700 mm² across Blackwell’s two. One bad die scraps the whole package, so testing before assembly decides the yield."],
      2: ["Silicon interposer: CoWoS", "Nvidia reportedly reserved 800,000–850,000 wafers of TSMC’s 2026 CoWoS, more than half, and demand ran ~20% ahead in mid-2026. TSMC is handing more chip-on-wafer work to houses like ASE."],
      3: ["Substrate and its glass cloth", "Nittobo makes about 90% of the specialist low-expansion glass cloth inside the substrate. New supply lands in mid-2027."]
    };
    let layer = 1, held = false;
    const setLayer = l => { layer = l; rd.innerHTML = `<b>${T[l][0]}</b><span>${T[l][1]}</span>`; $$(".ep-l,.ep-tag", root).forEach(g => g.classList.toggle("on", +g.dataset.l === l)); };
    $$(".ep-l,.ep-tag", root).forEach(g => g.addEventListener("click", () => { held = true; setLayer(+g.dataset.l); }));
    setLayer(1);
    const epTimer = setInterval(() => {
      if (!root.contains(rd) || memo.hidden) return clearInterval(epTimer);
      if (!held && !motionPaused && viz.dataset.step === "2") setLayer(layer % 3 + 1);
    }, 3200);
  },
  bloom(root) {
    const r = $("#blRange", root);
    if (!r) return;
    const cells = $$("#blGrid i", root);
    const upd = () => {
      const mw = +r.value, servers = Math.ceil(mw * 1000 / 325), days = mw / 2000 * 365;
      const time = days < 45 ? `about ${Math.max(1, Math.round(days))} days` : `about ${Math.round(days / 30.4)} months`;
      $("#blMW", root).textContent = mw >= 1000 ? "1 GW" : `${mw} MW`;
      $("#blRead", root).innerHTML = `<b>${servers.toLocaleString("en-US")}</b> Energy Servers, or ${time} of Bloom’s planned factory output.`;
      cells.forEach((c, i) => c.classList.toggle("on", i < mw / 10));
    };
    r.addEventListener("input", upd);
    upd();
  },
  ooms(root) {
    const r = $("#oomRange", root);
    if (!r) return;
    const LV = [["chip", 3], ["server", Math.log10(14300)], ["rack", Math.log10(1.2e5)], ["cluster", Math.log10(1.2e8)], ["campus", Math.log10(1.2e9)]];
    const items = $$(".oc-levels li", root);
    const fmtX = s => (Number.isInteger(s) ? "×" : "×≈") + Math.round(Number(Math.pow(10, s).toPrecision(1))).toLocaleString("en-US");
    const fmtW = lg => {
      const w = Math.pow(10, lg);
      const [d, u] = w >= 1e9 ? [1e9, "GW"] : w >= 1e6 ? [1e6, "MW"] : [1e3, "kW"];
      return `${Number((w / d).toPrecision(1))} ${u}`;
    };
    const upd = () => {
      const s = +r.value, lg = 3 + s;
      let best = 0;
      LV.forEach((l, i) => { if (Math.abs(l[1] - lg) < Math.abs(LV[best][1] - lg)) best = i; });
      const near = Math.abs(LV[best][1] - lg) <= .3;
      const above = LV.findIndex(l => l[1] > lg);
      const where = near ? `roughly a ${LV[best][0]}` : `between a ${LV[above - 1][0]} and a ${LV[above][0]}`;
      $("#oomX", root).textContent = fmtX(s);
      $("#oomRead", root).textContent = `${s === 1 ? "1 OOM" : s + " OOMs"}. About ${fmtW(lg)}, ${where}.`;
      items.forEach((li, i) => li.classList.toggle("on", near && i === best));
    };
    r.addEventListener("input", upd);
    upd();
  }
};

/* ---------------------------------------------------------------- render: home */
function renderHome() {
  $$("[data-name]").forEach(el => (el.textContent = CONFIG.name));
  // the footer says when the theses were last updated, from the page's own date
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
  // a probe light visits each featured chip in turn, until someone is reading them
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

  // size "Theses on the wafer" to the full width, then light a few dies on the strip behind it in each bin color
  const spanH = $("#theses-h"), spanT = $(".span-t", spanH), indexSub = $("#index-sub");
  const spanDies = document.createElement("span");
  spanDies.className = "span-dies"; spanDies.setAttribute("aria-hidden", "true");
  spanH.appendChild(spanDies);
  const LIT_DIES = [[.13, 1, "beat"], [.27, 3, "amber"], [.41, 0, "coral"], [.55, 2, "amber"], [.68, 4, "violet"], [.8, 1, "amber"], [.9, 3, "beat"]];

  // Echoes hanging around on the letters: Hard hat sits on the T like a steel beam, a probe Echo sleeps on its back
  // on the floor in front of "on the", and Dealmaker lifts off the end of the "r" on its jetpack
  const cast = {};
  const castEl = (name, html) => {
    const el = document.createElement("span");
    el.className = "sc sc-" + name; el.setAttribute("aria-hidden", "true"); el.innerHTML = html;
    spanH.appendChild(el); return (cast[name] = el);
  };
  castEl("sit", echo({ pose: "sit", acc: "hardhat", bare: true }));
  // the sleeper: lying back on a pillow on the floor line, asleep
  const sleeper = echo({ pose: "sleep", bare: true }).replace('<svg class="echo ', '<svg x="-66" y="-69" width="132" height="138" overflow="visible" class="sc-echo ');
  castEl("nap", `<svg class="sc-bed" viewBox="-80 -70 150 120" aria-hidden="true">
    <g transform="rotate(-14 -52 24)"><path d="M-75 6 Q-52 13 -29 6 Q-23 24 -29 42 Q-52 35 -75 42 Q-81 24 -75 6 Z" fill="#cfc6f5" stroke="#9b83ff" stroke-width="1.4" stroke-linejoin="round"/><path d="M-70 12 Q-52 17 -34 12" stroke="#fff" stroke-opacity=".75" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M-52 16 V34" stroke="#9b83ff" stroke-opacity=".5" stroke-width="1" stroke-dasharray="2 2.4"/></g>
    <g transform="translate(6 -4) rotate(-72)">${sleeper}</g>
  </svg><i class="sc-z">z</i><i class="sc-z">z</i><i class="sc-z">z</i>`);
  castEl("burn", "");
  // longer exhaust than the stock jetpack, so the flames reach the letter it is lifting off
  const JET_FLAMES = [0.5, 99.5].map((x, i) => `<path class="echo-flame" style="animation-delay:${i * .12}s" d="M${x - 7} 72 Q${x} 168 ${x + 7} 72 Z" fill="#ffb23f" opacity=".9"/><path class="echo-flame" style="animation-delay:${i * .12}s" d="M${x - 3.4} 72 Q${x} 142 ${x + 3.4} 72 Z" fill="#fff4d6"/>`).join("");
  // the flames go inside Echo's own body group so they swing with it
  castEl("jet", echo({ pose: "float", acc: "jet", bare: true }).replace('<g class="echo-all">', `<g class="echo-all"><g class="sc-flames">${JET_FLAMES}</g>`));

  // read a glyph's ink edges at any height above the baseline by drawing it once on a canvas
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

    // 1. Hard hat sits on the crossbar of the T like a steel beam, legs over the edge
    {
      const W = Math.max(32 * zm, fs * .44), u = W / 132, tTop = topOf(0), bar = edge(0, baseline - tTop - fs * .02);
      if (bar) place(cast.sit, (bar[0] + bar[1]) / 2 + W * .06 - 66 * u, tTop + 1 - 117 * u, W, W / box);
    }
    // 2. the probe Echo lies back on a pillow on the floor line in front of "on the", head under the gap so its z's rise between the words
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
    // 3. Dealmaker lifts off the arm of the last "r" on its jetpack, off the end of the line
    {
      const W = Math.max(30 * zm, fs * .4), u = W / 132, rTop = topOf(18), arm = edge(18, xh - fs * .03);
      const room = document.documentElement.clientWidth - hr.right;
      const rL = edge(18, xh * .5);
      // one jet over the r's stem, the other over its arm; the jetpack's right edge is 56 units right of center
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
    // line the subtitle columns up under "on" and "wafer"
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

  // contact
  // a datasheet pinout: each way to reach me is an I/O pin on the package
  const pins = [
    CONFIG.linkedin && { tag: "in", name: "LinkedIn", handle: "in/andrewrngai", role: "Work and intros.", href: CONFIG.linkedin, ext: 1 },
    CONFIG.instagram && { tag: "ig", name: "Instagram", handle: "@andrew.ngai_", role: "The side channel. Life outside the theses.", href: CONFIG.instagram, ext: 1 },
    CONFIG.echotempoSite && { tag: "et", name: "EchoTempo", handle: "echotempo.github.io", role: "What I’m building.", href: CONFIG.echotempoSite, ext: 1 },
    CONFIG.email && { tag: "@", name: "Email", handle: CONFIG.email, role: "Tell me where I’m wrong.", href: `mailto:${CONFIG.email}` }
  ].filter(Boolean);
  // the arrow: a tiny chip with an arrow on its lid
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
  // light the matching bond pad on the package while a pin is hovered or focused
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

/* ---------------------------------------------------------------- wafer map */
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
    // a thesis die may sit in the edge ring as long as it stays on the wafer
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
  // Each layer's dies form an island: a shaded field in the layer's colour with corner marks, named by a glowing
  // sign that loops its own small motion.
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

  // The signs sit just above their island. Rebuilt when the map changes size, so the names never drop under ~9.5px on screen.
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
        // the scan line passes behind the letters, so it reads as a sweep rather than a strike-through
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
  // what the readout says while no die is under the pointer; search and the wiring switch can change it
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

  // callout pinned to the die
  let echoFor = null;
  function showTag(id) {
    const { t, isProbe, css, bin, spec } = info(id), d = dieEl(id);
    if (!d) return;
    const wr = wm.getBoundingClientRect(), dr = d.getBoundingClientRect(), cx = dr.left + dr.width / 2 - wr.left;
    // mini Echo in this thesis's outfit, standing on its die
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

  // signal line from the die to its article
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

  // slide the list so the article sits level with its die, without unsticking the wafer
  function align(id) {
    const it = itemEl(id), d = dieEl(id);
    if (!it || !d || !desktop()) return;
    const tr = it.querySelector(".t-title").getBoundingClientRect(), dr = d.getBoundingClientRect();
    const delta = tr.top + Math.min(tr.height / 2, 20 * zoom()) - (dr.top + dr.height / 2);
    const stick = parseFloat(getComputedStyle(col).top) || 0, gr = grid.getBoundingClientRect();
    const minY = scrollY + gr.top - stick, maxY = scrollY + gr.bottom - stick - col.offsetHeight;
    // only once the wafer column is stuck: before that, scrolling would carry the die out from under the pointer
    if (scrollY < minY - 1 || scrollY > maxY + 1) return;
    glide(Math.max(minY, Math.min(maxY, scrollY + delta)));
  }

  // our own eased scroll, so it starts instantly and stops the moment the reader scrolls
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
      const k = Math.max(0, Math.min(1, (now - t0) / dur)), e = 1 - Math.pow(1 - k, 3);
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
  // Phones get no hover preview: a tap that lights a die first can leave the last thesis lit, and Safari may treat
  // the tap as a hover instead of a click. Each row opens exactly the thesis it names, even if the address still has it.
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

/* ---------------------------------------------------------------- memo reader */
const memo = $("#memo");
// the browser tab names the open thesis, so a reader with many tabs can find it again
const BASE_TITLE = document.title;
const tabTitle = s => { const d = document.createElement("textarea"); d.innerHTML = plain(s); return `${d.value.trim()} · Andrew Ngai`; }; // the thesis first, so a crowded tab bar still shows which one
let memoId = null, lastFocus = null, memoKeys = null, markMore = () => {}, refitWired = () => {}, refitSlides = () => {}, dropLift = () => {};

// Line-break helpers for slide 1. A title, pull quote or claim breaks between phrases, never inside one.
// "|" marks where a line may break: with a space when the pipe has one beside it, with none right after a dash.
// Each sentence stays together where it fits, and each phrase stays on one line unless it's wider than the column.
const plain = s => s.replace(/<[^>]+>/g, "").replace(/\s*\|\s*/g, " ");
const phrases = (txt, tail = "") => {
  const bits = txt.replace(/—(?!\|)/g, "⁠—⁠").split("|");
  return bits.map((b, i) => {
    const joint = i === 0 ? "" : /\s$/.test(bits[i - 1]) || /^\s/.test(b) ? " " : "<wbr>";
    return `${joint}<span class="ph">${b.trim()}${i === bits.length - 1 ? tail : ""}</span>`;
  }).join("");
};
const sentences = (txt, tail = "") => {
  // a sentence ends at . ! ? or … followed by a space, or by a "|" phrase mark, and then a capital
  const ss = txt.split(/(?<=[.!?…])(?:\s*\|\s*|\s+)(?=[A-Z“"])/);
  return ss.map((x, i) => `<span class="sen">${phrases(x, i === ss.length - 1 ? tail : "")}</span>`).join(" ");
};
const tidySignal = html => html
  .replace(/<blockquote class="pull">([\s\S]*?)<\/blockquote>/g, (m, q) => {
    const n = plain(q).length;
    return `<blockquote class="pull ${n > 80 ? "q-l" : n > 48 ? "q-m" : "q-s"}"><span class="qo" aria-hidden="true">“</span>${phrases(q, '<span class="qc" aria-hidden="true">”</span>')}</blockquote>`;
  })
  .replace(/<p class="claim">([\s\S]*?)<\/p>/g, (m, c) => `<p class="claim">${sentences(c)}</p>`);

// Pick the line breaks for slide 1 at the current width. The CSS above already keeps phrases whole; this goes further
// and tries every way of grouping the phrases into lines, then keeps the most even set: no line jutting past the rest,
// a sentence end at a line end where it can be, and an extra line when that evens things out. Browsers balance text
// differently (Safari vs Chrome), so explicit breaks keep laptops and phones consistent. Re-run on resize.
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
    // joint before phrase i: a space, or nothing (a break right after a dash); flag sentence starts
    const gap = ph.map((p, i) => (i && p.previousSibling && p.previousSibling.nodeName === "WBR" ? 0 : sp));
    const senStart = ph.map((p, i) => i > 0 && p.parentNode.classList.contains("sen") && p === p.parentNode.querySelector(".ph"));
    // index of the last phrase in each phrase's sentence: a sentence may join the end of a line only if it finishes there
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
      // each line costs a little, and so does leaving the column mostly empty (a tall, narrow stack on a laptop)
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

// theses revised after they went up carry an update log: one pill in the top bar naming what prompted it (e.g. post-Q3), opening a note on what changed and what it was first written with
const lastUpd = t => (t.updates && t.updates.length ? t.updates[t.updates.length - 1] : null);

// Share: each thesis has its own small page at /t/<id>/ carrying a preview card, so a pasted link shows that thesis
// rather than the home page. On a phone it opens the share sheet; elsewhere it copies the link.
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
// the copy confirmation: a small note under the button naming the die the link opens on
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

// "Wired to": the theses this one leans on or feeds, as quiet links at the end of the bet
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
      <button class="btn memo-motion" type="button" data-motion="icon" aria-pressed="${motionPaused}" aria-label="${motionPaused ? "Play" : "Pause"} motion" title="Pause or play the charts’ motion">${motionPaused ? "▶" : "❚❚"}</button>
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
          <div class="wrong"><b>I’m wrong if</b>${t.wrong}${t.trip ? `<p class="wrong-trip ${t.trip.k}"><b>${t.trip.k === "met" ? "Met" : "Watching"}</b> ${t.trip.why}</p>` : ""}</div>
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

// Pausing a fresh SVG before its first frame leaves SMIL unsampled, so movers sit at the origin. Seek to force a frame.
function freezeSvg(s) {
  if (!s.pauseAnimations) return;
  s.pauseAnimations();
  // a chart can name the moment that tells its story best (data-freeze-at, in seconds)
  const at = parseFloat(s.dataset.freezeAt);
  try { s.setCurrentTime(isNaN(at) ? s.getCurrentTime() : at); } catch (e) {}
}

// A mover whose motion path never got applied sits at the SVG origin. Hide it rather than leave it in the corner.
function hideStuckMovers(root) {
  setTimeout(() => $$("animateMotion", root).forEach(a => {
    const el = a.parentNode, m = el.getCTM && el.getCTM(), pm = el.parentNode.getCTM && el.parentNode.getCTM();
    if (m && pm && Math.abs(m.e - pm.e) < .01 && Math.abs(m.f - pm.f) < .01) el.style.visibility = "hidden";
  }), 700);
}

// On a short screen, a frame built from HTML rather than SVG can be taller than its slot and spill onto its caption.
// Shrink it to fit, the way an SVG chart already does: lay it out a little wider, then scale it down to the slot.
// Safari can lay out a full-width chart SVG shorter than it draws, so the slider or tabs under it ride up over the drawing.
// Giving each chart SVG its shape from the viewBox makes every browser reserve the same height.
function shapeSvgs(root) {
  $$(".viz .frame svg[viewBox]", root).forEach(s => {
    if (s.parentElement.classList.contains("frame") || s.closest("[data-flex]") || s.style.aspectRatio) return;
    const vb = s.viewBox.baseVal;
    if (vb && vb.width && vb.height) s.style.aspectRatio = `${vb.width} / ${vb.height}`;
  });
}
// On a phone the chart sits above the slide. Give it the height its busiest frame needs, up to a bit over half the screen,
// so a chart with a slider and tabs isn't squeezed into the same box as a simple one.
function sizePane(root) {
  const mb = $(".memo-body", root), pane = $(".viz-pane", root);
  if (!mb || !pane) return;
  // a phone held sideways (any width) is laid out side by side (see style.css), so the chart takes the full height there too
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
    // a bare SVG or a self-fitting chart scales down cleanly, so it only asks for a modest share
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
    // a body marked data-flex shrinks its own chart to fit, so leave it alone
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
    // a phone held sideways has a short chart pane, so a busy chart may shrink further rather than spill onto its caption
    const floor = innerWidth < 600 ? .42 : innerHeight < 520 ? .3 : .5;
    for (let k = 0; k < 4; k++) {
      s = Math.max(floor, Math.min(1, slot / need));
      body.style.width = (100 / s).toFixed(3) + "%";
      need = natural();
    }
    s = Math.max(floor, Math.min(1, slot / need));
    // Widening only helps text that rewraps. A drawing with a fixed shape just grows taller as it widens, so on a short pane
    // (a phone held sideways) the widened version can still spill. Then scale the chart as laid out instead, centered: same
    // drawing, smaller, never over its caption. Use whichever way leaves it bigger.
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
// The 3D package (memory thesis) on a phone: scale it so the whole thing, stacks fully risen, fits above its key and caption.
// At scale 1 the tilted package spans 312px across, 192px above its center (risen stacks) and 81px below.
function fitPkg(root) {
  const pkg = $(".pkg", root), rot = $(".pkg-rot", root);
  if (!pkg || !rot) return;
  pkg.style.removeProperty("padding-top"); rot.style.removeProperty("--ps");
  if (innerWidth > 860) return;
  const ps = Math.max(.3, Math.min(.62, pkg.clientWidth / 312 * .92, pkg.clientHeight / 273 * .88));
  rot.style.setProperty("--ps", ps.toFixed(3));
  pkg.style.paddingTop = (111 * ps).toFixed(1) + "px";
}
// Size pill outlines to their label, so a wider font render never spills past the edge.
// If a fallback font runs wide, squeeze the label rather than let the pill grow into its neighbours.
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
// a phone's toolbars coming and going fire resize too; only a real change of width (a turn) drops the lift
addEventListener("resize", () => { if (memo.hidden) return; if (innerWidth !== liftW) { liftW = innerWidth; dropLift(); } cancelAnimationFrame(fitRaf); fitRaf = requestAnimationFrame(() => { fitViz(memo); refitSlides(); refitWired(); }); });

/* visit counts: the home page is one page, so each thesis, the TL;DR board and each film is counted as an event.
   No cookies and nothing that identifies a reader. The counter loads late, so a deep link waits for it. */
function track(name, title, tries = 0) {
  const gc = window.goatcounter;
  if (gc && gc.count) { try { gc.count({ path: name, title, event: true }); } catch (e) {} return; }
  if (tries < 20) setTimeout(() => track(name, title, tries + 1), 500);
}
let lastTracked = "";
const trackOnce = (name, title) => { if (name === lastTracked) return; lastTracked = name; track(name, title); };

// The thesis, board and theater are modal: whichever is on top keeps Tab and screen readers, and everything else goes inert
function syncInert() {
  const top = [theater, memo, board].find(el => el && !el.hidden);
  [...document.body.children].forEach(el => {
    if (el.tagName === "SCRIPT") return;
    const off = !!top && el !== top;
    if (off) el.setAttribute("inert", ""); else el.removeAttribute("inert");
  });
}

// Chart parts that answer a click or tap (they show a pointer cursor) also answer the keyboard:
// each outermost one becomes a focusable button, and Enter or Space plays the same click.
function keyableViz(root) {
  const marked = [];
  $$(".viz svg [class], .viz svg g", root).forEach(el => {
    if (el.closest("a,button,[tabindex]") || marked.some(m => m.contains(el))) return;
    if (getComputedStyle(el).cursor !== "pointer") return;
    marked.push(el);
    el.setAttribute("tabindex", "0");
    el.setAttribute("role", "button");
    if (!el.getAttribute("aria-label")) {
      // name it from its own text, else the group it sits in or a <title>, else its place in the row
      const clean = t => (t || "").replace(/\s+/g, " ").trim();
      const grp = el.closest("g[data-i],g[data-k],g[data-f],g[data-id]");
      const ttl = el.querySelector("title") || (el.parentNode && el.parentNode.querySelector(":scope > title"));
      const n = [...el.parentNode.children].filter(c => c.getAttribute("class") === el.getAttribute("class")).indexOf(el);
      const txt = clean(el.textContent) || clean(grp && grp !== el && grp.textContent) || clean(ttl && ttl.textContent) || `Chart item ${n + 1}`;
      el.setAttribute("aria-label", txt.slice(0, 80));
    }
    el.addEventListener("keydown", e => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault(); e.stopPropagation();
      const o = { bubbles: true, cancelable: true, view: window };
      el.dispatchEvent(new PointerEvent("pointerdown", o)); el.dispatchEvent(new PointerEvent("pointerup", o)); el.dispatchEvent(new MouseEvent("click", o));
    });
  });
}

function openMemo(id) {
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
  syncInert();
  if (VIZ_INIT[t.viz]) VIZ_INIT[t.viz](memo);
  keyableViz(memo);
  // a pause inside the thesis: the footer's Pause motion sits behind it
  $$("[data-motion]", memo).forEach(b => b.addEventListener("click", () => setMotion(!motionPaused, true)));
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
    // when the whole thesis scrolls (a very short window), a new slide starts at its top, not partway down the last one's
    if (memo.scrollHeight > memo.clientHeight + 1) { const top = slides.getBoundingClientRect().top - memo.getBoundingClientRect().top; if (top < 0) memo.scrollBy({ top, behavior: "auto" }); }
    // the caption (and anything a step adds) can change height with the step, so refit once it lands
    setTimeout(() => { if (!memo.hidden) { fitViz(memo); markMore(); } }, 650);
    prog.forEach((p, i) => p.classList.toggle("on", i < s));
    count.textContent = `${s} of 3`;
    prev.disabled = s === 1;
    fitFoot();
  };
  // On the last slide the footer lists what this thesis is wired to, keeping only the links that fit beside the buttons
  const wiredBar = $("#memoWired"), foot = $(".memo-foot", memo);
  function fitWired() {
    if (!wiredBar) return;
    wiredBar.hidden = step !== 3;
    if (wiredBar.hidden) return;
    const links = $$(".mf-a", wiredBar);
    links.forEach(a => (a.hidden = false));
    for (let i = links.length - 1; i >= 0 && footOver(); i--) links[i].hidden = true;
    wiredBar.hidden = links.every(a => a.hidden);
  }
  // The last slide's Next names the next thesis. If the bar still runs wide once the wired links are gone (a narrow
  // phone, or a page zoomed in a long way), the label shortens instead of pushing the button off the screen.
  function fitFoot() {
    const labels = step !== 3 ? ["Next"] : innerWidth < 600 ? ["Next thesis", "Next"] : [`Next thesis: ${nextT.short}`, "Next thesis", "Next"];
    next.textContent = labels[0];
    fitWired();
    for (const l of labels.slice(1)) { if (!footOver()) break; next.textContent = l; }
  }
  // the bar runs wide when anything in it, the links included, reaches into its right padding (scrollWidth misses a
  // link squeezed inside the wired list, and the padding)
  function footOver() {
    const edge = foot.getBoundingClientRect().right - parseFloat(getComputedStyle(foot).paddingRight) + 1;
    return [...foot.querySelectorAll(".btn, .mf-a")].some(el => !el.hidden && el.offsetParent && el.getBoundingClientRect().right > edge);
  }
  refitWired = fitFoot;
  set(1);
  // a layout change on the slide (the type refits a moment after each step) can stop a smooth scroll partway, and the
  // snap then pulls it back a slide. If the slide asked for isn't the one showing a beat later, and the reader hasn't
  // swiped or scrolled since, finish the move.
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

  // A slide taller than its window scrolls inside itself. Fade its bottom edge and show "More" so that's visible.
  const slideEls = $$(".slide", slides), more = $("#slidesMore");
  const cur = () => slideEls[step - 1];
  markMore = () => {
    if (memo.hidden) return;
    slideEls.forEach(s => s.classList.toggle("more", s.scrollHeight - s.clientHeight - s.scrollTop > 28));
    more.hidden = !cur().classList.contains("more");
  };
  // On a phone the chart sits above the slide, which leaves the slide a few lines on a short screen. Once the reader
  // scrolls into the text, the slide rides up over the chart and gets the screen; back at the top of the text, the
  // chart comes back. Side by side, nothing lifts.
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
      // keep some text below the fold after the lift, so the slide doesn't land back at its top and drop again
      const want = Math.min(pane.getBoundingClientRect().height, s.scrollHeight - s.clientHeight - 40);
      if (want >= 80) setLift(want);
    } else if (s.scrollTop <= 2 || !stacked()) setLift(0);
  };
  slideEls.forEach(s => s.addEventListener("scroll", () => { markMore(); if (s === cur()) readLift(s); }, { passive: true }));
  more.addEventListener("click", () => cur().scrollBy({ top: cur().clientHeight * .8, behavior: calm ? "auto" : "smooth" }));
  figBtn.addEventListener("click", () => cur().scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" }));
  // Side by side, a slide that runs a little long steps its type down (two small steps at most) before showing "More"
  const over = s => s.scrollHeight - s.clientHeight > 28;
  const fitSlides = () => {
    if (memo.hidden) return;
    const wide = matchMedia("(min-width: 861px) and (min-height: 561px)").matches;
    // the line breaks on slide 1 are picked for the type size, so pick them again at each size tried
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

  // Receipts: a menu in the top bar, so the sources are one click away on every slide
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
      // a slide scrolls inside itself, except on a very short window, where the whole thesis scrolls instead
      const s = over(cur()) || memo.scrollHeight <= memo.clientHeight + 1 ? cur() : memo, page = s.clientHeight * .85, line = 60;
      const by = { ArrowDown: line, ArrowUp: -line, PageDown: page, " ": e.shiftKey ? -page : page, PageUp: -page, Home: -s.scrollHeight, End: s.scrollHeight }[e.key];
      s.scrollBy({ top: by, behavior: calm ? "auto" : "smooth" });
    }
    else if (e.altKey || e.metaKey || e.ctrlKey) return;
    else if (e.key === "ArrowRight" && !e.target.matches("input,textarea")) { e.preventDefault(); step < 3 ? go(step + 1) : null; }
    else if (e.key === "ArrowLeft" && !e.target.matches("input,textarea")) { e.preventDefault(); step > 1 && go(step - 1); }
  };
  document.addEventListener("keydown", memoKeys);

  // 3D package follows the pointer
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
  // a thesis opened from the page (not landed on) closes by going back, so the Back button isn't left a dead press
  if (updateUrl && history.state && history.state.memoPushed) { history.back(); return; }
  memo.hidden = true;
  syncInert();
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
  // hand focus back for keyboard readers; on a touch screen it would leave the last thesis lit and holding the tap
  if (lastFocus && document.contains(lastFocus) && !matchMedia("(hover: none) and (pointer: coarse)").matches) lastFocus.focus({ preventScroll: true });
  else if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
}

/* ---------------------------------------------------------------- TL;DR: every thesis on one whiteboard */
// The board is drawn from THESES and PROBES at open time, so a new thesis pins itself here the day it's published.
// Each thesis carries a layer (the stack it sits in) and a two-line TL;DR; one without them still lands, under "Just pinned".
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

// a thesis with no doodle yet gets its die, sketched with its wafer coordinates
const dieDoodle = d => `<path d="M34 16 h52 v52 h-52 Z M34 33 h52 M34 50 h52 M51 16 v52 M68 16 v52" stroke="#26303a" stroke-width="2.4"/><text x="60" y="92" fill="#26303a" font-size="17" text-anchor="middle">die ${dieLabel(d)}</text>`;
// tally marks for the theses pinned so far, with the next stroke waiting in dashes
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

// ---- Eight ways to draw the TL;DR. Each is built from THESES and PROBES, so a new thesis shows up in all of them.
const WOB = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="wob" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="2.4"/></filter></svg>`;
const NEON = { "#26303a": "#eef4f8", "#1d8a5c": "#3fd6c8", "#1f5fbf": "#6aa8ff", "#d23c3c": "#f4977a", "#e8822a": "#ffc566", "#6b4fd8": "#b8a6ff", "#9aa6b2": "#7d94a8", "#4fb8e8": "#4fd2ff", "#aab4be": "#3a5876", "#f6f8fa": "#14283f" };
const neon = s => s.replace(/#[0-9a-f]{6}/gi, m => NEON[m.toLowerCase()] || m);
const mono = (s, c) => s.replace(/#[0-9a-f]{6}/gi, c);
const BINC = { agree: "var(--beat)", build: "var(--amber)", push: "var(--coral)", original: "var(--violet)" };
const LAYC = { A: "#6aa8ff", M: "#b8a6ff", I: "#3fd6c8", C: "#d4e3f0", E: "#ffb86b", S: "#f4977a", F: "#7ee0a1" };
const boardMeta = () => {
  const N = THESES.length, newest = THESES[N - 1], lm = new Date(document.lastModified);
  return { N, newest, when: isNaN(lm) ? "" : lm.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) };
};
// each view used to carry its own header; the board now draws one shared header with the view menu
const boardHead = () => "";
const binFilters = (cls) => `${Object.entries(BINS).map(([k, b]) => `<button type="button" class="${cls} bin" data-f="${k}" aria-pressed="false" style="--bin:${b.css}">${b.label}</button>`).join("")}<button type="button" class="${cls} ${cls}-all" data-f="" aria-pressed="true">Show all</button>`;
const tdr = t => t.tldr || [t.title, t.hook];

// The glass board: the whiteboard, but dark glass and neon markers in the site's colors
function boardGlass() {
  return neon(boardWhite()).replace('class="wb" id="wb"', 'class="wb glass" id="wb"').replace(/Every thesis, on one whiteboard/, "Every thesis, on one glass board");
}

// The floor plan: each layer a block on the chip, each thesis a placed cell, empty cells reserved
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

// The chip stack: the layers as a 3D chip stack, each thesis a die; pick a layer to read its theses
const STACK7 = [["F", "Substrate"], ["E", ""], ["C", ""], ["I", ""], ["M", ""], ["A", ""], ["S", "Lid"]];
function boardStack() {
  const { N, newest, when } = boardMeta();
  const all = Object.fromEntries([...BOARD.stack, ...BOARD.side].map(l => [l.k, l]));
  // an oblique view: wide, shallow slabs, so every layer's dies stay visible between the layers above and below
  const iso = (x, y, z) => `${(54 + x + y * .55).toFixed(1)},${(472 - z - y * .36).toFixed(1)}`;
  const W = 300, D = 80, T = 10, GAP = 58;
  const slab = ([k, role], i) => {
    const z = i * GAP, L = all[k], c = LAYC[k], ts = THESES.filter(t => t.layer === k);
    const pitch = Math.min(36, (W - 24) / slabSlots()), dw = pitch * .78;
    const die = (x, cls, extra = "") => `<polygon ${cls} points="${iso(x, 20, z)} ${iso(x + dw, 20, z)} ${iso(x + dw, 62, z)} ${iso(x, 62, z)}"${extra}/>`;
    const dies = ts.map((t, j) => { const b = BINS[t.stance] || BINS.original;
      return `<a href="#${t.id}" class="st-die${t === newest ? " new" : ""}" style="--bin:${b.css}"><title>${tdr(t)[0]}</title>${die(12 + j * pitch, "")}</a>`; }).join("");
    return `<g class="st-slab" data-k="${k}" style="--c:${c}" tabindex="0" role="button" aria-label="${L.n}: ${ts.length} theses">
      <polygon class="st-l" points="${iso(0, 0, z)} ${iso(W, 0, z)} ${iso(W, 0, z - T)} ${iso(0, 0, z - T)}"/>
      <polygon class="st-r" points="${iso(W, 0, z)} ${iso(W, D, z)} ${iso(W, D, z - T)} ${iso(W, 0, z - T)}"/>
      <polygon class="st-top" points="${iso(0, 0, z)} ${iso(W, 0, z)} ${iso(W, D, z)} ${iso(0, D, z)}"/>
      ${dies}${die(12 + ts.length * pitch, 'class="st-empty"')}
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
  // hovering a layer previews it; clicking a layer (or its tab) locks the panel on it, so the mouse can cross the stack to the panel
  let locked = false;
  const lock = k => { locked = true; pick(k); root.querySelector(".st") && $(".st", root).classList.add("locked"); };
  $$(".st-slab", root).forEach(g => { g.addEventListener("click", e => { if (!e.target.closest("a")) lock(g.dataset.k); }); g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); lock(g.dataset.k); } }); g.addEventListener("pointerenter", () => { if (!locked && matchMedia("(hover: hover)").matches) pick(g.dataset.k); }); });
  $$(".st-tab", root).forEach(b => b.addEventListener("click", () => lock(b.dataset.k)));
  pick(newest.layer || "A");
}

// ---- the glass board and the chip stack, together
const L7 = [["F", "substrate"], ["E", ""], ["C", ""], ["I", ""], ["M", ""], ["A", ""], ["S", "lid"]]; // bottom to top
const layerOf = k => [...BOARD.stack, ...BOARD.side].find(l => l.k === k);
const layerTs = k => THESES.filter(t => t.layer === k);
// sockets per slab: the busiest layer plus its empty socket, never fewer than 8, so a full layer never runs off its slab
const slabSlots = () => Math.max(8, ...L7.map(([k]) => layerTs(k).length + 1));
// one slab of the stack, drawn oblique: the dies on top are this layer's theses, plus one empty socket
function slabSVG(k, { w = 300, d = 80, t = 10 } = {}) {
  const ts = layerTs(k), newest = THESES[THESES.length - 1], oy = 6 + d * .36, W = w + d * .55 + 12, H = oy + t + 6;
  const P = (x, y, z = 0) => `${(6 + x + y * .55).toFixed(1)},${(oy - y * .36 - z).toFixed(1)}`;
  const step = (w - 24) / slabSlots(), sz = step * .78, y0 = d * .22, y1 = d * .8;
  const die = (j, inner) => `<polygon points="${P(12 + j * step, y0)} ${P(12 + j * step + sz, y0)} ${P(12 + j * step + sz, y1)} ${P(12 + j * step, y1)}"${inner}/>`;
  return `<svg class="slab" viewBox="0 0 ${W.toFixed(0)} ${H.toFixed(0)}" style="--c:${LAYC[k]}" aria-hidden="true">
    <polygon class="st-l" points="${P(0, 0)} ${P(w, 0)} ${P(w, 0, -t)} ${P(0, 0, -t)}"/><polygon class="st-r" points="${P(w, 0)} ${P(w, d)} ${P(w, d, -t)} ${P(w, 0, -t)}"/>
    <polygon class="st-top" points="${P(0, 0)} ${P(w, 0)} ${P(w, d)} ${P(0, d)}"/>
    ${ts.map((x, j) => `<g class="sd${x === newest ? " new" : ""}" data-id="${x.id}" style="--bin:${(BINS[x.stance] || BINS.original).css}">${die(j, "")}</g>`).join("")}${die(ts.length, ' class="st-empty"')}
  </svg>`;
}
// the whole stack, exploded, for the scroll story
function stackSVG() {
  const W = 300, D = 80, T = 10, GAP = 58, top = 6 * GAP;
  const iso = (x, y, z) => `${(54 + x + y * .55).toFixed(1)},${(472 - z - y * .36).toFixed(1)}`;
  const slab = ([k, role], i) => { const z = i * GAP, L = layerOf(k), ts = layerTs(k), step = Math.min(34, (W - 24) / slabSlots()), sz = step * .82, die = (j, a) => `<polygon points="${iso(12 + j * step, 20, z)} ${iso(12 + j * step + sz, 20, z)} ${iso(12 + j * step + sz, 62, z)} ${iso(12 + j * step, 62, z)}"${a}/>`;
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

// Callouts: the exploded stack down the middle, every thesis a callout wired to its die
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

// Stack spine: every layer opens with its slab, its theses lit as dies; value runs up through the vias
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

// Build it up: start at the substrate, place each layer, end at the lid and the empty socket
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
// hovering a thesis lights its die, and the other way round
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

// ---- two that leave the whiteboard behind
const plainShell = (cls, inner, title) => { const { N } = boardMeta(); return `<div class="bd-scroll" tabindex="-1"><div class="${cls}" id="wb">${inner}</div></div>`; };

// The periodic table of my theses: each thesis an element, numbered in the order I published it.
// Like Mendeleev's first table it leaves gaps on purpose, for the theses not discovered yet.
const SYM = { tpu: "Tp", automate: "Au", agent: "Ag", weights: "Wt", ooms: "Om", molecules: "Mo", bloom: "Bl", fleet: "Fl", gpulife: "Gl", saas: "Sa", neocloud: "Nc", builders: "Bu", moat: "Mt", memory: "Me", backend: "Bk", heat: "He", screentime: "St", quantum: "Qu", tokens: "Tk", factory: "Fa", chipnames: "Cn", openclaw: "Oc", race: "Ra", silicon: "Si", paycheck: "Pc", contracts: "Ct", light: "Ph", cuda: "Cd", circular: "Lp", robots: "Rb", physical: "Pa", ledger: "Lk", asic: "As", bias: "Bi", health: "Rx", aging: "Ge", terafab: "Tf", searchbox: "Sx" };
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
  // hovering previews an element; clicking locks the card onto it (click it again to let go), so the mouse can travel to "Open the thesis"
  let locked = null, shown = null;
  const pick = id => { shown = id; const t = byId[id], b = BINS[t.stance] || BINS.original, [title, note] = tdr(t), L = all[t.layer] || { n: "Just pinned", s: "" }, n = THESES.indexOf(t) + 1;
    els.forEach(e => { e.classList.toggle("on", e.dataset.id === id); e.classList.toggle("lock", e.dataset.id === locked); e.setAttribute("aria-pressed", String(e.dataset.id === locked)); });
    card.classList.toggle("locked", locked === id);
    card.style.setProperty("--bin", b.css);
    card.innerHTML = `<button type="button" class="pt-x" aria-label="Close this element">Close</button><div class="pt-big"><i>${n}</i><b>${S[id]}</b><span>${t.short}</span></div>
      ${locked === id ? "" : `<p class="pt-pin"><span class="on-hover">Click</span><span class="on-touch">Tap</span> an element to lock it here</p>`}
      <p class="pt-l">${L.n} · ${L.s}</p><span class="bin">${b.label}</span><h3>${title}</h3><p class="pt-n">${note}</p><a class="btn primary pt-go" href="#${id}">Open the thesis <i aria-hidden="true">→</i></a>`; };
  // on a phone the card is a sheet that slides up over the table, so a tap doesn't send you scrolling for it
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

// Departures: every thesis a row of split flaps that clatter into place; the next ones are already scheduled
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
  // each flap spins through a few letters before it lands, row by row from the top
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

// The views, in the order the menu lists them. The periodic table is the default for now.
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
// Draw one view into the board's body: its own scroll area, then whatever it needs wired up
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
  syncInert();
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
  // one handler on the persistent #board (assigning, not adding, so reopening doesn't stack them)
  board.onclick = e => { if (!menu.hidden && !e.target.closest(".bd-view")) setMenu(false); };
  menu.addEventListener("focusout", e => { if (!menu.contains(e.relatedTarget) && e.relatedTarget !== vbtn) setMenu(false); });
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
  if (updateUrl && history.state && history.state.boardPushed) { history.back(); return; }
  board.hidden = true;
  syncInert();
  boardObs.forEach(o => o.disconnect()); boardObs = [];
  board.innerHTML = "";
  if (memo.hidden) { document.documentElement.style.overflow = ""; if (wafer) wafer.hold(false); }
  if (updateUrl) {
    try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
    if (boardFocus && document.contains(boardFocus)) boardFocus.focus({ preventScroll: true });
  }
}


/* ---------------------------------------------------------------- films: Echo's field trips, and the theater that plays them */
// Each stop is [seconds, thesis id or label, floor]. A thesis stop jumps to its moment and links to its memo,
// so the theater doubles as a map from a thesis to where it shows up on screen.
const FILMS = [
  {
    id: "field-trip", title: "Echo’s Field Trip", short: "Field Trip", kind: "The feature", len: "4:25",
    src: "media/echo-field-trip.mp4", poster: "media/echo-field-trip.webp", preview: "media/echo-field-trip-preview.mp4",
    tag: "What is one second of AI made of? Echo rides one answer all the way down.",
    log: "You ask a chatbot something, and a second later there’s an answer. Echo dives into that second, drops all the way to the gas well, then climbs back up floor by floor, from power to money.",
    stops: [
      [0, "The question", "Up top"],
      [9.6, "molecules", "Ground floor · power"], [16, "bloom"],
      [21.8, "terafab", "Chips"], [28.2, "moat"], [34.4, "heat"], [40.2, "chipnames"], [46, "memory"], [51.8, "backend"], [58, "asic"], [64.2, "fasttok"], [71.2, "cuda"], [77.4, "tpu"],
      [84, "ooms", "Infra"], [90.2, "light"], [96.4, "fleet"], [102.4, "neocloud"], [108.2, "gpulife"], [113.8, "tokens"], [119.8, "factory"],
      [126, "automate", "The lab"], [132.2, "race"], [138.2, "bias"], [144.4, "physical"], [150.6, "robots"],
      [157, "weights", "The vault"], [163, "silicon"], [168.8, "quantum"],
      [174.4, "agent", "Apps"], [180.8, "openclaw"], [186.8, "droids"], [193, "searchbox"], [200, "saas"], [206, "health"],
      [212, "paycheck", "Top floor · money"], [218.2, "contracts"], [224.4, "barbell"], [231.4, "circular"],
      [237.6, "builders", "Step back"], [244.8, "screentime", "The campsite"]
    ]
  },
  {
    id: "zoom-out", title: "Zoom Out", short: "Zoom Out", kind: "Short film", len: "1:04",
    src: "media/zoom-out.mp4", poster: "media/zoom-out.webp", preview: "media/zoom-out-preview.mp4",
    tag: "From a transistor to a continent, in one unbroken shot.",
    fix: "Made before October 28, 2026, so it says gas turbines are booked into 2031. GE Vernova now sells slots into 2032.",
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
    fix: "Made before October 28, 2026, so it says gas turbines are booked into 2031. GE Vernova now sells slots into 2032.",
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
    fix: "Made before October 28, 2026, so it says gas turbines are booked into 2031. GE Vernova now sells slots into 2032.",
    log: "How deep does one AI answer go? Echo jumps through the glass and falls five floors, then lands hard.",
    stops: [
      [0, "The question", "The hook"], [2, "agent", "Floor −1 · apps"], [6, "weights", "Floor −2 · models"], [10, "ooms", "Floor −3 · infra"],
      [14, "moat", "Floor −4 · chips"], [18, "molecules", "Floor −5 · power"], [22, "The landing", "The bottom"]
    ]
  }
];
const filmBy = id => FILMS.find(f => f.id === id) || FILMS[0];
const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
// a stop can name a thesis that is back in probe: it keeps its name but loses its Read link and goes grey
const stopName = k => { const t = byId[k] || ALL_THESES.find(x => x.id === k); return t ? (t.tldr || [t.title])[0] : k; };
// a thesis's first stop on the field trip, for the "see it on the field trip" link in its memo
const tripAt = id => { const s = FILMS[0].stops.find(x => x[1] === id); return s ? s[0] : null; };
// theses whose numbers the 3D model runs, and the scenario each one opens with
const MODEL = { ooms: "", molecules: "?src=7ha", bloom: "?t=1e12&src=bloom" };
const modelLink = id => id in MODEL ? `<a class="memo-model" href="model/${MODEL[id]}"><span class="mm-c" aria-hidden="true"></span><span>Run the numbers in 3D</span></a>` : "";
const watchLink = id => { const t = tripAt(id); return t === null ? "" : `<a class="memo-watch" href="#watch/field-trip/${t}"><span class="mw-p" aria-hidden="true"></span><span>See it on Echo’s field trip <b>${mmss(t)}</b></span></a>`; };

const theater = $("#theater");
let thFocus = null, thKeys = null, routeHash = "";
function theaterHTML(f) {
  const rows = f.stops.map(([t, k, g]) => {
    const th = byId[k], n = stopName(k), off = !th && ALL_THESES.some(x => x.id === k);
    return `<li class="th-row${off ? " th-off" : ""}" data-t="${t}">${g ? `<span class="th-gk">${g}</span>` : ""}<div class="th-line">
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
        <p class="th-log">${f.log}</p>${f.fix ? `<p class="th-fix"><b>Correction</b> ${f.fix}</p>` : ""}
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
  syncInert();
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
  // light up the stop that's on screen, and keep it in view in the list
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
  syncInert();
  if (thKeys) { document.removeEventListener("keydown", thKeys, true); thKeys = null; }
  if (memo.hidden && (!board || board.hidden)) { document.documentElement.style.overflow = ""; if (wafer) wafer.hold(false); }
  if (updateUrl) { try { history.replaceState(null, "", routeHash || location.pathname + location.search); } catch (e) {} }
  if (thFocus && document.contains(thFocus)) thFocus.focus({ preventScroll: true });
}

// The home section: the feature on a scope with a strip of stops, the shorts as cards. Previews play on hover only,
// so the chosen poster is what everyone sees first.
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

/* ---------------------------------------------------------------- router */
const nav = $("#nav");
// Section links land below the fixed header. On narrow screens the sections' own top padding is less than the header
// is tall, so tell the browser how tall it is (the header can wrap, so measure it)
if (nav) {
  const navH = () => document.documentElement.style.setProperty("--nav-h", `${nav.offsetHeight}px`);
  navH(); addEventListener("resize", navH);
  if (document.fonts) document.fonts.ready.then(navH);
}

function route(e) {
  let h; try { h = decodeURIComponent(location.hash.slice(1)); } catch { h = location.hash.slice(1); }
  // #watch/<film>/<seconds> opens the theater on top of whatever is open, and closing it puts that back
  if (h === "watch" || h.startsWith("watch/")) {
    const [, id, at] = h.split("/");
    openTheater(id, parseFloat(at) || 0);
    return;
  }
  closeTheater(false);
  routeHash = location.hash;
  // forgive a pasted trailing space, a capital letter or a tracker tacked on after the id
  if (!byId[h] && h !== "tldr") h = h.trim().toLowerCase().split(/[\/?&\s]/)[0];
  // mark an entry the reader pushed from the page, so Close can step back to where they were
  const pushed = e && e.type === "hashchange" && !history.state;
  const stamp = st => { if (pushed) { try { history.replaceState(st, ""); } catch (x) {} } };
  if (h === "tldr") {
    if (board && board.hidden) stamp({ boardPushed: 1 });
    boardBack = false;
    closeMemo(false);
    openBoard();
    return;
  }
  if (byId[h]) {
    // a thesis opened from the whiteboard closes back to the whiteboard
    if (memo.hidden) stamp({ memoPushed: 1 });
    if (board && !board.hidden) { boardBack = true; closeBoard(false); }
    openMemo(h);
    return;
  }
  boardBack = false;
  closeBoard(false);
  closeMemo(false);
  onScroll();
}

/* ---------------------------------------------------------------- scroll: nav, parallax, wafer tilt */
let wafer = null;
const depthEls = $$("[data-depth]");
const heroEl = $(".hero");
let canvas = $("#wafer");
// Phones and tablets scroll on their own thread, so a parallax shift set from script lands a frame or two behind
// the finger and the wafer shakes. On touch screens the canvas rides the page as is and only its tilt follows the scroll.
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
      // the quote hangs off the wafer and rides down with it; fade it out before it drifts over the featured theses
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

/* ---------------------------------------------------------------- hero wafer
   WebGL first. If WebGL is blocked, software-only, lost, or too slow (common on managed
   work laptops with graphics acceleration off), it falls back to a Canvas 2D wafer. */
// sized from the data (rounded up to 8) so every published thesis lights, however many there are
const LIT_N = Math.max(8, Math.ceil(THESES.length / 8) * 8);
const LIT = Array.from({ length: LIT_N }, (_, i) => THESES[i] || null);
// Place the wafer in pixels inside the hero's stage (the part above the featured chips), then convert
// to the shader's units (offset from canvas center and camera distance, both in canvas heights).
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
    // a tablet held upright: the hero leaves room above the words for the wafer, as on a phone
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
// Up and down, the wafer lines up with the words beside it: its middle sits a little below theirs, so it reads as
// standing beside the headline and the paragraph rather than floating up by the nav. Tilted, it draws about 0.48 R
// above its center and 0.63 R below, and on wide screens the quote hangs about 90px under its rim, so that needs room
// above the featured theses. In a band too short to move in, it stays centered in the band.
const WAFER_UP = .48, WAFER_DOWN = .63;
function waferY(R, y0, y1, w, zm, quote) {
  const hb = heroEl.getBoundingClientRect(), a = $(".who", heroEl), b = $(".ctas", heroEl);
  const lo = y0 + WAFER_UP * R, hi = y1 - WAFER_DOWN * R - (quote && w >= 1000 ? 120 * zm : 0);
  if (!a || !b || lo > hi) return (y0 + y1) / 2;
  const t = a.getBoundingClientRect().top - hb.top, bot = b.getBoundingClientRect().bottom - hb.top;
  const want = (t + bot) / 2 + (bot - t) * .05 - (WAFER_DOWN - WAFER_UP) / 2 * R;
  return Math.max(lo, Math.min(want, hi));
}
// Keep the wafer off the words. If its usual spot would sit under the headline or the paragraph (narrow laptops,
// zoomed-in browsers, phones on their side), move it beside the headline and above the paragraph, or beside both,
// preferring beside both unless that makes it clearly smaller. Returns null when the usual spot is clear or nothing fits well.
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
  // the tilted wafer on screen is about 0.95 R either side and 0.5 R above and below its center; it may run a
  // quarter of R off the right edge, as it does at its usual spot
  const pad = 18 * zm, AX = .95, AY = .5, CLIP = .25;
  const hits = (cx, cy, R, b) => cx - AX * R < b.r + pad && cx + AX * R > b.l - pad && cy + AY * R > b.t - pad && cy - AY * R < b.b + pad;
  if (!hits(cx0, cy0, R0, h1) && !hits(cx0, cy0, R0, le)) return null;
  // two places to try: beside the headline and above the paragraph, or beside both. Beside both wins unless it
  // would make the wafer clearly smaller, since it lets the wafer sit level with the words instead of up by the nav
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
uniform vec2 uDies[${LIT_N}];uniform vec3 uBins[${LIT_N}];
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
      for(int i=0;i<${LIT_N};i++){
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

/* ---------------------------------------------------------------- the motto, hung from the wafer's notch
   On a wide screen the motto hangs from the hero wafer like a callout on an engineering drawing. A thin trace leaves
   the notch, runs just outside the rim to the wafer's lowest point and drops to the line. Every frame it re-projects
   the rim with the same tilt, yaw and spin the renderer just drew, so the callout rides along as the wafer turns,
   leans toward the pointer and sinks with the scroll. Every few seconds a short pulse runs down the trace from the
   notch to the line, like a signal on a wire. Narrower than 1000px the line sits under the buttons instead. */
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
  // where a point on the wafer lands on screen, in the hero's CSS pixels, for whichever renderer is drawing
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
    // the flat fallback draws an ellipse: spin, squash by the tilt, then lean by half the yaw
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
      // keep clear of the paragraph and the last button; the button row itself is as wide as the page
      minX = Math.max(...[$(".lede", home), $(".ctas > :last-child", home)].map(e => e ? e.getBoundingClientRect().right - hl : 0)) + 28 * zm;
    },
    frame(t, st, kind) {
      if (!on || !L) return;
      // the notch sits at the bottom of the wafer in its own frame: (0, -1) for the shader, (0, 1) for the flat drawing
      const nTh = kind === "gl" ? -Math.PI / 2 : Math.PI / 2, rr = 1 + 7 / L.R;
      // find the rim's lowest point on screen. The samples hold still on screen while the wafer spins under them, and a
      // parabola through the best three finds the point between samples, so the line glides instead of stepping.
      const rimY = th => proj(kind, st, t, Math.cos(th) * rr, Math.sin(th) * rr, true)[1], sp = t * .03, step = TAU / N;
      let bi = 0, by = -1e9;
      for (let i = 0; i < N; i++) { const y = rimY(i * step - sp); if (y > by) { by = y; bi = i; } }
      const ya = rimY((bi - 1) * step - sp), yb = rimY((bi + 1) * step - sp), den = ya - 2 * by + yb;
      const lowTh = (bi + (den < 0 ? .5 * (ya - yb) / den : 0)) * step - sp;
      // go the short way round the rim, but don't flip sides while the notch is passing over the far edge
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
  // the wafer's spot depends on where the words fall, and that moves once the web fonts arrive
  if (document.fonts) document.fonts.ready.then(() => { size(); frame(performance.now()); });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }).observe(heroEl);
  return { setScroll(p) { st.scrollTo = p; if (!running) st.scroll = p; }, hold(v) { held = v; sync(); }, sync };
}

/* ---------------------------------------------------------------- Echo test line */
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

  // arrival order: Wave says hi, then thesis Echoes alternate with the classics and the site crew
  const thesis = THESES.map(t => ({ ...t.echo, n: t.echo.name, t }));
  const classic = ECHO_CLASSICS.map(p => ({ ...p, kind: "classic" }));
  const crew = ECHO_CREW.map(p => ({ ...p, kind: "crew" }));
  const others = [...classic.slice(1), ...crew];
  const cast = [classic[0]];
  thesis.forEach((p, i) => { cast.push(p); if (others[i]) cast.push(others[i]); });
  others.slice(thesis.length).forEach(p => cast.push(p));
  const N = cast.length;

  // the belt runs left to right, so the DOM is in reverse arrival order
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
  // x places the arriving set; the DOM index of arrival k is N-1-k
  const centerOf = k => mod(x + (N - 1 - k) * sp + sp / 2 - S / 2 + W / 2, W) - W / 2 + S / 2;
  const xFor = k => mod(S / 2 - (N - 1 - k) * sp - sp / 2, W);
  // the belt's offset goes on the belt itself: set on the stage, it would make every Echo on the line restyle each frame
  const belt = $(".belt", stage) || stage;
  // Both sets hold every Echo, and each one is a dozen or so moving parts the browser keeps a layer for. Only the ones
  // on the stage, and a couple either side, are drawn; the rest keep their place, their links and their beat.
  const items = $$(".li-item", track);
  let lo = -1, hi = -1, culling = false;
  const cull = () => {
    if (!culling || !real) return;
    // while the page behind a thesis is held, Echoes can come back but none are put away: one put away in the middle
    // of a hold would miss the moment it ends and lose its place in the beat
    const held = !!stage.closest(".mo-hold");
    const tx = mod(x, W) - W, a = Math.floor(-tx / sp) - 2, b = Math.ceil((S - tx) / sp) + 1;
    if (a === lo && b === hi) return;
    items.forEach((el, i) => { const out = i < a || i > b; if (out !== el.classList.contains("far") && !(out && held)) el.classList.toggle("far", out); });
    lo = held ? -1 : a; hi = b;
  };
  const apply = () => {
    cull();
    track.style.transform = `translate3d(${(mod(x, W) - W).toFixed(1)}px,0,0)`;
    belt.style.setProperty("--bx", `${mod(x, 40 * zoom()).toFixed(1)}px`);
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
      // position is set directly by the pointer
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

  // pointer: hover pauses, drag scrubs, a flick keeps rolling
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

  // keyboard: focusing a thesis Echo parks it under the probe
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
  // the strips that fade the line's two ends carry the section's background; tell them where on it they sit
  const sec = stage.closest(".line");
  const fade = () => { stage.style.setProperty("--ly", `${stage.offsetTop}px`); stage.style.setProperty("--lh", `${sec.clientHeight}px`); };
  if (window.ResizeObserver) { const ro = new ResizeObserver(fade); ro.observe(sec); ro.observe(readout); } else fade();
  addEventListener("resize", () => { layout(); wake(); });
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && (!real || stage.clientWidth !== S)) layout();
    wake();
  }, { rootMargin: "120px" }).observe(stage);
  measure(); x = xFor(0); apply(); say(0, "Probing"); shown = 0; probe();
  buildLine.wake = wake;
  // let every loop draw its first frame before any are put away, so the two copies of each Echo stay in step
  // (the Pause motion button brings them all back for a moment too, so they all stop and start together)
  let turn = 0;
  buildLine.together = () => {
    const mine = ++turn;
    culling = false; lo = hi = -1;
    items.forEach(el => el.classList.remove("far"));
    requestAnimationFrame(() => requestAnimationFrame(() => { if (mine === turn) { culling = true; cull(); } }));
  };
  buildLine.together();
}

/* ---------------------------------------------------------------- the quote scribed on the rim */
// Right of the notch, opposite the wiring switch, the rim carries one more line of laser-etched text: where all of this
// comes from. Clicking it opens the quote over the wafer, with the two pies it is about.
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
  // the same size and seat as the wiring label: about 11px however small the wafer is drawn, just clear of the edge
  let fs0 = 0;
  const size = () => {
    const k = svg.getBoundingClientRect().width / 620;
    if (!k) return;
    const fs = Math.max(13, 11 / k);
    if (Math.abs(fs - fs0) < .05) return;
    fs0 = fs;
    t.setAttribute("font-size", fs.toFixed(1));
    const RT = R + 8 + fs * .95, deg = len => len * 180 / Math.PI / RT;
    // "ALWAYS PLAY FOR THE POSITIVE SUM" runs about 21 font sizes long with its letter-spacing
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

  // the card: the two pies, the quote, where it was said, and why it's on this wafer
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
  // The same card opens two ways: from the rim it sits over the wafer and dims it; from the motto in the hero it opens
  // in the middle of the screen over a dark backdrop
  const modals = [...document.querySelectorAll(".hero-q")], back = document.createElement("div");
  back.className = "sq-back";
  back.hidden = true;
  document.body.appendChild(back);
  // The quote types itself out like a typewriter. At the very end it drafts two other words where "politics" goes,
  // deletes each, and settles on Andreessen's own word. The part not yet typed is laid out but invisible, so the card
  // never changes size, and screen readers get the whole quote at once.
  const qEl = $(".sq-q p", card), FULL = `“${RIM_QUOTE.q.join(" … ")}”`, cut = FULL.lastIndexOf("politics");
  const HEAD = FULL.slice(0, cut), TAIL = FULL.slice(cut), DRAFTS = ["innovation", "progress"];
  qEl.innerHTML = `<span class="hq-sr">${FULL}</span><span class="sq-typed" aria-hidden="true"></span><span class="sq-caret" aria-hidden="true"></span><span class="sq-rest" aria-hidden="true"></span>`;
  const typed = $(".sq-typed", qEl), rest = $(".sq-rest", qEl);
  let run = 0, shown = "";
  // Put `text` on the typed line: keep the letters already there, give each new letter its own span so it inks in
  // softly, and take letters off the end for a backspace. `after` is the invisible remainder that holds the layout.
  const set = (text, after) => {
    let n = 0;
    while (n < shown.length && n < text.length && shown[n] === text[n]) n++;
    for (let i = shown.length; i > n; i--) typed.lastChild.remove();
    for (let i = n; i < text.length; i++) { const c = document.createElement("span"); c.textContent = text[i]; typed.appendChild(c); }
    shown = text;
    rest.textContent = after;
  };
  const halt = () => { run++; typed.textContent = FULL; shown = ""; rest.textContent = ""; qEl.className = "sq-done"; };
  // Laid out as a timeline up front and played against the clock, so it takes the same ten or so seconds on any
  // machine. The rhythm is a person's, not a machine's: every word gets its own pace, the hand lifts a little between
  // words and longer at commas and full stops, and it sometimes hesitates before a long word. Each drafted word sits for
  // a moment before it goes, and the backspace starts with two deliberate taps before the key repeats.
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
  // Beside the theses list (wider than 900px) the card sits centred on the map, and if the window is short, or zoomed
  // in, it shrinks just enough to show whole below the header. On a phone it opens from the top of the map as it is.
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
  // In the hero's pop-up on a wide screen the card turns landscape: the two wafers stack in a column on the left, joined
  // by an arrow, with the words beside them. Everywhere else they sit side by side above the words.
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
    // the hero wafer sits still behind the pop-up's backdrop, which leaves the page free to type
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

/* ---------------------------------------------------------------- wiring on the wafer */
// Off by default. The switch is scribed on the wafer's rim beside the notch, where a real wafer carries its laser-etched
// ID. On, every connection between theses lays down as faint metal, and pointing at a die lights only its own traces.
function buildWiring() {
  const svg = $("#wmap"), ds = 24, R = 11.63 * ds, wm = $(".wafermap"), readout = $("#readout");
  const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
  g.setAttribute("class", "wires");
  g.setAttribute("aria-hidden", "true");
  svg.insertBefore(g, svg.querySelector(".wm-hit"));
  const pos = id => [byId[id].die[0] * ds, -byId[id].die[1] * ds];
  // a trace runs along the row, then turns 45 degrees into the other die, like routing on a chip
  const route = (a, b) => {
    const [ax, ay] = pos(a), [bx, by] = pos(b), dx = bx - ax, dy = by - ay, d = Math.min(Math.abs(dx), Math.abs(dy));
    return `M${ax} ${ay}H${(bx - Math.sign(dx) * d).toFixed(1)}L${bx} ${by}`;
  };
  const pairs = new Map();
  THESES.forEach(t => wiresOf(t.id, 9).forEach(o => { const k = [t.id, o].sort().join(" "); if (!pairs.has(k)) pairs.set(k, [t.id, o]); }));
  // traces lay down from the centre of the wafer outward
  g.innerHTML = [...pairs.values()].map(([a, b]) => {
    const d = Math.round(Math.hypot(...pos(a)) + Math.hypot(...pos(b)));
    return `<path class="net" style="--d:${d}" data-a="${a}" data-b="${b}" d="${route(a, b)}"/>`;
  }).join("");

  // The switch: a small slide toggle etched on the rim beside the notch, followed by its label. Pointing at it previews
  // the wiring as a ghost on the wafer; it nudges once, the first time the wafer comes into view.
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
  // keep it readable (about 11px) however small the wafer is drawn, and seat the toggle just before the label
  let fs0 = 0;
  const size = () => {
    const k = svg.getBoundingClientRect().width / 620;
    if (!k) return;
    const fs = Math.max(13, 11 / k);
    if (Math.abs(fs - fs0) < .05) return;
    fs0 = fs;
    t.setAttribute("font-size", fs.toFixed(1));
    // The label starts at a fixed point after the toggle rather than being measured: Safari leaves letter-spacing out
    // of its measurement, which put the toggle on top of the label. "WIRING · OFF" runs about 7.2 font sizes long.
    // the label's baseline sits far enough out that the toggle, the tallest part, clears the wafer's edge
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
  // a single nudge the first time the wafer is mostly on screen, so the switch reads as a switch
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

/* ---------------------------------------------------------------- probe search */
// "/" or ⌘K opens it from anywhere on the home page. Every thesis is indexed by its own words, weighted toward the
// title, and the matches light up on a copy of the wafer.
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
/* ---------------------------------------------------------------- search that knows what you mean */
// Exact words still come first. Behind them, two maps widen a search the way a person would: RELATED knows that Elon Musk
// means Tesla and SpaceX, and that healthcare means drugs, trials and hospitals; ABOUT says what each thesis is about
// even where it never uses the word. Each line of RELATED reads "what people type > what to look for in the theses".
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
cursor, lovable, vibe coding > Cursor, Lovable
rogo > Rogo
redwood, redwood materials > Redwood Materials, batteries
rippling > Rippling
scale ai > Scale AI
hugging face, huggingface > Hugging Face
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
  automate: "AI research automation, automated researcher, recursive self-improvement, RSI, AGI, superintelligence, intelligence explosion, AI labs, OpenAI, research, scientists, experiments, compute, taste, jobs, future of work, economy, Aschenbrenner, Rogo, finance analysts",
  agent: "AI agents, agentic AI, assistants, ChatGPT, OpenAI, Anthropic, Claude, Google, payments, checkout, shopping, ecommerce, consumer AI, apps, personal assistant, computer use",
  weights: "AI security, model weights, cybersecurity, national security, espionage, China, theft, distillation, open-weight models, DeepSeek, Llama, Meta, Anthropic, RAND, insider threat, frontier models, training cost",
  ooms: "data centers, compute, scaling, AGI, Aschenbrenner, Situational Awareness, orders of magnitude, Nvidia, Stargate, OpenAI, Google TPU, racks, power, infrastructure, hyperscalers, buildout, AI infrastructure",
  molecules: "energy, power, electricity, fossil fuels, emissions, natural gas, gas turbines, GE Vernova, grid, utilities, power plants, data center power, shale, Microsoft, Aschenbrenner, supply chain, bottleneck",
  bloom: "Bloom Energy, fuel cells, clean energy, emissions, onsite power, behind the meter, energy, power, electricity, data center power, Oracle, Nvidia, DC power, transformers, natural gas, grid, utilities, Redwood Materials, batteries, Crusoe",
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
  cuda: "CUDA, Nvidia, software moats, AMD, TPU, Google, Trainium, Amazon, Anthropic, OpenAI, Meta, switching costs, developers, Jensen Huang, AI coding, GPUs, competition, Hugging Face, open models",
  circular: "circular deals, vendor financing, AI bubble, Nvidia, OpenAI, Anthropic, Microsoft, Oracle, CoreWeave, AMD, telecom bubble, dot-com bubble, financing, debt, investing",
  robots: "robots, robotics, humanoid robots, Tesla, Optimus, Elon Musk, Unitree, China, Figure, electric vehicles, Waymo, self-driving cars, robotaxis, actuators, rare earth magnets, manufacturing, supply chain",
  physical: "physical AI, robotics, robots, humanoids, robot data, teleoperation, Figure, Tesla, Optimus, Elon Musk, Waymo, self-driving, world models, training data, Meta, embodied AI, Mercor, wearable cameras, egocentric video",
  ledger: "software, SaaS, cybersecurity, identity, CrowdStrike, Okta, Palo Alto Networks, Zscaler, CyberArk, ServiceNow, Salesforce, systems of record, AI agents, permissions, software stocks, Anthropic, Rippling, HR",
  tpu: "TPU, TPUs, energy efficiency, tokens per watt, cost per token, total cost of ownership, TCO, Trainium, Maia, MTIA, vertical integration, Google, Gemini, Gemini 3, systolic array, matrix multiplication, Ironwood, Trillium, TPU 8t, TPU 8i, 8tx, training, inference, memory-bound, compute-bound, KV cache, SRAM, HBM, bfloat16, XLA, JAX, Pathways, optical circuit switch, Boardfly, mixture of experts, Nvidia, Rubin, NVL72, Groq, Anthropic, Meta, Blackstone, Broadcom, MediaTek, GPU vs TPU, CPU vs GPU",
  asic: "ASICs, custom chips, TPU, Google, Trainium, Amazon, Meta, OpenAI, Broadcom, Marvell, Groq, Nvidia, inference, chips, semiconductors, chip design, energy efficiency, memory, CPU, CPU vs GPU, cores, parallel computing, matrix multiplication, Bitcoin mining",
  bias: "AI bias, fairness, ethics, stereotypes, alignment, AI safety, prompting, Anthropic, OpenAI, language models, LLMs, research, chatbots",
  health: "healthcare, health, medicine, medical, biotech, biology, pharma, drug discovery, drugs, clinical trials, FDA, virtual cells, Arc Institute, Insilico, Isomorphic Labs, AlphaFold, Demis Hassabis, Google DeepMind, CRISPR, gene editing, rare diseases, hospitals, billing, insurance, Medicare, doctors, patients",
  aging: "aging, longevity, healthcare, health, medicine, biology, biotech, cells, rejuvenation, lifespan, disease, cancer, Sam Altman, OpenAI, Retro Biosciences, drug discovery",
  terafab: "Terafab, SpaceX, Tesla, Elon Musk, xAI, chip fabs, chip manufacturing, semiconductors, chips, Intel, TSMC, ASML, EUV, space, orbit, satellites, Starlink, Starship, Texas, memory, data centers in space",
  droids: "AI coding, coding agents, software engineering, developer tools, Cognition, Devin, Windsurf, Factory, Claude Code, Codex, Cursor, Anthropic, OpenAI, enterprise software, startups, venture capital, valuations, tokens, Lovable, Composer, SpaceX",
  searchbox: "Google, Alphabet, Google Search, search, search engines, AI search, AI Mode, AI Overviews, Gemini, Gemini 4, Gemini Neon, Hydrogen, Carbon, Argon, Gemini agent, personal agent, AI agents, consumer AI, assistants, distribution, defaults, switching costs, stickiness, memory, personalization, Personal Intelligence, Gmail, Calendar, Android, Google Pay, advertising, ads, monetization, cannibalization, OpenAI, ChatGPT, Anthropic, Claude, Meta, Muse, OpenRouter, Sergey Brin, Demis Hassabis, Jeff Dean, Liz Reid, TPUs, compute, capex, SpaceX, Isomorphic Labs, Genie, world models, podcasts, Ejaaz Ahamadeen, Yahoo Finance",
  barbell: "venture capital, VC, Andreessen Horowitz, a16z, Marc Andreessen, Uncapped, Jack Altman, megafunds, seed, emerging managers, fundraising, PitchBook, megarounds, OpenAI, Anthropic, xAI, Waymo, limited partners, careers in venture",
  fasttok: "inference, inference clouds, routers, model routing, OpenRouter, Stripe, Fireworks, Baseten, Parasail, Together AI, Modal, fal, tokens, fast tokens, speed, latency, capacity, reliability, cost, pricing, fast mode, batch, priority, :nitro, :floor, Cerebras, d-Matrix, Groq, Nvidia, SRAM, GPUs, agents, chips, open models, Scale AI, neutrality",
};
// the one probe that is only a title so far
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
// one record per searchable die: its fields (weighted), what it's about, and whether it's still in probe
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
  // which RELATED lines does the query switch on? exact words first, then close spellings
  const hit = new Map(), sq = ` ${qn} `, sst = ` ${st.join(" ")} `;
  // a close spelling only counts for a word the site never uses: "nvdia" is a typo, "water" is not "wafer"
  if (!searchVocab) { searchVocab = new Set(); searchIndex.forEach(d => d.all.split(" ").forEach(w => searchVocab.add(stem(w)))); RELATED.forEach(g => g.keys.forEach(k => k.split(" ").forEach(w => searchVocab.add(stem(w))))); }
  const typo = st.map(s => s.length >= 5 && !searchVocab.has(s));
  // a phrase that matches as a whole ("pricing power") speaks for its words, so "power" alone doesn't pull in the grid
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
    // 1. the exact words, everywhere
    const direct = toks.every(w => countStart(all, w) > 0);
    let score = 0, snip = "", why = [];
    if (direct) f.forEach(([x, w], i) => { const n = toks.reduce((s, w2) => s + countStart(low[i], w2), 0); if (n) score += w * Math.min(n, 4); });
    // 2. what the thesis is about, even where it never says the word
    let rel = 0;
    const aboutHits = ab.filter(a => a.n === qn || (qn.length >= 3 && ` ${a.n} `.includes(` ${qn} `)) || (a.n.length >= 4 && sq.includes(` ${a.n} `) && !(a.w.length === 1 && covered.has(a.w[0]))) ||
      (toks.length === 1 && a.w.length === 1 && (a.w[0] === st[0] || (typo[0] && near(st[0], a.w[0], slack(a.w[0]))))) ||
      (toks.length > 1 && a.w.join(" ") === st.join(" ")));
    rel += Math.min(aboutHits.length, 2) * 10;
    why.push(...aboutHits.slice(0, 2).map(a => a.s));
    // 3. the related names and topics, counted in its text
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
    // 4. a long query that only partly matches still counts its words
    if (!direct && toks.length > 1) toks.forEach(w => { if (w.length >= 3 && !covered.has(stem(w))) { let s = 0; f.forEach(([, fw], i) => { if (countIn(low[i], w)) s += fw; }); rel += s * .4; if (s) gained.unshift([w, s]); } });
    gained.forEach(([t]) => { if (why.length < 3 && !why.some(x => qnorm(x) === qnorm(t)) && !toks.includes(qnorm(t))) why.push(t); });
    if (!direct && rel < 6) return null;
    const kind = d.probe != null ? "probe" : direct ? "match" : "related";
    // the line to show: where the words matched in the thesis itself, then where the strongest related name shows up,
    // and only then a source title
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
    // the words only turn up in a source title: show it like a related result, by what the thesis says instead
    const soft = direct && pass === 1;
    if (!snip) { const h = (f[1] || f[0])[0]; snip = h.length > 150 ? h.slice(0, h.lastIndexOf(" ", 150)) + "…" : h; }
    return { t: d.t, probe: d.probe, kind, score: (direct ? 1000 + score : 0) + rel, snip, soft, why: kind === "match" && !soft ? [] : why, marks: direct && !soft ? toks : relTerms.slice(0, 6) };
  }).filter(Boolean).sort((a, b) => b.score - a.score);
}

const markTerms = (s, q) => q.split(/\s+/).filter(Boolean).reduce((out, w) =>
  out.replace(new RegExp(`(${escHTML(w).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})(?![^<]*>)`, "ig"), "<mark>$1</mark>"), escHTML(s));
// a related result marks the names that made it related, whole words only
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

  // a still copy of the wafer, taken the first time search opens (by then the island names have been sized)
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
    // keep Tab inside the dialog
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

/* ---------------------------------------------------------------- the probe's readout doubles as search */
// Under the wafer, the prober's readout has a prompt. Type and the matching dies light up on the wafer itself, the list
// beside it narrows to them, and each shows the line that matched. On a phone the dock's Search opens a sheet instead.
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
  // the readout under the prompt says where the matches are, or that the wiring is on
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
    // the list follows search rank while a search is on, and goes back to the wafer's own order after
    if (q) res.slice().reverse().forEach(r => { const it = items.find(i => i.a && i.a.dataset.id === resKey(r)); if (it) list.prepend(it.li); });
    else items.forEach(it => list.insertBefore(it.li, none));
    const nRel = res.filter(r => r.kind !== "match" || r.soft).length, nHit = res.length - nRel, first = res.find(r => r.kind !== "probe");
    top = first ? first.t.id : null;
    count.textContent = !q ? "" : nHit && nRel ? `${nHit} + ${nRel} related` : nRel ? `${nRel} related` : `${nHit} of ${THESES.length}`;
    lit = [...layers].map(layerName);
    say();
    none.hidden = !q || res.length > 0;
    none.innerHTML = `Nothing on the wafer for “${escHTML(q)}”. Try a company, a chip or a person.`;
    // keep the top of the list in view as it shrinks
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

/* ---------------------------------------------------------------- a thumb dock on phones */
// On a phone the top bar keeps only the name, EchoTempo and the pads; the sections move to a dock under the thumb.
// Watch, Model and Scorecard share one Visuals button: tap it and the three are dealt out above the dock.
function buildDock() {
  const d = document.createElement("nav");
  d.className = "dock";
  d.setAttribute("aria-label", "Sections");
  const link = ([h, l, ic, k]) => h ? `<a href="${h}" data-k="${k}">${ic}<span>${l}</span></a>` : `<button type="button" data-search>${ic}<span>${l}</span></button>`;
  // under Watch, one stretch per film, as long as the film, each a little dimmer than the one before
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
  // dealing: each card starts on the Visuals button and flies to its slot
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
  // a small probe light slides under whichever section is on screen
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
  // the hero has its own buttons, so the dock rises only once they have scrolled away
  const ctas = $(".hero .ctas");
  if (ctas && window.IntersectionObserver) new IntersectionObserver(([e]) => { const up = !e.isIntersecting && e.boundingClientRect.top < 0; d.classList.toggle("up", up); if (!up) setVis(false); }).observe(ctas);
  else d.classList.add("up");
}

/* ---------------------------------------------------------------- motion toggle */
function setMotion(paused, save) {
  motionPaused = paused;
  document.documentElement.classList.toggle("paused", paused);
  $$("[data-motion]").forEach(b => {
    b.setAttribute("aria-pressed", String(paused));
    if (b.dataset.motion === "icon") { b.textContent = paused ? "▶" : "❚❚"; b.setAttribute("aria-label", paused ? "Play motion" : "Pause motion"); }
    else b.textContent = paused ? "Play motion" : "Pause motion";
  });
  if (save) { try { localStorage.setItem("motion", paused ? "paused" : "on"); } catch (e) {} }
  if (wafer) wafer.sync();
  $$("svg", memo).forEach(s => (paused || calm ? freezeSvg(s) : s.unpauseAnimations && s.unpauseAnimations()));
  if (buildLine.together) { buildLine.together(); buildLine.wake(); }
  if (paused) $$(".films .pv").forEach(v => v.pause());
}

/* ---------------------------------------------------------------- motion out of sight */
// The home page runs about thirteen hundred looping CSS animations, most of them on the Echos in the test line, and
// every one costs a style pass on every frame even when it's a screen away or under a thesis. Blocks well out
// of view hold theirs (Echos that have ridden off the side of the line are put away by buildLine), and so does the whole page
// once a thesis, the board or the film player has covered it. When a block comes back, each loop is put back to
// where it would have been had it never stopped, so Echos that bob in step with each other still do.
function holdHiddenMotion() {
  if (!window.IntersectionObserver || !window.MutationObserver || !document.getAnimations) return;
  const started = new WeakMap();
  // Each batch reads every animation once, then writes: reading animations brings styles up to date, so reading
  // after each change would restyle the page once per block.
  const within = els => new Set(els.flatMap(el => el.getAnimations({ subtree: true })));
  const flip = (els, on) => {
    els = els.filter(el => el.classList.contains("mo-hold") !== on);
    if (!els.length) return;
    if (on) {
      // a loop that hasn't drawn its first frame yet has no start time; it's about to start now
      for (const a of within(els)) if (a.playState === "running") started.set(a, a.startTime ?? document.timeline.currentTime);
      els.forEach(el => el.classList.add("mo-hold"));
      return;
    }
    els.forEach(el => el.classList.remove("mo-hold"));
    // still held by an outer block, or by the Pause motion button: leave those be
    const back = [];
    for (const a of within(els)) { const t = started.get(a); if (t !== undefined && a.playState === "running") back.push([a, t]); }
    for (const [a, t] of back) { a.startTime = t; started.delete(a); }
  };
  const io = new IntersectionObserver(es => {
    flip(es.filter(e => e.isIntersecting).map(e => e.target), false);
    flip(es.filter(e => !e.isIntersecting).map(e => e.target), true);
  }, { rootMargin: "40% 10%" });
  const SEL = "main > section, #receipts .feat, #theses .t-item";
  // start watching once the page's loops have had their first frame, so each one has its start time to go back to
  requestAnimationFrame(() => requestAnimationFrame(() => $$(SEL).forEach(el => io.observe(el))));
  // the thesis list and the line can be rebuilt; watch the new pieces too
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => {
    if (n.nodeType !== 1) return;
    if (n.matches(SEL)) io.observe(n);
    n.querySelectorAll(SEL).forEach(el => io.observe(el));
  }))).observe($("main"), { childList: true, subtree: true });
  const main = $("main"), covers = ["#memo", "#board", "#theater"].map(s => $(s)).filter(Boolean);
  let t = 0;
  const check = () => {
    clearTimeout(t);
    // wait for the cover's own entrance to finish, so nothing behind it stops while it can still be seen
    if (covers.some(c => !c.hidden)) t = setTimeout(() => flip([main], covers.some(c => !c.hidden)), 900);
    else flip([main], false);
  };
  const mo = new MutationObserver(check);
  covers.forEach(c => mo.observe(c, { attributes: true, attributeFilter: ["hidden"] }));
  check();
}

/* ---------------------------------------------------------------- boot */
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
let motionChoice = null; try { motionChoice = localStorage.getItem("motion"); } catch (e) {}
setMotion(motionPaused || (calm && motionChoice !== "on"), false);
let scrollQueued = false;
addEventListener("scroll", () => { if (scrollQueued) return; scrollQueued = true; requestAnimationFrame(() => { scrollQueued = false; onScroll(); }); }, { passive: true });
addEventListener("hashchange", route);
route();
holdHiddenMotion();
})();
