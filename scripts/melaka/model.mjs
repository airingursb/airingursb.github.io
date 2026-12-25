// Run from repo root with Node 22. See export.mjs for the web packing command.
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';
import { readFileSync } from 'node:fs';
import { writeModel } from './export.mjs';

const font = new FontLoader().parse(
  JSON.parse(readFileSync('node_modules/three/examples/fonts/helvetiker_bold.typeface.json', 'utf8')),
);
const scene = new T.Scene();
const { PI, sin, cos, hypot, atan2 } = Math;
let seed = 1753;
function rand() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
function pick(colors) {
  return colors[Math.floor(rand() * colors.length)];
}
const ivory = 0xfff0cd,
  white = 0xfff9e9,
  red = 0xd74b3a,
  trim = 0xb53428,
  brick = 0x923628,
  ink = 0x233940,
  gold = 0xf9b74c,
  wood = 0x874831,
  tile = 0xce6339,
  mint = 0x37988c,
  jade = 0x176362,
  paving = 0xe0b492,
  iron = 0x324e4a,
  pink = 0xff5683;
const materials = new Map();
function add(parent, object, x, y, z) {
  parent.add(object);
  object.position.set(x, y, z);
  return object;
}
function group(parent, x = 0, y = 0, z = 0, angle = 0) {
  const g = add(parent, new T.Group(), x, y, z);
  g.rotation.y = angle;
  return g;
}
function part(name) {
  const g = group(scene);
  g.name = name;
  return g;
}
function shape(g, c, geo, x, y, z) {
  if (!materials.has(c)) materials.set(c, new T.MeshStandardMaterial({ color: c }));
  return add(g, new T.Mesh(geo, materials.get(c)), x, y, z);
}
function box(g, c, x, y, z, w, h, d, r = 0) {
  return shape(g, c, r ? new RoundedBoxGeometry(w, h, d, 1, r) : new T.BoxGeometry(w, h, d), x, y, z);
}
function oval(g, c, x, y, z, w, h = w, d = w) {
  const o = shape(g, c, new T.SphereGeometry(1, 10, 7), x, y, z);
  o.scale.set(w, h, d);
  return o;
}
function post(g, c, x, y, z, r, h, top = r, n = 12) {
  return shape(g, c, new T.CylinderGeometry(top, r, h, n), x, y, z);
}
function beam(g, c, a, b, r, r2 = r, n = 7) {
  const start = new T.Vector3(...a),
    end = new T.Vector3(...b),
    mid = start.clone().lerp(end, 0.5);
  const pole = post(g, c, ...mid.toArray(), r, start.distanceTo(end), r2, n);
  pole.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), end.sub(start).normalize());
  return pole;
}
function tube(g, c, points, r) {
  const curve = new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)));
  return shape(g, c, new T.TubeGeometry(curve, points.length * 3, r, 6), 0, 0, 0);
}
function loop(g, c, x, y, z, r, t) {
  return shape(g, c, new T.TorusGeometry(r, t, 6, 32), x, y, z);
}
function slab(g, c, path, x, y, z, d, bevel = 0) {
  const geo = new T.ExtrudeGeometry(path, {
    depth: d,
    bevelEnabled: !!bevel,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 2,
    curveSegments: 12,
  });
  return shape(g, c, geo, x, y, z);
}
function polygon(points) {
  return new T.Shape(points.map(([x, y]) => new T.Vector2(x, y)));
}
function letters(g, c, text, x, y, z, width, height, depth = 0.012) {
  const geo = new TextGeometry(text, { font, size: 1, depth, curveSegments: 3 });
  geo.center();
  geo.computeBoundingBox();
  const size = geo.boundingBox.getSize(new T.Vector3());
  const o = shape(g, c, geo, x, y, z);
  o.scale.set(width / size.x, height / size.y, 1);
}
function arch(g, c, x, y, z, w, h, d) {
  const r = w / 2,
    p = new T.Shape();
  p.moveTo(-r, 0);
  p.lineTo(-r, h - r);
  p.absarc(0, h - r, r, PI, 0, true);
  p.lineTo(r, 0);
  p.closePath();
  return slab(g, c, p, x, y, z, d);
}
function roof(g, x, y, z, w, d, rise, color = tile) {
  const r = group(g, x, y, z);
  const length = hypot(d / 2, rise);
  for (const side of [-1, 1]) {
    const slope = group(r, 0, rise / 2, (side * d) / 4);
    slope.rotation.x = side * atan2(rise, d / 2);
    box(slope, color, 0, 0, 0, w, 0.074, length);
    const count = Math.ceil(w / 0.096);
    for (let i = 0; i <= count; i++) {
      const px = (i / count - 0.5) * w;
      beam(
        slope,
        pick([0xe07b48, 0xb75232, color, color]),
        [px, 0.038, -length / 2],
        [px, 0.038, length / 2],
        0.021,
      );
    }
    box(slope, brick, 0, -0.037, (side * length) / 2, w + 0.03, 0.068, 0.055);
  }
  beam(r, 0xe88a55, [-w * 0.51, rise + 0.045, 0], [w * 0.51, rise + 0.045, 0], 0.055);
}
function shutter(g, x, y, z, w, h, c) {
  box(g, ivory, x, y, z, w + 0.08, h + 0.08, 0.048);
  box(g, ink, x, y, z + 0.029, w, h, 0.032);
  for (const s of [-1, 1]) {
    box(g, c, x + s * w * 0.235, y, z + 0.046, w * 0.429, h * 0.94, 0.035);
    for (let k = -2; k <= 2; k++)
      box(g, c, x + s * w * 0.235, y + k * h * 0.15, z + 0.068, w * 0.36, 0.021, 0.031).rotation.x = 0.35;
  }
  box(g, white, x, y - h / 2 - 0.04, z + 0.036, w + 0.14, 0.047, 0.1);
}

