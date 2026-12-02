// Canvas drawings for "This Sheep Hid 6 Years to Dodge a Haircut" (Shrek the merino, New Zealand, 2004-06).
import { INK } from "../lib/toon.js";
import { txt, E, R, poly, line, hh, heart, drawFlash, drawCoin, drawSign } from "./draw_bosco.js";
export { txt, E, R, poly, line, hh, heart, drawFlash, drawCoin, drawSign };
const two = Math.PI * 2;
const clamp01 = (x) => Math.max(0, Math.min(1, x));

// wool cloud: scalloped blob around an ellipse
const cloud = (g, cx, cy, rx, ry, n, fill, shade, lw = 10, seed = 0) => {
  const pts = []; for (let i = 0; i < n; i++) { const a = (i / n) * two; pts.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, (0.17 + hh(i, seed) * 0.06) * Math.min(rx, ry) * 1.15]); }
  g.beginPath(); for (const [x, y, r] of pts) { g.moveTo(x + r, y); g.arc(x, y, r, 0, two); } g.ellipse(cx, cy, rx, ry, 0, 0, two);
  g.strokeStyle = INK; g.lineWidth = lw * 2; g.stroke();
  g.fillStyle = fill; g.fill();
  g.beginPath(); for (const [x, y, r] of pts) { g.moveTo(x + r, y); g.arc(x, y, r, 0, two); } g.ellipse(cx, cy, rx, ry, 0, 0, two); g.fill();
  // curls + under shading
  g.save(); g.beginPath(); g.ellipse(cx, cy, rx * 1.05, ry * 1.05, 0, 0, two); g.clip();
  const gr = g.createLinearGradient(0, cy - ry, 0, cy + ry * 1.2); gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(0.55, "rgba(255,255,255,0)"); gr.addColorStop(1, shade); g.fillStyle = gr; g.fillRect(cx - rx * 1.3, cy - ry * 1.3, rx * 2.6, ry * 2.6); g.restore();
  g.strokeStyle = shade; g.lineWidth = Math.max(3, lw * 0.6); g.lineCap = "round";
  for (let i = 0; i < Math.round(n * 0.9); i++) { const a = hh(i, seed + 3) * two, d = Math.sqrt(hh(i, seed + 4)) * 0.78, x = cx + Math.cos(a) * rx * d, y = cy + Math.sin(a) * ry * d, r = (0.06 + hh(i, seed + 5) * 0.05) * Math.min(rx, ry);
    g.beginPath(); g.arc(x, y, r, 0.4, 3.6); g.stroke(); }
};

