// Shot plan for "A Monkey Sued a Man Over a Selfie" (vertical 1080x1920), timed to voice/words.json. Captions are burned later.
// Facts (SCRIPT.md sources: NBC News 2014 + 2017, ABC7/AP 2018, Fortune 2017, Justia 9th Cir. 2018): 2011 Sulawesi, a crested macaque used a
// photographer's camera and took grinning selfies; Wikimedia refused to remove the photo (no human took it); the US Copyright Office listed
// 'a photograph taken by a monkey' as not registrable; PETA sued in 2015 on behalf of 'Naruto'; judge: animals cannot own copyright;
// appeal; 2017 settlement (25 % of future revenue to macaque charities); the Ninth Circuit ruled anyway in 2018: animals cannot sue.
// Every main location is the real 3D MONK set in world.js (Sulawesi jungle camp, city street + courthouse + office, courtroom).
import * as K from "./draw_monk.js";
import { MONK } from "./world.js";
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
  const A = at(MONK);
  const G = 0.12, TR = 0.14, LOG = 0.9, PAV = 0.11, SW = 0.17, RD = 0.14;
  const TB = [4.0, 0.8, 3.2], CX = 400, CR = 600;
  const stepY = (z) => z < -1 ? 1.5 : z < 0 ? 1.2 : z < 1 ? 0.9 : z < 2 ? 0.6 : z < 3 ? 0.3 : z < 4 ? PAV : z < 10 ? SW : RD;
  const mk = (out, s, x, y, z, u, size = 0.4, col) => { if (u <= 0) return; const k = smooth(u * 4); A.fx(out, "mark" + s + (col || ""), (p) => DR.mark(p, s, col), x, y, z, size * k, size * k, { cw: 256, ch: 256, kind: "basic", bb: true }); };
  const wd = (out, s, col, x, y, z, u, w = 1.0) => { if (u <= 0 || u > 1.6) return; const k = Math.round(Math.min(1, u) * 6); A.fx(out, "word" + s + k, (p) => DR.word(p, s, col, k / 6), x, y, z, w, w / 2, { cw: 512, ch: 256, kind: "basic", bb: true }); };
  const lab = (out, s, col, x, y, z, u, w = 1.0) => { if (u <= 0) return; const k = Math.round(smooth(u * 4) * 8) / 8; A.fx(out, "lab" + s + k, (p) => DR.label(p, s, col), x, y, z, w * k, w / 3 * k, { cw: 768, ch: 256, kind: "basic", bb: true }); };
  const sparkle = (out, t, x, y, z, s = 0.25, n = 3) => { for (let i = 0; i < n; i++) { const ph = (t * 2.2 + i / n) % 1, k = Math.sin(ph * Math.PI); if (k > 0.05) A.fx(out, "spark", (p) => DR.spark(p), x + Math.cos(i * 2.1) * s * 1.6, y + Math.sin(i * 2.7) * s * 1.2, z + 0.05, s * k, s * k, { cw: 256, ch: 256, kind: "basic", rot: t * 2, bb: true }); } };
  const confetti = (out, t, x, y, z, w = 4, h = 5) => { const k = Math.floor(t * 12) % 24; A.fx(out, "conf" + k, (p) => DR.confetti(p, k), x, y, z, w, h, { cw: 512, ch: 640, kind: "basic", bb: true }); };
  const coins = (out, t, x, y, z, n = 10, spread = 1.4, h = 2.2) => { for (let i = 0; i < n; i++) { const ph = (t * 0.9 + hh(i, 7)) % 1; A.fx(out, "coin", (p) => K.drawCoin(p.g), x + (hh(i, 3) - 0.5) * spread, y + h * (1 - ph), z + (hh(i, 4) - 0.5) * 0.4, 0.16, 0.16, { cw: 256, ch: 256, kind: "basic", bb: true, rot: t * 6 + i }); } };
  const flashes = (out, t, x, y, z, n = 4, sp = 3) => { for (let i = 0; i < n; i++) { const on = Math.floor(t * 9 + i * 3.7) % 4 === 0; if (on) A.fx(out, "flash", (p) => K.drawFlash(p.g), x + (hh(i, 1) - 0.5) * sp, y + hh(i, 2) * 1.2, z + (hh(i, 3) - 0.5) * 1.5, 0.9, 0.9, { cw: 256, ch: 256, kind: "basic", bb: true }); } };
  const flash1 = (out, x, y, z, s = 1.2) => A.fx(out, "flash", (p) => K.drawFlash(p.g), x, y, z, s, s, { cw: 256, ch: 256, kind: "basic", bb: true });
  const who = (out, id, o, x, z, opt = {}, y = G) => A.ppl(out, id, { ...o, xk: opt.xk || "" }, x, z, { keep: true, expr: opt.expr ?? "neutral", arms: opt.arms, headTilt: opt.headTilt ?? 0, tilt: opt.tilt ?? 0, extra: opt.extra, extraSide: opt.extraSide, view: opt.view, dir: opt.dir, mode: opt.mode ?? "stand", phase: opt.phase, stride: opt.stride, backView: opt.back, scale: opt.s ?? 1 }, y);
  const walker = (out, id, o, x, z, t, dir, opt = {}, y = G) => who(out, id, o, x, z, { mode: "march", stride: 1.0, phase: (t * 1.8 + id * 0.37) % 1, dir, ...opt }, y);
  const SKIN = ["#f2d2b6", "#e8b894", "#ecd0b6", "#f4d6bc", "#e0b08a", "#c99067"];
  const HAIR = ["#c89a4a", "#2a201a", "#8a5a32", "#3a2a1a", "#e8d08a", "#6a3a1a"];
  const day = (o = {}) => ({ light: "day", sunAz: 210, sunEl: 50, fogFar: 2600, ...o });
  const tc = (p0, l0, p1, l1, fov = 50, dur = 2.0) => push(A.p(...p0), A.p(...l0), A.p(...p1), A.p(...l1), fov, dur);
  const orbit = (c, r, y, a0, da, ly, fov = 50) => (l) => { const a = a0 + da * l; return { pos: A.p(c[0] + Math.sin(a) * r, y, c[2] + Math.cos(a) * r), look: A.p(c[0], ly, c[2]), fov, roll: 0 }; };
  // people
  const PHOTOG = { jacket: "#b89a5a", pants: "#5a5040", boots: INK, hat: "fedora", cap: "#c8b080", hair: "#6a4a2a", skin: "#f2d2b6", build: "adult" };
  const LAW = (v) => ({ jacket: ["#2a2a36", "#3a3a48", "#1c2a4a"][v % 3], pants: ["#2a2a36", "#3a3a48", "#1c2a4a"][v % 3], boots: INK, hat: "hair", hair: HAIR[(v + 1) % 6], skin: SKIN[(v + 2) % 6], build: v % 2 ? "stout" : "adult", ...(v % 2 ? {} : { dress: "#2a2a36" }) });
  const JUDGE = { jacket: "#16161c", pants: "#16161c", boots: INK, hat: "hair", hair: "#e8e8e8", skin: "#f4d6bc", dress: "#16161c", build: "stout" };
  const FOLK = (v) => ({ jacket: ["#3a5a8a", "#7a3a2a", "#2f5a46", "#8a6a3a", "#4a4a6a"][v % 5], pants: ["#e8dcc0", "#3a3a48", "#5a4a3a"][v % 3], boots: INK, hat: v % 4 === 0 ? "cap" : "hair", cap: "#3a5a8a", hair: HAIR[v % 6], skin: SKIN[v % 6], build: "adult" });
  const tow = (x, z, d) => { if (!CAM) return [x, z]; const dx = CAM.pos[0] - (MONK[0] + x), dz = CAM.pos[2] - (MONK[2] + z), n = Math.hypot(dx, dz) || 1; return [x + dx / n * d, z + dz / n * d]; };
  const item = (out, key, draw, cw, ch, x, y, z, w, o = {}) => { const [X, Z] = tow(x, z, o.d ?? 0.18); A.fx(out, key, draw, X, y, Z, w, w * ch / cw, { cw, ch, kind: "lit", bb: true, ...o }); };
  // the macaque card (640 x 768, feet at 740): x, z = where it stands, y = ground
  const monkey = (out, x, z, o = {}, y = G, w = 1.0) => { const h = w * 768 / 640, k = o.k == null || o.k < 0 ? -1 : Math.floor((((o.k % 1) + 1) % 1) * 8) / 8;
    const key = "mk" + [o.face, o.pose, o.arms, o.cam, o.suit ? "s" : "", o.shades ? "g" : "", o.flash ? "f" : "", o.blink ? "b" : "", k, o.look ?? 0].join("_");
    const [X, Z] = tow(x, z, o.d ?? 0); A.fx(out, key, (p) => K.drawMonkey(p.g, { ...o, k }), X, y + h * (0.5 - 28 / 768) + (o.hop ?? 0), Z, w, h, { cw: 640, ch: 768, kind: "lit", bb: true, rot: o.rot }); };
  const camera = (out, x, y, z, w = 0.32, o = {}) => item(out, "cam" + (o.flash ? "f" : ""), (p) => K.drawCamera(p.g, o), 512, 384, x, y, z, w, o);
  const selfie = (out, key, x, y, z, w, o = {}) => item(out, "sf" + key, (p) => K.drawSelfie(p.g, o), 640, 768, x, y, z, w, o);
  const laptop = (out, st, x, y, z, w = 1.1, o = {}) => item(out, "lap" + (st || ""), (p) => K.drawLaptop(p.g, { stamp: st }), 1024, 704, x, y, z, w, o);
  const sign = (out, key, s, col, bg, x, y, z, w, nrm) => A.fx(out, key, (p) => K.drawBanner(p.g, s, col, bg), x, y, z, w, w * 384 / 1024, { cw: 1024, ch: 384, kind: "lit", normal: nrm });
  const click = (out, s, col, x, y, z, u, w = 1.0) => { if (u <= 0 || u > 1.2) return; const k = Math.round(Math.min(1, u * 3) * 4); A.fx(out, "clk" + s + k, (p) => K.drawClick(p.g, s, col), x, y, z, w * (0.6 + 0.1 * k), w * (0.3 + 0.05 * k), { cw: 512, ch: 256, kind: "basic", bb: true }); };
  const H = (draw, cw, ch, s = 1, side = "r", dx = 0, dy = 0) => XL.hold(draw, cw, ch, side, s, dx, dy);
  const hCam = H((g) => K.drawCamera(g), 512, 384, 0.9, "r", 0, 0);
  const hBrief = H((g) => { g.clearRect(0, 0, 512, 384); K.R(g, 60, 120, 392, 240, 30, "#6a3a1e", 14); K.R(g, 190, 60, 132, 70, 20, null, 14); }, 512, 384, 0.9, "r", 0, 40);
  const hSuit = H((g) => K.drawSuit(g), 768, 1024, 0.9, "r", 0, -40);
  const hGavel = H((g) => K.drawGavel(g), 512, 384, 1.1, "r", -10, -30);
  const hMic = H((g) => K.drawMic(g), 256, 512, 0.6, "r", 0, -40);
  const reporters = (out, t, cx, cz, r, n, y = G, close = 0) => { for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (i - (n - 1) / 2) * 0.55, rr = r - close; who(out, 50 + i, FOLK(i + 2), cx + Math.sin(a) * rr, cz + Math.cos(a) * rr * -1 + 0.0, { expr: i % 2 ? "talk_o" : "shock", arms: { l: ["low", 1], r: ["point", 1] }, extra: hMic, xk: "m", view: [-Math.sin(a), Math.cos(a)] }, y + Math.abs(Math.sin(t * 7 + i)) * 0.04); } };

  // ---------------- 1 A monkey sued a man…: hook, low tracking up the courthouse steps: the tiny suited macaque with a briefcase marches down at us, lawyers behind, SUED!
  const hook = (t, out, l) => { const z = 0.2 + 1.2 * l;
    monkey(out, CX + 0.2, z, { face: "smug", suit: true, arms: "brief", k: t * 2.2, hop: Math.abs(Math.sin(t * 8.8)) * 0.05 }, stepY(z), 0.95);
    for (const [i, dx] of [[0, -1.0], [1, 1.3]]) walker(out, 10 + i, LAW(i), CX + dx, z - 1.4, t, [0, 1], { expr: "stern", arms: { l: ["low", 1], r: ["low", 1] }, extra: hBrief, xk: "b" }, stepY(z - 1.4)); };
  shot({ at: 0, ...day(), cam: (l) => ({ pos: A.p(CX + 2.2 - 0.4 * l, 0.9 + 0.2 * l, 5.0 + 0.6 * l), look: A.p(CX + 0.2, 1.9, 0.2 + 1.2 * l), fov: 52, roll: 0.02 * Math.sin(l * 3) }), cInf: 0.6, focus: A.p(CX, 1.6, 0), shadowR: 18,
    stage(t, out) { hook(t, out, t); who(out, 3, PHOTOG, CX - 1.3, 4.6, { expr: "shock", arms: { l: ["face", 1], r: ["out", 1] }, back: true }, SW); wd(out, "SUED!", "#c8202e", CX + 1.4, 3.4, -0.4, (t - T("sued")) * 3, 1.5); } });
  kick1(T("sued"));
  // 2 …over a selfie.: orbit around the macaque on the steps: he whips out a camera, grins, FLASH
  const t2 = S("over a");
  shot({ at: t2, ...day(), cam: orbit([CX + 0.2, 0, 0.2], 3.4, 1.6, -0.5, 0.45, 1.4, 48), cInf: 0.8, focus: A.p(CX + 0.2, 1.4, 0.2), shadowR: 12, stage(t, out) {
      const on = t > T("selfie") && t < T("selfie") + 0.2; monkey(out, CX + 0.2, 0.2, { face: t > T("selfie") ? "grin" : "smug", suit: true, arms: "selfie", cam: "selfie", flash: on }, stepY(0.2), 0.95);
      if (on) flash1(out, CX + 0.8, 2.2, 0.3, 1.3); wd(out, "SELFIE!", "#2a7ac0", CX + 0.2, 2.8, 0.3, (t - T("selfie")) * 3, 1.4); } });
  kick1(T("selfie"));
  // 3 Technically…: low push in: the macaque shrugs on the step, ? marks
  const t3 = S("Technically");
  shot({ at: t3, ...day(), cam: tc([CX - 1.6, 1.0, 3.6], [CX + 0.2, 1.4, 0.2], [CX - 1.1, 1.05, 2.7], [CX + 0.2, 1.4, 0.2], 46, 0.8), cInf: 0.9, focus: A.p(CX + 0.2, 1.3, 0.2), shadowR: 10, stage(t, out) {
      monkey(out, CX + 0.2, 0.2, { face: "sly", suit: true, arms: "shrug", look: -1 }, stepY(0.2), 0.95); mk(out, "?", CX + 0.8, 2.3, 0.3, (t - t3 - 0.2) * 3, 0.5, "#ffd23a"); } });
  // 4 …the monkey had lawyers.: tracking alongside on the sidewalk: three lawyers stride with the macaque, LAWYERS!
  const t4 = S("the monkey had");
  shot({ at: t4, ...day(), cam: (l) => ({ pos: A.p(CX - 8 + 1.5 * l, 1.3, 13.2), look: A.p(CX - 6.5 + 1.5 * l, 1.2, 6.5), fov: 50, roll: 0 }), cInf: 0.5, focus: A.p(CX - 6.5, 1.2, 7), shadowR: 14, stage(t, out) { const l = t - t4, x = CX - 6.8 + 1.5 * l;
      monkey(out, x + 0.3, 7.6, { face: "proud", suit: true, arms: "brief", k: t * 2.4, hop: Math.abs(Math.sin(t * 9.5)) * 0.04 }, SW, 0.95);
      for (let i = 0; i < 3; i++) walker(out, 10 + i, LAW(i), x - 1.4 + i * 1.4 - (i === 1 ? 0 : 0), 6.2 - (i % 2) * 0.4, t, [1, 0], { expr: "stern", arms: { l: ["low", 1], r: ["low", 1] }, extra: hBrief, xk: "b" }, SW);
      lab(out, "LAWYERS!", "#1c3a8a", x, 3.3, 6.4, (t - T("lawyers")) * 3, 2.4); } });
  kick1(T("lawyers"));
  // 5 A photographer goes…: drone descent over the jungle canopy down to the trail; the photographer walks below
  const t5 = S("A photographer");
  shot({ at: t5, ...day({ fogFar: 420 }), cam: (l) => { const u = glide(clamp01(l / 1.5)); return { pos: A.p(-16 + 7 * u, 9 - 6.3 * u, 1.6 - 0.4 * u), look: A.p(-4 + 1.5 * u, 1.2, 0), fov: 52, roll: -0.08 * (1 - u) }; }, cInf: 0.3, focus: A.p(-4, 1, 0), shadowR: 36, stage(t, out) { const l = t - t5;
      walker(out, 3, PHOTOG, -2.5 - 1.1 * l, 0, t, [-1, 0], { expr: "grin", arms: { l: ["low", 1], r: ["low", 1] }, extra: hCam, xk: "c" }, TR); } });
  // 6 …into the jungle in Indonesia.: tracking alongside the photographer on the trail, ferns sliding past, INDONESIA tag
  const t6 = S("the jungle");
  shot({ at: t6, ...day(), cam: (l) => ({ pos: A.p(-3.0 + 1.2 * l, 1.5, 5.0), look: A.p(-2.0 + 1.2 * l, 1.3, 0), fov: 50, roll: 0 }), cInf: 0.6, focus: A.p(-2, 1.3, 0), shadowR: 14, stage(t, out) { const l = t - t6;
      walker(out, 3, PHOTOG, -2.4 + 1.2 * l, 0, t, [1, 0], { expr: "smile", arms: { l: ["low", 1], r: ["low", 1] }, extra: hCam, xk: "c" }, TR);
      lab(out, "INDONESIA", "#2f8a3a", -1.8 + 1.2 * l, 2.6, 0.4, (t - T("Indonesia")) * 3, 2.0); } });
  // 7 A crested macaque…: ground-level angle at the fallen log: the macaque pops up from behind it, crest first, CRESTED MACAQUE tag
  const t7 = S("A crested");
  shot({ at: t7, ...day(), cam: tc([-1.6, 0.6, 0.2], [-0.8, 1.5, -4], [-1.3, 0.65, -0.6], [-0.8, 1.55, -4], 48, 1.1), cInf: 0.9, focus: A.p(-0.8, 1.1, -4), shadowR: 10, stage(t, out) { const u = clamp01((t - t7) * 3);
      monkey(out, -0.8, -4.0, { face: u < 1 ? "shock" : "sly", look: 1, blink: (t * 3) % 1 < 0.08 }, G - 0.9 + u * (LOG - G + 0.9), 1.0);
      lab(out, "CRESTED MACAQUE", "#5a4a3a", -0.8, 2.75, -3.6, (t - T("macaque")) * 3, 1.8); } });
  kick1(T("macaque"));
  // 8 …gets hold of his camera…: orbit at the tripod: the macaque grabs the camera off the tripod; the photographer turns, shocked
  const t8 = S("gets hold");
  shot({ at: t8, ...day(), cam: orbit([1, 0, -2.2], 3.2, 1.2, 0.5, -0.4, 1.0, 50), cInf: 0.7, focus: A.p(1, 1.1, -2.2), shadowR: 12, stage(t, out) { const got = t > T("hold") + 0.15;
      if (!got) camera(out, 1, 1.42, -2.2, 0.36, { d: 0 }); monkey(out, 1.55, -2.0, { face: got ? "grin" : "sly", arms: got ? "cam" : "up", cam: got ? "hold" : undefined, hop: got ? Math.abs(Math.sin(t * 9)) * 0.05 : 0 }, G, 1.0);
      who(out, 3, PHOTOG, -1.8, -0.6, { expr: got ? "shock" : "neutral", arms: got ? { l: ["face", 1], r: ["out", 1] } : { l: ["low", 1], r: ["low", 1] }, view: [1, -0.4] }, G);
      mk(out, "!", 1.6, 2.4, -2.0, (t - T("hold") - 0.15) * 3, 0.5, "#ffd23a"); } });
  // 9 …and starts pressing the button.: macro close on the macaque's finger jabbing the shutter, CLICK!
  const t9 = S("and starts");
  shot({ at: t9, ...day(), cam: tc([2.6, 1.15, 0.2], [1.5, 0.95, -2.0], [2.3, 1.1, -0.3], [1.5, 0.95, -2.0], 44, 1.4), cInf: 1.0, focus: A.p(1.5, 0.9, -2), shadowR: 8, stage(t, out) { const on = t > T("button") && (t - T("button")) % 0.5 < 0.12;
      monkey(out, 1.5, -2.0, { face: "grin", arms: "press", cam: "press", flash: on }, G, 1.0); if (on) flash1(out, 1.5, 0.95, -1.8, 1.4);
      click(out, "CLICK!", "#ffd23a", 2.0, 1.55, -1.6, (t - T("button")) * 2, 0.9); } });
  kick1(T("button"));
  // 10 Again.: orbit: the macaque sitting on the log fires away, flash
  const t10 = S("Again");
  shot({ at: t10, ...day(), cam: orbit([-0.6, 0, -4], 2.6, 1.4, 0.9, 0.5, 1.2, 48), cInf: 0.8, focus: A.p(-0.6, 1.3, -4), shadowR: 10, stage(t, out) { const on = (t - T("Again")) > 0 && (t - T("Again")) < 0.2;
      monkey(out, -0.6, -4, { face: "grin", pose: "sit", arms: "cam", cam: "hold", flash: on }, LOG, 1.0); if (on) flash1(out, -0.6, 1.6, -3.8, 1.8);
      wd(out, "AGAIN!", "#c8202e", -0.4, 2.4, -4, (t - T("Again")) * 3, 1.2); } });
  kick1(T("Again"));
  // 11 And again.: low angle up from the ground: the macaque holds the camera overhead, FLASH
  const t11 = S("And again");
  shot({ at: t11, ...day(), cam: tc([-1.4, 0.35, -1.7], [-0.6, 1.6, -4], [-1.3, 0.3, -2.0], [-0.6, 1.7, -4], 50, 0.9), cInf: 0.8, focus: A.p(-0.6, 1.4, -4), shadowR: 10, stage(t, out) { const on = (t - T("again", T("And") )) > 0 && (t - T("again", T("And"))) < 0.2;
      monkey(out, -0.6, -4, { face: "grin", pose: "sit", arms: "selfie", cam: "selfie", flash: on }, LOG, 1.0); if (on) flash1(out, -0.1, 2.3, -3.9, 2.0);
      wd(out, "AND AGAIN!", "#2a7ac0", -0.6, 2.7, -3.8, (t - T("again", T("And"))) * 3, 1.6); } });
  // 12 Click. Click. Click.: three snap camera moves, a CLICK burst + flash on every word
  const t12 = S("Click");
  const c1 = T("Click"), c2 = T("Click", c1 + 0.05), c3 = T("Click", c2 + 0.05);
  shot({ at: t12, ...day(), cam: (l) => { const tt = t12 + l, i = tt < c2 - 0.05 ? 0 : tt < c3 - 0.05 ? 1 : 2; const P0 = [[-1.5, 1.1, -1.9], [-2.6, 1.6, -1.6], [-0.4, 2.5, -1.4]][i]; return { pos: A.p(...P0), look: A.p(-0.6, 1.35, -4), fov: 44 - i * 2, roll: [0.08, -0.08, 0.04][i] }; }, cInf: 0.8, focus: A.p(-0.6, 1.3, -4), shadowR: 10, stage(t, out) {
      const cs = [c1, c2, c3], on = cs.some((c) => t > c && t < c + 0.14); monkey(out, -0.6, -4, { face: "grin", pose: "sit", arms: "selfie", cam: "selfie", flash: on }, LOG, 1.0); if (on) flash1(out, -0.1, 2.3, -3.9, 2.0);
      cs.forEach((c, i) => click(out, "CLICK!", ["#ffd23a", "#ff8a3a", "#4ab0ff"][i], -0.6 + (i - 1) * 0.6, 2.5 - i * 0.25, -3.7, (t - c) * 3, 1.0)); } });
  for (const c of [c1, c2, c3]) kick1(c);
  // 13 Out comes a perfect selfie.: the print floats up out of the camera, spinning, sparkles; push in
  const t13 = S("Out comes");
  shot({ at: t13, ...day(), cam: tc([-0.6, 1.7, 0.4], [-0.6, 1.8, -4], [-0.6, 1.8, -0.8], [-0.6, 1.9, -4], 48, 1.9), cInf: 0.9, focus: A.p(-0.6, 1.9, -3.4), shadowR: 10, stage(t, out) { const u = clamp01((t - t13) / 1.0);
      monkey(out, -0.6, -4.3, { face: "proud", pose: "sit", arms: "cam", cam: "hold" }, LOG, 1.0);
      selfie(out, "p", -0.6, 1.4 + 0.75 * glide(u), -3.6 + 0.4 * u, 0.3 + 0.75 * glide(u), { d: 0.1, rot: (1 - u) * 2.5 }); if (u >= 1) sparkle(out, t, -0.6, 2.2, -3.1, 0.3, 4); } });
  // 14 Giant toothy grin.: extreme close-up on the grin, sparkles on the teeth
  const t14 = S("Giant");
  shot({ at: t14, ...day(), cam: tc([-0.3, 1.75, -2.5], [-0.6, 1.6, -4], [-0.45, 1.7, -2.9], [-0.6, 1.58, -4], 40, 1.6), cInf: 1.0, focus: A.p(-0.6, 1.6, -4), near: 0.05, shadowR: 6, stage(t, out) {
      monkey(out, -0.6, -4, { face: "grin", pose: "sit", arms: "hips" }, LOG, 1.0); sparkle(out, t, -0.6, 1.55, -3.85, 0.09, 3); wd(out, "GRIN!", "#ffd23a", -0.25, 2.05, -3.8, (t - T("grin")) * 3, 0.6); } });
  kick1(T("grin"));
  // 15 Then Wikipedia posts it…: push across the camp table onto the laptop: the encyclopedia page with the selfie
  const t15 = S("Then Wikipedia");
  shot({ at: t15, ...day(), cam: tc([TB[0] + 1.8, 1.5, TB[2] + 2.2], [TB[0], 1.15, TB[2]], [TB[0] + 0.9, 1.35, TB[2] + 1.3], [TB[0], 1.15, TB[2]], 46, 1.5), cInf: 0.9, focus: A.p(TB[0], 1.15, TB[2]), shadowR: 8, stage(t, out) {
      laptop(out, "", TB[0], TB[1] + 0.33, TB[2], 0.95, { d: 0 }); mk(out, "POST!", TB[0] + 0.4, 1.75, TB[2] + 0.2, (t - T("posts")) * 3, 0.6, "#2a7ac0"); } });
  // 16 …for free.: low angle in the clearing: hundreds of selfie prints rain down, the photographer runs in, FREE!
  const t16 = S("for free");
  shot({ at: t16, ...day(), cam: tc([-3.8, 0.5, 5.0], [0.0, 2.2, -1], [-3.3, 0.7, 4.4], [0.0, 2.4, -1], 54, 1.6), cInf: 0.4, focus: A.p(1, 1.6, 0), shadowR: 16, stage(t, out) { const l = t - t16;
      for (let i = 0; i < 16; i++) { const ph = (l * 0.8 + hh(i, 4)) % 1; selfie(out, "r", -2 + hh(i, 1) * 6, 4.5 - ph * 4.4, -2.5 + hh(i, 2) * 4, 0.42, { d: 0, rot: ph * 6 + i }); }
      walker(out, 3, PHOTOG, -2.5 + 2.2 * l, 0.6, t, [1, 0.2], { stride: 1.3, phase: (t * 2.6) % 1, expr: "shock", arms: { l: ["up", 1], r: ["up", 1] } }, TR);
      wd(out, "FREE!", "#3aa04a", 1.2, 3.2, -0.5, (t - T("free")) * 3, 1.8); } });
  kick1(T("free"));
  // 17 The photographer says…: tracking alongside him stomping along the trail, steam
  const t17 = S("The photographer says");
  shot({ at: t17, ...day(), cam: (l) => ({ pos: A.p(-5 + 1.3 * l, 1.2, 4.2), look: A.p(-4 + 1.3 * l, 1.45, 0), fov: 50, roll: 0 }), cInf: 0.6, focus: A.p(-4, 1.4, 0), shadowR: 14, stage(t, out) { const l = t - t17;
      walker(out, 3, PHOTOG, -4.2 + 1.3 * l, 0, t, [1, 0], { stride: 1.2, phase: (t * 2.2) % 1, expr: "angry", arms: { l: ["low", 1], r: ["hips", 1] } }, TR);
      mk(out, "#!?", -4.0 + 1.3 * l, 2.4, 0.1, (t - t17 - 0.3) * 3, 0.6, "#c8202e"); } });
  // 18 "Hey, that's my photo!": push in at the table: he jabs a finger at the laptop, speech bubble
  const t18 = S("Hey");
  shot({ at: t18, ...day(), cam: tc([TB[0] - 0.3, 1.5, TB[2] + 4.0], [TB[0] - 0.4, 1.5, TB[2]], [TB[0] - 0.35, 1.55, TB[2] + 3.4], [TB[0] - 0.4, 1.6, TB[2]], 48, 1.2), cInf: 0.8, focus: A.p(TB[0] - 0.4, 1.5, TB[2]), shadowR: 10, stage(t, out) {
      laptop(out, "", TB[0] + 0.15, TB[1] + 0.33, TB[2] - 0.1, 0.8, { d: 0 }); who(out, 3, PHOTOG, TB[0] - 0.95, TB[2] + 0.3, { expr: "angry", arms: { l: ["hips", 1], r: ["point", 1] }, view: [1, 0.2] }, G);
      if (t > T("Hey")) A.fx(out, "bubMine", (p) => drawBubble(p.g, "THAT'S MY PHOTO!", "#c8202e"), TB[0] - 0.4, 2.45, TB[2] + 0.6, 1.3, 0.65, { cw: 768, ch: 384, kind: "basic", bb: true }); } });
  kick1(T("Hey"));
  // 19 Wikipedia says, "Nope.": close on the laptop screen: a giant NOPE stamp slams across the page
  const t19 = S("Wikipedia says");
  shot({ at: t19, ...day(), cam: tc([TB[0] + 0.1, 1.25, TB[2] + 1.3], [TB[0], 1.15, TB[2]], [TB[0] + 0.05, 1.22, TB[2] + 1.0], [TB[0], 1.15, TB[2]], 46, 1.4), cInf: 1.0, focus: A.p(TB[0], 1.15, TB[2]), shadowR: 6, stage(t, out) {
      laptop(out, t > T("Nope") ? "NOPE." : "", TB[0], TB[1] + 0.33, TB[2], 0.95, { d: 0 }); } });
  kick1(T("Nope"));
  // 20 The monkey took it.: orbit on the log: the macaque in shades points at himself, PHOTOGRAPHER tag
  const t20 = S("The monkey took");
  shot({ at: t20, ...day(), cam: orbit([-0.6, 0, -4], 2.8, 1.3, -0.6, 0.6, 1.3, 46), cInf: 0.8, focus: A.p(-0.6, 1.3, -4), shadowR: 10, stage(t, out) {
      monkey(out, -0.6, -4, { face: "proud", shades: true, pose: "sit", arms: "point" }, LOG, 1.0); lab(out, "PHOTOGRAPHER", "#c8202e", -0.6, 2.25, -3.8, (t - T("took")) * 3, 1.5); sparkle(out, t, -0.3, 1.9, -3.8, 0.12, 3); } });
  kick1(T("took"));
  // 21 The US Copyright Office agrees:: drone glide along the city street toward the office block, COPYRIGHT OFFICE sign
  const t21 = S("The US");
  shot({ at: t21, ...day(), cam: (l) => { const u = glide(clamp01(l / 1.9)); return { pos: A.p(CX + 10 + 18 * u, 12 - 7 * u, 18 - 3 * u), look: A.p(CX + 47, 6 + 2 * u, 4), fov: 52, roll: 0.05 * (1 - u) }; }, cInf: 0.3, focus: A.p(CX + 47, 4, 4), shadowR: 40, stage(t, out) { const l = t - t21;
      sign(out, "sgCO", "COPYRIGHT OFFICE", "#1c2a4a", "#f2f2ea", CX + 47, 8.6, 4.3, 14, [0, 0, 1]);
      for (let i = 0; i < 5; i++) walker(out, 20 + i, FOLK(i), CX + 34 + i * 4 + ((l * 1.1 * (i % 2 ? 1 : -1)) % 3), 6.5 + (i % 3) * 1.2, t, [i % 2 ? 1 : -1, 0], { expr: "neutral" }, SW);
      mk(out, "✓", CX + 47, 13.0, 4.6, (t - T("agrees")) * 3, 2.4, "#3aa04a"); } });
  kick1(T("agrees"));
  // 22 …a photo taken by a monkey can't be copyrighted.: top-down on the camp table: the form, then the NO COPYRIGHT stamp slams
  const t22 = S("a photo taken");
  shot({ at: t22, ...day(), cam: (l) => ({ pos: A.p(TB[0], TB[1] + 1.9 - l * 0.25, TB[2] + 0.05), look: A.p(TB[0], TB[1], TB[2]), fov: 44, roll: -0.3 + l * 0.2 }), cInf: 0.8, focus: A.p(TB[0], TB[1], TB[2]), shadowR: 6, stage(t, out) { const u = (t - T("can't")) * 4;
      A.fx(out, "form" + Math.round(clamp01(u) * 6), (p) => K.drawForm(p.g, { stamp: clamp01(u) }), TB[0], TB[1] + 0.012, TB[2], 0.66, 0.88, { cw: 768, ch: 1024, kind: "lit", flat: true, rot: 0.08 });
      selfie(out, "t", TB[0] + 0.45, TB[1] + 0.02, TB[2] - 0.2, 0.34, { flat: true, bb: false, rot: -0.3, d: 0 }); } });
  kick1(T("can't"));
  // 23 But wait… it gets worse.: crane up fast from the photographer in the clearing, his hat flies, WORSE!
  const t23 = S("But wait");
  shot({ at: t23, ...day(), cam: tc([0.5, 1.4, 3.6], [-0.5, 1.5, -1], [1.2, 6.0, 5.2], [-0.5, 0.8, -1], 50, 1.5), cInf: 0.5, focus: A.p(-0.5, 1.2, -1), shadowR: 14, stage(t, out) {
      who(out, 3, PHOTOG, -0.5, -0.6, { expr: t > T("worse") ? "shock" : "worried", arms: { l: ["head", 1], r: ["head", 1] } }, TR); wd(out, "WORSE!", "#c8202e", -0.5, 2.6, -0.4, (t - T("worse")) * 3, 1.6); } });
  kick1(T("worse"));
  // 24 PETA sues the photographer…: tracking along the sidewalk: the lawyers march, one waves the lawsuit, papers fly
  const t24 = S("PETA sues");
  shot({ at: t24, ...day(), cam: (l) => ({ pos: A.p(CX - 12 + 1.6 * l, 1.0, 14.0), look: A.p(CX - 10.5 + 1.6 * l, 1.6, 6.5), fov: 52, roll: 0.03 }), cInf: 0.5, focus: A.p(CX - 10.5, 1.4, 7), shadowR: 14, stage(t, out) { const l = t - t24, x = CX - 10.8 + 1.6 * l;
      for (let i = 0; i < 3; i++) walker(out, 10 + i, LAW(i), x - 1.4 + i * 1.4, 6.4 - (i % 2) * 0.5, t, [1, 0], { stride: 1.2, expr: i === 1 ? "angry" : "stern", arms: i === 1 ? { l: ["low", 1], r: ["up", 1] } : { l: ["low", 1], r: ["low", 1] }, extra: i === 1 ? hSuit : hBrief, xk: i === 1 ? "s" : "b" }, SW);
      for (let i = 0; i < 6; i++) { const ph = (l * 0.9 + hh(i, 2)) % 1; A.fx(out, "pg", (p) => { const g = p.g; g.clearRect(0, 0, 256, 320); K.R(g, 20, 20, 216, 280, 6, "#fbfbf6", 8); for (let r = 0; r < 6; r++) K.R(g, 44, 60 + r * 36, 160 - (r % 2) * 40, 10, 4, "#b8b2a0", 0); }, x - 2 + hh(i, 1) * 4, 3.4 - ph * 3.2, 7.4 + hh(i, 3), 0.3, 0.38, { cw: 256, ch: 320, kind: "lit", bb: true, rot: ph * 7 + i }); }
      wd(out, "SUED!", "#c8202e", x + 0.2, 3.3, 6.6, (t - T("sues")) * 3, 1.6); } });
  kick1(T("sues"));
  // 25 …on behalf of the monkey.: low hero angle: the suited macaque leads the legal team toward the courthouse
  const t25 = S("on behalf");
  shot({ at: t25, ...day(), cam: tc([CX - 2.4, 0.45, 9.4], [CX - 4.5, 1.6, 6.8], [CX - 2.9, 0.5, 9.0], [CX - 4.2, 1.7, 6.8], 52, 1.4), cInf: 0.8, focus: A.p(CX - 4, 1.0, 7), shadowR: 12, stage(t, out) { const l = t - t25, x = CX - 4.6 + 0.9 * l;
      monkey(out, x, 7.4, { face: "smug", suit: true, arms: "brief", k: t * 2.4, hop: Math.abs(Math.sin(t * 9.5)) * 0.04 }, SW, 0.95);
      for (let i = 0; i < 2; i++) walker(out, 10 + i, LAW(i), x - 1.5 - i * 0.6, 5.6 + i * 0.9, t, [1, 0], { expr: "stern", arms: { l: ["low", 1], r: ["low", 1] }, extra: hBrief, xk: "b" }, SW); } });
  // 26 The monkey's name?: push in on the macaque's face on the courthouse steps
  const t26 = S("The monkey's");
  shot({ at: t26, ...day(), cam: tc([CX + 0.8, 1.6, 3.6], [CX + 0.2, 1.55, 0.2], [CX + 0.5, 1.6, 2.2], [CX + 0.2, 1.6, 0.2], 46, 1.1), cInf: 1.0, focus: A.p(CX + 0.2, 1.5, 0.2), shadowR: 8, stage(t, out) {
      monkey(out, CX + 0.2, 0.2, { face: "sly", suit: true, arms: "hips", look: 1 }, stepY(0.2), 0.95); mk(out, "?", CX + 0.75, 2.4, 0.3, (t - T("name")) * 3, 0.5, "#ffd23a"); } });
  // 27 Naruto.: name ribbon slams on, press flashes, quick orbit
  const t27 = S("Naruto");
  shot({ at: t27, ...day(), cam: orbit([CX + 0.2, 0, 0.2], 3.2, 1.7, 0.5, -0.5, 1.5, 48), cInf: 0.7, focus: A.p(CX + 0.2, 1.5, 0.2), shadowR: 10, stage(t, out) {
      monkey(out, CX + 0.2, 0.2, { face: "proud", suit: true, arms: "wave" }, stepY(0.2), 0.95); lab(out, "NARUTO", "#c8202e", CX + 0.2, 2.35, 0.5, (t - T("Naruto")) * 4, 1.6); flashes(out, t, CX + 0.2, 1.3, -0.7, 5, 3); sparkle(out, t, CX + 0.4, 2.0, 0.5, 0.25, 3); } });
  kick1(T("Naruto"));
  // 28 A judge rules:: courtroom crane down to the judge raising his gavel
  const t28 = S("A judge");
  shot({ at: t28, ...day(), cam: tc([CR + 1.0, 3.4, 0.4], [CR, 2.3, -4.3], [CR + 0.6, 2.5, -0.9], [CR, 2.35, -4.3], 50, 1.3), cInf: 0.6, focus: A.p(CR, 2.2, -4.2), shadowR: 12, stage(t, out) { const bang = (t - T("rules")) > 0 && Math.floor((t - T("rules")) * 6) % 2 === 0;
      who(out, 5, JUDGE, CR, -4.3, { expr: "stern", arms: { l: ["low", 1], r: [bang ? "chop" : "up", 1] }, extra: hGavel, xk: bang ? "b" : "u" }, 1.15); } });
  // 29 …animals can't own copyright.: the macaque in the dock, shocked; the judge bangs, DISMISSED stamp-word
  const t29 = S("animals");
  shot({ at: t29, ...day(), cam: tc([CR + 2.6, 1.8, 5.0], [CR + 3.8, 1.4, 0.4], [CR + 2.9, 1.7, 4.2], [CR + 3.9, 1.4, 0.4], 48, 1.6), cInf: 0.7, focus: A.p(CR + 4.5, 1.2, 0.6), shadowR: 10, stage(t, out) {
      monkey(out, CR + 4.1, 0.6, { face: t > T("own") ? "shock" : "neutral", suit: true, arms: t > T("own") ? "up" : "rest" }, 0.95, 0.95);
      who(out, 10, LAW(0), CR + 2.2, 0.2, { expr: "worried", arms: { l: ["head", 1], r: ["head", 1] }, view: [1, 0.3] }, 0.12);
      wd(out, "DISMISSED!", "#c8202e", CR + 3.9, 2.75, 0.8, (t - T("copyright", T("own"))) * 3, 1.8); } });
  kick1(T("copyright", T("own")));
  // 30 PETA appeals.: low angle up the courthouse steps: the lawyers sprint up the stairs, APPEAL! sign
  const t30 = S("PETA appeals");
  shot({ at: t30, ...day(), cam: tc([CX + 3.4, 0.6, 7.2], [CX, 2.4, -1], [CX + 2.8, 0.9, 6.0], [CX, 2.6, -1.5], 52, 1.9), cInf: 0.5, focus: A.p(CX, 1.6, 0), shadowR: 16, stage(t, out) { const l = t - t30;
      for (let i = 0; i < 3; i++) { const z = 3.4 - 2.6 * l - i * 0.5; walker(out, 10 + i, LAW(i), CX - 1.6 + i * 1.6, z, t, [0, -1], { stride: 1.4, phase: (t * 2.8 + i * 0.3) % 1, expr: "angry", arms: i === 1 ? { l: ["low", 1], r: ["up", 1] } : { l: ["out", 1], r: ["out", 1] }, back: true, extra: i === 1 ? hSuit : undefined, xk: i === 1 ? "s" : "" }, stepY(z)); }
      wd(out, "APPEAL!", "#1c3a8a", CX, 4.0, -0.5, (t - T("appeals")) * 3, 2.2); } });
  kick1(T("appeals"));
  // 31 Then everyone settles:: orbit on the steps: the photographer and a lawyer shake hands, the macaque between them, confetti
  const t31 = S("Then everyone");
  shot({ at: t31, ...day(), cam: orbit([CX, 0, 2.2], 5.2, 1.6, -0.45, 0.5, 1.3, 48), cInf: 0.6, focus: A.p(CX, 1.2, 2.2), shadowR: 12, stage(t, out) {
      who(out, 3, PHOTOG, CX - 0.75, 2.4, { expr: "nervous", arms: { l: ["low", 1], r: ["out", 1] }, view: [1, 0.3] }, stepY(2.4));
      who(out, 10, LAW(0), CX + 0.75, 2.4, { expr: "smile", arms: { l: ["low", 1], r: ["out", 1] }, view: [-1, 0.3] }, stepY(2.4));
      monkey(out, CX, 2.9, { face: "grin", suit: true, arms: "up" }, PAV, 0.8); lab(out, "DEAL!", "#3aa04a", CX, 2.7, 2.6, (t - T("settles")) * 3, 1.4); confetti(out, t, CX, 2.2, 3.0, 4, 4); } });
  kick1(T("settles"));
  // 32 …a quarter of the photo money…: crane over the steps: the 1/4 pie board pops, coins rain
  const t32 = S("a quarter");
  shot({ at: t32, ...day(), cam: tc([CX - 1.0, 2.0, 8.4], [CX, 2.4, 2.4], [CX - 0.6, 2.6, 7.4], [CX, 2.6, 2.4], 50, 1.4), cInf: 0.6, focus: A.p(CX, 2.4, 2.4), shadowR: 12, stage(t, out) { const u = clamp01((t - T("quarter")) * 2.5), k = Math.round(u * 8) / 8;
      A.fx(out, "pie" + k, (p) => K.drawPie(p.g, k), CX, 2.6 + (1 - k) * 0.3, 2.4, 2.4 * (0.6 + 0.4 * k), 2.4 * (0.6 + 0.4 * k), { cw: 768, ch: 768, kind: "basic", bb: true });
      coins(out, t, CX, 0.6, 3.2, 12, 3.2, 3.0); who(out, 3, PHOTOG, CX - 1.9, 3.6, { expr: "sad", arms: { l: ["low", 1], r: ["low", 1] }, view: [0.6, 1] }, PAV); } });
  // 33 …goes to protect the monkeys.: back in the jungle: a macaque family on the log hugs a jar filling with coins, hearts
  const t33 = S("goes to protect");
  shot({ at: t33, ...day(), cam: orbit([-0.6, 0, -4], 5.4, 1.7, -0.45, 0.4, 1.3, 50), cInf: 0.6, focus: A.p(-0.6, 1.2, -4), shadowR: 12, stage(t, out) { const l = t - t33;
      monkey(out, -1.6, -4.05, { face: "grin", pose: "sit", arms: "hips" }, LOG, 0.95); monkey(out, 0.4, -4.05, { face: "proud", pose: "sit", arms: "wave" }, LOG, 0.9); monkey(out, 0.9, -3.0, { face: "grin", pose: "stand", arms: "up", hop: Math.abs(Math.sin(t * 8)) * 0.08 }, G, 0.6);
      item(out, "jar" + Math.round(clamp01(l / 1.2) * 6), (p) => K.drawJar(p.g, Math.round(clamp01(l / 1.2) * 6) / 6), 512, 640, -0.6, LOG + 0.3, -4.0, 0.45, { d: 0.25 }); coins(out, t, -0.6, LOG + 0.5, -3.9, 6, 0.6, 1.4);
      for (let i = 0; i < 3; i++) { const ph = (t * 0.7 + i / 3) % 1; A.fx(out, "heart", (p) => DR.heart(p), -1.4 + i * 0.8, 1.9 + ph * 1.2, -3.8, 0.3, 0.3, { cw: 256, ch: 256, kind: "basic", bb: true }); } } });
  // 34 And the court rules anyway…: drone push at the courthouse facade, the flags flutter, the lawyers freeze on the steps
  const t34 = S("And the court");
  shot({ at: t34, ...day(), cam: (l) => { const u = glide(clamp01(l / 1.9)); return { pos: A.p(CX - 14 + 10 * u, 9 - 5 * u, 19 - 5 * u), look: A.p(CX, 7 - 2.5 * u, -3), fov: 52, roll: -0.04 * (1 - u) }; }, cInf: 0.3, focus: A.p(CX, 4, -3), shadowR: 34, stage(t, out) {
      sign(out, "sgCt", "COURT OF APPEALS", "#2a2a30", "#e8dcc0", CX, 13.8, -1.85, 12, [0, 0, 1]);
      for (let i = 0; i < 3; i++) who(out, 10 + i, LAW(i), CX - 1.6 + i * 1.6, 1.5, { expr: "worried", arms: { l: ["low", 1], r: ["low", 1] }, back: true }, stepY(1.5));
      wd(out, "ANYWAY!", "#1c3a8a", CX, 9.0, -1, (t - T("anyway")) * 3, 4.0); } });
  kick1(T("anyway"));
  // 35 …monkeys can't sue.: courtroom close: the judge slams the gavel, NOPE!; the macaque in the dock droops
  const t35 = S("monkeys can't");
  shot({ at: t35, ...day(), cam: tc([CR + 1.6, 2.2, -0.2], [CR + 0.6, 2.2, -4.3], [CR + 1.3, 2.15, -1.0], [CR + 0.6, 2.2, -4.3], 46, 1.4), cInf: 0.8, focus: A.p(CR, 2.2, -4.2), shadowR: 10, stage(t, out) { const bang = (t - T("sue")) > 0 && (t - T("sue")) < 0.25;
      who(out, 5, JUDGE, CR, -4.3, { expr: "stern", arms: { l: ["low", 1], r: [bang || t < T("sue") ? (bang ? "chop" : "up") : "chop", 1] }, extra: hGavel, xk: bang ? "b" : "u" }, 1.15);
      monkey(out, CR + 1.6, -2.6, { face: "sad", suit: true, arms: "rest" }, 0.12, 0.7); wd(out, "NOPE!", "#c8202e", CR + 0.9, 3.2, -3.4, (t - T("sue")) * 3, 1.6); } });
  kick1(T("sue"));
  // 36 Naruto was not available for comment.: reporters with mics rush the log; the macaque in shades holds up NO COMMENT
  const t36 = S("Naruto was");
  shot({ at: t36, ...day(), cam: tc([0.6, 1.9, 1.4], [-0.6, 1.6, -4], [0.3, 1.85, 0.4], [-0.6, 1.65, -4], 50, 2.0), cInf: 0.6, focus: A.p(-0.6, 1.4, -4), shadowR: 12, stage(t, out) { const l = t - t36;
      monkey(out, -0.6, -4, { face: "smug", shades: true, pose: "sit", arms: "rest" }, LOG, 1.0);
      if (t > T("comment") - 0.3) item(out, "noc", (p) => K.drawNoComment(p.g), 768, 512, -0.6, LOG + 1.55, -3.9, 1.1, { d: 0.25 });
      for (let i = 0; i < 4; i++) { const sd = i < 2 ? -1 : 1, x = -0.6 + sd * (1.7 - (i % 2) * 0.45 - Math.min(0.35, l * 0.35)), z = -2.7 + (i % 2) * 0.45; who(out, 50 + i, FOLK(i + 2), x, z, { expr: i % 2 ? "talk_o" : "shock", arms: { l: ["low", 1], r: ["point", 1] }, extra: hMic, xk: "m", view: [-sd, -0.4] }, G); }
      flashes(out, t, -0.6, 1.0, -2.4, 4, 3); } });
  kick1(T("comment"));
  // 37 And that's how…: loop: back on the courthouse steps, settling into the hook framing as the suited macaque starts down
  const tL = S("And that's");
  shot({ at: tL, ...day(), cam: tc([CX + 4.4, 2.4, 9.0], [CX + 0.2, 2.0, -1.0], [CX + 2.2, 0.9, 5.0], [CX + 0.2, 1.9, 0.2], 52, END - tL), cInf: 0.6, focus: A.p(CX, 1.6, -1), shadowR: 18, stage(t, out) { const u = clamp01((t - tL) / (END - tL));
      monkey(out, CX + 0.2, lerp(-1.0, 0.2, u), { face: "smug", suit: true, arms: "brief", k: t * 2.2 }, stepY(lerp(-1.0, 0.2, u)), 0.95);
      for (const [i, dx] of [[0, -1.0], [1, 1.3]]) walker(out, 10 + i, LAW(i), CX + dx, lerp(-2.4, -1.2, u), t, [0, 1], { expr: "stern", arms: { l: ["low", 1], r: ["low", 1] }, extra: hBrief, xk: "b" }, stepY(lerp(-2.4, -1.2, u)));
      who(out, 3, PHOTOG, CX - 1.3, 4.6, { expr: "neutral", arms: { l: ["low", 1], r: ["low", 1] }, back: true }, SW); } });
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
