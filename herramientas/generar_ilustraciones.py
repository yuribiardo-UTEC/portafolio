"""Genera las cuatro ilustraciones SVG. Uso: python3 herramientas/generar_ilustraciones.py assets/svg"""
import math, sys
OUT = sys.argv[1]

def f(x): return f"{x:.1f}".rstrip('0').rstrip('.')
def pts(p): return " ".join(f"{f(a)},{f(b)}" for a, b in p)
def svg(body, w=320, h=240, title=""):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" role="img" aria-label="{title}">'
            f'<title>{title}</title>{body}</svg>\n')

# ---------- 1. Superficie matemática ----------
def surface():
    C = "#2445E0"; cx, cy, s, hz = 166, 122, 88, 40
    def z(u, v): return 1.25*(u**3 - 3*u*v*v)*0.55 + 0.25*math.sin(2.5*v)
    def P(u, v):
        return (cx + (u - v) * math.cos(math.pi/6) * s, cy + (u + v) * math.sin(math.pi/6) * s * 0.62 - z(u, v) * hz)
    b = []
    # sombra / elipses de nivel bajo la superficie
    for r, o in [(96, .35), (70, .5), (44, .65), (20, .8)]:
        b.append(f'<ellipse cx="{cx}" cy="{cy+92}" rx="{r}" ry="{r*0.28:.1f}" fill="none" stroke="{C}" stroke-width=".8" stroke-dasharray="3 3" opacity="{o}"/>')
    # ejes
    b.append(f'<path d="M{cx} {cy+104}V14" stroke="{C}" stroke-width="1.1" fill="none"/><path d="M{cx-4} 21l4-8 4 8" fill="none" stroke="{C}" stroke-width="1.1"/>')
    b.append(f'<path d="M30 {cy+58}L300 {cy+38}" stroke="{C}" stroke-width="1.1" fill="none"/><path d="M293 {cy+34}l8 3.5-7 5" fill="none" stroke="{C}" stroke-width="1.1"/>')
    n = 22
    grid = [[P(-1 + 2*i/n, -1 + 2*j/n) for j in range(n+1)] for i in range(n+1)]
    # relleno muy suave
    edge = [grid[i][0] for i in range(n+1)] + [grid[n][j] for j in range(n+1)] + [grid[i][n] for i in range(n, -1, -1)] + [grid[0][j] for j in range(n, -1, -1)]
    b.append(f'<polygon points="{pts(edge)}" fill="{C}" opacity=".07"/>')
    for i in range(n+1):
        b.append(f'<polyline points="{pts(grid[i])}" fill="none" stroke="{C}" stroke-width=".7" opacity=".85"/>')
        b.append(f'<polyline points="{pts([grid[j][i] for j in range(n+1)])}" fill="none" stroke="{C}" stroke-width=".7" opacity=".85"/>')
    return svg("".join(b), title="Superficie matemática tridimensional")

# ---------- 2. Libro abierto + geometría técnica ----------
def book():
    C = "#A2552A"; b = []
    # planos superpuestos (paralelogramos) con trama
    def plane(y, op):
        p = [(96, y), (232, y - 18), (292, y + 10), (156, y + 28)]
        out = f'<polygon points="{pts(p)}" fill="{C}" fill-opacity=".08" stroke="{C}" stroke-width="1"/>'
        for k in range(1, 12):
            t = k / 12
            a = (p[0][0] + (p[1][0]-p[0][0])*t, p[0][1] + (p[1][1]-p[0][1])*t)
            c = (p[3][0] + (p[2][0]-p[3][0])*t, p[3][1] + (p[2][1]-p[3][1])*t)
            out += f'<line x1="{f(a[0])}" y1="{f(a[1])}" x2="{f(c[0])}" y2="{f(c[1])}" stroke="{C}" stroke-width=".5" opacity="{op}"/>'
        return out
    b.append(plane(44, .5)); b.append(plane(78, .5))
    # eje vertical y proyecciones
    b.append(f'<path d="M194 6V150" stroke="{C}" stroke-width=".9" stroke-dasharray="5 4" fill="none"/>')
    for x1, y1, x2, y2 in [(96, 78, 120, 150), (292, 88, 262, 160), (232, 60, 232, 128), (156, 106, 160, 168)]:
        b.append(f'<path d="M{x1} {y1}L{x2} {y2}" stroke="{C}" stroke-width=".7" stroke-dasharray="3 3" fill="none"/>')
    # libro: dos páginas curvas
    L = "M194 168 C170 150 120 146 78 156 L52 206 C100 196 160 198 194 214 Z"
    R = "M194 168 C218 150 268 146 304 158 L300 210 C262 198 222 200 194 214 Z"
    b.append(f'<path d="M44 210 C100 202 164 206 194 222 C224 206 288 202 308 214 L306 220 C280 212 226 212 194 228 C162 212 104 210 46 216Z" fill="{C}" fill-opacity=".18" stroke="{C}" stroke-width="1"/>')
    b.append(f'<path d="{L}" fill="#FFF8F1" stroke="{C}" stroke-width="1.1"/><path d="{R}" fill="#FFF8F1" stroke="{C}" stroke-width="1.1"/>')
    # líneas de texto
    for k in range(6):
        dy = 6 * k
        b.append(f'<path d="M{184-k} {176+dy} C164 {166+dy} 124 {162+dy} {86-2.5*k} {169+dy*1.05}" stroke="{C}" stroke-width=".6" fill="none" opacity=".55"/>')
        b.append(f'<path d="M{204+k} {176+dy} C224 {166+dy} 264 {162+dy} {294-k*.4} {170+dy*1.02}" stroke="{C}" stroke-width=".6" fill="none" opacity=".55"/>')
    b.append(f'<path d="M194 168V214" stroke="{C}" stroke-width="1"/>')
    return svg("".join(b), h=236, title="Libro abierto con planos de geometría técnica")

