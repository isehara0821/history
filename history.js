const chinaHistoricalEras = [
  { name: "夏・殷・西周", detail: "約前2070 - 前771年｜三代・古代王朝" },
  { name: "春秋戦国時代", detail: "前770 - 前221年｜諸子百家と群雄割拠" },
  { name: "秦", detail: "前221 - 前206年｜中国統一" },
  { name: "前漢", detail: "前202 - 8年｜西漢（秦末・楚漢戦争期を含む）" },
  { name: "新", detail: "8 - 23年｜王莽の政権" },
  { name: "後漢", detail: "25 - 220年｜東漢" },
  {
    name: "三国",
    detail: "220 - 280年｜魏・蜀・呉",
    subcategories: ["魏", "蜀", "呉"]
  },
  { name: "西晋", detail: "265 - 316年｜三国統一から永嘉の乱" },
  { name: "東晋", detail: "317 - 420年｜江南の司馬氏政権" },
  {
    name: "五胡十六国",
    detail: "304 - 439年｜華北・蜀の諸政権",
    subcategories: [
      "前趙", "後趙", "成漢", "前涼", "前燕", "前秦",
      "後燕", "後秦", "西秦", "後涼", "南涼", "北涼",
      "南燕", "西燕", "北燕", "夏", "その他・諸政権"
    ]
  },
  {
    name: "南北朝",
    detail: "420 - 589年｜南朝（宋・斉・梁・陳）／北朝（北魏・東魏・北斉・西魏・北周）",
    subcategories: [
      "南宋", "南斉", "梁", "陳",
      "北魏", "東魏・北斉", "西魏・北周"
    ]
  },
  { name: "隋", detail: "581 - 618年｜南北朝統一" },
  { name: "唐", detail: "618 - 907年｜律令国家と国際文化" },
  { name: "五代十国", detail: "907 - 960年｜唐滅亡から宋成立" },
  { name: "北宋", detail: "960 - 1127年｜遼・西夏並存" },
  { name: "南宋", detail: "1127 - 1279年｜金並存" },
  { name: "元", detail: "1271 - 1368年｜モンゴル帝国・大元ウルス" },
  { name: "明", detail: "1368 - 1644年｜漢民族王朝の復興" },
  { name: "清", detail: "1644 - 1912年｜満洲王朝・最後の帝国" },
  { name: "中華民国", detail: "1912 - 1949年｜辛亥革命以降" },
  { name: "中華人民共和国", detail: "1949年 - 現在｜現代中国" }
];

const historyTemplates = {
  person: {
    directoryName: "person",
    categoryLabel: "人物",
    listHeading: "人物一覧",
    submitLabel: "人物ページを作成",
    titleField: "name",
    recordHrefPrefix: "",
    returnHref: "index.html",
    fields: [
      { key: "name", label: "名前" },
      { key: "clan", label: "氏" },
      { key: "aliases", label: "幼名／別名" },
      { key: "life", label: "生没年" },
      { key: "father", label: "父" },
      { key: "mother", label: "母" },
      { key: "siblings", label: "兄弟" },
      { key: "wife", label: "妻" },
      { key: "children", label: "子" }
    ]
  },
  war: {
    directoryName: "war",
    categoryLabel: "合戦・政変",
    listHeading: "合戦・政変一覧",
    submitLabel: "ページを作成",
    titleField: "name",
    recordHrefPrefix: "",
    returnHref: "index.html",
    fields: [
      { key: "name", label: "名称" },
      { key: "era", label: "時代" },
      { key: "period", label: "年代" },
      { key: "place", label: "場所" },
      { key: "related", label: "関係人物・勢力" },
      { key: "result", label: "結果" }
    ]
  },
  glossary: {
    directoryName: "other",
    categoryLabel: "用語集",
    listHeading: "用語一覧",
    submitLabel: "用語ページを作成",
    titleField: "term",
    recordHrefPrefix: "",
    returnHref: "index.html",
    fields: [
      { key: "term", label: "用語" },
      { key: "reading", label: "読み" },
      { key: "related", label: "関連人物・出来事" }
    ]
  },
  "china-person": {
    directoryName: "person",
    regionLabel: "CHINA",
    siteTitle: "中国の歴史ノート",
    bodyClass: "theme-china",
    brandHref: "../../index.html",
    topNavHref: "../index.html",
    topNavLabel: "中国史トップ",
    categoryLabel: "人物",
    listHeading: "人物一覧",
    submitLabel: "人物ページを作成",
    titleField: "name",
    recordHrefPrefix: "",
    returnHref: "index.html",
    groupByEras: true,
    allowEdit: true,
    preloadPublished: true,
    fields: [
      { key: "name", label: "名前" },
      { key: "era", label: "時代・王朝" },
      { key: "dynasty", label: "王朝・勢力詳細" },
      { key: "aliases", label: "字／別名／諡" },
      { key: "origin", label: "出身" },
      { key: "life", label: "生没年" },
      { key: "father", label: "父" },
      { key: "mother", label: "母" },
      { key: "siblings", label: "兄弟" },
      { key: "wife", label: "妻" },
      { key: "children", label: "子" }
    ]
  },
  "china-war": {
    directoryName: "war",
    regionLabel: "CHINA",
    siteTitle: "中国の歴史ノート",
    bodyClass: "theme-china",
    brandHref: "../../index.html",
    topNavHref: "../index.html",
    topNavLabel: "中国史トップ",
    categoryLabel: "戦い・政変",
    listHeading: "戦い・政変一覧",
    submitLabel: "ページを作成",
    titleField: "name",
    recordHrefPrefix: "",
    returnHref: "index.html",
    groupByEras: true,
    allowEdit: true,
    preloadPublished: true,
    fields: [
      { key: "name", label: "名称" },
      { key: "era", label: "時代・王朝" },
      { key: "dynasty", label: "王朝・勢力詳細" },
      { key: "period", label: "年代" },
      { key: "place", label: "場所" },
      { key: "related", label: "関係人物・勢力" },
      { key: "result", label: "結果" }
    ]
  },
  "china-other": {
    directoryName: "other",
    regionLabel: "CHINA",
    siteTitle: "中国の歴史ノート",
    bodyClass: "theme-china",
    brandHref: "../../index.html",
    topNavHref: "../index.html",
    topNavLabel: "中国史トップ",
    categoryLabel: "その他の出来事",
    listHeading: "その他の出来事一覧",
    submitLabel: "出来事ページを作成",
    titleField: "name",
    recordHrefPrefix: "",
    returnHref: "index.html",
    groupByEras: true,
    allowEdit: true,
    preloadPublished: true,
    fields: [
      { key: "name", label: "出来事・制度名" },
      { key: "era", label: "時代・王朝" },
      { key: "dynasty", label: "王朝・勢力詳細" },
      { key: "period", label: "年代" },
      { key: "related", label: "関係人物・勢力" },
      { key: "significance", label: "意義・結果" }
    ]
  },
  "china-chronicle": {
    directoryName: "chronicle",
    regionLabel: "CHINA",
    siteTitle: "中国の歴史ノート",
    bodyClass: "theme-china",
    brandHref: "../../index.html",
    topNavHref: "../index.html",
    topNavLabel: "中国史トップ",
    categoryLabel: "編年体",
    listHeading: "編年体一覧",
    submitLabel: "年次ページを作成",
    titleField: "name",
    recordHrefPrefix: "",
    returnHref: "index.html",
    groupByEras: true,
    sortByYearAsc: true,
    allowEdit: true,
    preloadPublished: true,
    fields: [
      { key: "name", label: "西暦・年" },
      { key: "era", label: "時代・王朝" },
      { key: "dynasty", label: "年号" },
      { key: "ganzhi", label: "干支" },
      { key: "monarch", label: "在位君主" },
      { key: "ruler", label: "実権者" },
      { key: "events", label: "主な出来事" }
    ]
  },
  "china-genealogy": {
    directoryName: "genealogy",
    regionLabel: "CHINA",
    siteTitle: "中国の歴史ノート",
    bodyClass: "theme-china",
    brandHref: "../../index.html",
    topNavHref: "../index.html",
    topNavLabel: "中国史トップ",
    categoryLabel: "家系図",
    listHeading: "家系図一覧",
    submitLabel: "家系図ページを作成",
    titleField: "name",
    recordHrefPrefix: "",
    returnHref: "index.html",
    groupByEras: true,
    allowEdit: true,
    preloadPublished: true,
    fields: [
      { key: "name", label: "家系・氏族名" },
      { key: "era", label: "時代・王朝" },
      { key: "dynasty", label: "王朝・勢力詳細" },
      { key: "origin", label: "本貫・出身" },
      { key: "founder", label: "始祖・代表人物" },
      { key: "related", label: "主な人物" }
    ]
  }
};

