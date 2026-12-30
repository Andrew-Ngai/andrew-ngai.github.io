// How sure each drawing is, and which source backs which part of it.
// Each chip lists its sources as [key, parts], where parts are letters:
//   l  the layout: how many dies and memory stacks, and where they sit
//   m  the memory: capacity, type, bandwidth
//   s  the silicon: transistors, process, die size
//   p  power, and how many chips act as one machine
//   t  the story: the caption, the role, the name

export const SURE = {
  seen: { n: "Matches photos", d: "The maker or a teardown has shown the package. The number of dies and memory stacks, and where they sit, follow those pictures. Sizes are close, not exact." },
  specs: { n: "From the specs", d: "The maker has published how many dies and stacks there are, but I haven’t matched the layout to a clear photo. Placement follows the usual arrangement." },
  inferred: { n: "Partly inferred", d: "Only totals are public, like 96 GB of HBM. Stack counts, die sizes or the board are worked out from those, or drawn generic." },
  outline: { n: "Announced only", d: "Not shipping yet, or never shown. Drawn in dashed outline from what’s been said, or as a placeholder." }
};

export const PARTS = [["l", "The layout"], ["m", "Memory"], ["s", "The silicon"], ["p", "Power and scale"], ["t", "The story"]];

// sources found for this page, on top of the ones in data.js
export const MORE = {
  nvHopper: ["NVIDIA, Hopper architecture: 80 billion transistors on TSMC 4N, in H100 and H200", "https://www.nvidia.com/en-in/data-center/technologies/hopper-architecture/"],
  nvHopperBlog: ["NVIDIA, Hopper architecture in depth (Mar 2022)", "https://developer.nvidia.com/blog/nvidia-hopper-architecture-in-depth/"],
  h100Toms: ["Tom’s Hardware on H100: six HBM sites, one a dummy", "https://www.tomshardware.com/news/nvidia-hopper-h100-gpu-revealed-gtc-2022"],
  nvAmpereBlog: ["NVIDIA, Ampere architecture in depth (May 2020)", "https://developer.nvidia.com/blog/nvidia-ampere-architecture-in-depth"],
  a100Toms: ["Tom’s Hardware on A100: six HBM2 sites, five in use", "https://www.tomshardware.com/news/nvidia-ampere-A100-gpu-7nm"],
  a100CB: ["ComputerBase on GA100: 826 mm², one stack switched off", "https://www.computerbase.de/2020-05/nvidia-ga100-ampere/"],
  t4TPU: ["TechPowerUp, Tesla T4: TU104, 545 mm², 256-bit GDDR6", "https://www.techpowerup.com/gpu-specs/tesla-t4.c3316"],
  t4Brief: ["NVIDIA, T4 product brief", "https://nvidia.com/content/dam/en-zz/Solutions/Data-Center/tesla-t4/t4-tensor-core-product-brief.pdf"],
  l40sSTH: ["ServeTheHome on L40S: AD102, 608 mm², 384-bit GDDR6", "https://www.servethehome.com/?p=71483"],
  l40TPU: ["TechPowerUp, L40: the same AD102 die", "https://techpowerup.com/gpu-specs/l40.c3959"],
  nvBlackwell: ["NVIDIA, Blackwell architecture", "https://www.nvidia.com/en-us/data-center/technologies/blackwell-architecture/"],
  b200AT: ["AnandTech on Blackwell going to two dies (Mar 2024)", "https://web.archive.org/web/2024/https://www.anandtech.com/show/21310"],
  b200TI: ["TechInsights, B200 floorplan analysis", "https://www.techinsights.com/blog/nvidia-blackwell-b200-processor-floorplan-analysis"],
  b200IEEE: ["IEEE Spectrum on B200’s 1,600 mm² of silicon", "https://spectrum.ieee.org/nvidia-blackwell"],
  nvH200: ["NVIDIA, H200 specs", "https://nvidia.com/h200"],
  h200STH: ["ServeTheHome on H200: six stacks, likely 24 GB each", "https://www.servethehome.com/nvidia-h200-launched-with-141gb-of-hbm3e-at-sc23/"],
  h200AT: ["AnandTech on H200: a 6,144-bit bus, all six stacks on", "https://web.archive.org/web/2024/https://www.anandtech.com/show/21136/nvidia-at-sc23-h200-accelerator-with-hbm3e-and-jupiter-supercomputer-for-2024"],
  b300Blog: ["NVIDIA, inside Blackwell Ultra: eight 12-high stacks", "https://developer.nvidia.com/blog/inside-nvidia-blackwell-ultra-the-chip-powering-the-ai-factory-era"],
  b300Reg: ["The Register on Blackwell Ultra’s 12-high stacks", "https://www.theregister.com/2025/03/18/nvidia_blackwell_ultra/"],
  b300TomsHC: ["Tom’s Hardware on Blackwell Ultra’s CoWoS-L package", "https://www.tomshardware.com/pc-components/gpus/nvidia-shares-blackwell-ultras-secrets-nvfp4-boost-detailed-and-pcie-6-0-support"],
  rubinTpuSC: ["TechPowerUp, the Vera Rubin superchip pictured (Oct 2025)", "https://www.techpowerup.com/342380/nvidias-vera-rubin-superchip-system-pictured-for-the-first-time"],
  rubinIgor: ["Igor’s Lab: two compute dies, eight stacks, one or two I/O chiplets", "https://www.igorslab.de/en/ruby-vera-and-the-1800-watt-question-nvidia-shows-its-future-and-sets-for-the-next-ki-storm/"],
  rubinSTH: ["ServeTheHome on Rubin at CES 2026", "https://www.servethehome.com/?p=94300"],
  ultraIgor: ["Igor’s Lab: reports that Rubin Ultra may shrink to two dies", "https://www.igorslab.de/en/nvidia-rubin-ultra-four-die-scrapped-reversal/"],
  lpxReg: ["The Register’s LPX deep dive: SRAM only, made at Samsung", "https://www.theregister.com/2026/03/19/nvidia_lpx_deep_dive/"],
  lpxIEEE: ["IEEE Spectrum on Groq 3: 500 MB of SRAM, no HBM", "https://spectrum.ieee.org/nvidia-groq-3"],
  cdna3: ["AMD, CDNA 3 white paper: eight XCDs on four I/O dies", "https://www.amd.com/content/dam/amd/en/documents/instinct-tech-docs/white-papers/amd-cdna-3-white-paper.pdf"],
  mi300IEEE: ["IEEE Spectrum on MI300’s 3D stacking", "https://spectrum.ieee.org/amd-mi300"],
  mi455Reg: ["The Register: MI455X shown at CES with twelve HBM4 stacks", "https://www.theregister.com/2026/01/07/mi500x_amd_ai/"],
  mi455STH: ["ServeTheHome, MI455X deep dive: six stacks per fabric die", "https://www.servethehome.com/amd-instinct-mi455x-deep-dive-cdna-5-marks-the-next-era-of-instinct/5/"],
  mi455Heise: ["heise on MI455X: I/O chiplets above and below the compute", "https://heise.de/-11133190"],
  mi455TPU: ["TechPowerUp on CDNA 5: 8 XCDs, 2 I/O dies, 2 fabric dies", "https://www.techpowerup.com/351006/"],
  mi455STH2: ["ServeTheHome, MI455X on display at CES 2026", "https://www.servethehome.com/amds-epyc-venice-instinct-mi455x-helios-hardware-on-display-for-first-time-at-ces-2026/"],
  gaudi3WP: ["Intel, Gaudi 3 technical paper", "https://www.presidio.com/wp-content/uploads/2025/06/gaudi-3-ai-accelerator-white-paper.pdf"],
  gaudi3HC: ["Intel at Hot Chips 2024 on Gaudi 3", "https://www.hc2024.hotchips.org/assets/program/conference/day1/60_HC2024.Intel.RomanKaplan.Gaudi3-0826.pdf"],
  gaudi3STH: ["ServeTheHome, Gaudi 3 in hand beside Gaudi 2", "https://www.servethehome.com/this-is-intel-gaudi-3-the-new-128gb-hbm2e-ai-chip-in-the-wild-intel-vision-2024/"],
  gaudiNP: ["The Next Platform: Gaudi 2’s six stacks, Gaudi 3’s eight", "https://www.nextplatform.com/ai/2024/04/09/with-gaudi-3-intel-can-sell-ai-accelerators-to-the-pytorch-masses/1640695"],
  tpu7NP: ["The Next Platform on Ironwood: two chiplets, four stacks a side", "https://www.nextplatform.com/2025/04/09/with-ironwood-tpu-google-pushes-the-ai-accelerator-to-the-floor/"],
  tpu7HC: ["Google at Hot Chips 2025 on Ironwood", "https://hc2025.hotchips.org/assets/program/conference/day2/61_Google_Ironwood-Final.pdf"],
  tpu7Blog: ["Google Cloud, inside the Ironwood stack", "https://cloud.google.com/blog/products/compute/inside-the-ironwood-tpu-codesigned-ai-stack"],
  tpuV4paper: ["Jouppi et al., TPU v4 (ISCA 2023)", "https://arxiv.org/abs/2304.01433"],
  tpuV4HC: ["Google at Hot Chips 2023 on TPU v4", "https://hc2023.hotchips.org/assets/program/conference/day2/ML%20training/HC2023.Session5.ML_Training.Google.Norm_Jouppi.Andy_Swing.Final_2023-08-25.pdf"],
  tpuLessons: ["Jouppi et al., ten lessons from three TPU generations (2021)", "https://www.cs.cmu.edu/~18742/papers/Jouppi2021.pdf"],
  trn3Toms2: ["Tom’s Hardware: two chiplets, each tied to two of four stacks", "https://www.tomshardware.com/tech-industry/artificial-intelligence/amazon-launches-trainium3-ai-accelerator-competing-directly-against-blackwell-ultra-in-fp8-performance-new-trn3-gen2-ultraserver-takes-vertical-scaling-notes-from-nvidias-playbook"],
  trn3SA: ["SemiAnalysis, Trainium3 deep dive", "https://newsletter.semianalysis.com/p/aws-trainium3-deep-dive-a-potential"],
  maiaKlock: ["Glenn Lockwood’s notes on Maia 200: six stacks, from die photos", "https://glennklockwood.com/garden/processors/maia-200"],
  maiaSTH: ["ServeTheHome on Maia 200 at Hot Chips 2026", "https://www.servethehome.com/?p=104037"],
  a910STH: ["ServeTheHome on Ascend 910 at Hot Chips 2019", "https://www.servethehome.com/huawei-ascend-910-provides-a-nvidia-ai-training-alternative/"],
  a910HC: ["Huawei at Hot Chips 31 on Da Vinci and Ascend 910", "https://www.old.hotchips.org/hc31/HC31_1.11_Huawei.Davinci.HengLiao_v4.0.pdf"],
  a910Toms: ["Tom’s Hardware on Ascend 910 and 910B die shots", "https://www.tomshardware.com/tech-industry/artificial-intelligence/huaweis-homegrown-ai-chip-examined-chinese-fab-smic-produced-ascend-910b-is-massively-different-from-the-tsmc-produced-ascend-910"],
  a910AT: ["AnandTech live blog, Hot Chips 31: Ascend 910 at 350 W", "https://web.archive.org/web/2024/https://www.anandtech.com/show/14756"]
};