# ---------- 3. Red de nodos ----------
def network():
    C = "#6A4BC9"; cx, cy = 160, 120
    N = {"t": (cx, 22), "a1": (cx-28, 62), "a2": (cx+28, 62), "l": (cx-86, 120), "m1": (cx-40, 120), "c": (cx, 120),
         "m2": (cx+40, 120), "r": (cx+86, 120), "b1": (cx-28, 178), "b2": (cx+28, 178), "bt": (cx, 218), "u": (cx, 72), "d": (cx, 168)}
    E = [("t","u"),("u","a1"),("u","a2"),("a1","m1"),("a2","m2"),("a1","c"),("a2","c"),("u","c"),("l","m1"),("m1","c"),("c","m2"),("m2","r"),
         ("m1","b1"),("m2","b2"),("b1","c"),("b2","c"),("c","d"),("d","b1"),("d","b2"),("d","bt"),("a1","a2"),("b1","b2")]
    R = {"t": 12, "bt": 12, "l": 12, "r": 12, "c": 16, "a1": 8, "a2": 8, "b1": 8, "b2": 8, "m1": 7, "m2": 7, "u": 6, "d": 6}
    b = ['<defs><radialGradient id="g" cx=".35" cy=".32" r=".75"><stop offset="0" stop-color="#E4DCFF"/><stop offset=".55" stop-color="#9C84EE"/><stop offset="1" stop-color="#5B3DB8"/></radialGradient></defs>']
    b.append(f'<circle cx="{cx}" cy="{cy}" r="104" fill="none" stroke="{C}" stroke-width=".8" stroke-dasharray="3 4" opacity=".6"/>')
    b.append(f'<path d="M{cx} 2V238M18 {cy}H302" stroke="{C}" stroke-width=".7" stroke-dasharray="2 4" opacity=".55"/>')
    for a, c in E:
        b.append(f'<line x1="{N[a][0]}" y1="{N[a][1]}" x2="{N[c][0]}" y2="{N[c][1]}" stroke="{C}" stroke-width="1.1"/>')
    for k, (x, y) in N.items():
        b.append(f'<circle cx="{x}" cy="{y}" r="{R[k]}" fill="url(#g)" stroke="{C}" stroke-width=".8"/>')
    return svg("".join(b), title="Red de nodos conectados")

