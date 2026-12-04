#!/usr/bin/env python3
"""產生 app/圖片對照表.html ── 每張圖＋它應該代表的意思＋用在哪幾題，給老師用眼睛檢查。

用法（在 app/ 底下）：python3 tools/make_image_review.py
ARASAAC 搜尋常挑到語意不對的圖，換圖後重跑這支、再看一次對照表。
"""
import json, os, sys, html
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from fetch_images import IMAGES

APP = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MEANING = {
    "boy1": "男孩（橘衣）：公園踢球的 Tom（範例）、口說花園踢紅球的男孩（球和動作線是 SVG 畫的）", "boy2": "男孩（紅衣）：公園吃冰淇淋的 Matt",
    "boy3": "男孩（藍衣）：公園拍照（干擾人物，沒人叫他）", "girl1": "女孩（黃衣）：公園放風箏的 Anna、海邊的 Lucy",
    "girl2": "女孩（粉紅衣）：看圖回答 May",
    "girl_draw": "坐在桌前畫畫的女孩（口說花園 What's the girl doing? → drawing；2026-12-05 換掉 girl2＋畫紙）", "girl_sit": "坐著的女孩：廚房吃香蕉（讀寫 P2「The girl is standing」答 no）",
    "man": "男人：廚房喝果汁、海邊的爸爸", "man_sit": "坐在椅子上的男人：公園看書的 Ben",
    "woman": "女人：廚房做蛋糕的媽媽（前面的攪拌碗＋打蛋器是 SVG 畫的）", "ride_bike": "騎紅色腳踏車：公園 Lucy／聽力 P3 第 5 題 B（⚠ 戴安全帽，看不太出是女孩）",
    "walk_dog": "女人牽狗：公園 Sue", "book": "書（Ben 手上）", "ice_cream": "冰淇淋甜筒（Matt 手上）",
    "kite": "風箏", "camera": "相機", "chair": "椅子", "table": "桌子", "sofa": "沙發", "door": "門",
    "tv": "電視", "dog": "狗（棕色）", "bowl": "碗（已改用 SVG 攪拌碗，沒用到）", "cake": "生日蛋糕（有蠟燭；2026-12-05 換掉像水果塔的舊圖）", "juice": "果汁（不是牛奶）",
    "banana": "香蕉（讀寫 P4 框框 bananas 用兩根拼成）", "bread": "麵包", "cat": "貓", "egg": "蛋", "window": "窗戶",
    "fridge": "冰箱", "tree": "樹", "drawing": "一張畫（已改用 girl_draw，沒用到）",
    "burger": "漢堡", "sausage": "香腸", "apple": "蘋果", "bed": "床", "robot": "機器人", "doll": "娃娃",
    "sing": "唱歌（Nick 的媽媽 A）", "paint": "畫畫（B，正確答案）", "watch_tv": "看電視（C）",
    "swim": "游泳", "guitar": "彈吉他", "crocodile": "鱷魚", "socks": "襪子（範例：These are shoes ✗）",
    "giraffe": "長頸鹿", "pear": "梨子（三顆拼成「These are apples ✗」）", "clock": "時鐘", "trousers": "長褲（This is a skirt ✗）",
    "pencil": "鉛筆（兩支拼成 pencils）", "goat": "山羊", "snake": "蛇", "frog": "青蛙", "tiger": "老虎", "hippo": "河馬",
    "hands": "手（hands）", "tail": "尾巴（⚠ 圖是狗屁股＋箭頭指尾巴）", "zoo": "動物園", "friends": "朋友們",
    "sea": "海", "shell": "貝殼（⚠ 圖裡有貽貝等三種貝類；拼字練功當 shell、讀句填空當 shells）", "hat": "帽子",
    # 練習關卡（2026-12-05）
    "sheep": "綿羊", "duck": "鴨子", "fish": "魚", "horse": "馬", "bird": "鳥", "bee": "蜜蜂", "chicken": "雞（公雞）",
    "spider": "蜘蛛", "cow": "乳牛（拼字 c-ow；取代 lizard）", "zebra": "斑馬", "meat": "肉", "rice": "白飯（盤子裡）", "grape": "葡萄（⚠ 一串，字是 grape）",
    "chips": "薯條（英式 chips）", "milk": "牛奶（盒＋杯）", "sock": "一隻襪子", "shoe": "一隻鞋", "shirt": "襯衫", "skirt": "裙子",
    "dress": "洋裝", "nose": "鼻子（⚠ 側臉＋箭頭）", "face": "臉", "arm": "手臂（⚠ 箭頭指手臂）", "feet": "兩隻腳", "mouth": "嘴巴",
    "bath": "浴缸", "lamp": "檯燈", "phone": "電話", "desk": "書桌（⚠ 像學校課桌）", "ruler": "尺", "paper": "一疊紙", "pen": "鋼筆",
    "ball": "球", "train": "玩具火車", "boat": "小船（划槳）", "park": "（已改用 SVG 公園背景＋樹，和 playground 分開；這張沒用到）", "sand": "沙子（海灘＋箭頭）",
    "bike": "腳踏車", "car": "汽車", "ship": "大船（和 boat 小船分開）", "plane": "飛機", "truck": "卡車",
    "house": "房子", "water": "水（瓶＋杯）", "picture": "一幅畫（掛框）", "toy": "玩具（熊、球、卡車）", "cupboard": "衣櫃（⚠ 英文 cupboard，圖是衣櫃）",
    "teacher": "老師（在黑板前）", "children": "小孩們（三個）", "board": "黑板", "family": "一家人", "carrot": "紅蘿蔔（兩根拼成 carrots）",
    "balloon": "氣球（兩顆拼成 balloons）", "box": "紙箱", "games": "遊戲（⚠ 圖是四子棋，抽象）", "lemon": "檸檬", "photo": "照片（兩張拼成 photos）",
    "birthday": "生日（女孩和蛋糕）", "kitchen": "廚房（⚠ 圖只有瓦斯爐）", "books": "幾本書（舊圖像掛畫，已改用 book_closed 兩本拼成）", "book_closed": "合起來的書（兩本拼成 books）", "legs": "腿（⚠ 一條腿＋箭頭，兩張拼成 legs）",
    "eyes": "眼睛", "ears": "耳朵", "playground": "遊樂場", "garden": "花園",
    "happy_boy": "開心的棕髮男孩（Ben 開心；A1 第 1 題）", "sad_boy_face": "棕髮男孩哭臉（疊在 boy2 頭上＝Ben 難過）", "cat_walk": "站著走的貓（Anna 的貓在玩球）", "sad_girl": "難過的女孩（只有臉）",
    "grandfather": "老爺爺（Is the man old or young?）", "read_girl": "看書的女孩",
}


