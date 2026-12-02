// Shot plan for "This Sheep Hid 6 Years to Dodge a Haircut" (vertical 1080x1920), timed to voice/words.json. Captions are burned later.
// Facts (SCRIPT.md sources: Wikipedia "Shrek (sheep)", NBC News 2004, CBS News 2011, Amusing Planet 2014): a merino on Bendigo Station, Otago,
// hid (apparently in caves) for about six years, caught in 2004 barely recognisable as a sheep; 27 kg of wool, enough for 20 large men's suits;
// shorn live on national TV; fleece auctioned for children's charities; met Prime Minister Helen Clark at parliament; books about him;
// shorn again on an iceberg off Dunedin about two and a half years later (2006).
// Every main location is the real 3D SHREK set in world.js (cave outcrop, farm + woolshed + stage + screen, the Beehive, the iceberg at sea).
import * as K from "./draw_shrek.js";
import { SHREK } from "./world.js";
import { INK } from "../lib/toon.js";

export const FPS = 30;
let WORDS = [];
export let TOTAL = 1800;
export const setWords = (w) => { WORDS = w; TOTAL = Math.ceil((w[w.length - 1].end + 0.3) * FPS); buildShots(); };
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9']/g, "");
const P = (phrase, after = -1, end = false) => {
  const ws = phrase.split(/\s+/).map(norm);
  for (let i = 0; i <= WORDS.length - ws.length; i++) {
    if (WORDS[i].start <= after) continue;
    if (ws.every((w, k) => norm(WORDS[i + k].word) === w)) return end ? WORDS[i + ws.length - 1].end : WORDS[i].start;
  }
  throw new Error("phrase not found: " + phrase);
};
const clamp01 = (x) => Math.max(0, Math.min(1, x));
const glide = (u) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
const smooth = (u) => { const x = clamp01(u); return x * x * (3 - 2 * x); };
const lerp = (a, b, u) => a + (b - a) * u;
const L3 = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
const keys = (ks, creep = 0.002) => (s) => {
  let i = 0; while (i < ks.length - 1 && s > ks[i + 1].t) i++;
  const a = ks[i], b = ks[Math.min(i + 1, ks.length - 1)], u = b === a ? 0 : glide((s - a.t) / Math.max(0.001, b.t - a.t));
  return { pos: L3(a.pos, b.pos, u), look: L3(a.look, b.look, u), fov: lerp(a.fov ?? 40, b.fov ?? 40, u) * (1 - creep * s * FPS * 0.06), roll: lerp(a.roll ?? 0, b.roll ?? 0, u) };
};
const push = (p0, l0, p1, l1, fov = 40, dur = 5, fov1 = fov) => keys([{ t: 0, pos: p0, look: l0, fov }, { t: dur, pos: p1, look: l1, fov: fov1 }]);
const kick = (t, at, amp = 0.012) => { let o = 0; for (const a of at) { const k = Math.round((t - a) * FPS); if (k >= 0 && k < 7) o += amp * (k % 2 ? -1 : 1) * (1 - k / 7); } return o; };
const two = Math.PI * 2;
const { txt, poly, hh, R, E, line } = K;

const DR = {
  mark: (p, s, col = "#ffe85a") => { const g = p.g; g.clearRect(0, 0, 256, 256); txt(g, s, 128, 136, s.length > 2 ? 110 : 200, "Bangers", col, INK, 14, 240); },
  word: (p, s, col, u) => { const g = p.g; g.clearRect(0, 0, 512, 256); g.save(); g.translate(256, 128); const k = 0.7 + 0.3 * Math.min(1, u * 3); g.scale(k, k); g.fillStyle = "#fff4b0"; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); for (let i = 0; i < 24; i++) { const a = (i / 24) * two, r = i % 2 ? 80 : 118; g.lineTo(Math.cos(a) * r * 2, Math.sin(a) * r * 0.9); } g.closePath(); g.fill(); g.stroke(); txt(g, s, 0, 6, 92, "Bangers", col, INK, 10, 400); g.restore(); },
  numBoard: (p, n, label, col) => { const g = p.g; g.clearRect(0, 0, 1024, 512); g.fillStyle = "#fbf3dc"; g.strokeStyle = INK; g.lineWidth = 14; g.beginPath(); g.roundRect(30, 30, 964, 452, 40); g.fill(); g.stroke(); g.strokeStyle = col; g.lineWidth = 12; g.beginPath(); g.roundRect(56, 56, 912, 400, 28); g.stroke();
    txt(g, n, 512, 210, 230, "Bangers", col, INK, 16, 900); txt(g, label, 512, 380, 110, "Bangers", "#2a2a36", INK, 0, 880); },
  spark: (p, col = "#fffbe8") => { const g = p.g; g.clearRect(0, 0, 256, 256); poly(g, [[128, 10], [148, 108], [246, 128], [148, 148], [128, 246], [108, 148], [10, 128], [108, 108]], col, 8); },
  sweat: (p) => { const g = p.g; g.clearRect(0, 0, 128, 128); g.beginPath(); g.moveTo(64, 10); g.quadraticCurveTo(110, 80, 64, 118); g.quadraticCurveTo(18, 80, 64, 10); g.fillStyle = "#8fd0ff"; g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); },
  confetti: (p, k) => { const g = p.g, W = g.canvas.width, Hh = g.canvas.height; g.clearRect(0, 0, W, Hh); const C = ["#ff5a7a", "#ffd23a", "#4ab0ff", "#7ad04a", "#ffffff", "#c8202e"]; for (let i = 0; i < 46; i++) { const x = hh(i, 1) * W, y = ((hh(i, 2) * Hh + k * 30 * (0.6 + hh(i, 3))) % (Hh + 48)) - 24; g.save(); g.translate(x, y); g.rotate(k * 0.7 + i); g.fillStyle = C[i % 6]; g.fillRect(-9, -5, 18, 10); g.restore(); } },
  zzz: (p, k) => { const g = p.g; g.clearRect(0, 0, 256, 256); for (let i = 0; i < 3; i++) { const ph = (k / 12 + i / 3) % 1; g.globalAlpha = Math.min(1, (1 - ph) * 3); txt(g, "Z", 70 + ph * 120 + i * 6, 220 - ph * 180, 40 + ph * 50, "Bangers", "#ffffff", INK, 8); } g.globalAlpha = 1; },
  heart: (p) => { const g = p.g; g.clearRect(0, 0, 256, 256); K.heart(g, 128, 140, 180); },
  label: (p, s, col) => { const g = p.g; g.clearRect(0, 0, 768, 256); R(g, 20, 30, 728, 196, 30, col, 10); txt(g, s, 384, 130, 120, "Bangers", "#ffffff", INK, 8, 680); },
};
const drawBubble = (g, s, col = "#2a2a36") => { g.clearRect(0, 0, 768, 384); g.lineJoin = "round"; g.beginPath(); g.ellipse(384, 170, 350, 140, 0, 0, two); g.moveTo(240, 290); g.lineTo(150, 370); g.lineTo(330, 300); g.fillStyle = "#ffffff"; g.fill(); g.strokeStyle = INK; g.lineWidth = 12; g.stroke();
  g.beginPath(); g.ellipse(384, 170, 344, 134, 0, 0, two); g.fill(); txt(g, s, 384, 176, 100, "Bangers", col, INK, 0, 600); };

const pl = (i, o, x, y, z, opt = {}) => ({ i, o, x, y, z, mode: "stand", expr: "neutral", scale: 1, ...opt });
const fxCard = (out, key, draw, x, y, z, w, h, o = {}) => out.fx.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x, y, z, w, h, ...o });
const screenCard = (out, c, key, draw, d = 0.6, cw = 1024, ch = 512, kind = "soft") => {
  const fx = c.look[0] - c.pos[0], fy = c.look[1] - c.pos[1], fz = c.look[2] - c.pos[2], n = Math.hypot(fx, fy, fz);
  const h = 2 * d * Math.tan((c.fov * Math.PI) / 360) * 1.03, w = h * (9 / 16) * 1.03;
  out.fx.push({ key, cw, ch, draw, x: c.pos[0] + (fx / n) * d, y: c.pos[1] + (fy / n) * d, z: c.pos[2] + (fz / n) * d, w, h, kind });
};

export let SHOTS = [];
let CAM = null;
let THUMB = null;
const thumbShot = () => SHOTS[0];

const SKIN = ["#f2d2b6", "#e8b894", "#ecd0b6", "#f4d6bc", "#e0b08a", "#c99067"];