# ---------- 4. Edificios isométricos + economía circular ----------
def city():
    C = "#2D7F52"; cx, cy, u = 160, 150, 9
    def iso(x, y, z): return (cx + (x - y) * u * 0.866, cy + (x + y) * u * 0.5 - z * u)
    b = []
    # flechas circulares
    b.append(f'<path d="M64 84 A104 96 0 0 1 238 46" fill="none" stroke="{C}" stroke-width="7" stroke-linecap="round" opacity=".85"/><path d="M228 32 L252 50 L224 60 Z" fill="{C}"/>')
    b.append(f'<path d="M258 168 A104 96 0 0 1 86 206" fill="none" stroke="{C}" stroke-width="7" stroke-linecap="round" opacity=".85"/><path d="M96 220 L70 200 L98 192 Z" fill="{C}"/>')
    b.append(f'<path d="M44 150 A118 106 0 0 1 60 92" fill="none" stroke="{C}" stroke-width="1" stroke-dasharray="3 3"/><path d="M276 92 A118 106 0 0 1 270 160" fill="none" stroke="{C}" stroke-width="1" stroke-dasharray="3 3"/>')
    # base
    base = [iso(-7, -7, 0), iso(7, -7, 0), iso(7, 7, 0), iso(-7, 7, 0)]
    b.append(f'<polygon points="{pts(base)}" fill="#CFEBD9" stroke="{C}" stroke-width="1"/>')
    for k in range(-6, 7, 3):
        b.append(f'<line x1="{f(iso(k,-7,0)[0])}" y1="{f(iso(k,-7,0)[1])}" x2="{f(iso(k,7,0)[0])}" y2="{f(iso(k,7,0)[1])}" stroke="{C}" stroke-width=".4" opacity=".5"/>')
    blocks = [(-5, -5, 3, 3, 6), (0, -6, 3, 3, 10), (3, -2, 3, 3, 7), (-5, 0, 3, 3, 4), (-1, -1, 3, 3, 3), (1, 3, 3, 3, 5)]
    blocks.sort(key=lambda t: t[0] + t[1])
    trees = [(-6, 4.5), (4.5, -5.5), (5.5, 5.5), (-2, 5.5), (6, 1)]
    def tree(x, y):
        bx, by = iso(x, y, 0)
        return (f'<line x1="{f(bx)}" y1="{f(by)}" x2="{f(bx)}" y2="{f(by-10)}" stroke="{C}" stroke-width="1.2"/>'
                f'<circle cx="{f(bx)}" cy="{f(by-15)}" r="7" fill="#8FCBA6" stroke="{C}" stroke-width=".9"/>')
    items = [(x + y, "b", (x, y, w, d, h)) for x, y, w, d, h in blocks] + [(x + y + 0.5, "t", (x, y)) for x, y in trees]
    for _, kind, d in sorted(items, key=lambda t: t[0]):
        if kind == "t":
            b.append(tree(*d)); continue
        x, y, w, dd, h = d
        top = [iso(x, y, h), iso(x+w, y, h), iso(x+w, y+dd, h), iso(x, y+dd, h)]
        left = [iso(x, y+dd, 0), iso(x+w, y+dd, 0), iso(x+w, y+dd, h), iso(x, y+dd, h)]
        right = [iso(x+w, y, 0), iso(x+w, y+dd, 0), iso(x+w, y+dd, h), iso(x+w, y, h)]
        b.append(f'<polygon points="{pts(left)}" fill="#E8F6EE" stroke="{C}" stroke-width="1"/>')
        b.append(f'<polygon points="{pts(right)}" fill="#BFE3CC" stroke="{C}" stroke-width="1"/>')
        b.append(f'<polygon points="{pts(top)}" fill="#F6FCF8" stroke="{C}" stroke-width="1"/>')
        for zz in range(1, h):
            for k in range(w):
                q = [iso(x+k+.25, y+dd, zz+.25), iso(x+k+.75, y+dd, zz+.25), iso(x+k+.75, y+dd, zz+.75), iso(x+k+.25, y+dd, zz+.75)]
                b.append(f'<polygon points="{pts(q)}" fill="none" stroke="{C}" stroke-width=".6"/>')
            for k in range(dd):
                q = [iso(x+w, y+k+.25, zz+.25), iso(x+w, y+k+.75, zz+.25), iso(x+w, y+k+.75, zz+.75), iso(x+w, y+k+.25, zz+.75)]
                b.append(f'<polygon points="{pts(q)}" fill="{C}" fill-opacity=".25" stroke="{C}" stroke-width=".6"/>')
    return svg("".join(b), title="Edificios isométricos y economía circular")

for name, fn in [("superficie", surface), ("libro-geometria", book), ("red-nodos", network), ("edificios-circular", city)]:
    open(f"{OUT}/{name}.svg", "w").write(fn())
print("ok")

# =================== Ciencia de Datos: ilustraciones por proyecto ===================
import random

