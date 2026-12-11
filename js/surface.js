/* ======================================================================
   Superficie da verniciare / zincare (m²)
   1) valore scritto nel modello (OuterSurfaceArea, Surface area, Superficie…)
   2) perimetro esterno della sezione × lunghezza + le due testate
   3) piatti: 2 × volume / spessore (le due facce)
   ====================================================================== */
const Surface = (() => {
  'use strict';
  // h, b, tw in mm (sezioni europee)
  const T = {};
  const add = (fam, list) => list.split(';').forEach(s => { const [n, h, b, tw] = s.trim().split(/\s+/).map(Number); T[fam + n] = { h, b, tw }; });
  add('IPE', '80 80 46 3.8;100 100 55 4.1;120 120 64 4.4;140 140 73 4.7;160 160 82 5;180 180 91 5.3;200 200 100 5.6;220 220 110 5.9;240 240 120 6.2;270 270 135 6.6;300 300 150 7.1;330 330 160 7.5;360 360 170 8;400 400 180 8.6;450 450 190 9.4;500 500 200 10.2;550 550 210 11.1;600 600 220 12');
  add('HEA', '100 96 100 5;120 114 120 5;140 133 140 5.5;160 152 160 6;180 171 180 6;200 190 200 6.5;220 210 220 7;240 230 240 7.5;260 250 260 7.5;280 270 280 8;300 290 300 8.5;320 310 300 9;340 330 300 9.5;360 350 300 10;400 390 300 11;450 440 300 11.5;500 490 300 12;550 540 300 12.5;600 590 300 13;650 640 300 13.5;700 690 300 14.5;800 790 300 15;900 890 300 16;1000 990 300 16.5');
  add('HEB', '100 100 100 6;120 120 120 6.5;140 140 140 7;160 160 160 8;180 180 180 8.5;200 200 200 9;220 220 220 9.5;240 240 240 10;260 260 260 10;280 280 280 10.5;300 300 300 11;320 320 300 11.5;340 340 300 12;360 360 300 12.5;400 400 300 13.5;450 450 300 14;500 500 300 14.5;550 550 300 15;600 600 300 15.5;650 650 300 16;700 700 300 17;800 800 300 17.5;900 900 300 18.5;1000 1000 300 19');
  add('HEM', '100 120 106 12;120 140 126 12.5;140 160 146 13;160 180 166 14;180 200 186 14.5;200 220 206 15;220 240 226 15.5;240 270 248 18;260 290 268 18;280 310 288 18.5;300 340 310 21;320 359 309 21;340 377 309 21;360 395 308 21;400 432 307 21;450 478 307 21;500 524 306 21;550 572 306 21;600 620 305 21;650 668 305 21;700 716 304 21;800 814 303 21;900 910 302 21;1000 1008 302 21');
  add('UPN', '80 80 45 6;100 100 50 6;120 120 55 7;140 140 60 7;160 160 65 7.5;180 180 70 8;200 200 75 8.5;220 220 80 9;240 240 85 9.5;260 260 90 10;280 280 95 10;300 300 100 10;320 320 100 14;350 350 100 14;380 380 102 13.5;400 400 110 14');
  const ipe = d => 2 * d.h + 4 * d.b - 2 * d.tw;           // I, H e U: anima + ali, senza raccordi
  const N = '(\\d+(?:[.,]\\d+)?)', n = s => parseFloat(String(s).replace(',', '.'));

  /** Perimetro esterno della sezione in mm, dai parametri geometrici o dal nome. */
  function perimeter(texts, dims, cls) {
    if (dims) {
      const { h, b, tw, t, x, y, d } = dims;
      if ((cls === 'I' || cls === 'U' || cls === 'Z') && h && b && tw) return { p: ipe({ h, b, tw }), how: 'sezione' };
      if (cls === 'IASYM' && h && b) return { p: 2 * h + 4 * b, how: 'sezione' };
      if ((cls === 'L' || cls === 'T') && h && b) return { p: 2 * (h + b), how: 'sezione' };
      if (cls === 'C' && h && b) return { p: 2 * h + 4 * b, how: 'sezione' };
      if ((cls === 'RECT' || cls === 'RHS') && x && y) return { p: 2 * (x + y), how: 'sezione' };
      if ((cls === 'ROUND' || cls === 'CHS') && d) return { p: Math.PI * d, how: 'sezione' };
    }
    for (const raw of texts) {
      const s = String(raw || '').toUpperCase().replace(/\s+/g, ' ');
      if (!s || /RASTREMAT|TAPER/.test(s)) continue;
      let m = new RegExp('(?:^|[^A-Z])HE\\s?(\\d{2,4})\\s?([ABM])(?![A-Z])').exec(s);
      if (m && T['HE' + m[2] + m[1]]) return { p: ipe(T['HE' + m[2] + m[1]]), how: 'catalogo' };
      m = /(?:^|[^A-Z])(IPE|HEA|HEB|HEM|UPN)\s?-?\s?(\d{2,4})(?!\d)/.exec(s);
      if (m && T[m[1] + m[2]]) return { p: ipe(T[m[1] + m[2]]), how: 'catalogo' };
      m = new RegExp('(SALDATO|PRS|WELD|CASSONE|BOX)[^0-9]*' + N + 'X' + N + '-' + N + 'X' + N).exec(s);
      if (m) {
        const a = n(m[2]), ta = n(m[3]), c = n(m[4]);
        if (/CAVO|CASSONE|BOX/.test(s)) return { p: 2 * (a + c), how: 'dimensioni nel nome' };
        return { p: 2 * a + 4 * c - 2 * ta, how: 'dimensioni nel nome' };
      }
      m = new RegExp('(RHS|SHS|RETTANGOLARECAVO|QUADRATOCAVO|QUADROCAVO|TUBO RETT\\.?|TUBOLARE|(?:^|[^A-Z])TQ|(?:^|[^A-Z])TR)\\D{0,3}' + N + 'X' + N + 'X' + N).exec(s);
      if (m) return { p: 2 * (n(m[2]) + n(m[3])), how: 'dimensioni nel nome' };
      m = new RegExp('(CHS|CAVOCIRCOLARE|TUBO TONDO|TUBO|Ø|(?:^|[^A-Z])D)\\s?-?\\s?Ø?\\s?' + N + '\\s?X\\s?' + N).exec(s);
      if (m) return { p: Math.PI * n(m[2]), how: 'dimensioni nel nome' };
      m = new RegExp('(CIRCOLAREPIENO|TONDO PIENO|TONDO|ROD|Ø|^D)\\s?-?\\s?Ø?\\s?' + N + '(?!\\s?X)').exec(s);
      if (m) return { p: Math.PI * n(m[2]), how: 'dimensioni nel nome' };
      m = new RegExp('(?:(?:^|[^A-Z])L|ANGOLARE)\\s?-?\\s?' + N + 'X' + N + '(?:X' + N + '|-' + N + 'X' + N + ')?').exec(s);
      if (m && !/IPE|HE|UPN|PL/.test(s.slice(0, 3))) {
        const a = n(m[1]), b2 = m[3] ? n(m[2]) : m[4] ? n(m[4]) : a;
        return { p: 2 * (a + b2), how: 'dimensioni nel nome' };
      }
      m = new RegExp('(?:^|[^A-Z])(?:RETTANGOLARE|FL|FLT|PIATTO|PLATT|FLAT)\\s?-?\\s?' + N + 'X' + N + '(?!X)').exec(s);
      if (m) return { p: 2 * (n(m[1]) + n(m[2])), how: 'dimensioni nel nome' };
    }
    return null;
  }

  /**
   * Superficie di un elemento in m².
   * r: { surfDecl, kind, thicknessMm, lengthM, areaM2, volDecl, volGeo, w, profile, objectType, name, profDims, profCls }
   */
  function of(r, density = 7850) {
    if (r.surfDecl > 0) return { m2: r.surfDecl, src: 'modello' };
    if (r.surfGeo > 0) return { m2: r.surfGeo, src: 'geometria' };
    if (r.kind === 'plate') {
      const t = r.thicknessMm, V = r.volDecl || r.volGeo || (r.w ? r.w / density : null);
      if (t && V) return { m2: 2 * V / (t / 1000), src: 'piatto 2·V/t' };
      return { m2: null, src: '' };
    }
    const L = r.lengthM;
    if (!L) return { m2: null, src: '' };
    const p = perimeter([r.profile, r.objectType, r.name], r.profDims, r.profCls);
    if (!p) return { m2: null, src: '' };
    return { m2: p.p / 1000 * L + 2 * (r.areaM2 || 0), src: 'perimetro × lunghezza (' + p.how + ')' };
  }

  /** Aggiunge s (m²) e ssrc a ogni riga; ritorna il riepilogo delle fonti. */
  function apply(rows, density) {
    const src = {}; let miss = 0;
    for (const r of rows) {
      const o = of(r, density); r.s = o.m2; r.ssrc = o.src;
      if (o.m2 == null) miss++; else src[o.src.split(' (')[0]] = (src[o.src.split(' (')[0]] || 0) + 1;
    }
    return { src, miss };
  }
  const sumS = list => list.reduce((a, r) => a + (r.s || 0), 0);
  return { perimeter, of, apply, sumS };
})();
if (typeof module !== 'undefined') module.exports = Surface;
