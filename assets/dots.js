/* ak47.tech mark: "ak47" as a 5x7 dot-matrix. Dots near the cursor fire and fade like activations. */
(function () {
  var c = document.getElementById('dots'); if (!c) return;
  var G = {
    a: ["00000","00000","01110","00001","01111","10001","01111"],
    k: ["10000","10000","10010","10100","11000","10100","10010"],
    "4": ["00010","00110","01010","10010","11111","00010","00010"],
    "7": ["11111","00001","00010","00100","01000","01000","01000"]
  };
  var cs = getComputedStyle(document.documentElement);
  var INK = cs.getPropertyValue('--ink').trim() || '#111', OFF = cs.getPropertyValue('--rule').trim() || '#e5e5e2';
  var x = c.getContext('2d'), dpr = Math.min(devicePixelRatio || 1, 2), S = 9, W = 210, H = 66;
  c.width = W * dpr; c.height = H * dpr; x.scale(dpr, dpr);
  var pts = [];
  "ak47".split('').forEach(function (ch, i) {
    G[ch].forEach(function (row, r) { row.split('').forEach(function (v, col) {
      pts.push({ x: 4 + (i * 6 + col) * S * .9, y: 4 + r * S, on: v === '1', a: 0 });
    }); });
  });
  var m = { x: -99, y: -99 }, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  c.addEventListener('pointermove', function (e) { var b = c.getBoundingClientRect(); m.x = e.clientX - b.left; m.y = e.clientY - b.top; });
  c.addEventListener('pointerleave', function () { m.x = m.y = -99; });
  function draw() {
    x.clearRect(0, 0, W, H);
    pts.forEach(function (p) {
      if (Math.hypot(p.x - m.x, p.y - m.y) < 22) p.a = 1; else p.a *= .93;
      if (!reduce && Math.random() < .0015) p.a = Math.max(p.a, .6);
      x.beginPath(); x.arc(p.x, p.y, p.on ? 2.6 : 1.1, 0, 6.283);
      x.fillStyle = p.a > .05 ? 'rgba(47,91,255,' + (p.on ? .4 + .6 * p.a : .2 + .5 * p.a) + ')' : (p.on ? INK : OFF);
      x.fill();
    });
    requestAnimationFrame(draw);
  }
  draw();
})();
