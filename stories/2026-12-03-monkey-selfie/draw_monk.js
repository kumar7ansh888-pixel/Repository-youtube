// Canvas drawings for "A Monkey Sued a Man Over a Selfie" (the 2011 macaque selfie, Sulawesi; PETA v. the photographer 2015-2018).
// Original cartoon designs only (no copy of the real photo).
import { INK } from "../lib/toon.js";
import { txt, E, R, poly, line, hh, heart, drawFlash, drawCoin } from "./draw_bosco.js";
export { txt, E, R, poly, line, hh, heart, drawFlash, drawCoin };
const two = Math.PI * 2;
const clamp01 = (x) => Math.max(0, Math.min(1, x));
const FUR = "#24222a", FUR2 = "#3a3842", SKIN = "#6a5a62", SKIN2 = "#857480", EYE = "#f0a832";

// ---------------- a small DSLR camera, 512 x 384 (lens facing the viewer when front, else side) ----------------
export function drawCamera(g, o = {}) {
  g.clearRect(0, 0, 512, 384); g.lineJoin = "round";
  R(g, 60, 110, 392, 220, 36, "#2a2a32", 12); R(g, 190, 60, 140, 70, 14, "#2a2a32", 12); R(g, 360, 76, 60, 30, 8, "#c8202e", 8);
  R(g, 80, 130, 90, 180, 24, "#1a1a20", 0);
  E(g, 270, 222, 96, 96, 0, "#3a3a44", 12); E(g, 270, 222, 66, 66, 0, "#16161c", 10); E(g, 270, 222, 40, 40, 0, "#2a4a7a", 6); E(g, 252, 204, 14, 10, -0.6, "#ffffff", 0);
  if (o.flash) { g.globalAlpha = 0.85; E(g, 400, 150, 110, 110, 0, "#fffbe0", 0); g.globalAlpha = 1; E(g, 400, 150, 40, 40, 0, "#ffffff", 0); }
}