// Dutch Square. The bell hangs in an actual opening above the curved gable.
const church = group(part('Christ_Church'), -0.32, 0, -2.27);
box(church, red, 0, 0.98, 0, 2.64, 1.96, 2.46, 0.04);
const nave = group(church);
nave.rotation.y = PI / 2;
roof(nave, 0, 1.95, 0, 2.6, 2.85, 0.79, 0xb94f32);
for (const s of [-1, 1]) {
  const wall = group(church, s * 1.32, 0, 0, (s * PI) / 2);
  for (let i = -1; i <= 1; i++) {
    shutter(wall, i * 0.77, 0.91, 0, 0.36, 0.94, ivory);
    box(wall, trim, i * 0.77 + 0.36, 0.95, 0.01, 0.095, 1.9, 0.09);
  }
  box(wall, brick, 0, 0.09, 0.04, 2.47, 0.18, 0.08);
}
function facade(g, front) {
  const p = new T.Shape();
  p.moveTo(-1.41, 0);
  p.lineTo(-1.41, 2.1);
  p.lineTo(-1.1, 2.1);
  p.bezierCurveTo(-1, 2.77, -0.55, 2.99, 0, 3.03);
  p.bezierCurveTo(0.55, 2.99, 1, 2.77, 1.1, 2.1);
  p.lineTo(1.41, 2.1);
  p.lineTo(1.41, 0);
  slab(g, red, p, 0, 0, 0, 0.14, 0.017);
  for (const y of [0.12, 1.66, 2.09]) box(g, trim, 0, y, 0.155, 2.9, 0.078, 0.115, 0.012);
  for (const s of [-1, 1]) {
    tube(
      g,
      trim,
      [
        [s * 1.07, 2.1, 0.16],
        [s * 0.92, 2.51, 0.16],
        [s * 0.59, 2.84, 0.16],
        [s * 0.28, 2.96, 0.16],
        [0, 3, 0.16],
      ],
      0.04,
    );
    box(g, trim, s * 0.38, 2.52, 0.16, 0.043, 0.81, 0.055);
    box(g, trim, s * 1.32, 1.07, 0.16, 0.107, 2.13, 0.085);
    post(g, trim, s * 0.74, 1.4, 0.171, 0.124, 0.045, 0.124, 20).rotation.x = PI / 2;
    post(g, ink, s * 0.74, 1.4, 0.198, 0.079, 0.02, 0.079, 20).rotation.x = PI / 2;
  }
  box(g, white, 0, 2.54, 0.2, 0.091, 0.64, 0.049);
  box(g, white, 0, 2.61, 0.2, 0.45, 0.09, 0.05);
  if (front) {
    letters(g, white, 'CHRIST   CHURCH   MELAKA', 0, 1.92, 0.181, 2.23, 0.149);
    letters(g, ivory, '1 7 5 3', 0, 1.758, 0.18, 0.33, 0.067);
  }
  for (const x of [-0.8, 0, 0.8]) {
    arch(g, trim, x, 0.04, 0.166, 0.65, 1.08, 0.025);
    arch(g, 0x512c29, x, 0.045, 0.191, 0.55, 1, 0.025);
    for (let i = -2; i <= 2; i++) box(g, wood, x + i * 0.088, 0.398, 0.222, 0.079, 0.67, 0.019);
    for (const i of [-1, 1]) oval(g, gold, x + i * 0.047, 0.41, 0.249, 0.018);
  }
  for (const x of [-1.2, -0.4, 0.4, 1.2]) {
    box(g, red, x, 0.61, 0.285, 0.158, 1.16, 0.27, 0.015);
    for (const y of [0.11, 1.07]) box(g, trim, x, y, 0.28, 0.23, 0.135, 0.315, 0.018);
  }
  box(g, trim, 0, 1.17, 0.28, 2.72, 0.1, 0.404, 0.022);
  for (let i = 0; i < 2; i++)
    box(g, 0xefcea3, 0, 0.025 + i * 0.045, 0.51 - i * 0.053, 2.76 - i * 0.12, 0.05, 0.32, 0.016);
}
facade(group(church, 0, 0, 1.18), true);
facade(group(church, 0, 0, -1.18, PI), false);
const bell = group(church, 0, 2.995, 1.25);
for (const s of [-1, 1]) {
  box(bell, red, 0.19 * s, 0.17, 0, 0.12, 0.37, 0.19);
  box(bell, trim, 0.19 * s, 0.175, 0, 0.148, 0.051, 0.23);
}
arch(bell, red, 0, 0.286, -0.102, 0.5, 0.32, 0.2);
for (const [y, w] of [
  [0.015, 0.59],
  [0.51, 0.42],
  [0.62, 0.26],
])
  box(bell, trim, 0, y, 0, w, 0.085, 0.24);
