/* Helper gambar figural. Semua gambar dibuat dari SVG agar bisa jalan offline. */
(function () {
  'use strict';

  var STROKE = '#1e293b';
  var FILL = '#ffffff';

  function svg(inner) {
    return '<svg class="fig" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' + inner + '</svg>';
  }

  function ngonPoints(n, r, cx, cy, startDeg) {
    r = r || 38;
    cx = cx == null ? 60 : cx;
    cy = cy == null ? 60 : cy;
    startDeg = startDeg == null ? -90 : startDeg;
    var pts = [];
    for (var i = 0; i < n; i++) {
      var a = (startDeg + (i * 360) / n) * Math.PI / 180;
      pts.push((cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1));
    }
    return pts.join(' ');
  }

  function poly(n, fill, r, sw, startDeg) {
    fill = fill || FILL;
    r = r || 38;
    sw = sw || 6;
    return svg('<polygon points="' + ngonPoints(n, r, 60, 60, startDeg) + '" fill="' + fill + '" stroke="' + STROKE + '" stroke-width="' + sw + '" stroke-linejoin="round"/>');
  }

  function circle(fill, r, cx, cy, sw) {
    fill = fill || FILL;
    r = r || 38;
    cx = cx == null ? 60 : cx;
    cy = cy == null ? 60 : cy;
    sw = sw || 6;
    return svg('<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '" stroke="' + STROKE + '" stroke-width="' + sw + '"/>');
  }

  function square(fill) {
    fill = fill || FILL;
    return svg('<rect x="22" y="22" width="76" height="76" fill="' + fill + '" stroke="' + STROKE + '" stroke-width="6"/>');
  }

  function rect(fill) {
    fill = fill || FILL;
    return svg('<rect x="14" y="34" width="92" height="52" fill="' + fill + '" stroke="' + STROKE + '" stroke-width="6"/>');
  }

  function rhombus(fill) {
    fill = fill || FILL;
    return svg('<polygon points="60,12 108,60 60,108 12,60" fill="' + fill + '" stroke="' + STROKE + '" stroke-width="6" stroke-linejoin="round"/>');
  }

  /* Panah mengarah ke atas pada deg=0; berputar searah jarum jam. */
  function arrow(deg) {
    deg = deg || 0;
    return svg('<g transform="rotate(' + deg + ' 60 60)"><polygon points="60,8 92,48 74,48 74,112 46,112 46,48 28,48" fill="' + STROKE + '"/></g>');
  }

  function dots(n) {
    if (!n) return svg('');
    if (n === 1) return svg('<circle cx="60" cy="60" r="13" fill="' + STROKE + '"/>');
    var top = Math.ceil(n / 2);
    var bottom = n - top;
    var inner = '';
    var i, x;
    for (i = 0; i < top; i++) {
      x = 60 - (top - 1) * 15 + i * 30;
      inner += '<circle cx="' + x + '" cy="' + (bottom ? 42 : 60) + '" r="11" fill="' + STROKE + '"/>';
    }
    for (i = 0; i < bottom; i++) {
      x = 60 - (bottom - 1) * 15 + i * 30;
      inner += '<circle cx="' + x + '" cy="80" r="11" fill="' + STROKE + '"/>';
    }
    return svg(inner);
  }

  /* pos: 0 = kiri atas, 1 = kanan atas, 2 = kanan bawah, 3 = kiri bawah (searah jarum jam). */
  function gridDot(pos) {
    var cells = [[26, 26], [62, 26], [62, 62], [26, 62]];
    var inner = '';
    cells.forEach(function (cell, i) {
      inner += '<rect x="' + cell[0] + '" y="' + cell[1] + '" width="32" height="32" rx="5" fill="none" stroke="#94a3b8" stroke-width="3"/>';
      if (i === pos) inner += '<circle cx="' + (cell[0] + 16) + '" cy="' + (cell[1] + 16) + '" r="8" fill="' + STROKE + '"/>';
    });
    return svg(inner);
  }

  /* side: top | right | bottom | left */
  function half(side) {
    var fills = { top: [22, 22, 76, 38], right: [60, 22, 38, 76], bottom: [22, 60, 76, 38], left: [22, 22, 38, 76] };
    var box = fills[side] || fills.top;
    return svg(
      '<rect x="22" y="22" width="76" height="76" fill="' + FILL + '" stroke="' + STROKE + '" stroke-width="6"/>' +
      '<rect x="' + box[0] + '" y="' + box[1] + '" width="' + box[2] + '" height="' + box[3] + '" fill="' + STROKE + '"/>' +
      '<rect x="22" y="22" width="76" height="76" fill="none" stroke="' + STROKE + '" stroke-width="6"/>'
    );
  }

  /* dir: "/" atau "\\" */
  function diag(dir) {
    var line = dir === '\\'
      ? '<line x1="26" y1="26" x2="94" y2="94" stroke="' + STROKE + '" stroke-width="6" stroke-linecap="round"/>'
      : '<line x1="26" y1="94" x2="94" y2="26" stroke="' + STROKE + '" stroke-width="6" stroke-linecap="round"/>';
    return svg(
      '<rect x="24" y="24" width="72" height="72" fill="' + FILL + '" stroke="' + STROKE + '" stroke-width="6"/>' +
      line
    );
  }

  /* Bendera dengan tiang vertikal di kiri dan bendera mengarah ke kanan (bentuk tidak simetris). */
  function flag() {
    return svg(
      '<rect x="25" y="8" width="7" height="104" fill="' + STROKE + '"/>' +
      '<rect x="32" y="18" width="64" height="34" fill="' + STROKE + '"/>'
    );
  }

  /* Terapkan transformasi SVG pada gambar yang sudah jadi, misalnya rotasi atau pencerminan. */
  function transformSvg(markup, transformAttr) {
    var inner = String(markup).replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
    return svg('<g transform="' + transformAttr + '">' + inner + '</g>');
  }

  function star(n) {
    n = n || 5;
    var outer = 44;
    var inner = 18;
    var pts = [];
    for (var i = 0; i < n * 2; i++) {
      var r = i % 2 === 0 ? outer : inner;
      var a = (-90 + (i * 180) / n) * Math.PI / 180;
      pts.push((60 + r * Math.cos(a)).toFixed(1) + ',' + (60 + r * Math.sin(a)).toFixed(1));
    }
    return svg('<polygon points="' + pts.join(' ') + '" fill="' + FILL + '" stroke="' + STROKE + '" stroke-width="5" stroke-linejoin="round"/>');
  }

  function triInCircle(rot) {
    rot = rot || 0;
    return svg(
      '<circle cx="60" cy="60" r="46" fill="' + FILL + '" stroke="' + STROKE + '" stroke-width="5"/>' +
      '<g transform="rotate(' + rot + ' 60 60)"><polygon points="' + ngonPoints(3, 26) + '" fill="' + FILL + '" stroke="' + STROKE + '" stroke-width="5" stroke-linejoin="round"/></g>'
    );
  }

  function circleInTriangle() {
    return svg(
      '<polygon points="' + ngonPoints(3, 46) + '" fill="' + FILL + '" stroke="' + STROKE + '" stroke-width="5" stroke-linejoin="round"/>' +
      '<circle cx="60" cy="60" r="15" fill="none" stroke="' + STROKE + '" stroke-width="5"/>'
    );
  }

  /* deg: -90 = atas, 0 = kanan, 90 = bawah, 180 = kiri */
  function circleDot(deg, dotFill) {
    deg = deg == null ? -90 : deg;
    dotFill = dotFill || STROKE;
    var a = deg * Math.PI / 180;
    var x = 60 + 24 * Math.cos(a);
    var y = 60 + 24 * Math.sin(a);
    return svg(
      '<circle cx="60" cy="60" r="44" fill="' + FILL + '" stroke="' + STROKE + '" stroke-width="5"/>' +
      '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="9" fill="' + dotFill + '" stroke="' + STROKE + '" stroke-width="3"/>'
    );
  }

  /* shape: "circle" | "square"; inside: true = titik di dalam, false = titik di luar */
  function shapeDot(shape, inside) {
    var base = shape === 'circle'
      ? '<circle cx="60" cy="60" r="40" fill="' + FILL + '" stroke="' + STROKE + '" stroke-width="5"/>'
      : '<rect x="22" y="22" width="76" height="76" fill="' + FILL + '" stroke="' + STROKE + '" stroke-width="5"/>';
    var dot = inside
      ? '<circle cx="60" cy="60" r="9" fill="' + STROKE + '"/>'
      : '<circle cx="104" cy="104" r="8" fill="' + STROKE + '"/>';
    return svg(base + dot);
  }

  /* Baris deret: gambar -> gambar -> ? */
  function row(items) {
    return '<div class="fig-row">' +
      items.map(function (item) { return '<span class="fig-cell">' + item + '</span>'; }).join('<span class="fig-arrow">→</span>') +
      '<span class="fig-arrow">→</span><span class="fig-unknown">?</span></div>';
  }

  /* Analogi: A : B :: C : ? */
  function analogy(a, b, c) {
    return '<div class="fig-analogy">' +
      '<span class="fig-cell">' + a + '</span><span class="fig-op">:</span>' +
      '<span class="fig-cell">' + b + '</span><span class="fig-op fig-op-wide">::</span>' +
      '<span class="fig-cell">' + c + '</span><span class="fig-op">:</span>' +
      '<span class="fig-unknown">?</span></div>';
  }

  window.FIG = {
    STROKE: STROKE,
    FILL: FILL,
    poly: poly,
    circle: circle,
    square: square,
    rect: rect,
    rhombus: rhombus,
    arrow: arrow,
    dots: dots,
    gridDot: gridDot,
    half: half,
    diag: diag,
    flag: flag,
    transform: transformSvg,
    star: star,
    triInCircle: triInCircle,
    circleInTriangle: circleInTriangle,
    circleDot: circleDot,
    shapeDot: shapeDot,
    row: row,
    analogy: analogy
  };
})();
