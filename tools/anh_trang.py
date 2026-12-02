"""Ảnh cho trang giới thiệu (assets/img): cắt từ ảnh Canon thực địa và từ ảnh 360 Insta360 X5.

python anh_trang.py <thư mục ảnh Canon> <thư mục ảnh 360> <assets/img> [tên ...]
Ảnh Canon : ("c", số ảnh, (tâm x, tâm y, bề ngang giữ lại theo tỉ lệ), rộng, cao, nâng tối, hạ sáng)
Ảnh 360   : ("p", số thứ tự 1..164, (yaw, pitch, góc nhìn ngang), rộng, cao, nâng tối, hạ sáng)
"""
import sys, os, math, glob
import numpy as np
from PIL import Image, ImageOps, ImageFilter
import cv2 as cv

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from anh_thuc_dia import tone

SPEC = {
    "hero":       ("c", 1350, (.395, .36, .64), 2400, 1350, .38, .05),
    "hero-m":     ("c", 1350, (.505, .50, .375), 1080, 1920, .38, .05),
    "og":         ("c", 1350, (.505, .37, .74), 1200, 630, .38, .05),
    "tongquan":   ("c", 1214, (.50, .40, 1), 1200, 1500, .25, .05),
    "lichsu":     ("c", 1620, (.50, .42, 1), 1200, 1500, .10, .10),
    "cong":       ("c", 1630, (.50, .50, .93), 1600, 1200, .15, .05),
    "chanh-dien": ("c", 1586, (.50, .29, 1), 1600, 1200, .22, .05),
    "chuong":     ("p", 36, (0, 13, 86), 1600, 1200, 0, 0),
    "g1":         ("c", 1633, (.50, .50, 1), 1800, 1200, .10, .10),
    "g2":         ("c", 1271, (.50, .45, 1), 1200, 1600, .12, .05),
    "g3":         ("c", 1592, (.50, .50, 1), 1200, 1500, .15, .10),
    "g4":         ("c", 1286, (.50, .50, 1), 1600, 1000, .35, 0),
    "g5":         ("c", 1267, (.50, .34, 1), 2400, 914, .25, .05),
    "g6":         ("c", 1487, (.52, .42, 1), 1400, 1400, .10, .15),
    "g7":         ("c", 1598, (.60, .47, .53), 1200, 1500, .15, .10),
    "pano-band":  ("band", 99, (-22, 38), 4800, 800, 0, .10),
    "lu-huong":   ("p", 99, (0, -2, 58), 1400, 1400, .10, .10),
    "chuong-co":  ("p", 47, (-96, -4, 52), 1200, 1500, .15, .05),
    "trong-go":   ("p", 41, (-84, 0, 66), 1600, 1200, .15, .05),
    "nha-go":     ("p", 150, (0, 4, 88), 1600, 1200, .15, .10),
    "ho-ca":      ("p", 152, (-2, -8, 88), 1600, 1200, .15, .10),
}


def persp(eq, yaw, pitch, hfov, w, h):
    H, W = eq.shape[:2]
    f = (w / 2) / math.tan(math.radians(hfov) / 2)
    j, i = np.meshgrid(np.arange(w), np.arange(h))
    x = j - w / 2 + .5; y = i - h / 2 + .5; z = np.full_like(x, f, dtype=np.float64)
    p, q = math.radians(pitch), math.radians(yaw)
    y2 = y * math.cos(p) - z * math.sin(p); z2 = y * math.sin(p) + z * math.cos(p)
    x3 = x * math.cos(q) + z2 * math.sin(q); z3 = -x * math.sin(q) + z2 * math.cos(q)
    lon = np.arctan2(x3, z3); lat = np.arctan2(-y2, np.hypot(x3, z3))
    return cv.remap(eq, ((lon + math.pi) / (2 * math.pi) * W - .5).astype(np.float32),
                    ((math.pi / 2 - lat) / math.pi * H - .5).astype(np.float32), cv.INTER_CUBIC, borderMode=cv.BORDER_WRAP)


def make(canon, pano, out, name):
    kind, num, box, w, h, lift, pull = SPEC[name]
    if kind == "c":
        im = ImageOps.exif_transpose(Image.open(os.path.join(canon, f"IMG_{num}.JPG"))).convert("RGB")
        W, H = im.size
        cx, cy, frac = box
        cw = W * frac; ch = cw * h / w
        if ch > H:
            ch = H; cw = H * w / h
        x0 = min(max(cx * W - cw / 2, 0), W - cw); y0 = min(max(cy * H - ch / 2, 0), H - ch)
        im = im.crop((round(x0), round(y0), round(x0 + cw), round(y0 + ch))).resize((w, h), Image.LANCZOS)
    else:
        f = sorted(glob.glob(os.path.join(pano, "*.jpg")))[num - 1]
        eq = cv.imdecode(np.fromfile(f, np.uint8), cv.IMREAD_COLOR)
        if kind == "p":
            a = persp(eq, *box, w, h)
        else:  # dải ngang quanh đường chân trời, nối liền hai đầu
            H = eq.shape[0]
            a = eq[int((90 - box[1]) / 180 * H):int((90 - box[0]) / 180 * H)]
            a = cv.resize(a, (w, h), interpolation=cv.INTER_AREA)
        im = Image.fromarray(a[..., ::-1])
    im = tone(im, lift, pull).filter(ImageFilter.UnsharpMask(radius=1.1, percent=40, threshold=2))
    im.save(os.path.join(out, name + ".jpg"), quality=84, optimize=True, progressive=True)
    print(name, im.size, os.path.getsize(os.path.join(out, name + ".jpg")) // 1024, "KB", flush=True)


if __name__ == "__main__":
    for n in (sys.argv[4:] or SPEC):
        make(sys.argv[1], sys.argv[2], sys.argv[3], n)
