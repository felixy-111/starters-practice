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
    "girl2": "女孩（粉紅衣）：花園畫畫的女孩", "girl_sit": "坐著的女孩：廚房吃香蕉（讀寫 P2「The girl is standing」答 no）",
    "man": "男人：廚房喝果汁、海邊的爸爸", "man_sit": "坐在椅子上的男人：公園看書的 Ben",
    "woman": "女人：廚房做蛋糕的媽媽", "ride_bike": "騎紅色腳踏車：公園 Lucy／聽力 P3 第 5 題 B（⚠ 戴安全帽，看不太出是女孩）",
    "walk_dog": "女人牽狗：公園 Sue", "book": "書（Ben 手上）", "ice_cream": "冰淇淋甜筒（Matt 手上）",
    "kite": "風箏", "camera": "相機", "chair": "椅子", "table": "桌子", "sofa": "沙發", "door": "門",
    "tv": "電視", "dog": "狗（棕色）", "bowl": "碗（做蛋糕）", "cake": "蛋糕（⚠ 圖比較像派／水果塔）", "juice": "果汁（不是牛奶）",
    "banana": "香蕉（讀寫 P4 框框 bananas 用兩根拼成）", "bread": "麵包", "cat": "貓", "egg": "蛋", "window": "窗戶",
    "fridge": "冰箱", "tree": "樹", "drawing": "一張畫（花園女孩在畫畫）",
    "burger": "漢堡", "sausage": "香腸", "apple": "蘋果", "bed": "床", "robot": "機器人", "doll": "娃娃",
    "sing": "唱歌（Nick 的媽媽 A）", "paint": "畫畫（B，正確答案）", "watch_tv": "看電視（C）",
    "swim": "游泳", "guitar": "彈吉他", "crocodile": "鱷魚", "socks": "襪子（範例：These are shoes ✗）",
    "giraffe": "長頸鹿", "pear": "梨子（三顆拼成「These are apples ✗」）", "clock": "時鐘", "trousers": "長褲（This is a skirt ✗）",
    "pencil": "鉛筆（兩支拼成 pencils）", "goat": "山羊", "snake": "蛇", "frog": "青蛙", "tiger": "老虎", "hippo": "河馬",
    "hands": "手（hands）", "tail": "尾巴（⚠ 圖是狗屁股＋箭頭指尾巴）", "zoo": "動物園", "friends": "朋友們",
    "sea": "海", "shell": "貝殼（⚠ 圖裡有貽貝等三種貝類）", "hat": "帽子",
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