post(bell, gold, 0, 0.174, 0, 0.091, 0.182, 0.044);
post(bell, wood, 0, 0.292, 0, 0.014, 0.096);
post(bell, iron, 0, 0.809, 0, 0.014, 0.436);
box(bell, iron, 0, 0.906, 0, 0.192, 0.026, 0.028);
oval(bell, gold, 0, 0.712, 0, 0.055);

const tower = group(part('Tan_Beng_Swee_Clock'), 2.43, 0, -0.26);
box(tower, red, 0, 1.35, 0, 1.03, 2.7, 1.03, 0.027);
for (const [y, w, h] of [
  [0.08, 1.31, 0.16],
  [0.209, 1.16, 0.105],
  [0.96, 1.11, 0.078],
  [1.9, 1.11, 0.081],
  [2.67, 1.14, 0.09],
])
  box(tower, trim, 0, y, 0, w, h, w, 0.018);
for (let i = 0; i < 4; i++) {
  const wall = group(tower, 0, 0, 0, (i * PI) / 2);
  for (const [x, y, w, h] of [
    [0, 0.22, 0.364, 0.625],
    [-0.218, 1.122, 0.202, 0.578],
    [0.218, 1.122, 0.202, 0.578],
  ]) {
    arch(wall, trim, x, y, 0.513, w + 0.092, h + 0.065, 0.043);
    arch(wall, ivory, x, y, 0.55, w, h, 0.029);
    arch(wall, 0xbbded7, x, y + 0.032, 0.578, w - 0.052, h - 0.066, 0.015);
    box(wall, white, x, y + h * 0.41, 0.596, 0.018, h * 0.8, 0.019);
    box(wall, white, x, y + h - w / 2, 0.596, w, 0.022, 0.023);
    box(wall, trim, x, y - 0.023, 0.545, w + 0.086, 0.055, 0.119);
  }
  const clock = group(wall, 0, 2.313, 0.538);
  post(clock, ink, 0, 0, 0, 0.257, 0.049, 0.257, 40).rotation.x = PI / 2;
  post(clock, white, 0, 0, 0.029, 0.224, 0.022, 0.224, 40).rotation.x = PI / 2;
  loop(clock, gold, 0, 0, 0.041, 0.23, 0.012);
  for (let j = 0; j < 12; j++) {
    const a = (j * PI) / 6;
    box(clock, ink, sin(a) * 0.186, cos(a) * 0.186, 0.045, 0.014, j % 3 ? 0.036 : 0.056, 0.013).rotation.z = -a;
  }
  beam(clock, ink, [0, 0, 0.058], [-0.089, 0.082, 0.058], 0.018);
  beam(clock, ink, [0, 0, 0.059], [0.135, 0.086, 0.059], 0.012);
  oval(clock, brick, 0, 0, 0.081, 0.024);
  for (const s of [-1, 1]) beam(wall, wood, [s * 0.445, 2.57, 0.51], [s * 0.47, 2.876, 0.703], 0.034);
}
box(tower, wood, 0, 2.771, 0, 0.89, 0.192, 0.89);
box(tower, brick, 0, 2.88, 0, 1.48, 0.093, 1.48, 0.023);
post(tower, tile, 0, 3.086, 0, 1.06, 0.361, 0.112, 4).rotation.y = PI / 4;
for (const x of [-0.745, 0.745])
  for (const z of [-0.745, 0.745]) beam(tower, 0xe38b49, [x, 2.93, z], [0, 3.302, 0], 0.037);
post(tower, iron, 0, 3.49, 0, 0.018, 0.54);
oval(tower, gold, 0, 3.353, 0, 0.088);
oval(tower, gold, 0, 3.76, 0, 0.034);
box(tower, iron, 0, 3.62, 0, 0.415, 0.021, 0.022);
box(tower, gold, 0.145, 3.62, 0, 0.114, 0.09, 0.03);

const hall = group(part('Stadthuys'), 2.99, 0, -2.708);
box(hall, red, 0, 0.731, 0, 3.504, 1.462, 1.684, 0.034);
roof(hall, 0, 1.467, 0, 3.777, 1.936, 0.516);
for (const side of [0, PI]) {
  const f = group(hall, 0, 0, 0, side);
  box(f, trim, 0, 0.705, 0.848, 3.55, 0.086, 0.1);
  for (let j = -2; j <= 2; j++) {
    shutter(f, j * 0.665, 1.109, 0.854, 0.273, 0.435, ivory);
    arch(f, brick, j * 0.665, 0.018, 0.844, 0.47, 0.592, 0.042);
    arch(f, ink, j * 0.665, 0.016, 0.887, 0.361, 0.532, 0.013);
  }
}
for (const side of [-1, 1]) {
  const f = group(hall, side * 1.75, 0, 0, (side * PI) / 2);
  slab(
    f,
    red,
    polygon([
      [-0.84, 1.45],
      [0, 1.95],
      [0.84, 1.45],
    ]),
    0,
    0,
    -0.038,
    0.041,
  );
  for (const x of [-0.369, 0.369]) for (const y of [0.374, 1.109]) shutter(f, x, y, 0.018, 0.29, 0.416, ivory);
}

