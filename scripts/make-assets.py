"""Creates the logo variants, placeholder images, share image and sample download.
Run from the project root: python3 scripts/make-assets.py <logo.png>"""
import math, sys
from PIL import Image, ImageDraw, ImageFont

logo = Image.open(sys.argv[1]).convert("RGBA")
logo.crop((70, 66, 530, 526)).save("public/images/logo.png", optimize=True)
# Emblem only (cut out, not redrawn) for small sizes: keep the rosette and what lies inside it,
# dropping the lettering and ribbon, which are unreadable when tiny.
def components(img):
    w, h = img.size
    solid = [a > 40 for a in img.getchannel("A").tobytes()]
    seen = [False] * (w * h)
    for start in range(w * h):
        if not solid[start] or seen[start]:
            continue
        seen[start] = True
        stack, pixels = [start], []
        while stack:
            i = stack.pop()
            pixels.append((i % w, i // w))
            for j in (i - 1, i + 1, i - w, i + w):
                if 0 <= j < w * h and solid[j] and not seen[j]:
                    seen[j] = True
                    stack.append(j)
        yield pixels

parts = list(components(logo))
box = lambda p: (min(x for x, _ in p), min(y for _, y in p), max(x for x, _ in p), max(y for _, y in p))
# The rosette is the part that covers the top petal of the emblem.
rosette = next(p for p in parts if (lambda b: b[0] < 200 < 400 < b[2] and b[1] < 160 and b[3] > 400)(box(p)))
l, t, r, btm = box(rosette)
emblem = Image.new("RGBA", logo.size, (0, 0, 0, 0))
source, target = logo.load(), emblem.load()
for part in parts:
    pl, pt, pr, pb = box(part)
    centred = abs((pl + pr) / 2 - (l + r) / 2) < (r - l) * 0.35 and abs((pt + pb) / 2 - (t + btm) / 2) < (btm - t) * 0.38
    if part is rosette or centred:
        for xy in part:
            under = Image.new("RGBA", (1, 1), target[xy])
            under.alpha_composite(Image.new("RGBA", (1, 1), source[xy]))
            target[xy] = under.getpixel((0, 0))
emblem = emblem.crop((l, t, r + 1, btm + 1))
# White backing for the enclosed areas (the supplied PNG has a transparent centre).
shape = Image.new("L", (emblem.width + 2, emblem.height + 2), 0)
shape.paste(emblem.getchannel("A").point(lambda a: 255 if a > 128 else 0), (1, 1))
ImageDraw.floodfill(shape, (0, 0), 128)
inside = shape.crop((1, 1, emblem.width + 1, emblem.height + 1)).point(lambda v: 255 if v != 128 else 0)
backing = Image.new("RGBA", emblem.size, (255, 255, 255, 0))
backing.putalpha(inside)
backing.alpha_composite(emblem)
emblem = backing
side = max(emblem.size)
sq = Image.new("RGBA", (side, side), (0,0,0,0))
sq.paste(emblem, ((side-emblem.width)//2, (side-emblem.height)//2))
sq.resize((192,192), Image.LANCZOS).save("public/images/emblem.png", optimize=True)
icon = Image.new("RGBA", (192,192), "white")
icon.alpha_composite(sq.resize((172,172), Image.LANCZOS), (10,10))
icon.save("src/app/icon.png")

G9, G7, G5, GOLD, IVORY = "#0c2d14", "#123c1e", "#3f6b48", "#b49a4c", "#f4f3ea"
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"

def star(cx, cy, r):
    inner = r * math.cos(math.pi/4) / math.cos(math.pi/8)
    return [(cx + (r if i%2==0 else inner)*math.cos(i*math.pi/8),
             cy + (r if i%2==0 else inner)*math.sin(i*math.pi/8)) for i in range(16)]

def placeholder(name, w, h, label, base, line):
    s = 2
    im = Image.new("RGB", (w*s, h*s), base)
    d = ImageDraw.Draw(im)
    step = 150*s
    for y in range(0, h*s+step, step):
        for x in range(0, w*s+step, step):
            d.polygon(star(x, y, step*0.46), outline=line, width=2*s)
            d.polygon(star(x+step//2, y+step//2, step*0.2), outline=line, width=s)
    f = ImageFont.truetype(FONT, 17*s)
    text = f"Placeholder photo: {label}"
    tw = d.textlength(text, font=f)
    cx, cy = w*s/2, h*s*0.5
    d.rectangle((cx-tw/2-18*s, cy-22*s, cx+tw/2+18*s, cy+22*s), fill=IVORY)
    d.text((cx, cy), text, font=f, fill=G7, anchor="mm")
    im.resize((w,h), Image.LANCZOS).save(f"public/images/{name}.jpg", quality=80, optimize=True, progressive=True)

for args in [
    ("hero", 1000, 1000, "students on campus", G5, "#779a7d"),
    ("about", 1200, 900, "a study circle", G7, "#3f6b48"),
    ("gallery-1", 1200, 900, "Qur'an circle", G7, "#3f6b48"),
    ("gallery-2", 900, 900, "books and notes", G5, "#779a7d"),
    ("gallery-3", 900, 900, "community service", "#dfe3d5", "#b7c2ae"),
    ("event-welcome", 1200, 750, "new student welcome", G7, "#3f6b48"),
    ("event-tutorial", 1200, 750, "exam tutorial", G5, "#779a7d"),
    ("event-service", 1200, 750, "service day", "#dfe3d5", "#b7c2ae"),
]:
    placeholder(*args)

og = Image.new("RGB", (1200,630), "white")
d = ImageDraw.Draw(og)
d.rectangle((0,600,1200,630), fill=G7)
big = logo.crop((70,66,530,526)).resize((500,500), Image.LANCZOS)
og.paste(big, (60,50), big)
fb = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf", 54)
for i, t in enumerate(["AASTU Muslim", "Students Union"]):
    d.text((600, 220+i*72), t, font=fb, fill=G7)
d.text((602, 390), "AMSU, Addis Ababa", font=ImageFont.truetype(FONT, 28), fill="#18201a")
og.save("public/images/share.png", optimize=True)

doc = Image.new("RGB", (827,1169), "white")
d = ImageDraw.Draw(doc)
d.text((80,100), "AMSU sample document", font=fb.font_variant(size=36), fill=G7)
d.text((80,180), "Placeholder file. Replace it with a real one.", font=ImageFont.truetype(FONT, 22), fill="#18201a")
doc.save("public/files/sample-document.pdf")
