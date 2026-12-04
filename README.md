# Starters 考前練習 App（第一版）

劍橋 Pre A1 Starters 考前練習用的 PWA（可加到 iPad 主畫面、離線可用）。
單檔 `index.html`＋題目資料 `data/items.js`，不用安裝、不用建置。

內容：**模擬考 A**（聽力 4 部分＋讀寫 5 部分＋口說老師評分）、自動算分、學習紀錄、紙本成績輸入、列印學生卷／教師版、聽力播放頁。
**練習關卡（v1.3，2026-12-05）**：讀寫 P3「拼字練功」、P4「讀句填空」、P5「看圖回答」三關可以玩，其他關卡還是「即將推出」。
老師在「練習關卡」頁決定哪幾關孩子在家能玩（沒開放的在家看不到）。

## 檔案

| 檔案 | 做什麼 |
|---|---|
| `index.html` | 整個 App（畫面、計分、紀錄、列印） |
| `data/items.js` | 所有題目、聽力稿、答案（**必須是合法 JSON**，見下面） |
| `sw.js` | 離線快取＋自動更新（改任何檔案都要改 `CACHE` 版號） |
| `audio/` | 聽力 mp3（`tools/make_audio.py` 產生） |
| `img/` | ARASAAC 圖（`tools/fetch_images.py` 抓） |
| `圖片對照表.html` | 每張圖＋意思＋用在哪題，給老師用眼睛檢查 |
| `audio/words/`、`audio/practice/` | 練習關卡的單字、句子音檔（`tools/make_audio.py --practice` 產生） |
| `tools/` | 產音檔、抓圖、產對照表、查字表（`check_wordlist.py`）的 Python 腳本 |

## 怎麼用

- 本機試跑：在 `app/` 底下 `python3 -m http.server 8000`，開 `http://localhost:8000`
- 老師密碼預設 **1234**（設定裡可改）。老師模式可以：跳到任一部分、口說評分、刪紀錄／還原、紙本成績輸入、列印。
- 列印：首頁「列印試卷」，或直接開 `index.html?print=student&set=mockA`、`index.html?print=teacher&set=mockA`。
- 紀錄存在 localStorage `csq_records_v1`（設定 `csq_settings_v1`、未做完的測驗 `csq_progress_v1`）。**記得常按「下載備份檔」**。

## 加一份新題組（例如模擬考 B、練習關卡）

只要在 `data/items.js` 的 `sets` 陣列加一個物件，不用改程式：

```
{ "id": "mockB", "title": "模擬考 B", "kind": "mock",      ← kind 是 mock 才會出現在首頁「開始」
  "papers": {...}, "shields": {...},                        ← 照抄 mockA
  "parts": [ { "id": "L1", "paper": "L", "type": "nameLine", ... }, ... ] }
```

每個部分的 `type` 決定用哪種畫面（照 mockA 的格式抄一份改內容）：

| type | 題型 | 主要欄位 |
|---|---|---|
| `nameLine` | 聽力 P1 名字連線 | `scene`（物件加 `target`）、`names.top/bottom`、`items[].name/answer` |
| `writeAnswer` | 聽力 P2 寫名字／數字 | `items[].q/kind("name"或"number")/accept[]` |
| `pick3` | 聽力 P3 三選一 | `items[].q/opts[3]/answer("A"/"B"/"C")` |
| `colour` | 聽力 P4 塗色 | `scene`（球 `{"shape":"ball","id":"b2",...}`）、`items[].ball/answer` |
| `tickCross` | 讀寫 P1 ✓✗ | `examples[]`、`items[].pic/text/answer(true/false)` |
| `yesNo` | 讀寫 P2 | `scene`、`items[].text/answer("yes"/"no")` |
| `letters` | 讀寫 P3 排字母 | `items[].pic/letters[]/answer` |
| `cloze` | 讀寫 P4 填空 | `box[]`、`text[]`（`{1}`…`{5}` 是空格、`{ex}` 是範例）、`items[].answer` |
| `story` | 讀寫 P5 看圖故事 | `panels[3]`、`items[].panel/q/pre/accept[]` |
| `speaking` | 口說評分 | `scene`、`cards[]`、`sections[].lines[]`（`scored:false` 不計分） |

- 圖片寫法：`{"img":"cat"}` ＝ `img/cat.png`；或 `{"scene":{w,h,objects:[...]}}` 自己拼。
- 場景背景 `bg` 可用：`park` `room` `kitchen` `beach` `garden` `plain`。
- 有聽力的部分加 `"audio": {"intro":..., "gap":秒數, "afterExample":..., "segs":[{"id":"ex","lines":[["adult","..."],["boy","..."]]}, ...]}`。
  角色：`adult`（大人女聲）、`boy`（男孩）、`kim`／`girl`（女孩）。台詞第 3 欄可以寫「實際給電腦念的寫法」，例如拼字 `["kim","S-A-M.","S. A. M."]`。
