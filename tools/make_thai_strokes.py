"""Makes app/thai-strokes.js: the line a pen follows for each Thai letter that is easy to mix up.

The line is the middle of the letter in the Sarabun font (printables/fonts); the table below says in
what order a pen goes along it: the little loop first, then the body. Coordinates are those of the
letter drawn at 300 px with its left edge at x = 20 and its baseline at y = 250.
Needs: pip install pillow numpy scipy scikit-image      Run: python tools/make_thai_strokes.py
"""
import json, math, heapq, pathlib
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from skimage.morphology import skeletonize

ROOT = pathlib.Path(__file__).resolve().parent.parent
FONT = ImageFont.truetype(str(ROOT / 'printables/fonts/Sarabun-Regular.ttf'), 300)
BOX = 260

def loop(cx, cy, jx, jy, way):
    """Round a loop and back to where it joins the letter. way: 1 clockwise, -1 the other way."""
    a, r = math.atan2(jy - cy, jx - cx), 21
    return [(jx, jy)] + [(cx + r * math.cos(a + way * k * math.pi / 3), cy + r * math.sin(a + way * k * math.pi / 3)) for k in range(1, 6)] + [(jx, jy)]

HEAD = loop(57, 105, 78, 128, 1)       # บ ป พ ฟ น: the loop hangs left of the stem
HEAD_IN = loop(73, 105, 54, 128, -1)   # ผ ฝ: the loop is inside
LOLING = loop(75, 222, 54, 201, 1) + [(158, 160), (158, 237), (158, 160), (110, 86), (32, 121)]
KHO = loop(107, 154, 85, 160, -1) + [(58, 237), (105, 84), (165, 237)]
LETTERS = {
    'ก': [[(54, 237), (105, 84), (156, 237)]],
    'ด': [loop(105, 154, 110, 174, 1) + [(58, 236), (105, 84), (162, 236)]],
    'ต': [loop(107, 158, 110, 179, 1) + [(58, 237), (107, 104), (166, 237)]],
    'ค': [KHO],
    'ศ': [KHO, [(109, 133), (143, 96), (183, 60)]],
    'ถ': [loop(76, 222, 55, 200, 1) + [(105, 84), (158, 237)]],
    'ภ': [loop(57, 222, 75, 200, -1) + [(115, 84), (168, 237)]],
    'บ': [HEAD + [(130, 242), (179, 88)]],
    'ป': [HEAD + [(130, 242), (182, 17)]],
    'ผ': [HEAD_IN + [(53, 236), (113, 169), (169, 236), (172, 88)]],
    'ฝ': [HEAD_IN + [(53, 236), (113, 169), (169, 236), (172, 17)]],
    'พ': [HEAD + [(78, 236), (139, 90), (198, 236), (202, 88)]],
    'ฟ': [HEAD + [(78, 236), (139, 90), (198, 236), (202, 17)]],
    'ข': [loop(55, 128, 44, 104, 1) + [(130, 242), (164, 88)]],
    'ช': [loop(55, 128, 43, 104, 1) + [(130, 242), (187, 67)]],
    'ซ': [loop(56, 141, 38, 119, 1) + [(130, 242), (190, 67)]],
    'น': [HEAD + [(78, 236), (141, 210)] + loop(166, 222, 166, 200, 1) + [(177, 88)]],
    'ม': [loop(61, 105, 82, 127, 1) + [(82, 195)] + loop(66, 222, 82, 200, 1) + [(169, 236), (170, 88)]],
    'ล': [LOLING],
    'ส': [LOLING, [(103, 141), (141, 95), (178, 60)]],
}

def skeleton(ch):
    im = Image.new('L', (BOX, BOX), 0)
    ImageDraw.Draw(im).text((20, 250), ch, font=FONT, fill=255, anchor='ls')
    return {(int(x), int(y)) for y, x in zip(*np.nonzero(skeletonize(np.array(im) > 128)))}

def route(px, a, b):
    best, came, heap = {a: 0}, {}, [(0, a)]
    while heap:
        d, p = heapq.heappop(heap)
        if p == b: break
        if d > best[p]: continue
        for dx in (-1, 0, 1):
            for dy in (-1, 0, 1):
                q = (p[0] + dx, p[1] + dy)
                if q in px and q != p and d + math.hypot(dx, dy) < best.get(q, 1e9):
                    best[q] = d + math.hypot(dx, dy); came[q] = p
                    heapq.heappush(heap, (best[q], q))
    out = [b]
    while out[-1] != a: out.append(came[out[-1]])
    return out[::-1]

def simplify(pts, tol):
    a, b = np.array(pts[0], float), np.array(pts[-1], float)
    if len(pts) < 3: return pts
    ab, p = b - a, np.array(pts, float) - a
    off = np.abs(ab[0] * p[:, 1] - ab[1] * p[:, 0]) / np.linalg.norm(ab) if np.linalg.norm(ab) > 1 else np.linalg.norm(p, axis=1)
    k = int(off.argmax())
    if off[k] <= tol: return [pts[0], pts[-1]]
    return simplify(pts[:k + 1], tol)[:-1] + simplify(pts[k:], tol)

out = {}
for ch, strokes in LETTERS.items():
    px = skeleton(ch)
    near = lambda p: min(px, key=lambda q: math.dist(p, q))
    lines = []
    for way in strokes:
        stops, line = [near(p) for p in way], []
        for a, b in zip(stops, stops[1:]):
            if a != b: line += route(px, a, b)[1 if line else 0:]
        lines.append([tuple(map(float, p)) for p in simplify(line, 0.7)])
    xs = [p[0] for line in lines for p in line]
    dx = BOX / 2 - (min(xs) + max(xs)) / 2
    out[ch] = [[[round(x + dx), round(y)] for x, y in line] for line in lines]

body = ',\n'.join(f"  '{ch}': {json.dumps(v, separators=(',', ':'))}" for ch, v in out.items())
(ROOT / 'app/thai-strokes.js').write_text(
    '// The line a pen follows for Thai letters that look alike, one list of [x, y] points per stroke, in a\n'
    f'// {BOX} x {BOX} box with y going down. Made by tools/make_thai_strokes.py; do not edit by hand.\n'
    f'window.THAI_STROKES = {{\n{body},\n}};\n', encoding='utf-8')
print(len(out), 'letters')
