let $as0 = "https://api.tiktokv.com";
let $as1 = "/tiktok/md/mini_drama_center/v1/";
let $as2 = "/tiktok/md/collection/search/v1/";
let $as3 = "/tiktok/md/collection/video/v1/";
let $as4 = "pd-state";
let $as5 = {
  aid: "845221",
  device_platform: "android",
  os: "android",
  version_code: "2024801050",
  version_name: "48.1.5",
  channel: "googleplay",
  app_name: "trill",
  device_id: "7000000000000000000",
  iid: "7000000000000000000",
  device_type: "SM-S918B",
  ac: "wifi",
  region: "US",
  language: "en",
  app_language: "en",
  locale: "en_US",
  carrier_region: "US"
};
let $as6 = {
  aid: "845221",
  device_platform: "android",
  os: "android",
  version_code: "2024801050",
  version_name: "48.1.5",
  channel: "googleplay",
  app_name: "trill",
  device_id: "7000000000000000000",
  iid: "7000000000000000000",
  device_type: "SM-S918B",
  ac: "wifi",
  region: "BR",
  language: "pt",
  app_language: "pt",
  locale: "pt_BR",
  carrier_region: "BR"
};
let $as7 = [{
  id: "s1:0",
  name: "\u63A8\u8350"
}, {
  id: "s2:101",
  name: "\u70ED\u95E8"
}, {
  id: "s3:7628991193891820560",
  name: "\u590D\u4EC7"
}, {
  id: "s3:7628991193808163841",
  name: "\u5BB6\u5EAD\u4F26\u7406"
}];
function loadState() {
  try {
    let $as8 = host.loadState($as4);
    let $as9 = $as8 ? JSON.parse($as8) : {};
    return $as9 && typeof $as9 === "object" ? $as9 : {};
  } catch ($as10) {
    return {};
  }
}
function saveState(state) {
  try {
    let $as11 = state.cards || {};
    let $as12 = Object.keys($as11);
    if ($as12.length > 80) {
      for (let $as13 = 0; $as13 < $as12.length - 80; $as13++) delete $as11[$as12[$as13]];
    }
    host.saveState($as4, JSON.stringify(state));
  } catch ($as14) {}
}
function merge(target, source) {
  let $as15 = {};
  for (let $as16 in target) if (Reflect.apply(Object.prototype.hasOwnProperty, target, [$as16])) $as15[$as16] = target[$as16];
  for (let $as17 in source) if (Reflect.apply(Object.prototype.hasOwnProperty, source, [$as17])) $as15[$as17] = source[$as17];
  return $as15;
}
function query(params) {
  let $as18 = [];
  for (let $as19 in params) {
    if (!Reflect.apply(Object.prototype.hasOwnProperty, params, [$as19])) continue;
    if (params[$as19] === void 0 || params[$as19] === null) continue;
    $as18.push(encodeURIComponent($as19) + "=" + encodeURIComponent(String(params[$as19])));
  }
  return $as18.join("&");
}
function cleanText(value) {
  return String(value === void 0 || value === null ? "" : value).replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim();
}
function httpsUrl(value) {
  let $as20 = String(value === void 0 || value === null ? "" : value).trim();
  if (!$as20) return "";
  if ($as20.indexOf("//") === 0) $as20 = "https:" + $as20;
  if ($as20.indexOf("http://") === 0) $as20 = "https://" + $as20.slice(7);
  return $as20.indexOf("https://") === 0 ? $as20 : "";
}
function shortError(message, fallback) {
  let $as21 = cleanText(message);
  if ($as21 && $as21.length <= 60) return $as21;
  return fallback;
}
function requestJson(path, params) {
  let $as22;
  try {
    $as22 = host.fetchText({
      url: $as0 + path + "?" + query(params),
      headers: {
        accept: "application/json",
        "accept-language": "en-US,en;q=0.9"
      },
      timeoutMs: 12e3,
      limit: 8388608
    });
  } catch ($as24) {
    throw new Error(shortError($as24 && $as24.message, "PineDrama \u7F51\u7EDC\u8BF7\u6C42\u5931\u8D25"));
  }
  let $as23;
  try {
    $as23 = JSON.parse(String($as22.body || ""));
  } catch ($as25) {
    throw new Error("PineDrama \u8FD4\u56DE\u4E86\u65E0\u6CD5\u8BC6\u522B\u7684\u6570\u636E");
  }
  if (!$as23 || typeof $as23 !== "object") throw new Error("PineDrama \u8FD4\u56DE\u6570\u636E\u4E3A\u7A7A");
  if ($as23.status_code !== void 0 && Number($as23.status_code) !== 0) {
    throw new Error(shortError($as23.status_msg, "PineDrama \u63A5\u53E3\u6682\u65F6\u4E0D\u53EF\u7528"));
  }
  return $as23;
}
function readVarint(buf, position, end) {
  let $as26 = 0;
  let $as27 = 1;
  let $as28 = position;
  let $as29 = 0;
  while ($as28 < end) {
    let $as30 = buf[$as28++] & 255;
    $as26 += ($as30 & 127) * $as27;
    if (($as30 & 128) === 0) return {
      value: $as26,
      offset: $as28
    };
    $as27 *= 128;
    $as29 += 1;
    if ($as29 > 9) throw new Error("PineDrama \u5206\u96C6\u6570\u636E\u635F\u574F");
  }
  throw new Error("PineDrama \u5206\u96C6\u6570\u636E\u4E0D\u5B8C\u6574");
}
function parseFields(buf, start, end) {
  let $as31 = [];
  let $as32 = start;
  while ($as32 < end) {
    let $as33 = readVarint(buf, $as32, end);
    $as32 = $as33.offset;
    let $as34 = Math.floor($as33.value / 8);
    let $as35 = $as33.value % 8;
    if ($as34 <= 0) throw new Error("PineDrama \u5206\u96C6\u5B57\u6BB5\u65E0\u6548");
    if ($as35 === 0) {
      let $as36 = readVarint(buf, $as32, end);
      $as32 = $as36.offset;
      $as31.push({
        f: $as34,
        w: 0,
        n: $as36.value
      });
    } else if ($as35 === 2) {
      let $as37 = readVarint(buf, $as32, end);
      $as32 = $as37.offset;
      if ($as37.value < 0 || $as32 + $as37.value > end) throw new Error("PineDrama \u5206\u96C6\u6570\u636E\u622A\u65AD");
      $as31.push({
        f: $as34,
        w: 2,
        s: $as32,
        e: $as32 + $as37.value
      });
      $as32 += $as37.value;
    } else if ($as35 === 1) {
      if ($as32 + 8 > end) throw new Error("PineDrama \u5206\u96C6\u6570\u636E\u622A\u65AD");
      $as32 += 8;
    } else if ($as35 === 5) {
      if ($as32 + 4 > end) throw new Error("PineDrama \u5206\u96C6\u6570\u636E\u622A\u65AD");
      $as32 += 4;
    } else {
      throw new Error("PineDrama \u5206\u96C6\u6570\u636E\u683C\u5F0F\u4E0D\u652F\u6301");
    }
  }
  return $as31;
}
function firstField(fields, number, wire) {
  for (let $as38 = 0; $as38 < fields.length; $as38++) {
    if (fields[$as38].f === number && (wire === void 0 || fields[$as38].w === wire)) return fields[$as38];
  }
  return null;
}
function allFields(fields, number, wire) {
  let $as39 = [];
  for (let $as40 = 0; $as40 < fields.length; $as40++) {
    if (fields[$as40].f === number && (wire === void 0 || fields[$as40].w === wire)) $as39.push(fields[$as40]);
  }
  return $as39;
}
function firstNumber(fields, number) {
  let $as41 = firstField(fields, number, 0);
  return $as41 ? $as41.n : 0;
}
function decodeUtf8(buf, start, end) {
  let $as42 = "";
  let $as43 = start;
  while ($as43 < end) {
    let $as44 = buf[$as43++] & 255;
    if ($as44 < 128) {
      $as42 += String.fromCharCode($as44);
    } else if ($as44 >= 192 && $as44 < 224 && $as43 < end) {
      let $as45 = buf[$as43++] & 255;
      $as42 += String.fromCharCode(($as44 & 31) << 6 | $as45 & 63);
    } else if ($as44 >= 224 && $as44 < 240 && $as43 + 1 < end) {
      let $as46 = buf[$as43++] & 255;
      let $as47 = buf[$as43++] & 255;
      $as42 += String.fromCharCode(($as44 & 15) << 12 | ($as46 & 63) << 6 | $as47 & 63);
    } else if ($as44 >= 240 && $as43 + 2 < end) {
      let $as48 = buf[$as43++] & 255;
      let $as49 = buf[$as43++] & 255;
      let $as50 = buf[$as43++] & 255;
      let $as51 = ($as44 & 7) << 18 | ($as48 & 63) << 12 | ($as49 & 63) << 6 | $as50 & 63;
      $as51 -= 65536;
      $as42 += String.fromCharCode(55296 + ($as51 >> 10), 56320 + ($as51 & 1023));
    }
  }
  return $as42;
}
function fieldText(buf, field) {
  if (!field) return "";
  return decodeUtf8(buf, field.s, field.e);
}
function extractUrls(buf, container) {
  if (!container) return [];
  let $as52 = [];
  try {
    let $as53 = parseFields(buf, container.s, container.e);
    let $as54 = allFields($as53, 2, 2);
    for (let $as55 = 0; $as55 < $as54.length; $as55++) {
      let $as56 = fieldText(buf, $as54[$as55]);
      if ($as56) $as52.push($as56);
    }
  } catch ($as57) {
    return $as52;
  }
  return $as52;
}
function parseVideoItem(buf, itemField) {
  let $as58 = parseFields(buf, itemField.s, itemField.e);
  let $as59 = firstField($as58, 4, 2);
  if (!$as59) return null;
  let $as60 = parseFields(buf, $as59.s, $as59.e);
  let $as61 = fieldText(buf, firstField($as60, 1, 2));
  let $as62 = fieldText(buf, firstField($as60, 2, 2));
  let $as63 = firstField($as60, 7, 2);
  if (!$as63) return null;
  let $as64 = parseFields(buf, $as63.s, $as63.e);
  let $as65 = extractUrls(buf, firstField($as64, 1, 2));
  let $as66 = extractUrls(buf, firstField($as64, 2, 2));
  let $as67 = firstNumber($as58, 12);
  if (!$as61) {
    let $as69 = firstField($as58, 1, 0);
    $as61 = $as69 ? String($as69.n) : "";
  }
  let $as68 = firstNumber($as58, 11) || firstNumber($as64, 13);
  return {
    seq: $as67,
    videoId: $as61,
    desc: $as62,
    playUrls: $as65,
    coverUrls: $as66,
    width: firstNumber($as64, 4),
    height: firstNumber($as64, 3),
    durationMs: $as68,
    isIntro: Boolean(firstNumber($as58, 5))
  };
}
function parseFeed(buf) {
  if (!buf || typeof buf.length !== "number" || buf.length < 2) {
    throw new Error("PineDrama \u5206\u96C6\u6570\u636E\u4E3A\u7A7A");
  }
  let $as70 = parseFields(buf, 0, buf.length);
  let $as71 = firstNumber($as70, 1);
  if ($as71 !== 0) {
    let $as77 = fieldText(buf, firstField($as70, 26, 2));
    throw new Error(shortError($as77, "PineDrama \u5206\u96C6\u63A5\u53E3\u6682\u65F6\u4E0D\u53EF\u7528"));
  }
  let $as72 = firstNumber($as70, 6);
  let $as73 = [];
  let $as74 = allFields($as70, 2, 2);
  for (let $as78 = 0; $as78 < $as74.length; $as78++) {
    try {
      let $as79 = parseVideoItem(buf, $as74[$as78]);
      if ($as79) $as73.push($as79);
    } catch ($as80) {}
  }
  let $as75 = false;
  let $as76 = firstField($as70, 3, 2);
  if ($as76) {
    try {
      let $as81 = parseFields(buf, $as76.s, $as76.e);
      $as75 = Boolean(firstNumber($as81, 1));
    } catch ($as82) {}
  }
  return {
    numVideos: $as72,
    items: $as73,
    hasMore: $as75
  };
}
function fetchFeedWindow(collectionId, currentSeqId, count) {
  let $as83 = merge($as5, {
    collection_id: collectionId,
    query_type: "seq_id",
    direction: "1",
    count: String(count),
    query_scene: "mini_drama_container"
  });
  if (currentSeqId !== void 0 && currentSeqId !== null) $as83.current_seq_id = String(currentSeqId);
  let $as84;
  try {
    $as84 = host.fetch({
      url: $as0 + $as3 + "?" + query($as83),
      headers: {
        accept: "application/x-protobuf"
      },
      binary: true,
      timeoutMs: 12e3,
      limit: 2097152
    });
  } catch ($as85) {
    throw new Error(shortError($as85 && $as85.message, "PineDrama \u5206\u96C6\u8BF7\u6C42\u5931\u8D25"));
  }
  return parseFeed($as84 && $as84.body);
}
function pickCover(collection) {
  let $as86 = collection && collection.cover;
  let $as87 = $as86 && $as86.url_list ? $as86.url_list : [];
  for (let $as88 = 0; $as88 < $as87.length; $as88++) {
    let $as89 = httpsUrl($as87[$as88]);
    if ($as89) return $as89;
  }
  return "";
}
function pickPlayUrl(episode) {
  let $as90 = episode && episode.playUrls || [];
  for (let $as91 = 0; $as91 < $as90.length; $as91++) {
    let $as92 = httpsUrl($as90[$as91]);
    if ($as92 && $as92.indexOf("tiktokcdn") >= 0) return $as92;
  }
  for (let $as93 = 0; $as93 < $as90.length; $as93++) {
    let $as94 = httpsUrl($as90[$as93]);
    if ($as94) return $as94;
  }
  return "";
}
function cardOf(raw, state) {
  if (!raw || typeof raw !== "object") return null;
  let $as95 = String(raw.collection_id_str || raw.collection_id || "").replace(/[^0-9]/g, "");
  if (!$as95 || $as95.length > 30) return null;
  let $as96 = cleanText(raw.title);
  if (!$as96) return null;
  let $as97 = pickCover(raw);
  let $as98 = Number(raw.num_videos) || 0;
  let $as99 = cleanText(raw.categories);
  state.cards = state.cards || {};
  state.cards[$as95] = {
    t: $as96,
    c: $as97,
    d: $as99,
    n: $as98,
    at: Date.now()
  };
  return {
    id: host.dramaId($as95),
    source: host.source,
    sourceId: $as95,
    title: $as96,
    cover: $as97,
    remark: $as98 > 0 ? "\u5171 " + $as98 + " \u96C6" : "",
    desc: $as99
  };
}
function categories() {
  let $as100 = loadState();
  let $as101 = Date.now();
  if ($as100.scenes && $as100.scenesAt && $as101 - $as100.scenesAt < 864e5 && $as100.scenes.length) {
    return $as100.scenes;
  }
  try {
    let $as102 = requestJson($as1, merge($as5, {
      scene: "1",
      category_id: "0",
      cursor: "0",
      count: "1"
    }));
    let $as103 = $as102.scenes || [];
    let $as104 = [];
    let $as105 = {};
    for (let $as106 = 0; $as106 < $as103.length; $as106++) {
      let $as107 = Number($as103[$as106].scene) || 0;
      let $as108 = String($as103[$as106].category_id || "0");
      let $as109 = cleanText($as103[$as106].name);
      if (!$as109 || $as107 < 1 || $as107 > 3) continue;
      let $as110;
      let $as111;
      if ($as107 === 1) {
        $as110 = "s1:" + $as108;
        $as111 = "\u63A8\u8350";
      } else if ($as107 === 2) {
        $as110 = "s2:" + $as108;
        $as111 = "\u70ED\u95E8";
      } else {
        $as110 = "s3:" + $as108;
        $as111 = $as109;
      }
      if ($as105[$as110]) continue;
      $as105[$as110] = true;
      $as104.push({
        id: $as110,
        name: $as111
      });
    }
    if ($as104.length) {
      $as100.scenes = $as104;
      $as100.scenesAt = $as101;
      saveState($as100);
      return $as104;
    }
  } catch ($as112) {}
  return $as7;
}
function parseCategory(category) {
  let $as113 = String(category || "").trim();
  let $as114 = /^s([123]):([0-9]+)$/.exec($as113);
  if ($as114) return {
    scene: Number($as114[1]),
    cid: $as114[2],
    key: $as113
  };
  return {
    scene: 1,
    cid: "0",
    key: "s1:0"
  };
}
function nextCursorFor(state, key, page, next) {
  state.cursors = state.cursors || {};
  if (next) state.cursors[key] = {
    page: page + 1,
    cursor: next
  };else delete state.cursors[key];
}
function cursorFor(state, key, page) {
  if (page <= 1) return "0";
  let $as115 = state.cursors && state.cursors[key];
  if ($as115 && Number($as115.page) === page && $as115.cursor) return String($as115.cursor);
  return "0";
}
function catalogPage(pageNumber, category) {
  let $as116 = loadState();
  let $as117 = Math.max(1, Number(pageNumber) || 1);
  let $as118 = parseCategory(category);
  let $as119 = cursorFor($as116, $as118.key, $as117);
  let $as120 = requestJson($as1, merge($as5, {
    scene: String($as118.scene),
    category_id: $as118.cid,
    cursor: $as119,
    count: "20"
  }));
  let $as121 = $as120.collections || [];
  let $as122 = [];
  let $as123 = {};
  for (let $as125 = 0; $as125 < $as121.length; $as125++) {
    let $as126 = cardOf($as121[$as125], $as116);
    if (!$as126 || $as123[$as126.sourceId]) continue;
    $as123[$as126.sourceId] = true;
    $as122.push($as126);
  }
  let $as124 = null;
  if ($as120.has_more === true && $as122.length > 0) {
    if ($as118.scene === 1) $as124 = String($as117 * 20);else if ($as120.cursor && String($as120.cursor) !== String($as119)) $as124 = String($as120.cursor);
  }
  nextCursorFor($as116, $as118.key, $as117, $as124);
  saveState($as116);
  return {
    items: $as122,
    hasMore: $as124 !== null
  };
}
function search(pageNumber, keyword) {
  let $as127 = cleanText(keyword).slice(0, 80);
  if (!$as127) return {
    items: [],
    hasMore: false
  };
  let $as128 = loadState();
  let $as129 = Math.max(1, Number(pageNumber) || 1);
  let $as130 = "search:" + $as127;
  let $as131 = cursorFor($as128, $as130, $as129);
  let $as132 = requestJson($as2, merge($as6, {
    keyword: $as127,
    cursor: $as131,
    count: "20"
  }));
  let $as133 = $as132.collections || [];
  let $as134 = [];
  let $as135 = {};
  for (let $as137 = 0; $as137 < $as133.length; $as137++) {
    let $as138 = cardOf($as133[$as137], $as128);
    if (!$as138 || $as135[$as138.sourceId]) continue;
    $as135[$as138.sourceId] = true;
    $as134.push($as138);
  }
  let $as136 = null;
  if ($as132.has_more === true && $as134.length > 0) {
    if ($as132.cursor && String($as132.cursor) !== String($as131)) $as136 = String($as132.cursor);else $as136 = String($as129 * 20);
  }
  nextCursorFor($as128, $as130, $as129, $as136);
  saveState($as128);
  return {
    items: $as134,
    hasMore: $as136 !== null
  };
}
function detail(seriesId) {
  let $as139 = String(seriesId || "").trim();
  if (!/^[0-9]{5,30}$/.test($as139)) throw new Error("PineDrama \u5267\u96C6 ID \u65E0\u6548");
  let $as140 = loadState();
  let $as141 = $as140.cards && $as140.cards[$as139] || null;
  let $as142 = $as141 && Number($as141.n) ? Math.floor(Number($as141.n)) : 0;
  if (!$as142) {
    try {
      let $as146 = fetchFeedWindow($as139, 0, 1);
      $as142 = Number($as146.numVideos) || 0;
    } catch ($as147) {
      $as142 = 0;
    }
  }
  if ($as142 <= 0 || $as142 > 2e3) throw new Error("PineDrama \u6682\u65F6\u6CA1\u6709\u53EF\u64AD\u653E\u7684\u5267\u96C6");
  let $as143 = [];
  for (let $as148 = 1; $as148 <= $as142; $as148++) {
    $as143.push({
      id: host.chapterId($as139, String($as148)),
      source: host.source,
      title: "\u7B2C " + $as148 + " \u96C6",
      currentEpisode: $as148,
      videoUrl: "pinedrama://" + $as139 + "|" + $as148
    });
  }
  let $as144 = $as141 && $as141.c || "";
  let $as145 = $as141 && $as141.t ? $as141 : {
    t: "PineDrama \u77ED\u5267 " + $as139.slice(-4),
    c: $as144,
    d: "",
    n: $as142
  };
  $as145.n = $as142;
  $as140.cards = $as140.cards || {};
  $as140.cards[$as139] = $as145;
  saveState($as140);
  return {
    drama: {
      id: host.dramaId($as139),
      source: host.source,
      sourceId: $as139,
      title: $as145.t,
      cover: $as144,
      desc: $as145.d || "",
      episodeCount: $as143.length
    },
    chapters: $as143
  };
}
function parseChapter(raw, chapter) {
  let $as149 = String(raw || "");
  let $as150 = "";
  let $as151 = 0;
  if ($as149.indexOf("pinedrama://") === 0) {
    let $as152 = $as149.slice("pinedrama://".length).split("|");
    $as150 = $as152[0] || "";
    $as151 = Number($as152[1]) || 0;
  }
  if (!$as150 && chapter) {
    let $as153 = String(chapter.id || "").split(":");
    $as150 = $as153.length > 1 ? $as153[1] : "";
    if (!$as151) $as151 = Number(chapter.currentEpisode) || 0;
  }
  return {
    seriesId: $as150,
    seq: $as151
  };
}
function resolveMedia(task) {
  let $as154 = task && task.chapter ? task.chapter : {};
  let $as155 = parseChapter($as154.videoUrl, $as154);
  if (!$as155.seriesId || !$as155.seq) throw new Error("PineDrama \u5206\u96C6\u7F3A\u5C11\u5267\u96C6\u4FE1\u606F\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00\u8BE6\u60C5");
  let $as156 = fetchFeedWindow($as155.seriesId, Math.max(0, $as155.seq - 1), 1);
  let $as157 = null;
  for (let $as159 = 0; $as159 < $as156.items.length; $as159++) {
    if ($as156.items[$as159].seq === $as155.seq) {
      $as157 = $as156.items[$as159];
      break;
    }
  }
  if (!$as157) {
    $as156 = fetchFeedWindow($as155.seriesId, Math.max(0, $as155.seq - 2), 3);
    for (let $as160 = 0; $as160 < $as156.items.length; $as160++) {
      if ($as156.items[$as160].seq === $as155.seq) {
        $as157 = $as156.items[$as160];
        break;
      }
    }
  }
  if (!$as157 || $as157.isIntro) throw new Error("PineDrama \u8BE5\u96C6\u6682\u65E0\u64AD\u653E\u5730\u5740");
  let $as158 = pickPlayUrl($as157);
  if (!$as158) throw new Error("PineDrama \u6682\u672A\u8FD4\u56DE\u53EF\u64AD\u653E\u5730\u5740");
  return {
    url: $as158,
    referer: "",
    format: "mp4"
  };
}
module.exports = {
  validCategory(category) {
    return !category || /^s[123]:[0-9]+$/.test(String(category));
  },
  categories,
  catalogPage,
  search,
  detail,
  resolveMedia
};