def cd_nlp():
    """Tokens -> vectores de embedding -> capas de red."""
    C = "#1E40C8"; L = "#5B8DEF"; b = []
    toks = [("la", 30), ("tarjeta", 62), ("cobro", 112), ("deuda", 156)]
    for i, (w, x) in enumerate([("la", 0), ("tarjeta", 0), ("cobró", 0), ("doble", 0)]):
        y = 40 + i * 44
        b.append(f'<rect x="14" y="{y}" width="58" height="24" rx="5" fill="#fff" stroke="{C}" stroke-width="1"/>')
        b.append(f'<text x="43" y="{y+16}" text-anchor="middle" font-family="Manrope,Arial,sans-serif" font-size="11" fill="{C}">{w}</text>')
        b.append(f'<path d="M72 {y+12}H92" stroke="{C}" stroke-width="1" marker-end="url(#fl)"/>')
        rnd = random.Random(i + 3)
        for k in range(6):
            v = rnd.random()
            b.append(f'<rect x="{96+k*11}" y="{y+2}" width="10" height="20" fill="{C}" fill-opacity="{0.12+0.7*v:.2f}" stroke="{C}" stroke-width=".5"/>')
    lay = [(188, [60, 96, 132, 168, 204]), (238, [78, 114, 150, 186]), (288, [96, 132, 168])]
    outs = [y + 12 for y in [40, 84, 128, 172]]
    for y0 in outs:
        for y1 in lay[0][1]:
            b.append(f'<line x1="162" y1="{y0}" x2="{lay[0][0]}" y2="{y1}" stroke="{L}" stroke-width=".6" opacity=".55"/>')
    for (x0, ys0), (x1, ys1) in zip(lay, lay[1:]):
        for y0 in ys0:
            for y1 in ys1:
                b.append(f'<line x1="{x0}" y1="{y0}" x2="{x1}" y2="{y1}" stroke="{L}" stroke-width=".6" opacity=".55"/>')
    for x, ys in lay:
        for y in ys:
            b.append(f'<circle cx="{x}" cy="{y}" r="7" fill="#fff" stroke="{C}" stroke-width="1.2"/>')
    b.append(f'<circle cx="288" cy="132" r="7" fill="{C}"/>')
    b.append(f'<rect x="174" y="40" width="128" height="184" rx="10" fill="none" stroke="{C}" stroke-width=".8" stroke-dasharray="3 4" opacity=".6"/>')
    defs = f'<defs><marker id="fl" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L6 3L0 6z" fill="{C}"/></marker></defs>'
    return svg(defs + "".join(b), title="Tokens, vectores de embedding y capas de una red neuronal")

def cd_co2():
    """Serie histórica, proyección con banda de incertidumbre y hoja."""
    C = "#0E5FA8"; b = []
    x0, x1, y0, y1 = 28, 300, 200, 30
    b.append(f'<path d="M{x0} {y1-6}V{y0}H{x1+6}" fill="none" stroke="{C}" stroke-width="1.1"/>')
    for k in range(1, 5):
        y = y0 - k * 36
        b.append(f'<line x1="{x0}" y1="{y}" x2="{x1}" y2="{y}" stroke="{C}" stroke-width=".5" stroke-dasharray="2 4" opacity=".5"/>')
    rnd = random.Random(7); pts_h = []
    for i in range(31):
        x = x0 + 6 + i * 6.3
        y = 170 - i * 2.2 - 8 * math.sin(i / 3.2) - rnd.uniform(-5, 5)
        pts_h.append((x, y))
    xs = pts_h[-1][0]; ys = pts_h[-1][1]
    pr = [(xs + k * 8.5, ys - k * 3.1) for k in range(11)]
    up = [(x, y - 2.2 * k) for k, (x, y) in enumerate(pr)]; dn = [(x, y + 2.2 * k) for k, (x, y) in enumerate(pr)]
    b.append(f'<polygon points="{pts(up + dn[::-1])}" fill="#5FB3E6" opacity=".28"/>')
    b.append(f'<polyline points="{pts(pts_h)}" fill="none" stroke="{C}" stroke-width="2"/>')
    for x, y in pts_h[::3]:
        b.append(f'<circle cx="{f(x)}" cy="{f(y)}" r="2.2" fill="#fff" stroke="{C}" stroke-width="1"/>')
    b.append(f'<polyline points="{pts(pr)}" fill="none" stroke="{C}" stroke-width="2" stroke-dasharray="5 4"/>')
    b.append(f'<line x1="{f(xs)}" y1="{y1}" x2="{f(xs)}" y2="{y0}" stroke="{C}" stroke-width=".9" stroke-dasharray="3 3"/>')
    for lbl, x in [("1990", x0 + 6), ("2020", xs), ("2030", pr[-1][0])]:
        b.append(f'<text x="{f(x)}" y="{y0+16}" text-anchor="middle" font-family="Manrope,Arial,sans-serif" font-size="10" fill="{C}">{lbl}</text>')
    lx, ly = 70, 52
    b.append(f'<path d="M{lx} {ly+30} C{lx-4} {ly+6} {lx+14} {ly-10} {lx+40} {ly-12} C{lx+40} {ly+14} {lx+26} {ly+32} {lx} {ly+30}Z" fill="#CDEBF7" stroke="{C}" stroke-width="1.1"/>')
    b.append(f'<path d="M{lx} {ly+30} C{lx+12} {ly+16} {lx+22} {ly+4} {lx+38} {ly-10}" fill="none" stroke="{C}" stroke-width=".9"/>')
    b.append(f'<path d="M{lx-6} {ly+38} L{lx} {ly+30}" stroke="{C}" stroke-width="1.1"/>')
    return svg("".join(b), title="Serie temporal de emisiones con proyección e intervalo")