const street = part('Jonker_Street');
function shop(x, z, w, h, paint, doors, sign, awning) {
  const g = group(street, x, 0, z);
  box(g, paint, 0, h / 2, 0, w - 0.008, h, 1.37, 0.015);
  roof(g, 0, h, 0, w - 0.014, 1.51, 0.319, pick([tile, 0xa44931, 0xde7545]));
  for (const s of [-1, 1]) {
    const end = group(g, (s * w) / 2, 0, 0, (s * PI) / 2);
    slab(
      end,
      paint,
      polygon([
        [-0.682, h - 0.015],
        [0, h + 0.299],
        [0.682, h - 0.015],
      ]),
      0,
      0,
      -0.049,
      0.044,
    );
    shutter(end, 0, h - 0.381, 0.002, 0.292, 0.411, doors);
  }
  for (const a of [0, PI]) {
    const f = group(g, 0, 0, 0, a);
    for (const s of [-1, 1]) {
      const px = (w * 0.5 - 0.066) * s;
      box(f, ivory, px, h * 0.5, 0.689, 0.098, h + 0.08, 0.088);
      box(f, ivory, px, 0.1, 0.725, 0.13, 0.196, 0.111);
      shutter(f, w * 0.204 * s, h - 0.346, 0.696, w * 0.245, 0.395, doors);
    }
    box(f, ivory, 0, h - 0.65, 0.7, w, 0.085, 0.117);
    box(f, doors, 0, 0.348, 0.695, w - 0.194, 0.694, 0.045);
    for (let j = -1; j <= 1; j++) {
      box(f, ink, j * w * 0.229, 0.378, 0.725, w * 0.195, 0.532, 0.029);
      box(f, 0xe3a55e, j * w * 0.229, 0.43, 0.739, w * 0.16, 0.348, 0.022);
      box(f, doors, j * w * 0.229, 0.465, 0.753, w * 0.186, 0.032, 0.035);
    }
    if (a) continue;
    box(f, paint, 0, h + 0.073, 0.689, w, 0.23, 0.103);
    box(f, ivory, 0, h + 0.176, 0.696, w + 0.012, 0.069, 0.141);
    arch(f, ivory, 0, h + 0.128, 0.646, w * 0.43, 0.203, 0.117);
    oval(f, paint, 0, h + 0.217, 0.766, 0.098, 0.064, 0.015);
    for (const s of [-1, 1]) oval(f, ivory, s * (w / 2 - 0.067), h + 0.266, 0.69, 0.06);
    box(f, doors, 0, h - 0.797, 0.743, w * 0.82, 0.194, 0.064, 0.016);
    letters(f, ivory, sign, 0, h - 0.797, 0.782, w * 0.668, 0.092);
    for (let j = -4; j <= 4; j++) {
      const color = j % 2 ? ivory : awning;
      box(f, color, (j * w) / 9, 0.733, 0.932, w / 9 + 0.001, 0.036, 0.467).rotation.x = 0.372;
      box(f, color, (j * w) / 9, 0.592, 1.141, w / 9, 0.117, 0.031, 0.012);
    }
    for (const s of [-1, 1]) {
      post(f, doors, s * w * 0.432, 0.321, 1.109, 0.022, 0.644);
      oval(f, 0xec3d28, s * w * 0.36, 0.491, 1.08, 0.071, 0.089, 0.071);
      post(f, gold, s * w * 0.36, 0.385, 1.08, 0.014, 0.084);
    }
  }
}
shop(-4.285, -0.811, 1.17, 1.787, 0xffbc57, jade, 'KOPI', 0xc64231);
shop(-3.111, -0.811, 1.165, 1.621, 0xf59b83, 0x834238, 'BABA', mint);
shop(-1.988, -0.811, 1.075, 1.84, 0x79cfc2, jade, 'NYONYA', 0xf07930);
shop(-4.173, -2.844, 1.315, 1.98, 0x6daabb, ink, 'BATIK', 0xe24e32);
shop(-2.854, -2.844, 1.315, 2.144, 0xffd788, 0x984237, 'TEH', jade);

