// "The Man Who Sold the Eiffel Tower": the Eiffel Tower on the Champ de Mars (TOWER, origin) with the Seine behind it,
// a Paris street looking down to the tower (STREET), Alpine railway (TRAIN), the Atlantic and New York (OCEAN),
// and indoor sets floating above the world (ROOM.*): hotel suite, office, police station, gangster office, prison cell.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { ctex, grassHD, cloudHD, facadeHD, roofHD, planksHD, stoneHD, waterNear, waterFar } from "../lib/paint.js";
import { LIGHTS, LOOK } from "../lib/lights.js";
import { GRADES } from "../lib/grade.js";
import { TONE, CHAR, LFB, untone } from "../lib/shade.js";
import { NOINK } from "../lib/ink.js";
import { V, lam, tile, boxGeo, beam, quadUp, Batch } from "./geom.js";
import { WATER_DECL, WATER_COL } from "./water.js";
import { dustTex, awningTex } from "./tex.js";
import { marbleTex } from "./tajtex.js";
import * as GT from "./gatex.js";
import * as PT from "./ptex.js";
import { Cast } from "./cast.js";

export const TOWER = [0, 0, 0];
export const STREET = [-150, 0, -430];   // street runs along z (x = -150), opens onto the Champ de Mars at z = -250
export const SEINE = [230, 330];          // river between these z values
export const TRAIN = [3000, 0, 0];
export const FARM = [5000, 0, -2600];         // the Olsen farm, Fruita, Colorado (Mike)
export const DESERT = [3900, 0, -2600];      // Arizona highway + the Phoenix motel
export const MOTEL = [3940, 0, -2622];
export const TOUR = [6100, 0, -2600];        // 1946 fairground sideshow
export const FEST = [5000, 0, -3500];        // Fruita today: Mike the Headless Chicken Festival         // the Crouch farm in Kentucky (meat shower)        // railway along x at z = 0 near TRAIN
export const NAP = [-3500, 0, 3000];        // 1807: Berthier's estate outside Paris, the rabbit hunt (Napoleon vs the bunnies)
export const RACE = [-1800, 0, 5600];     // 1904: the St. Louis Olympic marathon (dirt road along x at z 0, finish arch + grandstand at x -40, apple orchard x +40..+70)
export const PIG = [-5600, 0, 5600];       // 1859: San Juan Island, the Pig War (Cutlar's farm at the origin, the strait to +z from z = +40)
export const BEACH = [-4800, 0, 1400];    // 1970: Florence, Oregon, the exploding whale (whale at the origin along x, sea to -z from z -8, dunes z 14..32 with a flat crest y 2.7, parking lot behind z 36..60)
export const SUNOL = [-11000, 0, 27000];   // 1981 Sunol, California (Bosco the dog mayor): Main Street along x (road z 6..14), boardwalks z 3..6 / 14..17 (y 0.17), western false-front rows z -10..3 and z 17..30, plaza x -6..6 with a wooden stage (top y 0.9, z -7..-2), 3D hydrant x 9 z 5.4, big oak x -72 z -2
export const SYRUP = [-11000, 0, 36000];   // 2011-12 Quebec, the great maple syrup heist: reserve warehouse x -20..20 z -40..0 (doorway x -4..4), barrel blocks inside, yard + road z 30..36, sugar shack x -70 z -14
export const ZOO = [-11000, 0, 45000];   // 2026 Edinburgh Zoo, Sir Nils Olav (the penguin general): parade path along x (z 2..9, y 0.14), Penguins Rock enclosure behind a low wall z -0.4..0 (gap x -2..2), pool x -14..10 z -18..-6, statue plinth x 7 z 1.2 (top y 1.0), dais x -16..-10 z 9.5..13 (top y 0.45), gate arch at x 40, sandstone houses z -44..-34
export const DEX = [-11000, 0, 54000];   // 1790s Newburyport (Lord Timothy Dexter): High Street along x (cobbles z 6..14), yard of 40 statue columns x 24..56 z 17..32, mansion z 34..46, wharf z -14..1 + ship z -19, harbour to -z; ISLAND dock at x 600..820
export const BLEN = [-11000, 0, 63000];   // 2019 Blenheim Palace (the gold toilet "America"): Great Court gravel x -32..32 z 0..62, main block z -24..0 with portico (steps top y 0.9), wings x +-32..42, drive + gate piers z 104; LOO bathroom at local x 200 (toilet x 200 z -2.9), COURT room at x -200, workshop at x -120
export const CLIP = [-11000, 0, 72000];   // 2005-06 one red paperclip: prairie town Main Street along x (road z 6..14), THE HOUSE at the origin (porch z -6..-3.4), fire hall x 14..28 z 17+, box truck on the highway x 200..208 z 3.6..6
export const SHREK = [-11000, 0, 90000];   // 2004-06 Shrek the sheep, New Zealand high country: CAVE x -25 z -24 (mouth faces +z), FARM woolshed x 28..52 z -22..-8, stage x 32..40 z 0..6 (top 0.5), screen x 12..24 z 16, table x 45..47.4 z 4 (top 0.8); PARLIAMENT Beehive at x 400; ICEBERG at z 3200 (top y 4.0)
export const MONK = [-11000, 0, 108000];   // 2011-18 the monkey selfie: JUNGLE camp at the origin (trail along x z -1.5..1.5 y 0.14, clearing y 0.12, log x -3..2 z -4 top y 0.9, tripod x 1 z -2.2, camp table x 3.3..4.7 z 2.75..3.65 top y 0.8, tent x -9 z 4, mossy boulder x 7 z -5); CITY street at local x 400 (road z 10..20, sidewalks z 4..10 / 20..26 y 0.17, COURTHOUSE x 380..420 z -30..-2 with podium y 1.5 + steps z -2..3, OFFICE x 432..462 z -24..4); COURTROOM at local x 600
export const OCEAN = [8000, 0, 0];        // sea starts at x = 8000; New York skyline at x = 12500
const RY = 2000;
export const ROOM = { office: [0, RY, 0], bank: [200, RY, 0], living: [400, RY, 0], interro: [600, RY, 0], showroom: [800, RY, 0], oval: [1000, RY, 0], motel: [1200, RY, 0] };

// ---------------- night preset (moonlight) ----------------
LIGHTS.night = {
  az: 60, el: 40, lit: [0.5, 0.6, 0.95], shade: [0.08, 0.09, 0.19], lift: [0.03, 0.04, 0.09], lambert: 0.35, sideK: 0.8, term: 0.2,
  charTint: [0.66, 0.74, 1.0], charShade: 0.85, charGrad: 0.08, bodyGrad: 0.2, sideTint: [0.85, 0.85, 0.95], blob: [0.6, 0.6, 0.7], actorShadow: false,
  top: "#0a1330", hor: "#2b3b6b", skyCurve: [0, 0.5, 0.6], fog: "#1d2849", fogNear: 60, fogFar: 600, sunDisc: "#dfe8ff",
  sunCol: "#aac4ff", sunI: 1.2, sky: "#30406a", ground: "#20243a", hemiI: 0.4, bias: -0.00025, normalBias: 0.015,
};
LOOK.night = {
  sky: { c: ["#33467a", "#273a6a", "#1b2a52", "#121d3e", "#0a1330"], e: [0, 4, 10, 20, 40] },
  water: {}, cloud: { lit: "#6a7699", mid: "#4a5577", shade: "#2f3856" }, bounce: [0, 0, 0], sat: 0.95,
};
GRADES.night = { ky: [0, 0.09, 0.26, 0.55, 0.8, 0.93, 1], sat: [1.0, 1.05, 1.0], tintS: [0.02, 0.0], tintM: [0.01, 0.0], tintH: [0, 0], vig: [0.3, 0.4] };
// grey overcast-ish March morning: the day preset with a cooler grade
GRADES.cool = { ...GRADES.day, sat: [0.85, 0.85, 0.85] };

const hh = (i, s = 0) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
const quad = (a, b, c, d) => {
  const g = new THREE.BufferGeometry(), n = b.clone().sub(a).cross(d.clone().sub(a)).normalize();
  g.setAttribute("position", new THREE.Float32BufferAttribute([a, b, c, a, c, d].flatMap((v) => [v.x, v.y, v.z]), 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute([0, 1, 2, 3, 4, 5].flatMap(() => [n.x, n.y, n.z]), 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1], 2));
  return g;
};
const cyl = (r0, r1, h, seg, x, y, z, rx = 0, rz = 0) => { const g = new THREE.CylinderGeometry(r0, r1, h, seg); if (rx) g.rotateX(rx); if (rz) g.rotateZ(rz); g.translate(x, y, z); return g; };
/** side profile [z, y][] extruded across x from -w/2 to w/2 (plus offset ox) */
const prism = (pts, w, ox = 0) => {
  const s = new THREE.Shape(pts.map(([z, y]) => new THREE.Vector2(z, y)));
  const g = new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false });
  g.rotateY(-Math.PI / 2); g.translate(ox + w / 2, 0, 0);
  const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 3, uv.getY(i) / 3);
  return g;
};
const merge = (gs) => mergeGeometries(gs.map((g) => { const n = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(n.attributes)) if (!["position", "normal", "uv"].includes(k)) n.deleteAttribute(k); return n; }), false);
const VEH = {
  tank() {
    const body = [], dark = [];
    body.push(prism([[-2.9, 0.75], [2.6, 0.75], [2.95, 1.25], [1.7, 2.05], [-2.5, 2.05], [-2.9, 1.6]], 2.3));
    for (const s of [-1, 1]) {
      dark.push(prism([[-3.0, 0.35], [-2.7, 0.02], [2.7, 0.02], [3.05, 0.4], [2.8, 0.95], [-2.8, 0.95]], 0.55, s * 1.43));
      for (let z = -2.1; z <= 2.2; z += 0.85) dark.push(cyl(0.34, 0.34, 0.12, 12, s * 1.74, 0.42, z, 0, Math.PI / 2));
    }
    body.push(boxGeo(-1.72, 0.95, -2.8, 1.72, 1.06, 2.75, 3));
    body.push(cyl(0.95, 1.1, 0.85, 14, 0, 2.47, -0.4));
    body.push(boxGeo(-0.7, 2.1, -1.65, 0.7, 2.75, -0.9, 3));
    body.push(boxGeo(-0.45, 2.15, 0.45, 0.45, 2.8, 0.85, 3));
    body.push(cyl(0.09, 0.1, 2.5, 8, 0, 2.47, 2.05, Math.PI / 2));
    body.push(cyl(0.3, 0.3, 0.14, 10, 0.32, 2.96, -0.55));
    return { body, dark };
  },
  truck() {
    const body = [], dark = [], tilt = [];
    body.push(boxGeo(-1.1, 1.0, -3.3, 1.1, 1.5, 0.3, 3));
    for (const s of [-1, 1]) body.push(boxGeo(s * 1.1 - 0.05, 1.5, -3.3, s * 1.1 + 0.05, 2.0, 0.3, 3));
    const t = new THREE.CylinderGeometry(1.12, 1.12, 3.6, 14, 1, false, -Math.PI / 2, Math.PI); t.rotateX(Math.PI / 2); t.rotateZ(0); t.scale(1, 0.8, 1); t.translate(0, 1.95, -1.5); tilt.push(t);
    body.push(boxGeo(-1.05, 1.0, 0.45, 1.05, 2.45, 1.85, 3));
    body.push(boxGeo(-0.75, 1.0, 1.85, 0.75, 1.85, 3.3, 3));
    for (const s of [-1, 1]) body.push(boxGeo(s * 1.05 - 0.25, 1.0, 1.9, s * 1.05 + 0.1, 1.15, 3.2, 3));
    dark.push(boxGeo(-0.95, 1.75, 1.84, 0.95, 2.3, 1.9, 1));
    for (const s of [-1, 1]) for (const z of [2.55, -1.0, -2.35]) dark.push(cyl(0.5, 0.5, 0.32, 14, s * 0.98, 0.5, z, 0, Math.PI / 2));
    return { body, dark, tilt };
  },
  ute() {
    const body = [], dark = [];
    body.push(boxGeo(-1.0, 0.9, -3.0, 1.0, 1.3, 0.3, 3));
    for (const s of [-1, 1]) body.push(boxGeo(s * 1.0 - 0.05, 1.3, -3.0, s * 1.0 + 0.05, 1.7, 0.3, 3));
    body.push(boxGeo(-1.0, 1.3, -3.05, 1.0, 1.7, -2.95, 1));
    body.push(boxGeo(-0.95, 0.9, 0.4, 0.95, 2.3, 1.7, 3));
    body.push(boxGeo(-0.7, 0.9, 1.7, 0.7, 1.6, 3.0, 3));
    for (const s of [-1, 1]) body.push(boxGeo(s * 0.95 - 0.2, 0.9, 1.75, s * 0.95 + 0.1, 1.05, 2.9, 3));
    dark.push(boxGeo(-0.85, 1.65, 1.69, 0.85, 2.15, 1.75, 1));
    for (const s of [-1, 1]) for (const z of [2.3, -2.1]) dark.push(cyl(0.48, 0.48, 0.3, 14, s * 0.92, 0.48, z, 0, Math.PI / 2));
    return { body, dark };
  },
  jeep() {
    const body = [], dark = [];
    body.push(boxGeo(-0.78, 0.45, -1.6, 0.78, 1.0, 1.0, 2));
    body.push(prism([[1.0, 0.45], [1.75, 0.45], [1.75, 0.9], [1.0, 1.0]], 1.3));
    for (const s of [-1, 1]) { body.push(beam(V(s * 0.7, 1.0, 1.0), V(s * 0.7, 1.55, 0.9), 0.06, 0.06)); }
    body.push(beam(V(-0.7, 1.55, 0.9), V(0.7, 1.55, 0.9), 0.06, 0.06));
    dark.push(boxGeo(-0.6, 0.7, -1.2, 0.6, 1.15, -0.95, 1)); dark.push(boxGeo(-0.6, 0.7, -0.2, 0.6, 1.1, 0.05, 1));
    for (const s of [-1, 1]) for (const z of [1.2, -1.1]) dark.push(cyl(0.38, 0.38, 0.25, 12, s * 0.78, 0.38, z, 0, Math.PI / 2));
    return { body, dark };
  },
  gun() {
    const body = [], dark = [];
    body.push(boxGeo(-1.1, 0.5, 0.0, 1.1, 1.7, 0.08, 2));
    body.push(cyl(0.12, 0.14, 3.2, 8, 0, 1.15, 1.2, Math.PI / 2 - 0.12));
    body.push(boxGeo(-0.3, 0.8, -0.6, 0.3, 1.3, 0.3, 2));
    for (const s of [-1, 1]) { body.push(beam(V(0, 0.8, -0.3), V(s * 1.2, 0.05, -3.2), 0.14, 0.14)); dark.push(cyl(0.6, 0.6, 0.22, 14, s * 1.0, 0.6, -0.2, 0, Math.PI / 2)); }
    return { body, dark };
  },
  halftrack() {
    const body = [], dark = [], horn = [];
    body.push(boxGeo(-1.1, 0.9, -3.2, 1.1, 1.9, 0.6, 3));
    body.push(boxGeo(-1.0, 0.9, 0.6, 1.0, 2.0, 1.6, 3));
    body.push(boxGeo(-0.75, 0.9, 1.6, 0.75, 1.7, 3.0, 3));
    dark.push(boxGeo(-0.9, 1.5, 1.58, 0.9, 1.95, 1.62, 1));
    for (const s of [-1, 1]) { dark.push(prism([[-3.1, 0.3], [-2.85, 0.02], [-0.2, 0.02], [0.05, 0.35], [-0.2, 0.85], [-2.9, 0.85]], 0.42, s * 0.92)); dark.push(cyl(0.48, 0.48, 0.3, 14, s * 0.95, 0.48, 2.4, 0, Math.PI / 2)); }
    // speaker tower: three big square horns facing back (-z) and up
    body.push(boxGeo(-0.15, 1.9, -1.6, 0.15, 3.4, -1.3, 1));
    for (const [x, y] of [[-0.75, 3.6], [0.75, 3.6], [0, 4.6]]) {
      const h = new THREE.CylinderGeometry(0.75, 0.16, 1.7, 4, 1, true); h.rotateY(Math.PI / 4); h.rotateX(-Math.PI / 2); h.translate(x, y, -2.3); horn.push(h);
      body.push(boxGeo(x - 0.22, y - 0.22, -1.6, x + 0.22, y + 0.22, -1.2, 1));
    }
    return { body, dark, horn };
  },
  antenna() {
    const t = VEH.truck();
    t.dark.push(cyl(0.03, 0.05, 9, 5, 0.8, 6.5, -2.9));
    t.dark.push(cyl(0.03, 0.05, 7, 5, -0.8, 5.5, -2.9));
    return t;
  },
  bicycle() {
    const body = [], dark = [];
    for (const z of [-0.55, 0.55]) { const w = new THREE.TorusGeometry(0.34, 0.03, 6, 22); w.rotateY(Math.PI / 2); w.translate(0, 0.36, z); dark.push(w); }
    const P = (x, y, z) => V(x, y, z);
    for (const [a, b] of [[P(0, 0.36, -0.55), P(0, 0.62, -0.1)], [P(0, 0.62, -0.1), P(0, 0.85, -0.2)], [P(0, 0.62, -0.1), P(0, 0.78, 0.4)], [P(0, 0.36, -0.55), P(0, 0.78, -0.15)], [P(0, 0.78, 0.4), P(0, 0.36, 0.55)], [P(0, 0.78, 0.4), P(0, 1.0, 0.42)], [P(-0.28, 1.0, 0.42), P(0.28, 1.0, 0.42)]]) body.push(beam(a, b, 0.035, 0.035));
    dark.push(boxGeo(-0.08, 0.84, -0.32, 0.08, 0.9, -0.1, 1));
    return { body, dark };
  },
  boat() {
    const body = [], dark = [];
    body.push(boxGeo(-0.85, 0.0, -2.6, 0.85, 0.12, 2.4, 2));
    for (const s of [-1, 1]) body.push(boxGeo(s * 0.85 - 0.06, 0.0, -2.6, s * 0.85 + 0.06, 0.7, 2.4, 2));
    body.push(prism([[2.4, 0.0], [3.1, 0.55], [3.1, 0.7], [2.4, 0.7]], 1.82));
    body.push(boxGeo(-0.85, 0.0, -2.66, 0.85, 0.7, -2.54, 2));
    for (const z of [-1.5, 0, 1.5]) dark.push(boxGeo(-0.8, 0.35, z - 0.1, 0.8, 0.45, z + 0.1, 1));
    return { body, dark };
  },
  lct() {
    const body = [], dark = [];
    body.push(boxGeo(-4.5, -1.2, -15, 4.5, 0.2, 13, 4));
    for (const s of [-1, 1]) body.push(boxGeo(s * 4.5 - 0.3, 0.2, -15, s * 4.5 + 0.3, 2.4, 13, 4));
    body.push(boxGeo(-4.5, 0.2, -15, 4.5, 6.5, -11, 4));
    dark.push(boxGeo(-3.5, 4.6, -11.05, 3.5, 5.4, -10.95, 1));
    return { body, dark };
  },
  ramp() { return { body: [boxGeo(-4.2, 0, 0, 4.2, 0.25, 6, 3)], dark: [] }; },
  ship() {
    const body = [], dark = [], deck = [];
    body.push(prism([[-70, -6], [62, -6], [80, 6], [80, 9], [-72, 9], [-74, 2]], 20));
    deck.push(boxGeo(-9.9, 8.9, -71, 9.9, 9.1, 79, 6));
    body.push(boxGeo(-8, 9, -30, 8, 21, 10, 4));
    body.push(boxGeo(-6, 21, -20, 6, 26, 2, 4));
    dark.push(cyl(2.6, 2.8, 10, 14, 0, 30, -12));
    for (const z of [-55, 40]) dark.push(cyl(0.4, 0.5, 22, 6, 0, 20, z));
    return { body, dark, deck };
  },
  plane() {
    const body = [], dark = [];
    const f = new THREE.CylinderGeometry(0.55, 0.18, 8.5, 10); f.rotateX(Math.PI / 2); f.translate(0, 1.9, -1.2); body.push(f);
    body.push(cyl(0.6, 0.55, 1.6, 10, 0, 1.9, 3.6, Math.PI / 2));
    body.push(boxGeo(-7.2, 2.75, 1.0, 7.2, 2.9, 3.1, 4));
    body.push(boxGeo(-2.3, 1.95, -5.4, 2.3, 2.02, -4.4, 2));
    body.push(boxGeo(-0.04, 1.95, -5.5, 0.04, 3.4, -4.5, 2));
    for (const s of [-1, 1]) { body.push(beam(V(s * 0.5, 1.4, 2.4), V(s * 3.2, 2.75, 2.0), 0.07, 0.07)); body.push(beam(V(s * 0.4, 1.4, 2.6), V(s * 1.1, 0.4, 2.8), 0.07, 0.07)); dark.push(cyl(0.32, 0.32, 0.15, 12, s * 1.15, 0.32, 2.8, 0, Math.PI / 2)); }
    dark.push(boxGeo(-0.5, 2.0, 1.2, 0.5, 2.72, 3.0, 1));
    dark.push(boxGeo(-0.08, 1.2, 4.42, 0.08, 2.6, 4.48, 1));
    return { body, dark };
  },
  camera() {
    const body = [], dark = [];
    dark.push(boxGeo(-0.25, 1.35, -0.35, 0.25, 1.75, 0.35, 1));
    dark.push(cyl(0.22, 0.22, 0.1, 16, 0, 2.0, -0.15, 0, Math.PI / 2)); dark.push(cyl(0.22, 0.22, 0.1, 16, 0, 2.0, 0.25, 0, Math.PI / 2));
    body.push(cyl(0.1, 0.12, 0.3, 10, 0, 1.55, 0.5, Math.PI / 2));
    for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2; body.push(beam(V(0, 1.35, 0), V(Math.cos(a) * 0.6, 0, Math.sin(a) * 0.6), 0.04, 0.04)); }
    return { body, dark };
  },
  loco() {
    const body = [], dark = [];
    const b = new THREE.CylinderGeometry(1.1, 1.1, 6.5, 16); b.rotateX(Math.PI / 2); b.translate(0, 2.3, 1.2); body.push(b);
    body.push(boxGeo(-1.4, 1.0, -3.6, 1.4, 4.0, -1.4, 2));
    dark.push(boxGeo(-1.5, 3.95, -3.8, 1.5, 4.25, -1.2, 1));
    dark.push(cyl(0.35, 0.5, 1.6, 10, 0, 3.9, 3.6)); dark.push(cyl(0.45, 0.45, 0.6, 10, 0, 3.5, 1.2));
    dark.push(boxGeo(-1.3, 0.6, -3.8, 1.3, 1.0, 4.6, 2));
    for (const s of [-1, 1]) for (const z of [-2.4, 0, 1.7, 3.4]) dark.push(cyl(z < 1 && z > -1 ? 0.9 : 0.6, z < 1 && z > -1 ? 0.9 : 0.6, 0.18, 14, s * 1.25, z < 1 && z > -1 ? 0.9 : 0.6, z, 0, Math.PI / 2));
    dark.push(boxGeo(-1.05, 2.6, -1.42, 1.05, 3.5, -1.38, 1));
    return { body, dark };
  },
  carriage() {
    const body = [], dark = [], tilt = [];
    body.push(boxGeo(-1.4, 0.9, -8, 1.4, 3.6, 8, 3));
    const t = new THREE.CylinderGeometry(1.5, 1.5, 16.2, 16, 1, false, -Math.PI / 2, Math.PI); t.rotateX(Math.PI / 2); t.scale(1, 0.35, 1); t.translate(0, 3.6, 0); dark.push(t);
    for (let k = 0; k < 6; k++) for (const s of [-1, 1]) dark.push(boxGeo(s * 1.41 - 0.01, 2.0, -6.6 + k * 2.6, s * 1.41 + 0.01, 3.1, -5.0 + k * 2.6, 1));
    for (const s of [-1, 1]) for (const z of [-6, -4.6, 4.6, 6]) dark.push(cyl(0.5, 0.5, 0.16, 12, s * 1.2, 0.5, z, 0, Math.PI / 2));
    body.push(boxGeo(-1.35, 0.82, -9.4, 1.35, 0.95, -8, 2));
    for (const s of [-1, 1]) { dark.push(beam(V(s * 1.3, 0.95, -9.35), V(s * 1.3, 1.9, -9.35), 0.06, 0.06)); dark.push(beam(V(s * 1.3, 1.9, -9.35), V(s * 1.3, 1.9, -8.0), 0.06, 0.06)); }
    dark.push(beam(V(-1.3, 1.9, -9.35), V(1.3, 1.9, -9.35), 0.06, 0.06)); dark.push(beam(V(-1.3, 1.4, -9.35), V(1.3, 1.4, -9.35), 0.05, 0.05));
    return { body, dark, tilt };
  },
  coach() { // Napoleon's travelling coach (forward +z): dark green body, gold trim, big rear wheels, driver's box in front
    const body = [], dark = [], tilt = [];
    body.push(boxGeo(-0.85, 0.85, -1.2, 0.85, 2.25, 1.0, 2));
    body.push(boxGeo(-0.9, 2.25, -1.3, 0.9, 2.4, 1.1, 1));
    body.push(boxGeo(-0.7, 0.8, 1.0, 0.7, 1.45, 2.0, 1));
    tilt.push(boxGeo(-0.88, 1.5, -1.0, -0.84, 2.05, 0.8, 1)); tilt.push(boxGeo(0.84, 1.5, -1.0, 0.88, 2.05, 0.8, 1));
    dark.push(boxGeo(-0.9, 0.7, -1.4, 0.9, 0.85, 2.6, 1));
    for (const s of [-1, 1]) { dark.push(cyl(0.75, 0.75, 0.12, 18, s * 0.95, 0.75, -0.8, 0, Math.PI / 2)); dark.push(cyl(0.5, 0.5, 0.12, 16, s * 0.95, 0.5, 1.9, 0, Math.PI / 2)); }
    dark.push(beam(V(0, 0.75, 2.4), V(0, 0.9, 4.6), 0.06, 0.06));
    return { body, dark, tilt };
  },
  policecar() {
    const c = VEH.car(); c.dark.push(boxGeo(-0.5, 2.0, -0.6, 0.5, 2.18, -0.3, 1)); return c;
  },
  car() {
    const body = [], dark = [];
    body.push(boxGeo(-0.85, 0.5, -2.0, 0.85, 1.25, 1.0, 2));
    body.push(boxGeo(-0.7, 0.55, 1.0, 0.7, 1.15, 2.4, 2));
    dark.push(boxGeo(-0.82, 1.25, -1.8, 0.82, 2.0, 0.2, 1));
    for (const s of [-1, 1]) { body.push(boxGeo(s * 0.9 - 0.12, 0.4, -2.2, s * 0.9 + 0.12, 0.55, 2.3, 1)); for (const z of [1.7, -1.5]) dark.push(cyl(0.45, 0.45, 0.22, 14, s * 0.85, 0.45, z, 0, Math.PI / 2)); }
    dark.push(cyl(0.18, 0.18, 0.1, 10, -0.5, 1.0, 2.42, Math.PI / 2)); dark.push(cyl(0.18, 0.18, 0.1, 10, 0.5, 1.0, 2.42, Math.PI / 2));
    return { body, dark };
  },
};
const VMAT = () => ({
  rubber: lam("rubber", () => ({ map: GT.rubberTex() })), steel: lam("odSteel", () => ({ map: GT.odSteelTex() })),
  dark: lam("vdark", () => ({ color: "#2f302b" })), tilt: lam("tilt", () => ({ map: GT.canvasTex("tilt", "#7b7a52") })),
  horn: lam("horn", () => ({ color: "#3d4228", side: THREE.DoubleSide })), grey: lam("planeGrey", () => ({ color: "#8a9096" })),
  hull: lam("hull", () => ({ map: GT.hullTex() })), liner: lam("liner", () => ({ color: "#2a2a30" })), deck: lam("deck", () => ({ map: planksHD() })), bike: lam("bike", () => ({ color: "#2a3a5a" })),
  boat: lam("boatOD", () => ({ color: "#5b6440" })), lctc: lam("lct", () => ({ color: "#7c8590" })),
  loco: lam("locoBlack", () => ({ color: "#2a2c30" })), train: lam("trainGreen", () => ({ color: "#2f5a46" })), carRed: lam("carRed", () => ({ color: "#8a2a2a" })), carBlack: lam("carBlack", () => ({ color: "#26262c" })), cop: lam("copCar", () => ({ color: "#f2f2f4" })), coach: lam("coachGreen", () => ({ color: "#2f6a4f" })), gold: lam("coachGold", () => ({ color: "#d9b450" })), uteGreen: lam("uteGreen", () => ({ color: "#4a5a3a" })),
});

