"""Cắt ảnh minh họa cho trang từ ẢNH GỐC (HEIC 4284x5712), không cắt từ ảnh 360.

python crop_photos.py <thư mục ảnh gốc> <thư mục ra> [tên ...]
Mỗi mục: tệp nguồn, tỉ lệ khung (rộng:cao), vị trí tâm theo chiều dọc (0 = đỉnh, 1 = đáy),
độ rộng ảnh ra, mức nâng vùng tối (0 = giữ nguyên) cho ảnh chụp ngược sáng,
và (tùy chọn) phần bề ngang giữ lại + tâm theo chiều ngang khi cần cắt hẹp.
"""
import sys, os, glob
import numpy as np
from PIL import Image, ImageOps, ImageFilter
import pillow_heif

pillow_heif.register_heif_opener()

SPEC = {
    #  tên          tệp     tỉ lệ    tâm-y  rộng  nâng-tối
    "tongquan":   ("5332", (4, 5), 0.47, 1200, 0.35),
    "lichsu":     ("4945", (3, 2), 0.40, 1600, 0.10),
    "cong":       ("4916", (4, 3), 0.36, 1600, 0.05),
    "chanh-dien": ("5311", (4, 3), 0.45, 1600, 0.30),
    "chuong":     ("5361", (4, 3), 0.42, 1600, 0.25, 0.72, 0.64),  # thu hep, bo nguoi ngoi o mep trai
    "g1":         ("5536", (3, 2), 0.47, 1800, 0.20),
    "g2":         ("5640", (3, 4), 0.50, 1200, 0.30),
    "g3":         ("4970", (4, 5), 0.42, 1200, 0.05),
    "g4":         ("5306", (16, 10), 0.43, 1600, 0.20),
    "g6":         ("5432", (1, 1), 0.40, 1400, 0.15),
    "g7":         ("5563", (4, 5), 0.45, 1200, 0.20),
    # anh cho cham thong tin trong tour (4:3)
    "spot-bia":    ("5142", (4, 3), 0.45, 1200, 0.25),
    "spot-tuong-ngoi": ("5196", (4, 3), 0.50, 1200, 0.15),
    "spot-tuong-voi":  ("4976", (4, 3), 0.42, 1200, 0.10),
    "spot-mieu":   ("4970", (4, 3), 0.40, 1200, 0.05),
    "spot-quan-am": ("5640", (4, 3), 0.40, 1200, 0.30),
    "spot-nha-go": ("5116", (4, 3), 0.42, 1200, 0.20),
    "spot-ho-ca":  ("5536", (4, 3), 0.47, 1200, 0.20),
    "spot-tuong-phat": ("5432", (4, 3), 0.36, 1200, 0.15),
    "spot-lau-trong": ("5306", (4, 3), 0.43, 1200, 0.20),
    "spot-co-thu": ("4945", (4, 3), 0.40, 1200, 0.10),
    "spot-dan-sanh": ("5090", (4, 3), 0.58, 1200, 0.10),
    "spot-di-lac": ("5168", (4, 3), 0.40, 1200, 0.15),
    # thay cac anh truoc day cat tu anh ghep 360 (29/11/2026)
    "hero":        ("5332", (16, 9), 0.37, 2400, 0.30),
    "hero-m":      ("5332", (9, 16), 0.45, 1080, 0.30),   # ban doc cho dien thoai
    "g5":          ("5311", (21, 8), 0.36, 2400, 0.30),
    "pano-band":   ("4917", (21, 9), 0.36, 2400, 0.05),
    "spot-phat-nam": ("5259", (4, 3), 0.47, 1200, 0.15, 0.62, 0.69),
    "spot-cong-phu": ("5286", (4, 3), 0.40, 1200, 0.10),
    "spot-lau-nho":  ("5457", (4, 3), 0.30, 1200, 0.20, 0.70, 0.62),
}


def lift_shadows(im, amount):
    """Nâng vùng tối nhẹ nhàng (đường cong gamma theo độ sáng), giữ vùng sáng."""
    if amount <= 0:
        return im
    a = np.asarray(im).astype(np.float32) / 255
    lum = (0.299 * a[..., 0] + 0.587 * a[..., 1] + 0.114 * a[..., 2])[..., None]
    g = 1 - amount * 0.45
    target = np.power(np.clip(lum, 1e-4, 1), g)
    w = np.clip(1 - lum * 1.4, 0, 1)  # chỉ tác động vùng tối
    gain = 1 + (target / np.clip(lum, 1e-4, 1) - 1) * w
    out = np.clip(a * gain, 0, 1)
    return Image.fromarray((out * 255 + 0.5).astype(np.uint8))


def find(src_dir, num):
    hits = glob.glob(os.path.join(src_dir, "**", f"IMG_{num}.*"), recursive=True)
    if not hits:
        raise FileNotFoundError(num)
    return hits[0]


def make(src_dir, out_dir, name):
    num, (rw, rh), cy, outw, lift, *opt = SPEC[name]
    frac, cx = opt if opt else (1.0, 0.5)
    im = ImageOps.exif_transpose(Image.open(find(src_dir, num))).convert("RGB")
    W, H = im.size
    cw = round(W * frac); ch = round(cw * rh / rw)
    if ch > H:
        ch = H; cw = round(H * rw / rh)
    x0 = int(min(max(cx * W - cw / 2, 0), W - cw))
    y0 = int(min(max(cy * H - ch / 2, 0), H - ch))
    im = im.crop((x0, y0, x0 + cw, y0 + ch))
    outh = round(outw * rh / rw)
    im = im.resize((outw, outh), Image.LANCZOS)
    im = lift_shadows(im, lift)
    im = im.filter(ImageFilter.UnsharpMask(radius=1.2, percent=40, threshold=2))
    dst = os.path.join(out_dir, name + ".jpg")
    im.save(dst, quality=86, optimize=True, progressive=True)
    print(name, num, im.size, os.path.getsize(dst) // 1024, "KB")


if __name__ == "__main__":
    src_dir, out_dir = sys.argv[1], sys.argv[2]
    os.makedirs(out_dir, exist_ok=True)
    for name in (sys.argv[3:] or SPEC):
        make(src_dir, out_dir, name)