def cd_roc():
    """Curva ROC con área sombreada y dos distribuciones superpuestas."""
    C = "#2D3FC0"; b = []
    ox, oy, s = 40, 208, 168
    b.append(f'<path d="M{ox} {oy-s-8}V{oy}H{ox+s+8}" fill="none" stroke="{C}" stroke-width="1.1"/>')
    b.append(f'<rect x="{ox}" y="{oy-s}" width="{s}" height="{s}" fill="none" stroke="{C}" stroke-width=".5" opacity=".4"/>')
    b.append(f'<line x1="{ox}" y1="{oy}" x2="{ox+s}" y2="{oy-s}" stroke="{C}" stroke-width=".9" stroke-dasharray="4 4"/>')
    curve = [(ox + s * u, oy - s * (1 - (1 - u) ** 3.2)) for u in [i / 40 for i in range(41)]]
    b.append(f'<polygon points="{pts([(ox, oy)] + curve + [(ox + s, oy)])}" fill="#6E8CF2" opacity=".22"/>')
    b.append(f'<polyline points="{pts(curve)}" fill="none" stroke="{C}" stroke-width="2.2"/>')
    u = 0.31; px, py = ox + s * u, oy - s * (1 - (1 - u) ** 3.2)
    b.append(f'<circle cx="{f(px)}" cy="{f(py)}" r="4.5" fill="#fff" stroke="{C}" stroke-width="1.6"/>')
    b.append(f'<text x="{ox+s*0.55}" y="{oy-s*0.28}" font-family="Manrope,Arial,sans-serif" font-size="12" font-weight="700" fill="{C}">AUC</text>')
    for mu, col, op in [(0.38, "#9DB0F5", .55), (0.62, C, .35)]:
        cur = [(220 + 90 * v, 96 - 62 * math.exp(-((v - mu) ** 2) / 0.018)) for v in [i / 50 for i in range(51)]]
        b.append(f'<polygon points="{pts([(220, 96)] + cur + [(310, 96)])}" fill="{col}" opacity="{op}"/>')
        b.append(f'<polyline points="{pts(cur)}" fill="none" stroke="{C}" stroke-width="1"/>')
    b.append(f'<line x1="216" y1="96" x2="314" y2="96" stroke="{C}" stroke-width="1"/>')
    b.append(f'<line x1="265" y1="26" x2="265" y2="100" stroke="{C}" stroke-width=".9" stroke-dasharray="3 3"/>')
    return svg("".join(b), title="Curva ROC y distribuciones de dos clases")

