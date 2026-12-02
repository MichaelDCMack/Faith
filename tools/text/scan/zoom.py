#!/usr/bin/env python3
"""Crop a region of a full-resolution page image for a close look.

    python3 zoom.py PAGE x0 y0 x1 y1 OUT.jpg

Coordinates are in the reading copy read/n{PAGE+23}.jpg; the crop is taken
from the full-resolution image img/ at the same place.
"""
import sys
from PIL import Image, ImageOps

page, x0, y0, x1, y1, out = int(sys.argv[1]), *map(int, sys.argv[2:6]), sys.argv[6]
n = page + 23
im = Image.open(f'img/n{n}.jpg').convert('L')
inv = ImageOps.invert(im).point(lambda v: 255 if v > 60 else 0)
b = inv.getbbox()
box = (max(b[0] - 20, 0), max(b[1] - 20, 0), min(b[2] + 20, im.width), min(b[3] + 20, im.height))
crop = im.crop(box)
small = crop.copy(); small.thumbnail((820, 1300))
s = crop.width / small.width
crop.crop((int(x0 * s), int(y0 * s), int(x1 * s), int(y1 * s))).save(out, quality=85)
