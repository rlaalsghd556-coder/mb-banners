/* 몰 배너관리 표시 코드 (v3 · 3.2 기능 포함)
   쇼핑몰 스킨에 <script src="…/mb/mb.js?v=4" defer></script> 한 줄을 넣으면
   같은 폴더의 mb-data.js 를 읽어 배너를 그린다. 관리 화면의 미리보기도 이 파일로 그린다. */
(function () {
  'use strict';
  var me = document.currentScript;
  var MB = window.MB = { v: 3, at: {} };

  var CSS = [
    '.mbx{position:relative;box-sizing:border-box;clear:both;line-height:1.4;word-break:keep-all;text-align:left}',
    '.mbx *{box-sizing:border-box}',
    '.mbx-bn{position:relative;display:block;overflow:hidden;text-decoration:none!important;margin:0;padding:0}',
    '.mbx-bn>img{display:block;width:100%;max-width:none;height:auto;margin:0;border:0}',
    '.mbx-x{display:flex;flex-direction:column;justify-content:center;gap:10px;padding:40px 60px;min-height:200px}',
    '.mbx-img>.mbx-x{position:absolute;left:0;top:0;right:0;bottom:0;min-height:0}',
    '.mbx-l{align-items:flex-start;text-align:left}.mbx-c{align-items:center;text-align:center}.mbx-r{align-items:flex-end;text-align:right}',
    '.mbx-t{display:block;font-size:40px;font-weight:700;line-height:1.25;letter-spacing:-.02em;white-space:pre-line}',
    '.mbx-s{display:block;font-size:19px;font-weight:400}',
    '.mbx-b{display:inline-block;font-style:normal;font-weight:600;font-size:16px;padding:10px 22px;border-radius:4px;margin-top:8px}',
    '.mbx-slide>.mbx-bn{display:none}.mbx-slide>.mbx-bn.mbx-on{display:block}',
    '.mbx-slide .mbx-x{min-height:440px}.mbx-slide .mbx-img>.mbx-x{min-height:0}',
    // 크기 기준(PC): 슬라이드 화면 폭 × 높이 650, 나머지는 가운데 1280 폭
    '.mbx-slide>.mbx-img>img{aspect-ratio:1920/650;max-height:650px;object-fit:cover}',
    '.mbx-pc.mbx-slide .mbx-x{padding:40px max(60px,calc(50% - 640px))}',
    '.mbx-slide>.mbx-al>img{object-position:right center}.mbx-slide>.mbx-ar>img{object-position:left center}',   // 글이 왼쪽이면 사진은 오른쪽을 살린다
    '.mbx-dots{position:absolute;left:0;right:0;bottom:12px;display:flex;justify-content:center;gap:2px;z-index:2}',
    '.mbx-dot{width:28px;height:28px;padding:0;border:0;background:none;cursor:pointer}',
    '.mbx-dot:after{content:"";display:block;width:10px;height:10px;margin:auto;border-radius:50%;background:#fff;border:1px solid #333}',
    '.mbx-dot.mbx-on:after{background:#333}',
    '.mbx-strip .mbx-x{flex-direction:row;align-items:center;justify-content:center;gap:16px;padding:12px 24px;min-height:0}',
    '.mbx-strip .mbx-t{font-size:16px}.mbx-strip .mbx-s{font-size:14px}.mbx-strip .mbx-b{font-size:14px;padding:3px 10px;margin:0}',
    '.mbx-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px;padding:24px 28px;max-width:1336px;margin:0 auto}',
    '.mbx-grid.mbx-n3{grid-template-columns:repeat(3,1fr)}.mbx-grid.mbx-n4{grid-template-columns:repeat(4,1fr)}',
    '.mbx-grid>.mbx-img>img{aspect-ratio:2/1;object-fit:cover}.mbx-grid.mbx-n3>.mbx-img>img,.mbx-grid.mbx-n4>.mbx-img>img{aspect-ratio:1/1}',
    '.mbx-grid .mbx-x{padding:30px;min-height:240px}.mbx-grid .mbx-t{font-size:26px}',
    '.mbx-grid.mbx-n3 .mbx-x,.mbx-grid.mbx-n4 .mbx-x{padding:20px;min-height:200px}.mbx-grid.mbx-n3 .mbx-t,.mbx-grid.mbx-n4 .mbx-t{font-size:22px}.mbx-grid.mbx-n3 .mbx-s,.mbx-grid.mbx-n4 .mbx-s{font-size:15px}',
    '.mbx-grid .mbx-img>.mbx-x{min-height:0}',
    '.mbx-full{max-width:1280px;margin-left:auto;margin-right:auto}',
    '.mbx-full>.mbx-tall{display:grid;grid-template-columns:1fr 1fr}.mbx-full>.mbx-tall>img{aspect-ratio:1/1;height:100%;object-fit:cover}.mbx-full>.mbx-tall>.mbx-x{position:static;min-height:0}',
    '.mbx-main.mbx-grid{margin-top:56px;margin-bottom:56px}.mbx-main.mbx-full{margin-top:80px;margin-bottom:80px}',
    '.mbx-pop{position:fixed;left:32px;top:130px;width:340px;max-width:calc(100% - 40px);background:#fff;box-shadow:0 8px 30px rgba(0,0,0,.28);z-index:9990}',
    '.mbx-pop.mbx-pv{position:absolute;z-index:3}',
    '.mbx-pop .mbx-x{padding:24px;min-height:320px}.mbx-pop .mbx-t{font-size:24px}.mbx-pop .mbx-s{font-size:16px}',
    '.mbx-pf{display:flex;justify-content:space-between;background:#fff}',
    '.mbx-pf button,.mbx-pf span{border:0;background:none;padding:12px 14px;font-size:14px;color:#555;cursor:pointer;min-height:44px}',
    '.mbx-mo .mbx-x{padding:28px 20px}.mbx-mo .mbx-t{font-size:26px}.mbx-mo .mbx-s{font-size:15px}.mbx-mo .mbx-b{font-size:14px;padding:8px 16px}',
    '.mbx-mo.mbx-slide .mbx-x{min-height:360px}.mbx-mo.mbx-slide .mbx-img>.mbx-x{min-height:0}',
    '.mbx-mo.mbx-strip .mbx-x{padding:9px 12px;gap:8px}.mbx-mo.mbx-strip .mbx-t{font-size:13px}.mbx-mo.mbx-strip .mbx-s{display:none}',
    '.mbx-mo.mbx-grid{grid-template-columns:1fr;padding:16px;gap:10px}.mbx-mo.mbx-grid .mbx-x{min-height:160px;padding:22px 18px}.mbx-mo.mbx-grid .mbx-t{font-size:20px}',
    '.mbx-mo.mbx-grid.mbx-n3,.mbx-mo.mbx-grid.mbx-n4{grid-template-columns:1fr 1fr}.mbx-mo.mbx-grid.mbx-n3 .mbx-x,.mbx-mo.mbx-grid.mbx-n4 .mbx-x{padding:12px;min-height:0}.mbx-mo.mbx-grid.mbx-n3 .mbx-t,.mbx-mo.mbx-grid.mbx-n4 .mbx-t{font-size:17px}.mbx-mo.mbx-grid.mbx-n3 .mbx-s,.mbx-mo.mbx-grid.mbx-n4 .mbx-s{font-size:12px}',
    '.mbx-mo.mbx-slide>.mbx-img>img{aspect-ratio:720/767;max-height:none}',
    '.mbx-mo.mbx-full>.mbx-tall{grid-template-columns:1fr}',
    '.mbx-mo.mbx-main.mbx-grid{margin-top:16px;margin-bottom:16px}.mbx-mo.mbx-main.mbx-full{margin-top:40px;margin-bottom:40px}',
    '.mbx-mo.mbx-pop{left:20px;right:20px;top:110px;width:auto}',
    '.mbx-vd{max-width:1080px;margin:0 auto;padding:40px 20px;text-align:center}.mbx-vd .mbx-t{font-size:30px;margin-bottom:8px}.mbx-vd .mbx-s{margin-bottom:20px}',
    '.mbx-vf{position:relative;padding-top:56.25%;background:#111;color:#fff}.mbx-vf iframe{position:absolute;left:0;top:0;width:100%;height:100%;border:0}.mbx-vf>span{position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);font-size:15px}',
    '.mbx-icons{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;padding:20px}.mbx-icons>.mbx-bn{flex:0 1 160px}',
    '.mbx-icons .mbx-x{padding:14px;min-height:64px}.mbx-icons .mbx-t{font-size:15px}.mbx-icons .mbx-s{font-size:13px}',
    '.mbx-quick{position:fixed;right:16px;bottom:90px;z-index:9980;display:flex;flex-direction:column;gap:8px;width:72px}.mbx-quick.mbx-pv{position:absolute;z-index:3}',
    '.mbx-quick>.mbx-bn{border-radius:12px;box-shadow:0 2px 10px rgba(0,0,0,.16)}.mbx-quick .mbx-x{padding:8px;min-height:64px;gap:2px}.mbx-quick .mbx-t{font-size:12px}.mbx-quick .mbx-s,.mbx-quick .mbx-b{display:none}',
    '.mbx-logo>.mbx-bn{display:inline-block}.mbx-logo>.mbx-bn>img{width:auto;max-width:100%;max-height:80px}.mbx-logo .mbx-x{padding:8px 0;min-height:0}.mbx-logo .mbx-t{font-size:24px}',
    '.mbx.mbx-bpop{left:0;right:0;top:auto;bottom:0;width:auto;max-width:none}.mbx-bpop .mbx-x{min-height:90px;padding:16px 24px}',
    '.mbx-dot:focus-visible,.mbx-pf button:focus-visible,.mbx-bn:focus-visible{outline:2px solid #1d2420;outline-offset:-2px}'
  ].join('\n');
  MB.css = CSS;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function col(c, d) { return /^#[0-9a-f]{3,8}$/i.test(c || '') ? c : d; }
  function yt(u) { var r = /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]{11})/.exec(String(u || '')); return r ? r[1] : ''; }
  function href(u) { u = String(u || '').trim(); return /^(https?:\/\/|\/|#)/i.test(u) ? u : ''; }
  // 한국 시간 기준 오늘 날짜
  // 한국 시간 기준 지금 (YYYY-MM-DDTHH:MM)
  MB.now = function () { return new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 16); };
  MB.today = function () { return MB.now().slice(0, 10); };
  MB.live = function (b) {
    if (b.on === false) return false;
    if (b.period === 'always') return true;
    var n = MB.now(), s = b.start || '', e = b.end || '';
    if (e.length === 10) e += 'T23:59';
    return (!s || s <= n) && (!e || e >= n);
  };

  // 글꼴 종류: t = 제목용, b = 본문용 (에디터 › 디자인 › 폰트에서 고른 글꼴)
  function fam(s) { return s && s.f === 't' ? 'var(--mb-tf,inherit)' : s && s.f === 'b' ? 'var(--mb-bf,inherit)' : ''; }
  function famCss(s) { var f = fam(s); return f ? 'font-family:' + f + ';' : ''; }
  function more(b) { var s = ''; for (var i = 4; i <= 10; i++) if (b['t' + i]) s += '<span class="mbx-s">' + esc(b['t' + i]) + '</span>'; return s; }
  // 스킨에 직접 짠 틀 채우기: <div data-mb="그룹 이름"><template>… {#link} {#pc_thumb_url} {#m_thumb_url} {#alt} {#text_1}~{#text_10} {#color1}~{#color4} {#html} …</template></div>
  function tx(b, n) { return n === 1 ? b.title : n === 2 ? b.sub : n === 3 ? b.btn : b['t' + n]; }
  MB.tx = tx;
  function bTag(h, b) {   // 배너 한 장의 첫 요소에 배너 번호를 붙인다(통계용)
    if (!b.id) return h;
    var a = ' data-mbb="' + esc(b.id) + '"';
    return /\smb-banner(?=[\s=>\/])/.test(h) ? h.replace(/(\smb-banner)(?=[\s=>\/])/, '$1' + a) : h.replace(/^(\s*<[a-z][a-z0-9-]*)/i, '$1' + a);
  }
  MB.fill = function (tpl, b, o, i, g) {
    var pc = o.img(b.pc || b.mo), m = o.img(b.mo || b.pc), alt = esc(b.alt || ''), L = href(b.link), none = !L || L === '#none';
    var tag = function (s) { return s ? '<img src="' + esc(s) + '" alt="' + alt + '">' : ''; };
    var v = { link: L || '#', auto_link: none ? '#mb-none' : L, link_target: b.target === 'blank' ? '_blank' : b.target === 'parent' ? '_parent' : '_self', pc_thumb_url: pc, m_thumb_url: m, alt: b.alt || '',
      color1: col(b.color, ''), color2: col(b.bg, ''), color3: col(b.btnColor, ''), color4: col(b.btnBg, ''), index: i || 0, cnt: (i || 0) + 1, group_name: g ? g.name : '' };
    var raw = { html: b.html || '', pc_thumb_tag: tag(pc), m_thumb_tag: tag(m) }, n, s, c, w;
    for (n = 1; n <= 10; n++) {
      s = (b.ts || {})[n] || {}; c = col(s.c, ''); w = (s.b ? 'font-weight:700;' : '') + famCss(s);
      v['text_font_' + n] = fam(s);
      raw['text_' + n] = esc(tx(b, n) || '').replace(/\n/g, '<br>');
      v['text_pc_size_' + n] = +s.pc || ''; v['text_m_size_' + n] = +s.m || '';
      v['text_pc_size_px_' + n] = +s.pc ? +s.pc + 'px' : ''; v['text_m_size_px_' + n] = +s.m ? +s.m + 'px' : '';
      v['text_color_' + n] = c; v['text_bold_' + n] = s.b ? 'bold' : '';
      v['text_pc_css_' + n] = (+s.pc ? 'font-size:' + +s.pc + 'px;' : '') + (c ? 'color:' + c + ';' : '') + w;
      v['text_m_css_' + n] = (+s.m ? 'font-size:' + +s.m + 'px;' : '') + (c ? 'color:' + c + ';' : '') + w;
      v['text_css_var_' + n] = (+s.pc ? '--txt-pc-size:' + +s.pc + 'px;' : '') + (+s.m ? '--txt-m-size:' + +s.m + 'px;' : '') + (c ? '--txt-color:' + c + ';' : '') + (s.b ? '--txt-weight:700;' : '');
    }
    for (n = 1; n <= 5; n++) { s = o.img((b.add || [])[n - 1]); v['add_img_url_' + n] = s; raw['add_img_tag_' + n] = tag(s); }
    // {#prd_…} 는 연결 상품을 받아 온 뒤에 채우므로 여기서는 그대로 둔다
    var out = tpl.replace(/\{#([a-z0-9_]+)\}/g, function (_, k) { return k.indexOf('prd_') === 0 ? _ : k in raw ? raw[k] : esc(v[k] == null ? '' : v[k]); });
    if (none) out = out.replace(/<a\b[^>]*#mb-none[^>]*>([\s\S]*?)<\/a>/g, '$1');
    return bTag(out, b);
  };
  function digits(s) { return +String(s == null ? '' : s).replace(/[^0-9]/g, '') || 0; }
  function rate(p) { var a = digits(p.price), b = digits(p.sale); return a && b && b < a ? Math.round((a - b) / a * 100) : 0; }
  MB.rate = rate;
  // 연결 상품 한 개를 mb-product 틀에 채우기. p = MB.products 가 돌려준 상품
  MB.fillPrd = function (tpl, p, i) {
    var r = rate(p), a = digits(p.price), b = digits(p.sale) || a, sold = !!p.sold;
    var v = { prd_no: p.no || '', prd_name: p.name, prd_link: p.link, prd_img_url: p.img, prd_price: p.price, prd_retail_price: p.retail || '', prd_sale_price: p.sale || '',
      prd_max_price: a ? Math.max(a, b).toLocaleString('ko-KR') + '원' : '', prd_min_price: a ? Math.min(a, b).toLocaleString('ko-KR') + '원' : '', prd_discount_rate: r || '',
      prd_soldout: sold ? 'T' : 'F', prd_soldout_class: sold ? 'soldout' : '', prd_summary: p.sum || '', prd_simple: p.sum || '', prd_index: i || 0, prd_cnt: (i || 0) + 1 };
    var raw = { prd_img_tag: p.img ? '<img src="' + esc(p.img) + '" alt="' + esc(p.name) + '" loading="lazy">' : '', prd_soldout_tag: sold ? '<span class="mb-soldout">품절</span>' : '' };
    return tpl.replace(/\{#(prd_[a-z0-9_]+)\}/g, function (_, k) { return k in raw ? raw[k] : esc(v[k] == null ? '' : v[k]); }).replace(/\{#[a-z0-9_]+\}/g, '');
  };
  // 배너 틀 안의 mb-product 자리를 그 배너에 연결한 상품(최대 10개)으로 되풀이해 채운다
  MB.prdSlots = function (slot, bs, o) {
    [].forEach.call(slot.children, function (el, i) {
      var b = bs[i] || {}, ps = el.querySelectorAll('[mb-product]'); if (!ps.length) return;
      var nos = (b.prods || []).map(function (p) { return parseInt(p && p.no != null ? p.no : p, 10); }).filter(Boolean).slice(0, 10);
      [].forEach.call(ps, function (p) {
        var tp = p.outerHTML;
        if (!nos.length) { p.remove(); return; }
        p.hidden = true;
        MB.products('nos:' + nos.join(','), o).then(function (list) { if (!p.parentNode) return; p.insertAdjacentHTML('beforebegin', list.map(function (x, n) { return MB.fillPrd(tp, x, n); }).join('')); p.remove(); });
      });
    });
  };
  function ts(b, n, o) { var s = (b.ts || {})[n] || {}, z = +(o.mode === 'mo' ? s.m : s.pc); return (col(s.c, '') ? 'color:' + s.c + ';' : '') + (z ? 'font-size:' + z + 'px;' : '') + (s.b ? 'font-weight:700;' : '') + famCss(s); }
  function banner(b, o, first) {
    var src = o.img(o.mode === 'mo' ? (b.mo || b.pc) : (b.pc || b.mo));
    var h = o.preview ? '' : href(b.link), tag = h ? 'a' : 'div';
    var al = 'lcr'.indexOf(b.align) >= 0 && b.align ? b.align : 'c';
    var txt = (b.title ? '<strong class="mbx-t" style="' + ts(b, 1, o) + '">' + esc(b.title) + '</strong>' : '') +
      (b.sub ? '<span class="mbx-s" style="' + ts(b, 2, o) + '">' + esc(b.sub) + '</span>' : '') +
      more(b) +
      (b.btn ? '<em class="mbx-b" style="background:' + col(b.btnBg, '#1d2420') + ';color:' + col(b.btnColor, '#fff') + '">' + esc(b.btn) + '</em>' : '');
    if (b.html) txt += '<span class="mbx-h">' + b.html + '</span>';
    if (!src && !txt) return '';
    return '<' + tag + (h ? ' href="' + esc(h) + '"' + (b.target === 'blank' ? ' target="_blank" rel="noopener"' : b.target === 'parent' ? ' target="_parent"' : '') : '') + ' class="mbx-bn mbx-a' + al + (src ? ' mbx-img' : '') + (first ? ' mbx-on' : '') +
      '"' + (b.id ? ' data-mbb="' + esc(b.id) + '"' : '') + ' style="background-color:' + col(b.bg, 'transparent') + ';color:' + col(b.color, '#1d2420') + '">' +
      (src ? '<img src="' + esc(src) + '" alt="' + esc(b.alt || (txt ? '' : (b.title || ''))) + '"' + (first ? '' : ' loading="lazy"') + '>' : '') +
      (txt ? '<span class="mbx-x mbx-' + al + '">' + txt + '</span>' : '') + '</' + tag + '>';
  }

  // 배너 자리 하나를 HTML로. o = { mode:'pc'|'mo', img:이름→주소, preview:관리 화면 여부 }
  MB.html = function (g, o) {
    var bs = (g.banners || []).filter(MB.live);
    if (!bs.length) return '';
    var cls = 'mbx mbx-' + g.type + ' mbx-' + o.mode + (g.place === '메인' ? ' mbx-main' : '') + (g.type === 'grid' && bs.length > 2 ? ' mbx-n' + Math.min(bs.length, 4) : ''), id = ' data-mbg="' + esc(g.id) + '"';
    if (g.type === 'popup' || g.type === 'bpop') {
      var one = banner(bs[0], o, true);
      if (!one) return '';
      var foot = o.preview ? '<span>오늘 그만 보기</span><span>닫기</span>'
        : '<button type="button" data-mbx="today">오늘 그만 보기</button><button type="button" data-mbx="close">닫기</button>';
      return '<div class="' + cls + ' mbx-pop' + (g.type === 'bpop' ? ' mbx-bpop' : '') + (o.preview ? ' mbx-pv' : '') + '"' + id + ' role="dialog" aria-label="' + esc(g.name) + '">' + one + '<div class="mbx-pf">' + foot + '</div></div>';
    }
    if (g.type === 'video') {
      var vd = bs.map(function (b) {
        var v = yt(b.link);
        if (!v && !b.title && !b.sub) return '';
        return '<div class="mbx-vd"' + (b.id ? ' data-mbb="' + esc(b.id) + '"' : '') + ' style="color:' + col(b.color, '#1d2420') + '">' + (b.title ? '<strong class="mbx-t">' + esc(b.title) + '</strong>' : '') + (b.sub ? '<span class="mbx-s">' + esc(b.sub) + '</span>' : '') +
          (v ? '<div class="mbx-vf">' + (o.preview ? '<span>영상이 나오는 자리</span>' : '<iframe src="https://www.youtube-nocookie.com/embed/' + v + '" title="' + esc(b.alt || b.title || '영상') + '" loading="lazy" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe>') + '</div>' : '') + '</div>';
      }).join('');
      return vd ? '<div class="' + cls + '"' + id + '>' + vd + '</div>' : '';
    }
    if (g.type === 'quick' && o.preview) cls += ' mbx-pv';
    if (g.type === 'slide') {
      var at = (MB.at[g.id] || 0) % bs.length;
      var inner = bs.map(function (b, i) { return banner(b, o, i === at); }).join('');
      if (!inner) return '';
      var dots = bs.length > 1 ? '<div class="mbx-dots">' + bs.map(function (_, i) {
        return '<button type="button" class="mbx-dot' + (i === at ? ' mbx-on' : '') + '" data-n="' + i + '" aria-label="' + (i + 1) + '번째 슬라이드"></button>';
      }).join('') + '</div>' : '';
      return '<div class="' + cls + '"' + id + '>' + inner + dots + '</div>';
    }
    var body = bs.map(function (b) { return banner(b, o, true); }).join('');
    return body ? '<div class="' + cls + '"' + id + '>' + body + '</div>' : '';
  };

  MB.go = function (root, n) {
    var bn = root.querySelectorAll(':scope > .mbx-bn'), dots = root.querySelectorAll('.mbx-dot');
    if (!bn.length) return;
    n = ((n % bn.length) + bn.length) % bn.length;
    MB.at[root.getAttribute('data-mbg')] = n;
    for (var i = 0; i < bn.length; i++) {
      bn[i].classList.toggle('mbx-on', i === n);
      if (dots[i]) dots[i].classList.toggle('mbx-on', i === n);
    }
  };

  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('.mbx-dot,[data-mbx]') : null;
    if (!t) return;
    var root = t.closest('.mbx,.mbw');
    if (t.classList.contains('mbx-dot')) { e.preventDefault(); MB.go(root, +t.getAttribute('data-n')); root.setAttribute('data-touched', '1'); return; }
    if (t.getAttribute('data-mbx') === 'today') { try { localStorage.setItem('mbx-hide-' + root.getAttribute('data-mbg'), MB.today()); } catch (x) { } }
    root.remove();
  });

  // Full 배너: 사진이 세로로 길거나 정사각형이고 글이 있으면 사진 반 · 글 반으로 나눈다(화면 폭에 꽉 채우면 너무 커진다)
  function lum(c) { var m = /(\d+)[^\d]+(\d+)[^\d]+(\d+)/.exec(c || ''); return m ? (.299 * m[1] + .587 * m[2] + .114 * m[3]) / 255 : -1; }
  MB.fit = function (im) {
    var bn = im.parentElement, root = bn && bn.parentElement;
    if (!root || !root.classList || !root.classList.contains('mbx-full') || !bn.classList.contains('mbx-img') || !im.naturalWidth) return;
    var tall = im.naturalHeight / im.naturalWidth > .6 && !!bn.querySelector(':scope > .mbx-x');
    bn.classList.toggle('mbx-tall', tall);
    if (!tall) return;
    var cs = getComputedStyle(bn), a = lum(cs.color), b = lum(cs.backgroundColor);
    if (/rgba\(.*,\s*0\)$|transparent/.test(cs.backgroundColor)) b = 1;
    if (a >= 0 && b >= 0 && Math.abs(a - b) < .35) bn.style.color = b > .5 ? '#1d2420' : '#ffffff';   // 사진 위에 얹던 글 색이 바탕과 같으면 안 보인다
  };
  document.addEventListener('load', function (e) { var t = e.target; if (t && t.tagName === 'IMG' && t.parentElement && t.parentElement.classList.contains('mbx-bn')) MB.fit(t); }, true);

  function addCss() {
    if (document.getElementById('mbx-css')) return;
    var s = document.createElement('style'); s.id = 'mbx-css'; s.textContent = CSS; document.head.appendChild(s);
  }
  MB.addCss = addCss;

  // 에디터 위젯 모양. 휴대폰 모양은 화면 폭이 아니라 .mbw-mo 로 가른다(관리 화면 미리보기와 같이 쓰려고)
  CSS += '\n' + [
    '.mbw,.mbh,.mbf{box-sizing:border-box;clear:both;position:relative;line-height:1.5;word-break:keep-all;font-family:var(--mb-bf,inherit);text-align:left}',
    '.mbw *,.mbh *,.mbf *,.mbq *{box-sizing:border-box}.mbw img,.mbh img,.mbf img{max-width:100%;border:0;vertical-align:top}.mbw a,.mbh a,.mbf a{color:inherit;text-decoration:none}',
    '.mbw-in{width:100%;max-width:var(--mb-w,1200px);margin:0 auto;padding:0 20px}.mbw-mo .mbw-in{padding:0 16px}',
    '.mbw-hd{margin:0 0 28px}.mbw-mo .mbw-hd{margin-bottom:18px}.mbw-hd h2{margin:0;font-family:var(--mb-tf,inherit);line-height:1.3;letter-spacing:-.01em}.mbw-hd p{margin:6px 0 0;opacity:.7}',
    '.mbw-ph{display:grid;place-items:center;width:100%;height:100%;min-height:120px;background:#e6e9ec;color:#7c858e;font-size:13px}',
    '.mbw-empty{padding:40px 20px;text-align:center;background:#f3f4f6;color:#6b747d;border:1px dashed #b9c0c7;border-radius:8px}',
    '.mbw-off{opacity:.4}',
    '.mbw-car{position:relative}.mbw-tr{position:relative;display:flex;gap:var(--gap,0px);overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;-ms-overflow-style:none}.mbw-tr::-webkit-scrollbar{display:none}',
    '.mbw-it{flex:0 0 calc((100% - (var(--per,1) - 1)*var(--gap,0px))/var(--per,1));min-width:0;scroll-snap-align:start}',
    '.mbw-fade>.mbw-tr{display:grid;overflow:hidden}.mbw-fade>.mbw-tr>.mbw-it{grid-area:1/1;opacity:0;transition:opacity .6s;pointer-events:none}.mbw-fade>.mbw-tr>.mbw-it.on{opacity:1;pointer-events:auto}',
    '.mbw-ar{position:absolute;top:50%;transform:translateY(-50%);z-index:3;width:44px;height:44px;border:0;border-radius:50%;background:rgba(255,255,255,.85);color:#111;font-size:26px;line-height:1;cursor:pointer;box-shadow:0 1px 6px rgba(0,0,0,.15)}.mbw-prev{left:12px}.mbw-next{right:12px}',
    '.mbw-pg{position:absolute;left:0;right:0;bottom:14px;z-index:3;display:flex;justify-content:center;gap:6px;color:#fff;font-size:13px;text-shadow:0 0 4px rgba(0,0,0,.5)}',
    '.mbw-pg-dot button{width:24px;height:24px;padding:0;border:0;background:none;cursor:pointer}.mbw-pg-dot button:after{content:"";display:block;width:8px;height:8px;margin:auto;border-radius:50%;background:rgba(255,255,255,.55);box-shadow:0 0 2px rgba(0,0,0,.4)}.mbw-pg-dot button.on:after{background:#fff;width:10px;height:10px}',
    '.mbw-pg-bar{left:20%;right:20%;height:3px;background:rgba(255,255,255,.4);gap:0;justify-content:flex-start}.mbw-pg-bar i{display:block;height:100%;background:#fff;transition:width .4s}.mbw-pg-num{justify-content:flex-end;padding-right:20px;gap:4px}',
    '.mbw-sl{position:relative;display:block;overflow:hidden;height:100%}.mbw-md{display:block;position:relative;height:100%}.mbw-sl img{display:block;width:100%;height:auto}',
    '.mbw-fixh .mbw-sl{height:var(--sh)}.mbw-fixh .mbw-sl img{height:100%;object-fit:cover}.mbw-fixh .mbw-ph{min-height:0}',
    '.mbw-sl .mbw-ph{place-items:end center;padding-bottom:10px}.mbw-slide .mbw-ph{min-height:420px}.mbw-mo.mbw-slide .mbw-ph{min-height:360px}',
    '.mbw-ov{position:absolute;left:0;top:0;right:0;bottom:0;display:flex;flex-direction:column;gap:10px;padding:6% 8%}',
    '.mbw-t1{display:block;font-family:var(--mb-tf,inherit);font-size:21px;font-weight:700;line-height:1.3}.mbw-t2{display:block;font-size:16px}.mbw-t3{display:inline-block;font-style:normal;font-size:15px;padding:9px 20px;border:1px solid currentColor;border-radius:var(--mb-r,0)}',
    '.mbw-mo .mbw-t1{font-size:18px}.mbw-mo .mbw-t2{font-size:14px}.mbw-mo .mbw-t3{font-size:13px;padding:7px 14px}',
    '.mbw-slide .mbw-t1{font-size:34px}.mbw-mo.mbw-slide .mbw-t1{font-size:22px}',
    '.mbw-bgv{position:absolute;left:0;top:0;width:100%;height:100%;overflow:hidden}.mbw-bgv iframe{position:absolute;left:50%;top:50%;width:177.8vh;min-width:100%;height:56.3vw;min-height:100%;transform:translate(-50%,-50%);border:0;pointer-events:none}',
    '.mbw-play{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:54px;height:54px;border-radius:50%;background:rgba(0,0,0,.5);color:#fff;display:grid;place-items:center;font-size:18px;padding-left:3px}',
    '.mbw-cardc .mbw-sl{border-radius:max(var(--mb-r,0px),12px)}.mbw-sB{padding:24px 0!important}',
    '.mbw-ctr>.mbw-tr{padding:0 15%}.mbw-ctr>.mbw-tr>.mbw-it{flex-basis:100%;scroll-snap-align:center;transform:scale(.92);opacity:.55;transition:transform .4s,opacity .4s}.mbw-ctr>.mbw-tr>.mbw-it.on{transform:none;opacity:1}',
    '.mbw-exp>.mbw-tr{gap:10px;height:480px;overflow:hidden;padding:0 20px}.mbw-mo .mbw-exp>.mbw-tr{height:360px}.mbw-exp>.mbw-tr>.mbw-it{flex:1 1 0;transition:flex .5s}.mbw-exp>.mbw-tr>.mbw-it.on{flex:6 1 0}',
    '.mbw-exp .mbw-sl{border-radius:max(var(--mb-r,0px),12px)}.mbw-exp .mbw-sl img{height:100%;object-fit:cover}.mbw-exp .mbw-it:not(.on) .mbw-ov{display:none}',
    '.mbw-split{display:grid;grid-template-columns:1fr 1fr}.mbw-split .mbw-ov{position:static;padding:8%}.mbw-mo .mbw-split{grid-template-columns:1fr}',
    '.mbw-g{display:grid;gap:24px;align-items:stretch}.mbw-g11{grid-template-columns:1fr 1fr}.mbw-g12{grid-template-columns:1fr 2fr}.mbw-g14{grid-template-columns:1fr 3fr;align-items:center}',
    '.mbw-g>*{min-width:0}.mbw-rev>:first-child{order:2}.mbw-mo .mbw-g{grid-template-columns:1fr;gap:16px}.mbw-mo .mbw-rev>:first-child{order:0}.mbw-row+.mbw-row{margin-top:48px}.mbw-mo .mbw-row+.mbw-row{margin-top:28px}.mbw-sp{height:24px}',
    '.mbw-bn{position:relative;display:block;overflow:hidden;border-radius:var(--mb-r,0)}.mbw-bn>img{display:block;width:100%;height:auto}.mbw-tall>img,.mbw-vert>img{height:100%;object-fit:cover}.mbw-tall .mbw-ph{min-height:420px}.mbw-vert .mbw-ph{min-height:520px}.mbw-wide .mbw-ph{min-height:260px}',
    '.mbw-tx{display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:12px;padding:20px 4%;position:relative}.mbw-tx .mbw-t1{font-size:28px}.mbw-mo .mbw-tx .mbw-t1{font-size:21px}.mbw-cover{position:absolute;left:0;top:0;right:0;bottom:0}',
    '.mbw-grid{display:grid;grid-template-columns:repeat(var(--per,4),minmax(0,1fr));gap:var(--gap,24px) var(--gap,16px)}',
    '.mbw-pc{display:block}.mbw-pc.mbw-c{text-align:center}.mbw-pi{display:block;aspect-ratio:1/1;background:#eef0f2;overflow:hidden;border-radius:var(--mb-r,0)}.mbw-pi img{width:100%;height:100%;object-fit:cover;transition:transform .4s}.mbw-pc:hover .mbw-pi img{transform:scale(1.04)}',
    '.mbw-pn{display:block;margin-top:12px;font-size:14px}.mbw-pp{display:block;margin-top:4px;font-size:15px}.mbw-pp s{opacity:.5;font-size:13px}.mbw-pp s+b{color:var(--mb-sale,#d0342c)}',
    '.mbw-mini .mbw-pc{display:grid;grid-template-columns:48px 1fr;column-gap:10px;align-items:center;margin-top:8px}.mbw-mini .mbw-pi{grid-row:span 2}.mbw-mini .mbw-pn{margin:0;font-size:13px}.mbw-mini .mbw-pp{margin:0;font-size:13px}',
    '.mbw-mr{text-align:center;margin-top:28px}.mbw-more{display:inline-block;padding:11px 34px;border:1px solid var(--mb-btn,#1d2420);color:var(--mb-btn,#1d2420)!important;border-radius:var(--mb-r,0);font-size:14px}',
    '.mbw-lt h2{margin:0;font-family:var(--mb-tf,inherit);font-size:28px;line-height:1.3}.mbw-lt p{margin:8px 0 0;opacity:.7}.mbw-lt .mbw-mr{text-align:left;margin-top:20px}',
    '.mbw-cd{display:flex;justify-content:center;align-items:center;gap:12px;margin:0 auto 24px;padding:10px 20px;width:max-content;max-width:100%;background:var(--mb-main,#1d2420);color:#fff;border-radius:999px;font-size:14px}.mbw-cd b{font-size:18px;font-variant-numeric:tabular-nums}',
    '.mbw-tb{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-bottom:24px}.mbw-tb button{min-height:40px;padding:8px 18px;border:1px solid #d5d9dd;background:#fff;color:#333;border-radius:999px;font:inherit;cursor:pointer}.mbw-tb button.on{background:var(--mb-main,#1d2420);border-color:var(--mb-main,#1d2420);color:#fff}.mbw-tp{display:none}.mbw-tp.on{display:block}',
    '.mbw-band{display:flex;justify-content:center;align-items:center;gap:20px;padding:22px 20px;text-align:center}.mbw-bi img{max-height:64px;width:auto}.mbw-bt{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:6px 16px}.mbw-band .mbw-t3{padding:5px 14px}',
    '.mbw-itx,.mbw-icm,.mbw-pill{display:flex;gap:12px;overflow-x:auto;scrollbar-width:none}.mbw-itx{display:grid;grid-template-columns:repeat(var(--per,4),minmax(0,1fr));gap:16px}',
    '.mbw-itx .mbw-mi{display:flex;align-items:center;gap:14px;padding:18px;border:1px solid #e2e5e8;border-radius:max(var(--mb-r,0px),8px)}.mbw-ic{flex:none;width:48px;height:48px;border-radius:50%;overflow:hidden;display:block}.mbw-ic img{width:100%;height:100%;object-fit:cover}.mbw-ic .mbw-ph{min-height:0;font-size:10px}',
    '.mbw-ml b{display:block;font-weight:600}.mbw-ml small{display:block;opacity:.65;font-size:13px}',
    '.mbw-icm{justify-content:center}.mbw-mo .mbw-icm{justify-content:flex-start}.mbw-icm .mbw-mi{flex:none;width:92px;text-align:center}.mbw-icm .mbw-ic{width:72px;height:72px;margin:0 auto 8px}.mbw-icm .mbw-ml b{font-size:13px;font-weight:500}',
    '.mbw-pill{justify-content:center}.mbw-mo .mbw-pill{justify-content:flex-start}.mbw-pill.mbw-wrap{flex-wrap:wrap;justify-content:center}.mbw-pill .mbw-mi{flex:none;padding:10px 18px;border:1px solid #d5d9dd;border-radius:999px;background:#fff;color:#222}.mbw-pill .mbw-ml b{font-weight:500;font-size:14px}',
    '.mbw-bpop{position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:9985;width:min(560px,calc(100% - 32px));border-radius:999px;overflow:hidden;box-shadow:0 6px 24px rgba(0,0,0,.25)}.mbw-bpop.mbw-pv{position:sticky;margin:0 auto;left:auto;transform:none;bottom:12px}.mbw-bpop .mbw-band{padding:14px 52px 14px 24px}',
    '.mbw-x{position:absolute;right:8px;top:50%;transform:translateY(-50%);width:36px;height:36px;border:0;background:none;color:#fff;font-size:22px;line-height:36px;text-align:center;cursor:pointer}',
    '.mbw-rt{display:block;text-align:center}.mbw-ri{display:block;aspect-ratio:1/1;border-radius:max(var(--mb-r,0px),8px);overflow:hidden;background:#eef0f2;margin-bottom:14px}.mbw-ri img{width:100%;height:100%;object-fit:cover}.mbw-rt i{display:block;font-style:normal;font-size:12px;letter-spacing:.1em;color:var(--mb-sub,#8a6f4d);margin-bottom:4px}.mbw-rt .mbw-t1{font-size:17px}.mbw-rt .mbw-t2{font-size:14px;opacity:.75;margin-top:4px}',
    '.mbw-sq{position:relative;display:block;aspect-ratio:1/1;overflow:hidden;border-radius:var(--mb-r,0);background:#eef0f2;cursor:pointer}.mbw-sq img{width:100%;height:100%;object-fit:cover}.mbw-sq .mbw-ph{min-height:0}',
    '.mbw-txb{display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center;padding:10px 0}.mbw-txb .mbw-t1{font-size:32px}.mbw-mo .mbw-txb .mbw-t1{font-size:22px}',
    '.mbw-fx{display:block;position:relative;background-size:cover;background-position:center;background-attachment:fixed}.mbw-mo .mbw-fx{background-attachment:scroll}.mbw-fx .mbw-t1{font-size:34px}.mbw-mo .mbw-fx .mbw-t1{font-size:22px}',
    '.mbw-cap{display:block}.mbw-ci{display:block;aspect-ratio:4/3;overflow:hidden;border-radius:var(--mb-r,0);background:#eef0f2;margin-bottom:12px}.mbw-ci img{width:100%;height:100%;object-fit:cover}.mbw-ci .mbw-ph{min-height:0}.mbw-cap .mbw-t1{font-size:17px}.mbw-cap .mbw-t2{font-size:14px;opacity:.75;margin-top:2px}.mbw-cap .mbw-t3{margin-top:10px;font-size:13px;padding:6px 14px}',
    '.mbw-mqw{overflow:hidden}.mbw-mqt{display:flex;gap:48px;width:max-content;animation:mbw-mq var(--sec,30s) linear infinite}.mbw-mqw:hover .mbw-mqt{animation-play-state:paused}.mbw-mq{flex:none;display:flex;align-items:center;gap:12px;white-space:nowrap}.mbw-mq img{height:56px;width:auto}.mbw-mq b{font-size:20px;font-family:var(--mb-tf,inherit)}',
    '@keyframes mbw-mq{to{transform:translateX(-25%)}}@media(prefers-reduced-motion:reduce){.mbw-mqt{animation:none}}',
    '.mbw-nt{display:flex;align-items:center;gap:16px;padding:12px 18px;border:1px solid #e2e5e8;border-radius:max(var(--mb-r,0px),6px)}.mbw-nt>b{flex:none;font-size:13px;letter-spacing:.06em}.mbw-nl{flex:1;min-width:0;display:grid}.mbw-nl>*{grid-area:1/1;opacity:0;transform:translateY(8px);transition:opacity .4s,transform .4s;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;pointer-events:none}.mbw-nl>.on{opacity:1;transform:none;pointer-events:auto}',
    '.mbw-rc{display:block;padding:16px;border:1px solid #e2e5e8;border-radius:max(var(--mb-r,0px),8px);background:#fff;color:#222}.mbw-rc .mbw-ri{margin-bottom:12px}.mbw-rc small{display:block;font-size:12px;opacity:.65;margin-bottom:4px}.mbw-rc b{display:block;font-weight:500;font-size:14px;margin-top:4px}.mbw-rc time{display:block;font-size:12px;opacity:.55;margin-top:6px}.mbw-star{font-style:normal;color:#f2a600;font-size:13px;letter-spacing:1px}.mbw-star s{color:#d8dbde;text-decoration:none}',
    '.mbw-yt{position:relative;display:block;width:100%;overflow:hidden;background:#111;border-radius:var(--mb-r,0);cursor:pointer}.mbw-yt img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover}.mbw-yt iframe{position:absolute;left:0;top:0;width:100%;height:100%;border:0}.mbw-yt .mbw-ph{position:absolute;left:0;top:0;min-height:0}',
    '.mbw-vc{margin:8px 0 0;font-size:14px}.mbw-sh{border:2px solid transparent}.mbw-sh .mbw-yt{border-radius:max(var(--mb-r,0px),10px)}',
    '.mbw-modal{position:fixed;left:0;top:0;right:0;bottom:0;z-index:99999;background:rgba(0,0,0,.75);display:grid;place-items:center;padding:20px}.mbw-modal>div{position:relative;width:min(960px,100%);aspect-ratio:16/9;background:#000}.mbw-modal iframe{width:100%;height:100%;border:0}.mbw-modal button{position:absolute;right:0;top:-44px;width:44px;height:44px;border:0;background:none;color:#fff;font-size:28px;cursor:pointer}',
    '.mbw-strip{overflow:hidden}.mbw-st{display:flex;align-items:center;justify-content:center;padding:0 16px;font-size:13px;white-space:nowrap}.mbw-st b{font-weight:500}.mbw-strip .mbw-mqt{gap:0}.mbw-strip .mbw-st{padding:0 40px}',
    '.mbw-up>.mbw-car>.mbw-tr>.mbw-it{transform:translateY(100%);transition:transform .5s,opacity .5s}.mbw-up>.mbw-car>.mbw-tr>.mbw-it.on{transform:none}',
    '.mbw-html{overflow:hidden}.mbw-rvl{opacity:0;transition:opacity .7s,transform .7s}.mbw-rvl.mbw-rvu{transform:translateY(30px)}.mbw-rvl.mbw-in2{opacity:1;transform:none}',
    // 머리말
    '.mbh{background:#fff;color:#1d2420;z-index:900;width:100%}.mbh-fix-always{position:sticky;top:0}.mbh-fix-up{position:sticky;top:0;transition:transform .3s}.mbh-fix-up.mbh-hide{transform:translateY(-100%)}',
    '.mbh-in{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:8px 32px;min-height:var(--hh,80px);max-width:var(--mb-w,1200px);margin:0 auto;padding:0 20px}',
    '.mbh-w-wide .mbh-in,.mbf.mbh-w-wide .mbf-in{max-width:1600px}.mbh-w-fill .mbh-in,.mbh-w-full .mbh-in,.mbf.mbh-w-fill .mbf-in,.mbf.mbh-w-full .mbf-in{max-width:none}.mbh-w-full .mbh-in{padding:0 40px}',
    '.mbh-logo{display:inline-flex;align-items:center}.mbh-logo img{width:auto;max-width:none}.mbh-logo b{font-family:var(--mb-tf,inherit);letter-spacing:.02em}',
    '.mbh-nav{display:flex;align-items:center;min-width:0;overflow-x:auto;scrollbar-width:none;white-space:nowrap}.mbh-cats{display:contents}.mbh-nav a{padding:8px 0}.mbh-nav a:hover{color:var(--mb-main,#1d2420);opacity:.7}',
    '.mbh-ic{display:flex;align-items:center;justify-content:flex-end;position:relative}.mbh-i{position:relative;display:inline-flex;align-items:center;min-height:44px}.mbh-cnt{position:absolute;right:-8px;top:4px;min-width:16px;height:16px;padding:0 4px;border-radius:8px;background:var(--mb-sub,#8a6f4d);color:#fff;font-size:10px;font-style:normal;line-height:16px;text-align:center}',
    '.mbh-tip{position:absolute;top:100%;left:0;margin-top:-4px;padding:2px 8px;border-radius:10px;background:var(--mb-sub,#8a6f4d);color:#fff;font-size:11px;font-style:normal;white-space:nowrap}',
    '.mbh-ham{display:none;width:44px;height:44px;border:0;background:none;color:inherit;cursor:pointer;padding:10px}.mbh-ham.mbh-hampc,.mbh-mo .mbh-ham,.mbh-minimal .mbh-ham{display:inline-block}',
    '.mbh-menuCenter .mbh-nav{justify-content:center}.mbh-menuLeft .mbh-nav{justify-content:flex-start}',
    '.mbh-logoCenter .mbh-in{grid-template-columns:1fr auto 1fr}.mbh-logoCenter .mbh-nav{order:-1}.mbh-logoCenter .mbh-ham{order:-2}',
    '.mbh-two .mbh-in,.mbh-twoLeft .mbh-in{grid-template-columns:1fr auto 1fr;padding-top:10px;padding-bottom:6px}.mbh-two .mbh-logo{grid-column:2}.mbh-two .mbh-ic{grid-column:3}.mbh-two .mbh-nav,.mbh-twoLeft .mbh-nav{grid-column:1/-1;grid-row:2;justify-content:center;min-height:44px}',
    '.mbh-twoLeft .mbh-logo{grid-column:1}.mbh-twoLeft .mbh-ic{grid-column:3}.mbh-twoLeft .mbh-nav{justify-content:flex-start}',
    '.mbh-minimal .mbh-nav{display:none}.mbh-minimal .mbh-in{grid-template-columns:auto 1fr auto}.mbh-minimal .mbh-logo{justify-self:center}',
    '.mbh-capsule{background:none!important;padding:12px 16px 0}.mbh-capsule .mbh-in{background:#fff;border-radius:999px;box-shadow:0 2px 14px rgba(0,0,0,.12);padding:0 28px;min-height:calc(var(--hh,80px) - 16px)}',
    '.mbh-pc.mbh-side{position:fixed;left:0;top:0;bottom:0;width:220px;overflow:auto;border-right:1px solid #e6e8ea}.mbh-pc.mbh-side .mbh-in{display:flex;flex-direction:column;align-items:flex-start;gap:24px;padding:32px 24px}.mbh-pc.mbh-side .mbh-nav{flex-direction:column;align-items:flex-start;gap:12px!important;white-space:normal;overflow:visible}.mbh-pc.mbh-side .mbh-cats{display:flex;flex-direction:column;gap:12px}',
    '.mbh-mo .mbh-in{grid-template-columns:44px 1fr auto;gap:4px;padding:0 8px}.mbh-mo .mbh-nav{display:none}.mbh-mo .mbh-logo{justify-self:center;grid-column:auto}.mbh-mo .mbh-ic{grid-column:auto;gap:10px!important}.mbh-mo .mbh-i.mbh-off,.mbh-mo .mbh-tip{display:none}.mbh-mo.mbh-capsule .mbh-in{padding:0 8px}',
    '.mbh-sf{display:flex;flex-wrap:wrap;gap:8px;max-width:640px;margin:0 auto;padding:12px 20px 16px}.mbh-sf[hidden],.mbh-dr[hidden]{display:none}.mbh-sf input{flex:1;min-width:0;height:44px;padding:0 14px;border:1px solid #c9ced3;border-radius:max(var(--mb-r,0px),4px);font:inherit}.mbh-sf button{height:44px;padding:0 18px;border:0;background:var(--mb-btn,#1d2420);color:#fff;border-radius:max(var(--mb-r,0px),4px);font:inherit;cursor:pointer}',
    '.mbh-rc{flex-basis:100%;display:flex;flex-wrap:wrap;gap:6px;font-size:13px}.mbh-rc a{padding:4px 10px;border:1px solid #d5d9dd;border-radius:999px}',
    '.mbh-dr{position:fixed;left:0;top:0;bottom:0;z-index:9995;width:min(320px,86vw);background:#fff;color:#1d2420;padding:56px 24px 24px;overflow:auto;box-shadow:8px 0 30px rgba(0,0,0,.2)}.mbh-dr nav{display:flex;flex-direction:column}.mbh-dr .mbh-cats{display:flex;flex-direction:column}.mbh-dr a{padding:12px 0;border-bottom:1px solid #eceef0;font-size:16px}.mbh-dx{position:absolute;right:8px;top:8px;width:44px;height:44px;border:0;background:none;cursor:pointer;color:inherit}',
    '.mbh-pb{position:absolute;left:0;bottom:0;height:3px;width:0}',
    '.mbh-on{display:none!important}.mbh.mbh-logon .mbh-on{display:inline-flex!important}.mbh.mbh-logon .mbh-off{display:none!important}',
    // 바닥글 · 퀵메뉴 · 팝업
    '.mbf{background:#f6f6f4;color:#3a4047;padding:48px 0 32px}.mbf-in{max-width:var(--mb-w,1200px);margin:0 auto;padding:0 20px}.mbf-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:28px 32px}',
    '.mbf h3{margin:0 0 12px;font-family:var(--mb-tf,inherit);font-weight:700;color:#1d2420}.mbf-c p{margin:0 0 4px}.mbf-c>a{display:block;padding:3px 0}.mbf-tel{font-size:22px;font-weight:700;color:#1d2420!important;display:block;margin-bottom:6px}',
    '.mbf-sns{display:flex;flex-wrap:wrap;gap:8px}.mbf-sn{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-size:11px;background:#1d2420;color:#fff!important}.mbf-w .mbf-sn{background:#fff;color:#1d2420!important;border:1px solid #cfd3d7}',
    '.mbf-m{display:flex;flex-wrap:wrap;gap:8px 20px;margin-top:28px;padding-top:20px;border-top:1px solid rgba(0,0,0,.1);font-weight:600}.mbf-biz{margin-top:16px;opacity:.8}.mbf-biz summary{cursor:pointer;font-weight:600;min-height:32px}.mbf-lg{margin-bottom:24px}',
    '.mbf-csQuick .mbf-cs{grid-column:span 2}.mbf-csQuick .mbf-tel{font-size:28px}.mbf-wide .mbf-g{grid-template-columns:2fr repeat(auto-fit,minmax(140px,1fr))}.mbf-sitemap .mbf-g{padding-bottom:24px;border-bottom:1px solid rgba(0,0,0,.1)}.mbf-edit5 .mbf-g{grid-template-columns:repeat(5,1fr)}.mbf-edit5 h3{font-size:12px!important;letter-spacing:.12em;text-transform:uppercase}',
    '.mbf-mo{padding:32px 0 24px}.mbf-mo .mbf-g{grid-template-columns:1fr 1fr;gap:24px 16px}.mbf-mo .mbf-cs{grid-column:1/-1}',
    '.mbq{position:fixed;right:16px;z-index:9980;display:flex;flex-direction:column;gap:8px;align-items:flex-end}.mbq-pv{position:sticky;margin:0 16px 0 auto;width:max-content;right:auto}.mbq-b{display:block;width:56px;border-radius:14px;overflow:hidden;background:#fff;box-shadow:0 2px 10px rgba(0,0,0,.16);text-align:center;font-size:11px;color:#222!important}.mbq-b b{display:block;padding:10px 4px;font-weight:500}',
    '.mbq-t{width:44px;height:44px;border:1px solid #d5d9dd;border-radius:50%;background:#fff;color:#222;cursor:pointer;padding:9px}.mbq-r{display:flex;flex-direction:column;gap:6px}.mbq-r a{display:block;width:56px;height:56px;border-radius:10px;overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,.16)}.mbq-r img{width:100%;height:100%;object-fit:cover}',
    '.mbp{position:fixed;z-index:9990;width:340px;max-width:calc(100% - 32px);background:#fff;color:#1d2420;box-shadow:0 8px 30px rgba(0,0,0,.28);border-radius:max(var(--mb-r,0px),4px);overflow:hidden}.mbp-c{left:50%;top:50%;transform:translate(-50%,-50%)}.mbp-rb{right:24px;bottom:24px}.mbp-lb{left:24px;bottom:24px}',
    '.mbp-pv{position:absolute;z-index:6}.mbp-pv.mbp-c{top:120px;transform:translateX(-50%)}.mbp-pv.mbp-rb,.mbp-pv.mbp-lb{top:160px;bottom:auto}',
    '.mbp-b{display:block}.mbp-b img{display:block;width:100%;height:auto}.mbp-b .mbw-ph{min-height:300px}.mbp-t{display:block;padding:16px;text-align:center}.mbp-t .mbw-t1{font-size:16px}.mbp-t .mbw-t2{font-size:13px;margin-top:4px}.mbp .mbw-pg{bottom:8px;color:#fff}',
    '.mbp-f{display:flex;justify-content:space-between;border-top:1px solid #eceef0}.mbp-f button,.mbp-f span{border:0;background:none;padding:12px 14px;font:inherit;font-size:13px;color:#444;cursor:pointer;min-height:44px}',
    // v3.1: 슬라이드 비율 · 모서리 · 양옆, 아이콘 모양, 탭 모양, 할인율, 리뷰 요약 · 포토, 상세 알리미
    '.mbw-rat .mbw-sl{aspect-ratio:var(--sr);height:auto}.mbw-rat .mbw-md{position:absolute;left:0;top:0;width:100%;height:100%}.mbw-rat .mbw-sl img{height:100%;object-fit:cover}.mbw-rat .mbw-ph{min-height:0}',
    '.mbw-slr .mbw-sl{border-radius:var(--slr,0px)}.mbw-ctr>.mbw-tr{padding:0 var(--peek,15%)}.mbw-ctr.mbw-fx0>.mbw-tr>.mbw-it{transform:none;opacity:1}.mbw-ctr.mbw-fx1>.mbw-tr>.mbw-it{transform:none}',
    '.mbw-icm .mbw-mi{width:calc(var(--ic,72px) + 20px)}.mbw-icm .mbw-ic{width:var(--ic,72px);height:var(--ic,72px)}.mbw-ic-sq .mbw-ic{border-radius:22%}.mbw-ic-raw .mbw-ic{border-radius:0}.mbw-ic-raw .mbw-ic img{object-fit:contain}',
    '.mbw-tb-line{gap:0 24px;border-bottom:1px solid #e2e5e8}.mbw-tb-line button{border:0;border-bottom:2px solid transparent;border-radius:0;background:none;padding:8px 2px;margin-bottom:-1px}.mbw-tb-line button.on{background:none;color:var(--mb-main,#1d2420);border-bottom-color:var(--mb-main,#1d2420);font-weight:700}',
    '.mbw-tb-box{gap:0}.mbw-tb-box button{border-radius:0;margin-left:-1px}',
    '.mbw-cd svg{flex:none}.mbw-nopause:hover .mbw-mqt{animation-play-state:running}',
    '.mbw-pi{position:relative}.mbw-rate,.mbl-rate{position:absolute;left:8px;top:8px;z-index:2;padding:3px 8px;border-radius:999px;background:var(--mb-sale,#d0342c);color:#fff;font-size:12px;font-weight:700;font-style:normal;line-height:1.4}',
    '.mbw-rsum{display:flex;align-items:center;justify-content:center;gap:10px;margin:0 0 20px}.mbw-rsum b{font-size:28px;font-family:var(--mb-tf,inherit)}.mbw-rsum .mbw-star{font-size:18px}.mbw-rsum small{opacity:.6;font-size:13px}',
    '.mbw-rph .mbw-rpt{position:absolute;left:0;right:0;bottom:0;padding:14px 8px 6px;background:linear-gradient(transparent,rgba(0,0,0,.55));text-align:left}.mbw-rph .mbw-star s{color:rgba(255,255,255,.45)}',
    '.mbd{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;box-sizing:border-box;margin:0 0 8px;padding:11px 14px;border-radius:max(var(--mb-r,0px),8px);background:#f4f6f8;color:#1d2420;font-size:14px;line-height:1.4;text-align:left}.mbd svg{flex:none}.mbd b{font-weight:700}.mbd small{flex-basis:100%;opacity:.65;font-size:12px}',
    '.mbd-ship b,.mbd-dlv b{color:var(--mb-main,#1d2420)}.mbd-bar{flex-basis:100%;display:block;height:4px;border-radius:2px;background:#dfe3e8;overflow:hidden}.mbd-bar i{display:block;height:100%;background:var(--mb-main,#1d2420)}',
    '.mbd.mbd-timer{width:auto;max-width:none;justify-content:center;margin:0 0 8px;border-radius:max(var(--mb-r,0px),8px);background:var(--mb-sale,#d0342c);color:#fff}',
    '.mbd-tipw{text-align:center;margin:0 0 10px}.mbd-tip{--tb:var(--mb-sub,#8a6f4d);position:relative;display:inline-block;padding:6px 14px;border-radius:999px;background:var(--tb);color:#fff;font-size:13px;font-weight:600;animation:mbd-bob 1.6s ease-in-out infinite}.mbd-tip:after{content:"";position:absolute;left:50%;bottom:-5px;width:10px;height:10px;margin-left:-5px;background:var(--tb);transform:rotate(45deg)}',
    '@keyframes mbd-bob{50%{transform:translateY(-4px)}}@media(prefers-reduced-motion:reduce){.mbd-tip{animation:none}}',
    '.mbd-buy{position:fixed;left:0;right:0;bottom:0;z-index:9970;display:flex;align-items:center;gap:12px;box-sizing:border-box;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:#fff;box-shadow:0 -2px 14px rgba(0,0,0,.12);font-size:14px}.mbd-buy[hidden]{display:none}',
    '.mbd-buy span{flex:1;min-width:0}.mbd-buy b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500}.mbd-buy em{font-style:normal;font-weight:700}.mbd-has-bar .mbq{transform:translateY(-72px)}.mbd-buy button{flex:none;min-height:46px;padding:0 28px;border:0;border-radius:max(var(--mb-r,0px),6px);background:var(--mb-btn,#1d2420);color:#fff;font:inherit;font-weight:700;cursor:pointer}',
    '#prdDetail[data-mbfold=close]{overflow:hidden;position:relative}#prdDetail[data-mbfold=close]:after{content:"";position:absolute;left:0;right:0;bottom:0;height:120px;background:linear-gradient(transparent,#fff)}',
    '.mbd-fold{text-align:center;margin:12px 0 32px}.mbd-fold button{min-width:min(360px,90%);min-height:48px;border:1px solid var(--mb-btn,#1d2420);border-radius:max(var(--mb-r,0px),6px);background:#fff;color:var(--mb-btn,#1d2420);font:inherit;font-weight:600;cursor:pointer}',
    '.mbp-g{padding:20px;text-align:center}.mbp-g .mbw-t1{font-size:18px}.mbp-g p{margin:8px 0 0;font-size:14px;line-height:1.6}',
    // v3.2: 구매 인원 표시, 커스텀 옵션, 상세 레이아웃 · 썸네일, 리뷰 상세
    '.mbd.mbd-soc{flex-direction:column;align-items:flex-start;gap:4px}.mbd-soc>span{display:flex;align-items:center;gap:6px}.mbd-soc b{color:var(--mb-sale,#d0342c)}',
    '.mbd-minis{display:flex;flex-direction:column;gap:6px;margin:12px 0;box-sizing:border-box}.mbd-mini{display:flex;align-items:center;justify-content:space-between;gap:10px;box-sizing:border-box;min-height:40px;padding:9px 14px;border-radius:max(var(--mb-r,0px),6px);background:var(--mb-main,#1d2420);color:#fff;font-size:14px;line-height:1.4;text-decoration:none!important;text-align:left}.mbd-mini i{font-style:normal;opacity:.7}.mbd-mini-pill{border-radius:999px;padding-left:18px;padding-right:18px}.mbd-mini-line{background:none;border:1px solid var(--mb-main,#1d2420);color:var(--mb-main,#1d2420)}',
    '.mbd-opt{display:flex;flex-wrap:wrap;gap:8px;margin:2px 0 6px;box-sizing:border-box}.mbd-opt[hidden]{display:none}.mbd-opt button{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:40px;padding:8px 14px;border:1px solid #cfd4da;border-radius:max(var(--mb-r,0px),6px);background:#fff;color:#1d2420;font:inherit;font-size:14px;line-height:1.3;cursor:pointer}.mbd-opt-pill button{border-radius:999px}',
    '.mbd-opt button[aria-pressed=true]{border-color:var(--mb-main,#1d2420);box-shadow:inset 0 0 0 1px var(--mb-main,#1d2420);font-weight:700}.mbd-opt button:disabled{opacity:.45;cursor:not-allowed;text-decoration:line-through}.mbd-opt button:focus-visible{outline:2px solid #1d2420;outline-offset:2px}.mbd-opt .mbd-opt-im{padding:6px;border-radius:max(var(--mb-r,0px),6px)}.mbd-opt img{display:block;width:64px;height:64px;object-fit:cover;border-radius:4px}',
    'select.mbd-opt-hide{position:absolute!important;width:1px!important;height:1px!important;min-width:0!important;padding:0!important;border:0!important;opacity:0!important;pointer-events:none!important;overflow:hidden}',
    '.mbd-lay{display:grid;grid-template-columns:minmax(0,1fr) minmax(380px,34%);gap:48px;align-items:start;box-sizing:border-box;clear:both}.mbd-lay-l{min-width:0}.mbd-lay-r{position:sticky;top:16px;max-height:calc(100vh - 32px);overflow:hidden auto;box-sizing:border-box;min-width:0}.mbd-lay-r .action_button,.mbd-lay-r .ec-base-button{flex-wrap:wrap}.mbd-lay-info .mbd-lay-l .prdImg,.mbd-lay-info .mbd-lay-l .keyImg,.mbd-lay-info .mbd-lay-l .prdImg .thumbnail{width:100%!important;max-width:none!important;height:auto!important;float:none!important}.mbd-lay-info .mbd-lay-l img.BigImage{width:100%!important;height:auto!important;max-width:none!important}.mbd-lay-gone{display:none!important}',
    '.mbd-lay .infoArea,.mbd-lay .imgArea,.mbd-lay .xans-product-image,.mbd-lay .xans-product-additional{float:none!important;width:auto!important;max-width:none!important;margin-left:0!important;margin-right:0!important;padding-left:0!important;padding-right:0!important}.mbd-lay-info .mbd-lay-l>.xans-product-additional{margin-top:40px!important}',
    '.mbd-lay-buy .mbd-lay-r{padding:20px;border:1px solid #e3e6ea;border-radius:max(var(--mb-r,0px),10px);background:#fff}.mbd-lay-h{margin:0 0 14px}.mbd-lay-h b{display:block;font-size:16px;line-height:1.4}.mbd-lay-h em{display:block;margin-top:4px;font-style:normal;font-weight:700;font-size:18px}.mbd-lay-buy .mbd-lay-r table{width:100%!important}',
    '.mbd-th{display:flex!important;gap:12px;align-items:flex-start}.mbd-th>.prdImg,.mbd-th>.keyImg,.mbd-th>.thumbnail{flex:1 1 auto;min-width:0;width:auto!important;float:none!important;margin:0!important}.mbd-th>.xans-product-addimage{flex:0 0 76px;width:76px!important;float:none!important;margin:0!important;padding:0!important;position:static!important}',
    '.mbd-th .xans-product-addimage .inner{width:auto!important;margin:0!important;overflow:visible!important}.mbd-th .xans-product-addimage ul{display:flex!important;flex-direction:column;gap:8px;margin:0!important;padding:0!important;width:auto!important;transform:none!important}.mbd-th .xans-product-addimage li{width:76px!important;height:auto!important;float:none!important;margin:0!important;padding:0!important;list-style:none}.mbd-th .xans-product-addimage img{display:block;width:100%!important;height:auto!important}',
    '.mbd-th-l{flex-direction:row-reverse}.mbd-th-b{flex-direction:column}.mbd-th-b>.prdImg,.mbd-th-b>.keyImg,.mbd-th-b>.thumbnail{width:100%!important}.mbd-th-b>.xans-product-addimage{flex:none;width:100%!important}.mbd-th-b .xans-product-addimage ul{flex-direction:row;flex-wrap:wrap}',
    '.mbd-th-two>*:not(.mbd-two){display:none!important}.mbd-two{display:grid;grid-template-columns:1fr 1fr;gap:10px}.mbd-two img{display:block;width:100%;height:auto;border-radius:var(--mb-r,0)}',
    '.mbd-galon>*:not(.mbd-gal){display:none!important}.mbd-gal{position:relative}.mbd-gal-t{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch}.mbd-gal-t::-webkit-scrollbar{display:none}.mbd-gal-t img{flex:0 0 100%;width:100%;height:auto;scroll-snap-align:center;object-fit:contain}',
    '.mbd-gal-n{position:absolute;right:12px;bottom:12px;padding:3px 10px;border-radius:999px;background:rgba(0,0,0,.55);color:#fff;font-size:12px}.mbd-gal-d{position:absolute;left:0;right:0;bottom:10px;display:flex;justify-content:center;gap:6px}.mbd-gal-d i{width:7px;height:7px;border-radius:50%;background:rgba(0,0,0,.25)}.mbd-gal-d i.on{background:var(--mb-main,#1d2420)}',
    '.mbd-gal-s{display:flex;gap:6px;overflow-x:auto;padding:8px 12px}.mbd-gal-s button{flex:0 0 56px;height:56px;padding:0;border:1px solid #dfe3e8;border-radius:4px;background:#fff;overflow:hidden;cursor:pointer}.mbd-gal-s button.on{border-color:var(--mb-main,#1d2420);box-shadow:inset 0 0 0 1px var(--mb-main,#1d2420)}.mbd-gal-s img{width:100%;height:100%;object-fit:cover}',
    '.mbr-card .xans-board-read{max-width:860px;margin:0 auto 24px!important;padding:28px!important;border:1px solid #e3e6ea!important;border-radius:max(var(--mb-r,0px),14px);background:#fff;box-sizing:border-box}.mbr-card .xans-board-read table,.mbr-card .xans-board-read th,.mbr-card .xans-board-read td,.mbr-card .xans-board-read .ec-base-table,.mbr-card .xans-board-read .head{border-color:transparent!important}.mbr-card .xans-board-read .head h2,.mbr-card .xans-board-read .head h3{font-size:22px;line-height:1.4}',
    '.mbr-wide .xans-board-read{max-width:760px;margin-left:auto!important;margin-right:auto!important}.mbr-wide .xans-board-read .detail{font-size:16px;line-height:1.85}.mbr-wide .xans-board-read .detail img{display:block;width:100%!important;height:auto!important;margin:18px auto;border-radius:var(--mb-r,0)}',
    '.mbr-img .xans-board-read .detail img{max-width:100%!important;height:auto!important}.mbr-nometa .xans-board-read .etcArea,.mbr-x{display:none!important}.mbr-noprod .xans-board-product,.mbr-noprod .xans-board-read .prdInfo{display:none!important}',
    '.mb-soldout{display:inline-block;padding:1px 6px;border-radius:3px;background:#8a9099;color:#fff;font-size:11px}',
    '.mbw-ar:focus-visible,.mbw-pg button:focus-visible,.mbw-tb button:focus-visible,.mbw-yt:focus-visible,.mbw-sq:focus-visible,.mbh a:focus-visible,.mbh button:focus-visible,.mbq-t:focus-visible,.mbp-f button:focus-visible{outline:2px solid #1d2420;outline-offset:2px}'
  ].join('\n');
  MB.css = CSS;

  // ───── 에디터: 위젯·상단·하단·팝업 그리기 (관리 화면 미리보기와 쇼핑몰이 같이 쓴다) ─────
  // o = { mode:'pc'|'mo', img:이름→주소, preview:관리 화면 여부, ed:에디터 자료, get:주소→글(Promise), at:{위젯id:보여 줄 번호} }
  var D0 = { gapPcT: 70, gapPcB: 70, gapMoT: 40, gapMoB: 40, titleAlign: 'c', prodAlign: 'l', tPc: 26, tMo: 20, tB: true, tI: false, sPc: 14, sMo: 13, sB: false, sI: false, tC: '', sC: '', rate: false };
  function dz(o) { var d = (((o.ed || {}).pages || {}).main || {}).design || {}, r = {}; for (var k in D0) r[k] = d[k] == null ? D0[k] : d[k]; return r; }
  function sty(st, mode) { st = st || {}; var c = ''; if (col(st.c, '')) c += 'color:' + st.c + ';'; var z = +(mode === 'mo' ? st.m : st.pc); if (z) c += 'font-size:' + z + 'px;'; if (st.b) c += 'font-weight:700;'; return c + famCss(st); }
  function nl(s) { return esc(s).replace(/\n/g, '<br>'); }
  function its(w) { return (w.items || []).filter(MB.live); }
  function ph(o, t) { return o.preview ? '<span class="mbw-ph">' + esc(t || '이미지') + '</span>' : ''; }
  function pic(b, o, eager) { var s = o.img(o.mode === 'mo' ? (b.mo || b.pc) : (b.pc || b.mo)); return s ? '<img src="' + esc(s) + '" alt="' + esc(b.alt || '') + '"' + (eager ? '' : ' loading="lazy"') + '>' : ''; }
  function lk(b, o, cls, inner, extra) {
    var h = o.preview ? '' : href(b.link);
    return h ? '<a class="' + cls + '" href="' + esc(h) + '"' + (b.target === 'blank' ? ' target="_blank" rel="noopener"' : b.target === 'parent' ? ' target="_parent"' : '') + (extra || '') + '>' + inner + '</a>'
      : '<div class="' + cls + '"' + (extra || '') + '>' + inner + '</div>';
  }
  function txts(b, o) {
    var s = b.ts || {};
    return (b.title ? '<strong class="mbw-t1" style="' + sty(s[1], o.mode) + '">' + nl(b.title) + '</strong>' : '') +
      (b.sub ? '<span class="mbw-t2" style="' + sty(s[2], o.mode) + '">' + nl(b.sub) + '</span>' : '') +
      (b.btn ? '<em class="mbw-t3" style="' + sty(s[3], o.mode) + '">' + esc(b.btn) + '</em>' : '');
  }
  var FX = { left: 'flex-start', center: 'center', right: 'flex-end', top: 'flex-start', bottom: 'flex-end' };
  function posCss(b, o) {
    var p = String((o.mode === 'mo' ? (b.posMo || b.pos) : b.pos) || 'center').split('-'), h = FX[p[0]] ? p[0] : 'center', v = p[1] || 'center';
    return 'align-items:' + FX[h] + ';text-align:' + h + ';justify-content:' + (FX[v] || 'center') + ';';
  }
  function vid(u) {
    var y = yt(u); if (y) return 'https://www.youtube-nocookie.com/embed/' + y + '?autoplay=1&mute=1&loop=1&playlist=' + y + '&controls=0&playsinline=1&rel=0';
    var v = /vimeo\.com\/(?:video\/)?(\d+)/.exec(String(u || '')); return v ? 'https://player.vimeo.com/video/' + v[1] + '?background=1' : '';
  }
  function ytBox(u, o, title, ratio) {
    var y = yt(u); if (!y) return o.preview ? '<div class="mbw-yt" style="aspect-ratio:' + (ratio || '16/9') + '"><span class="mbw-ph">영상 주소를 넣어 주세요</span></div>' : '';
    return '<div class="mbw-yt" style="aspect-ratio:' + (ratio || '16/9') + '" data-yt="' + y + '" role="button" tabindex="0" aria-label="' + esc(title || '영상') + ' 재생"><img src="https://i.ytimg.com/vi/' + y + '/hqdefault.jpg" alt="" loading="lazy"><span class="mbw-play">▶</span></div>';
  }
  function sec(w, o, inner, opt) {
    opt = opt || {};
    var d = dz(o), mo = o.mode === 'mo', st = w.st || {}, pt, pb, hd = '';
    var away = (w.dev === 'pc' || w.dev === 'mo') && w.dev !== o.mode;   // 노출 위치: PC만 · 모바일만
    if (away && !o.preview) return '';
    if (w.pad === 'custom') { pt = mo ? w.padMoT : w.padPcT; pb = mo ? w.padMoB : w.padPcB; }
    else if (opt.flush) pt = pb = 0;
    else { pt = mo ? d.gapMoT : d.gapPcT; pb = mo ? d.gapMoB : d.gapPcB; }
    var tal = w.tal || d.titleAlign;
    if (!opt.noHead && (w.title || w.sub)) hd = '<div class="mbw-hd" style="text-align:' + (tal === 'l' ? 'left' : tal === 'r' ? 'right' : 'center') + '">' +
      (w.title ? '<h2 style="font-size:' + (mo ? d.tMo : d.tPc) + 'px;font-weight:' + (d.tB ? 700 : 400) + ';font-style:' + (d.tI ? 'italic' : 'normal') + ';' + (col(d.tC, '') ? 'color:' + d.tC + ';' : '') + sty(st.title, o.mode) + '">' + nl(w.title) + '</h2>' : '') +
      (w.sub ? '<p style="font-size:' + (mo ? d.sMo : d.sPc) + 'px;font-weight:' + (d.sB ? 700 : 400) + ';font-style:' + (d.sI ? 'italic' : 'normal') + ';' + (col(d.sC, '') ? 'color:' + d.sC + ';opacity:1;' : '') + sty(st.sub, o.mode) + '">' + nl(w.sub) + '</p>' : '') + '</div>';
    return '<section class="mbw mbw-' + o.mode + ' mbw-t-' + w.type + (opt.cls ? ' ' + opt.cls : '') + (w.on === false || away ? ' mbw-off' : '') + '" data-mbw="' + esc(w.id) + '" style="' + (col(w.bg, '') ? 'background:' + w.bg + ';' : '') + 'padding:' + (+pt || 0) + 'px 0 ' + (+pb || 0) + 'px">' +
      (opt.full ? (hd ? '<div class="mbw-in">' + hd + '</div>' : '') + inner : '<div class="mbw-in">' + hd + inner + '</div>') + '</section>';
  }
  function empty(w, o, t) { return o.preview ? sec(w, o, '<div class="mbw-empty">' + esc(t) + '</div>') : ''; }
  // 가로로 넘기는 틀. opt = { per, gap, auto(초), fx:'fade'|'slide', pager:'num'|'bar'|'dot'|'none', arrows, cls, at }
  function car(items, opt) {
    opt = opt || {};
    if (!items.length) return '';
    var n = items.length, at = Math.min(+opt.at || 0, n - 1);
    return '<div class="mbw-car ' + (opt.cls || '') + (opt.fx === 'fade' ? ' mbw-fade' : '') + '" data-auto="' + (+opt.auto || 0) + '" data-at="' + at + '" style="--per:' + (opt.per || 1) + ';--gap:' + (opt.gap || 0) + 'px"><div class="mbw-tr">' +
      items.map(function (h, i) { return '<div class="mbw-it' + (i === at ? ' on' : '') + '">' + h + '</div>'; }).join('') + '</div>' +
      (opt.arrows && n > (opt.per || 1) ? '<button type="button" class="mbw-ar mbw-prev" aria-label="이전">‹</button><button type="button" class="mbw-ar mbw-next" aria-label="다음">›</button>' : '') +
      (opt.pager && opt.pager !== 'none' && n > 1 ? '<div class="mbw-pg mbw-pg-' + opt.pager + '">' + (opt.pager === 'num' ? '<b>' + (at + 1) + '</b> / ' + n : opt.pager === 'bar' ? '<i style="width:' + (100 * (at + 1) / n) + '%"></i>'
        : items.map(function (_, i) { return '<button type="button" data-n="' + i + '" class="' + (i === at ? 'on' : '') + '" aria-label="' + (i + 1) + '번"></button>'; }).join('')) + '</div>' : '') + '</div>';
  }
  function pv(n, o, a, b, t) { return o.mode === 'mo' ? (+b || 2) : o.tab && +t ? +t : (+a || n); }
  function psrc(x) { return x.pnos ? 'nos:' + String(x.pnos).replace(/[^0-9,]/g, '') : (x.pk === 'cate' ? 'cate:' : 'main:') + (parseInt(x.pv, 10) || 1); }
  // 상품 자리. 자료는 MB.bind 가 받아서 채운다
  function pl(x, o, opt) {
    opt = opt || {};
    return '<div class="mbw-pl" data-mbp="' + esc(psrc(x)) + '" data-max="' + Math.min(100, +opt.max || +x.max || 8) + '" data-per="' + (opt.per || 4) + '" data-auto="' + (+opt.auto || 0) + '"' + (opt.grid ? ' data-grid="1"' : '') + ' data-al="' + (opt.al || '') + '"' + (x.promoOnly && !x.pnos ? ' data-promo="1"' : '') + '></div>';
  }
  function more(w, o) { return w.more ? '<div class="mbw-mr"><a class="mbw-more" href="' + esc(o.preview ? '#' : (href(w.moreLink) || '#')) + '">더보기</a></div>' : ''; }
  function pal(w, o) { var a = w.pal && w.pal !== 'd' ? w.pal : dz(o).prodAlign; return a === 'c' ? 'c' : 'l'; }

  var CLOCK = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
  var R = MB.R = {};
  function slideItem(b, o, split) {
    var v = vid(b.video), img = pic(b, o, true) || ph(o, 'PC 1920 × 610 · 모바일 720');
    var media = v && !o.preview ? '<span class="mbw-bgv">' + img + '<iframe src="' + esc(v) + '" allow="autoplay; encrypted-media" title="" tabindex="-1"></iframe></span>' : img + (v ? '<span class="mbw-play">▶</span>' : '');
    var t = txts(b, o), css = (col(b.bg, '') ? 'background:' + b.bg + ';' : '') + (col(b.color, '') ? 'color:' + b.color + ';' : '');
    return lk(b, o, 'mbw-sl' + (split ? ' mbw-split' : ''), '<span class="mbw-md">' + media + '</span>' + (t ? '<span class="mbw-ov" style="' + posCss(b, o) + '">' + t + '</span>' : ''), ' style="' + css + '"' + (b.white ? ' data-white="1"' : ''));
  }
  function slide(v) {
    return function (w, o) {
      var bs = its(w); if (!bs.length) return empty(w, o, '슬라이드 이미지를 추가해 주세요');
      var mo = o.mode === 'mo', hv = w.h || (v === 'D' ? 'full' : ''), h = hv === '80' ? (o.preview ? '520px' : '80vh') : hv === 'full' ? (o.preview ? '650px' : '100vh') : '';
      var opt = { auto: w.auto == null ? 3 : w.auto, fx: w.fx || 'fade', pager: w.pager || 'dot', arrows: w.arrows !== false && !mo, at: (o.at || {})[w.id] };
      if (v === 'B') { opt.per = mo ? 1.2 : 3; opt.gap = 16; opt.fx = 'slide'; opt.cls = 'mbw-cardc'; }
      if (v === 'C') { opt.fx = 'slide'; opt.cls = 'mbw-ctr' + (w.sideFx === 'none' ? ' mbw-fx0' : w.sideFx === 'dim' ? ' mbw-fx1' : ''); }
      if (v === 'F') { opt.fx = 'slide'; opt.cls = 'mbw-exp'; opt.pager = 'none'; opt.arrows = false; }
      // 비율(16/9 · 1/1 · 4/5 · 9/16)을 고르면 높이 설정보다 먼저 따른다. 2단 분할형 · 카드 확대형은 제외
      var rat = /^\d+\/\d+$/.test(w.ratio || '') && v !== 'E' && v !== 'F' ? w.ratio : '';
      if (rat) h = '';
      var vars = (h ? '--sh:' + h + ';' : '') + (rat ? '--sr:' + rat + ';' : '') + (w.rad != null && w.rad !== '' ? '--slr:' + (+w.rad || 0) + 'px;' : '') + (v === 'C' && +w.peek ? '--peek:' + Math.min(30, +w.peek) + '%;' : '');
      return sec(w, o, '<div class="mbw-slw"' + (vars ? ' style="' + vars + '"' : '') + '>' + car(bs.map(function (b) { return slideItem(b, o, v === 'E'); }), opt) + '</div>',
        { flush: 1, full: v !== 'B', noHead: 1, cls: 'mbw-slide mbw-s' + v + (h ? ' mbw-fixh' : '') + (rat ? ' mbw-rat' : '') + (w.rad != null && w.rad !== '' ? ' mbw-slr' : '') + (w.overlap ? ' mbw-overlap' : '') });
    };
  }
  'ABCDEF'.split('').forEach(function (v) { R['slide' + v] = slide(v); });

  // 상품
  R.prod = function (w, o) {
    return sec(w, o, pl(w, o, { per: pv(4, o, w.perPc, w.perMo, w.perTb), auto: w.auto, grid: w.view === 'grid', al: pal(w, o) }) + more(w, o));
  };
  R.prodLeft = function (w, o) {
    var d = '<div class="mbw-lt"><h2>' + nl(w.title) + '</h2>' + (w.sub ? '<p>' + nl(w.sub) + '</p>' : '') + more(w, o) + '</div>';
    return sec(w, o, '<div class="mbw-g mbw-g14">' + d + pl(w, o, { per: pv(3, o, w.perPc, w.perMo, w.perTb), auto: w.auto, al: pal(w, o) }) + '</div>', { noHead: 1 });
  };
  function bn(b, o, cls, hint) { return lk(b, o, 'mbw-bn ' + (cls || ''), (pic(b, o) || ph(o, hint)) + ((b.title || b.sub || b.btn) ? '<span class="mbw-ov" style="' + posCss(b, o) + (col(b.color, '') ? 'color:' + b.color : '') + '">' + txts(b, o) + '</span>' : ''), col(b.bg, '') ? ' style="background:' + b.bg + '"' : ''); }
  R.imgProd = function (w, o) {
    var b = its(w)[0] || {};
    return sec(w, o, '<div class="mbw-g mbw-g11' + (w.side === 'r' ? ' mbw-rev' : '') + '">' + bn(b, o, 'mbw-tall', '이미지') + pl(w, o, { per: 2, max: w.max || 4, grid: 1, al: pal(w, o) }) + '</div>');
  };
  R.brand = function (w, o) {
    var b = its(w)[0] || {};
    return sec(w, o, bn(b, o, 'mbw-wide', '배너 이미지') + '<div class="mbw-sp"></div>' + pl(w, o, { per: pv(4, o, w.perPc, w.perMo), auto: w.auto, al: pal(w, o) }) + more(w, o));
  };
  R.vban4 = function (w, o) {
    var b = its(w)[0] || {};
    return sec(w, o, '<div class="mbw-g mbw-g12' + (w.side === 'r' ? ' mbw-rev' : '') + '">' + bn(b, o, 'mbw-vert', '세로 배너') + pl(w, o, { per: o.mode === 'mo' ? 2 : 4, max: 4, grid: 1, al: pal(w, o) }) + '</div>');
  };
  R.lineup = function (w, o) {
    var bs = its(w); if (!bs.length) return empty(w, o, '배너를 추가해 주세요');
    return sec(w, o, bs.map(function (b, i) { return '<div class="mbw-g mbw-g11 mbw-row' + (i % 2 ? ' mbw-rev' : '') + '">' + bn(b, o, 'mbw-tall', '배너') + pl(b, o, { per: 2, max: 4, grid: 1, al: pal(w, o) }) + '</div>'; }).join(''));
  };
  R.vidProd = function (w, o) {
    return sec(w, o, '<div class="mbw-g mbw-g11' + (w.side === 'r' ? ' mbw-rev' : '') + '">' + ytBox(w.video, o, w.title) + pl(w, o, { per: 2, max: w.max || 4, grid: 1, al: pal(w, o) }) + '</div>');
  };
  R.time = function (w, o) {
    var ended = w.end && new Date(String(w.end).length === 10 ? w.end + 'T23:59:59' : w.end).getTime() < Date.now();
    if (w.hideEnd && ended && !o.preview) return '';   // 세일이 끝나면 위젯째 숨김
    var cd = '<div class="mbw-cd" data-end="' + esc(w.end || '') + '"' + (w.hideEnd && !o.preview ? ' data-hide="1"' : '') + ' style="' + (col(w.tc, '') ? 'background:' + w.tc + ';' : '') + (col(w.tcText, '') ? 'color:' + w.tcText : '') + '">' + (w.clock === false ? '' : CLOCK) + '<span>' + esc(w.cdText || '남은 시간') + '</span><b>00일 00:00:00</b></div>';
    return sec(w, o, cd + pl(w, o, { per: pv(4, o, w.perPc, w.perMo, w.perTb), auto: w.auto, al: pal(w, o) }) + more(w, o));
  };
  R.tabs = function (w, o) {
    var bs = its(w); if (!bs.length) return empty(w, o, '탭을 추가해 주세요');
    var at = Math.min((o.at || {})[w.id] || 0, bs.length - 1), mo = o.mode === 'mo';
    return sec(w, o, '<div class="mbw-tabs"' + (+w.auto && !o.preview ? ' data-auto="' + +w.auto + '"' : '') + '><div class="mbw-tb' + (w.tabStyle === 'line' || w.tabStyle === 'box' ? ' mbw-tb-' + w.tabStyle : '') + '" role="tablist">' + bs.map(function (b, i) { return '<button type="button" role="tab" class="' + (i === at ? 'on' : '') + '" data-n="' + i + '">' + esc(b.title || '탭 ' + (i + 1)) + '</button>'; }).join('') + '</div>' +
      bs.map(function (b, i) {
        var has = b.pc || b.mo, ban = has ? bn({ pc: b.pc, mo: b.mo, alt: b.alt, link: b.link, target: b.target }, o, w.lb ? 'mbw-tall' : 'mbw-wide') : '';
        // 탭 왼쪽 배너: 배너를 왼쪽에 세우고 상품을 오른쪽 격자로
        return '<div class="mbw-tp' + (i === at ? ' on' : '') + '">' + (w.lb && has ? '<div class="mbw-g mbw-g12">' + ban + pl(b, o, { per: mo ? 2 : 3, max: 6, grid: 1, al: pal(w, o) }) + '</div>'
          : (has ? ban + '<div class="mbw-sp"></div>' : '') + pl(b, o, { per: pv(4, o, w.perPc, w.perMo, w.perTb), al: pal(w, o) })) + '</div>';
      }).join('') + '</div>');
  };

  // 배너
  R.imgText = function (w, o) {
    var bs = its(w); if (!bs.length) return empty(w, o, '배너를 추가해 주세요');
    return sec(w, o, bs.map(function (b, i) {
      return '<div class="mbw-g mbw-g11 mbw-row' + ((w.side === 'r') !== (i % 2 === 1) ? ' mbw-rev' : '') + '">' + lk(b, o, 'mbw-bn', pic(b, o) || ph(o)) + '<div class="mbw-tx" style="' + (col(b.color, '') ? 'color:' + b.color : '') + '">' + txts(b, o) + '</div></div>';
    }).join(''));
  };
  R.band = function (w, o) {
    var bs = its(w); if (!bs.length) return empty(w, o, '배너를 추가해 주세요');
    return sec(w, o, bs.map(function (b) { return lk(b, o, 'mbw-band', (pic(b, o) ? '<span class="mbw-bi">' + pic(b, o) + '</span>' : '') + '<span class="mbw-bt">' + txts(b, o) + '</span>', ' style="background:' + col(b.bg, 'var(--mb-main)') + ';color:' + col(b.color, '#fff') + '"'); }).join(''), { flush: 1, full: 1, noHead: 1 });
  };
  function menu(cls, hint) {
    return function (w, o) {
      var bs = its(w); if (!bs.length) return empty(w, o, '메뉴 항목을 추가해 주세요');
      var ic = +(o.mode === 'mo' ? w.icMo : w.icPc), shp = cls === 'mbw-icm' && (w.shape === 'sq' || w.shape === 'raw') ? ' mbw-ic-' + w.shape : '';   // 아이콘 메뉴 모양 · 크기
      return sec(w, o, '<div class="' + cls + shp + (w.rows === 2 ? ' mbw-wrap' : '') + '" style="--per:' + pv(4, o, w.perPc, w.perMo) + (cls === 'mbw-icm' && ic ? ';--ic:' + Math.max(24, Math.min(200, ic)) + 'px' : '') + '">' + bs.map(function (b) {
        return lk(b, o, 'mbw-mi', (cls === 'mbw-pill' ? '' : '<span class="mbw-ic">' + (pic(b, o) || ph(o, hint)) + '</span>') + '<span class="mbw-ml"><b style="' + sty((b.ts || {})[1], o.mode) + '">' + esc(b.title) + '</b>' + (b.sub && cls === 'mbw-itx' ? '<small>' + esc(b.sub) + '</small>' : '') + '</span>');
      }).join('') + '</div>');
    };
  }
  R.iconText = menu('mbw-itx', '아이콘'); R.pill = menu('mbw-pill'); R.iconMenu = menu('mbw-icm', '아이콘');
  R.bottomPop = function (w, o) {
    var b = its(w)[0]; if (!b) return empty(w, o, '배너를 추가해 주세요');
    try { if (!o.preview && localStorage.getItem('mbx-hide-' + w.id) === MB.today()) return ''; } catch (x) { }
    return '<div class="mbw mbw-' + o.mode + ' mbw-bpop' + (o.preview ? ' mbw-pv' : '') + '" data-mbw="' + esc(w.id) + '" data-mbg="' + esc(w.id) + '">' + lk(b, o, 'mbw-band', '<span class="mbw-bt">' + txts(b, o) + '</span>', ' style="background:' + col(b.bg, '#1d2420') + ';color:' + col(b.color, '#fff') + '"') +
      (o.preview ? '<span class="mbw-x">×</span>' : '<button type="button" class="mbw-x" data-mbx="today" aria-label="오늘 그만 보기">×</button>') + '</div>';
  };
  R.routine = function (w, o) {
    var bs = its(w); if (!bs.length) return empty(w, o, '단계를 추가해 주세요');
    return sec(w, o, '<div class="mbw-grid" style="--per:' + pv(3, o, w.perPc, 1) + '">' + bs.map(function (b, i) { return lk(b, o, 'mbw-rt', '<span class="mbw-ri">' + (pic(b, o) || ph(o)) + '</span><i>STEP ' + (i + 1) + '</i>' + txts(b, o)); }).join('') + '</div>');
  };
  R.social = function (w, o) {
    var mo = o.mode === 'mo', max = mo ? (+w.maxMo || +w.maxPc || 6) : (+w.maxPc || 6), bs = its(w).slice(0, max); if (!bs.length) return empty(w, o, '게시물을 추가해 주세요');
    return sec(w, o, '<div class="mbw-grid mbw-soc" style="--per:' + pv(5, o, w.perPc, w.perMo) + ';--gap:8px">' + bs.map(function (b) {
      var y = yt(b.video), inner = (pic(b, o) || (y ? '<img src="https://i.ytimg.com/vi/' + y + '/hqdefault.jpg" alt="" loading="lazy">' : ph(o, '1:1'))) + (y ? '<span class="mbw-play">▶</span>' : '');
      return y && w.vopen !== 'new' ? '<div class="mbw-sq" data-ytm="' + y + '" role="button" tabindex="0" aria-label="' + esc(b.alt || '영상') + ' 재생">' + inner + '</div>' : lk(y ? { link: 'https://youtu.be/' + y, target: 'blank' } : b, o, 'mbw-sq', inner);
    }).join('') + '</div>');
  };
  R.text = function (w, o) {
    var b = its(w)[0]; if (!b) return empty(w, o, '문구를 넣어 주세요');
    return sec(w, o, lk(b, o, 'mbw-txb', txts(b, o), ' style="' + (col(b.color, '') ? 'color:' + b.color : '') + '"'));
  };
  R.fixed = function (w, o) {
    var b = its(w)[0]; if (!b) return empty(w, o, '배너를 추가해 주세요');
    var s = o.img(o.mode === 'mo' ? (b.mo || b.pc) : (b.pc || b.mo));
    return sec(w, o, lk(b, o, 'mbw-fx', '<span class="mbw-ov" style="' + posCss(b, o) + '">' + txts(b, o) + '</span>', ' style="' + (s ? 'background-image:url(' + esc(s) + ');' : 'background:#d9dde2;') + 'color:' + col(b.color, '#fff') + ';min-height:' + (o.mode === 'mo' ? 320 : (+w.hpx || 480)) + 'px"'), { flush: 1, full: 1, noHead: 1 });
  };
  function bcar(per, perMo, cap) {
    return function (w, o) {
      var bs = its(w); if (!bs.length) return empty(w, o, '배너를 추가해 주세요');
      return sec(w, o, car(bs.map(function (b) { return cap ? lk(b, o, 'mbw-cap', '<span class="mbw-ci">' + (pic(b, o) || ph(o)) + '</span>' + txts(b, o)) : bn(b, o, '', '배너'); }),
        { per: o.mode === 'mo' ? perMo : (+w.perPc || per), gap: 16, auto: w.auto, arrows: o.mode !== 'mo', fx: 'slide', at: (o.at || {})[w.id] }));
    };
  }
  R.two = bcar(2, 1.1); R.eventCar = bcar(3.5, 1.3, true);
  R.cards = function (w, o) {
    var bs = its(w); if (!bs.length) return empty(w, o, '카드를 추가해 주세요');
    return sec(w, o, '<div class="mbw-grid" style="--per:' + pv(3, o, w.perPc, w.perMo || 1) + '">' + bs.map(function (b) { return lk(b, o, 'mbw-cap mbw-cd2', '<span class="mbw-ci">' + (pic(b, o) || ph(o)) + '</span>' + txts(b, o)); }).join('') + '</div>');
  };
  R.marquee = function (w, o) {
    var bs = its(w); if (!bs.length) return empty(w, o, '배너를 추가해 주세요');
    var one = bs.map(function (b) { return lk(b, o, 'mbw-mq', (pic(b, o) ? pic(b, o) : '') + (b.title ? '<b style="' + sty((b.ts || {})[1], o.mode) + '">' + esc(b.title) + '</b>' : '')); }).join('');
    var gp = w.gap == null || w.gap === '' ? 48 : Math.max(0, Math.min(300, +w.gap || 0));   // 문구 간격 · 마우스 올리면 멈춤
    return sec(w, o, '<div class="mbw-mqw' + (w.pause === false ? ' mbw-nopause' : '') + '" style="--sec:' + (+w.speed || 30) + 's"><div class="mbw-mqt" style="gap:' + gp + 'px;padding-right:' + gp + 'px">' + one + one + one + one + '</div></div>', { full: 1 });
  };
  R.fullImg = function (w, o) {
    var bs = its(w); if (!bs.length) return empty(w, o, '이미지를 추가해 주세요');
    return sec(w, o, bs.map(function (b) { return bn(b, o, 'mbw-wide', 'PC 1920 × 자유'); }).join(''), { flush: 1, full: 1, noHead: 1 });
  };
  R.html = function (w, o) { return w.html ? sec(w, o, '<div class="mbw-html">' + w.html + '</div>') : empty(w, o, 'HTML 을 입력해 주세요'); };

  // 게시판 · 리뷰 · 영상
  R.notice = function (w, o) {
    var bs = its(w);
    return sec(w, o, '<div class="mbw-nt"><b>' + esc(w.label || 'NOTICE') + '</b><div class="mbw-nl"' + (w.board ? ' data-mbn="' + (parseInt(w.board, 10) || 1) + '"' : '') + ' data-sec="' + (+w.auto || 3) + '">' +
      bs.map(function (b, i) { return lk(b, o, i ? '' : 'on', esc(b.title)); }).join('') + (!bs.length && o.preview ? '<div class="on">공지 글이 여기에 한 줄씩 나옵니다</div>' : '') + '</div></div>', { noHead: 1 });
  };
  function rv(group) {
    return function (w, o) {
      return sec(w, o, '<div class="mbw-rv" data-mbr="' + (parseInt(w.board, 10) || 4) + '" data-max="' + (+w.max || 8) + '" data-view="' + (w.view || 'gallery') + '" data-per="' + pv(4, o, w.perPc, w.perMo) + '"' + (group ? ' data-group="1"' : '') +
        (w.photo ? ' data-photo="1"' : '') + (w.best ? ' data-best="1"' : '') + (w.sum ? ' data-sum="1"' : '') + ' data-auto="' + (+w.auto || 0) + '"></div>' +
        (w.more ? '<div class="mbw-mr"><a class="mbw-more" href="' + (o.preview ? '#' : '/board/product/list.html?board_no=' + (parseInt(w.board, 10) || 4)) + '">더보기</a></div>' : ''));
    };
  }
  R.review = rv(false); R.prodReview = rv(true);
  R.ytText = function (w, o) {
    return sec(w, o, '<div class="mbw-g mbw-g11' + (w.side === 'r' ? ' mbw-rev' : '') + '">' + ytBox(w.video, o, w.title) + '<div class="mbw-tx">' + txts({ title: w.t1, sub: w.t2, btn: w.t3, ts: w.ts }, o) + (w.t3 && href(w.link) && !o.preview ? '<a class="mbw-cover" href="' + esc(href(w.link)) + '" aria-label="' + esc(w.t3) + '"></a>' : '') + '</div></div>');
  };
  R.yt = function (w, o) {
    var bs = its(w); if (!bs.length) return empty(w, o, '영상을 추가해 주세요');
    return sec(w, o, '<div class="mbw-grid" style="--per:' + (o.mode === 'mo' ? 1 : Math.min(bs.length, +w.perPc || 1)) + '">' + bs.map(function (b) { return '<div>' + ytBox(b.video, o, b.title) + (b.title ? '<p class="mbw-vc">' + esc(b.title) + '</p>' : '') + '</div>'; }).join('') + '</div>');
  };
  R.shorts = function (w, o) {
    var bs = its(w); if (!bs.length) return empty(w, o, '쇼츠를 추가해 주세요');
    var bd = col(w.bd1, '') ? 'border-image:linear-gradient(135deg,' + w.bd1 + ',' + col(w.bd2, w.bd1) + ') 1;' : '';
    return sec(w, o, car(bs.map(function (b) {
      var y = yt(b.video), box = w.first === 'video' && y && !o.preview ? '<div class="mbw-yt" style="aspect-ratio:9/16"><iframe src="https://www.youtube-nocookie.com/embed/' + y + '?playsinline=1&rel=0" title="' + esc(b.title || '영상') + '" loading="lazy" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe></div>' : ytBox(b.video, o, b.title, '9/16');
      return '<div class="mbw-sh" style="' + bd + '">' + box + (w.show !== 'video' && (b.title || b.pnos) ? (b.pnos ? '<div class="mbw-pl mbw-mini" data-mbp="nos:' + esc(String(b.pnos).replace(/[^0-9,]/g, '')) + '" data-max="1" data-per="1" data-grid="1"></div>' : '<p class="mbw-vc">' + esc(b.title) + '</p>') : '') + '</div>';
    }), { per: pv(4, o, w.perPc, w.perMo || 2), gap: 12, auto: w.auto, arrows: o.mode !== 'mo', fx: 'slide', at: (o.at || {})[w.id] }));
  };

  MB.widget = function (w, o) { var f = R[w.type]; if (!f || (w.on === false && !o.preview)) return ''; try { return f(w, o); } catch (x) { return ''; } };
  MB.page = function (ws, o) { return (ws || []).map(function (w) { return w.on === false && !(o.preview && o.showOff) ? '' : MB.widget(w, o); }).join(''); };

  // 상단 띠 배너
  MB.strip = function (ed, o) {
    var s = (ed.top || {}).strip || {}, bs = its(s); if (s.on === false || !bs.length) return '';
    var h = +(o.mode === 'mo' ? s.hMo : s.hPc) || 36;
    var items = bs.map(function (b) { return lk(b, o, 'mbw-st', '<b style="' + sty((b.ts || {})[1], o.mode) + '">' + esc(b.title) + '</b>', ' style="background:' + col(b.bg, 'var(--mb-main)') + ';color:' + col(b.color, '#fff') + ';height:' + h + 'px"'); });
    if (s.fx === 'scroll') return '<div class="mbw mbw-' + o.mode + ' mbw-strip" data-mbw="strip"><div class="mbw-mqw" style="--sec:25s"><div class="mbw-mqt">' + items.join('') + items.join('') + items.join('') + items.join('') + '</div></div></div>';
    return '<div class="mbw mbw-' + o.mode + ' mbw-strip' + (s.fx === 'up' ? ' mbw-up' : '') + '" data-mbw="strip">' + car(items, { auto: +s.sec || 3, fx: 'fade', at: (o.at || {}).strip }) + '</div>';
  };
  var ICO = {
    login: '<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0"/>', join: '<path d="M10 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 12-4.9M19 8v6m-3-3h6"/>',
    my: '<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0"/>', search: '<circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 4.5 4.5"/>', cart: '<path d="M5 8h14l1 13H4z"/><path d="M8.5 10V7a3.5 3.5 0 0 1 7 0v3"/>',
    ham: '<path d="M4 7h16M4 12h16M4 17h16"/>', up: '<path d="m6 14 6-6 6 6"/>', down: '<path d="m6 10 6 6 6-6"/>', x: '<path d="m6 6 12 12M18 6 6 18"/>'
  };
  function svg(k) { return '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICO[k] + '</svg>'; }
  function logoHtml(lg, o, name) {
    lg = lg || {}; var s = lg.kind === 'text' ? '' : o.img(o.mode === 'mo' && !lg.same ? (lg.mo || lg.pc) : lg.pc);
    return '<a class="mbh-logo" href="' + (o.preview ? '#' : '/') + '">' + (s ? '<img src="' + esc(s) + '" alt="' + esc(lg.alt || name || '') + '" style="width:' + ((o.mode === 'mo' ? +lg.sizeMo : +lg.sizePc) || 120) + 'px;height:auto">' : '<b style="font-size:' + (o.mode === 'mo' ? 20 : 26) + 'px">' + esc(lg.text || name || '로고') + '</b>') + '</a>';
  }
  // 에디터가 그리는 머리말 (상단 › 레이아웃에서 켰을 때만)
  MB.header = function (ed, o, name) {
    var t = ed.top || {}, L = t.layout || {}, ic = t.icons || {}, cat = t.cat || {}, mo = o.mode === 'mo';
    var menus = (cat.menus || []).filter(function (m) { return m.show !== false; }).map(function (m) {
      return m.auto ? '<span class="mbh-cats" data-mbcat="1">' + (o.preview ? '<a>분류 1</a><a>분류 2</a><a>분류 3</a>' : '') + '</span>' : '<a href="' + esc(o.preview ? '#' : (href(m.link) || '#')) + '">' + esc(m.name) + '</a>';
    }).join('');
    // '헤더 메뉴에 보이기'를 켠 페이지 (브랜드 · 제휴문의 · 내가 만든 페이지)
    var pgs = ed.pages || {};
    [[pgs.brand, '브랜드'], [pgs.partner, '제휴문의']].concat((pgs.custom || []).map(function (c) { return [c, c.name]; })).forEach(function (x) {
      var p = x[0]; if (p && p.inNav && href(p.path)) menus += '<a href="' + esc(o.preview ? '#' : href(p.path)) + '">' + esc(p.navName || x[1] || '페이지') + '</a>';
    });
    var st = 'font-size:' + ((mo ? +cat.fMo : +cat.fPc) || 15) + 'px;font-weight:' + (cat.fB ? 700 : 500) + ';font-style:' + (cat.fI ? 'italic' : 'normal') + ';gap:' + ({ n: 18, m: 28, w: 40 }[cat.gap] || 28) + 'px';
    var txt = ic.kind === 'text', one = function (k, label, link, cls) { return '<a class="mbh-i ' + (cls || '') + '" href="' + (o.preview ? '#' : link) + '" aria-label="' + label + '"' + (k === 'search' ? ' data-mbh="search"' : '') + '>' + (txt || k === 'login' || k === 'join' ? '<span style="' + (col(ic.authColor, '') ? 'color:' + ic.authColor + ';' : '') + 'font-size:' + (+ic.authSize || 13) + 'px">' + label + '</span>' : svg(k)) + (k === 'cart' ? '<i class="mbh-cnt" style="' + (col(ic.cntBg, '') ? 'background:' + ic.cntBg + ';' : '') + (col(ic.cntColor, '') ? 'color:' + ic.cntColor : '') + '">0</i>' : '') + '</a>'; };
    var icons = (ic.login !== false ? one('login', '로그인', '/member/login.html', 'mbh-off') : '') + (ic.join !== false ? one('join', '회원가입', '/member/agreement.html', 'mbh-off') + (ic.tip ? '<i class="mbh-tip mbh-off" style="' + (col(ic.tipBg, '') ? 'background:' + ic.tipBg + ';' : '') + (col(ic.tipColor, '') ? 'color:' + ic.tipColor : '') + '">' + esc(ic.tip) + '</i>' : '') : '') +
      (ic.my !== false ? one('my', '마이쇼핑', '/myshop/index.html', 'mbh-on') : '') + (ic.search !== false ? one('search', '검색', '/product/search.html') : '') + (ic.cart !== false ? one('cart', '장바구니', '/order/basket.html') : '');
    var ham = '<button type="button" class="mbh-ham' + (ic.hamPc ? ' mbh-hampc' : '') + '" data-mbh="menu" aria-label="메뉴 열기">' + svg('ham') + '</button>';
    var hh = (mo ? +L.hMo : +L.hPc) || (mo ? 56 : 80), fix = L.fix || 'always';
    return '<header class="mbh mbh-' + o.mode + ' mbh-' + (L.type || 'menuCenter') + ' mbh-w-' + (L.width || 'base') + (o.preview ? '' : ' mbh-fix-' + fix) + '" data-mbw="header" style="--hh:' + hh + 'px;' + (col(L.bg, '') ? 'background:' + L.bg + ';' : '') + (col(L.color, '') ? 'color:' + L.color : '') + '">' +
      '<div class="mbh-in">' + ham + logoHtml(t.logo, o, name) + '<nav class="mbh-nav" style="' + st + '">' + menus + '</nav><div class="mbh-ic" style="gap:' + ({ n: 10, m: 16, w: 22 }[ic.gap] || 16) + 'px">' + icons + '</div></div>' +
      '<form class="mbh-sf" action="/product/search.html" method="get" hidden><input type="search" name="keyword" placeholder="검색어를 입력해 주세요" aria-label="검색어"><button type="submit">검색</button><div class="mbh-rc"></div></form>' +
      '<div class="mbh-dr" hidden><button type="button" class="mbh-dx" data-mbh="menu" aria-label="메뉴 닫기">' + svg('x') + '</button><nav>' + menus + '</nav></div>' +
      ((t.progress || {}).on ? '<i class="mbh-pb" style="background:' + col(t.progress.color, 'var(--mb-sub)') + '"></i>' : '') + '</header>';
  };
  var SNS = { instagram: '인스타그램', youtube: '유튜브', kakao: '카카오톡 채널', blog: '네이버 블로그', facebook: '페이스북', tiktok: '틱톡', x: 'X', threads: '스레드' };
  MB.SNS = SNS;
  // 에디터가 그리는 바닥글
  MB.footer = function (ed, o, name) {
    var b = ed.bottom || {}, L = b.layout || {}, cs = b.cs || {}, bank = b.bank || {}, ret = b.ret || {}, sns = b.sns || {}, biz = b.biz || {};
    var sz = { xs: 11, s: 12, m: 13, l: 15, xl: 17 }, tz = { xs: 12, s: 13, m: 15, l: 17, xl: 20 };
    var H = function (t) { return t ? '<h3 style="font-size:' + (tz[L.titleSize] || 15) + 'px;' + (col(L.titleColor, '') ? 'color:' + L.titleColor : '') + '">' + esc(t) + '</h3>' : ''; };
    var c1 = cs.on === false ? '' : '<div class="mbf-c mbf-cs">' + H(cs.title || 'CUSTOMER CENTER') + (cs.tel ? '<a class="mbf-tel" href="tel:' + esc(String(cs.tel).replace(/[^0-9+]/g, '')) + '">' + esc(cs.tel) + '</a>' : '') + (cs.hours ? '<p>' + nl(cs.hours) + '</p>' : '') + '</div>';
    var c2 = bank.on === false || !(bank.accounts || []).length ? '' : '<div class="mbf-c">' + H(bank.title || 'BANK INFO') + (bank.accounts || []).map(function (a) { return '<p>' + esc(a) + '</p>'; }).join('') + (bank.holder ? '<p>예금주 : ' + esc(bank.holder) + '</p>' : '') + '</div>';
    var c3 = ret.addr ? '<div class="mbf-c">' + H(ret.title || '교환 · 반품주소') + '<p>' + nl(ret.addr) + '</p></div>' : '';
    var cols = (biz.cols || []).map(function (c) { return (c.items || []).length ? '<div class="mbf-c">' + H(c.title) + c.items.map(function (i) { return '<a href="' + esc(o.preview ? '#' : (href(i.l) || '#')) + '">' + esc(i.t) + '</a>'; }).join('') + '</div>' : ''; }).join('');
    var s = (sns.items || []).filter(function (i) { return i.on !== false && href(i.link); }).map(function (i) { return '<a class="mbf-sn" href="' + esc(o.preview ? '#' : href(i.link)) + '" target="_blank" rel="noopener" aria-label="' + (SNS[i.kind] || 'SNS') + '">' + (SNS[i.kind] || 'SNS').slice(0, 2) + '</a>'; }).join('');
    var c4 = s ? '<div class="mbf-c">' + H(sns.title || 'SNS') + '<div class="mbf-sns mbf-' + (sns.tone === 'w' ? 'w' : 'k') + '">' + s + '</div></div>' : '';
    var menu = (biz.menu || []).map(function (i) { return '<a href="' + esc(o.preview ? '#' : (href(i.l) || '#')) + '">' + esc(i.t) + '</a>'; }).join('');
    var info = biz.info ? '<details class="mbf-biz"' + (biz.moOpen || o.mode !== 'mo' ? ' open' : '') + '><summary>' + esc(biz.title || '사업자 정보') + '</summary><p>' + nl(biz.info) + '</p></details>' : '';
    if (!(c1 + c2 + c3 + cols + c4 + menu + info) && !(b.logo || {}).on) return '';
    return '<footer class="mbf mbf-' + o.mode + ' mbf-' + (L.type || 'basic3') + ' mbh-w-' + (L.width || 'base') + '" data-mbw="footer" style="font-size:' + (sz[L.textSize] || 13) + 'px;' + (col(L.bg, '') ? 'background:' + L.bg + ';' : '') + (col(L.color, '') ? 'color:' + L.color : '') + '"><div class="mbf-in">' +
      ((b.logo || {}).on ? '<div class="mbf-lg">' + logoHtml(b.logo, o, name) + '</div>' : '') + '<div class="mbf-g">' + c1 + c2 + c3 + cols + c4 + '</div>' + (menu ? '<nav class="mbf-m">' + menu + '</nav>' : '') + info + '</div></footer>';
  };
  MB.quick = function (ed, o) {
    var k = (ed.bottom || {}).quick || {}, bs = its({ items: k.items }), mo = o.mode === 'mo';
    var h = bs.map(function (b) { return lk(b, o, 'mbq-b', pic(b, o) || '<b>' + esc(b.title) + '</b>'); }).join('') + (k.recent ? '<div class="mbq-r" data-mbq="recent"></div>' : '') +
      (k.top !== false ? '<button type="button" class="mbq-t" data-mbq="top" aria-label="맨 위로">' + svg('up') + '</button>' : '') + (k.down ? '<button type="button" class="mbq-t" data-mbq="down" aria-label="맨 아래로">' + svg('down') + '</button>' : '');
    return h ? '<div class="mbq mbq-' + o.mode + (o.preview ? ' mbq-pv' : '') + '" data-mbw="quick" style="bottom:' + ((mo ? +k.yMo : +k.yPc) || 24) + 'px">' + h + '</div>' : '';
  };
  // 팝업. key = main | detail | list | mainBottom
  MB.popup = function (ed, key, o) {
    var p = ((ed.popups || {})[key]) || {}, bs = its(p); if (p.on === false || !bs.length) return '';
    try { if (!o.preview && localStorage.getItem('mbx-hide-pop-' + key) === MB.today()) return ''; } catch (x) { }
    var pos = p.pos || (key === 'mainBottom' ? 'lb' : 'rb');
    return '<div class="mbw mbw-' + o.mode + ' mbp mbp-' + pos + (o.preview ? ' mbp-pv' : '') + '" data-mbw="pop-' + key + '" data-mbg="pop-' + key + '" role="dialog" aria-label="팝업">' +
      car(bs.map(function (b) { return lk(b, o, 'mbp-b', (pic(b, o, true) || ph(o, '팝업 이미지')) + ((b.title || b.sub) ? '<span class="mbp-t">' + txts(b, o) + '</span>' : '')); }), { auto: bs.length > 1 ? 4 : 0, fx: 'fade', pager: 'num', at: (o.at || {})['pop-' + key] }) +
      '<div class="mbp-f">' + (o.preview ? '<span>오늘은 그만 볼래요</span><span>팝업 닫기</span>' : '<button type="button" data-mbx="today">오늘은 그만 볼래요</button><button type="button" data-mbx="close">팝업 닫기</button>') + '</div></div>';
  };
  var FONTS = { Jost: 'Jost:wght@400;500;700', 'Playfair Display': 'Playfair+Display:wght@400;700', Montserrat: 'Montserrat:wght@400;600;800', 'Noto Serif KR': 'Noto+Serif+KR:wght@400;700', 'Gowun Dodum': 'Gowun+Dodum', 'Black Han Sans': 'Black+Han+Sans', 'Nanum Myeongjo': 'Nanum+Myeongjo:wght@400;700' };
  MB.FONTS = FONTS;
  MB.fontUrl = function (ed) {
    var f = (ed.design || {}).font || {}, a = [f.title, f.body].filter(function (n, i, s) { return FONTS[n] && s.indexOf(n) === i; });
    return a.length ? 'https://fonts.googleapis.com/css2?' + a.map(function (n) { return 'family=' + FONTS[n]; }).join('&') + '&display=swap' : '';
  };
  // 색·폭·글꼴. scope = 이 값을 걸 곳(쇼핑몰은 :root, 미리보기는 #shop)
  MB.edCss = function (ed, scope) {
    var d = ed.design || {}, c = d.colors || {}, s = d.screen || {}, f = d.font || {}, w = s.width === 'full' ? '100%' : (parseInt(s.width, 10) || 1200) + 'px';
    return scope + '{--mb-main:' + col(c.main, '#1d2420') + ';--mb-sub:' + col(c.sub, '#8a6f4d') + ';--mb-sale:' + col(c.sale, '#d0342c') + ';--mb-btn:' + col(c.btn, '#1d2420') + ';--mb-w:' + w + ';--mb-r:' + (+s.radius || 0) + 'px;' +
      '--mb-tf:' + (FONTS[f.title] ? '"' + f.title + '",' : '') + 'Pretendard,"Malgun Gothic",sans-serif;--mb-bf:' + (FONTS[f.body] ? '"' + f.body + '",' : '') + 'Pretendard,"Malgun Gothic",sans-serif}';
  };

  // ── 자료 받아 오기 (상품 · 리뷰 · 공지 · 분류)
  var cache = {};
  function once(key, fn) { return cache[key] || (cache[key] = fn().catch(function () { delete cache[key]; return []; })); }
  function won(n) { n = String(n == null ? '' : n).replace(/<[^>]*>/g, '').replace(/[^0-9.]/g, ''); return n ? Number(n).toLocaleString('ko-KR') + '원' : ''; }
  function strip(s) { var d = document.createElement('div'); d.innerHTML = String(s || ''); return (d.textContent || '').trim(); }
  function meta(h, p) { var r = new RegExp('<meta[^>]+property=["\']' + p + '["\'][^>]+content=["\']([^"\']*)["\']', 'i').exec(h); return r ? strip(r[1]) : ''; }
  // cnt = 받아 올 개수. 12개를 넘길 때만 주소에 붙인다 (메인진열 · 분류)
  // 할인 기간 글(예: "2026-12-01 00:00 ~ 2026-12-31 23:59")에서 끝나는 때를 읽는다. 기간이 없으면 0
  function promoEnd(s) {
    s = strip(s); if (!s) return 0;
    var re = /(\d{4})[-.\/](\d{1,2})[-.\/](\d{1,2})(?:[ T]+(\d{1,2}):(\d{2}))?/g, m, last = null;
    while ((m = re.exec(s))) last = m;
    if (!last) return 0;
    var p = function (n) { n = String(+n); return n.length < 2 ? '0' + n : n; };
    return new Date(last[1] + '-' + p(last[2]) + '-' + p(last[3]) + 'T' + (last[4] != null ? p(last[4]) + ':' + last[5] + ':59' : '23:59:59') + '+09:00').getTime() || 0;
  }
  MB.promoEnd = promoEnd;
  MB.products = function (src, o, cnt) {
    cnt = +cnt > 12 ? Math.min(100, +cnt) : 0;
    return once((o.key || '') + '|p|' + src + (cnt ? '|' + cnt : ''), function () {
      var m = /^(main|cate|nos):([0-9,]+)$/.exec(src); if (!m) return Promise.resolve([]);
      if (m[1] === 'nos') return Promise.all(m[2].split(',').filter(Boolean).slice(0, 20).map(function (n) {
        return o.get('/product/detail.html?product_no=' + n).then(function (h) {
          var name = meta(h, 'og:title').replace(/\s+-\s+[^-]*$/, ''), p = meta(h, 'product:price:amount'), s = meta(h, 'product:sale_price:amount');
          return name ? { no: n, name: name, img: meta(h, 'og:image'), price: won(p), sale: s && s !== p ? won(s) : '', link: '/product/detail.html?product_no=' + n, sum: meta(h, 'og:description'), sold: /var\s+is_soldout_icon\s*=\s*['"]T['"]/.test(h) } : null;
        }).catch(function () { return null; });
      })).then(function (a) { return a.filter(Boolean); });
      return o.get((m[1] === 'main' ? '/exec/front/Product/ApiProductMain?display_group=' + m[2] : '/exec/front/Product/ApiProductNormal?cate_no=' + m[2] + '&supplier_code=S0000000') + (cnt ? '&count=' + cnt : '')).then(function (t) {
        var j = JSON.parse(t), a = (j && j.rtn_data && j.rtn_data.data) || [];
        return a.map(function (d) {
          var p = d.product_price || d.origin_prd_price || '', s = d.product_sale_price || d.origin_prd_price_sale || '';
          return { no: d.product_no, name: strip(d.product_name_striptag || d.product_name || d.product_name_tag), img: d.image_medium || d.image_big || d.image_small || '', price: won(p), sale: s && won(s) !== won(p) ? won(s) : '', link: d.link_product_detail || '/product/detail.html?product_no=' + d.product_no, promo: promoEnd(d.prd_promotion_date) };
        }).filter(function (p) { return p.name; });
      });
    });
  };
  function board(no, o) {
    return once((o.key || '') + '|b|' + no, function () {
      return o.get('/board/product/list.html?board_no=' + no).then(function (h) {
        var doc = new DOMParser().parseFromString(h, 'text/html'), out = [];
        [].forEach.call(doc.querySelectorAll('.xans-board-list tr, .boardList tr, table.board_list tr, .xans-board-listpackage li'), function (tr) {
          var a = tr.querySelector('.subject a[href], td.subject a[href], a[href*="/article/"], a[href*="read.html"]'); if (!a || /notice|공지/i.test(tr.className + ' ' + (tr.cells && tr.cells[0] ? tr.cells[0].textContent : ''))) return;
          var t = tr.textContent || '', im = tr.querySelector('img[src*="/product/"], img[src*="/web/upload/"]'), pt = tr.querySelector('img[alt*="점"]'), d = /\d{4}-\d{2}-\d{2}/.exec(t), pn = tr.querySelector('.product a, .name a, a[href*="product_no="], a[href*="/product/"]');
          out.push({ title: (a.textContent || '').trim(), link: a.getAttribute('href'), img: im ? im.getAttribute('src') : '', point: pt ? parseInt(pt.getAttribute('alt'), 10) || 0 : 0, date: d ? d[0] : '', prod: pn && pn !== a ? (pn.textContent || '').trim() : '' });
        });
        return out;
      });
    });
  }
  MB.cats = function (o) { return once((o.key || '') + '|c', function () { return o.get('/exec/front/Product/SubCategory').then(function (t) { return JSON.parse(t).filter(function (c) { return c.parent_cate_no === 1; }); }); }); };
  function pcard(p, o, al) {
    var r = dz(o).rate ? rate(p) : 0;   // 할인율 표시 (메인 › 간격 · 정렬)
    return '<a class="mbw-pc' + (al === 'c' ? ' mbw-c' : '') + '" href="' + esc(o.preview ? '#' : (href(p.link) || '#')) + '"><span class="mbw-pi">' + (p.img ? '<img src="' + esc(p.img) + '" alt="" loading="lazy">' : '') + (r ? '<i class="mbw-rate">' + r + '%</i>' : '') + '</span><span class="mbw-pn">' + esc(p.name) + '</span><span class="mbw-pp">' + (p.sale ? '<s>' + esc(p.price) + '</s> <b>' + esc(p.sale) + '</b>' : '<b>' + esc(p.price) + '</b>') + '</span></a>';
  }
  function fillP(el, list, o) {
    var max = +el.getAttribute('data-max') || 8, per = +el.getAttribute('data-per') || 4, cards = list.slice(0, max).map(function (p) { return pcard(p, o, el.getAttribute('data-al')); });
    el.innerHTML = el.hasAttribute('data-grid') ? '<div class="mbw-grid" style="--per:' + per + '">' + cards.join('') + '</div>' : car(cards, { per: per, gap: 16, auto: +el.getAttribute('data-auto') || 0, arrows: o.mode !== 'mo', fx: 'slide' });
  }
  function star(n) { return n ? '<i class="mbw-star" aria-label="별점 ' + n + '점">' + '★★★★★'.slice(0, n) + '<s>' + '★★★★★'.slice(n) + '</s></i>' : ''; }
  function goCar(c, n, instant) {
    var tr = c.firstElementChild, it = tr ? tr.children : []; if (!it.length) return;
    n = ((n % it.length) + it.length) % it.length; c._n = n; c._t = 0;
    for (var i = 0; i < it.length; i++) it[i].classList.toggle('on', i === n);
    if (!c.classList.contains('mbw-fade') && !c.classList.contains('mbw-exp')) {
      var x = it[n].offsetLeft - (c.classList.contains('mbw-ctr') ? (tr.clientWidth - it[n].offsetWidth) / 2 : 0);
      c._lock = Date.now(); tr.scrollTo({ left: x, behavior: instant ? 'auto' : 'smooth' });
    }
    pager(c, n, it.length);
  }
  function pager(c, n, len) {
    var p = c.querySelector(':scope > .mbw-pg'); if (!p) return;
    if (p.classList.contains('mbw-pg-num')) p.firstElementChild.textContent = n + 1;
    else if (p.classList.contains('mbw-pg-bar')) p.firstElementChild.style.width = (100 * (n + 1) / len) + '%';
    else [].forEach.call(p.children, function (b, i) { b.classList.toggle('on', i === n); });
  }
  MB.go2 = goCar;
  // 그린 뒤에 한 번: 넘김 위치 맞추기, 상품·리뷰·공지·분류 채우기
  MB.bind = function (root, o) {
    [].forEach.call(root.querySelectorAll('.mbw-car[data-at]'), function (c) { var n = +c.getAttribute('data-at'); c.removeAttribute('data-at'); c._n = n; if (n) goCar(c, n, true); });
    [].forEach.call(root.querySelectorAll('[data-mbp]'), function (el) {
      if (el._mb) return; el._mb = 1;
      if (o.preview) fillP(el, [1, 2, 3, 4, 5, 6, 7, 8].map(function (i) { return { name: '상품 이름 ' + i, price: '00,000원', img: '' }; }), o);
      MB.products(el.getAttribute('data-mbp'), o, el.getAttribute('data-max')).then(function (list) {
        if (el.hasAttribute('data-promo')) list = list.filter(function (p) { return p.promo > Date.now(); });   // 할인 기간이 남은 상품만
        if (list.length) { fillP(el, list, o); MB.bind(el, o); }
        else if (o.preview && el.hasAttribute('data-promo')) el.innerHTML = '<div class="mbw-empty">할인 기간이 남은 상품이 없습니다. 쇼핑몰에서는 이 위젯이 숨겨집니다.</div>';
        else if (!o.preview) { var s = el.closest('.mbw'); if (s && /mbw-t-(prod|prodLeft|time)\b/.test(s.className)) s.style.display = 'none'; else el.style.display = 'none'; }
      });
    });
    [].forEach.call(root.querySelectorAll('[data-mbr]'), function (el) {
      if (el._mb) return; el._mb = 1;
      var show = function (list, fake) {
        var max = +el.getAttribute('data-max') || 8, per = +el.getAttribute('data-per') || 4, grp = el.hasAttribute('data-group');
        if (grp) list = list.slice().sort(function (a, b) { return a.prod < b.prod ? -1 : a.prod > b.prod ? 1 : 0; });
        var view = el.getAttribute('data-view'), all = list, sum = '';
        if (!fake && el.hasAttribute('data-best')) list = list.filter(function (r) { return r.point >= 5; });        // 베스트 리뷰: 별점 5점만
        if (!fake && (el.hasAttribute('data-photo') || view === 'photo')) list = list.filter(function (r) { return r.img; });   // 포토 리뷰만
        if (el.hasAttribute('data-sum')) {   // 평점 요약: 게시판 첫 장에서 읽은 리뷰만으로 셈한다
          var pts = all.filter(function (r) { return r.point > 0; }), avg = pts.length ? pts.reduce(function (a, r) { return a + r.point; }, 0) / pts.length : 0;
          if (avg) sum = '<div class="mbw-rsum"><b>' + avg.toFixed(1) + '</b>' + star(Math.round(avg)) + '<small>' + (fake ? '최근 리뷰 평균이 여기에 나옵니다' : '최근 리뷰 ' + pts.length + '개 평균') + '</small></div>';
        }
        if (!list.length) return false;
        var cards = list.slice(0, max).map(function (r) {
          if (view === 'photo') return '<a class="mbw-sq mbw-rph" href="' + esc(o.preview ? '#' : (href(r.link) || '#')) + '" aria-label="' + esc(r.title) + '">' + (r.img ? '<img src="' + esc(r.img) + '" alt="" loading="lazy">' : '') + (r.point ? '<span class="mbw-rpt">' + star(r.point) + '</span>' : '') + '</a>';
          return '<a class="mbw-rc" href="' + esc(o.preview ? '#' : (href(r.link) || '#')) + '">' + (r.img ? '<span class="mbw-ri"><img src="' + esc(r.img) + '" alt="" loading="lazy"></span>' : fake ? '<span class="mbw-ri"></span>' : '') + (grp && r.prod ? '<small>' + esc(r.prod) + '</small>' : '') + star(r.point) + '<b>' + esc(r.title) + '</b>' + (r.date ? '<time>' + esc(r.date) + '</time>' : '') + '</a>';
        });
        el.innerHTML = sum + (view === 'slide' ? car(cards, { per: per, gap: 16, arrows: o.mode !== 'mo', fx: 'slide', auto: +el.getAttribute('data-auto') || 0 }) : '<div class="mbw-grid" style="--per:' + per + (view === 'photo' ? ';--gap:8px' : '') + '">' + cards.join('') + '</div>');
        return true;
      };
      if (o.preview) show([1, 2, 3, 4].map(function (i) { return { title: '리뷰가 생기면 여기에 나옵니다', point: 5, prod: '상품 이름', date: '' }; }), true);
      board(el.getAttribute('data-mbr'), o).then(function (list) { if (list.length && show(list)) { MB.bind(el, o); return; } if (!o.preview) { var s = el.closest('.mbw'); if (s) s.style.display = 'none'; } });
    });
    [].forEach.call(root.querySelectorAll('[data-mbn]'), function (el) {
      if (el._mb) return; el._mb = 1;
      board(el.getAttribute('data-mbn'), o).then(function (list) { if (list.length) el.innerHTML = list.slice(0, 10).map(function (r, i) { return '<a class="' + (i ? '' : 'on') + '" href="' + esc(o.preview ? '#' : (href(r.link) || '#')) + '">' + esc(r.title) + '</a>'; }).join(''); });
    });
    [].forEach.call(root.querySelectorAll('[data-mbcat]'), function (el) {
      if (el._mb) return; el._mb = 1;
      MB.cats(o).then(function (list) { if (list.length) el.innerHTML = list.map(function (c) { return '<a href="' + esc(o.preview ? '#' : '/product/list.html' + c.param) + '">' + esc(c.name) + '</a>'; }).join(''); });
    });
    tick();
  };
  function tabGo(w, n) {
    [].forEach.call(w.querySelectorAll(':scope > .mbw-tb > button'), function (b, i) { b.classList.toggle('on', i === n); });
    [].forEach.call(w.querySelectorAll(':scope > .mbw-tp'), function (p, i) { p.classList.toggle('on', i === n); });
  }

  // ── 상품 상세: 구매 전환 알리미 (쇼핑몰과 관리 화면 미리보기가 같이 쓴다)
  function kst() { return new Date(Date.now() + 9 * 36e5); }   // getUTC…() 로 읽으면 한국 시각
  var DAYS = '일월화수목금토';
  function dlvText(cut, wk) {
    var n = kst(), c = /^(\d{1,2}):(\d{2})$/.exec(cut || '') || [0, 14, 0], cm = +c[1] * 60 + +c[2], m = n.getUTCHours() * 60 + n.getUTCMinutes(), d = n.getUTCDay(), open = !wk || (d > 0 && d < 6);
    if (open && m < cm) { var left = cm - m; return '<b>오늘 출발</b>까지 ' + (left >= 60 ? Math.floor(left / 60) + '시간 ' : '') + (left % 60) + '분 남았어요'; }
    var add = 1; while (wk && ((d + add) % 7 === 0 || (d + add) % 7 === 6)) add++;
    return '지금 주문하면 <b>' + (add === 1 ? '내일' : DAYS.charAt((d + add) % 7) + '요일') + ' 출발</b>해요';
  }
  function dlvTick(el) { var b = el.querySelector('span'); if (b) b.innerHTML = dlvText(el.getAttribute('data-cut'), el.hasAttribute('data-wk')); }
  var TRUCK = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 6h11v10H2zM13 10h5l4 4v2h-9z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>';
  // 구매 버튼 위에 놓는 안내 묶음. price = 이 상품 값(숫자)
  MB.detailTop = function (D, o, price) {
    D = D || {}; var h = '', s = D.ship || {}, v = D.dlv || {}, t = D.timer || {}, min = +s.min || 0;
    if (s.on && min) {
      var left = Math.max(0, min - (+price || 0)), pct = Math.min(100, Math.round(100 * (+price || 0) / min));
      h += '<div class="mbd mbd-ship">' + TRUCK + '<span>' + (left ? '<b>' + left.toLocaleString('ko-KR') + '원</b> 더 담으면 무료배송' : (esc(s.text) || '이 상품은 <b>무료배송</b>이에요')) + '</span>' + (left ? '<i class="mbd-bar"><i style="width:' + pct + '%"></i></i>' : '') + '</div>';
    }
    if (v.on) h += '<div class="mbd mbd-dlv" data-cut="' + esc(v.cut || '14:00') + '"' + (v.wk !== false ? ' data-wk="1"' : '') + '>' + CLOCK + '<span>' + dlvText(v.cut || '14:00', v.wk !== false) + '</span>' + (v.text ? '<small>' + esc(v.text) + '</small>' : '') + '</div>';
    if (t.on && t.end) {
      var over = new Date(String(t.end).length === 10 ? t.end + 'T23:59:59' : t.end).getTime() < Date.now();
      if (!over || o.preview) h += '<div class="mbd mbd-timer mbw-cd" data-end="' + esc(t.end) + '"' + (o.preview ? '' : ' data-hide="1"') + ' style="' + (col(t.bg, '') ? 'background:' + t.bg + ';' : '') + (col(t.color, '') ? 'color:' + t.color : '') + '">' + CLOCK + '<span>' + esc(t.text || '한정 수량 특가 종료까지') + '</span><b>00일 00:00:00</b></div>';
    }
    return h;
  };
  MB.detailTip = function (D) {
    var p = (D || {}).tip || {};
    return p.on && p.text ? '<div class="mbd-tipw"><span class="mbd-tip" style="' + (col(p.bg, '') ? '--tb:' + p.bg + ';' : '') + (col(p.color, '') ? 'color:' + p.color : '') + '">' + esc(p.text) + '</span></div>' : '';
  };

  // 구매 인원 표시. r = 통계 창구가 내준 실제 숫자 { live: 지금 보는 사람, today: [조회, 주문], week: [조회, 주문] }
  // 기준(최소 인원)에 못 미치는 줄은 내지 않는다. 숫자를 꾸며 내지 않는다.
  var EYE = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  var BAG = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2"/></svg>';
  MB.social = function (S, r) {
    S = S || {}; r = r || {};
    var line = function (ico, tpl, num) { return '<span>' + ico + '<span>' + esc(tpl).replace('{n}', '<b>' + Number(num).toLocaleString('ko-KR') + '</b>') + '</span></span>'; };
    var h = '', lv = +r.live || 0, tv = +(r.today || [])[0] || 0, wo = +(r.week || [])[1] || 0;
    if (S.live !== false && lv >= Math.max(1, +S.liveMin || 2)) h += line(EYE, S.liveText || '지금 {n}명이 보고 있어요', lv);
    if (S.view && tv >= Math.max(1, +S.viewMin || 10)) h += line(EYE, S.viewText || '오늘 {n}명이 봤어요', tv);
    if (S.order && wo >= Math.max(1, +S.orderMin || 3)) h += line(BAG, S.orderText || '최근 7일 동안 {n}번 주문됐어요', wo);
    return h ? '<div class="mbd mbd-soc">' + h + '</div>' : '';
  };
  // 미니 배너: 상품 정보 아래에 놓는 한 줄 배너 (쿠폰 · 적립금 · 채널 추가 안내 등)
  MB.miniHtml = function (D, o) {
    var M = (D || {}).mini || {}; if (!M.on) return '';
    var h = (M.items || []).filter(MB.live).map(function (b) {
      if (!b.title) return '';
      var L = o.preview ? '' : href(b.link), tag = L ? 'a' : 'div', line = M.shape === 'line', c = col(b.bg, ''), fc = col(b.color, '');
      return '<' + tag + (L ? ' href="' + esc(L) + '"' + (b.target === 'blank' ? ' target="_blank" rel="noopener"' : '') : '') + ' class="mbd-mini' + (M.shape === 'pill' ? ' mbd-mini-pill' : line ? ' mbd-mini-line' : '') + '" style="' +
        (line ? (c ? 'border-color:' + c + ';color:' + (fc || c) + ';' : (fc ? 'color:' + fc + ';' : '')) : (c ? 'background:' + c + ';' : '') + (fc ? 'color:' + fc + ';' : '')) + sty((b.ts || {})[1], o.mode) + '"><span>' + esc(b.title) + '</span>' + (L ? '<i aria-hidden="true">›</i>' : '') + '</' + tag + '>';
    }).join('');
    return h ? '<div class="mbd-minis">' + h + '</div>' : '';
  };
  // 커스텀 옵션: 옵션 버튼 한 줄. ops = [{ v: 값, t: 글자, off: 못 고름, on: 골라 둠 }]
  MB.optHtml = function (O, ops, o) {
    O = O || {};
    return ops.map(function (op) {
      var it = (O.items || []).filter(function (x) { return x && x.name && x.on !== false && op.t.indexOf(x.name) >= 0; })[0], im = it ? o.img(o.mode === 'mo' ? (it.mo || it.pc) : (it.pc || it.mo)) : '';
      return '<button type="button" data-v="' + esc(op.v) + '"' + (op.off ? ' disabled' : '') + ' aria-pressed="' + (op.on ? 'true' : 'false') + '"' + (im ? ' class="mbd-opt-im"' : '') + '>' + (im ? '<img src="' + esc(im) + '" alt="">' : '') + '<span>' + esc(op.t) + '</span></button>';
    }).join('');
  };

  // 리뷰 작성 안내 팝업 (리뷰 글쓰기 화면 가운데)
  MB.reviewGuide = function (Rv, o) {
    var g = (Rv || {}).guide || {}, im = pic(g, o, true);
    return '<div class="mbw mbw-' + o.mode + ' mbp mbp-c' + (o.preview ? ' mbp-pv' : '') + '" data-mbw="revguide" data-mbg="revguide" role="dialog" aria-label="리뷰 작성 안내">' + (im ? '<div class="mbp-b">' + im + '</div>' : '') +
      '<div class="mbp-g">' + (g.title ? '<strong class="mbw-t1">' + nl(g.title) + '</strong>' : '') + (g.text ? '<p>' + nl(g.text) + '</p>' : '') + '</div>' +
      '<div class="mbp-f">' + (o.preview ? '<span>오늘은 그만 볼래요</span><span>' + esc(g.btn || '확인') + '</span>' : '<button type="button" data-mbx="today">오늘은 그만 볼래요</button><button type="button" data-mbx="close">' + esc(g.btn || '확인') + '</button>') + '</div></div>';
  };

  var ticking = false;
  function tick() {
    if (ticking) return; ticking = true;
    var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setInterval(function () {
      [].forEach.call(document.querySelectorAll('.mbw-cd[data-end]'), function (el) {
        var e = el.getAttribute('data-end'), ms = e ? new Date(e.length === 10 ? e + 'T23:59:59' : e).getTime() - Date.now() : 0, s = Math.max(0, Math.floor(ms / 1000)), p = function (n) { return (n < 10 ? '0' : '') + n; };
        el.lastElementChild.textContent = e ? p(Math.floor(s / 86400)) + '일 ' + p(Math.floor(s % 86400 / 3600)) + ':' + p(Math.floor(s % 3600 / 60)) + ':' + p(s % 60) : '종료 시각을 정해 주세요';
        if (e && ms <= 0 && el.hasAttribute('data-hide')) { var box = el.closest('.mbw') || el; box.style.display = 'none'; }   // 끝나면 숨김
      });
      [].forEach.call(document.querySelectorAll('.mbd-dlv[data-cut]'), dlvTick);
      if (calm) return;
      [].forEach.call(document.querySelectorAll('.mbw-tabs[data-auto]'), function (w) {   // 탭 자동 넘김
        if (w.matches(':hover') || w.contains(document.activeElement) || w.hasAttribute('data-touched')) return;
        w._t = (w._t || 0) + 1; if (w._t < +w.getAttribute('data-auto')) return; w._t = 0;
        var bs = w.querySelectorAll(':scope > .mbw-tb > button'), n = 0; for (var i = 0; i < bs.length; i++) if (bs[i].classList.contains('on')) n = i;
        if (bs.length > 1) tabGo(w, (n + 1) % bs.length);
      });
      [].forEach.call(document.querySelectorAll('.mbw-car'), function (c) {
        var a = +c.getAttribute('data-auto'); if (!a || c.matches(':hover') || c.contains(document.activeElement) || c.hasAttribute('data-touched')) return;
        c._t = (c._t || 0) + 1; if (c._t >= a) goCar(c, (c._n || 0) + 1);
      });
      [].forEach.call(document.querySelectorAll('.mbw-nl'), function (el) {
        var a = el.children; if (a.length < 2) return; el._t = (el._t || 0) + 1; if (el._t < (+el.getAttribute('data-sec') || 3)) return; el._t = 0;
        var n = 0; for (var i = 0; i < a.length; i++) if (a[i].classList.contains('on')) n = i;
        a[n].classList.remove('on'); a[(n + 1) % a.length].classList.add('on');
      });
    }, 1000);
    document.addEventListener('scroll', function (e) {
      var tr = e.target; if (!tr.classList || !tr.classList.contains('mbw-tr')) return;
      var c = tr.parentNode; if (Date.now() - (c._lock || 0) < 700) return;
      clearTimeout(c._s); c._s = setTimeout(function () {
        var it = tr.children, best = 0, d = 1e9, ctr = c.classList.contains('mbw-ctr');
        for (var i = 0; i < it.length; i++) { var x = Math.abs(it[i].offsetLeft - (ctr ? (tr.clientWidth - it[i].offsetWidth) / 2 : 0) - tr.scrollLeft); if (x < d) { d = x; best = i; } }
        c._n = best; for (i = 0; i < it.length; i++) it[i].classList.toggle('on', i === best); pager(c, best, it.length);
      }, 120);
    }, true);
    document.addEventListener('mouseover', function (e) { var it = e.target.closest ? e.target.closest('.mbw-exp .mbw-it') : null; if (it) goCar(it.parentNode.parentNode, [].indexOf.call(it.parentNode.children, it)); });
    var act = function (e) {
      var t = e.target.closest ? e.target.closest('.mbw-ar,.mbw-pg button,.mbw-tb button,[data-yt],[data-ytm],[data-mbq],[data-mbh]') : null; if (!t) return;
      if (e.type === 'keydown') { if (e.key !== 'Enter' && e.key !== ' ') return; if (!t.hasAttribute('data-yt') && !t.hasAttribute('data-ytm')) return; }
      var c = t.closest('.mbw-car');
      if (t.classList.contains('mbw-ar')) { e.preventDefault(); c.setAttribute('data-touched', 1); goCar(c, (c._n || 0) + (t.classList.contains('mbw-next') ? 1 : -1)); }
      else if (t.parentNode.classList.contains('mbw-pg')) { e.preventDefault(); c.setAttribute('data-touched', 1); goCar(c, +t.getAttribute('data-n')); }
      else if (t.parentNode.classList.contains('mbw-tb')) { var w = t.closest('.mbw-tabs'); w.setAttribute('data-touched', 1); tabGo(w, +t.getAttribute('data-n')); }
      else if (t.hasAttribute('data-yt')) { e.preventDefault(); t.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + t.getAttribute('data-yt') + '?autoplay=1&playsinline=1&rel=0" title="영상" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>'; t.removeAttribute('data-yt'); t.removeAttribute('role'); t.removeAttribute('tabindex'); }
      else if (t.hasAttribute('data-ytm')) { e.preventDefault(); var m = document.createElement('div'); m.className = 'mbw-modal'; m.innerHTML = '<div><iframe src="https://www.youtube-nocookie.com/embed/' + t.getAttribute('data-ytm') + '?autoplay=1&rel=0" title="영상" allow="autoplay; encrypted-media" allowfullscreen></iframe><button type="button" aria-label="닫기">×</button></div>'; m.onclick = function (ev) { if (ev.target === m || ev.target.tagName === 'BUTTON') m.remove(); }; document.body.appendChild(m); m.querySelector('button').focus(); }
      else if (t.getAttribute('data-mbq') === 'top') window.scrollTo({ top: 0, behavior: 'smooth' });
      else if (t.getAttribute('data-mbq') === 'down') window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
      else if (t.hasAttribute('data-mbh') && MB.headAct) MB.headAct(t, e);
    };
    document.addEventListener('click', act); document.addEventListener('keydown', act);
  }

  // ───── 여기부터 쇼핑몰에서만 (관리 화면은 data-mb-manual 로 건너뜀) ─────
  if (!me || me.hasAttribute('data-mb-manual')) return;

  var base = me.src.replace(/[^\/]*(\?.*)?$/, '');
  var test = /[?&]mbtest=1(&|$)/.test(location.search);
  var mq = window.matchMedia('(max-width: 767px)');
  var PLACES = ['상단', '메인', '하단', '상세페이지', '상품목록', '공통', '서브페이지'];
  var FLOAT = { popup: 1, bpop: 1, quick: 1 };   // 화면 위에 떠 있는 모양
  // 카페24 기본 스킨 기준 자동 위치. [기준 요소, 넣는 자리]
  var AUTO = { '상단': ['#wrap', 'afterbegin'], '메인': ['#contents', 'afterbegin'], '상세페이지': ['#prdDetail', 'beforebegin'], '상품목록': ['#contents', 'afterbegin'], '하단': ['#footer', 'beforebegin'], '공통': ['#footer', 'beforebegin'] };

  var path = location.pathname.replace(/^\/skin-[a-z0-9_]+/i, '') || '/';
  function isMain() { return /^\/?(index\.html)?$/i.test(path); }
  function q(s) { try { return document.querySelector(s); } catch (x) { return null; } }
  function screen() {
    if (isMain()) return 'main';
    if (/^\/(product\/list|category\/)/.test(path)) return 'list';
    if (/^\/product\/(detail\.html|[^\/]+\/\d+\/)/.test(path) || q('#prdDetail')) return 'detail';
    if (/^\/(board|article)\//.test(path)) return 'board';
    if (/^\/order\/order_result/.test(path)) return 'done';
    if (/^\/member\/login/.test(path)) return 'login';
    return 'etc';
  }
  function put(tag, html, el, where) {
    if (!html || !el) return null;
    var w = document.createElement('div'); w.setAttribute('data-mbx-root', tag); w.style.display = 'contents'; w.innerHTML = html;
    el.insertAdjacentElement(where || 'afterbegin', w); return w;
  }
  function order(g) {
    var bs = (g.banners || []).filter(MB.live);
    if (g.order === 'rand') for (var i = bs.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = bs[i]; bs[i] = bs[j]; bs[j] = t; }
    return bs;
  }

  function mountGroups(data, o) {
    var sel = data.sel || {};
    (data.groups || []).forEach(function (g) {   // 스킨에 코드로 넣어 둔 자리: <div mb-banner-code="1234" hidden><div mb-banner>…</div></div>
      if (!g.code) return;
      [].forEach.call(document.querySelectorAll('[mb-banner-code="' + String(g.code).replace(/[^0-9a-z]/gi, '') + '"]'), function (slot) {
        if (slot.__tp == null) { var one = slot.querySelector('[mb-banner]'); slot.__tp = one ? one.outerHTML : ''; }
        if (g.on === false) { slot.hidden = true; return; }
        if (slot.__tp) { var bs = order(g), h = bs.map(function (b, i) { return MB.fill(slot.__tp, b, o, i, g); }).join(''); slot.innerHTML = h; slot.hidden = !h; slot.setAttribute('data-mbg', g.id); if (h) MB.prdSlots(slot, bs, o); }
        else if (slot.hasAttribute('mb-group-name')) { slot.textContent = g.name; slot.setAttribute('mb-group-name', g.name); slot.hidden = false; }
      });
    });
    PLACES.forEach(function (place) {
      if (place === '메인' && !isMain()) return;
      if (place === '상품목록' && screen() !== 'list') return;
      var rest = '', below = '', pops = '';
      (data.groups || []).forEach(function (g) {
        if (g.place !== place || g.on === false || g.type === 'code' || !g.type) return;
        if (FLOAT[g.type]) {
          if (g.type !== 'quick') { try { if (localStorage.getItem('mbx-hide-' + g.id) === MB.today()) return; } catch (x) { } }
          if (place === '상세페이지' && !q('#prdDetail')) return;
          if (place === '서브페이지') return;
          pops += MB.html(g, o); return;
        }
        var html = MB.html(g, o);
        var slot = q('[data-mb="' + String(g.name).replace(/["\\]/g, '') + '"]');   // 스킨에 이름으로 박아 둔 자리
        if (slot) {
          var tp = slot.__mbTpl || (slot.querySelector('template') ? slot.querySelector('template').innerHTML : '');
          if (tp) { slot.__mbTpl = tp; html = order(g).map(function (b, i) { return MB.fill(tp, b, o, i, g); }).join(''); }
          slot.innerHTML = html; slot.hidden = !html; if (tp) slot.setAttribute('data-mbg', g.id); return;
        }
        if (g.type === 'logo' || place === '서브페이지') return;   // 이 둘은 스킨에 박아 둔 자리에만 나온다
        if (g.spot === 'below') below += html; else rest += html;
      });
      if (below && q('#prdDetail')) put(place + '-below', below, q('#prdDetail'), 'afterend');
      if (rest) {
        var ps = q('[data-mb-place="' + place + '"]');
        if (ps) { ps.innerHTML = rest; ps.hidden = false; }
        else { var a = sel[place] || AUTO[place]; put(place, rest, q(a[0]), a[1] || 'afterbegin'); }
      }
      if (pops) put(place + '-popup', pops, document.body, 'beforeend');
    });
    // 스킨에 원래 있던 구역 가리기: 같은 내용을 배너로 켜 두었을 때 두 번 나오지 않게 한다(자료의 hide = [{ g:그룹, sel:스킨 구역, id:옮길 이름표 }])
    if (isMain()) {
      var hc = '';
      (data.hide || []).forEach(function (h) {
        var bn = h && q('[data-mbx-root] .mbx[data-mbg="' + String(h.g).replace(/[^0-9a-z]/gi, '') + '"]');
        if (!bn || !/^[^{}<>;]+$/.test(h.sel || '')) return;
        hc += h.sel + '{display:none!important}';
        var sk = q(h.sel);   // 배너를 스킨 구역이 있던 바로 그 자리에 둔다(순서가 스킨과 같아지게)
        if (sk && sk.parentNode) { var w = document.createElement('div'); w.setAttribute('data-mbx-root', 'at'); sk.parentNode.insertBefore(w, sk); w.appendChild(bn); }
        if (h.id && /^[\w-]+$/.test(h.id)) {
          var old = document.getElementById(h.id);
          if (old && old !== bn) { old.removeAttribute('id'); UNDO.push(function () { old.id = h.id; }); }
          bn.id = h.id;
          if (location.hash === '#' + h.id) setTimeout(function () { if (bn.scrollIntoView) bn.scrollIntoView(); }, 300);
        }
      });
      if (hc) { var hs = document.createElement('style'); hs.setAttribute('data-mbx-root', 'hide'); hs.textContent = hc; document.head.appendChild(hs); }
    }
  }

  // 스킨의 원래 요소를 옮기거나 고친 것은 여기에 되돌리는 방법을 쌓아 두고, 다시 그릴 때 먼저 되돌린다
  var UNDO = [];
  function undoAll() { while (UNDO.length) { try { UNDO.pop()(); } catch (x) { } } }
  function moveNode(n, parent, before) {
    var mk = document.createComment('mb'); n.parentNode.insertBefore(mk, n); parent.insertBefore(n, before || null);
    UNDO.push(function () { if (mk.parentNode) { mk.parentNode.insertBefore(n, mk); mk.remove(); } });
  }
  function addCls(el, cls) { cls.split(' ').forEach(function (c) { if (c) el.classList.add(c); }); UNDO.push(function () { cls.split(' ').forEach(function (c) { if (c) el.classList.remove(c); }); }); }
  function prodNo() { return (/[?&]product_no=(\d+)/.exec(location.search) || /^\/product\/[^\/]+\/(\d+)\//.exec(path) || [])[1] || (/^\d+$/.test(String(window.iProductNo || '')) ? String(window.iProductNo) : ''); }

  // ---- 통계: 배너 노출 · 클릭, 상품 조회 · 주문 ----
  // 몰마다 정한 '기록 받을 주소'(data.stat)가 있을 때만 센다. 비어 있으면 아무것도 보내지 않는다.
  // 시험 주소(?mbtest=1)와 검색 로봇은 세지 않는다. 보내는 것은 몰 번호와 숫자뿐이다 (개인 정보 없음).
  var ST = { q: {}, n: 0, seen: {}, url: '', mid: '', io: null, bound: false, beat: false };
  function statOn(data) { return !!(data && /^https:\/\/[^\s"'<>]+$/i.test(data.stat || '') && /^[a-z0-9]{1,16}$/.test(data.mid || '')); }
  function statSend(o) {
    var body = JSON.stringify(o);
    try {
      if (!(navigator.sendBeacon && navigator.sendBeacon(ST.url, new Blob([body], { type: 'text/plain' }))))
        fetch(ST.url, { method: 'POST', body: body, mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain' } }).catch(function () { });
    } catch (x) { }
  }
  function statFlush() { if (!ST.n || !ST.url) return; var c = ST.q; ST.q = {}; ST.n = 0; statSend({ mid: ST.mid, c: c }); }
  function statPush(key, k) { (ST.q[key] || (ST.q[key] = [0, 0]))[k]++; if (++ST.n >= 40) statFlush(); }
  function statAdd(el, k) {
    var gr = el.closest('[data-mbg]'), g = gr ? gr.getAttribute('data-mbg') : '', b = el.getAttribute('data-mbb') || '';
    if (!/^[a-z0-9]{1,16}$/.test(g) || !/^[a-z0-9]{1,16}$/.test(b)) return;
    var key = g + '|' + b;
    if (k === 0) { if (ST.seen[key]) return; ST.seen[key] = 1; }
    statPush(key, k);
  }
  function visitId() { try { var v = sessionStorage.getItem('mb-sid'); if (!v) { v = Math.random().toString(36).slice(2, 12); sessionStorage.setItem('mb-sid', v); } return v; } catch (x) { return ''; } }
  // 주문 완료 화면: 주문에 든 상품마다 주문 1 (같은 주문은 한 번만)
  function orderCount() {
    var oid = (/[?&]order_id=([\w-]+)/.exec(location.search) || [])[1] || '', key = 'mb-od-' + (oid || path), nos = {};
    try { var box = oid ? localStorage : sessionStorage; if (box.getItem(key)) return; box.setItem(key, '1'); } catch (x) { return; }
    [].forEach.call((q('#contents') || document.body).querySelectorAll('a[href*="product_no="], a[href*="/product/"]'), function (a) {
      var h = a.getAttribute('href') || '', m = /[?&]product_no=(\d+)/.exec(h) || /\/product\/[^\/]+\/(\d+)\//.exec(h); if (m) nos[m[1]] = 1;
    });
    Object.keys(nos).slice(0, 30).forEach(function (n) { statPush('p|' + n, 1); });
    statFlush();
  }
  function statWatch(data, sc) {
    if (test || !statOn(data) || /bot|crawl|spider|slurp|lighthouse/i.test(navigator.userAgent || '')) return;
    ST.url = data.stat; ST.mid = data.mid;
    if ('IntersectionObserver' in window) {
      if (!ST.io) ST.io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { statAdd(e.target, 0); ST.io.unobserve(e.target); } }); }, { threshold: 0.5 });
      [].forEach.call(document.querySelectorAll('[data-mbg] [data-mbb]'), function (el) { if (!el.__mbs) { el.__mbs = 1; ST.io.observe(el); } });
    }
    var no = sc === 'detail' ? prodNo() : '';
    if (no && !ST.beat) {
      ST.beat = true;
      try { if (!sessionStorage.getItem('mb-pv-' + no)) { sessionStorage.setItem('mb-pv-' + no, '1'); statPush('p|' + no, 0); } } catch (x) { }   // 조회: 한 번 들어와서 같은 상품은 한 번만
      var sid = visitId(), beat = function () { if (sid && document.visibilityState === 'visible') statSend({ mid: ST.mid, live: no, sid: sid }); };
      beat(); setInterval(beat, 30000);
    }
    if (sc === 'done') orderCount();
    if (ST.bound) return; ST.bound = true;
    document.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a[href]') : null, bn = a && (a.closest('[data-mbb]') || a.querySelector('[data-mbb]'));
      if (bn && bn.closest('[data-mbg]')) statAdd(bn, 1);
    }, true);
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') statFlush(); });
    window.addEventListener('pagehide', statFlush);
    setInterval(statFlush, 15000);
  }

  // ---- 상품 상세: 구매 인원 표시 · 커스텀 옵션 · 탭 순서 · 레이아웃 ----
  function socialFx(D, data, box) {
    var S = D.social || {}, no = prodNo();
    if (!S.on || !statOn(data) || !no || !box || !window.fetch) return;
    fetch(data.stat.replace(/\/+$/, '') + '/p?mid=' + data.mid + '&no=' + no).then(function (r) { return r.ok ? r.json() : null; }).then(function (r) {
      if (!r || !box.parentNode || q('[data-mbx-root="detail-soc"]')) return;
      put('detail-soc', MB.social(S, r), box, 'beforebegin');
    }).catch(function () { });
  }
  function optFx(D, o) {
    var O = D.opt || {}; if (!O.on) return;
    [].forEach.call(document.querySelectorAll('.xans-product-option select[id^="product_option_id"], .xans-product-option select[name^="option"]'), function (s) {
      if (s.__mbo || (s.closest && s.closest('.displaynone'))) return;
      var box = document.createElement('div'); box.className = 'mbd-opt' + (O.shape === 'pill' ? ' mbd-opt-pill' : ''); box.setAttribute('role', 'group'); box.setAttribute('aria-label', s.getAttribute('option_title') || '옵션 선택');
      s.parentNode.insertBefore(box, s); s.__mbo = box;
      var draw = function () {
        var ops = [];
        [].forEach.call(s.options, function (op) { if (op.value && op.value !== '*' && op.value !== '**') ops.push({ v: op.value, t: (op.textContent || '').trim(), off: op.disabled, on: s.value === op.value }); });
        var h = MB.optHtml(O, ops, o); if (box.__h !== h) { box.__h = h; box.innerHTML = h; }
        box.hidden = !h; s.classList.toggle('mbd-opt-hide', !!h);
        if (h) { s.setAttribute('tabindex', '-1'); s.setAttribute('aria-hidden', 'true'); } else { s.removeAttribute('tabindex'); s.removeAttribute('aria-hidden'); }
      };
      var later = function () { setTimeout(draw, 0); setTimeout(draw, 300); setTimeout(draw, 1200); };
      box.addEventListener('click', function (e) {
        var b = e.target.closest('button[data-v]'); if (!b || b.disabled) return;
        s.value = b.getAttribute('data-v');
        var ev; try { ev = new Event('change', { bubbles: true }); } catch (x) { ev = document.createEvent('HTMLEvents'); ev.initEvent('change', true, false); }
        s.dispatchEvent(ev);
        later();
      });
      s.addEventListener('change', later);
      var ob = 'MutationObserver' in window ? new MutationObserver(draw) : null; if (ob) ob.observe(s, { childList: true, subtree: true, attributes: true, attributeFilter: ['disabled'] });
      draw();
      UNDO.push(function () { if (ob) ob.disconnect(); s.removeEventListener('change', later); box.remove(); s.classList.remove('mbd-opt-hide'); s.removeAttribute('tabindex'); s.removeAttribute('aria-hidden'); s.__mbo = null; });
    });
  }
  var TABS = { detail: ['#prdDetail', '#detail'], info: ['#prdInfo', '#guide'], review: ['#prdReview', '#review'], qna: ['#prdQnA', '#qna'] };
  function tabKey(h) { for (var k in TABS) if (TABS[k].indexOf(h) >= 0) return k; return ''; }
  function tabOrderFx(D) {
    var ord = String(D.tabOrder || '').split(',').filter(function (k) { return TABS[k]; }); if (ord.length < 2) return;
    Object.keys(TABS).forEach(function (k) { if (ord.indexOf(k) < 0) ord.push(k); });
    // 탭 메뉴 안의 순서
    [].forEach.call((q('#contents') || document.body).querySelectorAll('ul'), function (ul) {
      var key = function (li) { var a = li.querySelector('a[href^="#"]'); return a ? tabKey(a.getAttribute('href')) : ''; };
      var lis = [].filter.call(ul.children, key); if (lis.length < 2) return;
      var orig = [].slice.call(ul.children);
      ord.forEach(function (k) { lis.forEach(function (li) { if (key(li) === k) ul.appendChild(li); }); });
      UNDO.push(function () { orig.forEach(function (li) { ul.appendChild(li); }); });
    });
    // 내용 덩어리의 순서. 덩어리 = 그 탭의 내용 + 바로 뒤에 붙여 둔 배너, 맨 앞 덩어리는 그 위의 탭 메뉴까지
    var secs = [], par = null;
    Object.keys(TABS).forEach(function (k) { var el = q(TABS[k][0]); if (el && (!par || el.parentNode === par)) { par = el.parentNode; secs.push({ k: k, el: el }); } });
    if (secs.length < 2) return;
    var kids = [].slice.call(par.childNodes), isSec = function (n) { return secs.some(function (x) { return x.el === n; }); };
    secs.sort(function (a, b) { return kids.indexOf(a.el) - kids.indexOf(b.el); });
    var navish = function (n) { return n.nodeType === 1 && !isSec(n) && ((n.id && ['detail', 'guide', 'review', 'qna'].indexOf(n.id) >= 0) || !!n.querySelector('a[href="#prdDetail"],a[href="#detail"],a[href="#prdReview"],a[href="#review"]')); };
    secs.forEach(function (x, i) {
      x.nodes = [x.el];
      if (!i) { var p = x.el.previousSibling; while (p && (p.nodeType !== 1 || navish(p) || p.hasAttribute('data-mbx-root'))) { x.nodes.unshift(p); p = p.previousSibling; } while (x.nodes.length && x.nodes[0].nodeType !== 1) x.nodes.shift(); }
      var nx = x.el.nextSibling; while (nx && nx.nodeType === 1 && (nx.hasAttribute('data-mbx-root') || nx.classList.contains('mbd-fold'))) { x.nodes.push(nx); nx = nx.nextSibling; }
    });
    var mk = document.createComment('mb-tabs'); par.insertBefore(mk, secs[0].nodes[0]);
    ord.forEach(function (k) { secs.forEach(function (x) { if (x.k === k) x.nodes.forEach(function (n) { par.insertBefore(n, mk); }); }); });
    mk.remove();
    UNDO.push(function () { kids.forEach(function (n) { if (n.parentNode === par) par.appendChild(n); }); });
  }
  // 상품정보표시 설정: 항목마다 글자 크기 · 색 · 굵기 · 표시. 스킨의 기본 정보 표에서 항목 이름으로 줄을 찾는다
  var INFO = { name: /^상품명$/, summary: /^(상품)?요약(정보|설명)$/, simple: /^(상품)?간략설명$/, retail: /^소비자가$/, price: /^판매가$/, sale: /^(할인판매가|혜택가|최적할인가)$/ };
  function infoFx(D, o) {
    var I = D.info || {}, det = q('.xans-product-detail'); if (!det) return;
    var rows = [].slice.call(det.querySelectorAll('.xans-product-detaildesign tr'));
    var paint = function (el, c) {
      var old = el.style.cssText, z = +(o.mode === 'mo' ? c.m : c.pc);
      if (z) el.style.setProperty('font-size', z + 'px', 'important');
      if (col(c.c, '')) el.style.setProperty('color', c.c, 'important');
      if (c.b) el.style.setProperty('font-weight', '700', 'important');
      UNDO.push(function () { el.style.cssText = old; });
    };
    Object.keys(INFO).forEach(function (k) {
      var c = I[k]; if (!c || !(c.hide || +c.pc || +c.m || col(c.c, '') || c.b)) return;
      rows.forEach(function (tr) {
        var th = tr.querySelector('th'); if (!th || !INFO[k].test((th.textContent || '').replace(/\s/g, ''))) return;
        if (c.hide) { addCls(tr, 'mbd-lay-gone'); return; }
        var td = tr.querySelector('td'); if (td) { paint(td, c); [].forEach.call(td.querySelectorAll('span, strong, em, b'), function (el) { paint(el, c); }); }
      });
      if (k === 'name' && !c.hide) [].forEach.call(det.querySelectorAll('.headingArea h1, .headingArea h2'), function (el) { paint(el, c); });
    });
  }
  // 상품 사진 목록: 대표 사진 + 추가 사진(큰 것)
  function galImgs(imgA) {
    var out = [], seen = {}, add = function (b, sm) { if (b && !seen[b]) { seen[b] = 1; out.push({ b: b, s: sm || b }); } };
    var big = imgA.querySelector('img.BigImage, img.bigImage, .prdImg img, .keyImg img');
    if (big) add(big.getAttribute('src'));
    [].forEach.call(imgA.querySelectorAll('.xans-product-addimage img'), function (im) {
      var sm = im.getAttribute('src') || ''; if (!/\/product\/extra\//.test(sm)) return;   // 첫 칸(대표 사진의 작은 판)은 건너뛴다
      add(sm.replace(/\/product\/extra\/(small|tiny|medium)\//, '/product/extra/big/'), sm);
    });
    return out;
  }
  function imgTag(x, lazy) { return '<img src="' + esc(x.b) + '" alt=""' + (lazy ? ' loading="lazy"' : '') + (x.s !== x.b ? ' onerror="this.onerror=null;this.src=\'' + esc(x.s) + '\'"' : '') + '>'; }
  function layoutFx(D, o) {
    var det = q('.xans-product-detail'), add = q('.xans-product-additional'), info = det && det.querySelector('.infoArea'), imgA = det && det.querySelector('.xans-product-image, .imgArea');
    var wide = window.matchMedia('(min-width: 1025px)').matches;
    // PC 썸네일 위치 · 모바일 사진 넘김
    if (imgA) {
      var list = null, main = null, imgs = galImgs(imgA);
      [].some.call(imgA.querySelectorAll('.xans-product-addimage'), function (l) { var m = l.parentNode.querySelector(':scope > .prdImg, :scope > .keyImg, :scope > .thumbnail'); if (m && l.offsetParent !== null) { list = l; main = m; return true; } });
      if (o.mode !== 'mo' && list && /^(r|l|b)$/.test(D.thumbPc || '')) addCls(list.parentNode, 'mbd-th mbd-th-' + D.thumbPc);
      if (o.mode !== 'mo' && list && D.thumbPc === 'two' && imgs.length > 1) {
        addCls(list.parentNode, 'mbd-th-two');
        var tw = document.createElement('div'); tw.className = 'mbd-two'; tw.setAttribute('data-mbx-root', 'detail-two'); tw.innerHTML = imgs.map(function (x, i) { return imgTag(x, i > 1); }).join(''); list.parentNode.appendChild(tw);
      }
      if (o.mode === 'mo' && /^(num|dot|thumb)$/.test(D.thumbMo || '') && imgs.length > 1) {
        var kind = D.thumbMo, g = document.createElement('div'); g.className = 'mbd-gal'; g.setAttribute('data-mbx-root', 'detail-gal');
        g.innerHTML = '<div class="mbd-gal-t">' + imgs.map(function (x, i) { return imgTag(x, i > 0); }).join('') + '</div>' +
          (kind === 'num' ? '<span class="mbd-gal-n"><b>1</b> / ' + imgs.length + '</span>' : kind === 'dot' ? '<span class="mbd-gal-d">' + imgs.map(function (_, i) { return '<i' + (i ? '' : ' class="on"') + '></i>'; }).join('') + '</span>'
            : '<div class="mbd-gal-s">' + imgs.map(function (x, i) { return '<button type="button" data-n="' + i + '"' + (i ? '' : ' class="on"') + ' aria-label="사진 ' + (i + 1) + '"><img src="' + esc(x.s) + '" alt=""></button>'; }).join('') + '</div>');
        imgA.insertBefore(g, imgA.firstChild); addCls(imgA, 'mbd-galon');
        var tr = g.firstChild, tm, at = function (n) {
          if (kind === 'num') g.querySelector('.mbd-gal-n b').textContent = n + 1;
          else [].forEach.call(g.querySelectorAll(kind === 'dot' ? '.mbd-gal-d i' : '.mbd-gal-s button'), function (el, i) { el.classList.toggle('on', i === n); });
        };
        tr.addEventListener('scroll', function () { clearTimeout(tm); tm = setTimeout(function () { at(Math.round(tr.scrollLeft / Math.max(1, tr.clientWidth))); }, 80); }, { passive: true });
        g.addEventListener('click', function (e) { var b = e.target.closest('button[data-n]'); if (b) tr.scrollTo({ left: +b.getAttribute('data-n') * tr.clientWidth, behavior: 'smooth' }); });
      }
    }
    // 상세 레이아웃 (PC 넓은 화면에서만): info = 상품 정보 전체를 오른쪽에 고정, buy = 옵션 · 구매만 오른쪽에 고정
    if (!wide || !det || !add || !info || (D.layout !== 'info' && D.layout !== 'buy')) return;
    var lay = document.createElement('div'), L = document.createElement('div'), Rr = document.createElement('div');
    lay.className = 'mbd-lay mbd-lay-' + D.layout; L.className = 'mbd-lay-l'; Rr.className = 'mbd-lay-r'; lay.appendChild(L); lay.appendChild(Rr);
    if (D.layout === 'info') {
      if (!imgA) return;
      det.parentNode.insertBefore(lay, det); UNDO.push(function () { lay.remove(); });
      moveNode(imgA, L); moveNode(add, L); moveNode(info, Rr); addCls(det, 'mbd-lay-gone');
    } else {
      var set = [];
      [].forEach.call(info.querySelectorAll('.xans-product-option, .guideArea, #totalProducts, #totalPrice, .xans-product-action'), function (el) {
        if (el.id === 'orderFixArea' || /\bgFixed\b/.test(el.className)) return;
        if (/^(TBODY|TR|TD)$/.test(el.tagName)) el = el.closest('table') || el;
        if (set.indexOf(el) < 0 && !set.some(function (x) { return x.contains(el); })) set.push(el);
      });
      if (!set.length) return;
      add.parentNode.insertBefore(lay, add); UNDO.push(function () { lay.remove(); });
      var nm = q('meta[property="og:title"]'), pm = q('meta[property="product:sale_price:amount"]') || q('meta[property="product:price:amount"]'), pr = pm ? digits(pm.content) : 0;
      Rr.innerHTML = '<div class="mbd-lay-h"><b>' + esc(nm ? nm.content.replace(/\s+-\s+[^-]*$/, '') : '') + '</b>' + (pr ? '<em>' + pr.toLocaleString('ko-KR') + '원</em>' : '') + '</div>';
      moveNode(add, L); set.forEach(function (el) { moveNode(el, Rr); });
    }
  }
  // 리뷰 상세(글 읽기) 화면 모양
  function reviewRead(Rv) {
    var rd = Rv.read || {}, box = q('.xans-board-read'); if (!box) return;
    var cls = (rd.style === 'card' ? 'mbr-card ' : rd.style === 'wide' ? 'mbr-wide ' : '') + (rd.imgFull ? 'mbr-img ' : '') + (rd.hideMeta ? 'mbr-nometa ' : '') + (rd.hideProd ? 'mbr-noprod ' : '');
    if (cls) addCls(document.documentElement, cls);
    if (rd.hideMeta) [].forEach.call(box.querySelectorAll('tr'), function (tr) { var th = tr.querySelector('th'); if (th && /조회|작성일|아이피|IP/i.test(th.textContent || '')) addCls(tr, 'mbr-x'); });
  }

  var LOGIN = {
    card: 'body{background:#f3f4f6}.xans-member-login{max-width:440px;margin:40px auto!important;padding:36px 32px!important;background:#fff;border-radius:14px;box-shadow:0 4px 24px rgba(0,0,0,.08)}',
    minimal: '.xans-member-login{max-width:400px;margin:40px auto!important}.xans-member-login input[type=text],.xans-member-login input[type=password]{border:0!important;border-bottom:1px solid #1d2420!important;border-radius:0!important;background:none!important}.xans-member-login [class*=sns] a,.xans-member-login .snsArea a{border-radius:50%!important}',
    sns: '.xans-member-login{max-width:440px;margin:40px auto!important;display:flex;flex-direction:column}.xans-member-login [class*=sns],.xans-member-login .snsArea{order:-1;margin-bottom:24px}'
  };
  function hit(c, sc) {
    if (c.on === false) return false; if (c.scope !== 'custom') return true;
    return (c.screens || []).indexOf(sc) >= 0 || (c.paths || []).some(function (p) { return p && path.indexOf(p) === 0; });
  }
  function samePath(p) { p = String(p || '').split(/[?#]/)[0]; return p && p !== '/' && (path === p || path === p.replace(/\/$/, '')); }

  // 상품 목록: 스킨이 적어 둔 값(소비자가 · 판매가 · 할인판매가)으로 할인율 딱지를 붙인다
  function listRate() {
    [].forEach.call(document.querySelectorAll('ul.prdList > li'), function (li) {
      if (li.querySelector('.mbl-rate')) return;
      var v = {};
      [].forEach.call(li.querySelectorAll('.spec li, .xans-product-listitem li'), function (r) {
        var t = r.querySelector('.title'), k = t ? (t.textContent || '').replace(/[\s:]/g, '') : '', n; if (!k) return;
        var c = r.cloneNode(true), tt = c.querySelector('.title'); if (tt) tt.remove();
        n = digits((/[0-9][0-9,]*/.exec(c.textContent || '') || [''])[0]); if (n) v[k] = n;
      });
      var from = Math.max(v['소비자가'] || 0, v['판매가'] || 0), to = v['할인판매가'] || v['판매가'] || 0;
      if (!from || !to || to >= from) return;
      var th = li.querySelector('.thumbnail, .prdImg') || li, b = document.createElement('i');
      b.className = 'mbl-rate'; b.textContent = Math.round((from - to) / from * 100) + '%';
      if (getComputedStyle(th).position === 'static') th.style.position = 'relative';
      th.appendChild(b);
    });
  }
  // 상품 상세: 알리미 · 말풍선 · 하단 구매 바 · 더보기 · 영상 모아보기
  function detailFx(D, o, data) {
    var buy = q(D.buySel || '.xans-product-action a[onclick*="product_submit(1"], .xans-product-action #actionBuy, #actionBuy'), box = buy && buy.closest ? (buy.closest('.xans-product-action') || buy.parentNode) : null;
    var pm = q('meta[property="product:sale_price:amount"]') || q('meta[property="product:price:amount"]'), price = pm ? digits(pm.content) : digits(window.product_price);
    if (box) {
      put('detail-top', MB.detailTop(D, o, price), box, 'beforebegin');
      var bw = buy.closest('.action_button, .ec-base-button') || buy;
      put('detail-tip', MB.detailTip(D), bw, 'beforebegin');
      socialFx(D, data, box);
    }
    var dd = q('.xans-product-detail .xans-product-detaildesign'); if (dd) put('detail-mini', MB.miniHtml(D, o), dd, 'afterend');
    infoFx(D, o); optFx(D, o); tabOrderFx(D); layoutFx(D, o);
    var bar = D.bar || {};
    if (bar.on && buy && !(bar.dev === 'mo' && o.mode !== 'mo')) {
      var nm = q('meta[property="og:title"]'), name = nm ? nm.content.replace(/\s+-\s+[^-]*$/, '') : '';
      var w = put('detail-bar', '<div class="mbd-buy" hidden><span><b>' + esc(name) + '</b>' + (price ? '<em>' + price.toLocaleString('ko-KR') + '원</em>' : '') + '</span><button type="button">' + esc(bar.text || '구매하기') + '</button></div>', document.body, 'beforeend');
      var el = w.firstChild;
      // 옵션을 골라야 할 수 있으므로 바로 주문하지 않고, 원래 구매 버튼 자리로 데려간다
      el.querySelector('button').addEventListener('click', function () { buy.scrollIntoView({ behavior: 'smooth', block: 'center' }); if (buy.focus) buy.focus({ preventScroll: true }); });
      if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { el.hidden = es[0].isIntersecting; document.documentElement.classList.toggle('mbd-has-bar', !el.hidden); }).observe(buy); else el.hidden = false;
    }
    var pd = q('#prdDetail'), fold = D.fold || {};
    if (pd) {
      var reels = D.reels || {};
      if (reels.on && (reels.items || []).length) put('detail-reels', MB.widget({ id: 'reels', type: 'shorts', title: reels.title, items: reels.items, perPc: 5, perMo: 2.3, show: 'video', first: 'thumb', pad: 'custom', padPcT: 40, padPcB: 40, padMoT: 24, padMoB: 24 }, o), pd, 'beforebegin');
      if (pd.hasAttribute('data-mbfold')) { pd.removeAttribute('data-mbfold'); pd.style.maxHeight = ''; }   // 화면 폭이 바뀌어 다시 그릴 때
      if (fold.on) {
        var hh = Math.max(300, +(o.mode === 'mo' ? fold.hMo : fold.hPc) || 1200);
        var apply = function () {
          if (pd.hasAttribute('data-mbfold') || pd.scrollHeight < hh + 200) return;
          pd.setAttribute('data-mbfold', 'close'); pd.style.maxHeight = hh + 'px';
          var fb = document.createElement('div'); fb.className = 'mbd-fold'; fb.setAttribute('data-mbx-root', 'detail-fold');
          fb.innerHTML = '<button type="button" aria-expanded="false">' + esc(fold.text || '상세정보 더보기') + ' ▾</button>';
          pd.insertAdjacentElement('afterend', fb);
          fb.firstChild.addEventListener('click', function () {
            var open = pd.getAttribute('data-mbfold') === 'close';
            pd.setAttribute('data-mbfold', open ? 'open' : 'close'); pd.style.maxHeight = open ? 'none' : hh + 'px';
            this.setAttribute('aria-expanded', open); this.textContent = open ? '상세정보 접기 ▴' : (fold.text || '상세정보 더보기') + ' ▾';
            if (!open) pd.scrollIntoView({ block: 'start' });
          });
        };
        apply(); window.addEventListener('load', apply); setTimeout(apply, 2500);   // 상세 이미지가 늦게 뜨는 몰을 위해 다시 본다
      }
    }
  }
  // 리뷰 게시판: 목록 위 띠배너 · 포토 리뷰 모아보기, 글쓰기 화면의 작성 안내 팝업
  function reviewFx(Rv, o) {
    var bno = (/[?&]board_no=(\d+)/.exec(location.search) || /\/(?:board|article)\/[^\/]+\/(\d+)\//.exec(path) || [])[1];
    if (String(bno || '') !== String(parseInt(Rv.board, 10) || 4)) return;
    if (/\/read\.html$|^\/article\/[^\/]+\/\d+\/\d+\/?$/.test(path)) reviewRead(Rv);
    var c = q('#contents') || document.body;
    if (/\/list\.html$|\/board\/[^\/]+\/\d+\/?$/.test(path)) {
      var h = '', band = Rv.band || {}, ph = Rv.photo || {};
      if (band.on !== false && (band.items || []).length) h += MB.widget({ id: 'revband', type: 'fullImg', items: band.items }, o);
      if (ph.on) h += MB.widget({ id: 'revphoto', type: 'review', title: ph.title || 'PHOTO REVIEW', board: bno, max: +ph.max || 10, view: 'photo', perPc: 5, perMo: 3, sum: !!ph.sum, pad: 'custom', padPcT: 30, padPcB: 30, padMoT: 20, padMoB: 20 }, o);
      put('review', h, c, 'afterbegin');
    }
    var g = Rv.guide || {};
    if (/\/write\.html$/.test(path) && g.on && (g.title || g.text || g.pc)) {
      try { if (localStorage.getItem('mbx-hide-revguide') === MB.today()) return; } catch (x) { }
      put('review-guide', MB.reviewGuide(Rv, o), document.body, 'beforeend');
    }
  }

  function mountEd(data, o) {
    var ed = data.ed; if (!ed) return;
    var sc = screen(), mo = o.mode === 'mo', t = ed.top || {}, tl = t.layout || {}, b = ed.bottom || {}, bl = b.layout || {}, s = (ed.design || {}).screen || {}, pg = ed.pages || {}, M = pg.main || {}, L = pg.list || {}, D = pg.detail || {}, G = pg.login || {};
    var css = MB.edCss(ed, ':root');
    if (/^#[0-9a-f]{3,8}$/i.test(s.bg || '')) css += 'body{background:' + s.bg + '}';
    if (tl.own) { css += (tl.hide || '#header') + '{display:none!important}'; if (tl.type === 'side' && !mo) css += 'body{padding-left:220px}'; }
    if (bl.own && bl.hideSkin) css += (bl.hide || '#footer') + '{display:none!important}';
    if (sc === 'main' && M.hideSkin) css += (M.sel || '#contents') + '>*:not([data-mbx-root]){display:none!important}';
    if (sc === 'list' && (mo ? +L.colsMo : +L.colsPc)) css += 'ul.prdList{display:grid!important;grid-template-columns:repeat(' + (mo ? +L.colsMo : +L.colsPc) + ',minmax(0,1fr))!important;gap:28px 16px}ul.prdList>li{width:auto!important;float:none!important;margin:0!important}';
    if (sc === 'list' && (L.style === 'card' || L.style === 'shadow')) css += 'ul.prdList>li{padding:12px!important;border-radius:max(var(--mb-r,0px),10px);background:#fff;' + (L.style === 'card' ? 'border:1px solid #e3e6ea' : 'box-shadow:0 2px 14px rgba(0,0,0,.09)') + '}';
    if (sc === 'detail' && parseInt(D.width, 10)) css += '#contents{max-width:' + parseInt(D.width, 10) + 'px;margin-left:auto;margin-right:auto}';
    if (sc === 'detail') {   // 상세 탭 숨김
      var ht = D.hideTabs || {};
      [['info', '#prdInfo', '#guide'], ['review', '#prdReview', '#review'], ['qna', '#prdQnA', '#qna']].forEach(function (x) { if (ht[x[0]]) css += x[1] + ',li:has(>a[href="' + x[1] + '"]),li:has(>a[href="' + x[2] + '"]){display:none!important}'; });
    }
    if (sc === 'login' && LOGIN[G.design]) css += LOGIN[G.design];
    var codes = (ed.codes || []).filter(function (c) { return hit(c, sc); });
    codes.forEach(function (c) { css += '\n' + (c.css || ''); });
    var st = document.getElementById('mbx-ed') || document.head.appendChild(document.createElement('style')); st.id = 'mbx-ed'; st.textContent = css;
    var fu = MB.fontUrl(ed);
    if (fu && !document.getElementById('mbx-font')) { var ln = document.createElement('link'); ln.id = 'mbx-font'; ln.rel = 'stylesheet'; ln.href = fu; document.head.appendChild(ln); }

    var wrap = q('#wrap') || document.body;
    put('top', MB.strip(ed, o) + (tl.own ? MB.header(ed, o, data.mall) : ''), wrap, 'afterbegin');
    var lg = t.logo || {};
    if (!tl.own && lg.swap && lg.kind !== 'text' && lg.pc) { var im = q(lg.sel || '.xans-layout-logotop img, #header .logo img, h1.logo img'); if (im) { im.src = o.img(mo && !lg.same ? (lg.mo || lg.pc) : lg.pc); im.removeAttribute('srcset'); if (lg.alt) im.alt = lg.alt; } }

    if (sc === 'main') { var mh = MB.page(M.widgets, o), slot = q('[data-mb-main]'); if (slot) slot.innerHTML = mh; else put('main', mh, q(M.sel || '#contents'), 'afterbegin'); }
    (pg.custom || []).concat([pg.brand, pg.partner].filter(Boolean)).forEach(function (p) {
      if (!samePath(p.path)) return;
      var hd = (p.title || p.text || p.pc) ? MB.widget({ id: 'pagehead', type: p.pc ? 'fixed' : 'text', items: [{ pc: p.pc, mo: p.same ? p.pc : p.mo, title: p.title, sub: p.text, ts: p.ts, color: p.pc ? '#ffffff' : '' }], pad: 'custom', padPcT: p.gapT, padPcB: p.gapB, padMoT: p.gapT, padMoB: p.gapB }, o) : '';
      put('page', hd + MB.page(p.widgets, o), q(p.sel || '#contents'), 'afterbegin');
    });
    if (sc === 'list') {
      var cn = (/[?&]cate_no=(\d+)/.exec(location.search) || /\/category\/[^\/]*\/(\d+)\//.exec(path) || [])[1], cb = (L.banners || {})[cn];
      if (cb && (cb.pc || cb.mo)) put('catban', MB.widget({ id: 'catban', type: 'fullImg', items: [cb], pad: L.pad, padPcT: L.padPcT, padPcB: L.padPcB, padMoT: L.padMoT, padMoB: L.padMoB }, o), q('#contents'), 'afterbegin');
    }
    if (sc === 'login') {
      var lf = q('.xans-member-login'), lh = (G.notice ? '<p style="margin:0 0 16px;text-align:center;font-size:14px">' + nl(G.notice) + '</p>' : '') + (G.bannerOn !== false ? MB.widget({ id: 'loginban', type: 'fullImg', items: G.items || [] }, o) : '');
      if (lf) put('login', lh, lf, G.pos === 'below' ? 'beforeend' : 'afterbegin');
    }
    if (sc === 'list' && L.rate) listRate();
    if (sc === 'detail') detailFx(D, o, data);
    if (sc === 'board') reviewFx(pg.review || {}, o);
    if (bl.own) put('foot', MB.footer(ed, o, data.mall), q('#footer') || wrap, q('#footer') ? 'beforebegin' : 'beforeend');
    var pops = MB.quick(ed, o);
    if (sc === 'main') pops += MB.popup(ed, 'main', o) + MB.popup(ed, 'mainBottom', o);
    if (sc === 'detail') pops += MB.popup(ed, 'detail', o);
    if (sc === 'list') pops += MB.popup(ed, 'list', o);
    put('float', pops, document.body, 'beforeend');

    var head = q('.mbh');
    if (head) {
      if (q('.xans-layout-statelogon')) head.classList.add('mbh-logon');
      var bc = q('.xans-layout-orderbasketcount'), n = bc ? (/\d+/.exec(bc.textContent) || [0])[0] : 0, ce = head.querySelector('.mbh-cnt'); if (ce) { ce.textContent = n; ce.style.display = +n ? '' : 'none'; }
      var sf = head.querySelector('.mbh-sf'), rc = t.recent || {};
      var terms = function () { try { return JSON.parse(localStorage.getItem('mb-terms') || '[]'); } catch (x) { return []; } };
      sf.addEventListener('submit', function () { var v = sf.keyword.value.trim(); if (!v || rc.on === false) return; try { localStorage.setItem('mb-terms', JSON.stringify([v].concat(terms().filter(function (x) { return x !== v; })).slice(0, 10))); } catch (x) { } });
      MB.headAct = function (el, e) {
        e.preventDefault();
        if (el.getAttribute('data-mbh') === 'search') {
          sf.hidden = !sf.hidden;
          if (!sf.hidden) { sf.querySelector('.mbh-rc').innerHTML = rc.on === false ? '' : terms().slice(0, +rc.count || 5).map(function (x) { return '<a href="/product/search.html?keyword=' + encodeURIComponent(x) + '">' + esc(x) + '</a>'; }).join(''); sf.keyword.focus(); }
        } else { var dr = head.querySelector('.mbh-dr'); dr.hidden = !dr.hidden; }
      };
    }
    if (sc === 'detail') {   // 최근 본 상품 (퀵메뉴용)
      try {
        var pn = (/[?&]product_no=(\d+)/.exec(location.search) || /\/(\d+)\/(?:category|display)?/.exec(path) || [])[1], oi = q('meta[property="og:image"]');
        if (pn && oi) { var rl = JSON.parse(localStorage.getItem('mb-recent') || '[]').filter(function (r) { return r.n !== pn; }); rl.unshift({ n: pn, i: oi.content, u: location.pathname + location.search }); localStorage.setItem('mb-recent', JSON.stringify(rl.slice(0, 5))); }
      } catch (x) { }
    }
    var rq = q('[data-mbq="recent"]');
    if (rq) { try { rq.innerHTML = JSON.parse(localStorage.getItem('mb-recent') || '[]').slice(0, 3).map(function (r) { return '<a href="' + esc(r.u) + '" aria-label="최근 본 상품"><img src="' + esc(r.i) + '" alt=""></a>'; }).join(''); } catch (x) { } }
    if (s.reveal && s.reveal !== 'none' && 'IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('mbw-in2'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
      [].forEach.call(document.querySelectorAll('section.mbw'), function (el, i) { if (i) { el.classList.add('mbw-rvl'); if (s.reveal === 'up') el.classList.add('mbw-rvu'); io.observe(el); } });
    }
    MB.bind(document, o);
    if (!window.__mbCode) { window.__mbCode = 1; codes.forEach(function (c) { if (c.js) try { new Function(c.js)(); } catch (x) { if (window.console) console.error('몰 배너관리 커스텀 코드 "' + (c.name || '') + '" 오류', x); } }); }
  }

  var lastY = 0;
  window.addEventListener('scroll', function () {
    var h = q('.mbh'); if (!h) return;
    var y = window.pageYOffset, pb = h.querySelector('.mbh-pb'), max = document.documentElement.scrollHeight - window.innerHeight;
    if (pb) pb.style.width = (max > 0 ? Math.min(100, 100 * y / max) : 0) + '%';
    if (h.classList.contains('mbh-fix-up')) h.classList.toggle('mbh-hide', y > lastY && y > 200);
    lastY = y;
  }, { passive: true });

  function mount(data) {
    addCss();
    var old = document.querySelectorAll('[data-mbx-root]');
    for (var i = 0; i < old.length; i++) old[i].remove();
    undoAll();
    var o = {
      mode: mq.matches ? 'mo' : 'pc', ed: data.ed, key: '', tab: window.matchMedia('(min-width: 768px) and (max-width: 1024px)').matches,
      img: function (n) { return n ? (/^https?:\/\//.test(n) ? n : base + n) : ''; },
      get: function (p) { return fetch(p, { credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }); }
    };
    try { mountGroups(data, o); } catch (x) { if (window.console) console.error(x); }
    try { mountEd(data, o); } catch (x) { if (window.console) console.error(x); }
    try { statWatch(data, screen()); } catch (x) { if (window.console) console.error(x); }
  }

  function start() {
    var data = window.__mbData;
    if (!data || !data.groups) return;
    mount(data);
    var on = function () { mount(data); };
    if (mq.addEventListener) mq.addEventListener('change', on); else if (mq.addListener) mq.addListener(on);
    var mq2 = window.matchMedia('(min-width: 1025px)');   // 상세 레이아웃이 바뀌는 폭
    if (mq2.addEventListener) mq2.addEventListener('change', on); else if (mq2.addListener) mq2.addListener(on);
    var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!calm) setInterval(function () {
      var s = document.querySelectorAll('.mbx-slide');
      for (var i = 0; i < s.length; i++) {
        if (s[i].matches(':hover') || s[i].contains(document.activeElement) || s[i].hasAttribute('data-touched')) continue;
        MB.go(s[i], (MB.at[s[i].getAttribute('data-mbg')] || 0) + 1);
      }
    }, 5000);
  }

  var d = document.createElement('script');
  // 자료 파일은 5분 단위로 새로 받는다(카페24 파일 서버가 하루 동안 기억하기 때문)
  d.src = base + (test ? 'mb-data-test.js?t=' + Date.now() : 'mb-data.js?t=' + Math.floor(Date.now() / 6e4));
  d.onload = function () {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  };
  document.head.appendChild(d);
})();
