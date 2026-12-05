// Starters 考前練習 ── Service Worker（離線可用＋自動更新）
// ⚠️ 改了 index.html、data/items.js、sw.js 或任何音檔／圖片，都要把 CACHE 的版號往上加，
//    不然已經裝過的 iPad 會一直用舊檔案。
const CACHE = "csq-v7";   // v7：考完自動給建議（老師報告三層、家長訊息、用書、跟上次比）；v6：練習關卡 RW3 拼字／RW4 讀句填空／RW5 看圖回答、換生日蛋糕和畫畫女孩圖；v5：聽力放慢到約 150 wpm、讀寫 P2 大圖固定；v4：備份還原加格式檢查、紀錄畫面全部跳脫；v3：媒體檔改成一個一個預存（單檔失敗不會害全部沒存到）
const CORE = ["./", "index.html", "data/items.js", "manifest.webmanifest", "icon-192.png", "icon-512.png"];

// 從題目資料算出要預先快取的圖片和音檔，加題組時不用手動維護清單。
// items.js 是寫給網頁用的（window.STARTERS_DATA），SW 裡沒有 window，先借 self 給它用。
self.window = self;
importScripts("data/items.js");
function mediaList(data) {
  const out = new Set(["audio/again.mp3"]);
  const walk = o => {
    if (Array.isArray(o)) return o.forEach(walk);
    if (o && typeof o === "object") {
      if (typeof o.img === "string") out.add(`img/${o.img}.png`);
      if (typeof o.audio === "string") out.add(o.audio);   // 練習關卡：單字、句子音檔直接寫路徑
      Object.values(o).forEach(walk);
    }
  };
  ((data && data.sets) || []).forEach(set => {
    walk(set.parts);
    set.parts.forEach(p => {
      if (!p.audio) return;
      out.add(`audio/${set.id}/${p.id}.mp3`);
      p.audio.segs.forEach(sg => out.add(`audio/${set.id}/${p.id}_${sg.id}.mp3`));
    });
  });
  walk(data && data.practice);
  return [...out];
}
const MEDIA = mediaList(self.STARTERS_DATA);

self.addEventListener("install", e => {
  // cache:"reload" 強制繞過瀏覽器 HTTP 快取，避免「版號換了、裝進去的還是舊檔」（單字大冒險 2026-09-20 踩過）
  // App 本體抓失敗就讓安裝失敗（瀏覽器下次會重試），不要變成「裝好了但快取是空的」。
  // 媒體檔一個一個存：addAll 是全有全無，91 個裡掉 1 個就會一個都沒存到；漏的第一次用到時再抓。
  e.waitUntil(caches.open(CACHE).then(c =>
    c.addAll(CORE.map(u => new Request(u, {cache: "reload"})))
      .then(() => Promise.allSettled(MEDIA.map(u => c.add(new Request(u, {cache: "reload"})))))
      .then(rs => { const bad = rs.filter(r => r.status === "rejected").length;
        if (bad) console.warn(`precache: ${bad} 個媒體檔沒存到`); })));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

// iPad Safari 播音檔會發 Range 請求（只要一段），快取裡的完整檔案要切成 206 回去，不然可能播不出來。
async function sliceForRange(req, res) {
  const range = req.headers.get("range");
  if (!range || !res || res.status !== 200) return res;
  const buf = await res.arrayBuffer();
  const m = /bytes=(\d*)-(\d*)/.exec(range) || [];
  const size = buf.byteLength;
  let start = m[1] ? parseInt(m[1], 10) : 0;
  let end = m[2] ? parseInt(m[2], 10) : size - 1;
  if (!m[1] && m[2]) { start = size - parseInt(m[2], 10); end = size - 1; }
  end = Math.min(end, size - 1);
  return new Response(buf.slice(start, end + 1), {status: 206, headers: {
    "Content-Type": res.headers.get("Content-Type") || "audio/mpeg",
    "Content-Range": `bytes ${start}-${end}/${size}`,
    "Content-Length": String(end - start + 1),
    "Accept-Ranges": "bytes"}});
}

self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  // 圖片、音檔：安裝時已預先存好；萬一有漏的（例如之後手動加的圖），第一次用到才抓、抓到就存
  if (url.pathname.includes("/img/") || url.pathname.includes("/audio/")) {
    const key = new Request(url.href);   // 不帶 Range header 的完整請求當快取鍵
    e.respondWith(caches.match(key).then(hit => {
      if (hit) return sliceForRange(e.request, hit);
      return fetch(key).then(res => {
        if (res.ok && res.status === 200) {
          const copy = res.clone(); caches.open(CACHE).then(c => c.put(key, copy));
        }
        return sliceForRange(e.request, res);
      });
    }).catch(() => new Response("", {status: 404})));
    return;
  }
  e.respondWith(caches.match(e.request, {ignoreSearch: url.pathname.endsWith("/") || url.pathname.endsWith("index.html")})
    .then(r => r || fetch(e.request))
    .catch(() => caches.match("index.html")));
});
self.addEventListener("message", e => { if (e.data === "skipWaiting") self.skipWaiting(); });