const base = part('Melaka');
const river = (x) => 1.95 - 0.03 * x * x + 0.26 * sin(1.14 * x) - 0.048 * x;
const half = 0.898;
const bank = (x, s) => river(x) + s * half;
box(base, 0x124b50, 0, -0.602, 0, 10.25, 0.382, 8.236, 0.162);
box(base, 0xddaa60, 0, -0.464, 0, 10.21, 0.061, 8.19, 0.03);
box(base, 0x205f60, 0, -0.406, 0, 10.15, 0.096, 8.133, 0.049);
box(base, 0x349eaa, 0, -0.317, 0, 9.989, 0.15, 7.42, 0.066);
box(base, 0xdca45c, 0, -0.601, 4.133, 2.307, 0.314, 0.064, 0.031);
box(base, 0x175251, 0, -0.601, 4.166, 2.233, 0.253, 0.034, 0.014);
letters(base, ivory, 'M E L A K A', 0, -0.599, 4.192, 1.431, 0.155);
for (const s of [-1, 1]) oval(base, gold, s * 0.992, -0.6, 4.191, 0.043, 0.043, 0.021);
const bridgeX = -2.36;
for (const s of [-1, 1]) {
  const points = [];
  for (let i = 0; i <= 100; i++) {
    const x = i / 10 - 5;
    points.push([x, -bank(x, s)]);
  }
  points.push(
    [5, -s * 3.79],
    [4.96, -s * 3.912],
    [4.872, -s * 3.98],
    [4.77, -s * 4],
    [-4.77, -s * 4],
    [-4.872, -s * 3.98],
    [-4.96, -s * 3.912],
    [-5, -s * 3.79],
  );
  for (const [color, y, h] of [
    [0xaa7756, -0.39, 0.284],
    [paving, -0.112, 0.099],
  ]) {
    const land = slab(base, color, polygon(points), 0, y, 0, h, 0.013);
    land.rotation.x = -PI / 2;
  }
  // A subdivided top picks up contact shading along the river and buildings.
  const pavement = new T.PlaneGeometry(10, 1, 125, 56);
  const pos = pavement.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      t = pos.getY(i) + 0.5;
    const end = s * (3.985 - Math.max(0, Math.abs(x) - 4.795));
    pos.setY(i, -(bank(x, s) * (1 - t) + end * t));
  }
  if (s === 1) {
    const idx = pavement.index.array;
    for (let i = 0; i < idx.length; i += 3) [idx[i], idx[i + 1]] = [idx[i + 1], idx[i]];
  }
  shape(base, paving, pavement, 0, 0.005, 0).rotation.x = -PI / 2;
  for (let i = 0; i < 40; i++) {
    const x = (i + 0.5) * 0.25 - 5;
    const curb = group(base, x, 0, bank(x, s), -atan2(bank(x + 0.125, s) - bank(x - 0.125, s), 0.25));
    box(curb, pick([0xeec79c, ivory, 0xe4b088]), 0, -0.031, 0, 0.259, 0.128, 0.135, 0.014);
    if (Math.abs(x - bridgeX) < 0.67) continue;
    if (i % 2 === 0) {
      post(curb, iron, 0, 0.16, s * 0.06, 0.024, 0.326);
      oval(curb, 0xbc864d, 0, 0.33, s * 0.06, 0.041);
    }
    for (const y of [0.14, 0.271]) box(curb, iron, 0, y, s * 0.06, 0.285, 0.021, 0.022);
  }
}
const water = part('Sungai_Melaka');
for (let i = 0; i < 148; i++) {
  const x = rand() * 9.7 - 4.85,
    z = river(x) + (rand() - 0.5) * 1.664;
  oval(
    water,
    pick([0x87e2d5, 0x67c6be, 0x2e919e, 0xc8f4de]),
    x,
    -0.24,
    z,
    0.024 + 0.116 * rand(),
    0.004,
    0.009 + 0.009 * rand(),
  );
}
const bridge = group(part('Bridge'), bridgeX, 0, river(bridgeX), PI / 2);
function bridgeHeight(x) {
  return 0.102 + 0.309 * (1 - (x / 1.143) ** 2);
}
const span = [];
for (let i = 0; i <= 32; i++) {
  const x = (i / 16 - 1) * 1.143;
  span.push([x, bridgeHeight(x)]);
}
const soffit = [];
for (let i = 0; i <= 28; i++) {
  const x = (1 - i / 14) * 0.894;
  soffit.push([x, -0.263 + 0.547 * Math.sqrt(1 - (x / 0.895) ** 2)]);
}
slab(bridge, ivory, polygon([...span, [1.14, -0.262], ...soffit, [-1.14, -0.262]]), 0, 0, -0.426, 0.852, 0.009);
for (let j = -8; j <= 8; j++) {
  const x = j * 0.133,
    y = bridgeHeight(x);
  box(bridge, paving, x, y + 0.031, 0, 0.148, 0.057, 0.842).rotation.z = -0.474 * x;
  for (const s of [-1, 1]) {
    box(bridge, white, x, y + 0.177, 0.404 * s, j % 4 ? 0.037 : 0.079, 0.328, j % 4 ? 0.038 : 0.088);
    box(bridge, red, x, y + 0.351, 0.404 * s, 0.155, 0.054, 0.087).rotation.z = -0.474 * x;
    if (j % 4 === 0) oval(bridge, gold, x, y + 0.416, 0.404 * s, 0.054);
  }
}
for (const s of [-1, 1]) {
  for (const x of [-1, 1]) box(bridge, ivory, x * 1.197, 0.048, 0, 0.192, 0.096, 0.863);
  tube(
    bridge,
    0xcf734b,
    soffit.map(([x, y]) => [x, y + 0.029, s * 0.43]),
    0.028,
  );
}

