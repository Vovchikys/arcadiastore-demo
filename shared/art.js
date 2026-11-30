/* Плоские иллюстрации товаров вместо фото (пока нет реальных снимков).
   ARCADIA.art(type, color) -> строка SVG. Когда появятся фото — заменить на <img>. */
(function () {
  var INK = '#1b1915';
  var S = 'stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"';

  function hex2rgb(h) { h = h.replace('#', ''); return [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
  function shade(h, f) {
    var c = hex2rgb(h), t = f < 0 ? 0 : 255, p = Math.abs(f);
    return '#' + c.map(function (v) { var n = Math.round((t - v) * p + v); return ('0' + n.toString(16)).slice(-2); }).join('');
  }
  function light(h) { var c = hex2rgb(h); return (c[0] * 299 + c[1] * 587 + c[2] * 114) / 1000 > 150; }

  var A = {
    phone: function (c) {
      return '<rect x="70" y="22" width="100" height="196" rx="20" fill="' + c + '" ' + S + '/>' +
        '<rect x="77" y="30" width="5" height="180" rx="2.5" fill="#fff" opacity=".22"/>' +
        '<rect x="168" y="70" width="5" height="28" rx="2" fill="' + INK + '"/>' +
        '<rect x="82" y="34" width="56" height="60" rx="15" fill="' + shade(c, -0.1) + '" stroke="' + INK + '" stroke-width="2"/>' +
        lens(98, 50) + lens(98, 78) + lens(123, 64) +
        '<circle cx="124" cy="44" r="3" fill="#f3e9c8" stroke="' + INK + '" stroke-width="1"/>' +
        '<circle cx="120" cy="150" r="7" fill="none" stroke="' + shade(c, light(c) ? -0.18 : 0.18) + '" stroke-width="2"/>';
    },
    laptop: function (c) {
      return '<rect x="38" y="36" width="164" height="114" rx="9" fill="' + INK + '"/>' +
        '<rect x="46" y="44" width="148" height="98" rx="3" fill="' + shade(c, 0.55) + '"/>' +
        '<path d="M46 118 C80 96 112 132 150 104 C168 92 182 98 194 92 V142 H46 Z" fill="' + c + '" opacity=".9"/>' +
        '<path d="M46 128 C88 112 120 140 194 116 V142 H46 Z" fill="' + shade(c, -0.25) + '" opacity=".7"/>' +
        '<rect x="112" y="38" width="16" height="4" rx="2" fill="#333"/>' +
        '<path d="M20 152 H220 L210 170 Q209 173 205 173 H35 Q31 173 30 170 Z" fill="' + c + '" ' + S + '/>' +
        '<rect x="102" y="152" width="36" height="5" rx="2.5" fill="' + shade(c, -0.25) + '"/>';
    },
    tablet: function (c) {
      var t = '';
      for (var r = 0; r < 4; r++) for (var k = 0; k < 4; k++) {
        t += '<rect x="' + (76 + k * 23) + '" y="' + (52 + r * 25) + '" width="16" height="16" rx="5" fill="' + (((r + k) % 3 === 0) ? c : shade(c, 0.4)) + '" opacity="' + (((r * 4 + k) % 5 === 1) ? '.5' : '.9') + '"/>';
      }
      return '<rect x="56" y="22" width="128" height="180" rx="15" fill="' + c + '" ' + S + '/>' +
        '<rect x="64" y="30" width="112" height="164" rx="7" fill="#22242a"/>' + t +
        '<rect x="76" y="160" width="88" height="20" rx="8" fill="#fff" opacity=".14"/>';
    },
    headphones: function (c) {
      var d = shade(c, -0.3);
      return '<path d="M62 132 C58 50 182 50 178 132" fill="none" stroke="' + INK + '" stroke-width="18" stroke-linecap="round"/>' +
        '<path d="M62 132 C58 50 182 50 178 132" fill="none" stroke="' + c + '" stroke-width="12" stroke-linecap="round"/>' +
        '<rect x="40" y="112" width="42" height="70" rx="20" fill="' + c + '" ' + S + '/>' +
        '<rect x="158" y="112" width="42" height="70" rx="20" fill="' + c + '" ' + S + '/>' +
        '<rect x="76" y="120" width="12" height="54" rx="6" fill="' + d + '" ' + S + '/>' +
        '<rect x="152" y="120" width="12" height="54" rx="6" fill="' + d + '" ' + S + '/>';
    },
    earbuds: function (c) {
      var d = shade(c, -0.15);
      return '<rect x="62" y="104" width="116" height="92" rx="32" fill="' + c + '" ' + S + '/>' +
        '<path d="M64 134 H176" stroke="' + INK + '" stroke-width="1.5" opacity=".55"/>' +
        '<circle cx="120" cy="160" r="3" fill="#6cc48a"/>' +
        bud(92, 56, -14, c, d) + bud(148, 56, 14, c, d);
    },
    speaker: function (c) {
      var g = '', d = shade(c, light(c) ? -0.22 : 0.18);
      for (var x = 66; x <= 174; x += 9) g += '<line x1="' + x + '" y1="100" x2="' + x + '" y2="156" stroke="' + d + '" stroke-width="3" stroke-linecap="round"/>';
      return '<rect x="28" y="84" width="184" height="88" rx="44" fill="' + c + '" ' + S + '/>' + g +
        '<rect x="96" y="120" width="48" height="16" rx="8" fill="' + INK + '"/>' +
        '<rect x="40" y="96" width="14" height="64" rx="7" fill="' + shade(c, -0.2) + '"/>' +
        '<rect x="186" y="96" width="14" height="64" rx="7" fill="' + shade(c, -0.2) + '"/>';
    },
    watch: function (c) {
      return '<rect x="92" y="14" width="56" height="70" rx="12" fill="' + c + '" ' + S + '/>' +
        '<rect x="92" y="156" width="56" height="70" rx="12" fill="' + c + '" ' + S + '/>' +
        '<circle cx="120" cy="198" r="3" fill="' + INK + '"/><circle cx="120" cy="210" r="3" fill="' + INK + '"/>' +
        '<rect x="70" y="64" width="100" height="112" rx="28" fill="' + shade(c, -0.08) + '" ' + S + '/>' +
        '<rect x="78" y="72" width="84" height="96" rx="21" fill="#111"/>' +
        '<text x="120" y="118" text-anchor="middle" font-family="Onest, sans-serif" font-weight="600" font-size="24" fill="#f4f1ea">10:09</text>' +
        '<rect x="96" y="132" width="48" height="5" rx="2.5" fill="#E2492D"/><rect x="96" y="142" width="30" height="5" rx="2.5" fill="#8fbf8a"/>' +
        '<rect x="168" y="100" width="7" height="20" rx="3" fill="' + INK + '"/>';
    },
    band: function (c) {
      return '<rect x="98" y="12" width="44" height="216" rx="22" fill="' + c + '" ' + S + '/>' +
        '<rect x="90" y="72" width="60" height="96" rx="28" fill="#151515" ' + S + '/>' +
        '<text x="120" y="114" text-anchor="middle" font-family="Onest, sans-serif" font-weight="600" font-size="15" fill="#f4f1ea">8 412</text>' +
        '<text x="120" y="132" text-anchor="middle" font-family="Onest, sans-serif" font-size="9" fill="#9b968b">кроків</text>' +
        '<circle cx="120" cy="150" r="4" fill="#E2492D"/>';
    },
    charger: function (c) {
      var m = '#b8b4aa';
      return '<rect x="96" y="32" width="12" height="40" rx="6" fill="' + m + '" ' + S + '/>' +
        '<rect x="132" y="32" width="12" height="40" rx="6" fill="' + m + '" ' + S + '/>' +
        '<rect x="62" y="66" width="116" height="118" rx="18" fill="' + c + '" ' + S + '/>' +
        '<rect x="94" y="96" width="52" height="11" rx="5.5" fill="' + INK + '"/>' +
        '<rect x="94" y="118" width="52" height="11" rx="5.5" fill="' + INK + '"/>' +
        '<rect x="98" y="142" width="44" height="14" rx="2" fill="' + INK + '"/>' +
        '<text x="120" y="174" text-anchor="middle" font-family="Onest, sans-serif" font-size="9" font-weight="600" fill="' + shade(c, light(c) ? -0.4 : 0.4) + '">100W</text>';
    },
    powerbank: function (c) {
      return '<rect x="44" y="58" width="152" height="126" rx="18" fill="' + c + '" ' + S + '/>' +
        '<rect x="92" y="52" width="22" height="8" rx="2" fill="' + INK + '"/><rect x="124" y="52" width="22" height="8" rx="2" fill="' + INK + '"/>' +
        '<text x="120" y="122" text-anchor="middle" font-family="Unbounded, sans-serif" font-weight="600" font-size="20" fill="' + shade(c, light(c) ? -0.45 : 0.45) + '">20000</text>' +
        [96, 112, 128, 144].map(function (x, i) { return '<circle cx="' + x + '" cy="152" r="4" fill="' + (i < 3 ? '#6cc48a' : shade(c, -0.25)) + '"/>'; }).join('');
    },
    'case': function (c) {
      return '<rect x="68" y="20" width="104" height="200" rx="24" fill="' + c + '" ' + S + '/>' +
        '<rect x="80" y="32" width="60" height="64" rx="17" fill="#F1EEE7" ' + S + '/>' +
        '<circle cx="120" cy="146" r="30" fill="none" stroke="' + shade(c, -0.18) + '" stroke-width="3"/>' +
        '<rect x="168" y="66" width="6" height="32" rx="3" fill="' + shade(c, -0.25) + '"/>';
    },
    cable: function (c) {
      var p = 'M60 64 C60 150 180 60 180 174';
      return '<path d="' + p + '" fill="none" stroke="' + INK + '" stroke-width="13" stroke-linecap="round"/>' +
        '<path d="' + p + '" fill="none" stroke="' + c + '" stroke-width="8" stroke-linecap="round"/>' +
        '<rect x="50" y="26" width="20" height="40" rx="5" fill="' + shade(c, -0.1) + '" ' + S + '/><rect x="54" y="12" width="12" height="16" rx="4" fill="#b8b4aa" ' + S + '/>' +
        '<rect x="170" y="172" width="20" height="40" rx="5" fill="' + shade(c, -0.1) + '" ' + S + '/><rect x="174" y="210" width="12" height="16" rx="4" fill="#b8b4aa" ' + S + '/>';
    },
    glass: function (c) {
      return '<rect x="76" y="30" width="100" height="196" rx="20" fill="' + INK + '" opacity=".12"/>' +
        '<rect x="66" y="16" width="104" height="200" rx="21" fill="' + c + '" fill-opacity=".6" ' + S + '/>' +
        '<rect x="102" y="28" width="32" height="9" rx="4.5" fill="' + INK + '" opacity=".55"/>' +
        '<path d="M86 160 L140 60" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".7"/>' +
        '<path d="M104 176 L150 92" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>';
    },
    console: function (c) {
      return '<rect x="102" y="26" width="36" height="178" rx="6" fill="#1d1d20" ' + S + '/>' +
        '<path d="M102 30 C70 44 66 128 74 198 Q75 204 82 204 H102 Z" fill="' + c + '" ' + S + '/>' +
        '<path d="M138 30 C170 44 174 128 166 198 Q165 204 158 204 H138 Z" fill="' + c + '" ' + S + '/>' +
        '<rect x="84" y="206" width="72" height="10" rx="5" fill="' + INK + '"/>' +
        '<circle cx="120" cy="60" r="3" fill="#5aa1e6"/>';
    },
    gamepad: function (c) {
      var d = shade(c, light(c) ? -0.12 : 0.15);
      return '<path d="M64 84 C40 84 26 150 36 180 C44 202 70 198 82 172 L96 150 H144 L158 172 C170 198 196 202 204 180 C214 150 200 84 176 84 Z" fill="' + c + '" ' + S + '/>' +
        '<rect x="98" y="92" width="44" height="28" rx="7" fill="' + d + '" stroke="' + INK + '" stroke-width="1.8"/>' +
        '<path d="M72 108 h10 v-10 h8 v10 h10 v8 h-10 v10 h-8 v-10 h-10 Z" fill="' + INK + '"/>' +
        '<circle cx="164" cy="100" r="5" fill="' + INK + '"/><circle cx="178" cy="113" r="5" fill="' + INK + '"/><circle cx="164" cy="126" r="5" fill="' + INK + '"/><circle cx="150" cy="113" r="5" fill="' + INK + '"/>' +
        '<circle cx="100" cy="146" r="12" fill="#2a2a2c" ' + S + '/><circle cx="140" cy="146" r="12" fill="#2a2a2c" ' + S + '/>';
    },
    luxwatch: function (c) {
      var links = '', ticks = '', marks = '', i, a;
      for (i = 0; i < 6; i++) {
        links += '<line x1="98" x2="142" y1="' + (20 + i * 11) + '" y2="' + (20 + i * 11) + '" stroke="' + shade(c, -0.35) + '" stroke-width="1.2"/>' +
          '<line x1="98" x2="142" y1="' + (166 + i * 11) + '" y2="' + (166 + i * 11) + '" stroke="' + shade(c, -0.35) + '" stroke-width="1.2"/>';
      }
      for (i = 0; i < 48; i++) {
        a = i * Math.PI / 24;
        ticks += '<line x1="' + (120 + Math.cos(a) * 41) + '" y1="' + (120 + Math.sin(a) * 41) + '" x2="' + (120 + Math.cos(a) * 47) + '" y2="' + (120 + Math.sin(a) * 47) + '" stroke="' + shade(c, -0.3) + '" stroke-width="1.4"/>';
      }
      for (i = 0; i < 12; i++) {
        a = i * Math.PI / 6;
        marks += '<circle cx="' + (120 + Math.cos(a) * 30) + '" cy="' + (120 + Math.sin(a) * 30) + '" r="' + (i % 3 === 0 ? 3 : 2) + '" fill="#f4f1ea"/>';
      }
      return '<rect x="96" y="10" width="48" height="74" rx="6" fill="' + c + '" ' + S + '/>' +
        '<rect x="96" y="156" width="48" height="74" rx="6" fill="' + c + '" ' + S + '/>' +
        '<rect x="112" y="10" width="16" height="74" fill="' + shade(c, 0.25) + '"/><rect x="112" y="156" width="16" height="74" fill="' + shade(c, 0.25) + '"/>' + links +
        '<rect x="170" y="112" width="10" height="16" rx="3" fill="' + c + '" ' + S + '/>' +
        '<circle cx="120" cy="120" r="54" fill="' + c + '" ' + S + '/>' + ticks +
        '<circle cx="120" cy="120" r="39" fill="#141414" stroke="' + INK + '" stroke-width="1.5"/>' + marks +
        '<rect x="139" y="116" width="10" height="8" rx="1" fill="#f4f1ea"/>' +
        '<line x1="120" y1="120" x2="104" y2="110" stroke="' + shade(c, 0.2) + '" stroke-width="4" stroke-linecap="round"/>' +
        '<line x1="120" y1="120" x2="133" y2="94" stroke="' + shade(c, 0.2) + '" stroke-width="3" stroke-linecap="round"/>' +
        '<circle cx="120" cy="120" r="3.5" fill="' + c + '"/>';
    },
    imac: function (c) {
      return '<path d="M104 160 L98 204 H142 L136 160 Z" fill="' + shade(c, -0.05) + '" ' + S + '/>' +
        '<rect x="80" y="202" width="80" height="7" rx="3.5" fill="' + shade(c, -0.15) + '" ' + S + '/>' +
        '<rect x="20" y="26" width="200" height="140" rx="10" fill="' + c + '" ' + S + '/>' +
        '<rect x="20" y="26" width="200" height="112" rx="10" fill="' + shade(c, 0.75) + '" ' + S + '/>' +
        '<rect x="28" y="34" width="184" height="96" rx="3" fill="' + shade(c, 0.45) + '"/>' +
        '<path d="M28 108 C70 86 104 120 150 96 C176 84 196 92 212 86 V130 H28 Z" fill="' + c + '"/>' +
        '<path d="M28 120 C80 104 130 130 212 108 V130 H28 Z" fill="' + shade(c, -0.25) + '" opacity=".7"/>';
    },
    flip: function (c) {
      return '<rect x="64" y="58" width="112" height="128" rx="20" fill="' + c + '" ' + S + '/>' +
        '<rect x="64" y="52" width="112" height="12" rx="6" fill="' + shade(c, -0.35) + '" ' + S + '/>' +
        '<rect x="74" y="72" width="92" height="66" rx="12" fill="#141414"/>' +
        lens(92, 120) + lens(116, 120) +
        '<text x="148" y="96" text-anchor="middle" font-family="Onest, sans-serif" font-weight="600" font-size="13" fill="#f4f1ea">10:09</text>' +
        '<line x1="76" y1="160" x2="164" y2="160" stroke="' + shade(c, -0.2) + '" stroke-width="1.5"/>';
    },
    camera: function (c) {
      return '<rect x="58" y="62" width="44" height="18" rx="4" fill="' + shade(c, -0.25) + '" ' + S + '/>' +
        '<rect x="30" y="76" width="180" height="104" rx="12" fill="' + c + '" ' + S + '/>' +
        '<rect x="164" y="70" width="46" height="110" rx="14" fill="' + shade(c, light(c) ? -0.12 : 0.1) + '" ' + S + '/>' +
        '<circle cx="186" cy="86" r="6" fill="' + INK + '"/>' +
        '<circle cx="104" cy="128" r="46" fill="#1d1d1f" ' + S + '/>' +
        '<circle cx="104" cy="128" r="32" fill="#2c3744"/>' +
        '<circle cx="104" cy="128" r="16" fill="#0f1317"/>' +
        '<circle cx="96" cy="118" r="5" fill="#fff" opacity=".55"/>';
    },
    handheld: function (c) {
      return '<rect x="26" y="70" width="40" height="100" rx="20" fill="' + shade(c, 0.12) + '" ' + S + '/>' +
        '<rect x="174" y="70" width="40" height="100" rx="20" fill="' + shade(c, 0.12) + '" ' + S + '/>' +
        '<rect x="62" y="70" width="116" height="100" rx="8" fill="' + c + '" ' + S + '/>' +
        '<rect x="70" y="78" width="100" height="84" rx="3" fill="#2f3a48"/>' +
        '<path d="M70 140 C96 120 120 150 170 124 V162 H70 Z" fill="#E2492D" opacity=".85"/>' +
        '<circle cx="104" cy="104" r="10" fill="#f3e9c8"/>' +
        '<circle cx="46" cy="96" r="9" fill="#222" ' + S + '/><circle cx="194" cy="136" r="9" fill="#222" ' + S + '/>' +
        '<rect x="38" y="128" width="16" height="5" rx="2" fill="' + INK + '"/><rect x="43.5" y="122.5" width="5" height="16" rx="2" fill="' + INK + '"/>' +
        '<circle cx="194" cy="96" r="4" fill="' + INK + '"/><circle cx="194" cy="110" r="4" fill="' + INK + '"/><circle cx="187" cy="103" r="4" fill="' + INK + '"/><circle cx="201" cy="103" r="4" fill="' + INK + '"/>';
    }
  };

  function lens(x, y) {
    return '<circle cx="' + x + '" cy="' + y + '" r="10.5" fill="' + INK + '"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="5" fill="#33414f"/>' +
      '<circle cx="' + (x - 2) + '" cy="' + (y - 2) + '" r="1.6" fill="#fff" opacity=".8"/>';
  }
  function bud(x, y, rot, c, d) {
    return '<g transform="rotate(' + rot + ' ' + x + ' ' + y + ')">' +
      '<rect x="' + (x - 7) + '" y="' + (y + 4) + '" width="14" height="36" rx="7" fill="' + c + '" ' + S + '/>' +
      '<ellipse cx="' + x + '" cy="' + y + '" rx="17" ry="15" fill="' + c + '" ' + S + '/>' +
      '<ellipse cx="' + (x + (rot < 0 ? -9 : 9)) + '" cy="' + (y - 3) + '" rx="7" ry="6" fill="' + d + '" stroke="' + INK + '" stroke-width="1.5"/></g>';
  }

  window.ARCADIA = window.ARCADIA || {};
  ARCADIA.shade = shade;
  ARCADIA.art = function (type, color, cls) {
    var f = A[type] || A.phone;
    return '<svg class="art ' + (cls || '') + '" viewBox="0 0 240 240" aria-hidden="true" focusable="false">' +
      '<ellipse cx="120" cy="230" rx="64" ry="5" fill="' + INK + '" opacity=".1"/>' + f(color) + '</svg>';
  };
})();
