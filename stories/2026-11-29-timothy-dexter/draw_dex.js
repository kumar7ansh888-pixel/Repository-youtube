// Canvas drawings for "He Faked His Death to Watch His Own Funeral" ("Lord" Timothy Dexter, Newburyport, Massachusetts, 1747-1806).
import { INK } from "../lib/toon.js";
import { txt, E, R, poly, line, hh, heart, drawFlash, drawCoin } from "./draw_bosco.js";
export { txt, E, R, poly, line, hh, heart, drawFlash, drawCoin };
export { drawCat } from "./draw_kitty.js";
const two = Math.PI * 2;
const clamp01 = (x) => Math.max(0, Math.min(1, x));

// Continental currency note; o.stamp = "WORTHLESS" (red) or "PAID!" (green), o.u = stamp scale-in 0..1
export function drawMoney(g, o = {}) {
  g.clearRect(0, 0, 768, 384); R(g, 16, 16, 736, 352, 18, "#efe2b8", 12); g.strokeStyle = "#6a7a4a"; g.lineWidth = 8; g.strokeRect(46, 46, 676, 292);
  for (let i = 0; i < 26; i++) { g.strokeStyle = "rgba(90,110,60,0.35)"; g.lineWidth = 3; g.beginPath(); g.arc(128, 192, 20 + i * 3, 0, two); g.stroke(); }
  E(g, 128, 192, 56, 56, 0, "#d8c890", 6, "#5a6a3a"); txt(g, "1", 128, 214, 80, "AlfaSlab", "#4a5a2a", INK, 0);
  txt(g, "CONTINENTAL", 430, 130, 66, "Rye", "#3a4a22", INK, 0, 520); txt(g, "CURRENCY", 430, 205, 58, "Rye", "#3a4a22", INK, 0, 480);
  txt(g, "ONE DOLLAR", 430, 280, 44, "AlfaSlab", "#6a3a22", INK, 0, 420);
  if (o.stamp) { const k = 0.6 + 0.4 * clamp01(o.u ?? 1); g.save(); g.translate(400, 200); g.rotate(-0.22); g.scale(k, k); const col = o.stamp === "PAID!" ? "#2a9a3a" : "#d02a2a";
    g.strokeStyle = col; g.lineWidth = 14; g.strokeRect(-250, -70, 500, 140); txt(g, o.stamp, 0, 30, 110, "Bangers", col, INK, 0, 470); g.restore(); }
}
// a brass bed-warming pan with a long wooden handle (horizontal); o.mol = molasses dripping from the pan
export function drawPan(g, o = {}) {
  g.clearRect(0, 0, 768, 256); g.lineCap = "round";
  line(g, [[300, 128], [740, 112]], INK, 34); line(g, [[300, 128], [740, 112]], "#8a5a32", 22); E(g, 744, 112, 16, 16, 0, "#6a4228", 6);
  E(g, 170, 128, 150, 104, 0, o.mol ? "#3a1a0a" : "#d8a032", 12); E(g, 170, 128, 118, 78, 0, o.mol ? "#5a2a12" : "#f2c858", 0);
  if (!o.mol) { for (let i = 0; i < 8; i++) { const a = (i / 8) * two; E(g, 170 + Math.cos(a) * 70, 128 + Math.sin(a) * 46, 7, 7, 0, "#b8801a", 0); } E(g, 140, 100, 34, 16, -0.4, "rgba(255,255,255,0.7)", 0); }
  else { for (let i = 0; i < 3; i++) { const x = 110 + i * 60, l = 40 + hh(i, 3) * 50; g.fillStyle = "#3a1a0a"; g.beginPath(); g.moveTo(x - 12, 210); g.quadraticCurveTo(x, 210 + l, x + 12, 210); g.fill(); E(g, x, 214 + l * 0.6, 10, 12, 0, "#3a1a0a", 0); } }
}
export function drawMitten(g, col = "#c8302e") {
  g.clearRect(0, 0, 256, 320); g.lineJoin = "round";
  g.beginPath(); g.moveTo(70, 300); g.lineTo(70, 120); g.quadraticCurveTo(70, 30, 140, 30); g.quadraticCurveTo(210, 30, 210, 120); g.lineTo(210, 300); g.closePath(); g.fillStyle = col; g.fill(); g.strokeStyle = INK; g.lineWidth = 10; g.stroke();
  E(g, 56, 170, 30, 52, -0.5, col, 10); R(g, 60, 250, 160, 60, 14, "#f4f0e4", 10);
  for (let i = 0; i < 5; i++) { g.strokeStyle = "rgba(255,255,255,0.5)"; g.lineWidth = 6; g.beginPath(); g.moveTo(90 + i * 24, 80); g.lineTo(100 + i * 24, 230); g.stroke(); }
}
// a wooden shipping crate front with a stencilled label; o.eyes = glowing cat eyes in the slats, o.k = rattle phase
export function drawCrate(g, label, o = {}) {
  g.clearRect(0, 0, 512, 512); R(g, 20, 20, 472, 472, 10, "#c8a06a", 12);
  for (let i = 1; i < 5; i++) line(g, [[24, 20 + i * 94], [488, 20 + i * 94]], "#8a6a3a", 6);
  line(g, [[40, 40], [472, 472]], "#9a7444", 26); line(g, [[40, 40], [472, 472]], INK, 0.1);
  R(g, 20, 20, 472, 472, 10, null, 12);
  txt(g, label, 256, 270, label.length > 7 ? 74 : 104, "AlfaSlab", o.col || "#2a2a36", "#f4ead0", 8, 440);
  if (o.eyes) for (let i = 0; i < o.eyes; i++) { const x = 110 + (i % 3) * 140 + hh(i, 2) * 30, y = 90 + Math.floor(i / 3) * 300; for (const s of [-1, 1]) { E(g, x + s * 20, y, 14, 10, 0, "#f2e03a", 4); E(g, x + s * 20, y, 4, 9, 0, INK, 0); } }
}
// a carved, painted wooden statue of a gentleman (384x768); v = variant, o.self = Dexter himself (purple coat, white wig, gold "LORD" sash)
const COATS = ["#3a5a8a", "#7a2a2a", "#2f5a46", "#6a4a2a", "#4a3a6a", "#8a6a2a"];
export function drawStatue(g, v = 0, o = {}) {
  g.clearRect(0, 0, 384, 768); g.lineJoin = "round"; const coat = o.self ? "#6a2a8a" : COATS[v % 6], skin = "#e8c49a";
  poly(g, [[110, 760], [120, 560], [264, 560], [274, 760]], "#e8dcc0", 9); line(g, [[192, 600], [192, 760]], INK, 6);
  poly(g, [[86, 600], [96, 300], [140, 250], [244, 250], [288, 300], [298, 600]], coat, 10);
  poly(g, [[160, 252], [192, 330], [224, 252]], "#f4f0e4", 7); for (let i = 0; i < 4; i++) E(g, 206, 360 + i * 50, 7, 7, 0, "#e8c45a", 3);
  const ar = v % 3; if (ar === 0) { poly(g, [[96, 300], [50, 460], [86, 470], [128, 330]], coat, 9); E(g, 66, 478, 20, 20, 0, skin, 7); poly(g, [[288, 300], [340, 200], [362, 220], [296, 340]], coat, 9); E(g, 352, 196, 22, 22, 0, skin, 7); }
  else if (ar === 1) { poly(g, [[96, 300], [60, 470], [98, 476], [130, 330]], coat, 9); poly(g, [[288, 300], [324, 470], [286, 476], [254, 330]], coat, 9); E(g, 80, 486, 20, 20, 0, skin, 7); E(g, 304, 486, 20, 20, 0, skin, 7); }
  else { poly(g, [[96, 300], [60, 470], [98, 476], [130, 330]], coat, 9); poly(g, [[288, 300], [250, 400], [200, 400], [200, 370], [240, 360], [256, 300]], coat, 9); E(g, 196, 386, 20, 20, 0, skin, 7); }
  if (o.self) { poly(g, [[110, 270], [280, 560], [250, 580], [96, 300]], "#f2c232", 7); txt(g, "LORD", 200, 430, 46, "Bangers", "#c8202e", INK, 6, 0); g.save(); g.translate(200, 430); g.restore(); }
  E(g, 192, 176, 74, 88, 0, skin, 10); E(g, 166, 172, 9, 11, 0, INK, 0); E(g, 218, 172, 9, 11, 0, INK, 0); E(g, 140, 196, 12, 8, 0, "#e8908a", 0); E(g, 244, 196, 12, 8, 0, "#e8908a", 0);
  g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.arc(192, 206, 28, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
  if (o.self) { E(g, 120, 150, 30, 60, 0, "#f4f4f0", 8); E(g, 264, 150, 30, 60, 0, "#f4f4f0", 8); }
  const hat = v % 2 || o.self; if (hat) { poly(g, [[80, 110], [192, 40], [304, 110], [260, 126], [192, 96], [124, 126]], "#26262e", 9); E(g, 192, 68, 50, 34, 0, "#26262e", 9); }
  else { E(g, 192, 100, 78, 40, 0, "#f0ece4", 9); E(g, 118, 150, 22, 40, 0, "#f0ece4", 8); E(g, 266, 150, 22, 40, 0, "#f0ece4", 8); }
  for (let i = 0; i < 6; i++) { g.strokeStyle = "rgba(90,50,20,0.18)"; g.lineWidth = 5; g.beginPath(); g.moveTo(100 + i * 36, 280); g.quadraticCurveTo(120 + i * 30, 440, 104 + i * 36, 600); g.stroke(); }
}
// the book page: no punctuation at all (n = lines shown), title on top
const WORDS = "ime mister dexter first in the east first in the west and the gratest filosofer in the western world the knowing ones complane of my book the fust edition had no stops i put in a nuf here and thay may peper and solt it as thay plese".split(" ");
export function drawBook(g, o = {}) {
  g.clearRect(0, 0, 768, 768); R(g, 30, 20, 708, 728, 14, "#f6eed6", 12); txt(g, "A PICKLE FOR THE", 384, 100, 50, "Rye", "#3a2a1a", INK, 0, 620); txt(g, "KNOWING ONES", 384, 160, 56, "Rye", "#7a2a1a", INK, 0, 620);
  const n = o.n ?? 12; g.font = "34px Rye"; g.fillStyle = "#3a2a1a"; g.textAlign = "left";
  for (let l = 0; l < Math.min(12, n); l++) { let s = ""; for (let k = 0; k < 7; k++) s += WORDS[(l * 7 + k) % WORDS.length] + " "; g.fillText(s, 70, 230 + l * 42, 630); }
  if (o.red) for (let i = 0; i < 6; i++) { const x = 120 + hh(i, 5) * 520, y = 240 + hh(i, 6) * 440; g.strokeStyle = "#d02a2a"; g.lineWidth = 7; E(g, x, y, 46, 26, 0.2, null, 7, "#d02a2a"); txt(g, "?", x + 50, y - 20, 60, "Bangers", "#d02a2a", INK, 0); }
}
// the extra page: rows of nothing but punctuation marks (n rows), o.rain = marks fall off the page
export function drawPunct(g, o = {}) {
  g.clearRect(0, 0, 768, 768); R(g, 30, 20, 708, 728, 14, "#f6eed6", 12); txt(g, "STOPS", 384, 110, 70, "Rye", "#7a2a1a", INK, 0, 600);
  const M = ".,;:!?", n = o.n ?? 13; g.font = "52px Rye"; g.fillStyle = "#2a1a10"; g.textAlign = "center";
  for (let l = 0; l < Math.min(13, n); l++) for (let k = 0; k < 14; k++) g.fillText(M[(l * 5 + k * 7) % 6], 80 + k * 46, 180 + l * 44);
}
// pepper / salt shaker (256x384)
export function drawShaker(g, kind = "salt") {
  g.clearRect(0, 0, 256, 384); const col = kind === "salt" ? "#f4f6fa" : "#3a3a40";
  poly(g, [[60, 370], [70, 140], [186, 140], [196, 370]], col, 10); E(g, 128, 140, 64, 24, 0, col, 10); E(g, 128, 110, 50, 50, Math.PI, "#c8c8d0", 10); R(g, 60, 90, 136, 30, 8, "#c8c8d0", 8);
  for (let i = 0; i < 5; i++) E(g, 98 + i * 15, 82 + Math.abs(i - 2) * 4, 4, 4, 0, INK, 0);
  txt(g, kind === "salt" ? "S" : "P", 128, 290, 110, "AlfaSlab", kind === "salt" ? "#3a3a48" : "#f4f0e4", INK, 0);
}
// the coffin (side view, 768x320), o.open = lid lifted (0..1), o.peek = Dexter's face peeking out
export function drawCoffin(g, o = {}) {
  g.clearRect(0, 0, 768, 320);
  poly(g, [[40, 230], [120, 290], [700, 290], [740, 230], [700, 150], [120, 150]], "#6a3a22", 12); line(g, [[60, 230], [720, 230]], "#4a2414", 7);
  for (const x of [220, 400, 580]) R(g, x - 30, 236, 60, 18, 8, "#d8b040", 6);
  const u = o.open ?? 0; g.save(); g.translate(120, 150); g.rotate(-u * 0.5); poly(g, [[0, 0], [-80, 0], [-50, -40], [610, -40], [620, 0]], "#7a4a2a", 12); g.restore();
  if (u > 0.2 && o.peek) { E(g, 230, 140 - u * 20, 46, 40, 0, "#f2d2b6", 9); E(g, 214, 132 - u * 20, 7, 9, 0, INK, 0); E(g, 246, 132 - u * 20, 7, 9, 0, INK, 0); E(g, 200, 110 - u * 20, 40, 18, 0, "#f4f4f0", 7); }
  for (let i = 0; i < 4; i++) { const x = 360 + i * 60; E(g, x, 112, 22, 22, 0, ["#e84a6a", "#f4f4f0", "#f2c232", "#e84a6a"][i], 6); }
}
export function drawRat(g, mood = "shock") {
  g.clearRect(0, 0, 512, 512); g.lineJoin = "round"; g.lineCap = "round";
  const F = "#9a96a8", PK = "#f2a8b8";
  g.strokeStyle = INK; g.lineWidth = 18; g.beginPath(); g.moveTo(330, 470); g.bezierCurveTo(470, 470, 480, 360, 430, 330); g.stroke(); g.strokeStyle = PK; g.lineWidth = 9; g.stroke();
  E(g, 256, 390, 110, 110, 0, F, 10); E(g, 256, 410, 66, 70, 0, "#c8c4d4", 0);
  for (const s of [-1, 1]) E(g, 256 + s * 60, 492, 40, 16, 0, PK, 8);
  for (const s of [-1, 1]) { E(g, 256 + s * 112, 130, 70, 70, 0, F, 10); E(g, 256 + s * 112, 134, 44, 44, 0, PK, 0); }
  E(g, 256, 210, 118, 104, 0, F, 10); E(g, 256, 268, 26, 20, 0, "#3a2a34", 6);
  g.strokeStyle = INK; g.lineWidth = 4; for (const s of [-1, 1]) for (const dy of [-10, 6]) { g.beginPath(); g.moveTo(256 + s * 40, 266 + dy); g.lineTo(256 + s * 120, 254 + dy * 2); g.stroke(); }
  for (const s of [-1, 1]) { E(g, 256 + s * 46, 200, 32, 38, 0, "#ffffff", 7); E(g, 256 + s * 46, 206, 12, 14, 0, INK, 0); } E(g, 256, 312, 22, 26, 0, "#5a1e28", 7);
  for (const s of [-1, 1]) E(g, 256 + s * 92, 360, 24, 30, s * 0.4, F, 8);
}
// falling snow overlay (512x640), k = frame step
export function drawSnow(g, k = 0) {
  g.clearRect(0, 0, 512, 640); for (let i = 0; i < 60; i++) { const x = (hh(i, 1) * 512 + Math.sin(k * 0.3 + i) * 10) % 512, y = (hh(i, 2) * 640 + k * 14 * (0.6 + hh(i, 3))) % 660 - 10, r = 4 + hh(i, 4) * 7; E(g, x, y, r, r, 0, "#ffffff", 2, "#b8c8e0"); }
}
// hanging wooden sign (768x384): two lines
export function drawBoard(g, a, b = "", col = "#3a2a1a") {
  g.clearRect(0, 0, 768, 384); R(g, 20, 40, 728, 320, 22, "#d8b47a", 12); for (let i = 1; i < 4; i++) line(g, [[30, 40 + i * 80], [738, 40 + i * 80]], "#b8905a", 5); R(g, 20, 40, 728, 320, 22, null, 12);
  txt(g, a, 384, b ? 170 : 220, b ? 108 : 130, "Rye", col, "#f4ead0", 6, 660); if (b) txt(g, b, 384, 300, 80, "Rye", "#7a2a1a", "#f4ead0", 5, 640);
}
// a cane (vertical, 128x512)
export function drawCane(g) { g.clearRect(0, 0, 128, 512); g.lineCap = "round"; line(g, [[64, 60], [64, 500]], INK, 22); line(g, [[64, 60], [64, 500]], "#3a2a1a", 12); E(g, 64, 52, 26, 26, 0, "#f2c232", 8); }
// a sack of coal / a lump (256x256)
export function drawLump(g) { g.clearRect(0, 0, 256, 256); poly(g, [[40, 160], [80, 60], [170, 40], [220, 120], [190, 210], [90, 220]], "#26262c", 8); poly(g, [[90, 90], [150, 70], [130, 120]], "#5a5a66", 0); }
