"""Tạo mã QR cho trang web (dùng OpenCV, không cần cài thêm thư viện).

python make_qr.py <url> <out.png>
Xuất ảnh PNG 1600 px: mã QR nền kem, viền son, có tên chùa và đường dẫn ở dưới.
"""
import sys
import cv2 as cv
import numpy as np
from PIL import Image, ImageDraw, ImageFont

sys.stdout.reconfigure(encoding="utf-8")
url, out = sys.argv[1], sys.argv[2]
enc = cv.QRCodeEncoder.create(cv.QRCodeEncoder_Params())
qr = enc.encode(url)  # ma tran 0/255, mỗi ô 1 px, đã có lề 4 ô
qr = cv.copyMakeBorder(qr, 0, 0, 0, 0, cv.BORDER_CONSTANT, value=255)
n = qr.shape[0]

W = 1600
cell = (W - 240) // n
size = cell * n
ink = (36, 18, 11)
paper = (246, 238, 224)
son = (163, 48, 29)
gold = (201, 160, 99)

H = W + 300
img = Image.new("RGB", (W, H), paper)
d = ImageDraw.Draw(img)
x0 = (W - size) // 2
y0 = 120
for i in range(n):
    for j in range(n):
        if qr[i, j] < 128:
            d.rectangle([x0 + j * cell, y0 + i * cell, x0 + (j + 1) * cell - 1, y0 + (i + 1) * cell - 1], fill=ink)

# khung
d.rectangle([30, 30, W - 31, H - 31], outline=son, width=10)
d.rectangle([52, 52, W - 53, H - 53], outline=gold, width=3)


def font(paths, sz):
    for p in paths:
        try:
            return ImageFont.truetype(p, sz)
        except OSError:
            continue
    return ImageFont.load_default()


serif = ["C:/Windows/Fonts/timesbd.ttf", "C:/Windows/Fonts/cambriab.ttf"]  # Georgia thiếu chữ Ứ
sans = ["C:/Windows/Fonts/segoeui.ttf", "C:/Windows/Fonts/arial.ttf"]
t1 = "CHÙA SÙNG ĐỨC"
t2 = "Quét mã để xem giới thiệu và tham quan 360°"
t3 = url.replace("https://", "")
f1, f2, f3 = font(serif, 96), font(sans, 46), font(sans, 38)
y = y0 + size + 40
for t, f, c in ((t1, f1, son), (t2, f2, ink), (t3, f3, (110, 80, 60))):
    w = d.textlength(t, font=f)
    d.text(((W - w) / 2, y), t, font=f, fill=c)
    y += f.size + 26
img.save(out)
print(out, img.size, "modules:", n)