def cd_scatter():
    """Diagrama de dispersión con elipse de correlación y matriz de correlaciones."""
    C = "#145C9E"; b = []
    ox, oy, w, h = 30, 206, 180, 168
    b.append(f'<path d="M{ox} {oy-h-6}V{oy}H{ox+w+6}" fill="none" stroke="{C}" stroke-width="1.1"/>')
    rnd = random.Random(11)
    for _ in range(70):
        x = rnd.gauss(0, 1); y = 0.35 * x + rnd.gauss(0, 0.9)
        cx = ox + w / 2 + x * 36; cy = oy - h / 2 - y * 34
        if ox + 4 < cx < ox + w - 2 and oy - h + 2 < cy < oy - 4:
            b.append(f'<circle cx="{f(cx)}" cy="{f(cy)}" r="3" fill="#5FA8E8" fill-opacity=".55" stroke="{C}" stroke-width=".6"/>')
    b.append(f'<ellipse cx="{ox+w/2}" cy="{oy-h/2}" rx="78" ry="38" transform="rotate(-20 {ox+w/2} {oy-h/2})" fill="none" stroke="{C}" stroke-width="1" stroke-dasharray="4 3"/>')
    b.append(f'<line x1="{ox+12}" y1="{oy-h/2+40}" x2="{ox+w-10}" y2="{oy-h/2-38}" stroke="{C}" stroke-width="1.6"/>')
    n, sz, mx, my = 5, 17, 222, 70
    rnd = random.Random(5)
    for i in range(n):
        for j in range(n):
            v = 1.0 if i == j else abs(rnd.uniform(0, .6))
            b.append(f'<rect x="{mx+j*sz}" y="{my+i*sz}" width="{sz-2}" height="{sz-2}" rx="2" fill="{C}" fill-opacity="{0.08+0.8*v:.2f}"/>')
    b.append(f'<rect x="{mx-4}" y="{my-4}" width="{n*sz+6}" height="{n*sz+6}" rx="5" fill="none" stroke="{C}" stroke-width=".8"/>')
    return svg("".join(b), title="Diagrama de dispersión y matriz de correlaciones")

for name, fn in [("cd-nlp", cd_nlp), ("cd-co2", cd_co2), ("cd-roc", cd_roc), ("cd-dispersion", cd_scatter)]:
    open(f"{OUT}/{name}.svg", "w").write(fn())
print("ok ciencia")

# =================== ESTP: una ilustración por asignatura (tono arena) ===================
S = "#A2552A"; F = "#F3D9C3"

def e_metodologia():
    b = []
    for i, y in enumerate([60, 84, 108, 132, 156]):
        b.append(f'<line x1="70" y1="{y}" x2="{200 - (i % 2) * 40}" y2="{y}" stroke="{S}" stroke-width="2" stroke-linecap="round" opacity=".55"/>')
    b.append(f'<rect x="50" y="30" width="170" height="180" rx="8" fill="none" stroke="{S}" stroke-width="1.4"/>')
    b.append(f'<circle cx="200" cy="140" r="44" fill="{F}" fill-opacity=".6" stroke="{S}" stroke-width="2.2"/>')
    b.append(f'<line x1="232" y1="172" x2="272" y2="212" stroke="{S}" stroke-width="7" stroke-linecap="round"/>')
    b.append(f'<path d="M180 140h40M200 120v40" stroke="{S}" stroke-width="1.2" stroke-dasharray="3 3"/>')
    return svg("".join(b), title="Documento y lupa")

def e_historia():
    b = [f'<line x1="30" y1="150" x2="290" y2="150" stroke="{S}" stroke-width="1.6"/>']
    for k, x in enumerate([60, 120, 180, 240]):
        h = [50, 80, 60, 95][k]
        b.append(f'<line x1="{x}" y1="150" x2="{x}" y2="{150-h}" stroke="{S}" stroke-width="1" stroke-dasharray="3 3"/>')
        b.append(f'<rect x="{x-26}" y="{150-h-34}" width="52" height="30" rx="4" fill="#fff" stroke="{S}" stroke-width="1.2"/>')
        for j in range(3):
            b.append(f'<line x1="{x-18}" y1="{150-h-26+j*8}" x2="{x+18-j*6}" y2="{150-h-26+j*8}" stroke="{S}" stroke-width="1" opacity=".6"/>')
        b.append(f'<circle cx="{x}" cy="150" r="6" fill="{F}" stroke="{S}" stroke-width="1.6"/>')
    b.append(f'<path d="M282 144l10 6-10 6" fill="none" stroke="{S}" stroke-width="1.6"/>')
    for x in range(40, 290, 20):
        b.append(f'<line x1="{x}" y1="150" x2="{x}" y2="156" stroke="{S}" stroke-width=".8"/>')
    return svg("".join(b), title="Línea de tiempo con documentos")

def e_iee():
    b = []
    for cx, cy in [(130, 100), (190, 100), (160, 150)]:
        b.append(f'<circle cx="{cx}" cy="{cy}" r="58" fill="{F}" fill-opacity=".45" stroke="{S}" stroke-width="1.6"/>')
    b.append(f'<circle cx="160" cy="117" r="6" fill="{S}"/>')
    for x, y, t in [(96, 82, "I"), (224, 82, "E"), (160, 196, "X")]:
        b.append(f'<text x="{x}" y="{y}" text-anchor="middle" font-family="Manrope,Arial,sans-serif" font-size="18" font-weight="700" fill="{S}">{t}</text>')
    return svg("".join(b), title="Investigación, enseñanza y extensión articuladas")

