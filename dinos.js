// Dinosaur-tegninger til farvelægning.
// Figurerne tegnes lag på lag med hvid fyld, så det der ligger forrest dækker det bagved.
// {o} = tyk omrids-streg, {d} = tynd detalje-streg (udregnes efter størrelse).

const W = 'fill="#fff"';
const T = 'stroke-width="{d}"';

// ---------- Hjælpefunktioner ----------
function bez(p0, p1, p2, p3, t) {
  const u = 1 - t;
  return [
    u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
    u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]
  ];
}
const r1 = n => Math.round(n * 10) / 10;
function eye(x, y, r) {
  return `<circle cx="${x}" cy="${y}" r="${r}" ${W}/>` +
    `<circle cx="${r1(x + r * 0.25)}" cy="${r1(y + r * 0.1)}" r="${r1(r * 0.58)}" fill="#111"/>` +
    `<circle cx="${r1(x + r * 0.45)}" cy="${r1(y - r * 0.2)}" r="${r1(r * 0.2)}" fill="#fff" stroke="none"/>`;
}
// Fod med tånegle: x0..x1 er fodens bredde ved jorden (y)
function nails(x0, x1, y, n = 3) {
  const w = (x1 - x0) / n;
  let s = '';
  for (let i = 0; i < n; i++) {
    const a = x0 + w * i + w * 0.18, b = x0 + w * (i + 1) - w * 0.18;
    s += `<path ${T} d="M${r1(a)} ${y}C${r1(a)} ${y - w * 0.7} ${r1(b)} ${y - w * 0.7} ${r1(b)} ${y}"/>`;
  }
  return s;
}
// Ben hvor toppen er skjult i kroppen (ingen streg hen over kroppen)
function leg(d) {
  return `<path fill="#fff" stroke="none" d="${d}Z"/><path d="${d}"/>`;
}
function spot(x, y, rx, ry, rot = 0) {
  return `<ellipse ${T} cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${x} ${y})"/>`;
}
// Blad (til palmer og bregner) fra (x,y) i retning a (grader), længde l
function leaf(x, y, a, l, w = 0.28) {
  return `<g transform="translate(${x} ${y}) rotate(${a})">` +
    `<path ${W} d="M0 0C${l * 0.3} ${-l * w} ${l * 0.75} ${-l * w} ${l} ${l * 0.05}C${l * 0.7} ${l * w * 0.5} ${l * 0.3} ${l * w * 0.6} 0 0Z"/>` +
    `<path ${T} d="M${l * 0.08} 0Q${l * 0.5} ${-l * 0.08} ${l * 0.92} ${l * 0.04}"/></g>`;
}