const historyManifestName = "records.json";
const historyDatabaseName = "history-notebook";
const historyDirectoryStoreName = "directories";

function openHistoryDatabase() {
  return new Promise((resolve, reject) => {
    const request = window.indexedDB.open(historyDatabaseName, 1);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains(historyDirectoryStoreName)) {
        request.result.createObjectStore(historyDirectoryStoreName);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("保存先の設定を開けません。"));
  });
}

async function readSavedHistoryDirectory(category) {
  const database = await openHistoryDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(historyDirectoryStoreName, "readonly");
    let handle = null;
    transaction.objectStore(historyDirectoryStoreName).get(category).onsuccess = (event) => {
      handle = event.target.result || null;
    };
    transaction.oncomplete = () => {
      database.close();
      resolve(handle);
    };
    transaction.onerror = transaction.onabort = () => {
      database.close();
      reject(transaction.error || new Error("保存先の設定を読み取れません。"));
    };
  });
}

async function saveHistoryDirectory(category, handle) {
  const database = await openHistoryDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(historyDirectoryStoreName, "readwrite");
    transaction.objectStore(historyDirectoryStoreName).put(handle, category);
    transaction.oncomplete = () => {
      database.close();
      resolve();
    };
    transaction.onerror = transaction.onabort = () => {
      database.close();
      reject(transaction.error || new Error("保存先の設定を記憶できません。"));
    };
  });
}

function escapeHistoryHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  })[character]);
}

function buildHistoryOverviewHtml(overview) {
  const blocks = [];
  let paragraphLines = [];
  let preLines = [];
  let inPre = false;

  function flushParagraph() {
    if (paragraphLines.length === 0) return;
    const text = paragraphLines.join("\n").trim();
    paragraphLines = [];
    if (!text) return;
    blocks.push(`<p class="entry-copy">${escapeHistoryHtml(text)}</p>`);
  }

  function flushPre() {
    if (preLines.length === 0) return;
    blocks.push(`<pre class="entry-diagram">${escapeHistoryHtml(preLines.join("\n"))}</pre>`);
    preLines = [];
  }

  String(overview || "").split(/\r\n?|\n/).forEach((line) => {
    if (inPre) {
      if (line.trim() === "</pre>") {
        flushPre();
        inPre = false;
      } else {
        preLines.push(line);
      }
      return;
    }
    if (line.trim() === "<pre>") {
      flushParagraph();
      inPre = true;
      return;
    }
    if (line.startsWith("<h>")) {
      flushParagraph();
      blocks.push(`<h3 class="overview-heading">${escapeHistoryHtml(line.slice(3).trim())}</h3>`);
    } else {
      paragraphLines.push(line);
    }
  });
  flushPre();
  flushParagraph();
  return blocks.join("\n");
}

function buildHistoryEntryHtml(template, record) {
  const title = record.fields[template.titleField];
  const regionLabel = template.regionLabel || "JAPAN";
  const siteTitle = template.siteTitle || "日本の歴史ノート";
  const bodyAttr = template.bodyClass ? ` class="${escapeHistoryHtml(template.bodyClass)}"` : "";
  const brandHref = template.brandHref || "index.html";
  const topNavLink = template.topNavHref && template.topNavLabel
    ? `\n      <a href="${escapeHistoryHtml(template.topNavHref)}">${escapeHistoryHtml(template.topNavLabel)}</a>`
    : "";
  const rows = template.fields.map(({ key, label }) => `
    <tr><th>${escapeHistoryHtml(label)}</th><td>${escapeHistoryHtml(record.fields[key] || "")}</td></tr>
  `).join("");

  const oneLineSection = template.directoryName === "person"
    ? ""
    : `\n    <section>\n      <h2>一言</h2>\n      <p class="entry-copy">${escapeHistoryHtml(record.oneLine || "")}</p>\n    </section>`;

  return `<!doctype html>
<html lang="ja">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHistoryHtml(title)} | ${escapeHistoryHtml(template.categoryLabel)}</title>
  <link rel="icon" type="image/png" href="../../favicon.png">
  <link rel="apple-touch-icon" href="../../favicon.png">
  <link rel="stylesheet" href="../../history.css">
  <script src="../../history.js" defer></script>
</head>
<body${bodyAttr}>
  <header class="site-header">
    <a class="brand" href="${escapeHistoryHtml(brandHref)}">歴史ノート</a>
    <nav class="site-nav" aria-label="ページ">${topNavLink}
      <a href="${escapeHistoryHtml(template.returnHref)}">${escapeHistoryHtml(template.listHeading)}へ戻る</a>
    </nav>
  </header>
  <main class="page-wrap page-wrap-narrow">
    <p class="eyebrow">${escapeHistoryHtml(regionLabel)} / ${escapeHistoryHtml(template.categoryLabel)}</p>
    <h1>${escapeHistoryHtml(title)}</h1>
    <table class="entry-page-table"><tbody>${rows}</tbody></table>${oneLineSection}
    <section>
      <h2>概要</h2>
      <div class="entry-overview">${buildHistoryOverviewHtml(record.overview)}</div>
    </section>
    <section>
      <h2>出典</h2>
      <p class="entry-copy">${escapeHistoryHtml(record.source || "")}</p>
    </section>
  </main>
  <footer class="site-footer">${escapeHistoryHtml(siteTitle)} / ${escapeHistoryHtml(template.categoryLabel)}</footer>
</body>
</html>`;
}