def load():
    src = open(os.path.join(APP, "data", "items.js"), encoding="utf-8").read()
    return json.loads(src.split("window.STARTERS_DATA", 1)[1].split("=", 1)[1].strip().rstrip(";"))


def uses(data):
    out = {}
    def walk(o, where):
        if isinstance(o, dict):
            if "img" in o and isinstance(o["img"], str):
                out.setdefault(o["img"], set()).add(where)
            for v in o.values():
                walk(v, where)
        elif isinstance(o, list):
            for v in o:
                walk(v, where)
    for s in data["sets"]:
        for p in s["parts"]:
            for k, v in p.items():
                if k == "items":
                    for it in v:
                        walk(it, f"{s['id']} {p['id']} 第{it.get('n')}題")
                elif k in ("example", "examples"):
                    walk(v, f"{s['id']} {p['id']} 範例")
                elif k in ("scene", "panels"):
                    walk(v, f"{s['id']} {p['id']} 場景圖")
                elif k in ("box", "cards"):
                    walk(v, f"{s['id']} {p['id']} {'框框' if k == 'box' else '口說小卡'}")
    pr = data.get("practice", {})
    for st in pr.get("RW3", {}).get("sets", []):
        for w in st["words"]:
            walk(w, f"拼字練功 {st['zh']} {w['w']}")
    for t in pr.get("RW4", {}).get("texts", []):
        walk(t["pic"], f"讀句填空 {t['heading']} 主圖")
        walk(t["box"], f"讀句填空 {t['heading']} 框框")
    for g in pr.get("RW5", {}).get("drill", []):
        for it in g["items"]:
            walk(it, f"看圖回答 {g['id']}-{it['n']}")
    for stry in pr.get("RW5", {}).get("stories", []):
        walk(stry["panels"], f"看圖回答 故事 {stry['title']}")
    return out


def main():
    data = load()
    u = uses(data)
    names = sorted(set(IMAGES) | set(u))
    cards = []
    for n in names:
        pid = IMAGES.get(n)
        warn = "⚠" in MEANING.get(n, "")
        missing = not os.path.exists(os.path.join(APP, "img", f"{n}.png"))
        cards.append(f"""<div class="c{' w' if warn or missing else ''}"><img src="img/{html.escape(n)}.png" alt="">
  <b>{html.escape(MEANING.get(n, '（沒寫意思）'))}</b><code>img/{html.escape(n)}.png・ARASAAC {pid if pid else '（自備）'}</code>
  <small>{'<br>'.join(html.escape(x) for x in sorted(u.get(n, []))) or '（目前沒用到）'}</small>{'<i>檔案不存在！</i>' if missing else ''}</div>""")
    page = f"""<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>圖片對照表</title><style>
body{{font-family:-apple-system,"PingFang TC",sans-serif;margin:16px;background:#f7f9fc;color:#1d2733}}
h1{{color:#1F3A5F;font-size:24px}} p{{max-width:900px}}
.g{{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px}}
.c{{background:#fff;border:2px solid #c9d6e8;border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:4px}}
.c.w{{border-color:#C0392B}} .c img{{width:100%;aspect-ratio:1/1;object-fit:contain;background:#fff}}
code{{font-size:12px;color:#4A7BC8}} small{{color:#5d6b7c;font-size:12px}} i{{color:#C0392B}}
</style></head><body><h1>圖片對照表（{len(names)} 張）</h1>
<p>每張圖下面是「它應該代表的意思」和「用在哪幾題」。看到意思對不上的，到 arasaac.org 找新圖、改 <code>tools/fetch_images.py</code> 的 id、
刪掉那張 png 再跑 <code>python3 tools/fetch_images.py</code>，最後重跑 <code>python3 tools/make_image_review.py</code>。紅框＝已知要留意的圖。</p>
<p>整張場景圖（公園、客廳、廚房、海邊、花園）要看組合後的樣子：打開 <code>index.html?print=student</code>（學生卷）和 <code>index.html?print=teacher</code>（教師版最後兩頁是口說道具）。</p>
<p><small>圖片來源：ARASAAC（arasaac.org），作者 Sergio Palao，授權 CC BY-NC-SA，屬於 Government of Aragón（西班牙）。</small></p>
<div class="g">{''.join(cards)}</div></body></html>"""
    open(os.path.join(APP, "圖片對照表.html"), "w", encoding="utf-8").write(page)
    print(f"✅ 圖片對照表.html：{len(names)} 張")


if __name__ == "__main__":
    main()
