// איך זה עובד? טלפון חוגה שהחוט שלו עובר דרך השלבים עד הארנק: במחשב לרוחב, במובייל למטה. הכול בגלילה בלבד.
export default function initHowPhone(s1){
  if (!s1) return function(){};
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var clamp = function(v,a,b){return Math.max(a,Math.min(b,v));};
  var NS = 'http://www.w3.org/2000/svg';
  function el(tag, cls, parent){ var e = document.createElementNS(NS, tag); if (cls) e.setAttribute('class', cls); if (parent) parent.appendChild(e); return e; }
  function arcs(pts){ var L = [0]; for (var i = 1; i < pts.length; i++) L.push(L[i-1] + Math.hypot(pts[i][0]-pts[i-1][0], pts[i][1]-pts[i-1][1])); return L; }
  function pointAt(pts, L, s){ var lo = 0, hi = L.length - 1; if (s <= 0) return pts[0].slice(); if (s >= L[hi]) return pts[hi].slice();
    while (hi - lo > 1){ var m = (lo + hi) >> 1; if (L[m] <= s) lo = m; else hi = m; }
    var f = (s - L[lo]) / ((L[hi] - L[lo]) || 1); return [pts[lo][0] + (pts[hi][0]-pts[lo][0])*f, pts[lo][1] + (pts[hi][1]-pts[lo][1])*f]; }
  function sm(t){ t = clamp(t,0,1); return t*t*(3-2*t); }
  function Cord(svg, cls){ this.g = el('g', cls, svg); this.b = el('path', 'cb', this.g); this.gp = el('path', 'cg', this.g); this.f = el('path', 'cf', this.g); this.h = el('path', 'ch', this.g); }
  Cord.prototype.draw = function(pts, o){
    var L = arcs(pts), tot = L[L.length-1];
    var n = o.n || Math.max(1, tot / o.pitch), pitch = tot / n, amp = o.amp, TA = o.taut || 0, TL = o.tautLen || 240, tilt = o.tilt == null ? .55 : o.tilt;
    var end = tot * clamp(o.upto == null ? 1 : o.upto, 0, 1);
    this.tot = tot; this.L = L; this.pts = pts;
    if (end < 1){ this.b.setAttribute('d',''); this.gp.setAttribute('d',''); this.f.setAttribute('d',''); this.h.setAttribute('d',''); this.tip = pts[0]; return; }
    var M = Math.ceil(end / pitch * 18) + 2, B = [], F = [], prev = null, pf = null, ramp = pitch * 1.3, last, thAcc = 0, sPrev = 0;
    for (var i = 0; i <= M; i++){
      var s = end * i / M, p = pointAt(pts, L, s), a0 = pointAt(pts, L, s - 4), a1 = pointAt(pts, L, s + 4);
      var tx = a1[0]-a0[0], ty = a1[1]-a0[1], tl = Math.hypot(tx,ty) || 1; tx /= tl; ty /= tl;
      var tk = TA * sm(1 - (end - s) / TL); thAcc += 6.2832 * (s - sPrev) / (pitch * (1 + 2.2 * tk)); sPrev = s; var nx = -ty, ny = tx, th = thAcc + (o.phase || 0), a = amp * (1 - .6 * tk) * sm(s/ramp) * sm((end - s)/ramp);
      var c = Math.cos(th), sn = Math.sin(th);
      var x = p[0] + nx*a*c + tx*tilt*a*sn, y = p[1] + ny*a*c + ty*tilt*a*sn, front = sn > 0;
      var pt = x.toFixed(1) + ' ' + y.toFixed(1);
      if (front !== pf){ var arr = front ? F : B; arr.push('M' + (prev || pt)); if (prev) arr.push('L' + pt); pf = front; }
      else (front ? F : B).push('L' + pt);
      prev = pt; last = [x,y];
    }
    var fd = F.join(''); this.b.setAttribute('d', B.join('')); this.gp.setAttribute('d', fd); this.f.setAttribute('d', fd); this.h.setAttribute('d', fd);
    this.tip = pointAt(pts, L, end); var tb = pointAt(pts, L, end - 6); this.ang = Math.atan2(this.tip[1]-tb[1], this.tip[0]-tb[0]) * 57.2958;
  };
  function catmull(P, seg){ var out = [];
    for (var i = 0; i < P.length - 1; i++){ var p0 = P[Math.max(0,i-1)], p1 = P[i], p2 = P[i+1], p3 = P[Math.min(P.length-1,i+2)];
      for (var j = 0; j < seg; j++){ var t = j/seg, t2 = t*t, t3 = t2*t;
        out.push([0.5*((2*p1[0]) + (-p0[0]+p2[0])*t + (2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*t2 + (-p0[0]+3*p1[0]-3*p2[0]+p3[0])*t3),
                  0.5*((2*p1[1]) + (-p0[1]+p2[1])*t + (2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*t2 + (-p0[1]+3*p1[1]-3*p2[1]+p3[1])*t3)]); } }
    out.push(P[P.length-1].slice()); return out; }
  function quad(a, c, b, seg){ var out = []; for (var i = 0; i <= seg; i++){ var t = i/seg, u = 1-t; out.push([u*u*a[0] + 2*u*t*c[0] + t*t*b[0], u*u*a[1] + 2*u*t*c[1] + t*t*b[1]]); } return out; }
  function cubic(a, c1, c2, b, seg){ var out = []; for (var i = 0; i <= seg; i++){ var t = i/seg, u = 1-t;
    out.push([u*u*u*a[0] + 3*u*u*t*c1[0] + 3*u*t*t*c2[0] + t*t*t*b[0], u*u*u*a[1] + 3*u*u*t*c1[1] + 3*u*t*t*c2[1] + t*t*t*b[1]]); } return out; }
  function rel(e, box){ var a = e.getBoundingClientRect(), b = box.getBoundingClientRect(); return {x:a.left-b.left, y:a.top-b.top, w:a.width, h:a.height}; }


  var opt1 = (function(){
    var run = s1.querySelector('.run'), svg = run.querySelector('.cords'), ph = run.querySelector('.phone1'), hsG = ph.querySelector('.hs'), hsh = ph.querySelector('.hsh'), wheel = ph.querySelector('.wheel'),
        wells = [1,2,3,4].map(function(k){ return ph.querySelector('.w' + k); }), lis = [].slice.call(run.querySelectorAll('.st li')),
        endB = run.querySelector('.end'), wal = run.querySelector('.wal');
    var cord = new Cord(svg), clips = [], plug = el('g', 'plug', svg);
    var pb = el('rect', 'pb', plug); pb.setAttribute('x', -15); pb.setAttribute('y', -7); pb.setAttribute('width', 22); pb.setAttribute('height', 14); pb.setAttribute('rx', 4);
    var pt = el('rect', 'pt', plug); pt.setAttribute('x', 6); pt.setAttribute('y', -4); pt.setAttribute('width', 9); pt.setAttribute('height', 8); pt.setAttribute('rx', 2);
    plug.style.display = 'none'; lis.forEach(function(){ var g = el('g', 'clip', svg), c = el('circle', '', g); c.setAttribute('r', 7.5); var d = el('circle', 'in', g); d.setAttribute('r', 3); clips.push(g); });
    var BX = 0, BV = 0, HOLE = [60, 30, 0, -30], STOPA = 84, spine = [], L = [], ys = [], liY = [], P = {}, cur = null, tgt = 0, raf = 0;
    function measure(){
      var W = run.clientWidth, h = rel(ph, run), w = rel(wal, run);
      var start = [h.x + h.w*(396/460), h.y + h.h*(350/440)], mob = innerWidth <= 760, rx = mob ? W - 12 : start[0] + h.w*.075, pts = mob ? [start, [start[0] + 14, start[1] + 16]] : [start, [start[0] + h.w*.06, start[1] + 22]];
      liY = lis.map(function(li){ return rel(li, run).y + 46; });
      var ly = start[1] + 90; pts.push([rx, ly]);
      liY.forEach(function(y){ if (y > ly + 60){ pts.push([rx, y]); ly = y; } });
      if (w.y - 70 > ly + 40) pts.push([rx, w.y - 70]); pts.push([w.x + w.w*.5, w.y + w.h*.22]);
      spine = catmull(pts, 36); L = arcs(spine); ys = spine.map(function(p){ return p[1]; });
      clips.forEach(function(g, i){ g.setAttribute('transform', 'translate(' + rx.toFixed(1) + ' ' + liY[i].toFixed(1) + ')'); });
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + run.clientHeight); P.walY = w.y; P.top = start[1];
    }
    var HZQ = '(min-width:1024px) and (min-height:620px)', hz = false, sLi = [], H = {};
    function measureHz(){
      run.style.transform = '';
      var h = rel(ph, run), w = rel(wal, run), rr = run.getBoundingClientRect();
      var sx = h.x + h.w*(396/460), sy = h.y + h.h*(350/440), lineY = h.y + h.h*(402/440) + 34;
      var pts = [[sx, sy], [sx + h.w*.08, sy + 30], [sx - h.w*.06, lineY], [h.x + h.w*.2, lineY]];
      var liR = lis.map(function(li){ var r = rel(li, run); return r.x + r.w; });
      liR.forEach(function(x, i){ pts.push([x - 4, lineY]); var nx = i < liR.length - 1 ? liR[i+1] : w.x + w.w + 40; pts.push([(x + nx)/2, lineY]); });
      pts.push([w.x + w.w + 34, lineY]); pts.push([w.x + w.w*.92, w.y + w.h*.66]);
      spine = catmull(pts, 24); L = arcs(spine); ys = spine.map(function(p){ return p[1]; });
      var turn = 0; while (turn < spine.length - 1 && spine[turn][1] < lineY - 2) turn++;
      sLi = liR.map(function(x){ var i = turn; while (i < spine.length - 1 && spine[i][0] > x - 24) i++; return L[i]; });
      svg.setAttribute('viewBox', '0 0 ' + run.clientWidth + ' ' + run.clientHeight);
      H.left0 = rr.left; H.trMax = Math.max(0, parseFloat(getComputedStyle(s1.querySelector('.wrap')).paddingLeft) - rr.left);
      H.tot = L[L.length-1]; s1.style.height = Math.round(innerHeight * 1.25 + H.tot) + 'px';
    }
    function renderHz(u){
      var tot = H.tot || 1, s = clamp(u, 0, tot), up = s / tot; if (u > tot + 20) up = 1;
      cord.draw(spine, {pitch:16, amp:10, tilt:.62, upto:up});
      var tip = up > 0 ? cord.tip : spine[0], hold = innerWidth * .42, endTr = hold - (H.left0 + spine[spine.length-1][0]), extra = Math.max(0, H.trMax - endTr) * sm((s - sLi[lis.length-1]) / ((tot - sLi[lis.length-1]) || 1)), tr = clamp(hold - (H.left0 + tip[0]) + extra, 0, H.trMax);
      run.style.transform = 'translate3d(' + tr.toFixed(1) + 'px,0,0)';
      var lift = eio(clamp((u + 160) / 220, 0, 1));
      hsG.setAttribute('transform', 'translate(' + (-6*lift).toFixed(2) + ' ' + (-26*lift).toFixed(2) + ') rotate(' + (-7*lift).toFixed(2) + ' 230 70)');
      hsh.setAttribute('opacity', (.35 * (1 - lift*.65)).toFixed(3)); hsh.setAttribute('rx', (105 + 14*lift).toFixed(1));
      var rot = 0, last = -1;
      lis.forEach(function(li, i){
        var d = (s - (sLi[i] - 250)) / 220;
        if (d > 0 && d < 1){ var full = STOPA - HOLE[i]; rot = Math.max(rot, d < .55 ? full * eo(d/.55) : full * (1 - eio((d - .55)/.45))); }
        var on = up > 0 && s >= sLi[i]; li.classList.toggle('on', on); wells[i].classList.toggle('lit', on); if (on) last = i; });
      wheel.setAttribute('transform', 'rotate(' + rot.toFixed(2) + ' 230 252)');
      lis.forEach(function(li, i){ li.classList.toggle('cur', i === last && up < 1); });
      run.classList.toggle('live', up > .002);
      endB.classList.toggle('paid', up >= 1);
    }
    function sAtY(y){ var i = 0; while (i < ys.length - 1 && ys[i] < y) i++; return L[i]; }
    var eo = function(t){ return 1 - Math.pow(1 - t, 3); }, eio = function(t){ return t < .5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3)/2; };
    function render(tipY){
      var tot = L[L.length-1] || 1, s = tipY <= ys[0] ? 0 : sAtY(tipY), up = s / tot; if (tipY > P.walY + 30) up = 1;
      var mob = innerWidth <= 760; cord.draw(spine, {pitch: mob ? 12 : 16, amp: mob ? 6.5 : 10, tilt: .62, upto:up});
      plug.style.display = 'none'; if (false){ plug.setAttribute('transform', 'translate(' + cord.tip[0].toFixed(1) + ' ' + cord.tip[1].toFixed(1) + ') rotate(' + cord.ang.toFixed(1) + ')'); } else plug.style.display = 'none';
      var lift = eio(clamp((tipY - P.top + 260) / 220, 0, 1));
      hsG.setAttribute('transform', 'translate(' + (-6*lift).toFixed(2) + ' ' + (-26*lift).toFixed(2) + ') rotate(' + (-7*lift).toFixed(2) + ' 230 70)');
      hsh.setAttribute('opacity', (.35 * (1 - lift*.65)).toFixed(3)); hsh.setAttribute('rx', (105 + 14*lift).toFixed(1));
      var rot = 0, last = -1;
      lis.forEach(function(li, i){
        var d = (tipY - (liY[i] - 250)) / 220;
        if (d > 0 && d < 1){ var full = STOPA - HOLE[i]; rot = Math.max(rot, d < .55 ? full * eo(d/.55) : full * (1 - eio((d - .55)/.45))); }
        var on = tipY >= liY[i] - 30; li.classList.toggle('on', on); wells[i].classList.toggle('lit', on); clips[i].classList.toggle('lit', on); if (on) last = i; });
      wheel.setAttribute('transform', 'rotate(' + rot.toFixed(2) + ' 230 252)');
      lis.forEach(function(li, i){ li.classList.toggle('cur', i === last && up < 1); });
      run.classList.toggle('live', up > .002);
      endB.classList.toggle('paid', up >= 1);
    }
    function draw(v){ if (hz) renderHz(v); else render(v); }
    function loop(){ raf = 0; var k = reduce ? 1 : .18; cur += (tgt - cur) * k; if (tgt - cur > 140) cur = tgt - 140; else if (cur - tgt > 140) cur = tgt + 140; if (Math.abs(tgt - cur) < .5) cur = tgt;
      draw(cur); if (cur !== tgt) raf = requestAnimationFrame(loop); }
    function setup(){
      hz = matchMedia(HZQ).matches; s1.classList.toggle('is-hz', hz);
      if (hz) measureHz(); else { s1.style.height = ''; run.style.transform = ''; measure(); }
    }
    var VH = innerHeight, VW = innerWidth, lastH = 0;
    function update(){ if (innerWidth !== VW){ VW = innerWidth; VH = innerHeight; } if (hz){ tgt = -s1.getBoundingClientRect().top + VH * .08; } else { var r = run.getBoundingClientRect(); tgt = VH * .62 - r.top; } if (cur === null){ cur = tgt; draw(cur); return; } if (!raf) raf = requestAnimationFrame(loop); }
    var ro = window.ResizeObserver ? new ResizeObserver(function(){ var hh = run.offsetHeight; if (hh && hh !== lastH && lastH){ setup(); draw(cur == null ? tgt : cur); } lastH = hh; }) : null; if (ro) ro.observe(run);
    return {stop:function(){ if (ro) ro.disconnect(); if (raf) cancelAnimationFrame(raf); s1.style.height = ''; s1.classList.remove('is-hz'); }, init:function(){ VW = innerWidth; VH = innerHeight; setup(); lastH = run.offsetHeight; cur = null; update(); }, update:update, hz:function(){ return hz; }};
  })();


  var frame = 0;
  function onScroll(){ if (!frame) frame = requestAnimationFrame(function(){ frame = 0; opt1.update(); }); }
  var lastW = innerWidth, lastH = innerHeight, rt = 0;
  function onResize(){ clearTimeout(rt); rt = setTimeout(function(){ if (innerWidth !== lastW || (opt1.hz() && innerHeight !== lastH)){ lastW = innerWidth; lastH = innerHeight; opt1.init(); } }, 250); }
  opt1.init();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ opt1.init(); });
  addEventListener('scroll', onScroll, {passive:true});
  addEventListener('resize', onResize);
  return function(){ removeEventListener('scroll', onScroll); removeEventListener('resize', onResize); clearTimeout(rt); if (frame) cancelAnimationFrame(frame); opt1.stop(); };
}