const XL = {
  hold: (draw, cw, ch, side = "r", s = 1, dx = 0, dy = 0) => (p) => { const H = p.hands; if (!H || !H[side]) return; const c = document.createElement("canvas"); c.width = cw; c.height = ch; draw(c.getContext("2d")); const w = 150 * s, h = w * ch / cw; p.g.drawImage(c, H[side][0] - w / 2 + dx, H[side][1] - h / 2 + dy, w, h); },
};

function buildShots() {
  const T = (p, a) => P(p, a);
  const S = (p, a) => P(p, a) - 0.1;
  const D = [];
  const shot = (o) => D.push(o);
  const END = TOTAL / FPS;
  const last = () => D[D.length - 1];
  const kick1 = (t) => { last().kicks = [...(last().kicks || []), t]; };
  const at = (B) => { const Af = (x, y, z) => [B[0] + x, B[1] + y, B[2] + z];
    return { p: Af,
      fx: (out, key, draw, x, y, z, w, h, o = {}) => { const [X, Y, Z] = Af(x, y, z); if (o.bb && CAM) { const dx = CAM.pos[0] - X, dz = CAM.pos[2] - Z, n = Math.hypot(dx, dz) || 1; o = { ...o, normal: [dx / n, 0, dz / n] }; } fxCard(out, key, draw, X, Y, Z, w, h, o); },
      ppl: (out, i, o, x, z, opt = {}, y = 0) => { const [X, Y, Z] = Af(x, y, z); out.places.push(pl(i, o, X, Y, Z, opt)); } }; };
  const A = at(SHREK);
  const G = 0.10, YD = 0.135, LW = 0.12, ST = 0.5, PV = 0.12, IC = 4.0;
  const TB = [46.2, 0.8, 4.0], CV = [-25, 0, -23.9], PX = 400, IB = [0, 0, 3200];
  const mk = (out, s, x, y, z, u, size = 0.4, col) => { if (u <= 0) return; const k = smooth(u * 4); A.fx(out, "mark" + s + (col || ""), (p) => DR.mark(p, s, col), x, y, z, size * k, size * k, { cw: 256, ch: 256, kind: "basic", bb: true }); };
  const wd = (out, s, col, x, y, z, u, w = 1.0) => { if (u <= 0 || u > 1.6) return; const k = Math.round(Math.min(1, u) * 6); A.fx(out, "word" + s + k, (p) => DR.word(p, s, col, k / 6), x, y, z, w, w / 2, { cw: 512, ch: 256, kind: "basic", bb: true }); };
  const bd = (out, key, n, label, col, x, y, z, u, w = 1.6) => { if (u <= 0) return; const k = Math.round(smooth(u * 3) * 8) / 8; A.fx(out, key + k, (p) => DR.numBoard(p, n, label, col), x, y + (1 - k) * 0.15, z, w * (0.6 + 0.4 * k), w * 0.5 * (0.6 + 0.4 * k), { cw: 1024, ch: 512, kind: "basic", bb: true }); };
  const lab = (out, s, col, x, y, z, u, w = 1.0) => { if (u <= 0) return; const k = Math.round(smooth(u * 4) * 8) / 8; A.fx(out, "lab" + s + k, (p) => DR.label(p, s, col), x, y, z, w * k, w / 3 * k, { cw: 768, ch: 256, kind: "basic", bb: true }); };
  const sparkle = (out, t, x, y, z, s = 0.25, n = 3) => { for (let i = 0; i < n; i++) { const ph = (t * 2.2 + i / n) % 1, k = Math.sin(ph * Math.PI); if (k > 0.05) A.fx(out, "spark", (p) => DR.spark(p), x + Math.cos(i * 2.1) * s * 1.6, y + Math.sin(i * 2.7) * s * 1.2, z + 0.05, s * k, s * k, { cw: 256, ch: 256, kind: "basic", rot: t * 2, bb: true }); } };
  const confetti = (out, t, x, y, z, w = 4, h = 5) => { const k = Math.floor(t * 12) % 24; A.fx(out, "conf" + k, (p) => DR.confetti(p, k), x, y, z, w, h, { cw: 512, ch: 640, kind: "basic", bb: true }); };
  const coins = (out, t, x, y, z, n = 10, spread = 1.4, h = 2.2) => { for (let i = 0; i < n; i++) { const ph = (t * 0.9 + hh(i, 7)) % 1; A.fx(out, "coin", (p) => K.drawCoin(p.g), x + (hh(i, 3) - 0.5) * spread, y + h * (1 - ph), z + (hh(i, 4) - 0.5) * 0.4, 0.16, 0.16, { cw: 256, ch: 256, kind: "basic", bb: true, rot: t * 6 + i }); } };
  const flashes = (out, t, x, y, z, n = 4, sp = 3) => { for (let i = 0; i < n; i++) { const on = Math.floor(t * 9 + i * 3.7) % 4 === 0; if (on) A.fx(out, "flash", (p) => K.drawFlash(p.g), x + (hh(i, 1) - 0.5) * sp, y + hh(i, 2) * 1.2, z + (hh(i, 3) - 0.5) * 1.5, 0.9, 0.9, { cw: 256, ch: 256, kind: "basic", bb: true }); } };
  const who = (out, id, o, x, z, opt = {}, y = G) => A.ppl(out, id, { ...o, xk: opt.xk || "" }, x, z, { keep: true, expr: opt.expr ?? "neutral", arms: opt.arms, headTilt: opt.headTilt ?? 0, tilt: opt.tilt ?? 0, extra: opt.extra, extraSide: opt.extraSide, view: opt.view, dir: opt.dir, mode: opt.mode ?? "stand", phase: opt.phase, stride: opt.stride, backView: opt.back, scale: opt.s ?? 1 }, y);
  const walker = (out, id, o, x, z, t, dir, opt = {}, y = G) => who(out, id, o, x, z, { mode: "march", stride: 1.0, phase: (t * 1.8 + id * 0.37) % 1, dir, ...opt }, y);
  const SKIN = ["#f2d2b6", "#e8b894", "#ecd0b6", "#f4d6bc", "#e0b08a", "#c99067"];
  const HAIR = ["#c89a4a", "#2a201a", "#8a5a32", "#3a2a1a", "#e8d08a", "#6a3a1a"];
  const day = (o = {}) => ({ light: "day", sunAz: 210, sunEl: 48, fogFar: 2600, ...o });
  const tc = (p0, l0, p1, l1, fov = 50, dur = 2.0) => push(A.p(...p0), A.p(...l0), A.p(...p1), A.p(...l1), fov, dur);
  const orbit = (c, r, y, a0, da, ly, fov = 50) => (l) => { const a = a0 + da * l; return { pos: A.p(c[0] + Math.sin(a) * r, y, c[2] + Math.cos(a) * r), look: A.p(c[0], ly, c[2]), fov, roll: 0 }; };
  // people
  const SHEARER = { jacket: "#1c3a5a", pants: "#2a2a30", boots: INK, hat: "hair", hair: "#3a2a1a", skin: "#e8b894", build: "adult" };
  const FARMER = { jacket: "#6a5a3a", pants: "#3a3a48", boots: INK, hat: "fedora", cap: "#5a4a32", hair: "#8a8a8a", skin: "#f2d2b6", moustache: "#8a8a8a", build: "stout" };
  const PM = { jacket: "#1c2a4a", pants: "#1c2a4a", boots: INK, hat: "hair", hair: "#5a3a22", skin: "#f2d2b6", dress: "#1c2a4a", build: "adult" };
  const MP = (v) => ({ jacket: ["#2a2a36", "#3a3a48", "#4a3a2a"][v % 3], pants: "#2a2a30", boots: INK, hat: "hair", hair: HAIR[v % 6], skin: SKIN[v % 6], build: v % 2 ? "stout" : "adult" });
  const AUC = { jacket: "#7a2a2a", pants: "#2a2a30", boots: INK, hat: "hair", hair: "#e8e8e8", skin: "#f4d6bc", moustache: "#e8e8e8", build: "stout" };
  const FOLK = (v) => v % 3 === 1 ? { jacket: ["#c8503a", "#6a9a4a", "#5a8fc2"][v % 3], pants: "#3a3a48", boots: INK, hat: "hair", dress: ["#d9a441", "#c25a7a", "#5a8fc2", "#6a9a4a"][v % 4], hair: HAIR[v % 6], skin: SKIN[v % 6], build: "adult" }
    : { jacket: ["#3a5a8a", "#7a3a2a", "#2f5a46", "#8a6a3a", "#4a4a6a"][v % 5], pants: ["#e8dcc0", "#3a3a48", "#5a4a3a"][v % 3], boots: INK, hat: v % 4 === 0 ? "cap" : "hair", cap: "#3a5a8a", hair: HAIR[v % 6], skin: SKIN[v % 6], build: "adult" };
  const tow = (x, z, d) => { if (!CAM) return [x, z]; const dx = CAM.pos[0] - (SHREK[0] + x), dz = CAM.pos[2] - (SHREK[2] + z), n = Math.hypot(dx, dz) || 1; return [x + dx / n * d, z + dz / n * d]; };
  const item = (out, key, draw, cw, ch, x, y, z, w, o = {}) => { const [X, Z] = tow(x, z, o.d ?? 0.18); A.fx(out, key, draw, X, y, Z, w, w * ch / cw, { cw, ch, kind: "lit", bb: true, ...o }); };
  // the sheep card (768 x 640, hooves at 620/640): x, z = where it stands, y = ground
  const sheep = (out, x, z, o = {}, y = G, w = 2.4) => { const h = w * 640 / 768, wl = Math.round((o.wool ?? 1) * 20) / 20, k = o.k == null || o.k < 0 ? -1 : Math.floor((((o.k % 1) + 1) % 1) * 8) / 8;
    const key = "sh" + wl + (o.face || "n") + k + (o.flip ? "f" : "") + (o.dirt ? "d" : "") + (o.peek ? "p" : "") + (o.jacket ? "j" : "");
    const [X, Z] = tow(x, z, o.d ?? 0); A.fx(out, key, (p) => K.drawSheep(p.g, { ...o, wool: wl, k }), X, y + h * (0.5 - 20 / 640) + (o.hop ?? 0), Z, w, h, { cw: 768, ch: 640, kind: o.peek ? "basic" : "lit", bb: true, rot: o.rot }); };
  const clip = (out, t, x, y, z, w = 0.5, o = {}) => { const k = Math.floor(t * 20) % 2; item(out, "clp" + k + (o.flip ? "f" : ""), (p) => { K.drawClippers(p.g, k); if (o.flip) { const c = document.createElement("canvas"); c.width = 512; c.height = 256; c.getContext("2d").drawImage(p.g.canvas, 0, 0); p.g.clearRect(0, 0, 512, 256); p.g.save(); p.g.scale(-1, 1); p.g.drawImage(c, -512, 0); p.g.restore(); } }, 512, 256, x, y, z, w, o); };
  const tufts = (out, t, x, y, z, n = 8, sp = 1.6, h = 1.6, s = 0.32) => { for (let i = 0; i < n; i++) { const ph = (t * 0.9 + hh(i, 5)) % 1; A.fx(out, "tuft" + (i % 4), (p) => K.drawTuft(p.g, i % 4), x + (hh(i, 3) - 0.5) * sp + Math.sin(ph * 6 + i) * 0.2, y + h * ph, z + (hh(i, 4) - 0.5) * sp * 0.6, s, s, { cw: 256, ch: 256, kind: "lit", bb: true, rot: t * 2 + i }); } };
  const pile = (out, x, y, z, u, w = 1.6) => { if (u <= 0) return; const k = Math.round(clamp01(u) * 8) / 8; for (let i = 0; i < 3; i++) A.fx(out, "tuft" + i, (p) => K.drawTuft(p.g, i), x + (i - 1) * w * 0.3, y + w * 0.2 * k + (i === 1 ? w * 0.12 * k : 0), z + i * 0.02, w * 0.6 * (0.4 + 0.6 * k), w * 0.6 * (0.4 + 0.6 * k), { cw: 256, ch: 256, kind: "lit", bb: true }); };
  const sign = (out, key, a, b, col, bg, x, y, z, w, nrm) => A.fx(out, key, (p) => K.drawSign(p.g, a, b, col, bg), x, y, z, w, w * 2 / 3, { cw: 768, ch: 512, kind: "lit", normal: nrm });
  const shiver = (out, t, x, y, z, s = 0.5) => { const k = Math.floor(t * 16) % 2; for (const sd of [-1, 1]) A.fx(out, "shv" + k, (p) => K.drawShiver(p.g, k), x + sd * s * 1.3, y, z, s, s, { cw: 256, ch: 256, kind: "basic", bb: true }); };
  const gull = (out, t, x, y, z, i = 0, w = 0.9) => { const k = Math.floor((t * 3 + i * 0.3) * 8) % 8; A.fx(out, "gull" + k, (p) => K.drawGull(p.g, k / 8), x, y, z, w, w * 0.75, { cw: 256, ch: 192, kind: "lit", bb: true }); };
  const screen = (out, t, wl, x, y, z, w = 12) => { const k = Math.floor(t * 8) % 16; A.fx(out, "scr" + Math.round(wl * 10) + "_" + k, (p) => K.drawScreen(p.g, wl, k), x, y, z, w, w * 576 / 1024, { cw: 1024, ch: 576, kind: "basic", normal: [0, 0, 1] }); };
  const cam = (out, x, z, yaw = 0, s = 1) => out.veh.push({ type: "camera", x: SHREK[0] + x, y: 0, z: SHREK[2] + z, yaw, s });
  const H = (draw, cw, ch, s = 1, side = "r", dx = 0, dy = 0) => XL.hold(draw, cw, ch, side, s, dx, dy);
  const hClip = H((g) => K.drawClippers(g, 0), 512, 256, 1.3, "r", 30, 0);
  const hGavel = H((g) => K.drawGavel(g), 512, 384, 1.1, "r", -10, -30);
  const hPad = (n) => H((g) => K.drawPaddle(g, n), 256, 384, 0.7, "r", 0, -40);

  // ---------------- 1 This sheep dodged a haircut…: hook, low tracking camera in front of the cave: the huge woolly sheep bolts out across the mouth, the shearer lunges after him with buzzing clippers
  const hook = (t, out, l) => { const x = -27.6 + 2.2 * l;
    sheep(out, x, -21.6, { wool: 1, dirt: true, face: l > 0.9 ? "sly" : "shock", k: t * 2.6, hop: Math.abs(Math.sin(t * 8.2)) * 0.12 }, G);
    walker(out, 2, SHEARER, x - 2.4 + Math.min(0.6, l * 0.5), -21.2, t, [1, 0], { stride: 1.3, phase: (t * 2.6) % 1, expr: "angry", arms: { l: ["out", 1], r: ["out", 1] } }, G);
    clip(out, t, x - 1.55 + Math.min(0.6, l * 0.5), 1.15 + Math.sin(t * 30) * 0.01, -21.2, 0.55, { d: 0.25 });
    tufts(out, t, x - 0.9, 0.3, -21.4, 4, 1.0, 1.4, 0.22); };
  shot({ at: 0, ...day(), cam: (l) => ({ pos: A.p(-25.6 + 1.9 * l, 0.75, -13.4), look: A.p(-27.0 + 2.0 * l, 1.7, -22.5), fov: 54, roll: 0.02 * Math.sin(l * 4) }), cInf: 0.6, focus: A.p(-25.6, 1.2, -21.6), shadowR: 16,
    stage(t, out) { hook(t, out, t); wd(out, "NOPE!", "#c8202e", -26.0 + 2.2 * t, 3.0, -21.4, (t - T("haircut")) * 3, 1.5); } });
  kick1(T("haircut"));
  // 2 …for six years.: orbit around the sheep standing proud on a boulder by the cave, the 6 YEARS board pops
  const t2 = S("for six");
  shot({ at: t2, ...day(), cam: orbit([-19.8, 0, -24.3], 8.5, 3.6, 0.7, -0.35, 3.2, 50), cInf: 0.5, focus: A.p(-19.8, 2.2, -24.3), shadowR: 18, stage(t, out) {
      sheep(out, -19.8, -24.0, { wool: 1, dirt: true, face: "proud", d: 0.8 }, 2.2); bd(out, "b6", "6", "YEARS!", "#c8202e", -19.6, 5.0, -24.0, (t - T("six")) * 3, 2.2); } });
  kick1(T("six"));
  // 3 Every spring, shearing day came…: tracking along the woolshed yard: SHEARING DAY sign, the shearer marches out with clippers, shorn sheep trot past
  const t3 = S("Every spring");
  shot({ at: t3, ...day(), cam: (l) => ({ pos: A.p(26.5 + 1.0 * l, 1.7, 1.5), look: A.p(37.5 + 1.0 * l, 1.8, -7), fov: 52, roll: 0 }), cInf: 0.5, focus: A.p(37, 1.4, -5), shadowR: 18, stage(t, out) { const l = t - t3;
      sign(out, "sgSD", "SHEARING", "DAY!", "#c8202e", "#fff4c0", 40, 5.3, -7.85, 4.2, [0, 0, 1]);
      walker(out, 2, SHEARER, 37.5 + 0.9 * l, -6.2 + 0.6 * l, t, [0.4, 1], { expr: "grin", arms: { l: ["low", 1], r: ["up", 1] } }, YD); clip(out, t, 37.85 + 0.9 * l, 2.15, -6.2 + 0.6 * l, 0.5, { d: 0.25 });
      for (let i = 0; i < 3; i++) sheep(out, 33 - i * 2.2 + 1.6 * l, -3.5 + i * 0.8, { wool: 0, face: i % 2 ? "sad" : "chatter", k: t * 2.4 + i * 0.3 }, YD, 1.8); } });
  // 4 …and he vanished.: low angle into the pen: a gap among the woolly flock, POOF! a puff of wool where he was; the farmer gasps
  const t4 = S("and he vanished");
  shot({ at: t4, ...day(), cam: tc([53.0, 2.5, 10.5], [59, 0.9, -1], [53.6, 2.3, 9.4], [59.4, 1.0, -1], 50, 1.0), cInf: 0.6, focus: A.p(59, 1, -1), shadowR: 14, stage(t, out) {
      for (const [x, z, f] of [[57, -4, 0], [61.5, -3.5, 1], [63.5, 1, 0]]) sheep(out, x, z, { wool: 0.55, face: "shock", flip: !!f }, LW, 2.0);
      const u = clamp01((t - T("vanished")) * 2); if (u < 1) sheep(out, 59.2, 0.5, { wool: 1, dirt: true, face: "sly" }, LW, 2.4 * (1 - u * 0.9));
      if (t > T("vanished")) { tufts(out, t, 59.2, LW + 0.3, 0.5, 8, 2.0, 1.6, 0.4); wd(out, "POOF!", "#7a4ab0", 59.2, 2.7, 0.5, (t - T("vanished")) * 3, 2.2); }
      who(out, 3, FARMER, 56.4, 3.6, { expr: "shock", arms: { l: ["face", 1], r: ["out", 1] }, view: [1, -0.6] }, LW); } });
  kick1(T("vanished"));
  // 5 Up the mountain.: drone chase behind the sheep galloping across the golden tussock toward the rocky outcrop and the snowy ranges
  const t5 = S("Up the");
  shot({ at: t5, ...day(), cam: (l) => ({ pos: A.p(-0.5 - 6.5 * l, 5.2 - 1.0 * l, 5 - 6.5 * l), look: A.p(-17 - 4 * l, 2.0, -24), fov: 52, roll: -0.04 }), cInf: 0.3, focus: A.p(-12, 1, -14), shadowR: 40, stage(t, out) { const l = t - t5;
      sheep(out, -6 - 6.5 * l, -6 - 7 * l, { wool: 1, dirt: true, face: "sly", k: t * 3, flip: true, hop: Math.abs(Math.sin(t * 9)) * 0.15 }, G); } });
  // 6 Into a cave.: ground-level angle on the cave mouth: the sheep trots into the dark, only his eyes remain
  const t6 = S("Into a");
  shot({ at: t6, ...day(), cam: tc([-19.5, 0.45, -16.5], [-25, 1.4, -23.5], [-20.5, 0.6, -17.5], [-25, 1.4, -23.5], 48, 1.1), cInf: 0.8, focus: A.p(-25, 1.2, -23.5), shadowR: 12, stage(t, out) { const l = t - t6, u = clamp01(l / 0.75);
      if (u < 1) sheep(out, lerp(-22.4, -25, u), -23.2, { wool: 1, dirt: true, face: "sly", k: t * 2.6, flip: true }, G, 2.4 * (1 - 0.25 * u));
      else sheep(out, -25, -23.6, { peek: true }, G, 2.0);
      wd(out, "CAVE!", "#5a4a3a", -23.2, 3.4, -22.5, (t - T("cave")) * 3, 1.2); } });
  // 7 Gone.: crane up and away from the cave: the eyes blink out, dust and tussock blow across
  const t7 = S("Gone");
  shot({ at: t7, ...day(), cam: tc([-23.5, 1.4, -15.5], [-25, 1.4, -23.5], [-22.5, 4.0, -13.5], [-25, 1.8, -23.5], 50, 0.6), cInf: 0.6, focus: A.p(-25, 1.4, -23.5), shadowR: 16, stage(t, out) {
      if (t < t7 + 0.18) sheep(out, -25, -23.6, { peek: true }, G, 2.0); tufts(out, t * 1.5, -24, 0.2, -20, 6, 6, 1.0, 0.25);
      wd(out, "GONE.", "#5a5e66", -25, 3.9, -22.8, (t - T("Gone")) * 3, 2.4); } });
  // 8 Like a woolly hermit.: slow push on the cave mouth: the sheep peeks out, his wool swelling bigger by the second
  const t8 = S("Like a");
  shot({ at: t8, ...day(), cam: tc([-28.0, 1.3, -15.8], [-25.2, 1.7, -23.5], [-27.0, 1.4, -17.6], [-25.2, 1.8, -23.5], 46, 1.8), cInf: 0.8, focus: A.p(-25, 1.4, -23.5), shadowR: 12, stage(t, out) { const l = t - t8;
      sheep(out, -24.4, -23.3, { wool: 0.7 + 0.3 * clamp01(l / 1.4), dirt: true, face: "proud" }, G, 2.4); lab(out, "WOOLLY HERMIT", "#5a4a3a", -25.3, 3.5, -22.6, (t - T("hermit")) * 3, 2.2); } });
  kick1(T("hermit"));
  // 9 Then one day, a farmer spots…: tracking alongside the farmer striding over the tussock, shading his eyes
  const t9 = S("Then one");
  shot({ at: t9, ...day(), cam: (l) => ({ pos: A.p(-2 - 1.0 * l, 1.4, -3.5), look: A.p(-6 - 1.0 * l, 1.4, -9), fov: 50, roll: 0 }), cInf: 0.6, focus: A.p(-5.5, 1.4, -8.5), shadowR: 14, stage(t, out) { const l = t - t9;
      walker(out, 3, FARMER, -4.5 - 1.0 * l, -8.5, t, [-1, 0], { expr: t > T("spots") ? "look_up" : "neutral", arms: { l: ["low", 1], r: t > T("spots") ? ["face", 1] : ["low", 1] } }, G); } });
  // 10 …a cloud.: over the farmer's shoulder: a fluffy white blob sits on the hillside below the rocks; real clouds behind
  const t10 = S("a cloud");
  shot({ at: t10, ...day(), cam: tc([-5.0, 2.0, -4.2], [-15.6, 1.3, -20.8], [-5.8, 1.9, -5.4], [-15.8, 1.3, -20.8], 44, 1.0), cInf: 0.5, focus: A.p(-20, 1.2, -21), shadowR: 18, stage(t, out) {
      who(out, 3, FARMER, -6.9, -6.0, { expr: "look_up", arms: { l: ["low", 1], r: ["face", 1] }, back: true }, G); sheep(out, -20, -20.5, { wool: 1, dirt: true, face: "neutral" }, G);
      mk(out, "?", -20, 3.3, -20.5, (t - T("cloud")) * 3, 1.4, "#ffd23a"); } });
  // 11 With legs.: ground-level macro: under the white blob, four tiny legs start trotting
  const t11 = S("With legs");
  shot({ at: t11, ...day(), cam: tc([-16.4, 0.28, -16.6], [-19.6, 0.42, -20.5], [-16.9, 0.3, -17.1], [-19.8, 0.42, -20.5], 46, 0.9), cInf: 1.0, focus: A.p(-20, 0.4, -20.5), near: 0.05, shadowR: 8, stage(t, out) { const l = t - t11;
      sheep(out, -20 + 0.8 * l, -20.5, { wool: 1, dirt: true, face: "neutral", k: t > T("legs") ? t * 2.4 : -1 }, G); wd(out, "LEGS?!", "#2a7ac0", -19.0, 0.75, -19.4, (t - T("legs")) * 3, 1.0); } });
  kick1(T("legs"));
  // 12 It's him.: orbit on the farmer's shocked face, his hat pops up
  const t12 = S("It's him");
  shot({ at: t12, ...day(), cam: orbit([-8.2, 0, -7.3], 2.4, 1.7, 0.2, 0.6, 1.6, 44), cInf: 0.9, focus: A.p(-8.2, 1.6, -7.3), shadowR: 8, stage(t, out) {
      who(out, 3, FARMER, -8.2, -7.3, { expr: "shock", arms: { l: ["face", 1], r: ["face", 1] } }, G + Math.min(0.12, (t - t12) * 0.5)); mk(out, "!", -7.9, 2.4, -7.3, (t - T("him")) * 3, 0.5, "#ffd23a"); } });
  // 13 He barely looks like a sheep anymore.: orbit around the giant dirty wool ball; eyes peek from under the fringe
  const t13 = S("He barely");
  shot({ at: t13, ...day(), cam: orbit([-19, 0, -19.5], 4.4, 1.4, -0.9, 0.55, 1.2, 48), cInf: 0.6, focus: A.p(-19, 1.2, -19.5), shadowR: 12, stage(t, out) {
      sheep(out, -19, -19.5, { wool: 1, dirt: true, face: "confused" }, G, 2.6); mk(out, "SHEEP??", -19.2, 3.1, -19.5, (t - T("sheep", t13)) * 3, 1.3, "#ffd23a");
      who(out, 3, FARMER, -16.6, -18.4, { expr: "worried", arms: { l: ["hips", 1], r: ["point", 1] }, view: [-1, -0.3] }, G); } });
  // 14 He looks like a walking sofa.: tracking alongside: the farmer flops onto the wool ball and rides it like an armchair
  const t14 = S("He looks like a");
  shot({ at: t14, ...day(), cam: (l) => ({ pos: A.p(-15 + 1.4 * l, 1.5, -13.0), look: A.p(-16.5 + 1.4 * l, 1.4, -19.5), fov: 50, roll: 0 }), cInf: 0.6, focus: A.p(-16.5, 1.3, -19.5), shadowR: 12, stage(t, out) { const l = t - t14, x = -17.5 + 1.4 * l, b = Math.abs(Math.sin(t * 7)) * 0.1;
      sheep(out, x, -19.5, { wool: 1, dirt: true, face: "sad", k: t * 2.2 }, G, 2.6);
      who(out, 3, FARMER, x - 0.2, -19.2, { mode: "sit", expr: "laugh", arms: { l: ["up", 1], r: ["hips", 1] } }, G + 1.55 + b);
      lab(out, "WALKING SOFA", "#8a5a32", x, 3.6, -19.3, (t - T("sofa")) * 3, 2.0); } });
  kick1(T("sofa"));
  // 15 His wool?: top-down drone dropping onto the wool ball, the wool fills the frame
  const t15 = S("His wool");
  shot({ at: t15, ...day(), cam: (l) => ({ pos: A.p(-15.3, 7.5 - l * 3.0, -19.2), look: A.p(-15.5, 0.5, -19.5), fov: 50, roll: 0.3 + l * 0.6 }), cInf: 0.4, focus: A.p(-15.5, 1, -19.5), shadowR: 10, stage(t, out) {
      A.fx(out, "woolTop", (p) => K.drawTuft(p.g, 3), -15.5, 2.25, -19.5, 3.6, 3.6, { cw: 256, ch: 256, kind: "lit", flat: true, rot: 0.4 });
      mk(out, "?", -15.5, 2.6, -19.3, (t - T("wool", t15)) * 3, 1.8, "#ffd23a"); } });
  // 16 Enough for twenty men's suits.: crane up: 20 wool suits pop into rows in front of the woolshed, 20 SUITS board
  const t16 = S("Enough for");
  shot({ at: t16, ...day(), cam: tc([27.8, 1.3, 13.5], [27.8, 1.8, 1.5], [27.8, 3.4, 15.5], [27.8, 2.0, 1.5], 50, 1.9), cInf: 0.4, focus: A.p(40, 1.4, -2), shadowR: 22, stage(t, out) {
      const n = Math.min(20, Math.floor((t - T("twenty")) * 26)); for (let i = 0; i < n; i++) { const c = i % 5, r = Math.floor(i / 5); A.fx(out, "suit" + (r % 2), (p) => K.drawSuit(p.g, ["#5a5e6a", "#6a5a4a"][r % 2]), 24.6 + c * 1.6, YD + 0.85 + r * 0.05, 0.4 + r * 1.3, 1.2, 1.6, { cw: 384, ch: 512, kind: "lit", bb: true }); }
      bd(out, "b20", "20", "SUITS!", "#1c3a8a", 27.8, 4.3, 0.2, (t - T("suits")) * 3, 3.2); } });
  kick1(T("suits"));
  // 17 The whole country loses its mind.: drone over the farm: crowds and reporters run in, camera flashes, signs bounce
  const t17 = S("The whole country");
  shot({ at: t17, ...day(), cam: tc([44, 13, 30], [36, 0, 2], [42, 9, 24], [36, 0.5, 2], 52, 1.4), cInf: 0.3, focus: A.p(36, 1, 4), shadowR: 40, stage(t, out) { const l = t - t17;
      sheep(out, 36, 3, { wool: 1, dirt: true, face: "shock" }, ST, 2.6);
      for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2, r = 7.5 - Math.min(2, l * 1.6); walker(out, 10 + i, FOLK(i), 36 + Math.cos(a) * r * 1.2, 5 + Math.sin(a) * r * 0.8, t, [-Math.cos(a), -Math.sin(a)], { stride: 1.3, phase: (t * 2.6 + i * 0.3) % 1, expr: i % 2 ? "shock" : "laugh", arms: { l: ["up", 1], r: ["up", 1] } }, a > 0.2 && a < 3 ? YD : LW); }
      flashes(out, t, 36, 2.0, 5, 6, 10); } });
  // 18 …loses its mind.: top-down on the newspaper slamming onto the table: HERMIT SHEEP FOUND!
  const t18 = S("loses its");
  shot({ at: t18, ...day(), cam: (l) => ({ pos: A.p(TB[0], TB[1] + 2.2 - l * 0.35, TB[2] + 0.05), look: A.p(TB[0], TB[1], TB[2]), fov: 46, roll: -0.5 + l * 0.6 }), cInf: 0.8, focus: A.p(TB[0], TB[1], TB[2]), shadowR: 6, stage(t, out) { const u = clamp01((t - t18) * 3);
      A.fx(out, "paper", (p) => K.drawPaper(p.g, "HERMIT SHEEP FOUND!"), TB[0], TB[1] + 0.02 + (1 - u) * 0.5, TB[2], 0.75 * (1.3 - 0.3 * u), 1.0 * (1.3 - 0.3 * u), { cw: 768, ch: 1024, kind: "lit", flat: true, rot: (1 - u) * 3.0 }); } });
  kick1(T("mind"));
  // 19 His name?: push in on the sheep's face on the stage
  const t19 = S("His name");
  shot({ at: t19, ...day(), cam: tc([38.6, 1.6, 7.5], [36.6, 1.6, 3], [37.8, 1.6, 5.6], [36.7, 1.6, 3], 44, 0.9), cInf: 1.0, focus: A.p(36.6, 1.5, 3), shadowR: 8, stage(t, out) {
      sheep(out, 36, 3, { wool: 1, dirt: true, face: "sly" }, ST, 2.6); } });
  // 20 Shrek.: SHREK name ribbon slams on, flashes pop, quick orbit
  const t20 = S("Shrek");
  shot({ at: t20, ...day(), cam: orbit([36, 0, 3], 5.4, 1.8, 0.45, -0.4, 1.7, 48), cInf: 0.6, focus: A.p(36, 1.6, 3), shadowR: 10, stage(t, out) {
      sheep(out, 36, 3, { wool: 1, dirt: true, face: "proud" }, ST, 2.6); lab(out, "SHREK", "#2f8a3a", 36, 3.3, 3.2, (t - T("Shrek")) * 4, 2.4); flashes(out, t, 36, 1.5, 6, 5, 6); sparkle(out, t, 36.4, 2.6, 3.4, 0.4, 3); } });
  kick1(T("Shrek"));
  // 21 So they shear him…: crane down from the TV lights onto the stage: the shearer steps up, clippers buzzing
  const t21 = S("So they");
  shot({ at: t21, ...day(), cam: tc([31.5, 5.2, 10.5], [36, 1.4, 2.5], [32.5, 2.4, 8.8], [36, 1.4, 2.5], 50, 1.3), cInf: 0.5, focus: A.p(36, 1.3, 3), shadowR: 12, stage(t, out) {
      sheep(out, 36.6, 3, { wool: 1, dirt: true, face: "shock" }, ST, 2.6);
      who(out, 2, SHEARER, 34.4, 3.1, { expr: "grin", arms: { l: ["out", 1], r: ["out", 1] }, view: [1, 0.3] }, ST); clip(out, t, 35.1, 1.6 + Math.sin(t * 30) * 0.01, 3.1, 0.5, { d: 0.3 }); } });
  // 22 …live on national TV.: low behind the TV camera: LIVE badge flashes, the lights blaze, the stage in the viewfinder
  const t22 = S("live on");
  shot({ at: t22, ...day(), cam: tc([39.5, 1.5, 12.8], [36, 1.6, 3], [38.6, 1.8, 11.4], [36, 1.6, 3], 50, 1.8), cInf: 0.6, focus: A.p(37, 1.8, 9.5), shadowR: 14, stage(t, out) {
      cam(out, 37.4, 9.6, Math.PI + 0.25, 1.2); A.fx(out, "live" + (Math.floor(t * 3) % 2), (p) => K.drawLive(p.g, Math.floor(t * 3) % 2), 37.6, 2.95, 9.6, 1.0, 0.5, { cw: 512, ch: 256, kind: "basic", bb: true });
      sheep(out, 36.6, 3, { wool: 1, dirt: true, face: "shock" }, ST, 2.6); who(out, 2, SHEARER, 34.4, 3.1, { expr: "grin", arms: { l: ["out", 1], r: ["out", 1] }, view: [1, 0.3] }, ST); clip(out, t, 35.1, 1.6, 3.1, 0.5, { d: 0.3 });
      wd(out, "ON TV!", "#c8202e", 36.2, 4.3, 3.5, (t - T("TV")) * 3, 1.8); } });
  kick1(T("TV"));
  // 23 A whole nation watches…: rising behind the crowd in front of the giant outdoor screen showing the sheep live
  const t23 = S("A whole nation");
  shot({ at: t23, ...day(), cam: tc([18, 1.6, 31], [18, 4.8, 16], [18.5, 3.6, 29], [18, 5.0, 16], 52, 1.5), cInf: 0.4, focus: A.p(18, 5, 16), shadowR: 22, stage(t, out) {
      screen(out, t, 1, 18, 5.5, 16.25, 12.2);
      for (let i = 0; i < 16; i++) { const x = 11 + (i % 8) * 2, z = 20 + Math.floor(i / 8) * 2.4 + (i % 2) * 0.5; who(out, 30 + i, FOLK(i + 3), x, z, { expr: "shock", arms: i % 3 ? { l: ["low", 1], r: ["low", 1] } : { l: ["up", 1], r: ["up", 1] }, back: true }, LW + Math.abs(Math.sin(t * 6 + i)) * 0.05); } } });
  // 24 …a sheep's haircut.: close: the clippers bite into the wool, tufts flying at the lens
  const t24 = S("a sheep's");
  shot({ at: t24, ...day(), cam: tc([34.4, 1.6, 7.6], [36.0, 1.5, 3], [34.8, 1.55, 6.8], [36.0, 1.5, 3], 44, 1.0), cInf: 1.0, focus: A.p(36, 1.5, 3), shadowR: 8, stage(t, out) {
      sheep(out, 36.6, 3, { wool: 0.95, dirt: true, face: "shock" }, ST, 2.6); clip(out, t, 35.6, 1.45 + Math.sin(t * 6) * 0.15, 3.3, 0.55, { d: 0.2 }); tufts(out, t * 1.4, 35.6, 1.2, 3.6, 8, 1.2, 1.2, 0.26); } });
  // 25 Snip, snip…: fast orbit around the stage, SNIP! SNIP!, wool flying everywhere, the cloud starts to shrink
  const t25 = S("Snip");
  shot({ at: t25, ...day(), cam: orbit([36, 0, 3], 4.8, 2.0, -0.6, 0.9, 1.4, 50), cInf: 0.5, focus: A.p(36, 1.4, 3), shadowR: 12, stage(t, out) { const l = t - t25;
      sheep(out, 36.6, 3, { wool: 0.95 - 0.3 * clamp01(l / 1.1), dirt: true, face: "shock" }, ST, 2.6); who(out, 2, SHEARER, 34.6, 3.1, { expr: "laugh", arms: { l: ["out", 1], r: ["chop", 1] }, view: [1, 0.3] }, ST);
      clip(out, t, 35.4, 1.5 + Math.sin(t * 8) * 0.2, 3.2, 0.5, { d: 0.25 }); tufts(out, t * 1.6, 36.2, 1.0, 3, 12, 2.4, 2.4, 0.3);
      wd(out, "SNIP!", "#c8202e", 35.0, 3.3, 3, (t - T("Snip")) * 3, 1.2); wd(out, "SNIP!", "#2a7ac0", 37.4, 3.1, 3, (t - T("snip", T("Snip") + 0.05)) * 3, 1.2); } });
  kick1(T("Snip")); kick1(T("snip", T("Snip") + 0.05));
  // 26 …the giant cloud shrinks…: low stage-level angle: the wool pile grows beside him as he shrinks
  const t26 = S("the giant");
  shot({ at: t26, ...day(), cam: tc([40.6, 1.0, 8.6], [35.6, 1.6, 3], [40.0, 1.0, 7.8], [35.6, 1.6, 3], 48, 1.4), cInf: 0.6, focus: A.p(36.3, 1.0, 3), shadowR: 10, stage(t, out) { const l = t - t26;
      sheep(out, 36.6, 3, { wool: 0.62 - 0.5 * clamp01(l / 1.3), dirt: l < 0.6, face: "shock" }, ST, 2.6); pile(out, 34.2, ST, 3.2, 0.3 + l * 0.6, 2.2);
      tufts(out, t * 1.2, 36, 1.0, 3, 6, 1.6, 1.6, 0.26); mk(out, "SHRINKING!", 36.4, 2.9, 3.2, (t - T("shrinks")) * 3, 1.5, "#ffd23a"); } });
  // 27 …into a tiny, shivering sheep.: push in on the skinny, shorn sheep shivering, teeth chattering: BRRR!
  const t27 = S("into a tiny");
  shot({ at: t27, ...day(), cam: tc([38.2, 1.4, 9.2], [36.3, 1.2, 3], [37.4, 1.3, 7.6], [36.3, 1.2, 3], 46, 1.8), cInf: 0.8, focus: A.p(36.6, 1.0, 3), shadowR: 8, stage(t, out) { const j = Math.sin(t * 60) * 0.025;
      sheep(out, 36.6 + j, 3, { wool: 0, face: "chatter" }, ST, 2.4); shiver(out, t, 36.6, 1.3, 3.1, 0.45); pile(out, 34.4, ST, 3.0, 1, 2.2);
      wd(out, "BRRR!", "#4ab0ff", 36.6, 2.3, 3.2, (t - T("shivering")) * 3, 1.2); } });
  kick1(T("shivering"));
  // 28 His wool gets auctioned…: the auctioneer on stage bangs his gavel over the wool pile, bidding paddles shoot up: SOLD!
  const t28 = S("His wool gets");
  shot({ at: t28, ...day(), cam: tc([31.0, 3.6, 13.6], [35.8, 1.4, 3], [31.8, 3.3, 12.4], [35.8, 1.5, 3], 50, 1.5), cInf: 0.5, focus: A.p(35.5, 1.6, 3), shadowR: 14, stage(t, out) { const bang = (t - T("auctioned")) > 0 && Math.floor((t - T("auctioned")) * 6) % 2 === 0;
      who(out, 4, AUC, 36.8, 2.6, { expr: "barker_o", arms: { l: ["out", 1], r: [bang ? "chop" : "up", 1] }, extra: hGavel, xk: bang ? "b" : "u", view: [-0.4, 1] }, ST); pile(out, 34.6, ST, 3.0, 1, 2.2);
      for (let i = 0; i < 5; i++) { const up = t > T("auctioned") + i * 0.08; who(out, 40 + i, FOLK(i + 6), 32.0 + i * 1.3, 7.2 + (i % 2) * 0.5, { expr: "grin", arms: { l: ["low", 1], r: [up ? "up" : "low", 1] }, extra: up ? hPad(3 + i * 4) : undefined, xk: up ? "p" + i : "", back: true }, YD); }
      wd(out, "SOLD!", "#c8202e", 35.5, 3.6, 3, (t - T("auctioned") - 0.2) * 3, 1.8); } });
  kick1(T("auctioned") + 0.2);
  // 29 …for children's charities.: top-down on the table: coins and hearts rain onto a FOR CHARITY tag
  const t29 = S("for children's");
  shot({ at: t29, ...day(), cam: (l) => ({ pos: A.p(TB[0], TB[1] + 2.0 - l * 0.35, TB[2] + 0.05), look: A.p(TB[0], TB[1], TB[2]), fov: 46, roll: 0.4 - l * 0.6 }), cInf: 0.8, focus: A.p(TB[0], TB[1], TB[2]), shadowR: 6, stage(t, out) {
      A.fx(out, "tagC", (p) => DR.label(p, "FOR CHARITY", "#c8202e"), TB[0], TB[1] + 0.012, TB[2], 0.8, 0.27, { cw: 768, ch: 256, kind: "basic", flat: true, rot: -0.1 });
      for (let i = 0; i < 9; i++) { const ph = clamp01((t - t29) * 1.6 - hh(i, 2) * 0.6); A.fx(out, i % 3 ? "coin" : "heart", (p) => (i % 3 ? K.drawCoin(p.g) : DR.heart(p)), TB[0] + (hh(i, 3) - 0.5) * 0.9, TB[1] + 0.02 + (1 - ph) * 0.8 + i * 0.001, TB[2] + (hh(i, 4) - 0.5) * 0.6, 0.16, 0.16, { cw: 256, ch: 256, kind: "lit", flat: true, rot: i + (1 - ph) * 4 }); } } });
  // 30 Then he visits parliament.: drone glide toward the round Beehive: the shorn sheep in his little red coat trots up the forecourt
  const t30 = S("Then he visits");
  shot({ at: t30, ...day(), cam: tc([PX - 14, 7, 68], [PX - 2, 6, 20], [PX - 8, 3.6, 54], [PX - 2, 4.5, 20], 52, 1.6), cInf: 0.3, focus: A.p(PX, 5, 20), shadowR: 60, stage(t, out) { const l = t - t30;
      sheep(out, PX - 2, 44 - 3 * l, { wool: 0.3, jacket: false, face: "proud", k: t * 2.4 }, PV, 2.4); walker(out, 3, FARMER, PX - 4, 44.6 - 3 * l, t, [0, -1], { expr: "proud", arms: { l: ["low", 1], r: ["low", 1] } }, PV);
      A.fx(out, "pflag", (p) => DR.label(p, "PARLIAMENT", "#1c3a8a"), PX - 2, 14, 24, 12, 4.0, { cw: 768, ch: 256, kind: "basic", bb: true }); } });
  // 31 To meet the Prime Minister.: low hero angle on the Beehive steps: the Prime Minister bends to shake his hoof, photographers flash
  const t31 = S("To meet");
  shot({ at: t31, ...day(), cam: tc([PX + 1.8, 0.55, 31.5], [PX + 0.2, 2.0, 23], [PX + 1.4, 0.6, 30.2], [PX + 0.2, 2.1, 23], 50, 1.5), cInf: 0.6, focus: A.p(PX, 1.4, 25.2), shadowR: 14, stage(t, out) {
      sheep(out, PX + 0.9, 25.3, { wool: 0.3, face: "happy", flip: true }, PV, 2.2); who(out, 5, PM, PX - 0.6, 25.1, { expr: "laugh", arms: { l: ["low", 1], r: ["out", 1] }, view: [1, 0.3] }, PV);
      lab(out, "PRIME MINISTER", "#1c2a4a", PX + 0.2, 2.75, 25.6, (t - T("Prime")) * 3, 1.7); flashes(out, t, PX, 1.6, 27, 5, 6); } });
  kick1(T("Minister"));
  // 32 A sheep.: tracking alongside the sheep trotting past a line of stunned politicians; BAA!
  const t32 = S("sheep", T("Minister"));
  shot({ at: t32, ...day(), cam: (l) => ({ pos: A.p(PX - 6 + 2.0 * l, 1.0, 34), look: A.p(PX - 3.6 + 2.0 * l, 1.0, 28), fov: 50, roll: 0 }), cInf: 0.6, focus: A.p(PX - 3.5, 1.0, 28.5), shadowR: 14, stage(t, out) { const l = t - t32;
      sheep(out, PX - 4.4 + 2.2 * l, 29.4, { wool: 0.3, face: "proud", k: t * 2.6 }, PV, 2.2);
      for (let i = 0; i < 5; i++) who(out, 50 + i, MP(i), PX - 7 + i * 1.6, 27.0, { expr: i % 2 ? "shock" : "annoyed", arms: i % 2 ? { l: ["face", 1], r: ["low", 1] } : { l: ["hips", 1], r: ["hips", 1] } }, PV);
      mk(out, "BAA!", PX - 3.6 + 2.2 * l, 2.3, 29.4, (t - T("sheep", T("Minister"))) * 3, 0.8, "#ffd23a"); } });
  // 33 In parliament.: drone orbit around the Beehive, tiny sheep on the steps, confetti of paper
  const t33 = S("In parliament");
  shot({ at: t33, ...day(), cam: orbit([PX, 0, 0], 70, 26, 0.5, -0.4, 14, 50), cInf: 0.2, focus: A.p(PX, 10, 0), shadowR: 90, stage(t, out) {
      sheep(out, PX, 26, { wool: 0.3, face: "proud" }, PV, 3.0); lab(out, "BAA-LIAMENT", "#1c3a8a", PX, 52, 0, (t - T("parliament", t32)) * 3, 26); } });
  // 34 He even gets his own books.: top-down: books flutter down onto the table and stack up
  const t34 = S("He even");
  shot({ at: t34, ...day(), cam: (l) => ({ pos: A.p(TB[0] - 0.05, TB[1] + 1.9 - l * 0.3, TB[2] + 0.35), look: A.p(TB[0], TB[1], TB[2]), fov: 48, roll: -0.3 + l * 0.4 }), cInf: 0.8, focus: A.p(TB[0], TB[1], TB[2]), shadowR: 6, stage(t, out) {
      const C = ["#2a7ac0", "#c8303a", "#2f8a3a", "#e8a02a"]; for (let i = 0; i < 4; i++) { const ph = clamp01((t - t34) * 2.4 - i * 0.45); if (ph <= 0) continue; A.fx(out, "book" + i, (p) => K.drawBook(p.g, C[i]), TB[0] + (i - 1.5) * 0.36, TB[1] + 0.02 + i * 0.002 + (1 - ph) * 0.7, TB[2] + (i % 2 ? 0.08 : -0.08), 0.34, 0.45, { cw: 384, ch: 512, kind: "lit", flat: true, rot: (i - 1.5) * 0.2 + (1 - ph) * 3 }); }
      mk(out, "BOOKS!", TB[0], TB[1] + 0.35, TB[2] + 0.3, (t - T("books")) * 3, 0.32, "#ffd23a"); } });
  kick1(T("books"));
  // 35 But wait…: stylized stinger: drama rays spin behind the shorn sheep raising one eyebrow
  const t35 = S("But wait");
  const sting = (key, face) => ({ ...day(), cam: (l) => ({ pos: A.p(PX + 300, 2001.4, 6 - l * 0.8), look: A.p(PX + 300, 2001.2, 0), fov: 44, roll: Math.sin(l * 2) * 0.03 }), cInf: 0, focus: A.p(PX + 300, 2001, 0), shadowR: 8, stage(t, out, c) {
      screenCard(out, c, "rays" + (Math.floor(t * 8) % 12), (p) => K.drawRays(p.g, Math.floor(t * 8) % 12 * 0.05), 8, 1024, 1820, "basic");
      sheep(out, PX + 300, 0, { wool: 0, face }, 2000.0, 2.4); } });
  shot({ at: t35, ...sting("w", "sly") }); kick1(T("wait"));
  // 36 …it gets weirder.: same stinger, WEIRDER slams
  const t36 = S("it gets weirder");
  shot({ at: t36, ...sting("x", "shock"), stage(t, out, c) { screenCard(out, c, "rays" + (Math.floor(t * 8) % 12), (p) => K.drawRays(p.g, Math.floor(t * 8) % 12 * 0.05, "#0a2a4a", "#1a5a8a"), 8, 1024, 1820, "basic");
      sheep(out, PX + 300, 0, { wool: 0, face: "shock" }, 2000.0, 2.4); wd(out, "WEIRDER!", "#7a4ab0", PX + 300, 2002.6, 0.3, (t - T("weirder")) * 3, 1.8); } });
  kick1(T("weirder"));
  // 37 Years later, they shear him again…: drone skimming the sea toward the iceberg; woolly again, the sheep and the shearer stand on top
  const t37 = S("Years later");
  shot({ at: t37, ...day(), cam: (l) => { const u = glide(clamp01(l / 1.7)); return { pos: A.p(IB[0] - 30 + 21 * u, 7.5 - 0.5 * u, IB[2] + 40 - 25 * u), look: A.p(IB[0], 4.5, IB[2]), fov: 50, roll: 0 }; }, cInf: 0.3, focus: A.p(IB[0], 4, IB[2]), shadowR: 30, stage(t, out) {
      sheep(out, IB[0] + 0.8, IB[2] + 1.0, { wool: 0.85, face: "neutral" }, IC, 2.4); who(out, 2, SHEARER, IB[0] - 1.2, IB[2] + 1.2, { expr: "grin", arms: { l: ["low", 1], r: ["up", 1] }, extra: hClip }, IC);
      for (let i = 0; i < 3; i++) gull(out, t, IB[0] - 8 + i * 6 + Math.sin(t + i) * 2, 9 + i, IB[2] + 6, i); } });
  // 38 On an iceberg.: water-level angle up at the iceberg towering out of the sea: ICEBERG?!
  const t38 = S("On an");
  shot({ at: t38, ...day(), cam: tc([IB[0] + 8, 2.6, IB[2] + 20], [IB[0], 5.2, IB[2]], [IB[0] + 6.4, 2.4, IB[2] + 17], [IB[0], 5.4, IB[2]], 52, 1.3), cInf: 0.4, focus: A.p(IB[0], 4.5, IB[2]), shadowR: 22, stage(t, out) {
      sheep(out, IB[0] + 0.8, IB[2] + 1.6, { wool: 0.85, face: "shock" }, IC, 2.4); who(out, 2, SHEARER, IB[0] - 1.2, IB[2] + 1.4, { expr: "grin", arms: { l: ["low", 1], r: ["up", 1] }, extra: hClip }, IC);
      wd(out, "ICEBERG?!", "#2a7ac0", IB[0], 8.8, IB[2] + 1, (t - T("iceberg")) * 3, 4.0); } });
  kick1(T("iceberg"));
  // 39 Floating in the ocean.: wide orbit around the iceberg, gulls circling, waves glinting
  const t39 = S("Floating");
  shot({ at: t39, ...day(), cam: orbit([IB[0], 0, IB[2]], 19, 8, 0.5, -0.5, 4.2, 50), cInf: 0.3, focus: A.p(IB[0], 4, IB[2]), shadowR: 30, stage(t, out) {
      sheep(out, IB[0] + 0.8, IB[2] + 1.6, { wool: 0.85, face: "sad" }, IC, 2.4); who(out, 2, SHEARER, IB[0] - 1.2, IB[2] + 1.4, { expr: "grin", arms: { l: ["low", 1], r: ["up", 1] }, extra: hClip }, IC);
      for (let i = 0; i < 4; i++) gull(out, t, IB[0] + Math.cos(t * 0.8 + i * 1.6) * 9, 10 + i * 0.8, IB[2] + Math.sin(t * 0.8 + i * 1.6) * 9, i, 1.2); } });
  // 40 Why an iceberg?: close on the sheep on the ice, head tilting, ? marks
  const t40 = S("Why an");
  shot({ at: t40, ...day(), cam: tc([IB[0] + 3.0, 5.4, IB[2] + 8.4], [IB[0] + 0.6, 5.2, IB[2] + 1.6], [IB[0] + 2.4, 5.3, IB[2] + 7.0], [IB[0] + 0.6, 5.2, IB[2] + 1.6], 44, 1.2), cInf: 0.8, focus: A.p(IB[0] + 0.8, 5, IB[2] + 1.6), shadowR: 8, stage(t, out) {
      sheep(out, IB[0] + 0.8, IB[2] + 1.6, { wool: 0.85, face: "confused", rot: Math.sin(t * 3) * 0.06 }, IC, 2.4); mk(out, "?", IB[0] + 0.2, 6.4, IB[2] + 1.6, (t - T("Why")) * 3, 0.6, "#ffd23a"); mk(out, "?!", IB[0] + 1.6, 6.6, IB[2] + 1.6, (t - T("iceberg", T("Why"))) * 3, 0.7, "#ff8a3a"); } });
  // 41 Honestly? No idea.: low angle on the ice: the shearer and the sheep both shrug; NO IDEA
  const t41 = S("Honestly");
  shot({ at: t41, ...day(), cam: tc([IB[0] - 0.5, 4.5, IB[2] + 7.0], [IB[0], 5.4, IB[2] + 1.4], [IB[0] - 0.2, 4.6, IB[2] + 6.0], [IB[0], 5.4, IB[2] + 1.4], 48, 1.5), cInf: 0.6, focus: A.p(IB[0], 5, IB[2] + 1.4), shadowR: 10, stage(t, out) {
      sheep(out, IB[0] + 0.9, IB[2] + 1.6, { wool: 0.85, face: "sly", flip: true }, IC, 2.4); who(out, 2, SHEARER, IB[0] - 0.9, IB[2] + 1.4, { expr: "nervous", arms: { l: ["shrug", 1], r: ["shrug", 1] } }, IC);
      wd(out, "NO IDEA!", "#5a5e66", IB[0], 7.4, IB[2] + 1.5, (t - T("No")) * 3, 2.2); } });
  kick1(T("idea"));
  // 42 And it all started because…: loop: back in front of the cave, the giant woolly sheep peeks out; ends on the hook framing
  const tL = S("And it all");
  shot({ at: tL, ...day(), cam: tc([-29.5, 2.2, -10.0], [-27.5, 1.5, -22.5], [-25.6, 0.75, -13.4], [-27.0, 1.7, -22.5], 54, END - tL), cInf: 0.6, focus: A.p(-26.5, 1.2, -21.6), shadowR: 16, stage(t, out) { const u = clamp01((t - tL) / (END - tL));
      sheep(out, lerp(-25.6, -27.6, u), lerp(-23.2, -21.6, u), { wool: 1, dirt: true, face: "sly", k: t * 1.6 }, G);
      walker(out, 2, SHEARER, lerp(-33, -30.0, u), -21.2, t, [1, 0], { stride: 1.2, expr: "sly", arms: { l: ["low", 1], r: ["out", 1] } }, G); } });
  SHOTS = D.map((s, i) => ({ ...s, a: s.a ?? s.at, b: i + 1 < D.length ? (D[i + 1].a ?? D[i + 1].at) : END + 0.01 }));
  SHOTS.forEach((s, i) => { const base = s.cam, ph = (s.loop ? 0 : (s.at ?? s.a ?? 0)) * 1.7, w = 0.004, dur = s.b - s.a; s.cam = (l0, ...r) => { const l = s.loop ? Math.max(0, dur - l0 - 1 / FPS) : l0, c = base(l, ...r);
    return { ...c, pos: [c.pos[0] + w * Math.sin(l * 1.1 + ph), c.pos[1] + w * 0.7 * Math.sin(l * 1.6 + ph * 2), c.pos[2] + w * Math.sin(l * 0.9 + ph * 3)] }; }; });
  SHOTS.forEach((s, i) => { s.id = i + 1; const c = s.cam(0.3); const fx2 = c.look[0] - c.pos[0], fz2 = c.look[2] - c.pos[2], n = Math.hypot(fx2, fz2) || 1; s.fwd = [fx2 / n, fz2 / n]; });
}