// ---------- Baggrund ----------
const BG = {
  ground: (x0 = 5, x1 = 395, y = 282) => `<path d="M${x0} ${y}H${x1}"/>`,
  grass(x, y = 282) {
    return `<path ${T} d="M${x - 8} ${y}q2-10 -3-16M${x} ${y}q0-12 3-20M${x + 8} ${y}q1-9 6-13"/>`;
  },
  sun(x, y, r) {
    let s = `<circle cx="${x}" cy="${y}" r="${r}" ${W}/>`;
    for (let i = 0; i < 10; i++) {
      const a = i * Math.PI / 5;
      s += `<path d="M${r1(x + Math.cos(a) * (r + 6))} ${r1(y + Math.sin(a) * (r + 6))}L${r1(x + Math.cos(a) * (r + 16))} ${r1(y + Math.sin(a) * (r + 16))}"/>`;
    }
    return s;
  },
  cloud(x, y, s = 1) {
    return `<path ${W} stroke-width="${r1(3.5 / s * 100) / 100}" transform="translate(${x} ${y}) scale(${s})" d="M-40 10C-52 10 -52 -6 -38 -6C-38 -20 -18 -24 -10 -12C-4 -28 22 -28 24 -10C36 -16 48 -4 40 10Z"/>`;
  },
  volcano(x, w, h, y = 282) {
    const top = y - h;
    return `<path ${W} d="M${x - w / 2} ${y}C${x - w * 0.3} ${y - h * 0.4} ${x - w * 0.16} ${top + 12} ${x - w * 0.12} ${top}Q${x} ${top - 6} ${x + w * 0.12} ${top}C${x + w * 0.16} ${top + 12} ${x + w * 0.3} ${y - h * 0.4} ${x + w / 2} ${y}Z"/>` +
      `<path ${T} d="M${x - w * 0.12} ${top}C${x - w * 0.1} ${top + 14} ${x - w * 0.06} ${top + 10} ${x - w * 0.05} ${top + 20}C${x - w * 0.04} ${top + 30} ${x + w * 0.02} ${top + 28} ${x + w * 0.02} ${top + 14}C${x + w * 0.04} ${top + 22} ${x + w * 0.09} ${top + 18} ${x + w * 0.12} ${top}"/>` +
      `<path ${W} d="M${x - 14} ${top - 12}c-14 0-14-16 0-16c0-14 20-16 24-4c12-6 22 6 14 16c8 4 2 14-8 12c-6 8-24 6-30-8z"/>` +
      `<circle ${W} cx="${x + 22}" cy="${top - 44}" r="9"/><circle ${W} cx="${x + 36}" cy="${top - 60}" r="6"/>`;
  },
  palm(x, h, y = 282, lean = 10) {
    const tx = x + lean, ty = y - h;
    let s = `<path ${W} d="M${x - 8} ${y}C${x - 6} ${y - h * 0.5} ${tx - 8} ${ty + h * 0.25} ${tx - 5} ${ty}H${tx + 5}C${tx + 2} ${ty + h * 0.25} ${x + 6} ${y - h * 0.5} ${x + 8} ${y}Z"/>`;
    for (let i = 1; i < 7; i++) {
      const p = bez([x, y], [x, y - h * 0.5], [tx - 2, ty + h * 0.25], [tx, ty], i / 7.2);
      s += `<path ${T} d="M${r1(p[0] - 6)} ${r1(p[1] - 3)}q6 5 12 0"/>`;
    }
    s += `<circle ${W} cx="${tx - 7}" cy="${ty + 6}" r="6"/><circle ${W} cx="${tx + 6}" cy="${ty + 7}" r="6"/>`;
    [-170, -135, -100, -70, -35, -5, 160].forEach((a, i) => { s += leaf(tx, ty, a, i % 2 ? 50 : 58, 0.22); });
    return s;
  },
  fern(x, s = 1, y = 282) {
    let out = '';
    [-160, -130, -105, -80, -55, -25].forEach((a, i) => { out += leaf(x, y, a, (i % 2 ? 34 : 42) * s, 0.25); });
    return out;
  },
  rock(x, w, h, y = 282) {
    return `<path ${W} d="M${x - w / 2} ${y}C${x - w / 2} ${y - h * 0.6} ${x - w * 0.2} ${y - h} ${x + w * 0.05} ${y - h}C${x + w * 0.35} ${y - h} ${x + w / 2} ${y - h * 0.5} ${x + w / 2} ${y}Z"/>` +
      `<path ${T} d="M${x - w * 0.15} ${y - h * 0.55}q${w * 0.15} ${-h * 0.15} ${w * 0.3} 0"/>`;
  },
  heart(x, y, s = 1) {
    return `<path ${W} stroke-width="${r1(3.5 / s * 100) / 100}" transform="translate(${x} ${y}) scale(${s})" d="M0 14C-16 4 -20 -6 -12 -12C-6 -16 -1 -12 0 -7C1 -12 6 -16 12 -12C20 -6 16 4 0 14Z"/>`;
  },
  nest(x, w, y = 282) {
    let s = `<path ${W} d="M${x - w / 2} ${y - 18}C${x - w / 2} ${y + 2} ${x + w / 2} ${y + 2} ${x + w / 2} ${y - 18}Z"/>`;
    for (let i = 0; i < 6; i++) {
      const a = x - w / 2 + 8 + i * (w - 16) / 5;
      s += `<path ${T} d="M${r1(a - 8)} ${y - 14}l16 8M${r1(a + 6)} ${y - 15}l-14 9"/>`;
    }
    return s;
  },
  egg(x, y, s = 1, rot = 0) {
    return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path ${W} d="M0 -26C14 -26 20 -4 20 6C20 20 10 26 0 26C-10 26 -20 20 -20 6C-20 -4 -14 -26 0 -26Z"/>` +
      `<circle ${T} cx="-6" cy="-6" r="4"/><circle ${T} cx="8" cy="8" r="5"/><circle ${T} cx="-8" cy="14" r="3"/></g>`;
  }
};

// ---------- Dinosaurerne ----------
// Hver figur vender mod højre, står på y = 280 og er ca. 380 bred.
// back = bagved kroppen, body = krop, front = forreste ben osv., head = hoved (forstørres på babyer)

const DINO = {};

// T. rex
DINO.trex = {
  pivot: [275, 98],
  back: `
    <path ${W} d="M222 188L230 262C221 265 214 271 216 280H262C263 272 255 266 246 264L242 194Z"/>
    ${nails(218, 260, 280)}`,
  body: `
    <path ${W} d="M25 215C70 190 120 150 175 140C210 133 235 125 250 105C258 92 262 82 262 70C262 40 290 28 320 30C350 32 372 40 375 58C377 70 370 78 360 80C365 92 350 102 325 103C305 104 292 106 285 115C278 128 275 140 265 155C250 180 220 200 180 202C140 204 100 215 60 222C45 224 30 222 25 215Z"/>
    <path ${T} d="M285 115C272 125 268 142 256 160C240 182 210 193 150 203"/>
    <path ${T} d="M271 132l12 4M264 150l12 6M252 168l10 8M236 182l7 9M218 191l4 9M198 197l2 8"/>
    ${spot(110, 192, 9, 5, -25)}${spot(140, 176, 7, 4.5, -20)}${spot(80, 207, 6, 4, -20)}${spot(200, 160, 8, 5, -10)}${spot(232, 145, 6, 4, -20)}`,
  front: `
    <path ${W} d="M150 165C140 190 150 222 180 228L182 262C170 266 160 272 162 280H215C218 272 210 266 200 264L205 228C225 215 228 180 205 162C190 150 160 150 150 165Z"/>
    ${nails(164, 214, 280)}
    <path ${T} d="M165 185q12-10 26-4M162 200q14-8 30-2"/>
    <path ${W} d="M256 160C266 161 276 166 279 175C281 181 276 183 274 179C271 173 265 171 256 171Z"/>
    <path ${T} d="M279 176l5 2M277 181l1 5"/>`,
  headFill: 'M262 70C262 40 290 28 320 30C350 32 372 40 375 58C377 70 370 78 360 80C365 92 350 102 325 103C305 104 292 106 285 115L262 115Z',
  headLine: 'M262 70C262 40 290 28 320 30C350 32 372 40 375 58C377 70 370 78 360 80C365 92 350 102 325 103C305 104 292 106 285 115',
  face: `
    ${eye(305, 56, 11)}
    <path d="M290 42Q305 34 320 41"/>
    <path ${T} d="M354 45q4-3 8 0"/>
    <path d="M296 83C318 95 345 91 362 79"/>
    <path ${W} ${T} d="M318 89l4 7 4-6M332 90l3 6 4-7M345 87l3 6 3-7"/>`
};

// Diplodocus
DINO.diplo = {
  pivot: [333, 52],
  back: `
    <path ${W} d="M262 180L262 270C262 276 265 280 271 280H286C292 280 294 276 293 270L290 178Z"/>${nails(263, 293, 280)}
    <path ${W} d="M160 185L162 270C162 276 165 280 171 280H186C192 280 194 276 193 270L192 190Z"/>${nails(163, 193, 280)}`,
  body: `
    <path ${W} d="M8 236C50 226 100 194 135 162C165 134 215 126 245 140C262 148 275 140 285 118C298 90 305 62 318 46C324 38 330 33 340 33C356 33 368 40 368 48C368 56 358 60 345 60C336 60 332 62 330 68C325 85 318 110 308 140C300 165 290 185 260 196C230 206 180 206 150 199C120 195 80 228 8 236Z"/>
    <path ${T} d="M320 72C313 100 304 126 294 146C284 168 264 182 236 193"/>
    <path ${T} d="M315 90l10 1M309 110l9 0M301 130l10 0M293 148l11 1M283 165l14 1M270 178l14 3M252 187l13 5"/>
    ${spot(170, 150, 10, 6, -15)}${spot(205, 142, 9, 6, 0)}${spot(235, 150, 7, 5, 15)}${spot(140, 172, 7, 4.5, -35)}${spot(105, 197, 6, 4, -35)}${spot(70, 217, 5, 3.5, -25)}${spot(196, 168, 6, 4, 0)}
    ${spot(296, 104, 5, 3.5, -65)}${spot(306, 80, 4.5, 3, -65)}${spot(286, 130, 5, 3.5, -60)}`,
  front: `
    ${leg('M238 185C236 210 238 240 238 270C238 276 242 280 248 280H264C270 280 272 276 271 270L270 190')}${nails(239, 271, 280)}
    <path ${W} d="M128 172C118 200 128 235 130 270C130 276 134 280 140 280H158C164 280 166 276 165 270L166 222C180 205 178 175 160 162Z"/>${nails(131, 165, 280)}
    <path ${T} d="M138 195q12-8 26-2"/>`,
  headFill: 'M318 46C324 38 330 33 340 33C356 33 368 40 368 48C368 56 358 60 345 60C336 60 332 62 330 68L314 60Z',
  headLine: 'M318 46C324 38 330 33 340 33C356 33 368 40 368 48C368 56 358 60 345 60C336 60 332 62 330 68',
  face: `
    ${eye(346, 42, 5.5)}
    <path ${T} d="M352 53q8 3 14-2"/>
    <circle cx="363" cy="42" r="1.4" fill="#111" stroke="none"/>
    <path ${T} d="M332 38q4-3 8-3"/>`
};

// Triceratops
(function () {
  const cx = 258, cy = 132, rx = 46, ry = 58, rot = -15 * Math.PI / 180;
  const pt = (a, k) => {
    const x = Math.cos(a) * rx * k, y = Math.sin(a) * ry * k;
    return [r1(cx + x * Math.cos(rot) - y * Math.sin(rot)), r1(cy + x * Math.sin(rot) + y * Math.cos(rot))];
  };
  let bumps = '', deco = '';
  for (let deg = 50; deg <= 310; deg += 20) {
    const [x, y] = pt(deg * Math.PI / 180, 1.0);
    bumps += `<circle ${W} cx="${x}" cy="${y}" r="9"/>`;
  }
  for (let deg = 95; deg <= 265; deg += 34) {
    const [x, y] = pt(deg * Math.PI / 180, 0.86);
    deco += `<circle ${T} cx="${x}" cy="${y}" r="4.5"/>`;
  }
  DINO.trice = {
    pivot: [256, 170],
    back: `
      <path ${W} d="M205 200L207 268C207 275 211 280 217 280H233C239 280 241 275 240 268L238 200Z"/>${nails(208, 240, 280)}
      <path ${W} d="M80 210L80 268C80 275 84 280 90 280H104C110 280 112 275 111 268L110 210Z"/>${nails(79, 111, 280)}`,
    body: `
      <path ${W} d="M18 228C50 218 80 202 100 182C120 142 170 122 220 126C240 128 252 136 258 148L262 214C230 226 160 230 130 222C110 216 90 230 60 234C40 236 25 234 18 228Z"/>
      ${spot(150, 175, 12, 7, -5)}${spot(190, 170, 9, 6, 5)}${spot(120, 195, 8, 5, -15)}${spot(175, 198, 7, 4.5, 0)}${spot(222, 160, 7, 5, 10)}${spot(70, 220, 6, 4, -15)}`,
    front: `
      ${leg('M225 200C222 225 224 250 224 268C224 275 228 280 234 280H252C258 280 260 275 259 268L260 205')}${nails(225, 259, 280)}
      <path ${W} d="M95 185C82 210 95 240 98 268C98 275 102 280 108 280H126C132 280 134 275 133 268L134 225C148 210 142 185 125 175Z"/>${nails(99, 133, 280)}
      <path ${T} d="M104 205q12-8 26-2"/>`,
    headFill: '', headLine: '',
    face: `
      ${bumps}
      <ellipse ${W} cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(-15 ${cx} ${cy})"/>
      <ellipse ${T} cx="${cx}" cy="${cy}" rx="${rx * 0.7}" ry="${ry * 0.72}" transform="rotate(-15 ${cx} ${cy})"/>
      ${deco}
      <path ${W} d="M268 116C268 90 278 68 300 52C290 76 287 96 289 113Z"/>
      <path ${W} d="M282 112C288 82 302 58 332 42C314 68 307 90 304 110Z"/>
      <path ${W} d="M258 122C282 104 320 108 345 124C360 134 373 146 370 160C365 164 356 162 350 166C334 176 300 182 274 178C256 174 250 140 258 122Z"/>
      <path ${W} d="M343 126C347 112 352 104 362 96C361 108 361 120 358 134Z"/>
      <path ${T} d="M345 124C337 140 339 156 350 166"/>
      ${eye(302, 133, 8)}
      <path d="M290 122q12-8 24 0"/>
      <path ${T} d="M336 162q-16 10-34 3"/>
      <ellipse cx="358" cy="146" rx="2.5" ry="1.8" fill="#111" stroke="none"/>
      <path ${T} d="M275 150q6 6 4 14"/>`
  };
})();

// Stegosaurus
(function () {
  const A = [[110, 175], [140, 122], [205, 98], [250, 128]];
  const B = [[250, 128], [268, 140], [285, 158], [300, 170]];
  const Tl = [[15, 215], [55, 208], [85, 195], [110, 175]];
  const plate = (p, h, w) => {
    const [x, y] = [r1(p[0]), r1(p[1])];
    return `<path ${W} d="M${x - w} ${y + 14}C${x - w} ${r1(y - h * 0.4)} ${r1(x - w * 0.5)} ${r1(y - h * 0.85)} ${x} ${r1(y - h)}C${r1(x + w * 0.5)} ${r1(y - h * 0.85)} ${x + w} ${r1(y - h * 0.4)} ${x + w} ${y + 14}Z"/>` +
      `<path ${T} d="M${r1(x - w * 0.45)} ${y + 2}C${r1(x - w * 0.45)} ${r1(y - h * 0.3)} ${r1(x - w * 0.2)} ${r1(y - h * 0.58)} ${x} ${r1(y - h * 0.66)}C${r1(x + w * 0.2)} ${r1(y - h * 0.58)} ${r1(x + w * 0.45)} ${r1(y - h * 0.3)} ${r1(x + w * 0.45)} ${y + 2}"/>`;
  };
  const shift = (p, dx, dy) => [p[0] + dx, p[1] + dy];
  let behind = '', front = '';
  [[A, 0.2, 34, 13], [A, 0.42, 42, 15], [A, 0.64, 44, 15], [A, 0.86, 36, 13], [B, 0.4, 24, 10]]
    .forEach(([c, t, h, w]) => { behind += plate(shift(bez(...c, t), -9, -3), h * 0.85, w * 0.9); });
  [[Tl, 0.75, 18, 9], [A, 0.08, 28, 12], [A, 0.31, 40, 14], [A, 0.53, 46, 16], [A, 0.75, 42, 15], [A, 0.97, 32, 12], [B, 0.55, 20, 9]]
    .forEach(([c, t, h, w]) => { front += plate(bez(...c, t), h, w); });
  DINO.stego = {
    pivot: [305, 185],
    back: `
      ${behind}${front}
      <path ${W} d="M42 211L6 190L50 204Z"/><path ${W} d="M55 207L28 172L64 200Z"/>
      <path ${W} d="M34 213L2 206L38 207Z"/><path ${W} d="M48 208L22 182L56 203Z"/>
      <path ${W} d="M150 205L152 268C152 275 156 280 162 280H176C182 280 184 275 183 268L182 208Z"/>${nails(153, 183, 280)}
      <path ${W} d="M262 200L263 270C263 276 266 280 272 280H284C290 280 292 276 291 270L288 198Z"/>${nails(264, 291, 280)}`,
    body: `
      <path ${W} d="M15 215C55 208 85 195 110 175C140 122 205 98 250 128C268 140 285 158 300 170C310 175 322 170 336 172C352 175 361 185 353 193C346 199 332 197 320 195C306 196 296 200 286 206C262 216 212 224 172 222C142 220 122 214 106 210C80 216 50 222 15 215Z"/>
      <path ${T} d="M286 206C250 214 200 214 160 208"/>
      ${spot(165, 160, 11, 7, -10)}${spot(205, 150, 9, 6, 5)}${spot(232, 165, 8, 5, 20)}${spot(130, 180, 8, 5, -30)}${spot(190, 185, 7, 4.5, 0)}${spot(80, 200, 6, 4, -20)}${spot(268, 175, 6, 4, 30)}`,
    front: `
      <path ${W} d="M118 180C104 205 116 240 120 268C120 275 124 280 130 280H150C156 280 158 275 157 268L158 225C172 210 168 185 150 175Z"/>${nails(121, 157, 280)}
      <path ${T} d="M126 205q12-8 26-2"/>
      ${leg('M245 200L244 270C244 276 248 280 254 280H268C274 280 276 276 275 270L274 196')}${nails(245, 275, 280)}`,
    headFill: 'M300 170C310 175 322 170 336 172C352 175 361 185 353 193C346 199 332 197 320 195C306 196 296 200 286 206L292 175Z',
    headLine: 'M300 170C310 175 322 170 336 172C352 175 361 185 353 193C346 199 332 197 320 195C306 196 296 200 286 206',
    face: `
      ${eye(332, 181, 5.5)}
      <path ${T} d="M340 191q8 2 13-3"/>
      <circle cx="350" cy="181" r="1.4" fill="#111" stroke="none"/>
      <path ${T} d="M322 174q5-3 10-2"/>`
  };
})();

// ---------- Placering ----------
// x = venstre kant, s = størrelse, flip = vend mod venstre, baby = stort hoved
function placeDino(name, x, s, opt = {}) {
  const d = DINO[name];
  const y = 282 - 280 * s;
  const sw = v => r1(v / s * 100) / 100;
  const k = opt.baby ? (opt.headScale || 1.45) : 1;
  const fix = (str, kk = 1) => str.replace(/\{d\}/g, r1(2.2 / (s * kk) * 100) / 100);
  const head = `<g transform="translate(${d.pivot[0]} ${d.pivot[1]}) scale(${k}) translate(${-d.pivot[0]} ${-d.pivot[1]})" stroke-width="${r1(3.5 / (s * k) * 100) / 100}">` +
    (d.headFill ? `<path fill="#fff" stroke="none" d="${d.headFill}"/><path d="${d.headLine}"/>` : '') +
    fix(d.face, k) + '</g>';
  const inner = fix(d.back) + fix(d.body) + fix(d.front) + head;
  const tr = opt.flip ? `translate(${r1(x + 385 * s)} ${r1(y)}) scale(${-s} ${s})` : `translate(${x} ${r1(y)}) scale(${s})`;
  return `<g transform="${tr}" stroke-width="${sw(3.5)}">${inner}</g>`;
}
const bg = s => s.replace(/\{d\}/g, '2.2');

// ---------- Tegningerne ----------
const DINO_PAGES = [
  { id: 'trex', svg:
      bg(BG.volcano(62, 110, 85) + BG.cloud(200, 38, 0.7) + BG.fern(388, 1) + BG.rock(22, 34, 18) + BG.grass(300) + BG.grass(140)) +
      placeDino('trex', 40, 0.9) + BG.ground() },

  { id: 'diplodocus', svg:
      bg(BG.sun(55, 50, 22) + BG.cloud(190, 45, 0.9) + BG.palm(30, 170, 282, 6) + BG.fern(385, 0.9) + BG.grass(205) + BG.rock(380, 30, 16)) +
      placeDino('diplo', 4, 1.0) + BG.ground() },

  { id: 'triceratops', svg:
      bg(BG.palm(40, 175, 282, 12) + BG.cloud(160, 40, 0.8) + BG.cloud(330, 30, 0.6) + BG.fern(390, 1) + BG.grass(170)) +
      placeDino('trice', 15, 0.98) + BG.ground() },

  { id: 'stegosaurus', svg:
      bg(BG.sun(345, 45, 20) + BG.cloud(80, 40, 0.8) + BG.cloud(220, 28, 0.6) + BG.fern(15, 0.9) + BG.grass(200) + BG.rock(380, 30, 16)) +
      placeDino('stego', 12, 0.98) + BG.ground() },

  { id: 'trex-familie', svg:
      bg(BG.palm(372, 200, 282, -10) + BG.cloud(240, 35, 0.7) + BG.sun(50, 40, 16) + BG.grass(250)) +
      placeDino('trex', -6, 0.56) +
      placeDino('trex', 204, 0.2, { flip: true, baby: true, headScale: 1.55 }) +
      placeDino('trex', 272, 0.34, { flip: true }) +
      bg(BG.heart(235, 150, 0.8)) + BG.ground() },

  { id: 'diplodocus-familie', svg:
      bg(BG.sun(370, 40, 18) + BG.cloud(120, 38, 0.8) + BG.palm(385, 120, 282, -6) + BG.grass(330)) +
      placeDino('diplo', -4, 0.7) +
      placeDino('diplo', 207, 0.2, { flip: true, baby: true, headScale: 1.9 }) +
      placeDino('diplo', 262, 0.33, { flip: true }) + BG.ground() },

  { id: 'triceratops-familie', svg:
      bg(BG.sun(350, 45, 18) + BG.cloud(120, 38, 0.7) + BG.cloud(250, 60, 0.55) + BG.grass(250)) +
      placeDino('trice', -2, 0.58) +
      placeDino('trice', 212, 0.2, { flip: true, baby: true, headScale: 1.45 }) +
      placeDino('trice', 275, 0.32, { flip: true }) + BG.ground() },

  { id: 'stegosaurus-familie', svg:
      bg(BG.sun(50, 42, 18) + BG.cloud(220, 35, 0.8) + BG.palm(385, 130, 282, -8) + BG.grass(240)) +
      placeDino('stego', -2, 0.6) +
      placeDino('stego', 205, 0.2, { flip: true, baby: true, headScale: 1.8 }) +
      placeDino('stego', 268, 0.32, { flip: true }) + BG.ground() },

  { id: 'dino-aeg', svg: bg(
      BG.sun(345, 50, 22) + BG.cloud(70, 45, 0.8) + BG.fern(40, 1.1) + BG.fern(360, 1.1) +
      `<path ${W} d="M148 168C130 92 165 62 205 62C246 62 280 92 262 168Z"/>
       <path ${W} transform="rotate(-14 205 70)" d="M166 82L174 58L188 70L202 50L216 70L230 58L240 82C226 64 182 64 166 82Z"/>
       ${eye(184, 118, 13)}${eye(228, 118, 13)}
       <path d="M188 146q18 14 36 0"/>
       <path ${T} d="M199 98q3-3 6 0M211 98q3-3 6 0"/>
       <ellipse cx="164" cy="140" rx="9" ry="5" ${T}/><ellipse cx="248" cy="140" rx="9" ry="5" ${T}/>
       <path ${W} d="M152 165c-10 6-16 18-10 24c6 4 12-4 16-14z"/><path ${W} d="M258 165c10 6 16 18 10 24c-6 4-12-4-16-14z"/>
       <path ${W} d="M118 172Q114 286 205 286Q296 286 292 172L272 156L254 182L232 150L211 180L190 150L168 182L146 156Z"/>
       ${spot(162, 232, 11, 9)}${spot(240, 252, 14, 10)}${spot(222, 212, 8, 6)}${spot(258, 214, 6, 5)}${spot(190, 262, 7, 5)}
       <path ${W} d="M92 238C98 296 312 296 318 238C290 256 120 256 92 238Z"/>
       <path ${T} d="M110 252l18 14M132 256l-14 14M152 258l20 14M174 259l-16 15M196 260l20 14M220 260l-18 15M244 259l20 13M268 257l-16 14M290 253l14 12"/>`) + BG.ground() }
];
