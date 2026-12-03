"""Recorta la cabeza y el cuello de cada foto de public/drivers y la guarda en
public/faces con un encuadre fijo, para montarla sobre los trajes.

Uso:  python scripts/extract_faces.py            (todas)
      python scripts/extract_faces.py Jose Fran  (solo esas)
Requiere: pip install pillow numpy scipy opencv-python-headless

Lienzo de salida 400x700: la línea boca/mentón cae en y=460 y la cabeza mide
250 px de ancho. El cuello se completa (reconstruyendo la piel donde el mono de
corredor lo tapaba) para que entre limpio en cualquier traje.
"""
import json
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "public" / "drivers"
DST = ROOT / "public" / "faces"
TONES = ROOT / "src" / "components" / "costumes" / "faceTones.json"
META = ROOT / "src" / "components" / "costumes" / "faceMeta.json"

OUT_W, OUT_H = 400, 700
ANCHOR_Y = 460       # línea boca/mentón (punto más angosto del contorno) en el lienzo
HEAD_W = 250         # ancho de la cabeza en el lienzo
NECK_DOWN = 0.78     # hasta dónde se dibuja el cuello debajo del ancla (x ancho de cabeza)


def suit_mask(rgb):
    """Colores del mono de corredor (azul, amarillo, negro, blanco/gris del fondo)."""
    r, g, b = [rgb[..., i].astype(int) for i in range(3)]
    lum = (r + g + b) / 3
    sat = rgb.max(-1).astype(int) - rgb.min(-1).astype(int)
    blue = (b > r + 15) & (b > 60)
    yellow = (r > 140) & (g > 100) & (b < 110) & (r - b > 80) & (g - b > 50)
    black = (lum < 40) & (sat < 30)
    white = (lum > 185) & (sat < 30)
    return blue | yellow | black | white


def analyse(arr):
    alpha = arr[:, :, 3] > 128
    widths = alpha.sum(1)
    h = alpha.shape[0]
    top = int(np.argmax(widths > 0))
    start, end = top + int(0.08 * h), top + int(0.4 * h)
    anchor = start + int(np.argmin(widths[start:end]))
    head_rows = alpha[top:anchor]
    head_w = int(head_rows.sum(1).max())
    cols = np.where(head_rows.any(0))[0]
    cx = (cols.min() + cols.max()) / 2
    return anchor, head_w, cx