def e_pedagogia():
    b = [f'<path d="M40 20V200H300" fill="none" stroke="{S}" stroke-width="1.6"/>']
    data = [120, 300, 760, 1900, 4300, 8200, 11800, 14300, 15900, 16700]
    pts_d = [(50 + i * 26, 196 - v / 16700 * 160) for i, v in enumerate(data)]
    exp = [(50 + i * 26, 196 - min(120 * 2.5 ** i, 26000) / 16700 * 160) for i in range(7)]
    b.append(f'<polyline points="{pts(exp)}" fill="none" stroke="{S}" stroke-width="1.6" stroke-dasharray="5 4"/>')
    b.append(f'<line x1="50" y1="{196-120/16700*160}" x2="284" y2="{196-(120+593*9)/16700*160}" stroke="{S}" stroke-width="1.2" stroke-dasharray="2 3" opacity=".7"/>')
    b.append(f'<polyline points="{pts(pts_d)}" fill="none" stroke="{S}" stroke-width="2.4"/>')
    for x, y in pts_d:
        b.append(f'<circle cx="{f(x)}" cy="{f(y)}" r="3.6" fill="#fff" stroke="{S}" stroke-width="1.4"/>')
    return svg("".join(b), title="Crecimiento observado frente a modelos lineal y exponencial")

def e_didacticas():
    b = []
    bits = "1010 1111 0011"
    for g, grp in enumerate(bits.split()):
        x0 = 40 + g * 88
        for k, ch in enumerate(grp):
            b.append(f'<rect x="{x0+k*19}" y="50" width="17" height="26" rx="3" fill="{F if ch=="1" else "#fff"}" stroke="{S}" stroke-width="1.1"/>')
            b.append(f'<text x="{x0+k*19+8.5}" y="68" text-anchor="middle" font-family="Manrope,Arial,sans-serif" font-size="13" fill="{S}">{ch}</text>')
        b.append(f'<path d="M{x0+37} 82v40" stroke="{S}" stroke-width="1.2" stroke-dasharray="3 3"/>')
        hx = "AF3"[g]
        b.append(f'<rect x="{x0+18}" y="128" width="38" height="44" rx="6" fill="#fff" stroke="{S}" stroke-width="1.6"/>')
        b.append(f'<text x="{x0+37}" y="158" text-anchor="middle" font-family="Manrope,Arial,sans-serif" font-size="22" font-weight="700" fill="{S}">{hx}</text>')
    return svg("".join(b), title="Agrupamiento de bits y dígitos hexadecimales")

def e_evaluacion():
    b = [f'<rect x="70" y="24" width="180" height="196" rx="10" fill="#fff" stroke="{S}" stroke-width="1.4"/>',
         f'<rect x="130" y="14" width="60" height="22" rx="6" fill="{F}" stroke="{S}" stroke-width="1.2"/>']
    for i in range(5):
        y = 62 + i * 32
        ok = i != 3
        b.append(f'<rect x="92" y="{y-10}" width="20" height="20" rx="4" fill="{F if ok else "#fff"}" stroke="{S}" stroke-width="1.3"/>')
        if ok:
            b.append(f'<path d="M96 {y} l5 5 l8 -10" fill="none" stroke="{S}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>')
        b.append(f'<line x1="124" y1="{y}" x2="{226 - (i % 3) * 18}" y2="{y}" stroke="{S}" stroke-width="2" stroke-linecap="round" opacity=".5"/>')
    return svg("".join(b), title="Lista de cotejo de evaluación")

for name, fn in [("estp-metodologia", e_metodologia), ("estp-historia", e_historia), ("estp-iee", e_iee), ("estp-pedagogia", e_pedagogia), ("estp-didacticas", e_didacticas), ("estp-evaluacion", e_evaluacion)]:
    open(f"{OUT}/{name}.svg", "w").write(fn())
print("ok estp")

