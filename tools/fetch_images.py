#!/usr/bin/env python3
"""Starters 練習 App 的圖片 ── 從 ARASAAC 圖庫抓指定 id 的圖，存進 app/img/<名稱>.png。

ARASAAC（西班牙 Aragón 政府的溝通輔具圖庫）授權 CC BY-NC-SA，
非商業教學用途可用，但要標出處（App 的「關於」頁有標）。

用法（在 app/ 資料夾外面或裡面都可以）：
    python3 tools/fetch_images.py            # 只補還沒有的圖
    python3 tools/fetch_images.py --force    # 全部重抓

為什麼用「指定 id」而不是像單字大冒險那樣用 bestsearch 自動挑：
  bestsearch 的第一名常常語意不對（例：kick 會挑到「跺腳」、read 會挑到「講故事」），
  考卷的圖畫錯會直接讓題目變成錯題。這裡每一張都是逐張看過才定的 id。
  要換圖：到 https://arasaac.org 搜尋 → 點圖看網址上的數字 → 改下面的表 → --force 重抓那張
  （或直接刪掉 img/<名稱>.png 再跑一次）。

自己畫的圖也可以：放一張 img/<名稱>.png 進去，腳本看到已存在就跳過，不會蓋掉。
"""
import os, sys, urllib.request, concurrent.futures as cf

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))   # app/
IMG = os.path.join(HERE, "img")
DOWNLOAD = "https://static.arasaac.org/pictograms/{0}/{0}_300.png"   # 彩色 300x300，約 8KB

# 名稱 → ARASAAC id。名稱就是 data/items.js 裡 "img" 欄位用的字。
IMAGES = {
    # ── 人物（場景圖用）
    "boy1": 32841,        # 橘衣男孩（公園踢球 Tom）
    "boy2": 7176,         # 紅衣男孩（公園吃冰 Matt）
    "boy3": 32840,        # 藍衣男孩（公園拍照，干擾人物）
    "girl1": 32845,       # 黃衣女孩（公園放風箏 Anna、海邊 Lucy）
    "girl2": 32846,       # 粉紅衣女孩（花園畫畫）
    "girl_sit": 25081,    # 坐在椅子上的女生（廚房吃香蕉）
    "man": 4665,          # 男人（廚房喝果汁、海邊爸爸）
    "man_sit": 25082,     # 坐在椅子上的男人（公園看書 Ben）
    "woman": 4703,        # 女人（廚房做蛋糕）
    "ride_bike": 5517,    # 騎紅色腳踏車的小孩（公園 Lucy；戴安全帽，性別看不太出來）
    "walk_dog": 9016,     # 女人牽狗（公園 Sue）
    # ── 物品
    "book": 25191, "ice_cream": 34092, "kite": 2350, "camera": 2680,
    "chair": 3155, "table": 3129, "sofa": 2571, "door": 3244,
    "tv": 25498, "dog": 7202, "bowl": 3257, "cake": 2579,   # 2502 像水果塔（學生 RW2、口說都答錯），2026-12-05 換成有蠟燭的生日蛋糕
    "juice": 2624,
    "banana": 2530, "cat": 2406, "egg": 2427, "window": 2611,
    "fridge": 3272, "tree": 2256, "drawing": 32518,
    # ── 聽力 Part 3
    "burger": 2419, "sausage": 3280, "apple": 2462, "bed": 2304,
    "robot": 6208, "doll": 2482, "sing": 28657, "paint": 2348, "watch_tv": 2782,
    "swim": 24903, "guitar": 38041,
    # ── 讀寫 Part 1
    "crocodile": 2343, "socks": 2298, "giraffe": 2437, "pear": 2561,
    "clock": 7229, "trousers": 2565, "pencil": 2440,
    # ── 讀寫 Part 3
    "goat": 2295, "snake": 2568, "frog": 2543, "tiger": 2590, "hippo": 2424,
    # ── 讀寫 Part 4（框框小圖）
    "hands": 9830, "tail": 5967, "zoo": 4773, "friends": 2255, "sea": 2925, "bread": 2494,
    # ── 口說小卡
    "shell": 34625, "hat": 2572,
    "girl_draw": 11237,   # 坐在桌前畫畫的女孩（口說花園；原本 girl2＋drawing 看起來像拿著畫好的圖）
    # ── 練習關卡 RW3 拼字（2026-12-05 逐張看過）
    "sheep": 2489, "duck": 28479, "fish": 2520, "horse": 2294, "bird": 2490, "bee": 2239,
    "chicken": 2404, "spider": 38275, "cow": 2609,   # lizard 的 ar 不是「阿」音，換成 cow（2026-12-05）
    "zebra": 2324, "meat": 2316, "rice": 39387,
    "grape": 34120, "chips": 8653, "milk": 2445, "sock": 8339, "shoe": 32923, "shirt": 2308,
    "skirt": 2391, "dress": 2613, "nose": 2887, "face": 31915, "arm": 2669, "feet": 37227,
    "mouth": 2663, "bath": 2272, "lamp": 4936, "phone": 2791, "desk": 36285, "ruler": 2815,
    "paper": 2398, "pen": 10313, "ball": 3241, "train": 5094, "boat": 4920, "park": 2859,
    "sand": 4565, "bike": 6935, "car": 6981, "ship": 6932, "plane": 2264, "truck": 3232,
    # ── 練習關卡 RW4 框框小圖
    "house": 6964, "water": 2248, "picture": 2360, "toy": 32568, "cupboard": 2258, "teacher": 2456,
    "children": 6975, "board": 2526, "family": 2392, "carrot": 2619, "balloon": 8313, "box": 5935,
    "games": 40016, "lemon": 3022, "photo": 7107, "birthday": 3087, "kitchen": 10753, "books": 6641,
    "legs": 8666, "eyes": 2876, "ears": 2871, "playground": 33064, "garden": 30608,
    # ── 練習關卡 RW5 看圖回答
    "happy_boy": 32123, "sad_boy_face": 32298, "cat_walk": 7114, "book_closed": 2450,   # happy_boy 原 9907 光頭；32123 棕髮和 boy2 像（Ben 開心）、32298 棕髮哭臉疊在 boy2 頭上（Ben 難過）
    "sad_girl": 11959, "grandfather": 23718, "read_girl": 28643,
}


def get(url, timeout=30):
    req = urllib.request.Request(url, headers={"User-Agent": "starters-prep/1.0"})
    return urllib.request.urlopen(req, timeout=timeout).read()


def fetch(item):
    name, pid = item
    dest = os.path.join(IMG, f"{name}.png")
    if os.path.exists(dest) and "--force" not in sys.argv:
        return f"  {name:<12} 已存在，跳過"
    try:
        data = get(DOWNLOAD.format(pid))
        open(dest, "wb").write(data)
        return f"  {name:<12} id={pid:<6} {len(data)/1024:5.1f} KB"
    except Exception as e:
        return f"  {name:<12} ✗ {e}"


def main():
    os.makedirs(IMG, exist_ok=True)
    with cf.ThreadPoolExecutor(8) as ex:
        for line in ex.map(fetch, IMAGES.items()):
            print(line)
    print(f"\n共 {len(IMAGES)} 張。看圖對不對：打開 app/圖片對照表.html")


if __name__ == "__main__":
    main()
