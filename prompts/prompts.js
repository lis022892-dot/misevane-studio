/* PromptForge prompt library — zero dependencies.
   Data: ../data/prompts.json (structured, same shape as the gallery
   libraries we benchmarked: slug/topic/tags/ratio/promptZh/promptEn/source).
   Progressive rendering in batches so phones never black-screen:
   skeleton text first, cards appended 6 at a time, covers lazy. */
(function () {
  "use strict";
  var BATCH = 6;
  var state = { lang: "zh", topic: "all", query: "", shown: 0, data: null, cardLang: {} };
  try { state.lang = localStorage.getItem("pf-prompts-lang") || "zh"; } catch (e) {}

  var UI = {
    zh: { kicker: "自家实跑 + 原创模板", h1: "提示词库",
      sub: "标「实跑原文」的是生成时用的原稿；标「复现版」的是按成片反推的可复现版本；标「原创模板」的是我们按自家公式新写的模板、尚未实跑，不冒充成片。复制走，改成你的。",
      ctaForge: "← 回 Studio 自己生成", ctaPose: "姿势参考台 →", all: "全部",
      searchPh: "搜标题 / 标签 / 提示词…", copy: "一键复制提示词", copied: "已复制 ✓",
      play: "▶ 播放成片", more: "加载更多", empty: "没有匹配的条目，换个分类或关键词试试。",
      original: "实跑原文", reproduction: "复现版", template: "原创模板", sec: "秒",
      count: function (n, total) { return "共 " + total + " 条 · 当前显示 " + n + " 条"; },
      foot: "出处口径：自家实跑条目标 PromptForge 生成；句式灵感来自公开社区时在条目内标注来源。封面与成片均为自家素材。",
      langBtn: "EN", themeSimple: "简洁版", themeVivid: "新版" },
    en: { kicker: "Our runs + original templates", h1: "Prompt Library",
      sub: "“Original” is the exact text we generated with; “Reproduction” is reverse-written from the finished film; “Template” is newly written with our own formula and not yet run — never passed off as a finished film. Copy it, make it yours.",
      ctaForge: "← Back to Studio", ctaPose: "Pose reference studio →", all: "All",
      searchPh: "Search titles / tags / prompts…", copy: "Copy prompt", copied: "Copied ✓",
      play: "▶ Play film", more: "Load more", empty: "No matches — try another topic or keyword.",
      original: "Original", reproduction: "Reproduction", template: "Template", sec: "s",
      count: function (n, total) { return total + " entries · showing " + n; },
      foot: "Provenance: in-house runs are marked PromptForge-generated; phrasing inspired by public community posts is credited inside the entry. Covers and films are our own material.",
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

  function filtered() {
    var q = state.query.trim().toLowerCase();
    return state.data.prompts.filter(function (p) {
      if (state.topic !== "all" && p.topic !== state.topic) return false;
      if (!q) return true;
      var hay = [p.titleZh, p.titleEn, (p.tagsZh || []).join(" "), (p.tagsEn || []).join(" "),
                 p.promptZh, p.promptEn].join(" ").toLowerCase();
      return hay.indexOf(q) !== -1;
    });
  }

  function cardHtml(p, eager) {
    var zh = state.lang === "zh";
    var plang = state.cardLang[p.slug] || state.lang;
    var vert = p.ratio === "9:16" || p.ratio === "3:4";
    var tags = (zh ? p.tagsZh : p.tagsEn).map(function (x) {
      return '<span class="plibtag">' + esc(x) + "</span>";
    }).join("");
    var play = p.video
      ? '<button class="plibplay" type="button" data-play="' + esc(p.slug) + '">' + esc(t("play")) + "</button>"
      : "";
    return '<article class="plibcard" data-slug="' + esc(p.slug) + '">' +
      '<div class="plibmedia' + (vert ? " vert" : "") + '">' +
        '<img loading="' + (eager ? "eager" : "lazy") + '" decoding="async" src="' + esc(p.cover) + '" alt="' + esc(zh ? p.titleZh : p.titleEn) + '">' +
        play + "</div>" +
      '<div class="plibbody"><h3>' + esc(zh ? p.titleZh : p.titleEn) + "</h3>" +
      '<div class="plibmeta"><span class="plibbadge origin-' + esc(p.origin) + '">' +
        esc(p.origin === "original" ? t("original") : p.origin === "template" ? t("template") : t("reproduction")) + "</span>" +
        '<span class="plibbadge">' + esc(p.ratio) + (p.kind === "image" ? "" : " · " + esc(p.duration) + esc(t("sec"))) + "</span>" +
        tags + "</div>" +
      '<div class="plibprompt">' + esc(plang === "zh" ? p.promptZh : p.promptEn) + "</div>" +
      '<div class="plibrow"><button class="plibcopy" type="button" data-copy="' + esc(p.slug) + '">' +
        esc(t("copy")) + "</button>" +
        '<button class="pliblang" type="button" data-lang="' + esc(p.slug) + '">' +
        (plang === "zh" ? "EN" : "中文") + "</button></div>" +
      '<p class="plibsrc">' + esc(p.source) + "</p></div></article>";
  }

  function render(reset) {
    var list = filtered();
    if (reset) { state.shown = 0; $("grid").innerHTML = ""; }
    var next = list.slice(state.shown, state.shown + BATCH);
    var firstBatch = state.shown === 0;
    var html = next.map(function (p) { return cardHtml(p, firstBatch); }).join("");
    if (html) $("grid").insertAdjacentHTML("beforeend", html);
    state.shown += next.length;
    $("count").textContent = t("count")(Math.min(state.shown, list.length), list.length);
    $("moreWrap").hidden = state.shown >= list.length;
    $("empty").hidden = list.length !== 0;
  }

  function renderTopics() {
    var zh = state.lang === "zh";
    var counts = {};
    state.data.prompts.forEach(function (p) { counts[p.topic] = (counts[p.topic] || 0) + 1; });
    var html = '<button class="plibtopic' + (state.topic === "all" ? " on" : "") +
      '" type="button" data-topic="all" role="tab">' + esc(t("all")) +
      '<span class="n">' + state.data.prompts.length + "</span></button>";
    html += state.data.topics.filter(function (tp) { return counts[tp.slug]; }).map(function (tp) {
      return '<button class="plibtopic' + (state.topic === tp.slug ? " on" : "") +
        '" type="button" data-topic="' + esc(tp.slug) + '" role="tab">' +
        esc(zh ? tp.labelZh : tp.labelEn) + '<span class="n">' + counts[tp.slug] + "</span></button>";
    }).join("");
    $("topics").innerHTML = html;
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
    var el = ev.target.closest("[data-topic],[data-copy],[data-lang],[data-play]");
    if (!el) return;
    if (el.hasAttribute("data-topic")) {
      state.topic = el.getAttribute("data-topic"); renderTopics(); render(true);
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
  $("moreBtn").addEventListener("click", function () { render(false); });
  $("search").addEventListener("input", function () { state.query = this.value; render(true); });
  $("langBtn").addEventListener("click", function () {
    state.lang = state.lang === "zh" ? "en" : "zh";
    try { localStorage.setItem("pf-prompts-lang", state.lang); } catch (e) {}
    applyChrome(); renderTopics(); render(true);
  });
  $("themeSimple").addEventListener("click", function () { setTheme("simple"); });
  $("themeVivid").addEventListener("click", function () { setTheme("vivid"); });

  applyChrome();
  $("count").textContent = state.lang === "zh" ? "加载中…" : "Loading…";
  fetch("../data/prompts.json?v=20261221a").then(function (r) {
    if (!r.ok) throw new Error("HTTP " + r.status);
    return r.json();
  }).then(function (data) {
    state.data = data;
    renderTopics(); render(true);
  }).catch(function (err) {
    $("count").textContent = (state.lang === "zh" ? "数据加载失败：" : "Failed to load data: ") + err.message;
  });
})();