// ---------------- the crested black macaque, front view, 640 x 768, feet on y 740 ----------------
// o: face (grin, shock, sly, proud, sad, neutral, smug, talk), pose (sit | stand), hands: { l: [x, y], r: [x, y] } (card px; defaults by arms preset),
//    arms (rest | up | cam | press | point | hips | brief | shrug | wave | selfie), suit (tiny lawyer suit + tie), shades, k (walk phase -1 still),
//    cam (draw a camera in the hands: "hold" | "selfie"), flash, look (eye offset -1..1), blink
export function drawMonkey(g, o = {}) {
  g.clearRect(0, 0, 640, 768); g.lineJoin = "round"; g.lineCap = "round";
  const face = o.face || "neutral", sit = o.pose === "sit", k = o.k ?? -1;
  const bob = k >= 0 ? Math.abs(Math.sin(k * two)) * 10 : 0;
  g.save(); g.translate(0, -bob);
  const hx = 320, hy = 250;      // head centre
  const sh = [[230, 420], [410, 420]];   // shoulders
  const A = { rest: { l: [205, 600], r: [435, 600] }, up: { l: [150, 150], r: [490, 150] }, cam: { l: [250, 330], r: [390, 330] }, press: { l: [260, 340], r: [400, 300] },
    point: { l: [215, 600], r: [330, 470] }, hips: { l: [200, 560], r: [440, 560] }, brief: { l: [215, 600], r: [460, 640] }, shrug: { l: [130, 360], r: [510, 360] },
    wave: { l: [205, 600], r: [520, 190] }, selfie: { l: [215, 590], r: [520, 170] } }[o.arms || "rest"];
  const hands = { l: (o.hands && o.hands.l) || A.l, r: (o.hands && o.hands.r) || A.r };
  // tail
  line(g, [[400, 640], [470, 690], [500, 660]], INK, 30); line(g, [[400, 640], [470, 690], [500, 660]], FUR2, 16);
  // legs
  if (sit) { for (const s of [-1, 1]) { E(g, 320 + s * 95, 660, 95, 62, s * 0.25, FUR, 10); E(g, 320 + s * 150, 722, 52, 24, 0, SKIN, 8); } }
  else { const sw = k >= 0 ? Math.sin(k * two) * 24 : 0; for (const s of [-1, 1]) { const fx = 320 + s * 70 + s * sw * 0.3, fy = 728 - (k >= 0 ? Math.max(0, Math.sin(k * two + (s > 0 ? Math.PI : 0))) * 22 : 0);
      line(g, [[320 + s * 50, 570], [320 + s * 80, 650], [fx, fy - 10]], INK, 62); line(g, [[320 + s * 50, 570], [320 + s * 80, 650], [fx, fy - 10]], FUR, 46); E(g, fx + s * 14, fy, 46, 20, 0, SKIN, 8); } }
  // body
  E(g, 320, 520, 130, 160, 0, FUR, 12);
  if (o.suit) { poly(g, [[200, 450], [440, 450], [450, 640], [190, 640]], "#1c2a4a", 10); poly(g, [[286, 446], [354, 446], [320, 560]], "#ffffff", 6); poly(g, [[308, 452], [332, 452], [338, 540], [320, 566], [302, 540]], "#c8202e", 6);
    for (const y of [580, 615]) E(g, 336, y, 7, 7, 0, "#e8c860", 3); }
  else E(g, 320, 540, 70, 100, 0, FUR2, 0);
  // arms (upper arm + forearm with a soft elbow), hands = grey-pink palms
  const arm = (s, [x, y]) => { const [sx, sy] = s < 0 ? sh[0] : sh[1]; const mx = (sx + x) / 2 + s * 40, my = (sy + y) / 2 + 30;
    line(g, [[sx, sy], [mx, my], [x, y]], INK, 52); line(g, [[sx, sy], [mx, my], [x, y]], o.suit ? "#1c2a4a" : FUR, 36); E(g, x, y, 30, 26, 0, SKIN2, 7); };
  const camAt = (x, y, s = 0.42, flip = false) => { const c = document.createElement("canvas"); c.width = 512; c.height = 384; drawCamera(c.getContext("2d"), { flash: o.flash }); g.save(); g.translate(x, y); if (flip) g.scale(-1, 1); g.drawImage(c, -256 * s, -192 * s, 512 * s, 384 * s); g.restore(); };
  if (o.cam === "hold" || o.cam === "press") { arm(-1, hands.l); arm(1, hands.r); }
  // head: ears, crest, fur, face
  E(g, hx - 150, hy + 20, 34, 40, 0, SKIN, 8); E(g, hx + 150, hy + 20, 34, 40, 0, SKIN, 8);
  const crest = []; for (let i = 0; i <= 10; i++) { const a = Math.PI * (1.15 + i * 0.07); const r = i % 2 ? 150 : 205 + hh(i, 3) * 25; crest.push([hx + Math.cos(a) * r * 0.75, hy - 40 + Math.sin(a) * r]); }
  crest.push([hx + 60, hy - 60], [hx - 60, hy - 60]); poly(g, crest, FUR, 10);
  E(g, hx, hy, 160, 150, 0, FUR, 12);
  // bare face: long muzzle
  E(g, hx, hy + 20, 118, 108, 0, SKIN, 8); E(g, hx, hy + 78, 92, 66, 0, SKIN2, 7);
  // brow ridge
  const brow = { shock: -22, sad: 6, sly: 4, proud: -6, smug: 2 }[face] ?? 0;
  line(g, [[hx - 96, hy - 32 + brow], [hx - 30, hy - 40 + (face === "sad" ? -8 : face === "sly" || face === "smug" ? 8 : 0) + brow]], INK, 16);
  line(g, [[hx + 96, hy - 32 + brow], [hx + 30, hy - 40 + (face === "sad" ? -8 : face === "sly" || face === "smug" ? 8 : 0) + brow]], INK, 16);
  // eyes
  const lk = (o.look ?? 0) * 8;
  if (o.shades) { R(g, hx - 110, hy - 32, 100, 56, 20, "#101014", 7); R(g, hx + 10, hy - 32, 100, 56, 20, "#101014", 7); line(g, [[hx - 10, hy - 14], [hx + 10, hy - 14]], INK, 8); line(g, [[hx - 90, hy - 20], [hx - 60, hy - 24]], "#6a6a80", 6); }
  else for (const s of [-1, 1]) { const ex = hx + s * 52, ey = hy - 6, sq = face === "sly" || face === "smug" ? 0.55 : face === "grin" ? 0.75 : 1;
      if (o.blink) line(g, [[ex - 24, ey], [ex + 24, ey]], INK, 7);
      else { E(g, ex, ey, 30, 30 * sq, 0, EYE, 7); E(g, ex + lk, ey + (face === "shock" ? 0 : 2), face === "shock" ? 9 : 13, (face === "shock" ? 9 : 13) * Math.min(1, sq + 0.2), 0, INK, 0); E(g, ex + lk - 6, ey - 8 * sq, 6, 5, 0, "#ffffff", 0); }
      if (sq < 1 && !o.blink) line(g, [[ex - 32, ey - 20 * sq], [ex + 32, ey - 20 * sq]], INK, 8); }
  // nostrils
  E(g, hx - 16, hy + 48, 9, 5, 0.3, INK, 0); E(g, hx + 16, hy + 48, 9, 5, -0.3, INK, 0);
  // mouth
  const my = hy + 98;
  if (face === "grin" || face === "proud") { // the famous toothy grin
    g.beginPath(); g.moveTo(hx - 78, my - 16); g.quadraticCurveTo(hx, my + 70, hx + 78, my - 16); g.quadraticCurveTo(hx, my + 8, hx - 78, my - 16); g.fillStyle = "#c84a5a"; g.fill(); g.strokeStyle = INK; g.lineWidth = 8; g.stroke();
    g.save(); g.clip(); R(g, hx - 80, my - 22, 160, 34, 6, "#fffbe8", 0); for (let i = -3; i <= 3; i++) line(g, [[hx + i * 20, my - 22], [hx + i * 20, my + 10]], "#b8b0a0", 3); g.restore();
    g.beginPath(); g.moveTo(hx - 78, my - 16); g.quadraticCurveTo(hx, my + 70, hx + 78, my - 16); g.strokeStyle = INK; g.lineWidth = 8; g.stroke(); }
  else if (face === "shock") { E(g, hx, my + 8, 30, 38, 0, "#4a1a24", 8); }
  else if (face === "talk") { E(g, hx, my + 4, 34, 22, 0, "#4a1a24", 8); }
  else if (face === "sad") { g.beginPath(); g.moveTo(hx - 44, my + 16); g.quadraticCurveTo(hx, my - 14, hx + 44, my + 16); g.strokeStyle = INK; g.lineWidth = 9; g.stroke(); }
  else if (face === "sly" || face === "smug") { g.beginPath(); g.moveTo(hx - 50, my); g.quadraticCurveTo(hx + 10, my + 26, hx + 56, my - 14); g.strokeStyle = INK; g.lineWidth = 9; g.stroke(); }
  else { line(g, [[hx - 40, my + 2], [hx + 40, my + 2]], INK, 8); }
  // arms in front of the body (default), with props
  if (!(o.cam === "hold" || o.cam === "press")) { arm(-1, hands.l); arm(1, hands.r); }
  if (o.arms === "brief") { R(g, hands.r[0] - 70, hands.r[1] + 10, 140, 100, 12, "#6a3a1e", 9); R(g, hands.r[0] - 24, hands.r[1] - 8, 48, 26, 8, null, 8); line(g, [[hands.r[0] - 70, hands.r[1] + 48], [hands.r[0] + 70, hands.r[1] + 48]], "#3a2010", 6); }
  if (o.cam === "hold") { camAt((hands.l[0] + hands.r[0]) / 2, (hands.l[1] + hands.r[1]) / 2 - 10, 0.5); arm(-1, hands.l); arm(1, hands.r); }
  if (o.cam === "press") { camAt((hands.l[0] + hands.r[0]) / 2, (hands.l[1] + hands.r[1]) / 2 + 10, 0.5); E(g, hands.l[0], hands.l[1], 30, 26, 0, SKIN2, 7); E(g, hands.r[0], hands.r[1] - 8, 26, 30, 0, SKIN2, 7); }
  if (o.cam === "selfie") camAt(hands.r[0] + 10, hands.r[1] - 30, 0.42, true);
  g.restore();
}

