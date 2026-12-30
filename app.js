/* Misevane Studio UI — state, i18n, rendering. Engine logic lives
 * in engine.js; data in data/engine-data.js (generated). */
(function () {
  "use strict";
  var E = window.PF_ENGINE;
  var PF = window.PFEngine;
  var GEN = window.PFGenerate;
  PF.ensureDance(E); // 9th track (dance) rides in the JS engine until the data sync lands it
  var LINT_MAX = E.lint.checks.length + E.lint.functional.length;

  var I18N = {
    en: {
      kicker: "AI video prompt tool · Free · No sign-up",
      h1: "One line in, a shootable AI video prompt out",
      sub: "Write one idea, get a prompt ready to paste into Seedance / Kling / Veo / Sora. Free, no key needed.",
      proof1: "checklist score, verified by tests",
      proof2: "Seedance · Kling · Veo · Sora dialects",
      proof3: "polishing needs no key, runs locally",
      scJump: "See real films made with these prompts",
      shelfTitle: "Output shelf — see the finished work first",
      shelfSub: "Before you install anything: real production cases with measured evidence, the whole-film looks, and a live motion-catalog match computed by the engine itself. Everything on this shelf is generated from the open-source package data — no hand-typed numbers.",
      shelfCasesTitle: "Production cases · measured evidence",
      shelfLooksTitle: "Looks · one per film",
      shelfMotionTitle: "Motion catalog · a real match, computed by the engine",
      shelfSamplesTitle: "Samples · dance & beauty",
      sampleExpandHint: "Expand ↓",
      expandMore: "Show more ↓",
      collapseLess: "Show less ↑",
      sampleDanceTitle: "Dance replication · beat-synced",
      sampleDanceSub: "A viral dance rebuilt shot-for-shot: measured beats, a clean first frame, two generated segments stitched on the strong beat.",
      sampleBeautyTitle: "Beauty lock · clean first frame",
      sampleBeautySub: "The locked first frame behind the dance: refined features, catchlights and glam makeup held identical across every beat.",
      shelfPlaceholder: "Film still to come — metrics below are the measured production record",
      shelfWatch: "Watch the film ↓",
      shelfVerdict: "Evidence",
      shelfTemplates: "templates",
      shelfTechTitle: "Technique cards · machine-checkable shot recipes",
      shelfEasingsTitle: "Easings · named curves from the engine",
      shelfIdeaLab: "Probe idea",
      shelfShot: "Shot",
      shelfFill: "fill",
      shelfFallback: "fallback",
      scTitle: "Made with Misevane",
      scSub: "Real films generated from prompts built with this engine, then stitched and finished under the Forge workflow. Every number below was measured on the delivered file — seam deviation by scene detection, loudness by two-pass measurement. Pick one and run its exact one-line idea through the polisher above.",
      scIdeaLab: "One-line idea",
      scTry: "Try this prompt",
      step1: "1 · Pick a track",
      step2: "2 · Fine-tune",
      step2opt: "(genre pack, model, format)",
      step3: "3 · Your direction — one line is enough",
      ideaPh: "e.g. a boy rides a bicycle carrying a girl along the sea, Japanese fresh summer",
      charLabel: "Character lock (optional) — appearance + outfit, kept identical in every beat",
      charPh: "e.g. long black ponytail, cream cardigan, silver stud earring",
      dlgLabel: "Dialogue line (optional) — spoken on camera, lip-synced",
      dlgPh: "e.g. This mic costs less than lunch.",
      fsLabel: "Force sequence — where movement power starts",
      fsGround: "Ground first (feet → hips → torso → limbs)",
      fsWrist: "Wrist first (swordsman — hand leads)",
      fsBreath: "Breath first (gestures ride the exhale)",
      fsHips: "Hips first (the waist throws every gesture)",
      propLabel: "Signature prop @P01 (optional) — position-locked across shots",
      propPh: "e.g. red mug on the table corner, handle toward her",
      propFixed: "Prop stays fixed — never touched, same spot in every shot",
      shotSpecLabel: "Single-shot per-second spec",
      shotSpecBpmNote: "Leave empty for an assumed 120 BPM grid",
      danceStyleLabel: "Dance style",
      dsBallet: "Ballet-modern — flowing skirt, long lines",
      dsClassical: "Classical Chinese — water sleeves, waist-led spirals",
      dsKpop: "K-pop stage — sharp isolations, accent hits",
      dsLatin: "Latin — hip figure-eights, ruffle flare",
      tempoLabel: "Tempo — cuts land on the accents",
      tempoAuto: "Style default",
      tempoSlow: "Slow / lyrical",
      tempoMid: "Mid-tempo groove",
      tempoFast: "Fast / driving",
      go: "Polish my prompt",
      localNote: "polishing runs locally · nothing uploaded · no key needed",
      warnTitle: "Model-target warnings",
      outTitle: "Polished prompt — paste it into your generator",
      copy: "Copy prompt",
      dlTxt: "Download .txt",
      dlJson: "Download storyboard .json",
      dlFilm: "Download full film .json",
      contTitle: "Continue this film — next segment",
      contNote: "The next segment starts from this segment's final frame: same character (identity lock inherited word for word), same light, same axis, the cut action resumes and completes. When generating the next segment, feed the previous segment's final frame as the reference image (image-to-video) so the seam closes. Chain segments into a film of any length.",
      contDur: "Segment length",
      contSkip: "Time has passed (dissolve in)",
      contGo: "Generate next segment",
      importBtn: "Import a storyboard to continue",
      contPlaceholder: "What happens next? e.g. they stop at a small seaside café",
      segLabel: "Segment {n}",
      handoffTitle: "Take it to your generator",
      handoffNote1: "One tap copies this segment's prompt and opens the generator — paste, generate, done.",
      handoffNoteN: "Generate the segments in order. Each button copies that segment's prompt and opens the generator.",
      copyOpen: "Copy & open {site}",
      copySeg: "Copy seg {n}",
      copyAll: "Copy all {n} prompts",
      copiedSeg: "Segment {n} prompt copied — paste it in the generator.",
      copiedAll: "All {n} segment prompts copied, in order.",
      step_genFirst: "Generate segment 1 from its prompt (text-to-video).",
      step_saveFrame: "Save segment 1's final frame — it is the reference image that closes the seam.",
      step_genNext: "For each next segment: paste its prompt and set the previous segment's final frame as the first/reference frame (image-to-video).",
      step_stitch: "Stitch the segments in order. The cuts land mid-action by design, so the joins read as one motion.",
      step_genMore: "Want a longer film? Use \u201cContinue this film\u201d below — the next segment picks up from this one's final frame.",
      filmTotal: "film total {n}s",
      continuesFrom: "continues {snap}",
      contDone: "Segment {n} ready — seam contract clean.",
      seamTitle: "Seam connected",
      seamFrom: "from {snap} tail frame",
      seamLock: "character lock @C01 inherited",
      seamLight: "light inherited",
      seamAxis: "axis inherited",
      seamProp: "prop lock @P01 + state chain inherited",
      seamDance: "dance style, tempo and bar count inherited",
      seamRef: "Generate this segment image-to-video from the previous segment's final frame",
      seamBad: "Seam problem",
      seamLink: "seam",
      contImported: "Imported {n} segment(s) — continue from the last one below.",
      contBadFile: "That file is not a Misevane storyboard or film JSON.",
      copied: "Copied ✓",
      negTitle: "Negative field",
      copyNeg: "Copy negative field",
      negNote: "This model takes exclusions in a separate field, not inside the positive prompt.",
      shareTitle: "Share card",
      copyShare: "Copy share text for X",
      shareNote: "Screenshot the card, paste the text — your prompt advertises itself.",
      scoreTitle: "18-point checklist",
      narrTitle: "Gate N — narrative beats",
      narrVerdictPass: "The spine holds — one turn, a closed loop, every shot earns its place.",
      narrVerdictWarnings: "The story works, with warnings worth a look before you generate.",
      narrVerdictBlocked: "Blocked — the story spine has errors. Fix the findings below before generating.",
      narrVerdictNone: "This board has no narrative layer (pre-v1.7). Re-polish to rebuild it with a story spine.",
      narrShape: "Shape",
      shapeSpine: "story spine",
      shapeCircle: "story circle",
      shapeKisho: "kishōtenketsu (reframe)",
      shapeSingle: "single reversal",
      dimSpine: "spine",
      dimTurn: "turn",
      dimHook: "hook",
      dimCausality: "causality",
      narrClean: "No findings — spine, turn, hook and causality all hold.",
      narrRetell: "Stranger retell — compare against the finished film:",
      realTitle: "Gate R — realism & fake tells",
      realVerdictPass: "The process holds — contact, gradual build and check-and-adjust are all staged.",
      realVerdictWarn: "Mostly real, with fake tells worth fixing before you generate.",
      realVerdictBad: "This would read as fake — the process mechanics are missing. The repairs below are already in your prompt.",
      realPack: "Process pack",
      realPackGeneric: "generic process",
      realBefore: "Your raw line scored {n}/100 on realism.",
      realClean: "No fake tells — every applicable signal is present.",
      realNote: "The prompt stages the real activity's process — preparation, tool loading, contact, gradual build, check-and-adjust — so the generated clip moves the way a person who knows the craft would expect.",
      narrBeatLabel: "narrative beat",
      boardTitle: "Storyboard — shot grammar",
      grammarClean: "Storyboard grammar v2: clean — axis locked, every cut motivated, pacing follows the energy curve.",
      axisNote: "Top-down axis diagram: cameras stay on one side of the action axis (180° rule), so left/right never flips between generated segments. C01 travels left → right in every shot.",
      seamCut: "cut at {pct}% of the movement",
      overlap: "{n}% shared phase",
      beautyTag: "beauty close-up",
      insertTag: "insert",
      reactionTag: "reaction",
      reasonLabel: "why this cut",
      moveLabel: "camera move",
      eyelineLabel: "eyeline",
      transLabel: "transition in",
      propStateLabel: "prop @P01",
      choreoLabel: "choreography",
      genTitle: "Generate here — with your own API key",
      genNote: "Optional. Pick a provider, paste your own API key, and this page generates each segment for you — continuations automatically start from the previous segment's last frame. Your key is stored only in this browser (localStorage), separately per provider, and sent only to that provider when you press Generate. Misevane has no server and never sees it. Generation is billed by the provider to your account.",
      genKeyPh: "{hint} (kept on this device only)",
      genSaveKey: "Save key",
      genClearKey: "Remove",
      genKeySaved: "Key saved on this device (…{last4}). It is sent only to {provider} when you generate.",
      genKeyNone: "No key saved yet — generation buttons stay off until you add one.",
      genKeyBad: "That key looks too short — paste the full API key.",
      genGetKey: "Get a {provider} API key →",
      genBtn: "Generate segment {n}",
      genBtnAgain: "Generate again",
      genNeedKey: "Add your {provider} key above to generate",
      genQueued: "Queued on {provider}…",
      genQueuedPos: "Queued on {provider} — position {n}…",
      genRunning: "Generating… {time}",
      genDone: "Done — {model}, {dur}s{ref}",
      genRefUsed: ", started from the previous segment's last frame",
      genFailed: "Generation failed",
      genCancelled: "Cancelled",
      genCancel: "Cancel",
      genDownload: "Download video",
      genRefFallback: "Previous segment has no usable last frame yet, so this ran text-to-video. Generate in order for frame-chained seams.",
      genFirstHint: "Tip: generate segments in order — each continuation starts from the previous segment's last frame.",
      genErrNet: "Network problem reaching {provider}. Check the connection and try again.",
      genErrTimeout: "Still running on {provider} after 10 minutes — check your provider console for request {id}.",
      genBlockedTitle: "Vidu and Kling's official API can't run from a browser page",
      genBlockedNote: "Checked 2026-12-07: Vidu's API sends no CORS allow-origin header, so browsers block page calls; Kling's official API needs AK/SK secret-key signing (the secret would sit in page storage) and also blocks cross-origin calls. Use the copy-and-open route instead — it works exactly the same, just in their own web studio:",
      genBlockedCopy: "Copy segment {n} + open {site}",
      genSegMeta: "Segment {n} · {dur}s · {aspect}",
      modelTitle: "Model capability card",
      histTitle: "Recent polishes",
      histEmpty: "Nothing yet — your last 10 polishes stay in this browser only.",
      clearHist: "Clear history",
      howTitle: "How it works",
      howSub: "The engine rebuilds your line in five stages, then proves the result with a checklist. Same method as the open-source Misevane CLI — the site data is generated from the Python package, so the two never drift apart.",
      st1t: "Core theme", st1p: "Three tags fix the world: genre, light, realism level. Every later choice answers to them.",
      st2t: "Character, lights, flaws", st2p: "Who is in frame, every light named by position and colour, then the imperfection list. Lights come first because most defects are caused by light.",
      st3t: "Camera anchor", st3p: "A real camera body, lens, focal length and aperture — plus the camera's own imperfections: focus breathing, exposure drift, soft highlight roll-off.",
      st4t: "Camera rules", st4p: "One continuous shot, breath-like float, one slow move. Movement is a rule, not a vibe.",
      st5t: "Per-second beats", st5p: "Three beats chained by named snapshots (SNAP-00 → SNAP-03). Each action is cut at 33–50% of its movement and completed from the next viewpoint, so stitched segments read as one motion. The last beat ends quiet and held.",
      howCheck: "Then the checklist: 18 verifiable items — camera body, lens, focal length, imperfections, beats, movement rule, quiet ending, audio rule, text guardrail, aspect, camera imperfections, style exclusions, cut points, named negatives, end-state chain, no empty filler words, a composition anchor in the subject’s own shape, and the material-motion rule (moving matter moves; fast-cut stills ≤0.6s). Your raw line is scored too, so you can see exactly what was missing. Beside it sits Gate N, the narrative gate: every storyboard carries a story spine (want, obstacle, stakes, one turn, a mirrored opening/final image) and per-shot beat roles, and five deterministic rules score spine, turn, hook and causality 0–100 — dead shots and unclosed loops are flagged before you spend a generation. Gate R, the realism gate, stages the real activity's process (preparation, tool loading, contact, gradual build, check-and-adjust) and scores fake tells 0–100, repairing misses until the prompt would move the way a person who knows the craft expects. Finally, the dialect layer checks your target model's documented limits — duration windows, aspect support, character caps, negative-field rules — and warns instead of silently rewriting.",
      faqTitle: "Questions",
      q1: "Is it free? Do I need an API key?", a1: "Polishing is free and needs no key — the engine is deterministic template logic that runs entirely in your browser, so the same input always produces the same prompt. The optional Generate panel is the one exception: it uses your own API key (fal.ai, Volcengine Ark, Alibaba Bailian or MiniMax), stored only in this browser and sent only to the provider you picked when you press Generate. The provider bills your account per generation; Misevane has no server and never sees your key.",
      q2: "Is my idea uploaded anywhere?", a2: "Polishing uploads nothing — your idea, recent polishes and settings stay in this browser's local storage, clearable in one click. Only if you use the Generate panel does the prompt (and your API key, as an authorization header) go to the provider you chose, to run the generation you asked for.",
      q3: "Which generators does it target?", a3: "Seedance, Kling, Veo and Sora each get a dialect check against their documented input surface (checked 2026-12-06): duration windows, aspect support, prompt caps, and whether negatives belong in a separate field. Generic mode skips model-specific checks.",
      q4: "Can I use the output commercially?", a4: "The prompts are yours. The generator you paste them into has its own terms — check those for commercial use of the resulting video.",
      q5: "Why not just ask an LLM to write my prompt?", a5: "An LLM draft is a good start and an unreliable finish: it forgets the audio rule, invents durations the model cannot accept, and scores itself generously. This engine applies the same production checklist every time, verifies its own output item by item, and flags model-limit violations instead of hiding them.",
      q6: "What is the storyboard .json?", a6: "The same plan in Misevane's storyboard format: three shots with start/end states, snapshot ids, cut points, restrictions and per-shot narrative beats, plus the film's narrative spine. Feed it to the Misevane CLI for QC checklists, narrative-check, subtitles and batch work.",
      footBuilt: "Built on the open-source",
      ctaStart: "Start polishing — free", ctaGithub: "GitHub — star the engine", ctaPypi: "pip install misevane",
      footTag: "One line in, a shootable AI video prompt out — forged locally, scored honestly.",
      footProject: "Project", footResources: "Resources", footCommunity: "Community",
      footShelf: "Output shelf", footFilms: "Made with Misevane", footHow: "How it works", footFaq: "Questions",
      footIssues: "Issues & ideas", footReleases: "Releases", footStudioRepo: "Studio source",
      footLicense: "MIT license · fonts: Clash Display & Satoshi via Fontshare",
      before: "Your raw line scored {n} / {max} — every missing item below is now in the prompt.",
      beforeFull: "Your raw line already scores {n} / {max}.",
      restore: "restore",
      genericModel: "Generic mode: no model-specific checks. The five-stage prompt pastes into most generators as-is; pick a model above to validate duration, aspect and negative-field rules against its documented limits.",
      measured: "Limits checked",
      limits: "Hard limits",
      failures: "Known failure modes",
      route: "Routing",
      notes: "Dialect notes",
      durRange: "duration",
      aspects: "aspects",
      charCap: "prompt cap",
      negMode: "negatives",
      negSeparate: "separate field",
      negInline: "inline",
      noCap: "no documented cap",
      examples: "Try:",
      variantStd: "Standard", variantPov: "POV", variantTalk: "Talking head",
      seconds: "s",
      langBtn: "中文",
      zoneTools:"Tools",zoneMore:"More",entryGen:"Generate your own",entryGenSub:"One line in, a video or image prompt out",entryGenGo:"Start \u2192",entryPrompts:"Prompt library",entryPromptsSub:"25 ready-made prompts, copy and use",entryPromptsGo:"Browse \u2192",entryAtlas:"Reference library",entryAtlasSub:"2008 poses / outfits / portraits / accessories",entryAtlasGo:"Open \u2192",entryPose:"Pose reference",entryPoseSub:"Look up pose, outfit and portrait references",entryPoseGo:"Look up \u2192",proofN1:"25",proof1s:"ready-made prompts, copy and use",proofN2:"2008",proof2s:"self-generated reference images",proof3s:"prompt generation is free, no sign-up",miniFilms:"Watch films \u2193",
      themeSimple: "Simple",
      themeVivid: "Vivid",
      viewSimple: "Simple view", viewPro: "Pro view", foldTool: "Generate your own", foldToolSub: "One line in, a video / image prompt out", foldMore: "Learn more", foldMoreSub: "Films \u00b7 How it works \u00b7 Questions"
    },
    zh: {
      kicker: "AI 视频提示词工具 · 免费 · 不用注册",
      h1: "一句话，变成能直接拍的 AI 视频提示词",
      sub: "写一句想法，拿到能直接粘进 Seedance / Kling / Veo / Sora 的提示词。免费、不用 Key。",
      proof1: "清单满分，经测试验证",
      proof2: "Seedance · Kling · Veo · Sora 方言核查",
      proof3: "润色不需要 key，本地运行",
      scJump: "看看用这些提示词拍出的真片子",
      shelfTitle: "产出货架 — 先看成品，再决定装不装",
      shelfSub: "不用先装任何东西：真实制作案例带实测证据、全片 look、还有引擎当场算出的一份动效目录匹配表。货架上每个数字都由开源包数据同源生成，没有手填数。",
      shelfCasesTitle: "制作案例 · 实测证据",
      shelfLooksTitle: "全片 look · 一片一种",
      shelfMotionTitle: "动效镜头目录 · 引擎真实算出的一份匹配",
      shelfSamplesTitle: "样张 · 舞蹈与美女",
      sampleExpandHint: "展开更多 ↓",
      expandMore: "展开更多 ↓",
      collapseLess: "收起 ↑",
      sampleDanceTitle: "舞蹈复刻 · 节拍对齐",
      sampleDanceSub: "一条爆款舞蹈的逐拍重建：先量节拍，再生干净首帧，两段生成在强拍处拼接。",
      sampleBeautyTitle: "美女锁定 · 干净首帧",
      sampleBeautySub: "这支舞背后的锁定首帧：精致五官、眼神光与妆容在每一拍都保持一致。",
      shelfPlaceholder: "成片样张待补 — 下方指标为实测制作记录",
      shelfWatch: "看成片 ↓",
      shelfVerdict: "证据",
      shelfTemplates: "个模板",
      shelfTechTitle: "技法卡 · 可机检的镜头配方",
      shelfEasingsTitle: "缓动 · 引擎具名曲线",
      shelfIdeaLab: "探针选题",
      shelfShot: "拍",
      shelfFill: "待填",
      shelfFallback: "兜底",
      scTitle: "用 Misevane 做出的成片",
      scSub: "下面都是用这个引擎的提示词生成、再按 Forge 工作流拼接精修的真实成片。每个数字都实测过——接缝偏差用场景检测反查，响度用两遍测量。点任意一条，就能把它的原话一句话放进上面的润色器亲自跑一遍。",
      scIdeaLab: "一句话选题",
      scTry: "试试这条提示词",
      step1: "1 · 选赛道",
      step2: "2 · 微调",
      step2opt: "（题材包、模型、规格）",
      step3: "3 · 写下你的大致方向（一句话就够）",
      ideaPh: "例：小男孩骑自行车带着小女孩，背景海，日系，清爽感",
      charLabel: "角色锁定（可选）——外貌+服装，每个节拍保持一致",
      charPh: "例：黑色长马尾，奶油色针织开衫，银色耳钉",
      dlgLabel: "对白（可选）——出镜说出，自动对口型",
      dlgPh: "例：这支麦克风比一顿午饭还便宜。",
      fsLabel: "发力顺序——动作的力量从哪里开始",
      fsGround: "地面先行（脚 → 髋 → 躯干 → 四肢）",
      fsWrist: "腕先行（剑客——手带身随）",
      fsBreath: "呼吸先行（动作乘着呼气走）",
      fsHips: "髋先行（腰一拧，动作就出去了）",
      propLabel: "标志性道具 @P01（可选）——跨镜位置锁定",
      propPh: "例：桌角的红杯子，把手朝向她",
      propFixed: "道具全程固定——没人碰它，每镜都在原地",
      shotSpecLabel: "单镜头逐秒规格",
      shotSpecBpmNote: "留空按 120 BPM 假定网格",
      danceStyleLabel: "舞蹈风格",
      dsBallet: "芭蕾现代舞——长裙飘逸，线条舒展",
      dsClassical: "中国古典舞——水袖翻飞，腰带全身",
      dsKpop: "K-pop 舞台舞——卡点利落，重拍命中",
      dsLatin: "拉丁舞——髋部画八，裙摆甩开",
      tempoLabel: "节奏——切点落在重拍上",
      tempoAuto: "跟随风格默认",
      tempoSlow: "慢板抒情",
      tempoMid: "中速律动",
      tempoFast: "快板推进",
      go: "润色成专业提示词",
      localNote: "润色在本地运行 · 不上传 · 不需要 key",
      warnTitle: "模型目标警告",
      outTitle: "润色结果——直接粘贴到生成工具",
      copy: "复制提示词",
      dlTxt: "下载 .txt",
      dlJson: "下载分镜 .json",
      dlFilm: "下载整片 .json",
      contTitle: "续写这部片子 — 下一段",
      contNote: "下一段从这一段的最后一帧接着拍：同一人物（身份锁逐字继承）、同一光线、同一轴线，被切开的动作接着完成。生成下一段视频时，把上一段视频的最后一帧截图作为参考图喂进去（图生视频），接缝才严丝合缝。一段一段连起来，片子想多长就多长。",
      contDur: "本段时长",
      contSkip: "时间跳过了（叠化进入）",
      contGo: "生成下一段",
      importBtn: "导入分镜接着写",
      contPlaceholder: "接下来发生什么？比如：他们在海边小咖啡馆停下",
      segLabel: "第 {n} 段",
      handoffTitle: "送去生成器出片",
      handoffNote1: "点一下就复制本段提示词并打开生成器——粘贴、生成，完成。",
      handoffNoteN: "按顺序逐段生成。每个按钮都会复制对应段落的提示词并打开生成器。",
      copyOpen: "复制并打开 {site}",
      copySeg: "复制第 {n} 段",
      copyAll: "复制全部 {n} 段提示词",
      copiedSeg: "第 {n} 段提示词已复制——去生成器里粘贴即可。",
      copiedAll: "全部 {n} 段提示词已按顺序复制。",
      step_genFirst: "先用第 1 段提示词生成第一段（文生视频）。",
      step_saveFrame: "保存第 1 段的最后一帧——它是接上接缝的参考图。",
      step_genNext: "后续每段：粘贴该段提示词，并把上一段最后一帧设为首帧/参考图（图生视频）。",
      step_stitch: "按顺序拼接各段。切点按设计落在动作中途，接缝会读成一个连续动作。",
      step_genMore: "想做更长的片子？用下面的「续写这部片子」——下一段会接住本段的最后一帧。",
      filmTotal: "全片共 {n} 秒",
      continuesFrom: "接 {snap}",
      contDone: "第 {n} 段好了——接缝契约全部通过。",
      seamTitle: "接缝已接上",
      seamFrom: "接 {snap} 尾帧",
      seamLock: "人物锁 @C01 已继承",
      seamLight: "光线已继承",
      seamAxis: "轴线已继承",
      seamProp: "道具锁 @P01 与状态链已继承",
      seamDance: "舞蹈风格、节奏与小节数已继承",
      seamRef: "生成本段时：用上一段最后一帧做参考图（图生视频）",
      seamBad: "接缝有问题",
      seamLink: "接缝",
      contImported: "已导入 {n} 段——在下面接着写最后一段。",
      contBadFile: "这个文件不是 Misevane 的分镜或整片 JSON。",
      copied: "已复制 ✓",
      negTitle: "负面词字段",
      copyNeg: "复制负面词字段",
      negNote: "这个模型把排除项放在单独字段里，不要写进正向提示词。",
      shareTitle: "分享卡",
      copyShare: "复制 X 分享文案",
      shareNote: "截图这张卡、粘贴文案——你的作品自己给自己打广告。",
      scoreTitle: "18 项清单打分",
      narrTitle: "Gate N — 叙事节拍门",
      narrVerdictPass: "脊柱成立——一次转折、回路闭合，每一镜都有活干。",
      narrVerdictWarnings: "故事成立，有几条警告，生成前值得看一眼。",
      narrVerdictBlocked: "已阻断——故事脊柱有错误，先修下面几条再生成。",
      narrVerdictNone: "这块分镜没有叙事层（v1.7 之前）。重新润色即可带上故事脊柱。",
      narrShape: "形状",
      shapeSpine: "故事脊柱",
      shapeCircle: "故事圈",
      shapeKisho: "起承转合（重读）",
      shapeSingle: "单次反转",
      dimSpine: "脊柱",
      dimTurn: "转折",
      dimHook: "钩子",
      dimCausality: "因果",
      narrClean: "无发现——脊柱、转折、钩子、因果全部成立。",
      narrRetell: "陌生人复述——成片后拿这句话对：",
      realTitle: "Gate R — 真实感与假感筛查",
      realVerdictPass: "流程成立——接触、渐进累积、检查修正都已调度到位。",
      realVerdictWarn: "大体真实，有几处假感，生成前值得修。",
      realVerdictBad: "这样会显假——真实流程缺失。下面几条修复已经写进你的提示词。",
      realPack: "流程包",
      realPackGeneric: "通用流程",
      realBefore: "你的原稿真实感得分 {n}/100。",
      realClean: "无假感——所有适用信号齐全。",
      realNote: "提示词按真实活动的流程调度——准备、工具上载、接触、渐进累积、检查修正——让生成片段像懂行的人做出来的一样。",
      narrBeatLabel: "叙事节拍",
      boardTitle: "分镜 — 镜头语法",
      grammarClean: "分镜语法 v2：全部通过——轴线锁定、每个切点都有动机、节奏按能量曲线走。",
      axisNote: "俯视轴线图：所有机位都在动作轴线同一侧（180° 规则），独立生成的片段之间左右永远不翻。C01 每镜都从左向右行进。",
      seamCut: "在动作 {pct}% 处切",
      overlap: "{n}% 共享相位",
      beautyTag: "精美特写",
      insertTag: "插入镜头",
      reactionTag: "反应镜头",
      reasonLabel: "切的理由",
      moveLabel: "运镜",
      eyelineLabel: "视线",
      transLabel: "转场",
      propStateLabel: "道具 @P01",
      choreoLabel: "编舞",
      genTitle: "在这里生成——用你自己的 API key",
      genNote: "可选。选一家服务商、粘贴你自己的 API key，这一页就能逐段帮你生成——续写段会自动从上一段的尾帧开始。key 按服务商分别存在这个浏览器里（localStorage），只在你点「生成」时发给对应的服务商。Misevane 没有服务器，永远看不到它。生成费用由服务商直接从你的账号扣。",
      genKeyPh: "{hint}（只存在这台设备上）",
      genSaveKey: "保存 key",
      genClearKey: "移除",
      genKeySaved: "key 已存在这台设备上（…{last4}）。只有生成时才会发给 {provider}。",
      genKeyNone: "还没存 key——存好之前生成按钮不可用。",
      genKeyBad: "这个 key 看起来太短——请粘贴完整的 API key。",
      genGetKey: "去 {provider} 拿一个 API key →",
      genBtn: "生成第 {n} 段",
      genBtnAgain: "重新生成",
      genNeedKey: "先在上面存好 {provider} key 才能生成",
      genQueued: "已在 {provider} 排队…",
      genQueuedPos: "已在 {provider} 排队——前面还有 {n} 个…",
      genRunning: "生成中… {time}",
      genDone: "完成——{model}，{dur} 秒{ref}",
      genRefUsed: "，从上一段尾帧开始",
      genFailed: "生成失败",
      genCancelled: "已取消",
      genCancel: "取消",
      genDownload: "下载视频",
      genRefFallback: "上一段还没有可用的尾帧，这一段按文生视频跑了。按顺序生成，接缝才能用尾帧衔接。",
      genFirstHint: "提示：按顺序生成——每段续写都从上一段的尾帧开始。",
      genErrNet: "连不上 {provider}。检查网络后重试。",
      genErrTimeout: "在 {provider} 上跑了 10 分钟还没完——去服务商控制台看请求 {id}。",
      genBlockedTitle: "Vidu 和可灵官方 API 无法在网页里直连",
      genBlockedNote: "2026-12-07 实测：Vidu 的 API 不返回跨域许可头，浏览器会拦下网页调用；可灵官方 API 需要 AK/SK 密钥签名（密钥会暴露在页面存储里），且同样拦截跨域调用。改用「复制+打开」路线——效果一样，只是去它们自己的网页工作室生成：",
      genBlockedCopy: "复制第 {n} 段并打开 {site}",
      genSegMeta: "第 {n} 段 · {dur} 秒 · {aspect}",
      modelTitle: "模型能力卡",
      histTitle: "最近润色",
      histEmpty: "还没有——最近 10 条只保存在这个浏览器里。",
      clearHist: "清空历史",
      howTitle: "它怎么工作",
      howSub: "引擎用五段式重建你的一句话，再用清单证明结果。和开源 Misevane CLI 同一套方法——网站数据由 Python 包生成，两边永不漂移。",
      st1t: "核心主题", st1p: "三个标签定死世界：题材、光线、真实程度。后面每个选择都为它们服务。",
      st2t: "人物、光源、缺陷", st2p: "谁在画面里、每盏灯按位置和颜色点名、然后才是缺陷清单。光源在前，因为多数缺陷都由光造成。",
      st3t: "相机锚定", st3p: "真实相机机身、镜头、焦距、光圈——加上相机自身的缺陷：焦点呼吸、曝光漂移、高光柔和滚降。",
      st4t: "运镜规则", st4p: "一个连续镜头、呼吸感浮动、只做一次缓慢移动。运镜是规则，不是感觉。",
      st5t: "逐秒分镜", st5p: "三个节拍用命名快照衔接（SNAP-00 → SNAP-03）。每个动作在动作进程的 33–50% 处切开、由下一个视角完成，拼接后读作一个连续动作。最后一拍安静收尾、定格保持。",
      howCheck: "然后过清单：18 项可验证条目——相机机身、镜头、焦距、缺陷细节、分镜节拍、运镜规则、留白结尾、音频规则、文字护栏、画幅、相机缺陷、风格排除、动作切点、具名负面词、状态链、无空洞填充词、锚点须主体原生形状、材质决定动静（快切静帧≤0.6s）。你的原稿也会被打分，缺什么一眼看清。旁边还有叙事门 Gate N：每份分镜都带一条故事脊柱（欲望、障碍、赌注、一次转折、首尾镜像画面）和逐镜节拍角色，五条确定性规则给脊柱、转折、钩子、因果打 0–100 分——死镜和没闭合的回路，在你花生成次数之前就被标出来。真实感门 Gate R 按真实活动的流程调度（准备、工具上载、接触、渐进累积、检查修正），给假感打 0–100 分并修复缺项，让提示词像懂行的人做出来的一样。最后方言层按目标模型的官方限制核查——时长窗口、画幅支持、字数上限、负面词字段规则——只警告，不偷偷改写。",
      faqTitle: "常见问题",
      q1: "免费吗？需要 API key 吗？", a1: "润色免费，也不需要 key——引擎是确定性的模板逻辑，完全在你的浏览器里运行，同样的输入永远得到同样的提示词。唯一的例外是可选的「在这里生成」面板：它用你自己的 API key（fal.ai、火山方舟、阿里百炼或 MiniMax），key 只存在这个浏览器里，只在你点生成时发给你选的服务商。费用由服务商从你的账号扣；Misevane 没有服务器，永远看不到你的 key。",
      q2: "我的想法会被上传吗？", a2: "润色不上传任何内容——你的想法、最近润色和设置都只存在这个浏览器的本地存储里，一键可清。只有当你用「在这里生成」面板时，提示词（和作为授权头的 API key）才会发给你选的服务商，去跑你要求的那次生成。",
      q3: "针对哪些生成工具？", a3: "Seedance、Kling、Veo、Sora 各有一套方言核查，按其官方文档的输入面校验（2026-12-06 核对）：时长窗口、画幅支持、字数上限、负面词该放哪个字段。通用模式跳过模型专属核查。",
      q4: "产出可以商用吗？", a4: "提示词归你。你粘贴进去的生成工具另有自己的条款——成片商用请以那边的条款为准。",
      q5: "为什么不直接让大模型帮我写？", a5: "大模型起草快、收尾不可靠：会忘音频规则、编模型不支持的时长、给自己打分还宽松。这个引擎每次都执行同一套生产清单、逐项自检产出、把模型限制违规摆到台面上，而不是藏起来。",
      q6: "分镜 .json 是什么？", a6: "同一份计划的 Misevane 分镜格式：三个镜头，带首尾状态、快照编号、切点、限制清单和逐镜叙事节拍，外加全片的故事脊柱。可以喂给 Misevane CLI 做质检清单、叙事检查、字幕和批量处理。",
      footBuilt: "基于开源项目",
      ctaStart: "开始润色——免费", ctaGithub: "GitHub——给引擎点星", ctaPypi: "pip install misevane",
      footTag: "一句话进，可拍的 AI 视频提示词出——本地锻造，诚实打分。",
      footProject: "项目", footResources: "资源", footCommunity: "社区",
      footShelf: "产出货架", footFilms: "用 Misevane 拍的片", footHow: "工作原理", footFaq: "常见问题",
      footIssues: "反馈与想法", footReleases: "版本发布", footStudioRepo: "Studio 源码",
      footLicense: "MIT 许可 · 字体：Clash Display 与 Satoshi（Fontshare）",
      before: "你的原稿 {n} / {max}——下面缺的每一项，现在都补进提示词了。",
      beforeFull: "你的原稿已经 {n} / {max}。",
      restore: "恢复",
      genericModel: "通用模式：不做模型专属核查。五段式提示词可直接粘贴到多数生成工具；在上方选一个模型，可按其官方限制核查时长、画幅和负面词字段。",
      measured: "限制核对日期",
      limits: "硬限制",
      failures: "已知失败模式",
      route: "路由建议",
      notes: "方言要点",
      durRange: "时长",
      aspects: "画幅",
      charCap: "字数上限",
      negMode: "负面词",
      negSeparate: "单独字段",
      negInline: "写在提示词内",
      noCap: "无公开上限",
      examples: "试试：",
      variantStd: "标准", variantPov: "POV 第一视角", variantTalk: "口播",
      seconds: "秒",
      langBtn: "EN",
      zoneTools:"工具",zoneMore:"更多",entryGen:"自己生成",entryGenSub:"写一句话，生成视频或图片提示词",entryGenGo:"开始 \u2192",entryPrompts:"提示词库",entryPromptsSub:"25 条现成的，点开复制就能用",entryPromptsGo:"去挑 \u2192",entryAtlas:"参考图库",entryAtlasSub:"2008 条姿势 / 服装 / 人像 / 饰品",entryAtlasGo:"去看 \u2192",entryPose:"姿势参考台",entryPoseSub:"查姿势、服装、人像参考",entryPoseGo:"去查 \u2192",proofN1:"25 条",proof1s:"现成提示词，复制就用",proofN2:"2008 条",proof2s:"自家生成的参考图",proof3s:"生成提示词免费，不用注册",miniFilms:"看成片 \u2193",
      themeSimple: "素雅",
      themeVivid: "鲜活",
      viewSimple: "简洁版", viewPro: "专业版", foldTool: "自己生成", foldToolSub: "写一句话，生成视频 / 图片提示词", foldMore: "了解更多", foldMoreSub: "成片样张 \u00b7 怎么运作 \u00b7 常见问题"
    },
    // Partial JA dictionary: only keys translated so far; t() falls
    // back to EN for the rest. The language toggle is EN/ZH today —
    // these entries are ready for when JA joins the cycle.
    ja: {
      shotSpecLabel: "ワンショット秒刻み仕様",
      shotSpecBpmNote: "空欄の場合は 120 BPM の仮定グリッド"
    }
  };

  var REAL_ZH = {
    "prop contact stated": "道具接触已写明",
    "gradual build": "渐进累积",
    "check-and-adjust loop": "检查修正回路",
    "material behaviour": "材质行为",
    "symmetry completion": "双侧配平",
    "lived-in set detail": "布景有生活气",
    "light discipline": "光源纪律",
    "motion weight": "动作重量感",
    "split-screen wording": "分屏措辞（扣分）",
    "catalogue-perfect set": "陈列式完美布景（扣分）",
    "instant transformation": "瞬间变装（扣分）",
    "painted-on patch wording": "贴色块措辞（扣分）",
    "powder cloud from a matte puff": "哑光粉扑扬粉尘（扣分）"
  };
  var CHECK_ZH = {
    "real camera body named": "相机机身已锚定",
    "lens named": "镜头已命名",
    "focal length + aperture": "焦距与光圈",
    "imperfections described": "瑕疵细节已描述",
    "per-second / per-shot beats": "逐秒分镜节拍",
    "camera movement rule": "运镜规则",
    "empty / quiet ending": "留白结尾",
    "audio rule": "音频规则",
    "no-readable-text guardrail": "无可读文字护栏",
    "aspect ratio declared": "画幅已声明",
    "camera imperfections kept (focus/exposure/grain)": "相机缺陷保留（焦点/曝光/颗粒）",
    "style exclusions listed": "风格排除清单",
    "action cut points stated (non-final beats)": "动作切点已声明",
    "negatives named as elements, not instructions": "负面词具名而非命令句",
    "explicit end state + chained start state": "结束状态 + 起始状态链",
    "no empty aesthetic filler words": "无空洞审美填充词"
  };

  var MODELS = ["seedance", "kling", "veo", "sora", "generic"];
  var ASPECTS = ["16:9", "9:16", "1:1"];
  var DURATIONS = [5, 10, 15, 20];
  var VARIANTS = ["none", "pov", "talking-head"];

  var state = {
    lang: "en", trackId: "healing", genre: "healing", model: "seedance",
    aspect: "16:9", duration: 10, variant: "none",
    idea: "", character: "", dialogue: "",
    forceSequence: "ground", prop: "", propFixed: false,
    danceStyle: "ballet", tempo: "",
    singleShot: false, bpm: "120"
  };
  var lastResult = null;

  function t(k) { return (I18N[state.lang] && I18N[state.lang][k]) || I18N.en[k] || k; }
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  // ---- hash state ---------------------------------------------------------
  function readHash() {
    var h = location.hash.replace(/^#/, "");
    if (!h) return;
    var p = new URLSearchParams(h);
    if (p.get("lang")) state.lang = p.get("lang") === "zh" ? "zh" : "en";
    if (p.get("t") && E.tracks.some(function (x) { return x.id === p.get("t"); })) state.trackId = p.get("t");
    var trk = E.tracks.find(function (x) { return x.id === state.trackId; });
    state.genre = trk.genre; state.variant = trk.variant;
    if (p.get("g") && E.genres[p.get("g")]) state.genre = p.get("g");
    if (p.get("m") && MODELS.indexOf(p.get("m")) >= 0) state.model = p.get("m");
    if (p.get("a") && ASPECTS.indexOf(p.get("a")) >= 0) state.aspect = p.get("a");
    if (p.get("d") && DURATIONS.indexOf(+p.get("d")) >= 0) state.duration = +p.get("d");
    if (p.get("v") && VARIANTS.indexOf(p.get("v")) >= 0) state.variant = p.get("v");
    if (p.get("q")) state.idea = p.get("q").slice(0, 300);
    if (p.get("fs") && PF.forcePresets[p.get("fs")]) state.forceSequence = p.get("fs");
    if (p.get("pr")) state.prop = p.get("pr").slice(0, 120);
    if (p.get("pf") === "1") state.propFixed = true;
    if (p.get("ds") && PF.danceStyles[p.get("ds")]) state.danceStyle = p.get("ds");
    if (p.get("tp") && PF.danceTempos[p.get("tp")]) state.tempo = p.get("tp");
    if (p.get("ss") === "1") state.singleShot = true;
    if (p.get("bpm") && /^\d{2,3}$/.test(p.get("bpm"))) state.bpm = p.get("bpm");
  }
  function writeHash() {
    var p = new URLSearchParams();
    p.set("t", state.trackId); p.set("g", state.genre); p.set("m", state.model);
    p.set("a", state.aspect); p.set("d", state.duration); p.set("v", state.variant);
    p.set("lang", state.lang);
    if (state.idea && state.idea.length <= 200) p.set("q", state.idea);
    if (state.forceSequence && state.forceSequence !== "ground") p.set("fs", state.forceSequence);
    if (state.prop && state.prop.length <= 80) p.set("pr", state.prop);
    if (state.propFixed) p.set("pf", "1");
    if (state.danceStyle && state.danceStyle !== "ballet") p.set("ds", state.danceStyle);
    if (state.tempo) p.set("tp", state.tempo);
    if (state.singleShot) {
      p.set("ss", "1");
      if (state.bpm) p.set("bpm", state.bpm);
    }
    history.replaceState(null, "", "#" + p.toString());
  }

  // ---- history -------------------------------------------------------------
  var HKEY = "pf-studio-history-v1";
  function loadHistory() {
    try { return JSON.parse(localStorage.getItem(HKEY) || "[]"); } catch (e) { return []; }
  }
  function saveHistory(item) {
    try {
      var h = loadHistory().filter(function (x) {
        return !(x.idea === item.idea && x.trackId === item.trackId && x.model === item.model);
      });
      h.unshift(item);
      localStorage.setItem(HKEY, JSON.stringify(h.slice(0, 10)));
    } catch (e) { /* localStorage unavailable (some file:// contexts) */ }
  }
  function renderHistory() {
    var h = loadHistory();
    var ul = $("history");
    ul.innerHTML = "";
    $("histEmpty").classList.toggle("hidden", h.length > 0);
    $("clearHist").classList.toggle("hidden", h.length === 0);
    h.forEach(function (item) {
      var li = document.createElement("li");
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = PF.truncateWords(item.idea, 44);
      b.title = t("restore");
      b.onclick = function () {
        state.trackId = item.trackId; state.genre = item.genre; state.model = item.model;
        state.aspect = item.aspect; state.duration = item.duration; state.variant = item.variant;
        state.idea = item.idea; state.character = item.character || ""; state.dialogue = item.dialogue || "";
        state.forceSequence = item.forceSequence || "ground";
        state.prop = item.prop || ""; state.propFixed = !!item.propFixed;
        state.danceStyle = item.danceStyle || "ballet"; state.tempo = item.tempo || "";
        state.singleShot = !!item.singleShot;
        state.bpm = item.bpm === undefined ? "120" : String(item.bpm);
        syncInputs(); render(); polish(false);
      };
      var meta = document.createElement("span");
      meta.className = "meta";
      meta.textContent = item.score + "/" + LINT_MAX;
      li.appendChild(b); li.appendChild(meta);
      ul.appendChild(li);
    });
  }

  // ---- rendering -------------------------------------------------------------
  function chip(label, on, onclick, extraClass) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "chip" + (on ? " on" : "") + (extraClass ? " " + extraClass : "");
    b.textContent = label;
    b.onclick = onclick;
    return b;
  }

  function render() {
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph")));
    });
    $("langBtn").textContent = t("langBtn");
    $("footVer").textContent = "engine data: Misevane v" + E.source.version +
      " (" + E.source.commit + ")";

    var track = E.tracks.find(function (x) { return x.id === state.trackId; });
    var tracksEl = $("tracks");
    tracksEl.innerHTML = "";
    var TRACK_ICONS = {
      healing: '<path d="M12 20.5s-7.5-4.6-9.3-9.2C1.3 7.6 3.6 4.5 7 4.5c2 0 3.9 1.1 5 2.8 1.1-1.7 3-2.8 5-2.8 3.4 0 5.7 3.1 4.3 6.8C19.5 15.9 12 20.5 12 20.5z"/>',
      film: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M3 9.5h4M3 14.5h4M17 9.5h4M17 14.5h4"/>',
      product: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>',
      talking: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
      pov: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3.2"/>',
      explainer: '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2" transform="translate(-1 0)"/>',
      food: '<path d="M4 17h16M5 17a7 7 0 0 1 14 0M12 10V8M10 8h4M3 20h18"/>',
      kids: '<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9L12 3.5z"/>',
      dance: '<path d="M9.5 18.5V6l10-2.2V16"/><circle cx="6.8" cy="18.5" r="2.7"/><circle cx="16.8" cy="16" r="2.7"/><path d="M4.5 8.5c2-1.6 4.5-1.6 6.5 0"/>'
    };
    E.tracks.forEach(function (tr) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "track" + (state.trackId === tr.id ? " on" : "");
      var icon = TRACK_ICONS[tr.id] || TRACK_ICONS.film;
      b.innerHTML = '<span class="tic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + icon + '</svg></span><span class="tick">✓</span><b>' + esc(state.lang === "zh" ? tr.name_zh : tr.name_en) + "</b><span>" +
        esc(state.lang === "zh" ? tr.blurb_zh : tr.blurb_en) + "</span>";
      b.onclick = function () {
        state.trackId = tr.id; state.genre = tr.genre; state.variant = tr.variant;
        render(); writeHash();
      };
      tracksEl.appendChild(b);
    });
    makeExpandable(tracksEl, 6);

    var genresEl = $("genres");
    genresEl.innerHTML = "";
    E.genre_order.forEach(function (gname) {
      var member = track.members.indexOf(gname) >= 0;
      var label = state.lang === "zh" ? E.genres[gname].label_zh : gname;
      genresEl.appendChild(chip(label, state.genre === gname, function () {
        state.genre = gname; render(); writeHash();
      }, member ? "member" : ""));
    });

    var modelsEl = $("models");
    modelsEl.innerHTML = "";
    MODELS.forEach(function (m) {
      var label = m === "generic" ? (state.lang === "zh" ? "通用" : "Generic")
        : E.dialects[m].display.split(" (")[0];
      modelsEl.appendChild(chip(label, state.model === m, function () {
        state.model = m; render(); writeHash();
        if (lastResult) polish(false);
      }));
    });

    var specsEl = $("specs");
    specsEl.innerHTML = "";
    ASPECTS.forEach(function (a) {
      specsEl.appendChild(chip(a, state.aspect === a, function () {
        state.aspect = a; render(); writeHash();
      }));
    });
    DURATIONS.forEach(function (d) {
      specsEl.appendChild(chip(d + t("seconds"), state.duration === d, function () {
        state.duration = d; render(); writeHash();
      }));
    });
    VARIANTS.forEach(function (v) {
      var label = v === "none" ? t("variantStd") : v === "pov" ? t("variantPov") : t("variantTalk");
      specsEl.appendChild(chip(label, state.variant === v, function () {
        state.variant = v; render(); writeHash();
      }));
    });

    var exEl = $("examples");
    exEl.innerHTML = "";
    var lab = document.createElement("span");
    lab.className = "note"; lab.style.marginTop = "0"; lab.textContent = t("examples");
    exEl.appendChild(lab);
    track.examples.forEach(function (ex) {
      exEl.appendChild(chip(PF.truncateWords(ex, 38), false, function () {
        state.idea = ex; syncInputs(); polish(true);
      }));
    });

    $("danceOpts").classList.toggle("hidden", !(state.trackId === "dance" || state.genre === "dance"));

    renderHistory();
    renderShelf();
    renderShowcase();
    if (lastResult) renderResult();
  }

  // ---- showcase gallery: real films, measured QC, one-click retry --------
  var SHOWCASE = [
    {
      id: "closeup-selfie", vert: true,
      video: "assets/showcase/closeup-selfie.mp4",
      poster: "assets/showcase/closeup-selfie.jpg",
      title_en: "Front-Camera Close-Up Selfie — micro-flaw realism",
      title_zh: "前置怼脸自拍 — 微瑕真实感",
      idea: "vertical front-camera selfie video of a young adult woman with straight bangs and long straight hair in a white ribbed deep-U tee against a white wall: she starts at upper-body framing swaying her weight side to side with the phone held low, suddenly lifts the phone into an extreme face close-up (eyes, nose tip, coral-pink lips filling the frame, shy-to-teasing expression, lip press, gaze locked on lens, slight head tilt and blink), drops back to chest-up framing to brush her hair and turn her head, then lifts the phone close again with one extreme lower-face lip close-up; Douyin beauty-filter phone realism, soft brightened skin with micro-flaws only (clean fine texture, one faint small mole, no heavy freckles or redness, no plastic smoothing), fine grain in the shadows, motion smear and brief focus loss while lifting and lowering, focus breathing, exposure and white-balance drift, denoising smear and platform compression, handheld shake, no text, no watermark",
      idea_zh: "竖屏前置自拍：齐刘海长直发年轻女生穿白短袖罗纹深U领、白墙背景，开场上半身左右摆动重心、手机放低，突然拿起镜头怼脸（眼睛鼻尖粉珊瑚唇充满画面，娇羞与撩人之间切换，抿嘴锁镜头轻歪头轻眨眼），再放下退回胸以上拨发侧头，下一拍又猛地拿起怼脸，穿插一次极近下半脸嘴唇特写；抖音美颜滤镜真实手机前置感，皮肤微瑕（干净细腻只留一颗淡小痣，不满脸雀斑泛红、不塑料磨皮），暗部细颗粒，拿起放下怼脸拨发时动态拖影与暂失焦，对焦呼吸、曝光白平衡浮动、降噪涂抹、平台压缩块，手持晃动，禁止文字水印",
      trackId: "healing", genre: "healing", aspect: "9:16", duration: 10,
      chips_en: ["10.000s · 720×1280", "micro-flaw skin: clean + one faint mole", "face close-up / hair brush / lip close-up", "beauty filter + focus loss + compression"],
      chips_zh: ["10.000 秒 · 720×1280", "微瑕皮肤：干净 + 一颗淡小痣", "怼脸 / 拨发 / 嘴唇特写", "美颜滤镜 + 失焦拖影 + 压缩感"]
    },
    {
      id: "window-girl", vert: true,
      video: "assets/showcase/window-girl.mp4",
      poster: "assets/showcase/window-girl.jpg",
      title_en: "Window Sheer Curtains — casting lock + micro-flaw skin",
      title_zh: "窗边纱帘 — 定妆锁脸 + 微瑕皮肤",
      idea: "photorealistic handheld smartphone video, 9:16 vertical, soft natural daylight: a young adult East Asian woman with straight bangs and long straight dark brown hair, youthful soft round features, barely-there makeup, cream camisole top, sitting in front of sheer white curtains; start from a face close-up and smoothly pull back to a waist-up medium shot, gentle breeze sways the curtains and lifts a few fine hair strands, she blinks naturally, glances toward the soft window light, then looks back into the camera with a subtle genuine warm smile and tucks a stray strand behind her ear; micro-flaw skin only (clean fine texture, natural light and shadow, no moles, no freckles, no plastic smoothing), subtle handheld breathing and micro-sway, soft daylight highlights, no beauty filter, no slow motion, quiet indoor room tone with faint breeze, no music, no dialogue. Method: generate the casting still first to lock a youthful face, then image-to-video; no-bangs waves and heavy makeup read mature, and writing 'natural skin texture' alone makes models pile on freckles and redness",
      idea_zh: "逼真手持手机视频，9:16 竖屏，柔和自然日光：齐刘海长直深棕发年轻女生，清纯显小、脸部线条柔和圆润、几乎素颜淡妆，奶油色吊带上衣，坐在白色薄纱窗帘前；镜头从特写平稳后拉至腰部以上中景，微风吹动纱帘和几缕碎发，她自然眨眼、望向窗外柔光，再转回镜头淡淡温暖微笑、把散发别到耳后；皮肤只留微瑕（干净细腻、自然光影明暗，没有痣和雀斑、不塑料磨皮），轻微手持呼吸感与微幅晃动，柔和日光高光，无美颜滤镜感，无慢动作，安静室内环境音伴微弱风声，无音乐无对白。做法：先出定妆图锁定年轻长相再图生视频；无刘海大波浪加浓妆显成熟，只写「自然皮肤质感」会诱发模型堆雀斑泛红",
      trackId: "healing", genre: "healing", aspect: "9:16", duration: 10,
      chips_en: ["10.027s · 704×1248", "casting still first, face locked", "bangs + straight hair = youth", "micro-flaw skin, no freckle spam"],
      chips_zh: ["10.027 秒 · 704×1248", "先定妆图锁脸再图生视频", "齐刘海 + 长直发显年轻", "微瑕皮肤，不堆雀斑"]
    },
    {
      id: "carpet-selfie", vert: false,
      video: "assets/showcase/carpet-selfie.mp4",
      poster: "assets/showcase/carpet-selfie.jpg",
      title_en: "Carpet Side-Lying Selfie — dual reference, per-second storyboard",
      title_zh: "地毯侧躺自拍 — 双参考锁脸 + 逐秒分镜",
      idea: "16:9 landscape, 10s one take, front-camera selfie feel with light beauty smoothing: a young adult woman with straight bangs and long straight hair, clean barely-there makeup, low-saturation soft knit top, lying on her side on a light-grey coarse-woven carpet, head resting on the carpet, hair spread out over it, the edge and cushion of a white fabric sofa visible on one side; soft daytime natural light, no hard shadows, cool grey-white low-saturation grade; camera at floor height directly in front of her face, handheld selfie angle with slight shake, the phone-holding arm out of frame, face upright, face-shoulders-chest close framing. Per-second storyboard in three beats: 0–3s upper hand makes a downward V sign beside her chin, eyes on lens, lips slightly parted, one wink; 3–6.8s the hand moves to the side of her head, fingers combing through the hair spread on the carpet, calm expression, one wink; 6.8–10s hand returns beside the chin, downward V sign again, slight head movement, blink to finish. Background music only, no dialogue, no laughter. Method: dual reference direct generation — casting still plus a face-anchor crop from the same still, no first-frame image; face and outfit locked by the two references. Generated audio was near-silent (about −39.8 LUFS), loudness aligned in post to −15.1 LUFS, converted to 30fps, trimmed to exactly 10.000s. Negatives: face swap, outfit change, distorted features, wrong V-sign finger count, deformed fingers, extra arms, twisted limbs, flicker, low quality, watermark, subtitles",
      idea_zh: "16:9 横屏、10 秒一镜到底、手机前置自拍质感带轻微美颜磨皮：齐刘海长直发年轻女生，妆面干净几乎素颜，低饱和柔系针织短上衣，侧躺在浅灰色粗织地毯上，头枕地毯、头发铺散在地毯上，画面一侧露出白色布艺沙发边缘和坐垫；白天柔和自然光、无明显阴影，冷灰白色低饱和色调；镜头在地面高度、脸的正前方平视，手持自拍视角带轻微晃动，举手机的手臂不入镜，脸正向，脸、肩膀和胸口近景。逐秒分镜三段：0–3 秒上方那只手在下巴旁比朝下的耶，眼睛看镜头、嘴唇微张、眨一只眼；3–6.8 秒手移到头侧，手指插进铺在地毯上的头发里轻拨，表情平静、眨一只眼；6.8–10 秒手回到下巴旁再比朝下的耶，头轻轻动一下，眨眼收尾。全程背景音乐，没有台词、没有说话声、没有笑声。做法：双参考直接生整条——定妆图加从定妆图裁出的脸锚特写，不走首帧图，脸和服装靠双参考锁定。生成自带音轨极小（约 −39.8 LUFS），后期响度对齐到 −15.1 LUFS、转 30fps、裁到正好 10.000 秒。负面：换脸、服装变化、五官变形、V 字手势手指数量错误、手指畸形、多余手臂、肢体扭曲、画面闪烁、低清、水印、字幕",
      trackId: "healing", genre: "healing", aspect: "16:9", duration: 10,
      chips_en: ["10.000s · 1248×704 · 30fps", "dual reference: casting still + face-anchor crop", "V sign / hair comb / V sign, per-second beats", "audio −39.8 → −15.1 LUFS in post"],
      chips_zh: ["10.000 秒 · 1248×704 · 30fps", "双参考：定妆图 + 脸锚裁图", "比耶 / 摸头发 / 再比耶，逐秒分镜", "音轨 −39.8 → −15.1 LUFS 后期对齐"]
    },
    {
      id: "taipei-tea-street", vert: false,
      video: "assets/showcase/taipei-tea-street.mp4",
      poster: "assets/showcase/taipei-tea-street.jpg",
      title_en: "Taipei Tea-Market Street — four glances at four speeds",
      title_zh: "台北茶市街拍 — 四段回望速度差",
      idea: "4:3 landscape street snap, 268 frames at 30fps (8.933s), overcast just after rain on a riverside tea-market street with old Taipei character — red-brick arcades, dark wooden lattice windows, wet stone pavement, dark-green tea pavilion. One young adult woman with dense black waist-length straight hair and thin bangs, pure-white thin-strap square-neck camisole, washed jeans, fine black cords with a small cross pendant, white wired earphones, leopard-print scrunchie on the wrist twirling the cable. Four glances at clearly different speeds, hard cuts, third cut hidden in a brief overexposure: 0–1.73s slow turn from behind her shoulder under the eaves, profile first, eyes move before the head, chin tucked, gaze raised through the bangs; 1.73–3.47s walking toward camera most relaxed, smiling off to the side while fingers loop the earphone cable at her chest; 3.47–5.43s sudden spin from her back, hair sweeping across her face, eyes finding the lens cleanly while hair still flies outward, walking closer into overexposure, cut at peak brightness; 5.43–8.93s reverse angle, fast turn then slow, near shoulder to camera, body stopped while the head tilts and the face keeps approaching, ending on a close eye-contact hold. Bright Mandarin pop, no dialogue, no lip-sync. Method: frame-by-frame storyboard spec generated as one clip, post-aligned to exactly 960×720 / 30fps / 268 frames. Negatives: extra arms, necklace turning into cable, hair sticking to wrist, strap disappearing, readable signs, watermark, subtitles",
      idea_zh: "4:3 横屏真人街拍，30fps 共 268 帧（8.933 秒），阴天刚停雨的台北老城河岸茶市：红砖拱廊、深木格窗、湿石板路、深绿色茶亭。浓黑过腰长直发薄刘海年轻女生，纯白细肩带小方领短上衣、水洗牛仔裤、颈间细黑绳小十字坠、白色有线耳机、捻线手腕一团豹纹发圈。四次回望速度差明显，镜间硬切，第三刀藏在短促过曝里：0–1.73 秒镜头在她身后檐下起步，慢半拍回脸、先露侧脸眼珠先动头后转，低头隔着刘海抬眼；1.73–3.47 秒迎面走来最放松，微微笑着看向旁边，手指在胸前绕耳机线、手腕跟音乐轻动；3.47–5.43 秒从背影突然急转，长发扫过脸、眼睛从发丝里干净利落找到镜头，人已看镜头头发还在往外飞，靠近到过曝、亮度最高处切走；5.43–8.93 秒河边另一侧反打，先快后慢，只把近侧肩膀留给镜头，人停下头继续歪、脸继续挨近，结尾双眼近在眼前对视收住。明亮华语流行配乐，无对白、不对口型。做法：逐帧分镜稿直接生整条，后期对齐正好 960×720 / 30fps / 268 帧。负面：多余手臂、项链变成耳机线、头发黏住手腕、肩带消失、可读招牌、水印、字幕",
      trackId: "healing", genre: "healing", aspect: "4:3", duration: 9,
      chips_en: ["8.933s · 960×720 · 30fps · 268 frames", "four glances, four speeds", "earphone cable + leopard scrunchie + cross pendant", "third cut hidden in overexposure"],
      chips_zh: ["8.933 秒 · 960×720 · 30fps · 268 帧", "四段回望，速度差拉开", "耳机线 + 豹纹发圈 + 黑绳十字坠", "第三刀藏在过曝里"]
    },
    {
      id: "golden", vert: false,
      video: "assets/showcase/golden-hour-seaside.mp4",
      poster: "assets/showcase/golden-hour-seaside.jpg",
      title_en: "Golden-Hour Seaside — a 20s two-segment film",
      title_zh: "黄昏海边 — 20 秒双段成片",
      idea: "a boy rides a bicycle carrying a girl along the sea at golden hour, then at a cafe table their hands almost touch",
      idea_zh: "男孩骑车载着女孩沿海边走，黄昏时分；后来在咖啡桌边，两人的手差一点碰到",
      trackId: "healing", genre: "romance", aspect: "16:9", duration: 15,
      chips_en: ["20.000s", "seam deviation 0 frames", "−14.24 LUFS · TP −1.48", "50% action cut + J-cut sound bridge"],
      chips_zh: ["20.000 秒", "接缝偏差 0 帧", "−14.24 LUFS · 真峰 −1.48", "50% 动作切点 + J-cut 声桥"]
    },
    {
      id: "tibetan", vert: true,
      video: "assets/showcase/tibetan-girl.mp4",
      poster: "assets/showcase/tibetan-girl.jpg",
      title_en: "Tibetan Field Recordist — @C01 identity lock",
      title_zh: "西藏田野录音师 — @C01 身份锁",
      idea: "observational documentary: a Tibetan girl field recordist writes in a worn notebook inside a stone house, turns a recorder dial, then leaves the empty desk with its red light glowing",
      idea_zh: "观察式纪录片：西藏女孩田野录音师在石屋里写一本旧笔记本，拧录音机旋钮，最后离场，只剩空桌和一盏红灯",
      trackId: "film", genre: "documentary", aspect: "9:16", duration: 15,
      chips_en: ["15.000s · 720×1280", "seam deviation 0 frames", "−13.92 LUFS", "identity held: head turns, hand past face"],
      chips_zh: ["15.000 秒 · 720×1280", "接缝偏差 0 帧", "−13.92 LUFS", "转头、手过脸都不崩脸"]
    },
    {
      id: "anime", vert: false,
      video: "assets/showcase/seaside-anime.mp4",
      poster: "assets/showcase/seaside-anime.jpg",
      title_en: "Seaside Bike — anime, beauty close-up finale",
      title_zh: "海边骑行 — 动漫版，特写收尾",
      idea: "anime: a boy rides a bicycle carrying a girl along the sea in Japan in summer, a glass wind chime on the handlebar, seagulls overhead, ending on her face in close-up",
      idea_zh: "动漫：男孩骑车载着女孩沿日本海边走，夏日，车把挂着玻璃风铃，海鸥在头顶，最后推到她的脸部特写",
      trackId: "healing", genre: "healing", aspect: "16:9", duration: 15,
      chips_en: ["17.9s · 1920×1080", "bicycle mechanics frame-checked", "85mm beauty close-up", "two segments, one motion"],
      chips_zh: ["17.9 秒 · 1920×1080", "骑行机械逐帧核过", "85mm 精美特写", "双段拼成一个动作"]
    },
    {
      id: "mug", vert: false,
      video: "assets/showcase/mug-table.mp4",
      poster: "assets/showcase/mug-table.jpg",
      title_en: "The Fixed Mug — eyelines & props across 3 shots",
      title_zh: "固定杯子 — 三镜眼线与道具连续性",
      idea: "two people sit across a small cafe table talking in morning window light, a red mug fixed on the table corner between them and never touched",
      idea_zh: "两个人坐在小咖啡桌两侧聊天，晨光从窗边进来，一只红杯子固定在两人之间的桌角，全程没人碰它",
      trackId: "healing", genre: "romance", aspect: "16:9", duration: 15,
      chips_en: ["13.6s · 3 shots", "seam deviation ≤2 frames", "mug never moves, handle always to her", "180° axis held, eyelines carry"],
      chips_zh: ["13.6 秒 · 三镜", "接缝偏差 ≤2 帧", "杯子从未移动，把手始终朝她", "180° 轴线未破，眼线接得住"]
    },
    {
      id: "dance", vert: false,
      video: "assets/showcase/dance-elegant.mp4",
      poster: "assets/showcase/dance-elegant.jpg",
      title_en: "Elegant Dance — two segments, one gesture",
      title_zh: "优雅之舞 · 两段一势",
      idea: "an elegant woman dancing ballet-modern in a sunlit studio",
      idea_zh: "阳光舞蹈室里一位优雅的舞者",
      trackId: "dance", genre: "dance", aspect: "16:9", duration: 20,
      danceStyle: "ballet", tempo: "slow",
      chips_en: ["18.9s · 2 segments", "mid-gesture cut, pose continuous", "arabesque → beauty close-up", "−15.18 LUFS / TP −1.80"],
      chips_zh: ["18.9 秒 · 两段", "动作中途切点，姿态连续", "阿拉贝斯克 → 美颜特写", "−15.18 LUFS / TP −1.80"]
    },
    {
      id: "pose-spring", vert: false,
      video: "assets/showcase/pose-spring.mp4",
      poster: "assets/showcase/pose-spring.jpg",
      title_en: "Pose Desk Export — side-lying spring outfit, one take",
      title_zh: "姿势台导出 — 侧卧握踝·春季穿搭，一镜到底",
      idea: "a young woman with medium wolf-tail curls in a green knit cardigan and lace camisole lies on her side on a sofa, upper leg raised high holding her ankle, then turns her head to camera",
      idea_zh: "中长狼尾卷发女生穿绿色针织开衫配蕾丝吊带，侧卧沙发上抬腿握踝，随后转头看向镜头",
      trackId: "healing", genre: "healing", aspect: "16:9", duration: 10,
      chips_en: ["10.000s · 1280×720", "pose + outfit + portrait from the pose desk", "head-turn physiological order", "skin tone held, no face drift"],
      chips_zh: ["10.000 秒 · 1280×720", "姿势+服装+人像出自角色参考站合成台", "转头按生理顺序", "肤色稳定、不崩脸"]
    }
  ];

  // ---- output shelf: cases, looks, motion match (all from PF_ENGINE.shelf,
  // generated by tools/build_data.py from the Python package) -------------
  var shelfLang = null;
  function makeExpandable(el, limit) {
    if (!el) return;
    var old = el.parentNode.querySelector('.expandbtn[data-for="' + el.id + '"]');
    if (old) old.remove();
    el.classList.remove("clamped");
    if (el.children.length <= limit) return;
    var selHidden = false;
    for (var i = limit; i < el.children.length; i++) {
      if (el.children[i].classList && el.children[i].classList.contains("on")) selHidden = true;
    }
    if (!selHidden) el.classList.add("clamped");
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "expandbtn";
    btn.setAttribute("data-for", el.id);
    btn.textContent = selHidden ? t("collapseLess") : t("expandMore");
    btn.addEventListener("click", function () {
      var open = el.classList.toggle("clamped") === false;
      btn.textContent = open ? t("collapseLess") : t("expandMore");
    });
    el.after(btn);
  }

  function renderShelf() {
    var shelf = (window.PF_ENGINE && window.PF_ENGINE.shelf) || null;
    var casesEl = $("shelfCases"), looksEl = $("shelfLooks"),
        catsEl = $("shelfCats"), motionEl = $("shelfMotion");
    if (!shelf || !casesEl) return;
    if (shelfLang === state.lang && casesEl.children.length) return;
    shelfLang = state.lang;
    var zh = state.lang === "zh";

    casesEl.innerHTML = shelf.cases.map(function (c) {
      var media = c.poster
        ? "<img class=\"shelfimg\" loading=\"lazy\" src=\"" + c.poster + "\" alt=\"" + esc(c.title) + "\">"
        : "<div class=\"shelfph\">" + esc(t("shelfPlaceholder")) + "</div>";
      var metrics = Object.keys(c.metrics).slice(0, 4).map(function (k) {
        return "<span class=\"scchip\">" + esc(k) + ": " + esc(c.metrics[k]) + "</span>";
      }).join("");
      var watch = c.video
        ? "<a class=\"shelfwatch\" href=\"#showcase\">" + esc(t("shelfWatch")) + "</a>"
        : "";
      return "<article class=\"shelfcard\">" + media +
        "<h4>" + esc(c.title) + "</h4>" +
        "<p class=\"shelfverdict\"><span class=\"lab\">" + esc(t("shelfVerdict")) + "</span>" +
          esc(c.evidence_verdict) + "</p>" +
        "<div class=\"scchips\">" + metrics + "</div>" + watch + "</article>";
    }).join("");

    looksEl.innerHTML = shelf.looks.map(function (lk) {
      var p = lk.palette;
      return "<article class=\"lookcard\" style=\"background:" + p.bg + ";color:" + p.fg + "\">" +
        "<div class=\"looksw\"><span style=\"background:" + p.accent + "\"></span>" +
        "<span style=\"background:" + p.surface + "\"></span>" +
        "<span style=\"background:" + p.positive + "\"></span></div>" +
        "<h4>" + esc(lk.name) + "</h4><code>" + esc(lk.id) + "</code>" +
        "<p>" + esc(lk.description) + "</p></article>";
    }).join("");

    catsEl.innerHTML = shelf.categories.map(function (cat) {
      return "<span class=\"scchip\">" + esc(zh ? cat.label_zh : cat.id) +
        " · " + cat.count + " " + esc(t("shelfTemplates")) + "</span>";
    }).join("");

    var sample = shelf.motion_sample, table = sample.table;
    var rows = table.matches.map(function (m) {
      return "<tr><td>" + esc(t("shelfShot")) + " " + m.shot + " · " + esc(m.beat) + "</td>" +
        "<td><code>" + esc(m.template_id) + "</code></td>" +
        "<td>" + esc(m.category) + "</td>" +
        "<td>" + m.score + (m.fallback ? " · " + esc(t("shelfFallback")) : "") + "</td>" +
        "<td class=\"shelffill\">" + esc(t("shelfFill")) + ": " +
          esc((m.required_fields || []).join(", ")) + "</td></tr>";
    }).join("");
    motionEl.innerHTML =
      "<p class=\"scidea\"><span class=\"lab\">" + esc(t("shelfIdeaLab")) + "</span>" +
        esc(zh ? sample.idea_zh : sample.idea_en) + "</p>" +
      "<p class=\"shelflookline\">look: <code>" + esc(table.look) + "</code> · " +
        table.summary.shots + " shots · " + table.summary.fallbacks + " fallback · " +
        shelf.template_total + " " + esc(t("shelfTemplates")) + "</p>" +
      "<div class=\"shelftablewrap\"><table class=\"shelftable\">" + rows + "</table></div>";
    // Technique cards (v2.5): machine-checkable shot recipes from
    // PF_ENGINE.techniques (package data, generated — card bodies
    // stay in the package's English like case verdicts).
    var techEl = $("shelfTechniques");
    var techs = (window.PF_ENGINE && window.PF_ENGINE.techniques) || [];
    if (techEl) {
      techEl.innerHTML = techs.map(function (tc) {
        var summary = tc.beats ? tc.beats[0].rule
          : (tc.method || (tc.rules && tc.rules[0]) || "");
        var genres = (tc.genres || []).map(function (gn) {
          return "<span class=\"scchip\">" + esc(gn) + "</span>";
        }).join("");
        return "<article class=\"shelfcard\"><h4>" + esc(tc.name) + "</h4>" +
          "<code>" + esc(tc.id) + "</code>" +
          "<p>" + esc(summary) + "</p>" +
          "<div class=\"scchips\">" + genres + "</div></article>";
      }).join("");
      makeExpandable(techEl, 3);
    }

    // Named easings (v2.5): every curve the engine can stamp,
    // straight from motion_design.easings.
    var easeEl = $("shelfEasings");
    if (easeEl) {
      var easings = (window.PF_ENGINE.motion_design &&
        window.PF_ENGINE.motion_design.easings) || {};
      easeEl.innerHTML = Object.keys(easings).map(function (name) {
        return "<span class=\"scchip\"><code>" + esc(name) + "</code></span>";
      }).join("");
    }

    makeExpandable(casesEl, 3);
    makeExpandable(looksEl, 4);
  }

  var showcaseLang = null;
  function renderShowcase() {
    var grid = $("showcaseGrid");
    if (!grid) return;
    if (showcaseLang === state.lang && grid.children.length) return; // keep playing videos intact
    showcaseLang = state.lang;
    var zh = state.lang === "zh";
    grid.innerHTML = SHOWCASE.map(function (c, i) {
      var chips = (zh ? c.chips_zh : c.chips_en).map(function (x) {
        return "<span class=\"scchip\">" + esc(x) + "</span>";
      }).join("");
      return "<article class=\"sccard" + (c.vert ? " vert" : "") + "\">" +
        "<video controls preload=\"none\" playsinline poster=\"" + c.poster + "\" src=\"" + c.video + "\"></video>" +
        "<h3>" + esc(zh ? c.title_zh : c.title_en) + "</h3>" +
        "<p class=\"scidea\"><span class=\"lab\">" + esc(t("scIdeaLab")) + "</span>" +
          esc(zh ? c.idea_zh : c.idea) + "</p>" +
        "<div class=\"scchips\">" + chips + "</div>" +
        "<button class=\"btn primary sctry\" type=\"button\" data-case=\"" + i + "\">" +
          esc(t("scTry")) + " →</button>" +
        "</article>";
    }).join("");
    grid.querySelectorAll(".sctry").forEach(function (btn) {
      btn.onclick = function () { tryCase(SHOWCASE[+btn.getAttribute("data-case")]); };
    });
  }

  function tryCase(c) {
    var trk = E.tracks.find(function (x) { return x.id === c.trackId; });
    state.trackId = c.trackId;
    state.genre = c.genre;
    state.variant = trk ? trk.variant : "none";
    state.aspect = c.aspect;
    state.duration = c.duration;
    state.idea = c.idea;
    state.character = "";
    state.dialogue = "";
    state.forceSequence = c.forceSequence || "ground";
    state.prop = c.prop || "";
    state.propFixed = !!c.propFixed;
    state.danceStyle = c.danceStyle || "ballet";
    state.tempo = c.tempo || "";
    syncInputs();
    render();
    polish(true);
  }

  function syncInputs() {
    $("idea").value = state.idea;
    $("character").value = state.character;
    $("dialogue").value = state.dialogue;
    $("forceSeq").value = state.forceSequence;
    $("prop").value = state.prop;
    $("propFixed").checked = !!state.propFixed;
    $("danceStyle").value = state.danceStyle;
    $("tempo").value = state.tempo;
    $("singleShot").checked = !!state.singleShot;
    $("bpm").value = state.bpm;
    $("shotSpecOpts").classList.toggle("hidden", !state.singleShot);
  }

  function modelCardHtml() {
    if (state.model === "generic") return "<p>" + esc(t("genericModel")) + "</p>";
    var d = E.dialects[state.model];
    var c = d.capability;
    var dur = d.allowed_durations ? d.allowed_durations.map(function (s) { return s + "s"; }).join(" / ")
      : d.min_seconds + "–" + d.max_seconds + "s";
    var html = "<p><b>" + esc(d.display) + "</b> · " + esc(t("measured")) + " " + esc(c.measured) + "</p>";
    html += "<p><b>" + esc(t("limits")) + ":</b> " + esc(t("durRange")) + " " + esc(dur) +
      " · " + esc(t("aspects")) + " " + esc(d.aspects.join(", ")) +
      " · " + esc(t("charCap")) + " " + (d.max_prompt_chars ? d.max_prompt_chars : esc(t("noCap"))) +
      " · " + esc(t("negMode")) + " " + (d.negative_mode === "separate_field"
        ? esc(t("negSeparate")) + " (" + esc(d.negative_field) + ")" : esc(t("negInline"))) + "</p>";
    html += "<p><b>" + esc(t("notes")) + ":</b></p><ul>" +
      d.notes.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + "</ul>";
    html += "<p><b>" + esc(t("failures")) + ":</b></p><ul>" +
      c.failure_modes.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + "</ul>";
    html += "<p><b>" + esc(t("route")) + ":</b> " + esc(c.upgrade_to) + "</p>";
    return html;
  }

  // ---- storyboard visualization (grammar v2) -------------------------------
  var REASON_ZH = {
    new_information: "新信息进入", reaction: "需要反应", action_phase: "动作相位变化",
    thought_completion: "念头完成（眨眼点）", rhythm: "节奏拍点", eyeline: "视线需求"
  };
  var TRANS_ZH = {
    cut_in: "开场切入", j_cut: "J 切（声音先行）", l_cut: "L 切（声音延续）",
    match_cut: "匹配切", dissolve: "叠化", hard_cut: "硬切"
  };
  var BEAT_ZH = {
    Hook: "钩子", Setup: "交代", Build: "推进", Detail: "细节", Escalation: "升级",
    Turn: "转折", Reaction: "反应", Callback: "回环", Payoff: "兑现", Button: "收尾"
  };
  var ROLE_ZH = {
    hook: "钩子", setup: "铺垫", want: "欲望", attempt: "尝试",
    obstacle: "障碍", turn: "转折", payoff: "兑现", final_image: "收尾画面"
  };
  var CAUSAL_ZH = { therefore: "因此", but: "但是", and_then: "然后" };

  function renderBoard() {
    var b = lastResult.board;
    var zh = state.lang === "zh";
    $("boardSituation").textContent = b.situation;
    // Pacing bar: segment widths proportional to seconds.
    $("pacingBar").innerHTML = b.shots.map(function (s) {
      var w = (s.seconds / b.total_seconds * 100).toFixed(1);
      return "<div class=\"pseg" + (s.is_beauty_closeup ? " beauty" : "") + "\" style=\"width:" + w + "%\">" +
        "<span>" + esc(zh ? (BEAT_ZH[s.beat] || s.beat) : s.beat) + " · " + s.seconds + "s</span></div>";
    }).join("");
    // Shot cards with seam connectors between them.
    var html = "";
    b.shots.forEach(function (s, i) {
      if (i > 0) {
        var prev = b.shots[i - 1], cp = prev.cut_point;
        html += "<div class=\"seam\"><span class=\"seamline\"></span><span class=\"seamtxt\">" +
          esc(t("seamCut").replace("{pct}", cp.progress_pct)) + " · " +
          esc(t("overlap").replace("{n}", cp.action_overlap_pct)) + " · " +
          esc(cp.size_jump) + " · " + esc(prev.end_snapshot_id) +
          "</span><span class=\"seamline\"></span></div>";
      }
      var tags = "";
      if (s.is_beauty_closeup) tags += "<span class=\"tag beauty\">" + esc(t("beautyTag")) + "</span>";
      if (s.is_insert) tags += "<span class=\"tag\">" + esc(t("insertTag")) + "</span>";
      if (s.is_reaction) tags += "<span class=\"tag\">" + esc(t("reactionTag")) + "</span>";
      var reason = zh ? (REASON_ZH[s.cut_reason] || s.cut_reason) : s.cut_reason.replace(/_/g, " ");
      var trans = zh ? (TRANS_ZH[s.transition_in.type] || s.transition_in.type) : s.transition_in.type.replace(/_/g, " ");
      var propRow = "";
      if (s.start_prop_state && s.end_prop_state) {
        var ps = s.end_prop_state;
        propRow = "<dt>" + esc(t("propStateLabel")) + "</dt><dd>" + esc(ps.position) +
          " · " + esc(ps.holder) + " · " + esc(ps.condition) + "</dd>";
      }
      var choreoRow = "";
      if (s.choreography) {
        choreoRow = "<dt>" + esc(t("choreoLabel")) + "</dt><dd>bar " + s.choreography.bar +
          " · counts " + esc(s.choreography.counts) + " · accent " + s.choreography.accent_time_s + "s — " +
          esc(s.choreography.phrase) + "</dd>";
      }
      var narrRow = "";
      if (s.beat_role) {
        var roleLabel = zh ? (ROLE_ZH[s.beat_role] || s.beat_role) : s.beat_role.replace(/_/g, " ");
        var causalLabel = zh ? (CAUSAL_ZH[s.causal_link] || s.causal_link) : s.causal_link.replace(/_/g, " ");
        narrRow = "<dt>" + esc(t("narrBeatLabel")) + "</dt><dd>" + esc(roleLabel) +
          " · " + esc(s.value_name) + " " + esc(s.value_before) + " → " + esc(s.value_after) +
          " · " + esc(causalLabel) +
          (s.micro_reward ? " — " + esc(s.micro_reward) : "") + "</dd>";
      }
      html += "<div class=\"shotcard" + (s.is_beauty_closeup ? " beauty" : "") + "\">" +
        "<div class=\"shothead\"><span class=\"sizebadge\">" + esc(s.shot_size) + "</span>" +
        "<b>" + esc(zh ? (BEAT_ZH[s.beat] || s.beat) : s.beat) + "</b>" +
        "<span class=\"shottime\">" + s.start + "–" + s.end + "s</span>" + tags + "</div>" +
        "<p class=\"verb\">" + esc(s.verb_task) + "</p>" +
        "<dl class=\"shotkv\">" +
        "<dt>" + esc(t("moveLabel")) + "</dt><dd>" + esc(s.move_spec.move) + " — " + esc(s.move_spec.start) + " → " + esc(s.move_spec.end) + " (" + esc(s.move_spec.speed) + ")</dd>" +
        "<dt>" + esc(t("eyelineLabel")) + "</dt><dd>" + esc(s.eyeline) + "</dd>" +
        "<dt>" + esc(t("transLabel")) + "</dt><dd>" + esc(trans) + (s.transition_in.audio_offset_s ? " +" + s.transition_in.audio_offset_s + "s" : "") + "</dd>" +
        "<dt>" + esc(t("reasonLabel")) + "</dt><dd>" + esc(reason) + "</dd>" +
        narrRow + propRow + choreoRow +
        "</dl></div>";
    });
    $("boardShots").innerHTML = html;
    // Axis diagram (top-down): subject on the axis, cameras on one side.
    var cx = 160, cy = 62, R = 78;
    var svg = "";
    svg += "<path d=\"M " + (cx - R) + " " + cy + " A " + R + " " + R + " 0 0 0 " + (cx + R) + " " + cy +
      "\" fill=\"rgba(255,138,61,.08)\" stroke=\"none\"/>";
    svg += "<line x1=\"16\" y1=\"" + cy + "\" x2=\"304\" y2=\"" + cy + "\" stroke=\"var(--mut)\" stroke-dasharray=\"5 4\" stroke-width=\"1\"/>";
    svg += "<text x=\"300\" y=\"" + (cy - 6) + "\" text-anchor=\"end\" class=\"axlbl\">axis</text>";
    svg += "<line x1=\"" + (cx - 52) + "\" y1=\"" + (cy - 16) + "\" x2=\"" + (cx + 52) + "\" y2=\"" + (cy - 16) +
      "\" stroke=\"var(--ember)\" stroke-width=\"2\" marker-end=\"url(#axarrow)\"/>";
    svg += "<defs><marker id=\"axarrow\" markerWidth=\"7\" markerHeight=\"7\" refX=\"5\" refY=\"2.5\" orient=\"auto\"><path d=\"M0,0 L6,2.5 L0,5 z\" fill=\"var(--ember)\"/></marker></defs>";
    svg += "<circle cx=\"" + cx + "\" cy=\"" + cy + "\" r=\"7\" fill=\"var(--ember)\"/>";
    svg += "<text x=\"" + cx + "\" y=\"" + (cy - 24) + "\" text-anchor=\"middle\" class=\"axlbl\">C01</text>";
    b.shots.forEach(function (s, i) {
      var th = s.camera_angle_deg * Math.PI / 180;
      var r = R - i * 16; // concentric radii so same-angle cameras stay visible
      var x = cx + r * Math.sin(th), y = cy + r * Math.cos(th);
      svg += "<line x1=\"" + x.toFixed(1) + "\" y1=\"" + y.toFixed(1) + "\" x2=\"" + cx + "\" y2=\"" + cy +
        "\" stroke=\"var(--line)\" stroke-width=\"1\"/>";
      svg += "<circle cx=\"" + x.toFixed(1) + "\" cy=\"" + y.toFixed(1) + "\" r=\"10\" class=\"camdot\"/>";
      svg += "<text x=\"" + x.toFixed(1) + "\" y=\"" + (y + 3.5).toFixed(1) + "\" text-anchor=\"middle\" class=\"camnum\">" + (i + 1) + "</text>";
      svg += "<text x=\"" + x.toFixed(1) + "\" y=\"" + (y + 24).toFixed(1) + "\" text-anchor=\"middle\" class=\"axlbl\">" +
        esc(s.shot_size) + " " + (s.camera_angle_deg >= 0 ? "+" : "") + s.camera_angle_deg + "°</text>";
    });
    $("axisSvg").innerHTML = svg;
    $("axisNote").textContent = t("axisNote");
    var gl = $("grammarLine");
    if (!b.grammar.problems.length) {
      gl.textContent = "✓ " + t("grammarClean");
      gl.className = "grammarline ok";
    } else {
      gl.textContent = "✗ " + b.grammar.problems.join("; ");
      gl.className = "grammarline no";
    }
  }

  // ---- film segments: continuation chain -----------------------------------
  var segments = [];
  var activeSeg = 0;
  var contDuration = 15;

  function filmTotal() {
    return segments.reduce(function (a, s) { return a + s.board.total_seconds; }, 0);
  }

  function renderSegbar() {
    var bar = $("segbar");
    if (segments.length < 2) { bar.classList.add("hidden"); bar.innerHTML = ""; }
    else {
      bar.classList.remove("hidden");
      bar.innerHTML = segments.map(function (s, i) {
        var cont = s.board.continuity;
        var link = cont
          ? "<span class=\"seamlink\" title=\"" + esc(t("seamFrom").replace("{snap}", cont.from_snapshot_id)) + "\">⛓ " +
            esc(cont.from_snapshot_id) + " " + esc(t("seamLink")) + "</span>"
          : "";
        return link + "<button class=\"chip segchip" + (i === activeSeg ? " on" : "") + "\" data-seg=\"" + i + "\" type=\"button\">" +
          esc(t("segLabel").replace("{n}", i + 1)) + " · " + s.board.total_seconds + "s" +
          (cont ? " · " + esc(t("continuesFrom").replace("{snap}", cont.from_snapshot_id)) : "") +
          "</button>";
      }).join("") + "<span class=\"note\">" + esc(t("filmTotal").replace("{n}", filmTotal())) + "</span>";
      bar.querySelectorAll(".segchip").forEach(function (btn) {
        btn.onclick = function () {
          activeSeg = parseInt(btn.getAttribute("data-seg"), 10);
          lastResult = segments[activeSeg];
          renderResult();
        };
      });
    }
    $("dlFilm").classList.toggle("hidden", segments.length < 2);
    renderHandoff();
    renderSeamBanner();
    renderContinuePanel();
    renderGen();
  }

  function renderHandoff() {
    var card = $("handoffCard");
    if (!segments.length) { card.classList.add("hidden"); return; }
    card.classList.remove("hidden");
    var seg = segments[activeSeg] || segments[0];
    var plan = PF.handoffPlan((seg.opts && seg.opts.model) || state.model, segments.length);
    $("handoffNote").textContent = plan.multi ? t("handoffNoteN") : t("handoffNote1");
    $("handoffBtns").innerHTML = plan.sites.map(function (s, i) {
      return "<button class=\"btn" + (i === 0 ? " primary" : "") + "\" data-site=\"" + esc(s.id) + "\" type=\"button\">" +
        esc(t("copyOpen").replace("{site}", s.label)) + "</button>";
    }).join("") + (plan.multi
      ? "<button class=\"btn\" id=\"copyAllSegs\" type=\"button\">" + esc(t("copyAll").replace("{n}", segments.length)) + "</button>"
      : "");
    $("handoffBtns").querySelectorAll("[data-site]").forEach(function (btn) {
      btn.onclick = function () {
        var site = plan.sites.filter(function (s) { return s.id === btn.getAttribute("data-site"); })[0];
        copyText(seg.text, null);
        $("handoffCopied").textContent = t("copiedSeg").replace("{n}", activeSeg + 1);
        if (site) window.open(site.url, "_blank", "noopener");
      };
    });
    var allBtn = $("copyAllSegs");
    if (allBtn) allBtn.onclick = function () {
      var all = segments.map(function (s, i) {
        return "--- Segment " + (i + 1) + " (" + s.board.total_seconds + "s) ---\n" + s.text;
      }).join("\n\n");
      copyText(all, null);
      $("handoffCopied").textContent = t("copiedAll").replace("{n}", segments.length);
    };
    $("handoffSegs").innerHTML = plan.multi ? segments.map(function (s, i) {
      return "<button class=\"chip" + (i === activeSeg ? " on" : "") + "\" data-copyseg=\"" + i + "\" type=\"button\">" +
        esc(t("copySeg").replace("{n}", i + 1)) + " · " + s.board.total_seconds + "s</button>";
    }).join("") : "";
    $("handoffSegs").querySelectorAll("[data-copyseg]").forEach(function (btn) {
      btn.onclick = function () {
        var i = parseInt(btn.getAttribute("data-copyseg"), 10);
        copyText(segments[i].text, null);
        $("handoffCopied").textContent = t("copiedSeg").replace("{n}", i + 1);
      };
    });
    $("handoffSteps").innerHTML = plan.steps.map(function (k) {
      return "<li>" + esc(t("step_" + k)) + "</li>";
    }).join("");
  }

  // ---- generation front door (BYOK, multi-provider) -----------------------
  // The user's own API key per provider lives only in localStorage
  // and is sent only to that provider's API host. Continuations
  // chain on the previous segment's last frame: Ark Seedance (and
  // fal Seedance) return it directly; other providers get an
  // in-browser canvas capture of the finished video's final frame.
  // Vidu and Kling's official API cannot be called from a browser
  // page (no CORS / secret-key signing — probed 2026-12-07), so
  // they get a copy-and-open route instead of a fake adapter.
  var GEN_PROVIDER_STORE = "pf-studio-gen-provider";
  var genJobs = {};
  var genProviderChoice = null;
  var genModelChoice = {};

  function genProvider() {
    if (!GEN || !GEN.PROVIDERS) return null;
    var id = genProviderChoice;
    if (!id) {
      try { id = localStorage.getItem(GEN_PROVIDER_STORE) || ""; } catch (e) { id = ""; }
    }
    if (!GEN.PROVIDERS[id]) id = "fal";
    return GEN.PROVIDERS[id];
  }
  function genProviderLabel(p) {
    return state.lang === "zh" ? (p.labelZh || p.label) : p.label;
  }
  function providerKey(p) {
    try { return localStorage.getItem(p.keyStore) || ""; } catch (e) { return ""; }
  }
  function genModelId(p) {
    var chosen = genModelChoice[p.id];
    if (chosen && p.models[chosen]) return chosen;
    if (p.id === "fal") return state.model === "kling" ? "kling" : "seedance";
    return Object.keys(p.models)[0];
  }
  function fmtElapsed(ms) {
    var s = Math.round((ms || 0) / 1000);
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }
  function genErrorText(job) {
    var p = GEN.PROVIDERS[job.providerId] || genProvider();
    var label = genProviderLabel(p);
    if (job.errorKind === "auth") return state.lang === "zh" ? p.authHintZh : p.authHintEn;
    if (job.errorKind === "network") return t("genErrNet").replace("{provider}", label);
    if (job.errorKind === "timeout") return t("genErrTimeout").replace("{provider}", label).replace("{id}", job.requestId || "?");
    return t("genFailed") + (job.error ? ": " + job.error : "");
  }
  function genStatusText(job) {
    if (!job) return "";
    var p = GEN.PROVIDERS[job.providerId] || genProvider();
    var label = genProviderLabel(p);
    if (job.status === "queued") {
      return job.queuePosition != null
        ? t("genQueuedPos").replace("{provider}", label).replace("{n}", job.queuePosition)
        : t("genQueued").replace("{provider}", label);
    }
    if (job.status === "running") return t("genRunning").replace("{time}", fmtElapsed(job.elapsedMs));
    if (job.status === "done") {
      return t("genDone").replace("{model}", job.modelLabel || "")
        .replace("{dur}", job.durationUsed || "")
        .replace("{ref}", job.refUsed ? t("genRefUsed") : "");
    }
    if (job.status === "failed") return genErrorText(job);
    if (job.status === "cancelled") return t("genCancelled");
    return "";
  }
  function updateGenStatus(i) {
    var el = $("genStatus-" + i);
    if (el) el.textContent = genStatusText(genJobs[i]);
  }

  function renderGen() {
    var card = $("genCard");
    if (!card) return;
    if (!GEN || !GEN.PROVIDERS || !segments.length) { card.classList.add("hidden"); return; }
    card.classList.remove("hidden");
    var p = genProvider();
    var label = genProviderLabel(p);
    var key = providerKey(p);
    var provEl = $("genProviders");
    provEl.innerHTML = "";
    Object.keys(GEN.PROVIDERS).forEach(function (id) {
      var prov = GEN.PROVIDERS[id];
      provEl.appendChild(chip(genProviderLabel(prov), p.id === id, function () {
        genProviderChoice = id;
        try { localStorage.setItem(GEN_PROVIDER_STORE, id); } catch (e) {}
        renderGen();
      }));
    });
    var modelsEl = $("genModels");
    modelsEl.innerHTML = "";
    Object.keys(p.models).forEach(function (id) {
      var m = p.models[id];
      modelsEl.appendChild(chip(m.label + " · " + m.priceNote, genModelId(p) === id, function () {
        genModelChoice[p.id] = id; renderGen();
      }));
    });
    var keyInput = $("genKey");
    keyInput.placeholder = t("genKeyPh").replace("{hint}", p.keyHint || label);
    $("genKeyStatus").textContent = key
      ? t("genKeySaved").replace("{last4}", key.slice(-4)).replace("{provider}", label)
      : t("genKeyNone");
    $("genClearKey").classList.toggle("hidden", !key);
    var getKey = $("genGetKeyLink");
    getKey.href = p.keyUrl;
    getKey.textContent = t("genGetKey").replace("{provider}", label);
    $("genCostText").textContent = state.lang === "zh" ? p.costZh : p.costEn;
    var html = "";
    if (segments.length > 1) html += "<p class=\"note\">" + esc(t("genFirstHint")) + "</p>";
    segments.forEach(function (seg, i) {
      var job = genJobs[i];
      var running = job && (job.status === "queued" || job.status === "running");
      var notes = [];
      try {
        notes = GEN.buildSubmitFor(p.id, genModelId(p), {
          prompt: seg.text, aspect: (seg.opts && seg.opts.aspect) || state.aspect,
          duration: seg.board.total_seconds,
          imageUrl: i > 0 ? "reference" : undefined
        }).notes;
      } catch (e) { notes = []; }
      html += "<div class=\"genseg\">" +
        "<div class=\"genseghead\"><b>" + esc(t("genSegMeta")
          .replace("{n}", i + 1).replace("{dur}", seg.board.total_seconds)
          .replace("{aspect}", (seg.opts && seg.opts.aspect) || state.aspect)) + "</b></div>" +
        notes.map(function (n) { return "<p class=\"note gennote\">" + esc(n) + "</p>"; }).join("") +
        "<div class=\"genactions\">" +
        "<button class=\"btn primary genbtn\" type=\"button\" data-gen=\"" + i + "\"" +
          (!key || running ? " disabled" : "") + ">" +
          esc(job && job.status === "done" ? t("genBtnAgain") : t("genBtn").replace("{n}", i + 1)) + "</button>" +
        (running ? "<button class=\"btn gencancel\" type=\"button\" data-cancel=\"" + i + "\">" + esc(t("genCancel")) + "</button>" : "") +
        (!key ? "<span class=\"note\">" + esc(t("genNeedKey").replace("{provider}", label)) + "</span>" : "") +
        "</div>" +
        "<p class=\"genstatus\" id=\"genStatus-" + i + "\">" + esc(genStatusText(job)) + "</p>" +
        (job && job.refFallback ? "<p class=\"note gennote\">" + esc(t("genRefFallback")) + "</p>" : "") +
        (job && job.status === "done" && job.videoUrl
          ? "<video class=\"genvid\" controls playsinline preload=\"metadata\" src=\"" + esc(job.videoUrl) + "\"></video>" +
            "<div class=\"genactions\"><a class=\"btn\" href=\"" + esc(job.videoUrl) + "\" download target=\"_blank\" rel=\"noopener\">" +
            esc(t("genDownload")) + "</a></div>"
          : "") +
        "</div>";
    });
    $("genSegs").innerHTML = html;
    $("genSegs").querySelectorAll("[data-gen]").forEach(function (btn) {
      btn.onclick = function () { runGen(parseInt(btn.getAttribute("data-gen"), 10)); };
    });
    $("genSegs").querySelectorAll("[data-cancel]").forEach(function (btn) {
      btn.onclick = function () { cancelGen(parseInt(btn.getAttribute("data-cancel"), 10)); };
    });
    renderGenBlocked();
  }

  // Vidu + Kling official API: copy-and-open (browser-blocked).
  var GEN_BLOCKED_SITES = [
    { id: "vidu", label: "Vidu", url: "https://www.vidu.cn" },
    { id: "kling", label: "Kling", url: "https://klingai.com/app" }
  ];
  function renderGenBlocked() {
    var el = $("genBlocked");
    if (!el) return;
    var html = "<h4>" + esc(t("genBlockedTitle")) + "</h4>" +
      "<p class=\"note\">" + esc(t("genBlockedNote")) + "</p>";
    segments.forEach(function (seg, i) {
      html += "<div class=\"genactions\">" + GEN_BLOCKED_SITES.map(function (s) {
        return "<button class=\"btn\" type=\"button\" data-blocked=\"" + s.id + ":" + i + "\">" +
          esc(t("genBlockedCopy").replace("{n}", i + 1).replace("{site}", s.label)) + "</button>";
      }).join("") + "</div>";
    });
    el.innerHTML = html;
    el.querySelectorAll("[data-blocked]").forEach(function (btn) {
      btn.onclick = function () {
        var parts = btn.getAttribute("data-blocked").split(":");
        var site = GEN_BLOCKED_SITES.filter(function (s) { return s.id === parts[0]; })[0];
        var i = parseInt(parts[1], 10);
        if (!site || !segments[i]) return;
        copyText(segments[i].text, null);
        window.open(site.url, "_blank", "noopener");
      };
    });
  }

  function captureLastFrame(videoUrl) {
    return new Promise(function (resolve) {
      var done = false;
      function finish(v) { if (!done) { done = true; resolve(v); } }
      var v = document.createElement("video");
      v.crossOrigin = "anonymous";
      v.muted = true; v.playsInline = true; v.preload = "auto";
      var timer = setTimeout(function () { finish(null); }, 8000);
      v.onerror = function () { clearTimeout(timer); finish(null); };
      v.onloadedmetadata = function () {
        try { v.currentTime = Math.max(0, (v.duration || 1) - 0.1); }
        catch (e) { clearTimeout(timer); finish(null); }
      };
      v.onseeked = function () {
        clearTimeout(timer);
        try {
          var w = Math.min(720, v.videoWidth || 720);
          var h = Math.round(w * (v.videoHeight || 405) / (v.videoWidth || 720));
          var c = document.createElement("canvas");
          c.width = w; c.height = h;
          c.getContext("2d").drawImage(v, 0, 0, w, h);
          finish(c.toDataURL("image/jpeg", 0.85));
        } catch (e) { finish(null); } // CORS-tainted canvas: caller falls back to text-to-video
      };
      v.src = videoUrl;
    });
  }

  async function runGen(i) {
    var seg = segments[i];
    var p = genProvider();
    var key = providerKey(p);
    if (!seg || !key || !GEN) return;
    var modelId = genModelId(p);
    var job = genJobs[i] = { status: "queued", cancelled: false, startedAt: Date.now(), providerId: p.id };
    var imageUrl = null;
    if (i > 0) {
      var prev = genJobs[i - 1];
      if (prev && prev.lastFrameUrl) { imageUrl = prev.lastFrameUrl; job.refUsed = true; }
      else if (prev && prev.videoUrl) {
        var captured = await captureLastFrame(prev.videoUrl);
        if (captured) { imageUrl = captured; job.refUsed = true; }
        else job.refFallback = true;
      } else job.refFallback = true;
    }
    renderGen();
    try {
      var out = await GEN.runGeneration({
        fetchImpl: window.fetch.bind(window),
        key: key,
        providerId: p.id,
        modelId: modelId,
        job: {
          prompt: seg.text,
          aspect: (seg.opts && seg.opts.aspect) || state.aspect,
          duration: seg.board.total_seconds,
          imageUrl: imageUrl || undefined,
          negativePrompt: seg.negativeField || undefined
        },
        onUpdate: function (u) {
          if (job.cancelled) return;
          job.status = u.phase;
          job.requestId = u.requestId;
          job.ticket = u.ticket;
          job.queuePosition = u.queuePosition;
          job.elapsedMs = u.elapsedMs;
          updateGenStatus(i);
        }
      });
      if (job.cancelled) return;
      job.status = "done";
      job.videoUrl = out.videoUrl;
      job.lastFrameUrl = out.lastFrameUrl;
      job.mode = out.mode;
      job.durationUsed = out.durationUsed;
      job.notes = out.notes;
      job.modelLabel = p.models[modelId].label;
    } catch (e) {
      if (job.cancelled) return;
      job.status = "failed";
      job.errorKind = e.kind || "http";
      job.error = e.message || String(e);
      job.requestId = e.requestId || job.requestId;
    }
    renderGen();
  }

  function cancelGen(i) {
    var job = genJobs[i];
    if (!job) return;
    job.cancelled = true;
    job.status = "cancelled";
    if (GEN) {
      var p = GEN.PROVIDERS[job.providerId] || genProvider();
      GEN.cancelGeneration(window.fetch.bind(window), providerKey(p), job.ticket, p.id);
    }
    renderGen();
  }

  function renderSeamBanner(flash) {
    var el = $("seamBanner");
    var seg = segments[activeSeg];
    var cont = seg && seg.board.continuity;
    if (!cont) { el.classList.add("hidden"); el.innerHTML = ""; return; }
    var problems = seg.board.grammar.continuation_problems || [];
    var ok = problems.length === 0;
    el.classList.remove("hidden");
    el.className = "seambanner " + (ok ? "ok" : "bad") + (flash ? " flash" : "");
    el.innerHTML =
      "<div class=\"seamtitle\">" + (ok ? "✓ " : "✗ ") +
        esc(ok ? t("seamTitle") : t("seamBad")) + " · " +
        esc(t("seamFrom").replace("{snap}", cont.from_snapshot_id)) + "</div>" +
      (ok
        ? "<div class=\"seamitems\">" +
          "<span>✓ " + esc(t("seamLock")) + "</span>" +
          "<span>✓ " + esc(t("seamLight")) + "</span>" +
          "<span>✓ " + esc(t("seamAxis")) + "</span>" +
          "<span>✓ " + esc(t("seamProp")) + "</span>" +
          (seg.board.dance ? "<span>✓ " + esc(t("seamDance")) + "</span>" : "") +
          "<span>✓ " + esc(t("seamRef")) + "</span></div>"
        : "<div class=\"seamitems\">" + esc(problems.join("; ")) + "</div>");
    if (flash) setTimeout(function () { el.classList.remove("flash"); }, 2400);
  }

  function renderContinuePanel() {
    var last = segments[segments.length - 1];
    if (!last) return;
    var sugg = PF.continuationSuggestions(E, last.board);
    $("contSuggestions").innerHTML = sugg.map(function (s) {
      return "<button class=\"chip sugg\" type=\"button\">" + esc(s) + "</button>";
    }).join("");
    $("contSuggestions").querySelectorAll(".sugg").forEach(function (btn) {
      btn.onclick = function () { $("contIdea").value = btn.textContent; $("contIdea").focus(); };
    });
    $("contIdea").placeholder = t("contPlaceholder");
  }

  function continueFilm() {
    var last = segments[segments.length - 1];
    if (!last) return;
    var idea = $("contIdea").value.trim();
    if (!idea) { $("contIdea").focus(); return; }
    var prevOpts = last.opts || {};
    var result = PF.build(E, {
      idea: idea,
      trackId: prevOpts.trackId || state.trackId,
      genre: null,
      model: prevOpts.model || state.model,
      aspect: prevOpts.aspect || state.aspect,
      duration: contDuration,
      variant: prevOpts.variant || state.variant,
      dialogue: "",
      character: (last.board.studio && last.board.studio.character) || state.character || "",
      forceSequence: prevOpts.forceSequence || state.forceSequence,
      prop: prevOpts.prop || state.prop,
      propFixed: !!prevOpts.propFixed,
      danceStyle: prevOpts.danceStyle || state.danceStyle,
      tempo: prevOpts.tempo || state.tempo,
      prevBoard: last.board,
      timeSkip: $("contSkip").checked
    });
    segments.push(result);
    activeSeg = segments.length - 1;
    lastResult = result;
    $("contIdea").value = "";
    $("contSkip").checked = false;
    var problems = (result.board.grammar.continuation_problems || []).concat(result.board.grammar.problems);
    $("contStatus").textContent = problems.length
      ? problems.join("; ")
      : t("contDone").replace("{n}", segments.length);
    renderResult();
    renderSeamBanner(true);
    $("seamBanner").scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function resultFromBoard(board) {
    var text = (board.studio && board.studio.prompt_text) ||
      board.shots.map(function (s) { return s.visual_prompt; }).join("\n\n");
    var lint = PF.lintPrompt(E, text);
    return {
      opts: {
        idea: (board.studio && board.studio.idea) || board.title || "",
        trackId: (board.studio && board.studio.track) || state.trackId,
        model: (board.studio && board.studio.model) || state.model,
        aspect: board.aspect_ratio || state.aspect,
        duration: board.total_seconds,
        variant: (board.studio && board.studio.variant) || state.variant,
        character: (board.studio && board.studio.character) || "",
        forceSequence: (board.studio && board.studio.force_sequence) || "ground",
        prop: (board.studio && board.studio.prop) || "",
        propFixed: !!(board.studio && board.studio.prop_fixed),
        danceStyle: (board.studio && board.studio.dance_style) || "ballet",
        tempo: (board.studio && board.studio.tempo) || ""
      },
      text: text,
      lintAfter: lint,
      lintBefore: lint,
      warnings: [],
      negativeField: null,
      board: board,
      narrative: PF.narrativeCheck(E, board)
    };
  }

  function importFilm(file) {
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var data = JSON.parse(String(reader.result));
        var boards = Array.isArray(data.segments) ? data.segments
          : (data.shots ? [data] : null);
        if (!boards || !boards.length || !boards[0].shots) throw new Error("bad");
        segments = boards.map(resultFromBoard);
        genJobs = {};
        activeSeg = segments.length - 1;
        lastResult = segments[activeSeg];
        $("contStatus").textContent = t("contImported").replace("{n}", segments.length);
        renderResult();
        $("result").scrollIntoView({ behavior: "smooth", block: "start" });
      } catch (e) {
        $("contStatus").textContent = t("contBadFile");
      }
    };
    reader.readAsText(file);
  }

  function renderResult() {
    var r = lastResult;
    $("result").classList.remove("hidden");
    $("out").textContent = r.text;
    // Score ring + count-up (visual only; the number is the engine's).
    var ring = $("scoreRing"), target = r.lintAfter.score;
    $("scoreOf").textContent = "/ " + LINT_MAX;
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      $("afterScore").textContent = target;
      ring.style.setProperty("--p", (target / LINT_MAX * 100).toFixed(1));
    } else {
      var t0 = null;
      var tick = function (ts) {
        if (!t0) t0 = ts;
        var k = Math.min(1, (ts - t0) / 650);
        var eased = 1 - Math.pow(1 - k, 3);
        $("afterScore").textContent = Math.round(target * eased);
        ring.style.setProperty("--p", (target / LINT_MAX * 100 * eased).toFixed(1));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
    $("beforeScore").textContent = (r.lintBefore.score >= LINT_MAX ? t("beforeFull") : t("before"))
      .replace("{n}", r.lintBefore.score).replace("{max}", LINT_MAX);
    $("checks").innerHTML = r.lintAfter.checks.map(function (c, i) {
      var name = state.lang === "zh" ? (CHECK_ZH[c.name] || c.name) : c.name;
      return "<li style=\"animation-delay:" + (i * 35) + "ms\"><span>" + esc(name) + "</span><span class=\"" + (c.ok ? "ok" : "no") + "\">" +
        (c.ok ? "✓" : "✗") + "</span></li>";
    }).join("");
    var wb = $("warnbox");
    if (r.warnings.length) {
      wb.classList.remove("hidden");
      $("warnings").innerHTML = r.warnings.map(function (w) { return "<li>" + esc(w) + "</li>"; }).join("");
    } else {
      wb.classList.add("hidden");
    }
    var nb = $("negbox");
    if (r.negativeField) {
      nb.classList.remove("hidden");
      // Generic mode has no dialect entry; with the single-shot spec
      // on, negativeField carries the element-derived set even then.
      $("negFieldName").textContent =
        (E.dialects[state.model] && E.dialects[state.model].negative_field) || "negative";
      $("negText").textContent = r.negativeField;
    } else {
      nb.classList.add("hidden");
    }
    $("modelBody").innerHTML = modelCardHtml();
    var track = E.tracks.find(function (x) { return x.id === state.trackId; });
    var modelName = state.model === "generic" ? "Generic" : E.dialects[state.model].display.split(" (")[0];
    $("shareTitle").textContent = PF.truncateWords(state.idea, 60);
    $("shareDesc").textContent = (state.lang === "zh" ? track.name_zh : track.name_en) +
      " · " + modelName + " · " + state.aspect + " · " + state.duration + "s";
    var nr = r.narrative || PF.narrativeCheck(E, r.board);
    $("shareScore").innerHTML = esc(state.lang === "zh" ? "提示词清单" : "Prompt checklist") +
      " <b>" + r.lintBefore.score + " → " + r.lintAfter.score + "/" + LINT_MAX + "</b>" +
      (nr.score !== null && nr.score !== undefined
        ? " · " + esc(state.lang === "zh" ? "叙事" : "Narrative") + " <b>" + nr.score + "/100</b>" : "") +
      (r.realismAfter
        ? " · " + esc(state.lang === "zh" ? "真实感" : "Realism") + " <b>" + r.realismAfter.score + "/100</b>" : "");
    $("copied").textContent = "";
    renderNarrative(nr, r.board);
    renderRealism(r);
    renderBoard();
    renderSegbar();
  }

  var SHAPE_KEYS = { spine: "shapeSpine", story_circle: "shapeCircle",
    kishotenketsu: "shapeKisho", single_reversal: "shapeSingle" };
  var DIM_KEYS = [["spine", "dimSpine"], ["turn", "dimTurn"],
    ["hook", "dimHook"], ["causality", "dimCausality"]];

  function renderNarrative(nr, board) {
    var ring = $("narrRing");
    var score = nr.score;
    $("narrScore").textContent = score === null || score === undefined ? "–" : score;
    ring.style.setProperty("--p", score === null || score === undefined ? 0 : score);
    var verdictEl = $("narrVerdict");
    var verdictKey = nr.verdict === "pass" ? "narrVerdictPass"
      : nr.verdict === "warnings" ? "narrVerdictWarnings"
      : nr.verdict === "blocked" ? "narrVerdictBlocked" : "narrVerdictNone";
    verdictEl.textContent = t(verdictKey);
    verdictEl.className = "narrverdict " +
      (nr.verdict === "pass" ? "ok" : nr.verdict === "blocked" ? "bad" : "warn");
    var narr = (board && board.narrative) || {};
    var shapeLabel = nr.shape ? t(SHAPE_KEYS[nr.shape] || nr.shape) : "";
    $("narrStory").textContent = nr.story_sentence
      ? t("narrShape") + ": " + shapeLabel + " — “" + nr.story_sentence + "”" : "";
    $("narrDims").innerHTML = DIM_KEYS.map(function (dk) {
      var v = nr.dimensions ? nr.dimensions[dk[0]] : undefined;
      if (v === undefined) return "";
      var cls = v >= 25 ? "ok" : v >= 13 ? "mid" : "no";
      return "<li><span>" + esc(t(dk[1])) + "</span><span class=\"" + cls + "\">" +
        v + "/25</span></li>";
    }).join("");
    var findings = nr.findings || [];
    $("narrFindings").innerHTML = findings.length
      ? findings.map(function (f) {
          return "<li><span class=\"sev-" + esc(f.severity) + "\">[" +
            esc(f.rule) + " · " + esc(f.severity) + "]</span> " +
            esc(f.message) + "</li>";
        }).join("")
      : "<li class=\"sev-info\">" + esc(t("narrClean")) + "</li>";
    $("narrRetell").textContent = nr.retell
      ? t("narrRetell") + " " + nr.retell : "";
  }

  function renderRealism(r) {
    var card = $("realCard");
    var after = r.realismAfter, before = r.realismBefore;
    if (!after) { card.classList.add("hidden"); return; }
    card.classList.remove("hidden");
    $("realScore").textContent = after.score;
    $("realRing").style.setProperty("--p", after.score);
    var threshold = E.realism ? E.realism.threshold : 80;
    var verdictKey = after.score >= threshold ? "realVerdictPass"
      : after.score >= 50 ? "realVerdictWarn" : "realVerdictBad";
    var verdictEl = $("realVerdict");
    verdictEl.textContent = t(verdictKey);
    verdictEl.className = "narrverdict " +
      (after.score >= threshold ? "ok" : after.score >= 50 ? "warn" : "bad");
    var pack = E.realism && E.realism.packs[after.pack];
    var packLabel = pack
      ? (state.lang === "zh" ? pack.label_zh : pack.label_en)
      : t("realPackGeneric");
    $("realPack").textContent = t("realPack") + ": " + packLabel +
      (before ? " · " + t("realBefore").replace("{n}", before.score) : "");
    var rows = after.hits.map(function (name) {
      return { name: name, ok: true };
    }).concat(after.misses.map(function (name) {
      return { name: name, ok: false };
    }));
    $("realChecks").innerHTML = rows.map(function (row, i) {
      var name = state.lang === "zh" ? (REAL_ZH[row.name] || row.name) : row.name;
      return "<li style=\"animation-delay:" + (i * 35) + "ms\"><span>" + esc(name) +
        "</span><span class=\"" + (row.ok ? "ok" : "no") + "\">" +
        (row.ok ? "✓" : "✗") + "</span></li>";
    }).join("");
    var repairs = PF.realismScore && E.realism
      ? after.misses.filter(function (name) {
          return E.realism.checks.some(function (c) { return c.name === name; });
        })
      : [];
    $("realFindings").innerHTML = repairs.length
      ? repairs.map(function (name) {
          var check = E.realism.checks.find(function (c) { return c.name === name; });
          return "<li><span class=\"sev-warning\">[" + esc(name) + "]</span> " +
            esc(check ? check.repair : "") + "</li>";
        }).join("")
      : "<li class=\"sev-info\">" + esc(t("realClean")) + "</li>";
  }

  function polish(scroll) {
    state.idea = $("idea").value;
    state.character = $("character").value;
    state.dialogue = $("dialogue").value;
    state.forceSequence = $("forceSeq").value;
    state.prop = $("prop").value;
    state.propFixed = $("propFixed").checked;
    state.danceStyle = $("danceStyle").value;
    state.tempo = $("tempo").value;
    state.singleShot = $("singleShot").checked;
    state.bpm = $("bpm").value.trim();
    var buildOpts = {
      idea: state.idea, trackId: state.trackId, genre: state.genre,
      model: state.model, aspect: state.aspect, duration: state.duration,
      variant: state.variant, dialogue: state.dialogue, character: state.character,
      forceSequence: state.forceSequence, prop: state.prop, propFixed: state.propFixed,
      danceStyle: state.danceStyle, tempo: state.tempo
    };
    // Single-shot spec is opt-in: only touch opts when the switch is
    // on, so the default build stays byte-identical. An empty BPM
    // field omits bpm entirely — the engine then uses its assumed
    // 120 BPM grid and marks it as assumed.
    if (state.singleShot) {
      buildOpts.singleShot = true;
      var bpmNum = parseInt(state.bpm, 10);
      if (state.bpm && bpmNum > 0) buildOpts.bpm = bpmNum;
    }
    lastResult = PF.build(E, buildOpts);
    state.idea = lastResult.opts.idea;
    segments = [lastResult];
    activeSeg = 0;
    genJobs = {};
    renderResult();
    saveHistory({
      idea: state.idea, trackId: state.trackId, genre: state.genre, model: state.model,
      aspect: state.aspect, duration: state.duration, variant: state.variant,
      character: state.character, dialogue: state.dialogue,
      forceSequence: state.forceSequence, prop: state.prop, propFixed: state.propFixed,
      danceStyle: state.danceStyle, tempo: state.tempo,
      singleShot: state.singleShot, bpm: state.bpm,
      score: lastResult.lintAfter.score, ts: Date.now()
    });
    renderHistory();
    writeHash();
    if (scroll) $("result").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function copyText(text, doneEl) {
    function done() {
      if (doneEl) {
        doneEl.textContent = t("copied");
        doneEl.classList.remove("pop"); void doneEl.offsetWidth; doneEl.classList.add("pop");
      }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(); });
    } else fallback();
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch (e) { /* user can copy manually */ }
      document.body.removeChild(ta);
    }
  }

  function download(name, text, type) {
    var blob = new Blob([text], { type: type || "text/plain;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 400);
  }

  // ---- wiring ---------------------------------------------------------------
  function setTheme(name) {
    document.documentElement.dataset.theme = name;
    try { localStorage.setItem("pf-theme", name); } catch (e) {}
    $("themeSimple").classList.toggle("on", name === "simple");
    $("themeVivid").classList.toggle("on", name === "vivid");
  }
  $("themeSimple").onclick = function () { setTheme("simple"); };
  $("themeVivid").onclick = function () { setTheme("vivid"); };
  setTheme(document.documentElement.dataset.theme === "simple" ? "simple" : "vivid");
  $("langBtn").onclick = function () {
    state.lang = state.lang === "zh" ? "en" : "zh";
    render(); writeHash();
  };
  $("go").onclick = function () { polish(true); };
  $("idea").addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") polish(true);
  });
  $("copy").onclick = function () { if (lastResult) copyText(lastResult.text, $("copied")); };
  $("copyNeg").onclick = function () { if (lastResult) copyText(lastResult.negativeField || "", $("copied")); };
  $("copyShare").onclick = function () {
    if (!lastResult) return;
    copyText(PF.shareText(E, lastResult.opts, lastResult.lintBefore.score,
      lastResult.lintAfter.score,
      lastResult.narrative ? lastResult.narrative.score : null,
      lastResult.realismAfter ? lastResult.realismAfter.score : null), $("copied"));
  };
  $("dlTxt").onclick = function () { if (lastResult) download("misevane-prompt.txt", lastResult.text); };
  $("contGo").onclick = continueFilm;
  $("contIdea").addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") continueFilm();
  });
  document.querySelectorAll(".contdur").forEach(function (btn) {
    btn.onclick = function () {
      contDuration = parseInt(btn.getAttribute("data-dur"), 10);
      document.querySelectorAll(".contdur").forEach(function (b) { b.classList.toggle("on", b === btn); });
    };
  });
  $("importBtn").onclick = function () { $("importFile").click(); };
  $("importFile").addEventListener("change", function () {
    if (this.files && this.files[0]) importFilm(this.files[0]);
    this.value = "";
  });
  $("dlFilm").onclick = function () {
    if (segments.length < 2) return;
    download("misevane-film.json", JSON.stringify({
      title: segments[0].board.title,
      total_seconds: filmTotal(),
      segments: segments.map(function (s) { return s.board; })
    }, null, 2), "application/json");
  };
  $("dlJson").onclick = function () {
    if (lastResult) download("misevane-storyboard.json", JSON.stringify(lastResult.board, null, 2), "application/json");
  };
  $("clearHist").onclick = function () {
    try { localStorage.removeItem(HKEY); } catch (e) {}
    renderHistory();
  };
  ["forceSeq", "danceStyle", "tempo", "propFixed"].forEach(function (id) {
    $(id).addEventListener("change", function () {
      if (lastResult) polish(false);
      else { syncStateFromInputs(); writeHash(); }
    });
  });
  $("prop").addEventListener("change", function () {
    if (lastResult) polish(false);
    else { syncStateFromInputs(); writeHash(); }
  });
  $("singleShot").addEventListener("change", function () {
    $("shotSpecOpts").classList.toggle("hidden", !$("singleShot").checked);
    if (lastResult) polish(false);
    else { syncStateFromInputs(); writeHash(); }
  });
  $("bpm").addEventListener("change", function () {
    if (lastResult && $("singleShot").checked) polish(false);
    else { syncStateFromInputs(); writeHash(); }
  });
  function syncStateFromInputs() {
    state.forceSequence = $("forceSeq").value;
    state.prop = $("prop").value;
    state.propFixed = $("propFixed").checked;
    state.danceStyle = $("danceStyle").value;
    state.tempo = $("tempo").value;
    state.singleShot = $("singleShot").checked;
    state.bpm = $("bpm").value.trim();
  }
  $("genSaveKey").onclick = function () {
    var v = $("genKey").value.trim();
    if (v.length < 8) { $("genKeyStatus").textContent = t("genKeyBad"); return; }
    try { localStorage.setItem(genProvider().keyStore, v); } catch (e) { /* storage unavailable */ }
    $("genKey").value = "";
    renderGen();
  };
  $("genClearKey").onclick = function () {
    try { localStorage.removeItem(genProvider().keyStore); } catch (e) {}
    renderGen();
  };

  readHash();
  if (!state.idea) state.idea = E.tracks.find(function (x) { return x.id === state.trackId; }).examples[0];
  syncInputs();
  render();
  polish(false);

  // Scroll reveal for below-the-fold sections (visual only).
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
    // Safety: never leave content hidden if the observer never fires.
    setTimeout(function () { revealEls.forEach(function (el) { el.classList.add("in"); }); }, 1600);
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }
})();