function parseHistoryRecords(contents, template) {
  if (!contents.trim()) return [];

  let records;
  try {
    records = JSON.parse(contents);
  } catch {
    throw new Error("records.jsonを読み取れません。ファイルを確認してください。");
  }
  if (!Array.isArray(records) || records.some((record) =>
    !record || typeof record.fileName !== "string" ||
    !/^[\p{L}\p{N}_-]+\.html$/u.test(record.fileName) ||
    !record.fields || typeof record.fields !== "object" || Array.isArray(record.fields) ||
    typeof record.fields[template.titleField] !== "string" ||
    typeof record.oneLine !== "string" || typeof record.overview !== "string"
  )) {
    throw new Error("records.jsonの形式が正しくありません。");
  }
  return records;
}

async function readPublishedHistoryRecords(template) {
  try {
    const response = await fetch(historyManifestName);
    if (!response.ok) {
      throw new Error(`records.jsonを読み込めませんでした (HTTP ${response.status})。`);
    }
    return {
      records: parseHistoryRecords(await response.text(), template),
      fromNetwork: true
    };
  } catch (error) {
    const inlineScript = document.querySelector("#initial-records");
    if (inlineScript) {
      return {
        records: parseHistoryRecords(inlineScript.textContent || "[]", template),
        fromNetwork: false
      };
    }
    throw error;
  }
}

async function readHistoryRecords(directoryHandle, template) {
  let manifestHandle;
  try {
    manifestHandle = await directoryHandle.getFileHandle(historyManifestName);
  } catch (error) {
    if (error.name === "NotFoundError") return [];
    throw error;
  }

  const contents = await (await manifestHandle.getFile()).text();
  return parseHistoryRecords(contents, template);
}

async function writeHistoryFile(directoryHandle, name, contents) {
  const fileHandle = await directoryHandle.getFileHandle(name, { create: true });
  const writable = await fileHandle.createWritable();
  await writable.write(contents);
  await writable.close();
}

const historyFavoritesStorageKey = "history-favorites-v1";
let fallbackFavoritesSet = new Set();

function readHistoryFavoritesSet() {
  try {
    const raw = window.localStorage.getItem(historyFavoritesStorageKey);
    if (!raw) return new Set(fallbackFavoritesSet);
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      const set = new Set(parsed.filter((item) => typeof item === "string"));
      fallbackFavoritesSet = new Set(set);
      return set;
    }
  } catch {
    // Fall back to in-memory set when localStorage is unavailable
  }
  return new Set(fallbackFavoritesSet);
}

function writeHistoryFavoritesSet(favSet) {
  fallbackFavoritesSet = new Set(favSet);
  try {
    window.localStorage.setItem(historyFavoritesStorageKey, JSON.stringify([...favSet]));
  } catch {
    // Ignore storage quota / access errors and keep in-memory state
  }
}

function makeHistoryFavoriteKey(category, fileName) {
  return `${category}:${String(fileName || "").toLowerCase()}`;
}

function isHistoryFavorite(category, fileName, favSet = readHistoryFavoritesSet()) {
  return favSet.has(makeHistoryFavoriteKey(category, fileName));
}

function toggleHistoryFavorite(category, fileName) {
  const favSet = readHistoryFavoritesSet();
  const key = makeHistoryFavoriteKey(category, fileName);
  let nextState;
  if (favSet.has(key)) {
    favSet.delete(key);
    nextState = false;
  } else {
    favSet.add(key);
    nextState = true;
  }
  writeHistoryFavoritesSet(favSet);
  return nextState;
}

function setupHistoryDetailFavorite() {
  if (document.body.dataset.historyCategory) return;
  const heading = document.querySelector("main h1");
  if (!heading) return;

  let decodedPath = "";
  try {
    decodedPath = decodeURIComponent(window.location.pathname.replace(/\\/g, "/"));
  } catch {
    decodedPath = window.location.pathname.replace(/\\/g, "/");
  }
  const match = decodedPath.match(/\/(china|japan)\/(person|war|other|chronicle|genealogy)\/([^/]+\.html)$/i);
  if (!match) return;

  const region = match[1].toLowerCase();
  const section = match[2].toLowerCase();
  const fileName = match[3];
  if (fileName.toLowerCase() === "index.html") return;

  let category = null;
  if (region === "china") {
    category = `china-${section}`;
  } else if (section === "person" || section === "war") {
    category = section;
  } else if (section === "other") {
    category = "glossary";
  }
  if (!category || category === "glossary" || category === "china-other") return;

  const pageTitle = heading.textContent.trim();
  const wrapper = document.createElement("div");
  wrapper.className = "entry-title-row";
  heading.parentNode.insertBefore(wrapper, heading);
  wrapper.append(heading);

  const favButton = document.createElement("button");
  favButton.type = "button";
  favButton.className = "entry-favorite-button";
  const starSpan = document.createElement("span");
  starSpan.className = "fav-icon";
  starSpan.setAttribute("aria-hidden", "true");
  const textSpan = document.createElement("span");
  favButton.append(starSpan, textSpan);
  wrapper.append(favButton);

  function refreshDetailButton() {
    const active = isHistoryFavorite(category, fileName);
    favButton.classList.toggle("is-active", active);
    favButton.setAttribute("aria-pressed", String(active));
    favButton.setAttribute(
      "aria-label",
      active ? `${pageTitle}をお気に入りから解除` : `${pageTitle}をお気に入りに登録`
    );
    starSpan.textContent = active ? "★" : "☆";
    textSpan.textContent = active ? "お気に入り登録済み" : "お気に入りに追加";
  }

  favButton.addEventListener("click", () => {
    toggleHistoryFavorite(category, fileName);
    refreshDetailButton();
  });

  window.addEventListener("pageshow", refreshDetailButton);
  window.addEventListener("storage", (event) => {
    if (!event.key || event.key === historyFavoritesStorageKey) refreshDetailButton();
  });

  refreshDetailButton();
}

