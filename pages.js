// Stregtegninger til farvelægning (ud over dinosaurerne i dinos.js).
// Bruger hjælpefunktionerne fra dinos.js (W, T, eye, spot, leaf, BG, bg, r1).
// Figurer med fill="#fff" dækker det, der er tegnet før dem.

const PG = {};
(function () {
  const C = (x, y, r, a = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" ${a}/>`;
  const rad = d => d * Math.PI / 180;
  const polar = (cx, cy, r, deg) => [r1(cx + Math.cos(rad(deg)) * r), r1(cy + Math.sin(rad(deg)) * r)];

  // Kronblad fra radius a til b, bredde w. round: 0 = spids, 1 = rund
  PG.petal = function (cx, cy, deg, a, b, w, round = 0.6, attr = W) {
    const m = b - a;
    return `<g transform="translate(${cx} ${cy}) rotate(${r1(deg)})"><path ${attr} d="M${a} 0C${r1(a + m * 0.2)} ${-w} ${r1(b - m * 0.15 * (1 - round))} ${r1(-w * round)} ${b} 0C${r1(b - m * 0.15 * (1 - round))} ${r1(w * round)} ${r1(a + m * 0.2)} ${w} ${a} 0Z"/></g>`;
  };
  PG.star = function (cx, cy, n, ro, ri, rot = -90, attr = W) {
    let d = '';
    for (let i = 0; i < n * 2; i++) {
      const [x, y] = polar(cx, cy, i % 2 ? ri : ro, rot + i * 180 / n);
      d += (i ? 'L' : 'M') + x + ' ' + y;
    }
    return `<path ${attr} d="${d}Z"/>`;
  };
  PG.heart = function (cx, cy, s, attr = W) {
    const sw = r1((attr === T ? 2.2 : 3.5) / s * 100) / 100;
    attr = attr === T ? `fill="none" stroke-width="${sw}"` : `${attr} stroke-width="${sw}"`;
    return `<path ${attr} transform="translate(${cx} ${cy}) scale(${s})" d="M0 32C-44 4 -54 -22 -36 -38C-20 -50 -4 -42 0 -26C4 -42 20 -50 36 -38C54 -22 44 4 0 32Z"/>`;
  };
  PG.egg = function (cx, cy, rx, ry) {
    return `M${cx} ${cy - ry}C${cx + rx * 0.75} ${cy - ry} ${cx + rx} ${cy - ry * 0.15} ${cx + rx} ${cy + ry * 0.25}C${cx + rx} ${cy + ry * 0.8} ${cx + rx * 0.5} ${cy + ry} ${cx} ${cy + ry}C${cx - rx * 0.5} ${cy + ry} ${cx - rx} ${cy + ry * 0.8} ${cx - rx} ${cy + ry * 0.25}C${cx - rx} ${cy - ry * 0.15} ${cx - rx * 0.75} ${cy - ry} ${cx} ${cy - ry}Z`;
  };
  PG.flower = function (x, y, r) { // lille blomst med 5 kronblade
    let s = '';
    for (let i = 0; i < 5; i++) { const [px, py] = polar(x, y, r, -90 + i * 72); s += C(px, py, r * 0.75, W); }
    return s + C(x, y, r * 0.6, W);
  };
  PG.stemFlower = function (x, h, r, y = 282) {
    return `<path d="M${x} ${y}Q${x - 4} ${y - h / 2} ${x} ${y - h}"/>` + leaf(x - 1, y - h * 0.35, -150, r * 2.2, 0.3) + leaf(x + 1, y - h * 0.5, -30, r * 2, 0.3) + PG.flower(x, y - h, r);
  };
  PG.C = C; PG.polar = polar;
})();

const OTHER_PAGES = [
  // ---------- Sol ----------
  { id: 'sol', svg: bg((() => {
      let s = BG.cloud(70, 250, 1.4) + BG.cloud(340, 255, 1.3);
      for (let i = 0; i < 12; i++) {
        const a = i * 30, long = i % 2 === 0;
        const [x1, y1] = PG.polar(200, 140, 70, a - 11), [x2, y2] = PG.polar(200, 140, 70, a + 11);
        const [tx, ty] = PG.polar(200, 140, long ? 128 : 108, a);
        s += `<path ${W} d="M${x1} ${y1}L${tx} ${ty}L${x2} ${y2}Z"/>`;
      }
      s += PG.C(200, 140, 78, W) + PG.C(200, 140, 66, T);
      s += eye(172, 126, 13) + eye(228, 126, 13);
      s += `<path d="M160 104q12-8 24 0M216 104q12-8 24 0"/>`;
      s += `<path ${W} d="M170 160C180 192 220 192 230 160C210 168 190 168 170 160Z"/>`;
      s += spot(152, 158, 11, 7) + spot(248, 158, 11, 7);
      s += `<path ${W} d="M88 52l-10 2 10 2 2 10 2-10 10-2-10-2-2-10z"/><path ${W} d="M320 60l-8 2 8 2 2 8 2-8 8-2-8-2-2-8z"/>`;
      return s;
    })()) },

  // ---------- Hus ----------
  { id: 'hus', svg: bg((() => {
      let s = BG.sun(50, 45, 20) + BG.cloud(330, 40, 0.8);
      s += `<path ${W} d="M336 282V214H350V282Z"/>` + `<path ${W} d="M310 220c-20 0-22-28-2-30c-6-22 22-34 34-18c14-14 40-4 34 16c18 4 16 32-4 32Z"/>` + PG.C(325, 200, 4, T) + PG.C(350, 186, 4, T) + PG.C(362, 210, 4, T);
      s += `<path ${W} d="M248 100V56H274V100Z"/><path ${T} d="M248 66H274"/>`;
      s += PG.C(268, 40, 8, W) + PG.C(282, 24, 10, W) + PG.C(300, 12, 7, W);
      s += `<path ${W} d="M112 140H288V282H112Z"/>`;
      // mursten
      s += `<path ${T} d="M112 230H288M112 250H288M112 270H288M135 230v20M175 230v20M240 230v20M270 230v20M150 250v20M255 250v20M125 270v12M275 270v12"/>`;
      s += `<path ${W} d="M86 148L200 58L314 148Z"/>`;
      for (const y of [92, 118]) {
        const dx = (148 - y) * 114 / 90;
        s += `<path ${T} d="M${r1(86 + dx)} ${y}H${r1(314 - dx)}"/>`;
      }
      s += `<path ${T} d="M170 92V118M230 92V118M140 118V148M200 118V148M260 118V148M200 64V92"/>`;
      s += PG.C(200, 104, 12, W) + `<path ${T} d="M188 104H212M200 92V116"/>`;
      s += `<path ${W} d="M178 282V226A22 22 0 0 1 222 226V282Z"/><path ${T} d="M200 206V282M184 230h12M204 230h12"/>` + PG.C(212, 256, 2.5, 'fill="#111"');
      for (const x of [126, 230]) {
        s += `<path ${W} d="M${x} 160H${x + 44}V202H${x}Z"/><path ${T} d="M${x + 22} 160V202M${x} 181H${x + 44}"/>`;
        s += `<path ${W} d="M${x - 6} 160H${x + 4}V202H${x - 6}Z"/><path ${W} d="M${x + 40} 160H${x + 50}V202H${x + 40}Z"/>`;
        s += PG.flower(x + 8, 206, 5) + PG.flower(x + 22, 204, 5) + PG.flower(x + 36, 206, 5);
        s += `<path ${W} d="M${x - 4} 208H${x + 48}L${x + 44} 220H${x}Z"/>`;
      }
      // hegn
      for (let x = 12; x < 100; x += 18) s += `<path ${W} d="M${x} 282V248L${x + 6} 240L${x + 12} 248V282Z"/>`;
      s += `<path ${T} d="M10 256H100M10 272H100"/>`;
      s += BG.grass(160) + BG.grass(250) + BG.grass(305) + BG.ground();
      return s;
    })()) },

  // ---------- Kat ----------
  { id: 'kat', svg: bg(`
      <path ${W} d="M248 268C300 272 336 244 326 202C320 178 296 176 292 194C306 200 310 228 286 244C272 252 258 252 250 250Z"/>
      <path ${W} d="M150 280C128 280 124 240 140 210C150 190 170 180 200 180C230 180 250 190 260 210C276 240 272 280 250 280Z"/>
      <path ${T} d="M170 230C180 220 220 220 230 230C236 250 230 270 225 280M175 280C170 270 164 250 170 230"/>
      <path ${T} d="M140 220l12 4M136 240l14 2M262 220l-12 4M266 240l-14 2"/>
      <path ${W} d="M146 120L146 60L192 92Z"/><path ${W} d="M254 120L254 60L208 92Z"/>
      <path ${T} d="M154 106L155 76L178 93M246 106L245 76L222 93"/>
      <ellipse ${W} cx="200" cy="138" rx="66" ry="54"/>
      <path ${W} d="M158 180Q200 200 242 180L244 190Q200 214 156 190Z"/>
      ${PG.C(200, 205, 9, W)}<path ${T} d="M191 205H209M200 208V214"/>
      ${eye(176, 134, 14)}${eye(224, 134, 14)}
      <path ${W} d="M192 154H208L200 163Z"/>
      <path ${T} d="M200 163Q194 174 184 170M200 163Q206 174 216 170"/>
      <path ${T} d="M160 156l-36-6M160 164l-36 6M240 156l36-6M240 164l36 6"/>
      <path ${T} d="M200 88v14M186 91l3 12M214 91l-3 12"/>
      ${spot(156, 160, 9, 5)}${spot(244, 160, 9, 5)}
      <ellipse ${W} cx="178" cy="274" rx="20" ry="11"/><ellipse ${W} cx="222" cy="274" rx="20" ry="11"/>
      <path ${T} d="M172 270v8M184 270v8M216 270v8M228 270v8"/>
      ${PG.C(78, 254, 28, W)}
      <path ${T} d="M54 240C70 250 90 250 104 240M52 258C70 270 92 270 106 258M66 228C62 248 64 268 72 280M86 228C94 248 94 268 88 281"/>
      <path ${T} d="M104 262C120 270 112 282 130 282"/>
      ${BG.heart(330, 90, 0.9)}${BG.heart(70, 110, 0.7)}${BG.heart(350, 140, 0.5)}
      ${BG.ground()}`) },

  // ---------- Fisk ----------
  { id: 'fisk', svg: bg(`
      <path ${W} d="M20 282C6 250 36 232 22 202C12 180 32 160 28 138C44 160 30 180 40 202C56 232 30 252 42 282Z"/>
      <path ${W} d="M360 282C350 255 376 240 366 214C358 196 374 180 370 162C384 180 374 198 382 214C394 240 372 258 382 282Z"/>
      <path ${W} d="M292 150L362 92C352 124 352 176 362 208Z"/>
      <path ${T} d="M310 140L350 108M312 150H352M310 160L350 192"/>
      <path ${W} d="M150 86C168 44 232 44 258 92Z"/><path ${T} d="M180 84L180 58M206 84L208 52M232 88L238 62"/>
      <path ${W} d="M170 216C184 252 216 252 232 220Z"/>
      <path ${W} d="M90 150C90 95 150 70 210 75C260 80 290 115 300 150C290 185 260 220 210 225C150 230 90 205 90 150Z"/>
      <path ${T} d="M160 80C176 120 176 180 160 224M244 84C260 120 260 182 244 216"/>
      <path ${T} d="M182 100a8 8 0 0 0 16 0a8 8 0 0 0 16 0a8 8 0 0 0 16 0M182 124a8 8 0 0 0 16 0a8 8 0 0 0 16 0a8 8 0 0 0 16 0M190 112a8 8 0 0 0 16 0a8 8 0 0 0 16 0"/>
      <path ${W} d="M176 162C190 150 212 158 216 176C200 188 180 182 176 162Z"/><path ${T} d="M184 166l20 6M186 174l16 4"/>
      <path ${T} d="M138 104Q126 150 138 196"/>
      ${eye(120, 134, 14)}
      <path d="M92 160q8 7 18 2"/>
      ${PG.C(70, 92, 9, W)}${PG.C(56, 62, 6, W)}${PG.C(76, 36, 4, W)}
      ${PG.star(330, 266, 5, 16, 7, -90)}${PG.C(330, 266, 3, T)}
      <path ${W} d="M90 282C90 262 118 262 118 282Z"/><path ${T} d="M104 282V266M96 282l4-14M112 282l-4-14"/>
      <g transform="translate(300 50) scale(0.35)"><path ${W} stroke-width="8" d="M110 30L150 0L150 60Z"/><ellipse ${W} stroke-width="8" cx="60" cy="30" rx="58" ry="34"/>${PG.C(30, 24, 8, 'fill="#111"')}</g>
      ${BG.ground()}`) },

  // ---------- Blomst ----------
  { id: 'blomst', svg: bg((() => {
      let s = BG.sun(360, 40, 16) + BG.cloud(70, 40, 0.7);
      s += `<path ${W} d="M196 150C190 200 206 240 198 282H210C216 240 200 200 206 150Z"/>`;
      s += leaf(203, 236, -160, 80, 0.3) + leaf(203, 210, -25, 76, 0.3);
      for (let i = 0; i < 8; i++) s += PG.petal(200, 105, 22.5 + i * 45, 22, 78, 20, 0.9);
      for (let i = 0; i < 8; i++) s += PG.petal(200, 105, i * 45, 22, 70, 18, 0.9) + PG.petal(200, 105, i * 45, 30, 58, 6, 0.9, T);
      s += PG.C(200, 105, 28, W);
      for (let i = 0; i < 8; i++) { const [x, y] = PG.polar(200, 105, 17, i * 45); s += PG.C(x, y, 4, T); }
      s += PG.C(200, 105, 6, T);
      s += PG.stemFlower(70, 70, 14) + PG.stemFlower(330, 90, 16);
      // mariehøne på bladet
      s += `<g transform="translate(150 218) rotate(-20)">${PG.C(0, 0, 13, W)}<path ${T} d="M0 -13V13"/>${PG.C(-6, -4, 3, 'fill="#111"')}${PG.C(6, 4, 3, 'fill="#111"')}${PG.C(-5, 6, 2.5, 'fill="#111"')}${PG.C(-14, -2, 6, W)}</g>`;
      s += BG.grass(120) + BG.grass(270) + BG.grass(380) + BG.ground();
      return s;
    })()) },

  // ---------- Bil ----------
  { id: 'bil', svg: bg(`
      ${BG.sun(360, 40, 18)}${BG.cloud(80, 40, 0.8)}${BG.cloud(230, 30, 0.6)}
      <path ${W} d="M5 205C80 172 150 205 220 190C290 175 340 200 395 182V282H5Z"/>
      ${PG.C(372, 150, 16, W)}<path ${W} d="M369 186V166H375V186Z"/>
      <path ${W} d="M45 230C40 205 50 190 75 188L120 186C135 155 155 135 190 133H250C275 135 290 155 305 186L340 190C360 192 365 210 362 230C360 240 352 243 340 243H60C50 243 46 238 45 230Z"/>
      <path ${W} d="M262 145C278 150 288 168 293 184H232V145Z"/>
      <path ${W} d="M175 145H222V184H138C148 162 160 147 175 145Z"/>
      <path ${T} d="M227 136V238M140 192V238M310 192V238"/>
      <path ${W} d="M238 200h14v5h-14z"/><path ${W} d="M150 200h14v5h-14z"/>
      <ellipse ${W} cx="350" cy="206" rx="8" ry="10"/><path ${W} d="M46 200h8v14h-8z"/>
      <path ${T} d="M48 228H360"/>
      ${PG.C(115, 248, 30, W)}${PG.C(115, 248, 16, W)}${PG.C(115, 248, 5, T)}
      ${PG.C(290, 248, 30, W)}${PG.C(290, 248, 16, W)}${PG.C(290, 248, 5, T)}
      <path ${T} d="M115 232V243M115 253V264M99 248H110M120 248H131M290 232V243M290 253V264M274 248H285M295 248H306"/>
      ${PG.C(28, 232, 8, W)}${PG.C(14, 222, 6, W)}${PG.C(8, 206, 4, W)}
      ${BG.ground()}`) },

  // ---------- Sommerfugl ----------
  { id: 'sommerfugl', svg: bg((() => {
      const half = `
        <path ${W} d="M195 140C150 56 66 36 52 84C42 122 82 152 195 160Z"/>
        <path ${T} d="M182 142C148 84 92 70 80 98C72 122 104 144 182 150Z"/>
        ${PG.C(110, 100, 13, T)}${PG.C(140, 125, 8, T)}${PG.C(86, 120, 6, T)}
        <path ${W} d="M195 166C120 166 78 200 94 242C108 272 170 252 195 186Z"/>
        <path ${T} d="M182 180C130 182 104 206 114 232C124 252 164 236 182 192Z"/>
        ${PG.C(132, 220, 9, T)}${PG.C(158, 200, 6, T)}`;
      let s = half + `<g transform="matrix(-1 0 0 1 400 0)">${half}</g>`;
      s += `<path d="M193 92C180 60 160 52 150 60M207 92C220 60 240 52 250 60"/>` + PG.C(148, 62, 6, W) + PG.C(252, 62, 6, W);
      s += `<ellipse ${W} cx="200" cy="170" rx="13" ry="56"/><path ${T} d="M188 150h24M187 170h26M188 190h24M190 208h20"/>`;
      s += PG.C(200, 104, 18, W) + eye(193, 101, 5) + eye(208, 101, 5) + `<path ${T} d="M194 112q6 5 12 0"/>`;
      s += PG.stemFlower(40, 60, 13) + PG.stemFlower(360, 70, 14) + BG.grass(120) + BG.grass(280) + BG.ground();
      return s;
    })()) },

  // ---------- Regnbue ----------
  { id: 'regnbue', svg: bg((() => {
      let s = BG.sun(60, 60, 22);
      [150, 128, 106, 84, 62].forEach(r => { s += `<path d="M${200 - r} 250A${r} ${r} 0 0 1 ${200 + r} 250"/>`; });
      s += `<path d="M50 250H138M262 250H350"/>`;
      for (const [x, y] of [[40, 290], [64, 300], [88, 292], [312, 292], [336, 300], [360, 290]]) s += `<path ${W} d="M${x} ${y - 30}c-6 9-8 13-8 17a8 8 0 0 0 16 0c0-4-2-8-8-17z"/>`;
      s += BG.cloud(80, 246, 1.5) + BG.cloud(320, 246, 1.5);
      s += `<path d="M280 60q8-8 16 0q8-8 16 0M320 90q6-6 12 0q6-6 12 0"/>`;
      s += `<path ${W} d="M190 40l-6 2 6 2 2 6 2-6 6-2-6-2-2-6z"/>`;
      return s;
    })()) },

  // ---------- Is ----------
  { id: 'is', svg: bg(`
      <defs><clipPath id="clip-cone"><path d="M150 168L200 290L250 168Z"/></clipPath></defs>
      <path ${W} d="M150 168L200 290L250 168Z"/>
      <g clip-path="url(#clip-cone)"><path ${T} d="M130 170L230 290M150 170L250 290M170 170L270 290M190 170L290 290M110 170L210 290M270 170L170 290M250 170L150 290M230 170L130 290M210 170L110 290M290 170L190 290"/></g>
      <path ${W} transform="rotate(20 238 70)" d="M230 30h16v70h-16z"/><path ${T} transform="rotate(20 238 70)" d="M230 44h16M230 58h16M230 72h16"/>
      <path ${W} d="M144 172C134 130 166 108 200 110C234 108 266 130 256 172C246 180 238 168 228 178C218 188 210 172 200 182C190 190 182 172 172 180C162 186 150 182 144 172Z"/>
      <path ${W} d="M156 124C150 88 176 72 200 72C224 72 250 88 244 124C236 132 228 122 220 130C212 138 206 126 198 134C190 140 182 126 174 132C166 136 160 132 156 124Z"/>
      <path ${W} d="M170 80C166 54 184 40 200 40C216 40 234 54 230 80C222 86 216 78 208 84C200 90 194 80 186 86C180 90 174 86 170 80Z"/>
      ${PG.C(200, 30, 11, W)}<path d="M202 20Q206 6 218 2"/>
      <path ${T} d="M160 145l6-4M178 155l7 2M224 150l6-5M240 160l4 6M190 140l2 7M212 162l7 0M170 104l6-3M226 98l5 5M196 92l7 0M212 110l5 5M184 62l5 4M214 58l5-4"/>
      ${eye(184, 150, 7)}${eye(216, 150, 7)}<path ${T} d="M192 162q8 7 16 0"/>
      ${PG.star(80, 70, 5, 18, 8)}${PG.star(320, 110, 5, 14, 6)}${PG.star(90, 200, 5, 12, 5)}${PG.star(320, 220, 5, 16, 7)}
      ${BG.heart(320, 40, 0.7)}${BG.heart(60, 140, 0.6)}`) }
];

// ---------- Mønstre ----------
const PATTERN_PAGES = [
  { id: 'mandala-blomst', svg: bg((() => {
      const cx = 200, cy = 150;
      let s = '';
      for (let i = 0; i < 24; i++) { const [x, y] = PG.polar(cx, cy, 132, i * 15); s += PG.C(x, y, 7, W); }
      for (let i = 0; i < 16; i++) s += PG.petal(cx, cy, i * 22.5 + 11.25, 80, 128, 18, 0.2);
      s += PG.C(cx, cy, 100, W) + PG.C(cx, cy, 92, T);
      for (let i = 0; i < 12; i++) s += PG.petal(cx, cy, i * 30, 40, 90, 22, 0.9) + PG.petal(cx, cy, i * 30, 52, 80, 8, 0.9, T);
      for (let i = 0; i < 12; i++) { const [x, y] = PG.polar(cx, cy, 70, i * 30 + 15); s += PG.C(x, y, 5, T); }
      s += PG.C(cx, cy, 40, W);
      for (let i = 0; i < 8; i++) s += PG.petal(cx, cy, i * 45 + 22.5, 10, 38, 11, 0.9);
      s += PG.C(cx, cy, 10, W);
      for (const [x, y] of [[30, 30], [370, 30], [30, 270], [370, 270]]) {
        for (let i = 0; i < 6; i++) s += PG.petal(x, y, i * 60, 4, 22, 8, 0.9);
        s += PG.C(x, y, 5, W);
      }
      return s;
    })()) },

  { id: 'stjerne-mandala', svg: bg((() => {
      const cx = 200, cy = 150;
      let s = PG.star(cx, cy, 8, 140, 100, -90 + 22.5) + PG.star(cx, cy, 8, 140, 100, -90);
      s += PG.C(cx, cy, 96, W);
      for (let i = 0; i < 16; i++) { const [x, y] = PG.polar(cx, cy, 84, i * 22.5); s += PG.C(x, y, 7, T); }
      s += PG.C(cx, cy, 72, W);
      s += PG.star(cx, cy, 6, 70, 40, -90);
      s += PG.C(cx, cy, 36, W);
      for (let i = 0; i < 6; i++) s += PG.petal(cx, cy, i * 60 - 90, 6, 34, 10, 0.9);
      s += PG.C(cx, cy, 8, W);
      for (const [x, y, r] of [[40, 40, 18], [360, 40, 18], [40, 262, 18], [360, 262, 18], [110, 22, 9], [290, 22, 9], [110, 280, 9], [290, 280, 9]]) s += PG.star(x, y, 5, r, r * 0.45);
      return s;
    })()) },

  { id: 'hjerte-moenster', svg: bg((() => {
      let s = '<defs><clipPath id="clip-heart"><path transform="translate(200 158) scale(3)" d="M0 32C-44 4 -54 -22 -36 -38C-20 -50 -4 -42 0 -26C4 -42 20 -50 36 -38C54 -22 44 4 0 32Z"/></clipPath></defs>';
      s += PG.heart(200, 158, 3);
      s += `<g clip-path="url(#clip-heart)">`;
      for (let y = 30; y <= 280; y += 34) {
        let d = `M40 ${y}`;
        for (let x = 40; x < 360; x += 32) d += `q16-14 32 0`;
        s += `<path ${T} d="${d}"/>`;
      }
      for (let y = 46, row = 0; y <= 280; y += 34, row++) for (let x = 56 + (row % 2) * 16; x < 360; x += 32) s += PG.C(x, y, 3.5, T);
      s += '</g>';
      s += PG.heart(200, 156, 1.3) + PG.heart(200, 156, 0.8, T);
      for (const [x, y, k] of [[40, 250, 0.55], [360, 250, 0.55], [26, 180, 0.4], [374, 180, 0.4], [100, 278, 0.35], [300, 278, 0.35]]) s += PG.heart(x, y, k);
      return s;
    })()) },

  { id: 'moenster-fisk', svg: bg((() => {
      const body = 'M70 150C70 80 160 50 240 60C300 68 330 110 336 150C330 190 300 232 240 240C160 250 70 220 70 150Z';
      let s = `<defs><clipPath id="clip-fishbody"><path d="${body}"/></clipPath></defs>`;
      s += `<path ${W} d="M330 150L392 90C380 124 380 176 392 210Z"/><path ${T} d="M346 140L384 106M348 150H386M346 160L384 194"/>`;
      s += `<path ${W} d="M150 66C170 18 250 20 280 70Z"/><path ${T} d="M184 64L184 36M214 60L218 30M246 64L254 38"/>`;
      s += `<path ${W} d="M170 236C186 276 226 276 246 236Z"/>`;
      s += `<path ${W} d="${body}"/><g clip-path="url(#clip-fishbody)">`;
      for (let row = 10, y = 260; y >= 40; y -= 22, row--) {
        for (let x = 150 + (row % 2) * 16; x < 360; x += 32) {
          s += `<path fill="#fff" stroke="none" d="M${x - 16} ${y - 22}H${x + 16}V${y}A16 16 0 0 1 ${x - 16} ${y}Z"/><path ${T} d="M${x - 16} ${y}A16 16 0 0 0 ${x + 16} ${y}"/>`;
        }
      }
      s += `</g><path fill="none" d="${body}"/>`;
      s += `<path ${W} d="M128 70C108 110 108 190 128 230C100 222 72 192 72 150C72 108 100 78 128 70Z"/>`;
      s += eye(108, 132, 15) + `<path d="M74 162q8 8 18 2"/>`;
      s += `<path ${W} d="M190 160C206 146 232 156 236 178C218 192 194 184 190 160Z"/>`;
      s += PG.C(40, 70, 9, W) + PG.C(28, 40, 6, W) + PG.C(44, 18, 4, W);
      return s;
    })()) },

  { id: 'dino-aeg-moenster', svg: bg((() => {
      let s = '';
      const eggs = [[110, 170, 58, 82], [290, 170, 58, 82], [200, 190, 64, 92]];
      eggs.forEach(([x, y, rx, ry], i) => {
        const id = 'clip-egg' + i;
        s += `<defs><clipPath id="${id}"><path d="${PG.egg(x, y, rx, ry)}"/></clipPath></defs>`;
        s += `<path ${W} d="${PG.egg(x, y, rx, ry)}"/><g clip-path="url(#${id})">`;
        if (i === 0) {
          for (const yy of [130, 175, 220]) { let d = `M${x - rx} ${yy}`; for (let k = 0; k < 8; k++) d += `l${rx / 4} ${k % 2 ? 12 : -12}`; s += `<path ${T} d="${d}"/>`; }
          s += PG.C(x - 20, y - 50, 6, T) + PG.C(x + 18, y - 54, 6, T) + PG.C(x, y + 22, 6, T) + PG.C(x - 25, y + 22, 5, T) + PG.C(x + 25, y + 22, 5, T);
        } else if (i === 1) {
          for (const yy of [120, 160, 200, 240]) s += `<path ${T} d="M${x - rx} ${yy}h${rx * 2}"/>`;
          for (const yy of [140, 220]) for (let k = -2; k <= 2; k++) s += PG.C(x + k * 22, yy, 5, T);
          for (let k = -2; k <= 2; k++) s += PG.heart(x + k * 24, 180, 0.17, T);
        } else {
          for (const yy of [140, 185, 230]) { let d = `M${x - rx} ${yy}`; for (let k = 0; k < 8; k++) d += `q${rx / 8} -14 ${rx / 4} 0`; s += `<path ${T} d="${d}"/>`; }
          s += PG.star(x, y - 62, 5, 14, 6, -90, T) + PG.star(x - 28, y + 22, 5, 9, 4, -90, T) + PG.star(x + 28, y + 22, 5, 9, 4, -90, T);
          s += PG.C(x - 30, y - 18, 5, T) + PG.C(x + 30, y - 18, 5, T) + PG.C(x, y - 18, 5, T);
        }
        s += '</g>';
      });
      s += `<path ${W} d="M30 228C38 300 362 300 370 228C330 252 70 252 30 228Z"/>`;
      for (let x = 60; x < 340; x += 26) s += `<path ${T} d="M${x} 254l18 14M${x + 18} 256l-14 16"/>`;
      s += BG.fern(20, 0.8) + BG.fern(380, 0.8) + BG.ground();
      return s;
    })()) },

  { id: 'bi-honning', svg: bg((() => {
      let s = '<defs><clipPath id="clip-frame"><rect x="6" y="6" width="388" height="288" rx="16"/></clipPath><clipPath id="clip-bee"><ellipse cx="200" cy="170" rx="80" ry="58"/></clipPath></defs>';
      s += '<g clip-path="url(#clip-frame)">';
      const r = 30, w = Math.sqrt(3) * r;
      for (let row = -1, y = 0; y < 330; y += r * 1.5, row++) {
        for (let x = (row % 2) * w / 2 - w; x < 430; x += w) {
          let d = '';
          for (let k = 0; k < 6; k++) { const [px, py] = PG.polar(x, y, r, 30 + k * 60); d += (k ? 'L' : 'M') + px + ' ' + py; }
          s += `<path d="${d}Z"/>`;
        }
      }
      s += '</g><rect x="6" y="6" width="388" height="288" rx="16"/>';
      // bien
      s += `<ellipse ${W} cx="168" cy="96" rx="42" ry="26" transform="rotate(-30 168 96)"/><ellipse ${W} cx="236" cy="92" rx="44" ry="27" transform="rotate(25 236 92)"/>`;
      s += `<path ${T} d="M150 106Q166 90 188 92M218 98Q236 82 262 90"/>`;
      s += `<path ${W} d="M276 170L300 176L276 182Z"/>`;
      s += `<ellipse ${W} cx="200" cy="170" rx="80" ry="58"/><g clip-path="url(#clip-bee)"><path fill="none" stroke-width="3.5" d="M168 100C150 140 150 200 168 240M204 100C186 140 186 200 204 240M240 100C222 140 222 200 240 240"/></g>`;
      s += PG.C(118, 162, 44, W) + eye(104, 152, 11) + eye(134, 152, 11) + `<path d="M106 178q14 12 28 0"/>` + spot(92, 172, 7, 4.5) + spot(146, 172, 7, 4.5);
      s += `<path d="M104 122C96 98 84 88 72 90M128 120C132 96 140 84 152 82"/>` + PG.C(70, 90, 7, W) + PG.C(154, 80, 7, W);
      s += `<path ${W} d="M150 226q-4 14 6 16M190 226q-4 14 6 16M230 224q-4 14 6 16"/>`;
      s += PG.flower(330, 250, 16) + PG.flower(60, 255, 14);
      return s;
    })()) }
];

const PAGES = [
  ...(typeof DINO_PAGES !== 'undefined' ? DINO_PAGES : []),
  ...PATTERN_PAGES,
  ...OTHER_PAGES
];
