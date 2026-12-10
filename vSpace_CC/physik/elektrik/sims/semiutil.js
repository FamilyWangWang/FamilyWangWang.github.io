/* Helpers for the electricity 3D sims (ES module).
   contour2(f, c, x0, x1, y0, y1, nx, ny): marching squares, segments [[xa, ya, xb, yb], …] of f(x, y) = c over [x0, x1] × [y0, y1].
   Cells with a NaN corner are skipped. */
export function contour2(f, c, x0, x1, y0, y1, nx, ny) {
  const hx = (x1 - x0) / nx, hy = (y1 - y0) / ny, v = [];
  for (let i = 0; i <= nx; i++) { const row = []; for (let j = 0; j <= ny; j++) row.push(f(x0 + i * hx, y0 + j * hy) - c); v.push(row); }
  const segs = [];
  const ip = (xa, ya, va, xb, yb, vb) => { const t = va / (va - vb); return [xa + t * (xb - xa), ya + t * (yb - ya)]; };
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const a = v[i][j], b = v[i + 1][j], cc = v[i + 1][j + 1], d = v[i][j + 1];
    if (Number.isNaN(a) || Number.isNaN(b) || Number.isNaN(cc) || Number.isNaN(d)) continue;
    const x = x0 + i * hx, y = y0 + j * hy, p = [];
    if ((a > 0) !== (b > 0)) p.push(ip(x, y, a, x + hx, y, b));
    if ((b > 0) !== (cc > 0)) p.push(ip(x + hx, y, b, x + hx, y + hy, cc));
    if ((cc > 0) !== (d > 0)) p.push(ip(x + hx, y + hy, cc, x, y + hy, d));
    if ((d > 0) !== (a > 0)) p.push(ip(x, y + hy, d, x, y, a));
    if (p.length === 2) segs.push([...p[0], ...p[1]]);
    else if (p.length === 4) { segs.push([...p[0], ...p[1]]); segs.push([...p[2], ...p[3]]); }
  }
  return segs;
}
