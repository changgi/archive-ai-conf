/* =====================================================================
   UNBOXING EDITORIAL KIT — unboxing.js
   Renders a full unboxing-editorial landing page from window.UNBOXING_SITE.
   Sections: topbar · header · hero (3D box) · belt · marquee · mission ·
             fragile band · flip cards · tracks (3-col accordion) · hub ·
             FAQ · countdown band · footer · mobile bottom bar
   ===================================================================== */
(function () {
  'use strict';

  var SITE = window.UNBOXING_SITE;
  if (!SITE) return;
  document.documentElement.classList.add('js');

  /* ---------------- utils ---------------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function q(sel, root) { return (root || document).querySelector(sel); }
  function qa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function isExternal(href) { return /^https?:/i.test(href || ''); }
  function linkAttrs(href) { return isExternal(href) ? ' target="_blank" rel="noopener"' : ''; }
  function nl2br(s) { return esc(s).replace(/\n/g, '<br>'); }

  /* ---------------- icon set (24x24 line icons) ---------------- */
  var ICONS = {
    cube: '<path d="M12 2.5 21 7v10l-9 4.5L3 17V7z"/><path d="M3 7l9 4.5L21 7M12 11.5V21.5"/>',
    archive: '<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v10h14V9M9.5 13h5"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/>',
    doc: '<path d="M6 2.5h8l4 4v15H6z"/><path d="M14 2.5v4h4M9 12h6M9 16h6"/>',
    shield: '<path d="M12 2.5l7.5 3v6c0 5-3.5 8.5-7.5 10-4-1.5-7.5-5-7.5-10v-6z"/><path d="M8.5 12l2.5 2.5L16 9.5"/>',
    lock: '<rect x="4.5" y="10.5" width="15" height="10.5" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
    scan: '<path d="M3 8V4h4M21 8V4h-4M3 16v4h4M21 16v4h-4"/><circle cx="12" cy="12" r="3"/>',
    chrome: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/><path d="M12 8.5h9M9 13.5L4 5.5M15 13.5l-4.5 8"/>',
    qr: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM18.5 14v3M14 19.5h7V18"/>',
    chat: '<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',
    grid: '<rect x="3" y="3" width="7.5" height="7.5"/><rect x="13.5" y="3" width="7.5" height="7.5"/><rect x="3" y="13.5" width="7.5" height="7.5"/><rect x="13.5" y="13.5" width="7.5" height="7.5"/>',
    code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4.5l-3 15"/>',
    pen: '<path d="M4 20l1.5-5L16.5 4l3.5 3.5L9 18.5z"/><path d="M14 6.5l3.5 3.5"/>',
    spark: '<path d="M12 2l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/><path d="M19.5 15l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z"/>',
    plug: '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0z"/><path d="M12 17v4"/>',
    film: '<rect x="2.5" y="5" width="19" height="14" rx="1.5"/><path d="M2.5 9h19M2.5 15h19M7 5v14M17 5v14"/><path d="M10 9.5l4 2.5-4 2.5z"/>',
    music: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
    mic: '<rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5 12a7 7 0 0 0 14 0M12 19v3M8 22h8"/>',
    quiz: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9 9.5a3 3 0 1 1 4.5 2.5c-1 .6-1.5 1.2-1.5 2.5"/><circle cx="12" cy="17.5" r=".8" fill="currentColor"/>',
    camera: '<rect x="2" y="7" width="14" height="11" rx="2"/><path d="M16 10.5l6-3v10l-6-3z"/>',
    chart: '<path d="M4 21V3M4 21h17M8 21V13M12.5 21V8M17 21V5"/>',
    bolt: '<path d="M13 2 5 13.5h5L9 22l8-11.5h-5z"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3.4-3.4a4 4 0 0 0-5.7-5.7L11.8 6.5"/><path d="M14 10a4 4 0 0 0-5.7 0L4.9 13.4a4 4 0 0 0 5.7 5.7l1.6-1.6"/>',
    play: '<circle cx="12" cy="12" r="9"/><path d="M10 8l6 4-6 4z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    up: '<path d="M12 20V5M6 11l6-6 6 6"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    refresh: '<path d="M20 12a8 8 0 1 1-2.4-5.7M20 4v5h-5"/>',
    star: '<path d="M12 3l2.7 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17.3 6.5 20.2l1.1-6.2L3 9.6l6.3-.9z"/>'
  };
  function icon(name, cls) {
    return '<svg class="ic' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || ICONS.cube) + '</svg>';
  }

  /* ---------------- shared builders ---------------- */
  function tplMarqueeItems(words) {
    return (words || []).map(function (w) {
      return '<span class="marq-item"><span>' + esc(w) + '</span><span class="marq-dot"></span></span>';
    }).join('');
  }
  function tplStrip(words) {
    var one = tplMarqueeItems(words);
    return '<div class="strip" aria-hidden="true"><div class="marq">' + one + one + '</div></div>';
  }
  function tplFragile(words) {
    var one = tplMarqueeItems(words);
    return '<div class="fragile-wrap"><div class="fragile" aria-hidden="true"><div class="marq">' + one + one + '</div></div></div>';
  }

  /* ---------------- section: topbar ---------------- */
  function tplTopbar() {
    var c = SITE.countdown || {};
    var top = c.topCta || SITE.navCta;
    return '<div class="topbar"><div class="topbar-inner">' +
      '<span class="pill pink" data-cd-pill>D-0</span>' +
      '<span>' + esc(c.label || '개봉까지') + '</span>' +
      '<span class="topbar-time"><span data-cd-d>0</span>일 <span data-cd-h>00</span>시간 <span data-cd-m>00</span>분 <span data-cd-s>00</span>초</span>' +
      (top ? '<a href="' + esc(top.href) + '"' + linkAttrs(top.href) + '>' + esc(top.label) + '</a>' : '') +
      '</div></div>';
  }

  /* ---------------- section: header ---------------- */
  function tplHeader() {
    var b = SITE.brand || {};
    var nav = (SITE.nav || []).map(function (n) {
      return '<a class="navlink" href="' + esc(n.href) + '">' + esc(n.label) + '</a>';
    }).join('');
    var cta = SITE.navCta ? '<a class="cta cta-header" href="' + esc(SITE.navCta.href) + '"' + linkAttrs(SITE.navCta.href) + '>' + esc(SITE.navCta.label) + '</a>' : '';
    return '<header class="site-header" id="siteHeader"><div class="header-inner">' +
      '<a class="logo" href="#top" aria-label="' + esc(SITE.siteName) + ' 홈">' +
      '<span class="logo-mark">' + icon(b.mark || 'cube') + '</span>' +
      '<span class="logo-text"><span class="logo-name">' + esc(b.name) + '</span><span class="logo-sub">' + esc(b.sub) + '</span></span></a>' +
      '<button class="menu-btn" id="menuBtn" type="button" aria-expanded="false" aria-controls="navwrap" aria-label="메뉴 열기">' + icon('menu') + '</button>' +
      '<nav class="navwrap" id="navwrap" aria-label="주요 메뉴">' + nav + cta + '</nav>' +
      '</div></header>';
  }

  /* ---------------- section: hero (with 3D box stage) ---------------- */
  function tplBox(box) {
    var face = Array.isArray(box.face) ? box.face.map(esc).join('<br>') : esc(box.face);
    var icons = (box.icons || []).map(function (ic, i) {
      var delay = (ic.delay != null ? ic.delay : (1.76 + i * 0.09)).toFixed(2);
      return '<span class="ico' + (ic.inv ? ' inv' : '') + (ic.pink ? ' pink' : '') + '" style="--ix:' + (ic.x || 0) + 'px;--iy:' + (ic.y || 0) + 'px;--r:' + (ic.r || 0) + 'deg;--delay:' + delay + 's">' + icon(ic.name) + '</span>';
    }).join('');
    return '<div class="scene" id="scene">' +
      '<div class="box-shadow" aria-hidden="true"></div>' +
      '<div class="rig">' +
        '<div class="pn p-bottom"></div>' +
        '<div class="pn p-back"><span class="pn-side">' + esc(box.back || '') + '</span><span class="pn-mini">SIDE B</span></div>' +
        '<div class="pn p-left"><span class="pn-side">' + esc(box.left || '') + '</span></div>' +
        '<div class="pn p-right"><span class="pn-side">' + esc(box.right || '') + '</span></div>' +
        '<div class="pn p-front"><span class="pf-top">' + esc(box.topline || '') + '</span><strong class="pf-main">' + face + '</strong><span class="pf-sub">' + esc(box.subline || '') + '</span></div>' +
        '<div class="lid-wrap"><div class="lid">' + esc(box.lid || '') + '</div></div>' +
      '</div>' +
      '<div class="icons" aria-hidden="true">' + icons + '</div>' +
      '</div>';
  }

  function tplHero() {
    var h = SITE.hero || {};
    var box = h.box || {};
    var t = h.ticket || {};
    var acts = (h.actions || []).map(function (a, i) {
      return '<a class="' + (i === 0 ? 'cta' : 'solid') + ' cta-lg" href="' + esc(a.href) + '"' + linkAttrs(a.href) + '>' + esc(a.label) + '</a>';
    }).join('');
    var ticket = '<div class="ticket">' +
      '<span class="tape ticket-tape" aria-hidden="true"></span>' +
      '<div class="ticket-part"><span class="ticket-label">' + esc(t.label1) + '</span><span class="ticket-value">' + esc(t.value1) + '</span><span class="ticket-sub">' + esc(t.sub1) + '</span></div>' +
      '<div class="ticket-perf" aria-hidden="true"><span class="ticket-notch l"></span><span class="ticket-notch r"></span></div>' +
      '<div class="ticket-part"><span class="ticket-label">' + esc(t.label2) + '</span><span class="ticket-value">' + esc(t.value2) + '</span><span class="ticket-sub">' + esc(t.sub2) + '</span></div>' +
      '</div>';
    var parcels = '';
    for (var i = 0; i < 7; i++) {
      parcels += '<span class="parcel' + (i % 2 ? ' alt' : '') + '"></span>';
    }
    return '<section class="hero" id="top">' +
      '<div class="hero-inner">' +
        '<div class="hero-copy">' +
          '<p class="hero-kicker">' + esc(h.kicker) + '</p>' +
          '<h1 class="hero-h1">' + esc(h.titleTop) + '<span>' + esc(h.titleAccent) + '</span></h1>' +
          '<p class="hero-tag">' + nl2br(h.tagline) + '</p>' +
          ticket +
          '<div class="hero-actions">' + acts + '</div>' +
        '</div>' +
        '<div class="stagewrap" id="stagewrap"><div class="stage" id="stage">' +
          tplBox(box) +
          '<button class="replay" id="replayBox" type="button">' + icon('refresh') + '<span>' + esc(h.replayLabel || '상자 다시 열기') + '</span></button>' +
        '</div></div>' +
      '</div>' +
      '<div class="belt" aria-hidden="true"><div class="belt-top"></div><div class="rollers"></div><div class="parcels"><div class="parcels-track">' + parcels + parcels + '</div></div><div class="belt-stripe"></div></div>' +
      '</section>';
  }

  /* ---------------- section: mission ---------------- */
  function tplMission() {
    var m = SITE.mission || {};
    var stamp = '';
    if (m.stamp && m.stamp.length) {
      stamp = '<div class="mission-stamp" aria-hidden="true"><div class="stamp-arrows">' + icon('up') + icon('up') + '</div><div class="stamp-box">' +
        m.stamp.map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('') + '</div></div>';
    }
    var heads = (m.headingLines || []).map(function (l) { return '<span>' + esc(l) + '</span>'; }).join('');
    var paras = (m.cardParagraphs || []).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
    return '<section class="mission" id="mission">' + stamp +
      '<div class="mission-inner">' +
        '<div class="mission-copy reveal">' +
          '<p class="tag">' + esc(m.tag) + '</p>' +
          '<h2 class="h2-big">' + heads + '</h2>' +
          '<p class="mission-lead">' + esc(m.lead) + '</p>' +
        '</div>' +
        '<div class="overview-card-wrap">' +
          '<span class="tape overview-tape" aria-hidden="true"></span>' +
          '<div class="paper-card">' +
            '<div class="overview-card-head"><h3>' + esc(m.cardTitle) + '</h3><span class="overview-card-dot"></span></div>' +
            '<div class="overview-card-body">' + paras + '</div>' +
          '</div>' +
        '</div>' +
      '</div></section>';
  }

  /* ---------------- section: tools (flip cards) ---------------- */
  function tplTools() {
    var t = SITE.tools || {};
    var html = '<section class="tools" id="' + esc(t.id || 'tools') + '"><div class="tools-inner">';
    html += '<div class="section-head reveal"><p class="tag">' + esc(t.kicker) + '</p><h2 class="h2-big">' + esc(t.heading) + '</h2>' +
      (t.sub ? '<p class="section-sub">' + esc(t.sub) + '</p>' : '') + '</div>';
    (t.groups || []).forEach(function (g, gi) {
      html += '<div class="group-head reveal"><h3 class="group-tag' + (gi % 2 ? ' alt' : '') + '">' + esc(g.tag) + '</h3>' +
        '<span class="group-count">' + (g.cards || []).length + '</span><span class="group-line"></span></div>';
      if (g.desc) html += '<p class="group-desc">' + esc(g.desc) + '</p>';
      html += '<div class="speaker-grid">';
      (g.cards || []).forEach(function (c) {
        var links = (c.links || []).map(function (l) {
          return '<a href="' + esc(l.href) + '"' + linkAttrs(l.href) + '>' + esc(l.label) + ' ' + icon('arrow') + '</a>';
        }).join('');
        var facts = (c.facts || []).map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('');
        html += '<div class="flip" role="button" tabindex="0" aria-pressed="false" aria-label="' + esc(c.name) + ' 상세 보기">' +
          '<div class="flipin">' +
            '<div class="face front">' +
              '<div class="face-cat">' + icon(c.icon || 'cube') + '<span class="face-cat-name">' + esc(c.category) + '</span>' +
                (c.badge ? '<span class="face-hero">' + esc(c.badge) + '</span>' : '') + '</div>' +
              '<div class="face-talk">' + esc(c.title) + '</div>' +
              '<p class="face-desc">' + esc(c.desc) + '</p>' +
              '<div class="face-foot"><span class="face-name">' + esc(c.name) + '</span>' +
                '<span class="face-more">' + esc(c.flipHint || '상세 보기') + ' ' + icon('refresh') + '</span></div>' +
            '</div>' +
            '<div class="face back">' +
              '<div class="back-top"><span class="back-badge">' + esc(c.badge || 'TOOL') + '</span></div>' +
              '<div class="back-name">' + esc(c.backTitle || c.name) + '</div>' +
              '<p class="back-bio">' + esc(c.backBody) + '</p>' +
              (facts ? '<ul class="back-facts">' + facts + '</ul>' : '') +
              (links ? '<div class="back-links">' + links + '</div>' : '') +
              '<div class="back-foot">다시 누르면 접기 · ' + esc(c.name) + '</div>' +
            '</div>' +
          '</div>' +
        '</div>';
      });
      html += '</div>';
    });
    html += '</div></section>';
    return html;
  }

  /* ---------------- section: tracks (3-column accordion timetable) ---------------- */
  function tplTracks() {
    var t = SITE.tracks || {};
    var cols = t.columns || [];
    var moreLabel = t.moreLabel || '상세 소개';
    var head = '<div class="schedule-row schedule-th"><div class="schedule-time">' + esc(t.timeHead || 'STEP') + '</div>' +
      cols.map(function (c) {
        return '<div class="schedule-th-track"><span class="track-code">' + esc(c.code) + '</span><span class="track-title">' + esc(c.title) + '</span><span class="track-desc">' + esc(c.desc) + '</span></div>';
      }).join('') + '</div>';

    var rows = (t.rows || []).map(function (r) {
      if (r.all) {
        return '<div class="schedule-row schedule-tr brk"><div class="schedule-time">' + esc(r.time) + '</div>' +
          '<div class="schedule-all"><span class="schedule-all-title">' + esc(r.all.title) + '</span>' +
          (r.all.by ? '<span class="schedule-all-by">' + esc(r.all.by) + '</span>' : '') + '</div></div>';
      }
      var cells = cols.map(function (c, i) {
        var cell = (r.cells || [])[i];
        if (!cell) return '<div class="schedule-track empty">—</div>';
        return '<div class="schedule-track has-about">' +
          '<div class="schedule-title">' + esc(cell.title) + '</div>' +
          (cell.by ? '<div class="schedule-by">' + esc(cell.by) + '</div>' : '') +
          (cell.about ? '<button class="session-more" type="button" aria-expanded="false">' + esc(moreLabel) +
            ' <span class="plus-s" aria-hidden="true">+</span></button>' +
            '<div class="about-wrap"><p>' + esc(cell.about) + '</p></div>' : '') +
          '</div>';
      }).join('');
      return '<div class="schedule-row schedule-tr"><div class="schedule-time">' + esc(r.time) + '</div>' + cells + '</div>';
    }).join('');

    /* mobile: track tabs + lists */
    var tabs = cols.map(function (c, i) {
      return '<button class="track-tab" type="button" data-tab="' + i + '" aria-pressed="' + (i === 0 ? 'true' : 'false') + '">' +
        esc(c.code) + ' · ' + esc(c.title) + '</button>';
    }).join('');
    var panels = cols.map(function (c, i) {
      var slots = (t.rows || []).map(function (r) {
        if (r.all) {
          return '<div class="mslot-all"><span class="mslot-all-time">' + esc(r.time) + '</span><div><div class="mslot-all-title">' + esc(r.all.title) + '</div>' +
            (r.all.by ? '<div class="mslot-all-by">' + esc(r.all.by) + '</div>' : '') + '</div></div>';
        }
        var cell = (r.cells || [])[i];
        if (!cell) return '';
        return '<div class="mslot"><span class="mslot-time">' + esc(r.time) + '</span><div class="mslot-card has-about">' +
          '<div class="mslot-title">' + esc(cell.title) + '</div>' +
          (cell.by ? '<div class="mslot-by">' + esc(cell.by) + '</div>' : '') +
          (cell.about ? '<button class="session-more" type="button" aria-expanded="false">' + esc(moreLabel) +
            ' <span class="plus-s" aria-hidden="true">+</span></button>' +
            '<div class="about-wrap"><p>' + esc(cell.about) + '</p></div>' : '') +
          '</div></div>';
      }).join('');
      return '<div class="mtrack' + (i === 0 ? ' on' : '') + '" data-track="' + i + '">' + slots + '</div>';
    }).join('');

    return '<section class="tracks" id="tracks"><div class="tracks-inner">' +
      '<div class="tracks-head reveal"><div class="tracks-head-copy">' +
        '<p class="tag light">' + esc(t.kicker) + '</p>' +
        '<h2 class="h2-big">' + esc(t.heading) + '</h2>' +
        (t.sub ? '<p class="section-sub">' + esc(t.sub) + '</p>' : '') +
      '</div>' + (t.note ? '<p class="tracks-note">' + esc(t.note) + '</p>' : '') + '</div>' +
      '<div class="schedule-desk">' +
        '<span class="tape schedule-tape l" aria-hidden="true"></span><span class="tape schedule-tape r" aria-hidden="true"></span>' +
        '<div class="schedule-scroll"><div class="schedule-table">' + head + rows + '</div></div>' +
      '</div>' +
      '<div class="schedule-mobile"><div class="track-tabs" role="group" aria-label="트랙 선택">' + tabs + '</div>' + panels + '</div>' +
      '</div></section>';
  }

  /* ---------------- section: hub (destination / invoice card) ---------------- */
  function barcodeBars(code) {
    var seed = 7, i;
    for (i = 0; i < code.length; i++) seed = (seed * 31 + code.charCodeAt(i)) >>> 0;
    function rnd() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
    var out = '', total = 0;
    while (total < 200) {
      var w = 1 + Math.floor(rnd() * 3);
      var g = 1 + Math.floor(rnd() * 2);
      out += '<i style="width:' + w + 'px;background:var(--ink)"></i><i style="width:' + g + 'px"></i>';
      total += w + g;
    }
    return out;
  }
  function tplHub() {
    var h = SITE.hub || {};
    var rows = (h.rows || []).map(function (r) {
      var val = r.href ? '<a href="' + esc(r.href) + '"' + linkAttrs(r.href) + '>' + esc(r.value) + '</a>' : esc(r.value);
      return '<div class="venue-row"><div class="venue-row-label">' + esc(r.label) + '</div>' +
        '<div class="venue-row-value">' + val + (r.sub ? '<span class="venue-row-sub">' + esc(r.sub) + '</span>' : '') + '</div></div>';
    }).join('');
    var st = h.stamp || ['2027', 'EDITION'];
    var stamp = '<div class="venue-stamp" aria-hidden="true"><span class="st-big">' + esc(st[0]) + '</span><span class="st-rule"></span><span class="st-small">' + esc(st[1]) + '</span></div>';
    var action = h.action ? '<a class="cta cta-map" href="' + esc(h.action.href) + '"' + linkAttrs(h.action.href) + '>' + esc(h.action.label) + '</a>' : '';
    return '<section class="hub" id="hub">' +
      '<div class="hub-inner">' +
        '<div class="hub-copy reveal">' +
          '<p class="tag">' + esc(h.tag) + '</p>' +
          '<h2 class="h2-big">' + esc(h.heading) + '</h2>' +
          '<p class="hub-addr">' + esc(h.sub) + '</p>' + action +
        '</div>' +
        '<div class="venue-card-wrap">' +
          '<span class="tape venue-tape" aria-hidden="true"></span>' +
          '<div class="paper-card">' +
            '<div class="venue-card-head"><span class="venue-card-title">' + esc(h.cardTitle) + '</span><span class="venue-card-sub">' + esc(h.cardSub) + '</span></div>' +
            '<div class="venue-rows">' + rows + '</div>' +
            '<div class="venue-card-foot">' +
              '<div class="barcode"><div class="barcode-bars" aria-hidden="true">' + barcodeBars(h.code || 'UNBOX-0000') + '</div><div class="barcode-code">' + esc(h.code) + '</div></div>' +
              stamp +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div></section>';
  }

  /* ---------------- section: FAQ ---------------- */
  function tplFaq() {
    var f = SITE.faq || {};
    var items = (f.items || []).map(function (it) {
      return '<details class="faq-item"><summary class="faq-q"><span>' + esc(it.q) + '</span><span class="plus" aria-hidden="true">+</span></summary><p class="faq-a">' + esc(it.a) + '</p></details>';
    }).join('');
    return '<section class="faq" id="faq"><div class="faq-inner">' +
      '<h2 class="h2-big">' + esc(f.heading || 'FAQ') + '</h2>' +
      '<div class="faq-list">' + items + '</div>' +
      '</div></section>';
  }

  /* ---------------- section: countdown band ---------------- */
  function tplCountdownBand() {
    var c = SITE.countdown || {};
    var units = c.units || ['일', '시간', '분', '초'];
    var cta = c.bandCta ? '<a class="cta cta-band" href="' + esc(c.bandCta.href) + '"' + linkAttrs(c.bandCta.href) + '>' + esc(c.bandCta.label) + '</a>' : '';
    return '<section class="countdown" aria-label="개봉까지 남은 시간"><div class="countdown-inner">' +
      '<div class="countdown-head"><h2>' + esc(c.bandTitle || '상자 개봉까지') + '</h2>' + cta + '</div>' +
      '<div class="countdown-units">' +
        '<div class="countdown-unit"><span class="countdown-num" data-cd-d>0</span><span class="countdown-u">' + esc(units[0]) + '</span></div>' +
        '<div class="countdown-unit"><span class="countdown-num" data-cd-h>00</span><span class="countdown-u">' + esc(units[1]) + '</span></div>' +
        '<div class="countdown-unit"><span class="countdown-num" data-cd-m>00</span><span class="countdown-u">' + esc(units[2]) + '</span></div>' +
        '<div class="countdown-unit"><span class="countdown-num" data-cd-s>00</span><span class="countdown-u">' + esc(units[3]) + '</span></div>' +
      '</div>' +
      '</div></section>';
  }

  /* ---------------- section: footer + mobile bar ---------------- */
  function tplFooter() {
    var f = SITE.footer || {};
    var b = SITE.brand || {};
    var nav = (f.nav || SITE.nav || []).map(function (n) { return '<a href="' + esc(n.href) + '">' + esc(n.label) + '</a>'; }).join('');
    return '<footer class="site-footer"><div class="footer-inner">' +
      '<div class="footer-brand"><span class="logo-mark">' + icon(b.mark || 'cube') + '</span>' +
      '<span class="logo-text"><span class="logo-name">' + esc(b.name) + '</span><span class="logo-sub">' + esc(b.sub) + '</span></span></div>' +
      '<nav class="footer-nav" aria-label="하단 메뉴">' + nav + '</nav>' +
      '<p class="footer-note">' + nl2br(f.note || '') + '</p>' +
      '</div></footer>';
  }
  function tplMbar() {
    var c = SITE.countdown || {};
    var top = c.topCta || SITE.navCta;
    return '<div class="mbar"><span class="pill pink" data-cd-pill>D-0</span>' +
      '<span class="mbar-time"><span data-cd-d>0</span>일 <span data-cd-h>00</span>:<span data-cd-m>00</span>:<span data-cd-s>00</span></span>' +
      (top ? '<a class="cta" href="' + esc(top.href) + '"' + linkAttrs(top.href) + '>' + esc(top.label) + '</a>' : '') +
      '</div>';
  }

  /* ---------------- mount ---------------- */
  function render() {
    var app = document.getElementById('app');
    if (!app) return;
    app.innerHTML =
      tplTopbar() + tplHeader() +
      '<main id="main">' +
        tplHero() +
        '<div class="wall" aria-hidden="true"></div><div class="hazard" aria-hidden="true"></div>' +
        tplStrip((SITE.hero && SITE.hero.marquee) || []) +
        tplMission() +
        tplFragile((SITE.mission && SITE.mission.marquee) || []) +
        tplTools() +
        tplTracks() +
        tplHub() +
        tplFaq() +
        tplCountdownBand() +
      '</main>' +
      tplFooter() + tplMbar();
    app.classList.add('mpad');
  }

  /* ---------------- countdown ---------------- */
  function initCountdown() {
    var c = SITE.countdown || {};
    if (!c.target) return;
    var target = new Date(c.target).getTime();
    var nodes = {
      d: qa('[data-cd-d]'), h: qa('[data-cd-h]'), m: qa('[data-cd-m]'), s: qa('[data-cd-s]'), p: qa('[data-cd-pill]')
    };
    function pad(n) { return n < 10 ? '0' + n : '' + n; }
    function set(list, text) { list.forEach(function (el) { if (el.textContent !== text) el.textContent = text; }); }
    function tick() {
      var now = Date.now(), diff = target - now, past = diff < 0, abs = Math.abs(diff);
      var days = Math.floor(abs / 86400000);
      var h = Math.floor(abs % 86400000 / 3600000);
      var m = Math.floor(abs % 3600000 / 60000);
      var s = Math.floor(abs % 60000 / 1000);
      set(nodes.d, '' + days); set(nodes.h, pad(h)); set(nodes.m, pad(m)); set(nodes.s, pad(s));
      var pill = past ? (days === 0 ? 'D-DAY' : 'D+' + days) : 'D-' + Math.max(0, Math.ceil(diff / 86400000));
      set(nodes.p, pill);
    }
    tick();
    window.setInterval(tick, 1000);
  }

  /* ---------------- 3D box replay ---------------- */
  var boxTimer = null;
  function playBox(delay) {
    var scene = document.getElementById('scene');
    if (!scene) return;
    scene.classList.remove('run');
    void scene.offsetWidth; /* reflow: restart CSS animations */
    if (boxTimer) window.clearTimeout(boxTimer);
    boxTimer = window.setTimeout(function () { scene.classList.add('run'); }, Math.max(0, delay || 0));
  }
  function initBox() {
    var btn = document.getElementById('replayBox');
    if (btn) btn.addEventListener('click', function () { playBox(60); });
    /* auto open on first load */
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { var sc = document.getElementById('scene'); if (sc) sc.classList.add('run'); return; }
    playBox(420);
  }

  /* ---------------- responsive stage scaling ---------------- */
  function fitStage() {
    var wrap = document.getElementById('stagewrap'), stage = document.getElementById('stage');
    if (!wrap || !stage) return;
    var avail = wrap.clientWidth || wrap.getBoundingClientRect().width;
    var scale = Math.min(1, avail / 600);
    if (scale < 0.999) {
      stage.style.transform = 'scale(' + scale + ')';
      wrap.style.height = Math.round(610 * scale) + 'px';
    } else {
      stage.style.transform = '';
      wrap.style.height = '';
    }
  }

  /* ---------------- interactions ---------------- */
  function initFlips() {
    qa('.flip').forEach(function (f) {
      f.addEventListener('click', function (e) {
        if (e.target.closest && e.target.closest('a')) return; /* follow links */
        var on = f.classList.toggle('on');
        f.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      f.addEventListener('keydown', function (e) {
        if (e.target !== f) return;
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
          e.preventDefault(); f.click();
        }
      });
    });
  }

  function initAccordions() {
    document.addEventListener('click', function (e) {
      var more = e.target.closest && e.target.closest('.session-more');
      if (!more) return;
      var host = more.closest('.has-about');
      if (!host) return;
      var open = host.classList.toggle('open');
      more.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  function initTabs() {
    qa('.track-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        var idx = tab.getAttribute('data-tab');
        qa('.track-tab').forEach(function (t) { t.setAttribute('aria-pressed', t === tab ? 'true' : 'false'); });
        qa('.mtrack').forEach(function (p) { p.classList.toggle('on', p.getAttribute('data-track') === idx); });
      });
    });
  }

  function initMenu() {
    var btn = document.getElementById('menuBtn'), nav = document.getElementById('navwrap');
    if (!btn || !nav) return;
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    });
    qa('a', nav).forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function initReveal() {
    var els = qa('.reveal');
    if (!('IntersectionObserver' in window)) { els.forEach(function (el) { el.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------------- theme (config.theme -> CSS variables) ---------------- */
  function applyTheme() {
    var map = {
      paper: '--paper', paper2: '--paper-2', ink: '--ink', inkSoft: '--ink-soft',
      magenta: '--magenta', magentaDark: '--magenta-dark', brown: '--brown',
      brownDark: '--brown-dark', brownLight: '--brown-light', tan: '--tan',
      tan2: '--tan-2', cream: '--cream', cream2: '--cream-2', muted: '--muted'
    };
    var t = SITE.theme || {};
    Object.keys(t).forEach(function (k) {
      if (map[k]) document.documentElement.style.setProperty(map[k], t[k]);
    });
  }

  /* ---------------- boot ---------------- */
  function boot() {
    applyTheme();
    render();
    initCountdown();
    fitStage();
    window.addEventListener('resize', fitStage);
    initFlips();
    initAccordions();
    initTabs();
    initMenu();
    initReveal();
    initBox();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