// the selfie photo (original cartoon: a grinning macaque filling a white-bordered print), 640 x 768
export function drawSelfie(g, o = {}) {
  g.clearRect(0, 0, 640, 768); g.save(); g.translate(320, 384); g.rotate(o.rot ?? 0); g.translate(-320, -384);
  R(g, 30, 30, 580, 708, 14, "#fbfbf6", 10);
  g.save(); g.beginPath(); g.rect(60, 60, 520, 560); g.clip(); const gr = g.createLinearGradient(0, 60, 0, 620); gr.addColorStop(0, "#5a9a4a"); gr.addColorStop(1, "#2f5a2e"); g.fillStyle = gr; g.fillRect(60, 60, 520, 560);
  for (let i = 0; i < 9; i++) E(g, 60 + hh(i, 1) * 520, 60 + hh(i, 2) * 200, 60, 40, 0, "#6aaa52", 0);
  const c = document.createElement("canvas"); c.width = 640; c.height = 768; drawMonkey(c.getContext("2d"), { face: "grin", look: 0 }); g.drawImage(c, -10, 40, 660, 792);
  g.restore(); R(g, 60, 60, 520, 560, 0, null, 8);
  txt(g, o.cap || "SELFIE!", 320, 680, 70, "Bangers", "#2a2a36", INK, 0, 520); g.restore();
}