# =================== Portal de Compras y Almacenes (gris acero) ===================
def portal():
    C = "#2F5D6E"; L = "#DCE8EC"; M = "#B9D0D8"; b = []
    cx, cy, u = 196, 150, 9
    def iso(x, y, z): return (cx + (x - y) * u * 0.866, cy + (x + y) * u * 0.5 - z * u)
    # piso
    b.append(f'<polygon points="{pts([iso(-7,-4,0), iso(7,-4,0), iso(7,3.5,0), iso(-7,3.5,0)])}" fill="{L}" stroke="{C}" stroke-width=".8" opacity=".9"/>')
    # estantería: dos parantes y tres niveles
    def parante(x, y):
        a, c = iso(x, y, 0), iso(x, y, 11)
        return f'<line x1="{f(a[0])}" y1="{f(a[1])}" x2="{f(c[0])}" y2="{f(c[1])}" stroke="{C}" stroke-width="1.8"/>'
    for x in (-5, 5):
        b.append(parante(x, -2))
    for z in (0.4, 4, 7.6):
        b.append(f'<polygon points="{pts([iso(-5,-2,z), iso(5,-2,z), iso(5,1,z), iso(-5,1,z)])}" fill="#fff" fill-opacity=".7" stroke="{C}" stroke-width="1"/>')
    # cajas sobre los niveles
    def caja(x, y, z, w, d, h, tono):
        top = [iso(x, y, z+h), iso(x+w, y, z+h), iso(x+w, y+d, z+h), iso(x, y+d, z+h)]
        izq = [iso(x, y+d, z), iso(x+w, y+d, z), iso(x+w, y+d, z+h), iso(x, y+d, z+h)]
        der = [iso(x+w, y, z), iso(x+w, y+d, z), iso(x+w, y+d, z+h), iso(x+w, y, z+h)]
        s = f'<polygon points="{pts(izq)}" fill="{tono}" stroke="{C}" stroke-width=".9"/>'
        s += f'<polygon points="{pts(der)}" fill="{M}" stroke="{C}" stroke-width=".9"/>'
        s += f'<polygon points="{pts(top)}" fill="#fff" stroke="{C}" stroke-width=".9"/>'
        m1, m2 = iso(x+w/2, y, z+h), iso(x+w/2, y+d, z+h)
        s += f'<line x1="{f(m1[0])}" y1="{f(m1[1])}" x2="{f(m2[0])}" y2="{f(m2[1])}" stroke="{C}" stroke-width=".6" opacity=".7"/>'
        return s
    for x, z, w, h in [(-4.5, 0.4, 3, 2.6), (-1, 0.4, 2.4, 3.2), (2, 0.4, 2.6, 2.2), (-4.5, 4, 2.2, 2.4), (-1.8, 4, 3, 3), (2.2, 4, 2.4, 2), (-4, 7.6, 2.6, 2.2), (0, 7.6, 2.2, 2.8)]:
        b.append(caja(x, -1.6, z, w, 2.2, h, L))
    for x in (-5, 5):
        b.append(parante(x, 1))
    # hoja de solicitud flotante con flecha hacia la estantería
    dx, dy = 22, 22
    b.append(f'<rect x="{dx}" y="{dy}" width="70" height="88" rx="6" fill="#fff" stroke="{C}" stroke-width="1.3"/>')
    b.append(f'<path d="M{dx+52} {dy} v14 h18" fill="none" stroke="{C}" stroke-width="1"/>')
    for k in range(5):
        b.append(f'<line x1="{dx+10}" y1="{dy+26+k*11}" x2="{dx+(58 if k % 2 else 46)}" y2="{dy+26+k*11}" stroke="{C}" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>')
    b.append(f'<circle cx="{dx+60}" cy="{dy+80}" r="11" fill="{M}" stroke="{C}" stroke-width="1.2"/><path d="M{dx+55} {dy+80} l4 4 l7 -8" fill="none" stroke="{C}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>')
    b.append(f'<path d="M{dx+74} {dy+52} C 130 40, 150 52, 160 70" fill="none" stroke="{C}" stroke-width="1.2" stroke-dasharray="4 4"/><path d="M155 66 l6 6 l1 -8" fill="none" stroke="{C}" stroke-width="1.2"/>')
    # etapas del proceso
    for i, x in enumerate([40, 82, 124]):
        b.append(f'<circle cx="{x}" cy="196" r="9" fill="{"#fff" if i else M}" stroke="{C}" stroke-width="1.3"/>')
        if i < 2:
            b.append(f'<line x1="{x+9}" y1="196" x2="{x+33}" y2="196" stroke="{C}" stroke-width="1.2"/>')
    return svg("".join(b), title="Estantería de almacén y flujo de una solicitud de compra")

open(f"{OUT}/portal-compras.svg", "w").write(portal())
print("ok portal")