export class World {
  constructor() {
    this.root = new THREE.Group();
    const R = this.root;
    this.fog = new THREE.Fog("#b8d0ec", 25, 420);
    this.skyMat = new THREE.ShaderMaterial({
      uniforms: { c0: { value: new THREE.Color() }, c1: { value: new THREE.Color() }, c2: { value: new THREE.Color() }, c3: { value: new THREE.Color() }, c4: { value: new THREE.Color() }, e: { value: new THREE.Vector4() } },
      vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: `uniform vec3 c0, c1, c2, c3, c4; uniform vec4 e; varying vec3 vP;
        void main(){ float el = asin(clamp(normalize(vP).y, -1.0, 1.0));
          vec3 c = mix(c0, c1, smoothstep(0.0, e.x, el)); c = mix(c, c2, smoothstep(e.x, e.y, el));
          c = mix(c, c3, smoothstep(e.y, e.z, el)); c = mix(c, c4, smoothstep(e.z, e.w, el)); gl_FragColor = vec4(c, 1.0); }`,
      side: THREE.BackSide, depthWrite: false, fog: false,
    });
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(3000, 48, 24), this.skyMat);
    this.sky.renderOrder = -1; this.sky.frustumCulled = false; this.sky.layers.set(NOINK); R.add(this.sky);
    const disc = ctex("sunDisc", 128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 56, 64, 64, 64); gr.addColorStop(0, "#fff"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); });
    this.halo = ctex("sunHalo", 256, 256, (g) => { const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, "rgba(255,255,255,0.55)"); gr.addColorStop(0.3, "rgba(255,255,255,0.2)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); });
    this.sunDisc = new THREE.Sprite(new THREE.SpriteMaterial({ map: disc, color: new THREE.Color(5, 3.8, 2.4), fog: false, depthWrite: false }));
    this.sunHalo = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.halo, fog: false, depthWrite: false, transparent: true, blending: THREE.AdditiveBlending }));
    this.sunDisc.renderOrder = -0.5; this.sunHalo.renderOrder = 5;
    for (const m of [this.sunDisc, this.sunHalo]) { m.frustumCulled = false; m.layers.set(NOINK); R.add(m); }
    this.sun = new THREE.DirectionalLight("#fff0d6", 2.6);
    this.sun.castShadow = true; this.sun.shadow.mapSize.set(2048, 2048);
    R.add(new THREE.HemisphereLight("#cfe6ff", "#6c5c8c", 0.5), this.sun, this.sun.target);
    this.cloudMaps = { day: [0, 1, 2, 3].map((k) => cloudHD(k, LOOK.day.cloud)), golden: [0, 1, 2, 3].map((k) => cloudHD(k, LOOK.golden.cloud)), night: [0, 1, 2, 3].map((k) => cloudHD(k, LOOK.night.cloud)) };
    this.clouds = [];
    for (let i = 0; i < 14; i++) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: this.cloudMaps.day[i % 4], color: new THREE.Color(1.1, 1.1, 1.1), transparent: true, depthWrite: false, fog: false }));
      m.layers.set(NOINK); m.userData.a = (i / 14) * Math.PI * 2 + 0.3; m.userData.d = 1700 + (i % 3) * 150; m.userData.y = 260 + (i % 4) * 80; m.userData.w = 300 + (i % 4) * 80;
      this.clouds.push(m); R.add(m);
    }
    this.VM = VMAT();
    this.buildStatic();
    this.buildWater();
    this.buildRooms();
    this.buildLoo();
    this.pools = {};
    this.cast = new Cast(R);
    this.ready = Promise.resolve();
  }

  // ---------------- static sets ----------------
  buildStatic() {
    const R = this.root, b = new Batch(), M = {};
    M.grass = lam("grassHD", () => ({ map: grassHD() }));
    M.gravel = lam("gravel", () => ({ map: PT.gravelTex() }));
    M.cobble = lam("cobble", () => ({ map: PT.cobbleTex() }));
    M.leaf = [lam("leaf0", () => ({ color: "#4a8a3e" })), lam("leaf1", () => ({ color: "#5c9a48" })), lam("leaf2", () => ({ color: "#3d7a3a" }))];
    M.trunk = lam("trunk", () => ({ color: "#6a4a32" }));
    M.stone = lam("parisStone", () => ({ map: GT.plasterTex("brick", "#9a5a46") }));
    M.slate = lam("slate", () => ({ map: roofHD("#5f6470", true) }));
    M.iron = lam("iron", () => ({ map: PT.ironTex() }));
    M.awning = lam("awning", () => ({ map: awningTex() }));
    M.metal = lam("metalTable", () => ({ color: "#3a3d42" }));
    M.green = lam("parisGreen", () => ({ color: "#2f5a46" }));
    M.bank = lam("bank", () => ({ map: stoneHD("bankP", ["#c9bfa8", "#bdb39c", "#d3c9b2", "#b5ab94"], "#8a826e") }));
    M.rock = lam("rock", () => ({ color: "#8a8a92" }));
    M.snow = lam("snow", () => ({ color: "#f4f6fa" }));
    M.pine = lam("pine", () => ({ color: "#2f5a3a" }));
    M.rail = lam("rail", () => ({ color: "#55565c" }));
    M.ballast = lam("ballast", () => ({ map: PT.gravelTex() }));
    M.lamp = lam("lampGlow", () => ({ color: "#ffe6a0", emissive: "#ffcf70", emissiveIntensity: 1.5 }));
    this.M = M;
    // ground: grass, with a gap for the Seine, stopping at the ocean
    b.add(quadUp(-8000, OCEAN[0], -8000, SEINE[0] - 10, 0, 14), M.grass);
    b.add(quadUp(-8000, OCEAN[0], SEINE[1] + 10, 8000, 0, 14), M.grass);
    b.add(boxGeo(-6000, -3, SEINE[0] - 10, 6000, 0.05, SEINE[0], 30), M.bank);
    b.add(boxGeo(-6000, -3, SEINE[1], 6000, 0.05, SEINE[1] + 10, 30), M.bank);
    // the Champ de Mars: gravel walks, two lawns, rows of clipped trees
    b.add(quadUp(-160, 160, -250, 215, 0.03, 10), M.gravel);
    for (const s of [-1, 1]) b.add(quadUp(s > 0 ? 45 : -125, s > 0 ? 125 : -45, -240, -85, 0.06, 6), M.grass);
    const tree = (x, z, s = 1, k = 0) => {
      const h = 4 * s; b.add(cyl(0.25 * s, 0.35 * s, h, 6, x, h / 2, z), M.trunk);
      const c = new THREE.IcosahedronGeometry(3.2 * s, 1); c.scale(1, 1.15, 1); c.translate(x, h + 2.4 * s, z); b.add(c, M.leaf[k % 3]);
    };
    for (const s of [-1, 1]) for (let z = -240; z < 200; z += 12) tree(s * 150, z, 1, Math.abs(z));
    // Paris blocks framing the Champ de Mars and across the river (simple boxes with painted fronts)
    const block = (x0, z0, x1, z1, h, face, k) => {
      b.add(boxGeo(x0, 0, z0, x1, h, z1, 6), M.stone);
      b.add(boxGeo(x0 + 0.8, h, z0 + 0.8, x1 - 0.8, h + 4, z1 - 0.8, 4), M.slate);
      const pal = [["#a65a43", "#3a3a3a"], ["#8f4a3a", "#2f3a4a"], ["#c9b89a", "#4a3a2a"]][k % 3];
      const fm = lam("hm" + (k % 6), () => ({ map: facadeHD("haus" + (k % 6), 14, h, { wall: pal[0], shutter: pal[1], door: true }) }));
      const e = 0.03;
      if (face === "+x") b.add(quad(V(x1 + e, 0, z1), V(x1 + e, 0, z0), V(x1 + e, h, z0), V(x1 + e, h, z1)), fm);
      if (face === "-x") b.add(quad(V(x0 - e, 0, z0), V(x0 - e, 0, z1), V(x0 - e, h, z1), V(x0 - e, h, z0)), fm);
      if (face === "-z") b.add(quad(V(x1, 0, z0 - e), V(x0, 0, z0 - e), V(x0, h, z0 - e), V(x1, h, z0 - e)), fm);
      if (face === "+z") b.add(quad(V(x0, 0, z1 + e), V(x1, 0, z1 + e), V(x1, h, z1 + e), V(x0, h, z1 + e)), fm);
    };
    let k = 0;
    for (let z = -240; z < 200; z += 16) { block(-232, z, -178, z + 15.9, 20 + (k % 3) * 2, "+x", k); block(178, z, 232, z + 15.9, 20 + ((k + 1) % 3) * 2, "-x", k + 1); k++; }
    for (let x = -600; x < 600; x += 16) { block(x, SEINE[1] + 16, x + 15.9, SEINE[1] + 60, 20 + (k % 3) * 2, "-z", k); k++; }
    // the street (x = STREET[0]): cobbles, houses on both sides, lamps, a Morris column, a café
    const sx = STREET[0];
    b.add(quadUp(sx - 12, sx + 12, -660, -250, 0.04, 30), M.cobble);
    for (let z = -660; z < -262; z += 16) { if (z + 15.9 < -425 || z > -389) block(sx - 60, z, sx - 12, z + 15.9, 21 + (k % 3) * 2, "+x", k); block(sx + 12, z, sx + 60, z + 15.9, 21 + ((k + 2) % 3) * 2, "-x", k + 2); k++; }
    for (let z = -640; z < -262; z += 22) for (const s of [-1, 1]) { b.add(cyl(0.09, 0.12, 4.2, 6, sx + s * 10, 2.1, z), M.green); b.add(cyl(0.25, 0.18, 0.5, 6, sx + s * 10, 4.4, z), M.lamp); }
    b.add(cyl(0.9, 0.9, 3.6, 16, sx - 9, 1.8, -300), M.green); b.add(cyl(1.05, 0.9, 0.5, 16, sx - 9, 3.85, -300), M.green); b.add(cyl(0.1, 0.6, 0.6, 16, sx - 9, 4.4, -300), M.green);
    // the bank: a pale stone front with columns and steps, west side
    b.add(boxGeo(sx - 30, 0, -424, sx - 12.2, 15, -390, 4), lam("bankStone", () => ({ map: GT.plasterTex("bankS", "#e2dccb") })));
    b.add(boxGeo(sx - 12.2, 0, -416, sx - 9.5, 0.6, -398, 2), lam("bankStone", () => ({ map: GT.plasterTex("bankS", "#e2dccb") })));
    for (let k = 0; k < 6; k++) b.add(cyl(0.55, 0.62, 10.5, 12, sx - 10.6, 0.6 + 5.25, -414.5 + k * 3), lam("column", () => ({ color: "#efeadf" })));
    b.add(boxGeo(sx - 12.2, 11.1, -417, sx - 9.8, 12.4, -397, 2), lam("bankStone", () => ({ map: GT.plasterTex("bankS", "#e2dccb") })));
    b.add(boxGeo(sx - 12.25, 0.6, -409, sx - 12.15, 4.2, -403, 1), lam("bankDoor", () => ({ color: "#3a2a1c" })));
    // café on the east side: awning, tables
    b.add(quad(V(sx + 11.98, 3.5, -336), V(sx + 11.98, 3.5, -322), V(sx + 9.0, 2.7, -322), V(sx + 9.0, 2.7, -336)), M.awning);
    b.add(quad(V(sx + 9.0, 2.7, -336), V(sx + 9.0, 2.7, -322), V(sx + 11.98, 3.5, -322), V(sx + 11.98, 3.5, -336)), M.awning);
    for (const z of [-333, -329, -325]) { b.add(cyl(0.45, 0.45, 0.05, 14, sx + 8.6, 0.75, z), M.metal); b.add(cyl(0.04, 0.04, 0.75, 6, sx + 8.6, 0.38, z), M.metal); }
    // the Alpine railway near TRAIN: ballast, two rails, mountains with snow, pines
    const [tx, , tz] = TRAIN;
    b.add(quadUp(tx - 1500, tx + 3000, tz - 2.5, tz + 2.5, 0.05, 900), M.ballast);
    for (const s of [-0.72, 0.72]) b.add(boxGeo(tx - 1500, 0.05, tz + s - 0.05, tx + 3000, 0.25, tz + s + 0.05, 1), M.rail);
    for (let i = 0; i < 9; i++) {
      const mx = tx - 900 + i * 520 + (i % 2) * 140, mz = tz + 700 + (i % 3) * 420, r = 380 + (i % 3) * 140, h = 520 + (i % 4) * 160;
      const m = new THREE.ConeGeometry(r, h, 9); m.translate(mx, h / 2 - 5, mz); b.add(m, M.rock);
      const c = new THREE.ConeGeometry(r * 0.32, h * 0.32, 9); c.translate(mx, h - h * 0.16 - 5 + 2, mz); b.add(c, M.snow);
    }
    for (let i = 0; i < 60; i++) { const x = tx - 400 + i * 45 + (i % 3) * 7, z = tz + (i % 2 ? 18 : -18) + (i % 5) * 4; const p = new THREE.ConeGeometry(2.2, 8, 7); p.translate(x, 4.6, z); b.add(p, M.pine); b.add(cyl(0.3, 0.3, 1.2, 5, x, 0.6, z), M.trunk); }
    // ---- the Olsen farm, Fruita, Colorado, 1945 (FARM): irrigated pasture, farmhouse, red barn, coop, chopping block;
    //      red-rock mesas of the Colorado National Monument behind (-z), grey Book Cliffs far in front (+z)
    {
      const [fx, , fz] = FARM, L = (k, c) => lam(k, () => ({ color: c }));
      b.add(quadUp(fx - 1500, fx + 2400, fz - 1500, fz + 1500, 0.035, 60), lam("coGrass", () => ({ map: GT.fieldTex("coGrass", "#8fac52") })));
      const yardM = lam("yardDirt", () => ({ map: GT.fieldTex("yard", "#b08d62") })); yardM.polygonOffset = true; yardM.polygonOffsetFactor = -2; yardM.polygonOffsetUnits = -6;
      b.add(quadUp(fx - 9, fx + 9, fz - 8, fz + 7, 0.08, 3), yardM);
      b.add(quadUp(fx + 0.4, fx + 2.4, fz - 8, fz - 40, 0.08, 3), yardM);
      const wood = L("kyWood", "#7a5a3a"), dark = L("kyDark", "#2a2a30"), white = lam("clapboard", () => ({ map: GT.plasterTex("clap", "#f0ece0") }));
      const hx = fx + 2.5, hz = fz - 14;
      b.add(boxGeo(hx - 5, 0, hz - 4, hx + 5, 5.6, hz + 4, 2), white);
      b.add(prism([[-4.6, 5.6], [4.6, 5.6], [0, 8.0]], 10.8, hx).translate(0, 0, hz), L("shingle", "#4a4a54"));
      b.add(boxGeo(hx + 5, 0, hz - 0.8, hx + 6.2, 9.0, hz + 0.8, 2), L("chimney", "#8a6a5a"));
      b.add(boxGeo(hx - 5.2, 2.9, hz + 4, hx + 5.2, 3.05, hz + 6.4, 1), L("shingle", "#4a4a54"));
      b.add(boxGeo(hx - 5.2, 0, hz + 4, hx + 5.2, 0.45, hz + 6.4, 1), wood);
      for (let k = 0; k < 5; k++) b.add(boxGeo(hx - 4.9 + k * 2.45 - 0.09, 0.45, hz + 6.1, hx - 4.9 + k * 2.45 + 0.09, 2.9, hz + 6.28, 1), L("porchPost", "#ece6d6"));
      b.add(boxGeo(hx - 0.6, 0.45, hz + 3.98, hx + 0.6, 2.6, hz + 4.05, 1), L("kyDoor", "#5a3a2a"));
      for (const wx of [-3.2, 3.2]) for (const wy of [1.2, 3.8]) { b.add(boxGeo(hx + wx - 0.6, wy, hz + 3.98, hx + wx + 0.6, wy + 1.3, hz + 4.05, 1), L("kyWin", "#2f3e52")); for (const sx of [-1, 1]) b.add(boxGeo(hx + wx + sx * 0.85 - 0.22, wy, hz + 3.98, hx + wx + sx * 0.85 + 0.22, wy + 1.3, hz + 4.07, 1), L("shutterCo", "#8a3a32")); }
      for (let r = 0; r < 3; r++) for (let c = 0; c < 6 - r; c++) b.add(cyl(0.16, 0.16, 1.2, 8, hx - 7.5 + c * 0.33 + r * 0.16, 0.16 + r * 0.29, hz + 2, Math.PI / 2), L("logEnd", "#9a7a52"));
      const bx = fx - 24, bz = fz - 22;
      b.add(boxGeo(bx - 6, 0, bz - 5, bx + 6, 5, bz + 5, 2), L("barnRed", "#a83a2e"));
      b.add(prism([[-5.6, 5], [5.6, 5], [0, 8.4]], 12.8, bx).translate(0, 0, bz), L("barnRoof", "#3a3a40"));
      b.add(boxGeo(bx - 2, 0, bz + 4.98, bx + 2, 3.8, bz + 5.05, 1), L("barnDoor", "#7a2a22"));
      b.add(beam(V(bx - 2, 0.1, bz + 5.08), V(bx + 2, 3.7, bz + 5.08), 0.08, 0.04), L("barnTrim", "#f0ece0"));
      b.add(beam(V(bx + 2, 0.1, bz + 5.08), V(bx - 2, 3.7, bz + 5.08), 0.08, 0.04), L("barnTrim", "#f0ece0"));
      // the chopping block: a sawn cottonwood stump in the middle of the yard (FARM origin), chips around it
      b.add(cyl(0.34, 0.4, 0.5, 16, fx, 0.25, fz), L("stumpBark", "#6a4a32"));
      b.add(cyl(0.335, 0.335, 0.02, 16, fx, 0.505, fz), L("stumpTop", "#d2ae7a"));
      for (let k = 0; k < 9; k++) b.add(boxGeo(fx + Math.cos(k * 2.3) * (0.6 + hh(k, 1) * 0.5) - 0.05, 0.08, fz + Math.sin(k * 2.3) * (0.5 + hh(k, 2) * 0.4) - 0.03, fx + Math.cos(k * 2.3) * (0.6 + hh(k, 1) * 0.5) + 0.05, 0.1, fz + Math.sin(k * 2.3) * (0.5 + hh(k, 2) * 0.4) + 0.03, 1), L("chip", "#d8b888"));
      // chicken coop with a ramp
      const cx = fx + 5, cz = fz - 3;
      b.add(boxGeo(cx - 1.1, 0.3, cz - 0.8, cx + 1.1, 1.6, cz + 0.8, 1), L("coopWood", "#9a7a54"));
      b.add(prism([[-1.0, 1.6], [1.0, 1.6], [1.0, 1.75], [-1.0, 2.25]], 2.5, cx).translate(0, 0, cz), L("coopRoof", "#5a4a40"));
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.add(boxGeo(cx + sx * 1.0 - 0.06, 0, cz + sz * 0.7 - 0.06, cx + sx * 1.0 + 0.06, 0.3, cz + sz * 0.7 + 0.06, 1), wood);
      b.add(boxGeo(cx - 0.25, 0.32, cz + 0.79, cx + 0.25, 0.85, cz + 0.83, 1), dark);
      b.add(beam(V(cx, 0.08, cz + 1.9), V(cx, 0.36, cz + 0.85), 0.42, 0.04), wood);
      // feeding table by the house
      const tx = fx - 3.0, tz = fz - 1.6;
      b.add(boxGeo(tx - 0.8, 0.74, tz - 0.45, tx + 0.8, 0.8, tz + 0.45, 1), L("tableTop", "#a8845a"));
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.add(boxGeo(tx + sx * 0.7 - 0.04, 0, tz + sz * 0.36 - 0.04, tx + sx * 0.7 + 0.04, 0.74, tz + sz * 0.36 + 0.04, 1), wood);
      b.add(cyl(0.09, 0.07, 0.16, 12, tx + 0.5, 0.88, tz - 0.15), L("milkJar", "#f2f0ea"));
      b.add(cyl(0.12, 0.1, 0.06, 12, tx - 0.45, 0.83, tz + 0.1), L("bowl", "#5a7fb5"));
      // post-and-wire fences
      const post = L("fencePost", "#7a6048"), wire = L("wire", "#6a6a70");
      const fence = (x0, z0, x1, z1) => { const n = Math.round(Math.hypot(x1 - x0, z1 - z0) / 2.6); for (let k = 0; k <= n; k++) { const x = x0 + (x1 - x0) * k / n, z = z0 + (z1 - z0) * k / n; b.add(boxGeo(x - 0.06, 0, z - 0.06, x + 0.06, 1.2, z + 0.06, 1), post); } for (const y of [0.45, 0.8, 1.1]) b.add(beam(V(x0, y, z0), V(x1, y, z1), 0.015, 0.015), wire); };
      fence(fx - 30, fz + 9, fx - 1.5, fz + 9); fence(fx + 1.5, fz + 9, fx + 30, fz + 9); fence(fx + 14, fz - 30, fx + 14, fz + 9); fence(fx - 30, fz - 34, fx + 30, fz - 34);
      for (const s2 of [-1, 1]) b.add(boxGeo(fx + s2 * 1.5 - 0.1, 0, fz + 9 - 0.1, fx + s2 * 1.5 + 0.1, 2.2, fz + 9 + 0.1, 1), post);
      // cottonwoods
      const tree = (x, z, s) => { b.add(cyl(0.25 * s, 0.4 * s, 5 * s, 7, x, 2.5 * s, z), L("oakBark", "#5a4232")); for (let k = 0; k < 4; k++) { const c = new THREE.IcosahedronGeometry(2.2 * s, 1); c.translate(x + Math.cos(k * 1.7) * 1.4 * s, (5.6 + (k % 2) * 1.0) * s, z + Math.sin(k * 1.7) * 1.4 * s); b.add(c, L("oakLeaf" + (k % 2), k % 2 ? "#6a9a3a" : "#86b04a")); } };
      tree(fx + 10, fz - 8, 1.2); tree(fx - 10, fz - 12, 1.0); tree(fx + 22, fz - 26, 1.3); tree(fx - 34, fz - 10, 1.2);
      for (let k = 0; k < 18; k++) tree(fx - 140 + k * 17 + (k % 3) * 5, fz - 60 - (k % 3) * 14, 1 + (k % 3) * 0.2);
      for (let k = 0; k < 14; k++) tree(fx - 120 + k * 19, fz + 46 + (k % 2) * 12, 1.1);
      // red-rock mesas: talus slope, sheer red cliff, dark cap rock; plus a few monoliths
      const talus = L("mesaTalus", "#c08a60"), red = L("mesaRed", "#b4603a"), capR = L("mesaCap", "#8a4a30");
      const mesa = (x, z, r, h, k) => { const sx = 1 + hh(k, 1) * 0.9, sz = 0.55 + hh(k, 2) * 0.5, seg = 7 + (k % 3);
        const t = new THREE.CylinderGeometry(r * 1.02, r * 1.65, h * 0.36, seg); t.scale(sx, 1, sz); t.translate(x, h * 0.18 - 2, z); b.add(t, talus);
        const c = new THREE.CylinderGeometry(r * 0.9, r * 1.0, h * 0.62, seg); c.scale(sx, 1, sz); c.translate(x, h * 0.67 - 2, z); b.add(c, red);
        const p = new THREE.CylinderGeometry(r * 0.93, r * 0.91, h * 0.07, seg); p.scale(sx, 1, sz); p.translate(x, h * 1.0 - 2, z); b.add(p, capR); };
      for (let i = 0; i < 18; i++) mesa(fx - 3000 + i * 350 + hh(i, 3) * 120, fz - 2500 - (i % 3) * 260 - hh(i, 4) * 200, 170 + hh(i, 5) * 150, 190 + hh(i, 6) * 170, i);
      for (const [mx, mz, h] of [[fx - 520, fz - 1900, 230], [fx + 700, fz - 2000, 190], [fx + 260, fz - 2150, 270]]) { b.add(cyl(26, 38, h, 7, mx, h / 2 - 2, mz), red); b.add(cyl(30, 28, 10, 7, mx, h + 2, mz), capR); b.add(cyl(40, 90, 50, 7, mx, 23, mz), talus); }
      // grey Book Cliffs far to the north (+z)
      for (let i = 0; i < 10; i++) { const m = new THREE.CylinderGeometry(260, 420, 140 + (i % 3) * 30, 6); m.scale(1.6, 1, 0.5); m.translate(fx - 2500 + i * 560, 68, fz + 2300 + (i % 2) * 200); b.add(m, L("bookCliff", "#a99c8c")); }
    }
    // ---- Arizona: desert highway (along x at z = DESERT[2]), saguaros, mountains; the motel by the road (MOTEL)
    {
      const [dx, , dz] = DESERT, L = (k, c) => lam(k, () => ({ color: c }));
      const sandM = lam("azSand", () => ({ map: GT.fieldTex("azSand", "#d6b48a") })); sandM.polygonOffset = true; sandM.polygonOffsetFactor = -1; sandM.polygonOffsetUnits = -3;
      b.add(quadUp(dx - 460, dx + 460, dz - 460, dz + 460, 0.06, 40), sandM);
      const asph = L("asphalt", "#55555c"); asph.polygonOffset = true; asph.polygonOffsetFactor = -3; asph.polygonOffsetUnits = -8;
      b.add(quadUp(dx - 460, dx + 460, dz - 3.2, dz + 3.2, 0.09, 20), asph);
      const lineY = L("lineY", "#e8c84a"); lineY.polygonOffset = true; lineY.polygonOffsetFactor = -4; lineY.polygonOffsetUnits = -10;
      for (let x = dx - 450; x < dx + 450; x += 6) b.add(quadUp(x, x + 3, dz - 0.08, dz + 0.08, 0.1, 1), lineY);
      const sag = L("saguaro", "#4f7a46");
      const saguaro = (x, z, s) => { b.add(cyl(0.3 * s, 0.34 * s, 5 * s, 9, x, 2.5 * s, z), sag); const t = new THREE.SphereGeometry(0.3 * s, 9, 5); t.translate(x, 5 * s, z); b.add(t, sag);
        for (const sd of [-1, 1]) { const ah = (1.6 + hh(x, sd) * 1.2) * s; b.add(cyl(0.2 * s, 0.2 * s, 0.7 * s, 7, x + sd * 0.5 * s, ah, z, 0, Math.PI / 2), sag); b.add(cyl(0.2 * s, 0.2 * s, 1.5 * s, 7, x + sd * 0.85 * s, ah + 0.72 * s, z), sag); const q = new THREE.SphereGeometry(0.2 * s, 7, 4); q.translate(x + sd * 0.85 * s, ah + 1.47 * s, z); b.add(q, sag); } };
      for (let i = 0; i < 46; i++) { const x = dx - 430 + hh(i, 1) * 860, z = dz + (hh(i, 2) < 0.5 ? -1 : 1) * (9 + hh(i, 3) * 260); if (Math.abs(x - MOTEL[0]) < 30 && z < dz && z > dz - 40) continue; if (z > dz && z < dz + 16 && x > dx - 60 && x < dx + 20) continue; saguaro(x, z, 0.8 + hh(i, 4) * 0.6); }
      for (let i = 0; i < 40; i++) { const x = dx - 420 + hh(i, 7) * 840, z = dz + (hh(i, 8) < 0.5 ? -1 : 1) * (6 + hh(i, 9) * 120); if (z > dz && z < dz + 16 && x > dx - 60 && x < dx + 20) continue; const g = new THREE.IcosahedronGeometry(0.5 + hh(i, 5) * 0.4, 0); g.scale(1, 0.6, 1); g.translate(x, 0.25, z); b.add(g, L("brush", "#8a8a52")); }
      for (let i = 0; i < 9; i++) { const h = 180 + (i % 4) * 70, m = new THREE.ConeGeometry(420 + (i % 3) * 120, h, 7); m.scale(1.4, 1, 0.6); m.translate(dx - 2600 + i * 300, h / 2 - 4, dz - 1000 - (i % 3) * 200); b.add(m, L("azMtn" + (i % 2), i % 2 ? "#a0725a" : "#8a6a62")); }
      for (let i = 0; i < 9; i++) { const h = 120 + (i % 3) * 60, m = new THREE.ConeGeometry(380, h, 7); m.scale(1.5, 1, 0.6); m.translate(dx - 2400 + i * 330, h / 2 - 4, dz + 1000 + (i % 2) * 200); b.add(m, L("azMtn2", "#9a7a6a")); }
      // the motel: one long stucco block facing the highway (+z), covered walkway, doors and windows
      const [mx, , mz] = MOTEL, stucco = lam("stucco", () => ({ map: GT.plasterTex("stucco", "#ead8b4") }));
      b.add(boxGeo(mx - 18, 0, mz - 5, mx + 18, 3.2, mz + 5, 3), stucco);
      b.add(boxGeo(mx - 18.6, 3.0, mz - 5.4, mx + 18.6, 3.35, mz + 7.6, 2), L("motelRoof", "#b8483a"));
      for (let k = 0; k < 8; k++) b.add(boxGeo(mx - 17 + k * 4.85 - 0.08, 0, mz + 7.2, mx - 17 + k * 4.85 + 0.08, 3.0, mz + 7.36, 1), L("motelPost", "#f2ece0"));
      b.add(boxGeo(mx - 18, 0, mz + 5, mx + 18, 0.18, mz + 7.6, 1), L("walkway", "#b8b0a0"));
      for (let k = 0; k < 7; k++) { const x0 = mx - 15.5 + k * 4.85; b.add(boxGeo(x0 - 0.5, 0.18, mz + 4.98, x0 + 0.5, 2.3, mz + 5.05, 1), L("motelDoor", "#2f7f7a"));
        b.add(boxGeo(x0 + 1.0, 1.0, mz + 4.98, x0 + 2.4, 2.1, mz + 5.05, 1), k === 3 ? lam("winLit", () => ({ color: "#ffe2a0", emissive: "#ffb850", emissiveIntensity: 1.6 })) : L("winDark", "#2a3348")); }
      b.add(cyl(0.18, 0.22, 7.5, 10, mx + 22, 3.75, mz + 9.5), L("signPole", "#d8d8dc"));
      b.add(quadUp(mx - 22, mx + 26, mz + 7.6, dz - 3.2, 0.085, 6), L("gravelLot", "#b8a688"));
    }
    // ---- 1946 fairground (TOUR): dirt midway, the sideshow stage with its striped awning, big top tents, a Ferris wheel
    {
      const [tx, , tz] = TOUR, L = (k, c) => lam(k, () => ({ color: c }));
      const dirt = lam("midway", () => ({ map: GT.fieldTex("midway", "#b8946a") })); dirt.polygonOffset = true; dirt.polygonOffsetFactor = -2; dirt.polygonOffsetUnits = -6;
      b.add(quadUp(tx - 70, tx + 70, tz - 70, tz + 40, 0.08, 6), dirt);
      const wood = L("stageWood", "#8a6440"), plank = lam("stagePlank", () => ({ map: planksHD() }));
      b.add(boxGeo(tx - 2.6, 0, tz - 1.6, tx + 2.6, 0.9, tz + 0.6, 2), plank);
      for (let k = 0; k < 3; k++) b.add(boxGeo(tx - 0.6, 0, tz + 0.6 + k * 0.3, tx + 0.6, 0.9 - (k + 1) * 0.3 + 0.3 - 0.3 * 0 - 0.0, tz + 0.9 + k * 0.3, 1), wood);
      b.add(boxGeo(tx - 2.7, 0.9, tz - 1.7, tx + 2.7, 3.8, tz - 1.55, 1), L("boardBack", "#2a2440"));
      for (const sx of [-1, 1]) b.add(boxGeo(tx + sx * 2.6 - 0.09, 0.9, tz + 0.45, tx + sx * 2.6 + 0.09, 3.6, tz + 0.6, 1), L("stagePost", "#c9a24a"));
      const stripe = (key, a, c) => lam(key, () => ({ map: ctex(key, 512, 64, (g) => { for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? a : c; g.fillRect(i * 32, 0, 32, 64); } }), side: THREE.DoubleSide }));
      const aw = stripe("awnRW", "#c4302a", "#f4ecd8");
      b.add(quad(V(tx - 2.9, 3.95, tz - 1.6), V(tx + 2.9, 3.95, tz - 1.6), V(tx + 2.9, 3.5, tz + 0.9), V(tx - 2.9, 3.5, tz + 0.9)), aw);
      b.add(quad(V(tx - 2.9, 3.5, tz + 0.9), V(tx + 2.9, 3.5, tz + 0.9), V(tx + 2.9, 3.95, tz - 1.6), V(tx - 2.9, 3.95, tz - 1.6)), aw);
      const tent = (x, z, r, h, key, a, c) => { const m = stripe(key, a, c); const w = new THREE.CylinderGeometry(r, r, h, 20, 1, true); w.translate(x, h / 2, z); b.add(w, m); const roof = new THREE.ConeGeometry(r * 1.1, h * 0.9, 20, 1, true); roof.translate(x, h + h * 0.45, z); b.add(roof, m); b.add(cyl(0.08, 0.08, 1.4, 6, x, h * 1.9 + 0.5, z), L("tentPole", "#e8c84a")); };
      tent(tx - 11, tz - 13, 6, 3.4, "tentA", "#c4302a", "#f4ecd8"); tent(tx + 12, tz - 18, 5, 3.0, "tentB", "#2f5f9a", "#f2d27a"); tent(tx - 26, tz - 30, 7, 3.8, "tentC", "#3f8a5a", "#f4ecd8");
      // Ferris wheel
      const fwx = tx + 26, fwz = tz - 42, fr = 10, fy = 12, steel = L("fwSteel", "#e8e2d2");
      for (const zz of [-0.8, 0.8]) { const ring = new THREE.TorusGeometry(fr, 0.15, 6, 40); ring.translate(fwx, fy, fwz + zz); b.add(ring, steel); for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; b.add(beam(V(fwx, fy, fwz + zz), V(fwx + Math.cos(a) * fr, fy + Math.sin(a) * fr, fwz + zz), 0.08, 0.08), steel); } }
      for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; b.add(boxGeo(fwx + Math.cos(a) * fr - 0.5, fy + Math.sin(a) * fr - 1.2, fwz - 0.6, fwx + Math.cos(a) * fr + 0.5, fy + Math.sin(a) * fr - 0.2, fwz + 0.6, 1), L("gondola" + (k % 3), ["#c4302a", "#e8c84a", "#2f5f9a"][k % 3])); }
      for (const sx of [-1, 1]) for (const zz of [-0.9, 0.9]) b.add(beam(V(fwx + sx * 6, 0, fwz + zz), V(fwx, fy, fwz + zz), 0.25, 0.25), steel);
      // string lights on poles along the midway
      const bulb = lam("bulb", () => ({ color: "#fff2c0", emissive: "#ffd070", emissiveIntensity: 1.4 }));
      for (const [x0, z0, x1, z1] of [[tx - 9, tz + 3, tx + 9, tz + 3], [tx - 9, tz + 3, tx - 9, tz - 8], [tx + 9, tz + 3, tx + 9, tz - 8]]) { for (const [px, pz] of [[x0, z0], [x1, z1]]) b.add(cyl(0.07, 0.09, 4.4, 6, px, 2.2, pz), L("lightPole", "#5a4a3a")); for (let k = 0; k <= 16; k++) { const u = k / 16, sag2 = Math.sin(u * Math.PI) * 0.6; const g = new THREE.SphereGeometry(0.07, 6, 4); g.translate(x0 + (x1 - x0) * u, 4.3 - sag2, z0 + (z1 - z0) * u); b.add(g, bulb); } }
      // ticket stand
      b.add(boxGeo(tx + 3.6, 0, tz + 0.6, tx + 4.8, 1.1, tz + 1.6, 1), L("ticketBox", "#c4302a")); b.add(boxGeo(tx + 3.5, 1.1, tz + 0.5, tx + 4.9, 1.16, tz + 1.7, 1), L("ticketTop", "#e8c84a"));
    }
    // ---- Fruita today (FEST): a green park below the mesas, pop-up booths, a stage, bunting, Mike's statue on a plinth
    {
      const [ex, , ez] = FEST, L = (k, c) => lam(k, () => ({ color: c }));
      const lawn = lam("festLawn", () => ({ map: GT.fieldTex("festLawn", "#7fb04a") })); lawn.polygonOffset = true; lawn.polygonOffsetFactor = -2; lawn.polygonOffsetUnits = -6;
      b.add(quadUp(ex - 60, ex + 60, ez - 40, ez + 40, 0.08, 8), lawn);
      const path = L("festPath", "#d8ccb4"); path.polygonOffset = true; path.polygonOffsetFactor = -3; path.polygonOffsetUnits = -9;
      b.add(quadUp(ex - 2, ex + 2, ez - 40, ez + 40, 0.09, 4), path);
      const booth = (x, z, col, k) => { const leg = L("boothLeg", "#d8d8dc"); for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.add(cyl(0.035, 0.035, 2.3, 5, x + sx * 1.4, 1.15, z + sz * 1.4), leg); const r = new THREE.ConeGeometry(2.1, 0.8, 4, 1, true); r.rotateY(Math.PI / 4); r.translate(x, 2.7, z); b.add(r, lam("boothTop" + k, () => ({ color: col, side: THREE.DoubleSide }))); b.add(boxGeo(x - 1.3, 0.75, z + 1.0, x + 1.3, 0.8, z + 1.5, 1), L("boothTable", "#f2f0ea")); b.add(boxGeo(x - 1.3, 0, z + 1.0, x + 1.3, 0.75, z + 1.5, 1), L("boothCloth" + (k % 3), ["#c4302a", "#2f5f9a", "#e8c84a"][k % 3])); };
      [["#f4f4f0", -7, -2], ["#c4302a", -7, -7], ["#2f5f9a", 7, -2], ["#e8c84a", 7, -7], ["#f4f4f0", -7, 4], ["#3f8a5a", 7, 4], ["#f4f4f0", -12, -12], ["#c4302a", 12, -12]].forEach(([c, x, z], k) => booth(ex + x, ez + z, c, k));
      b.add(boxGeo(ex - 4, 0, ez - 16, ex + 4, 0.9, ez - 12.5, 2), lam("festStage", () => ({ map: planksHD() })));
      b.add(boxGeo(ex - 4.2, 0.9, ez - 16.2, ex + 4.2, 4.4, ez - 16, 1), L("festBack", "#1f3a6a"));
      for (const sx of [-1, 1]) b.add(cyl(0.12, 0.12, 5.2, 8, ex + sx * 4.1, 2.6, ez - 12.6), L("truss", "#3a3a40"));
      b.add(boxGeo(ex - 4.2, 5.0, ez - 12.75, ex + 4.2, 5.25, ez - 12.45, 1), L("truss", "#3a3a40"));
      // Mike's statue plinth (the statue itself is a lit card), right by the path
      b.add(boxGeo(ex - 3.2, 0, ez + 8.4, ex - 1.8, 1.1, ez + 9.8, 1), lam("plinth", () => ({ map: GT.plasterTex("plinth", "#b8b0a4") })));
      b.add(boxGeo(ex - 3.35, 1.1, ez + 8.25, ex - 1.65, 1.2, ez + 9.95, 1), L("plinthCap", "#8a8478"));
      // bunting between poles
      const tri = (a, b2, c) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute([a, b2, c, a, c, b2].flatMap((v) => [v.x, v.y, v.z]), 3)); g.computeVertexNormals(); g.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, 1, 0, 0.5, 1, 0, 0, 0.5, 1, 1, 0], 2)); return g; };
      const FL = ["#c4302a", "#e8c84a", "#2f5f9a", "#3f8a5a", "#f4f4f0", "#e86a2a"].map((c, k) => lam("flag" + k, () => ({ color: c, side: THREE.DoubleSide })));
      const bunt = (x0, z0, x1, z1, y = 4.2) => { for (const [px, pz] of [[x0, z0], [x1, z1]]) b.add(cyl(0.06, 0.08, y + 0.3, 6, px, (y + 0.3) / 2, pz), L("buntPole", "#f2f0ea")); const n = Math.round(Math.hypot(x1 - x0, z1 - z0) / 0.45); for (let k = 0; k < n; k++) { const u0 = k / n, u1 = (k + 0.8) / n, sg = (u) => Math.sin(u * Math.PI) * 0.5; const A = V(x0 + (x1 - x0) * u0, y - sg(u0), z0 + (z1 - z0) * u0), B2 = V(x0 + (x1 - x0) * u1, y - sg(u1), z0 + (z1 - z0) * u1), C = V((A.x + B2.x) / 2, (A.y + B2.y) / 2 - 0.42, (A.z + B2.z) / 2); FL.forEach(() => 0); b.add(tri(A, B2, C), FL[k % FL.length]); } };
      bunt(ex - 9, ez + 7, ex + 9, ez + 7); bunt(ex - 9, ez - 1, ex + 9, ez - 1, 4.0); bunt(ex - 9, ez - 9, ex + 9, ez - 9, 4.4);
      const tree = (x, z, s) => { b.add(cyl(0.25 * s, 0.4 * s, 5 * s, 7, x, 2.5 * s, z), L("oakBark", "#5a4232")); for (let k = 0; k < 4; k++) { const c = new THREE.IcosahedronGeometry(2.2 * s, 1); c.translate(x + Math.cos(k * 1.7) * 1.4 * s, (5.6 + (k % 2) * 1.0) * s, z + Math.sin(k * 1.7) * 1.4 * s); b.add(c, L("oakLeaf" + (k % 2), k % 2 ? "#6a9a3a" : "#86b04a")); } };
      for (let k = 0; k < 10; k++) { tree(ex - 22 + (k % 2) * 3, ez - 30 + k * 7, 1.1 + (k % 3) * 0.15); tree(ex + 22 - (k % 2) * 3, ez - 28 + k * 7, 1.1 + (k % 2) * 0.2); }
    }
    // ---- 1807, Berthier's estate (NAP): a summer meadow, the château far behind (-z), a lunch tent, a row of rabbit cages,
    //      the hunters' line, poplars and oaks all round; Napoleon's coach waits by the gravel drive (x -12)
    {
      const [nx, , nz] = NAP, L = (k, c) => lam(k, () => ({ color: c }));
      const mead = lam("meadow", () => ({ map: GT.fieldTex("meadow", "#9cc45a") })); mead.polygonOffset = true; mead.polygonOffsetFactor = -2; mead.polygonOffsetUnits = -6;
      b.add(quadUp(nx - 400, nx + 400, nz - 400, nz + 300, 0.05, 30), mead);
      const drive = L("napDrive", "#d8c8a4"); drive.polygonOffset = true; drive.polygonOffsetFactor = -3; drive.polygonOffsetUnits = -9;
      b.add(quadUp(nx - 14, nx - 10, nz - 70, nz + 60, 0.07, 6), drive);
      b.add(quadUp(nx - 60, nx - 10, nz + 2, nz + 6, 0.07, 6), drive);
      // château: a long pale stone block, slate mansard roof, a taller centre pavilion
      const chM = lam("chFacade", () => ({ map: facadeHD("chateau", 40, 14, { wall: "#e6dcc4", shutter: "#5a6a7a", door: true }) }));
      const chS = lam("chStone", () => ({ map: GT.plasterTex("chS", "#e6dcc4") }));
      const ch = (x0, x1, z0, z1, h) => { b.add(boxGeo(x0, 0, z0, x1, h, z1, 4), chS); b.add(quad(V(x0, 0, z1 + 0.03), V(x1, 0, z1 + 0.03), V(x1, h, z1 + 0.03), V(x0, h, z1 + 0.03)), chM); b.add(boxGeo(x0 + 0.8, h, z0 + 0.8, x1 - 0.8, h + 5, z1 - 0.8, 3), M.slate); };
      ch(nx - 40, nx + 40, nz - 104, nz - 90, 14); ch(nx - 10, nx + 10, nz - 106, nz - 88, 18);
      // lunch tent: blue and white stripes over a long table with a white cloth
      const tx = nx + 7, tz = nz - 7;
      const stripe = lam("napTent", () => ({ map: ctex("napTent", 512, 64, (g) => { for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? "#2f4f9a" : "#f4efe2"; g.fillRect(i * 32, 0, 32, 64); } }), side: THREE.DoubleSide }));
      b.add(quad(V(tx - 3.2, 3.1, tz - 2.2), V(tx + 3.2, 3.1, tz - 2.2), V(tx + 3.2, 2.5, tz + 2.2), V(tx - 3.2, 2.5, tz + 2.2)), stripe);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.add(cyl(0.05, 0.05, sz < 0 ? 3.1 : 2.5, 6, tx + sx * 3.1, (sz < 0 ? 3.1 : 2.5) / 2, tz + sz * 2.1), L("tentPoleN", "#e8e2d2"));
      b.add(boxGeo(tx - 2.2, 0.72, tz - 0.55, tx + 2.2, 0.78, tz + 0.55, 1), L("napCloth", "#fbf8f0"));
      b.add(boxGeo(tx - 2.2, 0.3, tz + 0.53, tx + 2.2, 0.78, tz + 0.56, 1), L("napCloth", "#fbf8f0"));
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.add(boxGeo(tx + sx * 2.0 - 0.04, 0, tz + sz * 0.45 - 0.04, tx + sx * 2.0 + 0.04, 0.72, tz + sz * 0.45 + 0.04, 1), L("napLeg", "#8a6440"));
      for (let k = 0; k < 6; k++) { b.add(cyl(0.035, 0.035, 0.22, 8, tx - 1.6 + k * 0.64, 0.89, tz - 0.15), L("wine", "#4a1a2a")); b.add(cyl(0.12, 0.12, 0.02, 12, tx - 1.4 + k * 0.6, 0.79, tz + 0.2), L("plate", "#f2f4f6")); }
      b.add(cyl(0.28, 0.32, 0.18, 14, tx, 0.87, tz), L("pie", "#d8a050"));
      // the rabbit cages: six wooden hutches in a row along x, open fronts at z = nz (the barred doors are cards in story.js)
      const cw = lam("cageWood", () => ({ map: planksHD() })), cd = L("cageDark", "#5a3e26");
      for (let k = 0; k < 6; k++) { const x = nx - 5 + k * 2;
        b.add(boxGeo(x - 0.6, 0, nz - 0.85, x + 0.6, 0.12, nz, 1), cw); b.add(boxGeo(x - 0.66, 0.82, nz - 0.9, x + 0.66, 0.9, nz + 0.05, 1), cw);
        b.add(boxGeo(x - 0.6, 0.12, nz - 0.85, x + 0.6, 0.82, nz - 0.8, 1), cd);
        for (const sx of [-1, 1]) b.add(boxGeo(x + sx * 0.6 - 0.03, 0.12, nz - 0.85, x + sx * 0.6 + 0.03, 0.82, nz, 1), cw); }
      // trees: poplars along the drive, round oaks round the meadow
      const oak = (x, z, s) => { b.add(cyl(0.3 * s, 0.45 * s, 4.5 * s, 7, x, 2.25 * s, z), M.trunk); for (let k = 0; k < 4; k++) { const c = new THREE.IcosahedronGeometry(2.4 * s, 1); c.translate(x + Math.cos(k * 1.7) * 1.5 * s, (5.4 + (k % 2) * 1.1) * s, z + Math.sin(k * 1.7) * 1.5 * s); b.add(c, M.leaf[k % 3]); } };
      const poplar = (x, z, s) => { b.add(cyl(0.18 * s, 0.25 * s, 3 * s, 6, x, 1.5 * s, z), M.trunk); const c = new THREE.IcosahedronGeometry(1.6 * s, 1); c.scale(0.75, 3.2, 0.75); c.translate(x, 7 * s, z); b.add(c, M.leaf[(Math.round(x + z) % 3 + 3) % 3]); };
      for (let z = -80; z < 60; z += 9) { poplar(nx - 16.5, nz + z, 1.0); poplar(nx - 7.5, nz + z + 4, 1.0); }
      for (let k = 0; k < 22; k++) { const a = (k / 22) * Math.PI * 2, r = 46 + hh(k, 1) * 18; const x = nx + Math.cos(a) * r * 1.2, z = nz - 20 + Math.sin(a) * r; if (Math.abs(x - nx + 12) < 8) continue; oak(x, z, 1 + hh(k, 2) * 0.4); }
      for (const [x, z, s] of [[nx + 16, nz - 16, 1.2], [nx - 26, nz - 30, 1.1], [nx + 24, nz + 8, 1.0]]) oak(x, z, s);
      // low hills far off
      for (let i = 0; i < 8; i++) { const h = 40 + (i % 3) * 18, m = new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2); m.scale(260 + (i % 2) * 120, h, 120); m.translate(nx - 1300 + i * 380, -2, nz - 700 - (i % 2) * 150); b.add(m, L("napHill" + (i % 2), i % 2 ? "#8fae62" : "#7d9c58")); }
    }
    // ---- 1859, San Juan Island (PIG): Cutlar's log cabin and potato patch at the origin, the American camp with an earthwork
    //      redoubt and cannons at x +30, the British camp at x -36, Douglas firs all round, a beach at z +36..+42 and the strait
    //      beyond (+z, water plane in buildWater), Vancouver Island's blue hills far across it
    {
      const [px, , pz] = PIG, L = (k, c) => lam(k, () => ({ color: c }));
      const fld = lam("sjField", () => ({ map: GT.fieldTex("sjField", "#a8bf62") })); fld.polygonOffset = true; fld.polygonOffsetFactor = -2; fld.polygonOffsetUnits = -6;
      b.add(quadUp(px - 600, px + 600, pz - 500, pz + 40, 0.05, 30), fld);
      const sand = L("sjSand", "#e2cfa0"); sand.polygonOffset = true; sand.polygonOffsetFactor = -3; sand.polygonOffsetUnits = -9;
      b.add(quadUp(px - 600, px + 600, pz + 33, pz + 43, 0.1, 10), sand);
      // log cabin
      const logs = L("sjLog", "#8a5e3a"), logD = L("sjLogD", "#5a3a22"), roof = L("sjRoof", "#5a4a3e");
      const hx = px - 7, hz = pz - 7;
      b.add(boxGeo(hx - 3, 0, hz - 2.5, hx + 3, 2.6, hz + 2.5, 2), logs);
      for (let y = 0.3; y < 2.6; y += 0.38) b.add(boxGeo(hx - 3.08, y, hz + 2.5, hx + 3.08, y + 0.06, hz + 2.56, 1), logD);
      b.add(prism([[-3.0, 2.6], [3.0, 2.6], [0, 4.2]], 6.8, hx).translate(0, 0, hz), roof);
      b.add(boxGeo(hx - 0.5, 0, hz + 2.5, hx + 0.5, 1.9, hz + 2.6, 1), L("sjDoor", "#4a2e1c"));
      b.add(boxGeo(hx + 1.4, 1.0, hz + 2.5, hx + 2.3, 1.8, hz + 2.6, 1), L("kyWin", "#2f3e52"));
      b.add(boxGeo(hx + 2.2, 2.6, hz - 1.0, hx + 2.9, 5.0, hz - 0.3, 1), L("chimney", "#8a6a5a"));
      // the potato patch: ridged rows with leafy plants, x -1..+7, z -2..+4
      const soil = L("sjSoil", "#7a5a3a"), leaf = [L("potLeaf0", "#4f8a3a"), L("potLeaf1", "#65a046")];
      for (let r = 0; r < 6; r++) { const z = pz - 2 + r * 1.1; const m = new THREE.CylinderGeometry(0.28, 0.28, 8, 8, 1, false, 0, Math.PI); m.rotateZ(Math.PI / 2); m.rotateX(Math.PI / 2); m.scale(1, 0.7, 1); m.translate(px + 3, 0.05, z); b.add(m, soil);
        for (let k = 0; k < 9; k++) { const c = new THREE.IcosahedronGeometry(0.17 + hh(r * 9 + k, 1) * 0.05, 1); c.scale(1, 0.75, 1); c.translate(px - 0.6 + k * 0.92, 0.26, z + (hh(k, r) - 0.5) * 0.1); b.add(c, leaf[(r + k) % 2]); } }
      // split-rail fence round the patch
      const rail = L("sjRail", "#8a6a4a");
      const fence = (x0, z0, x1, z1) => { const n = Math.max(1, Math.round(Math.hypot(x1 - x0, z1 - z0) / 2.4)); for (let k = 0; k <= n; k++) { const x = x0 + (x1 - x0) * k / n, z = z0 + (z1 - z0) * k / n; b.add(boxGeo(x - 0.06, 0, z - 0.06, x + 0.06, 1.05, z + 0.06, 1), rail); } for (const y of [0.45, 0.9]) b.add(beam(V(x0, y, z0), V(x1, y, z1), 0.05, 0.05), rail); };
      fence(px - 1.6, pz - 3, px + 7.8, pz - 3); fence(px + 7.8, pz - 3, px + 7.8, pz + 5); fence(px - 1.6, pz - 3, px - 1.6, pz + 5);
      // the American camp (x +30): white A-tents in rows, an earthwork redoubt facing the water, a flagpole, cannons
      const canvas = L("sjCanvas", "#f2ecdc"), earth = L("sjEarth", "#9a7a52"), grassTop = L("sjTurf", "#8aa858");
      const tent = (x, z, s = 1, m = canvas) => { b.add(prism([[-1.2 * s, 0], [1.2 * s, 0], [0, 1.7 * s]], 2.2 * s, x).translate(0, 0, z), m); b.add(cyl(0.03, 0.03, 0.3, 5, x - 1.15 * s, 1.75 * s, z), L("tentPoleN", "#e8e2d2")); b.add(cyl(0.03, 0.03, 0.3, 5, x + 1.15 * s, 1.75 * s, z), L("tentPoleN", "#e8e2d2")); };
      for (let r = 0; r < 3; r++) for (let k = 0; k < 5; k++) tent(px + 10 + k * 3.2, pz - 14 - r * 4, 1);
      const ax = px + 30, az = pz + 6;
      b.add(prism([[-2.2, 0], [1.6, 0], [0.6, 1.2], [-1.0, 1.2]], 24, ax).translate(0, 0, az), earth);
      b.add(boxGeo(ax - 12, 1.2, az - 1.0, ax + 12, 1.26, az + 0.6, 1), grassTop);
      const bronze = L("sjIron", "#34343c"), wheel = L("sjWheel", "#8a3a2a");
      for (let k = 0; k < 7; k++) { const x = ax - 9 + k * 3; b.add(cyl(0.16, 0.22, 2.0, 12, x, 1.75, az + 0.3, Math.PI / 2 - 0.12), bronze); for (const s of [-1, 1]) b.add(cyl(0.5, 0.5, 0.1, 14, x + s * 0.35, 1.7, az - 0.3, 0, Math.PI / 2), wheel); b.add(boxGeo(x - 0.25, 1.26, az - 1.4, x + 0.25, 1.5, az - 0.2, 1), wheel); }
      b.add(cyl(0.07, 0.09, 9, 6, ax + 13, 4.5, az - 3), L("flagPole", "#e8e2d2")); b.add(cyl(0.07, 0.09, 9, 6, px + 16.4, 4.5, pz - 9), L("flagPole", "#e8e2d2"));
      // the British camp (x -36): tents with red trim, a flagpole
      const redT = L("sjRedTent", "#e9d8c4");
      for (let r = 0; r < 2; r++) for (let k = 0; k < 5; k++) tent(px - 28 + k * 3.4, pz - 10 - r * 4.4, 1.05, redT);
      b.add(cyl(0.07, 0.09, 9, 6, px - 15, 4.5, pz - 6), L("flagPole", "#e8e2d2"));
      // Douglas firs
      const fir = (x, z, s) => { b.add(cyl(0.2 * s, 0.3 * s, 2 * s, 6, x, s, z), M.trunk); for (let k = 0; k < 3; k++) { const c = new THREE.ConeGeometry((2.4 - k * 0.6) * s, 3.4 * s, 8); c.translate(x, (2.6 + k * 1.9) * s, z); b.add(c, M.pine); } };
      for (let k = 0; k < 40; k++) { const x = px - 120 + k * 6 + hh(k, 3) * 4, z = pz - 34 - hh(k, 4) * 30; fir(x, z, 1.2 + hh(k, 5) * 0.8); }
      for (let k = 0; k < 10; k++) fir(px - 70 - hh(k, 6) * 40, pz - 20 + k * 5, 1.1 + hh(k, 7) * 0.6);
      for (let k = 0; k < 10; k++) fir(px + 60 + hh(k, 8) * 40, pz - 20 + k * 5, 1.1 + hh(k, 9) * 0.6);
      for (const [x, z, s] of [[px - 22, pz + 4, 1.1], [px + 2, pz - 18, 1.3]]) fir(x, z, s);
      // Vancouver Island: low blue hills far across the strait
      for (let i = 0; i < 9; i++) { const h = 90 + (i % 3) * 50, m = new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2); m.scale(420 + (i % 2) * 160, h, 160); m.translate(px - 2200 + i * 550, -2, pz + 2300 + (i % 2) * 200); b.add(m, L("sjHill" + (i % 2), i % 2 ? "#6f8aa0" : "#7f98aa")); }
    }

    // ---- 1904, the St. Louis Olympic marathon (RACE): a dusty dirt road along x (z -3..+3) through dry summer fields,
    //      split-rail fences and telegraph poles beside it, a finish arch + wooden grandstand at x -40 (behind the road, -z),
    //      an apple orchard at x +40..+70 z -8..-30, low dry hills far off
    {
      const [rx, , rz] = RACE, L = (k, c) => lam(k, () => ({ color: c }));
      const dry = lam("rcField", () => ({ map: GT.fieldTex("rcField", "#c4b866") })); dry.polygonOffset = true; dry.polygonOffsetFactor = 0; dry.polygonOffsetUnits = -6;
      b.add(quadUp(rx - 500, rx + 500, rz - 400, rz + 300, 0.1, 30), dry);
      const road = lam("rcRoad", () => ({ map: GT.fieldTex("rcRoad", "#cfa874") })); road.polygonOffset = true; road.polygonOffsetFactor = 0; road.polygonOffsetUnits = -9;
      b.add(quadUp(rx - 500, rx + 500, rz - 3, rz + 3, 0.14, 8), road);
      // fences + telegraph poles (parallax for the running shots)
      const rail = L("rcRail", "#9a7a54"), pole = L("rcPole", "#6a4e36");
      for (const fz of [-5.2]) { for (let x = -300; x <= 300; x += 2.6) b.add(boxGeo(rx + x - 0.06, 0, rz + fz - 0.06, rx + x + 0.06, 1.0, rz + fz + 0.06, 1), rail);
        for (const y of [0.45, 0.85]) b.add(boxGeo(rx - 300, y - 0.04, rz + fz - 0.03, rx + 300, y + 0.04, rz + fz + 0.03, 40), rail); }
      for (let x = -300; x <= 300; x += 14) { b.add(cyl(0.09, 0.11, 7, 6, rx + x, 3.5, rz - 7.5), pole); b.add(boxGeo(rx + x - 0.7, 6.4, rz - 7.56, rx + x + 0.7, 6.52, rz - 7.44, 1), pole); }
      // finish: grandstand (wooden steps under a striped roof) behind the road at x -40, an arch over the road
      const wood = L("rcStand", "#b08a5a"), woodD = L("rcStandD", "#7a5a3a");
      const gx = rx - 40, gz = rz - 6;
      for (let k = 0; k < 6; k++) b.add(boxGeo(gx - 14, 0, gz - 1 - k * 0.9, gx + 14, 0.45 + k * 0.45, gz - k * 0.9, 4), k % 2 ? wood : woodD);
      for (const sx of [-14, -7, 0, 7, 14]) b.add(boxGeo(gx + sx - 0.12, 0, gz - 6.4, gx + sx + 0.12, 5.6, gz - 6.1, 1), woodD);
      const stripe = lam("rcAwning", () => ({ map: ctex("rcAwning", 512, 64, (g) => { for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? "#c8302e" : "#f4efe2"; g.fillRect(i * 32, 0, 32, 64); } }), side: THREE.DoubleSide }));
      b.add(quad(V(gx - 15, 5.6, gz - 6.6), V(gx + 15, 5.6, gz - 6.6), V(gx + 15, 4.4, gz + 0.6), V(gx - 15, 4.4, gz + 0.6)), stripe);
      for (const sz of [-3.6, 3.6]) b.add(cyl(0.13, 0.15, 4.6, 8, gx, 2.3, rz + sz), L("rcArch", "#f2ece0"));
      // the orchard: round apple trees with red apples
      const apple = L("rcApple", "#d23a2a"), aleaf = [L("rcLeaf0", "#5a8a36"), L("rcLeaf1", "#6e9e40")];
      const atree = (x, z, s) => { b.add(cyl(0.18 * s, 0.28 * s, 2.4 * s, 7, x, 1.2 * s, z), M.trunk); for (let k = 0; k < 3; k++) { const c = new THREE.IcosahedronGeometry(1.5 * s, 1); c.translate(x + Math.cos(k * 2.1) * 0.8 * s, (2.9 + (k % 2) * 0.5) * s, z + Math.sin(k * 2.1) * 0.8 * s); b.add(c, aleaf[k % 2]); }
        for (let k = 0; k < 9; k++) { const a = k * 2.4, e = 0.3 + (k % 3) * 0.35, r = 1.75 * s; const c = new THREE.IcosahedronGeometry(0.14 * s, 1); c.translate(x + Math.cos(a) * Math.cos(e) * r, 3.0 * s + Math.sin(e) * r * 0.8, z + Math.sin(a) * Math.cos(e) * r); b.add(c, apple); } };
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) atree(rx + 42 + i * 7 + (j % 2) * 3, rz - 10 - j * 6, 1 + hh(i * 4 + j, 3) * 0.25);
      // shady oaks dotted along the road
      for (let k = 0; k < 14; k++) { const x = rx - 250 + k * 38 + hh(k, 2) * 10, z = rz + (k % 2 ? -14 - hh(k, 5) * 10 : 13 + hh(k, 6) * 10); if (Math.abs(x - rx - 55) < 25 || Math.abs(x - rx + 40) < 20) continue; b.add(cyl(0.3, 0.45, 4.2, 7, x, 2.1, z), M.trunk); for (let q = 0; q < 4; q++) { const c = new THREE.IcosahedronGeometry(2.3, 1); c.translate(x + Math.cos(q * 1.7) * 1.4, 5.0 + (q % 2), z + Math.sin(q * 1.7) * 1.4); b.add(c, M.leaf[q % 3]); } }
      // low dry hills far off
      for (let i = 0; i < 8; i++) { const h = 50 + (i % 3) * 20, m = new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2); m.scale(300 + (i % 2) * 120, h, 140); m.translate(rx - 1400 + i * 400, -2, rz - 750 - (i % 2) * 150); b.add(m, L("rcHill" + (i % 2), i % 2 ? "#b8a86a" : "#a8a060")); }
    }

    // ---- 1970, Florence, Oregon (BEACH): a wide sand beach along x, the Pacific to -z (water plane in buildWater), a dune ridge
    //      z 14..32 with a flat crest (y 2.7, z 20..26) where the crowd stands, a parking lot behind it (z 36..60), a dark pine
    //      forest behind that, and rocky headlands far off
    {
      const [wx, , wz] = BEACH, L = (k, c) => lam(k, () => ({ color: c }));
      const sand = lam("bwSand", () => ({ map: GT.fieldTex("bwSand", "#e8d4a4") }));
      b.add(quadUp(wx - 1500, wx + 1500, wz - 10, wz + 300, 0.10, 10), sand);
      const wet = L("bwWet", "#c8b07e"); b.add(quadUp(wx - 1500, wx + 1500, wz - 10, wz - 5, 0.115, 10), wet);
      const foam = L("bwFoam", "#f4f6f2"); for (let i = 0; i < 3; i++) b.add(quadUp(wx - 1500, wx + 1500, wz - 13.5 - i * 4.5, wz - 12.6 - i * 4.5 + (i ? 0 : 0.3), 0.095, 10), foam);
      // the dune ridge (profile in z, y), extruded along x
      const dune = lam("bwDune", () => ({ map: GT.fieldTex("bwDune", "#dcc492") }));
      const ridge = (pts, x0, x1) => { const sh = new THREE.Shape(pts.map(([z, y]) => new THREE.Vector2(z, y))); const g = new THREE.ExtrudeGeometry(sh, { depth: x1 - x0, bevelEnabled: false });
        g.rotateY(-Math.PI / 2); g.translate(x1, 0, 0); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 6, uv.getY(i) / 6); return g; };
      const rg = ridge([[14, 0.05], [17, 1.2], [20, 2.6], [23, 2.75], [26, 2.6], [29, 1.3], [32, 0.05]], -300, 300);
      // ExtrudeGeometry shape x -> world z after the rotation: rotateY(-90) maps shape (x, y, depth) to (depth, y, x); flip so z grows +z
      rg.translate(wx, 0, wz); b.add(rg, dune);
      // beach grass tufts on the dune
      const grass = [L("bwGrass0", "#9aa860"), L("bwGrass1", "#b0b46a")];
      for (let k = 0; k < 160; k++) { const x = wx - 150 + hh(k, 1) * 300, z = wz + 15 + hh(k, 2) * 16, y = z - wz < 20 ? (z - wz - 14) * 0.43 : z - wz > 26 ? (32 - (z - wz)) * 0.43 : 2.7; if (Math.abs(x - wx) < 8 && z - wz < 26) continue;
        const c = new THREE.ConeGeometry(0.35 + hh(k, 3) * 0.3, 0.9 + hh(k, 4) * 0.6, 5); c.translate(x, y + 0.4, z); b.add(c, grass[k % 2]); }
      // the parking lot behind the dune, with white bays, and a little wooden fence
      const asph = L("bwAsph", "#6e6c6a"); b.add(quadUp(wx - 40, wx + 40, wz + 34, wz + 62, 0.13, 8), asph);
      const line = L("bwLine", "#f2f0e8"); for (let x = -36; x <= 36; x += 4) b.add(quadUp(wx + x - 0.07, wx + x + 0.07, wz + 40, wz + 45, 0.135, 4), line);
      for (let x = -36; x <= 36; x += 4) b.add(quadUp(wx + x - 0.07, wx + x + 0.07, wz + 51, wz + 56, 0.135, 4), line);
      const post = L("bwPost", "#8a6a48"); for (let x = -40; x <= 40; x += 2.5) b.add(boxGeo(wx + x - 0.06, 0, wz + 62.5, wx + x + 0.06, 0.9, wz + 62.62, 1), post);
      b.add(boxGeo(wx - 40, 0.62, wz + 62.5, wx + 40, 0.74, wz + 62.6, 20), post);
      // a pine forest behind
      const pine = [L("bwPine0", "#2f5a44"), L("bwPine1", "#3a6a4c")], trunk = L("bwTrunk", "#5a4030");
      for (let k = 0; k < 90; k++) { const x = wx - 260 + k * 6 + hh(k, 7) * 4, z = wz + 72 + hh(k, 8) * 30, s = 1 + hh(k, 9) * 0.6; b.add(cyl(0.25 * s, 0.35 * s, 3 * s, 6, x, 1.5 * s, z), trunk);
        for (let q = 0; q < 3; q++) { const c = new THREE.ConeGeometry((2.6 - q * 0.7) * s, 3.4 * s, 7); c.translate(x, (3.4 + q * 2.0) * s, z); b.add(c, pine[(k + q) % 2]); } }
      // rocky headlands far off in the sea, and a long forested hill line behind
      for (const [hx, hz, sx, sy, sz] of [[-700, -260, 260, 70, 140], [820, -320, 300, 90, 160], [-1300, -120, 220, 60, 200]]) { const m = new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2); m.scale(sx, sy, sz); m.translate(wx + hx, -2, wz + hz); b.add(m, L("bwHead", "#6f7a6a")); }
      for (let i = 0; i < 7; i++) { const m = new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2); m.scale(320 + (i % 2) * 140, 60 + (i % 3) * 25, 140); m.translate(wx - 1200 + i * 400, -2, wz + 520 + (i % 2) * 120); b.add(m, L("bwHill" + (i % 2), i % 2 ? "#3f6a50" : "#4a7658")); }
    }

    // ---- SUNOL (Bosco the dog mayor, x -11000 z 27000, beyond the global grass): a tiny 1980s California hill town. Dry golden grass y 0.10,
    //      Main Street along x (asphalt z 6..14 y 0.14), wooden boardwalks z 3..6 and z 14..17 (y 0.17), western false-front shops facing the street
    //      (north row z -10..3, south row z 17..30), a plaza x -6..6 z -10..3 with a wooden stage (top y 0.9, z -7..-2) and a red backdrop at z -7.3,
    //      a red 3D hydrant at x 9 z 5.4, a plinth at x 13 z 4.6 (top y 1.0), telephone poles, oaks, golden hills.
    {
      const [sx, , sz] = SUNOL, L = (k, c) => lam(k, () => ({ color: c }));
      b.add(quadUp(sx - 1500, sx + 1500, sz - 1500, sz + 1500, 0.10, 60), lam("snGrass", () => ({ map: GT.fieldTex("snGrass", "#c9b46a") })));
      b.add(quadUp(sx - 300, sx + 300, sz + 6, sz + 14, 0.14, 30), lam("snRoad", () => ({ map: GT.fieldTex("snRoad", "#5c5856") })));
      for (let x = -300; x < 300; x += 6) b.add(boxGeo(sx + x, 0.14, sz + 9.9, sx + x + 3, 0.147, sz + 10.1, 1), L("snDash", "#f0d860"));
      const board = lam("snBoard", () => ({ map: GT.fieldTex("snBoard", "#a07a50") }));
      b.add(boxGeo(sx - 66, 0, sz + 3, sx + 66, 0.17, sz + 6, 12), board); b.add(boxGeo(sx - 66, 0, sz + 14, sx + 66, 0.17, sz + 17, 12), board);
      b.add(quadUp(sx - 6, sx + 6, sz - 10, sz + 3, 0.13, 6), lam("snPlaza", () => ({ map: GT.fieldTex("snPlaza", "#c8b89a") })));
      const wallC = ["#d8a860", "#b85a3a", "#7aa0b8", "#e8d8b0", "#8a5a7a", "#6a9a6a", "#c8783a", "#a8b8c8"], trim = L("snTrim", "#f4ecd8"), win = L("snWin", "#3a5a78"), door = L("snDoor", "#5a3a22"), awn = [L("snAwnR", "#c8303a"), L("snAwnG", "#3a7a4a"), L("snAwnB", "#2a4a8a")], post = L("snPost", "#6a4a2a");
      const shop = (x0, x1, k, north) => { const h = 4.6 + (k % 3) * 0.6, z0 = north ? -10 : 17, z1 = north ? 3 : 30, fz = north ? 3 : 17, d = north ? 1 : -1;
        b.add(boxGeo(sx + x0, 0, sz + z0, sx + x1, h, sz + z1, 4), L("snWall" + (k % 8), wallC[k % 8]));
        b.add(boxGeo(sx + x0, h, sz + fz - (north ? 0.25 : 0), sx + x1, h + 1.6, sz + fz + (north ? 0 : 0.25), 2), L("snWall" + (k % 8), wallC[k % 8]));
        b.add(boxGeo(sx + x0, h + 1.6, sz + fz - 0.35, sx + x1, h + 1.8, sz + fz + 0.35, 2), trim);
        const w = x1 - x0, dx = sx + x0 + w * 0.5; b.add(boxGeo(dx - 0.6, 0.17, sz + fz - 0.02 * d, dx + 0.6, 2.4, sz + fz + 0.04 * d, 1), door);
        for (const wx of [x0 + 0.8, x1 - 0.8 - Math.min(2.6, w * 0.3)]) b.add(boxGeo(sx + wx, 0.8, sz + fz - 0.02 * d, sx + wx + Math.min(2.6, w * 0.3), 2.5, sz + fz + 0.05 * d, 1), win);
        for (let fx = x0 + 1; fx < x1 - 1; fx += 2.4) b.add(boxGeo(sx + fx, 3.0, sz + fz - 0.02 * d, sx + fx + 1.2, 4.0, sz + fz + 0.05 * d, 1), win);
        b.add(boxGeo(sx + x0 + 0.2, 2.75, sz + fz, sx + x1 - 0.2, 2.85, sz + fz + 2.6 * d, 2), awn[k % 3]);
        for (const px of [x0 + 0.3, x1 - 0.3]) b.add(boxGeo(sx + px - 0.07, 0.17, sz + fz + 2.5 * d - 0.07, sx + px + 0.07, 2.8, sz + fz + 2.5 * d + 0.07, 1), post); };
      let k = 0; for (const [a, c] of [[-60, -46], [-45, -33], [-32, -21], [-20, -8], [8, 18], [20, 31], [33, 45], [47, 60]]) shop(a, c, k++, true);
      for (let x = -60; x < 60; x += 11) shop(x, x + 10.4, k++, false);
      // plaza: wooden stage + backdrop + steps + bunting poles
      b.add(boxGeo(sx - 4, 0, sz - 7, sx + 4, 0.9, sz - 2, 2), lam("snStage", () => ({ color: "#9a6a3e" })));
      b.add(boxGeo(sx - 4.2, 0.88, sz - 7.1, sx + 4.2, 0.95, sz - 1.9, 2), L("snStageTop", "#b8844e"));
      b.add(boxGeo(sx - 4.3, 0.9, sz - 7.6, sx + 4.3, 4.6, sz - 7.3, 2), L("snBack", "#8a2a3a"));
      for (let i = 0; i < 3; i++) b.add(boxGeo(sx - 1, 0, sz - 2 + i * 0.3, sx + 1, 0.9 - (i + 1) * 0.28, sz - 1.7 + i * 0.3, 1), L("snStep", "#8a5a32"));
      for (const px of [-4.4, 4.4]) b.add(cyl(0.08, 0.1, 5, 6, sx + px, 2.5, sz - 1.9), post);
      // 3D hydrant + statue plinth
      const red = L("snHyd", "#d8303a"); b.add(cyl(0.16, 0.18, 0.7, 10, sx + 9, 0.52, sz + 5.4), red); { const c = new THREE.SphereGeometry(0.17, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2); c.translate(sx + 9, 0.87, sz + 5.4); b.add(c, red); }
      b.add(cyl(0.06, 0.06, 0.55, 6, sx + 9, 0.62, sz + 5.4, 0, Math.PI / 2), red);
      b.add(boxGeo(sx + 12.3, 0.17, sz + 3.9, sx + 13.7, 1.0, sz + 5.3, 1), L("snPlinth", "#d8d4cc")); b.add(boxGeo(sx + 12.2, 0.95, sz + 3.8, sx + 13.8, 1.05, sz + 5.4, 1), L("snPlinthT", "#b8b4ac"));
      // telephone poles along the south boardwalk
      for (let x = -60; x <= 60; x += 18) { b.add(cyl(0.12, 0.15, 8, 6, sx + x, 4, sz + 16.6), post); b.add(boxGeo(sx + x - 1.2, 7.2, sz + 16.5, sx + x + 1.2, 7.35, sz + 16.7, 1), post); }
      // oaks: one big oak west of town (the cat tree), more scattered on the grass
      const oak = (x, z, s) => { b.add(cyl(0.35 * s, 0.55 * s, 3.4 * s, 7, sx + x, 1.7 * s, sz + z), L("snBark", "#5a4232"));
        for (let q = 0; q < 6; q++) { const c = new THREE.IcosahedronGeometry(2.2 * s, 1); c.scale(1.3, 0.8, 1.3); c.translate(sx + x + Math.cos(q * 1.9) * 2.2 * s, (4.2 + (q % 3) * 0.8) * s, sz + z + Math.sin(q * 1.9) * 1.6 * s); b.add(c, L("snLeaf" + (q % 2), q % 2 ? "#5a7a3a" : "#6a8a42")); } };
      oak(-72, -2, 1.1); for (let i = 0; i < 40; i++) oak(-200 + hh(i, 61) * 400, (hh(i, 62) < 0.5 ? -40 - hh(i, 63) * 120 : 50 + hh(i, 63) * 120), 0.8 + hh(i, 64) * 0.6);
      // golden hills all around
      for (let i = 0; i < 12; i++) { const m = new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2); const a = (i / 12) * Math.PI * 2; m.scale(340 + (i % 3) * 90, 80 + (i % 4) * 30, 260); m.translate(sx + Math.cos(a) * 700, -2, sz + Math.sin(a) * 700); b.add(m, L("snHill" + (i % 3), ["#c8a860", "#b89a58", "#a8925a"][i % 3])); }
    }
    // ---- SYRUP (the great maple syrup heist, x -11000 z 36000, beyond the global grass): Quebec countryside in early autumn. Grass y 0.10,
    //      asphalt yard x -40..40 z -40..40 (y 0.14), the reserve warehouse x -20..20 z -40..0 (walls 8 m, open doorway x -4..4 up to 5.2 m in the
    //      front wall z 0), barrel blocks inside (white drums, 3 levels, top y ~3.0): x [-16,-10] [-8,-3] [3,8] [10,16] x z [-36,-23] [-19,-6],
    //      a parked semi truck x 14..25 z 14..17, a road along x at z 30..36 to the east with a border post at x 200, a sugar shack at x -70 z -14
    //      (picnic table x -70 z -6, top y 0.76), red/orange/yellow maples all around, autumn hills.
    {
      const [sx, , sz] = SYRUP, L = (k, c) => lam(k, () => ({ color: c })), b2 = new Batch();
      b.add(quadUp(sx - 1500, sx + 1500, sz - 1500, sz + 1500, 0.10, 60), lam("syGrass", () => ({ map: GT.fieldTex("syGrass", "#9aa452") })));
      b.add(quadUp(sx - 40, sx + 40, sz - 40, sz + 30, 0.14, 20), lam("syYard", () => ({ map: GT.fieldTex("syYard", "#7a7874") })));
      b.add(quadUp(sx - 40, sx + 700, sz + 30, sz + 36, 0.14, 40), lam("syRoad", () => ({ map: GT.fieldTex("syRoad", "#5a5856") })));
      for (let x = -36; x < 700; x += 6) b.add(boxGeo(sx + x, 0.14, sz + 32.9, sx + x + 3, 0.147, sz + 33.1, 1), L("syDash", "#f0d860"));
      for (let x = -36; x <= 36; x += 4) b.add(boxGeo(sx + x - 0.07, 0.14, sz + 4, sx + x + 0.07, 0.146, sz + 12, 1), L("syLine", "#e8e8e0"));
      // the warehouse shell: walls + roof cast no shadows, so the sun lights the barrels inside
      const wall = L("syWall", "#b4c2ce"), rib = L("syRib", "#7a8a98"), trim = L("syTrim", "#e4e2da"), roofM = L("syRoof", "#5e6872");
      b2.add(boxGeo(sx - 20.3, 0, sz - 40.3, sx + 20.3, 8, sz - 40, 4), wall);
      b2.add(boxGeo(sx - 20.3, 0, sz - 40, sx - 20, 8, sz, 4), wall); b2.add(boxGeo(sx + 20, 0, sz - 40, sx + 20.3, 8, sz, 4), wall);
      b2.add(boxGeo(sx - 20.3, 0, sz - 0.3, sx - 4, 8, sz, 4), wall); b2.add(boxGeo(sx + 4, 0, sz - 0.3, sx + 20.3, 8, sz, 4), wall); b2.add(boxGeo(sx - 4, 5.2, sz - 0.3, sx + 4, 8, sz, 2), wall);
      for (let x = -20; x <= 20; x += 1.2) if (Math.abs(x) > 4.3) b2.add(boxGeo(sx + x - 0.08, 0.14, sz, sx + x + 0.08, 8, sz + 0.06, 1), rib);
      for (let z = -40; z <= 0; z += 1.2) for (const s of [-1, 1]) b2.add(boxGeo(sx + s * 20.3 - (s > 0 ? 0 : 0.06), 0.14, sz + z - 0.08, sx + s * 20.3 + (s > 0 ? 0.06 : 0), 8, sz + z + 0.08, 1), rib);
      b2.add(boxGeo(sx - 20.6, 8, sz - 40.6, sx + 20.6, 8.35, sz + 0.6, 4), roofM); b2.add(boxGeo(sx - 20.7, 7.6, sz + 0.0, sx + 20.7, 8.1, sz + 0.7, 2), trim);
      b2.add(boxGeo(sx - 4.4, 0.14, sz - 0.1, sx - 4.0, 5.5, sz + 0.25, 1), trim); b2.add(boxGeo(sx + 4.0, 0.14, sz - 0.1, sx + 4.4, 5.5, sz + 0.25, 1), trim); b2.add(boxGeo(sx - 4.4, 5.2, sz - 0.1, sx + 4.4, 5.5, sz + 0.25, 1), trim);
      b2.add(boxGeo(sx - 4.1, 5.5, sz + 0.05, sx + 4.1, 5.62, sz + 2.2, 1), trim);    // door canopy
      for (let i = 0; i < 6; i++) b2.add(boxGeo(sx - 18 + i * 6.6, 7.0, sz - 40.05, sx - 15 + i * 6.6, 7.6, sz - 39.9, 1), L("syHigh", "#c8dce8"));
      // barrel blocks: perimeter drums on levels 1-2, a full top level, pallets between levels
      const drum = L("syDrum", "#eceef0"), drumR = L("syDrumR", "#c4c8cc"), pal = L("syPallet", "#a07a4a"), core = L("syCore", "#9a9ea4"), R0 = 0.29, P = 0.62, LV = 0.98;
      for (const [x0, x1] of [[-16, -10], [-8, -3], [3, 8], [10, 16]]) for (const [z0, z1] of [[-36, -23], [-19, -6]]) {
        const nx = Math.floor((x1 - x0) / P), nz = Math.floor((z1 - z0) / P);
        b.add(boxGeo(sx + x0 + 0.25, 0.14, sz + z0 + 0.25, sx + x0 + nx * P - 0.25, 0.14 + 2 * LV, sz + z0 + nz * P - 0.25, 1), core);
        for (let lv = 0; lv < 3; lv++) { const y0 = 0.14 + lv * LV;
          b.add(boxGeo(sx + x0, y0, sz + z0, sx + x0 + nx * P, y0 + 0.12, sz + z0 + nz * P, 1), pal);
          for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { if (lv < 2 && i > 0 && j > 0 && i < nx - 1 && j < nz - 1) continue;
            const x = sx + x0 + (i + 0.5) * P, z = sz + z0 + (j + 0.5) * P; b.add(cyl(R0, R0, 0.84, 10, x, y0 + 0.12 + 0.42, z), drum); b.add(cyl(R0 + 0.012, R0 + 0.012, 0.05, 10, x, y0 + 0.12 + 0.3, z), drumR); b.add(cyl(R0 + 0.012, R0 + 0.012, 0.05, 10, x, y0 + 0.12 + 0.6, z), drumR); } } }
      // a parked semi truck in the yard (cab at +x)
      const cabM = L("syCab", "#c8302a"), boxM = L("syBox", "#f2f0ea"), tyre = L("syTyre", "#222226"), glass = L("syGlass", "#3a5468");
      b.add(boxGeo(sx + 14, 1.1, sz + 14, sx + 22, 4.0, sz + 16.6, 2), boxM); b.add(boxGeo(sx + 22.2, 1.0, sz + 14.1, sx + 25, 3.4, sz + 16.5, 1), cabM);
      b.add(boxGeo(sx + 24.4, 2.3, sz + 14.05, sx + 25.02, 3.2, sz + 16.55, 1), glass); b.add(boxGeo(sx + 14, 0.6, sz + 14.2, sx + 25, 1.1, sz + 16.4, 1), L("syChas", "#3a3a40"));
      for (const x of [15, 16.2, 20.5, 24]) for (const z of [14.05, 16.55]) b.add(cyl(0.5, 0.5, 0.3, 12, sx + x, 0.64, sz + z, Math.PI / 2), tyre);
      // flagpole, yard lamps, a low fence along the yard edge
      const pole = L("syPole", "#c8ccd0"); b.add(cyl(0.07, 0.09, 9, 6, sx - 26, 4.6, sz + 6), pole);
      for (const [x, z] of [[-30, 20], [30, 22], [-30, -10], [30, -10]]) { b.add(cyl(0.08, 0.1, 6, 6, sx + x, 3.1, sz + z), pole); b.add(boxGeo(sx + x - 0.4, 6.0, sz + z - 0.2, sx + x + 0.4, 6.2, sz + z + 0.2, 1), pole); }
      const post = L("syPost", "#8a6a48"); for (let z = -40; z <= 28; z += 2.5) for (const x of [-40, 40]) b.add(boxGeo(sx + x - 0.06, 0, sz + z - 0.06, sx + x + 0.06, 1.0, sz + z + 0.06, 1), post);
      for (const x of [-40, 40]) b.add(boxGeo(sx + x - 0.04, 0.7, sz - 40, sx + x + 0.04, 0.8, sz + 28, 20), post);
      // border post on the road: a booth + a striped boom
      b.add(boxGeo(sx + 196, 0.14, sz + 37, sx + 199, 2.8, sz + 39.5, 1), L("syBooth", "#e8e4d8")); b.add(boxGeo(sx + 195.8, 2.8, sz + 36.8, sx + 199.2, 3.1, sz + 39.7, 1), L("syBoothR", "#c8302a"));
      b.add(boxGeo(sx + 196.2, 1.2, sz + 36.95, sx + 198.8, 2.2, sz + 37.0, 1), glass); b.add(boxGeo(sx + 197.4, 0.14, sz + 36.6, sx + 197.7, 1.2, sz + 36.9, 1), L("syBoothP", "#3a3a40"));
      // sugar shack in a clearing west of the warehouse: plank cabin, pitched roof, chimney, a woodpile, a picnic table in front
      const shackX = sx - 70, shackZ = sz - 14, plank = L("syShack", "#8a5a36"), sroof = L("sySRoof", "#4a3a34");
      b.add(quadUp(shackX - 12, shackX + 12, shackZ - 8, shackZ + 14, 0.12, 6), lam("syDirt", () => ({ map: GT.fieldTex("syDirt", "#9a7a54") })));
      b.add(boxGeo(shackX - 4, 0, shackZ - 3, shackX + 4, 3.0, shackZ + 3, 2), plank);
      { const r = new THREE.CylinderGeometry(3.8, 3.8, 8.6, 3); r.rotateZ(Math.PI / 2); r.rotateX(-Math.PI / 2); r.scale(1, 0.48, 1.0); r.translate(shackX, 3.0 + 3.8 * 0.24, shackZ); b.add(r, sroof); }
      b.add(boxGeo(shackX + 1.5, 3.2, shackZ - 0.8, shackX + 2.3, 5.6, shackZ, 1), L("syChim", "#7a3a2a"));
      b.add(boxGeo(shackX - 0.7, 0, shackZ + 2.98, shackX + 0.7, 2.2, shackZ + 3.06, 1), L("syShDoor", "#4a2a18"));
      for (const wx of [-3, 1.6]) b.add(boxGeo(shackX + wx, 1.0, shackZ + 2.98, shackX + wx + 1.3, 2.0, shackZ + 3.06, 1), L("syShWin", "#f0d890"));
      for (let i = 0; i < 12; i++) b.add(cyl(0.16, 0.16, 1.2, 7, shackX - 6.5 + (i % 4) * 0.33, 0.28 + Math.floor(i / 4) * 0.3, shackZ + 1, Math.PI / 2), L("syLog", "#a87a4a"));
      const tbl = L("syTbl", "#b08050"); b.add(boxGeo(shackX - 1.5, 0.7, shackZ + 7.3, shackX + 1.5, 0.76, shackZ + 8.5, 1), tbl);
      for (const dx of [-1.3, 1.3]) for (const dz of [7.4, 8.4]) b.add(boxGeo(shackX + dx - 0.05, 0, shackZ + dz - 0.05, shackX + dx + 0.05, 0.7, shackZ + dz + 0.05, 1), tbl);
      for (const dz of [6.7, 9.1]) b.add(boxGeo(shackX - 1.5, 0.4, shackZ + dz - 0.18, shackX + 1.5, 0.45, shackZ + dz + 0.18, 1), tbl);
      // a small jail cell east of the yard (front side open: the bars are a card in the story): floor y 0.12, walls 3.4 m, a bench at the back
      { const cx = sx + 60, cz = sz - 14, cw = L("syCell", "#9aa0a8"), cf = L("syCellF", "#6a6e74");
        b.add(quadUp(cx - 3, cx + 3, cz - 3, cz + 3, 0.12, 2), cf);
        b2.add(boxGeo(cx - 3.3, 0, cz - 3.3, cx + 3.3, 3.4, cz - 3, 2), cw); b2.add(boxGeo(cx - 3.3, 0, cz - 3, cx - 3, 3.4, cz + 3, 2), cw); b2.add(boxGeo(cx + 3, 0, cz - 3, cx + 3.3, 3.4, cz + 3, 2), cw);
        b2.add(boxGeo(cx - 3.4, 3.4, cz - 3.4, cx + 3.4, 3.6, cz + 3.4, 2), L("syCellR", "#5a5e64")); b2.add(boxGeo(cx - 3.4, 2.9, cz + 2.9, cx + 3.4, 3.4, cz + 3.3, 1), cw);
        for (let i = 0; i < 9; i++) b2.add(boxGeo(cx - 3.0, 0.4 + i * 0.34, cz - 3.0, cx + 3.0, 0.42 + i * 0.34, cz - 2.97, 1), L("syCellL", "#868c94"));
        b.add(boxGeo(cx - 2.6, 0.12, cz - 2.95, cx + 0.6, 0.5, cz - 2.3, 1), L("syBench", "#7a6a5a")); b2.add(boxGeo(cx + 1.0, 2.0, cz - 3.0, cx + 2.0, 2.6, cz - 2.96, 1), L("syCellW", "#c8e0f0")); }
      // maples: red / orange / yellow / green crowns, sap buckets on the trunks near the shack
      const leaf = ["#c8302a", "#e0702a", "#e8b030", "#b83a28", "#d88a2a", "#7a9a3a"].map((c, i) => L("syLeaf" + i, c)), bark = L("syBark", "#5a4232"), buck = L("syBuck", "#b8bcc2");
      const maple = (x, z, s, k, bucket) => { b.add(cyl(0.22 * s, 0.34 * s, 3.2 * s, 7, x, 1.6 * s, z), bark);
        for (let q = 0; q < 5; q++) { const c = new THREE.IcosahedronGeometry(1.7 * s, 1); c.scale(1.2, 0.9, 1.2); c.translate(x + Math.cos(q * 1.9 + k) * 1.5 * s, (3.9 + (q % 3) * 0.75) * s, z + Math.sin(q * 1.9 + k) * 1.3 * s); b.add(c, leaf[(k + q) % 6]); }
        if (bucket) b.add(cyl(0.13, 0.1, 0.28, 8, x, 1.15, z + 0.36 * s), buck); };
      const clear = (x, z) => (x > -44 && x < 44 && z > -44 && z < 40) || (z > 26 && z < 42) || (Math.abs(x + 70) < 13 && z > -24 && z < 2) || (x > 46 && x < 74 && z > -28 && z < 2);
      let n = 0; for (let i = 0; n < 340 && i < 3000; i++) { const x = -260 + hh(i, 71) * 520, z = -240 + hh(i, 72) * 480; if (clear(x, z)) continue; n++;
        maple(sx + x, sz + z, 0.85 + hh(i, 73) * 0.6, Math.floor(hh(i, 74) * 6), Math.abs(x + 70) < 26 && z > -30 && z < 10); }
      for (const [x, z] of [[-82, -6], [-58, -6], [-84, -18], [-60, 2]]) maple(sx + x, sz + z, 1.1, Math.floor(hh(x, 3) * 6), true);
      // autumn hills
      for (let i = 0; i < 12; i++) { const m = new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2); const a = (i / 12) * Math.PI * 2; m.scale(360 + (i % 3) * 90, 90 + (i % 4) * 30, 260); m.translate(sx + Math.cos(a) * 750, -2, sz + Math.sin(a) * 750); b.add(m, L("syHill" + (i % 3), ["#b86a3a", "#a8803a", "#7a8a40"][i % 3])); }
      b2.build(R, false, true);
    }

    // ---- ZOO (Sir Nils Olav, x -11000 z 45000, beyond the global grass): a Scottish zoo on a green hill. Grass y 0.10, paved parade path along x
    //      (z 2..9, y 0.14), a red carpet x -16..-10 on the path, the Penguins Rock enclosure behind a low stone wall (z -0.4..0, gap x -2..2):
    //      grey rock floor y 0.12, pool x -14..10 z -18..-6 (water y 0.13 in a rim), boulders; a statue plinth x 7 z 1.2 (top y 1.0), a wooden dais
    //      x -16..-10 z 9.5..13 (top y 0.45) with a desk (top y 1.2 at x -14 z 12.4), flagpoles x +-18 z 10.6, a stone gate arch over the path at x 40,
    //      sandstone houses with slate roofs z -44..-34, lamp posts along z 9.6, oaks + pines, green hills.
    {
      const [sx, , sz] = ZOO, L = (k, c) => lam(k, () => ({ color: c })), b2 = new Batch();
      b.add(quadUp(sx - 1500, sx + 1500, sz - 1500, sz + 1500, 0.10, 60), lam("zoGrass", () => ({ map: GT.fieldTex("zoGrass", "#6fa04a") })));
      b.add(quadUp(sx - 80, sx + 80, sz + 2, sz + 9, 0.14, 30), lam("zoPath", () => ({ map: GT.fieldTex("zoPath", "#b8ada0") })));
      for (let x = -80; x < 80; x += 1.6) b.add(boxGeo(sx + x, 0.14, sz + 2, sx + x + 0.05, 0.146, sz + 9, 1), L("zoSlab", "#9a9088"));
      b.add(boxGeo(sx - 16, 0.14, sz + 2, sx - 10, 0.152, sz + 9.5, 1), L("zoCarpet", "#b8202e"));
      // enclosure floor, low wall with a gap, pool with a rim, boulders
      b.add(quadUp(sx - 24, sx + 24, sz - 26, sz - 0.4, 0.12, 10), lam("zoRock", () => ({ map: GT.fieldTex("zoRock", "#a8a49a") })));
      const stone = lam("zoStone", () => ({ map: GT.fieldTex("zoStone", "#8a8478") })), cap = L("zoCap", "#c8c2b4");
      for (const [x0, x1] of [[-24, -2], [2, 24]]) { b.add(boxGeo(sx + x0, 0, sz - 0.4, sx + x1, 0.85, sz, 4), stone); b.add(boxGeo(sx + x0 - 0.05, 0.85, sz - 0.48, sx + x1 + 0.05, 0.95, sz + 0.08, 4), cap); }
      for (const s of [-1, 1]) { b.add(boxGeo(sx + s * 24 - 0.2, 0, sz - 26, sx + s * 24 + 0.2, 0.85, sz - 0.4, 4), stone); }
      b.add(boxGeo(sx - 24, 0, sz - 26.4, sx + 24, 2.2, sz - 26, 4), stone);
      b.add(boxGeo(sx - 14.4, 0.12, sz - 18.4, sx + 10.4, 0.3, sz - 17.9, 2), cap); b.add(boxGeo(sx - 14.4, 0.12, sz - 6.1, sx + 10.4, 0.3, sz - 5.6, 2), cap);
      b.add(boxGeo(sx - 14.4, 0.12, sz - 18, sx - 13.9, 0.3, sz - 6, 2), cap); b.add(boxGeo(sx + 9.9, 0.12, sz - 18, sx + 10.4, 0.3, sz - 6, 2), cap);
      b.add(quadUp(sx - 13.9, sx + 9.9, sz - 17.9, sz - 6.1, 0.2, 4), lam("zoWater", () => ({ color: "#3a8ac8" })));
      for (let i = 0; i < 9; i++) b.add(quadUp(sx - 13 + i * 2.6, sx - 12 + i * 2.6, sz - 16 + (i % 3) * 3, sz - 15.8 + (i % 3) * 3, 0.205, 1), L("zoRip", "#8ac8f0"));
      const rockM = [L("zoBoul0", "#9a968c"), L("zoBoul1", "#b0aca0"), L("zoBoul2", "#86827a")];
      const boul = (x, z, r, k) => { const c = new THREE.IcosahedronGeometry(r, 1); c.scale(1.3, 0.7, 1.1); c.translate(sx + x, 0.12 + r * 0.3, sz + z); b.add(c, rockM[k % 3]); };
      for (const [x, z, r] of [[-20, -4, 1.6], [-18, -22, 2.4], [-8, -22, 1.8], [2, -23, 2.6], [14, -20, 2.2], [19, -10, 2.0], [16, -3, 1.3], [-21, -12, 1.8], [13, -8, 1.0], [-4, -3, 0.8], [6, -3.2, 0.9], [20, -22, 2.8], [-12, -3.4, 1.0]]) boul(x, z, r, Math.round(x + z));
      { const c = new THREE.IcosahedronGeometry(2.6, 1); c.scale(1.5, 0.55, 1.2); c.translate(sx - 2, 0.3, sz - 12); b.add(c, rockM[1]); }
      // statue plinth, wooden dais + desk, flagpoles, lamp posts, benches
      b.add(boxGeo(sx + 6.5, 0.14, sz + 0.7, sx + 7.5, 1.0, sz + 1.7, 1), L("zoPlinth", "#6a6a6e")); b.add(boxGeo(sx + 6.4, 0.95, sz + 0.6, sx + 7.6, 1.02, sz + 1.8, 1), L("zoPlinthT", "#4a4a50"));
      const wood = L("zoWood", "#8a6038"); b.add(boxGeo(sx - 16, 0, sz + 9.5, sx - 10, 0.45, sz + 13, 2), wood); b.add(boxGeo(sx - 16.1, 0.43, sz + 9.4, sx - 9.9, 0.47, sz + 13.1, 2), L("zoWoodT", "#a87a48"));
      b.add(boxGeo(sx - 14.6, 1.12, sz + 12.0, sx - 13.4, 1.2, sz + 12.8, 1), L("zoDesk", "#6a4228")); for (const dx of [-14.5, -13.5]) for (const dz of [12.1, 12.7]) b.add(boxGeo(sx + dx - 0.04, 0.45, sz + dz - 0.04, sx + dx + 0.04, 1.12, sz + dz + 0.04, 1), L("zoDesk", "#6a4228"));
      const pole = L("zoPole", "#d8dce0"); for (const x of [-18, 18]) b.add(cyl(0.06, 0.08, 8, 6, sx + x, 4.1, sz + 10.6), pole);
      const iron = L("zoIron", "#2a2c30"); for (let x = -76; x <= 76; x += 8) { b.add(cyl(0.06, 0.08, 3.6, 6, sx + x, 1.9, sz + 9.6), iron); { const c = new THREE.SphereGeometry(0.22, 8, 6); c.translate(sx + x, 3.8, sz + 9.6); b.add(c, L("zoLamp", "#f4ecd0")); } }
      for (const x of [-30, 22, 54]) { b.add(boxGeo(sx + x - 1, 0.45, sz + 10.0, sx + x + 1, 0.52, sz + 10.5, 1), wood); b.add(boxGeo(sx + x - 1, 0.5, sz + 10.45, sx + x + 1, 0.95, sz + 10.55, 1), wood); for (const dx of [-0.9, 0.9]) b.add(boxGeo(sx + x + dx - 0.04, 0.14, sz + 10.05, sx + x + dx + 0.04, 0.45, sz + 10.45, 1), iron); }
      // stone gate arch over the path at x 40
      const sand = L("zoSand", "#c8a878"), sandD = L("zoSandD", "#a8885a");
      for (const z of [1.2, 9.8]) b2.add(boxGeo(sx + 39.2, 0, sz + z - 0.8, sx + 40.8, 5.4, sz + z + 0.8, 2), sand);
      b2.add(boxGeo(sx + 39.0, 5.4, sz + 0.2, sx + 41.0, 6.4, sz + 10.8, 2), sandD);
      // sandstone houses with slate roofs behind the enclosure, and a hedge
      const slate = L("zoSlate", "#4a5058"), winM = L("zoWin", "#3a4a5a"), trimM = L("zoTrim", "#efe8da");
      for (let i = 0; i < 6; i++) { const x0 = -54 + i * 18, x1 = x0 + 16, h = 7 + (i % 3) * 1.4, z0 = -46, z1 = -34;
        b.add(boxGeo(sx + x0, 0, sz + z0, sx + x1, h, sz + z1, 3), L("zoHouse" + (i % 3), ["#c8a878", "#b89870", "#d4b488"][i % 3]));
        const r = new THREE.CylinderGeometry(6.6, 6.6, x1 - x0 + 0.6, 3); r.rotateZ(Math.PI / 2); r.scale(1, 0.5, 1); r.translate(sx + (x0 + x1) / 2, h + 1.6, sz + (z0 + z1) / 2); b.add(r, slate);
        for (let w = x0 + 1.4; w < x1 - 1.4; w += 3.2) for (const y of [1.4, 4.2]) { if (y > h - 2) continue; b.add(boxGeo(sx + w, y, sz + z1, sx + w + 1.4, y + 1.8, sz + z1 + 0.06, 1), winM); b.add(boxGeo(sx + w - 0.1, y - 0.12, sz + z1, sx + w + 1.5, y, sz + z1 + 0.12, 1), trimM); }
        b.add(boxGeo(sx + x0 + 6.5, h - 0.2, sz + z0 + 4, sx + x0 + 7.5, h + 3.2, sz + z0 + 5, 1), L("zoChim", "#9a7a5a")); }
      for (let x = -60; x < 60; x += 2.2) { const c = new THREE.IcosahedronGeometry(1.2, 1); c.scale(1, 0.8, 0.8); c.translate(sx + x, 0.9, sz - 29); b.add(c, L("zoHedge" + (Math.round(x) % 2 ? 1 : 0), Math.round(x) % 2 ? "#3a6a32" : "#467a38")); }
      // trees: oaks and pines outside the clearing
      const bark = L("zoBark", "#5a4232"), leafM = ["#4a7a36", "#5a8a3a", "#3a6a34"].map((c, i) => L("zoLeaf" + i, c)), pine = [L("zoPine0", "#2f5a3a"), L("zoPine1", "#3a6a44")];
      const oak = (x, z, s, k) => { b.add(cyl(0.25 * s, 0.4 * s, 3.2 * s, 7, x, 1.6 * s, z), bark); for (let q = 0; q < 5; q++) { const c = new THREE.IcosahedronGeometry(1.8 * s, 1); c.scale(1.2, 0.9, 1.2); c.translate(x + Math.cos(q * 1.9 + k) * 1.6 * s, (4.0 + (q % 3) * 0.7) * s, z + Math.sin(q * 1.9 + k) * 1.4 * s); b.add(c, leafM[(k + q) % 3]); } };
      const fir = (x, z, s) => { b.add(cyl(0.2 * s, 0.3 * s, 2.4 * s, 6, x, 1.2 * s, z), bark); for (let q = 0; q < 3; q++) { const c = new THREE.ConeGeometry((2.4 - q * 0.6) * s, 3.2 * s, 7); c.translate(x, (3.0 + q * 1.8) * s, z); b.add(c, pine[q % 2]); } };
      const clear = (x, z) => (x > -62 && x < 62 && z > -50 && z < 22) || (Math.abs(z - 5.5) < 8 && Math.abs(x) < 90);
      let n = 0; for (let i = 0; n < 320 && i < 3000; i++) { const x = -260 + hh(i, 81) * 520, z = -240 + hh(i, 82) * 480; if (clear(x, z)) continue; n++; if (hh(i, 83) < 0.6) oak(sx + x, sz + z, 0.85 + hh(i, 84) * 0.6, Math.floor(hh(i, 85) * 3)); else fir(sx + x, sz + z, 0.9 + hh(i, 86) * 0.5); }
      for (const [x, z] of [[-58, 16], [-44, 18], [30, 17], [46, 19], [-60, -20], [58, -18], [60, 0]]) oak(sx + x, sz + z, 1.1, Math.abs(x) % 3);
      for (let i = 0; i < 12; i++) { const m = new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2); const a = (i / 12) * Math.PI * 2; m.scale(360 + (i % 3) * 90, 90 + (i % 4) * 35, 260); m.translate(sx + Math.cos(a) * 760, -2, sz + Math.sin(a) * 760); b.add(m, L("zoHill" + (i % 3), ["#4a7a44", "#5a8a4a", "#6a8a56"][i % 3])); }
      b2.build(R, false, true);
    }
    // ---- DEX (Lord Timothy Dexter, x -11000 z 54000, beyond the global grass): 1790s Newburyport, Massachusetts + a West Indies island dock.
    //      Land z > 3 (grass y 0.10), seawall z 1..3, harbour water y -0.5 to -z. High Street along x: cobbles z 6..14 (y 0.14), brick sidewalks
    //      z 3..6 / 14..17 (y 0.17). Dexter's yard x 24..56 z 17.5..32 behind a white picket fence (gate x 38..42) with 40 statue columns (top y 2.6) in
    //      4 rows z 20/23.5/27/30.5 x 26 + 3.1 i; his white mansion x 28..52 z 34..46 with a cupola. Colonial houses z 18..30 at x -120..18 and 62..140.
    //      Wharf deck x -40..40 z -14..1 (top y 0.30), brick warehouses + coal heaps x -40..-24, a three-masted ship at x 0 z -19 (deck y 2.0).
    //      ISLAND at x 600..820: sand y 0.10 (no grass), palms, a pier x 686..698 z -30..1 (top y 0.30), a second ship at x 670 z -19, molasses vats
    //      + boiling shed around x 720 z 14, market stall x 650 z 10.
    {
      const [sx, , sz] = DEX, L = (k, c) => lam(k, () => ({ color: c })), b2 = new Batch();
      const grass = lam("dxGrass", () => ({ map: GT.fieldTex("dxGrass", "#7aa04e") })), sand = lam("dxSand", () => ({ map: GT.fieldTex("dxSand", "#ecd8a0") }));
      b.add(quadUp(sx - 1500, sx + 560, sz + 3, sz + 1500, 0.10, 60), grass); b.add(quadUp(sx + 840, sx + 1500, sz + 3, sz + 1500, 0.10, 30), grass);
      b.add(quadUp(sx + 560, sx + 840, sz + 1, sz + 1500, 0.10, 30), sand);
      b.add(boxGeo(sx - 1500, -2, sz + 1, sx + 560, 0.10, sz + 3, 40), lam("dxWall", () => ({ map: GT.fieldTex("dxWall", "#8a8478") })));
      b.add(boxGeo(sx + 840, -2, sz + 1, sx + 1500, 0.10, sz + 3, 20), lam("dxWall", () => ({ map: GT.fieldTex("dxWall", "#8a8478") })));
      b.add(boxGeo(sx + 560, -2, sz - 4, sx + 840, 0.10, sz + 1, 10), sand);
      b.add(quadUp(sx - 160, sx + 160, sz + 6, sz + 14, 0.14, 30), lam("dxCobble", () => ({ map: PT.cobbleTex() })));
      const brickW = lam("dxBrickW", () => ({ map: GT.fieldTex("dxBrickW", "#b8705a") }));
      b.add(boxGeo(sx - 160, 0.10, sz + 3, sx + 160, 0.17, sz + 6, 20), brickW); b.add(boxGeo(sx - 160, 0.10, sz + 14, sx + 160, 0.17, sz + 17, 20), brickW);
      // wharf: plank deck on pilings, mooring posts, barrels and crates
      const deckM = lam("dxDeck", () => ({ map: planksHD() })), pile = L("dxPile", "#5a4632"), dark = L("dxDark", "#3a2a1e");
      const wharf = (x0, x1, z0, z1) => { b.add(boxGeo(sx + x0, -0.2, sz + z0, sx + x1, 0.30, sz + z1, 8), deckM); for (let x = x0; x <= x1; x += 3) { b.add(cyl(0.18, 0.2, 3, 6, sx + x, -1.2, sz + z0 + 0.1), pile); } for (let x = x0 + 1; x < x1; x += 6) b.add(cyl(0.14, 0.16, 0.7, 8, sx + x, 0.6, sz + z0 + 0.35), dark); };
      wharf(-40, 40, -14, 1); wharf(686, 698, -30, 1);
      const barrelM = L("dxBarrel", "#9a6a3a"), hoop = L("dxHoop", "#3a3a3e"), crateM = L("dxCrate", "#b8925a");
      const barrel = (x, z, y = 0.30) => { b.add(cyl(0.32, 0.28, 0.85, 10, sx + x, y + 0.425, sz + z), barrelM); for (const dy of [0.15, 0.7]) b.add(cyl(0.335, 0.335, 0.06, 10, sx + x, y + dy, sz + z), hoop); };
      const crate = (x, z, s = 0.8, y = 0.30) => { b.add(boxGeo(sx + x - s / 2, y, sz + z - s / 2, sx + x + s / 2, y + s, sz + z + s / 2, 1), crateM); b.add(boxGeo(sx + x - s / 2 - 0.01, y + s * 0.45, sz + z - s / 2 - 0.01, sx + x + s / 2 + 0.01, y + s * 0.55, sz + z + s / 2 + 0.01, 1), dark); };
      for (const [x, z] of [[-20, -2], [-19.2, -2.6], [-20.4, -3.3], [12, -1.5], [12.8, -2.2], [26, -4], [26.7, -4.6], [30, -9]]) barrel(x, z);
      for (const [x, z, s] of [[-16, -4, 1.0], [-15, -4.2, 0.8], [16, -3, 1.0], [17.1, -3.2, 0.9], [22, -8, 1.0], [5, -2, 0.8]]) crate(x, z, s);
      for (const [x, z] of [[703, 6], [703.8, 6.5], [680, 8]]) barrel(x, z, 0.10); for (const [x, z, s] of [[690, 4, 1.0], [691.1, 4.3, 0.8]]) crate(x, z, s, 0.10);
      // brick warehouses + coal heaps at the west end of the wharf
      const brick = lam("dxBrick", () => ({ map: GT.plasterTex("brick", "#8a4a3a") })), slate = L("dxSlate", "#4a4e58"), winD = L("dxWinD", "#2a2e38"), trim = L("dxTrim", "#f2efe6");
      for (const [x0, x1, h] of [[-40, -31, 8], [-30, -22, 6.5]]) { b.add(boxGeo(sx + x0, 0.3, sz - 13, sx + x1, 0.3 + h, sz - 5, 3), brick); const r = new THREE.CylinderGeometry(4.6, 4.6, x1 - x0 + 0.4, 3); r.rotateZ(Math.PI / 2); r.scale(1, 0.45, 1); r.translate(sx + (x0 + x1) / 2, 0.3 + h + 1.0, sz - 9); b.add(r, slate);
        for (let w = x0 + 1; w < x1 - 1; w += 2.4) for (const y of [1.4, 4.2]) if (y < h - 1.5) b.add(boxGeo(sx + w, 0.3 + y, sz - 5, sx + w + 1.2, 0.3 + y + 1.6, sz - 4.94, 1), winD);
        b.add(boxGeo(sx + (x0 + x1) / 2 - 1.3, 0.3, sz - 5, sx + (x0 + x1) / 2 + 1.3, 3.2, sz - 4.92, 1), dark); }
      const coal = [L("dxCoal0", "#2a2a30"), L("dxCoal1", "#3a3a42")];
      for (const [x, z, r] of [[-35, -2.5, 2.0], [-30.5, -1.6, 1.4], [-26, -2.8, 1.7]]) { const c = new THREE.ConeGeometry(r, r * 0.9, 9); c.translate(sx + x, 0.3 + r * 0.45, sz + z); b.add(c, coal[Math.round(r * 2) % 2]); }
      // ships: hull, bow, masts, yards, furled + set sails
      const hullM = L("dxHull", "#3a2a22"), hullS = L("dxHullS", "#e8d8a8"), sail = L("dxSail", "#f4ecd8"), mastM = L("dxMast", "#6a4a30");
      const ship = (x, z, L0 = 30) => { const h0 = -0.8, h1 = 2.0, w = 3.0, X = sx + x, Z = sz + z;
        b.add(boxGeo(X - L0 / 2, h0, Z - w, X + L0 / 2, h1, Z + w, 4), hullM); b.add(boxGeo(X - L0 / 2 - 0.02, 1.2, Z - w - 0.02, X + L0 / 2 + 0.02, 1.5, Z + w + 0.02, 4), hullS);
        const bow = new THREE.CylinderGeometry(0, w, 6, 4, 1); bow.rotateZ(-Math.PI / 2); bow.rotateX(Math.PI / 4); bow.scale(1, (h1 - h0) / (2 * w) * 1.41, 1.41); bow.translate(X + L0 / 2 + 3, (h0 + h1) / 2, Z); b.add(bow, hullM);
        b.add(boxGeo(X - L0 / 2, h1, Z - w, X - L0 / 2 + 5, h1 + 1.4, Z + w, 1), hullM); b.add(beam(V(X + L0 / 2 + 5, h1 + 0.5, Z), V(X + L0 / 2 + 11, h1 + 3.2, Z), 0.25, 0.25), mastM);
        for (const [mx, mh] of [[-9, 15], [1, 19], [10, 16]]) { b.add(cyl(0.22, 0.32, mh, 8, X + mx, h1 + mh / 2, Z), mastM);
          for (const [yy, yw, sh] of [[0.38, 0.8, 0.26], [0.62, 0.62, 0.22], [0.84, 0.44, 0.15]]) { const Y = h1 + mh * yy, hw = yw * 7; b.add(boxGeo(X + mx - 0.1, Y - 0.1, Z - hw, X + mx + 0.1, Y + 0.1, Z + hw, 1), mastM);
            b.add(boxGeo(X + mx + 0.15, Y - mh * sh, Z - hw * 0.94, X + mx + 0.3, Y - 0.1, Z + hw * 0.94, 1), sail); } } };
      ship(0, -19); ship(670, -19, 26);
      // colonial houses along High Street: clapboard, gable roofs, shutters, chimneys
      const houseC = ["#f2efe6", "#a8b8c8", "#e0c070", "#a84a3a", "#c8d0b8", "#e8e0d0"].map((c, i) => L("dxHouse" + i, c)), shut = L("dxShut", "#2f5a46"), winM = L("dxWin", "#3a4a5a");
      const house = (x0, x1, z0, h, k, face = 1) => { const z1 = z0 + 9 * face, zf = face > 0 ? z0 : z0; b.add(boxGeo(sx + x0, 0, sz + Math.min(z0, z1), sx + x1, h, sz + Math.max(z0, z1), 3), houseC[k % 6]);
        const r = new THREE.CylinderGeometry(5.4, 5.4, x1 - x0 + 0.6, 3); r.rotateZ(Math.PI / 2); r.scale(1, 0.55, 1); r.translate(sx + (x0 + x1) / 2, h + 1.45, sz + (z0 + z1) / 2); b.add(r, slate);
        const fz = sz + zf - 0.06 * face;
        for (let w = x0 + 1.2; w < x1 - 1.6; w += 2.6) for (const y of [1.3, 4.0]) { if (y > h - 2) continue; if (y < 2 && Math.abs(w - (x0 + x1) / 2) < 1.4) continue; b.add(boxGeo(sx + w, y, fz - 0.03, sx + w + 1.1, y + 1.6, fz + 0.03, 1), winM); b.add(boxGeo(sx + w - 0.45, y, fz - 0.05, sx + w - 0.1, y + 1.6, fz + 0.05, 1), shut); b.add(boxGeo(sx + w + 1.2, y, fz - 0.05, sx + w + 1.55, y + 1.6, fz + 0.05, 1), shut); }
        b.add(boxGeo(sx + (x0 + x1) / 2 - 0.6, 0.17, fz - 0.05, sx + (x0 + x1) / 2 + 0.6, 2.3, fz + 0.05, 1), L("dxDoor" + (k % 3), ["#2f5a46", "#7a2a22", "#2a3a5a"][k % 3]));
        b.add(boxGeo(sx + x0 + 1.5, h - 0.5, sz + z0 + 3 * face - 0.5, sx + x0 + 2.5, h + 3.4, sz + z0 + 3 * face + 0.5, 1), brick); };
      let k = 0; for (let x = -130; x < 16; x += 12.5, k++) house(x, x + 11, 18, 6.5 + (k % 3) * 1.2, k);
      for (let x = 62; x < 150; x += 12.5, k++) house(x, x + 11, 18, 6.5 + (k % 3) * 1.2, k);
      // Dexter's yard: picket fence, 40 statue columns, the mansion with a cupola, an eagle on top
      const white = L("dxWhite", "#f6f4ee"), lawn = lam("dxLawn", () => ({ map: GT.fieldTex("dxLawn", "#86b05a") }));
      b.add(quadUp(sx + 24, sx + 56, sz + 17.2, sz + 34, 0.12, 6), lawn);
      for (let x = 24; x <= 56; x += 0.32) { if (x > 38 && x < 42) continue; b2.add(boxGeo(sx + x, 0.1, sz + 17.25, sx + x + 0.12, 1.0, sz + 17.33, 1), white); }
      for (const y of [0.35, 0.8]) for (const [a0, a1] of [[24, 38], [42, 56]]) b2.add(boxGeo(sx + a0, y, sz + 17.33, sx + a1, y + 0.08, sz + 17.4, 1), white);
      b.add(boxGeo(sx + 39.7, 0.12, sz + 17.4, sx + 40.3, 0.15, sz + 34, 2), L("dxPathY", "#d8c8a0"));
      const colM = L("dxCol", "#efeadc"), baseM = L("dxColB", "#c8c0ac");
      for (let r = 0; r < 4; r++) for (let i = 0; i < 10; i++) { const x = 26 + i * 3.1 + (i >= 5 ? 0.6 : -0.6), z = 20 + r * 3.5; b.add(boxGeo(sx + x - 0.4, 0.1, sz + z - 0.4, sx + x + 0.4, 0.5, sz + z + 0.4, 1), baseM); b.add(cyl(0.2, 0.24, 2.0, 10, sx + x, 1.5, sz + z), colM); b.add(boxGeo(sx + x - 0.35, 2.5, sz + z - 0.35, sx + x + 0.35, 2.6, sz + z + 0.35, 1), baseM); }
      b.add(boxGeo(sx + 28, 0, sz + 34, sx + 52, 10, sz + 46, 3), white); { const r = new THREE.ConeGeometry(17.5, 4.5, 4); r.rotateY(Math.PI / 4); r.scale(1, 1, 12.5 / 24); r.translate(sx + 40, 12.25, sz + 40); b.add(r, slate); }
      b.add(boxGeo(sx + 38, 13.5, sz + 38, sx + 42, 16.0, sz + 42, 1), white); { const d = new THREE.SphereGeometry(2.2, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2); d.translate(sx + 40, 16, sz + 40); b.add(d, L("dxDome", "#d8b040")); }
      for (let w = 29.2; w < 51; w += 2.7) for (const y of [1.4, 5.6]) { if (y < 3 && Math.abs(w + 0.55 - 40) < 2.2) continue; b.add(boxGeo(sx + w, y, sz + 33.94, sx + w + 1.1, y + 2.2, sz + 34, 1), winM); b.add(boxGeo(sx + w - 0.45, y, sz + 33.9, sx + w - 0.12, y + 2.2, sz + 34, 1), shut); b.add(boxGeo(sx + w + 1.22, y, sz + 33.9, sx + w + 1.55, y + 2.2, sz + 34, 1), shut); }
      b.add(boxGeo(sx + 39, 0.12, sz + 33.9, sx + 41, 3.0, sz + 34, 1), L("dxDoorM", "#2f5a46"));
      b.add(boxGeo(sx + 36, 0.1, sz + 31.6, sx + 44, 0.5, sz + 34, 1), baseM); for (const x of [36.5, 38.5, 41.5, 43.5]) b.add(cyl(0.22, 0.26, 4.5, 10, sx + x, 2.75, sz + 32.0), colM);
      { const tw = L("dxTable", "#6a4228"); b.add(boxGeo(sx + 41.9, 1.17, sz + 32.2, sx + 43.1, 1.25, sz + 33.0, 1), tw); for (const dx of [42.0, 43.0]) for (const dz of [32.3, 32.9]) b.add(boxGeo(sx + dx - 0.04, 0.5, sz + dz - 0.04, sx + dx + 0.04, 1.17, sz + dz + 0.04, 1), tw); }
      b.add(boxGeo(sx + 35.8, 5.0, sz + 31.4, sx + 44.2, 5.5, sz + 34, 1), white); { const p = new THREE.CylinderGeometry(4.6, 4.6, 2.8, 3); p.rotateX(Math.PI / 2); p.rotateZ(Math.PI / 2); p.scale(1, 0.36, 1); p.translate(sx + 40, 6.3, sz + 32.6); b.add(p, white); }
      // elms along the street, more trees behind, hills far inland
      const bark = L("dxBark", "#5a4232"), leafM = ["#4a7a36", "#5a8a3a", "#3a6a34"].map((c, i) => L("dxLeaf" + i, c));
      const elm = (x, z, s, kk) => { b.add(cyl(0.25 * s, 0.4 * s, 3.6 * s, 7, x, 1.8 * s, z), bark); for (let q = 0; q < 5; q++) { const c = new THREE.IcosahedronGeometry(1.9 * s, 1); c.scale(1.25, 0.85, 1.25); c.translate(x + Math.cos(q * 1.9 + kk) * 1.7 * s, (4.6 + (q % 3) * 0.7) * s, z + Math.sin(q * 1.9 + kk) * 1.5 * s); b.add(c, leafM[(kk + q) % 3]); } };
      for (let x = -120; x <= 150; x += 14) { if (x > 18 && x < 60) continue; elm(sx + x, sz + 16.2, 1.0, Math.abs(x) % 3); }
      for (const x of [21, 59]) elm(sx + x, sz + 25, 1.2, 1);
      let n = 0; for (let i = 0; n < 240 && i < 3000; i++) { const x = -300 + hh(i, 91) * 560, z = 40 + hh(i, 92) * 260; if (x > 16 && x < 64 && z < 60) continue; n++; elm(sx + x, sz + z, 0.9 + hh(i, 93) * 0.5, i % 3); }
      for (let i = 0; i < 8; i++) { const m = new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2); m.scale(320 + (i % 3) * 90, 70 + (i % 4) * 30, 220); m.translate(sx - 700 + i * 260, -2, sz + 700 + (i % 2) * 120); b.add(m, L("dxHill" + (i % 3), ["#5a8a4a", "#6a9a52", "#4a7a44"][i % 3])); }
      // ISLAND: palms, boiling shed with molasses vats, market stall, green volcanic hills
      const palmT = L("dxPalmT", "#8a6a48"), frond = [L("dxFrond0", "#3a9a3a"), L("dxFrond1", "#4aaa44")];
      const palm = (x, z, s, kk) => { let px = x, py = 0, lean = 0.12 + (kk % 3) * 0.06; for (let q = 0; q < 6; q++) { const nx = px + Math.cos(kk) * lean * s, ny = py + 1.2 * s; b.add(beam(V(px, py, sz + z), V(nx, ny, sz + z + Math.sin(kk) * lean * s), 0.34 * s - q * 0.025 * s, 0.34 * s - q * 0.025 * s), palmT); px = nx; py = ny; lean *= 1.25; }
        for (let f = 0; f < 7; f++) { const a = (f / 7) * Math.PI * 2 + kk; const c = new THREE.ConeGeometry(0.5 * s, 3.4 * s, 4); c.rotateZ(Math.PI / 2 - 0.45); c.rotateY(a); c.translate(px + Math.cos(a) * 1.5 * s, py - 0.35 * s, sz + z - Math.sin(a) * 1.5 * s); b.add(c, frond[f % 2]); } };
      for (const [x, z, s] of [[sx + 662, 6, 1.1], [sx + 712, 3, 1.0], [sx + 740, 8, 1.2], [sx + 676, 20, 1.0], [sx + 760, 24, 1.1], [sx + 636, 14, 1.2], [sx + 702, 30, 0.9]]) palm(x, z, s, Math.round(x) % 5);
      for (let i = 0; i < 40; i++) palm(sx + 580 + hh(i, 71) * 240, 40 + hh(i, 72) * 120, 0.9 + hh(i, 73) * 0.4, i % 5);
      const thatch = L("dxThatch", "#c8a860"), post = L("dxPost", "#7a5a3a"), vatM = L("dxVat", "#9a5a2a"), mol = L("dxMolasses", "#3a1a0a");
      for (const [dx, dz] of [[-4, -3], [4, -3], [-4, 3], [4, 3]]) b.add(cyl(0.12, 0.14, 3.2, 6, sx + 720 + dx, 1.7, sz + 14 + dz), post);
      { const r = new THREE.ConeGeometry(6.6, 2.6, 4); r.rotateY(Math.PI / 4); r.scale(1, 1, 0.85); r.translate(sx + 720, 4.5, sz + 14); b.add(r, thatch); }
      for (const [dx, dz] of [[-2, 0], [1.5, -1], [2, 1.8]]) { b.add(cyl(1.0, 0.9, 1.1, 14, sx + 720 + dx, 0.65, sz + 14 + dz), vatM); b.add(cyl(0.92, 0.92, 0.02, 14, sx + 720 + dx, 1.16, sz + 14 + dz), mol); }
      for (const [dx, dz] of [[-2.3, 0.6], [1.0, -1.6]]) b.add(boxGeo(sx + 720 + dx - 0.15, 0.1, sz + 14 + dz - 0.15, sx + 720 + dx + 0.15, 0.4, sz + 14 + dz + 0.15, 1), L("dxFire", "#e86a2a"));
      for (const [dx, dz] of [[-1.5, -1], [1.5, -1], [-1.5, 1], [1.5, 1]]) b.add(cyl(0.08, 0.1, 2.4, 6, sx + 650 + dx, 1.3, sz + 10 + dz), post);
      b.add(boxGeo(sx + 648, 2.5, sz + 8.6, sx + 652, 2.62, sz + 11.4, 1), L("dxAwn", "#d8483a")); b.add(boxGeo(sx + 648.4, 0.1, sz + 8.8, sx + 651.6, 0.95, sz + 9.6, 1), crateM);
      for (let i = 0; i < 6; i++) { const m = new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2); m.scale(160 + (i % 3) * 60, 90 + (i % 2) * 60, 140); m.translate(sx + 500 + i * 120, -2, sz + 380 + (i % 2) * 80); b.add(m, L("dxIsle" + (i % 2), ["#3a8a3a", "#4a9a40"][i % 2])); }
      b2.build(R, false, true);
    }
    // ---- CLIP (one red paperclip, x -11000 z 72000, beyond the global grass): a summer prairie town (Kipling, Saskatchewan style).
    //      Prairie grass y 0.10. Main Street along x (asphalt z 6..14 y 0.14) from x -300 east to x +900 (the highway), sidewalks z 3..6 / 14..17 (y 0.17)
    //      for x -90..90. THE HOUSE at the origin: two storeys x -5..5 z -14..-6 (eaves y 6.2, gable ridge along x to y 8.4), porch x -4..4 z -6..-3.4
    //      (floor y 0.5, roof y 3.0), path x -0.8..0.8 z -3.4..3, lawn y 0.12 x -10..10 z -18..3, white picket fence z 2.6 (gap x -1..1).
    //      Garden table x 7 z -1 (top y 0.76). Neighbour bungalows at x -32, -18, 20, 34, 50. South side: general store x -40..-26, cafe x -24..-12,
    //      red brick FIRE HALL x 14..28 z 17..29 (two garage doors facing -z), post office x 32..44. Red grain elevator x -78 z -36, water tower x 90 z -44.
    //      Box truck parked on the north shoulder of the highway at x 200..208.4 z 3.6..6. Wheat fields beyond the town.
    {
      const [sx, , sz] = CLIP, L = (k, c) => lam(k, () => ({ color: c }));
      b.add(quadUp(sx - 1500, sx + 1500, sz - 1500, sz + 1500, 0.10, 60), lam("clGrass", () => ({ map: GT.fieldTex("clGrass", "#a6b45a") })));
      for (const [x0, x1, z0, z1] of [[-400, -100, -400, -60], [110, 600, -500, -70], [-500, -110, 40, 400], [120, 700, 40, 420]]) b.add(quadUp(sx + x0, sx + x1, sz + z0, sz + z1, 0.12, 30), lam("clWheat", () => ({ map: GT.fieldTex("clWheat", "#dcc062") })));
      b.add(quadUp(sx - 300, sx + 900, sz + 6, sz + 14, 0.14, 40), lam("clRoad", () => ({ map: GT.fieldTex("clRoad", "#5c5a58") })));
      for (let x = -300; x < 900; x += 6) b.add(boxGeo(sx + x, 0.14, sz + 9.9, sx + x + 3, 0.147, sz + 10.1, 1), L("clDash", "#f0d860"));
      const walk = lam("clWalk", () => ({ map: GT.fieldTex("clWalk", "#c8c4bc") }));
      b.add(boxGeo(sx - 90, 0, sz + 3, sx + 90, 0.17, sz + 6, 12), walk); b.add(boxGeo(sx - 90, 0, sz + 14, sx + 90, 0.17, sz + 17, 12), walk);
      // THE HOUSE
      const lawn = lam("clLawn", () => ({ map: GT.fieldTex("clLawn", "#7aa84a") }));
      b.add(quadUp(sx - 10, sx + 10, sz - 18, sz + 2.9, 0.12, 6), lawn);
      b.add(quadUp(sx - 0.8, sx + 0.8, sz - 3.4, sz + 3, 0.135, 2), L("clPath", "#d8d0c0"));
      const hw = L("clHouse", "#f2e2a8"), trim = L("clTrim", "#fbf8f0"), roof = L("clRoof", "#b83a2e"), win = L("clWin", "#3a5a78"), door = L("clDoor", "#2f6a4a");
      b.add(boxGeo(sx - 5, 0, sz - 14, sx + 5, 6.2, sz - 6, 4), hw);
      { const r = new THREE.CylinderGeometry(5.0, 5.0, 10.8, 3); r.rotateZ(Math.PI / 2); r.rotateX(-Math.PI / 2); r.scale(1, 0.46, 1.0); r.translate(sx, 6.2 + 5.0 * 0.23, sz - 10); b.add(r, roof); }
      b.add(boxGeo(sx - 5.2, 6.1, sz - 14.2, sx + 5.2, 6.3, sz - 5.8, 2), trim);
      b.add(boxGeo(sx - 0.6, 0.5, sz - 6.02, sx + 0.6, 2.7, sz - 5.95, 1), door);
      for (const wx of [-3.6, 2.0]) { b.add(boxGeo(sx + wx, 1.1, sz - 6.03, sx + wx + 1.6, 2.6, sz - 5.95, 1), win); b.add(boxGeo(sx + wx - 0.12, 1.0, sz - 6.06, sx + wx + 1.72, 1.1, sz - 5.9, 1), trim); }
      for (const wx of [-3.8, -0.6, 2.6]) { b.add(boxGeo(sx + wx, 3.8, sz - 6.03, sx + wx + 1.2, 5.3, sz - 5.95, 1), win); b.add(boxGeo(sx + wx - 0.1, 3.7, sz - 6.06, sx + wx + 1.3, 3.8, sz - 5.9, 1), trim); }
      for (const wz of [-12.6, -9.0]) for (const s of [-1, 1]) { b.add(boxGeo(sx + s * 5 - 0.04, 1.2, sz + wz, sx + s * 5 + 0.04, 2.6, sz + wz + 1.4, 1), win); b.add(boxGeo(sx + s * 5 - 0.04, 3.8, sz + wz, sx + s * 5 + 0.04, 5.2, sz + wz + 1.4, 1), win); }
      b.add(boxGeo(sx - 4.2, 0, sz - 6, sx + 4.2, 0.5, sz - 3.4, 2), L("clPorch", "#b8a688")); for (let i = 0; i < 3; i++) b.add(boxGeo(sx - 1, 0, sz - 3.4 + i * 0.25, sx + 1, 0.5 - (i + 1) * 0.16, sz - 3.15 + i * 0.25, 1), L("clStep", "#a89678"));
      b.add(boxGeo(sx - 4.4, 3.0, sz - 6, sx + 4.4, 3.16, sz - 3.2, 2), roof);
      for (const px of [-4.0, -1.3, 1.3, 4.0]) b.add(boxGeo(sx + px - 0.09, 0.5, sz - 3.6, sx + px + 0.09, 3.0, sz - 3.42, 1), trim);
      b.add(boxGeo(sx - 4.0, 1.25, sz - 3.55, sx - 1.3, 1.32, sz - 3.45, 1), trim); b.add(boxGeo(sx + 1.3, 1.25, sz - 3.55, sx + 4.0, 1.32, sz - 3.45, 1), trim);
      b.add(boxGeo(sx + 2.6, 6.6, sz - 11.2, sx + 3.4, 9.0, sz - 10.4, 1), L("clChim", "#8a3a2a"));
      // picket fence along z 2.6 (gap x -1..1)
      const pick = L("clPick", "#fbf8f0");
      for (const [a, c] of [[-10, -1], [1, 10]]) { b.add(boxGeo(sx + a, 0.45, sz + 2.56, sx + c, 0.53, sz + 2.62, 4), pick); b.add(boxGeo(sx + a, 0.75, sz + 2.56, sx + c, 0.83, sz + 2.62, 4), pick);
        for (let x = a; x <= c; x += 0.32) b.add(boxGeo(sx + x - 0.04, 0.1, sz + 2.62, sx + x + 0.04, 1.0, sz + 2.68, 1), pick); }
      // garden table (top y 0.76) + two chairs
      const tbl = L("clTbl", "#b08050"); b.add(boxGeo(sx + 6.2, 0.70, sz - 1.6, sx + 7.8, 0.76, sz - 0.4, 1), tbl);
      for (const dx of [6.35, 7.65]) for (const dz of [-1.45, -0.55]) b.add(boxGeo(sx + dx - 0.04, 0.12, sz + dz - 0.04, sx + dx + 0.04, 0.70, sz + dz + 0.04, 1), tbl);
      // neighbour bungalows north of the street
      const wallC = ["#9ac0d8", "#e8b8a0", "#c8d8a8", "#e8e0c8", "#d0a8c8"], roofC = ["#4a4a58", "#6a3a2a", "#2f4a6a", "#5a5a3a", "#7a2a2a"];
      const bung = (x, k) => { const w = 4.5, z0 = -13, z1 = -5; b.add(quadUp(sx + x - 6.4, sx + x + 6.4, sz - 18, sz + 2.9, 0.12, 4), lawn);
        b.add(boxGeo(sx + x - w, 0, sz + z0, sx + x + w, 3.2, sz + z1, 2), L("clB" + k, wallC[k]));
        { const r = new THREE.CylinderGeometry(4.6, 4.6, 9.6, 3); r.rotateZ(Math.PI / 2); r.rotateX(-Math.PI / 2); r.scale(1, 0.42, 1.0); r.translate(sx + x, 3.2 + 4.6 * 0.21, sz - 9); b.add(r, L("clBR" + k, roofC[k])); }
        b.add(boxGeo(sx + x - 0.5, 0, sz + z1 - 0.02, sx + x + 0.5, 2.1, sz + z1 + 0.05, 1), door);
        for (const wx of [-3.2, 1.6]) b.add(boxGeo(sx + x + wx, 1.0, sz + z1 - 0.02, sx + x + wx + 1.5, 2.2, sz + z1 + 0.05, 1), win); };
      [-32, -18, 20, 34, 50].forEach((x, k) => bung(x, k));
      // south side: shops + the red brick fire hall (fronts face -z at z 17)
      const shop = (x0, x1, h, col, k) => { b.add(boxGeo(sx + x0, 0, sz + 17, sx + x1, h, sz + 29, 3), L("clS" + k, col)); b.add(boxGeo(sx + x0, h, sz + 16.9, sx + x1, h + 1.2, sz + 17.2, 2), L("clS" + k, col));
        b.add(boxGeo(sx + x0, h + 1.2, sz + 16.8, sx + x1, h + 1.35, sz + 17.3, 2), trim);
        const w = x1 - x0, dx = sx + x0 + w * 0.5; b.add(boxGeo(dx - 0.6, 0.17, sz + 16.95, dx + 0.6, 2.4, sz + 17.02, 1), L("clSD", "#5a3a22"));
        for (const wx of [x0 + 0.8, x1 - 0.8 - Math.min(2.6, w * 0.3)]) b.add(boxGeo(sx + wx, 0.8, sz + 16.95, sx + wx + Math.min(2.6, w * 0.3), 2.5, sz + 17.02, 1), win);
        b.add(boxGeo(sx + x0 + 0.2, 2.75, sz + 14.6, sx + x1 - 0.2, 2.85, sz + 17, 2), L("clAwn" + (k % 3), ["#c8303a", "#3a7a4a", "#2a4a8a"][k % 3])); };
      shop(-40, -26, 4.4, "#d8a860", 0); shop(-24, -12, 4.0, "#7aa0b8", 1); shop(-10, 8, 4.8, "#e8d8b0", 2); shop(32, 44, 4.2, "#8a5a7a", 3); shop(46, 60, 4.0, "#6a9a6a", 4);
      { const brick = lam("clBrick", () => ({ map: GT.plasterTex("clBrick", "#a8402e") })), x0 = 14, x1 = 28;
        b.add(boxGeo(sx + x0, 0, sz + 17, sx + x1, 6.4, sz + 29, 3), brick); b.add(boxGeo(sx + x0 - 0.1, 6.4, sz + 16.9, sx + x1 + 0.1, 6.7, sz + 29.1, 2), trim);
        for (const gx of [15.2, 21.6]) { b.add(boxGeo(sx + gx, 0.14, sz + 16.94, sx + gx + 5.2, 4.2, sz + 17.0, 1), L("clGarage", "#e8e4dc")); for (let r = 0; r < 6; r++) b.add(boxGeo(sx + gx, 0.5 + r * 0.62, sz + 16.92, sx + gx + 5.2, 0.54 + r * 0.62, sz + 16.95, 1), L("clGarL", "#b8b4ac")); }
        b.add(boxGeo(sx + x0 + 5, 7.0, sz + 22, sx + x0 + 7, 9.8, sz + 24, 1), brick); }
      // telephone poles along the south sidewalk, street lamps along the north one
      const post = L("clPost", "#6a4a2a"), lampM = L("clLamp", "#3a3a40");
      for (let x = -84; x <= 84; x += 21) { b.add(cyl(0.12, 0.15, 8, 6, sx + x, 4, sz + 16.7), post); b.add(boxGeo(sx + x - 1.2, 7.2, sz + 16.6, sx + x + 1.2, 7.35, sz + 16.8, 1), post); }
      for (let x = 200; x <= 880; x += 40) { b.add(cyl(0.12, 0.15, 8, 6, sx + x, 4, sz + 16.5), post); b.add(boxGeo(sx + x - 1.2, 7.2, sz + 16.4, sx + x + 1.2, 7.35, sz + 16.6, 1), post); }
      for (let x = -80; x <= 80; x += 24) if (Math.abs(x) > 12) { b.add(cyl(0.06, 0.08, 4.4, 6, sx + x + 3, 2.2, sz + 3.4), lampM); b.add(boxGeo(sx + x + 2.7, 4.4, sz + 3.1, sx + x + 3.3, 4.6, sz + 3.7, 1), L("clLampH", "#f4ecc8")); }
      // grain elevator (red, the prairie skyline) + annex, water tower
      { const red = L("clElev", "#b8382e"), gx = sx - 78, gz = sz - 36;
        b.add(boxGeo(gx - 5, 0, gz - 5, gx + 5, 22, gz + 5, 3), red);
        { const r = new THREE.CylinderGeometry(3.6, 3.6, 10.6, 3); r.rotateZ(Math.PI / 2); r.rotateX(-Math.PI / 2); r.scale(1, 0.5, 1.0); r.translate(gx, 22 + 1.8, gz); b.add(r, L("clElevR", "#6a6a72")); }
        b.add(boxGeo(gx - 2.2, 22, gz - 2.2, gx + 2.2, 28, gz + 2.2, 2), red); b.add(boxGeo(gx - 2.5, 28, gz - 2.5, gx + 2.5, 29, gz + 2.5, 1), L("clElevR", "#6a6a72"));
        b.add(boxGeo(gx + 5, 0, gz - 4, gx + 14, 9, gz + 4, 2), red); b.add(boxGeo(gx - 5.1, 18.5, gz + 4.9, gx + 5.1, 20.5, gz + 5.15, 1), L("clElevW", "#f4efe4")); }
      { const wt = L("clTower", "#c8ccd0"), tx = sx + 90, tz = sz - 44; for (const [a, c] of [[-2, -2], [2, -2], [-2, 2], [2, 2]]) b.add(cyl(0.15, 0.2, 16, 6, tx + a, 8, tz + c), wt);
        b.add(cyl(4.2, 4.2, 5, 18, tx, 18.5, tz), wt); { const c = new THREE.ConeGeometry(4.5, 2.2, 18); c.translate(tx, 22.1, tz); b.add(c, L("clTowerR", "#8a9098")); } }
      // box truck parked on the north shoulder of the highway (cab at +x)
      { const boxM = L("clTruckBox", "#f2f0ea"), cabM = L("clTruckCab", "#2f6ab0"), tyre = L("clTyre", "#222226"), glass = L("clGlass", "#3a5468"), X = sx + 200, Z = sz + 3.6;
        b.add(boxGeo(X, 0.9, Z, X + 5.6, 3.5, Z + 2.4, 2), boxM); b.add(boxGeo(X + 5.7, 0.8, Z + 0.1, X + 8.0, 2.8, Z + 2.3, 1), cabM);
        b.add(boxGeo(X + 7.4, 1.8, Z + 0.05, X + 8.02, 2.6, Z + 2.35, 1), glass); b.add(boxGeo(X + 6.0, 1.8, Z + 0.06, X + 7.2, 2.5, Z + 0.1, 1), glass); b.add(boxGeo(X, 0.5, Z + 0.2, X + 8, 0.9, Z + 2.2, 1), L("clChas", "#3a3a40"));
        for (const x of [1.0, 4.4, 7.0]) for (const z of [0.05, 2.35]) b.add(cyl(0.45, 0.45, 0.28, 12, X + x, 0.59, Z + z, Math.PI / 2), tyre); }
      // trees around the town + shelterbelts along the fields
      const bark = L("clBark", "#5a4232"), leaf = [L("clLeaf0", "#5a8a3a"), L("clLeaf1", "#6e9a42"), L("clLeaf2", "#4a7a34")];
      const tree = (x, z, s, k) => { b.add(cyl(0.25 * s, 0.38 * s, 3.0 * s, 7, sx + x, 1.5 * s, sz + z), bark);
        for (let q = 0; q < 5; q++) { const c = new THREE.IcosahedronGeometry(1.7 * s, 1); c.scale(1.2, 0.9, 1.2); c.translate(sx + x + Math.cos(q * 1.9 + k) * 1.4 * s, (3.7 + (q % 3) * 0.7) * s, sz + z + Math.sin(q * 1.9 + k) * 1.2 * s); b.add(c, leaf[(k + q) % 3]); } };
      for (const [x, z, s] of [[-8.5, -16, 1.2], [8.5, -17, 1.1], [-25, -16, 1.0], [27, -15, 1.1], [42, -16, 1.0], [-40, -12, 1.2], [58, -12, 1.0], [-10.5, 1.5, 0.8]]) tree(x, z, s, Math.floor(hh(x, 5) * 3));
      for (let x = -260; x < 880; x += 9) { tree(x, -58 - hh(x, 2) * 4, 0.9 + hh(x, 3) * 0.4, Math.floor(hh(x, 4) * 3)); if (x > 120 || x < -110) tree(x, 34 + hh(x, 6) * 4, 0.9 + hh(x, 7) * 0.4, Math.floor(hh(x, 8) * 3)); }
      // low far hills (prairie)
      for (let i = 0; i < 12; i++) { const m = new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2); const a = (i / 12) * Math.PI * 2; m.scale(420 + (i % 3) * 90, 40 + (i % 4) * 16, 300); m.translate(sx + 300 + Math.cos(a) * 1300, -2, sz + Math.sin(a) * 1100); b.add(m, L("clHill" + (i % 3), ["#9aaa5a", "#b8b064", "#8a9a52"][i % 3])); }
    }
    // ---- SHREK (Shrek the sheep, x -11000 z 90000, beyond the global grass): New Zealand high country (Bendigo Station, Otago style).
    //      Golden tussock y 0.10 (x/z +-1500, to z +1600 under the sea edge). CAVE: rock outcrop around x -25 z -32 (cliff ~10 m), dark cave mouth
    //      facing +z at x -25 z -23.9 (half-disc r 2.6 x 2.9), boulders either side. FARM: paddock lawn x 10..70 z -30..20 (y 0.12), gravel yard
    //      x 24..56 z -6..10 (y 0.135), WOOLSHED x 28..52 z -22..-8 (walls 4.2, rust roof, open door x 37..43 at z -8), sheep pen x 54..66 z -8..6,
    //      shearing STAGE x 32..40 z 0..6 (top y 0.5) with two light stands at x 31 / 41 z 6.6, big outdoor SCREEN frame x 12..24 (y 2..9) at z 16,
    //      insert TABLE x 45..47.4 z 3.4..4.6 (top y 0.8), farmhouse x 60..72 z -36..-26, pine shelterbelt z -44. Snowy ranges at z -650..-900.
    //      PARLIAMENT at local x 400: the Beehive (round, 10 floors, r 19.5, top y ~41) at x 400 z 0, steps z 19.5..24 (top y 0.9), forecourt paving
    //      x 370..430 z 24..90 (y 0.12), lawn x 330..490 z -50..130 (y 0.11), stone Parliament House x 432..500 z -24..18 (h 18).
    //      SEA to +z from z 1600 (water y -0.3, added to buildWater); ICEBERG at local [0, 0, 3200]: flat snow top x -6..6 z -4..4 at y 4.0.
    {
      const [sx, , sz] = SHREK, L = (k, c) => lam(k, () => ({ color: c }));
      b.add(quadUp(sx - 1500, sx + 1500, sz - 1500, sz + 1600, 0.10, 60), lam("shTuss", () => ({ map: GT.fieldTex("shTuss", "#bfae62") })));
      b.add(quadUp(sx + 10, sx + 70, sz - 30, sz + 20, 0.12, 8), lam("shLawn", () => ({ map: GT.fieldTex("shLawn", "#86ac4e") })));
      b.add(quadUp(sx + 24, sx + 56, sz - 6, sz + 10, 0.135, 6), lam("shYard", () => ({ map: PT.gravelTex() })));
      // tussock clumps (avoid the farm and the cave front)
      const tus = [L("shTu0", "#c8b066"), L("shTu1", "#a8984e"), L("shTu2", "#d4bc74")];
      for (let i = 0; i < 900; i++) { const x = (hh(i, 11) - 0.5) * 360, z = (hh(i, 12) - 0.5) * 300 - 20;
        if (x > 6 && x < 74 && z > -34 && z < 24) continue; if (x > -36 && x < -14 && z > -26 && z < 4) continue; if (Math.abs(x) < 9 && z > -6) continue;
        const s = 0.5 + hh(i, 13) * 0.7, c = new THREE.ConeGeometry(0.45 * s, 0.9 * s, 6); c.translate(sx + x, 0.1 + 0.45 * s, sz + z); b.add(c, tus[i % 3]); }
      // CAVE outcrop
      const rock = [L("shRock0", "#8c8678"), L("shRock1", "#7a7468"), L("shRock2", "#9a9486")];
      const boulder = (x, y, z, ax, ay, az, k) => { const g = new THREE.IcosahedronGeometry(1, 1); g.scale(ax, ay, az); g.rotateY(k * 1.3); g.translate(sx + x, y, sz + z); b.add(g, rock[k % 3]); };
      boulder(-25, 4, -32, 14, 9.5, 8.1, 0); boulder(-36, 2.5, -30, 7, 5.5, 6, 1); boulder(-14, 2.2, -30, 6.5, 5, 6, 2); boulder(-25, 10, -36, 10, 6, 7, 1);
      boulder(-30.4, 0.9, -24.2, 2.0, 1.7, 1.6, 2); boulder(-19.8, 0.8, -24.3, 1.8, 1.5, 1.5, 0); boulder(-40, 1.0, -22, 2.4, 1.6, 2.0, 0); boulder(-9, 0.7, -23, 1.6, 1.1, 1.4, 1);
      for (let i = 0; i < 14; i++) boulder(-60 + i * 9 + hh(i, 2) * 4, 0.3, -20 - hh(i, 3) * 30, 0.8 + hh(i, 4), 0.6 + hh(i, 5) * 0.6, 0.8 + hh(i, 6), i);
      { const m = new THREE.CircleGeometry(1, 28, 0, Math.PI); m.scale(2.6, 2.9, 1); m.translate(sx - 25, 0.1, sz - 23.9); b.add(m, L("shCave", "#141218"));
        const m2 = new THREE.CircleGeometry(1, 28, 0, Math.PI); m2.scale(2.2, 2.5, 1); m2.translate(sx - 25, 0.1, sz - 23.85); b.add(m2, L("shCave2", "#08070a")); }
      // hills behind the cave + snowy ranges
      for (let i = 0; i < 7; i++) { const m = new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2); m.scale(70 + (i % 3) * 30, 18 + (i % 4) * 8, 50); m.translate(sx - 220 + i * 75, -1, sz - 120 - (i % 2) * 40); b.add(m, L("shHill" + (i % 3), ["#b0a05a", "#9e9050", "#c2b068"][i % 3])); }
      for (let i = 0; i < 11; i++) { const x = -900 + i * 180 + hh(i, 7) * 60, z = -760 - hh(i, 8) * 220, r = 260 + hh(i, 9) * 120, h = 170 + hh(i, 10) * 110;
        const c = new THREE.ConeGeometry(r, h, 9); c.translate(sx + x, h / 2 - 2, sz + z); b.add(c, L("shMtn" + (i % 2), ["#7a7688", "#6a6878"][i % 2]));
        const s = new THREE.ConeGeometry(r * 0.36, h * 0.36, 9); s.translate(sx + x, h - h * 0.18 - 1.5, sz + z); b.add(s, L("shSnow", "#f4f6fa")); }
      for (let i = 0; i < 8; i++) { const a = -0.6 + i * 0.45, d = 1100; const c = new THREE.ConeGeometry(320, 160, 9); c.translate(sx + (i % 2 ? 1 : -1) * (1150 + hh(i, 3) * 200), 78, sz - 300 + i * 120); b.add(c, L("shMtn1", "#6a6878")); }
      // WOOLSHED
      const wood = lam("shWood", () => ({ map: GT.plasterTex("shWood", "#a88a64") })), rust = L("shRust", "#a8482e"), trim = L("shTrim", "#f2ede2"), dark = L("shDark", "#2a2218");
      b.add(boxGeo(sx + 28, 0, sz - 22, sx + 52, 4.2, sz - 8, 3), wood);
      { const r = new THREE.CylinderGeometry(8.4, 8.4, 25.2, 3); r.rotateZ(Math.PI / 2); r.rotateX(-Math.PI / 2); r.scale(1, 0.34, 1.0); r.translate(sx + 40, 4.2 + 8.4 * 0.17, sz - 15); b.add(r, rust); }
      b.add(boxGeo(sx + 37, 0.12, sz - 8.06, sx + 43, 3.4, sz - 7.95, 1), dark); b.add(boxGeo(sx + 36.7, 3.4, sz - 8.1, sx + 43.3, 3.6, sz - 7.9, 1), trim);
      for (const wx of [30, 46.5]) b.add(boxGeo(sx + wx, 1.6, sz - 8.05, sx + wx + 3, 3.0, sz - 7.95, 1), L("shWin", "#2e3a46"));
      b.add(boxGeo(sx + 28, 0.12, sz - 8.2, sx + 52, 0.4, sz - 7.9, 2), trim);
      // sheep pen (post + 2 rails), gate gap at x 54 z -2..1
      const post = L("shPost", "#6a4e32"), rail = L("shRail", "#9a7a52");
      const fence = (x0, z0, x1, z1) => { const n = Math.max(1, Math.round(Math.hypot(x1 - x0, z1 - z0) / 2)); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, z = z0 + (z1 - z0) * i / n; b.add(boxGeo(sx + x - 0.07, 0.1, sz + z - 0.07, sx + x + 0.07, 1.2, sz + z + 0.07, 1), post); }
        for (const y of [0.55, 1.0]) { if (x0 === x1) b.add(boxGeo(sx + x0 - 0.03, y, sz + Math.min(z0, z1), sx + x0 + 0.03, y + 0.1, sz + Math.max(z0, z1), 2), rail); else b.add(boxGeo(sx + Math.min(x0, x1), y, sz + z0 - 0.03, sx + Math.max(x0, x1), y + 0.1, sz + z0 + 0.03, 2), rail); } };
      fence(54, -8, 66, -8); fence(54, 6, 66, 6); fence(66, -8, 66, 6); fence(54, -8, 54, -2); fence(54, 1, 54, 6);
      // shearing stage + light stands
      b.add(boxGeo(sx + 32, 0, sz + 0, sx + 40, 0.5, sz + 6, 2), lam("shStage", () => ({ map: planksHD() })));
      b.add(boxGeo(sx + 31.9, 0.44, sz - 0.1, sx + 40.1, 0.52, sz + 6.1, 2), L("shStageT", "#8a6a44"));
      for (const lx of [31, 41]) { b.add(cyl(0.05, 0.05, 3.2, 6, sx + lx, 1.6, sz + 6.6), L("shStand", "#2a2a30")); for (let k = 0; k < 3; k++) { const a = k * 2.1; b.add(beam(V(sx + lx, 0.9, sz + 6.6), V(sx + lx + Math.cos(a) * 0.6, 0.1, sz + 6.6 + Math.sin(a) * 0.6), 0.03, 0.03), L("shStand", "#2a2a30")); }
        b.add(boxGeo(sx + lx - 0.35, 3.0, sz + 6.3, sx + lx + 0.35, 3.6, sz + 6.9, 1), L("shStand", "#2a2a30")); b.add(boxGeo(sx + lx - 0.28, 3.06, sz + 6.26, sx + lx + 0.28, 3.54, sz + 6.3, 1), L("shLampF", "#fff6d0")); }
      // big outdoor screen frame (screen card in the story at z 16.25, normal +z)
      b.add(boxGeo(sx + 11.6, 1.6, sz + 15.6, sx + 24.4, 9.4, sz + 16.2, 1), L("shScr", "#1a1a20")); for (const px of [13, 23]) b.add(boxGeo(sx + px - 0.2, 0, sz + 15.7, sx + px + 0.2, 1.7, sz + 16.1, 1), L("shScr", "#1a1a20"));
      // insert table
      { const t = L("shTbl", "#a8784a"); b.add(boxGeo(sx + 45, 0.74, sz + 3.4, sx + 47.4, 0.8, sz + 4.6, 1), t); for (const dx of [45.15, 47.25]) for (const dz of [3.55, 4.45]) b.add(boxGeo(sx + dx - 0.04, 0.12, sz + dz - 0.04, sx + dx + 0.04, 0.74, sz + dz + 0.04, 1), t); }
      // farmhouse
      b.add(boxGeo(sx + 60, 0, sz - 36, sx + 72, 3.4, sz - 26, 2), L("shHouse", "#f2efe6"));
      { const r = new THREE.CylinderGeometry(6.0, 6.0, 12.6, 3); r.rotateZ(Math.PI / 2); r.rotateX(-Math.PI / 2); r.scale(1, 0.4, 1.0); r.translate(sx + 66, 3.4 + 1.2, sz - 31); b.add(r, L("shHRoof", "#b83a2e")); }
      for (const wx of [61.5, 68.5]) b.add(boxGeo(sx + wx, 1.2, sz - 26.05, sx + wx + 1.6, 2.4, sz - 25.95, 1), L("shWin", "#2e3a46"));
      // pine shelterbelt + a few willows
      const pine = [L("shPine0", "#2f4f36"), L("shPine1", "#3a5a3e")], bark = L("shBark", "#5a4232");
      for (let x = 0; x < 110; x += 4.5) { const s = 0.9 + hh(x, 3) * 0.5; b.add(cyl(0.2, 0.3, 2 * s, 6, sx + x, s, sz - 46), bark); for (let q = 0; q < 3; q++) { const c = new THREE.ConeGeometry((2.4 - q * 0.6) * s, 3.2 * s, 8); c.translate(sx + x, (2.6 + q * 1.8) * s, sz - 46 + hh(x, 4)); b.add(c, pine[q % 2]); } }
      // PARLIAMENT (local x 400)
      { const X = sx + 400, Z = sz;
        b.add(quadUp(X - 70, X + 90, Z - 50, Z + 130, 0.11, 8), lam("shPLawn", () => ({ map: GT.fieldTex("shPLawn", "#6fa848") })));
        b.add(quadUp(X - 30, X + 30, Z + 24, Z + 90, 0.12, 6), L("shPave", "#c8c2b4"));
        const conc = L("shConc", "#ece6da"), glass = L("shGlass", "#3a4654"), bronze = L("shBronze", "#8a6a48");
        b.add(cyl(21, 21, 3, 40, X, 1.5, Z), conc);
        for (let f = 0; f < 10; f++) { const y = 3 + f * 3.6, r = 19.5 - f * 0.25; b.add(cyl(r - 0.6, r - 0.6, 3.6, 40, X, y + 1.8, Z), glass); b.add(cyl(r + 0.2, r + 0.2, 0.5, 40, X, y + 3.35, Z), conc);
          for (let k = 0; k < 48; k++) { const a = (k / 48) * Math.PI * 2; b.add(boxGeo(X + Math.cos(a) * r - 0.12, y, Z + Math.sin(a) * r - 0.12, X + Math.cos(a) * r + 0.12, y + 3.2, Z + Math.sin(a) * r + 0.12, 1), conc); } }
        { const c = new THREE.CylinderGeometry(6, 17.4, 5, 40); c.translate(X, 3 + 36 + 2.5, Z); b.add(c, bronze); b.add(cyl(5, 5, 1, 30, X, 44.5, Z), conc); }
        for (let i = 0; i < 4; i++) b.add(boxGeo(X - 14 - i * 0.2, 0, Z + 20.5 + i * 0.9, X + 14 + i * 0.2, 0.9 - i * 0.225, Z + 21.4 + i * 0.9, 2), L("shStep", "#d8d2c4"));
        const stone = lam("shPStone", () => ({ map: GT.plasterTex("shPStone", "#d8ccb0") }));
        b.add(boxGeo(X + 32, 0, Z - 24, X + 100, 18, Z + 18, 4), stone); b.add(boxGeo(X + 31.6, 17.6, Z - 24.4, X + 100.4, 19, Z + 18.4, 4), L("shPStoneD", "#c4b494"));
        for (let x = 36; x < 98; x += 4) for (const y of [3, 9.5]) b.add(boxGeo(X + x, y, Z + 17.95, X + x + 1.8, y + 4, Z + 18.05, 1), glass);
        for (const s of [-1, 1]) { b.add(cyl(0.08, 0.1, 14, 8, X + s * 26, 7, Z + 30), L("shPole", "#e8e8ea")); }
        for (let i = 0; i < 10; i++) { const tx = X - 60 + i * 13, tz = Z + 110 + (i % 2) * 6; b.add(cyl(0.3, 0.4, 3, 7, tx, 1.5, tz), bark); const c = new THREE.IcosahedronGeometry(2.6, 1); c.scale(1.2, 1, 1.2); c.translate(tx, 4.6, tz); b.add(c, L("shTree", "#4a7a3a")); } }
      // ICEBERG (local [0, 0, 3200]) in the sea
      { const X = sx, Z = sz + 3200, ice = [L("shIce0", "#eef7fc"), L("shIce1", "#d2e8f4"), L("shIce2", "#bcdcee")];
        const berg = (x, y, z, ax, ay, az, k) => { const g = new THREE.IcosahedronGeometry(1, 1); g.scale(ax, ay, az); g.rotateY(k * 0.9); g.translate(X + x, y, Z + z); b.add(g, ice[k % 3]); };
        b.add(boxGeo(X - 6.5, -1, Z - 4.5, X + 6.5, 4.0, Z + 4.5, 2), ice[0]);
        berg(0, 0.8, 0, 9.5, 3.2, 7.2, 1); berg(-8, 2.5, -2, 4, 3.6, 4.5, 2); berg(8.5, 2.2, 1, 3.8, 3.0, 4, 0); berg(-3, 4.0, -6.5, 4.5, 4.2, 2.4, 1); berg(5, 5.5, -5.5, 3, 6.5, 2.2, 2); berg(-6.5, 1.5, 5, 3, 2, 2.4, 0); berg(5.5, 1.2, 5.2, 3.2, 1.8, 2.2, 1);
        for (let i = 0; i < 6; i++) berg(-30 + i * 12 + hh(i, 1) * 6, 0, 18 + hh(i, 2) * 20, 1 + hh(i, 3), 0.6, 1 + hh(i, 4), i); }
    }

    // ---- MONK (the monkey selfie, x -11000 z 108000, beyond the global grass): Sulawesi rainforest camp + a city street with a courthouse.
    //      JUNGLE: floor y 0.10 (x/z +-1500), trail along x (z -1.5..1.5, y 0.14), clearing x -12..12 z -8..7 (y 0.12), fallen log along x (x -3..2, z -4,
    //      top y 0.9), tripod at x 1 z -2.2 (head y 1.32), camp table x 3.3..4.7 z 2.75..3.65 (top y 0.8), khaki tent x -9 z 4, mossy boulder x 7 z -5,
    //      tall rainforest trees + palms + ferns outside the clearing, green volcanic hills far to -z.
    //      CITY at local x 400: paving y 0.11 x 330..480 z -40..60, road z 10..20 (y 0.14), sidewalks z 4..10 / 20..26 (y 0.17); COURTHOUSE x 380..420
    //      z -30..-2 (h 18) on a podium top y 1.5 (z -6..-2), steps z -2..3, six columns at z -3.2 (x 385..415), door x 397..403; OFFICE x 432..462
    //      z -24..4 (h 26, glass bands); north row of buildings z 26..50. COURTROOM at local x 600 (BLEN-style: bench, dock, lectern).
    {
      const [sx, , sz] = MONK, L = (k, c) => lam(k, () => ({ color: c })), b2 = new Batch();
      b.add(quadUp(sx - 1500, sx + 1500, sz - 1500, sz + 1500, 0.10, 60), lam("mkFloor", () => ({ map: GT.fieldTex("mkFloor", "#4f7a34") })));
      b.add(quadUp(sx - 12, sx + 12, sz - 8, sz + 7, 0.12, 6), lam("mkClear", () => ({ map: GT.fieldTex("mkClear", "#8a7a4a") })));
      b.add(quadUp(sx - 90, sx + 90, sz - 1.5, sz + 1.5, 0.14, 30), lam("mkTrail", () => ({ map: GT.fieldTex("mkTrail", "#9a7a50") })));
      const bark = [L("mkBark0", "#5a4432"), L("mkBark1", "#6a5a46"), L("mkBark2", "#4a3a2c")], leaf = [L("mkLeaf0", "#2f6a2e"), L("mkLeaf1", "#3f7f34"), L("mkLeaf2", "#24562a"), L("mkLeaf3", "#4c8a3a")];
      const giant = (x, z, s, k) => { const h = (14 + hh(k, 1) * 8) * s; b.add(cyl(0.45 * s, 0.8 * s, h, 9, x, h / 2, z), bark[k % 3]);
        for (let q = 0; q < 3; q++) { const a = q * 2.1 + k; b.add(beam(V(x + Math.cos(a) * 1.6 * s, 0.1, z + Math.sin(a) * 1.6 * s), V(x, 2.6 * s, z), 0.35 * s, 0.35 * s), bark[k % 3]); }
        for (let q = 0; q < 6; q++) { const c = new THREE.IcosahedronGeometry(3.2 * s, 1); c.scale(1.3, 0.7, 1.3); c.translate(x + Math.cos(q * 1.7 + k) * 3.2 * s, h + (q % 3) * 1.1 * s - 0.5, z + Math.sin(q * 1.7 + k) * 3.0 * s); b.add(c, leaf[(k + q) % 4]); } };
      const palm = (x, z, s, k) => { const h = (5 + hh(k, 2) * 3) * s; b.add(beam(V(x, 0.1, z), V(x + 0.5 * s, h, z + 0.3 * s), 0.22 * s, 0.22 * s), bark[1]);
        for (let q = 0; q < 7; q++) { const a = (q / 7) * Math.PI * 2 + k; const c = new THREE.ConeGeometry(0.5 * s, 3.4 * s, 4); c.rotateZ(Math.PI / 2 + 0.5); c.rotateY(a); c.translate(x + 0.5 * s + Math.cos(a) * 1.5 * s, h - 0.4 * s, z + 0.3 * s - Math.sin(a) * 1.5 * s); b.add(c, leaf[(q + k) % 4]); } };
      const fern = (x, z, s, k) => { for (let q = 0; q < 5; q++) { const a = (q / 5) * Math.PI * 2 + k; const c = new THREE.ConeGeometry(0.28 * s, 1.6 * s, 4); c.rotateZ(Math.PI / 2 - 0.7); c.rotateY(a); c.translate(x + Math.cos(a) * 0.6 * s, 0.1 + 0.55 * s, z - Math.sin(a) * 0.6 * s); b.add(c, leaf[(q + k + 1) % 4]); } };
      const inC = (x, z, m = 0) => (x > -14 - m && x < 14 + m && z > -9 - m && z < 8 + m) || (Math.abs(z) < 3.2 + m && Math.abs(x) < 95);
      // ring of giants framing the clearing + deep forest
      for (const [x, z, s] of [[-16, -12, 1.1], [-5, -15, 1.0], [9, -14, 1.2], [18, -9, 1.0], [-19, 9, 0.9], [17, 10, 1.0], [2, 13, 1.1], [-8, 12, 0.9], [26, -4, 1.1], [-27, -5, 1.0], [30, 6, 0.9], [-30, 7, 1.1]]) giant(sx + x, sz + z, s, Math.round(x * 3 + z));
      let n = 0; for (let i = 0; n < 260 && i < 3000; i++) { const x = (hh(i, 41) - 0.5) * 260, z = (hh(i, 42) - 0.5) * 220; if (inC(x, z, 6)) continue; n++; giant(sx + x, sz + z, 0.8 + hh(i, 43) * 0.5, i); }
      n = 0; for (let i = 0; n < 90 && i < 3000; i++) { const x = (hh(i, 51) - 0.5) * 120, z = (hh(i, 52) - 0.5) * 90; if (inC(x, z, 1)) continue; n++; palm(sx + x, sz + z, 0.8 + hh(i, 53) * 0.5, i); }
      n = 0; for (let i = 0; n < 260 && i < 4000; i++) { const x = (hh(i, 61) - 0.5) * 120, z = (hh(i, 62) - 0.5) * 90; if (inC(x, z, -0.5)) continue; n++; fern(sx + x, sz + z, 0.7 + hh(i, 63) * 0.7, i); }
      for (const [x, z] of [[-11.5, -6.5], [11.5, -7], [-12, 5.5], [12.5, 6], [-6, -8], [8, -8.2], [-1, 7.2], [6, 7], [-13, 0], [13.5, -0.5]]) fern(sx + x, sz + z, 1.1, Math.round(x));
      // vines hanging from the giants near the clearing
      for (const [x, z] of [[-14, -10], [-4, -13.5], [8, -12.5], [16, -8], [-17, 8], [15, 9]]) for (let q = 0; q < 3; q++) b.add(cyl(0.04, 0.04, 9 - q * 2, 5, sx + x + q * 0.7, 9 + q, sz + z + 0.8), leaf[2]);
      // fallen log (top y 0.9) + mossy boulders
      b.add(cyl(0.4, 0.42, 5.2, 14, sx - 0.5, 0.5, sz - 4, 0, Math.PI / 2), bark[1]); for (const x of [-3.1, 2.1]) b.add(cyl(0.38, 0.38, 0.04, 14, sx + x, 0.5, sz - 4, 0, Math.PI / 2), L("mkWood", "#c8a070"));
      const moss = [L("mkRock0", "#6a7a5a"), L("mkRock1", "#5a6a4e")];
      const rock = (x, y, z, ax, ay, az, k) => { const g = new THREE.IcosahedronGeometry(1, 1); g.scale(ax, ay, az); g.rotateY(k); g.translate(sx + x, y, sz + z); b.add(g, moss[k % 2]); };
      rock(7, 0.5, -5, 1.8, 1.1, 1.5, 0); rock(-7.5, 0.3, -6, 1.2, 0.7, 1, 1); rock(10, 0.3, 4.5, 0.9, 0.6, 0.8, 1); rock(-11, 0.4, 2, 1.0, 0.8, 0.9, 0);
      // tripod (head at y 1.32) + camp table + tent
      const blk = L("mkTri", "#24242a"); for (let q = 0; q < 3; q++) { const a = q * 2.09 + 0.4; b.add(beam(V(sx + 1 + Math.cos(a) * 0.5, 0.12, sz - 2.2 + Math.sin(a) * 0.5), V(sx + 1, 1.25, sz - 2.2), 0.035, 0.035), blk); } b.add(cyl(0.06, 0.06, 0.08, 10, sx + 1, 1.28, sz - 2.2), blk);
      { const t = L("mkTbl", "#a8784a"); b.add(boxGeo(sx + 3.3, 0.74, sz + 2.75, sx + 4.7, 0.8, sz + 3.65, 1), t); for (const dx of [3.4, 4.6]) for (const dz of [2.85, 3.55]) b.add(boxGeo(sx + dx - 0.03, 0.12, sz + dz - 0.03, sx + dx + 0.03, 0.74, sz + dz + 0.03, 1), t); }
      { const c = new THREE.ConeGeometry(2.4, 2.4, 4); c.rotateY(Math.PI / 4); c.translate(sx - 9, 0.12 + 1.2, sz + 4); b.add(c, L("mkTent", "#b8a46a")); const d = new THREE.CircleGeometry(0.6, 3); d.translate(sx - 9, 0.12 + 0.6, sz + 4 + 1.72); b.add(d, L("mkTentD", "#3a3222")); }
      { const g = new THREE.BoxGeometry(0.6, 0.4, 0.4); g.translate(sx - 6.4, 0.32, sz + 3.2); b.add(g, L("mkBag", "#3a4a6a")); }
      // far volcanic hills
      for (let i = 0; i < 9; i++) { const x = -1000 + i * 250 + hh(i, 7) * 80, z = -600 - hh(i, 8) * 300, r = 220 + hh(i, 9) * 120, h = 120 + hh(i, 10) * 140; const c = new THREE.ConeGeometry(r, h, 10); c.translate(sx + x, h / 2 - 2, sz + z); b.add(c, L("mkVol" + (i % 2), ["#3e6a40", "#4a7a46"][i % 2])); }
      for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; const m = new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2); m.scale(300, 50 + (i % 3) * 20, 260); m.translate(sx + 200 + Math.cos(a) * 1100, -2, sz + Math.sin(a) * 1000); b.add(m, L("mkHill" + (i % 3), ["#3f6e3a", "#4c7e42", "#355e34"][i % 3])); }
      // ---- CITY at local x 400 (clear of the forest: inC only covers |x| < 95)
      { const X = sx + 400, Z = sz;
        b.add(quadUp(X - 70, X + 80, Z - 40, Z + 60, 0.11, 10), L("mkPave", "#c8c2b4"));
        b.add(quadUp(X - 70, X + 80, Z + 10, Z + 20, 0.14, 10), lam("mkRoad", () => ({ map: GT.plasterTex("mkRoad", "#4a4a50") })));
        for (let x = -66; x < 80; x += 6) b.add(boxGeo(X + x, 0.14, Z + 14.9, X + x + 3, 0.15, Z + 15.1, 1), L("mkLine", "#f2e6a0"));
        for (const [z0, z1] of [[4, 10], [20, 26]]) b.add(boxGeo(X - 70, 0, Z + z0, X + 80, 0.17, Z + z1, 4), L("mkSide", "#d8d2c6"));
        const stone = lam("mkStone", () => ({ map: GT.plasterTex("mkStone", "#e2d8c2") })), stoneD = L("mkStoneD", "#c8bca2"), glass = L("mkGlass", "#3a4e62"), door = L("mkDoor", "#3a2a1e");
        // courthouse
        b.add(boxGeo(X - 20, 0, Z - 30, X + 20, 18, Z - 6, 4), stone); b.add(boxGeo(X - 20.3, 17.6, Z - 30.3, X + 20.3, 18.6, Z - 5.7, 4), stoneD);
        b.add(boxGeo(X - 18, 0, Z - 6, X + 18, 1.5, Z - 2, 2), stoneD);
        for (let i = 0; i < 5; i++) b.add(boxGeo(X - 14 - i * 0.2, 0, Z - 2 + i * 1.0, X + 14 + i * 0.2, 1.5 - i * 0.3, Z - 1 + i * 1.0, 2), L("mkStep", "#ddd4c0"));
        for (let x = -15; x <= 15; x += 6) { b.add(cyl(0.7, 0.8, 11, 14, X + x, 1.5 + 5.5, Z - 3.2), stone); b.add(boxGeo(X + x - 0.95, 12.5, Z - 4.15, X + x + 0.95, 13, Z - 2.25, 1), stoneD); }
        b.add(boxGeo(X - 17.5, 13, Z - 6, X + 17.5, 14.6, Z - 2, 2), stoneD);
        { const s = new THREE.Shape([[-17.8, 0], [17.8, 0], [0, 4.4]].map(([x, y]) => new THREE.Vector2(x, y))); const g = new THREE.ExtrudeGeometry(s, { depth: 4.2, bevelEnabled: false }); g.translate(X, 14.6, Z - 6.1); b.add(g, stone); }
        b.add(boxGeo(X - 3, 1.5, Z - 6.07, X + 3, 7.5, Z - 5.95, 1), door);
        for (let x = -19; x <= 17; x += 3.2) { if (Math.abs(x + 0.8) < 16.5) continue; for (const y of [3, 9]) b.add(boxGeo(X + x, y, Z - 5.95, X + x + 1.6, y + 3.2, Z - 5.85, 1), glass); }
        for (const s of [-1, 1]) { b.add(cyl(0.08, 0.1, 12, 8, X + s * 22, 6, Z + 1.5), L("mkPole", "#e8e8ea")); b.add(boxGeo(X + s * 22, 9.4, Z + 1.48, X + s * 22 + 2.4, 11, Z + 1.52, 1), L("mkFlag", s > 0 ? "#2a4a8a" : "#c8303a")); }
        // office block
        b.add(boxGeo(X + 32, 0, Z - 24, X + 62, 26, Z + 4, 4), L("mkOff", "#b8c4cc")); for (let y = 2; y < 25; y += 3.2) b.add(boxGeo(X + 31.9, y, Z + 3.95, X + 62.1, y + 2, Z + 4.08, 1), glass);
        b.add(boxGeo(X + 44, 0.17, Z + 4.05, X + 50, 2.0, Z + 4.25, 1), L("mkOffD", "#2a3440"));
        b.add(boxGeo(X - 64, 0, Z - 26, X - 26, 14, Z - 4, 4), lam("mkBrick", () => ({ map: GT.plasterTex("mkBrick", "#b06a4a") }))); for (let x = -62; x < -28; x += 3) for (const y of [2.5, 6.5, 10.5]) b.add(boxGeo(X + x, y, Z - 3.95, X + x + 1.6, y + 2.4, Z - 3.85, 1), glass);
        // north row
        const cols = ["#d8b070", "#8aa8c0", "#c87a5a", "#e8e0d0", "#9a8ab0", "#7aa08a"];
        for (let i = 0; i < 9; i++) { const x0 = -68 + i * 16.5, h = 10 + hh(i, 3) * 22; b.add(boxGeo(X + x0, 0, Z + 26, X + x0 + 15.5, h, Z + 48, 4), L("mkRow" + (i % 6), cols[i % 6])); for (let y = 2.2; y < h - 2; y += 3.4) for (let x = 1.4; x < 14; x += 3) b.add(boxGeo(X + x0 + x, y, Z + 25.9, X + x0 + x + 1.4, y + 2.2, Z + 26.02, 1), glass); }
        // street trees + lamp posts on the south sidewalk (z 8.5)
        for (let x = -60; x <= 76; x += 14) { if (Math.abs(x) < 24) continue; b.add(cyl(0.18, 0.24, 3.4, 7, X + x, 1.8, Z + 8.5), bark[0]); const c = new THREE.IcosahedronGeometry(1.8, 1); c.translate(X + x, 4.6, Z + 8.5); b.add(c, leaf[1]); }
        for (let x = -50; x <= 70; x += 14) { b.add(cyl(0.07, 0.09, 5, 8, X + x + 7, 2.6, Z + 9.2), L("mkLamp", "#2a2c34")); b.add(boxGeo(X + x + 6.7, 5.0, Z + 8.9, X + x + 7.3, 5.4, Z + 9.5, 1), L("mkLampH", "#f2ecd0")); }
        for (let i = 0; i < 6; i++) { const m = new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2); m.scale(260, 70 + (i % 3) * 30, 200); m.translate(X - 700 + i * 280, -2, Z - 700 - (i % 2) * 150); b.add(m, L("mkHill" + (i % 3), ["#3f6e3a", "#4c7e42", "#355e34"][i % 3])); } }
      // ---- COURTROOM at local x 600
      { const X = sx + 600, Z = sz, y = 0.12, panel = lam("blPanel", () => ({ map: PT.panelTex() })), wood = L("mkCWood", "#6a4228"), green = L("mkCGreen", "#2f4a6a"), planks = lam("blPlanks", () => ({ map: planksHD() }));
        b.add(quadUp(X - 7, X + 7, Z - 6, Z + 8, y, 3), planks);
        b2.add(boxGeo(X - 7.3, 0, Z - 6.3, X + 7.3, 5, Z - 6, 2), panel); b2.add(boxGeo(X - 7.3, 0, Z - 6, X - 7, 5, Z + 8, 2), panel); b2.add(boxGeo(X + 7, 0, Z - 6, X + 7.3, 5, Z + 8, 2), panel);
        b2.add(boxGeo(X - 0.9, 3.0, Z - 5.99, X + 0.9, 4.3, Z - 5.95, 1), L("mkSeal", "#6a5232")); b2.add(boxGeo(X - 4, 2.2, Z - 5.99, X + 4, 2.3, Z - 5.95, 1), L("mkSeal", "#6a5232"));
        b.add(boxGeo(X - 4, y, Z - 6, X + 4, y + 0.7, Z - 3.2, 1), wood); b.add(boxGeo(X - 3.5, y + 0.7, Z - 3.6, X + 3.5, y + 1.9, Z - 3.2, 1), wood); b.add(boxGeo(X - 3.6, y + 1.9, Z - 3.7, X + 3.6, y + 2.0, Z - 3.1, 1), green);
        b.add(boxGeo(X - 0.5, y + 0.7, Z - 5.2, X + 0.5, y + 2.6, Z - 4.7, 1), L("mkThrone", "#3a1a22"));
        b.add(boxGeo(X + 3.2, y, Z - 0.6, X + 6.2, y + 0.4, Z + 1.8, 1), wood); for (const [a, c] of [[[3.2, -0.6], [6.2, -0.5]], [[3.2, 1.7], [6.2, 1.8]], [[3.2, -0.6], [3.3, 1.8]]]) b.add(boxGeo(X + a[0], y + 0.4, Z + a[1], X + c[0], y + 1.3, Z + c[1], 1), wood);
        b.add(boxGeo(X - 4.0, y, Z + 0.4, X - 3.0, y + 1.15, Z + 1.0, 1), wood); b.add(boxGeo(X - 4.1, y + 1.15, Z + 0.3, X - 2.9, y + 1.22, Z + 1.1, 1), green);
        for (let i = 0; i < 3; i++) b.add(boxGeo(X - 5, y, Z + 3.2 + i * 1.3, X + 2, y + 0.45, Z + 3.6 + i * 1.3, 1), wood); }
      b2.build(R, false, true);
    }
    // ---- BLEN (gold toilet "America", x -11000 z 63000, beyond the global grass): an English baroque palace + its Great Court.
    //      Grass y 0.10. Great Court gravel x -32..32 z 0..62 (y 0.12); drive x -5..5 z 62..140 (y 0.12); gate piers at x +-6.5 z 104
    //      (gate leaves are story cards), iron railings z 104 x +-7..+-60. Main block x -32..32 z -24..0 (h 16), portico steps x -12..12 z 0..3.4
    //      (top y 0.9), six columns z 2.4, front door x -1.6..1.6. Wings x +-32..+-42 z -24..50, corner pavilions x +-30..+-44 z 48..60.
    //      Bathroom (LOO) at local x 200: floor y 0.12 x 196.5..203.5 z -3.4..3; toilet (goldloo prop) at x 200 z -2.9; pipe stub there.
    //      Courtroom at local x -200, workshop at local x -120.
    {
      const [sx, , sz] = BLEN, L = (k, c) => lam(k, () => ({ color: c })), b2 = new Batch();
      const grass = lam("blGrass", () => ({ map: GT.fieldTex("blGrass", "#7aa64e") })), grav = lam("blGravel", () => ({ map: PT.gravelTex() }));
      b.add(quadUp(sx - 1500, sx + 1500, sz - 1500, sz + 1500, 0.10, 60), grass);
      b.add(quadUp(sx - 32, sx + 32, sz + 0, sz + 62, 0.12, 12), grav); b.add(quadUp(sx - 5, sx + 5, sz + 62, sz + 160, 0.12, 16), grav);
      const stone = lam("blStone", () => ({ map: GT.plasterTex("blStone", "#dcc08a") })), stoneD = L("blStoneD", "#c4a46c"), winM = L("blWin", "#2e3646"), roofM = L("blRoof", "#6a6e78"), doorM = L("blDoor", "#4a2e1e"), goldT = L("blGoldTrim", "#d8a838");
      // main block + attic + roof
      b.add(boxGeo(sx - 32, 0, sz - 24, sx + 32, 16, sz + 0, 4), stone); b.add(boxGeo(sx - 32.3, 15.6, sz - 24.3, sx + 32.3, 16.4, sz + 0.3, 4), stoneD);
      for (let x = -31.5; x <= 31.5; x += 1.0) b2.add(boxGeo(sx + x - 0.12, 16.4, sz + 0.05, sx + x + 0.12, 17.3, sz + 0.3, 1), stoneD);
      b.add(boxGeo(sx - 32.3, 17.3, sz - 0.1, sx + 32.3, 17.6, sz + 0.35, 4), stoneD);
      { const r = new THREE.CylinderGeometry(13, 13, 63, 3); r.rotateZ(Math.PI / 2); r.scale(1, 0.32, 1); r.translate(sx, 16.4 + 2.0, sz - 12); b.add(r, roofM); }
      for (const x of [-20, 20]) { b.add(boxGeo(sx + x - 4, 0, sz - 22, sx + x + 4, 22, sz - 14, 3), stone); const p = new THREE.ConeGeometry(5.8, 4, 4); p.rotateY(Math.PI / 4); p.translate(sx + x, 24, sz - 18); b.add(p, roofM); const s = new THREE.SphereGeometry(0.7, 10, 8); s.translate(sx + x, 26.4, sz - 18); b.add(s, goldT); }
      // windows on the main front (two rows) and the portico
      for (let x = -30; x <= 28; x += 3.4) { if (Math.abs(x + 0.9) < 12.5) continue; for (const y of [2.2, 8.2]) { b.add(boxGeo(sx + x, y, sz - 0.06, sx + x + 1.8, y + 3.6, sz + 0.06, 1), winM); b.add(boxGeo(sx + x - 0.2, y + 3.6, sz - 0.1, sx + x + 2.0, y + 4.0, sz + 0.12, 1), stoneD); } }
      for (const x of [-9.5, -5.6, 3.8, 7.7]) for (const y of [2.2, 8.2]) b.add(boxGeo(sx + x, y, sz - 0.06, sx + x + 1.8, y + 3.6, sz + 0.06, 1), winM);
      b.add(boxGeo(sx - 1.6, 0.9, sz - 0.06, sx + 1.6, 6.0, sz + 0.07, 1), doorM); b.add(boxGeo(sx - 2.0, 6.0, sz - 0.1, sx + 2.0, 6.6, sz + 0.12, 1), stoneD);
      for (let i = 0; i < 3; i++) b.add(boxGeo(sx - 12 - i * 0.4, 0, sz + 0, sx + 12 + i * 0.4, 0.9 - i * 0.3, sz + 3.4 + i * 0.5, 2), stoneD);
      for (let x = -10; x <= 10; x += 4) { b.add(cyl(0.62, 0.72, 11.6, 14, sx + x, 0.9 + 5.8, sz + 2.4), stone); b.add(boxGeo(sx + x - 0.85, 0.9, sz + 1.55, sx + x + 0.85, 1.3, sz + 3.25, 1), stoneD); b.add(boxGeo(sx + x - 0.85, 12.3, sz + 1.55, sx + x + 0.85, 12.7, sz + 3.25, 1), stoneD); }
      b.add(boxGeo(sx - 12, 12.7, sz - 0.1, sx + 12, 14.2, sz + 3.5, 2), stoneD);
      { const pts = [[-12.4, 0], [12.4, 0], [0, 4.2]]; const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))); const g = new THREE.ExtrudeGeometry(s, { depth: 3.6, bevelEnabled: false }); g.translate(sx, 14.2, sz - 0.1); b.add(g, stone); }
      for (const [x, y] of [[0, 18.6], [-12, 14.6], [12, 14.6]]) { const s = new THREE.SphereGeometry(0.6, 10, 8); s.translate(sx + x, y, sz + 1.8); b.add(s, goldT); b.add(cyl(0.3, 0.45, 0.8, 8, sx + x, y - 0.7, sz + 1.8), stoneD); }
      // wings enclosing the court + corner pavilions
      for (const sgn of [-1, 1]) { const xi = 32 * sgn, xo = 42 * sgn, x0 = Math.min(xi, xo), x1 = Math.max(xi, xo);
        b.add(boxGeo(sx + x0, 0, sz - 24, sx + x1, 10, sz + 48, 4), stone); b.add(boxGeo(sx + x0 - 0.3, 9.6, sz - 24, sx + x1 + 0.3, 10.4, sz + 48, 4), stoneD);
        { const r = new THREE.CylinderGeometry(6, 6, 72, 3); r.rotateX(Math.PI / 2); r.rotateZ(Math.PI / 2 * 0); r.scale(1, 1, 1); const g = new THREE.CylinderGeometry(5.6, 5.6, 72, 3); g.rotateX(Math.PI / 2); g.rotateZ(-Math.PI / 2); g.scale(1, 0.4, 1); g.translate(sx + (x0 + x1) / 2, 10.4 + 1.2, sz + 12); b.add(g, roofM); }
        const xf = sx + xi - 0.06 * sgn; for (let z = -2; z < 46; z += 3.2) for (const y of [1.8, 6.0]) { b.add(boxGeo(Math.min(xf, xf - 0.1 * sgn), y, sz + z, Math.max(xf, xf - 0.1 * sgn) + 0.12, y + 2.8, sz + z + 1.6, 1), winM); }
        for (let z = 2; z < 46; z += 3.2) b.add(cyl(0.35, 0.4, 8.6, 10, sx + xi - 1.2 * sgn, 4.3, sz + z + 0.8 + 1.6), stone);
        b.add(boxGeo(sx + Math.min(30 * sgn, 44 * sgn), 0, sz + 48, sx + Math.max(30 * sgn, 44 * sgn), 15, sz + 60, 3), stone);
        const p = new THREE.ConeGeometry(10, 4.5, 4); p.rotateY(Math.PI / 4); p.scale(1, 1, 0.86); p.translate(sx + 37 * sgn, 17.25, sz + 54); b.add(p, roofM);
        for (const y of [2.0, 7.5]) for (const z of [49.5, 53.2, 56.9]) b.add(boxGeo(sx + 30 * sgn - 0.06, y, sz + z, sx + 30 * sgn + 0.06, y + 3.2, sz + z + 1.6, 1), winM);
        for (const y of [2.0, 7.5]) for (const x of [32.5, 36.2, 39.9]) b.add(boxGeo(sx + (sgn > 0 ? x : -x - 1.6), y, sz + 59.94, sx + (sgn > 0 ? x + 1.6 : -x), y + 3.2, sz + 60.06, 1), winM); }
      // drive: lawn borders, clipped cones, urns; gate piers + iron railings at z 104
      const hedge = L("blHedge", "#3f6e34"), iron = L("blIron", "#23252c");
      for (let z = 66; z <= 100; z += 6) for (const x of [-8, 8]) { const c = new THREE.ConeGeometry(0.9, 2.6, 10); c.translate(sx + x, 1.4, sz + z); b.add(c, hedge); }
      for (const x of [-6.5, 6.5]) { b.add(boxGeo(sx + x - 0.8, 0, sz + 103.2, sx + x + 0.8, 4.4, sz + 104.8, 1), stoneD); b.add(boxGeo(sx + x - 1.0, 4.4, sz + 103.0, sx + x + 1.0, 4.8, sz + 105.0, 1), stone); const s = new THREE.SphereGeometry(0.6, 12, 8); s.translate(sx + x, 5.4, sz + 104); b.add(s, goldT); }
      for (const sgn of [-1, 1]) { for (let x = 7.4; x <= 60; x += 0.22) b2.add(boxGeo(sx + sgn * x - 0.03, 0.1, sz + 103.97, sx + sgn * x + 0.03, 2.0, sz + 104.03, 1), iron);
        for (const y of [0.4, 1.8]) b2.add(boxGeo(sx + Math.min(sgn * 7.3, sgn * 60), y, sz + 103.95, sx + Math.max(sgn * 7.3, sgn * 60), y + 0.06, sz + 104.05, 1), iron); }
      // trees: avenue along the drive beyond the gate, clumps around the park, hills far away
      const bark = L("blBark", "#5a4232"), leafM = ["#4a7a36", "#5a8a3a", "#3a6a34"].map((c, i) => L("blLeaf" + i, c));
      const oak = (x, z, s, kk) => { b.add(cyl(0.3 * s, 0.45 * s, 4 * s, 7, x, 2 * s, z), bark); for (let q = 0; q < 5; q++) { const c = new THREE.IcosahedronGeometry(2.3 * s, 1); c.scale(1.2, 0.85, 1.2); c.translate(x + Math.cos(q * 1.9 + kk) * 2 * s, (5.2 + (q % 3) * 0.8) * s, z + Math.sin(q * 1.9 + kk) * 1.8 * s); b.add(c, leafM[(kk + q) % 3]); } };
      for (let z = 112; z <= 300; z += 12) for (const x of [-11, 11]) oak(sx + x, sz + z, 1.0, (z / 12) % 3);
      let n = 0; for (let i = 0; n < 220 && i < 3000; i++) { const x = -400 + hh(i, 81) * 800, z = -260 + hh(i, 82) * 600; if (x > -60 && x < 60 && z > -40 && z < 125) continue; if (Math.abs(x) < 16 && z > 100) continue; if (x > 150 && x < 250 && z > -20 && z < 20) continue; if (x > -250 && x < -90 && z > -20 && z < 20) continue; n++; oak(sx + x, sz + z, 0.9 + hh(i, 83) * 0.6, i % 3); }
      for (let i = 0; i < 8; i++) { const m = new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2); m.scale(320 + (i % 3) * 90, 60 + (i % 4) * 25, 220); m.translate(sx - 900 + i * 260, -2, sz - 800 - (i % 2) * 120); b.add(m, L("blHill" + (i % 3), ["#5a8a4a", "#6a9a52", "#4a7a44"][i % 3])); }
      // ---- LOO: the bathroom at local x 200 (walls cast no shadows so the sun lights the room; no ceiling)
      { const X = sx + 200, Z = sz, y = 0.12, wallP = lam("blWallP", () => ({ map: PT.wallpaperRed() })), panel = lam("blPanel", () => ({ map: PT.panelTex() })), floorM = lam("blFloor", () => ({ map: marbleTex() }));
        b.add(quadUp(X - 3.5, X + 3.5, Z - 3.4, Z + 3, y, 3), floorM);
        b2.add(boxGeo(X - 3.8, 0, Z - 3.7, X + 3.8, 4.2, Z - 3.4, 2), wallP); b2.add(boxGeo(X - 3.8, 0, Z - 3.4, X - 3.5, 4.2, Z + 3, 2), wallP); b2.add(boxGeo(X + 3.5, 0, Z - 3.4, X + 3.8, 4.2, Z + 3, 2), wallP);
        b2.add(boxGeo(X - 3.5, y, Z - 3.42, X + 3.5, 1.2, Z - 3.34, 2), panel); b2.add(boxGeo(X - 3.52, y, Z - 3.4, X - 3.44, 1.2, Z + 3, 2), panel); b2.add(boxGeo(X + 3.44, y, Z - 3.4, X + 3.52, 1.2, Z + 3, 2), panel);
        b2.add(boxGeo(X - 3.5, 1.2, Z - 3.44, X + 3.5, 1.28, Z - 3.3, 1), goldT); b2.add(boxGeo(X - 3.5, 3.9, Z - 3.44, X + 3.5, 4.2, Z - 3.3, 1), L("blCornice", "#f2ead6"));
        b.add(quad(V(X - 3.44, 1.6, Z + 1.6), V(X - 3.44, 1.6, Z - 0.6), V(X - 3.44, 3.6, Z - 0.6), V(X - 3.44, 3.6, Z + 1.6)), lam("blWinL", () => ({ color: "#d8e8f4", emissive: "#6a8090" })));
        b2.add(boxGeo(X + 3.36, y, Z - 1.4, X + 3.46, 2.4, Z + 0.2, 1), doorM); b2.add(boxGeo(X + 3.32, 2.4, Z - 1.55, X + 3.5, 2.55, Z + 0.35, 1), goldT);
        b2.add(boxGeo(X - 1.0, 1.7, Z - 3.34, X + 1.0, 3.2, Z - 3.28, 1), goldT); b2.add(boxGeo(X - 0.85, 1.85, Z - 3.29, X + 0.85, 3.05, Z - 3.25, 1), L("blMirror", "#a8c4d8"));
        const pipe = L("blPipe", "#b87333"); b.add(cyl(0.05, 0.05, 0.62, 10, X, y + 0.31, Z - 3.3), pipe); b.add(cyl(0.05, 0.05, 0.1, 10, X, y + 0.62, Z - 3.34, Math.PI / 2), pipe); b.add(cyl(0.075, 0.075, 0.04, 10, X, y + 0.62, Z - 3.29, Math.PI / 2), L("blPipeEnd", "#6a4020"));
        b.add(boxGeo(X - 0.5, y, Z - 3.3, X + 0.5, y + 0.02, Z - 2.3, 1), L("blPlinth", "#2a2a30"));
        for (const x of [-2.2, 2.2]) { b.add(cyl(0.04, 0.06, 1.0, 8, X + x, y + 0.5, Z - 0.6), goldT); const s = new THREE.SphereGeometry(0.07, 8, 6); s.translate(X + x, y + 1.02, Z - 0.6); b.add(s, goldT); }
        // a grand corridor outside the bathroom door (x 203.5..215): marble floor, columns, portraits
        b.add(quadUp(X + 3.8, X + 16, Z - 3.4, Z + 3, y, 3), floorM); b2.add(boxGeo(X + 3.8, 0, Z - 3.7, X + 16, 4.2, Z - 3.4, 2), wallP);
        for (const x of [6, 10, 14]) { b.add(cyl(0.3, 0.34, 4.0, 12, X + x, 2.1, Z - 2.9), L("blMarbleC", "#efe8da")); b2.add(boxGeo(X + x + 1.0, 1.6, Z - 3.39, X + x + 2.6, 3.4, Z - 3.33, 1), goldT); b2.add(boxGeo(X + x + 1.12, 1.72, Z - 3.34, X + x + 2.48, 3.28, Z - 3.3, 1), L("blPaint" + (x % 3), ["#5a3a2a", "#3a4a5a", "#4a5a3a"][x % 3])); } }
      // ---- COURT: courtroom at local x -200: panelled walls, the judge's bench, the dock, a lectern
      { const X = sx - 200, Z = sz, y = 0.12, panel = lam("blPanel", () => ({ map: PT.panelTex() })), wood = L("blCWood", "#6a4228"), green = L("blCGreen", "#2f5a46"), planks = lam("blPlanks", () => ({ map: planksHD() }));
        b.add(quadUp(X - 7, X + 7, Z - 6, Z + 6, y, 3), planks);
        b2.add(boxGeo(X - 7.3, 0, Z - 6.3, X + 7.3, 5, Z - 6, 2), panel); b2.add(boxGeo(X - 7.3, 0, Z - 6, X - 7, 5, Z + 6, 2), panel); b2.add(boxGeo(X + 7, 0, Z - 6, X + 7.3, 5, Z + 6, 2), panel);
        b.add(boxGeo(X - 4, y, Z - 6, X + 4, y + 0.7, Z - 3.2, 1), wood); b.add(boxGeo(X - 3.5, y + 0.7, Z - 3.6, X + 3.5, y + 1.9, Z - 3.2, 1), wood); b.add(boxGeo(X - 3.6, y + 1.9, Z - 3.7, X + 3.6, y + 2.0, Z - 3.1, 1), green);
        b.add(boxGeo(X - 0.5, y + 0.7, Z - 5.2, X + 0.5, y + 2.6, Z - 4.7, 1), L("blThrone", "#7a1a22"));
        b.add(boxGeo(X + 3.2, y, Z - 0.6, X + 6.2, y + 0.4, Z + 1.8, 1), wood); for (const [a, c] of [[[3.2, -0.6], [6.2, -0.5]], [[3.2, 1.7], [6.2, 1.8]], [[3.2, -0.6], [3.3, 1.8]]]) b.add(boxGeo(X + a[0], y + 0.4, Z + a[1], X + c[0], y + 1.3, Z + c[1], 1), wood);
        b.add(boxGeo(X - 4.0, y, Z + 0.4, X - 3.0, y + 1.15, Z + 1.0, 1), wood); b.add(boxGeo(X - 4.1, y + 1.15, Z + 0.3, X - 2.9, y + 1.22, Z + 1.1, 1), green);
        for (let i = 0; i < 3; i++) b.add(boxGeo(X - 5, y, Z + 2.6 + i * 1.1, X + 2, y + 0.45, Z + 3.0 + i * 1.1, 1), wood); }
      // ---- WORKSHOP at local x -120: concrete floor, block walls, a workbench (top y 0.92 at z -1.6) under a lamp
      { const X = sx - 120, Z = sz, y = 0.12, conc = lam("blConc", () => ({ map: GT.plasterTex("blConc", "#9a9a98") })), block = lam("blBlock", () => ({ map: GT.plasterTex("blBlock", "#b8b4aa") })), wood = L("blBench", "#8a6440");
        b.add(quadUp(X - 5, X + 5, Z - 4, Z + 4, y, 3), conc);
        b2.add(boxGeo(X - 5.3, 0, Z - 4.3, X + 5.3, 3.4, Z - 4, 2), block); b2.add(boxGeo(X - 5.3, 0, Z - 4, X - 5, 3.4, Z + 4, 2), block);
        b.add(boxGeo(X - 2.2, y + 0.84, Z - 2.4, X + 2.2, y + 0.92, Z - 0.8, 1), wood); for (const dx of [-2.0, 2.0]) for (const dz of [-2.2, -1.0]) b.add(boxGeo(X + dx - 0.06, y, Z + dz - 0.06, X + dx + 0.06, y + 0.84, Z + dz + 0.06, 1), wood);
        b2.add(boxGeo(X - 2.4, 1.4, Z - 3.99, X + 2.4, 2.8, Z - 3.95, 1), L("blPegB", "#c8a070")); for (let i = 0; i < 7; i++) b2.add(boxGeo(X - 2.0 + i * 0.66, 1.6 + (i % 2) * 0.3, Z - 3.94, X - 1.84 + i * 0.66, 2.5, Z - 3.88, 1), L("blTool" + (i % 3), ["#3a3a40", "#c8302a", "#8a8a90"][i % 3]));
        b.add(cyl(0.3, 0.05, 0.25, 12, X, 2.6, Z - 1.6), L("blLamp", "#2a6a3a")); }
      b2.build(R, false, true);
    }
    b.build(R, true, true);
    // New York skyline far across the ocean (flat painted card)
    const sk = new THREE.Mesh(new THREE.PlaneGeometry(3200, 800), new THREE.MeshBasicMaterial({ map: PT.skylineTex(), transparent: true, fog: true, depthWrite: false }));
    sk.position.set(OCEAN[0] + 4500, 380, OCEAN[2]); sk.rotation.y = -Math.PI / 2; sk.layers.set(NOINK); R.add(sk);
  }

  buildTower(b, M) {
    const ky = [0, 20, 40, 57, 85, 115, 160, 200, 240, 276], kc = [52, 44, 37, 33, 24, 16, 10, 6.5, 3.5, 1.6], kh = [11, 10, 9, 8, 7, 6, 5, 4.4, 3.4, 2.4];
    const at = (arr, y) => { let i = 0; while (i < ky.length - 2 && y > ky[i + 1]) i++; const u = (y - ky[i]) / (ky[i + 1] - ky[i]); return arr[i] + (arr[i + 1] - arr[i]) * u; };
    const ys = []; for (let y = 0; y < 276; y += y < 115 ? 6 : 8) ys.push(y); ys.push(276);
    const I = M.iron, C = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const P = (y, cx, cz) => V(sx * at(kc, y) + cx * at(kh, y), y, sz * at(kc, y) + cz * at(kh, y));
      for (let i = 0; i < ys.length - 1; i++) {
        const y0 = ys[i], y1 = ys[i + 1], w = 1.0 * (1 - y0 / 420);
        for (const [cx, cz] of C) b.add(beam(P(y0, cx, cz), P(y1, cx, cz), w, w), I);
        for (let f = 0; f < 4; f++) { const [ax, az] = C[f], [bx, bz] = C[(f + 1) % 4]; b.add(beam(P(y0, ax, az), P(y1, bx, bz), 0.32, 0.32), I); b.add(beam(P(y0, bx, bz), P(y1, ax, az), 0.32, 0.32), I); }
        if (i % 2 === 0) for (let f = 0; f < 4; f++) { const [ax, az] = C[f], [bx, bz] = C[(f + 1) % 4]; b.add(beam(P(y1, ax, az), P(y1, bx, bz), 0.45, 0.45), I); }
      }
      b.add(boxGeo(sx * 52 - 14, 0, sz * 52 - 14, sx * 52 + 14, 2.4, sz * 52 + 14, 4), M.stone);
    }
    const ring = (y, o, i, h) => { b.add(boxGeo(-o, y, -o, o, y + h, -i, 6), I); b.add(boxGeo(-o, y, i, o, y + h, o, 6), I); b.add(boxGeo(-o, y, -i, -i, y + h, i, 6), I); b.add(boxGeo(i, y, -i, o, y + h, i, 6), I); };
    ring(57, 45, 25, 6); ring(63, 45.5, 44.5, 1.6);
    ring(115, 24, 12, 4); ring(119, 24.4, 23.6, 1.2);
    // the four great arches, one per face
    for (let f = 0; f < 4; f++) {
      const rot = (f * Math.PI) / 2, cs = Math.cos(rot), sn = Math.sin(rot), T = (x, y, z) => V(x * cs - z * sn, y, x * sn + z * cs);
      for (const dz of [-44, -42]) for (const dy of [0, 2.2]) {
        let prev = null;
        for (let k = 0; k <= 24; k++) { const th = Math.PI - (k / 24) * Math.PI, p = T(36 * Math.cos(th), 14 + 30 * Math.sin(th) + dy, dz); if (prev) b.add(beam(prev, p, 0.9, 0.9), I); prev = p; }
      }
    }
    b.add(boxGeo(-4.5, 276, -4.5, 4.5, 283, 4.5, 2), I);
    b.add(cyl(2.4, 2.8, 6, 12, 0, 286, 0), I);
    b.add(cyl(0.35, 0.6, 30, 8, 0, 304, 0), I);
  }

  buildWater() {
    const wNear = waterNear(), wFar = waterFar();
    for (const t of [wNear, wFar]) { t.colorSpace = THREE.NoColorSpace; t.anisotropy = 2; t.needsUpdate = true; }
    this.WU = {
      wNearC: { value: new THREE.Color() }, wMidC: { value: new THREE.Color() }, wFarC: { value: new THREE.Color() },
      wCrest: { value: new THREE.Color() }, wTrough: { value: new THREE.Color() }, wGlint: { value: new THREE.Color() },
      wShade: { value: new THREE.Vector3(0.5, 0.56, 0.72) }, wNearTex: { value: wNear }, wFarTex: { value: wFar }, wTime: { value: 0 },
    };
    const m = new THREE.MeshLambertMaterial({ color: 0xffffff });
    m.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, this.WU);
      sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWP;").replace("#include <project_vertex>", "#include <project_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.0)).xyz;");
      sh.fragmentShader = sh.fragmentShader.replace("#include <common>", WATER_DECL).replace("#include <map_fragment>", WATER_COL).replace("#include <lights_fragment_begin>", "float sunVis = 1.0;\n" + LFB)
        .replace("#include <lights_fragment_end>", "#include <lights_fragment_end>\n  reflectedLight.directDiffuse = diffuseColor.rgb * mix(wShade, vec3(1.0), sunVis);\n  reflectedLight.indirectDiffuse = vec3(0.0);");
    };
    m.customProgramCacheKey = () => "river1";
    const river = new THREE.PlaneGeometry(12000, SEINE[1] - SEINE[0] + 20); river.rotateX(-Math.PI / 2); river.translate(0, -2, (SEINE[0] + SEINE[1]) / 2);
    const sea = new THREE.PlaneGeometry(8000, 8000); sea.rotateX(-Math.PI / 2); sea.translate(OCEAN[0] + 3500, -0.5, OCEAN[2]);
    const strait = new THREE.PlaneGeometry(6000, 3000); strait.rotateX(-Math.PI / 2); strait.translate(PIG[0], 0.07, PIG[2] + 38 + 1500);
    const bsea = new THREE.PlaneGeometry(6000, 3000); bsea.rotateX(-Math.PI / 2); bsea.translate(BEACH[0], 0.08, BEACH[2] - 8 - 1500);
    const dsea = new THREE.PlaneGeometry(6000, 3000); dsea.rotateX(-Math.PI / 2); dsea.translate(DEX[0], -0.5, DEX[2] + 1 - 1500);
    const ssea = new THREE.PlaneGeometry(8000, 3200); ssea.rotateX(-Math.PI / 2); ssea.translate(SHREK[0], -0.3, SHREK[2] + 1500 + 1600);
    for (const g of [river, sea, strait, bsea, dsea, ssea]) { const w = new THREE.Mesh(g, m); w.receiveShadow = true; this.root.add(w); }
  }

  // the gold toilet "America" (shown with props: { goldloo: true }), faces +z at LOO; a plain white one with props: { whiteloo: true }
  buildLoo() {
    const mk = (key, col, em) => { const g = new THREE.Group(), b = new Batch(), M = lam(key, () => ({ color: col, emissive: em })), X = BLEN[0] + 200, Z = BLEN[2] - 2.9, y = 0.12;
      b.add(cyl(0.13, 0.17, 0.30, 18, X, y + 0.15, Z), M);
      { const c = new THREE.CylinderGeometry(0.235, 0.15, 0.18, 22); c.scale(1, 1, 1.28); c.translate(X, y + 0.38, Z + 0.04); b.add(c, M); }
      { const t = new THREE.TorusGeometry(0.205, 0.038, 8, 26); t.rotateX(-Math.PI / 2); t.scale(1, 1, 1.28); t.translate(X, y + 0.475, Z + 0.04); b.add(t, M); }
      { const d = new THREE.CircleGeometry(0.19, 22); d.rotateX(-Math.PI / 2); d.scale(1, 1, 1.28); d.translate(X, y + 0.43, Z + 0.04); b.add(d, lam(key + "W", () => ({ color: "#6ab0d8", emissive: "#204a6a" }))); }
      b.add(boxGeo(X - 0.21, y + 0.5, Z - 0.29, X + 0.21, y + 0.98, Z - 0.25, 1), M);
      b.add(boxGeo(X - 0.26, y + 0.52, Z - 0.45, X + 0.26, y + 0.94, Z - 0.27, 1), M); b.add(boxGeo(X - 0.28, y + 0.94, Z - 0.47, X + 0.28, y + 0.99, Z - 0.25, 1), M);
      b.add(boxGeo(X - 0.24, y + 0.84, Z - 0.27, X - 0.12, y + 0.87, Z - 0.2, 1), M);
      b.add(cyl(0.05, 0.05, 0.4, 10, X, y + 0.66, Z - 0.66, Math.PI / 2), M);
      b.build(g, true, true); g.visible = false; this.root.add(g); this.rooms[key] = g; };
    mk("goldloo", "#f2c232", "#7a5208"); mk("whiteloo", "#f4f4f2", "#30302e");
  }
  // ---------------- indoor sets (no ceilings; walls never cast shadows so the sun lights the floor) ----------------
  buildRooms() {
    const R = this.root, M = this.M;
    this.rooms = {};
    const room = (key, w, d, h, wallM, floorM, extra, noFront = false) => {
      const [x, y, z] = ROOM[key], g = new THREE.Group();
      const fl = new THREE.Mesh(quadUp(x - w / 2, x + w / 2, z - d / 2, z + d / 2, y, 3), floorM); fl.receiveShadow = true; g.add(fl);
      const walls = [boxGeo(x - w / 2 - 0.3, y, z - d / 2 - 0.3, x + w / 2 + 0.3, y + h, z - d / 2, 3),
        boxGeo(x - w / 2 - 0.3, y, z - d / 2, x - w / 2, y + h, z + d / 2, 3), boxGeo(x + w / 2, y, z - d / 2, x + w / 2 + 0.3, y + h, z + d / 2, 3)];
      if (!noFront) walls.push(boxGeo(x - w / 2 - 0.3, y, z + d / 2, x + w / 2 + 0.3, y + h, z + d / 2 + 0.3, 3));
      for (const wg of walls) { const m = new THREE.Mesh(wg, wallM); m.receiveShadow = true; m.castShadow = false; g.add(m); }
      const b = new Batch(); extra(b, x, y, z); b.build(g, true, true);
      g.visible = false; R.add(g); this.rooms[key] = g; return g;
    };
    const planks = lam("planksHD", () => ({ map: planksHD() }));
    const wood = lam("wood", () => ({ color: "#8a6440" })), dark = lam("darkwood", () => ({ color: "#4a2e1c" })), white = lam("paper", () => ({ color: "#f4f0e4" }));
    const table = (b, x, y, z, w, d, h = 0.78, top = wood) => { b.add(boxGeo(x - w / 2, y + h - 0.06, z - d / 2, x + w / 2, y + h, z + d / 2, 1), top); for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.add(boxGeo(x + sx * (w / 2 - 0.08) - 0.05, y, z + sz * (d / 2 - 0.08) - 0.05, x + sx * (w / 2 - 0.08) + 0.05, y + h, z + sz * (d / 2 - 0.08) + 0.05, 1), dark); };
    const windowWall = (b, x, y, z, w, n) => { for (let i = 0; i < n; i++) { const x0 = x + i * (w / n) + 0.4; b.add(quad(V(x0, y + 1.0, z), V(x0 + w / n - 0.8, y + 1.0, z), V(x0 + w / n - 0.8, y + 3.0, z), V(x0, y + 3.0, z)), lam("winday", () => ({ color: "#d8e8f4", emissive: "#6a8090" }))); } };
    const steel = M.metal, grey = lam("camGrey", () => ({ color: "#d9dade" }));
    const secCam = (b, x, y, z, ry) => { const c = Math.cos(ry), s = Math.sin(ry); b.add(boxGeo(x - 0.06, y - 0.05, z - 0.06, x + 0.06, y + 0.25, z + 0.06, 1), steel); const bx = x + s * 0.25, bz = z + c * 0.25; b.add(beam(V(x, y, z), V(bx, y - 0.1, bz), 0.22, 0.2), grey); b.add(cyl(0.06, 0.06, 0.04, 10, bx + s * 0.14, y - 0.15, bz + c * 0.14, Math.PI / 2 - 0.3), lam("lens", () => ({ color: "#1a1c22" }))); };
    // a Victorian laboratory: panelled walls, shelves of jars, a long table with microscopes and flasks
    room("office", 9, 7, 3.8, lam("woodPanel", () => ({ map: PT.panelTex() })), planks, (b, x, y, z) => {
      const brass = lam("brassLab", () => ({ color: "#c9a24a" })), glass = lam("labGlass", () => ({ color: "#a8d0d8", emissive: "#2a4a50" }));
      b.add(boxGeo(x - 2.2, y, z - 1.4, x + 2.2, y + 0.85, z - 0.4, 2), wood); b.add(boxGeo(x - 2.3, y + 0.85, z - 1.5, x + 2.3, y + 0.92, z - 0.3, 1), lam("labTop", () => ({ color: "#3a3028" })));
      for (const mx of [-1.1, 0.9]) { b.add(boxGeo(x + mx - 0.14, y + 0.92, z - 1.05, x + mx + 0.14, y + 0.97, z - 0.8, 1), brass); b.add(beam(V(x + mx, y + 0.97, z - 1.0), V(x + mx + 0.05, y + 1.35, z - 0.98), 0.03, 0.03), brass); b.add(cyl(0.035, 0.03, 0.26, 8, x + mx + 0.06, y + 1.3, z - 0.9, 0.35, 0), brass); b.add(cyl(0.08, 0.08, 0.02, 12, x + mx, y + 1.08, z - 0.92), lam("stage", () => ({ color: "#2a2a2e" }))); }
      for (let k = 0; k < 6; k++) { const fx2 = x - 0.4 + k * 0.22; b.add(cyl(0.05 + (k % 2) * 0.03, 0.07, 0.18 + (k % 3) * 0.06, 10, fx2, y + 1.0 + (k % 3) * 0.03, z - 0.7 - (k % 2) * 0.3), glass); }
      for (const yy of [1.0, 1.7, 2.4]) { b.add(boxGeo(x - 4.4, y + yy, z - 3.5, x + 4.4, y + yy + 0.05, z - 3.1, 1), wood); for (let k = 0; k < 16; k++) b.add(cyl(0.08, 0.08, 0.26 + (k % 3) * 0.05, 8, x - 4.1 + k * 0.55, y + yy + 0.18, z - 3.3), lam("jar" + (k % 4), () => ({ color: ["#b8c890", "#c8a070", "#a8c8c8", "#d0b0a0"][k % 4] }))); }
      b.add(quad(V(x + 4.49, y + 1.0, z + 1.5), V(x + 4.49, y + 1.0, z - 1.0), V(x + 4.49, y + 3.0, z - 1.0), V(x + 4.49, y + 3.0, z + 1.5)), lam("labWin", () => ({ color: "#c8d8e8", emissive: "#5a6a7a" })));
      b.add(boxGeo(x - 3.6, y, z + 0.6, x - 2.8, y + 1.1, z + 1.4, 1), dark);
    });
    // the Opel showroom: big windows, polished floor (the car itself is a pooled vehicle)
    room("showroom", 14, 10, 4.5, lam("showWall", () => ({ map: GT.plasterTex("showW", "#e8e2d2") })), lam("showFloor", () => ({ map: GT.plasterTex("showF", "#b8b2a6") })), (b, x, y, z) => {
      windowWall(b, x - 6, y, z - 4.99, 12, 3);
      for (const sx of [-1, 1]) b.add(cyl(0.3, 0.35, 4.5, 14, x + sx * 4.5, y + 2.25, z - 2.5), lam("column", () => ({ color: "#e9e4d8" })));
      b.add(boxGeo(x + 4, y, z + 1.5, x + 5.4, y + 0.8, z + 2.2, 1), wood);
      for (let k = 0; k < 5; k++) b.add(cyl(0.025, 0.025, 1.4, 6, x - 4 + k * 2, y + 3.8, z - 1), lam("pennant" + (k % 2), () => ({ color: k % 2 ? "#e8c45a" : "#c4302a" })));
    });
    room("bank", 14, 10, 4.5, lam("bankWall", () => ({ map: GT.plasterTex("bankW", "#d9cfb8") })), lam("marble", () => ({ map: GT.plasterTex("marbleF", "#c9c3b4") })), (b, x, y, z) => {
      b.add(boxGeo(x - 5, y, z - 3.6, x + 5, y + 1.15, z - 2.9, 2), dark);
      b.add(boxGeo(x - 5, y + 1.15, z - 3.3, x + 5, y + 1.2, z - 3.1, 1), lam("brass", () => ({ color: "#c9a24a" })));
      for (let k = 0; k <= 30; k++) b.add(cyl(0.012, 0.012, 1.0, 4, x - 5 + k * (10 / 30), y + 1.7, z - 3.2), lam("brass", () => ({ color: "#c9a24a" })));
      for (const sx of [-1, 1]) for (let k = 0; k < 2; k++) b.add(cyl(0.35, 0.4, 4.5, 14, x + sx * (3 + k * 3), y + 2.25, z + 1.5), lam("column", () => ({ color: "#e9e4d8" })));
      for (let k = 0; k < 4; k++) b.add(cyl(0.03, 0.05, 0.95, 6, x - 3 + k * 2, y + 0.48, z - 1.2), lam("brass", () => ({ color: "#c9a24a" })));
      windowWall(b, x - 6, y, z + 4.99, 12, 3);
    });
    // a living room at night: sofa, lamp, TV
    room("living", 8, 7, 3, lam("wallpaper", () => ({ map: GT.wallpaperTex() })), lam("carpetL", () => ({ color: "#7a5a4a" })), (b, x, y, z) => {
      b.add(boxGeo(x - 1.5, y, z + 0.8, x + 1.5, y + 0.45, z + 1.7, 1), lam("sofa", () => ({ color: "#3f6a5a" })));
      b.add(boxGeo(x - 1.5, y + 0.45, z + 1.45, x + 1.5, y + 1.0, z + 1.75, 1), lam("sofa", () => ({ color: "#3f6a5a" })));
      for (const sx of [-1, 1]) b.add(boxGeo(x + sx * 1.5 - 0.15, y + 0.45, z + 0.8, x + sx * 1.5 + 0.15, y + 0.7, z + 1.75, 1), lam("sofa", () => ({ color: "#3f6a5a" })));
      b.add(boxGeo(x - 0.7, y, z - 3.2, x + 0.7, y + 0.6, z - 2.7, 1), dark);
      b.add(boxGeo(x - 0.55, y + 0.6, z - 3.2, x + 0.55, y + 1.4, z - 2.75, 1), lam("tvBody", () => ({ color: "#3a3430" })));
      b.add(cyl(0.18, 0.12, 0.4, 10, x + 2.2, y + 1.2, z + 1.4), lam("lampShadeL", () => ({ color: "#ffd88a", emissive: "#ffb040", emissiveIntensity: 1.2 })));
      b.add(cyl(0.02, 0.02, 1.0, 6, x + 2.2, y + 0.5, z + 1.4), steel);
      table(b, x - 2.6, y, z - 1.4, 1.2, 0.7); b.add(boxGeo(x - 3.0, y, z - 0.9, x - 2.6, y + 0.45, z - 0.5, 1), dark);
      b.add(cyl(0.12, 0.08, 0.2, 10, x - 2.2, y + 1.05, z - 1.55), lam("lampShadeL", () => ({ color: "#ffd88a", emissive: "#ffb040", emissiveIntensity: 1.2 }))); b.add(cyl(0.015, 0.015, 0.25, 6, x - 2.2, y + 0.9, z - 1.55), steel);
    });
    // the interrogation room: grey walls, a table, a TV on a cart
    room("interro", 7, 6, 3.2, lam("interroWall", () => ({ map: GT.plasterTex("int", "#9aa0a4") })), lam("interroFloor", () => ({ map: GT.plasterTex("intF", "#6a6e72") })), (b, x, y, z) => {
      table(b, x, y, z, 1.8, 0.9, 0.76, steel);
      b.add(quad(V(x - 3.49, y + 1.0, z + 1.5), V(x - 3.49, y + 1.0, z - 1.5), V(x - 3.49, y + 2.4, z - 1.5), V(x - 3.49, y + 2.4, z + 1.5)), lam("mirror", () => ({ color: "#2a3038", emissive: "#151a22" })));
      b.add(cyl(0.3, 0.05, 0.25, 12, x, y + 2.7, z), lam("lampShadeI", () => ({ color: "#5a5e62", emissive: "#3a3a30" })));
    });
    // the prison cell
    // the Oval Office: cream walls, deep blue carpet, the Resolute-style desk, tall windows, flags
    room("oval", 9, 7, 3.6, lam("ovalWall", () => ({ map: GT.plasterTex("ovalW", "#efe6cc") })), lam("ovalCarpet", () => ({ color: "#2a3a6a" })), (b, x, y, z) => {
      for (const wx of [-2.2, 0, 2.2]) { b.add(quad(V(x + wx - 0.7, y + 0.9, z - 3.45), V(x + wx + 0.7, y + 0.9, z - 3.45), V(x + wx + 0.7, y + 3.0, z - 3.45), V(x + wx - 0.7, y + 3.0, z - 3.45)), lam("ovalWin", () => ({ color: "#d8e8f4", emissive: "#8aa0b4" }))); for (const sx of [-0.85, 0.85]) b.add(boxGeo(x + wx + sx - 0.12, y + 0.6, z - 3.45, x + wx + sx + 0.12, y + 3.3, z - 3.3, 1), lam("ovalDrape", () => ({ color: "#c9a24a" }))); }
      b.add(boxGeo(x - 1.3, y, z - 1.6, x + 1.3, y + 0.8, z - 0.8, 2), wood); b.add(boxGeo(x - 1.4, y + 0.8, z - 1.7, x + 1.4, y + 0.88, z - 0.7, 1), wood);
      b.add(boxGeo(x - 0.35, y, z - 2.6, x + 0.35, y + 0.48, z - 2.1, 1), lam("ovalChair", () => ({ color: "#3a2a20" }))); b.add(boxGeo(x - 0.35, y + 0.48, z - 2.65, x + 0.35, y + 1.4, z - 2.5, 1), lam("ovalChair", () => ({ color: "#3a2a20" })));
      const g = new THREE.CircleGeometry(1.6, 32); g.rotateX(-Math.PI / 2); g.translate(x, y + 0.01, z + 0.4); b.add(g, lam("seal", () => ({ color: "#c9b27a" })));
      for (const fx of [-3.6, 3.6]) b.add(cyl(0.025, 0.025, 2.6, 6, x + fx, y + 1.3, z - 3.1), lam("brass", () => ({ color: "#c9a24a" })));
    });
    // a 1940s Phoenix motel room at night: knotty-pine walls, bed along the left wall, nightstand lamp, window with the neon outside, Mike's box
    room("motel", 7, 6, 3, lam("pineWall", () => ({ map: PT.panelTex(2) })), lam("motelCarpet", () => ({ color: "#6a4a3a" })), (b, x, y, z) => {
      const bedW = lam("bedWood", () => ({ color: "#5a3a26" })), sheet = lam("sheet", () => ({ color: "#efe8da" })), quilt = lam("quilt", () => ({ map: GT.canvasTex("quilt", "#3f7f7a") }));
      b.add(boxGeo(x - 2.6, y, z - 1.9, x - 0.6, y + 0.42, z - 0.5, 1), bedW);
      b.add(boxGeo(x - 2.55, y + 0.42, z - 1.85, x - 0.65, y + 0.6, z - 0.55, 1), sheet);
      b.add(boxGeo(x - 2.05, y + 0.6, z - 1.88, x - 0.62, y + 0.68, z - 0.52, 1), quilt);
      b.add(boxGeo(x - 2.5, y + 0.6, z - 1.7, x - 2.12, y + 0.76, z - 0.7, 1), sheet);
      b.add(boxGeo(x - 2.72, y, z - 1.95, x - 2.6, y + 1.05, z - 0.45, 1), bedW);
      b.add(boxGeo(x - 0.62, y, z - 1.95, x - 0.5, y + 0.7, z - 0.45, 1), bedW);
      b.add(boxGeo(x - 3.3, y, z - 2.0, x - 2.8, y + 0.55, z - 1.5, 1), bedW);
      b.add(cyl(0.06, 0.08, 0.3, 10, x - 3.05, y + 0.7, z - 1.75), lam("lampBase", () => ({ color: "#c9a24a" })));
      b.add(cyl(0.12, 0.2, 0.26, 12, x - 3.05, y + 0.98, z - 1.75), lam("lampShadeM", () => ({ color: "#ffe2a8", emissive: "#ffb850", emissiveIntensity: 1.3 })));
      b.add(quad(V(x - 0.4, y + 1.0, z - 2.99), V(x + 1.4, y + 1.0, z - 2.99), V(x + 1.4, y + 2.3, z - 2.99), V(x - 0.4, y + 2.3, z - 2.99)), lam("nightWin", () => ({ color: "#1d2a52", emissive: "#2a3a7a", emissiveIntensity: 0.9 })));
      for (let k = 0; k < 7; k++) b.add(boxGeo(x - 0.45, y + 1.0 + k * 0.2, z - 2.98, x + 1.45, y + 1.03 + k * 0.2, z - 2.95, 1), lam("blind", () => ({ color: "#d8d0bc" })));
      for (const sx of [-0.62, 1.62]) b.add(boxGeo(x + sx - 0.18, y + 0.8, z - 2.97, x + sx + 0.18, y + 2.6, z - 2.9, 1), lam("drape", () => ({ color: "#b8483a" })));
      b.add(boxGeo(x + 2.4, y, z - 2.9, x + 3.4, y + 0.9, z - 2.3, 1), bedW);
      // Mike's open crate on the floor, between the bed and the window
      const crate = lam("crate", () => ({ color: "#b88a5a" })), bx = x - 0.05, bz = z - 1.4;
      b.add(boxGeo(bx - 0.32, y, bz - 0.24, bx + 0.32, y + 0.04, bz + 0.24, 1), crate);
      for (const sx of [-1, 1]) b.add(boxGeo(bx + sx * 0.32 - 0.02, y, bz - 0.24, bx + sx * 0.32 + 0.02, y + 0.3, bz + 0.24, 1), crate);
      b.add(boxGeo(bx - 0.32, y, bz - 0.26, bx + 0.32, y + 0.3, bz - 0.22, 1), crate);
      b.add(boxGeo(bx - 0.32, y, bz + 0.22, bx + 0.32, y + 0.18, bz + 0.26, 1), crate);
      b.add(boxGeo(bx - 0.28, y + 0.04, bz - 0.2, bx + 0.28, y + 0.09, bz + 0.2, 1), lam("straw", () => ({ color: "#e2c46a" })));
      b.add(boxGeo(x + 1.6, y, z + 0.9, x + 2.3, y + 0.45, z + 1.15, 1), lam("suitcase", () => ({ color: "#7a4a2a" })));
    });
  }

  // ---------------- pooled vehicles ----------------
  vehicle(type, i) {
    const P = this.pools[type] || (this.pools[type] = []);
    while (P.length <= i) {
      const parts = VEH[type](), g = new THREE.Group(), VM = this.VM;
      const meshes = {};
      for (const [k, gs] of Object.entries(parts)) {
        if (!gs.length) continue;
        const m = k === "body" ? VM.rubber : k === "dark" ? VM.dark : k === "tilt" ? VM.tilt : k === "horn" ? VM.horn : k === "deck" ? VM.deck : VM.dark;
        const mesh = new THREE.Mesh(merge(gs), m); mesh.castShadow = mesh.receiveShadow = true; g.add(mesh); meshes[k] = mesh;
      }
      g.userData.meshes = meshes; g.visible = false; this.root.add(g); P.push(g);
    }
    return P[i];
  }
  poseVehicles(list) {
    const used = {};
    for (const v of list) {
      const i = used[v.type] = (used[v.type] ?? -1) + 1, g = this.vehicle(v.type, i), VM = this.VM, me = g.userData.meshes;
      const mat = v.mat ?? ({ ute: "uteGreen", plane: "grey", ship: "hull", bicycle: "bike", boat: "boat", camera: "dark", loco: "loco", carriage: "train", car: "carBlack", policecar: "cop" }[v.type] ?? "steel");
      if (me.body) me.body.material = VM[mat]; if (me.tilt) me.tilt.material = VM.tilt;
      const k = v.k ?? 1, y = inflateY(k), w = 1 + 0.08 * (1 - k);
      g.visible = true; g.position.set(v.x, v.y ?? 0, v.z);
      g.rotation.set(v.pitch ?? 0, v.yaw ?? 0, v.roll ?? 0, "YXZ");
      g.scale.set(w * (v.s ?? 1), Math.max(0.03, y) * (v.s ?? 1), w * (v.s ?? 1));
    }
    for (const [type, P] of Object.entries(this.pools)) for (let i = (used[type] ?? -1) + 1; i < P.length; i++) P[i].visible = false;
  }

  shotSun(st) {
    const L = LIGHTS[st.light], az = THREE.MathUtils.degToRad(st.sunAz ?? L.az), el = THREE.MathUtils.degToRad(st.sunEl ?? L.el);
    const fx = st.fwd[0], fz = st.fwd[1];
    const hx = fx * Math.cos(az) - fz * Math.sin(az), hz = fz * Math.cos(az) + fx * Math.sin(az);
    return new THREE.Vector3(hx * Math.cos(el), Math.sin(el), hz * Math.cos(el)).normalize();
  }

  update(st, cam, scene) {
    const L = LIGHTS[st.light], K = LOOK[st.light], t = st.t;
    cam.position.set(...st.cam.pos); cam.up.set(0, 1, 0); cam.lookAt(...st.cam.look); cam.rotateZ(st.cam.roll || 0);
    cam.fov = st.cam.fov; cam.near = st.near ?? 0.2; cam.far = 6000; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    const focus = V(...st.cam.look), dist = cam.position.distanceTo(focus);
    const sunDir = this.shotSun(st);
    this.sun.color.set(L.sunCol); this.sun.intensity = L.sunI * (st.sunK ?? 1);
    const Rr = THREE.MathUtils.clamp(st.shadowR ?? dist * 1.15 + 7, 6, 500);
    const want = Rr < 40 ? 1024 : 2048;
    if (this.sun.shadow.mapSize.x !== want) { this.sun.shadow.mapSize.set(want, want); if (this.sun.shadow.map) { this.sun.shadow.map.dispose(); this.sun.shadow.map = null; } }
    const sc0 = st.shadowAt ? V(...st.shadowAt) : focus;
    this.sun.position.copy(sc0).addScaledVector(sunDir, 900); this.sun.target.position.copy(sc0);
    const sc = this.sun.shadow.camera; sc.left = -Rr; sc.right = Rr; sc.top = Rr; sc.bottom = -Rr; sc.near = 100; sc.far = 2000; sc.updateProjectionMatrix();
    this.sun.shadow.bias = L.bias * 2; this.sun.shadow.normalBias = L.normalBias * (Rr / 12);
    TONE.uLitCol.value.set(...L.lit); TONE.uShadeCol.value.set(...L.shade); TONE.uShadeLift.value.set(...L.lift);
    TONE.uLambert.value = L.lambert; TONE.uSideK.value = L.sideK; TONE.uTerm.value = L.term; TONE.uBounce.value.set(...K.bounce); TONE.uSat.value = K.sat;
    CHAR.uCharTint.value.set(...L.charTint); CHAR.uCharShade.value = L.charShade; CHAR.uGrad.value = L.charGrad; CHAR.uBodyGrad.value = L.bodyGrad; CHAR.uSideTint.value.set(...L.sideTint);
    const su = this.skyMat.uniforms;
    K.sky.c.forEach((h, i) => untone(h, su["c" + i].value));
    const e = K.sky.e.map((d) => THREE.MathUtils.degToRad(d)); su.e.value.set(e[1], e[2], e[3], e[4]);
    this.sky.position.copy(cam.position);
    untone(L.fog, this.fog.color); this.fog.near = st.fogNear ?? L.fogNear * 2; this.fog.far = st.fogFar ?? L.fogFar * 2.6;
    scene.fog = this.fog; scene.background = null;
    const showSun = (st.light === "golden" || st.light === "night") && st.showSun !== false;
    this.sunDisc.visible = this.sunHalo.visible = showSun;
    if (showSun) {
      this.sunDisc.position.copy(cam.position).addScaledVector(sunDir, 2600);
      this.sunDisc.scale.setScalar(2 * 2600 * Math.tan(THREE.MathUtils.degToRad(st.light === "night" ? 1.3 : 1.7)));
      this.sunDisc.material.color.set(st.light === "night" ? new THREE.Color(1.6, 1.7, 2.0) : new THREE.Color(5, 3.8, 2.4));
      this.sunHalo.position.copy(this.sunDisc.position); this.sunHalo.scale.setScalar(2 * 2600 * Math.tan(THREE.MathUtils.degToRad(st.light === "night" ? 8 : 24)));
      this.sunHalo.material.color.set(L.sunDisc).multiplyScalar(st.light === "night" ? 0.35 : 1.3);
    }
    for (let i = 0; i < this.clouds.length; i++) {
      const m = this.clouds[i], u = m.userData;
      m.position.set(cam.position.x + Math.cos(u.a) * u.d, u.y, cam.position.z + Math.sin(u.a) * u.d); m.scale.set(u.w, u.w / 2, 1);
      m.lookAt(cam.position.x, m.position.y, cam.position.z); m.material.map = this.cloudMaps[st.light][i % 4]; m.visible = cam.position.y < 900;
    }
    const wc = st.light === "golden" ? { near: "#1f5fb0", mid: "#3a78c0", far: "#d8a98a", crest: "#e8c0a0", trough: "#174a8a", glint: "#ffe2b0", shade: [0.5, 0.52, 0.72] }
      : st.light === "night" ? { near: "#123a7a", mid: "#1a4a8f", far: "#3a5f9e", crest: "#6a8ac8", trough: "#0c2a5a", glint: "#d8e4ff", shade: [0.65, 0.65, 0.8] }
      : { near: "#1f78d6", mid: "#2f8ae6", far: "#8fc4f2", crest: "#c4e4ff", trough: "#1559ad", glint: "#ffffff", shade: [0.6, 0.66, 0.8] };
    const W = this.WU;
    untone(wc.near, W.wNearC.value); untone(wc.mid, W.wMidC.value); untone(wc.far, W.wFarC.value);
    untone(wc.crest, W.wCrest.value); untone(wc.trough, W.wTrough.value); untone(wc.glint, W.wGlint.value);
    W.wShade.value.set(...wc.shade); W.wTime.value = t;
    // indoor sets, theatre, Rhine army, vehicles
    const show = st.props || {};
    for (const [k, g] of Object.entries(this.rooms)) g.visible = !!show[k];
    this.poseVehicles(st.veh || []);
    st.sunDir = sunDir;
    this.cast.update(st, cam);
    return focus;
  }
}
/** inflation 0 (a flat sheet) .. 1 (full, with a little overshoot wobble near the end) */
export const inflateY = (k) => { const x = Math.max(0, Math.min(1, k)); if (x >= 1) return 1; const e = 1 - Math.pow(1 - x, 2.2); return 0.04 + 0.96 * e + 0.06 * Math.sin(x * Math.PI * 3) * x * (1 - x) * 4; };