// a laptop showing an encyclopedia page with the selfie (plain text title, no logo), 1024 x 704; o.stamp = big stamp word over it, o.bubble
export function drawLaptop(g, o = {}) {
  g.clearRect(0, 0, 1024, 704); R(g, 40, 20, 944, 600, 30, "#2a2a30", 12); R(g, 66, 46, 892, 548, 8, "#ffffff", 0);
  poly(g, [[0, 640], [1024, 640], [984, 610], [40, 610]], "#b8bcc4", 10); R(g, 0, 640, 1024, 40, 12, "#9a9ea8", 10);
  txt(g, "Wikipedia", 290, 96, 58, "AlfaSlab", "#2a2a30", INK, 0, 380); line(g, [[80, 132], [944, 132]], "#c8ccd4", 4);
  txt(g, "Monkey selfie", 290, 170, 46, "AlfaSlab", "#2a2a30", INK, 0, 380); for (let r = 0; r < 8; r++) R(g, 90, 220 + r * 40, 380 - (r % 3) * 50, 14, 6, "#b8bcc4", 0);
  const c = document.createElement("canvas"); c.width = 640; c.height = 768; drawSelfie(c.getContext("2d"), { cap: "" }); g.drawImage(c, 560, 150, 340, 408);
  R(g, 100, 540, 260, 40, 10, "#3aa04a", 0); txt(g, "FREE TO USE", 230, 562, 30, "Bangers", "#ffffff", INK, 0, 240);
  if (o.stamp) { g.save(); g.translate(512, 330); g.rotate(-0.15); g.strokeStyle = o.col || "#d8202a"; g.lineWidth = 18; g.beginPath(); g.roundRect(-330, -95, 660, 190, 24); g.stroke(); txt(g, o.stamp, 0, 8, 150, "Bangers", o.col || "#d8202a", o.col || "#d8202a", 0, 600); g.restore(); }
}

// official form with a stamp, 768 x 1024. o.stamp (0..1 slam), o.title
export function drawForm(g, o = {}) {
  g.clearRect(0, 0, 768, 1024); R(g, 14, 14, 740, 996, 8, "#f8f4e6", 10);
  txt(g, o.head || "COPYRIGHT OFFICE", 384, 90, 64, "AlfaSlab", "#1c2a4a", INK, 0, 700); line(g, [[40, 140], [728, 140]], INK, 6);
  txt(g, o.title || "APPLICATION: PHOTO", 384, 200, 50, "AlfaSlab", "#2a2a30", INK, 0, 680);
  txt(g, "Taken by:", 200, 290, 44, "AlfaSlab", "#2a2a30", INK, 0, 300); txt(g, "A MONKEY", 500, 290, 56, "Bangers", "#c8202e", INK, 0, 320);
  for (let r = 0; r < 7; r++) R(g, 60, 370 + r * 50, 640 - (r % 3) * 90, 16, 6, "#b8b2a0", 0);
  const u = o.stamp ?? 0; if (u > 0) { const s = 1 + (1 - clamp01(u)) * 0.6; g.save(); g.translate(384, 760); g.scale(s, s); g.rotate(-0.18); g.globalAlpha = clamp01(u * 2);
    g.strokeStyle = "#d8202a"; g.lineWidth = 18; g.beginPath(); g.roundRect(-320, -120, 640, 240, 24); g.stroke(); txt(g, "NO", 0, -40, 110, "Bangers", "#d8202a", "#d8202a", 0, 560); txt(g, "COPYRIGHT", 0, 60, 100, "Bangers", "#d8202a", "#d8202a", 0, 560); g.restore(); }
}

// lawsuit papers: "NARUTO v. PHOTOGRAPHER", 768 x 1024
export function drawSuit(g, o = {}) {
  g.clearRect(0, 0, 768, 1024); R(g, 14, 14, 740, 996, 8, "#fbfbf6", 10); txt(g, "LAWSUIT", 384, 110, 110, "AlfaSlab", "#2a2a30", INK, 0, 680); line(g, [[40, 180], [728, 180]], INK, 6);
  txt(g, "THE MONKEY", 384, 280, 90, "Bangers", "#c8202e", INK, 0, 680); txt(g, "v.", 384, 380, 70, "AlfaSlab", "#2a2a30", INK, 0, 200); txt(g, "THE PHOTOGRAPHER", 384, 470, 76, "Bangers", "#1c3a8a", INK, 0, 680);
  for (let r = 0; r < 8; r++) R(g, 60, 570 + r * 46, 640 - (r % 3) * 90, 14, 6, "#b8b2a0", 0);
  const c = document.createElement("canvas"); c.width = 640; c.height = 768; drawMonkey(c.getContext("2d"), { face: "smug" }); g.save(); g.globalAlpha = 0.9; g.drawImage(c, 520, 860, 200, 240); g.restore();
}

