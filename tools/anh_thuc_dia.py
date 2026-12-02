"""Xử lý ảnh thực địa (Canon EOS M10, 19/11 và 1/12/2026) cho trang và cho bảng chú thích trong tour.

python anh_thuc_dia.py <thư mục ảnh gốc IMG_xxxx.JPG> <thư mục ra assets/photo> [tên ...]
SPEC: tên -> (số ảnh, khung cắt theo tỉ lệ x0,y0,x1,y1 hoặc None, cạnh dài ra, mức nâng tối 0..1, mức hạ sáng 0..1)
Mỗi tên ra hai file: <tên>.jpg và <tên>-t.jpg (ảnh nhỏ).
"""
import sys, os
import numpy as np
from PIL import Image, ImageOps, ImageFilter

F = None
SPEC = {
    # ---- ngoài trời ----
    "bia-co-tu":      (1620, (0, .05, 1, .80), 1400, .10, .10),
    "cong-tam-quan":  (1630, (0, .02, 1, 1), 1600, .15, .10),
    "cong-tam-quan-2": (1622, (.02, .08, .98, .98), 1600, .15, .05),
    "cong-tam-quan-3": (1624, (0, 0, 1, .95), 1600, .10, .10),
    "cong-tam-quan-4": (1627, (.10, 0, 1, 1), 1400, .10, .10),
    "cong-tam-quan-5": (1213, F, 1600, .15, .20),
    "mieu-ngu-hanh":  (1569, (.05, .30, .72, .78), 1400, .10, .05),
    "mieu-ngu-hanh-2": (1563, (.03, .06, .97, .97), 1400, .15, .10),
    "mieu-ngu-hanh-3": (1570, F, 1600, .10, .05),
    "mieu-ngu-hanh-4": (1572, (.05, 0, .95, 1), 1400, .05, .05),
    "mieu-ngu-hanh-5": (1571, (.05, 0, .95, 1), 1400, .05, .05),
    "tuong-voi":      (1619, F, 1400, .05, .10),
    "kiet-tuong":     (1521, (.02, 0, .98, 1), 1600, .05, .20),
    "kiet-tuong-2":   (1523, (.18, .08, .92, .92), 1400, 0, .35),
    "kiet-tuong-3":   (1522, (.18, .08, .92, .92), 1400, 0, .35),
    "cong-phu":       (1210, (.05, .05, .98, 1), 1600, .25, .10),
    "dia-tang-vuon":  (1543, (0, 0, 1, .95), 1400, .15, .10),
    "thap-mo":        (1545, (0, .12, 1, .92), 1400, .10, .20),
    "thap-truoc":     (1589, (0, .05, 1, 1), 1400, .10, .15),
    "thap-ben":       (1603, F, 1400, .10, .10),
    "nha-bia":        (1598, F, 1600, .15, .10),
    "nha-bia-2":      (1565, F, 1800, .10, 0),
    "nha-bia-3":      (1568, (0, 0, 1, .72), 1800, .10, .10),
    "bia-chu":        (1600, F, 1600, .20, .15),
    "bia-chu-2":      (1605, F, 1500, .25, .10),
    "bia-chu-3":      (1610, F, 1500, .20, .15),
    "bia-chu-4":      (1611, F, 1500, .15, .10),
    "bia-chu-5":      (1612, F, 1500, .25, .05),
    "bia-chu-6":      (1613, F, 1500, .20, .05),
    "bia-chu-7":      (1614, F, 1500, .20, .05),
    "bia-chu-8":      (1615, F, 1500, .15, .10),
    "bia-chu-9":      (1616, F, 1500, .20, .10),
    "bia-chu-10":     (1617, F, 1500, .20, .10),
    "di-lac":         (1497, F, 1400, .10, .15),
    "loc-uyen":       (1514, (.03, .22, .98, 1), 1600, .20, .10),
    "lam-ty-ni":      (1489, F, 1600, .20, .10),
    "lam-ty-ni-2":    (1222, F, 1600, .20, .10),
    "quan-am-da":     (1513, F, 1400, .10, .20),
    "dai-nuoc":       (1516, (0, .1, 1, 1), 1400, .10, .20),
    "a-di-da":        (1487, F, 1400, .10, .15),
    "a-di-da-2":      (1488, F, 1600, .05, .20),
    "thich-ca-vuon":  (1482, F, 1400, .10, .20),
    "dai-duoc-su":    (1481, F, 1400, .25, .05),
    "phat-bao-dien":  (1469, (0, .12, 1, .95), 1400, .15, .10),
    "phat-bao-dien-2": (1474, F, 1400, .10, .05),
    "phat-bao-dien-3": (1554, F, 1600, .10, .10),
    "phat-bao-dien-4": (1471, F, 1600, .05, .15),
    "phat-bao-dien-5": (1470, F, 1400, .10, .15),
    "phat-bao-dien-6": (1472, F, 1400, .10, .15),
    "lau-chuong":     (1592, (0, .22, 1, .88), 1400, .15, .10),
    "lau-chuong-2":   (1594, F, 1400, .15, .10),
    "lau-chuong-3":   (1595, F, 1400, .20, .05),
    "lau-trong":      (1533, F, 1400, .10, .20),
    "lau-trong-2":    (1211, F, 1600, .15, .10),
    "lau-trong-3":    (1597, F, 1400, .15, .05),
    "quan-am":        (1214, (0, .05, 1, .95), 1400, .25, .05),
    "quan-am-2":      (1219, F, 1600, .15, .10),
    "quan-am-3":      (1633, F, 1600, .10, .10),
    "cong-go":        (1636, F, 1600, .15, .05),
    "cong-go-2":      (1224, F, 1400, .15, .05),
    "co-thu":         (1639, (0, .12, 1, .92), 1400, .15, .05),
    "san-truoc":      (1557, (0, .05, 1, 1), 1600, .25, .05),
    "san-truoc-2":    (1558, (0, .05, 1, 1), 1600, .20, .05),
    "bo-de":          (1574, F, 1400, .10, .10),
    "cong-noi-tu":    (1587, F, 1600, .15, .05),
    "tien-duong":     (1586, (0, .08, 1, .95), 1400, .20, .05),
    "tien-duong-2":   (1580, F, 1400, .20, .10),
    "tien-duong-3":   (1578, F, 1400, .25, .05),
    "chanh-dien-ngoai": (1556, (.02, 0, 1, .98), 1600, .20, .05),
    "nha-go-vuon":    (1476, F, 1600, .20, .15),
    # ---- trong chùa ----
    "lu-dong":        (1256, F, 1400, .30, .05),
    "lu-dong-2":      (1251, F, 1400, .30, .10),
    "thich-ca-tien":  (1353, F, 1600, .35, .05),
    "thich-ca-tien-2": (1260, F, 1400, .15, .05),
    "ho-phap":        (1261, F, 1400, .20, 0),
    "tieu-dien":      (1264, F, 1400, .20, 0),
    "bao-lam":        (1267, F, 1600, .25, 0),
    "bao-lam-2":      (1266, F, 1600, .25, 0),
    "bao-lam-3":      (1269, F, 1600, .25, 0),
    "don-dong":       (1336, F, 1600, .30, .05),
    "don-dong-2":     (1338, (.15, 0, .85, 1), 1600, .25, .10),
    "don-dong-3":     (1293, (.05, .25, .95, .78), 1800, .45, 0),
    "don-dong-4":     (1290, F, 1600, .35, 0),
    "don-dong-5":     (1291, F, 1600, .35, 0),
    "thien-thu":      (1350, F, 1600, .35, .05),
    "thien-thu-2":    (1271, F, 1400, .15, .05),
    "thien-thu-3":    (1348, F, 1600, .35, .05),
    "khung-cham":     (1286, F, 1600, .30, 0),
    "khung-cham-2":   (1283, F, 1600, .30, 0),
    "trong-dong":     (1333, F, 1400, .25, 0),
    "binh-gom":       (1330, F, 1500, .25, 0),
    "khung-go":       (1337, F, 1600, .40, .10),
    "la-han-truong-mi": (1299, F, 1400, .40, .05),
    "la-han-khoai-nhi": (1300, F, 1400, .35, .05),
    "la-han-cu-bat":  (1301, F, 1400, .40, .05),
    "la-han-ky-tuong": (1302, F, 1400, .40, .05),
    "la-han-hang-long": (1303, F, 1400, .40, .05),
    "la-han-tram-tu": (1304, F, 1400, .40, .05),
    "la-han-khang-mon": (1305, F, 1400, .40, .05),
    "la-han-tham-thu": (1306, F, 1400, .40, .05),
    "la-han-ba-tieu": (1310, F, 1400, .35, .05),
    "la-han-phuc-ho": (1312, F, 1400, .40, .05),
    "la-han-18":      (1318, F, 1400, .40, .05),
    "la-han-19":      (1319, F, 1400, .40, .05),
    "la-han-thac-thap": (1321, F, 1400, .40, .05),
    "la-han-khanh-hy": (1322, F, 1400, .40, .05),
    "la-han-tinh-toa": (1323, F, 1400, .40, .05),
    "la-han-khai-tam": (1324, F, 1400, .40, .05),
    "la-han-bo-dai":  (1326, F, 1400, .40, .05),
    "la-han-toa-loc": (1327, F, 1400, .40, .05),
    "hp-uy-tuc":      (1359, F, 1600, .10, .05),
    "hp-pham-vu":     (1360, F, 1600, .25, .10),
    "hp-phat-nhat":   (1362, F, 1600, .30, .10),
    "hp-phap-luan":   (1363, F, 1600, .25, .10),
    "hp-dieu-phap":   (1364, F, 1600, .15, .05),
    "phu-dieu":       (1369, F, 1600, .35, .10),
    "phu-dieu-2":     (1374, F, 1600, .35, .10),
    "phu-dieu-3":     (1371, F, 1600, .35, .10),
    "phu-dieu-4":     (1365, F, 1600, .35, .05),
    "phu-dieu-5":     (1358, F, 1600, .25, .05),
    "chuong-1999":    (1357, F, 1500, .30, .05),
    "ban-a-di-da":    (1378, F, 1600, .20, .10),
    "thich-ca":       (1387, F, 1500, .30, .05),
    "thich-ca-2":     (1402, F, 1600, .25, 0),
    "thich-ca-3":     (1398, F, 1500, .25, 0),
    "thich-ca-4":     (1400, F, 1500, .25, 0),
    "thich-ca-5":     (1385, F, 1500, .20, .05),
    "quan-am-go":     (1382, F, 1500, .20, 0),
    "quan-am-go-2":   (1383, F, 1500, .20, .05),
    "quan-am-go-3":   (1380, F, 1500, .20, 0),
    "dia-tang":       (1394, F, 1500, .25, .05),
    "dia-tang-2":     (1393, F, 1500, .30, 0),
    "dia-tang-3":     (1391, F, 1500, .20, .05),
    "diem-vuong-xanh": (1384, F, 1500, .20, 0),
    "diem-vuong-do":  (1395, F, 1500, .20, 0),
    "hp-dai-hung":    (1403, F, 1600, .15, 0),
    "ban-to":         (1415, F, 1500, .25, .05),
    "ban-to-2":       (1410, F, 1500, .20, .05),
    "ban-to-3":       (1412, F, 1500, .20, 0),
    "ban-to-4":       (1413, F, 1500, .20, 0),
    "lien-phat-dao":  (1417, F, 1500, .25, 0),
    "lien-phat-dao-2": (1418, F, 1500, .25, 0),
    "hp-tam-huu":     (1419, F, 1600, .20, .05),
    "hp-tu-van":      (1422, F, 1600, .40, 0),
    "hp-tu-an":       (1423, F, 1600, .20, .10),
    "hp-hai-chung":   (1424, F, 1600, .30, .05),
    "hp-bat-nha":     (1425, F, 1600, .35, .15),
    "hp-son-mon":     (1426, F, 1600, .25, .05),
    "dat-ma":         (1431, F, 1500, .25, 0),
    "hp-to-dao":      (1445, F, 1600, .30, .10),
    "hp-sung-duc":    (1464, F, 1600, .20, .10),
    "truong-ky":      (1441, F, 1600, .45, .05),
    "to-duong":       (1446, F, 1600, .40, .05),
    "lien-cot":       (1455, F, 1500, .20, .15),
    "lien-cot-2":     (1456, F, 1500, .20, .15),
    "lien-cot-3":     (1457, F, 1500, .20, .10),
    "lien-cot-4":     (1460, F, 1500, .15, .05),
}


