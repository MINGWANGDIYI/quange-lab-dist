let $as0 = "https://www.dramabox.com";
let $as1 = "https://www.dramabox.com/";
let $as2 = [{
  id: "trending",
  name: "\u70ED\u95E8"
}, {
  id: "must-sees",
  name: "\u5FC5\u770B"
}, {
  id: "hidden-gems",
  name: "\u7CBE\u9009"
}, {
  id: "browse",
  name: "\u5168\u90E8"
}];
function cleanText(value) {
  return String(value === void 0 || value === null ? "" : value).replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim();
}
function httpsUrl(value) {
  let $as3 = String(value === void 0 || value === null ? "" : value).trim();
  if (!$as3) return "";
  if ($as3.indexOf("//") === 0) $as3 = "https:" + $as3;
  if ($as3.indexOf("http://") === 0) $as3 = "https://" + $as3.slice(7);
  return $as3.indexOf("https://") === 0 ? $as3 : "";
}
function shortError(message, fallback) {
  let $as4 = cleanText(message);
  if ($as4 && $as4.length <= 60) return $as4;
  return fallback;
}
function getPage(path) {
  let $as5;
  try {
    $as5 = host.fetchText({
      url: $as0 + path,
      headers: {
        accept: "text/html,application/xhtml+xml",
        "accept-language": "en-US,en;q=0.9"
      },
      timeoutMs: 15e3,
      limit: 8388608
    });
  } catch ($as7) {
    throw new Error(shortError($as7 && $as7.message, "DramaBox \u7F51\u7EDC\u8BF7\u6C42\u5931\u8D25"));
  }
  let $as6 = String($as5 && $as5.body || "");
  if (!$as6) throw new Error("DramaBox \u8FD4\u56DE\u9875\u9762\u4E3A\u7A7A");
  return $as6;
}
function nextDataProps(html) {
  let $as8 = /<script[^>]*id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/.exec(html);
  if (!$as8) throw new Error("DramaBox \u9875\u9762\u6570\u636E\u7ED3\u6784\u5DF2\u53D8\u5316");
  let $as9;
  try {
    $as9 = JSON.parse($as8[1]);
  } catch ($as11) {
    throw new Error("DramaBox \u9875\u9762\u6570\u636E\u65E0\u6CD5\u89E3\u6790");
  }
  let $as10 = $as9 && $as9.props && $as9.props.pageProps;
  if (!$as10 || typeof $as10 !== "object") throw new Error("DramaBox \u9875\u9762\u6570\u636E\u7F3A\u5931");
  return $as10;
}
function bookCard(book) {
  if (!book || typeof book !== "object") return null;
  let $as12 = String(book.bookId || book.book_id || book.id || "").trim();
  if (!/^[0-9]{1,24}$/.test($as12)) return null;
  let $as13 = cleanText(book.bookName || book.name || book.title);
  if (!$as13) return null;
  let $as14 = "";
  let $as15 = [book.cover, book.coverWap, book.coverUrl, book.pic];
  for (let $as17 = 0; $as17 < $as15.length; $as17++) {
    $as14 = httpsUrl($as15[$as17]);
    if ($as14) break;
  }
  let $as16 = Number(book.chapterCount || book.totalChapterNum || 0) || 0;
  return {
    id: host.dramaId($as12),
    source: host.source,
    sourceId: $as12,
    title: $as13,
    cover: $as14,
    remark: $as16 > 0 ? "\u5171 " + $as16 + " \u96C6" : "",
    desc: cleanText(book.introduction || book.description || "")
  };
}
function cardsFromBooks(books) {
  let $as18 = [];
  let $as19 = {};
  if (!books || !books.length) return $as18;
  for (let $as20 = 0; $as20 < books.length; $as20++) {
    let $as21 = bookCard(books[$as20]);
    if (!$as21 || $as19[$as21.sourceId]) continue;
    $as19[$as21.sourceId] = true;
    $as18.push($as21);
  }
  return $as18;
}
function categories() {
  return $as2;
}
function catalogPage(pageNumber, category) {
  let $as22 = Math.max(1, Number(pageNumber) || 1);
  let $as23 = String(category || "").trim();
  let $as24 = $as23 === "browse" || $as23 === "must-sees" || $as23 === "hidden-gems" ? $as23 : "trending";
  let $as25;
  if ($as24 === "browse") $as25 = $as22 === 1 ? "/browse" : "/browse/0/" + $as22;else $as25 = "/more/" + $as24 + ($as22 > 1 ? "/" + $as22 : "");
  let $as26 = nextDataProps(getPage($as25));
  let $as27 = $as24 === "browse" ? $as26.bookList || [] : $as26.moreData && $as26.moreData.items || [];
  let $as28 = cardsFromBooks($as27);
  let $as29 = Number($as26.pages || $as26.totalPage || 0) || 0;
  return {
    items: $as28,
    hasMore: $as28.length > 0 && $as29 > 0 && $as22 < $as29
  };
}
function search(pageNumber, keyword) {
  let $as30 = cleanText(keyword).slice(0, 80);
  if (!$as30) return {
    items: [],
    hasMore: false
  };
  let $as31 = Math.max(1, Number(pageNumber) || 1);
  let $as32 = nextDataProps(getPage("/search?searchValue=" + encodeURIComponent($as30) + "&page=" + $as31));
  let $as33 = cardsFromBooks($as32.bookList || []);
  let $as34 = Number($as32.totalPage || 0) || 0;
  return {
    items: $as33,
    hasMore: $as33.length > 0 && $as34 > 1 && $as31 < $as34
  };
}
function dramaPage(seriesId) {
  let $as35 = String(seriesId || "").trim();
  if (!/^[0-9]{1,24}$/.test($as35)) throw new Error("DramaBox \u5267\u96C6 ID \u65E0\u6548");
  let $as36 = nextDataProps(getPage("/drama/" + $as35));
  let $as37 = $as36.bookInfo;
  let $as38 = $as36.chapterList;
  if (!$as37 || typeof $as37 !== "object" || !$as38 || !$as38.length) throw new Error("DramaBox \u672A\u627E\u5230\u8BE5\u5267\u96C6");
  return {
    book: $as37,
    chapters: $as38
  };
}
function detail(seriesId) {
  let $as39 = String(seriesId || "").trim();
  let $as40 = dramaPage($as39);
  let $as41 = $as40.book;
  let $as42 = bookCard($as41) || {
    id: host.dramaId($as39),
    source: host.source,
    sourceId: $as39,
    title: "DramaBox \u77ED\u5267 " + $as39.slice(-4),
    cover: "",
    remark: "",
    desc: ""
  };
  $as42.source = host.source;
  $as42.sourceId = $as39;
  $as42.id = host.dramaId($as39);
  $as42.desc = cleanText($as41.introduction || $as42.desc || "");
  let $as43 = [];
  for (let $as44 = 0; $as44 < $as40.chapters.length; $as44++) {
    let $as45 = $as40.chapters[$as44];
    let $as46 = String($as45.id || "").trim();
    if (!$as46) continue;
    let $as47 = (Number($as45.index) || 0) + 1;
    let $as48 = $as45.unlock === true;
    let $as49 = cleanText($as45.name) || "\u7B2C " + $as47 + " \u96C6";
    $as43.push({
      id: host.chapterId($as39, $as46),
      source: host.source,
      title: $as49,
      currentEpisode: $as47,
      playable: $as48,
      locked: !$as48,
      videoUrl: "dramabox://" + $as39 + "|" + $as46
    });
  }
  if (!$as43.length) throw new Error("DramaBox \u672A\u627E\u5230\u53EF\u64AD\u653E\u5206\u96C6");
  $as43.sort(function (a, b) {
    return a.currentEpisode - b.currentEpisode;
  });
  $as42.episodeCount = $as43.length;
  return {
    drama: $as42,
    chapters: $as43
  };
}
function parseRef(raw, chapter) {
  let $as50 = String(raw || "");
  let $as51 = "";
  let $as52 = "";
  if ($as50.indexOf("dramabox://") === 0) {
    let $as53 = $as50.slice("dramabox://".length).split("|");
    $as51 = $as53[0] || "";
    $as52 = $as53[1] || "";
  }
  if (!$as51 && chapter) {
    let $as54 = String(chapter.id || "").split(":");
    $as51 = $as54.length > 1 ? $as54[1] : "";
    $as52 = $as54.length > 2 ? $as54[2] : "";
  }
  return {
    seriesId: $as51,
    chapterId: $as52
  };
}
function resolveMedia(task) {
  let $as55 = task && task.chapter ? task.chapter : {};
  let $as56 = parseRef($as55.videoUrl, $as55);
  if (!$as56.seriesId || !$as56.chapterId) throw new Error("DramaBox \u5206\u96C6\u7F3A\u5C11\u4FE1\u606F\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00\u8BE6\u60C5");
  let $as57 = dramaPage($as56.seriesId);
  let $as58 = null;
  for (let $as60 = 0; $as60 < $as57.chapters.length; $as60++) {
    if (String($as57.chapters[$as60].id) === String($as56.chapterId)) {
      $as58 = $as57.chapters[$as60];
      break;
    }
  }
  if (!$as58) throw new Error("DramaBox \u5206\u96C6\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00\u8BE6\u60C5");
  if ($as58.unlock !== true) throw new Error("\u8BE5\u96C6\u9700\u5728 DramaBox \u5B98\u65B9\u89E3\u9501\u89C2\u770B");
  let $as59 = httpsUrl($as58.mp4 || $as58.m3u8 || $as58.playUrl || "");
  if (!$as59) throw new Error("DramaBox \u6682\u672A\u63D0\u4F9B\u8BE5\u96C6\u64AD\u653E\u5730\u5740");
  if ($as58.m3u8Flag === true || /\.m3u8(\?|$)/i.test($as59)) {
    return host.prepareWebMedia({
      url: $as59,
      referer: $as1
    }, "DramaBox");
  }
  return {
    url: $as59,
    referer: $as1,
    format: "mp4"
  };
}
module.exports = {
  validCategory(category) {
    return !category || $as2.some(function (item) {
      return item.id === category;
    });
  },
  categories,
  catalogPage,
  search,
  detail,
  resolveMedia
};
