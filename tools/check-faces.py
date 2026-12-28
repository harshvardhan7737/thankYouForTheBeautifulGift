import json
import os
from PIL import Image, ImageDraw, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TOOLS = os.path.join(ROOT, "tools")
INPUTS = os.path.join(ROOT, "inputs")
FACES_DIR = os.path.join(INPUTS, "faces")
SITE_DIR = os.path.join(ROOT, "site")

RESAMPLE = getattr(Image, "Resampling", Image).LANCZOS


def draw_panel(im, label, outline, marks, box=None):
    if box:
        x0, y0, x1, y1 = box
        im = im.crop((x0, y0, x1, y1))
        im = im.resize((im.width * 3, im.height * 3), RESAMPLE)
    im = im.convert("RGB")
    d = ImageDraw.Draw(im)

    # Fit crop tightly around outline with padding so panel is clean
    xs = [p[0] for p in outline]
    ys = [p[1] for p in outline]
    pad = 45
    cx0 = max(0, int(min(xs) - pad))
    cy0 = max(0, int(min(ys) - pad))
    cx1 = min(im.width, int(max(xs) + pad))
    cy1 = min(im.height, int(max(ys) + pad))

    # Draw outline as bright cyan line + dots
    if len(outline) >= 3:
        d.line(list(outline) + [outline[0]], fill=(0, 255, 220), width=4)
    for x, y in outline:
        d.ellipse([x - 4, y - 4, x + 4, y + 4], fill=(255, 255, 0), outline=(0, 0, 0))

    # Draw marks as red dots
    for k, (x, y) in marks.items():
        d.ellipse([x - 7, y - 7, x + 7, y + 7], fill=(255, 40, 60), outline=(255, 255, 255), width=2)

    cropped = im.crop((cx0, cy0, cx1, cy1))
    target_h = 460
    target_w = int(round(cropped.width * target_h / cropped.height))
    panel = cropped.resize((target_w, target_h), RESAMPLE)
    dp = ImageDraw.Draw(panel)
    dp.rectangle([0, 0, target_w, 30], fill=(15, 15, 35))
    dp.text((10, 8), label, fill=(255, 240, 180))
    return panel


def main():
    with open(os.path.join(TOOLS, "faces.json"), "r", encoding="utf-8") as f:
        cfg = json.load(f)

    panels = []
    main_cfg = cfg["main"]
    me_raw = ImageOps.exif_transpose(Image.open(os.path.join(INPUTS, main_cfg["file"]))).convert("RGB")
    panels.append(draw_panel(me_raw, "main (smiling)", main_cfg["outline"], main_cfg["points"], box=main_cfg["box"]))

    for mood, mcfg in cfg.get("moods", {}).items():
        p = os.path.join(FACES_DIR, mcfg["file"])
        if not os.path.exists(p):
            continue
        im = ImageOps.exif_transpose(Image.open(p)).convert("RGB")
        if mcfg.get("mirror", False):
            im = ImageOps.mirror(im)
        panels.append(draw_panel(im, mood, mcfg["outline"], mcfg["marks"]))

    total_w = sum(p.width for p in panels) + 12 * (len(panels) + 1)
    max_h = max(p.height for p in panels) + 24
    sheet = Image.new("RGB", (total_w, max_h), (24, 22, 48))
    x = 12
    for p in panels:
        sheet.paste(p, (x, 12))
        x += p.width + 12
    out1 = os.path.join(TOOLS, "check-faces.png")
    sheet.save(out1)
    print("Saved", out1, sheet.size)

    # Also render aligned WebP cards side by side over checkerboard + eye reference line
    with open(os.path.join(ROOT, "src", "face-data.json"), "r", encoding="utf-8") as f:
        fdata = json.load(f)
    cards = ["main"] + fdata["moods"]
    cw, ch = fdata["width"], fdata["height"]
    scale = 360 / ch
    pw, ph = int(round(cw * scale)), 360
    sheet2 = Image.new("RGB", (pw * len(cards) + 10 * (len(cards) + 1), ph + 44), (35, 32, 65))
    d2 = ImageDraw.Draw(sheet2)
    eye_y_ref = (fdata["points"]["eyeL"][1] + fdata["points"]["eyeR"][1]) * 0.5 * ph + 34
    x = 10
    for c in cards:
        fp = os.path.join(SITE_DIR, "face.webp" if c == "main" else f"face-{c}.webp")
        im = Image.open(fp).convert("RGBA").resize((pw, ph), RESAMPLE)
        bg = Image.new("RGB", (pw, ph), (55, 52, 96))
        bg.paste(im, (0, 0), im)
        sheet2.paste(bg, (x, 34))
        d2.text((x + 8, 10), c, fill=(255, 240, 180))
        x += pw + 10
    d2.line([(0, int(eye_y_ref)), (sheet2.width, int(eye_y_ref))], fill=(255, 93, 125), width=2)
    out2 = os.path.join(TOOLS, "check-aligned.png")
    sheet2.save(out2)
    print("Saved", out2, sheet2.size)


if __name__ == "__main__":
    main()
