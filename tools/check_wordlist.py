#!/usr/bin/env python3
"""練習關卡的英文字有沒有超出 Starters 字表 ── 檢查 data/items.js 的 practice 區。

用法（在 app/ 底下）：
    python3 tools/check_wordlist.py                         # 字表預設讀 ../素材/starters_heads.json
    python3 tools/check_wordlist.py 路徑/starters_heads.json

允許：字表裡的字、它們的複數／-ing／-s 變化、數字 1–20、官方 20 個人名。
列出不在字表的字（例外），沒有例外就印「全部在字表內」。
"""
import json, os, re, sys

APP = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HEADS = sys.argv[1] if len(sys.argv) > 1 else os.path.join(APP, "..", "素材", "starters_heads.json")
NUMBERS = "one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty".split()
IRREG = {"am": "be", "is": "be", "are": "be", "has": "have", "does": "do", "goes": "go"}
NAMES = "alex alice ann anna ben bill dan eva grace hugo jill kim lucy mark matt may nick pat sam sue tom".split()


def load_data():
    src = open(os.path.join(APP, "data", "items.js"), encoding="utf-8").read()
    body = src.split("window.STARTERS_DATA", 1)[1].split("=", 1)[1].strip().rstrip(";")
    return json.loads(body)


def allowed_set():
    heads = json.load(open(HEADS, encoding="utf-8"))
    ok = set(NUMBERS) | set(NAMES)
    for h in heads:
        for part in re.split(r"[ /]", h.lower().replace("’", "'")):
            if part:
                ok.add(part)
    return ok


def forms(tok):
    """一個字可能的原形（複數、-ing、-s、所有格）。"""
    out = {tok}
    if tok in IRREG:
        out.add(IRREG[tok])
    if tok.endswith("'s"):
        out.add(tok[:-2])
    t = tok
    if t.endswith("ies"): out.add(t[:-3] + "y")
    if t.endswith("es"): out.add(t[:-2])
    if t.endswith("s"): out.add(t[:-1])
    if t.endswith("ing"):
        b = t[:-3]
        out |= {b, b + "e"}
        if len(b) > 2 and b[-1] == b[-2]: out.add(b[:-1])
    return out


def texts(data):
    pr = data.get("practice", {})
    out = []
    for s in pr.get("RW3", {}).get("sets", []):
        out += [("RW3 " + s["id"], w["w"]) for w in s["words"]]
    for t in pr.get("RW4", {}).get("texts", []):
        where = "RW4 " + t["id"]
        out.append((where, t["heading"]))
        out += [(where, re.sub(r"\{[^}]*\}", " ", x["s"])) for x in t["sents"]]
        out += [(where, b["w"]) for b in t["box"]]
    rw5 = pr.get("RW5", {})
    for g in rw5.get("drill", []):
        for it in g["items"]:
            out += [("RW5 " + g["id"], it["q"]), ("RW5 " + g["id"], it.get("pre", ""))] + [("RW5 " + g["id"], a) for a in it["accept"]]
            for o in it["pic"].get("scene", {}).get("objects", []):
                if o.get("text"): out.append(("RW5 " + g["id"], o["text"]))
    for st in rw5.get("stories", []):
        out.append(("RW5 " + st["id"], st["title"]))
        for it in [st["example"]] + st["items"]:
            out += [("RW5 " + st["id"], it["q"]), ("RW5 " + st["id"], it.get("pre", ""))]
            out += [("RW5 " + st["id"], a) for a in it.get("accept", [it.get("a", "")])]
    return out


def main():
    ok = allowed_set()
    bad = {}
    n = 0
    for where, txt in texts(load_data()):
        for tok in re.findall(r"[A-Za-z][A-Za-z']*", txt):
            n += 1
            t = tok.lower()
            if not (forms(t) & ok):
                bad.setdefault(t, set()).add(where)
    print(f"檢查了 {n} 個英文字")
    if not bad:
        print("✅ 全部在 Starters 字表內（含變化形、數字 1–20、官方人名）")
        return
    print("⚠️ 不在字表的字：")
    for t, ws in sorted(bad.items()):
        print(f"  {t:<14} {', '.join(sorted(ws))}")


if __name__ == "__main__":
    main()
