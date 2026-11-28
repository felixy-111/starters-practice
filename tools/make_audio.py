#!/usr/bin/env python3
"""聽力音檔 ── 從 data/items.js 的聽力稿，用 macOS 內建的 say 產生 mp3。

用法（在 app/ 底下）：
    python3 tools/make_audio.py           # 只做有變動的（每句台詞有快取，改一句只重念那一句）
    python3 tools/make_audio.py --force   # 全部重做（換人聲、改音高後用）
    python3 tools/make_audio.py --check   # 只檢查 items.js 讀不讀得懂，不產生音檔

產出（每個題組一個資料夾）：
    audio/<題組id>/<部分id>.mp3        整段：開場白＋範例＋5 題（App 會自動播兩次）
    audio/<題組id>/<部分id>_<段>.mp3   單段：ex、1、2…（老師「重播這題」用）
    audio/again.mp3                    "Now listen again."（兩次播放中間）

角色與人聲（ROLES）：
    adult ＝大人，女聲
    boy   ＝男孩，男聲調高音（macOS 沒有小孩聲，只能用大人聲調高）
    kim / girl ＝女孩，女聲調高音
調高音的方法：asetrate 把聲音整個變尖、再用 atempo 把速度拉回原本，長度不變。
倍率太高會像花栗鼠，太低又聽不出是小孩；要改就改 ROLES 裡的 pitch，再加 --force 重做。
"""
import hashlib, json, os, re, shutil, subprocess, sys

APP = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(APP, "data", "items.js")
AUDIO = os.path.join(APP, "audio")
CACHE = os.path.join(APP, "tools", "_cache")
SR = 24000

# 2026-11-29：這幾個高音質語音幾乎不理 say -r（120 和 200 只差兩成），實測比參考的 Starters 錄音快約四成。
# 改成合成後用 atempo 整體放慢（不變調）；要再調慢就把 TEMPO 調小，再 --force 重做。
TEMPO = 0.70
ROLES = {
    "adult": {"voice": "Ava (Premium)",      "rate": 150, "pitch": 1.00, "tempo": TEMPO},
    "boy":   {"voice": "Tom (Enhanced)",     "rate": 155, "pitch": 1.25, "tempo": TEMPO},
    "kim":   {"voice": "Zoe (Enhanced)",     "rate": 150, "pitch": 1.12, "tempo": TEMPO},
    "girl":  {"voice": "Zoe (Enhanced)",     "rate": 150, "pitch": 1.12, "tempo": TEMPO},
}
NARRATOR = "adult"
LINE_GAP = 1.0     # 同一段對話裡，兩句台詞之間的停頓（秒）
INTRO_GAP = 1.5    # 開場白之後
SAY_GAP = 0.8      # 題號 "One." 之後


def load_data():
    src = open(DATA, encoding="utf-8").read()
    body = src.split("window.STARTERS_DATA", 1)[1].split("=", 1)[1].strip()
    if body.endswith(";"):
        body = body[:-1]
    return json.loads(body)


def run(args):
    subprocess.run(args, check=True, capture_output=True)


def clip(role, text):
    """一句台詞 → 快取裡的 wav（24kHz 單聲道）。快取鍵含人聲、語速、音高、文字。"""
    r = ROLES[role]
    key = hashlib.sha1(json.dumps([r, text]).encode()).hexdigest()[:16]
    wav = os.path.join(CACHE, f"{key}.wav")
    if os.path.exists(wav) and "--force" not in sys.argv:
        return wav
    aiff = wav[:-4] + ".aiff"
    run(["say", "-v", r["voice"], "-r", str(r["rate"]), "-o", aiff, text])
    p = r["pitch"]
    af = f"aresample={SR}"
    if abs(p - 1) > 1e-6:
        af += f",asetrate={SR*p:.0f},aresample={SR},atempo={1/p:.5f}"
    if abs(r.get("tempo", 1) - 1) > 1e-6:
        af += f",atempo={r['tempo']:.3f}"
    # 去掉 say 自帶的頭尾空白，停頓長度改由程式控制
    af += ",silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse"
    run(["ffmpeg", "-y", "-i", aiff, "-af", af, "-ac", "1", "-ar", str(SR), "-c:a", "pcm_s16le", wav])
    os.remove(aiff)
    return wav


def silence(sec):
    wav = os.path.join(CACHE, f"sil_{sec:.2f}.wav")
    if not os.path.exists(wav):
        run(["ffmpeg", "-y", "-f", "lavfi", "-i", f"anullsrc=r={SR}:cl=mono", "-t", f"{sec:.2f}",
             "-c:a", "pcm_s16le", wav])
    return wav


def write_mp3(pieces, dest):
    lst = dest + ".txt"
    with open(lst, "w") as f:
        for p in pieces:
            f.write(f"file '{p}'\n")
    run(["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", lst,
         "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "24000", "-ac", "1",
         "-c:a", "libmp3lame", "-b:a", "64k", dest])
    os.remove(lst)


def duration(path):
    p = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                        "-of", "default=nw=1:nk=1", path], capture_output=True, text=True)
    return float(p.stdout.strip() or 0)


def seg_pieces(seg):
    out = []
    if seg.get("say"):
        out += [clip(NARRATOR, seg["say"]), silence(SAY_GAP)]
    for i, line in enumerate(seg["lines"]):
        role, text = line[0], (line[2] if len(line) > 2 else line[1])   # 第 3 欄＝實際丟給 say 的寫法
        if i:
            out.append(silence(LINE_GAP))
        out.append(clip(role, text))
    return out


def main():
    data = load_data()
    if "--check" in sys.argv:
        for s in data["sets"]:
            parts = [p["id"] for p in s["parts"]]
            print(f"{s['id']}: {s['title']}  部分 {parts}")
        print("✅ items.js 讀得懂")
        return
    os.makedirs(CACHE, exist_ok=True)
    report = []
    again = os.path.join(AUDIO, "again.mp3")
    write_mp3([clip(NARRATOR, "Now listen again."), silence(0.3)], again)
    report.append(("again.mp3", duration(again)))
    for s in data["sets"]:
        outdir = os.path.join(AUDIO, s["id"])
        os.makedirs(outdir, exist_ok=True)
        for part in s["parts"]:
            au = part.get("audio")
            if not au:
                continue
            gap = float(au.get("gap", 3))
            full = [clip(NARRATOR, au["intro"]), silence(INTRO_GAP)]
            for k, seg in enumerate(au["segs"]):
                pcs = seg_pieces(seg)
                seg_dest = os.path.join(outdir, f"{part['id']}_{seg['id']}.mp3")
                write_mp3(pcs + [silence(0.3)], seg_dest)
                full += pcs
                if seg["id"] == "ex" and au.get("afterExample"):
                    full += [silence(1.2), clip(NARRATOR, au["afterExample"])]
                full.append(silence(gap))
            dest = os.path.join(outdir, f"{part['id']}.mp3")
            write_mp3(full, dest)
            report.append((f"{s['id']}/{part['id']}.mp3", duration(dest)))
            print(f"  {s['id']}/{part['id']}  {duration(dest):5.1f} 秒（{len(au['segs'])} 段）")
    print("\n各檔長度：")
    for name, d in report:
        print(f"  {name:<22} {d:6.1f} 秒")


if __name__ == "__main__":
    main()