def extract(path):
    im = Image.open(path).convert("RGBA")
    r, g, b, a = im.split()
    a = a.filter(ImageFilter.MinFilter(5)).filter(ImageFilter.GaussianBlur(1))
    arr = np.array(Image.merge("RGBA", (r, g, b, a)))
    h, w = arr.shape[:2]
    anchor, head_w, cx = analyse(arr)
    rgb = arr[:, :, :3]
    alpha = arr[:, :, 3] > 200

    # 1) Piel real: debajo del mentón, todo lo que no sea traje (con margen) y esté pegado a la cara
    beard_zone = anchor + int(0.28 * head_w)
    suit = suit_mask(rgb)
    suit[:beard_zone] &= ~(rgb[:beard_zone].mean(-1) < 40)   # las barbas oscuras no son traje
    suit = ndimage.binary_dilation(suit, iterations=4)
    good = alpha.copy()
    good[anchor:] &= ~suit[anchor:]
    lab, n = ndimage.label(good)
    if n > 1:
        sizes = ndimage.sum(good, lab, range(1, n + 1))
        good = lab == (1 + int(np.argmax(sizes)))
    good = ndimage.binary_opening(good, iterations=2)

    # 2) Ancho del cuello: mediana del ancho de piel justo debajo del mentón
    runs = []
    for y in range(anchor + int(0.2 * head_w), anchor + int(0.4 * head_w)):
        xs = np.where(good[y, int(cx - 0.45 * head_w): int(cx + 0.45 * head_w)])[0]
        if len(xs):
            runs.append(xs.max() - xs.min())
    neck_w = np.clip(np.median(runs) if runs else 0.55 * head_w, 0.5 * head_w, 0.62 * head_w)

    # 3) Zona del cuello: columna que se ensancha un poco hacia los hombros
    yy, xx = np.mgrid[0:h, 0:w]
    y0, y1 = anchor, anchor + int(NECK_DOWN * head_w)
    t = np.clip((yy - y0) / max(1, y1 - y0), 0, 1)
    half = neck_w / 2 * (1 - 0.06 * np.sin(np.pi * t) + 0.3 * t ** 2)
    neck = (yy >= y0) & (yy < y1) & (np.abs(xx - cx) <= half)

    # 4) Reconstruir la piel que falta dentro del cuello a partir de la piel real
    # piel de referencia: un poco hacia adentro, para no arrastrar bordes contaminados
    known = ndimage.binary_erosion(good, iterations=3)
    known[:anchor] = good[:anchor]
    hole = neck & ~known
    bgr = cv2.cvtColor(np.ascontiguousarray(rgb), cv2.COLOR_RGB2BGR)
    fill = cv2.inpaint(bgr, (~known).astype(np.uint8) * 255, 9, cv2.INPAINT_TELEA)
    fill = cv2.cvtColor(fill, cv2.COLOR_BGR2RGB)
    # suavizar lo reconstruido y sumarle un poco de grano para que no quede plástico
    soft = cv2.GaussianBlur(fill, (0, 0), 2.5).astype(float)
    soft += np.random.default_rng(1).normal(0, 3, soft.shape)
    # sombra en los costados del cuello reconstruido
    edge = np.clip((np.abs(xx - cx) - half * 0.5) / (half * 0.5 + 1e-6), 0, 1)
    soft *= (1 - 0.28 * edge)[..., None]
    # sombra de la mandíbula sobre el cuello: más oscuro cerca de la cara
    dist = ndimage.distance_transform_edt(~known)
    jaw = np.clip(1 - dist / (0.09 * head_w), 0, 1)
    soft *= (1 - 0.3 * jaw)[..., None]
    soft = np.clip(soft, 0, 255).astype(np.uint8)
    # mezclar con un borde suave entre la piel real y la reconstruida
    blend = cv2.GaussianBlur(hole.astype(np.float32), (0, 0), 2.0)[..., None]
    blend = np.where(hole[..., None], 1.0, blend * neck[..., None])
    out_rgb = (rgb * (1 - blend) + soft * blend).astype(np.uint8)

    # 5) Alfa final: cara (sin restos del traje) + cuello con bordes suaves
    keep = np.zeros((h, w), bool)
    keep[:anchor] = alpha[:anchor]
    keep[anchor:] = good[anchor:]
    # debajo del inicio del cuello solo queda el cuello (saca restos del mono a los costados)
    # debajo del mentón el contorno solo puede achicarse (lo que se abre hacia afuera son restos del mono)
    left = right = None
    for y in range(anchor, h):
        xs = np.where(keep[y])[0]
        if len(xs) == 0:
            continue
        l, r = cx - xs.min(), xs.max() - cx
        left = l if left is None else min(left, l)
        right = r if right is None else min(right, r)
        keep[y] &= (xx[y] >= cx - left) & (xx[y] <= cx + right)
    # cortar uniones finitas con restos sueltos y quedarse con la pieza principal
    below = np.zeros_like(keep)
    below[anchor:] = True
    opened = ndimage.binary_opening(keep, iterations=4)
    keep = np.where(below, opened, keep)
    keep |= neck
    lab, n = ndimage.label(keep)
    if n > 1:
        sizes = ndimage.sum(keep, lab, range(1, n + 1))
        keep = lab == (1 + int(np.argmax(sizes)))
    keep[y1:] = False
    m = Image.fromarray((keep * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(2.2))
    out = np.dstack([out_rgb, np.minimum(np.array(m), np.where(neck, 255, arr[:, :, 3]))])

    scale = HEAD_W / head_w
    crop = Image.fromarray(out.astype(np.uint8)).crop((0, 0, w, y1))
    crop = crop.resize((round(crop.width * scale), round(crop.height * scale)), Image.LANCZOS)
    canvas = Image.new("RGBA", (OUT_W, OUT_H), (0, 0, 0, 0))
    x = round(OUT_W / 2 - cx * scale)
    y = round(ANCHOR_Y - anchor * scale)
    canvas.alpha_composite(
        crop.crop((max(-x, 0), max(-y, 0), crop.width, min(crop.height, OUT_H - y))),
        (max(x, 0), max(y, 0)),
    )
    return canvas


def skin_tone(face):
    """Color del cuello (para el relleno de respaldo del traje)."""
    arr = np.array(face).astype(float)
    band = arr[ANCHOR_Y + 60: ANCHOR_Y + 110, OUT_W // 2 - 40: OUT_W // 2 + 40]
    px = band[band[:, :, 3] > 200][:, :3]
    if len(px) < 50:
        return "#c69c84"
    tone = np.median(px, axis=0) * 0.92
    return "#%02x%02x%02x" % tuple(int(c) for c in tone)


def head_box(face):
    """Arriba de la cabeza y ancho a la altura de la frente (para gorros, coronas, etc.)."""
    a = np.array(face)[:, :, 3] > 128
    top = int(np.where(a.any(1))[0].min())
    xs = np.where(a[top + 60])[0]
    # Línea de los ojos: la franja más oscura entre frente y nariz, a los costados del centro
    lum = np.array(face.convert("L")).astype(float)
    cols = np.r_[OUT_W // 2 - 75: OUT_W // 2 - 25, OUT_W // 2 + 25: OUT_W // 2 + 75]
    rows = np.arange(ANCHOR_Y - 152, ANCHOR_Y - 95)
    band = ndimage.uniform_filter1d(lum[rows][:, cols].mean(1), 5)
    eye_y = int(rows[int(np.argmin(band))])
    return {"top": top, "left": int(xs.min()), "right": int(xs.max()), "eyeY": eye_y}


def main():
    DST.mkdir(exist_ok=True)
    names = sys.argv[1:] or [p.stem for p in sorted(SRC.glob("*.png"))]
    tones = json.loads(TONES.read_text()) if TONES.exists() else {}
    meta = json.loads(META.read_text()) if META.exists() else {}
    for name in names:
        face = extract(SRC / f"{name}.png")
        face.save(DST / f"{name}.png", optimize=True)
        tones[name] = skin_tone(face)
        meta[name] = head_box(face)
        print("ok", name, tones[name])
    TONES.parent.mkdir(parents=True, exist_ok=True)
    TONES.write_text(json.dumps(dict(sorted(tones.items())), indent=2) + "\n")
    META.write_text(json.dumps(dict(sorted(meta.items())), indent=2) + "\n")


if __name__ == "__main__":
    main()
