#!/usr/bin/env python3
"""Prueba en un Android de verdad (emulador): instala el APK, abre la app con datos inventados, agrega los cuatro
widgets desde Ajustes, los mira en la pantalla principal, toca su botón y pasa un día.
Falla si la app se cierra, si falta un widget o si el botón no abre la jornada.
Uso: python3 tests/android/prueba.py dist/Mi-Quincena.apk [carpeta de capturas]"""
import base64, datetime as dt, json, re, subprocess, sys, tempfile, time
import xml.etree.ElementTree as ET
from pathlib import Path

APK, OUT = sys.argv[1], Path(sys.argv[2] if len(sys.argv) > 2 else 'revision-android')
OUT.mkdir(parents=True, exist_ok=True)
PKG = 'ar.miquincena'
fallos = []


def adb(*a, bin=False, ok=True):
    r = subprocess.run(['adb', *a], capture_output=True, timeout=180)
    if ok and r.returncode:
        print('adb', a[:4], r.stderr.decode()[-300:])
    return r.stdout if bin else r.stdout.decode(errors='replace')


def sh(c):
    return adb('shell', c)


def foto(n):
    f = OUT / (n + '.png')
    f.write_bytes(adb('exec-out', 'screencap', '-p', bin=True))
    j = OUT / (n + '.jpg')
    subprocess.run(['convert', str(f), '-resize', '810x', '-quality', '80', str(j)], check=False)
    if j.exists():
        b = base64.b64encode(j.read_bytes()).decode()
        for i in range(0, len(b), 4000):
            print('@@' + n + '@@' + b[i:i + 4000])
        print('@@' + n + '@@FIN', flush=True)


def nodos():
    for _ in range(4):
        sh('uiautomator dump /sdcard/v.xml')
        x = adb('exec-out', 'cat', '/sdcard/v.xml', bin=True)
        try:
            return list(ET.fromstring(x[x.index(b'<?xml'):]).iter('node'))
        except Exception:
            time.sleep(1)
    return []


def buscar(patron, ns=None):
    for n in ns or nodos():
        for k in ('text', 'content-desc'):
            if re.search(patron, n.get(k) or '', re.I):
                x1, y1, x2, y2 = map(int, re.findall(r'\d+', n.get('bounds')))
                if x2 > x1 and y2 > y1:
                    return (x1 + x2) // 2, (y1 + y2) // 2
    return None


