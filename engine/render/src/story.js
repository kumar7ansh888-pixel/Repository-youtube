// Shot plan for "He Traded a Paperclip for a House" (vertical 1080x1920), timed to voice/words.json. Captions are burned later.
// Facts (SCRIPT.md sources: Wikipedia "One red paperclip", My Modern Met 2024): Kyle MacDonald, July 2005 - July 2006, 14 online trades:
// red paperclip -> fish-shaped pen -> hand-sculpted doorknob -> Coleman camp stove -> Honda generator (NYFD confiscated it first) -> "instant party"
// (empty keg, IOU for beer, neon Budweiser sign) -> Ski-Doo snowmobile (comedian Michel Barrette) -> trip to Yahk, BC -> box truck -> recording contract
// -> a year of rent in Phoenix -> an afternoon with Alice Cooper -> a motorized KISS snow globe (fans complained) -> a role in "Donna on Demand"
// (Corbin Bernsen collects snow globes) -> a two-storey house at 503 Main Street, Kipling, Saskatchewan (offered by the town for the role).
// Every main location is the real 3D CLIP prairie-town set in world.js (Main Street, the house, fire hall, highway + box truck, grain elevator).
import * as K from "./draw_clip.js";
import { CLIP } from "./world.js";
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
  const A = at(CLIP);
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
  const GR = 0.12, SW = 0.17, RD = 0.14, TB = [7, 0.76, -1];
  const day = (o = {}) => ({ light: "day", sunAz: 200, sunEl: 50, fogFar: 2500, ...o });
  const nite = (o = {}) => ({ light: "night", sunAz: 140, sunEl: 40, fogFar: 1800, ...o });
  const indoor = (o = {}) => ({ light: "day", sunAz: 160, sunEl: 62, fogFar: 2500, shadowR: 8, ...o });
  const tc = (p0, l0, p1, l1, fov = 50, dur = 2.0) => push(A.p(...p0), A.p(...l0), A.p(...p1), A.p(...l1), fov, dur);
  const lin = (p0, v, l0, fov = 50, vl = v) => (l) => ({ pos: A.p(p0[0] + v[0] * l, p0[1] + v[1] * l, p0[2] + v[2] * l), look: A.p(l0[0] + vl[0] * l, l0[1] + vl[1] * l, l0[2] + vl[2] * l), fov, roll: 0 });
  const orbit = (c, r, y, a0, da, ly, fov = 50) => (l) => { const a = a0 + da * l; return { pos: A.p(c[0] + Math.sin(a) * r, y, c[2] + Math.cos(a) * r), look: A.p(c[0], ly, c[2]), fov, roll: 0 }; };
  const topd = (C, h0, dh, r0, dr) => (l) => ({ pos: A.p(C[0], C[1] + h0 - l * dh, C[2] + 0.3), look: A.p(C[0], C[1], C[2]), fov: 50, roll: r0 + l * dr });
  const q8 = (x) => Math.round((((x % 1) + 1) % 1) * 8) / 8;
  // people
  const KYLE = { jacket: "#e0262e", pants: "#2a3a5a", boots: INK, hat: "hair", hair: "#5a3a22", skin: "#f2d2b6", build: "adult" };
  const FOLK = (v) => v % 3 === 1 ? { jacket: ["#c8503a", "#6a9a4a", "#5a8fc2"][v % 3], pants: "#3a3a48", boots: INK, hat: "hair", dress: ["#d9a441", "#c25a7a", "#5a8fc2", "#6a9a4a"][v % 4], hair: HAIR[v % 6], skin: SKIN[v % 6], build: "adult" }
    : { jacket: ["#3a5a8a", "#7a3a2a", "#2f5a46", "#8a6a3a", "#4a4a6a"][v % 5], pants: ["#e8dcc0", "#3a3a48", "#5a4a3a"][v % 3], boots: INK, hat: v % 4 === 0 ? "cap" : "hair", cap: "#3a5a8a", hair: HAIR[v % 6], skin: SKIN[v % 6], build: "adult" };
  const FIRE = (v) => ({ jacket: "#2a2a30", pants: "#2a2a30", boots: INK, hat: "helmet", cap: "#d8282e", hair: HAIR[v % 6], skin: SKIN[(v + 1) % 6], belt: "#f2d23a", build: v ? "adult" : "stout" });
  const COMIC = { jacket: "#e89a2a", pants: "#7a3aa0", boots: INK, hat: "hair", hair: "#2a201a", skin: "#ecd0b6", moustache: "#2a201a", build: "stout" };
  const ACTOR = { jacket: "#1d1b24", pants: "#1d1b24", boots: INK, hat: "hair", hair: "#9a9aa0", skin: "#f2d2b6", build: "adult" };
  const FAN = { jacket: "#1d1b24", pants: "#3a3a48", boots: INK, hat: "hair", hair: "#1a1a1e", skin: "#e8b894", build: "adult" };
  // camera-facing offset: move a point d metres toward the camera (keeps held items in front of the body card)
  const tow = (x, z, d) => { if (!CAM) return [x, z]; const dx = CAM.pos[0] - (CLIP[0] + x), dz = CAM.pos[2] - (CLIP[2] + z), n = Math.hypot(dx, dz) || 1; return [x + dx / n * d, z + dz / n * d]; };
  const item = (out, key, draw, cw, ch, x, y, z, w, o = {}) => { const [X, Z] = tow(x, z, o.d ?? 0.18); A.fx(out, key, draw, X, y, Z, w, w * ch / cw, { cw, ch, kind: "lit", bb: true, ...o }); };
  const clip = (out, x, y, z, w, o = {}) => item(out, "clip" + (o.shine ? "s" : ""), (p) => K.drawClip(p.g, o), 512, 256, x, y, z, w, o);
  const fish = (out, t, x, y, z, w = 0.5) => { const k = Math.round(Math.sin(t * 9) * 4) / 4; item(out, "fish" + k, (p) => K.drawFishPen(p.g, { flop: k }), 512, 256, x, y, z, w); };
  const knob = (out, x, y, z, w = 0.4, o = {}) => item(out, "knob", (p) => K.drawKnob(p.g), 384, 384, x, y, z, w, o);
  const stove = (out, t, x, y, z, w = 0.8, o = {}) => { const k = Math.floor(t * 12) % 12; item(out, "stove" + k, (p) => K.drawStove(p.g, k), 512, 384, x, y, z, w, o); };
  const gen = (out, t, x, y, z, w = 0.9, o = {}) => { const k = Math.floor(t * 14) % 10; item(out, "gen" + k, (p) => K.drawGen(p.g, k), 512, 384, x, y, z, w, o); };
  const keg = (out, x, y, z, w = 0.55, o = {}) => item(out, "keg", (p) => K.drawKeg(p.g), 384, 512, x, y, z, w, o);
  const iou = (out, x, y, z, w = 0.6, o = {}) => item(out, "iou", (p) => K.drawIOU(p.g), 512, 384, x, y, z, w, o);
  const neon = (out, on, x, y, z, w = 1.4, o = {}) => item(out, "neon" + (on > 0.5 ? 1 : 0), (p) => K.drawNeon(p.g, on > 0.5 ? 1 : 0.1), 768, 384, x, y, z, w, o);
  const sled = (out, x, y, z, w = 2.2, o = {}) => item(out, "sled" + (o.dust ? "d" : "") + (o.flip ? "f" : ""), (p) => { K.drawSled(p.g, o); if (o.flip) { const c = document.createElement("canvas"); c.width = 768; c.height = 384; c.getContext("2d").drawImage(p.g.canvas, 0, 0); p.g.clearRect(0, 0, 768, 384); p.g.save(); p.g.scale(-1, 1); p.g.drawImage(c, -768, 0); p.g.restore(); } }, 768, 384, x, y, z, w, o);
  const record = (out, t, x, y, z, w = 0.8) => { const k = Math.floor(t * 10) % 12; item(out, "rec" + k, (p) => K.drawRecord(p.g, k * 0.52), 512, 512, x, y, z, w); };
  const key = (out, x, y, z, w = 0.9, o = {}) => item(out, "key", (p) => K.drawKey(p.g), 512, 512, x, y, z, w, o);
  const pass = (out, x, y, z, w = 0.5, o = {}) => item(out, "pass", (p) => K.drawPass(p.g), 512, 768, x, y, z, w, o);
  const globe = (out, t, x, y, z, w = 0.5, o = {}) => { const k = Math.floor(t * 12) % 36; item(out, "glb" + k, (p) => K.drawGlobe(p.g, k), 512, 640, x, y, z, w, o); };
  const clapper = (out, open, x, y, z, w = 0.6) => { const k = Math.round(clamp01(open) * 4) / 4; item(out, "clap" + k, (p) => K.drawClapper(p.g, k), 512, 512, x, y, z, w); };
  const swap = (out, t, x, y, z, w = 0.8) => { const k = Math.floor(t * 10) % 16; item(out, "swap" + k, (p) => K.drawSwap(p.g, k * 0.39), 512, 512, x, y, z, w, { kind: "basic", d: 0.3 }); };
  const note = (out, t, x, y, z, n = 4) => { for (let i = 0; i < n; i++) { const ph = (t * 0.8 + i / n) % 1; item(out, "note" + (i % 2), (p) => K.drawNote(p.g, i % 2 ? "#ff4aa0" : "#ffd23a"), 256, 256, x + Math.sin(i * 2.4 + ph * 3) * 0.6, y + ph * 1.2, z, 0.28 * Math.sin(ph * Math.PI), { kind: "basic", d: 0.3 }); } };
  const picket = (out, s, col, x, y, z, w = 0.6) => item(out, "pk" + s, (p) => K.drawPicket(p.g, s, col), 512, 640, x, y, z, w, { d: 0.12 });
  const beam = (out, x, y, z, rot, col) => A.fx(out, "beam" + (col || ""), (p) => K.drawBeam(p.g, col), x, y, z, 1.6, 4.6, { cw: 256, ch: 768, kind: "soft", bb: true, rot });
  const stamp = (out, s, col, x, y, z, u, w = 1.4) => { if (u <= 0) return; const k = Math.round(Math.max(1, 2.2 - u * 4) * 8) / 8; item(out, "stp" + s + k, (p) => K.drawStamp(p.g, s, col), 768, 256, x, y, z, w * k, { kind: "basic", d: 0.4 }); };
  const truckCard = (out, t, x, y, z, w = 5.2, nrm = [0, 0, 1]) => { const k = Math.floor(t * 6) % 2; A.fx(out, "ftr" + k, (p) => K.drawFireTruck(p.g, k / 6 + 0.01), x, y, z, w, w / 2, { cw: 1024, ch: 512, kind: "lit", normal: nrm }); };
  const laptop = (out, n, t, x, y, z, w = 0.7, o = {}) => { const k = Math.floor(t * 2) % 2; A.fx(out, "lap" + n + "_" + k, (p) => K.drawLaptop(p.g, n, k / 2), x, y, z, w, w * 0.625, { cw: 1024, ch: 640, kind: "lit", ...o }); };
  const bow = (out, x, y, z, w = 3.0, o = {}) => A.fx(out, "bow", (p) => K.drawBow(p.g), x, y, z, w, w * 2 / 3, { cw: 768, ch: 512, kind: "lit", ...o });
  const leaf = (out, t, x, y, z, n = 8, sp = 4, h = 4) => { for (let i = 0; i < n; i++) { const ph = (t * 0.5 + hh(i, 9)) % 1; A.fx(out, "leaf", (p) => K.drawLeaf(p.g), x + (hh(i, 3) - 0.5) * sp, y + h * (1 - ph), z + (hh(i, 4) - 0.5) * 1.5, 0.3, 0.3, { cw: 256, ch: 256, kind: "basic", bb: true, rot: t * 3 + i }); } };
  // held-item helpers on the rig (sit exactly in the hand)
  const hClip = XL.hold((g) => K.drawClip(g, { shine: true }), 512, 256, "r", 2.6, 0, -10);
  const hClipS = XL.hold((g) => K.drawClip(g, {}), 512, 256, "r", 0.5, 0, 0);
  const H = (draw, cw, ch, s = 1, side = "r", dx = 0, dy = 0) => XL.hold(draw, cw, ch, side, s, dx, dy);
  const day2 = (o = {}) => day({ sunAz: 210, sunEl: 48, ...o });

  // ---------------- 1 He traded one paperclip…: hook, low camera running backwards up the path ahead of Kyle, who marches out of THE HOUSE holding a giant red paperclip overhead
  const heroStage = (t, out, l) => { const z = -2.2 + 1.1 * l;
    who(out, 1, KYLE, 0, z, { mode: "march", stride: 1.2, phase: (t * 2.2) % 1, expr: "grin", arms: { l: ["out", 1], r: ["up", 1] } }, GR);
    clip(out, 0.38, 2.25 + Math.abs(Math.sin(t * 4.4)) * 0.06, z, 1.15, { shine: true, rot: Math.sin(t * 4.4) * 0.12, d: 0.25 }); sparkle(out, t, 0.4, 2.3, z + 0.3, 0.3, 4); };
  shot({ at: 0, ...day2(), cam: (l) => ({ pos: A.p(0.9 - 0.3 * l, 0.55, 2.6 + 1.1 * l), look: A.p(0, 1.6, -4 + 1.1 * l), fov: 54, roll: 0.03 * Math.sin(l * 3) }), cInf: 0.6, focus: A.p(0, 1.4, -1), shadowR: 18,
    stage(t, out) { heroStage(t, out, t); } });
  kick1(T("paperclip"));
  // 2 …for a house.: drone crane up + back: Kyle on the lawn, arms up, the whole two-storey house revealed, confetti
  const t2 = S("for a house");
  shot({ at: t2, ...day2(), cam: tc([3, 1.6, 6.5], [0, 2.6, -6], [5, 7.5, 14], [0, 4, -8], 52, 1.1), cInf: 0.4, focus: A.p(0, 3, -8), shadowR: 30, stage(t, out) {
      who(out, 1, KYLE, 0, 0.2, { expr: "laugh", arms: { l: ["up", 1], r: ["up", 1] }, s: 1 }, GR); clip(out, 0.4, 2.3, 0.2, 1.0, { shine: true, d: 0.25 });
      confetti(out, t, 0, 3.5, -1, 9, 9); wd(out, "A HOUSE!", "#e0262e", 0, 8.6, -4, (t - T("house")) * 3, 4.2); } });
  kick1(T("house"));
  // 3 One tiny…: ground-level macro on the garden table: the paperclip lying on the wood, the camera slides in low across the tabletop
  const t3 = S("One tiny");
  shot({ at: t3, ...day2(), cam: tc([TB[0] + 0.45, TB[1] + 0.2, TB[2] + 0.6], [TB[0], TB[1] + 0.02, TB[2] + 0.1], [TB[0] + 0.22, TB[1] + 0.13, TB[2] + 0.38], [TB[0], TB[1] + 0.02, TB[2] + 0.1], 40, 0.9), cInf: 1.2, focus: A.p(TB[0], TB[1], TB[2]), near: 0.03, shadowR: 6, stage(t, out) {
      A.fx(out, "clipF", (p) => K.drawClip(p.g, {}), TB[0], TB[1] + 0.012, TB[2] + 0.1, 0.2, 0.1, { cw: 512, ch: 256, kind: "lit", flat: true, rot: 0.3 });
      mk(out, "TINY", TB[0] - 0.02, TB[1] + 0.12, TB[2] + 0.02, (t - T("tiny")) * 3, 0.13, "#ffd23a"); } });
  // 4 …red, useless paperclip.: top-down spiral onto the table: the paperclip spins, a tag pops: WORTH: NOTHING
  const t4 = S("red useless");
  shot({ at: t4, ...day2(), cam: (l) => ({ pos: A.p(TB[0], TB[1] + 0.9 - l * 0.25, TB[2] + 0.05), look: A.p(TB[0], TB[1], TB[2]), fov: 44, roll: l * 0.9 }), cInf: 1.0, focus: A.p(TB[0], TB[1], TB[2]), shadowR: 6, stage(t, out) {
      A.fx(out, "clipF", (p) => K.drawClip(p.g, {}), TB[0], TB[1] + 0.012, TB[2], 0.18, 0.09, { cw: 512, ch: 256, kind: "lit", flat: true, rot: 0.3 + (t - t4) * 2.4 });
      A.fx(out, "tag0", (p) => DR.label(p, "WORTH: NOTHING", "#5a5e66"), TB[0] + 0.02, TB[1] + 0.02, TB[2] + 0.11, 0.3 * clamp01((t - T("useless")) * 4), 0.12 * clamp01((t - T("useless")) * 4), { cw: 768, ch: 256, kind: "basic", flat: true, rot: -0.1 + (t - t4) * 0.0 }); } });
  kick1(T("useless") + 0.05);
  // 5 He posted online…: orbit around Kyle at the garden table typing on a laptop, the street behind
  const t5 = S("He posted");
  shot({ at: t5, ...day2(), cam: orbit([TB[0], 0, TB[2]], 2.4, 1.3, 0.7, -0.45, 1.0, 46), cInf: 0.8, focus: A.p(TB[0], 1.0, TB[2]), shadowR: 10, stage(t, out) {
      who(out, 1, KYLE, TB[0], TB[2] - 0.9, { expr: "sly", arms: { l: ["feed", 1], r: ["feed", 1] }, headTilt: Math.sin(t * 6) * 3 }, GR);
      A.fx(out, "lapB", (p) => { const g = p.g; g.clearRect(0, 0, 512, 320); R(g, 10, 10, 492, 300, 20, "#2a2a30", 8); R(g, 30, 30, 452, 260, 6, "#9ac8f0", 0); }, TB[0], TB[1] + 0.17, TB[2] - 0.3, 0.42, 0.26, { cw: 512, ch: 320, kind: "lit", normal: [0, 0.3, -1] });
      A.fx(out, "clipF", (p) => K.drawClip(p.g, {}), TB[0] + 0.3, TB[1] + 0.012, TB[2] + 0.1, 0.12, 0.06, { cw: 512, ch: 256, kind: "lit", flat: true, rot: 0.3 }); } });
  // 6 "Trade me something better.": push into the laptop screen as the words type out, the POST button flashes
  const t6 = S("Trade me");
  shot({ at: t6, ...day2(), cam: tc([TB[0] + 0.25, TB[1] + 0.55, TB[2] + 0.75], [TB[0], TB[1] + 0.25, TB[2] - 0.2], [TB[0] + 0.05, TB[1] + 0.35, TB[2] + 0.35], [TB[0], TB[1] + 0.25, TB[2] - 0.25], 44, 1.8), cInf: 1.0, focus: A.p(TB[0], TB[1] + 0.25, TB[2] - 0.25), near: 0.04, shadowR: 6, stage(t, out) {
      const n = Math.floor(clamp01((t - t6) / 1.1) * 27); laptop(out, n, t, TB[0], TB[1] + 0.25, TB[2] - 0.25, 0.62, { normal: [0, 0.15, 1] });
      A.fx(out, "kb", (p) => { const g = p.g; g.clearRect(0, 0, 512, 256); R(g, 6, 6, 500, 244, 16, "#3a3a42", 6); for (let r = 0; r < 4; r++) for (let c = 0; c < 12; c++) R(g, 24 + c * 39, 24 + r * 52, 32, 40, 5, "#55555e", 0); }, TB[0], TB[1] + 0.012, TB[2] - 0.0, 0.6, 0.3, { cw: 512, ch: 256, kind: "lit", flat: true });
      if (t > T("better")) mk(out, "POST!", TB[0] + 0.2, TB[1] + 0.05, TB[2] - 0.15, (t - T("better")) * 3, 0.22, "#3aa04a"); } });
  kick1(T("better"));
  // 7 Someone offered a pen…: tracking alongside a stranger who strides down the sidewalk holding out a pen; Kyle waits by the gate
  const t7 = S("Someone");
  shot({ at: t7, ...day2(), cam: (l) => ({ pos: A.p(-5.6 + 1.1 * l, 1.3, 9.0), look: A.p(-4.0 + 1.1 * l, 1.2, 4.2), fov: 48, roll: 0 }), cInf: 0.6, focus: A.p(-3 + 1.3 * (0.5), 1.2, 4.5), shadowR: 16, stage(t, out) { const l = t - t7;
      walker(out, 2, FOLK(1), -5.0 + 1.3 * l, 4.4, t, [1, 0], { expr: "smile", arms: { l: ["low", 1], r: ["out", 1] } }, SW); fish(out, t, -4.6 + 1.3 * l, 1.15, 4.4, 0.32);
      who(out, 1, KYLE, -2.4, 4.0, { expr: "look_up", arms: { l: ["hips", 1], r: ["low", 1] }, view: [-1, 0.4] }, SW); } });
  // 8 …shaped like a fish.: close-up: the fish pen flops in the stranger's hand, Kyle's shocked face; FISH?!
  const t8 = S("shaped");
  shot({ at: t8, ...day2(), cam: tc([-1.3, 1.5, 8.2], [-1.6, 1.4, 4.2], [-1.6, 1.45, 7.4], [-1.6, 1.4, 4.2], 46, 1.4), cInf: 1.0, focus: A.p(-1.6, 1.35, 4.3), shadowR: 8, stage(t, out) {
      who(out, 2, FOLK(1), -2.35, 4.3, { expr: "grin", arms: { l: ["low", 1], r: ["out", 1] } }, SW); fish(out, t, -1.75, 1.2 + Math.sin(t * 9) * 0.03, 4.4, 0.5);
      who(out, 1, KYLE, -0.85, 4.1, { expr: "shock", arms: { l: ["face", 1], r: ["low", 1] } }, SW); wd(out, "FISH?!", "#2a7ac0", -1.6, 2.05, 4.3, (t - T("fish")) * 3, 0.8); } });
  kick1(T("fish"));
  // 9 The pen became…: orbit around the swap on the sidewalk: pen goes out, swap arrows spin
  const t9 = S("The pen");
  shot({ at: t9, ...day2(), cam: orbit([-1.2, 0, 4.4], 3.6, 1.6, -0.5, 0.5, 1.2, 48), cInf: 0.6, focus: A.p(-1.2, 1.2, 4.4), shadowR: 12, stage(t, out) { const u = clamp01((t - t9) * 1.6);
      who(out, 1, KYLE, -0.5, 4.4, { expr: "grin", arms: { l: ["low", 1], r: ["out", 1] } }, SW); who(out, 3, FOLK(2), -1.9, 4.4, { expr: "smile", arms: { l: ["out", 1], r: ["low", 1] } }, SW);
      fish(out, t, lerp(-0.85, -1.55, u), 1.2, 4.4, 0.34); swap(out, t, -1.2, 2.2, 4.4, 0.7); } });
  // 10 …a handmade doorknob.: crane up on the doorknob held high in the sun, sparkles
  const t10 = S("handmade");
  shot({ at: t10, ...day2(), cam: tc([-0.2, 0.9, 7.8], [-0.4, 1.7, 4.4], [-0.1, 1.5, 7.2], [-0.4, 1.85, 4.4], 46, 1.3), cInf: 1.0, focus: A.p(-0.5, 2.0, 4.4), shadowR: 8, stage(t, out) {
      who(out, 1, KYLE, -0.5, 4.3, { expr: "proud", arms: { l: ["hips", 1], r: ["up", 1] } }, SW); knob(out, -0.15, 2.25 + Math.sin(t * 3) * 0.04, 4.3, 0.42); sparkle(out, t, -0.15, 2.3, 4.5, 0.25, 4);
      mk(out, "HANDMADE!", -0.4, 2.8, 4.3, (t - T("doorknob")) * 3, 0.9, "#ffd23a"); } });
  kick1(T("doorknob"));
  // 11 The doorknob became…: low tracking across a neighbour lawn: Kyle walks the knob over to a camper with a stove
  const t11 = S("The doorknob");
  shot({ at: t11, ...day2(), cam: (l) => ({ pos: A.p(14.5 + 1.0 * l, 2.4, 4.0), look: A.p(19.2 + 0.6 * l, 0.8, -2.3), fov: 50, roll: 0 }), cInf: 0.6, focus: A.p(19, 1, -2.5), shadowR: 14, stage(t, out) { const l = t - t11;
      walker(out, 1, KYLE, 17.0 + 1.1 * l, -2.4, t, [1, 0], { expr: "grin", arms: { l: ["low", 1], r: ["out", 1] } }, GR); knob(out, 17.45 + 1.1 * l, 1.15, -2.4, 0.26);
      who(out, 4, FOLK(3), 21.3, -2.6, { expr: "smile", arms: { l: ["point", 1], r: ["low", 1] }, view: [-1, 0.3] }, GR); stove(out, t, 20.0, 0.36, -1.9, 0.6, { d: 0 }); } });
  // 12 …a camping stove.: ground-level macro: blue flames on the camp stove right in the lens, Kyle grinning behind
  const t12 = S("camping");
  shot({ at: t12, ...day2(), cam: tc([19.0, 0.5, -5.3], [20.4, 0.9, -0.5], [19.25, 0.6, -4.8], [20.5, 0.95, -0.5], 46, 1.2), cInf: 1.0, focus: A.p(19.9, 0.4, -2.5), near: 0.05, shadowR: 10, stage(t, out) {
      stove(out, t, 19.75, 0.3, -2.6, 0.6, { d: 0 }); who(out, 1, KYLE, 21.0, -1.0, { expr: "laugh", arms: { l: ["hips", 1], r: ["shoulder", 1] }, view: [-0.4, -1] }, GR);
      mk(out, "STOVE!", 19.9, 0.85, -2.4, (t - T("stove")) * 3, 0.35, "#ff8a3a"); } });
  kick1(T("stove"));
  // 13 The stove became a generator…: low dolly along the sidewalk past the shops: Kyle proudly beside a rattling red generator
  const t13 = S("The stove");
  shot({ at: t13, ...day2(), cam: (l) => ({ pos: A.p(7.5 + 0.9 * l, 0.7, 11.2), look: A.p(10.4 + 0.6 * l, 1.0, 15.2), fov: 50, roll: 0 }), cInf: 0.6, focus: A.p(11, 1, 15.5), shadowR: 14, stage(t, out) {
      who(out, 1, KYLE, 11.2, 15.4, { expr: "proud", arms: { l: ["hips", 1], r: ["point", 1] }, view: [-0.3, -1] }, SW); gen(out, t, 10.1, 0.55, 15.3, 0.9, { d: 0 });
      wd(out, "VRRRM!", "#d8282e", 10.1, 1.5, 15.2, (t - T("generator")) * 3, 0.9); } });
  // 14 …and firefighters…: wide angled street at the fire hall: the fire truck rolls out of the garage, firefighters march toward Kyle
  const t14 = S("and firefighters");
  shot({ at: t14, ...day2(), cam: tc([2, 3.2, 3.0], [16, 1.2, 15], [3.5, 2.6, 4.2], [16, 1.2, 15], 50, 1.1), cInf: 0.4, focus: A.p(14, 1.2, 15), shadowR: 24, stage(t, out) { const l = t - t14;
      truckCard(out, t, 18.0, 1.35, 15.8 - Math.min(1.5, l * 1.3), 5.2, [-0.25, 0, -1]);
      for (let i = 0; i < 3; i++) walker(out, 5 + i, FIRE(i), 15.6 - l * 1.2 - i * 0.7, 14.6 + (i % 2) * 0.5, t, [-1, -0.2], { expr: "stern", arms: { l: ["out", 1], r: ["point", 1] } }, SW);
      who(out, 1, KYLE, 11.2, 15.4, { expr: "shock", arms: { l: ["shrug", 1], r: ["shrug", 1] } }, SW); gen(out, t, 10.1, 0.55, 15.3, 0.9, { d: 0 }); } });
  kick1(T("firefighters"));
  // 15 …confiscated it.: firefighters carry the generator away; CONFISCATED stamp slams; orbit
  const t15 = S("confiscated");
  shot({ at: t15, ...day2(), cam: orbit([12, 0, 15.2], 4.0, 1.5, Math.PI - 0.25, 0.3, 1.2, 48), cInf: 0.6, focus: A.p(12, 1.2, 15.2), shadowR: 12, stage(t, out) { const l = t - t15;
      for (let i = 0; i < 2; i++) walker(out, 5 + i, FIRE(i), 12.2 + l * 0.9 + i * 0.75, 15.3, t, [1, 0], { expr: "stern", arms: { l: ["hold", 1], r: ["hold", 1] } }, SW);
      gen(out, t, 12.55 + l * 0.9, 0.95, 15.3, 0.8, { d: 0.25 }); who(out, 1, KYLE, 10.6, 15.5, { expr: "sad", arms: { l: ["out", 1], r: ["out", 1] }, view: [1, 0.2] }, SW);
      stamp(out, "CONFISCATED", "#d8202a", 12, 2.3, 15.2, (t - T("confiscated")) * 2, 1.9); } });
  kick1(T("confiscated") + 0.1);
  // 16 (…it.) Kyle alone, a slow push in on his sad face while the fire truck pulls away behind; tear drops
  // 17 Got it back… traded it for a party: Kyle sprints down the road hugging the generator (tracking), confetti erupts on "party"
  const t17 = S("Got it");
  shot({ at: T("it", t15) + 0.25, ...day2(), cam: tc([10.0, 1.6, 12.2], [10.6, 1.5, 15.4], [10.3, 1.55, 13.4], [10.6, 1.5, 15.4], 46, 1.1), cInf: 1.0, focus: A.p(10.6, 1.5, 15.5), shadowR: 8, stage(t, out) { const l = t - t15;
      truckCard(out, t, 22 + l * 2, 1.35, 13.8, 5.2, [-0.25, 0, -1]); who(out, 1, KYLE, 10.6, 15.5, { expr: "sad", arms: { l: ["low", 1], r: ["low", 1] }, view: [0, -1] }, SW); tears(out, t, 10.6, 1.62, 15.2); } });
  shot({ at: t17, ...day2(), cam: (l) => ({ pos: A.p(30 - 2.6 * l, 1.1, 12.8), look: A.p(26 - 2.6 * l, 1.1, 9.0), fov: 50, roll: 0.02 * Math.sin(l * 5) }), cInf: 0.6, focus: A.p(26, 1.1, 9.5), shadowR: 14, stage(t, out) { const l = t - t17;
      walker(out, 1, KYLE, 27.5 - 2.6 * l, 9.3, t, [-1, 0], { stride: 1.4, phase: (t * 2.8) % 1, expr: t > T("party", t17) ? "laugh" : "grin", arms: { l: ["hold", 1], r: ["hold", 1] } }, RD);
      if (t < T("party", t17)) gen(out, t, 27.5 - 2.6 * l, 1.0, 9.3, 0.7, { d: 0.25 }); else { confetti(out, t, 24 - 2.6 * l + 2.6 * (T("party", t17) - t17), 2.4, 9.3, 5, 5); mk(out, "PARTY!", 26.8 - 2.6 * l, 2.3, 9.3, (t - T("party", t17)) * 3, 1.0, "#ff4aa0"); } } });
  kick1(T("party"));
  // 18 …an empty keg: low ground macro: the keg rolls down the road straight at the lens, EMPTY echoes
  const t18 = S("an empty");
  shot({ at: t18, ...day2(), cam: tc([3, 0.35, 11.5], [-2, 0.5, 10], [2.2, 0.3, 11.2], [-2, 0.5, 10], 46, 1.3), cInf: 1.0, focus: A.p(-1, 0.4, 10), shadowR: 10, stage(t, out) { const l = t - t18;
      keg(out, -3 + l * 1.4, 0.42, 10.2, 0.55, { rot: -(l * 1.4) / 0.28, d: 0 }); walker(out, 1, KYLE, -5.2 + l * 1.4, 9.4, t, [1, 0], { expr: "grin", arms: { l: ["out", 1], r: ["point", 1] } }, RD);
      wd(out, "EMPTY...", "#5a5e66", -2.0 + l, 1.5, 10.2, (t - T("keg")) * 3, 0.9); } });
  // 19 …a beer IOU: top-down: the IOU note flutters down onto the garden table and spins
  const t19 = S("a beer");
  shot({ at: t19, ...day2(), cam: (l) => ({ pos: A.p(TB[0], TB[1] + 1.4 - l * 0.4, TB[2] + 0.05), look: A.p(TB[0], TB[1], TB[2]), fov: 46, roll: -0.4 + l * 0.9 }), cInf: 1.0, focus: A.p(TB[0], TB[1], TB[2]), shadowR: 6, stage(t, out) { const u = clamp01((t - t19) * 2.2);
      A.fx(out, "iouF", (p) => K.drawIOU(p.g), TB[0], TB[1] + 0.02 + (1 - u) * 0.5, TB[2], 0.6, 0.45, { cw: 512, ch: 384, kind: "lit", flat: true, rot: (1 - u) * 2.5 });
      mk(out, "IOU", TB[0] + 0.25, TB[1] + 0.2, TB[2] + 0.15, (t - T("IOU")) * 3, 0.2, "#ffd23a"); } });
  // 20 …a neon sign.: crane up the café front as the neon BEER sign flickers on above the awning
  const t20 = S("a neon");
  shot({ at: t20, ...day2(), cam: tc([-15, 1.2, 10.5], [-18, 2.6, 17], [-15.5, 2.4, 11.5], [-18, 3.2, 17], 48, 1.2), cInf: 0.8, focus: A.p(-18, 3.2, 17), shadowR: 12, stage(t, out) { const on = t > T("sign") ? 1 : (Math.floor(t * 14) % 3 === 0 ? 1 : 0);
      A.fx(out, "neonW" + on, (p) => K.drawNeon(p.g, on ? 1 : 0.1), -18, 3.45, 16.85, 2.4, 1.2, { cw: 768, ch: 384, kind: on ? "basic" : "lit", normal: [0, 0, -1] });
      who(out, 1, KYLE, -17.0, 15.8, { expr: "grin", arms: { l: ["up", 1], r: ["point", 1] }, view: [0, 1] }, SW); keg(out, -18.4, 0.45, 15.9, 0.5, { d: 0 }); } });
  kick1(T("sign"));
  // 21 A comedian swapped a snowmobile…: tracking alongside a laughing comedian riding a yellow snowmobile down the summer road (no snow!)
  const t21 = S("A comedian");
  shot({ at: t21, ...day2(), cam: (l) => ({ pos: A.p(-30 + 3.0 * l, 1.4, 16.0), look: A.p(-27 + 3.0 * l, 1.0, 10.0), fov: 50, roll: 0 }), cInf: 0.6, focus: A.p(-27, 1, 10), shadowR: 16, stage(t, out) { const l = t - t21, x = -27.5 + 3.0 * l;
      who(out, 9, COMIC, x - 0.3, 9.8, { mode: "sit", expr: t > T("swapped") ? "barker_o" : "laugh", arms: { l: ["out", 1], r: ["up", 1] }, headTilt: Math.sin(t * 7) * 6 }, RD + 0.55 + Math.abs(Math.sin(t * 9)) * 0.04);
      sled(out, x, 0.62 + Math.abs(Math.sin(t * 9)) * 0.04, 10.0, 2.2, { d: -0.1, dust: true });
      lab(out, "COMEDIAN", "#e89a2a", x - 0.3, 2.5, 9.8, (t - t21) * 3, 1.3); mk(out, "NO SNOW?!", x + 1.8, 1.9, 10, (t - T("snowmobile")) * 3, 1.1, "#4ab0ff"); } });
  // 22 …for that party.: orbit around the comedian dancing with the keg under the glowing neon sign, confetti
  const t22 = S("for that party");
  shot({ at: t22, ...day2(), cam: orbit([-18, 0, 15.4], 3.4, 1.5, Math.PI + 0.35, -0.6, 1.5, 48), cInf: 0.6, focus: A.p(-18, 1.5, 15.4), shadowR: 12, stage(t, out) {
      A.fx(out, "neonW1", (p) => K.drawNeon(p.g, 1), -18, 3.45, 16.85, 2.4, 1.2, { cw: 768, ch: 384, kind: "basic", normal: [0, 0, -1] });
      who(out, 9, COMIC, -18.2, 15.4, { expr: "laugh", arms: { l: ["up", 1], r: ["hold", 1] }, tilt: Math.sin(t * 8) * 8, headTilt: Math.sin(t * 8) * 8 }, SW + Math.abs(Math.sin(t * 8)) * 0.08);
      keg(out, -17.75, 1.05 + Math.abs(Math.sin(t * 8)) * 0.08, 15.4, 0.42, { d: 0.25, rot: Math.sin(t * 8) * 0.2 }); confetti(out, t, -18, 2.6, 15.0, 4, 4); } });
  // 23 The snowmobile became a trip…: Kyle rides the snowmobile through the summer grass beyond town, grass spraying; low tracking
  const t23 = S("The snowmobile");
  shot({ at: t23, ...day2(), cam: (l) => ({ pos: A.p(100 + 4.0 * l, 0.8, 22.5), look: A.p(103 + 4.0 * l, 1.0, 17.5), fov: 50, roll: 0.02 * Math.sin(l * 6) }), cInf: 0.6, focus: A.p(103, 1, 17.5), shadowR: 16, stage(t, out) { const l = t - t23, x = 102.5 + 4.0 * l, b = Math.abs(Math.sin(t * 10)) * 0.05;
      who(out, 1, KYLE, x - 0.3, 17.8, { mode: "sit", expr: "laugh", arms: { l: ["out", 1], r: ["up", 1] } }, 0.12 + 0.55 + b);
      sled(out, x, 0.6 + b, 18.0, 2.2, { d: -0.1, dust: true }); mk(out, "WHEEE!", x + 0.8, 2.3, 18, (t - T("trip")) * 3, 0.9, "#ffd23a"); } });
  // 24 …a town called Yahk.: drone fly-past along the highway: the WELCOME TO YAHK sign, Kyle with a suitcase waves
  const t24 = S("a town called");
  shot({ at: t24, ...day2(), cam: tc([140, 5.5, 26], [150, 1.6, 17], [146, 2.2, 22], [150, 1.8, 16.5], 50, 1.5), cInf: 0.5, focus: A.p(150, 1.8, 16.5), shadowR: 18, stage(t, out) {
      A.fx(out, "yahk", (p) => K.drawYahk(p.g), 150, 1.9, 16.2, 3.2, 2.13, { cw: 768, ch: 512, kind: "lit", normal: [-0.35, 0, 1] });
      who(out, 1, KYLE, 148.5, 16.8, { expr: "grin", arms: { l: ["hold", 1], r: ["up", 1] }, headTilt: Math.sin(t * 6) * 6, view: [0.4, 1] }, 0.12);
      A.fx(out, "case", (p) => { const g = p.g; g.clearRect(0, 0, 384, 320); R(g, 30, 80, 324, 220, 20, "#8a4a2a", 10); R(g, 140, 30, 104, 60, 14, null, 10); line(g, [[30, 190], [354, 190]], "#5a2a1a", 8); }, 148.0, 0.4, 17.1, 0.5, 0.42, { cw: 384, ch: 320, kind: "lit", bb: true });
      wd(out, "YAHK?!", "#2a7a4a", 150, 4.0, 16.3, (t - T("Yahk")) * 3, 1.6); } });
  kick1(T("Yahk"));
  // 25 Then a truck.: fast orbit around the real 3D box truck on the highway shoulder, Kyle standing on the roof waving
  const t25 = S("Then a truck");
  shot({ at: t25, ...day2(), cam: orbit([204, 0, 4.8], 9.5, 2.6, 0.9, -0.75, 2.4, 50), cInf: 0.5, focus: A.p(204, 2.4, 4.8), shadowR: 18, stage(t, out) {
      who(out, 1, KYLE, 202.8, 4.8, { expr: "laugh", arms: { l: ["up", 1], r: ["up", 1] }, headTilt: Math.sin(t * 7) * 6 }, 3.5); mk(out, "TRUCK!", 204, 6.0, 4.8, (t - T("truck")) * 3, 1.3, "#2f6ab0"); } });
  kick1(T("truck"));
  // 26 Then a record deal.: low hero angle on the sidewalk: Kyle spins a gold record over his head, music notes fly
  const t26 = S("Then a record");
  shot({ at: t26, ...day2(), cam: tc([-31, 0.4, 12.0], [-32.5, 1.9, 15.4], [-32.0, 0.5, 12.4], [-32.5, 2.0, 15.4], 50, 1.6), cInf: 0.8, focus: A.p(-32.5, 1.8, 15.5), shadowR: 12, stage(t, out) {
      who(out, 1, KYLE, -32.6, 15.5, { expr: "laugh", arms: { l: ["out", 1], r: ["up", 1] } }, SW); record(out, t, -32.2, 2.35, 15.5, 0.62); note(out, t, -32.4, 2.0, 15.5, 4);
      lab(out, "RECORD DEAL", "#c8202e", -32.6, 2.95, 15.5, (t - T("record")) * 3, 1.6); } });
  // 27 Then a year of free rent.: Kyle hugs a giant key on the porch of a bungalow, calendar pages fly off; crane down
  const t27 = S("Then a year");
  shot({ at: t27, ...day2(), cam: tc([-15.5, 3.4, 1.8], [-18, 1.4, -4.4], [-16.2, 1.7, 0.4], [-18, 1.3, -4.4], 48, 1.8), cInf: 0.8, focus: A.p(-18, 1.3, -4.4), shadowR: 12, stage(t, out) {
      who(out, 1, KYLE, -18, -4.2, { expr: "smile_closed", arms: { l: ["hold", 1], r: ["hold", 1] }, headTilt: -8 }, GR); key(out, -17.7, 1.25, -4.2, 0.95, { d: 0.25, rot: Math.sin(t * 4) * 0.08 });
      for (let i = 0; i < 5; i++) { const ph = (t * 0.9 + i / 5) % 1; A.fx(out, "cal" + (i % 3), (p) => { const g = p.g; g.clearRect(0, 0, 256, 320); R(g, 10, 10, 236, 300, 12, "#ffffff", 8); R(g, 10, 10, 236, 70, 12, "#c8202e", 8); txt(g, ["JAN", "JUN", "DEC"][i % 3], 128, 46, 50, "Bangers", "#ffffff", INK, 0, 200); txt(g, "" + (1 + i * 6), 128, 200, 110, "Bangers", "#2a2a36", INK, 0, 200); }, -18.8 + i * 0.4 + ph * 0.8, 1.6 + ph * 1.6, -3.8, 0.3, 0.375, { cw: 256, ch: 320, kind: "lit", bb: true, rot: ph * 4 + i }); } } });
  kick1(T("rent"));
  // 28 Then an afternoon with Alice Cooper.: stage lights on the town plaza: Kyle flashes the VIP pass and rocks out, beams sweep, ROCK! (no likeness of the star: just the pass)
  const t28 = S("Then an afternoon");
  shot({ at: t28, ...day2(), cam: orbit([2, 0, 15.2], 3.6, 1.2, Math.PI - 0.55, 0.5, 1.6, 50), cInf: 0.6, focus: A.p(2, 1.5, 15.3), shadowR: 12, stage(t, out) {
      who(out, 1, KYLE, 2.2, 15.4, { expr: "grin", arms: { l: ["up", 1], r: ["out", 1] }, headTilt: Math.sin(t * 9) * 10, tilt: Math.sin(t * 9) * 5 }, SW); pass(out, 2.6, 1.25, 15.4, 0.46, { d: 0.25, rot: Math.sin(t * 5) * 0.1 });
      beam(out, 0.6, 2.6, 16.2, 0.5 + Math.sin(t * 3) * 0.3, "255,90,170"); beam(out, 3.6, 2.6, 16.4, -0.5 + Math.sin(t * 2.6) * 0.3, "120,200,255"); mk(out, "ROCK!", 1.4, 2.6, 15.3, (t - T("Alice")) * 3, 0.9, "#ff4aa0"); } });
  kick1(T("Cooper"));
  // 29 Then… it gets weirder.: stinger: the camera cranes up and rolls over Kyle's tilted, suspicious face; swirl
  const t29 = S("Then it gets");
  shot({ at: t29, ...day2(), cam: (l) => ({ pos: A.p(2.2 + Math.sin(l * 1.6) * 1.4, 1.5 + l * 0.9, 15.4 - 2.2 + l * 0.6), look: A.p(2.2, 1.55, 15.4), fov: 46 - l * 6, roll: -0.25 + l * 0.35 }), cInf: 1.0, focus: A.p(2.2, 1.55, 15.4), shadowR: 10, flash: (t) => t > T("weirder") && t < T("weirder") + 0.1 ? 0.5 : 0, stage(t, out) {
      who(out, 1, KYLE, 2.2, 15.4, { expr: "suspicious", arms: { l: ["hips", 1], r: ["head", 1] }, headTilt: 14 }, SW); mk(out, "?!", 2.9, 2.3, 15.4, (t - T("weirder")) * 3, 0.7, "#ffd23a"); } });
  kick1(T("weirder"));
  // 30 He traded Alice Cooper…: tracking along the sidewalk as Kyle hands the VIP pass to a rock fan, who screams with joy
  const t30 = S("He traded Alice");
  shot({ at: t30, ...day2(), cam: (l) => ({ pos: A.p(40 + 0.9 * l, 1.3, 10.6), look: A.p(42.5 + 0.9 * l, 1.25, 15.4), fov: 48, roll: 0 }), cInf: 0.6, focus: A.p(43, 1.25, 15.4), shadowR: 12, stage(t, out) { const u = clamp01((t - T("Alice", t30)) * 1.5);
      who(out, 1, KYLE, 42.2, 15.4, { expr: "grin", arms: { l: ["low", 1], r: ["out", 1] } }, SW); who(out, 10, FAN, 43.8, 15.4, { expr: u > 0.5 ? "laugh" : "gasp", arms: { l: ["out", 1], r: u > 0.6 ? ["up", 1] : ["out", 1] } }, SW);
      pass(out, lerp(42.6, 43.5, u), 1.2 + Math.sin(u * Math.PI) * 0.3, 15.4, 0.36, { d: 0.25 }); globe(out, t, lerp(43.4, 42.6, u), 1.15, 15.4, 0.3, { d: 0.25 }); } });
  // 31 …for a snow globe.: slow orbit close on the snow globe in Kyle's hands, snow swirling, Kyle shrugs grinning
  const t31 = S("for a snow");
  shot({ at: t31, ...day2(), cam: orbit([42.2, 0, 15.4], 1.9, 1.4, Math.PI - 0.3, 0.35, 1.35, 44), cInf: 1.0, focus: A.p(42.2, 1.3, 15.4), shadowR: 8, stage(t, out) {
      who(out, 1, KYLE, 42.2, 15.4, { expr: "grin", arms: { l: ["hold", 1], r: ["hold", 1] }, headTilt: 8 }, SW); globe(out, t, 42.2, 1.22, 15.4, 0.5, { d: 0.25 }); sparkle(out, t, 42.2, 1.3, 15.6, 0.25, 3);
      wd(out, "...SNOW GLOBE?", "#4ab0ff", 42.2, 2.35, 15.4, (t - T("globe")) * 3, 1.2); } });
  kick1(T("globe"));
  // 32 His fans were furious.: drone descends on an angry crowd in the street waving signs, a phone of furious comments up front
  const t32 = S("His fans");
  shot({ at: t32, ...day2(), cam: tc([-4, 7.5, 18.5], [-2, 1.2, 9.5], [-3.2, 3.2, 15.5], [-2, 1.4, 9.5], 50, 1.9), cInf: 0.5, focus: A.p(-2, 1.4, 9.8), shadowR: 18, stage(t, out) {
      const S1 = ["WHY?!", "NOOO!", "BOO!", "WHAT?!", "WHY?!", "NOOO!"]; for (let i = 0; i < 6; i++) { const x = -5 + i * 1.25, z = 9.2 + (i % 2) * 1.2, b = Math.abs(Math.sin(t * 7 + i)) * 0.1;
        who(out, 20 + i, FOLK(i + 2), x, z, { expr: i % 2 ? "angry" : "annoyed", arms: { l: ["up", 1], r: ["low", 1] } }, RD + b); picket(out, S1[i], i % 2 ? "#c8202e" : "#2a2a36", x - 0.3, 2.35 + b, z, 0.55); }
      A.fx(out, "angry" + Math.min(5, Math.floor((t - t32) * 3) + 1), (p) => K.drawAngry(p.g, Math.min(5, Math.floor((t - t32) * 3) + 1)), -1.2, 1.6, 13.2, 0.62, 1.13, { cw: 384, ch: 704, kind: "lit", bb: true }); } });
  kick1(T("furious"));
  // 33 But an actor who collects snow globes…: tracking alongside the actor strolling down the sidewalk with an armful of snow globes, sparkles
  const t33 = S("But an");
  shot({ at: t33, ...day2(), cam: (l) => ({ pos: A.p(-50 + 1.2 * l, 1.25, 1.6), look: A.p(-47.5 + 1.2 * l, 1.3, 4.6), fov: 48, roll: 0 }), cInf: 0.6, focus: A.p(-47, 1.3, 4.6), shadowR: 12, stage(t, out) { const l = t - t33, x = -47.4 + 1.2 * l;
      walker(out, 11, ACTOR, x, 4.6, t, [1, 0], { expr: "proud", arms: { l: ["hold", 1], r: ["hold", 1] } }, SW);
      for (let i = 0; i < 4; i++) globe(out, t + i, x + (i - 1.5) * 0.2, 1.0 + (i % 2) * 0.28, 4.6, 0.26, { d: 0.25 + i * 0.02 });
      lab(out, "ACTOR", "#1d1b24", x, 2.4, 4.6, (t - T("actor")) * 3, 1.0); mk(out, "COLLECTOR!", x + 0.2, 2.9, 4.6, (t - T("collects")) * 3, 1.0, "#ffd23a"); } });
  // 34 …paid with a movie role.: the clapperboard snaps shut in front of Kyle and the actor; crane up; ACTION!
  const t34 = S("paid with");
  shot({ at: t34, ...day2(), cam: tc([-43.4, 1.0, 0.6], [-43.6, 1.5, 4.6], [-43.5, 1.7, 1.2], [-43.6, 1.6, 4.6], 48, 1.6), cInf: 0.8, focus: A.p(-43.6, 1.5, 4.6), shadowR: 10, stage(t, out) { const c = T("role", t34), open = t < c ? 1 : clamp01(1 - (t - c) * 8);
      who(out, 11, ACTOR, -44.4, 4.7, { expr: "smile", arms: { l: ["hold", 1], r: ["point", 1] } }, SW); globe(out, t, -44.75, 1.05, 4.7, 0.26, { d: 0.25 });
      who(out, 1, KYLE, -42.8, 4.7, { expr: t > c ? "laugh" : "grin", arms: { l: ["out", 1], r: ["out", 1] } }, SW); clapper(out, open, -43.4, 1.35, 4.7, 0.6);
      wd(out, "ACTION!", "#c8202e", -43.6, 2.4, 4.6, (t - c) * 3, 1.2); } });
  kick1(T("role"));
  // 35 And a tiny Canadian town…: drone fly-over of the whole prairie town: grain elevator, Main Street, townsfolk waving, maple leaves drift
  const t35 = S("And a tiny");
  shot({ at: t35, ...day2(), cam: tc([-120, 32, 60], [-20, 2, 0], [-70, 18, 34], [0, 2, -4], 52, 2.0), cInf: 0.3, focus: A.p(0, 2, 0), shadowR: 90, stage(t, out) {
      for (let i = 0; i < 8; i++) who(out, 30 + i, FOLK(i), -12 + i * 3.2, 4.4 + (i % 2) * 11, { expr: "laugh", arms: { l: ["up", 1], r: ["up", 1] } }, SW + Math.abs(Math.sin(t * 6 + i)) * 0.15);
      leaf(out, t, -40, 18, 10, 10, 30, 14); lab(out, "TINY TOWN", "#e0262e", -30, 30, 0, (t - T("tiny", t35)) * 3, 18); } });
  // 36 …traded a whole house…: crane down onto THE HOUSE wearing a giant red bow, townsfolk wheel out a huge key; WHOLE HOUSE!
  const t36 = S("traded a whole");
  shot({ at: t36, ...day2(), cam: tc([-6, 9, 13], [0, 4, -8], [-4.5, 3.0, 8.5], [0, 3.8, -8], 50, 1.3), cInf: 0.5, focus: A.p(0, 4, -8), shadowR: 26, stage(t, out) {
      bow(out, 0, 7.0 + Math.sin(t * 5) * 0.08, -5.8, 4.2, { normal: [0, 0, 1] }); for (let i = 0; i < 4; i++) who(out, 30 + i, FOLK(i), -3 + i * 2, 1.0 + (i % 2) * 0.6, { expr: "laugh", arms: { l: ["up", 1], r: ["up", 1] } }, GR + Math.abs(Math.sin(t * 6 + i)) * 0.12);
      wd(out, "A WHOLE HOUSE!", "#e0262e", 0, 9.6, -6, (t - T("house", t36)) * 3, 4.6); } });
  kick1(T("house", t36));
  // 37 …for that role.: orbit around Kyle on the porch holding the clapperboard while the mayor hands over the key; confetti
  const t37 = S("for that role");
  shot({ at: t37, ...day2(), cam: orbit([0, 0, -4.6], 4.2, 1.6, -0.45, 0.6, 1.5, 48), cInf: 0.6, focus: A.p(0, 1.5, -4.6), shadowR: 12, stage(t, out) {
      who(out, 1, KYLE, -0.7, -4.6, { expr: "laugh", arms: { l: ["out", 1], r: ["up", 1] } }, 0.5); clapper(out, 0, -0.35, 2.3, -4.6, 0.45);
      who(out, 12, { ...FOLK(4), jacket: "#2a3a5a", hat: "hair", hair: "#9a9aa0", build: "stout" }, 0.8, -4.6, { expr: "smile", arms: { l: ["out", 1], r: ["low", 1] } }, 0.5); key(out, 0.3, 1.2, -4.5, 0.6, { d: 0.25 });
      confetti(out, t, 0, 3.0, -4.0, 5, 5); } });
  // 38 Fourteen trades.: low fast tracking along the sidewalk past all the trade items lined up in order, the 14 TRADES board
  const t38 = S("Fourteen");
  shot({ at: t38, ...day2(), cam: (l) => ({ pos: A.p(-5 + 4.0 * l, 1.1, 10.4), look: A.p(-2.5 + 4.0 * l, 0.9, 4.4), fov: 50, roll: 0 }), cInf: 0.6, focus: A.p(0, 0.7, 4.4), shadowR: 14, stage(t, out) {
      const xs = [-5, -3.6, -2.2, -0.6, 1.2, 3.0, 5.2, 8.0]; clip(out, xs[0], 0.35, 4.4, 0.5, { d: 0 }); fish(out, t, xs[1], 0.35, 4.4, 0.5); knob(out, xs[2], 0.4, 4.4, 0.4, { d: 0 }); stove(out, t, xs[3], 0.45, 4.4, 0.8, { d: 0 }); gen(out, t, xs[4], 0.55, 4.4, 0.9, { d: 0 });
      keg(out, xs[5], 0.55, 4.4, 0.55, { d: 0 }); sled(out, xs[6], 0.6, 4.4, 2.0, { d: 0 }); globe(out, t, xs[7], 0.5, 4.4, 0.45, { d: 0 });
      bd(out, "b14", "14", "TRADES!", "#e0262e", -1.6 + 4.0 * (t - t38), 1.75, 4.0, (t - T("Fourteen")) * 3, 2.0); } });
  kick1(T("trades"));
  // 39 And it all started when…: loop: back at the garden table, Kyle picks up the tiny red paperclip; the camera pushes in to match the hook
  const tL = S("And it all");
  shot({ at: tL, ...day2(), cam: tc([TB[0] + 2.2, 1.0, TB[2] + 2.4], [TB[0], 1.2, TB[2] - 0.6], [TB[0] + 1.0, 1.35, TB[2] + 1.2], [TB[0], 1.45, TB[2] - 0.6], 48, END - tL), cInf: 0.8, focus: A.p(TB[0], 1.3, TB[2] - 0.6), shadowR: 10, stage(t, out) { const u = clamp01((t - tL) * 1.2);
      who(out, 1, KYLE, TB[0], TB[2] - 0.75, { expr: u > 0.6 ? "sly" : "smile", arms: { l: ["low", 1], r: u > 0.5 ? ["up", 1] : ["out", 1] } }, GR);
      clip(out, TB[0] + 0.32, lerp(TB[1] + 0.05, 2.15, smooth(u)), TB[2] - 0.6, lerp(0.14, 0.5, smooth(u)), { shine: u > 0.6, d: 0.3 }); sparkle(out, t, TB[0] + 0.35, 2.1, TB[2] - 0.4, 0.2, u > 0.6 ? 3 : 0); } });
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
