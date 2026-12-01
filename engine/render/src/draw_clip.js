// Canvas drawings for "He Traded a Paperclip for a House" (one red paperclip, 2005-06): the trade items, signs and inserts.
import { INK } from "../lib/toon.js";
import { txt, E, R, poly, line, hh, heart, drawFlash, drawCoin } from "./draw_bosco.js";
export { txt, E, R, poly, line, hh, heart, drawFlash, drawCoin };
const two = Math.PI * 2;
const clamp01 = (x) => Math.max(0, Math.min(1, x));
const star = (g, x, y, r, col = "#fffbe8") => { g.fillStyle = col; g.beginPath(); for (let i = 0; i < 8; i++) { const a = (i / 8) * two, k = i % 2 ? r * 0.3 : r; g.lineTo(x + Math.cos(a) * k, y + Math.sin(a) * k); } g.closePath(); g.fill(); };

// the red paperclip, 512 x 256 (lies along x)
export function drawClip(g, o = {}) {
  g.clearRect(0, 0, 512, 256); g.lineCap = "round"; g.lineJoin = "round";
  const path = () => { g.beginPath(); g.moveTo(150, 168); g.lineTo(400, 168); g.arc(400, 128, 40, Math.PI / 2, -Math.PI / 2, true); g.lineTo(90, 88); g.arc(90, 138, 50, -Math.PI / 2, Math.PI / 2, true); g.lineTo(360, 188); g.arc(360, 158, 30, Math.PI / 2, -Math.PI / 2, true); g.lineTo(150, 128); };
  path(); g.strokeStyle = INK; g.lineWidth = 34; g.stroke(); path(); g.strokeStyle = o.col || "#e0262e"; g.lineWidth = 20; g.stroke();
  g.beginPath(); g.moveTo(110, 92); g.lineTo(380, 92); g.strokeStyle = "rgba(255,255,255,0.65)"; g.lineWidth = 5; g.stroke();
  if (o.shine) star(g, 400, 96, 34);
}
// a pen shaped like a fish, 512 x 256 (nib at the mouth, pointing left). o.flop wiggles the tail
export function drawFishPen(g, o = {}) {
  g.clearRect(0, 0, 512, 256); g.lineJoin = "round"; const f = o.flop || 0;
  poly(g, [[392, 128], [490, 60 + f * 30], [470, 128], [490, 196 + f * 30]], "#ff8a3a", 10);
  g.beginPath(); g.moveTo(90, 128); g.quadraticCurveTo(220, 30, 400, 128); g.quadraticCurveTo(220, 226, 90, 128); g.fillStyle = "#4ab0e8"; g.fill(); g.strokeStyle = INK; g.lineWidth = 12; g.stroke();
  for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(200 + i * 45, 128, 26, -1, 1); g.strokeStyle = "#2a7ac0"; g.lineWidth = 6; g.stroke(); }
  E(g, 140, 112, 16, 16, 0, "#ffffff", 6); E(g, 144, 112, 7, 7, 0, INK, 0);
  poly(g, [[94, 128], [30, 116], [12, 128], [30, 140]], "#c8ccd4", 8); line(g, [[12, 128], [40, 128]], INK, 4);
  poly(g, [[230, 74], [260, 40], [290, 80]], "#ff8a3a", 8);
}
// a hand-sculpted doorknob, 384 x 384 (swirly clay ball on a plate)
export function drawKnob(g) {
  g.clearRect(0, 0, 384, 384); R(g, 150, 230, 84, 130, 14, "#b8862a", 10); E(g, 192, 362, 90, 16, 0, "#8a6a20", 8);
  E(g, 192, 160, 130, 130, 0, "#e8b848", 12);
  for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(192 + Math.cos(i * 1.3) * 30, 160 + Math.sin(i * 1.3) * 30, 30 + i * 14, i, i + 3.4); g.strokeStyle = "#b07a1a"; g.lineWidth = 7; g.stroke(); }
  E(g, 150, 110, 30, 18, -0.6, "rgba(255,255,255,0.7)", 0);
}
// a green camping stove with two burners, 512 x 384. k = flame frame
export function drawStove(g, k = 0) {
  g.clearRect(0, 0, 512, 384); g.lineJoin = "round";
  for (const x of [170, 342]) for (let i = 0; i < 5; i++) { const h = 50 + 26 * Math.sin(k * 1.7 + i * 2.1 + x), xx = x - 40 + i * 20; g.beginPath(); g.moveTo(xx - 12, 170); g.quadraticCurveTo(xx - 8, 170 - h * 0.6, xx, 170 - h); g.quadraticCurveTo(xx + 8, 170 - h * 0.6, xx + 12, 170); g.closePath(); g.fillStyle = i % 2 ? "#4ab0ff" : "#ffb030"; g.fill(); }
  R(g, 40, 170, 432, 170, 16, "#3a8a4a", 12); R(g, 40, 150, 432, 34, 10, "#2a2a30", 10);
  for (const x of [170, 342]) E(g, x, 167, 60, 12, 0, "#4a4a52", 6);
  R(g, 70, 210, 120, 60, 8, "#e8e4d8", 8); E(g, 400, 270, 34, 34, 0, "#c8202e", 8); R(g, 60, 330, 60, 30, 6, INK, 0); R(g, 392, 330, 60, 30, 6, INK, 0);
}
// a red portable generator, 512 x 384. k shakes it
export function drawGen(g, k = 0) {
  g.clearRect(0, 0, 512, 384); g.save(); g.translate(Math.sin(k * 2.3) * 4, Math.cos(k * 3.1) * 3); g.lineJoin = "round";
  R(g, 50, 60, 412, 270, 40, "#d8282e", 12); R(g, 90, 100, 200, 150, 18, "#2a2a30", 8);
  for (let i = 0; i < 6; i++) line(g, [[110, 120 + i * 22], [270, 120 + i * 22]], "#55555e", 6);
  R(g, 320, 100, 110, 70, 12, "#e8e4d8", 8); E(g, 345, 215, 18, 18, 0, "#ffd23a", 6); E(g, 405, 215, 18, 18, 0, "#ffd23a", 6);
  R(g, 30, 40, 452, 40, 16, "#3a3a42", 10); R(g, 70, 330, 70, 34, 8, INK, 0); R(g, 372, 330, 70, 34, 8, INK, 0);
  g.restore();
}
// the "party": an empty keg, 384 x 512
export function drawKeg(g) {
  g.clearRect(0, 0, 384, 512); R(g, 60, 60, 264, 400, 40, "#c8ccd4", 12);
  for (const y of [120, 400]) R(g, 50, y - 18, 284, 36, 16, "#a8acb4", 10);
  R(g, 70, 80, 60, 360, 20, "rgba(255,255,255,0.45)", 0); R(g, 160, 30, 64, 40, 10, "#55555e", 8); txt(g, "EMPTY", 192, 270, 70, "Bangers", "#5a5e66", INK, 0, 230);
}
// the beer IOU note, 512 x 384
export function drawIOU(g) {
  g.clearRect(0, 0, 512, 384); g.save(); g.translate(256, 192); g.rotate(-0.05); R(g, -230, -160, 460, 320, 10, "#fbf6e2", 10);
  for (let i = 0; i < 6; i++) line(g, [[-200, -70 + i * 40], [200, -70 + i * 40]], "#bcd0e8", 3);
  txt(g, "I.O.U.", 0, -100, 92, "Bangers", "#c8202e", INK, 0, 400); txt(g, "1 KEG OF BEER", 0, 10, 62, "Bangers", "#2a2a36", INK, 0, 420);
  line(g, [[-120, 110], [-60, 90], [0, 116], [60, 88], [130, 108]], "#2a4a8a", 5); g.restore();
}
// a neon "BEER" sign, 768 x 384. on: 0..1
export function drawNeon(g, on = 1) {
  g.clearRect(0, 0, 768, 384); R(g, 30, 30, 708, 324, 30, "#1d1b24", 10);
  g.save(); g.shadowColor = `rgba(255,60,140,${on})`; g.shadowBlur = 40 * on; g.font = "190px Bangers"; g.textAlign = "center"; g.textBaseline = "middle";
  g.lineWidth = 14; g.strokeStyle = on > 0.5 ? "#ffd0ea" : "#6a3a50"; g.strokeText("BEER", 384, 200); g.lineWidth = 6; g.strokeStyle = on > 0.5 ? "#ff4aa0" : "#4a2a3a"; g.strokeText("BEER", 384, 200); g.restore();
  g.save(); g.shadowColor = `rgba(80,200,255,${on})`; g.shadowBlur = 30 * on; g.strokeStyle = on > 0.5 ? "#5ad0ff" : "#2a4a5a"; g.lineWidth = 8; g.beginPath(); g.roundRect(60, 60, 648, 264, 24); g.stroke(); g.restore();
}
// a yellow snowmobile, 768 x 384 (side view, nose to the right)
export function drawSled(g, o = {}) {
  g.clearRect(0, 0, 768, 384); g.lineJoin = "round";
  poly(g, [[110, 300], [640, 300], [720, 270], [700, 290], [600, 340], [120, 340]], "#3a3a42", 10);
  poly(g, [[100, 290], [180, 170], [420, 150], [560, 180], [690, 250], [700, 290], [100, 300]], "#ffd23a", 12);
  poly(g, [[420, 150], [470, 70], [520, 80], [500, 160]], "rgba(160,220,255,0.8)", 8);
  R(g, 170, 140, 210, 46, 20, "#2a2a30", 8); line(g, [[200, 230], [560, 210]], "#2a2a30", 10); txt(g, "ZOOM", 360, 255, 54, "Bangers", "#c8202e", INK, 0, 260);
  for (let i = 0; i < 6; i++) E(g, 170 + i * 80, 320, 22, 22, 0, "#55555e", 6);
  if (o.dust) for (let i = 0; i < 8; i++) E(g, 60 - hh(i, 1) * 60, 280 + hh(i, 2) * 70, 16 + hh(i, 3) * 20, 12 + hh(i, 4) * 14, 0, "#7aa84a", 0);
}
// a road sign "WELCOME TO YAHK", 768 x 512 on two posts
export function drawYahk(g) {
  g.clearRect(0, 0, 768, 512); for (const x of [190, 578]) R(g, x - 16, 280, 32, 232, 6, "#6a4a2a", 8);
  R(g, 40, 40, 688, 270, 28, "#2a7a4a", 12); g.strokeStyle = "#ffffff"; g.lineWidth = 8; g.beginPath(); g.roundRect(64, 64, 640, 222, 18); g.stroke();
  txt(g, "WELCOME TO", 384, 120, 64, "Bangers", "#ffffff", INK, 0, 600); txt(g, "YAHK", 384, 220, 130, "Bangers", "#ffe85a", INK, 10, 600);
}
// a gold record + a contract, 512 x 512
export function drawRecord(g, k = 0) {
  g.clearRect(0, 0, 512, 512); R(g, 240, 230, 240, 260, 10, "#fbf6e2", 10); for (let i = 0; i < 5; i++) line(g, [[270, 300 + i * 30], [450, 300 + i * 30]], "#9aa0b0", 5); txt(g, "DEAL", 360, 262, 44, "Bangers", "#c8202e", INK, 0, 200);
  line(g, [[280, 460], [330, 440], [380, 466], [430, 446]], "#2a4a8a", 5);
  g.save(); g.translate(210, 210); g.rotate(k); E(g, 0, 0, 180, 180, 0, "#e8c040", 12); for (let r = 60; r < 175; r += 22) { g.beginPath(); g.arc(0, 0, r, 0, two); g.strokeStyle = "rgba(150,110,20,0.6)"; g.lineWidth = 4; g.stroke(); }
  E(g, 0, 0, 52, 52, 0, "#c8202e", 8); E(g, 0, 0, 8, 8, 0, INK, 0); g.beginPath(); g.moveTo(-120, -90); g.lineTo(-60, -140); g.strokeStyle = "rgba(255,255,255,0.8)"; g.lineWidth = 10; g.stroke(); g.restore();
}
// a giant key with a tag "1 YEAR FREE RENT", 512 x 512
export function drawKey(g) {
  g.clearRect(0, 0, 512, 512); g.save(); g.translate(256, 230); g.rotate(-0.5);
  E(g, -130, 0, 90, 90, 0, "#f2c232", 12); E(g, -130, 0, 36, 36, 0, "#fff8e0", 8); R(g, -50, -22, 260, 44, 10, "#f2c232", 10); R(g, 150, 20, 26, 50, 4, "#f2c232", 8); R(g, 190, 20, 24, 36, 4, "#f2c232", 8); g.restore();
  line(g, [[150, 230], [190, 330]], INK, 5); R(g, 120, 320, 300, 160, 16, "#fbf6e2", 10); txt(g, "1 YEAR", 270, 370, 64, "Bangers", "#c8202e", INK, 0, 270); txt(g, "FREE RENT", 270, 440, 56, "Bangers", "#2a2a36", INK, 0, 270);
}
// a VIP pass "AN AFTERNOON WITH ALICE COOPER", 512 x 768 on a lanyard
export function drawPass(g) {
  g.clearRect(0, 0, 512, 768); line(g, [[150, 0], [220, 200]], "#c8202e", 22); line(g, [[362, 0], [292, 200]], "#c8202e", 22);
  R(g, 60, 190, 392, 540, 30, "#1d1b24", 12); R(g, 90, 230, 332, 100, 16, "#ffd23a", 0); txt(g, "VIP", 256, 284, 96, "Bangers", "#1d1b24", INK, 0, 300);
  txt(g, "AN AFTERNOON", 256, 400, 54, "Bangers", "#ffffff", INK, 0, 340); txt(g, "WITH", 256, 460, 48, "Bangers", "#ff4aa0", INK, 0, 340);
  txt(g, "ALICE", 256, 535, 92, "Bangers", "#ffffff", INK, 0, 360); txt(g, "COOPER", 256, 630, 92, "Bangers", "#ffffff", INK, 0, 360);
}
// a snow globe with a tiny rock band inside, 512 x 640. k = snow frame
export function drawGlobe(g, k = 0) {
  g.clearRect(0, 0, 512, 640); g.lineJoin = "round";
  poly(g, [[110, 480], [402, 480], [440, 610], [72, 610]], "#5a2a8a", 12); txt(g, "ROCK", 256, 552, 70, "Bangers", "#ffd23a", INK, 0, 300);
  g.save(); g.beginPath(); g.arc(256, 280, 210, 0, two); g.fillStyle = "#bfe3f2"; g.fill(); g.clip();
  R(g, 60, 400, 392, 120, 0, "#f4f4f8", 0);
  for (let i = 0; i < 3; i++) { const x = 170 + i * 86, y = 330 + Math.sin(k * 0.6 + i * 2) * 6; E(g, x, y - 66, 26, 26, 0, "#f2d2b6", 6); poly(g, [[x - 26, y - 40], [x + 26, y - 40], [x + 22, y + 40], [x - 22, y + 40]], ["#1d1b24", "#c8202e", "#2a4a8a"][i], 6);
    E(g, x, y - 90, 30, 14, 0, "#1d1b24", 0); line(g, [[x + 16, y - 10], [x + 52, y - 40]], "#c89a4a", 10); }
  for (let i = 0; i < 40; i++) { const x = 60 + hh(i, 1) * 392, y = ((hh(i, 2) * 420 + k * 12 * (0.5 + hh(i, 3))) % 420) + 70; E(g, x, y, 5, 5, 0, "#ffffff", 0); }
  g.restore(); E(g, 256, 280, 210, 210, 0, null, 12); E(g, 180, 170, 60, 30, -0.7, "rgba(255,255,255,0.55)", 0);
}
// a film clapperboard, 512 x 512. open: 0..1 (top bar angle)
export function drawClapper(g, open = 0) {
  g.clearRect(0, 0, 512, 512); R(g, 60, 190, 392, 280, 16, "#2a2a30", 12);
  txt(g, "MOVIE", 256, 280, 64, "Bangers", "#ffffff", INK, 0, 330); txt(g, "ROLE", 256, 380, 92, "Bangers", "#ffd23a", INK, 0, 330);
  g.save(); g.translate(64, 180); g.rotate(-0.55 * open); R(g, 0, -50, 388, 50, 8, "#f4f4f4", 10); for (let i = 0; i < 5; i++) poly(g, [[20 + i * 76, -50], [56 + i * 76, -50], [36 + i * 76, 0], [0 + i * 76, 0]], "#2a2a30", 0); g.restore();
  R(g, 60, 170, 392, 30, 6, "#f4f4f4", 10);
}
// laptop screen post, 1024 x 640: a photo of the paperclip + typed text (n chars shown)
export function drawLaptop(g, n = 99, k = 0) {
  g.clearRect(0, 0, 1024, 640); R(g, 20, 20, 984, 600, 30, "#2a2a30", 12); R(g, 50, 50, 924, 540, 10, "#f4f6fa", 0);
  R(g, 50, 50, 924, 70, 0, "#3a6ab0", 0); txt(g, "TRADE BOARD", 512, 88, 50, "Bangers", "#ffffff", INK, 0, 600);
  R(g, 412, 132, 200, 120, 12, "#ffffff", 6); g.save(); g.translate(430, 160); g.scale(0.32, 0.32); drawClip(g, {}); g.restore();
  const lines = ["TRADE ME", "SOMETHING", "BETTER!"]; let left = n;
  lines.forEach((l, i) => { const v = l.slice(0, Math.max(0, left)); left -= l.length + 1; txt(g, v, 512, 310 + i * 84, 80, "Bangers", i === 2 ? "#c8202e" : "#2a2a36", INK, 0, 420); });
  R(g, 432, 535, 160, 46, 12, "#3aa04a", 6); txt(g, "POST", 512, 560, 38, "Bangers", "#ffffff", INK, 0, 150);
}
// a red fire truck, 1024 x 512 (side view, nose to the right). k = light flash
export function drawFireTruck(g, k = 0) {
  g.clearRect(0, 0, 1024, 512); g.lineJoin = "round";
  R(g, 40, 170, 700, 230, 20, "#d8282e", 12); poly(g, [[740, 400], [740, 150], [880, 150], [980, 260], [990, 400]], "#d8282e", 12);
  poly(g, [[760, 175], [870, 175], [940, 255], [760, 255]], "#bfe3f2", 8); R(g, 60, 120, 600, 30, 6, "#c8ccd4", 8); for (let i = 0; i < 10; i++) line(g, [[80 + i * 60, 120], [80 + i * 60, 150]], INK, 6);
  R(g, 70, 210, 640, 40, 8, "#f4f4f0", 0); for (let i = 0; i < 4; i++) R(g, 90 + i * 150, 270, 120, 100, 8, "#b8202a", 6);
  for (const x of [190, 560, 860]) { E(g, x, 410, 64, 64, 0, "#2a2a30", 10); E(g, x, 410, 26, 26, 0, "#c8ccd4", 6); }
  const on = Math.floor(k * 6) % 2; E(g, 800, 138, 26, 18, 0, on ? "#ff3a3a" : "#7a1a1a", 6); E(g, 860, 138, 26, 18, 0, on ? "#7a1a1a" : "#ff3a3a", 6);
  if (on) { g.globalAlpha = 0.5; E(g, 800, 138, 70, 50, 0, "#ff6a6a", 0); g.globalAlpha = 1; }
}
// "CONFISCATED" stamp, 768 x 256
export function drawStamp(g, s = "CONFISCATED", col = "#d8202a") {
  g.clearRect(0, 0, 768, 256); g.save(); g.translate(384, 128); g.rotate(-0.12); g.strokeStyle = col; g.lineWidth = 16; g.beginPath(); g.roundRect(-350, -90, 700, 180, 20); g.stroke();
  g.lineWidth = 6; g.beginPath(); g.roundRect(-330, -72, 660, 144, 14); g.stroke(); txt(g, s, 0, 8, 120, "Bangers", col, col, 0, 620); g.restore();
}
// a protest sign on a stick, 512 x 640
export function drawPicket(g, s, col = "#c8202e") {
  g.clearRect(0, 0, 512, 640); R(g, 236, 300, 40, 340, 6, "#8a6a40", 8); R(g, 40, 30, 432, 300, 16, "#fbf6e2", 12); txt(g, s, 256, 190, 150, "Bangers", col, INK, 0, 400);
}
// a phone with angry comments, 384 x 704
export function drawAngry(g, n = 4) {
  g.clearRect(0, 0, 384, 704); R(g, 20, 20, 344, 664, 46, "#1d1b24", 12); R(g, 44, 80, 296, 560, 14, "#f4f6fa", 0);
  const C = ["WHAT?!", "NOOO!", "ALICE > GLOBE", "WHY?!", "UNSUBBED"]; for (let i = 0; i < Math.min(n, 5); i++) { R(g, 60, 100 + i * 104, 264, 84, 18, i % 2 ? "#ffd6d6" : "#ffe8c8", 6); txt(g, C[i], 192, 144 + i * 104, 44, "Bangers", "#c8202e", INK, 0, 240); }
}
// two curved swap arrows, 512 x 512
export function drawSwap(g, rot = 0) {
  g.clearRect(0, 0, 512, 512); g.save(); g.translate(256, 256); g.rotate(rot); g.lineCap = "round";
  for (const s of [0, Math.PI]) { g.save(); g.rotate(s); g.beginPath(); g.arc(0, 0, 170, -2.6, -0.4); g.strokeStyle = INK; g.lineWidth = 58; g.stroke(); g.beginPath(); g.arc(0, 0, 170, -2.6, -0.4); g.strokeStyle = s ? "#4ab0ff" : "#ffd23a"; g.lineWidth = 36; g.stroke();
    const a = -0.4, x = Math.cos(a) * 170, y = Math.sin(a) * 170; poly(g, [[x - 60, y - 30], [x + 60, y - 20], [x + 10, y + 70]], s ? "#4ab0ff" : "#ffd23a", 10); g.restore(); }
  g.restore();
}
// a big red ribbon bow, 768 x 512
export function drawBow(g) {
  g.clearRect(0, 0, 768, 512); g.lineJoin = "round";
  poly(g, [[384, 256], [120, 90], [90, 300], [384, 256]], "#e0262e", 12); poly(g, [[384, 256], [648, 90], [678, 300], [384, 256]], "#e0262e", 12);
  poly(g, [[370, 270], [260, 500], [330, 470], [370, 290]], "#c01a22", 10); poly(g, [[398, 270], [508, 500], [438, 470], [398, 290]], "#c01a22", 10);
  E(g, 384, 256, 64, 56, 0, "#f03a3a", 12);
}
// music note, 256 x 256
export function drawNote(g, col = "#ffd23a") { g.clearRect(0, 0, 256, 256); line(g, [[150, 40], [150, 180]], INK, 18); line(g, [[150, 40], [220, 70]], INK, 18); E(g, 118, 190, 44, 32, -0.4, col, 10); }
// a light beam, 256 x 768
export function drawBeam(g, col = "255,240,190") { g.clearRect(0, 0, 256, 768); const gr = g.createLinearGradient(0, 768, 0, 0); gr.addColorStop(0, `rgba(${col},0.75)`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.beginPath(); g.moveTo(108, 768); g.lineTo(148, 768); g.lineTo(256, 0); g.lineTo(0, 0); g.closePath(); g.fill(); }
// a maple leaf, 256 x 256
export function drawLeaf(g) { g.clearRect(0, 0, 256, 256); const P = [[128, 20], [150, 70], [190, 55], [178, 110], [230, 100], [200, 150], [215, 165], [150, 175], [140, 236], [116, 236], [106, 175], [41, 165], [56, 150], [26, 100], [78, 110], [66, 55], [106, 70]]; poly(g, P, "#e0262e", 8); }