def tocar(patron, veces=8, bajar=False):
    for _ in range(veces):
        p = buscar(patron)
        if p and (not bajar or p[1] < ALTO * 0.86):
            sh('input tap %d %d' % p)
            time.sleep(1.5)
            return True
        if bajar:
            sh('input swipe %d %d %d %d 350' % (ANCHO // 2, ALTO * 7 // 10, ANCHO // 2, ALTO * 4 // 10))
        time.sleep(1.2)
    fallos.append('no encontré «%s» para tocar' % patron)
    print([(n.get('text') or n.get('content-desc'))[:40] for n in nodos() if n.get('text') or n.get('content-desc')][:60])
    return False


def datos():
    hoy = dt.date.fromisoformat(sh('date +%F').strip())
    filas = []
    for i in range(1, 60):
        d = hoy - dt.timedelta(days=i)
        if d.weekday() == 6 or i in (2, 3):
            continue
        filas.append(dict(date=str(d), place=['Obra Norte', 'Depósito', 'Obra Sur'][i % 3], start='08:00', end='17:30' if i % 4 == 0 else '16:00',
                          status='Presente', note='', breakMinutes=0, overnight=False))
    q = lambda d: (d.year, d.month, d.day > 15)
    pagos, viejas = [], sorted({q(dt.date.fromisoformat(f['date'])) for f in filas})[:-2]
    for n, (y, m, s) in enumerate(viejas):
        dias = [f for f in filas if q(dt.date.fromisoformat(f['date'])) == (y, m, s)]
        total = sum(60000 + (16875 if f['end'] == '17:30' else 0) for f in dias)
        a = dt.date(y, m, 16 if s else 1)
        pagos.append(dict(id='p%d' % n, date=str(a), allocatedDate=str(a), amount=total, note='Transferencia'))
    return dict(version=2, rows=filas, payments=pagos, adjustments=[], closed=[], templates=[],
                rules=[dict([('from', '2026-01-01')], mode='day', rate=60000, extra=0, extraCalc='percent', extraPct=50, hours=8, calculationVersion=2)],
                settings=dict(name='Ana Pérez', job='Albañil', theme='dark', payday=dict(enabled=True, notify=False, first=20, firstMonth='same', second=5, secondMonth='next', hour=9)))


def a_los_widgets():
    """La página de la pantalla principal donde quedaron los widgets."""
    sh('input keyevent HOME')
    time.sleep(2)
    for _ in range(4):
        if buscar('Registrar jornada'):
            return
        sh('input swipe %d %d %d %d 200' % (ANCHO * 9 // 10, ALTO // 2, ANCHO // 10, ALTO // 2))
        time.sleep(2)


def cerrada():
    log = adb('logcat', '-d', '-b', 'crash')
    if PKG in log:
        fallos.append('la app se cerró:\n' + log[-2500:])
    malos = [l for l in adb('logcat', '-d').splitlines()
             if re.search(r'(AppWidgetHostView|RemoteViews|QuincenaWidget)', l) and re.search(r' [EW] ', l) and re.search(r'error|exception|cannot|not allowed', l, re.I)]
    if malos:
        fallos.append('avisos del widget:\n' + '\n'.join(malos[:8]))


adb('root')
time.sleep(3)
adb('wait-for-device')
ANCHO, ALTO = map(int, re.findall(r'(\d+)x(\d+)', sh('wm size'))[-1])
print('Android', sh('getprop ro.build.version.release').strip(), ANCHO, ALTO)
print(adb('install', '-r', APK))
sh('am start -W -n %s/.MainActivity' % PKG)
time.sleep(12)
foto('01-bienvenida')
sh('am force-stop ' + PKG)
with tempfile.NamedTemporaryFile('w', suffix='.json', delete=False) as f:
    json.dump(datos(), f)
adb('push', f.name, '/data/data/%s/files/state.json' % PKG)
sh('chown $(stat -c %%u:%%g /data/data/%s) /data/data/%s/files/state.json; restorecon /data/data/%s/files/state.json' % (PKG, PKG, PKG))
sh('logcat -c')
sh('am start -W -n %s/.MainActivity' % PKG)
for _ in range(20):
    if buscar('Hola, Ana'):
        break
    time.sleep(2)
time.sleep(2)
foto('02-inicio')
sh('input swipe %d %d %d %d 300' % (ANCHO // 2, ALTO * 7 // 10, ANCHO // 2, ALTO * 3 // 10))
time.sleep(2)
foto('02-inicio-abajo')
sh('input swipe %d %d %d %d 300' % (ANCHO // 2, ALTO * 3 // 10, ANCHO // 2, ALTO * 8 // 10))
if not buscar('Hola, Ana'):
    fallos.append('Inicio no saluda con el nombre')
tocar(r'^Horarios$')
foto('03-horarios')
tocar(r'^Ajustes$')
tocar(r'^Widgets', bajar=True)
foto('04-widgets')
for i, t in enumerate(['4 × 2', '2 × 2', '4 × 4', '4 × 1']):
    sh('input swipe %d %d %d %d 200' % (ANCHO // 2, ALTO * 3 // 10, ANCHO // 2, ALTO * 9 // 10))
    tocar('^' + t + '$', bajar=True)
    tocar('Agregar a la pantalla', bajar=True)
    time.sleep(2)
    foto('05-agregar-%d' % i)
    tocar(r'add (automatically|to home screen)|agregar (automáticamente|a la pantalla (principal|de inicio))|^add$')
    time.sleep(2)
sh('input keyevent HOME')
time.sleep(4)
foto('06-pantalla-1')
for i in (2, 3):
    sh('input swipe %d %d %d %d 200' % (ANCHO * 9 // 10, ALTO // 2, ANCHO // 10, ALTO // 2))
    time.sleep(2)
    foto('06-pantalla-%d' % i)
puestos = set(re.findall(r'ar\.miquincena/(?:ar\.miquincena)?\.(Widget\w+)', sh('dumpsys appwidget | sed -n "/^Widgets:/,/^Hosts:/p"')))
print('Widgets puestos:', puestos)
if len(puestos) < 4:
    fallos.append('faltan widgets en la pantalla: ' + ', '.join(sorted(puestos)))
cerrada()
# El botón del widget, con la app abierta por detrás y con la app cerrada.
for vuelta in ('abierta', 'cerrada'):
    if vuelta == 'cerrada':
        sh('am force-stop ' + PKG)
        sh('am start -n %s/.MainActivity' % PKG)
        time.sleep(6)
        sh('input keyevent HOME')
        sh('am kill ' + PKG)
        time.sleep(3)
    a_los_widgets()
    if tocar('Registrar jornada'):
        abrio = False
        for _ in range(12):
            time.sleep(2)
            if buscar(r'^(Asistencia|Guardar día)'):
                abrio = True
                break
        foto('07-boton-' + vuelta)
        if not abrio:
            fallos.append('el botón del widget no abrió la jornada (app %s)' % vuelta)
    sh('input keyevent BACK')
# Pasa un día: el widget cambia solo.
sh('settings put global auto_time 0')
m = dt.datetime.now(dt.timezone.utc) + dt.timedelta(days=1)
sh('date -u ' + m.strftime('%m%d%H%M%Y.%S'))
sh('am broadcast -a android.intent.action.TIME_SET -n %s/.WidgetAncho' % PKG)
time.sleep(3)
a_los_widgets()
foto('08-otro-dia')
cerrada()
print('Android: ' + ('sin hallazgos.' if not fallos else '%d hallazgos\n- ' % len(fallos) + '\n- '.join(fallos)))
sys.exit(1 if fallos else 0)