const boat = group(part('River_Cruise'), 0.798, -0.24, river(0.798), -0.057);
const hull = polygon([
  [-0.93, -0.239],
  [0.579, -0.239],
  [0.874, -0.138],
  [0.991, 0],
  [0.874, 0.138],
  [0.579, 0.239],
  [-0.93, 0.239],
]);
for (const [c, y, h] of [
  [jade, -0.056, 0.146],
  [white, 0.079, 0.081],
  [gold, 0.16, 0.032],
]) {
  slab(boat, c, hull, 0, y, 0, h, 0.012).rotation.x = -PI / 2;
}
box(boat, ink, -0.079, 0.189, 0, 1.575, 0.052, 0.398);
for (const s of [-1, 1]) {
  for (let i = -2; i <= 2; i++) {
    post(boat, white, i * 0.367 - 0.102, 0.374, 0.212 * s, 0.021, 0.42);
    box(boat, 0xe85a32, i * 0.311 - 0.12, 0.248, 0.114 * s, 0.109, 0.136, 0.134, 0.018);
  }
  box(boat, white, -0.112, 0.278, 0.225 * s, 1.521, 0.025, 0.028);
  for (const x of [-0.61, 0.477]) loop(boat, 0xff652f, x, 0.262, 0.249 * s, 0.067, 0.02);
}
box(boat, ivory, -0.103, 0.595, 0, 1.677, 0.059, 0.608, 0.027);
box(boat, 0x17797b, -0.103, 0.64, 0, 1.618, 0.056, 0.561, 0.026);
for (let i = -4; i <= 4; i++) box(boat, 0x39999a, i * 0.181 - 0.103, 0.673, 0, 0.031, 0.016, 0.492);
post(boat, iron, -0.879, 0.468, 0, 0.012, 0.806);
for (let i = 0; i < 14; i++) box(boat, i % 2 ? white : red, -1.016, 0.863 - i * 0.0105, 0, 0.27, 0.0105, 0.012);
box(boat, 0x214374, -0.944, 0.827, 0, 0.132, 0.084, 0.017);
oval(boat, gold, -0.941, 0.827, 0.011, 0.026, 0.026, 0.004);
oval(boat, 0x214374, -0.95, 0.827, 0.014, 0.022, 0.022, 0.004);
oval(boat, gold, -0.979, 0.827, 0.015, 0.011, 0.011, 0.004);

const square = part('Square');
const fountain = group(square, 0.369, 0, 0.322);
for (const [c, r, y, h, top] of [
  [0xcb8564, 0.804, 0.024, 0.048, 0.804],
  [ivory, 0.676, 0.086, 0.099, 0.668],
  [0x72c9c3, 0.57, 0.144, 0.015, 0.57],
  [0xa38b67, 0.197, 0.249, 0.205, 0.119],
  [0x886f53, 0.105, 0.57, 0.56, 0.081],
  [0xa69067, 0.117, 0.644, 0.118, 0.288],
  [0xa58e6b, 0.066, 0.93, 0.456, 0.028],
]) {
  post(fountain, c, 0, y, 0, r, h, top, 24);
}
loop(fountain, white, 0, 0.161, 0, 0.617, 0.053).rotation.x = PI / 2;
loop(fountain, gold, 0, 0.716, 0, 0.274, 0.026).rotation.x = PI / 2;
oval(fountain, gold, 0, 1.193, 0, 0.061);
for (let j = 0; j < 8; j++) {
  const jet = group(fountain, 0, 0, 0, (j * PI) / 4);
  tube(
    jet,
    0xb0f1e3,
    [
      [0.26, 0.712, 0],
      [0.33, 0.681, 0],
      [0.42, 0.482, 0],
      [0.475, 0.147, 0],
    ],
    0.013,
  );
  oval(jet, white, 0.462, 0.164, 0, 0.053, 0.02, 0.053);
}