export const CITE = {
  /* ---- NVIDIA */
  p100: { sure: "seen", src: [["nvP100blog", "lsm"], ["nvP100", "mp"], ["nvNames", "t"]] },
  v100: { sure: "seen", src: [["nvV100toms", "ls"], ["nvV100", "mpt"], ["nvNames", "t"]] },
  t4: { sure: "specs", src: [["t4TPU", "lsm"], ["t4Brief", "mp"], ["nvT4", "p"], ["nvNames", "t"]] },
  a100: { sure: "seen", src: [["a100Toms", "lm"], ["nvAmpereBlog", "sl"], ["a100CB", "ls"], ["nvA100", "mp"], ["nvNames", "t"]] },
  l40s: { sure: "specs", src: [["l40sSTH", "smp"], ["l40TPU", "ls"], ["nvL40s", "mp"], ["nvNames", "t"]] },
  h100: { sure: "seen", src: [["h100Toms", "lmsp"], ["nvHopperBlog", "ls"], ["metaH100", "t"], ["nvNames", "t"]] },
  h200: { sure: "seen", src: [["h200STH", "lm"], ["h200AT", "m"], ["nvH200", "mp"], ["nvHopper", "st"], ["nvNames", "t"]] },
  b200: { sure: "seen", src: [["b200Toms", "lmsp"], ["b200AT", "ls"], ["b200TI", "s"], ["b200IEEE", "s"], ["nvBlackwell", "st"], ["nvNames", "t"]] },
  gb200: { sure: "seen", src: [["gb200", "lmp"], ["nvBlackwell", "s"], ["nvNames", "t"]] },
  b300: { sure: "seen", src: [["b300Blog", "lms"], ["b300TomsHC", "l"], ["b300Toms", "mp"], ["b300Reg", "m"], ["nvNames", "t"]] },
  vr: { sure: "seen", src: [["vrNvl", "lmpt"], ["rubinTom", "lmt"], ["rubinSA", "l"], ["rubinWcc", "s"], ["rubinTpu", "s"]] },
  rubin: { sure: "seen", src: [["rubinTpu", "ls"], ["rubinTpuSC", "lm"], ["rubinIgor", "lt"], ["rubinSA", "l"], ["rubinSTH", "s"], ["vrNvl", "mp"]] },
  rubinultra: { sure: "outline", src: [["roadmapToms", "lm"], ["roadmapHPC", "p"], ["kyberDecoder", "pt"], ["ultraIgor", "l"]] },
  feynman: { sure: "outline", src: [["roadmapToms", "l"], ["feynmanTT", "lt"]] },
  groq3: { sure: "specs", src: [["lpx", "mp"], ["lpxTom", "lst"], ["lpxReg", "l"], ["lpxIEEE", "m"], ["lpxWcc", "s"]] },
  /* ---- AMD */
  mi250x: { sure: "seen", src: [["mi250xHC", "ls"], ["mi250x", "mpt"]] },
  mi300x: { sure: "seen", src: [["cdna3", "ls"], ["mi300xToms", "lmspt"], ["mi300IEEE", "l"], ["mi300x", "mp"]] },
  mi325x: { sure: "seen", src: [["cdna3", "l"], ["mi325x", "msp"], ["mi325xReg", "mt"]] },
  mi355x: { sure: "seen", src: [["cdna4", "lst"], ["mi355x", "mpt"]] },
  mi455x: { sure: "seen", src: [["mi455STH2", "l"], ["mi455Reg", "lm"], ["mi455Heise", "l"], ["mi455STH", "m"], ["mi455Tom", "lst"], ["mi455TPU", "s"], ["mi455", "m"], ["helios", "p"]] },
  mi500: { sure: "outline", src: [["mi500HPC", "lt"], ["advAI26", "t"]] },
  /* ---- Intel */
  gaudi2: { sure: "specs", src: [["gaudiNP", "lm"], ["gaudiAT", "mps"], ["gaudi3Toms", "t"]] },
  gaudi3: { sure: "seen", src: [["gaudi3STH", "l"], ["gaudi3WP", "ls"], ["gaudi3HC", "lp"], ["gaudi3Toms", "lm"], ["gaudiAT", "smt"]] },
  crescent: { sure: "inferred", src: [["crescentToms", "lst"], ["crescentIntel", "m"], ["crescentTS", "mp"]] },
  jaguar: { sure: "outline", src: [["intelRoadmap", "t"]] },
  /* ---- Qualcomm */
  qai100: { sure: "inferred", src: [["qai100", "mp"], ["qai100AT", "lst"]] },
  ai200: { sure: "inferred", src: [["qcomAI200", "mt"], ["qcomDC", "p"], ["qcomToms", "m"]] },
  ai250: { sure: "outline", src: [["qcomAI200", "mt"], ["qcomDC", "p"]] },
  /* ---- Google */
  tpu1: { sure: "specs", src: [["tpu1", "lsmpt"], ["tpuWiki", "t"]] },
  tpu2: { sure: "inferred", src: [["tpuLessons", "lmt"], ["tpuWiki", "mps"]] },
  tpu3: { sure: "inferred", src: [["tpuV3", "mp"], ["tpuLessons", "lt"], ["tpuWiki", "p"]] },
  tpu4: { sure: "inferred", src: [["tpuV4", "mp"], ["tpuV4paper", "lsp"], ["tpuV4HC", "ls"], ["tpuWiki", "t"]] },
  tpu5e: { sure: "inferred", src: [["tpuV5e", "mpt"]] },
  tpu5p: { sure: "inferred", src: [["tpuV5p", "mpt"]] },
  tpu6e: { sure: "inferred", src: [["tpuV6e", "mpt"]] },
  tpu7: { sure: "seen", src: [["tpu7NP", "lm"], ["tpu7HC", "lmp"], ["tpu7Blog", "mp"], ["tpu7", "mpt"]] },
  tpu8t: { sure: "inferred", src: [["tpu8", "lmspt"], ["tpu8Tom", "mt"]] },
  tpu8i: { sure: "inferred", src: [["tpu8", "lmspt"], ["tpu8Tom", "mt"]] },
  /* ---- AWS */
  inf1: { sure: "inferred", src: [["inf", "mpt"], ["awsNP", "t"]] },
  trn1: { sure: "inferred", src: [["awsNP", "mpt"], ["trn2SA", "t"]] },
  inf2: { sure: "inferred", src: [["inf2Doc", "mp"], ["inf", "m"], ["trn2SA", "t"]] },
  trn2: { sure: "seen", src: [["trn2SA", "lt"], ["trn2", "ms"], ["trn2Aws", "mp"]] },
  trn3: { sure: "specs", src: [["trn3Toms2", "lms"], ["trn3Tom", "l"], ["trn3", "mp"], ["trn3SA", "pt"]] },
  trn4: { sure: "outline", src: [["trn4SA", "lm"], ["trn4Reg", "pt"], ["trn3", "m"]] },
  /* ---- Microsoft */
  maia100: { sure: "seen", src: [["maia100HC", "lmsp"], ["maia100TPU", "lmt"], ["maiaNP", "t"]] },
  maia200: { sure: "seen", src: [["maiaKlock", "lm"], ["maiaSTH", "lmp"], ["maia", "msp"], ["maiaDeep", "mt"]] },
  maia300: { sure: "outline", src: [["maia300SR", "lmp"], ["maia300NP", "lt"], ["maia300", "ms"]] },
  /* ---- Meta */
  mtia1: { sure: "specs", src: [["mtia1", "lmspt"], ["mtiaReg", "m"]] },
  mtia2: { sure: "specs", src: [["mtia2", "lmsp"], ["mtiaSTH", "l"], ["mtiaReg", "mt"]] },
  mtia300: { sure: "inferred", src: [["mtia", "lmt"], ["mtiaBB", "t"]] },
  mtia400: { sure: "specs", src: [["mtiaHeise", "l"], ["mtia", "lmpt"], ["mtiaHpc", "m"]] },
  mtia450: { sure: "outline", src: [["mtia", "lmpt"], ["mtiaBB", "t"]] },
  mtia500: { sure: "outline", src: [["mtia", "lmpt"], ["mtiaBB", "t"]] },
  /* ---- OpenAI */
  jalapeno: { sure: "seen", src: [["jalapeno", "lst"], ["jalDCD", "p"]] },
  jalapeno2: { sure: "outline", src: [["jalHH", "t"], ["jalapeno", "t"]] },
  /* ---- Tesla */
  dojo: { sure: "seen", src: [["dojoHPC", "lsmp"], ["dojoSA", "l"], ["dojoWiki", "t"], ["dojo3Toms", "t"]] },
  ai5: { sure: "inferred", src: [["ai5Wcc", "ls"], ["ai5Toms", "t"], ["ai5TR", "mt"]] },
  ai6: { sure: "outline", src: [["ai5Wcc", "t"], ["dojo3TPU", "t"]] },
  dojo3: { sure: "outline", src: [["dojo3TPU", "l"], ["dojo3Toms", "t"]] },
  /* ---- reported, never shown */
  baltra: { sure: "outline", src: [["baltraToms", "t"], ["baltraTR", "st"], ["bcmTT", "t"]] },
  xai: { sure: "outline", src: [["bcmTT", "t"]] },
  bytedance: { sure: "outline", src: [["bcmTT", "t"], ["asicToms", "t"], ["cambQ1", "t"]] },
  /* ---- Cerebras */
  wse1: { sure: "seen", src: [["wse1", "lsmp"], ["wseGens", "lsm"], ["wse2AT", "t"]] },
  wse2: { sure: "seen", src: [["wseGens", "lsmp"], ["wse2AT", "lsmt"]] },
  wse3: { sure: "seen", src: [["wseGens", "lsmp"], ["wse3NP", "lsmt"]] },
  wse3t: { sure: "seen", src: [["cerebras", "lms"], ["cerebrasSR", "mpt"], ["cerebrasSA", "l"]] },
  /* ---- inference upstarts */
  sn40l: { sure: "inferred", src: [["sn40l", "lmsp"], ["sn40lArx", "lmt"]] },
  sn50: { sure: "inferred", src: [["sn50", "t"], ["sn50HPC", "pt"]] },
  sohu: { sure: "inferred", src: [["etched", "mt"], ["etchedTT", "s"], ["etchedSacra", "t"]] },
  blackhole: { sure: "inferred", src: [["ttBH", "lmp"], ["ttGalaxy", "pt"]] },
  corsair: { sure: "seen", src: [["dmxTR", "lm"], ["dmxNS", "mt"]] },
  raptor: { sure: "outline", src: [["raptorNP", "lmst"], ["raptorSR", "p"]] },
  asimov: { sure: "outline", src: [["asimov", "mp"], ["asimovReg", "mt"], ["asimovSN", "s"], ["asimovJPR", "t"]] },
  /* ---- Huawei */
  ascend910: { sure: "seen", src: [["a910STH", "l"], ["a910HC", "lms"], ["a910Toms", "ls"], ["a910AT", "p"], ["cset910", "st"], ["gk910", "m"]] },
  ascend910b: { sure: "inferred", src: [["a910Toms", "ls"], ["cset910", "st"], ["ascend910B", "mp"]] },
  ascend910c: { sure: "specs", src: [["cm384SA", "lst"], ["cm384", "mp"], ["gk910", "m"]] },
  ascend950: { sure: "specs", src: [["ascendPic", "l"], ["ascend", "mp"], ["ascendTom", "m"], ["epochHuawei", "t"]] },
  ascend950dt: { sure: "specs", src: [["hwKeynote", "mp"], ["hwReg", "m"], ["epochHuawei", "t"]] },
  ascend960: { sure: "outline", src: [["hwReg", "mp"], ["hwToms26", "t"], ["hwNPO", "p"]] },
  ascend970: { sure: "outline", src: [["hwReg", "m"], ["hwToms26", "t"], ["hwRCR", "t"]] },
  /* ---- China's clouds */
  zhenwu810e: { sure: "inferred", src: [["zhenwuSCMP", "t"], ["zhenwuTF", "m"], ["zhenwuCX", "t"], ["zhenwuSMM", "t"]] },
  m890: { sure: "inferred", src: [["m890", "mt"]] },
  p800: { sure: "inferred", src: [["kunlunUDN", "m"], ["kunlunTMT", "p"], ["kunlunReuters", "t"]] },
  m100: { sure: "inferred", src: [["kunlunUDN", "t"], ["kunlunReg", "t"]] },
  /* ---- China's GPU makers */
  br100: { sure: "seen", src: [["birenHPC", "lsmp"], ["birenToms", "smt"]] },
  siyuan590: { sure: "inferred", src: [["cambTF", "m"], ["cambToms", "st"], ["cambTBC", "t"]] },
  siyuan690: { sure: "inferred", src: [["cambTF", "t"], ["cambToms", "st"]] },
  s5000: { sure: "inferred", src: [["mtS5000", "mpt"], ["mtS5000cn", "m"], ["cnGpuTF", "t"]] },
  c600: { sure: "inferred", src: [["metaxTF", "m"], ["metaxSCMP", "t"]] },
  /* ---- Korea */
  atommax: { sure: "specs", src: [["atomMax", "mp"], ["atomCC", "lms"], ["rebelJPR", "t"]] },
  rebel100: { sure: "specs", src: [["rebel", "lms"], ["rebelSyn", "lt"], ["rebelJPR", "t"]] },
  rngd: { sure: "specs", src: [["rngd", "mp"], ["rngdSTH", "lst"], ["furiosaNP", "t"]] },
  furiosa3: { sure: "outline", src: [["furiosa3", "mst"], ["furiosaNP", "t"]] }
};