// ---------------- the sheep: side view facing right, 768 x 640, hooves on y 620 ----------------
// o: wool 0 (freshly shorn, skinny) .. 1 (six years of wool: a cloud with legs), face (neutral, happy, shock, sly, sad, confused, proud, chatter, sleep),
//    k (walk phase 0..1, -1 still), flip (face left), peek (only eyes glowing in the dark), jacket (shorn coat), dirt (wool tint)
export function drawSheep(g, o = {}) {
  g.clearRect(0, 0, 768, 640); g.save(); if (o.flip) { g.translate(768, 0); g.scale(-1, 1); }
  g.lineJoin = "round"; g.lineCap = "round";
  const w = clamp01(o.wool ?? 1), face = o.face || "neutral", k = o.k ?? -1;
  if (o.peek) { // two eyes in the dark
    for (const ex of [470, 530]) { E(g, ex, 330, 26, 30, 0, "#fffbe0", 0); E(g, ex + 6, 334, 10, 14, 0, INK, 0); }
    g.restore(); return; }
  const legH = 150 - w * 75, bodyCx = 340, bodyCy = 620 - legH - (60 + w * 165), brx = 160 + w * 115, bry = 82 + w * 160;
  // legs (4), swing with walk phase
  const legX = [bodyCx - brx * 0.55, bodyCx - brx * 0.35, bodyCx + brx * 0.35, bodyCx + brx * 0.55];
  legX.forEach((x, i) => { const sw = k < 0 ? 0 : Math.sin((k + (i % 2) * 0.5) * two) * 0.35; const top = [x, 620 - legH - 30], foot = [x + Math.sin(sw) * legH, 620 - (k < 0 ? 0 : Math.max(0, Math.cos((k + (i % 2) * 0.5) * two)) * 14)];
    line(g, [top, foot], INK, 30); line(g, [top, foot], i % 2 ? "#3a3438" : "#4a4246", 18); E(g, foot[0] + 4, foot[1] - 6, 16, 9, 0, "#1a1618", 0); });
  // tail
  E(g, bodyCx - brx - 6, bodyCy - bry * 0.2, 22 + w * 14, 26 + w * 10, 0.4, w > 0.3 ? "#efe7d6" : "#f0d8cc", 8);
  // body
  if (w > 0.12) cloud(g, bodyCx, bodyCy, brx, bry, Math.round(14 + w * 16), o.dirt ? "#e6dbc2" : "#f3eee2", o.dirt ? "#bba98a" : "#cfc4ae", 9, 7);
  else { E(g, bodyCx, bodyCy, brx, bry, 0, "#f2ddd2", 10); g.strokeStyle = "#e0c4b6"; g.lineWidth = 4; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(bodyCx - brx * 0.6 + i * brx * 0.15, bodyCy + 10, bry * 0.7, -0.5, 0.5); g.stroke(); }
    if (o.jacket) { g.save(); g.beginPath(); g.ellipse(bodyCx, bodyCy, brx, bry, 0, 0, two); g.clip(); g.fillStyle = "#c8303a"; g.fillRect(bodyCx - brx * 0.7, bodyCy - bry - 10, brx * 1.25, bry * 1.6); g.fillStyle = "#ffd23a"; g.fillRect(bodyCx - brx * 0.7, bodyCy + bry * 0.35, brx * 1.25, 14); g.restore(); E(g, bodyCx, bodyCy, brx, bry, 0, null, 10); } }
  // head: merino face, sits at the front of the body; buried in wool when w is high
  const hx = bodyCx + brx * (w > 0.5 ? 0.86 - (w - 0.5) * 0.3 : 0.92) + 60, hy = bodyCy - bry * (w > 0.5 ? 0.0 : 0.45) - 10, hs = 1;
  g.save(); g.translate(hx, hy); g.scale(hs, hs);
  // ears
  E(g, -38, -40, 40, 14, -0.5, "#efe0d4", 8); E(g, -20, -48, 36, 13, -1.1, "#e8d4c6", 7);
  // face
  poly(g, [[-55, -50], [10, -62], [80, -20], [96, 30], [70, 64], [10, 64], [-40, 30]], "#f4e8dc", 10);
  E(g, 82, 36, 24, 20, 0.3, "#e8b4a8", 7); E(g, 90, 30, 6, 5, 0, INK, 0);
  // eyes
  const eye = (x, y) => {
    if (face === "happy" || face === "proud" || face === "sleep") { g.beginPath(); g.arc(x, y + 6, 15, Math.PI * 1.1, Math.PI * 1.9); g.strokeStyle = INK; g.lineWidth = 8; g.stroke(); return; }
    const big = face === "shock" ? 1.4 : 1; E(g, x, y, 17 * big, 20 * big, 0, "#ffffff", 7); const px = face === "confused" ? -4 : 5, ps = face === "shock" ? 6 : 9; E(g, x + px, y + 2, ps, ps + 2, 0, INK, 0);
    if (face === "sly" || face === "sad" || face === "chatter") { g.fillStyle = "#f4e8dc"; g.beginPath(); g.rect(x - 22, y - 26, 44, face === "sly" ? 24 : 16); g.fill(); line(g, [[x - 18, y - (face === "sly" ? 2 : 10)], [x + 18, y - (face === "sly" ? 2 : 10)]], INK, 6); } };
  eye(20, -16);
  // brows
  const br = { shock: [-48, -42], confused: [-40, -48], sad: [-38, -30], sly: [-34, -40], chatter: [-36, -30] }[face];
  if (br) line(g, [[2, br[0] + 4], [36, br[1]]], INK, 7);
  // mouth
  if (face === "shock") E(g, 64, 56, 10, 13, 0, "#7a2a30", 6);
  else if (face === "happy" || face === "proud") { g.beginPath(); g.arc(62, 44, 16, 0.3, 2.4); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); }
  else if (face === "chatter") line(g, [[44, 54], [52, 48], [60, 56], [68, 48], [76, 54]], INK, 5);
  else if (face === "sad") { g.beginPath(); g.arc(62, 66, 14, 3.6, 5.8); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); }
  else line(g, [[50, 54], [74, 52]], INK, 5);
  g.restore();
  // a wool fringe over the head when woolly
  if (w > 0.5) { const fr = (w - 0.5) * 2; cloud(g, hx - 30 + fr * 6, hy - 64 - fr * 2, 72 + fr * 40, 34 + fr * 12, 9, o.dirt ? "#e6dbc2" : "#f3eee2", o.dirt ? "#bba98a" : "#cfc4ae", 8, 3); }
  g.restore();
}

