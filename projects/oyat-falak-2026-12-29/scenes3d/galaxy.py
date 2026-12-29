"""Spiral galaktika (haqiqiy 3D nuqtalar, numpy). python galaxy.py OUT_DIR FRAMES W H [first last]"""
import sys, pathlib, numpy as np
from PIL import Image
out = pathlib.Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True); N, W, H = map(int, sys.argv[2:5])
a, b = (int(sys.argv[5]), int(sys.argv[6])) if len(sys.argv) > 6 else (1, N)
g = np.random.default_rng(11); n = 700000; SS = W / 540
r = np.concatenate([g.exponential(.36, int(n * .8)), np.abs(g.normal(0, .10, n - int(n * .8)))]); r = np.where(r > 1.5, g.random(n) ** .6 * .9, r); disk = np.arange(n) < n * .8
arm = g.integers(0, 4, n) * np.pi / 2; th = arm - np.log(np.maximum(r, .03) / .03) / np.tan(np.radians(15)) + g.normal(0, 1, n) * (.24 + .10 * (r < .15))
inter = g.random(n) < .16; th = np.where(inter | ~disk, g.uniform(0, 2 * np.pi, n), th)
z = g.normal(0, 1, n) * np.where(disk, .010, .045 * np.exp(-(r / .12) ** 2) + .008)
young = disk & ~inter & (g.random(n) < .8); hii = young & (g.random(n) < .03)
core = np.exp(-(r / .16) ** 2)[:, None]
col = np.where(young[:, None], [.16, .42, 1.], [1., .66, .36]) * (1 - core) + np.array([1., .80, .50]) * core
col = np.where(hii[:, None], [1., .18, .38], col) * (g.pareto(3, n).clip(0, 6)[:, None] * .5 + .35) * np.where(hii, 2.2, 1)[:, None]
bg = g.normal(size=(1500, 3)); bg /= np.linalg.norm(bg, axis=1)[:, None]; bgb = .1 + .5 * g.pareto(3, 1500).clip(0, 2) / 2
SR, S0, SW = .58, .35, .42       # Quyosh orbitasi radiusi, boshlang'ich burchak, bosib o'tgan yoyi (shartli tezlashtirilgan)
f = 1.25 * H / 2
def cam(s):
    e = np.radians(62 - 22 * s); d = 2.55 - .55 * s; az = -1.2 + .30 * s
    p = np.array([d * np.cos(e) * np.cos(az), d * np.cos(e) * np.sin(az), d * np.sin(e)]); fw = -p / d
    rt = np.cross(fw, [0, 0, 1]); rt /= np.linalg.norm(rt); return p, np.stack([rt, np.cross(rt, fw), fw])
def proj(X, p, M):
    q = (X - p) @ M.T; k = q[:, 2] > .05; zz = np.where(k, q[:, 2], 1); return W / 2 + f * q[:, 0] / zz, H * .46 - f * q[:, 1] / zz, k, zz
def splat(im, x, y, c):
    xi, yi = np.floor(x).astype(int), np.floor(y).astype(int); fx, fy = x - xi, y - yi
    for dx, dy, w in ((0, 0, (1 - fx) * (1 - fy)), (1, 0, fx * (1 - fy)), (0, 1, (1 - fx) * fy), (1, 1, fx * fy)):
        X, Y = xi + dx, yi + dy; ok = (X >= 0) & (X < W) & (Y >= 0) & (Y < H); ix = Y[ok] * W + X[ok]
        for k in range(3): im[..., k] += np.bincount(ix, c[ok, k] * w[ok], W * H).reshape(H, W)
def blur(im, rad):   # 1/4 o'lchamda separabel Gauss
    sg = rad * SS / 4; n = int(3 * sg) + 1; kr = np.exp(-np.arange(-n, n + 1) ** 2 / (2 * sg * sg)); kr /= kr.sum(); res = []
    for k in range(3):
        q = im[:H // 4 * 4, :W // 4 * 4, k].reshape(H // 4, 4, W // 4, 4).mean((1, 3))
        for ax in (0, 1):
            pad = [(0, 0), (0, 0)]; pad[ax] = (n, n); Q = np.pad(q, pad); m = q.shape[ax]
            q = sum(w * np.take(Q, np.arange(j, j + m), ax) for j, w in enumerate(kr))
        res.append(np.asarray(Image.fromarray(q.astype(np.float32)).resize((W, H), 2)))
    return np.stack(res, -1)
def pt(q, rr=SR): return np.stack([rr * np.cos(q), rr * np.sin(q), 0 * q], -1)
for i in range(a, b + 1):
    fp = out / f"{i:04d}.png"
    if fp.exists(): continue
    s = (i - 1) / (N - 1); p, M = cam(s); rot = .42 * s; t = th + rot
    X = np.stack([r * np.cos(t), r * np.sin(t), z], -1); im = np.zeros((H, W, 3)); x, y, k, zz = proj(X, p, M)
    splat(im, x[k], y[k], (col * (SS * SS * .34 / zz ** 2)[:, None])[k])
    im += blur(im, 5) * .9 + blur(im, 18) * .35
    x, y, k, _ = proj(bg * 50, p, M); splat(im, x[k], y[k], (bgb[:, None] * np.ones(3) * SS)[k])
    im = 1 - np.exp(-im * 1.0); ov = np.zeros((H, W, 3))
    q = np.linspace(0, 2 * np.pi, int(5200 * SS)); x, y, k, _ = proj(pt(q), p, M); splat(ov, x[k], y[k], np.tile([[.26, .19, .08]], (k.sum(), 1)) * .55)
    q1 = S0 + SW * s + .0; q = np.linspace(q1 - .9 * min(1, .15 + 1.6 * s), q1, int(1800 * SS)); w = np.linspace(0, 1, len(q))[:, None] ** 2
    x, y, k, _ = proj(pt(q), p, M)
    for o in (-.8, 0, .8): splat(ov, x[k], y[k] + o * SS, (w * [[1, .72, .25]])[k] * .5)
    x, y, _, _ = proj(pt(np.array([q1])), p, M); yy, xx = np.mgrid[0:H, 0:W]; d2 = ((xx - x[0]) ** 2 + (yy - y[0]) ** 2) / SS ** 2
    g1 = np.exp(-d2 / 14)[..., None] * [1.6, 1.5, 1.1] + np.exp(-np.sqrt(d2) / 11)[..., None] * [.75, .45, .12]
    im = 1 - (1 - im) * np.exp(-(ov + blur(ov, 4) * 1.2 + g1)); im = np.clip(im, 0, 1) ** (1 / 1.5)
    np.savetxt(out / f"{i:04d}.txt", [[x[0] / W, y[0] / H]]) if i in (1, N) else None
    Image.fromarray((im * 255 + np.random.default_rng(i).random(im.shape) - .5).clip(0, 255).astype(np.uint8)).save(fp)