const garden = part('Riverside');
function hedge(x, z, r, flowers = false) {
  const g = group(garden, x, 0, z);
  post(g, 0xc28559, 0, 0.061, 0, r, 0.121, r * 1.05, 10);
  oval(g, 0x46724a, 0, 0.117, 0, r, 0.557 * r, r);
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4,
      d = r * rand() * 0.806;
    const y = 0.139 + r * 0.41 - d * 0.305;
    oval(
      g,
      pick([0x609747, 0x39815b, 0x83ad48, 0x88b85c]),
      cos(a) * d,
      y,
      sin(a) * d,
      r * 0.369,
      r * 0.267,
      r * 0.342,
    );
    if (flowers) oval(g, pick([pink, 0xff9464, 0xffca44, 0xffe0bb]), cos(a) * d, y + r * 0.244, sin(a) * d, 0.045);
  }
}
function tree(x, z, h) {
  const g = group(garden, x, 0, z);
  beam(g, wood, [0, 0, 0], [-0.093, h * 0.8, 0], h * 0.064, h * 0.034);
  for (let j = 0; j < 7; j++) {
    const a = j * 2.399,
      d = j === 0 ? 0 : h * (0.138 + rand() * 0.129);
    const px = d * cos(a),
      pz = d * sin(a),
      py = h - d * 0.857 + rand() * 0.11;
    beam(g, wood, [0, h * 0.38, 0], [px, py, pz], 0.054, 0.026);
    const r = h * (0.174 + rand() * 0.095);
    const crown = shape(
      g,
      pick([0x387a55, 0x628f38, 0x7ea845, 0x3a9465, 0x96b944]),
      new T.DodecahedronGeometry(r, 1),
      px,
      py,
      pz,
    );
    crown.rotation.set(rand(), rand(), rand());
    crown.scale.y = 0.88;
  }
  hedge(x, z, h * 0.18);
}
function palm(x, z, h, angle) {
  const g = group(garden, x, 0, z, angle);
  for (let j = 0; j < 10; j++) {
    const t = j / 10;
    beam(
      g,
      j % 2 ? 0xbc8153 : 0xab704a,
      [t * t * 0.174, t * h, 0],
      [(t + 0.1) ** 2 * 0.174, (t + 0.1) * h, 0],
      0.081 - t * 0.031,
      0.069 - t * 0.032,
      8,
    );
  }
  const crown = group(g, 0.174, h, 0);
  for (let i = 0; i < 13; i++) {
    const frond = group(crown, 0, 0, 0, i * 2.4);
    const length = (0.62 + rand() * 0.293) * h ** 0.28,
      lift = 0.21 + rand() * 0.495;
    const col = pick([0x41844a, 0x247456, 0x76a435, 0x81b83e, 0x54953a]);
    const vertices = [],
      indices = [];
    for (let j = 0; j <= 12; j++) {
      const t = j / 12,
        w = (j % 2 ? 0.82 : 1) * 0.143 * sin(PI * t) ** 0.6;
      const y = (lift * t * 2.2 - t * t * 1.165) * length;
      vertices.push(t * length, y - w * 0.62, -w, t * length, y, 0, t * length, y - w * 0.62, w);
      if (j)
        for (let k = 0; k < 2; k++) {
          const b = (j - 1) * 3 + k;
          indices.push(b, b + 1, b + 3, b + 1, b + 4, b + 3, b, b + 3, b + 1, b + 1, b + 3, b + 4);
        }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(vertices, 3));
    geo.setIndex(indices);
    const leaf = geo.toNonIndexed();
    leaf.computeVertexNormals();
    shape(frond, col, leaf, 0, 0, 0);
  }
  for (let j = 0; j < 5; j++)
    oval(crown, 0xb78332, 0.099 * sin(j * 1.256), -0.059, 0.096 * cos(j * 1.256), 0.079, 0.104, 0.079);
  hedge(x, z, 0.262);
}
for (const pos of [
  [-4.65, 0.548, 1.974, 1],
  [-1.34, 0.437, 1.38, 1.7],
  [3.49, -0.765, 2.067, 0],
  [4.57, 2.317, 1.79, 0.52],
  [-4.448, 3.118, 1.67, 1.9],
])
  palm(...pos);
for (const pos of [
  [-1.681, -3.231, 2.238],
  [1.388, -3.586, 2.379],
  [4.53, -1.176, 1.326],
  [4.391, 3.246, 1.169],
  [-3.756, 3.449, 1],
  [-4.673, -2.036, 1.256],
])
  tree(...pos);
for (const pos of [
  [-3.946, 0.534],
  [-3.521, 0.565],
  [-0.847, 0.494],
  [1.48, 0.723],
  [1.924, 0.648],
  [3.336, 0.226],
  [3.781, -0.025],
  [4.26, -0.194],
  [4.654, -0.253],
  [-4.612, 3.583],
  [-3.324, 3.203],
  [-1.545, 3.384],
  [-1.086, 3.475],
  [0.886, 3.55],
  [1.349, 3.45],
  [1.779, 3.309],
  [3.986, 3.548],
  [3.488, 3.512],
])
  hedge(...pos, 0.243, true);

function lamp(x, z) {
  const g = group(square, x, 0, z);
  post(g, iron, 0, 0.125, 0, 0.067, 0.25, 0.04);
  post(g, iron, 0, 0.53, 0, 0.026, 0.693, 0.021);
  post(g, gold, 0, 0.833, 0, 0.061, 0.067);
  post(g, ivory, 0, 0.951, 0, 0.074, 0.192, 0.116, 6);
  post(g, iron, 0, 1.081, 0, 0.154, 0.109, 0.022, 6);
  oval(g, gold, 0, 1.148, 0, 0.029);
}
for (const p of [
  [-3.034, 0.574],
  [-1.624, 3.022],
  [1.27, 0.937],
  [2.956, 2.557],
  [-0.634, 3.257],
  [4.739, -0.871],
])
  lamp(...p);
