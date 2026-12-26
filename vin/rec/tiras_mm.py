#!/usr/bin/env python3
"""tiras_mm.py: los tres tableros sueltos del móvil de pie (continua, alterna y componentes), sacados del tablero grande.

En el móvil de pie no cabe el tablero entero junto al multímetro, así que se ve solo el circuito de la tarea. Cada uno es un tablero completo, con sus cantos,
sus cuatro tornillos y su sombra: el marco sale de los bordes de `mm-placa-g.webp` y lo de dentro, de su zona, con la raya de separación borrada.
Escribe `mm-tira{0,1,2}.webp` (2 puntos por unidad) y `mm-tira{0,1,2}-g.webp` (5, para el zoom) en img/recursos de la web. Las medidas, en unidades del dibujo, son las de TIRAS en multimetro3.js."""
import os
import numpy as np, cv2
WEB = os.environ.get("WEB", "/home/claude/innovafislab.github.io"); D = WEB + "/img/recursos/"; K = 5; M, MR = 12, 16   # márgenes de la imagen alrededor del tablero (a la derecha, 16)
TIRAS = [(12, 12, 690, 296), (12, 292, 690, 522), (12, 504, 690, 658)]   # x0, y0, x1, y1 en el tablero grande
P = cv2.imread(D + "mm-placa-g.webp", cv2.IMREAD_UNCHANGED).astype(np.float32); P[..., :3] *= P[..., 3:] / 255   # B G R A, con el color ya por su opacidad
u = lambda v: int(round(v * K))
def suave(d, a, b): t = np.clip((d - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def malla(h, w): return np.mgrid[0:h, 0:w].astype(np.float32) / K
# el grano del tablero, de una zona sin nada
Z = P[u(24):u(70), u(200):u(780)]; Z = Z - cv2.GaussianBlur(Z, (0, 0), 3 * K); Z[..., 3] = 0
def grano(h, w): return np.pad(Z, ((0, max(0, h - Z.shape[0])), (0, max(0, w - Z.shape[1])), (0, 0)), "symmetric")[:h, :w]
def fila(q, s=9, x0=0):   # el tono de una franja, a lo ancho; desde x0, para que no cuente lo de fuera del tablero
    f = q.mean(0); f[:u(x0)] = f[u(x0):u(x0 + 6)].mean(0); return cv2.GaussianBlur(f[None], (0, 0), s * K, borderType=cv2.BORDER_REPLICATE)[0]
# sin las dos rayas de separación
for y in (298, 504):
    a, b = u(y - 3.2), u(y + 3.2); A, B = slice(u(16), u(814)), slice(a, b); s, i = fila(P[a - K:a, A], .6), fila(P[b:b + K, A], .6)
    t = ((np.arange(b - a) + .5) / (b - a))[:, None, None].astype(np.float32); P[B, A] = s[None] * (1 - t) + i[None] * t + grano(b - a, s.shape[0])
def dentro(n):
    x0, y0, x1, y1 = TIRAS[n]; H = u(y1 - y0 + 2 * M); W = u(x1 - x0 + M + MR); a = u(y0 - M); C = P[a:a + H, :W].copy(); C = np.pad(C, ((0, H - C.shape[0]), (0, 0), (0, 0)))
    if n == 1:   # el reflejo amarillo del condensador, que aquí no está
        r = u(498) - a; T = fila(P[a + r - u(5):a + r, :W], 12, 24)[None] + grano(H - r, W); yy, xx = malla(H - r, W); m = (suave(yy, 0, 5) * suave(xx, 214, 240))[..., None]; C[r:] = C[r:] * (1 - m) + T * m
    if n == 2:
        # la sombra de la fuente de alterna, que está en el tablero de arriba, no puede verse en este: se tapa con el tono de debajo
        h, w = u(60), u(262); q = P[u(598):u(612)]; e = q[:, u(36):u(84)].mean((0, 1)) - q[:, u(640):u(790)].mean((0, 1))   # a la izquierda le da un poco más la luz
        T = fila(P[a + u(M):a + h, u(640):u(790)].swapaxes(0, 1), 6)[:, None] + e + grano(h - u(M), w); T = np.pad(T, ((u(M), 0), (0, 0), (0, 0)), "edge")
        yy, xx = malla(h, w); m = ((1 - suave(yy, 40, 56)) * (1 - suave(xx, 200, 260)))[..., None]; C[:h, :w] = C[:h, :w] * (1 - m) + T * m
        # y por abajo es algo más largo: el tablero sigue, sin el tornillo de antes
        r = u(618) - a; T = fila(P[a + r - u(3):a + r, :W], 26, 36)[None] + grano(H - r, W); yy, xx = malla(H - r, W); m = suave(yy, 0, 7)[..., None]; C[r:] = C[r:] * (1 - m) + T * m
    return C
def marco(H, W):
    """los cantos: las cuatro esquinas del tablero grande, unidas a mitad de cada lado sin que se note"""
    a, b = P.shape[0] - H, P.shape[1] - W; yy, xx = malla(H, W); f = suave(yy, H / K / 2 - 26, H / K / 2 + 26)[..., None]; c = suave(xx, W / K / 2 - 60, W / K / 2 + 60)[..., None]
    return (P[:H, :W] * (1 - c) + P[:H, b:] * c) * (1 - f) + (P[a:, :W] * (1 - c) + P[a:, b:] * c) * f
def tono(Q, d):
    """el tono del tablero a d unidades del canto, prolongado hasta él y muy difuminado"""
    H, W = Q.shape[:2]; a, b, c = u(M + d), u(MR + d), u(M + d); q = cv2.copyMakeBorder(Q[a:-a, c:-b], a, a, c, b, cv2.BORDER_REPLICATE); s = cv2.GaussianBlur(cv2.resize(q, None, fx=.1, fy=.1, interpolation=cv2.INTER_AREA), (0, 0), 4); return cv2.resize(s, (W, H), interpolation=cv2.INTER_CUBIC)
for n in range(3):
    C = dentro(n); H, W = C.shape[:2]; F = marco(H, W); yy, xx = malla(H, W); d = np.minimum(np.minimum(xx - M, W / K - MR - xx), np.minimum(yy - M, H / K - M - yy))
    F2 = F + (tono(C, 9) - tono(F, 9)) * (F[..., 3:] / 255) * np.array([1, 1, 1, 0], np.float32); m = suave(d, 4, 10); t = np.zeros((H, W), np.float32)
    for sx in (27, W / K - 31):
        for sy in (27, H / K - 27): t = np.maximum(t, 1 - suave(np.hypot(xx - sx, yy - sy), 7, 10))   # los cuatro tornillos, con su sombra
    m = (m * (1 - t))[..., None]; R = np.clip(C * m + F2 * (1 - m), 0, 255); R[..., 3] = np.where(d > 14, 255, F[..., 3]); R[..., :3] = np.minimum(R[..., :3], R[..., 3:])
    for suf, k in (("-g", 1), ("", 2 / K)):
        Q = R if k == 1 else cv2.resize(R, (round(W * k), round(H * k)), interpolation=cv2.INTER_AREA); a = np.maximum(Q[..., 3:], .001); O = np.dstack([np.clip(Q[..., :3] * 255 / a, 0, 255), Q[..., 3]]); O[O[..., 3] < .5] = 0
        f = D + f"mm-tira{n}{suf}.webp"; cv2.imwrite(f, np.uint8(np.round(O)), [cv2.IMWRITE_WEBP_QUALITY, 82 if suf else 88]); print(f.split("/")[-1], O.shape[1] / k / K, O.shape[0] / k / K, os.path.getsize(f) // 1024, "kB")
