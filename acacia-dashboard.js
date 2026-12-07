/* acacia-dashboard.js - Dashboard for Acacia School, same format as the Acacia Inventory / CRM / Mail / Meet / Hospital dashboard
 * (greeting, 7D / 30D / 90D / 12M / Custom range, Export + Add student buttons, lime Fees collected card, Students present, Profit and
 * Admissions cards, Fee collection chart, dark Attendance today panel, Notice board, Upcoming events, Fees awaiting payment, School overview, Quick actions).
 * Load BEFORE app.js. Read only: it never changes school records. */
(function (w) {
  'use strict';
  if (w.__acxSchoolDash) return; w.__acxSchoolDash = true;
  var CSS = ":root{--dz-lime:#c8f135;--dz-lime2:#b4e61d;--dz-ink:#111312;--dz-mut:#6d716a;--dz-card:#fff;--dz-bd:#e6e6e1;--dz-bg:#f3f3f0;--dz-chip:#f1f1ed}\nhtml[data-theme=dark]{--dz-ink:#f1f3ec;--dz-mut:#9ba293;--dz-card:#1b2520;--dz-bd:#2c3a33;--dz-bg:#121b17;--dz-chip:#26332c}\nmain:has(.dz){background:var(--dz-bg)}\n.dz{font-family:Inter,system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif;color:var(--dz-ink);max-width:1500px;margin:0 auto}.dz *{box-sizing:border-box}.dz h1,.dz h2,.dz h3,.dz p,.dz b,.dz small,.dz span,.dz button,.dz input,.dz div{font-family:inherit}.dz button{cursor:pointer}.dz-head h1 em{font-family:\"Instrument Serif\",Georgia,serif}\n.dz-head{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;flex-wrap:wrap;margin:4px 0 22px}\n.dz-eye{display:flex;align-items:center;gap:8px;font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--dz-mut);margin-bottom:10px}.dz-eye i{width:7px;height:7px;border-radius:50%;background:#2fb344;box-shadow:0 0 0 3px rgba(47,179,68,.2)}\n.dz-head h1{margin:0;font-size:clamp(30px,4.2vw,46px);font-weight:600;letter-spacing:-.035em;line-height:1.05}.dz-head h1 em{font-family:\"Instrument Serif\",Georgia,serif;font-style:italic;font-weight:400;letter-spacing:-.01em;font-size:1.08em}\n.dz-head p{margin:10px 0 0;font-size:14px;color:var(--dz-mut)}\n.dz-hr{display:flex;align-items:center;gap:10px;flex-wrap:wrap}\n.dz-range{display:flex;align-items:center;gap:2px}.dz-range button{border:0;background:transparent;color:var(--dz-mut);font-size:12.5px;font-weight:600;padding:8px 13px;border-radius:999px;transition:background .15s,color .15s}.dz-range button:hover{color:var(--dz-ink)}.dz-range button.on{background:var(--dz-ink);color:var(--dz-card)}\n.dz-btn{display:inline-flex;align-items:center;gap:8px;border:1px solid var(--dz-bd);background:var(--dz-card);color:var(--dz-ink);font-size:13px;font-weight:600;padding:10px 16px;border-radius:999px;transition:filter .15s,transform .15s}.dz-btn:hover{filter:brightness(.97)}.dz-btn.lime{background:var(--dz-lime);border-color:var(--dz-lime);color:#111312}.dz-btn.lime:hover{background:var(--dz-lime2);filter:none}\n.dz-cust{display:flex;gap:8px;align-items:center;margin:-10px 0 18px;font-size:13px;color:var(--dz-mut)}.dz-cust input{padding:7px 10px;border:1px solid var(--dz-bd);border-radius:10px;background:var(--dz-card);color:var(--dz-ink)}\n.dz-kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}\n.dz-kpi,.dz-card{background:var(--dz-card);border:1px solid var(--dz-bd);border-radius:24px;min-width:0}\n.dz-kpi{position:relative;overflow:hidden;padding:18px 20px 16px;min-height:170px;display:flex;flex-direction:column}\n.dz-kpi.lime{background:linear-gradient(150deg,#d9fa56,#bdea22);border-color:transparent;color:#111312}\n.dz-kh{display:flex;align-items:center;gap:10px}.dz-ic{width:34px;height:34px;border-radius:50%;background:var(--dz-chip);display:inline-flex;align-items:center;justify-content:center;font-size:14px;flex:none}.dz-kpi.lime .dz-ic{background:#111312;color:var(--dz-lime)}\n.dz-kl{font-size:13px;font-weight:500;color:var(--dz-mut);flex:1}.dz-kpi.lime .dz-kl{color:rgba(17,19,18,.7)}\n.dz-go{width:30px;height:30px;border-radius:50%;border:0;background:var(--dz-chip);color:var(--dz-ink);display:inline-flex;align-items:center;justify-content:center;font-size:12px;flex:none;transition:transform .15s}.dz-go i{transform:rotate(45deg)}.dz-go:hover{transform:scale(1.08)}.dz-kpi.lime .dz-go{background:rgba(17,19,18,.1);color:#111312}\n.dz-kv{font-size:clamp(26px,2.6vw,34px);font-weight:700;letter-spacing:-.035em;margin:18px 0 10px;line-height:1.05;position:relative;z-index:1}.dz-cu{font-size:.46em;font-weight:600;letter-spacing:0;margin-right:5px;opacity:.65;vertical-align:.5em}\n.dz-kf{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:auto;position:relative;z-index:1}.dz-kf small{font-size:12px;color:var(--dz-mut)}.dz-kpi.lime .dz-kf small{color:rgba(17,19,18,.65)}.dz-kf small .dz-cu{font-size:1em;vertical-align:0;margin-right:3px}\n.dz-spark{position:absolute;right:18px;top:62px;width:34%;height:34px;opacity:.9}\n.dz-chip{display:inline-flex;align-items:center;gap:4px;font-size:11.5px;font-weight:700;padding:3px 9px;border-radius:999px;white-space:nowrap}.dz-chip.up{background:#e3f6c5;color:#2c6b0f}.dz-chip.down{background:#fde5e2;color:#b4301f}.dz-chip.flat{background:var(--dz-chip);color:var(--dz-mut)}.dz-kpi.lime .dz-chip{background:rgba(17,19,18,.12);color:#111312}\nhtml[data-theme=dark] .dz-chip.up{background:#26401a;color:#b6ea85}html[data-theme=dark] .dz-chip.down{background:#4a2420;color:#f1a79c}\n.dz-g{display:grid;gap:16px;margin-top:16px}.dz-g.a{grid-template-columns:2fr 1fr}.dz-g.b{grid-template-columns:repeat(3,1fr)}.dz-g.c{grid-template-columns:1.2fr 1fr}\n.dz-card{padding:20px 22px}.dz-ch{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;margin-bottom:14px}.dz-ch h3{margin:0;font-size:16px;font-weight:600;letter-spacing:-.01em}.dz-ch p{margin:5px 0 0;font-size:12.5px;color:var(--dz-mut);display:flex;align-items:center;gap:8px;flex-wrap:wrap}\n.dz-big{font-size:22px;font-weight:700;letter-spacing:-.03em;color:var(--dz-ink)}.dz-big .dz-cu{font-size:.55em}\n.dz-key{display:inline-flex;align-items:center;gap:6px;font-size:12px;margin-left:6px}.dz-key i{width:14px;height:3px;border-radius:2px;background:var(--dz-ink);display:inline-block;margin-left:8px}.dz-key i:first-child{margin-left:0}.dz-key i.prev{background:repeating-linear-gradient(90deg,#b9bcb3 0 4px,transparent 4px 8px)}\n.dz-chart{width:100%;height:auto;display:block}.dz-gl{stroke:var(--dz-bd)}.dz-ax{font-size:10.5px;fill:var(--dz-mut);font-family:Inter,system-ui,sans-serif}.dz-cur{stroke:var(--dz-ink)}.dz-prev{stroke:#b9bcb3}.dz-dot{stroke:var(--dz-ink)}\n.dz-card.dark{background:#111413;border-color:#111413;color:#f4f5ef}.dz-card.dark .dz-ch p{color:#9da398}.dz-card.dark .dz-go{background:rgba(255,255,255,.12);color:#fff}\nhtml[data-theme=dark] .dz-card.dark{background:#0b100e;border-color:#2c3a33}\n.dz-stg{display:flex;flex-direction:column;gap:14px}.dz-st{display:flex;justify-content:space-between;align-items:baseline;font-size:13px;margin-bottom:6px;color:#c9cdc2}.dz-st b{color:#fff;font-size:14px;font-weight:600}.dz-st small{font-weight:400;font-size:11.5px;color:#9da398;margin-left:8px}\n.dz-bar{height:8px;border-radius:99px;background:rgba(255,255,255,.1);overflow:hidden}.dz-bar i{display:block;height:100%;border-radius:99px;background:var(--dz-lime)}.dz-bar.sm{height:6px;margin-top:7px;background:var(--dz-chip)}.dz-bar.sm i{background:var(--dz-ink)}\n.dz-conv{display:flex;align-items:baseline;gap:10px;margin-top:20px;padding-top:16px;border-top:1px solid rgba(255,255,255,.12);font-size:13px;color:#c9cdc2}.dz-conv b{font-size:24px;font-weight:700;color:var(--dz-lime);letter-spacing:-.03em}.dz-conv small{margin-left:auto;font-size:12px;color:#9da398}\n.dz-row{display:flex;align-items:center;gap:12px;padding:11px 0;border-top:1px solid var(--dz-bd);min-width:0}.dz-ch+.dz-row{border-top:0;padding-top:0}.dz-row[role=button]{cursor:pointer;border-radius:10px}.dz-row[role=button]:hover{background:var(--dz-chip)}\n.dz-ri{width:36px;height:36px;border-radius:50%;background:var(--dz-chip);display:inline-flex;align-items:center;justify-content:center;font-size:14px;flex:none}\n.dz-rm{flex:1;min-width:0}.dz-rm b{display:block;font-size:13.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.dz-rm small{display:block;font-size:12px;color:var(--dz-mut);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.dz-rr{display:flex;flex-direction:column;align-items:flex-end;gap:4px;flex:none}.dz-rr b{font-size:13px;font-weight:700}\n.dz-date{width:44px;height:44px;border-radius:12px;background:var(--dz-chip);text-align:center;flex:none;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.1}.dz-date small{font-size:10px;font-weight:600;color:var(--dz-mut);text-transform:uppercase;letter-spacing:.05em}.dz-date b{font-size:17px;font-weight:700}\n.dz-av{width:38px;height:38px;border-radius:50%;background:var(--dz-lime);color:#111312;font-size:13px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;flex:none}\n.dz-tag,.dz-card .dx-pill{font-size:11.5px;padding:3px 10px;border-radius:999px;font-weight:600;white-space:nowrap}.dz-tag{background:#e3f6c5;color:#2c6b0f}.dz-tag.kCall,.dz-tag.kEmail,.dz-tag.soon{background:#e3f0fd;color:#1565c0}.dz-tag.kTask{background:#fff1d6;color:#9a5b00}.dz-tag.over{background:#fde5e2;color:#b4301f}.dz-tag.today{background:#fff1d6;color:#9a5b00}\n.dz-card .dx-pill.p{background:#fff1d6;color:#9a5b00}.dz-card .dx-pill.n{background:#efe4f8;color:#7b3fa0}.dz-card .dx-pill.q{background:#e3f0fd;color:#1565c0}.dz-card .dx-pill.w{background:#e3f6c5;color:#2c6b0f}.dz-card .dx-pill.l{background:#fde5e2;color:#b4301f}\nhtml[data-theme=dark] .dz-tag,html[data-theme=dark] .dz-card .dx-pill{filter:brightness(.92)}\n.dz-empty{color:var(--dz-mut);font-size:13px;padding:10px 0}\n.dz-ai{display:flex;align-items:center;gap:16px}.dz-ai>div{flex:1;min-width:0}.dz-ai h3{margin:0 0 6px;font-size:18px;font-weight:600;letter-spacing:-.02em}.dz-ai p{margin:0;font-size:13px;line-height:1.5;color:var(--dz-mut)}.dz-bot{width:56px;height:56px;border-radius:18px;background:var(--dz-ink);color:var(--dz-lime);font-size:22px;display:flex;align-items:center;justify-content:center;flex:none}\n.dz :focus-visible{outline:2px solid var(--dz-ink);outline-offset:2px}html[data-theme=dark] .dz :focus-visible{outline-color:var(--dz-lime)}\n@media(max-width:1180px){.dz-kpis{grid-template-columns:repeat(2,1fr)}.dz-g.b{grid-template-columns:1fr 1fr}.dz-g.b>:last-child{grid-column:1/-1}}\n@media(max-width:1000px){.dz-g.a,.dz-g.c{grid-template-columns:1fr}}\n@media(max-width:720px){.dz-kpis,.dz-g.b{grid-template-columns:1fr}.dz-hr{width:100%}.dz-range{width:100%;overflow-x:auto}.dz-card{padding:16px}.dz-ai{flex-wrap:wrap}.dz-btn.lime[onclick^=dxAI]{width:100%;justify-content:center}.dz-spark{width:34%}}\nmain:has(.dz){background:var(--dz-bg)}\n.dz{letter-spacing:normal;line-height:1.5;font-size:13px}\n.dz .dz-head h1,.dz .dz-ch h3{color:var(--dz-ink);font-family:Inter,system-ui,sans-serif}.dz .dz-card.dark .dz-ch h3{color:#f4f5ef}.dz-kv .dz-cu{vertical-align:baseline;font-size:.5em}.dz-rr .dz-tag{font-size:10.5px;padding:2px 8px}\n";

  var P = { key: '30', from: '', to: '' }, PK = { '7': 7, '30': 30, '90': 90, '365': 365 };
  var num = function (v) { var n = parseFloat(v); return isNaN(n) ? 0 : n; };
  var iso = function (d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  var kfmt = function (n) { n = num(n); var a = Math.abs(n); if (a >= 1e6) return (n / 1e6).toFixed(1).replace(/\.0$/, '') + 'M'; if (a >= 1e3) return (n / 1e3).toFixed(1).replace(/\.0$/, '') + 'K'; return String(Math.round(n)); };
  var X = function (s) { return E(s == null ? '' : s); };
  var inR = function (d, a, b) { d = String(d || '').slice(0, 10); return !!d && d >= a && d <= b; };
  var pct = function (a, b) { if (!b) return a ? 100 : null; return Math.round((a - b) / b * 100); };
  var q = function (s) { return encodeURIComponent(String(s || '')).replace(/'/g, '%27'); };

  function range() {
    var t = new Date(); t.setHours(0, 0, 0, 0); var s, e = new Date(t), n, ps, pe;
    if (P.key === 'custom' && P.from && P.to && P.from <= P.to) { s = new Date(P.from + 'T00:00:00'); e = new Date(P.to + 'T00:00:00'); n = Math.round((e - s) / 864e5) + 1; }
    else { if (!PK[P.key] && P.key !== 'custom') P.key = '30'; n = PK[P.key] || 30; s = new Date(t); s.setDate(t.getDate() - n + 1); }
    pe = new Date(s); pe.setDate(s.getDate() - 1); ps = new Date(pe); ps.setDate(pe.getDate() - n + 1);
    return { s: iso(s), e: iso(e), ps: iso(ps), pe: iso(pe), n: n, sd: s, psd: ps };
  }
  function series(items, from, n, B) {
    var a = new Array(B).fill(0), span = n / B;
    items.forEach(function (it) { var d = String(it.d || '').slice(0, 10); if (!d) return; var k = Math.round((new Date(d + 'T00:00:00') - from) / 864e5); if (k < 0 || k >= n) return; a[Math.min(B - 1, Math.floor(k / span))] += (it.w == null ? 1 : it.w); });
    return a;
  }
  function smooth(p) { var d = 'M' + p[0][0].toFixed(1) + ',' + p[0][1].toFixed(1); for (var i = 1; i < p.length; i++) { var cx = (p[i - 1][0] + p[i][0]) / 2; d += ' C' + cx.toFixed(1) + ',' + p[i - 1][1].toFixed(1) + ' ' + cx.toFixed(1) + ',' + p[i][1].toFixed(1) + ' ' + p[i][0].toFixed(1) + ',' + p[i][1].toFixed(1); } return d; }
  function spark(ev, R, color) {
    var B = Math.max(2, Math.min(10, R.n)), a = series(ev, R.sd, R.n, B), mx = Math.max.apply(null, a.concat([1]));
    var p = a.map(function (v, i) { return [i * 100 / (B - 1), 28 - v / mx * 24]; });
    return '<svg class="dz-spark" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true"><path d="' + smooth(p) + '" fill="none" stroke="' + color + '" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linecap="round"/></svg>';
  }
  function chip(a, b) {
    var p = pct(a, b);
    if (p === null) return '<span class="dz-chip flat"><i class="fa-solid fa-minus"></i> 0%</span>';
    return '<span class="dz-chip ' + (p < 0 ? 'down' : 'up') + '"><i class="fa-solid fa-caret-' + (p < 0 ? 'down' : 'up') + '"></i> ' + (p > 0 ? '+' : '') + p + '%</span>';
  }
  function actChart(ev, R) {
    var B = Math.max(2, Math.min(12, R.n)), span = R.n / B;
    var cu = series(ev, R.sd, R.n, B), pv = series(ev, R.psd, R.n, B);
    var raw = Math.max.apply(null, cu.concat(pv, [1])), step = Math.pow(10, Math.floor(Math.log10(raw / 4 || 1))), mx = Math.max(4, Math.ceil(raw / 4 / step) * step * 4);
    var W = 640, H = 250, L = 46, Bm = 28, T = 14, RR = 14, pw = W - L - RR, ph = H - Bm - T, g = '', lab = '', hit = '';
    for (var t = 0; t <= 4; t++) { var y = T + ph - ph * t / 4; g += '<line x1="' + L + '" x2="' + (W - RR) + '" y1="' + y + '" y2="' + y + '" class="dz-gl"/><text x="' + (L - 8) + '" y="' + (y + 4) + '" text-anchor="end" class="dz-ax">' + kfmt(mx * t / 4) + '</text>'; }
    var X = function (i) { return L + i * pw / (B - 1); }, Y = function (v) { return T + ph - ph * v / mx; };
    var pc = cu.map(function (v, i) { return [X(i), Y(v)]; }), pp = pv.map(function (v, i) { return [X(i), Y(v)]; }), every = Math.ceil(B / 6);
    for (var i = 0; i < B; i++) {
      var d0 = new Date(R.sd); d0.setDate(d0.getDate() + Math.floor(i * span));
      var l = R.n <= 62 ? d0.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : d0.toLocaleDateString('en-GB', { month: 'short' });
      if (i % every === 0) lab += '<text x="' + X(i) + '" y="' + (H - 8) + '" text-anchor="middle" class="dz-ax">' + l + '</text>';
      hit += '<circle cx="' + pc[i][0].toFixed(1) + '" cy="' + pc[i][1].toFixed(1) + '" r="11" fill="transparent"><title>' + l + ': ' + 'KES ' + kfmt(cu[i]) + '</title></circle>';
    }
    var last = pc[B - 1], base = T + ph, curve = smooth(pc);
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" class="dz-chart" role="img" aria-label="Fees collected, this period against the previous one"><defs><linearGradient id="dzg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8f135" stop-opacity=".7"/><stop offset="1" stop-color="#c8f135" stop-opacity="0"/></linearGradient></defs>' + g + lab +
      '<path d="' + smooth(pp) + '" fill="none" class="dz-prev" stroke-width="2" stroke-dasharray="5 5" stroke-linecap="round"/>' +
      '<path d="' + curve + ' L' + last[0].toFixed(1) + ',' + base + ' L' + pc[0][0].toFixed(1) + ',' + base + ' Z" fill="url(#dzg)"/>' +
      '<path d="' + curve + '" fill="none" class="dz-cur" stroke-width="2.6" stroke-linecap="round"/>' +
      '<circle cx="' + last[0].toFixed(1) + '" cy="' + last[1].toFixed(1) + '" r="6" fill="#c8f135" class="dz-dot" stroke-width="2.5"/>' + hit + '</svg>';
  }
  function rb(go) { return 'onclick="' + go + '" role="button" tabindex="0" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();this.click()}"'; }
  function card(title, sub, link, body, cls) {
    return '<section class="dz-card ' + (cls || '') + '"><header class="dz-ch"><div><h3>' + title + '</h3>' + (sub ? '<p>' + sub + '</p>' : '') + '</div>' + (link ? '<button class="dz-go" aria-label="' + link[1] + '" title="' + link[1] + '" onclick="dzGo(\'' + link[0] + '\')"><i class="fa-solid fa-arrow-up"></i></button>' : '') + '</header>' + body + '</section>';
  }

  function css() {
    if (document.getElementById('dzStyle')) return;
    var l = document.createElement('link'); l.id = 'dzFonts'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Instrument+Serif:ital@1&display=swap'; document.head.appendChild(l);
    var s = document.createElement('style'); s.id = 'dzStyle'; s.textContent = CSS; document.head.appendChild(s);
  }
  var ini = function (s) { var p = String(s || '?').trim().split(/\s+/).filter(Boolean); return ((p[0] || '?')[0] + (p[1] ? p[1][0] : (p[0] || '')[1] || '')).toUpperCase(); };
  var money = function (n) { return '<span class="dz-cu">KES</span>' + kfmt(n); };
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  w.schoolDashHTML = function () {
    css();
    var R = range(), TD = iso(new Date());
    var sch = ((S.schools || []).find(function (s) { return s.id == S.cur; }) || {}).name || 'your school';
    var pay = D('Fees & Finance', 'Payments'), ex = D('Fees & Finance', 'Expenses'), inv = D('Fees & Finance', 'Invoices');
    var att = D('Attendance', 'StudentAttendance'), adm = D('Front Office', 'Admissions');
    var students = D('Student Information', 'Students'), teachers = D('Human Resources', 'Teachers');
    var inRg = function (rows, k, a, b) { return rows.filter(function (r) { return inR(r[k], a, b); }); };
    var tot = function (rows) { return rows.reduce(function (s, r) { return s + num(r[1]); }, 0); };
    var col = tot(inRg(pay, 2, R.s, R.e)), colP = tot(inRg(pay, 2, R.ps, R.pe));
    var exp = tot(inRg(ex, 2, R.s, R.e)), expP = tot(inRg(ex, 2, R.ps, R.pe));
    var profit = col - exp, profitP = colP - expP;
    var unpaid = inv.filter(function (r) { return r[4] == 'Unpaid'; });
    var owed = unpaid.reduce(function (s, r) { return s + num(r[2]); }, 0);
    var tAtt = att.filter(function (r) { return r[2] == TD; }), pres = tAtt.filter(function (r) { return r[3] == 'Present'; }).length;
    var abs = tAtt.filter(function (r) { return r[3] == 'Absent'; }).length, late = tAtt.filter(function (r) { return r[3] == 'Late'; }).length;
    var rate = tAtt.length ? Math.round(pres / tAtt.length * 100) : 0;
    var leadsIn = inRg(adm, 2, R.s, R.e), leadsPrev = inRg(adm, 2, R.ps, R.pe);
    var conv = leadsIn.filter(function (r) { return r[3] == 'Converted'; }).length;
    var vs = 'vs previous ' + (P.key === '365' ? '12 months' : R.n + ' days');
    var label = P.key === '7' ? 'over the last 7 days' : P.key === '90' ? 'over the last 90 days' : P.key === '365' ? 'over the last 12 months' : P.key === 'custom' && P.from && P.to ? 'from ' + P.from + ' to ' + P.to : 'over the last 30 days';
    var first = String((AcaciaLogin.session() || {}).name || '').trim().split(/\s+/)[0] || 'there';
    var hr = new Date().getHours(), greet = hr < 12 ? 'Good morning' : hr < 17 ? 'Good afternoon' : 'Good evening';
    var dstr = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
    var payEv = pay.map(function (r) { return { d: r[2], w: num(r[1]) }; });

    var kpi = function (o) {
      return '<div class="dz-kpi' + (o.lime ? ' lime' : '') + '"><div class="dz-kh"><span class="dz-ic"><i class="fa-solid fa-' + o.icon + '"></i></span><span class="dz-kl">' + o.label + '</span><button class="dz-go" aria-label="Open ' + o.label + '" onclick="dzGo(\'' + o.go + '\')"><i class="fa-solid fa-arrow-up"></i></button></div><div class="dz-kv">' + o.value + '</div><div class="dz-kf">' + o.chip + '<small>' + o.sub + '</small></div>' + (o.spark || '') + '</div>';
    };
    var kpis = '<div class="dz-kpis">' +
      kpi({ lime: 1, icon: 'sack-dollar', label: 'Fees collected', go: 'Fees & Finance|Payments', value: money(col), chip: chip(col, colP), sub: 'KES ' + kfmt(owed) + ' awaiting payment', spark: spark(payEv, R, '#2e9e47') }) +
      kpi({ icon: 'user-check', label: 'Students present today', go: 'Attendance|StudentAttendance', value: String(pres), chip: tAtt.length ? '<span class="dz-chip ' + (rate < 80 ? 'down' : 'up') + '">' + rate + '% present</span>' : '<span class="dz-chip flat">Not marked</span>', sub: abs + ' absent \u00b7 ' + late + ' late' }) +
      kpi({ icon: 'scale-balanced', label: 'Profit', go: 'Fees & Finance|Expenses', value: money(profit), chip: chip(profit, profitP), sub: 'KES ' + kfmt(exp) + ' expenses' }) +
      kpi({ icon: 'user-plus', label: 'Admissions leads', go: 'Front Office|Admissions', value: String(leadsIn.length), chip: chip(leadsIn.length, leadsPrev.length), sub: conv + ' converted' }) + '</div>';

    var act = card('Fee collection', '<b class="dz-big"><span class="dz-cu">KES</span>' + kfmt(col) + '</b> collected ' + chip(col, colP) + ' <span class="dz-key"><i class="cur"></i>This period <i class="prev"></i>Previous</span>', ['Fees & Finance|Payments', 'Open payments'], actChart(payEv, R), 'rev');

    var by = {}; tAtt.forEach(function (r) { var k = r[1] || 'Class'; by[k] = by[k] || { n: k, p: 0, t: 0 }; by[k].t++; if (r[3] == 'Present') by[k].p++; });
    var cl = Object.keys(by).map(function (k) { return by[k]; }).sort(function (a, b) { return b.t - a.t; }).slice(0, 5);
    var wp = card('Attendance today', tAtt.length + ' student' + (tAtt.length === 1 ? '' : 's') + ' marked', ['Attendance|StudentAttendance', 'Open attendance'],
      '<div class="dz-stg">' + (cl.length ? cl.map(function (x) { return '<div class="dz-sr"><div class="dz-st"><span>' + X(x.n) + '</span><b>' + x.p + '/' + x.t + '<small>' + Math.round(x.p / x.t * 100) + '%</small></b></div><div class="dz-bar"><i style="width:' + (x.p ? Math.max(4, Math.round(x.p / x.t * 100)) : 0) + '%"></i></div></div>'; }).join('') : '<div class="dz-empty" style="color:#9da398">Attendance has not been marked today.</div>') + '</div>' +
      '<div class="dz-conv"><span>Present rate</span><b>' + rate + '%</b><small>' + pres + ' of ' + tAtt.length + ' present</small></div>', 'dark');

    var nt = D('Dashboard', 'Notices').slice().sort(function (a, b) { return String(b[1]).localeCompare(String(a[1])); });
    var na = card('Notice board', 'Latest notices', ['Dashboard|Notices', 'Add notice'], nt.length ? nt.slice(0, 5).map(function (r) {
      return '<div class="dz-row" ' + rb('dzGo(\'Dashboard|Notices\')') + '><span class="dz-ri"><i class="fa-solid fa-bullhorn"></i></span><div class="dz-rm"><b>' + X(r[0]) + '</b><small>' + X(r[2]) + '</small></div><span class="dz-tag kEmail">' + X(String(r[1]).slice(5)) + '</span></div>';
    }).join('') : '<div class="dz-empty">No notices yet. Add one with Add notice.</div>');

    var ev = D('Dashboard', 'Events').filter(function (r) { return String(r[1]) >= TD; }).sort(function (a, b) { return String(a[1]).localeCompare(String(b[1])); });
    var ea = card('Upcoming events', 'Next on the calendar', ['Dashboard|Events', 'Add event'], ev.length ? ev.slice(0, 5).map(function (r) {
      var d = new Date(String(r[1]) + 'T00:00:00'), ok = !isNaN(d);
      return '<div class="dz-row" ' + rb('dzGo(\'Dashboard|Events\')') + '><span class="dz-date"><small>' + (ok ? MON[d.getMonth()] : '') + '</small><b>' + (ok ? d.getDate() : '') + '</b></span><div class="dz-rm"><b>' + X(r[0]) + '</b><small>' + X(r[2]) + '</small></div><span class="dz-tag ' + (r[1] == TD ? 'today' : 'soon') + '">' + (r[1] == TD ? 'Today' : 'Soon') + '</span></div>';
    }).join('') : '<div class="dz-empty">No upcoming events.</div>');

    var ua = card('Fees awaiting payment', unpaid.length + ' unpaid invoice' + (unpaid.length === 1 ? '' : 's'), ['Fees & Finance|Invoices', 'Open invoices'], unpaid.length ? unpaid.slice().sort(function (a, b) { return String(a[3]).localeCompare(String(b[3])); }).slice(0, 5).map(function (r) {
      var od = String(r[3]) < TD;
      return '<div class="dz-row" ' + rb('dzGo(\'Fees & Finance|Invoices\')') + '><span class="dz-av">' + X(ini(r[0])) + '</span><div class="dz-rm"><b>' + X(r[0]) + '</b><small>' + X(r[1]) + ' \u00b7 due ' + X(r[3]) + '</small></div><div class="dz-rr"><b>KES ' + kfmt(num(r[2])) + '</b><span class="dz-tag ' + (od ? 'over' : 'today') + '">' + (od ? 'Overdue' : 'Due') + '</span></div></div>';
    }).join('') : '<div class="dz-empty">No unpaid invoices.</div>');

    var onLeave = D('Human Resources', 'Leave').filter(function (r) { return String(r[1]) <= TD && String(r[2]) >= TD; }).length;
    var ops = [['Student Information|Students', 'user-graduate', 'Students', students.length], ['Human Resources|Teachers', 'chalkboard-user', 'Teachers', teachers.length], ['Human Resources|Leave', 'umbrella-beach', 'Faculty on leave today', onLeave], ['Library|Books', 'book', 'Library titles', D('Library', 'Books').length]];
    var oa = card('School overview', 'Everything else in ' + X(sch), null, ops.map(function (o) {
      return '<div class="dz-row" ' + rb('dzGo(\'' + o[0] + '\')') + '><span class="dz-ri"><i class="fa-solid fa-' + o[1] + '"></i></span><div class="dz-rm"><b>' + o[2] + '</b></div><div class="dz-rr"><b>' + o[3] + '</b></div></div>';
    }).join(''));
    var allow = PORTALS[portal];
    var acts = [['Student Information|Students', 'user-plus', 'Add a student'], ['Attendance|StudentAttendance', 'clipboard-user', 'Mark attendance'], ['Fees & Finance|Payments', 'receipt', 'Record a payment'], ['Dashboard|Notices', 'bullhorn', 'Post a notice']].filter(function (o) { return !allow || allow.includes(o[0].split('|')[0]); });
    var qa = card('Quick actions', 'Jump straight to the job', null, acts.map(function (o) {
      return '<div class="dz-row" ' + rb('dzGo(\'' + o[0] + '\')') + '><span class="dz-ri"><i class="fa-solid fa-' + o[1] + '"></i></span><div class="dz-rm"><b>' + o[2] + '</b></div><span class="dz-go"><i class="fa-solid fa-arrow-up"></i></span></div>';
    }).join(''));

    var pills = [['7', '7D'], ['30', '30D'], ['90', '90D'], ['365', '12M'], ['custom', 'Custom']].map(function (s) { return '<button class="' + (P.key === s[0] ? 'on' : '') + '" aria-pressed="' + (P.key === s[0]) + '" onclick="dzP(\'' + s[0] + '\')">' + s[1] + '</button>'; }).join('');
    var cust = P.key === 'custom' ? '<div class="dz-cust"><input type="date" id="dzFrom" aria-label="From date" value="' + P.from + '" onchange="dzC()"><span>to</span><input type="date" id="dzTo" aria-label="To date" value="' + P.to + '" onchange="dzC()"></div>' : '';
    return '<div class="dz"><div class="dz-head"><div class="dz-hl"><div class="dz-eye"><i></i>' + X(dstr) + ' \u00b7 ' + students.length + ' students \u00b7 ' + X(portal) + '</div><h1>' + greet + ', <em>' + X(first) + '</em></h1><p>Here\'s how things are going at ' + X(sch) + ' ' + label + '.</p></div>' +
      '<div class="dz-hr"><div class="dz-range" role="group" aria-label="Period">' + pills + '</div><button class="dz-btn" onclick="dzExport()"><i class="fa-solid fa-download"></i> Export</button><button class="dz-btn lime" onclick="dzGo(\'Student Information|Students\')"><i class="fa-solid fa-user-plus"></i> Add student</button></div></div>' + cust + kpis +
      '<div class="dz-g a">' + act + wp + '</div><div class="dz-g b">' + na + ea + ua + '</div><div class="dz-g c">' + oa + qa + '</div></div>';
  };

  /* navigation: 'Module' or 'Module|Tab' */
  w.dzGo = function (a) { var p = String(a).split('|'); mod = p[0]; sub = p[1] || null; q = ''; nav_close(); render(); };
  w.dzP = function (k) { P.key = k; if (k !== 'custom') { P.from = P.to = ''; } render(); };
  w.dzC = function () { P.from = (document.getElementById('dzFrom') || {}).value || ''; P.to = (document.getElementById('dzTo') || {}).value || ''; if (P.from && P.to) render(); };
  w.dzExport = function () {
    var R = range(), rows = [['Date', 'Student', 'Amount (KES)', 'Method']];
    D('Fees & Finance', 'Payments').filter(function (r) { return inR(r[2], R.s, R.e); }).forEach(function (r) { rows.push([r[2], r[0], r[1], r[3]]); });
    var csv = rows.map(function (r) { return r.map(function (c) { return '"' + String(c == null ? '' : c).replace(/"/g, '""') + '"'; }).join(','); }).join('\r\n');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv' }));
    a.download = 'acacia-school-payments-' + R.s + '_to_' + R.e + '.csv'; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  };
})(window);
