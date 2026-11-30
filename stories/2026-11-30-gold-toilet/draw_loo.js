// Canvas drawings for "Thieves Stole a Toilet Made of Solid Gold" (Maurizio Cattelan's "America", Blenheim Palace, 14 Sept 2019).
import { INK } from "../lib/toon.js";
import { txt, E, R, poly, line, hh, heart, drawFlash, drawCoin } from "./draw_bosco.js";
export { txt, E, R, poly, line, hh, heart, drawFlash, drawCoin };
const two = Math.PI * 2;
const clamp01 = (x) => Math.max(0, Math.min(1, x));
const GOLD = ["#fff2a8", "#f6cf46", "#d8a01e", "#9a6a0a"];
const gold = (g, x0, y0, x1, y1) => { const gr = g.createLinearGradient(x0, y0, x1, y1); gr.addColorStop(0, GOLD[0]); gr.addColorStop(0.35, GOLD[1]); gr.addColorStop(0.75, GOLD[2]); gr.addColorStop(1, GOLD[3]); return gr; };
// the toilet, 3/4 front view, 512 x 640 (seat at y ~330, base y 620). o.white (porcelain), o.paint (0..1 gold paint wiped on, from the left), o.face, o.lidUp
export function drawLoo(g, o = {}) {
  if (!o.keep) g.clearRect(0, 0, 512, 640); g.save(); g.lineJoin = "round";
  const W = o.white, f = (x0, y0, x1, y1) => W ? "#f6f6f2" : gold(g, x0, y0, x1, y1);
  // tank + lid
  R(g, 120, 40, 272, 210, 26, f(120, 40, 392, 250), 12); R(g, 104, 26, 304, 40, 16, f(104, 26, 408, 66), 12);
  R(g, 140, 90, 40, 18, 8, W ? "#c8c8d0" : "#b8860e", 6);
  // bowl
  g.beginPath(); g.moveTo(112, 300); g.quadraticCurveTo(110, 470, 200, 500); g.lineTo(210, 610); g.lineTo(302, 610); g.lineTo(312, 500); g.quadraticCurveTo(402, 470, 400, 300); g.closePath(); g.fillStyle = f(110, 300, 400, 610); g.fill(); g.strokeStyle = INK; g.lineWidth = 12; g.stroke();
  R(g, 190, 600, 132, 28, 10, f(190, 600, 322, 628), 10);
  // seat ring + water
  E(g, 256, 300, 150, 62, 0, f(106, 238, 406, 362), 12); E(g, 256, 300, 104, 36, 0, W ? "#bfe3f2" : "#9fd4ec", 8);
  E(g, 236, 292, 40, 10, -0.1, "rgba(255,255,255,0.7)", 0);
  if (!W) { for (const [x, y, r] of [[170, 110, 22], [350, 160, 14], [150, 420, 18], [330, 330, 10]]) { g.fillStyle = "rgba(255,255,240,0.85)"; g.beginPath(); for (let i = 0; i < 8; i++) { const a = (i / 8) * two, k = i % 2 ? r * 0.3 : r; g.lineTo(x + Math.cos(a) * k, y + Math.sin(a) * k); } g.closePath(); g.fill(); }
    g.strokeStyle = "rgba(255,255,255,0.55)"; g.lineWidth = 14; g.beginPath(); g.moveTo(150, 340); g.quadraticCurveTo(150, 440, 210, 480); g.stroke(); }
  if (o.paint != null && W) { const k = clamp01(o.paint); g.save(); g.beginPath(); g.rect(0, 0, 60 + 400 * k, 640); g.clip(); g.globalCompositeOperation = "source-atop"; g.fillStyle = "rgba(232,182,40,0.92)"; g.fillRect(0, 0, 512, 640); g.restore();
    for (let i = 0; i < 4; i++) { const x = 90 + 400 * k - 20 + i * 8, y = 300 + hh(i, 2) * 260; g.fillStyle = "#e8b628"; g.beginPath(); g.ellipse(x, y, 6, 14, 0, 0, two); g.fill(); } }
  g.restore();
}
// an iron gate leaf (512 x 768): bars, scrolls, gold spear tips. o.bent = dented
export function drawGate(g, o = {}) {
  g.clearRect(0, 0, 512, 768); g.lineCap = "round";
  for (let i = 0; i < 9; i++) { const x = 32 + i * 56, top = 90 + Math.abs(i - 4) * 14; line(g, [[x, 750], [x + (o.bent ? Math.sin(i) * 20 : 0), top]], INK, 18); line(g, [[x, 750], [x + (o.bent ? Math.sin(i) * 20 : 0), top]], "#2e3038", 10); poly(g, [[x - 14, top + 6], [x, top - 36], [x + 14, top + 6]], "#e8b830", 5); }
  for (const y of [260, 700]) { line(g, [[20, y], [492, y]], INK, 20); line(g, [[20, y], [492, y]], "#2e3038", 12); }
  for (let i = 0; i < 4; i++) { g.strokeStyle = "#2e3038"; g.lineWidth = 9; g.beginPath(); g.arc(88 + i * 112, 320, 34, 0, two); g.stroke(); }
  E(g, 256, 470, 60, 60, 0, null, 12, "#e8b830");
}
// smartphone (384 x 704): o.screen = "selfie" | "lock" | "cam", o.flash
export function drawPhone(g, o = {}) {
  g.clearRect(0, 0, 384, 704); R(g, 16, 16, 352, 672, 52, "#26262c", 12); R(g, 40, 70, 304, 560, 14, "#a8d8f0", 0);
  const s = o.screen ?? "selfie";
  if (s === "selfie") { R(g, 40, 70, 304, 560, 14, "#8a2a3a", 0); g.save(); g.translate(192, 470); g.scale(0.38, 0.38); g.translate(-256, -320); drawLoo(g, { keep: true }); g.restore();
    E(g, 110, 250, 64, 74, 0, "#f2d2b6", 7); E(g, 110, 190, 66, 30, 0, "#c8302a", 7); E(g, 92, 248, 7, 9, 0, INK, 0); E(g, 128, 248, 7, 9, 0, INK, 0); g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(110, 272, 24, 0.1 * Math.PI, 0.9 * Math.PI); g.stroke();
    poly(g, [[170, 280], [196, 250], [206, 300]], "#f2d2b6", 6); txt(g, "#LOO", 250, 140, 54, "Bangers", "#ffffff", INK, 8); }
  if (s === "lock") { R(g, 40, 70, 304, 560, 14, "#6a4228", 0); R(g, 120, 260, 144, 220, 16, "#d8a838", 8); E(g, 192, 340, 26, 26, 0, INK, 0); poly(g, [[180, 340], [204, 340], [212, 420], [172, 420]], INK, 0);
    g.strokeStyle = "#ffffff"; g.lineWidth = 5; for (const [x, y] of [[70, 110], [314, 110], [70, 590], [314, 590]]) { g.beginPath(); g.moveTo(x, y + (y < 300 ? 40 : -40)); g.lineTo(x, y); g.lineTo(x + (x < 200 ? 40 : -40), y); g.stroke(); } }
  E(g, 192, 44, 10, 10, 0, "#555", 0); R(g, 150, 650, 84, 14, 7, "#555", 0);
  if (o.flash) { g.fillStyle = "rgba(255,255,255,0.85)"; g.fillRect(40, 70, 304, 560); }
}
// round blue heritage-style plaque (512 x 512) with two lines
export function drawBlue(g, a, b, c) {
  g.clearRect(0, 0, 512, 512); E(g, 256, 256, 236, 236, 0, "#f4f4f0", 10); E(g, 256, 256, 214, 214, 0, "#2a5aa8", 0);
  txt(g, a, 256, 150, 46, "AlfaSlab", "#ffffff", INK, 0, 380); txt(g, b, 256, 240, 64, "AlfaSlab", "#ffffff", INK, 0, 400); txt(g, c, 256, 330, 52, "AlfaSlab", "#ffffff", INK, 0, 380);
  line(g, [[120, 190], [392, 190]], "#ffffff", 4); line(g, [[120, 380], [392, 380]], "#ffffff", 4);
}
// brass museum plaque (768 x 384)
export function drawPlaque(g, a, b) {
  g.clearRect(0, 0, 768, 384); R(g, 20, 20, 728, 344, 26, gold(g, 0, 0, 768, 384), 12); R(g, 52, 52, 664, 280, 16, null, 6, "#9a6a0a");
  txt(g, a, 384, 160, 120, "Rye", "#3a2410", INK, 0, 620); txt(g, b, 384, 270, 50, "AlfaSlab", "#5a3a14", INK, 0, 600);
}
// a baby's crib with a tiny bowler hat and a cigar on the pillow (640 x 512)
export function drawCrib(g) {
  g.clearRect(0, 0, 640, 512); g.lineJoin = "round";
  R(g, 70, 210, 500, 170, 20, "#f4efe2", 10); for (let i = 0; i < 9; i++) line(g, [[100 + i * 55, 220], [100 + i * 55, 370]], "#c8b890", 8);
  R(g, 60, 150, 26, 320, 10, "#a8783a", 8); R(g, 554, 150, 26, 320, 10, "#a8783a", 8); R(g, 60, 360, 520, 30, 10, "#a8783a", 8);
  E(g, 220, 200, 90, 34, 0, "#ffffff", 8); E(g, 220, 160, 56, 40, 0, "#2a2a30", 8); E(g, 220, 192, 92, 14, 0, "#2a2a30", 8);
  R(g, 320, 186, 120, 20, 8, "#8a5a2a", 6); E(g, 444, 196, 10, 10, 0, "#ff7a2a", 0);
  for (let i = 0; i < 3; i++) { g.strokeStyle = "rgba(200,200,210,0.8)"; g.lineWidth = 7; g.beginPath(); g.moveTo(450 + i * 10, 180 - i * 30); g.quadraticCurveTo(480, 160 - i * 30, 460 + i * 10, 140 - i * 30); g.stroke(); }
}
// big countdown timer sign (512 x 512): s = "3:00"
export function drawTimer(g, s, col = "#c8202e") {
  g.clearRect(0, 0, 512, 512); E(g, 256, 286, 200, 200, 0, "#f4f4f0", 14); E(g, 256, 286, 176, 176, 0, null, 8, col);
  R(g, 220, 40, 72, 60, 10, "#d8d8dc", 10); txt(g, s, 256, 300, 150, "Bangers", col, INK, 10, 330);
}
export function drawHammer(g) { g.clearRect(0, 0, 256, 512); line(g, [[128, 120], [128, 500]], INK, 26); line(g, [[128, 120], [128, 500]], "#a8783a", 16); R(g, 40, 40, 176, 100, 14, "#4a4a52", 10); R(g, 50, 50, 40, 80, 8, "#6a6a72", 0); }
export function drawBar(g) { g.clearRect(0, 0, 256, 512); g.lineCap = "round"; line(g, [[128, 60], [128, 470]], INK, 28); line(g, [[128, 60], [128, 470]], "#c8302a", 18); line(g, [[128, 60], [80, 30]], INK, 28); line(g, [[128, 60], [80, 30]], "#c8302a", 18); }
export function drawSaw(g) { g.clearRect(0, 0, 768, 256); poly(g, [[40, 60], [600, 90], [600, 180], [40, 200]], "#c8ccd4", 8); for (let i = 0; i < 28; i++) poly(g, [[40 + i * 20, 200], [50 + i * 20, 222], [60 + i * 20, 200 - i * 0.4]], "#a8acb4", 3); R(g, 590, 50, 150, 160, 40, "#c8302a", 10); E(g, 665, 130, 34, 40, 0, "#f4f0e4", 8); }
export function drawMag(g) { g.clearRect(0, 0, 512, 512); line(g, [[320, 320], [470, 470]], INK, 46); line(g, [[320, 320], [470, 470]], "#6a4228", 32); E(g, 210, 210, 150, 150, 0, "rgba(190,230,255,0.45)", 22, "#3a3a40"); E(g, 160, 160, 40, 20, -0.7, "rgba(255,255,255,0.8)", 0); }
export function drawCrown(g) { g.clearRect(0, 0, 512, 384); poly(g, [[60, 330], [40, 90], [150, 210], [256, 50], [362, 210], [472, 90], [452, 330]], gold(g, 0, 0, 512, 384), 12); for (const [x, c] of [[150, "#c8202e"], [256, "#2a5aa8"], [362, "#2a9a4a"]]) E(g, x, 280, 24, 24, 0, c, 6); }
export function drawRoller(g) { g.clearRect(0, 0, 512, 512); R(g, 60, 60, 300, 110, 40, "#e8b628", 10); line(g, [[210, 170], [210, 230], [380, 230], [380, 480]], INK, 22); line(g, [[210, 170], [210, 230], [380, 230], [380, 480]], "#8a8a90", 12); }
// water gush (512 x 512, k = frame): a burst of blue spray from the bottom centre
export function drawSpray(g, k = 0) {
  g.clearRect(0, 0, 512, 512); g.lineCap = "round";
  for (let i = 0; i < 16; i++) { const a = -Math.PI / 2 + (hh(i, 3) - 0.5) * 1.6, ph = ((k / 8) + hh(i, 4)) % 1, r = 60 + ph * 380, x = 256 + Math.cos(a) * r, y = 500 + Math.sin(a) * r + ph * ph * 180;
    g.globalAlpha = 1 - ph * 0.6; E(g, x, y, 22 - ph * 10, 30 - ph * 10, a, i % 3 ? "#8fd0ff" : "#d8f0ff", 5, "#2a6aa8"); }
  g.globalAlpha = 1; g.strokeStyle = "#8fd0ff"; g.lineWidth = 40; g.beginPath(); g.moveTo(256, 512); g.lineTo(256 + Math.sin(k) * 10, 330); g.stroke();
}
// flat flood water (512 x 512, top-down): soft blue puddle with ripples
export function drawFlood(g, k = 0) {
  g.clearRect(0, 0, 512, 512); const gr = g.createRadialGradient(256, 256, 40, 256, 256, 256); gr.addColorStop(0, "rgba(90,170,230,0.85)"); gr.addColorStop(0.8, "rgba(110,190,240,0.75)"); gr.addColorStop(1, "rgba(110,190,240,0)"); g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 4; i++) { const r = ((k * 6 + i * 60) % 240) + 10; g.strokeStyle = `rgba(230,250,255,${0.6 * (1 - r / 250)})`; g.lineWidth = 5; g.beginPath(); g.ellipse(256 + hh(i, 2) * 40 - 20, 256 + hh(i, 3) * 40 - 20, r, r * 0.9, 0, 0, two); g.stroke(); }
}
// a water stream pouring over steps (256 x 512), k frame
export function drawFall(g, k = 0) {
  g.clearRect(0, 0, 256, 512); const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, "rgba(140,200,245,0.95)"); gr.addColorStop(1, "rgba(200,235,255,0.6)"); g.fillStyle = gr; g.fillRect(40, 0, 176, 512);
  for (let i = 0; i < 10; i++) { const y = ((k * 30 + i * 60) % 560) - 40; g.strokeStyle = "rgba(255,255,255,0.8)"; g.lineWidth = 6; g.beginPath(); g.moveTo(60 + hh(i, 2) * 120, y); g.lineTo(60 + hh(i, 2) * 120, y + 40); g.stroke(); }
}
export function drawDuck(g) { g.clearRect(0, 0, 256, 256); E(g, 130, 170, 90, 56, 0, "#ffd23a", 8); E(g, 170, 96, 46, 46, 0, "#ffd23a", 8); poly(g, [[206, 98], [248, 108], [206, 120]], "#ff8a2a", 6); E(g, 180, 86, 7, 9, 0, INK, 0); }
// gold bar (384 x 192) and chunk (256 x 256)
export function drawIngot(g) { g.clearRect(0, 0, 384, 192); poly(g, [[40, 170], [80, 40], [304, 40], [344, 170]], gold(g, 0, 0, 384, 192), 10); poly(g, [[80, 40], [304, 40], [290, 70], [94, 70]], "#fff2a8", 0); txt(g, "GOLD", 192, 120, 60, "AlfaSlab", "#9a6a0a", INK, 0); }
export function drawChunk(g, v = 0) { g.clearRect(0, 0, 256, 256); const pts = []; for (let i = 0; i < 7; i++) { const a = (i / 7) * two + v, r = 80 + hh(i, v + 3) * 40; pts.push([128 + Math.cos(a) * r, 128 + Math.sin(a) * r]); } poly(g, pts, gold(g, 0, 0, 256, 256), 9); E(g, 100, 100, 18, 8, -0.6, "rgba(255,255,255,0.8)", 0); }
// door lock close-up (768 x 768): wood door, brass escutcheon + key hole; o.flash
export function drawLock(g, o = {}) {
  g.clearRect(0, 0, 768, 768); g.fillStyle = "#6a4228"; g.fillRect(0, 0, 768, 768); for (let i = 0; i < 9; i++) { g.strokeStyle = "rgba(40,20,10,0.35)"; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 60 + i * 80); g.bezierCurveTo(250, 40 + i * 80, 500, 90 + i * 80, 768, 60 + i * 80); g.stroke(); }
  R(g, 270, 180, 228, 420, 40, gold(g, 270, 180, 498, 600), 12); E(g, 384, 320, 40, 40, 0, INK, 0); poly(g, [[364, 320], [404, 320], [420, 440], [348, 440]], INK, 0);
  E(g, 384, 520, 34, 34, 0, "#d8a838", 8); R(g, 170, 480, 214, 32, 14, "#d8a838", 8);
  txt(g, "ENGAGED", 384, 120, 70, "AlfaSlab", "#f4e0b0", INK, 6, 500);
  if (o.flash) { g.fillStyle = "rgba(255,255,255,0.8)"; g.fillRect(0, 0, 768, 768); }
}
// review card (768 x 384): five stars + a word
export function drawReview(g, word, n = 5) {
  g.clearRect(0, 0, 768, 384); R(g, 20, 20, 728, 344, 34, "#ffffff", 12);
  for (let i = 0; i < 5; i++) { const x = 144 + i * 120, y = 130; g.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (k / 10) * two, r = k % 2 ? 22 : 54; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.closePath(); g.fillStyle = i < n ? "#ffc61a" : "#e0e0e0"; g.fill(); g.strokeStyle = INK; g.lineWidth = 7; g.stroke(); }
  txt(g, word, 384, 280, 110, "Rye", "#2a2a36", INK, 0, 640);
}
// a judge's / barrister's white wig (384 x 384) to sit on a head; o.long = judge's full-bottomed wig
export function drawWig(g, o = {}) {
  g.clearRect(0, 0, 384, 384); const C = "#f4f2ea", S = "#c8c4b8";
  if (o.long) { for (const s of [-1, 1]) for (let i = 0; i < 4; i++) E(g, 192 + s * 130, 150 + i * 52, 56, 34, 0, C, 7); }
  E(g, 192, 120, 140, 96, 0, C, 9); for (let i = 0; i < 5; i++) line(g, [[90 + i * 50, 70], [90 + i * 50, 160]], S, 5);
  for (const s of [-1, 1]) for (let i = 0; i < 2; i++) E(g, 192 + s * 140, 150 + i * 44, 30, 22, 0, C, 6);
}
// sign card (768 x 384): white board with big text, coloured border
export function drawSign(g, a, b = "", col = "#c8202e") { g.clearRect(0, 0, 768, 384); R(g, 20, 20, 728, 344, 26, "#fbf6e8", 12); R(g, 44, 44, 680, 296, 16, null, 10, col); txt(g, a, 384, b ? 150 : 192, b ? 110 : 130, "Bangers", col, INK, 0, 640); if (b) txt(g, b, 384, 270, 70, "Bangers", "#2a2a36", INK, 0, 640); }
// unveiling cloth (512 x 640): red velvet drape, o.k = 0..1 how far pulled up
export function drawCloth(g, o = {}) { g.clearRect(0, 0, 512, 640); poly(g, [[40, 620], [80, 140], [256, 40], [432, 140], [472, 620]], "#a8202e", 12); for (let i = 0; i < 6; i++) line(g, [[110 + i * 60, 600], [180 + i * 30, 180]], "#7a1220", 8); E(g, 256, 60, 30, 20, 0, "#e8b830", 8); }
// flashlight beam (256 x 768): soft yellow cone from the bottom
export function drawBeam(g) { g.clearRect(0, 0, 256, 768); const gr = g.createLinearGradient(0, 768, 0, 0); gr.addColorStop(0, "rgba(255,250,200,0.7)"); gr.addColorStop(1, "rgba(255,250,200,0)"); g.fillStyle = gr; g.beginPath(); g.moveTo(118, 768); g.lineTo(0, 0); g.lineTo(256, 0); g.lineTo(138, 768); g.closePath(); g.fill(); }
// a car card for far moving traffic is not needed: cars are 3D vehicles (VEH.car)
export function drawQ(g, s = "?", col = "#ffd23a") { g.clearRect(0, 0, 256, 256); txt(g, s, 128, 136, 200, "Bangers", col, INK, 14, 240); }
export function drawMoon(g) { g.clearRect(0, 0, 512, 512); const gr = g.createRadialGradient(256, 256, 60, 256, 256, 250); gr.addColorStop(0, "rgba(255,250,220,1)"); gr.addColorStop(0.4, "rgba(255,250,220,0.95)"); gr.addColorStop(0.42, "rgba(220,230,255,0.25)"); gr.addColorStop(1, "rgba(220,230,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 512, 512); }
