/* =====================================================================
   phong.js — giao diện "Căn phòng 6 chiếu" (data-skin="phong")
   Chỉ lo mặt ngoài: thanh trên, thanh dưới, căn phòng ở trang chủ, giá sách,
   sơ đồ phòng, tựa trang. Dữ liệu bài học, tiến độ, tài khoản vẫn do
   common.js / features.js / auth.js / #main của từng trang giữ nguyên.
   Cần nạp: phong-room.js (hình vẽ) trước file này, phong.css trong <head>.
   ===================================================================== */
(function () {
  'use strict';
  var root = document.documentElement;
  if (root.dataset.skin !== 'phong' || !window.PHROOM) return;
  var R = window.PHROOM, IC = R.ic, pg = root.dataset.pg || '';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var LV = ['N5', 'N4', 'N3', 'N2', 'N1'];
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function store(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function guest() { return !(store('hn_sess_v1') || store('hn_admin_sess_v1')); }
  /* Tên hiển thị: ưu tiên mục "Muốn web gọi mình là gì?" (goi), rồi tới tên tài khoản */
  function myName() {
    if (guest()) return '';
    var g = ''; try { g = String((JSON.parse(store('hn_dk_ho_so') || 'null') || {}).goi || '').trim(); } catch (e) {}
    return (g || String(store('hn_dk_ten') || '').trim()).slice(0, 30);
  }

  /* ---------- Căn phòng ---------- */
  function room(lv, label) {
    return '<svg class="ph-room" data-lv="' + lv + '" viewBox="0 0 ' + R.w + ' ' + R.h + '"' +
      (label ? ' role="img" aria-label="' + label + '"' : ' aria-hidden="true"') + '>' + R.svg + '</svg>';
  }
  /* Góc phòng làm hình đầu trang: [x, y, độ rộng khung nhìn] */
  var SPOT = { shelf: [431, 300, 300], cal: [275, 262, 240], table: [425, 545, 300], door: [165, 415, 250], win: [640, 355, 300], futon: [500, 740, 300], game: [670, 640, 260], radio: [272, 425, 230], tv: [760, 530, 280] };
  function scene(k) {
    var p = SPOT[k], z = p[2];
    return '<svg class="ph-room" data-lv="4" aria-hidden="true" preserveAspectRatio="xMidYMid slice" viewBox="' +
      [p[0] - z / 2, p[1] - z * .4, z, z * .8].join(' ') + '">' + R.svg + '</svg>';
  }

  /* ---------- Tựa trang: món đồ trong phòng ứng với từng mục ---------- */
  var PAGES = {
    'luyen-nghe': ['Dò đài JLPT', '107 đề nghe các năm, có phiếu trả lời chấm điểm như thi thật.', '', 'lt'],
    'thi-thu': ['Lịch thi trên tường', 'Đề ngắn mỗi ngày, đề chính thức thứ Bảy. Bấm giờ như thi thật, chấm từng phần kèm giải thích.', 'cal', 'lt'],
    'kiem-tra-trinh-do': ['Đo trình độ trước khi dọn vào', '25 câu trong 5 phút, biết ngay nên học từ cấp nào.', '', 'lt'],
    'on-tap': ['Ôn thẻ rồi ngủ', 'Nằm xuống nệm, lật vài thẻ. Nhớ càng lâu, thẻ càng ít quay lại.', 'futon', 'lt'],
    'kaiwa': ['Điện thoại trên bàn', '', 'table', 'lt'],
    'thanh-ngu': ['Giấy treo tanzaku', '283 câu người Nhật hay dùng, mỗi câu một dải giấy, có giọng đọc.', '', 'lt'],
    'doi-song': ['Mở cửa ra ngoài', 'Hôm nay đi đâu? Mở cánh cửa đó, học trước vài phút rồi hãy đi.', 'door', 'sn'],
    'nganh-nghe': ['Mặc đồ đi làm', 'Chọn bộ đồng phục của mình: 19 ngành, có từ vựng, mẫu câu và hội thoại tại chỗ làm.', '', 'sn'],
    'cam-nang': ['Thư trong hòm thư', '25 thủ tục ở Nhật giải thích bằng tiếng Việt, kèm biểu mẫu tải về và cách điền.', '', 'sn'],
    'tin-tuc': ['Bật tivi xem tin Nhật', '', '', 'tt'],
    'hoi-ai': ['Bạn cùng phòng biết tuốt', 'Hỏi bằng tiếng Việt, trả lời cả lúc 3 giờ sáng.', '', 'ai'],
    'cong-dong': ['Nhà đối diện còn sáng đèn', 'Mỗi ô cửa sáng là một người vừa viết cho cả khu.', 'win', 'cd'],
    'xep-hang': ['Ai ở tầng cao nhất?', 'Học càng đều, phòng càng lên cao.', '', 'cd'],
    'cap-nhat': ['Hàng mới giao tới cửa', 'Mỗi thùng là một thứ trang vừa có thêm.', '', ''],
    'danh-sach': ['Ngăn kéo của mình', 'Từ chưa thuộc, ngữ pháp chưa thuộc, bài kaiwa thích và thư mục riêng.', '', '']
  };
  var NAV = [['kh', 'Khóa học', 'index.html#khoahoc'], ['lt', 'Luyện tập', 'thi-thu.html'], ['sn', 'Sống ở Nhật', 'doi-song.html'], ['tt', 'Tin tức', 'tin-tuc.html'], ['ai', 'Hỏi AI', 'hoi-ai.html'], ['cd', 'Cộng đồng', 'cong-dong.html']];
  function navKey() {
    if (pg === 'lesson' || pg === 'hoc-thu') return 'kh';
    if (pg === 'index') return root.dataset.view === 'shelf' ? 'kh' : '';
    if (pg === 'tin-nhan' || pg === 'ban-be') return 'cd';
    return (PAGES[pg] || [])[3] || '';
  }

  function pageHead() {
    var p = PAGES[pg], box = $('main .pagehead'), h = box && $('h1', box);
    if (!p || !h || box.classList.contains('ph-head')) return;
    var jp = $('.h-jp', h), jpt = jp ? jp.textContent.trim() : '';
    if (jp) jp.remove();
    var plain = h.textContent.replace(/^[^\p{L}\p{N}]+/u, '').trim();
    var eye = el('p', 'ph-eye', esc(plain) + (jpt ? ' <span class="jp" lang="ja">' + esc(jpt) + '</span>' : ''));
    h.textContent = p[0];
    var sub = $('p', box); if (sub && p[1]) sub.textContent = p[1];
    var tx = el('div', 'ph-head-tx'); while (box.firstChild) tx.appendChild(box.firstChild);
    tx.insertBefore(eye, tx.firstChild); box.appendChild(tx); box.classList.add('ph-head');
    if (p[2]) box.appendChild(el('div', 'ph-scene', scene(p[2])));
    if (pg === 'hoi-ai') box.appendChild(el('div', 'ph-rice', '<i></i>' + R.rice));
  }

  /* ---------- Thanh trên ---------- */
  function header() {
    var w = $('.topbar .wrap'); if (!w || $('.ph-nav', w)) return;
    var k = navKey(), n = el('nav', 'ph-nav'); n.setAttribute('aria-label', 'Mục chính');
    n.innerHTML = NAV.map(function (a) { return '<a href="' + a[2] + '" data-k="' + a[0] + '"' + (a[0] === k ? ' aria-current="page"' : '') + '>' + a[1] + '</a>'; }).join('');
    var br = $('.brand', w); if (br) br.insertAdjacentElement('afterend', n); else w.insertBefore(n, w.firstChild);
    /* Các nút lẻ (danh sách, sáng tối, đổi giao diện, chọn tiếng) nằm trong menu tài khoản */
    var tries = 0, t = setInterval(function () {
      var m = $('#hdrmenu'), av = $('.hdr-av'), sq = $('.hdr-sq'); tries++;
      if (sq && !sq.dataset.ph) { sq.dataset.ph = 1; sq.innerHTML = IC.search; }
      if (m && !$('.ph-more', m)) {
        var d = el('div', 'ph-more',
          (guest() ? '' : '<a href="ban-be.html">Bạn bè</a>') + '<a href="danh-sach.html">Danh sách của tôi</a><a href="xep-hang.html">Xếp hạng</a>' +
          '<button type="button" data-ph="dark"></button><button type="button" data-ph="skin">Đổi giao diện</button>' +
          '<a href="cap-nhat.html">Có gì mới</a><p>Đang học</p><div class="ph-lang"><a href="index.html">Nhật</a><a href="en.html">Anh</a><a href="zh.html">Trung</a></div>');
        m.appendChild(d);
        var dk = $('[data-ph=dark]', d), dt = function () { dk.textContent = root.dataset.theme === 'dark' ? 'Bật đèn phòng (nền sáng)' : 'Tắt đèn phòng (nền tối)'; }; dt();
        dk.onclick = function () { var b = $('#themetgl'); if (b) b.click(); dt(); };
        $('[data-ph=skin]', d).onclick = function (e) { var b = $('.hn-skin-btn'); if (b) { e.stopPropagation(); m.classList.remove('open'); b.click(); } };
        var cur = pg === 'en' || pg === 'zh' ? pg + '.html' : 'index.html';
        $$('.ph-lang a', d).forEach(function (a) { if (a.getAttribute('href') === cur) a.setAttribute('aria-current', 'page'); });
      }
      if (av) av.dataset.n = myName() || 'Menu';
      if (av && guest() && !$('.ph-login', w) && pg !== 'dang-nhap') { var lg = el('a', 'ph-login', 'Đăng nhập'); lg.href = 'dang-nhap.html'; w.insertBefore(lg, av); }
      if (tries > 20) clearInterval(t);
    }, 250);
    document.addEventListener('hn-hoso', function () { var av = $('.hdr-av'); if (av) av.dataset.n = myName() || 'Menu'; if (pg === 'index') paintHome(); });
  }

  /* ---------- Thanh dưới trên điện thoại ---------- */
  function tabbar() {
    var t = $('.tabbar-in'); if (!t) return;
    var k = navKey(), on = pg === 'index' && root.dataset.view !== 'shelf' ? 'p' : k;
    t.innerHTML = [['p', 'Phòng', 'index.html', 'home'], ['kh', 'Khóa học', 'index.html#khoahoc', 'book'], ['lt', 'Luyện tập', 'thi-thu.html', 'pen'], ['tt', 'Tin tức', 'tin-tuc.html', 'news']].map(function (a) {
      return '<a href="' + a[2] + '"' + (a[0] === on ? ' class="on" aria-current="page"' : '') + '>' + IC[a[3]] + '<span>' + a[1] + '</span></a>';
    }).join('') + '<button type="button" class="ph-planbtn" aria-haspopup="dialog">' + IC.more + '<span>Sơ đồ</span></button>';
    $('.ph-planbtn', t).onclick = plan;
    if (pg === 'index') $('a', t).onclick = function (e) { e.preventDefault(); if (location.hash) history.pushState(null, '', location.pathname + location.search); view(); scrollTo(0, 0); };
  }

  /* ---------- Sơ đồ phòng ---------- */
  var PLAN = [['Giá sách', 'Khóa học', 'index.html#khoahoc', '1/4', '1/3', '#ffc72e', 'book'], ['Tường', 'Kanji', 'index.html#ke-kanji', '4/7', '1/2', '#f4b5bd', 'pen'], ['Tường', 'Lịch thi', 'thi-thu.html', '4/7', '2/3', '#ffffff', 'clock'], ['Radio', 'Luyện nghe', 'luyen-nghe.html', '1/3', '3/4', '#ffb09a', 'ear'], ['Bàn học', 'Ngữ pháp', 'index.html#ke-nguphap', '3/5', '3/4', '#e59a5f', 'book'], ['Điện thoại', 'Kaiwa', 'kaiwa.html', '5/7', '3/4', '#a8e6cf', 'talk'], ['Tivi', 'Tin tức', 'tin-tuc.html', '1/4', '4/5', '#8fd8f0', 'news'], ['Nệm ngủ', 'Ôn thẻ', 'on-tap.html', '4/7', '4/5', '#b9cbff', 'cards'], ['Bạn cùng phòng', 'Hỏi AI', 'hoi-ai.html', '1/4', '5/6', '#f7a9bb', 'ask'], ['Cửa sổ', 'Cộng đồng', 'cong-dong.html', '4/7', '5/6', '#ffe9a8', 'people'], ['Tủ áo', 'Ngành nghề', 'nganh-nghe.html', '1/3', '6/7', '#9fb8f5', 'work'], ['Cửa ra', 'Đời sống', 'doi-song.html', '3/5', '6/7', '#8fd0c9', 'house'], ['Hòm thư', 'Cẩm nang', 'cam-nang.html', '5/7', '6/7', '#f3dcae', 'guide']];
  var MORE = [['Từ vựng', 'index.html#ke-tuvung'], ['Thành ngữ', 'thanh-ngu.html'], ['Trò chơi', 'game/index.html'], ['Đo trình độ', 'kiem-tra-trinh-do.html'], ['Xếp hạng', 'xep-hang.html'], ['Danh sách của tôi', 'danh-sach.html'], ['Có gì mới', 'cap-nhat.html'], ['Cài ứng dụng', 'ung-dung.html']];
  function plan() {
    var d = $('#phPlan');
    if (!d) {
      d = el('div', 'ph-plan'); d.id = 'phPlan'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', 'Sơ đồ phòng');
      d.innerHTML = '<div class="ph-plan-in"><div class="ph-plan-top"><h2>Sơ đồ phòng</h2><button type="button" class="ph-x">Đóng</button></div><p>Bấm vào chỗ nào, đi tới chỗ đó.</p><nav class="ph-plan-g" aria-label="Các mục trong phòng">' +
        PLAN.map(function (a) { return '<a href="' + a[2] + '" style="grid-column:' + a[3] + ';grid-row:' + a[4] + ';background:' + a[5] + '">' + IC[a[6]] + '<span><small>' + a[0] + '</small><b>' + a[1] + '</b></span></a>'; }).join('') +
        '</nav><div class="ph-plan-m">' + MORE.map(function (a) { return '<a href="' + a[1] + '">' + a[0] + IC.next + '</a>'; }).join('') +
        '</div><h3>Đang học</h3><div class="ph-chips"><a href="index.html">Tiếng Nhật</a><a href="en.html">Tiếng Anh</a><a href="zh.html">Tiếng Trung</a></div></div>';
      document.body.appendChild(d);
      d.addEventListener('click', function (e) { if (e.target.closest('a,.ph-x')) shut(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') shut(); });
    }
    d.hidden = false; root.classList.add('ph-lock'); $('.ph-x', d).focus({ preventScroll: true }); d.scrollTop = 0;
  }
  function shut() { var d = $('#phPlan'); if (d && !d.hidden) { d.hidden = true; root.classList.remove('ph-lock'); var b = $('.ph-planbtn'); if (b) b.focus({ preventScroll: true }); } }

  function footer() {
    if ($('.ph-foot') || !$('main')) return;
    var f = el('div', 'ph-foot', '<span>Miễn phí cho người Việt, mở 24 giờ.</span><nav aria-label="Cuối trang"><a href="cap-nhat.html">Có gì mới</a><a href="ung-dung.html">Cài ứng dụng</a><a href="chinh-sach.html">Chính sách</a></nav>');
    var old = $('footer'); if (old) old.insertAdjacentElement('beforebegin', f); else $('main').insertAdjacentElement('afterend', f);
  }

  /* ---------- Cỡ chữ, độ rộng: gom vào một nút ---------- */
  function tools() {
    var b = $('#rwbar'); if (!b || $('.ph-tools')) return;
    var t = el('div', 'ph-tools'), toc = $('#rwTocBtn'); if (toc) { toc.textContent = 'Mục lục'; t.appendChild(toc); }
    var a = el('button', '', 'Cỡ chữ, độ rộng'); a.type = 'button'; a.setAttribute('aria-expanded', 'false'); a.setAttribute('aria-controls', 'rwbar');
    a.onclick = function () { a.setAttribute('aria-expanded', String(b.classList.toggle('ph-open'))); };
    t.appendChild(a); b.insertAdjacentElement('beforebegin', t);
  }

  /* ---------- Trang chủ ---------- */
  var S = null;       /* tiến độ thật, tính từ COURSE + F.P */
  var KINDS = ['Ngữ pháp', 'Từ vựng', 'Kanji'], KEYS = { 'nguphap': 'Ngữ pháp', 'tuvung': 'Từ vựng', 'kanji': 'Kanji', 'tongket': 'Tổng kết', 'dochieu': 'Đọc hiểu' };
  function data() {
    /* COURSE, LESSONS, F là biến toàn cục của các gói dữ liệu / features.js */
    if (typeof COURSE === 'undefined' || typeof F === 'undefined') return null;
    var p = F.P.get(), seen = p.seen || {}, D = {}, top = -1;
    LV.forEach(function (lv, i) {
      var c = COURSE[lv] || {}, o = D[lv] = {};
      KINDS.forEach(function (k) { o[k] = (c[k] || []).map(function (u) { return { id: u.id, t: u.name, n: u.k, d: !!seen[u.id] }; }); });
      var ls = typeof LESSONS === 'undefined' ? [] : LESSONS;
      o['Tổng kết'] = ls.filter(function (l) { return l.level === lv && /^Tổng hợp/.test(l.type); }).map(function (l) { return { id: l.id, t: l.title.replace(/^Tổng hợp N\d – /, ''), d: !!seen[l.id] }; });
      o['Đọc hiểu'] = ls.filter(function (l) { return l.level === lv && l.type === 'Đọc hiểu'; }).map(function (l) { return { id: l.id, t: l.title.replace(/^Đọc hiểu N\d – /, ''), d: !!seen[l.id] }; });
      if (KINDS.some(function (k) { return o[k].some(function (u) { return u.d; }); })) top = i;
    });
    var last = p.last && p.last.id, ll = -1, lk = null;
    LV.forEach(function (lv, i) { KINDS.forEach(function (k) { if (D[lv][k].some(function (u) { return u.id === last; })) { ll = i; lk = k; } }); });
    var pick = LV.indexOf(String(store('hn_dk_level') || '').toUpperCase());
    var cur = ll >= 0 ? ll : top >= 0 ? top : pick >= 0 ? pick : 0;
    var g = D[LV[cur]]['Ngữ pháp'], left = g.filter(function (u) { return !u.d; }).length;
    var any = top >= 0;
    /* Đồ đạc: đang học cấp nào thì có đồ của cấp đó; xong ngữ pháp cấp đó thì có thêm đồ của cấp sau */
    var have = any ? Math.min(5, Math.max(top, cur) + 1 + (g.length && !left && cur >= top ? 1 : 0)) : 1;
    var k = lk || 'Ngữ pháp', a = D[LV[cur]][k], at = a.map(function (u) { return u.id; }).indexOf(last), nx = null, i;
    if (at >= 0 && !a[at].d) nx = at;
    if (nx == null) for (i = Math.max(at, 0); i < a.length; i++) if (!a[i].d) { nx = i; break; }
    if (nx == null) for (i = 0; i < a.length; i++) if (!a[i].d) { nx = i; break; }
    if (nx == null) { k = KINDS.filter(function (x) { return D[LV[cur]][x].some(function (u) { return !u.d; }); })[0]; if (k) { a = D[LV[cur]][k]; nx = a.findIndex(function (u) { return !u.d; }); } }
    return { D: D, cur: cur, have: have, left: left, any: any, kind: k, next: nx == null || !k ? null : { i: nx + 1, u: a[nx] }, seen: seen };
  }
  var STUFF = ['một tấm nệm và một thùng giấy', 'bàn học, tranh kanji và lịch thi', 'giá sách và radio', 'tivi và máy game', 'tấm bằng đỗ và dây đèn'];
  function roomText(n, s) {
    var lv = LV[n - 1];
    if (s && n === s.have) {
      if (!s.any) return 'Mới dọn tới: ' + STUFF[0] + '. Học xong bài đầu tiên là bắt đầu sắm đồ.';
      if (n === 5) return 'Phòng đầy đủ rồi, bằng N1 treo trên tường.';
      if (s.left && LV[s.cur] === lv) return 'Đang có ' + STUFF[n - 1] + '. Còn ' + s.left + ' bài ngữ pháp ' + lv + ' nữa là có ' + STUFF[n] + '.';
      return 'Đang có ' + STUFF[n - 1] + '.';
    }
    if (n === 1) return 'Lúc mới dọn tới: ' + STUFF[0] + '.';
    return 'Học tới ' + lv + ' thì phòng có thêm ' + STUFF[n - 1] + '.';
  }
  function plain(s) { return esc(String(s).replace(/\{([^|}]+)\|[^}]+\}/g, '$1')); }
  function lessonUrl(id) { return 'lesson.html?id=' + encodeURIComponent(id); }
  function curLv() { return S ? LV[S.cur] : 'N5'; }

  function homeShell() {
    var m = $('main'); if (!m || $('#phHome')) return;
    var h = el('div', 'ph-home'); h.id = 'phHome';
    h.innerHTML = '<div class="ph-hero"><div class="ph-hero-tx"><h1 id="phT"></h1><p class="ph-sub" id="phSub"></p><div id="phRent"></div><div class="ph-cta" id="phCta"></div></div>' +
      '<div class="ph-stage"><div class="ph-stage-in">' + room(1, 'Căn phòng 6 chiếu nhìn từ trên xuống, mỗi món đồ là một mục học') +
      R.labels.map(function (a) { return '<a class="ph-lb" data-n="' + a[1] + '" href="' + a[0] + '" style="left:' + a[2] + '%;top:' + a[3] + '%;--dx:' + a[4] + 'px;--dy:' + a[5] + 'px"><b>' + a[1] + '</b><small></small></a>'; }).join('') +
      '</div><div class="ph-lvs"><p id="phTxt" aria-live="polite">Bấm để xem phòng ở từng cấp</p><div role="group" aria-label="Xem phòng theo cấp" class="ph-lvb">' + LV.map(function (l, i) { return '<button type="button" data-i="' + (i + 1) + '" aria-pressed="false">' + l + '</button>'; }).join('') + '</div></div></div></div>' +
      '<div class="ph-others"><h2>Đồ khác trong phòng</h2><div class="ph-og"></div></div>' +
      '<div class="ph-today"><h2 id="phDay"></h2><div class="ph-tg" id="phToday"></div></div><div class="ph-corner" id="phCorner"></div>';
    m.insertBefore(h, m.firstChild);
    $('.ph-og', h).innerHTML = [['Ôn thẻ', 'lật vài thẻ rồi ngủ', 'on-tap.html'], ['Luyện nghe', '107 đề JLPT', 'luyen-nghe.html'], ['Kaiwa', '19 bài hội thoại', 'kaiwa.html'], ['Tin tức', 'mỗi sáng', 'tin-tuc.html'], ['Sống ở Nhật', '31 tình huống', 'doi-song.html'], ['Hỏi AI', 'hỏi gì cũng được', 'hoi-ai.html'], ['Cộng đồng', 'nhà đối diện', 'cong-dong.html'], ['Trò chơi', 'ôn bằng game', 'game/index.html']].map(function (a) { return '<a href="' + a[2] + '"><b>' + a[0] + '</b><small>' + a[1] + '</small></a>'; }).join('');
    $$('.ph-lvb button', h).forEach(function (b) { b.onclick = function () { setRoom(+b.dataset.i); }; });
    /* Bấm thẳng vào món đồ cũng đi được */
    var go = ['cong-dong.html', 'doi-song.html', '#ke-kanji', 'thi-thu.html', '#khoahoc', 'luyen-nghe.html', 'tin-tuc.html', 'on-tap.html', 'game/index.html', 'xep-hang.html', '#hoc', '#hoc'];
    $$('.ph-room .ps', h).forEach(function (g, i) { g.dataset.go = go[i]; }); var ai = $('.ph-room .pai', h); if (ai) ai.dataset.go = 'hoi-ai.html';
    $('.ph-room', h).addEventListener('click', function (e) { var g = e.target.closest('[data-go]'); if (!g) return; go1(g.dataset.go); });
    h.addEventListener('click', function (e) { var a = e.target.closest('a.ph-lb[href="#hoc"]'); if (a) { e.preventDefault(); go1('#hoc'); } });
    /* Lời chào riêng, bước đầu, chuỗi ngày, thành ngữ: giữ nguyên phần tử cũ, chỉ dời chỗ */
    var c = $('#phCorner'); ['dkMember', 'hstats', 'dkKhen', 'pvCard'].forEach(function (id) { var e = document.getElementById(id); if (e) c.appendChild(e); });
    var dm = $('#dkMember', c); if (dm) { var dt = el('details', 'ph-goal', '<summary>Chọn cấp và mục tiêu mỗi ngày</summary>'); c.insertBefore(dt, dm); dt.appendChild(dm); }
    paintHome();
  }
  function go1(u) { if (u === '#hoc') { u = S && S.next ? lessonUrl(S.next.u.id) : '#ke-nguphap'; } if (u.charAt(0) === '#') location.hash = u; else location.href = u; }
  function setRoom(n) {
    var r = $('#phHome .ph-room'); r.dataset.lv = n;
    $$('.ph-lvb button').forEach(function (b) { b.setAttribute('aria-pressed', String(+b.dataset.i === n)); });
    var guestish = guest() && !(S && S.any);
    if (guestish) $('#phTxt').textContent = roomText(n, S); else if (S && n !== S.have) $('#phTxt').textContent = roomText(n, S); else $('#phTxt').textContent = 'Bấm để xem phòng ở từng cấp';
  }
  function paintHome() {
    if (!$('#phHome')) return;
    var n = myName(), g = guest(), fresh = g && !(S && S.any);
    $('#phT').innerHTML = n ? 'Phòng của ' + esc(n) : fresh ? 'Phòng 6 chiếu,<br>0 yên' : 'Phòng của bạn';
    $('#phSub').textContent = fresh ? 'Học tiếng Nhật trong căn phòng của chính mình. Càng học lên, phòng càng đủ đồ.' : roomText(S ? S.have : 1, S);
    $('#phRent').innerHTML = fresh ? '<div class="ph-rent">' + [['Tiền thuê', '賃料'], ['Tiền cọc', '敷金'], ['Tiền lễ', '礼金']].map(function (a) { return '<div><span>' + a[0] + ' <i class="jp" lang="ja">' + a[1] + '</i></span><b>0円</b></div>'; }).join('') + '<p>Vào ở ngay, không cần đăng nhập.</p></div>' : '';
    var nx = S && S.next, u = nx ? lessonUrl(nx.u.id) : 'index.html#khoahoc';
    $('#phCta').innerHTML = fresh ? '<a class="ph-btn" href="' + u + '">Nhận phòng, bắt đầu từ ' + curLv() + '</a><a class="ph-btn w" href="kiem-tra-trinh-do.html">Đo trình độ, 5 phút</a>'
      : '<a class="ph-btn" href="' + u + '">' + (nx ? 'Ngồi vào bàn, học bài ' + nx.i : 'Mở giá sách') + '</a>' + (nx ? '<p>' + S.kind + ' ' + curLv() + ': ' + plain(nx.u.t) + '</p>' : '');
    setRoom(S ? S.have : 1);
    if (S) {
      var D = S.D[curLv()], ct = function (k) { return D[k].filter(function (x) { return x.d; }).length + ' trên ' + D[k].length + ' bài'; };
      var kw = typeof LESSONS === 'undefined' ? 0 : LESSONS.filter(function (l) { return l.type === 'Hội thoại/kaigo'; }).length;
      var T = { 'Kanji': ct('Kanji'), 'Từ vựng': ct('Từ vựng'), 'Ngữ pháp': nx && S.kind === 'Ngữ pháp' ? 'bài ' + nx.i + ', học tiếp' : ct('Ngữ pháp'), 'Kaiwa': kw + ' bài', 'Sống ở Nhật': '31 tình huống', 'Thi thử': 'đề mới mỗi ngày', 'Luyện nghe': '107 đề', 'Cộng đồng': 'nhà đối diện', 'Tin tức': 'mỗi sáng', 'Trò chơi': 'ôn bằng game', 'Hỏi AI': 'hỏi gì cũng được', 'Ôn thẻ': 'trước khi ngủ' };
      $$('.ph-lb').forEach(function (a) { $('small', a).textContent = T[a.dataset.n] || ''; a.classList.toggle('hot', a.dataset.n === 'Ngữ pháp'); });
    }
    today();
  }
  /* Hôm nay: đề thứ Bảy, đề ngắn, tin — đọc từ chính dữ liệu của trang */
  var TD = null;
  function today() {
    var d = new Date(Date.now() + 9 * 36e5), iso = d.toISOString().slice(0, 10), th = ['Chủ nhật', 'thứ Hai', 'thứ Ba', 'thứ Tư', 'thứ Năm', 'thứ Sáu', 'thứ Bảy'][d.getUTCDay()];
    $('#phDay').textContent = 'Hôm nay, ' + th + ' ' + d.getUTCDate() + '/' + (d.getUTCMonth() + 1);
    var c = function (n, u, t, s, h) { return '<a href="' + h + '"><span class="ph-num">' + n + '<small>' + u + '</small></span><span><b>' + t + '</b><small>' + s + '</small></span></a>'; };
    function draw() {
      var sat = (d.getUTCDay() + 1) % 7, left = (7 - sat) % 7, h = '';
      var f = TD.full && TD.full.filter(function (x) { return x.date === iso; }), y = TD.daily && TD.daily.filter(function (x) { return x.date === iso; })[0];
      var fl = f && (f.filter(function (x) { return x.level === curLv(); })[0] || f[0]);
      if (fl) h += c(fl.n, 'câu', 'Đề chính thức thứ Bảy', fl.level + ', ' + fl.m + ' phút. Có đủ 5 cấp', 'thi-thu.html');
      else h += c(left || 7, 'ngày', 'Tới đề chính thức thứ Bảy', 'Dài như thi thật, có kết luận đạt hay chưa', 'thi-thu.html');
      h += y ? c(y.n || 20, 'câu', 'Đề ngắn hôm nay', (y.level || '') + ', 25 phút', 'thi-thu.html') : c(20, 'câu', 'Đề ngắn mỗi ngày', 'Đủ 5 cấp, 25 phút một đề', 'thi-thu.html');
      h += '<a href="tin-tuc.html"><span class="ph-num">朝<small>5 giờ</small></span><span><b>Tin Nhật sáng nay</b><small>Tiếng Nhật dễ, có bản dịch và từ mới</small></span></a>';
      $('#phToday').innerHTML = h;
    }
    if (TD) return draw();
    TD = {}; draw();
    var get = function (k) {
      return fetch('data/practice/' + k + '/index.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
        var a = Array.isArray(j) ? j : j && (j.tests || j.exams) || [];
        TD[k] = a.map(function (x) { return { date: String(x.date || ''), level: x.level, n: x.questions, m: x.duration_minutes }; });
      }).catch(function () {});
    };
    Promise.all([get('daily'), get('full')]).then(draw);
  }

  /* ---------- Giá sách ---------- */
  var sh = { lv: null, k: 'Ngữ pháp' };
  function shelf() {
    var kh = $('#khoahoc'); if (!kh) return;
    var b = $('#phShelf'); if (!b) { b = el('div', 'ph-shelfv'); b.id = 'phShelf'; kh.insertBefore(b, kh.firstChild); }
    if (!S) { b.innerHTML = '<h1>Giá sách</h1><p class="ph-sub">' + (noKey() ? 'Chưa lấy được danh sách bài. Kiểm tra mạng rồi <a href="index.html">tải lại trang</a>, hoặc xem vài <a href="hoc-thu.html">bài học thử</a>.' : 'Đang lấy sách xuống…') + '</p>'; return; }
    var lv = sh.lv || curLv(), D = S.D[lv], ks = Object.keys(D).filter(function (k) { return D[k].length; });
    if (ks.indexOf(sh.k) < 0) sh.k = ks[0];
    var a = D[sh.k] || [], nx = a.findIndex(function (u) { return !u.d; }), dn = a.filter(function (u) { return u.d; }).length;
    var nl = nx >= 0 ? a[nx] : null, per = innerWidth < 620 ? 6 : 10, rows = '';
    for (var r = 0; r < a.length; r += per) {
      rows += '<div class="ph-row">';
      for (var i = r; i < r + per; i++) {
        var u = a[i]; if (!u) { rows += '<i class="ph-gap"></i>'; continue; }
        rows += '<a href="' + lessonUrl(u.id) + '" class="ph-bk c' + (i * 3 % 7) + ' h' + (i % 7) + (u.d ? '' : i === nx ? ' cur' : ' no') + '" title="' + plain(u.t) + '" aria-label="Bài ' + (i + 1) + ': ' + plain(u.t) + (u.d ? ', đã xong' : i === nx ? ', học tiếp' : ', chưa học') + '"><span>' + (i + 1) + '</span>' + (i === nx ? '<em>' + (dn ? 'Học tiếp' : 'Bắt đầu') + '</em>' : '<u></u>') + '</a>';
      }
      rows += '</div>';
    }
    b.innerHTML = '<div class="ph-head"><div class="ph-head-tx"><h1>Giá sách ' + lv + '</h1><p class="ph-sub">Sách có màu là bài đã xong. Ô nét đứt là chỗ trống, học xong thì sách lên giá.</p><div class="ph-lvb" role="group" aria-label="Chọn cấp">' +
      LV.map(function (l) { return '<button type="button" data-l="' + l + '" aria-pressed="' + (l === lv) + '">' + l + '</button>'; }).join('') + '</div></div><div class="ph-scene">' + scene('shelf') + '</div></div>' +
      '<div class="ph-kinds" role="group" aria-label="Chọn ngăn sách">' + ks.map(function (k) { return '<button type="button" data-k="' + k + '" aria-pressed="' + (k === sh.k) + '"><b>' + k + '</b><small>' + D[k].filter(function (u) { return u.d; }).length + ' trên ' + D[k].length + '</small></button>'; }).join('') + '</div>' +
      '<div class="ph-two"><div class="ph-case">' + rows + '</div><div class="ph-next">' +
      (nl ? '<small>Quyển kế tiếp</small><h2>Bài ' + (nx + 1) + ': ' + ruby1(nl.t) + '</h2>' + (nl.n ? '<p>' + nl.n + ' ' + ({ 'Ngữ pháp': 'mẫu ngữ pháp', 'Từ vựng': 'từ vựng', 'Kanji': 'chữ kanji' }[sh.k] || '') + '</p>' : '') + '<a class="ph-btn" href="' + lessonUrl(nl.id) + '">Mở bài ' + (nx + 1) + '</a>' : '<h2>Đủ bộ rồi</h2><p>Đã xong cả ' + a.length + ' bài ' + sh.k + ' ' + lv + '.</p>') + '</div></div>' +
      '<h2 class="ph-h2">Mục lục</h2><ol class="ph-toc">' + a.map(function (u, i) { return '<li' + (u.d ? ' class="d"' : i === nx ? ' class="c"' : '') + '><a href="' + lessonUrl(u.id) + '"><i>' + (i + 1) + '</i><span>' + ruby1(u.t) + '</span><small>' + (u.d ? 'Đã học' : i === nx ? 'Học tiếp' : '') + '</small></a></li>'; }).join('') + '</ol>';
    $$('[data-l]', b).forEach(function (x) { x.onclick = function () { sh.lv = x.dataset.l; shelf(); }; });
    $$('[data-k]', b).forEach(function (x) { x.onclick = function () { sh.k = x.dataset.k; shelf(); }; });
  }
  function ruby1(s) { return typeof ruby === 'function' ? ruby(s) : plain(s); }

  function view() {
    if (pg !== 'index') return;
    var h = location.hash.slice(1), m = /^ke-(\w+)$/.exec(h), l = /^(?:c_)?(n[1-5])$/i.exec(h), was = root.dataset.view;
    if (m && KEYS[m[1]]) sh.k = KEYS[m[1]];
    if (l) sh.lv = l[1].toUpperCase();
    var v = m || l || h === 'khoahoc' ? 'shelf' : 'room';
    root.dataset.view = v;
    if (v === 'shelf') shelf();
    if (was !== v || m || l) scrollTo(0, 0);
    var k = navKey(); $$('.ph-nav a').forEach(function (a) { if (a.dataset.k === k) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    tabbar();
  }

  /* ---------- Radio ở trang luyện nghe ---------- */
  function radio() {
    var b = $('#choukai-yt'); if (!b || $('.ph-radio')) return;
    b.insertAdjacentElement('beforebegin', el('div', 'ph-radio', '<i></i><div class="ph-spk"></div><div class="ph-dial"><b>Đài JLPT, N5 tới N1</b><p>Chọn cấp, chọn năm, bấm hình để nghe rồi tô phiếu trả lời ngay bên dưới.</p><span></span></div>'));
  }

  function boot() {
    var mc = $('meta[name="theme-color"]'), bg = getComputedStyle(document.body).backgroundColor;
    if (mc) mc.setAttribute('content', bg);
    header(); pageHead(); tools(); footer();
    if (pg === 'luyen-nghe') radio();
    if (pg === 'index') { homeShell(); view(); addEventListener('hashchange', view); if (noKey()) keepRoom(); else refresh(); } else tabbar();
  }
  /* Máy chủ không cấp được khoá khách (mất mạng, máy chủ nghỉ): index.html ẩn
     mọi khối trong <main> để hiện màn khách cũ. Căn phòng vẫn phải còn đó. */
  function noKey() { return root.classList.contains('guest'); }
  function keepRoom() { ['phHome', 'khoahoc'].forEach(function (id) { for (var e = document.getElementById(id); e && e.tagName !== 'MAIN'; e = e.parentElement) e.hidden = false; }); refresh(); }
  function refresh() { if (pg !== 'index') return; S = data(); paintHome(); if (root.dataset.view === 'shelf') shelf(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  addEventListener('unlocked', refresh);
  if (pg === 'index') addEventListener('guest', keepRoom);
  document.addEventListener('hn-synced', refresh);
  addEventListener('pageshow', function (e) { if (e.persisted) refresh(); });
  /* Đổi sang giao diện khác ngay trên trang: nạp lại cho sạch */
  document.addEventListener('hn-skin', function (e) { if (e.detail && e.detail.skin !== 'phong') location.reload(); });
  window.PHONG = { plan: plan, refresh: refresh };
})();