export const shotAt = (t) => SHOTS.find((s) => t >= s.a && t < s.b) ?? SHOTS[SHOTS.length - 1];
export function frameState(f) {
  const thumb = f < 0; if (thumb && !THUMB) THUMB = thumbShot();
  const t = thumb ? 2.9 : f / FPS, s = thumb ? THUMB : shotAt(t), local = t - s.a, c = s.cam(local);
  const k = s.kicks && s.kicks.length ? kick(t, s.kicks) : 0;
  if (k) { c.look = [c.look[0] + k * 8, c.look[1] - k * 6, c.look[2]]; c.roll = (c.roll ?? 0) + k; }
  const out = { places: [], fx: [], veh: [], props: { ...(s.props || {}) } };
  CAM = c; if (s.stage) s.stage(t, out, c);
  out.places = out.places.filter((pl) => Math.hypot(pl.x - c.pos[0], pl.z - c.pos[2]) > 0.6 || pl.keep);
  return {
    f, t, shot: s.id, light: s.light, grade: s.grade, cam: c, focus: s.focus, cInf: s.cInf ?? 0, props: out.props, veh: out.veh,
    sunK: s.sunK, sunAz: s.sunAz, sunEl: s.sunEl, fwd: s.fwd, fogNear: s.fogNear, fogFar: s.fogFar, shadowR: s.shadowR, near: s.near,
    places: out.places, fx: out.fx, flash: s.flash ? s.flash(t) : 0, fade: 0,
  };
}