// a briefcase-size sign / banner, 1024 x 384
export function drawBanner(g, s, col = "#c8202e", bg = "#fff4c0") { g.clearRect(0, 0, 1024, 384); R(g, 20, 30, 984, 300, 30, bg, 12); txt(g, s, 512, 186, 150, "Bangers", col, INK, 10, 920); }
// a pie board: a quarter slice pops out, 768 x 768. u = 0..1
export function drawPie(g, u = 1) {
  g.clearRect(0, 0, 768, 768); E(g, 384, 420, 300, 300, 0, "#e8e2d0", 12);
  const off = 40 * clamp01(u); g.beginPath(); g.moveTo(384 + off, 420 - off); g.arc(384 + off, 420 - off, 300, -Math.PI / 2, 0); g.closePath(); g.fillStyle = "#3aa04a"; g.fill(); g.strokeStyle = INK; g.lineWidth = 12; g.stroke();
  txt(g, "1/4", 384 + off + 120, 420 - off - 110, 110, "Bangers", "#ffffff", INK, 12, 300); txt(g, "FOR THE MONKEYS", 384, 70, 84, "Bangers", "#2a2a36", INK, 0, 700);
}
// a news microphone, 256 x 512
export function drawMic(g, col = "#c8202e") { g.clearRect(0, 0, 256, 512); R(g, 108, 180, 40, 320, 14, "#2a2a30", 8); R(g, 78, 190, 100, 70, 10, col, 8); txt(g, "TV", 128, 226, 44, "Bangers", "#ffffff", INK, 0, 90); E(g, 128, 110, 70, 80, 0, "#5a5a64", 10); for (let i = -2; i <= 2; i++) line(g, [[90, 110 + i * 24], [166, 110 + i * 24]], "#3a3a44", 4); }
// a "NO COMMENT" hand sign, 768 x 512
export function drawNoComment(g) { g.clearRect(0, 0, 768, 512); line(g, [[384, 380], [384, 512]], "#6a4a2a", 30); R(g, 20, 30, 728, 360, 30, "#ffffff", 14); txt(g, "NO", 384, 130, 140, "Bangers", "#c8202e", INK, 8, 660); txt(g, "COMMENT", 384, 280, 140, "Bangers", "#2a2a36", INK, 8, 660); }
// a jar of coins with a heart label, 512 x 640. n coins inside 0..1
export function drawJar(g, n = 1) { g.clearRect(0, 0, 512, 640); R(g, 70, 140, 372, 470, 60, "rgba(200,235,255,0.55)", 12); R(g, 110, 90, 292, 70, 16, "#c8a040", 10);
  const h = 400 * clamp01(n); g.save(); g.beginPath(); g.roundRect(78, 148, 356, 454, 54); g.clip(); for (let i = 0; i < 60; i++) { const y = 600 - hh(i, 2) * h; if (h > 0) E(g, 100 + hh(i, 1) * 310, y, 38, 14, hh(i, 3) - 0.5, "#ffd23a", 5); } g.restore();
  R(g, 130, 300, 252, 150, 16, "#ffffff", 8); heart(g, 256, 380, 90); txt(g, "MACAQUES", 256, 326, 36, "Bangers", "#2a2a36", INK, 0, 230); }
// a wooden gavel, 512 x 384
export function drawGavel(g) { g.clearRect(0, 0, 512, 384); line(g, [[200, 150], [470, 330]], INK, 34); line(g, [[200, 150], [470, 330]], "#a8743a", 20); g.save(); g.translate(170, 130); g.rotate(-0.6); R(g, -110, -60, 220, 120, 24, "#7a4a22", 12); R(g, -70, -66, 30, 132, 6, "#c8a040", 6); R(g, 40, -66, 30, 132, 6, "#c8a040", 6); g.restore(); }
// a click burst, 256 x 256
export function drawClick(g, s = "CLICK!", col = "#ffd23a") { g.clearRect(0, 0, 512, 256); g.save(); g.translate(256, 128); g.fillStyle = "#ffffff"; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); for (let i = 0; i < 20; i++) { const a = (i / 20) * two, r = i % 2 ? 70 : 120; g.lineTo(Math.cos(a) * r * 1.9, Math.sin(a) * r * 0.9); } g.closePath(); g.fill(); g.stroke(); txt(g, s, 0, 6, 92, "Bangers", col, INK, 10, 380); g.restore(); }