function setupHistoryEditor() {
  const category = document.body.dataset.historyCategory;
  const template = historyTemplates[category];
  if (!template) return;

  const form = document.querySelector("#history-entry-form");
  const chooseFolderButton = document.querySelector("#choose-history-folder");
  const storageStatus = document.querySelector("#storage-status");
  const recordList = document.querySelector("#record-list");
  const emptyRecords = document.querySelector("#empty-records");
  const submitButton = document.querySelector("#submit-record");
  const fileNameInput = document.querySelector("[data-filename]");
  const entryDisclosure = document.querySelector(".entry-disclosure");
  const formActions = form.querySelector(".form-actions");
  let directoryHandle = null;
  let rememberedDirectoryHandle = null;
  let editingFileName = null;
  let cancelEditButton = null;
  let records = [];
  let publishedRecordsLoaded = false;
  let publishedFromNetwork = false;
  let allErasExpanded = false;
  let favoritesOnly = false;
  try {
    favoritesOnly = new URLSearchParams(window.location.search).get("fav") === "1";
  } catch {
    favoritesOnly = false;
  }
  const eraNav = document.querySelector("#china-era-nav");
  const searchInput = document.querySelector("#china-record-search");
  const toggleErasButton = document.querySelector("#china-toggle-eras");
  const favoriteFilterButton = document.querySelector("#favorite-filter-toggle");
  const favoriteCountBadge = document.querySelector("#favorite-count-badge");
  const supportsFavorites =
    category === "person" ||
    category === "war" ||
    category === "china-person" ||
    category === "china-war" ||
    category === "china-chronicle" ||
    category === "china-genealogy";
  const canEditRecords = category === "person" || category === "war" || Boolean(template.allowEdit);
  const shouldPreloadPublished = category === "person" || category === "war" || Boolean(template.preloadPublished);

  function updateFavoriteFilterButton(favSet = readHistoryFavoritesSet()) {
    if (!favoriteFilterButton) return;
    const favCount = records.reduce(
      (sum, rec) => sum + (isHistoryFavorite(category, rec.fileName, favSet) ? 1 : 0),
      0
    );
    favoriteFilterButton.classList.toggle("is-active", favoritesOnly);
    favoriteFilterButton.setAttribute("aria-pressed", String(favoritesOnly));
    const iconEl = favoriteFilterButton.querySelector(".fav-icon");
    if (iconEl) iconEl.textContent = favoritesOnly ? "★" : "☆";
    if (favoriteCountBadge) favoriteCountBadge.textContent = String(favCount);
  }

  function applyFavoriteButtonState(btn, active, title) {
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
    btn.textContent = active ? "★" : "☆";
    const label = active ? `${title}をお気に入りから解除` : `${title}をお気に入りに登録`;
    btn.setAttribute("aria-label", label);
    btn.title = label;
    const parentItem = btn.closest("li");
    if (parentItem) parentItem.classList.toggle("is-favorited", active);
  }

  function stopEditing() {
    form.reset();
    editingFileName = null;
    fileNameInput.disabled = false;
    submitButton.textContent = template.submitLabel;
    if (cancelEditButton) {
      cancelEditButton.remove();
      cancelEditButton = null;
    }
  }

  function startEditing(record) {
    editingFileName = record.fileName;
    form.querySelectorAll("[data-field]").forEach((input) => {
      input.value = record.fields[input.dataset.field] || "";
    });
    const oneLineInput = form.querySelector("[data-one-line]");
    if (oneLineInput) oneLineInput.value = record.oneLine || "";
    form.querySelector("[data-overview]").value = record.overview || "";
    form.querySelector("[data-source]").value = record.source || "";
    fileNameInput.value = record.fileName.replace(/\.html$/i, "");
    fileNameInput.disabled = true;
    submitButton.textContent = "変更を保存";

    if (!cancelEditButton) {
      cancelEditButton = document.createElement("button");
      cancelEditButton.type = "button";
      cancelEditButton.className = "secondary-button";
      cancelEditButton.textContent = "編集をキャンセル";
      cancelEditButton.addEventListener("click", () => {
        stopEditing();
        storageStatus.textContent = "編集をキャンセルしました。";
      });
      formActions.append(cancelEditButton);
    }

    entryDisclosure.open = true;
    form.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function createRecordListItem(record, favSet = readHistoryFavoritesSet()) {
    const item = document.createElement("li");
    const title = record.fields[template.titleField] || "";
    const link = document.createElement("a");
    link.href = `${template.recordHrefPrefix}${encodeURIComponent(record.fileName)}`;
    link.textContent = title;
    const content = document.createElement("div");
    content.className = "record-list-content";
    content.append(link);
    if (typeof record.fields.dynasty === "string" && record.fields.dynasty.trim()) {
      const badge = document.createElement("span");
      badge.className = "record-dynasty-badge";
      badge.textContent = record.fields.dynasty.trim();
      content.append(badge);
    }
    if (record.oneLine || template.directoryName !== "person") {
      const summary = document.createElement("p");
      summary.textContent = record.oneLine || "一言は未入力です。";
      content.append(summary);
    }
    item.append(content);

    const actions = document.createElement("div");
    actions.className = "record-item-actions";

    if (supportsFavorites) {
      const favKey = makeHistoryFavoriteKey(category, record.fileName);
      const isFav = favSet.has(favKey);
      item.classList.toggle("is-favorited", isFav);
      const favButton = document.createElement("button");
      favButton.type = "button";
      favButton.className = "record-favorite-button";
      favButton.dataset.favoriteKey = favKey;
      applyFavoriteButtonState(favButton, isFav, title);
      favButton.addEventListener("click", () => {
        const nextFav = toggleHistoryFavorite(category, record.fileName);
        if (favoritesOnly) {
          renderRecords();
        } else {
          recordList.querySelectorAll(".record-favorite-button").forEach((btn) => {
            if (btn.dataset.favoriteKey === favKey) {
              applyFavoriteButtonState(btn, nextFav, title);
            }
          });
          updateFavoriteFilterButton();
        }
      });
      actions.append(favButton);
    }

    if (canEditRecords && directoryHandle) {
      const editButton = document.createElement("button");
      editButton.type = "button";
      editButton.className = "secondary-button record-edit-button";
      editButton.textContent = "編集";
      editButton.addEventListener("click", () => startEditing(record));
      actions.append(editButton);
    }

    if (actions.childElementCount > 0) {
      item.append(actions);
    }
    return item;
  }

  function matchesRecordQuery(record, query) {
    if (!query) return true;
    const haystack = [
      record.fields[template.titleField] || "",
      record.fields.clan || "",
      record.fields.dynasty || "",
      record.fields.aliases || "",
      record.fields.origin || "",
      record.fields.period || "",
      record.fields.place || "",
      record.fields.related || "",
      record.fields.result || "",
      record.fields.era || "",
      record.oneLine || ""
    ].join(" ").toLowerCase();
    return haystack.includes(query);
  }

  function renderRecords(preserveOpenDetails = true) {
    const previouslyOpenIds = preserveOpenDetails
      ? new Set([...recordList.querySelectorAll("details.record-group[open]")].map((el) => el.id).filter(Boolean))
      : new Set();
    const favSet = readHistoryFavoritesSet();
    updateFavoriteFilterButton(favSet);

    recordList.replaceChildren();
    let orderedRecords = [...records].reverse();
    if (template.sortByYearAsc) {
      const parseChronicleYear = (rec) => {
        const raw = `${(rec.fields && rec.fields.name) || ""} ${rec.fileName || ""}`;
        const bcMatch = raw.match(/(?:紀元前|前|BC\s*|-)(\d+)/i);
        if (bcMatch) return -Number(bcMatch[1]);
        const adMatch = raw.match(/(\d+)/);
        return adMatch ? Number(adMatch[1]) : Number.MAX_SAFE_INTEGER;
      };
      orderedRecords = [...records].sort((a, b) => {
        const diff = parseChronicleYear(a) - parseChronicleYear(b);
        return diff !== 0 ? diff : String(a.fileName || "").localeCompare(String(b.fileName || ""), "ja");
      });
    }
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    const isFiltering = Boolean(query) || favoritesOnly;
    const filteredRecords = orderedRecords.filter((record) => {
      if (favoritesOnly && !isHistoryFavorite(category, record.fileName, favSet)) return false;
      return matchesRecordQuery(record, query);
    });

    if (template.groupByEras) {

      const groups = new Map();
      chinaHistoricalEras.forEach((eraInfo) => {
        groups.set(eraInfo.name, { info: eraInfo, items: [] });
      });
      const extraGroups = new Map();

      filteredRecords.forEach((record) => {
        const eraName = typeof record.fields.era === "string" ? record.fields.era.trim() : "";
        if (groups.has(eraName)) {
          groups.get(eraName).items.push(record);
        } else {
          const fallbackKey = eraName || "時代未入力";
          if (!extraGroups.has(fallbackKey)) {
            extraGroups.set(fallbackKey, { info: { name: fallbackKey, detail: "" }, items: [] });
          }
          extraGroups.get(fallbackKey).items.push(record);
        }
      });

      const allSections = [...groups.values(), ...extraGroups.values()];
      const activeHash = window.location.hash ? window.location.hash.slice(1) : "";
      const collapseByDefault = !isFiltering && orderedRecords.length > 30 && !allErasExpanded;

      const subcategoryAliases = {
        "魏": ["魏", "曹魏"],
        "蜀": ["蜀", "蜀漢", "季漢"],
        "呉": ["呉", "吳", "孫呉", "孫吳", "東呉"],
        "南宋": ["南宋", "劉宋", "宋"],
        "南斉": ["南斉", "南齊", "斉", "齊", "蕭斉", "蕭齊"],
        "北魏": ["北魏", "後魏", "元魏", "拓跋魏"],
        "東魏・北斉": ["東魏", "北斉", "北齊"],
        "西魏・北周": ["西魏", "北周"]
      };

      function resolveDynastyString(dynStr, subcategories) {
        const dyn = (dynStr || "").trim();
        const primaryDyn = dyn.replace(/[（(][^）)]*[）)]/g, "").trim();
        const tokens = primaryDyn.split(/[・→／/、,\s]+/).filter(Boolean);
        const candidates = subcategories
          .filter((sub) => sub !== "その他・諸政権")
          .map((sub) => ({
            sub,
            keys: subcategoryAliases[sub] ? [sub, ...subcategoryAliases[sub]] : [sub]
          }));

        for (const { sub, keys } of candidates) {
          if (keys.some((k) => primaryDyn === k || primaryDyn.startsWith(k))) return sub;
        }
        for (const { sub, keys } of candidates) {
          if (tokens.some((t) => keys.includes(t))) return sub;
        }
        for (const { sub, keys } of candidates) {
          if (keys.some((k) => (k.length > 1 || k === sub) && primaryDyn.includes(k))) return sub;
        }
        for (const { sub, keys } of candidates) {
          if (keys.some((k) => (k.length > 1 || k === sub) && dyn.includes(k))) return sub;
        }
        return subcategories.includes("その他・諸政権") ? "その他・諸政権" : "その他";
      }

      function resolveSubcategories(record, subcategories) {
        const explicit = typeof record.fields.subera === "string" ? record.fields.subera.trim() : "";
        if (explicit && subcategories.includes(explicit)) return [explicit];
        const dyn = typeof record.fields.dynasty === "string" ? record.fields.dynasty.trim() : "";
        const sides = dyn.split(/\s*(?:vs\.?|VS\.?|対|×)\s*/).filter(Boolean);
        if (sides.length > 1) {
          const matched = [];
          for (const side of sides) {
            const sub = resolveDynastyString(side, subcategories);
            if (!matched.includes(sub)) matched.push(sub);
          }
          if (matched.length > 0) return matched;
        }
        return [resolveDynastyString(dyn, subcategories)];
      }

      if (eraNav) {
        eraNav.replaceChildren();
        allSections.forEach((groupData, index) => {
          if (isFiltering && groupData.items.length === 0) return;
          const pill = document.createElement("a");
          pill.className = groupData.items.length > 0 ? "china-era-pill has-records" : "china-era-pill";
          pill.href = `#era-section-${index}`;
          const label = document.createElement("span");
          label.textContent = groupData.info.name;
          pill.append(label);
          if (groupData.items.length > 0) {
            const count = document.createElement("span");
            count.className = "china-era-count";
            count.textContent = String(groupData.items.length);
            pill.append(count);
          }
          pill.addEventListener("click", () => {
            const target = document.getElementById(`era-section-${index}`);
            if (target && target.tagName === "DETAILS") target.open = true;
          });
          eraNav.append(pill);
        });
      }

      if (toggleErasButton) {
        toggleErasButton.hidden = isFiltering || orderedRecords.length <= 30;
        toggleErasButton.textContent = allErasExpanded ? "すべて折りたたむ" : "すべて展開";
      }

      let renderedCount = 0;
      allSections.forEach((groupData, index) => {
        if (isFiltering && groupData.items.length === 0) return;
        renderedCount++;
        const sectionId = `era-section-${index}`;
        const hasSubMatch = activeHash.startsWith(`${sectionId}-sub-`);
        if (groupData.items.length > 0) {
          const group = document.createElement("details");
          group.className = "record-group";
          group.id = sectionId;
          if (
            !collapseByDefault ||
            activeHash === sectionId ||
            hasSubMatch ||
            isFiltering ||
            previouslyOpenIds.has(sectionId)
          ) {
            group.open = true;
          }
          const heading = document.createElement("summary");
          heading.className = "record-group-heading";
          const mainSpan = document.createElement("span");
          mainSpan.className = "era-heading-main";
          const titleSpan = document.createElement("span");
          titleSpan.textContent = groupData.info.name;
          const countBadge = document.createElement("span");
          countBadge.className = "era-count-badge";
          countBadge.textContent = `${groupData.items.length}件`;
          mainSpan.append(titleSpan, countBadge);
          heading.append(mainSpan);
          if (groupData.info.detail) {
            const subSpan = document.createElement("span");
            subSpan.className = "era-sub";
            subSpan.textContent = groupData.info.detail;
            heading.append(subSpan);
          }
          group.append(heading);

          if (Array.isArray(groupData.info.subcategories) && groupData.info.subcategories.length > 0) {
            const subMap = new Map();
            groupData.info.subcategories.forEach((subName) => subMap.set(subName, []));
            groupData.items.forEach((rec) => {
              const subNames = resolveSubcategories(rec, groupData.info.subcategories);
              subNames.forEach((subName) => {
                if (!subMap.has(subName)) subMap.set(subName, []);
                subMap.get(subName).push(rec);
              });
            });

            const subNav = document.createElement("div");
            subNav.className = "china-subera-nav";
            subMap.forEach((subItems, subName) => {
              if (isFiltering && subItems.length === 0) return;
              const subPill = document.createElement("a");
              subPill.className = subItems.length > 0 ? "china-era-pill has-records" : "china-era-pill";
              subPill.href = `#${sectionId}-sub-${encodeURIComponent(subName)}`;
              const sLabel = document.createElement("span");
              sLabel.textContent = subName;
              subPill.append(sLabel);
              if (subItems.length > 0) {
                const sCount = document.createElement("span");
                sCount.className = "china-era-count";
                sCount.textContent = String(subItems.length);
                subPill.append(sCount);
              }
              subNav.append(subPill);
            });
            group.append(subNav);

            subMap.forEach((subItems, subName) => {
              if (isFiltering && subItems.length === 0) return;
              const subSec = document.createElement("section");
              subSec.className = subItems.length > 0 ? "record-subgroup" : "record-subgroup record-subgroup-empty";
              subSec.id = `${sectionId}-sub-${encodeURIComponent(subName)}`;
              const subHeading = document.createElement("h4");
              subHeading.className = "record-subgroup-heading";
              const subTitle = document.createElement("span");
              subTitle.textContent = subName;
              subHeading.append(subTitle);
              if (subItems.length > 0) {
                const subBadge = document.createElement("span");
                subBadge.className = "era-subcount-badge";
                subBadge.textContent = `${subItems.length}件`;
                subHeading.append(subBadge);
              }
              subSec.append(subHeading);
              if (subItems.length > 0) {
                const list = document.createElement("ul");
                list.className = "record-list";
                subItems.forEach((record) => list.append(createRecordListItem(record, favSet)));
                subSec.append(list);
              } else {
                const emptySub = document.createElement("p");
                emptySub.className = "era-empty-note";
                emptySub.textContent = "この政権の記録はまだありません。";
                subSec.append(emptySub);
              }
              group.append(subSec);
            });
          } else {
            const list = document.createElement("ul");
            list.className = "record-list";
            groupData.items.forEach((record) => list.append(createRecordListItem(record, favSet)));
            group.append(list);
          }

          recordList.append(group);
        } else {
          const group = document.createElement("section");
          group.className = "record-group";
          group.id = sectionId;
          const heading = document.createElement("h3");
          heading.className = "record-group-heading";
          const titleSpan = document.createElement("span");
          titleSpan.textContent = groupData.info.name;
          heading.append(titleSpan);
          if (groupData.info.detail) {
            const subSpan = document.createElement("span");
            subSpan.className = "era-sub";
            subSpan.textContent = groupData.info.detail;
            heading.append(subSpan);
          }
          const emptyNote = document.createElement("p");
          emptyNote.className = "era-empty-note";
          emptyNote.textContent = "この時代の記録はまだありません。";
          group.append(heading, emptyNote);
          recordList.append(group);
        }
      });

      if (eraNav) eraNav.hidden = renderedCount === 0;
      emptyRecords.hidden = renderedCount !== 0;
      if (renderedCount === 0) {
        if (favoritesOnly && query) {
          emptyRecords.textContent = `お気に入りの中で「${searchInput.value.trim()}」に一致する項目はありません。`;
        } else if (favoritesOnly) {
          emptyRecords.textContent = "お気に入りに登録された項目はまだありません。各項目右側の「☆」ボタン、または個別ページから登録できます。";
        } else if (query) {
          emptyRecords.textContent = `「${searchInput.value.trim()}」に一致する項目はありません。`;
        } else {
          emptyRecords.textContent = "まだ登録された項目はありません。";
        }
      }
      return;
    }

    if (category === "person" || category === "war") {
      const groupingField = category === "person" ? "clan" : "era";
      const emptyGroupLabel = category === "person" ? "氏未入力" : "時代未入力";
      const groups = new Map();
      filteredRecords.forEach((record) => {
        const groupValue = typeof record.fields[groupingField] === "string"
          ? record.fields[groupingField].trim()
          : "";
        const groupKey = groupValue || null;
        if (!groups.has(groupKey)) groups.set(groupKey, []);
        groups.get(groupKey).push(record);
      });

      groups.forEach((groupRecords, groupValue) => {
        const group = document.createElement("section");
        group.className = "record-group";
        const heading = document.createElement("h3");
        heading.className = "record-group-heading";
        heading.textContent = groupValue || emptyGroupLabel;
        const list = document.createElement("ul");
        list.className = "record-list";
        groupRecords.forEach((record) => list.append(createRecordListItem(record, favSet)));
        group.append(heading, list);
        recordList.append(group);
      });
    } else if (filteredRecords.length > 0) {
      const list = document.createElement("ul");
      list.className = "record-list";
      filteredRecords.forEach((record) => list.append(createRecordListItem(record, favSet)));
      recordList.append(list);
    }

    emptyRecords.hidden = filteredRecords.length !== 0;
    if (filteredRecords.length === 0) {
      if (favoritesOnly && query) {
        emptyRecords.textContent = `お気に入りの中で「${searchInput.value.trim()}」に一致する項目はありません。`;
      } else if (favoritesOnly) {
        emptyRecords.textContent = "お気に入りに登録された項目はまだありません。各項目右側の「☆」ボタン、または個別ページから登録できます。";
      } else if (query) {
        emptyRecords.textContent = `「${searchInput.value.trim()}」に一致する項目はありません。`;
      } else {
        emptyRecords.textContent = "まだ登録された項目はありません。";
      }
    }
  }

  async function loadPublishedRecords() {
    try {
      const loaded = await readPublishedHistoryRecords(template);
      records = loaded.records;
      publishedFromNetwork = loaded.fromNetwork;
      publishedRecordsLoaded = true;
      renderRecords();
      if (window.location.hash) {
        const target = document.getElementById(window.location.hash.slice(1));
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } catch (error) {
      emptyRecords.hidden = false;
      emptyRecords.textContent = `一覧を読み込めませんでした: ${error.message}`;
    }
  }

  async function connectToDirectory(selectedDirectory, readDirectoryRecords = true) {
    if (readDirectoryRecords) {
      records = await readHistoryRecords(selectedDirectory, template);
    }
    if (editingFileName !== null) stopEditing();
    directoryHandle = selectedDirectory;
    rememberedDirectoryHandle = selectedDirectory;
    if (readDirectoryRecords || publishedRecordsLoaded) renderRecords();
  }

  async function restoreRememberedDirectory() {
    if (!window.indexedDB) return;

    try {
      rememberedDirectoryHandle = await readSavedHistoryDirectory(category);
      if (!rememberedDirectoryHandle ||
          rememberedDirectoryHandle.name !== template.directoryName) return;

      const permission = await rememberedDirectoryHandle.queryPermission({ mode: "readwrite" });
      if (permission === "granted") {
        const readDirectoryRecords = !shouldPreloadPublished || !publishedFromNetwork;
        await connectToDirectory(rememberedDirectoryHandle, readDirectoryRecords);
        storageStatus.textContent = `${template.directoryName}フォルダーに自動接続しました。作成したHTMLと一覧はこのフォルダーに保存されます。`;
      } else {
        storageStatus.textContent = `前回選択した「${template.directoryName}」フォルダーを記憶しています。再接続するには保存先ボタンから同じフォルダーを選択してください。`;
      }
    } catch (error) {
      storageStatus.textContent = `保存先を復元できませんでした: ${error.message}`;
    }
  }

  chooseFolderButton.addEventListener("click", async () => {
    if (typeof window.showDirectoryPicker !== "function") {
      storageStatus.textContent = "このブラウザーはフォルダーへの直接保存に対応していません。ChromeまたはEdgeをご利用ください。";
      return;
    }

    try {
      const pickerOptions = { mode: "readwrite", id: `history-${category}` };
      if (rememberedDirectoryHandle) pickerOptions.startIn = rememberedDirectoryHandle;
      const selectedDirectory = await window.showDirectoryPicker(pickerOptions);
      if (selectedDirectory.name !== template.directoryName) {
        storageStatus.textContent = `「${template.directoryName}」フォルダーを選択してください。`;
        return;
      }

      await connectToDirectory(selectedDirectory);
      if (window.indexedDB) {
        try {
          await saveHistoryDirectory(category, selectedDirectory);
          storageStatus.textContent = `${template.directoryName}フォルダーに接続しました。次回から自動接続を試みます。`;
        } catch (error) {
          storageStatus.textContent = `${template.directoryName}フォルダーに接続しましたが、保存先を記憶できませんでした: ${error.message}`;
        }
      } else {
        storageStatus.textContent = `${template.directoryName}フォルダーに接続しました。このブラウザーでは保存先を記憶できません。`;
      }
    } catch (error) {
      if (error.name === "AbortError") return;
      storageStatus.textContent = `フォルダーを読み込めませんでした: ${error.message}`;
    }
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!directoryHandle) {
      storageStatus.textContent = `先に「${template.directoryName}」フォルダーを選択してください。`;
      return;
    }

    const baseName = fileNameInput.value.trim().replace(/\.html$/i, "");
    if (!/^[\p{L}\p{N}_-]+$/u.test(baseName) ||
        /^(CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])$/i.test(baseName)) {
      storageStatus.textContent = "HTML名には日本語、英数字、_、- のみを使ってください。";
      return;
    }

    const isEditing = editingFileName !== null;
    const fileName = isEditing ? editingFileName : `${baseName}.html`;
    if (!isEditing && records.some((record) => record.fileName.toLowerCase() === fileName.toLowerCase())) {
      storageStatus.textContent = "同じHTML名が一覧にあります。別の名前を指定してください。";
      return;
    }

    submitButton.disabled = true;
    const fields = {};
    form.querySelectorAll("[data-field]").forEach((input) => {
      fields[input.dataset.field] = input.value.trim();
    });
    const oneLineInput = form.querySelector("[data-one-line]");
    const existingForOneLine = isEditing ? records.find((item) => item.fileName === editingFileName) : null;
    const record = {
      fileName,
      fields,
      oneLine: oneLineInput ? oneLineInput.value.trim() : (existingForOneLine ? existingForOneLine.oneLine || "" : ""),
      overview: form.querySelector("[data-overview]").value.trim(),
      source: form.querySelector("[data-source]").value.trim(),
      savedAt: new Date().toISOString()
    };

    try {
      if (!isEditing) {
        try {
          await directoryHandle.getFileHandle(fileName);
          storageStatus.textContent = "同じ名前のファイルがすでにあります。別のHTML名を指定してください。";
          return;
        } catch (error) {
          if (error.name !== "NotFoundError") throw error;
        }
      }

      await writeHistoryFile(directoryHandle, fileName, buildHistoryEntryHtml(template, record));
      const nextRecords = isEditing
        ? records.map((savedRecord) => savedRecord.fileName === editingFileName ? record : savedRecord)
        : [...records, record];
      try {
        await writeHistoryFile(directoryHandle, historyManifestName, JSON.stringify(nextRecords, null, 2));
      } catch (error) {
        storageStatus.textContent = `HTMLは${isEditing ? "更新" : "作成"}されましたが一覧を保存できませんでした: ${error.message}`;
        return;
      }

      records = nextRecords;
      renderRecords();
      if (isEditing) {
        stopEditing();
        storageStatus.textContent = `「${fields[template.titleField]}」の${template.categoryLabel}情報を更新しました。`;
      } else {
        form.reset();
        storageStatus.textContent = `「${fields[template.titleField]}」のHTMLを作成し、一覧に追加しました。`;
      }
    } catch (error) {
      storageStatus.textContent = `保存に失敗しました: ${error.message}`;
    } finally {
      submitButton.disabled = false;
    }
  });

  const storagePanel = document.querySelector(".storage-panel");
  const supportsDirectoryPicker = typeof window.showDirectoryPicker === "function";

  if (!supportsDirectoryPicker) {
    if (storagePanel) storagePanel.hidden = true;
    if (entryDisclosure) entryDisclosure.hidden = true;
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => renderRecords());
  }
  if (favoriteFilterButton) {
    favoriteFilterButton.addEventListener("click", () => {
      favoritesOnly = !favoritesOnly;
      renderRecords();
    });
  }
  if (toggleErasButton) {
    toggleErasButton.addEventListener("click", () => {
      allErasExpanded = !allErasExpanded;
      renderRecords(false);
    });
  }
  window.addEventListener("pageshow", () => {
    if (publishedRecordsLoaded || directoryHandle) renderRecords();
  });
  window.addEventListener("storage", (event) => {
    if ((!event.key || event.key === historyFavoritesStorageKey) && (publishedRecordsLoaded || directoryHandle)) {
      renderRecords();
    }
  });
  window.addEventListener("hashchange", () => {
    const targetId = window.location.hash ? window.location.hash.slice(1) : "";
    if (!targetId) return;
    const target = document.getElementById(targetId);
    if (!target) return;
    const parentDetails = target.tagName === "DETAILS" ? target : target.closest("details");
    if (parentDetails) parentDetails.open = true;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  if (shouldPreloadPublished) loadPublishedRecords();
  if (supportsDirectoryPicker) restoreRememberedDirectory();
}

setupHistoryEditor();
setupHistoryDetailFavorite();
setupMobileBookMode();

function setupMobileBookMode() {
  if (document.querySelector("[data-history-page]")) return;

  const overviewEl = document.querySelector(".entry-overview");
  const warSections = !overviewEl
    ? Array.from(document.querySelectorAll("main.page-grid > section")).filter((sec) => sec.id !== "sec-source")
    : [];

  if (!overviewEl && warSections.length === 0) return;

  const storageKey = "history-mobile-reading-mode";
  let mode = "vertical";
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === "horizontal" || saved === "vertical") mode = saved;
  } catch (e) {}

  const h1 = document.querySelector("h1");
  const pageTitle = h1 ? h1.textContent.trim() : document.title.split("|")[0].trim();

  function applyTateChuYoko(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    const textNodes = [];
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement && node.parentElement.classList.contains("tcy")) continue;
      if (/\d{2}[月日歳回人万千百州郡県巻条品度騎艘]/.test(node.nodeValue)) {
        textNodes.push(node);
      }
    }
    const regex = /(^|[^\d])(\d{2})(?=[月日歳回人万千百州郡県巻条品度騎艘])/g;
    textNodes.forEach((tn) => {
      const val = tn.nodeValue;
      let lastIndex = 0;
      let match;
      const frag = document.createDocumentFragment();
      let changed = false;
      regex.lastIndex = 0;
      while ((match = regex.exec(val)) !== null) {
        const prefix = match[1];
        const digits = match[2];
        const startIdx = match.index + prefix.length;
        if (startIdx > lastIndex) {
          frag.appendChild(document.createTextNode(val.slice(lastIndex, startIdx)));
        }
        const span = document.createElement("span");
        span.className = "tcy";
        span.textContent = digits;
        frag.appendChild(span);
        lastIndex = startIdx + digits.length;
        changed = true;
      }
      if (changed) {
        if (lastIndex < val.length) {
          frag.appendChild(document.createTextNode(val.slice(lastIndex)));
        }
        tn.parentNode.replaceChild(frag, tn);
      }
    });
  }

  const spreads = [];

  function wrapRunIntoSpread(parent, runNodes, runningLabel) {
    const textLen = runNodes.reduce((acc, el) => acc + (el.textContent || "").trim().length, 0);
    if (textLen < 80) return;

    const spread = document.createElement("div");
    spread.className = "book-spread";

    const head = document.createElement("div");
    head.className = "book-running-head";
    const headTitle = document.createElement("span");
    headTitle.textContent = runningLabel || pageTitle;
    const headHint = document.createElement("span");
    headHint.className = "book-running-hint";
    headHint.textContent = "◀ 右から左へスワイプ";
    head.append(headTitle, headHint);

    const scroller = document.createElement("div");
    scroller.className = "book-scroller";

    const pager = document.createElement("div");
    pager.className = "book-pager";
    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "book-page-btn";
    nextBtn.textContent = "◀ 次頁";
    const status = document.createElement("span");
    status.className = "book-page-status";
    status.textContent = "1 / 1 頁";
    const prevBtn = document.createElement("button");
    prevBtn.type = "button";
    prevBtn.className = "book-page-btn";
    prevBtn.textContent = "前頁 ▶";
    pager.append(nextBtn, status, prevBtn);

    parent.insertBefore(spread, runNodes[0]);
    runNodes.forEach((n) => scroller.appendChild(n));
    applyTateChuYoko(scroller);
    spread.append(head, scroller, pager);

    let snapTimer = null;
    let isProgrammatic = false;

    function getMetrics() {
      const pw = Math.max(1, scroller.clientWidth);
      const sw = Math.max(pw, scroller.scrollWidth);
      const total = Math.max(1, Math.ceil((sw - 6) / pw));
      const offset = Math.abs(scroller.scrollLeft);
      const current = Math.min(total, Math.max(1, Math.round(offset / pw) + 1));
      return { pw, total, current };
    }

    function updatePager() {
      if (!document.body.classList.contains("mobile-book-vertical")) return;
      const { total, current } = getMetrics();
      status.textContent = `${current} / ${total} 頁`;
      prevBtn.disabled = current <= 1;
      nextBtn.disabled = current >= total;
    }

    function goToPage(targetPage) {
      const { pw, total } = getMetrics();
      const clamped = Math.min(total, Math.max(1, targetPage));
      isProgrammatic = true;
      scroller.scrollTo({ left: -(clamped - 1) * pw, behavior: "smooth" });
      window.setTimeout(() => {
        isProgrammatic = false;
        updatePager();
      }, 360);
    }

    nextBtn.addEventListener("click", () => {
      const { current } = getMetrics();
      goToPage(current + 1);
    });
    prevBtn.addEventListener("click", () => {
      const { current } = getMetrics();
      goToPage(current - 1);
    });

    scroller.addEventListener("scroll", () => {
      updatePager();
      if (isProgrammatic || !document.body.classList.contains("mobile-book-vertical")) return;
      if (snapTimer) window.clearTimeout(snapTimer);
      snapTimer = window.setTimeout(() => {
        const { pw, current } = getMetrics();
        const targetLeft = -(current - 1) * pw;
        if (Math.abs(scroller.scrollLeft - targetLeft) > 8) {
          isProgrammatic = true;
          scroller.scrollTo({ left: targetLeft, behavior: "smooth" });
          window.setTimeout(() => { isProgrammatic = false; }, 260);
        }
      }, 150);
    }, { passive: true });

    spreads.push({ scroller, updatePager });
  }

  if (overviewEl) {
    const children = Array.from(overviewEl.children);
    let run = [];
    for (let i = 0; i < children.length; i++) {
      const el = children[i];
      const isHeading = el.tagName === "H3" && el.classList.contains("overview-heading");
      const isCopy = el.tagName === "P" && el.classList.contains("entry-copy");

      if (isCopy) {
        run.push(el);
      } else if (isHeading) {
        const nextEl = children[i + 1];
        const nextIsCopy = nextEl && nextEl.tagName === "P" && nextEl.classList.contains("entry-copy");
        if (nextIsCopy) {
          run.push(el);
        } else {
          if (run.length > 0) {
            wrapRunIntoSpread(overviewEl, run, pageTitle);
            run = [];
          }
        }
      } else {
        if (run.length > 0) {
          wrapRunIntoSpread(overviewEl, run, pageTitle);
          run = [];
        }
      }
    }
    if (run.length > 0) {
      wrapRunIntoSpread(overviewEl, run, pageTitle);
    }
  } else {
    warSections.forEach((sec) => {
      const h2 = sec.querySelector("h2");
      const secTitle = h2 ? `${pageTitle}・${h2.textContent.trim()}` : pageTitle;
      const children = Array.from(sec.children);
      let run = [];
      for (let i = 0; i < children.length; i++) {
        const el = children[i];
        if (el.tagName === "P" && el.classList.contains("editorial-copy")) {
          run.push(el);
        } else {
          if (run.length > 0) {
            wrapRunIntoSpread(sec, run, secTitle);
            run = [];
          }
        }
      }
      if (run.length > 0) {
        wrapRunIntoSpread(sec, run, secTitle);
      }
    });
  }

  if (spreads.length === 0) return;

  const toggleBtn = document.createElement("button");
  toggleBtn.type = "button";
  toggleBtn.className = "book-toggle-btn";
  toggleBtn.setAttribute("aria-label", "縦書き・横書きを切り替え");
  document.body.appendChild(toggleBtn);

  function applyMode(nextMode) {
    mode = nextMode;
    const isVertical = mode === "vertical";
    document.body.classList.toggle("mobile-book-vertical", isVertical);
    toggleBtn.innerHTML = isVertical
      ? `<span class="book-toggle-icon" aria-hidden="true">横</span><span>横書に切替</span>`
      : `<span class="book-toggle-icon" aria-hidden="true">縦</span><span>縦書（本）</span>`;
    try {
      localStorage.setItem(storageKey, mode);
    } catch (e) {}
    if (isVertical) {
      window.requestAnimationFrame(() => {
        spreads.forEach((s) => {
          s.scroller.scrollLeft = 0;
          s.updatePager();
        });
      });
    }
  }

  toggleBtn.addEventListener("click", () => {
    applyMode(mode === "vertical" ? "horizontal" : "vertical");
  });

  window.addEventListener("resize", () => {
    spreads.forEach((s) => s.updatePager());
  });

  applyMode(mode);
}
