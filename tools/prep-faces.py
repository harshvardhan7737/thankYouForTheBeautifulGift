import json
import math
import os
import glob
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TOOLS = os.path.join(ROOT, "tools")
INPUTS = os.path.join(ROOT, "inputs")
FACES_DIR = os.path.join(INPUTS, "faces")
SITE_DIR = os.path.join(ROOT, "site")
SRC_DIR = os.path.join(ROOT, "src")

RESAMPLE = getattr(Image, "Resampling", Image).LANCZOS
BICUBIC = getattr(Image, "Resampling", Image).BICUBIC
BILINEAR = getattr(Image, "Resampling", Image).BILINEAR


def make_mask(size, outline_pts, erode_px=7, blur_px=2.3):
    w, h = size
    m = Image.new("L", (w * 2, h * 2), 0)
    d = ImageDraw.Draw(m)
    pts2 = [(x * 2, y * 2) for x, y in outline_pts]
    d.polygon(pts2, fill=255)
    m = m.resize((w, h), RESAMPLE)
    if erode_px > 0:
        # MinFilter requires odd kernel size
        k = erode_px if erode_px % 2 == 1 else erode_px + 1
        m = m.filter(ImageFilter.MinFilter(k))
    if blur_px > 0:
        m = m.filter(ImageFilter.GaussianBlur(blur_px))
    return m


def fit_similarity(src_pts, dst_pts):
    """Solve x' = a*x - b*y + tx, y' = b*x + a*y + ty by least squares."""
    A = []
    B = []
    for (x, y), (xp, yp) in zip(src_pts, dst_pts):
        A.append([x, -y, 1.0, 0.0])
        A.append([y, x, 0.0, 1.0])
        B.append(xp)
        B.append(yp)
    A = np.array(A, dtype=np.float64)
    B = np.array(B, dtype=np.float64)
    a, b, tx, ty = np.linalg.lstsq(A, B, rcond=None)[0]
    return float(a), float(b), float(tx), float(ty)


def apply_sim(pts, sim):
    a, b, tx, ty = sim
    return [(a * x - b * y + tx, b * x + a * y + ty) for x, y in pts]


def invert_sim(sim):
    a, b, tx, ty = sim
    det = a * a + b * b
    ia = a / det
    ib = -b / det
    itx = -(ia * tx - ib * ty)
    ity = -(ib * tx + ia * ty)
    return (ia, ib, itx, ity)


def resize_premultiplied(rgba, new_size):
    arr = np.array(rgba, dtype=np.float32) / 255.0
    alpha = arr[..., 3:4]
    rgb_pre = arr[..., :3] * alpha
    pre = np.concatenate([rgb_pre, alpha], axis=-1)
    # Resize each channel smoothly
    chans = []
    for c in range(4):
        im_c = Image.fromarray((np.clip(pre[..., c], 0, 1) * 255).astype(np.uint8), mode="L")
        im_c = im_c.resize(new_size, RESAMPLE)
        chans.append(np.array(im_c, dtype=np.float32) / 255.0)
    out = np.stack(chans, axis=-1)
    out_a = out[..., 3:4]
    out_rgb = np.where(out_a > 1e-4, out[..., :3] / np.maximum(out_a, 1e-4), 0.0)
    out_final = np.concatenate([np.clip(out_rgb, 0, 1), np.clip(out_a, 0, 1)], axis=-1)
    return Image.fromarray((out_final * 255).astype(np.uint8), mode="RGBA")


def sample_median_rgb(arr, cx, cy, pw=50, ph=36):
    h, w, _ = arr.shape
    x0 = max(0, int(round(cx - pw / 2)))
    x1 = min(w, int(round(cx + pw / 2)))
    y0 = max(0, int(round(cy - ph / 2)))
    y1 = min(h, int(round(cy + ph / 2)))
    patch = arr[y0:y1, x0:x1, :3].reshape(-1, 3)
    if patch.shape[0] == 0:
        return np.array([180.0, 140.0, 120.0])
    return np.median(patch, axis=0)