- 改完先跑 `python3 tools/make_audio.py --check` 確認 JSON 沒寫壞（少逗號、多逗號、用了單引號都會壞）。

## 練習關卡（data/items.js 的 `practice`）

加題目只要改資料，不用改程式。改完跑 `python3 tools/check_wordlist.py`（英文字有沒有超出 Starters 字表）和 `python3 tools/make_audio.py --practice`（補音檔）。

| 模組 | 等級 | 資料 |
|---|---|---|
| `RW3` 拼字練功 | 1 音塊拼（聽整個字、排音塊）→ 2 字母拼（🔊 算提示）→ 3 考試模式（沒聲音、5 題一頁） | `sets[].words[]`：`w` 單字、`g` 音塊（一個聲音一塊；字尾不發音的 e 寫 `"_e"`）、`pat` 拼字規則標籤（要在 `patterns` 裡）、`pic`、`audio` |
| `RW4` 讀句填空 | 0 一句一句讀（三選一、聽句子、中文）→ 1 引導全文（點空格標亮前後的字＋提示）→ 2 考試模式（沒聲音沒中文、要拼對） | `texts[]`：`box` 8 個字（第 1 個是範例）、`sents[]`（`{ex}`、`{1}`…空格；`zh` 中文；`audio`）、`items[]`（`answer`、`cue`＝plural／single／meaning、`hint`、`opts` 第 0 關的三個選項） |
| `RW5` 看圖回答 | 1 問句類型（先選要回答什麼，再寫一個字）、2 圖片故事（跟考卷一樣） | `drill[].items[]`：`q`、`kind`（要在 `kinds` 裡）、`pic`、`pre`、`accept`；`stories[]` 格式同模擬考 P5，每題多一個 `kind` |

- 規則：只播「整個單字／整句」的音檔，**不要做單獨的音塊或字母音**（TTS 單獨唸 oa、sh 會唸錯）。句子裡的空格念成「嗶」一聲。
- 分數＝第一次就答對的題數；錯的題目會排到這一輪最後再練一次。每輪存一筆紀錄 `{mode:"practice", module, unit, level, ok, n, passed, hints, wrong[], tags{}}`，
  學習紀錄頁有各模組走勢、弱點標籤（RW3 拼字規則、RW4 解題線索、RW5 問句類型）、RW4 每篇過到第幾關。
- 讀句填空的「中文」按鈕：老師模式一定看得到；在家要老師在練習關卡頁打開「在家可以看中文」。
- 名牌：場景物件 `{"shape":"label","x":…,"y":…,"text":"Tom"}`（Who 題用）。

## 重做聽力音檔

```
python3 tools/make_audio.py          # 只重念改過的句子（有快取）
python3 tools/make_audio.py --force  # 全部重念（換人聲、改音高後）
```

人聲和音高在 `tools/make_audio.py` 最上面的 `ROLES`。目前：大人＝Ava (Premium)，男孩＝Tom (Enhanced) 調高 1.25 倍，女孩＝Zoe (Enhanced) 調高 1.12 倍。
需要 macOS 的 `say` 和 `ffmpeg`。`tools/_cache/` 是逐句快取，可以刪（只是下次要全部重念）。

## 換圖

`tools/fetch_images.py` 裡是「名稱 → ARASAAC 圖片 id」對照。換圖：到 arasaac.org 找圖拿 id → 改表 → 刪掉 `img/<名稱>.png` → `python3 tools/fetch_images.py` → `python3 tools/make_image_review.py` 再看一次對照表。

## 改完要發佈前（重要）

1. **`sw.js` 的 `CACHE`（目前 "csq-v6"）要往上加**（csq-v7…）。圖片和音檔清單是從 items.js 自動算的（`img` 欄位＋練習關卡的 `audio` 路徑），安裝時全部先存好。不加的話，已經裝在 iPad 上的 App 會一直用舊檔案。
2. 有改 index.html 的話，順便把 `index.html` 裡的 `APP_VER` 也加一號（設定頁顯示用）。

## 授權

圖片：ARASAAC（https://arasaac.org），作者 Sergio Palao，CC BY-NC-SA，Government of Aragón（西班牙）。非商業教學用途。
題目為自編練習題，非劍橋官方試題；盾牌換算為估算，非官方。
