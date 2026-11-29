// Shot plan for "He Faked His Death to Watch His Own Funeral" (vertical 1080x1920), timed to voice/words.json. Captions are burned later.
// Facts (SCRIPT.md sources): "Lord" Timothy Dexter of Newburyport: bought worthless Continental currency that was redeemed, coal to Newcastle sold
// during a miners' strike, warming pans sold to the West Indies molasses trade, wool mittens bought for Siberia, stray cats vs rats, "Lord", 40 wooden
// statues incl. himself, a mock wake (~3,000 people), "A Pickle for the Knowing Ones" without punctuation + a page of stops "peper and solt it as they plese".
// Every main location is the real 3D DEX set in world.js (High Street, statue yard, mansion, wharf + ship, island dock), moving camera in every shot.
import * as K from "./draw_dex.js";
import { DEX } from "./world.js";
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
const { txt, poly, hh, R, E } = K;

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
const HAIR = ["#c89a4a", "#2a201a", "#8a5a32", "#3a2a1a", "#e8d08a", "#6a3a1a"];
const LORD = { jacket: "#6a2a8a", pants: "#efe6cc", boots: INK, hat: "bicorne", cap: "#1d1b24", trim: "#e8c45a", cockade: "#1d1b24", buttons: "#e8c45a", hair: "#f0ece4", skin: "#f2d2b6", build: "stout" };
const LORDW = { ...LORD, hat: "hair" };
const MOURN = (v) => v % 2 ? { jacket: "#2a2a32", pants: "#2a2a32", boots: INK, hat: "bonnet", cap: "#2a2a32", dress: "#2a2a32", hair: HAIR[v % 6], skin: SKIN[v % 6], build: "adult" }
  : { jacket: "#2a2a32", pants: "#2a2a32", boots: INK, hat: "tophat", cap: "#1d1b24", hair: HAIR[v % 6], skin: SKIN[v % 6], build: "adult" };
const FOLK = (v) => v % 3 === 1 ? { jacket: ["#c8503a", "#6a9a4a", "#5a8fc2"][v % 3], pants: "#3a3a48", boots: INK, hat: "bonnet", cap: "#f2e6c8", dress: ["#d9a441", "#c25a7a", "#5a8fc2", "#6a9a4a"][v % 4], hair: HAIR[v % 6], skin: SKIN[v % 6], build: "adult" }
  : { jacket: ["#3a5a8a", "#7a3a2a", "#2f5a46", "#8a6a3a", "#4a4a6a"][v % 5], pants: ["#e8dcc0", "#3a3a48", "#5a4a3a"][v % 3], boots: INK, hat: "tophat", cap: ["#1d1b24", "#4a3a2a"][v % 2], hair: HAIR[v % 6], skin: SKIN[v % 6], build: "adult" };
