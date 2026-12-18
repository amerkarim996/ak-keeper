(function () {
  var W = 0, H = 0, SP = null, heat = .35, sparks = [];
  function init(S) { W = S.W; H = S.H; SP = AK.glow('rgba(255,170,90,1)', 40); sparks = []; }
  function resize(w, h) { W = w; H = h; }
  function frame(c, S) {
    var t = S.t, ptr = S.ptr, dt = S.dt / 1000;
    var cx = W * .5, cy = H * .66;
    var near = ptr.inside ? AK.clamp(1 - Math.hypot(ptr.x - cx, ptr.y - cy) / (Math.min(W, H) * .42), 0, 1) : 0;
    heat += (near * 1.1 - .07) * dt * (ptr.down ? 2.2 : 1);
    heat = AK.clamp(heat, .35, 1);
    if (Math.random() < heat * .9) sparks.push({ x: cx + (Math.random() - .5) * 40 * heat, y: cy - 6, vx: (Math.random() - .5) * 18, vy: -30 - Math.random() * 90 * heat, l: 1, r: .6 + Math.random() * 1.6 });
    c.globalCompositeOperation = 'lighter';
    var hh = 150 + 210 * heat;
    var g = c.createRadialGradient(cx, cy - hh * .18, 1, cx, cy - hh * .1, hh * .8);
    g.addColorStop(0, 'rgba(255,246,220,' + (.55 * heat + .18) + ')');
    g.addColorStop(.18, 'rgba(255,208,140,' + (.34 * heat + .08) + ')');
    g.addColorStop(.45, 'rgba(255,150,70,' + (.16 * heat) + ')');
    g.addColorStop(.75, 'rgba(220,90,40,' + (.06 * heat) + ')');
    g.addColorStop(1, 'rgba(160,60,20,0)');
    c.fillStyle = g;
    c.beginPath(); c.ellipse(cx, cy - hh * .22, hh * .46, hh * .62, 0, 0, 6.2832); c.fill();
    c.globalAlpha = .25 + heat * .5;
    c.drawImage(SP, cx - 150, cy - 170, 300, 300);
    for (var i = sparks.length - 1; i >= 0; i--) {
      var s = sparks[i];
      s.vy -= 12 * dt; s.x += s.vx * dt + Math.sin(t * 2 + s.r * 9) * 12 * dt; s.y += s.vy * dt; s.l -= .5 * dt;
      if (s.l <= 0 || s.y < cy - 320) { sparks.splice(i, 1); continue; }
      c.globalAlpha = s.l * .8; c.fillStyle = 'rgba(255,196,120,1)';
      c.beginPath(); c.arc(s.x, s.y, s.r * .7, 0, 6.2832); c.fill();
    }
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  }
  AK.start({ init: init, frame: frame, resize: resize });
  AK.sound('assets/amb.mp3');
})();
