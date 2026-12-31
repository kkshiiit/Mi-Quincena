"""Arma docs/img/capturas.png y docs/img/demo.gif con las capturas de medios-readme.js.
Uso: python3 tests/visual/medios-readme.py <carpeta>"""
import sys, os
from PIL import Image, ImageDraw, ImageFont

d = sys.argv[1] if len(sys.argv) > 1 else 'medios-readme'
raiz = os.path.join(os.path.dirname(__file__), '..', '..')
FUENTE = '/usr/share/fonts/opentype/inter/Inter-Bold.otf'
if not os.path.exists(FUENTE):
    FUENTE = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'


def redondear(im, r):
    m = Image.new('L', im.size, 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, im.width - 1, im.height - 1), r, fill=255)
    out = Image.new('RGBA', im.size)
    out.paste(im, (0, 0), m)
    return out


# Cuadro de 5 pantallas sobre el fondo oscuro de la familia (papel oscuro con un toque de sello)
W, H = 1600, 717
fondo = Image.new('RGB', (W, H))
px = fondo.load()
a, b = (21, 19, 18), (58, 22, 28)
for y in range(H):
    t = y / (H - 1)
    c = tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))
    for x in range(W):
        px[x, y] = c
dib = ImageDraw.Draw(fondo)
f = ImageFont.truetype(FUENTE, 26)
titulos = ['Inicio', 'Registrar jornada', 'Horarios', 'Pagos', 'Widgets']
ancho = 290
for i, (nombre, t) in enumerate(zip(['c1-resumen', 'c2-jornada', 'c3-horarios', 'c4-pagos', 'c5-widgets'], titulos)):
    im = Image.open(os.path.join(d, nombre + '.png')).convert('RGB')
    im = im.resize((ancho, int(im.height * ancho / im.width)), Image.LANCZOS)
    im = redondear(im, 26)
    x = 20 + i * (ancho + 22)
    tw = dib.textlength(t, font=f)
    dib.text((x + (ancho - tw) / 2, 28), t, font=f, fill=(243, 236, 224))
    fondo.paste(im, (x, 86), im)
fondo.save(os.path.join(raiz, 'docs/img/capturas.png'), optimize=True)

# Las mismas cinco, enteras, para la ficha de la tienda
for i, nombre in enumerate(['c1-resumen', 'c2-jornada', 'c3-horarios', 'c4-pagos', 'c5-widgets'], 1):
    im = Image.open(os.path.join(d, nombre + '.png')).convert('RGB')
    im.save(os.path.join(raiz, 'fastlane/metadata/android/es-AR/images/phoneScreenshots', '%d.png' % i), optimize=True)

# GIF corto: 320 de ancho, cada cuadro un rato quieto
cuadros = sorted(n for n in os.listdir(d) if n.startswith('g') and n.endswith('.png'))
ims = []
for n in cuadros:
    im = Image.open(os.path.join(d, n)).convert('RGB')
    im = im.resize((320, int(im.height * 320 / im.width)), Image.LANCZOS)
    ims += [im] * 4
pal = [im.quantize(colors=128, method=Image.MEDIANCUT, dither=Image.NONE) for im in ims]
pal[0].save(os.path.join(raiz, 'docs/img/demo.gif'), save_all=True, append_images=pal[1:], duration=330, loop=0, optimize=True)
print('listo:', len(cuadros), 'cuadros')

# Teléfono de los banners (claro y oscuro): la pantalla de Inicio, inclinada como antes
pant = Image.open(os.path.join(d, 'c1-resumen.png')).convert('RGB')
pant = pant.resize((280, int(pant.height * 280 / pant.width)), Image.LANCZOS).crop((0, 0, 280, 560))
pant = redondear(pant, 32)
tel = Image.new('RGBA', (300, 590), (0, 0, 0, 0))
ImageDraw.Draw(tel).rounded_rectangle((0, 0, 299, 640), 44, fill=(13, 12, 11, 255))
tel.paste(pant, (10, 10), pant)
tel = tel.rotate(-6.5, resample=Image.BICUBIC, expand=True)
for nombre in ['banner.png', 'banner-oscuro.png']:
    ruta = os.path.join(raiz, 'docs/img', nombre)
    ban = Image.open(ruta).convert('RGB')
    color = ban.getpixel((1595, 5))
    ImageDraw.Draw(ban).rectangle((1050, 0, 1600, 520), fill=color)
    ban.paste(tel, (1170, 40), tel)
    ban.save(ruta, optimize=True)