function bench(x, z, angle) {
  const g = group(square, x, 0, z, angle);
  for (const s of [-1, 1]) {
    for (const a of [-1, 1]) post(g, iron, s * 0.291, 0.094, a * 0.093, 0.021, 0.189);
    beam(g, iron, [s * 0.291, 0.159, -0.078], [s * 0.291, 0.416, -0.128], 0.022);
  }
  for (let j = 0; j < 3; j++) box(g, wood, 0, 0.193, (j - 1) * 0.077, 0.768, 0.036, 0.064);
  for (let j = 0; j < 2; j++) box(g, 0xaa5e32, 0, 0.312 + j * 0.079, -0.125, 0.768, 0.062, 0.033);
}
bench(0.17, 3.632, PI);
bench(1.49, -1.355, 0);
function parasol(x, z, c) {
  const g = group(square, x, 0, z);
  post(g, wood, 0, 0.47, 0, 0.022, 0.953);
  post(g, ivory, 0, 0.378, 0, 0.265, 0.058);
  for (let j = 0; j < 10; j++) {
    const piece = new T.CylinderGeometry(0.014, 0.513, 0.222, 1, 1, true, (j * PI) / 5, PI / 5);
    shape(g, j % 2 ? c : ivory, piece, 0, 0.874, 0);
  }
  oval(g, gold, 0, 1.007, 0, 0.042);
  for (let j = 0; j < 3; j++) {
    const seat = group(g, 0, 0, 0, (j * PI * 2) / 3);
    post(seat, wood, 0, 0.126, 0.374, 0.059, 0.252);
    post(seat, c, 0, 0.26, 0.374, 0.106, 0.044);
  }
}
parasol(2.677, 3.295, 0xea5a37);
parasol(3.681, 2.642, 0x2d9c9a);
function person(x, z, angle, color, hat = false, y = 0) {
  const g = group(square, x, y, z, angle);
  g.scale.setScalar(0.84 + rand() * 0.28);
  for (const s of [-1, 1]) {
    post(g, ink, 0.035 * s, 0.068, 0.017 * s, 0.022, 0.135);
    oval(g, wood, 0.035 * s, 0.025, 0.023 + 0.017 * s, 0.024, 0.024, 0.04);
    beam(g, 0xc27950, [s * 0.057, 0.211, 0], [s * 0.077, 0.121, -0.03 * s], 0.02);
  }
  post(g, color, 0, 0.174, 0, 0.071, 0.138, 0.054);
  oval(g, 0xebae79, 0, 0.298, 0, 0.063, 0.071, 0.064);
  oval(g, hat ? ivory : 0x492e24, 0, 0.326, -0.011, 0.069, 0.058, 0.065);
  if (hat) post(g, 0xf6c475, 0, 0.337, 0, 0.099, 0.019);
}
for (const p of [
  [-1.056, 0.058, -0.52, gold, true],
  [-0.843, 0.134, 0.52, mint],
  [-0.586, 0.691, 0.819, red],
  [1.32, 0.168, 1.47, 0x4870ab, true],
  [1.595, 0.015, -1.07, pink],
  [-2.366, 1.833, 0, 0x318399, true, 0.466],
  [-2.519, 3.484, 0.12, 0xec7c33],
  [2.134, 2.863, 1.855, white],
  [3.405, -1.064, -1.22, gold],
  [0.408, -0.536, 2.7, 0xe3863a, true],
])
  person(...p);

// A flower-covered cycle rickshaw by the bridge landing.
const trishaw = group(part('Beca'), -3.177, 0.012, 3.563, -0.186);
for (const [x, z] of [
  [-0.325, 0],
  [0.322, 0],
  [0.295, -0.385],
]) {
  const wheel = group(trishaw, x, 0.146, z);
  loop(wheel, ink, 0, 0, 0, 0.136, 0.02);
  for (let j = 0; j < 6; j++) {
    const a = (j * PI) / 6;
    beam(wheel, ivory, [-0.13 * sin(a), 0.13 * cos(a), 0], [0.13 * sin(a), -0.13 * cos(a), 0], 0.006);
  }
  oval(wheel, gold, 0, 0, 0, 0.034);
}
beam(trishaw, gold, [-0.329, 0.143, 0], [0.325, 0.15, 0], 0.024);
beam(trishaw, gold, [-0.329, 0.143, 0], [-0.27, 0.457, 0], 0.018);
box(trishaw, ink, -0.27, 0.457, 0, 0.047, 0.029, 0.232);
box(trishaw, red, 0.175, 0.236, -0.186, 0.344, 0.185, 0.313, 0.026);
box(trishaw, pink, 0.32, 0.382, -0.184, 0.061, 0.219, 0.311, 0.027);
for (const z of [-0.34, -0.042]) beam(trishaw, wood, [0.31, 0.402, z], [0.277, 0.611, z], 0.016);
oval(trishaw, 0xe74338, 0.156, 0.624, -0.191, 0.286, 0.099, 0.232);
for (let j = 0; j < 13; j++) {
  const a = (j * PI) / 12;
  oval(trishaw, j % 2 ? pink : gold, 0.161 + 0.251 * cos(a), 0.516 + 0.142 * sin(a), 0.008, 0.048);
}
for (let j = 0; j < 6; j++) oval(trishaw, pick([white, gold, pink]), 0.041 + j * 0.043, 0.374, 0.004, 0.038);
await writeModel(scene);