const RIVAL = (v) => ({ jacket: ["#1d3a2a", "#3a1d2a"][v % 2], pants: "#1d1b24", boots: INK, hat: "tophat", cap: "#1d1b24", trim: "#c8c8c8", buttons: "#d8d8d8", hair: ["#2a201a", "#8a8a90"][v % 2], moustache: ["#2a201a", "#8a8a90"][v % 2], skin: SKIN[v % 3], build: v % 2 ? "stout" : "adult" });
const MINER = (v) => ({ jacket: "#4a4a50", pants: "#3a3a40", boots: INK, hat: "cap", cap: "#26262c", hair: HAIR[v % 6], skin: ["#c8a88a", "#b8987a", "#d0b090"][v % 3], build: "adult" });
const TRADER = (v) => ({ jacket: ["#c8a040", "#3a6a8a", "#8a3a3a"][v % 3], pants: "#efe6cc", boots: INK, hat: "fedora", cap: ["#e8dcb0", "#4a3a2a"][v % 2], hair: HAIR[v % 6], skin: SKIN[(v + 2) % 6], build: "adult" });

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
  const A = at(DEX);
  const G = 0.14, SW = 0.17, WH = 0.30, YD = 0.12, SAND = 0.10, PORCH = 0.5, TBL = [42.5, 1.25, 32.6], CR = [16, 1.31, -3];
  const day = (o = {}) => ({ light: "day", sunAz: 200, sunEl: 50, fogFar: 2500, ...o });
  const gold = (o = {}) => ({ light: "golden", sunAz: 160, sunEl: 28, fogFar: 2500, ...o });
  const tc = (p0, l0, p1, l1, fov = 50, dur = 2.0) => push(A.p(...p0), A.p(...l0), A.p(...p1), A.p(...l1), fov, dur);
  const lin = (p0, v, l0, fov = 50, vl = v) => (l) => ({ pos: A.p(p0[0] + v[0] * l, p0[1] + v[1] * l, p0[2] + v[2] * l), look: A.p(l0[0] + vl[0] * l, l0[1] + vl[1] * l, l0[2] + vl[2] * l), fov, roll: 0 });
  const orbit = (c, r, y, a0, da, ly, fov = 50) => (l) => { const a = a0 + da * l; return { pos: A.p(c[0] + Math.sin(a) * r, y, c[2] + Math.cos(a) * r), look: A.p(c[0], ly, c[2]), fov, roll: 0 }; };
  const topd = (C, h0, dh, r0, dr) => (l) => ({ pos: A.p(C[0], C[1] + h0 - l * dh, C[2] + 0.3), look: A.p(C[0], C[1], C[2]), fov: 50, roll: r0 + l * dr });
  const mk = (out, s, x, y, z, u, size = 0.4, col) => { if (u <= 0) return; const k = smooth(u * 4); A.fx(out, "mark" + s + (col || ""), (p) => DR.mark(p, s, col), x, y, z, size * k, size * k, { cw: 256, ch: 256, kind: "basic", bb: true }); };
  const wd = (out, s, col, x, y, z, u, w = 1.0) => { if (u <= 0 || u > 1.6) return; const k = Math.round(Math.min(1, u) * 6); A.fx(out, "word" + s + k, (p) => DR.word(p, s, col, k / 6), x, y, z, w, w / 2, { cw: 512, ch: 256, kind: "basic", bb: true }); };
  const bd = (out, key, n, label, col, x, y, z, u, w = 1.6) => { if (u <= 0) return; const k = Math.round(smooth(u * 3) * 8) / 8; A.fx(out, key + k, (p) => DR.numBoard(p, n, label, col), x, y + (1 - k) * 0.15, z, w * (0.6 + 0.4 * k), w * 0.5 * (0.6 + 0.4 * k), { cw: 1024, ch: 512, kind: "basic", bb: true }); };
  const lab = (out, s, col, x, y, z, u, w = 1.0) => { if (u <= 0) return; const k = Math.round(smooth(u * 4) * 8) / 8; A.fx(out, "lab" + s + k, (p) => DR.label(p, s, col), x, y, z, w * k, w / 3 * k, { cw: 768, ch: 256, kind: "basic", bb: true }); };
  const bub = (out, key, s, col, x, y, z, u, w = 1.0) => { if (u <= 0) return; const k = Math.round(smooth(u * 4) * 8) / 8; A.fx(out, key + s + k, (p) => drawBubble(p.g, s, col), x, y, z, w * k, w * 0.5 * k, { cw: 768, ch: 384, kind: "basic", bb: true }); };
  const sparkle = (out, t, x, y, z, s = 0.25, n = 3) => { for (let i = 0; i < n; i++) { const ph = (t * 2.2 + i / n) % 1, k = Math.sin(ph * Math.PI); if (k > 0.05) A.fx(out, "spark", (p) => DR.spark(p), x + Math.cos(i * 2.1) * s * 1.6, y + Math.sin(i * 2.7) * s * 1.2, z + 0.05, s * k, s * k, { cw: 256, ch: 256, kind: "basic", rot: t * 2, bb: true }); } };
  const tears = (out, t, x, y, z, n = 2) => { for (let i = 0; i < n; i++) { const ph = (t * 1.8 + i / n) % 1; A.fx(out, "sweat", (p) => DR.sweat(p), x + (i ? 0.09 : -0.09), y - ph * 0.3, z + 0.05, 0.07, 0.07, { cw: 128, ch: 128, kind: "basic", bb: true }); } };
  const sweat = (out, t, x, y, z, n = 3) => { for (let i = 0; i < n; i++) { const ph = (t * 1.6 + i / n) % 1; A.fx(out, "sweat", (p) => DR.sweat(p), x + (i - 1) * 0.16 + ph * 0.05 * (i - 1), y - ph * 0.25, z, 0.08, 0.08, { cw: 128, ch: 128, kind: "basic", bb: true }); } };
  const confetti = (out, t, x, y, z, w = 4, h = 5) => { const k = Math.floor(t * 12) % 24; A.fx(out, "conf" + k, (p) => DR.confetti(p, k), x, y, z, w, h, { cw: 512, ch: 640, kind: "basic", bb: true }); };
  const coins = (out, t, x, y, z, n = 10, spread = 1.4, h = 2.2) => { for (let i = 0; i < n; i++) { const ph = (t * 0.9 + hh(i, 7)) % 1; A.fx(out, "coin", (p) => K.drawCoin(p.g), x + (hh(i, 3) - 0.5) * spread, y + h * (1 - ph), z + (hh(i, 4) - 0.5) * 0.4, 0.16, 0.16, { cw: 256, ch: 256, kind: "basic", bb: true, rot: t * 6 + i }); } };
  const snow = (out, t, x, y, z, w = 5, h = 6) => { const k = Math.floor(t * 12) % 48; A.fx(out, "snow" + k, (p) => K.drawSnow(p.g, k), x, y, z, w, h, { cw: 512, ch: 640, kind: "basic", bb: true }); };
  const who = (out, id, o, x, z, opt = {}, y = G) => A.ppl(out, id, { ...o, xk: opt.xk || "" }, x, z, { keep: true, expr: opt.expr ?? "neutral", arms: opt.arms, headTilt: opt.headTilt ?? 0, tilt: opt.tilt ?? 0, extra: opt.extra, extraSide: opt.extraSide, view: opt.view, dir: opt.dir, mode: opt.mode ?? "stand", phase: opt.phase, stride: opt.stride, backView: opt.back, scale: opt.s ?? 1 }, y);
  const walker = (out, id, o, x, z, t, dir, opt = {}, y = G) => who(out, id, o, x, z, { mode: "march", stride: 1.0, phase: (t * 1.8 + id * 0.37) % 1, dir, ...opt }, y);
  const cane = XL.hold(K.drawCane, 128, 512, "l", 0.9, 0, 40);
  const lord = (out, x, z, opt = {}, y = G) => who(out, 1, opt.wig ? LORDW : LORD, x, z, { extra: opt.noCane ? opt.extra : cane, extraSide: "l", ...opt }, y);
  // the yard: 40 statue columns (top y 2.6), Dexter's own statue on the column at x 37.8 z 20
  const COLX = [25.4, 28.5, 31.6, 34.7, 37.8, 42.1, 45.2, 48.3, 51.4, 54.5], COLZ = [20, 23.5, 27, 30.5];
  const statues = (out, t, sel = () => true) => { let i = 0; for (const z of COLZ) for (const x of COLX) { const self = x === 37.8 && z === 20; if (sel(x, z)) A.fx(out, self ? "stSelf" : "st" + (i % 6), (p) => K.drawStatue(p.g, i % 6, { self }), x, 2.6 + (self ? 0.85 : 0.7), z, self ? 0.85 : 0.7, self ? 1.7 : 1.4, { cw: 384, ch: 768, kind: "lit", bb: true }); i++; } };
  const board = (out, key, a, b, x, y, z, w, nrm = [0, 0, -1]) => A.fx(out, "bd" + key, (p) => K.drawBoard(p.g, a, b), x, y, z, w, w / 2, { cw: 768, ch: 384, kind: "lit", normal: nrm });
  const town = (out, t) => { statues(out, t); };
  const wharfSet = (out) => { board(out, "nc", "NEWCASTLE", "COAL WHARF", -31, 5.4, -4.9, 4.0, [0, 0, 1]); };
  const coffin = (out, t, x = 39.3, z = 12.4, o = {}) => A.fx(out, "cof" + (o.open ? Math.round(o.open * 6) : 0), (p) => K.drawCoffin(p.g, o), x, G + 0.47, z, 2.2, 0.92, { cw: 768, ch: 320, kind: "lit", bb: true });
  const mourners = (out, t, n = 10, zs = [12.8, 14.2], x0 = 34.6, x1 = 45.4, gap = 2.0) => { let i = 0; for (const z of zs) for (let x = x0; x <= x1; x += 1.05, i++) { if (Math.abs(x - 40) < gap) continue; if (i >= n * 2) break; const id = 20 + i; who(out, id, MOURN(i), x + hh(i, 2) * 0.3, z + hh(i, 3) * 0.4, { expr: i % 3 ? "sad" : "pained", arms: { l: ["low", 1], r: [i % 2 ? "face" : "low", 1] }, headTilt: Math.sin(t * 3 + i) * 5 }, z > 14 ? SW : G); if (i % 2 === 0) tears(out, t, x + hh(i, 2) * 0.3, 1.55, z + hh(i, 3) * 0.4 + 0.1); } };
  const cats = (out, t, x, z, n = 3, y = WH, dir = 1) => { for (let i = 0; i < n; i++) { const k = q8(t * 2.4 + i * 0.3), xx = x + dir * (i * 0.8 + ((t * 2.2) % 0.01)); A.fx(out, "cat" + k + (dir < 0 ? "L" : ""), (p) => K.drawCat(p.g, { pose: "stand", k, face: "annoyed", flip: dir < 0 }), xx, y + 0.22, z + i * 0.35, 0.66, 0.44, { cw: 768, ch: 512, kind: "lit", bb: true }); } };
  const rats = (out, t, x, z, n = 4, y = WH, vx = 1.6, t0 = 0) => { for (let i = 0; i < n; i++) { const xx = x + vx * (t - t0) + i * 0.55 + hh(i, 2) * 0.3, hop = Math.abs(Math.sin(t * 14 + i)) * 0.06; A.fx(out, "rat", (p) => K.drawRat(p.g), xx, y + 0.16 + hop, z + (hh(i, 5) - 0.5) * 1.2, 0.32, 0.32, { cw: 512, ch: 512, kind: "lit", bb: true }); } };
  const q8 = (x) => Math.round((((x % 1) + 1) % 1) * 8) / 8;
  const crate = (out, key, label, x, y, z, s = 0.8, o = {}) => A.fx(out, "cr" + key, (p) => K.drawCrate(p.g, label, o), x, y + s / 2, z, s, s, { cw: 512, ch: 512, kind: "lit", bb: true, rot: o.rot ?? 0 });
  const pan = (out, x, y, z, w = 0.9, rot = 0, o = {}) => A.fx(out, "pan" + (o.mol ? "m" : ""), (p) => K.drawPan(p.g, o), x, y, z, w, w / 3, { cw: 768, ch: 256, kind: "lit", bb: true, rot });

  // ---------------- hero (shot 1 + loop): low tracking shot along High Street past the mourners and the coffin; Dexter peeks from behind his own statue ----------------
  const heroCam = (l) => ({ pos: A.p(36.6 + 0.8 * l, 1.0, 8.0 + 0.6 * l), look: A.p(38.2 + 0.1 * l, 1.5, 20), fov: 50, roll: 0 });
  const heroStage = (l, t, out) => { town(out, t); coffin(out, t, 37.0, 12.3); mourners(out, t, 9, [12.8, 14.2], 33.4, 46.6, 3.2);
    for (const [i, x, z] of [[0, 35.7, 13.1], [1, 38.9, 13.3]]) { who(out, 90 + i, MOURN(i), x, z, { expr: "pained", arms: { l: ["face", 1], r: ["face", 1] }, headTilt: Math.sin(t * 7 + i) * 7 }); tears(out, t, x, 1.6, z + 0.1, 3); }
    lord(out, 38.35, 20.2, { expr: "sly", arms: { l: ["low", 1], r: ["face", 1] }, headTilt: 8 + Math.sin(t * 5) * 4, noCane: true }, YD); };
  // 1 He faked his own death…
  shot({ a: 0, ...day(), cam: heroCam, cInf: 0.8, focus: A.p(39, 1.2, 14), shadowR: 18, stage(t, out) { heroStage(t, t, out); mk(out, "?!", 39.1, 2.3, 19.8, (t - T("death")) * 3, 0.45, "#ffd23a"); } });
  kick1(0.12); kick1(T("death"));
  // 2 …to watch his funeral.: inside the yard, close on Dexter peeking round his statue's column, sly grin; the crowd sobs beyond the fence
  const t2 = S("to watch");
  shot({ at: t2, ...day(), cam: tc([39.7, 1.55, 17.9], [38.2, 1.45, 20.3], [39.3, 1.5, 18.4], [38.2, 1.45, 20.3], 46, 1.5), cInf: 1.2, focus: A.p(38.3, 1.4, 20.2), shadowR: 10,
    stage(t, out) { town(out, t); lord(out, 38.35, 20.2, { expr: t > T("funeral") ? "grin" : "sly", arms: { l: ["low", 1], r: ["face", 1] }, headTilt: Math.sin(t * 6) * 6, noCane: true }, YD); coffin(out, t); mourners(out, t, 9);
      mk(out, "HEE HEE", 38.9, 2.25, 20.3, (t - T("funeral")) * 3, 0.55, "#ffd23a"); } });
  kick1(T("funeral"));
  // 3 About three thousand people showed up.: drone rises over High Street, the street packed with mourners
  const t3 = S("About three");
  shot({ at: t3, ...day(), cam: tc([40, 2.5, 1.5], [40, 0.6, 12], [44, 11, -4], [40, 0.4, 12], 50, 2.4), cInf: 0.5, focus: A.p(40, 1, 12), shadowR: 40,
    stage(t, out) { town(out, t); coffin(out, t); let i = 0; for (const z of [7.2, 8.4, 9.6, 10.8, 12.8, 14.2, 15.4]) for (let x = 30; x <= 50; x += 1.1, i++) { if (Math.abs(x - 40) < 1.6 && z > 11 && z < 14) continue; who(out, 200 + i, MOURN(i), x + hh(i, 2) * 0.4, z + hh(i, 3) * 0.3, { expr: "sad", arms: { l: ["low", 1], r: [i % 3 ? "low" : "face", 1] }, headTilt: Math.sin(t * 3 + i) * 5 }, z > 14 ? SW : G); }
      bd(out, "b3k", "3,000", "MOURNERS", "#2a2a36", 40, 4.2, 11, (t - T("thousand")) * 3, 3.6); } });
  kick1(T("thousand"));
  // 4 Because this guy got rich…: crane down from the cupola to Dexter on his lawn, coins rain on him
  const t4 = S("Because this");
  shot({ at: t4, ...day(), cam: tc([43, 6.5, 24], [40, 1.4, 31], [41.8, 1.4, 26.4], [40, 1.4, 30.2], 50, 1.6), cInf: 1.0, focus: A.p(40, 1.3, 30.4), shadowR: 14,
    stage(t, out) { town(out, t); const r = t > T("rich"); lord(out, 40, 30.4, { expr: r ? "grin" : "smile", arms: r ? { l: ["up", 1], r: ["up", 1] } : { l: ["low", 1], r: ["hips", 1] }, noCane: r }, YD); if (r) { coins(out, t, 40, 1.0, 30.6, 14, 2.2, 2.4); wd(out, "RICH!", "#c8a020", 40, 2.6, 30.8, (t - T("rich")) * 3, 1.1); } } });
  kick1(T("rich"));
  // 5 …by being dumb.: low on the lawn: he walks backwards admiring his money and bonks into a column, stars
  const t5 = S("by being");
  shot({ at: t5, ...day(), cam: lin([40.6, 0.5, 26.8], [-0.35, 0.05, 0], [39.0, 1.3, 23.6], 46, [-0.35, 0, 0]), cInf: 1.1, focus: A.p(39, 1.2, 23.5), shadowR: 10,
    stage(t, out) { town(out, t); const l = t - t5, hit = t > T("dumb"); const x = hit ? 38.2 : 39.6 - l * 1.0;
      lord(out, x, 23.6, { expr: hit ? "dazed" : "grin", arms: { l: ["low", 1], r: [hit ? "head" : "hold", 1] }, headTilt: hit ? Math.sin(t * 10) * 10 : 0, extra: hit ? undefined : XL.hold((g) => K.drawMoney(g), 768, 384, "r", 1.2), extraSide: "r", noCane: true }, YD);
      if (hit) { mk(out, "BONK!", 38.0, 2.3, 23.7, (t - T("dumb")) * 3, 0.6, "#ffffff"); sparkle(out, t, 38.2, 2.0, 23.8, 0.25, 4); } } });
  kick1(T("dumb"));
  // 6 He bought money everybody called worthless.: tracking along the street: townsfolk laugh and dump bundles of paper money on him
  const t6 = S("He bought");
  shot({ at: t6, ...day(), cam: lin([6, 1.3, 7.0], [0.7, 0, 0], [3, 1.2, 12], 48), cInf: 0.8, focus: A.p(4, 1.2, 12), shadowR: 16,
    stage(t, out) { const l = t - t6; lord(out, 4 + l * 0.7, 11.8, { expr: "grin", arms: { l: ["hold", 1], r: ["hold", 1] }, extra: XL.hold((g) => K.drawMoney(g), 768, 384, "r", 1.4), extraSide: "r", noCane: true });
      for (let i = 0; i < 5; i++) who(out, 40 + i, FOLK(i), 1.4 + i * 1.3 + l * 0.7 * (i % 2), 13.2 + (i % 2) * 1.2, { expr: "laugh", arms: { l: ["low", 1], r: ["point", 1] }, headTilt: Math.sin(t * 9 + i) * 8 }, (i % 2) ? SW : G);
      for (let i = 0; i < 4; i++) { const ph = (l * 1.1 + i / 4) % 1; A.fx(out, "note", (p) => K.drawMoney(p.g), 4 + l * 0.7 + (hh(i, 2) - 0.5) * 1.4, 2.6 - ph * 2.0, 12 + hh(i, 3), 0.42, 0.21, { cw: 768, ch: 384, kind: "lit", bb: true, rot: ph * 5 + i }); }
      mk(out, "HA HA!", 2.6 + l * 0.7, 2.4, 13.4, (t - T("everybody")) * 3, 0.6, "#ffd23a"); } });
  // 7 …worthless.: top-down on a crate lid: the note gets a red WORTHLESS stamp
  const t7 = S("worthless");
  shot({ at: t7, ...day(), cam: topd(CR, 1.3, 0.25, 0.3, -0.3), cInf: 1.2, focus: A.p(...CR), shadowR: 6, near: 0.05,
    stage(t, out) { const u = clamp01((t - T("worthless")) * 3); A.fx(out, "nW" + Math.round(u * 6), (p) => K.drawMoney(p.g, { stamp: "WORTHLESS", u }), CR[0], CR[1] + 0.01, CR[2], 0.8, 0.4, { cw: 768, ch: 384, kind: "lit", flat: true }); } });
  kick1(T("worthless") + 0.1);
  // 8 Then the government paid it back.: same note, a green PAID stamp slams over it, coins pour onto the lid
  const t8 = S("Then the");
  shot({ at: t8, ...day(), cam: topd(CR, 1.1, -0.2, -0.2, 0.3), cInf: 1.2, focus: A.p(...CR), shadowR: 6, near: 0.05,
    stage(t, out) { const u = clamp01((t - T("paid")) * 3); A.fx(out, "nP" + Math.round(u * 6), (p) => K.drawMoney(p.g, { stamp: u > 0 ? "PAID!" : "WORTHLESS", u: u > 0 ? u : 1 }), CR[0], CR[1] + 0.01, CR[2], 0.8, 0.4, { cw: 768, ch: 384, kind: "lit", flat: true });
      const n = Math.floor(clamp01((t - T("back")) * 1.5) * 10); for (let i = 0; i < n; i++) A.fx(out, "coinF", (p) => K.drawCoin(p.g), CR[0] + (hh(i, 2) - 0.5) * 0.7, CR[1] + 0.02 + i * 0.001, CR[2] + (hh(i, 3) - 0.5) * 0.4, 0.13, 0.13, { cw: 256, ch: 256, kind: "lit", flat: true }); } });
  kick1(T("paid"));
  // 9 Jackpot.: low hero angle, Dexter on a stack of crates, coins fountain, JACKPOT board
  const t9 = S("Jackpot");
  shot({ at: t9, ...day(), cam: orbit([14.4, 0, -3.4], 2.8, 0.55, -0.3, -0.4, 1.6, 50), cInf: 1.0, focus: A.p(14.4, 1.5, -3.4), shadowR: 10,
    stage(t, out) { lord(out, 14.4, -3.4, { expr: "laugh", arms: { l: ["up", 1], r: ["up", 1] }, noCane: true }, WH); coins(out, t, 14.4, 0.6, -3.3, 16, 2.6, 2.6); confetti(out, t, 14.4, 1.8, -3.1, 3, 3.6);
      bd(out, "bjp", "JACKPOT!", "", "#c8a020", 14.4, 2.75, -3.2, (t - T("Jackpot")) * 3, 1.8); } });
  kick1(T("Jackpot"));
  // 10 Someone joked, "Send coal…": tracking along the wharf: two rival merchants snicker, speech bubble
  const t10 = S("Someone joked");
  shot({ at: t10, ...day(), cam: lin([-8, 1.5, 2.2], [0.8, 0, 0], [-10, 1.5, -4], 48), cInf: 0.9, focus: A.p(-10, 1.5, -4), shadowR: 14,
    stage(t, out) { const l = t - t10; wharfSet(out); who(out, 50, RIVAL(0), -10.6 + l * 0.8, -4.2, { expr: "laugh", arms: { l: ["hips", 1], r: ["point", 1] }, headTilt: Math.sin(t * 8) * 8 }, WH); who(out, 51, RIVAL(1), -9.4 + l * 0.8, -4.6, { expr: "sly", arms: { l: ["low", 1], r: ["face", 1] } }, WH);
      bub(out, "bc", "SEND COAL!", "#2a2a36", -9.6 + l * 0.8, 2.75, -4.0, (t - T("Send")) * 3, 1.5); } });
  // 11 …to a coal town.: drone over the coal wharf with its heaps and brick warehouses, NEWCASTLE sign
  const t11 = S("to a coal");
  shot({ at: t11, ...gold(), cam: tc([-18, 9, 8], [-31, 1.5, -5], [-22, 6, 4.5], [-31, 2.5, -5], 50, 1.6), cInf: 0.5, focus: A.p(-31, 3, -5), shadowR: 30,
    stage(t, out) { wharfSet(out); for (let i = 0; i < 6; i++) walker(out, 60 + i, MINER(i), -36 + ((t - t11) * 1.0 + i * 1.6) % 10, -1.2 - (i % 2) * 1.0, t, [1, 0], { expr: "neutral" }, WH);
      lab(out, "COAL TOWN", "#2a2a36", -28, 4.0, -2.0, (t - T("town")) * 3, 2.4); } });
  kick1(T("town"));
  // 12 He did.: orbit around Dexter proudly sitting on a COAL crate, thumbs up
  const t12 = S("He did");
  shot({ at: t12, ...gold(), cam: orbit([-26, 0, 0.0], 2.6, 1.1, -0.5, 0.5, 1.2, 48), cInf: 1.0, focus: A.p(-26, 1.2, 0), shadowR: 10,
    stage(t, out) { wharfSet(out); crate(out, "coal", "COAL", -25.4, WH, 0.1, 0.9); crate(out, "coal2", "COAL", -26.6, WH, -0.3, 0.9); lord(out, -26, 0.4, { expr: "proud", arms: { l: ["low", 1], r: ["up", 1] } }, WH); mk(out, "DID IT!", -26, 2.6, 0.5, (t - T("did")) * 3, 0.6, "#ffd23a"); } });
  kick1(T("did"));
  // 13 The miners went on strike.: tracking alongside miners marching with STRIKE placards past the coal heaps
  const t13 = S("The miners");
  shot({ at: t13, ...gold(), cam: lin([-37, 0.9, 3.6], [1.3, 0, 0], [-35, 1.3, -1.2], 48), cInf: 0.9, focus: A.p(-35, 1.3, -1.2), shadowR: 14,
    stage(t, out) { wharfSet(out); const l = t - t13; for (let i = 0; i < 6; i++) { const x = -38.5 + l * 1.3 + i * 1.1, z = -1.0 - (i % 2) * 0.9; walker(out, 60 + i, MINER(i), x, z, t, [1, 0], { expr: "angry", arms: { l: ["low", 1], r: ["up", 1] } }, WH);
        if (i % 2 === 0) A.fx(out, "strk", (p) => drawBubble(p.g, "STRIKE!", "#c8202e"), x + 0.2, 2.5, z + 0.1, 0.8, 0.4, { cw: 768, ch: 384, kind: "basic", bb: true }); }
      wd(out, "STRIKE!", "#c8202e", -34 + l * 1.3, 3.0, -0.6, (t - T("strike")) * 3, 1.3); } });
  kick1(T("strike"));
  // 14 Sold out.: crane down: the miners grab every COAL crate, SOLD OUT board, coins into Dexter's hands
  const t14 = S("Sold out");
  shot({ at: t14, ...gold(), cam: tc([-27, 3.2, 4.4], [-26, 1.0, -0.2], [-26.8, 1.4, 3.0], [-26, 1.2, -0.2], 48, 1.6), cInf: 1.0, focus: A.p(-26, 1.2, 0), shadowR: 10,
    stage(t, out) { wharfSet(out); const l = t - t14; lord(out, -26, 0.3, { expr: "grin", arms: { l: ["out", 1], r: ["out", 1] }, noCane: true }, WH); coins(out, t, -26, 1.0, 0.4, 8, 1.0, 1.6);
      for (let i = 0; i < 3; i++) { who(out, 60 + i, MINER(i), -27.6 + i * 1.6 - l * 1.2 * (i % 2 ? 1 : -1), -0.9, { expr: "smile", arms: { l: ["overhead", 1], r: ["overhead", 1] } }, WH); crate(out, "coalH" + i, "COAL", -27.6 + i * 1.6 - l * 1.2 * (i % 2 ? 1 : -1), WH + 1.85, -0.85, 0.6); }
      bd(out, "bso", "SOLD OUT!", "", "#2a8a3a", -26, 2.7, 0.6, (t - T("Sold out")) * 3, 1.8); } });
  kick1(T("Sold out"));
  // 15 His rivals told him, "Sell bed warmers…": low angle on the street, rivals in top hats hand him a warming pan, smirking
  const t15 = S("His rivals");
  shot({ at: t15, ...day(), cam: tc([8.6, 0.7, 7.4], [6.8, 1.6, 12], [8.0, 0.6, 8.2], [6.8, 1.6, 12], 46, 1.3), cInf: 1.0, focus: A.p(6.8, 1.5, 12), shadowR: 10,
    stage(t, out) { who(out, 50, RIVAL(0), 6.0, 12.4, { expr: "sly", arms: { l: ["hips", 1], r: ["out", 1] } }); who(out, 51, RIVAL(1), 7.6, 12.6, { expr: "laugh", arms: { l: ["face", 1], r: ["low", 1] }, headTilt: Math.sin(t * 9) * 8 });
      pan(out, 6.8, 1.35, 12.2, 1.0, -0.3); bub(out, "bw", "BED WARMERS!", "#2a2a36", 6.8, 2.75, 12.4, (t - T("Sell")) * 3, 1.6); } });
  // 16 …in the tropics.: Dexter on deck, beaming, waving a warming pan as the ship's crates go aboard
  const t16 = S("in the tropics");
  shot({ at: t16, ...day(), cam: orbit([2, 0, -17.6], 3.2, 2.9, 0.4, -0.45, 2.9, 50), cInf: 1.0, focus: A.p(2, 2.9, -17.6), shadowR: 12,
    stage(t, out) { lord(out, 2, -17.6, { expr: "grin", arms: { l: ["low", 1], r: ["up", 1] }, noCane: true, extra: XL.hold((g) => K.drawPan(g), 768, 256, "r", 1.6, 30, -10), extraSide: "r" }, 2.0);
      crate(out, "wp1", "WARMING PANS", 0.6, 2.0, -18.2, 0.9); crate(out, "wp2", "WARMING PANS", 3.4, 2.0, -18.4, 0.9); lab(out, "TO THE TROPICS", "#2a8a3a", 2, 4.4, -17.4, (t - T("tropics")) * 3, 2.2); } });
  kick1(T("tropics"));
  // 17 The islands…: drone descent over the island dock: palms, the moored ship, the boiling shed
  const t17 = S("The islands used");
  shot({ at: t17, ...day({ sunEl: 62 }), cam: tc([660, 16, -6], [700, 0, 10], [676, 6, 2], [712, 0.8, 12], 50, 1.6), cInf: 0.5, focus: A.p(705, 1, 10), shadowR: 40,
    stage(t, out) { for (let i = 0; i < 3; i++) walker(out, 70 + i, TRADER(i), 692 + ((t - t17) * 1.0 + i * 2) % 8, 3 + i * 1.2, t, [1, 0], { expr: "smile" }, SAND); lab(out, "THE TROPICS", "#2a8a3a", 700, 5.5, 6, (t - T("islands", t17)) * 3, 3.2); } });
  // 18 …used them to scoop molasses.: macro at the vat: a trader scoops bubbling molasses with the warming pan
  const t18 = S("used them");
  shot({ at: t18, ...day({ sunEl: 62 }), cam: tc([718.0, 3.3, 16.4], [718.3, 1.1, 14.0], [718.1, 3.1, 16.0], [718.3, 1.1, 14.0], 48, 1.4), cInf: 1.2, focus: A.p(718.2, 1.2, 14), shadowR: 8,
    stage(t, out) { const l = t - t18, d = Math.sin(l * 4.5); who(out, 70, TRADER(0), 719.2, 13.2, { expr: "grin", arms: { l: ["low", 1], r: ["out", 0.6 + 0.3 * d] } }, SAND);
      pan(out, 718.3, 1.25 + d * 0.08, 14.0, 0.9, 0.5 + d * 0.15, { mol: d > 0 }); for (let i = 0; i < 3; i++) { const ph = (t * 1.3 + i / 3) % 1; A.fx(out, "bub", (p) => DR.spark(p, "#7a3a1a"), 718 + (i - 1) * 0.3, 1.18 + ph * 0.25, 14 + 0.2, 0.08 * (1 - ph) + 0.02, 0.08 * (1 - ph) + 0.02, { cw: 256, ch: 256, kind: "basic", bb: true }); }
      mk(out, "SCOOP!", 718.3, 1.95, 14.1, (t - T("scoop")) * 3, 0.55, "#ffd23a"); } });
  kick1(T("scoop"));
  // 19 Rich again.: on the island pier, Dexter in the sun, coins shower, crane up
  const t19 = S("Rich again");
  shot({ at: t19, ...day({ sunEl: 62 }), cam: tc([693.8, 0.8, -3.6], [692, 1.5, -6], [694.4, 2.6, -2.6], [692, 1.3, -6], 48, 1.1), cInf: 1.0, focus: A.p(692, 1.3, -6), shadowR: 10,
    stage(t, out) { lord(out, 692, -6, { expr: "laugh", arms: { l: ["up", 1], r: ["up", 1] }, noCane: true }, WH); coins(out, t, 692, 0.8, -6, 14, 2.0, 2.4); wd(out, "RICH AGAIN!", "#c8a020", 692, 2.6, -5.8, (t - T("again")) * 3, 1.4); } });
  kick1(T("again"));
  // 20 So he shipped wool mittens…: tracking along the island pier: Dexter proudly unpacks red mittens in the blazing heat, sweating
  const t20 = S("So he shipped");
  shot({ at: t20, ...day({ sunEl: 62 }), cam: lin([694.4, 1.2, -10.2], [0, 0, 0.55], [691.8, 1.4, -12.2], 46, [0, 0, 0.55]), cInf: 1.0, focus: A.p(691.8, 1.4, -12), shadowR: 10,
    stage(t, out) { lord(out, 691.8, -12, { expr: "proud", arms: { l: ["hold", 1], r: ["up", 1] }, noCane: true, extra: XL.hold((g) => K.drawMitten(g), 256, 320, "r", 0.9) }, WH); crate(out, "mt", "MITTENS", 690.8, WH, -11.4, 0.8); sweat(out, t, 691.8, 2.0, -11.8);
      for (let i = 0; i < 3; i++) { const ph = (t * 0.8 + i / 3) % 1; A.fx(out, "mitF" + (i % 2), (p) => K.drawMitten(p.g, i % 2 ? "#2a6ac8" : "#c8302e"), 691 + i * 0.6, 2.4 - ph * 2, -11.2, 0.22, 0.28, { cw: 256, ch: 320, kind: "lit", bb: true, rot: ph * 6 }); } } });
  // 21 …to the tropics.: low angle up past a palm: blazing sun, a parrot-free heat haze; mittens drying on the palm fronds, SWEAT
  const t21 = S("to the tropics", t20);
  shot({ at: t21, ...day({ sunEl: 62 }), cam: orbit([715, 0, 6.5], 3.2, 0.5, 0.3, 0.35, 1.9, 52), cInf: 0.8, focus: A.p(715, 1.5, 6.5), shadowR: 12,
    stage(t, out) { lord(out, 715, 6.5, { expr: "nervous", arms: { l: ["out", 1], r: ["out", 1] }, noCane: true, extra: XL.hold((g) => K.drawMitten(g), 256, 320, "r", 0.9), extraSide: "r" }, SAND); sweat(out, t, 715, 2.0, 6.7);
      mk(out, "HOT!", 715.4, 2.5, 6.8, (t - T("tropics", t20)) * 3, 0.55, "#ff6a2a"); } });
  kick1(T("tropics", t20));
  // 22 Traders bought them all…: tracking: traders carry the MITTENS crates up the gangway onto the second ship
  const t22 = S("Traders bought");
  shot({ at: t22, ...day({ sunEl: 62 }), cam: lin([693, 1.7, -0.6], [-1.0, 0, 0], [690, 1.5, -7.5], 48), cInf: 0.8, focus: A.p(690, 1.5, -7), shadowR: 16,
    stage(t, out) { const l = t - t22; for (let i = 0; i < 4; i++) { const x = 693.5 - l * 1.5 - i * 1.4, z = -6 - (i % 2) * 1.2; walker(out, 70 + i, TRADER(i), x, z, t, [-1, 0], { expr: "grin", arms: { l: ["overhead", 1], r: ["overhead", 1] } }, WH); crate(out, "mtc" + i, "MITTENS", x, WH + 1.85, z + 0.05, 0.6); }
      lord(out, 690.2, -9.0, { expr: "shock", arms: { l: ["out", 1], r: ["out", 1] } }, WH); mk(out, "ALL!", 690.4, 2.4, -8.6, (t - T("all")) * 3, 0.6, "#ffd23a"); } });
  // 23 …for Siberia.: snow starts falling on the tropical pier, traders in mittens shiver happily, SIBERIA sign points away
  const t23 = S("for Siberia");
  shot({ at: t23, ...day({ sunEl: 40 }), grade: "cool", cam: tc([680.2, 1.3, -1.6], [678, 1.6, -5], [679.4, 1.4, -2.4], [678, 1.6, -5], 46, 1.1), cInf: 1.0, focus: A.p(678, 1.5, -5), shadowR: 10,
    stage(t, out) { for (let i = 0; i < 2; i++) who(out, 70 + i, TRADER(i), 677.4 + i * 1.2, -5.2, { expr: "grin", arms: { l: ["face", 1], r: ["up", 1] }, extra: XL.hold((g) => K.drawMitten(g, "#c8302e"), 256, 320, "r", 0.7), extraSide: "r", headTilt: Math.sin(t * 20 + i) * 4 }, WH);
      snow(out, t, 678.6, 1.8, -3.6, 3.4, 4.2); board(out, "sib", "SIBERIA →", "", 676.2, 2.6, -6.2, 1.6, [0.4, 0, 0.9]); wd(out, "BRRR!", "#4ab0ff", 679, 2.7, -4.6, (t - T("Siberia")) * 3, 1.0); } });
  kick1(T("Siberia"));
  // 24 He shipped crates of stray cats.: back home, tracking along the wharf: CATS crates rattle, cat eyes in the slats, a cat pops its head out
  const t24 = S("He shipped crates");
  shot({ at: t24, ...day(), cam: lin([6, 1.0, 2.2], [0.8, 0, 0], [8, 0.9, -3], 46), cInf: 1.0, focus: A.p(8, 0.9, -3), shadowR: 12,
    stage(t, out) { for (let i = 0; i < 5; i++) crate(out, "cat" + (i % 2), "CATS", 5 + i * 1.1, WH, -3 + (i % 2) * 0.5, 0.9, { eyes: 3, rot: Math.sin(t * 18 + i) * 0.04 });
      const u = smooth((t - T("cats")) * 3); A.fx(out, "catP", (p) => K.drawCat(p.g, { pose: "sit", face: "annoyed" }), 7.2, WH + 0.9 + u * 0.25 - 0.25, -2.75, 0.6, 0.4, { cw: 768, ch: 512, kind: "lit", bb: true });
      lord(out, 9.6, -4.4, { expr: "proud", arms: { l: ["low", 1], r: ["point", 1] } }, WH); mk(out, "MEOW!", 7.2, 1.9, -2.6, (t - T("cats")) * 3, 0.55, "#ffd23a"); } });
  kick1(T("cats"));
  // 25 The islands had rats.: ground-level on the island pier: a stampede of rats runs at the camera
  const t25 = S("The islands had");
  shot({ at: t25, ...day({ sunEl: 62 }), cam: tc([692, 0.45, -20], [692, 0.5, -10], [692, 0.42, -19], [692, 0.5, -10], 48, 1.4), cInf: 1.1, focus: A.p(692, 0.5, -16), shadowR: 10,
    stage(t, out) { const l = t - t25; for (let i = 0; i < 8; i++) A.fx(out, "rat", (p) => K.drawRat(p.g), 689.5 + i * 0.7 + Math.sin(i * 3) * 0.3, WH + 0.16 + Math.abs(Math.sin(t * 14 + i)) * 0.06, -14.5 - l * 2.0 - hh(i, 4) * 1.5, 0.46, 0.46, { cw: 512, ch: 512, kind: "lit", bb: true });
      wd(out, "RATS!", "#7a768a", 692, 1.6, -15, (t - T("rats")) * 3, 1.1); } });
  kick1(T("rats"));
  // 26 Sold out.: orbit: cats burst out of the crates and chase the rats off the pier, SOLD OUT
  const t26 = S("Sold out", T("rats"));
  shot({ at: t26, ...day({ sunEl: 62 }), cam: orbit([692, 0, -8], 3.0, 1.1, 0.3, -0.6, 0.9, 50), cInf: 1.0, focus: A.p(692, 0.8, -8), shadowR: 12,
    stage(t, out) { const l = t - t26; rats(out, t, 691.0, -8.6, 4, WH, -2.2, t26); cats(out, t, 693.0 - l * 2.2, -8.4, 3, WH, -1); crate(out, "catE", "CATS", 694.6, WH, -7.4, 0.9);
      bd(out, "bso2", "SOLD OUT!", "", "#2a8a3a", 692, 1.75, -8, (t - T("Sold out", T("rats"))) * 3, 1.8); } });
  kick1(T("Sold out", T("rats")));
  // 27 He started calling himself "Lord.": low push-in on Dexter on his porch steps, crown sparkles, LORD sign
  const t27 = S("He started");
  shot({ at: t27, ...day(), cam: tc([40.8, 0.7, 26.8], [40, 1.9, 31.4], [40.4, 0.9, 28.6], [40, 2.0, 31.4], 46, 1.4), cInf: 1.1, focus: A.p(40, 1.9, 31.4), shadowR: 10,
    stage(t, out) { town(out, t); const lo = t > T("Lord") - 0.1; lord(out, 40, 31.4, { expr: lo ? "proud" : "smile", arms: { l: ["hips", 1], r: [lo ? "up" : "low", 1] } }, PORCH); if (lo) sparkle(out, t, 40, 2.6, 31.6, 0.3, 4);
      lab(out, "LORD DEXTER", "#6a2a8a", 40, 2.95, 31.8, (t - T("Lord")) * 4, 1.3); } });
  kick1(T("Lord"));
  // 28 He filled his yard with forty wooden statues…: drone glides low over the forest of statue columns, crane up
  const t28 = S("He filled");
  shot({ at: t28, ...day(), cam: lin([20, 3.4, 16], [2.2, 0.9, 1.0], [40, 2.6, 27], 50, [0.8, 0, 0]), cInf: 0.6, focus: A.p(40, 3, 25), shadowR: 30,
    stage(t, out) { town(out, t); bd(out, "b40", "40", "WOODEN STATUES", "#6a4a2a", 40, 5.4, 25, (t - T("forty")) * 3, 3.0); } });
  kick1(T("forty"));
  // 29 …including himself.: orbit round his own statue; the real Dexter stands on the next plinth base copying its pose
  const t29 = S("including himself");
  shot({ at: t29, ...day(), cam: orbit([38.6, 0, 20], 4.4, 2.6, -0.5, 0.45, 2.6, 50), cInf: 1.0, focus: A.p(38.4, 2.6, 20), shadowR: 12,
    stage(t, out) { town(out, t); lord(out, 39.3, 20.6, { expr: "proud", arms: { l: ["low", 1], r: ["up", 1] }, noCane: true }, YD); sparkle(out, t, 37.8, 3.5, 20.1, 0.4, 4); mk(out, "ME!", 37.8, 4.75, 20.1, (t - T("himself", t29)) * 3, 0.6, "#ffd23a"); } });
  kick1(T("himself", t29));
  // 30 Then he wrote a book…: on the porch, Dexter scribbles furiously with a quill, papers fly
  const t30 = S("Then he wrote");
  shot({ at: t30, ...day(), cam: tc([42.9, 1.9, 30.4], [42.5, 1.5, 32.9], [42.3, 1.75, 30.9], [42.5, 1.45, 32.9], 48, 1.9), cInf: 1.1, focus: A.p(42.5, 1.4, 32.6), shadowR: 8,
    stage(t, out) { town(out, t); lord(out, 42.5, 33.3, { expr: "grin", arms: { l: ["low", 1], r: ["chop", 0.6 + 0.4 * Math.sin(t * 22)] }, noCane: true }, PORCH);
      A.fx(out, "bkT", (p) => K.drawBook(p.g, { n: 12 }), TBL[0], TBL[1] + 0.01, TBL[2], 0.42, 0.42, { cw: 768, ch: 768, kind: "lit", flat: true });
      for (let i = 0; i < 4; i++) { const ph = (t * 1.2 + i / 4) % 1; A.fx(out, "bkF", (p) => K.drawBook(p.g, { n: 12 }), TBL[0] + (hh(i, 2) - 0.5) * 1.6 + ph * 0.4, TBL[1] + 0.2 + ph * 1.4, TBL[2] - 0.2, 0.3, 0.3, { cw: 768, ch: 768, kind: "lit", bb: true, rot: ph * 4 + i }); }
      wd(out, "SCRIBBLE!", "#6a2a8a", 42.5, 2.55, 32.4, (t - T("book")) * 3, 1.2); } });
  kick1(T("book"));
  // 31 …with zero punctuation.: top-down on the page: words, words, no stops
  const t31 = S("with zero");
  shot({ at: t31, ...day(), cam: topd(TBL, 0.8, 0.15, 0.25, -0.2), cInf: 1.2, focus: A.p(...TBL), shadowR: 6, near: 0.05,
    stage(t, out) { const n = 4 + Math.floor(clamp01((t - t31) / 1.4) * 8); A.fx(out, "bk" + n, (p) => K.drawBook(p.g, { n }), TBL[0], TBL[1] + 0.01, TBL[2], 0.5, 0.5, { cw: 768, ch: 768, kind: "lit", flat: true });
      A.fx(out, "b0", (p) => DR.numBoard(p, "0", ". , ! ? ;", "#c8202e"), TBL[0] + 0.05, TBL[1] + 0.03, TBL[2] + 0.12, 0.34 * smooth((t - T("zero")) * 3), 0.17 * smooth((t - T("zero")) * 3), { cw: 1024, ch: 512, kind: "basic", flat: true }); } });
  kick1(T("zero"));
  // 32 Readers complained.: on the street, townsfolk with the book scratch their heads, one throws it, ??? 
  const t32 = S("Readers complained");
  shot({ at: t32, ...day(), cam: orbit([24, 0, 11], 3.8, 1.5, -0.35, 0.4, 1.4, 50), cInf: 1.0, focus: A.p(24, 1.4, 11), shadowR: 12,
    stage(t, out) { for (let i = 0; i < 4; i++) { const x = 22.5 + i * 1.0, z = 10.6 + (i % 2) * 0.8; who(out, 40 + i, FOLK(i), x, z, { expr: ["annoyed", "dazed", "angry", "suspicious"][i], arms: { l: ["hold", 1], r: [i === 2 ? "overhead" : "head", 1] }, headTilt: Math.sin(t * 6 + i) * 10, extra: XL.hold((g) => K.drawBook(g, { red: true }), 768, 768, "l", 0.8), extraSide: "l" });
        mk(out, "?", x, 2.25, z + 0.1, (t - t32 - i * 0.12) * 3, 0.32, "#ffd23a"); }
      const ph = clamp01((t - T("complained")) / 0.9); A.fx(out, "bkThrow", (p) => K.drawBook(p.g, { red: true }), 24.5 + ph * 1.8, 2.0 + Math.sin(ph * Math.PI) * 0.9, 11.4, 0.34, 0.34, { cw: 768, ch: 768, kind: "lit", bb: true, rot: ph * 9 }); } });
  kick1(T("complained"));
  // 33 So the next edition added a whole page…: top-down on the table: a fresh page fills, row by row, with nothing but punctuation
  const t33 = S("So the next");
  shot({ at: t33, ...day(), cam: topd(TBL, 0.95, 0.2, -0.3, 0.25), cInf: 1.2, focus: A.p(...TBL), shadowR: 6, near: 0.05,
    stage(t, out) { const n = 2 + Math.floor(clamp01((t - t33) / 1.6) * 11); A.fx(out, "pu" + n, (p) => K.drawPunct(p.g, { n }), TBL[0], TBL[1] + 0.01, TBL[2], 0.5, 0.5, { cw: 768, ch: 768, kind: "lit", flat: true });
      mk(out, "!?", TBL[0] + 0.2, TBL[1] + 0.06, TBL[2] - 0.18, (t - T("whole")) * 3, 0.14, "#ffd23a"); } });
  // 34 …of just punctuation.: low orbit, Dexter proudly holds up the page of stops, marks float off it
  const t34 = S("of just");
  shot({ at: t34, ...day(), cam: orbit([40, 0, 26], 2.5, 1.0, 0.45, -0.4, 1.7, 48), cInf: 1.0, focus: A.p(40, 1.7, 26), shadowR: 10,
    stage(t, out) { town(out, t); lord(out, 40, 26, { expr: "proud", arms: { l: ["hold", 1], r: ["hold", 1] }, noCane: true, extra: XL.hold((g) => K.drawPunct(g, { n: 13 }), 768, 768, "r", 1.6, -40, -30), extraSide: "r" }, YD);
      const M = [".", ",", "!", "?", ";", ":"]; for (let i = 0; i < 6; i++) { const ph = (t * 0.9 + i / 6) % 1; A.fx(out, "mark" + M[i] + "#ffffff", (p) => DR.mark(p, M[i], "#ffffff"), 40 + (hh(i, 2) - 0.5) * 1.4, 1.6 + ph * 1.4, 26.1, 0.3, 0.3, { cw: 256, ch: 256, kind: "basic", bb: true, rot: Math.sin(ph * 6 + i) * 0.4 }); } } });
  kick1(T("punctuation", t34));
  // 35 "Let them pepper…": top-down over the book: a pepper shaker shakes commas and full stops onto the page
  const t35 = S("Let them");
  const shake = (out, t, kind, dx) => { const s = Math.sin(t * 20) * 0.03; A.fx(out, "sh" + kind, (p) => K.drawShaker(p.g, kind), TBL[0] + dx + s, TBL[1] + 0.22, TBL[2] + 0.02, 0.12, 0.18, { cw: 256, ch: 384, kind: "lit", flat: true, rot: 0.6 + s * 5 });
    for (let i = 0; i < 6; i++) { const ph = (t * 2.0 + i / 6) % 1; A.fx(out, "mark" + [".", ",", ";", "!", "?", ":"][i] + "#2a1a10", (p) => DR.mark(p, [".", ",", ";", "!", "?", ":"][i], "#2a1a10"), TBL[0] + dx - 0.02 + (hh(i, 3) - 0.5) * 0.18 - ph * 0.04, TBL[1] + 0.18 - ph * 0.16, TBL[2] + 0.06 + ph * 0.05, 0.06, 0.06, { cw: 256, ch: 256, kind: "basic", flat: true }); } };
  shot({ at: t35, ...day(), cam: topd(TBL, 0.8, 0.12, 0.4, -0.3), cInf: 1.2, focus: A.p(...TBL), shadowR: 6, near: 0.05,
    stage(t, out) { A.fx(out, "bkS", (p) => K.drawBook(p.g, { n: 12 }), TBL[0], TBL[1] + 0.01, TBL[2], 0.5, 0.5, { cw: 768, ch: 768, kind: "lit", flat: true }); shake(out, t, "pepper", 0.06); } });
  // 36 …and salt it… as they please.: low angle at the table: a happy reader salts his own copy, punctuation sprinkles down
  const t36 = S("and salt");
  shot({ at: t36, ...day(), cam: tc([24.6, 1.0, 8.6], [24, 1.6, 11], [24.2, 1.2, 8.2], [24, 1.6, 11], 46, 1.3), cInf: 1.1, focus: A.p(24, 1.5, 11), shadowR: 8,
    stage(t, out) { const s = Math.sin(t * 20) * 0.05; who(out, 41, FOLK(1), 24, 11, { expr: "smile_closed", arms: { l: ["hold", 1], r: ["up", 0.8] }, extra: XL.hold((g) => K.drawBook(g, { n: 12 }), 768, 768, "l", 0.9), extraSide: "l" });
      A.fx(out, "shS", (p) => K.drawShaker(p.g, "salt"), 24.35 + s, 2.05, 11.2, 0.16, 0.24, { cw: 256, ch: 384, kind: "lit", bb: true, rot: 2.6 + s * 4 });
      for (let i = 0; i < 5; i++) { const ph = (t * 1.6 + i / 5) % 1, M = [".", ",", "!", "?", ";"][i]; A.fx(out, "mark" + M + "#2a1a10", (p) => DR.mark(p, M, "#2a1a10"), 24.3 + (hh(i, 3) - 0.5) * 0.2, 1.9 - ph * 0.6, 11.25, 0.12, 0.12, { cw: 256, ch: 256, kind: "basic", bb: true }); }
      mk(out, "AHH!", 23.4, 2.35, 11.2, (t - T("please")) * 3, 0.45, "#ffd23a"); } });
  // 37 Some people wonder who'd cry at their funeral.: golden light, crane down from the cupola over the statues to the coffin and mourners
  const t37 = S("Some people");
  shot({ at: t37, ...gold(), cam: tc([40, 9, 30], [40, 0.8, 13], [41.5, 3.0, 19.0], [40, 0.9, 12.6], 50, 1.8), cInf: 0.6, focus: A.p(40, 1, 12.6), shadowR: 30,
    stage(t, out) { town(out, t); coffin(out, t); mourners(out, t, 10); } });
  // 38 …who'd cry…: close on two sobbing mourners at the coffin, tears flying
  const t38 = S("who'd cry");
  shot({ at: t38, ...gold(), cam: tc([41.6, 1.4, 10.0], [40.6, 1.4, 12.8], [41.2, 1.35, 10.5], [40.6, 1.4, 12.8], 46, 1.6), cInf: 1.1, focus: A.p(40.6, 1.3, 12.8), shadowR: 8,
    stage(t, out) { coffin(out, t, 40.2, 12.4); for (let i = 0; i < 2; i++) { const x = 39.6 + i * 1.2; who(out, 20 + i, MOURN(i), x, 13.3, { expr: "pained", arms: { l: ["face", 1], r: ["face", 1] }, headTilt: Math.sin(t * 7 + i) * 6 }); tears(out, t, x, 1.6, 13.4, 3); }
      mk(out, "WAAH!", 40.2, 2.35, 13.4, (t - T("cry")) * 3, 0.55, "#4ab0ff"); } });
  kick1(T("cry"));
  // 39 Lord Dexter didn't wonder.: loop: back to the low tracking shot of shot 1
  const tL = S("Lord Dexter");
  shot({ at: tL, ...day(), cam: (l) => heroCam(l - (END - tL)), cInf: 0.8, focus: A.p(39, 1.2, 14), shadowR: 18, stage(t, out) { heroStage(t - END, t, out); } });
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
