// Shot plan for "Thieves Stole a Toilet Made of Solid Gold" (vertical 1080x1920), timed to voice/words.json. Captions are burned later.
// Facts (SCRIPT.md sources): Maurizio Cattelan's working 18-carat gold toilet "America", installed at Blenheim Palace (Churchill's birthplace) in Sept 2019,
// visitors booked three-minute slots; one thief used it the day before, took photos (a selfie, the lock on the door); before dawn on 14 Sept 2019 the gang
// drove stolen vehicles through the gates, ripped it out with sledgehammers + crowbars in under five minutes, water flooded the palace; never recovered,
// prosecutors say it was broken up and sold; in court (2025) the thief, asked what it was like, said "Splendid".
// Every main location is the real 3D BLEN set in world.js (Great Court + palace front, drive + gates, bathroom, corridor, courtroom, workshop).
import * as K from "./draw_loo.js";
import { BLEN } from "./world.js";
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
  const A = at(BLEN);
  const G = 0.12;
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
  const who = (out, id, o, x, z, opt = {}, y = G) => A.ppl(out, id, { ...o, xk: opt.xk || "" }, x, z, { keep: true, expr: opt.expr ?? "neutral", arms: opt.arms, headTilt: opt.headTilt ?? 0, tilt: opt.tilt ?? 0, extra: opt.extra, extraSide: opt.extraSide, view: opt.view, dir: opt.dir, mode: opt.mode ?? "stand", phase: opt.phase, stride: opt.stride, backView: opt.back, scale: opt.s ?? 1 }, y);
  const walker = (out, id, o, x, z, t, dir, opt = {}, y = G) => who(out, id, o, x, z, { mode: "march", stride: 1.0, phase: (t * 1.8 + id * 0.37) % 1, dir, ...opt }, y);
  const SKIN = ["#f2d2b6", "#e8b894", "#ecd0b6", "#f4d6bc", "#e0b08a", "#c99067"];
  const HAIR = ["#c89a4a", "#2a201a", "#8a5a32", "#3a2a1a", "#e8d08a", "#6a3a1a"];
  const GR = 0.12, STEP = 0.9, X0 = 200, LZ = -2.9, SEAT = 0.63, CX = -200, WX = -120, BENCH = [-120, 1.05, -1.6];
  const day = (o = {}) => ({ light: "day", sunAz: 200, sunEl: 50, fogFar: 2500, ...o });
  const nite = (o = {}) => ({ light: "night", sunAz: 140, sunEl: 40, fogFar: 1800, ...o });
  const indoor = (o = {}) => ({ light: "day", sunAz: 160, sunEl: 62, fogFar: 2500, shadowR: 8, ...o });
  const tc = (p0, l0, p1, l1, fov = 50, dur = 2.0) => push(A.p(...p0), A.p(...l0), A.p(...p1), A.p(...l1), fov, dur);
  const lin = (p0, v, l0, fov = 50, vl = v) => (l) => ({ pos: A.p(p0[0] + v[0] * l, p0[1] + v[1] * l, p0[2] + v[2] * l), look: A.p(l0[0] + vl[0] * l, l0[1] + vl[1] * l, l0[2] + vl[2] * l), fov, roll: 0 });
  const orbit = (c, r, y, a0, da, ly, fov = 50) => (l) => { const a = a0 + da * l; return { pos: A.p(c[0] + Math.sin(a) * r, y, c[2] + Math.cos(a) * r), look: A.p(c[0], ly, c[2]), fov, roll: 0 }; };
  const topd = (C, h0, dh, r0, dr) => (l) => ({ pos: A.p(C[0], C[1] + h0 - l * dh, C[2] + 0.3), look: A.p(C[0], C[1], C[2]), fov: 50, roll: r0 + l * dr });
  const q8 = (x) => Math.round((((x % 1) + 1) % 1) * 8) / 8;
  // people
  const THIEF = (v) => ({ jacket: ["#26262c", "#2e2a26", "#22282e"][v % 3], pants: "#1d1d22", boots: INK, hat: "cap", cap: v === 0 ? "#c8302a" : "#1a1a1e", hair: HAIR[(v + 1) % 6], skin: SKIN[v % 6], build: "adult" });
  const SELF = { jacket: "#7a7f88", pants: "#2a3a5a", boots: INK, hat: "cap", cap: "#c8302a", hair: "#3a2a1a", skin: "#f2d2b6", build: "adult" };
  const ARTIST = { jacket: "#2a2a32", pants: "#2a2a32", boots: INK, hat: "hair", hair: "#4a3a30", skin: "#ecd0b6", build: "adult" };
  const FOLK = (v) => v % 3 === 1 ? { jacket: ["#c8503a", "#6a9a4a", "#5a8fc2"][v % 3], pants: "#3a3a48", boots: INK, hat: "hair", dress: ["#d9a441", "#c25a7a", "#5a8fc2", "#6a9a4a"][v % 4], hair: HAIR[v % 6], skin: SKIN[v % 6], build: "adult" }
    : { jacket: ["#3a5a8a", "#7a3a2a", "#2f5a46", "#8a6a3a", "#4a4a6a"][v % 5], pants: ["#e8dcc0", "#3a3a48", "#5a4a3a"][v % 3], boots: INK, hat: v % 4 === 0 ? "cap" : "hair", cap: "#3a5a8a", hair: HAIR[v % 6], skin: SKIN[v % 6], build: "adult" };
  const STAFF = { jacket: "#1d2a4a", pants: "#1d2a4a", boots: INK, hat: "hair", hair: "#8a8a90", trim: "#e8c45a", buttons: "#e8c45a", skin: "#f2d2b6", build: "stout" };
  const WORK = (v) => ({ jacket: "#e8e4d8", pants: "#3a5a8a", bib: "#3a5a8a", boots: INK, hat: "cap", cap: "#e8b830", hair: HAIR[v % 6], skin: SKIN[(v + 2) % 6], build: "adult" });
  const ROBE = (v) => ({ jacket: "#1d1b24", pants: "#1d1b24", boots: INK, hat: "hair", hair: "#e8e4da", skin: SKIN[(v + 3) % 6], build: v ? "adult" : "stout" });
  const COP = { jacket: "#1d2030", pants: "#1d2030", boots: INK, hat: "helmet", cap: "#1d2030", hair: "#3a2a1a", skin: "#ecd0b6", build: "adult" };
  const GUARD = { jacket: "#c8202e", pants: "#1d1b24", boots: INK, hat: "shako_tall", cap: "#1a1a1e", buttons: "#e8c45a", belt: "#f4f4f0", hair: "#3a2a1a", skin: "#f2d2b6", build: "adult" };
  // props
  const hammer = XL.hold((g) => K.drawHammer(g), 256, 512, "r", 1.1, 0, -60);
  const crow = XL.hold((g) => K.drawBar(g), 256, 512, "r", 1.1, 0, -40);
  const phone = (scr, flash) => XL.hold((g) => K.drawPhone(g, { screen: scr, flash }), 384, 704, "r", 0.75, 0, -20);
  const mag = XL.hold((g) => K.drawMag(g), 512, 512, "r", 1.3, 0, -10);
  const torch = XL.hold((g) => { g.fillStyle = "#2a2a30"; g.fillRect(100, 60, 56, 200); g.fillStyle = "#fff8c0"; g.fillRect(96, 40, 64, 30); }, 256, 256, "r", 0.6);
  const loo = (out, key, x, y, z, s = 1, o = {}) => A.fx(out, "loo" + key, (p) => K.drawLoo(p.g, o), x, y, z, 0.62 * s, 0.775 * s, { cw: 512, ch: 640, kind: "lit", bb: true, rot: o.rot ?? 0 });
  const beam = (out, x, y, z, rot) => A.fx(out, "beam", (p) => K.drawBeam(p.g), x, y, z, 1.4, 4.2, { cw: 256, ch: 768, kind: "soft", bb: true, rot });
  const moon = (out, x, y, z) => A.fx(out, "moon", (p) => K.drawMoon(p.g), x, y, z, 18, 18, { cw: 512, ch: 512, kind: "soft", bb: true });
  const spray = (out, t, x, y, z, w = 1.2) => { const k = Math.floor(t * 16) % 16; A.fx(out, "spr" + k, (p) => K.drawSpray(p.g, k), x, y, z, w, w, { cw: 512, ch: 512, kind: "soft", bb: true }); };
  const flood = (out, t, x, z, r, y = GR + 0.02) => { const k = Math.floor(t * 10) % 40; A.fx(out, "fl" + k, (p) => K.drawFlood(p.g, k), x, y, z, r, r, { cw: 512, ch: 512, kind: "soft", flat: true }); };
  const fall = (out, t, x, y, z, w, h, nrm) => { const k = Math.floor(t * 16) % 32; A.fx(out, "fall" + k, (p) => K.drawFall(p.g, k), x, y, z, w, h, { cw: 256, ch: 512, kind: "soft", normal: nrm }); };
  const sign = (out, key, a, b, col, x, y, z, w, o = {}) => A.fx(out, "sg" + key, (p) => K.drawSign(p.g, a, b, col), x, y, z, w, w / 2, { cw: 768, ch: 384, kind: "lit", ...o });
  const wig = (out, x, y, z, long = false, s = 0.42) => A.fx(out, "wig" + long, (p) => K.drawWig(p.g, { long }), x, y, z, s, s, { cw: 384, ch: 384, kind: "lit", bb: true });
  const gate = (out, open, bent = false) => { for (const sg of [-1, 1]) { const a = open * 1.35 * sg, hx = 6.5 * sg - Math.cos(a) * 2.9 * sg * 1, hz = 104 + Math.sin(Math.abs(a)) * 2.9;
      const cx = 5.7 * sg, w = 5.6; const ang = -sg * open * 1.35; const mx = sg * (5.7 - 2.8 * Math.cos(open * 1.35)), mz = 104 + 2.8 * Math.sin(open * 1.35) * -1;
      A.fx(out, "gate" + (bent ? "b" : ""), (p) => K.drawGate(p.g, { bent }), mx, 1.55, mz, 2.8 * 1.0, 3.0, { cw: 512, ch: 768, kind: "lit", normal: [Math.sin(ang), 0, Math.cos(ang)] }); } };
  const car = (out, x, z, yaw = Math.PI, mat = "carBlack", y = GR) => out.veh.push({ type: "car", x: BLEN[0] + x, y: BLEN[1] + y, z: BLEN[2] + z, yaw, mat });
  const ute = (out, x, z, yaw = Math.PI, mat = "uteGreen", y = GR) => out.veh.push({ type: "ute", x: BLEN[0] + x, y: BLEN[1] + y, z: BLEN[2] + z, yaw, mat });
  const headl = (out, x, z, dir = -1) => { for (const s of [-0.5, 0.5]) A.fx(out, "flash", (p) => K.drawFlash(p.g), x + s, GR + 1.0, z + dir * 2.5, 0.9, 0.9, { cw: 256, ch: 256, kind: "soft", bb: true }); };
  const timer = (out, s, x, y, z, w = 0.8, col = "#c8202e") => A.fx(out, "tm" + s, (p) => K.drawTimer(p.g, s, col), x, y, z, w, w, { cw: 512, ch: 512, kind: "lit", bb: true });
  const GL = { goldloo: true }, WL = { whiteloo: true };

  // ---------------- hero (shot 1 + loop): night, low camera running backwards ahead of two thieves who sprint across the Great Court carrying the glowing gold toilet ----------------
  const heroCam = (l) => ({ pos: A.p(0.3 + 0.2 * l, 0.75, 24 + 2.4 * l), look: A.p(0, 1.3, 14 + 2.4 * l), fov: 52, roll: 0.02 * Math.sin(l * 4) });
  const heroStage = (l, t, out) => { const z = 19.0 + 2.4 * l; moon(out, -40, 60, -200);
    who(out, 1, THIEF(0), -0.5, z, { mode: "march", stride: 1.3, phase: (t * 2.6) % 1, expr: "grin", arms: { l: ["out", 1], r: ["hold", 1] } }, GR);
    who(out, 2, THIEF(1), 0.55, z - 0.1, { mode: "march", stride: 1.3, phase: (t * 2.6 + 0.5) % 1, expr: "shock", arms: { l: ["hold", 1], r: ["out", 1] } }, GR);
    loo(out, "G", 0.02, 1.05 + Math.abs(Math.sin(t * 8.2)) * 0.06, z + 0.15, 1.0, { rot: Math.sin(t * 8) * 0.06 }); sparkle(out, t, 0.02, 1.2, z + 0.3, 0.3, 4);
    beam(out, -0.9, 2.2, z - 1.5, 0.5 + Math.sin(t * 3) * 0.2); beam(out, 1.0, 2.2, z - 2.0, -0.4 + Math.sin(t * 2.6) * 0.2);
    who(out, 3, COP, -1.8, z - 6.5, { mode: "march", stride: 1.2, phase: (t * 2.4) % 1, expr: "angry", arms: { l: ["point", 1], r: ["out", 1] } }, GR); };
  // 1 Thieves stole a toilet…
  shot({ a: 0, ...nite(), cam: heroCam, cInf: 0.8, focus: A.p(0, 1.1, 19), shadowR: 18, stage(t, out) { heroStage(t, t, out); mk(out, "?!", 0.9, 2.1, 19 + 2.4 * t, (t - T("toilet")) * 3, 0.45, "#ffd23a"); } });
  kick1(0.12); kick1(T("toilet"));
  // 2 …made of solid gold.: day, slow orbit low around the real 3D gold toilet in the palace bathroom, sparkles
  const t2 = S("made of");
  shot({ at: t2, ...indoor(), props: GL, cam: orbit([X0, 0, LZ], 1.9, 0.75, -0.55, 0.45, 0.55, 46), cInf: 1.0, focus: A.p(X0, 0.5, LZ), stage(t, out) { sparkle(out, t, X0, 0.75, LZ + 0.1, 0.32, 5); wd(out, "SOLID GOLD!", "#c8a020", X0, 1.55, LZ, (t - T("solid")) * 3, 1.3); } });
  kick1(T("gold"));
  // 3 Not gold paint.: a painter rolls gold paint onto a white toilet: big red X
  const t3 = S("Not gold");
  shot({ at: t3, ...indoor(), cam: tc([X0 + 1.6, 1.2, 0.4], [X0 + 0.2, 0.8, -2.4], [X0 + 1.2, 1.1, 0.0], [X0 + 0.2, 0.8, -2.4], 48, 0.9), cInf: 1.0, focus: A.p(X0, 0.8, -2.4), stage(t, out) { const u = (t - t3) / 0.6;
      loo(out, "W" + Math.round(Math.min(1, u) * 8), X0 - 0.15, 0.5, -2.5, 1.0, { white: true, paint: Math.min(1, u) });
      who(out, 5, WORK(1), X0 + 0.7, -2.2, { expr: "whistle", arms: { l: ["low", 1], r: ["out", 1] }, extra: XL.hold((g) => K.drawRoller(g), 512, 512, "r", 1.0, -30, 0), extraSide: "r", headTilt: Math.sin(t * 9) * 5 }, GR);
      mk(out, "X", X0 - 0.15, 0.9, -2.3, (t - T("paint")) * 3, 1.0, "#e8202a"); } });
  kick1(T("paint"));
  // 4 Real gold.: crane up the gold toilet, a REAL! stamp
  const t4 = S("Real gold");
  shot({ at: t4, ...indoor(), props: GL, cam: tc([X0 - 0.4, 0.35, LZ + 1.3], [X0, 0.45, LZ], [X0 - 0.6, 1.25, LZ + 1.5], [X0, 0.55, LZ], 46, 0.75), cInf: 1.1, focus: A.p(X0, 0.5, LZ), stage(t, out) { sparkle(out, t, X0, 0.8, LZ + 0.2, 0.3, 4); mk(out, "REAL!", X0 + 0.35, 1.1, LZ + 0.3, (t - T("Real")) * 4, 0.55, "#ffd23a"); } });
  kick1(T("Real") + 0.1);
  // 5 And it flushed.: top-down into the bowl: the water swirls, FLUSH!
  const t5 = S("And it flushed");
  shot({ at: t5, ...indoor(), props: GL, cam: (l) => ({ pos: A.p(X0, 1.75 - l * 0.4, LZ + 0.32), look: A.p(X0, 0.4, LZ + 0.05), fov: 46, roll: l * 1.6 }), cInf: 1.0, focus: A.p(X0, 0.45, LZ), near: 0.05,
    stage(t, out) { const k = Math.floor(t * 14) % 16; A.fx(out, "swirl" + k, (p) => { const g = p.g; g.clearRect(0, 0, 256, 256); for (let i = 0; i < 5; i++) { g.strokeStyle = `rgba(255,255,255,${0.8 - i * 0.12})`; g.lineWidth = 9; g.beginPath(); g.arc(128, 128, 20 + i * 20, k * 0.4 + i, k * 0.4 + i + 3.6); g.stroke(); } }, X0, 0.565, LZ + 0.04, 0.34, 0.34, { cw: 256, ch: 256, kind: "basic", flat: true });
      wd(out, "FLUSH!", "#2a7ac8", X0 + 0.15, 0.85, LZ + 0.25, (t - T("flushed")) * 3, 0.55); } });
  kick1(T("flushed"));
  // 6 An artist made it…: the artist whips a red velvet cloth off the gold toilet
  const t6 = S("An artist");
  shot({ at: t6, ...indoor(), props: GL, cam: tc([X0 + 1.8, 1.4, 1.2], [X0 + 0.3, 1.0, LZ], [X0 + 1.2, 1.25, 0.4], [X0 + 0.3, 1.0, LZ], 50, 1.5), cInf: 0.9, focus: A.p(X0 + 0.3, 1, LZ), stage(t, out) { const u = clamp01((t - T("made", t6)) * 2.5);
      if (u < 1) A.fx(out, "cloth", (p) => K.drawCloth(p.g), X0 + u * 0.9, 0.6 + u * 1.4, LZ + 0.2, 0.75, 0.94, { cw: 512, ch: 640, kind: "lit", bb: true, rot: -u * 1.2 });
      if (u > 0.3) sparkle(out, t, X0, 0.8, LZ + 0.2, 0.32, 4);
      who(out, 6, ARTIST, X0 + 0.95, LZ + 0.6, { expr: u > 0.5 ? "proud" : "sly", arms: { l: ["low", 1], r: u > 0.2 ? ["up", 1] : ["out", 1] } }, GR); mk(out, "TA-DA!", X0 + 0.95, 2.25, LZ + 0.7, (u - 0.5) * 2, 0.6, "#ffd23a"); } });
  // 7 …and named it…: the artist bows to his creation, crane up to the blank brass plaque on the wall
  const t7 = S("and named");
  shot({ at: t7, ...indoor(), props: GL, cam: tc([X0 - 1.2, 0.9, 0.6], [X0 + 0.1, 0.9, LZ], [X0 - 0.9, 1.45, -0.3], [X0 - 0.15, 1.35, -3.3], 48, 1.4), cInf: 0.8, focus: A.p(X0, 1.0, LZ), stage(t, out) {
      who(out, 6, ARTIST, X0 - 0.6, LZ + 0.95, { expr: "smile_closed", arms: { l: ["point", 1], r: ["hips", 1] }, headTilt: -10 + Math.sin(t * 3) * 4, tilt: 6 }, GR);
      A.fx(out, "plq0", (p) => K.drawPlaque(p.g, "?", ""), X0 - 0.75, 1.5, -3.32, 0.7, 0.35, { cw: 768, ch: 384, kind: "lit", normal: [0, 0, 1] }); } });
  // 8 …America.: punch into the brass plaque as its letters pop: AMERICA
  const t8 = S("America");
  shot({ at: t8, ...indoor(), props: GL, cam: tc([X0 - 0.7, 1.45, -1.9], [X0 - 0.9, 1.5, -3.32], [X0 - 0.85, 1.5, -2.4], [X0 - 0.9, 1.5, -3.32], 44, 1.0), cInf: 1.1, focus: A.p(X0 - 0.9, 1.5, -3.3), near: 0.05, stage(t, out) {
      A.fx(out, "plqA", (p) => K.drawPlaque(p.g, "AMERICA", "18-carat gold, working"), X0 - 0.9, 1.5, -3.32, 0.7, 0.35, { cw: 768, ch: 384, kind: "lit", normal: [0, 0, 1] }); sparkle(out, t, X0 - 0.9, 1.5, -3.25, 0.22, 3); } });
  kick1(T("America") + 0.05);
  // 9 Then a fancy English palace installed it.: drone glides over the Great Court toward the palace front, a delivery ute drives in
  const t9 = S("Then a fancy");
  shot({ at: t9, ...day(), cam: tc([18, 16, 80], [0, 6, 0], [10, 9, 46], [0, 6, -4], 52, 1.6), cInf: 0.3, focus: A.p(0, 6, 0), shadowR: 70, stage(t, out) { const l = t - t9; ute(out, 2, 40 - l * 7, Math.PI, "uteGreen");
      for (let i = 0; i < 4; i++) walker(out, 40 + i, FOLK(i), -10 + i * 3 + l * 0.8, 20 + (i % 2) * 6, t, [1, 0], {}, GR);
      lab(out, "PALACE", "#2a5aa8", 0, 15.2, 4, (t - T("palace", t9)) * 3, 6); } });
  // 10 …installed it.: low hero angle on the portico steps: two workmen carry the gold toilet up, sweating
  const t10 = S("installed");
  shot({ at: t10, ...day(), cam: tc([3.2, 0.5, 9], [0.2, 2.0, 2], [2.4, 0.6, 7.6], [0.2, 2.2, 1.5], 50, 1.2), cInf: 0.8, focus: A.p(0, 1.5, 3), shadowR: 16, stage(t, out) { const l = t - t10, z = 4.2 - l * 1.2, y = l < 0.5 ? GR + l * 1.0 : Math.min(STEP, GR + l * 1.0);
      who(out, 7, WORK(0), -0.5, z, { expr: "pained", arms: { l: ["out", 1], r: ["hold", 1] }, mode: "march", stride: 0.6, phase: (t * 1.6) % 1 }, y); who(out, 8, WORK(2), 0.55, z - 0.1, { expr: "nervous", arms: { l: ["hold", 1], r: ["out", 1] }, mode: "march", stride: 0.6, phase: (t * 1.6 + 0.5) % 1 }, y);
      loo(out, "G", 0.02, y + 0.95, z + 0.15, 1.0); sweat(out, t, -0.5, y + 1.75, z + 0.1); sparkle(out, t, 0, y + 1.1, z + 0.3, 0.3, 3); } });
  // 11 Yes. The palace…: drone tracks sideways along the giant columns of the portico
  const t11 = S("Yes");
  shot({ at: t11, ...day(), cam: tc([-9, 0.8, 17], [-1, 9, 0], [-5, 1.1, 14], [0, 10, 0], 52, 1.5), cInf: 0.3, focus: A.p(0, 7, 1), shadowR: 40, stage(t, out) { const l = t - t11; for (let i = 0; i < 6; i++) walker(out, 50 + i, FOLK(i + 2), -8 + i * 2.6 - l * 0.6, 6 + (i % 3) * 2.2, t, [-1, 0], {}, GR);
      mk(out, "YES!", -4 + l * 5.5, 5.5, 6, (t - T("Yes")) * 3, 1.8, "#ffd23a"); } });
  // 12 …where Winston Churchill was born.: crane down the palace wall to a blue plaque and a tiny crib with a bowler hat + cigar
  const t12 = S("where Winston");
  shot({ at: t12, ...day(), cam: tc([14.6, 3.4, 5.4], [14.2, 2.0, 0], [14.5, 1.7, 4.2], [14.2, 1.6, 0], 46, 1.5), cInf: 0.9, focus: A.p(14.2, 1.6, 0), shadowR: 10, stage(t, out) {
      A.fx(out, "blue", (p) => K.drawBlue(p.g, "WINSTON", "CHURCHILL", "BORN HERE"), 13.7, 2.35, 0.08, 1.1, 1.1, { cw: 512, ch: 512, kind: "lit", normal: [0, 0, 1] });
      A.fx(out, "crib", (p) => K.drawCrib(p.g), 14.7, GR + 0.5, 0.9, 1.2, 0.96, { cw: 640, ch: 512, kind: "lit", bb: true }); mk(out, "!", 15.3, 1.5, 0.8, (t - T("born")) * 3, 0.4, "#ffd23a"); } });
  kick1(T("born"));
  // 13 Visitors could book three minutes…: tracking along a long queue of visitors to the palace door; a butler holds up a 3:00 timer
  const t13 = S("Visitors");
  shot({ at: t13, ...day(), cam: lin([6.5, 1.5, 15], [-1.4, 0.05, -2.6], [1.0, 1.5, 6], 50, [-0.8, 0, -1.6]), cInf: 0.7, focus: A.p(1, 1.4, 6), shadowR: 18, stage(t, out) { const l = t - t13;
      for (let i = 0; i < 12; i++) { const z = 4.8 + i * 1.0, y = GR; who(out, 60 + i, FOLK(i), 0.3 + (i % 2) * 0.35, z, { expr: ["bored", "smile", "suspicious", "nervous"][i % 4], arms: { l: ["low", 1], r: [i % 3 ? "low" : "hips", 1] }, headTilt: Math.sin(t * 4 + i) * 6 }, y); }
      who(out, 59, STAFF, -1.4, 4.6, { expr: "stern", arms: { l: ["low", 1], r: ["up", 1] } }, GR); timer(out, "3:00", -1.25, 2.35, 4.7, 0.7);
      mk(out, "3 MIN", -1.4, 3.0, 4.6, (t - T("three", t13)) * 3, 0.7, "#c8202e"); } });
  kick1(T("three", t13));
  // 14 …on the golden throne.: a visitor sits on the gold toilet like a king; a crown drops onto his head; the 3:00 timer ticks
  const t14 = S("on the golden");
  shot({ at: t14, ...indoor(), props: GL, cam: tc([X0 + 0.5, 1.0, LZ + 2.7], [X0, 1.25, LZ], [X0 + 0.3, 1.1, LZ + 2.2], [X0, 1.3, LZ], 46, 1.4), cInf: 1.0, focus: A.p(X0, 1.1, LZ), stage(t, out) { const u = clamp01((t - T("throne")) * 3);
      who(out, 9, FOLK(3), X0, LZ + 0.12, { mode: "sit", expr: "proud", arms: { l: ["hips", 1], r: ["up", 1] }, headTilt: 4 }, SEAT - 0.08);
      A.fx(out, "crown", (p) => K.drawCrown(p.g), X0, 2.5 - u * 0.82, LZ + 0.2, 0.36, 0.27, { cw: 512, ch: 384, kind: "lit", bb: true }); sparkle(out, t, X0, 1.9, LZ + 0.3, 0.25, 3);
      timer(out, ["3:00", "2:59", "2:58"][Math.min(2, Math.floor((t - t14) * 2))], X0 + 0.85, 1.7, LZ + 0.3, 0.42); } });
  kick1(T("throne"));
  // 15 One visitor used his three minutes…: low tracking alongside the corridor: the red-cap visitor creeps toward the bathroom, eyes left and right
  const t15 = S("One visitor");
  shot({ at: t15, ...indoor(), cam: lin([X0 + 13, 1.1, 1.8], [-1.3, 0, 0], [X0 + 11, 1.3, -1.2], 48, [-1.3, 0, 0]), cInf: 0.9, focus: A.p(X0 + 11, 1.3, -1.2), stage(t, out) { const l = t - t15;
      who(out, 10, SELF, X0 + 11.6 - l * 1.3, -1.2, { mode: "march", stride: 0.7, phase: (t * 1.4) % 1, dir: [-1, 0], expr: "sly", headTilt: Math.sin(t * 5) * 10 }, GR);
      for (let i = 0; i < 2; i++) who(out, 11 + i, FOLK(i + 5), X0 + 7 - i * 2.5 - l * 0.4, -2.2, { expr: "bored", arms: { l: ["low", 1], r: ["low", 1] } }, GR);
      mk(out, "SHH!", X0 + 11.4 - l * 1.3, 2.25, -1.1, (t - T("visitor")) * 3, 0.5, "#ffffff"); } });
  // 16 …very carefully.: close on the toilet: he inspects every bolt with a huge magnifying glass
  const t16 = S("very carefully");
  shot({ at: t16, ...indoor(), props: GL, cam: orbit([X0, 0, LZ], 2.5, 1.1, 0.5, -0.45, 1.0, 46), cInf: 1.0, focus: A.p(X0 + 0.4, 0.8, LZ + 0.3), stage(t, out) {
      who(out, 10, SELF, X0 - 0.5, LZ + 0.35, { expr: "suspicious", arms: { l: ["low", 1], r: ["point", 1] }, extra: mag, extraSide: "r", headTilt: Math.sin(t * 3) * 6 }, GR);
      mk(out, "HMMM…", X0 - 0.5, 2.25, LZ + 0.6, (t - T("carefully")) * 3, 0.55, "#ffffff"); } });
  // 17 He took a selfie with the toilet.: he grins for a selfie, phone held high, FLASH
  const t17 = S("He took");
  shot({ at: t17, ...indoor(), props: GL, cam: tc([X0 + 0.5, 1.5, LZ + 2.6], [X0 + 0.25, 1.2, LZ], [X0 + 0.4, 1.45, LZ + 2.0], [X0 + 0.25, 1.2, LZ], 46, 1.9), cInf: 1.0, focus: A.p(X0 + 0.3, 1.3, LZ + 0.5), flash: (t) => { const k = t - T("selfie"); return k > 0 && k < 0.12 ? 0.6 : 0; },
    stage(t, out) { const f = t > T("selfie"); who(out, 10, SELF, X0 + 0.45, LZ + 0.55, { expr: f ? "grin" : "smile", arms: { l: ["hips", 1], r: ["up", 1] }, extra: phone("selfie", false), extraSide: "r", headTilt: -8 }, GR);
      mk(out, "CLICK!", X0 - 0.3, 2.1, LZ + 0.6, (t - T("selfie")) * 3, 0.5, "#ffffff"); sparkle(out, t, X0, 0.8, LZ + 0.2, 0.3, 3); } });
  kick1(T("selfie"));
  // 18 Then he photographed…: he turns from the toilet to the cubicle door, phone pointed at it, sneaky
  const t18 = S("Then he photographed");
  shot({ at: t18, ...indoor(), props: GL, cam: tc([X0 - 1.6, 1.3, 1.4], [X0 + 2.6, 1.3, -0.6], [X0 - 1.2, 1.3, 1.0], [X0 + 2.8, 1.2, -0.6], 48, 1.2), cInf: 0.8, focus: A.p(X0 + 2.4, 1.2, -0.6), stage(t, out) {
      who(out, 10, SELF, X0 + 2.4, -0.3, { expr: "sly", arms: { l: ["low", 1], r: ["point", 1] }, extra: phone("cam", false), extraSide: "r", headTilt: Math.sin(t * 6) * 6 }, GR);
      mk(out, "?", X0 + 2.0, 2.2, -0.2, (t - T("photographed")) * 3, 0.45, "#ffd23a"); } });
  // 19 …the lock on the door.: macro: the brass lock fills the frame, the phone slides in, CLICK + flash
  const t19 = S("the lock");
  shot({ at: t19, ...indoor(), cam: tc([X0 + 2.5, 1.25, -0.6], [X0 + 3.36, 1.2, -0.6], [X0 + 2.75, 1.22, -0.6], [X0 + 3.36, 1.2, -0.6], 46, 1.2), cInf: 1.2, focus: A.p(X0 + 3.36, 1.2, -0.6), near: 0.05, stage(t, out) { const k = t - T("lock");
      A.fx(out, "lock" + (k > 0.15 && k < 0.3 ? "f" : ""), (p) => K.drawLock(p.g, { flash: k > 0.15 && k < 0.3 }), X0 + 3.35, 1.2, -0.6, 0.9, 0.9, { cw: 768, ch: 768, kind: "lit", normal: [-1, 0, 0] });
      const s = clamp01((t - t19) * 2); A.fx(out, "phL", (p) => K.drawPhone(p.g, { screen: "lock" }), X0 + 2.95, 0.4 + s * 0.6, -0.95 + s * 0.15, 0.22, 0.4, { cw: 384, ch: 704, kind: "lit", normal: [-1, 0, 0] });
      mk(out, "CLICK!", X0 + 3.2, 1.62, -0.35, (k - 0.15) * 3, 0.3, "#ffffff"); } });
  kick1(T("lock") + 0.15);
  // 20 Next morning, before dawn…: night drone over the sleeping palace, moon, headlights crawl up the drive
  const t20 = S("Next morning");
  shot({ at: t20, ...nite(), cam: tc([-30, 26, 150], [0, 4, 60], [-18, 18, 128], [0, 2, 70], 52, 1.7), cInf: 0.2, focus: A.p(0, 2, 80), shadowR: 80, stage(t, out) { const l = t - t20; moon(out, -80, 120, -250);
      car(out, -1.2, 150 - l * 9, Math.PI, "carBlack"); ute(out, 1.4, 160 - l * 9, Math.PI, "uteGreen"); headl(out, -1.2, 150 - l * 9); headl(out, 1.4, 160 - l * 9); gate(out, 0);
      mk(out, "ZZZ", 0, 22, -2, (t - T("dawn")) * 2, 5, "#ffffff"); } });
  // 21 …cars smash through the gates.: ground level at the gate: the car bursts through, the gate leaves fly open, CRASH!
  const t21 = S("cars smash");
  shot({ at: t21, ...nite(), cam: tc([5.5, 0.45, 98], [0, 1.5, 106], [4.6, 0.5, 96.5], [0, 1.4, 104], 54, 1.6), cInf: 0.7, focus: A.p(0, 1.2, 104), shadowR: 18, stage(t, out) { const k = t - T("smash"), cz = 116 - (t - t21) * 9;
      car(out, 0, cz, Math.PI, "carBlack"); headl(out, 0, cz); gate(out, clamp01(k * 4), k > 0);
      if (k > 0) { mk(out, "CRASH!", 0, 3.2, 104, k * 3, 2.0, "#ff5a2a"); sparkle(out, t, 0, 1.2, 104, 1.0, 6); }
      } });
  kick1(T("smash")); kick1(T("gates"));
  // 22 Sledgehammers.: torchlit bathroom at night: a thief swings a sledgehammer at the toilet base, BANG!
  const t22 = S("Sledgehammers");
  shot({ at: t22, ...nite(), props: GL, cam: tc([X0 - 1.9, 1.0, LZ + 3.0], [X0 + 0.2, 1.1, LZ + 0.4], [X0 - 1.6, 1.0, LZ + 2.6], [X0 + 0.2, 1.1, LZ + 0.4], 48, 1.0), cInf: 1.0, focus: A.p(X0 + 0.4, 1.0, LZ + 0.4), stage(t, out) { const sw = Math.sin((t - t22) * 9);
      who(out, 14, THIEF(1), X0 + 0.5, LZ + 0.75, { expr: "angry", arms: { l: ["low", 1], r: [sw > 0 ? "overhead" : "chop", 1] }, extra: hammer, extraSide: "r" }, GR);
      beam(out, X0 - 0.9, 2.4, LZ + 0.2, 0.9); mk(out, "BANG!", X0 - 0.2, 1.3, LZ + 0.4, sw < -0.5 ? 1 : 0, 0.6, "#ff5a2a"); } });
  kick1(T("Sledgehammers") + 0.2);
  // 23 Crowbars.: another thief levers the toilet off the floor with a crowbar, CREAK
  const t23 = S("Crowbars");
  shot({ at: t23, ...nite(), props: GL, cam: tc([X0 + 1.6, 1.0, LZ + 2.7], [X0 - 0.2, 0.9, LZ + 0.3], [X0 + 1.4, 1.0, LZ + 2.4], [X0 - 0.2, 0.9, LZ + 0.3], 46, 0.5), cInf: 1.0, focus: A.p(X0, 0.6, LZ), stage(t, out) {
      who(out, 15, THIEF(2), X0 - 0.45, LZ + 0.65, { expr: "pained", arms: { l: ["hold", 1], r: ["chop", 1] }, extra: crow, extraSide: "r", tilt: -8 + Math.sin(t * 20) * 3 }, GR);
      mk(out, "CREAK!", X0 + 0.3, 1.2, LZ + 0.4, (t - T("Crowbars")) * 4, 0.5, "#ffd23a"); } });
  // 24 In under five minutes…: the thieves run out down the corridor with the toilet; a giant timer counts down
  const t24 = S("In under");
  shot({ at: t24, ...nite(), cam: lin([X0 + 15, 1.0, 1.6], [-2.0, 0, 0], [X0 + 10, 1.2, -1], 50, [-1.2, 0, 0]), cInf: 0.8, focus: A.p(X0 + 10, 1.2, -1), stage(t, out) { const l = t - t24, x = X0 + 6 + l * 3.0;
      who(out, 16, THIEF(0), x, -1.2, { mode: "march", stride: 1.4, phase: (t * 2.8) % 1, dir: [1, 0], expr: "grin" }, GR); who(out, 17, THIEF(1), x - 1.3, -1.0, { mode: "march", stride: 1.4, phase: (t * 2.8 + 0.5) % 1, dir: [1, 0], expr: "shock" }, GR);
      loo(out, "G", x - 0.65, 1.0 + Math.abs(Math.sin(t * 9)) * 0.06, -1.05, 0.95); beam(out, x + 0.8, 1.7, -1.0, -1.3);
      const sec = Math.max(0, 300 - Math.floor(l * 160)); timer(out, `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`, X0 + 9.6 - l * 1.2, 2.6, -2.4, 0.9); } });
  // 25 …it's gone.: day? no: torchlight on the empty plinth, the cut pipe dripping, GONE!
  const t25 = S("it's gone");
  shot({ at: t25, ...nite(), cam: tc([X0 + 0.2, 1.2, LZ + 3.4], [X0, 0.5, LZ], [X0 + 0.1, 0.9, LZ + 2.2], [X0, 0.45, LZ], 46, 0.8), cInf: 0.9, focus: A.p(X0, 0.4, LZ), stage(t, out) {
      beam(out, X0 + 0.6, 1.8, LZ + 0.8, -0.3); wd(out, "GONE!", "#e8202a", X0, 1.4, LZ + 0.2, (t - T("gone")) * 3, 1.2); mk(out, "?", X0 + 0.6, 0.8, LZ + 0.2, (t - T("gone")) * 2, 0.4, "#ffd23a"); } });
  kick1(T("gone"));
  // 26 They ripped it straight out of the pipes…: ECU on the torn pipe: a jet of water explodes out, SPLOOSH
  const t26 = S("They ripped");
  shot({ at: t26, ...nite(), cam: tc([X0 + 0.8, 0.45, LZ + 1.0], [X0, 0.7, LZ - 0.3], [X0 + 0.55, 0.55, LZ + 0.7], [X0, 0.75, LZ - 0.3], 48, 1.9), cInf: 1.1, focus: A.p(X0, 0.75, LZ - 0.1), near: 0.05, stage(t, out) { const k = t - T("pipes"), w = k > 0 ? 1.4 : 0.5;
      spray(out, t, X0, 0.74 + w * 0.42, LZ + 0.05, w); flood(out, t, X0, LZ + 0.6, 0.6 + Math.max(0, k) * 1.6); beam(out, X0 - 0.5, 1.6, LZ + 0.6, 0.6);
      mk(out, "SPLOOSH!", X0 - 0.15, 1.65, LZ + 0.2, k * 3, 0.6, "#4ab0ff"); } });
  kick1(T("pipes"));
  // 27 …so water gushed through the palace.: night, low at the portico: water cascades down the grand steps, a rubber duck rides it
  const t27 = S("so water");
  shot({ at: t27, ...nite(), cam: tc([4.5, 0.4, 9.0], [0, 1.2, 1.5], [3.5, 0.5, 7.4], [0, 1.1, 1.5], 50, 2.0), cInf: 0.7, focus: A.p(0, 0.8, 3), shadowR: 16, stage(t, out) { const l = t - t27; moon(out, -60, 80, -220);
      A.fx(out, "doorL", (p) => { p.g.fillStyle = "#ffe8a0"; p.g.fillRect(0, 0, 64, 64); }, 0, 3.4, 0.1, 3.0, 5.0, { cw: 64, ch: 64, kind: "basic", normal: [0, 0, 1] });
      fall(out, t, 0, 1.2, 1.7, 3.0, 1.9, [0, 0.55, 0.83]); flood(out, t, 0, 5.8, 6 + l * 3, GR + 0.03); fall(out, t + 0.3, 0, 2.2, 0.15, 2.8, 2.4, [0, 0, 1]);
      A.fx(out, "duck", (p) => K.drawDuck(p.g), -0.4 + l * 0.2, 0.95 - l * 0.35, 2.4 + l * 1.3, 0.4, 0.4, { cw: 256, ch: 256, kind: "lit", bb: true, rot: Math.sin(t * 6) * 0.2 });
      who(out, 18, COP, 2.0, 5.2, { expr: "shock", arms: { l: ["up", 1], r: ["up", 1] }, tilt: Math.sin(t * 8) * 8 }, GR); mk(out, "SPLASH!", -1.5, 2.6, 4, (t - T("gushed")) * 3, 0.9, "#4ab0ff"); } });
  // 28 And the toilet?: dawn drone pulls up and back from the empty, flooded court
  const t28 = S("And the toilet");
  shot({ at: t28, ...day({ light: "golden", sunAz: 150, sunEl: 12 }), cam: tc([0, 3, 30], [0, 3, 0], [0, 14, 56], [0, 5, 0], 52, 1.1), cInf: 0.2, focus: A.p(0, 4, 10), shadowR: 70, stage(t, out) { flood(out, t, 0, 8, 16, GR + 0.03);
      for (let i = 0; i < 3; i++) who(out, 19 + i, COP, -3 + i * 3, 12 + (i % 2) * 2, { expr: "worried", arms: { l: ["low", 1], r: ["shrug", 1] }, headTilt: Math.sin(t * 4 + i) * 8 }, GR); mk(out, "?", 0, 6, 10, (t - T("toilet", t28)) * 3, 3, "#ffd23a"); } });
  // 29 Wait, it gets worse.: stinger: the getaway car speeds off down the avenue, camera tracking beside it, red flash
  const t29 = S("Wait");
  shot({ at: t29, ...day({ light: "golden", sunAz: 120, sunEl: 12 }), cam: lin([7.0, 2.0, 136.5], [0, 0, 14], [0, 1.7, 139], 50, [0, 0, 14]), cInf: 0.5, focus: A.p(0, 1, 140), shadowR: 30, flash: (t) => { const k = t - T("worse"); return k > 0 && k < 0.1 ? 0.5 : 0; },
    stage(t, out) { const l = t - t29; car(out, 0, 138 + l * 14, 0, "carBlack"); loo(out, "G", 0.0, GR + 1.95 + Math.abs(Math.sin(t * 10)) * 0.05, 137.2 + l * 14, 0.9); wd(out, "WORSE!", "#e8202a", 0, 3.6, 139 + l * 14, (t - T("worse")) * 3, 2.4); } });
  kick1(T("worse"));
  // 30 It was never found.: detectives with torches search the gravel court with magnifying glasses, crane up
  const t30 = S("It was never");
  shot({ at: t30, ...day(), cam: tc([3.5, 1.2, 19.5], [0, 0.9, 14], [4.0, 3.6, 20.5], [0, 0.7, 14], 50, 1.4), cInf: 0.5, focus: A.p(0, 1, 14), shadowR: 22, stage(t, out) {
      for (let i = 0; i < 4; i++) who(out, 22 + i, COP, -3 + i * 2, 13 + (i % 2) * 2.5, { expr: ["suspicious", "worried", "annoyed", "suspicious"][i], arms: { l: ["low", 1], r: ["point", 1] }, extra: mag, extraSide: "r", headTilt: Math.sin(t * 3 + i) * 10 }, GR);
      wd(out, "NOT FOUND", "#2a2a36", 0, 3.8, 14, (t - T("found")) * 3, 2.6); } });
  kick1(T("found"));
  // 31 Prosecutors believe it was chopped up…: top-down on a workbench: a saw cuts the gold toilet into chunks
  const t31 = S("Prosecutors");
  shot({ at: t31, ...indoor(), cam: topd(BENCH, 1.5, 0.3, 0.4, -0.3), cInf: 1.0, focus: A.p(...BENCH), near: 0.05, stage(t, out) { const k = t - T("chopped");
      if (k < 0) A.fx(out, "looF", (p) => K.drawLoo(p.g), BENCH[0], BENCH[1] + 0.01, BENCH[2], 0.55, 0.69, { cw: 512, ch: 640, kind: "lit", flat: true });
      else for (let i = 0; i < 6; i++) { const d = Math.min(1, k * 2) * 0.22; A.fx(out, "ch" + i, (p) => K.drawChunk(p.g, i), BENCH[0] + Math.cos(i) * d + (i % 3 - 1) * 0.14, BENCH[1] + 0.01, BENCH[2] + Math.sin(i * 1.7) * d + (Math.floor(i / 3) - 0.5) * 0.2, 0.22, 0.22, { cw: 256, ch: 256, kind: "lit", flat: true, rot: i + k }); }
      A.fx(out, "saw", (p) => K.drawSaw(p.g), BENCH[0] + 0.1 + Math.sin(t * 22) * 0.06, BENCH[1] + 0.05, BENCH[2] - 0.05, 0.6, 0.2, { cw: 768, ch: 256, kind: "lit", flat: true, rot: 0.5 });
      mk(out, "CHOP!", BENCH[0] - 0.2, BENCH[1] + 0.08, BENCH[2] + 0.25, k * 3, 0.28, "#ff5a2a"); } });
  kick1(T("chopped"));
  // 32 …and sold as gold.: workshop: a thief stacks gold bars on the bench, a WE BUY GOLD sign, coins rain
  const t32 = S("and sold");
  shot({ at: t32, ...indoor(), cam: tc([WX + 1.8, 1.4, 1.4], [WX, 1.2, -1.6], [WX + 1.2, 1.3, 0.8], [WX, 1.2, -1.6], 48, 1.5), cInf: 0.9, focus: A.p(WX, 1.2, -1.6), stage(t, out) { const n = Math.min(5, 1 + Math.floor((t - t32) * 4));
      for (let i = 0; i < n; i++) A.fx(out, "ingot", (p) => K.drawIngot(p.g), WX - 0.5 + (i % 3) * 0.35, 1.13 + Math.floor(i / 3) * 0.16, -1.5, 0.34, 0.17, { cw: 384, ch: 192, kind: "lit", bb: true });
      who(out, 26, THIEF(0), WX + 0.7, -2.0, { expr: "grin", arms: { l: ["up", 1], r: ["up", 1] } }, GR); coins(out, t, WX + 0.2, 1.1, -1.6, 10, 1.6, 2.0);
      sign(out, "buy", "WE BUY GOLD", "", "#c8a020", WX - 0.6, 2.3, -3.9, 1.6, { normal: [0, 0, 1] }); mk(out, "SOLD!", WX - 0.2, 2.05, -1.4, (t - T("sold")) * 3, 0.55, "#2a9a3a"); } });
  kick1(T("sold"));
  // 33 In court, the selfie…: crane down through the courtroom: judge in a long wig on the bench, red-cap guy in the dock
  const t33 = S("In court");
  shot({ at: t33, ...indoor(), cam: tc([CX + 0.6, 3.6, 3.2], [CX, 2.0, -4], [CX + 0.3, 2.4, 0.6], [CX, 2.2, -4], 48, 1.5), cInf: 0.5, focus: A.p(CX, 1.5, -2), stage(t, out) {
      who(out, 30, ROBE(0), CX, -4.0, { expr: "stern", arms: { l: ["low", 1], r: ["low", 1] }, headTilt: Math.sin(t * 2) * 4 }, GR + 0.7); wig(out, CX, 2.5, -3.85, true, 0.6);
      who(out, 10, SELF, CX + 4.7, 0.6, { expr: "nervous", arms: { l: ["low", 1], r: ["low", 1] }, headTilt: Math.sin(t * 5) * 6 }, GR + 0.4);
      who(out, 31, ROBE(1), CX - 3.5, 1.4, { expr: "talk_o", arms: { l: ["hips", 1], r: ["point", 1] } }, GR); wig(out, CX - 3.5, 1.85, 1.5, false, 0.36);
      for (let i = 0; i < 5; i++) who(out, 32 + i, FOLK(i + 1), CX - 4 + i * 1.3, 3.2 + (i % 2) * 1.1, { expr: "suspicious", arms: { l: ["low", 1], r: ["low", 1] } }, GR + 0.1); } });
  // 34 …guy was asked: close on the guy in the dock, sweating, eyes darting
  const t34 = S("guy was");
  shot({ at: t34, ...indoor(), cam: tc([CX + 3.4, 1.7, 3.4], [CX + 4.7, 1.55, 0.6], [CX + 3.7, 1.6, 2.7], [CX + 4.7, 1.5, 0.6], 46, 2.2), cInf: 1.0, focus: A.p(CX + 4.7, 1.5, 0.6), stage(t, out) {
      who(out, 10, SELF, CX + 4.7, 0.6, { expr: "nervous", arms: { l: ["low", 1], r: ["face", 0.6] }, headTilt: Math.sin(t * 7) * 7 }, GR + 0.4); sweat(out, t, CX + 4.7, 2.2, 0.75);
      mk(out, "GULP", CX + 5.3, 2.3, 0.7, (t - T("asked")) * 3, 0.5, "#ffffff"); } });
  // 35 …what was it like?: low hero angle on the barrister at the lectern, wig on, finger pointing, speech bubble
  const t35 = S("what was");
  shot({ at: t35, ...indoor(), cam: tc([CX - 2.4, 0.9, 3.0], [CX - 3.5, 1.6, 0.9], [CX - 2.6, 0.95, 2.6], [CX - 3.5, 1.65, 0.9], 46, 1.1), cInf: 1.0, focus: A.p(CX - 3.5, 1.6, 1.1), stage(t, out) {
      who(out, 31, ROBE(1), CX - 3.5, 1.4, { expr: "talk_e", arms: { l: ["hips", 1], r: ["point", 1] }, headTilt: Math.sin(t * 5) * 5 }, GR); wig(out, CX - 3.5, 1.85, 1.5, false, 0.36);
      bub(out, "b35", "WHAT WAS IT LIKE?", "#2a2a36", CX - 3.0, 2.25, 1.6, (t - T("what")) * 3, 1.3); } });
  // 36 His review?: push in on the guy in the dock: he closes his eyes, remembering, hearts float up
  const t36 = S("His review");
  shot({ at: t36, ...indoor(), cam: tc([CX + 3.6, 1.6, 2.8], [CX + 4.7, 1.6, 0.6], [CX + 4.1, 1.62, 1.9], [CX + 4.7, 1.62, 0.6], 44, 0.9), cInf: 1.1, focus: A.p(CX + 4.7, 1.6, 0.6), stage(t, out) {
      who(out, 10, SELF, CX + 4.7, 0.6, { expr: "smile_closed", arms: { l: ["low", 1], r: ["face", 1] }, headTilt: 10 + Math.sin(t * 2) * 4 }, GR + 0.4);
      for (let i = 0; i < 3; i++) { const ph = (t * 0.9 + i / 3) % 1; A.fx(out, "heart", (p) => DR.heart(p), CX + 4.4 + i * 0.3, 2.1 + ph * 0.8, 0.8, 0.18, 0.18, { cw: 256, ch: 256, kind: "basic", bb: true }); } } });
  // 37 Splendid.: the gold toilet glows on a review card: five stars, SPLENDID
  const t37 = S("Splendid");
  shot({ at: t37, ...indoor(), props: GL, cam: orbit([X0, 0, LZ], 2.0, 1.0, -0.3, 0.5, 0.8, 46), cInf: 0.9, focus: A.p(X0, 0.7, LZ), stage(t, out) { sparkle(out, t, X0, 0.8, LZ + 0.2, 0.35, 5);
      const u = clamp01((t - t37) * 4); A.fx(out, "rev" + Math.round(u * 6), (p) => K.drawReview(p.g, "SPLENDID"), X0, 1.45 + (1 - u) * 0.2, LZ + 0.3, 1.1 * (0.6 + 0.4 * u), 0.55 * (0.6 + 0.4 * u), { cw: 768, ch: 384, kind: "basic", bb: true }); } });
  kick1(T("Splendid") + 0.1);
  // 38 So guard your bathroom.: a royal guard in a tall bearskin stands stiff beside a plain white toilet, eyes sliding sideways; orbit
  const t38 = S("So guard");
  shot({ at: t38, ...indoor(), props: WL, cam: orbit([X0 + 0.4, 0, LZ], 2.6, 1.1, 0.35, -0.5, 1.2, 48), cInf: 0.8, focus: A.p(X0 + 0.5, 1.2, LZ + 0.4), stage(t, out) {
      who(out, 40, GUARD, X0 + 0.75, LZ + 0.5, { expr: t > T("bathroom") ? "suspicious" : "stern", arms: { l: ["low", 1], r: ["head", 1] } }, GR); mk(out, "!", X0 + 0.75, 2.6, LZ + 0.6, (t - T("bathroom")) * 3, 0.4, "#ffd23a"); } });
  kick1(T("guard"));
  // 39 Because one night in England…: loop: night drone down the drive toward the palace, the getaway cars racing in, the gates closed
  const tL = S("Because one");
  shot({ at: tL, ...nite(), cam: tc([3, 7, 130], [0, 3, 60], [1.0, 2.6, 52], [0, 1.6, 22], 52, END - tL), cInf: 0.3, focus: A.p(0, 2, 60), shadowR: 60, stage(t, out) { const l = t - tL; moon(out, -40, 60, -200);
      car(out, -1.2, 118 - l * 14, Math.PI, "carBlack"); headl(out, -1.2, 118 - l * 14); gate(out, l > 0.4 ? clamp01((l - 0.4) * 4) : 0, l > 0.4); } });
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