// shearing handpiece, 512 x 256 (comb points right). k = chatter frame
export function drawClippers(g, k = 0) {
  g.clearRect(0, 0, 512, 256); g.lineJoin = "round"; const j = (k % 2) * 6;
  R(g, 40, 90, 300, 80, 36, "#c8ccd4", 10); R(g, 60, 104, 120, 22, 10, "#e8ecf2", 0); line(g, [[20, 130], [44, 130]], INK, 18);
  poly(g, [[330, 86], [420, 80], [420, 182], [330, 176]], "#9aa0aa", 10);
  for (let i = 0; i < 9; i++) poly(g, [[420, 82 + i * 11], [480 + j, 86 + i * 11], [420, 92 + i * 11]], "#e8ecf2", 4);
}
// "LIVE" badge, 512 x 256
export function drawLive(g, on = 1) { g.clearRect(0, 0, 512, 256); R(g, 20, 40, 472, 176, 30, "#d8202a", 12); E(g, 100, 128, 34, 34, 0, on ? "#ffffff" : "#ff9a9a", 8); txt(g, "LIVE", 300, 134, 130, "Bangers", "#ffffff", INK, 10, 300); }
// TV screen showing the sheep, 1024 x 576. w = wool on screen, k = frame
export function drawScreen(g, w = 1, k = 0) {
  g.clearRect(0, 0, 1024, 576); const gr = g.createLinearGradient(0, 0, 0, 576); gr.addColorStop(0, "#6aa8e0"); gr.addColorStop(1, "#c8e0f4"); g.fillStyle = gr; g.fillRect(0, 0, 1024, 576);
  g.fillStyle = "#b08a5a"; g.fillRect(0, 430, 1024, 146);
  const c = document.createElement("canvas"); c.width = 768; c.height = 640; drawSheep(c.getContext("2d"), { wool: w, face: w > 0.5 ? "shock" : "happy", k: -1 }); g.drawImage(c, 260, 30, 520, 433);
  for (let i = 0; i < 6; i++) { const ph = (k * 0.07 + i / 6) % 1; E(g, 640 + i * 30, 300 - ph * 260, 22, 16, 0, "#f3eee2", 5); }
  R(g, 30, 30, 200, 80, 14, "#d8202a", 6); txt(g, "LIVE", 130, 74, 62, "Bangers", "#ffffff", INK, 0);
  R(g, 0, 480, 1024, 96, 0, "#1c3a8a", 0); txt(g, "SHREK GETS A HAIRCUT", 512, 530, 64, "Bangers", "#ffffff", INK, 6, 960);
  g.fillStyle = "rgba(255,255,255,0.08)"; for (let y = (k * 3) % 8; y < 576; y += 8) g.fillRect(0, y, 1024, 2);
  g.strokeStyle = INK; g.lineWidth = 16; g.strokeRect(8, 8, 1008, 560);
}
// a book about Shrek, 384 x 512
export function drawBook(g, col = "#2a7ac0", title = "SHREK") {
  g.clearRect(0, 0, 384, 512); R(g, 20, 14, 344, 484, 14, col, 10); R(g, 20, 14, 36, 484, 8, "rgba(0,0,0,0.25)", 0);
  txt(g, title, 210, 80, 76, "Bangers", "#ffffff", INK, 8, 280);
  const c = document.createElement("canvas"); c.width = 768; c.height = 640; drawSheep(c.getContext("2d"), { wool: 1, face: "happy", k: -1 }); g.drawImage(c, 70, 150, 300, 250);
  txt(g, "THE STORY OF A SHEEP", 210, 450, 30, "Bangers", "#fff4c0", INK, 4, 300);
}
// auctioneer's gavel, 512 x 384 (head up-left)
export function drawGavel(g) { g.clearRect(0, 0, 512, 384); line(g, [[200, 150], [470, 330]], INK, 34); line(g, [[200, 150], [470, 330]], "#a8743a", 20); g.save(); g.translate(170, 130); g.rotate(-0.6); R(g, -110, -50, 220, 100, 26, "#7a4a22", 10); R(g, -116, -56, 30, 112, 10, "#c89a4a", 8); R(g, 86, -56, 30, 112, 10, "#c89a4a", 8); g.restore(); }
// a fluffy wool tuft, 256 x 256
export function drawTuft(g, s = 0) { g.clearRect(0, 0, 256, 256); cloud(g, 128, 128, 70 + hh(s, 1) * 20, 50 + hh(s, 2) * 16, 8, "#f3eee2", "#cfc4ae", 7, s); }
// bidding paddle, 256 x 384
export function drawPaddle(g, n = 7) { g.clearRect(0, 0, 256, 384); R(g, 108, 200, 40, 170, 12, "#8a5a32", 8); E(g, 128, 120, 100, 100, 0, "#ffffff", 10); txt(g, String(n), 128, 128, 110, "AlfaSlab", "#c8202e", INK, 0); }
// a wool suit on a hanger, 384 x 512
export function drawSuit(g, col = "#5a5e6a") {
  g.clearRect(0, 0, 384, 512); line(g, [[192, 10], [192, 40]], INK, 8); g.beginPath(); g.arc(192, 10, 12, 0, Math.PI); g.stroke();
  line(g, [[80, 70], [192, 40], [304, 70]], INK, 10);
  poly(g, [[86, 74], [298, 74], [320, 300], [64, 300]], col, 10); poly(g, [[150, 74], [192, 180], [234, 74]], "#ffffff", 8); poly(g, [[178, 90], [192, 170], [206, 90]], "#c8202e", 6);
  poly(g, [[90, 300], [294, 300], [280, 500], [210, 500], [192, 360], [174, 500], [104, 500]], col, 10);
  for (const y of [200, 240]) E(g, 192, y, 8, 8, 0, INK, 0);
}
// a seagull, 256 x 192 (k = flap 0..1)
export function drawGull(g, k = 0) {
  g.clearRect(0, 0, 256, 192); const f = Math.sin(k * two) * 50;
  line(g, [[128, 110], [60, 110 - f], [14, 120 - f * 0.6]], INK, 14); line(g, [[128, 110], [196, 110 - f], [242, 120 - f * 0.6]], INK, 14);
  line(g, [[128, 110], [60, 110 - f], [14, 120 - f * 0.6]], "#f4f6fa", 8); line(g, [[128, 110], [196, 110 - f], [242, 120 - f * 0.6]], "#f4f6fa", 8);
  E(g, 128, 112, 30, 18, 0, "#f4f6fa", 7); poly(g, [[150, 106], [176, 112], [150, 118]], "#f2a83a", 4);
}
// stinger: radial drama rays, 1024 x 1820
export function drawRays(g, k = 0, a = "#3a0a2a", b = "#7a1a4a") {
  g.fillStyle = a; g.fillRect(0, 0, 1024, 1820); g.fillStyle = b; const cx = 512, cy = 900;
  for (let i = 0; i < 18; i++) { const a0 = (i / 18) * two + k * 0.6; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a0) * 2200, cy + Math.sin(a0) * 2200); g.lineTo(cx + Math.cos(a0 + 0.17) * 2200, cy + Math.sin(a0 + 0.17) * 2200); g.closePath(); g.fill(); }
  const gr = g.createRadialGradient(cx, cy, 50, cx, cy, 900); gr.addColorStop(0, "rgba(255,200,120,0.5)"); gr.addColorStop(1, "rgba(0,0,0,0.5)"); g.fillStyle = gr; g.fillRect(0, 0, 1024, 1820);
}
// "?" bubble marks are text; a shiver burst of lines, 256 x 256
export function drawShiver(g, k = 0) { g.clearRect(0, 0, 256, 256); for (let i = 0; i < 3; i++) { const x = 60 + i * 60 + ((k + i) % 2) * 8; line(g, [[x, 40], [x + 14, 90], [x - 6, 140], [x + 10, 200]], "#bfe6ff", 10); } }
// a newspaper insert, 768 x 1024
export function drawPaper(g, head = "HERMIT SHEEP FOUND!") {
  g.clearRect(0, 0, 768, 1024); R(g, 14, 14, 740, 996, 8, "#f4f0e2", 10); txt(g, "THE DAILY NEWS", 384, 80, 64, "AlfaSlab", "#2a2a30", INK, 0, 700); line(g, [[40, 130], [728, 130]], INK, 6);
  txt(g, head, 384, 220, 92, "Bangers", "#c8202e", INK, 4, 690);
  const c = document.createElement("canvas"); c.width = 768; c.height = 640; drawSheep(c.getContext("2d"), { wool: 1, face: "sly", k: -1, dirt: true }); g.drawImage(c, 120, 300, 528, 440);
  for (let r = 0; r < 6; r++) R(g, 50, 780 + r * 36, 668 - (r % 3) * 80, 14, 6, "#9a968a", 0);
}