def main():
    os.makedirs(SITE_DIR, exist_ok=True)
    os.makedirs(SRC_DIR, exist_ok=True)

    with open(os.path.join(TOOLS, "faces.json"), "r", encoding="utf-8") as f:
        cfg = json.load(f)

    # Clear old face-*.webp outputs
    for old in glob.glob(os.path.join(SITE_DIR, "face-*.webp")):
        os.remove(old)

    main_cfg = cfg["main"]
    main_path = os.path.join(INPUTS, main_cfg["file"])
    if not os.path.exists(main_path):
        print("Main photo not found:", main_path)
        return

    me_raw = ImageOps.exif_transpose(Image.open(main_path)).convert("RGB")
    bx0, by0, bx1, by1 = main_cfg["box"]
    me_crop = me_raw.crop((bx0, by0, bx1, by1))
    me3 = me_crop.resize((me_crop.width * 3, me_crop.height * 3), RESAMPLE)
    mw, mh = me3.size

    main_pts = main_cfg["points"]
    main_outline = main_cfg["outline"]
    main_mask = make_mask((mw, mh), main_outline, erode_px=7, blur_px=2.3)

    main_rgba = me3.convert("RGBA")
    main_rgba.putalpha(main_mask)

    main_marks_4 = [main_pts["eyeL"], main_pts["eyeR"], main_pts["nose"], main_pts["mouth"]]

    # Compute forehead sample spot relative to main face size
    forehead_x = (main_pts["browL"][0] + main_pts["browR"][0]) * 0.5
    forehead_y = max(main_pts["crown"][1] + 55, main_pts["browL"][1] - 60)
    me_arr = np.array(me3, dtype=np.float32)
    sample_scale = max(0.5, (main_pts["chin"][1] - main_pts["crown"][1]) / 980.0)
    pw = int(round(50 * sample_scale))
    ph = int(round(36 * sample_scale))
    skin_spots = [
        tuple(main_pts["cheekL"]),
        tuple(main_pts["cheekR"]),
        (forehead_x, forehead_y),
    ]
    main_medians = np.median(
        np.array([sample_median_rgb(me_arr, x, y, pw, ph) for x, y in skin_spots]),
        axis=0,
    )

    # First pass: load selfies, compute similarity transforms, collect all transformed outlines
    moods_cfg = cfg.get("moods", {})
    mood_data = {}
    all_pts = list(main_outline)

    for mood, mcfg in moods_cfg.items():
        path = os.path.join(FACES_DIR, mcfg["file"])
        if not os.path.exists(path):
            print(f"Skipping missing mood '{mood}': {path}")
            continue
        im = ImageOps.exif_transpose(Image.open(path)).convert("RGB")
        if mcfg.get("mirror", False):
            im = ImageOps.mirror(im)
        marks = mcfg["marks"]
        src_4 = [marks["eyeL"], marks["eyeR"], marks["nose"], marks["mouth"]]
        sim = fit_similarity(src_4, main_marks_4)
        scale_val = math.hypot(sim[0], sim[1])
        angle_deg = math.degrees(math.atan2(sim[1], sim[0]))
        out_t = apply_sim(mcfg["outline"], sim)
        all_pts.extend(out_t)
        mood_data[mood] = {
            "im": im,
            "cfg": mcfg,
            "sim": sim,
            "inv": invert_sim(sim),
            "scale": scale_val,
            "angle": angle_deg,
            "outline_t": out_t,
        }

    # Shared card bounding box in main3 space
    xs = [p[0] for p in all_pts]
    ys = [p[1] for p in all_pts]
    margin = 8.0
    card_x0 = min(xs) - margin
    card_y0 = min(ys) - margin
    card_x1 = max(xs) + margin
    card_y1 = max(ys) + margin
    card_w_src = card_x1 - card_x0
    card_h_src = card_y1 - card_y0

    main_xs = [p[0] for p in main_outline]
    main_ys = [p[1] for p in main_outline]
    main_h_src = max(main_ys) - min(main_ys)

    # Scale so main head + 16px is 640px tall
    out_scale = 640.0 / (main_h_src + 16.0)
    out_w = int(round(card_w_src * out_scale))
    out_h = int(round(card_h_src * out_scale))

    def to_card(pt):
        return ((pt[0] - card_x0) * out_scale, (pt[1] - card_y0) * out_scale)

    def to_uv(pt):
        cx, cy = to_card(pt)
        return [round(cx / out_w, 5), round(cy / out_h, 5)]

    # Render main face onto shared card
    main_canvas = Image.new("RGBA", (int(round(card_w_src)), int(round(card_h_src))), (0, 0, 0, 0))
    main_canvas.paste(main_rgba, (int(round(-card_x0)), int(round(-card_y0))), main_rgba)
    main_out = resize_premultiplied(main_canvas, (out_w, out_h))
    main_out.save(os.path.join(SITE_DIR, "face.webp"), "WEBP", quality=92, method=6)
    print(f"Saved site/face.webp ({out_w}x{out_h})")

    mood_eyes = {"main": {"eyeL": to_uv(main_pts["eyeL"]), "eyeR": to_uv(main_pts["eyeR"])}}
    saved_moods = []

    for mood, md in mood_data.items():
        im = md["im"]
        mcfg = md["cfg"]
        mask_src = make_mask(im.size, mcfg["outline"], erode_px=7, blur_px=2.3)
        rgba_src = im.convert("RGBA")
        rgba_src.putalpha(mask_src)

        # Build inverse affine mapping from output card (ox, oy) -> selfie source (sx, sy)
        # card_src_x = ox / out_scale + card_x0
        # card_src_y = oy / out_scale + card_y0
        # sx = ia * card_src_x - ib * card_src_y + itx
        # sy = ib * card_src_x + ia * card_src_y + ity
        ia, ib, itx, ity = md["inv"]
        s = 1.0 / out_scale
        coeffs = (
            ia * s,
            -ib * s,
            ia * card_x0 - ib * card_y0 + itx,
            ib * s,
            ia * s,
            ib * card_x0 + ia * card_y0 + ity,
        )

        # Premultiply RGBA before affine warp to avoid dark fringes
        arr_s = np.array(rgba_src, dtype=np.float32) / 255.0
        a_s = arr_s[..., 3:4]
        pre_s = np.concatenate([arr_s[..., :3] * a_s, a_s], axis=-1)
        warped_ch = []
        for c in range(4):
            ch_im = Image.fromarray((np.clip(pre_s[..., c], 0, 1) * 255).astype(np.uint8), mode="L")
            w_im = ch_im.transform((out_w, out_h), Image.AFFINE, coeffs, resample=BICUBIC, fillcolor=0)
            warped_ch.append(np.array(w_im, dtype=np.float32) / 255.0)
        w_arr = np.stack(warped_ch, axis=-1)
        wa = w_arr[..., 3:4]
        wrgb = np.where(wa > 1e-4, w_arr[..., :3] / np.maximum(wa, 1e-4), 0.0)
        wrgb_255 = np.clip(wrgb * 255.0, 0, 255)

        # Gentle skin tone match at same card spots
        spot_cards = [to_card(p) for p in skin_spots]
        sw = max(12, int(round(50 * sample_scale * out_scale)))
        sh = max(10, int(round(36 * sample_scale * out_scale)))
        selfie_meds = np.median(
            np.array([sample_median_rgb(wrgb_255, cx, cy, sw, sh) for cx, cy in spot_cards]),
            axis=0,
        )
        gain = np.clip(main_medians / np.maximum(selfie_meds, 1.0), 0.85, 1.2)
        mult = 0.25 + 0.75 * gain
        wrgb_matched = np.clip(wrgb_255 * mult.reshape(1, 1, 3), 0, 255)

        final_arr = np.concatenate([wrgb_matched, np.clip(wa * 255.0, 0, 255)], axis=-1).astype(np.uint8)
        out_im = Image.fromarray(final_arr, mode="RGBA")
        out_im.save(os.path.join(SITE_DIR, f"face-{mood}.webp"), "WEBP", quality=92, method=6)

        eL_t, eR_t = apply_sim([mcfg["marks"]["eyeL"], mcfg["marks"]["eyeR"]], md["sim"])
        mood_eyes[mood] = {"eyeL": to_uv(eL_t), "eyeR": to_uv(eR_t)}
        saved_moods.append(mood)
        print(
            f"Saved site/face-{mood}.webp | scale={md['scale']:.3f} rot={md['angle']:+.2f}deg "
            f"skinGain={[round(float(g), 3) for g in mult]}"
        )

    face_data = {
        "width": out_w,
        "height": out_h,
        "aspect": round(out_w / out_h, 5),
        "scale": round(out_h / 640.0, 5),
        "points": {k: to_uv(v) for k, v in main_pts.items()},
        "moodEyes": mood_eyes,
        "moods": saved_moods,
    }
    data_path = os.path.join(SRC_DIR, "face-data.json")
    with open(data_path, "w", encoding="utf-8") as f:
        json.dump(face_data, f, indent=2)
    print(f"Wrote {data_path} | card={out_w}x{out_h} aspect={face_data['aspect']} scale={face_data['scale']}")


if __name__ == "__main__":
    main()