# ảnh bị mờ như sương do đèn hắt vào ống kính: kéo lại điểm đen và độ tương phản
HAZE = {"hp-hai-chung", "hp-tu-an", "hp-tam-huu", "hp-bat-nha", "hp-son-mon", "hp-phat-nhat", "hp-pham-vu", "hp-phap-luan",
        "hp-tu-van", "hp-sung-duc", "lien-cot", "lien-cot-2", "quan-am-go-2", "dia-tang"}


def dehaze(a):
    """Trừ lớp sương theo từng vùng (kênh tối làm mượt), giữ màu."""
    from PIL import Image as I
    dark = a.min(axis=2)
    small = I.fromarray((dark * 255).astype(np.uint8)).resize((64, 64), I.BILINEAR).filter(ImageFilter.MinFilter(5)).filter(ImageFilter.GaussianBlur(4))
    veil = np.asarray(small.resize((a.shape[1], a.shape[0]), I.BICUBIC)).astype(np.float32)[..., None] / 255
    veil = np.clip(veil * 0.8, 0, 0.6)
    return np.clip((a - veil) / (1 - veil), 0, 1)


def tone(im, lift, pull, haze=False):
    a = np.asarray(im).astype(np.float32) / 255
    if haze:
        a = dehaze(a)
    lum = (0.299 * a[..., 0] + 0.587 * a[..., 1] + 0.114 * a[..., 2])[..., None]
    if lift > 0:  # nâng vùng tối
        t = np.power(np.clip(lum, 1e-4, 1), 1 - lift * 0.55)
        w = np.clip(1 - lum * 1.3, 0, 1)
        a = a * (1 + (t / np.clip(lum, 1e-4, 1) - 1) * w)
    if pull > 0:  # ép vùng quá sáng
        w = np.clip((lum - 0.55) / 0.45, 0, 1) ** 1.5
        a = a * (1 - pull * 0.35 * w)
    return Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8))


def make(src, out, name):
    num, box, side, lift, pull = SPEC[name]
    im = ImageOps.exif_transpose(Image.open(os.path.join(src, f"IMG_{num}.JPG"))).convert("RGB")
    W, H = im.size
    if box:
        im = im.crop((int(box[0] * W), int(box[1] * H), int(box[2] * W), int(box[3] * H)))
    s = side / max(im.size)
    if s < 1:
        im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    im = tone(im, lift, pull, name in HAZE).filter(ImageFilter.UnsharpMask(radius=1.1, percent=45, threshold=2))
    im.save(os.path.join(out, name + ".jpg"), quality=82, optimize=True, progressive=True)
    t = im.copy()
    t.thumbnail((360, 360), Image.LANCZOS)
    t.save(os.path.join(out, name + "-t.jpg"), quality=76, optimize=True)
    return im.size


if __name__ == "__main__":
    src, out = sys.argv[1], sys.argv[2]
    os.makedirs(out, exist_ok=True)
    for n in (sys.argv[3:] or SPEC):
        print(n, *make(src, out, n), flush=True)
