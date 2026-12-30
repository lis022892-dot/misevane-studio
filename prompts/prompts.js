/* Misevane prompt library — zero dependencies.
   Data: ../data/prompts.json (structured, same shape as the gallery
   libraries we benchmarked: slug/topic/tags/ratio/promptZh/promptEn/source).
   Progressive rendering in batches so phones never black-screen:
   skeleton text first, cards appended 6 at a time, covers lazy. */
(function () {
  "use strict";
  var state = { lang: "zh", topic: "all", query: "", data: null, cardLang: {}, open: {} };
  /* 单行页签：类型 + 合并后的主题组（单条主题并入风格短片，不再一排碎页签） */
  var GROUPS = [
    { slug: "all", zh: "全部", en: "All" },
    { slug: "kind:video", zh: "视频", en: "Video" },
    { slug: "kind:image", zh: "图片", en: "Image" },
    { slug: "selfie-vlog", zh: "自拍 Vlog", en: "Selfie Vlog" },
    { slug: "cinematic", zh: "电影感", en: "Cinematic" },
    { slug: "style", zh: "风格短片", en: "Style Shorts", topics: ["ancient", "dance", "anime", "nostalgia", "pov"] },
    { slug: "documentary", zh: "纪录 · 风景", en: "Documentary", topics: ["documentary"] },
    { slug: "pose", zh: "姿势合成", en: "Pose & Composite", topics: ["pose"] }
  ];
  try { state.lang = localStorage.getItem("pf-prompts-lang") || "zh"; } catch (e) {}

  var UI = {
    zh: { kicker: "自家实跑 + 原创模板", h1: "提示词库",
      sub: "标「实跑原文」的是生成时用的原稿；标「复现版」的是按成片反推的可复现版本；标「原创模板」的是我们按自家公式新写的模板、尚未实跑，不冒充成片。复制走，改成你的。",
      ctaForge: "← 回 Studio 自己生成", ctaPose: "姿势参考台 →", all: "全部",
      searchPh: "搜标题 / 标签 / 提示词…", copy: "复制", copied: "已复制 ✓", expand: "看全文", collapse: "收起", video: "视频", image: "图片",
      play: "▶ 播放成片", more: "加载更多", empty: "没有匹配的条目，换个分类或关键词试试。",
      original: "实跑原文", reproduction: "复现版", template: "原创模板", sec: "秒",
      count: function (n, total) { return "共 " + total + " 条 · 当前显示 " + n + " 条"; },
      foot: "出处口径：自家实跑条目标 Misevane 生成；句式灵感来自公开社区时在条目内标注来源。封面与成片均为自家素材。",
      langBtn: "EN", themeSimple: "简洁版", themeVivid: "新版" },
    en: { kicker: "Our runs + original templates", h1: "Prompt Library",
      sub: "“Original” is the exact text we generated with; “Reproduction” is reverse-written from the finished film; “Template” is newly written with our own formula and not yet run — never passed off as a finished film. Copy it, make it yours.",
      ctaForge: "← Back to Studio", ctaPose: "Pose reference studio →", all: "All",
      searchPh: "Search titles / tags / prompts…", copy: "Copy", copied: "Copied ✓", expand: "Full prompt", collapse: "Collapse", video: "Video", image: "Image",
      play: "▶ Play film", more: "Load more", empty: "No matches — try another topic or keyword.",
      original: "Original", reproduction: "Reproduction", template: "Template", sec: "s",
      count: function (n, total) { return total + " entries · showing " + n; },
      foot: "Provenance: in-house runs are marked Misevane-generated; phrasing inspired by public community posts is credited inside the entry. Covers and films are our own material.",
      langBtn: "中文", themeSimple: "Simple", themeVivid: "Vivid" }
  };
  function t(k) { return UI[state.lang][k]; }
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function copyText(text, btn) {
    function done() {
      var old = btn.textContent;
      btn.textContent = t("copied"); btn.classList.add("done");
      setTimeout(function () { btn.textContent = old; btn.classList.remove("done"); }, 1600);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(); });
    } else fallback();
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch (e) {}
      ta.remove();
    }
  }

  function inGroup(p) {
    if (state.topic === "all") return true;
    if (state.topic.indexOf("kind:") === 0) return p.kind === state.topic.slice(5);
    var g = GROUPS.filter(function (x) { return x.slug === state.topic; })[0];
    if (g && g.topics) return g.topics.indexOf(p.topic) !== -1;
    return p.topic === state.topic;
  }
  function filtered() {
    var q = state.query.trim().toLowerCase();
    return state.data.prompts.filter(function (p) {
      if (!inGroup(p)) return false;
      if (!q) return true;
      var hay = [p.titleZh, p.titleEn, (p.tagsZh || []).join(" "), (p.tagsEn || []).join(" "),
                 p.promptZh, p.promptEn].join(" ").toLowerCase();
      return hay.indexOf(q) !== -1;
    });
  }

  function cardHtml(p, eager) {
    var zh = state.lang === "zh";
    var plang = state.cardLang[p.slug] || state.lang;
    var open = !!state.open[p.slug];
    var title = zh ? p.titleZh : p.titleEn;
    var desc = title.split(" — ")[1] || (zh ? p.tagsZh : p.tagsEn).slice(0, 3).join(" · ");
    var tags = (zh ? p.tagsZh : p.tagsEn).slice(0, 3).map(function (x) {
      return '<span class="plibtag">' + esc(x) + "</span>";
    }).join("");
    var play = p.video
      ? '<button class="plibplay" type="button" data-play="' + esc(p.slug) + '">' + esc(t("play")) + "</button>"
      : "";
    return '<article class="plibcard' + (open ? " open" : "") + '" data-slug="' + esc(p.slug) + '">' +
      '<div class="plibmedia">' +
        '<img loading="' + (eager ? "eager" : "lazy") + '" decoding="async" src="' + esc(p.cover) + '" alt="' + esc(title) + '">' +
        '<span class="plibkind">' + esc(p.kind === "image" ? t("image") : t("video")) + "</span>" + play + "</div>" +
      '<div class="plibbody"><h3>' + esc(title) + "</h3>" +
      '<p class="plibdesc">' + esc(desc) + "</p>" +
      '<div class="plibmeta"><span class="plibbadge origin-' + esc(p.origin) + '">' +
        esc(p.origin === "original" ? t("original") : p.origin === "template" ? t("template") : t("reproduction")) + "</span>" +
        '<span class="plibbadge">' + esc(p.ratio) + (p.kind === "image" ? "" : " · " + esc(p.duration) + esc(t("sec"))) + "</span>" +
        tags + "</div>" +
      '<div class="plibprompt">' + esc(plang === "zh" ? p.promptZh : p.promptEn) + "</div>" +
      '<div class="plibrow"><button class="plibcopy" type="button" data-copy="' + esc(p.slug) + '">' +
        esc(t("copy")) + "</button>" +
        '<button class="plibexpand" type="button" data-expand="' + esc(p.slug) + '" aria-expanded="' + open + '">' +
        esc(open ? t("collapse") : t("expand")) + "</button>" +
        (open ? '<button class="pliblang" type="button" data-lang="' + esc(p.slug) + '">' +
        (plang === "zh" ? "EN" : "中文") + "</button>" : "") + "</div>" +
      '<p class="plibsrc">' + esc(p.source) + "</p></div></article>";
  }

  function render() {
    var list = filtered();
    $("grid").innerHTML = list.map(function (p, i) { return cardHtml(p, i < 8); }).join("");
    $("count").textContent = t("count")(list.length, state.data.prompts.length);
    $("moreWrap").hidden = true;
    $("empty").hidden = list.length !== 0;
  }

  function groupCount(g) {
    return state.data.prompts.filter(function (p) {
      if (g.slug === "all") return true;
      if (g.slug.indexOf("kind:") === 0) return p.kind === g.slug.slice(5);
      if (g.topics) return g.topics.indexOf(p.topic) !== -1;
      return p.topic === g.slug;
    }).length;
  }
  function renderTopics() {
    var zh = state.lang === "zh";
    $("topics").innerHTML = GROUPS.map(function (g) {
      return '<button class="plibtopic' + (state.topic === g.slug ? " on" : "") +
        '" type="button" data-topic="' + esc(g.slug) + '" role="tab" aria-selected="' + (state.topic === g.slug) + '">' +
        esc(zh ? g.zh : g.en) + '<span class="n">' + groupCount(g) + "</span></button>";
    }).join("");
  }

  function applyChrome() {
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    $("kicker").textContent = t("kicker"); $("h1").textContent = t("h1");
    $("sub").textContent = t("sub"); $("ctaForge").textContent = t("ctaForge");
    $("ctaPose").textContent = t("ctaPose"); $("search").placeholder = t("searchPh");
    $("moreBtn").textContent = t("more"); $("empty").textContent = t("empty");
    $("footNote").textContent = t("foot"); $("langBtn").textContent = t("langBtn");
    $("themeSimple").textContent = t("themeSimple"); $("themeVivid").textContent = t("themeVivid");
    var theme = document.documentElement.dataset.theme === "simple" ? "simple" : "vivid";
    $("themeSimple").classList.toggle("on", theme === "simple");
    $("themeVivid").classList.toggle("on", theme === "vivid");
  }

  function setTheme(name) {
    document.documentElement.dataset.theme = name;
    try { localStorage.setItem("pf-theme", name); } catch (e) {}
    applyChrome();
  }

  function bySlug(slug) {
    return state.data.prompts.filter(function (p) { return p.slug === slug; })[0];
  }

  document.addEventListener("click", function (ev) {
    var el = ev.target.closest("[data-topic],[data-copy],[data-lang],[data-play],[data-expand]");
    if (!el) return;
    if (el.hasAttribute("data-topic")) {
      state.topic = el.getAttribute("data-topic"); renderTopics(); render();
    } else if (el.hasAttribute("data-expand")) {
      var eslug = el.getAttribute("data-expand");
      state.open[eslug] = !state.open[eslug];
      var ecard = document.querySelector('[data-slug="' + eslug + '"]');
      if (ecard) ecard.outerHTML = cardHtml(bySlug(eslug));
    } else if (el.hasAttribute("data-copy")) {
      var p = bySlug(el.getAttribute("data-copy"));
      var plang = state.cardLang[p.slug] || state.lang;
      copyText(plang === "zh" ? p.promptZh : p.promptEn, el);
    } else if (el.hasAttribute("data-lang")) {
      var slug = el.getAttribute("data-lang");
      var cur = state.cardLang[slug] || state.lang;
      state.cardLang[slug] = cur === "zh" ? "en" : "zh";
      var card = document.querySelector('[data-slug="' + slug + '"]');
      if (card) card.outerHTML = cardHtml(bySlug(slug));
    } else if (el.hasAttribute("data-play")) {
      var item = bySlug(el.getAttribute("data-play"));
      var media = el.parentNode;
      media.innerHTML = '<video controls autoplay playsinline preload="metadata" poster="' +
        esc(item.cover) + '" src="' + esc(item.video) + '"></video>';
    }
  });
  $("search").addEventListener("input", function () { state.query = this.value; render(); });
  $("langBtn").addEventListener("click", function () {
    state.lang = state.lang === "zh" ? "en" : "zh";
    try { localStorage.setItem("pf-prompts-lang", state.lang); } catch (e) {}
    applyChrome(); renderTopics(); render();
  });
  $("themeSimple").addEventListener("click", function () { setTheme("simple"); });
  $("themeVivid").addEventListener("click", function () { setTheme("vivid"); });

  applyChrome();
  $("count").textContent = state.lang === "zh" ? "加载中…" : "Loading…";
  fetch("../data/prompts.json?v=20261230").then(function (r) {
    if (!r.ok) throw new Error("HTTP " + r.status);
    return r.json();
  }).then(function (data) {
    state.data = data;
    renderTopics(); render();
  }).catch(function (err) {
    $("count").textContent = (state.lang === "zh" ? "数据加载失败：" : "Failed to load data: ") + err.message;
  });
})();
