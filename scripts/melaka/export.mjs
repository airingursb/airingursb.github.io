// node scripts/melaka/model.mjs
// npx gltfpack@1.3.0 -i output/melaka/melaka.glb -o public/diorama/models/melaka.glb -cc -kn
import { Scene, Mesh, MeshStandardMaterial, Float32BufferAttribute } from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { mkdir, writeFile } from 'node:fs/promises';

// Node supplies Blob but not the async adapter used by GLTFExporter.
globalThis.FileReader = class {
  async readAsArrayBuffer(blob) {
    this.result = await blob.arrayBuffer();
    this.onloadend();
  }
};

// Bake short-range contact shading into vertex colors. Rasterize the model
// from evenly spaced directions, accumulating occlusion on front-facing vertices.
function shade(geometry) {
  const { position, normal, color } = geometry.attributes;
  const count = position.count;
  const n = 896,
    scale = n / 15;
  const depth = new Float32Array(n * n),
    shadow = new Float32Array(count),
    light = new Float32Array(count);
  const u = new Float32Array(count),
    v = new Float32Array(count),
    w = new Float32Array(count);
  for (let j = 0; j < 48; j++) {
    const y = (j + 0.5) / 24 - 1,
      r = Math.sqrt(1 - y * y);
    const c = Math.cos(j * 2.39996),
      s = Math.sin(j * 2.39996);
    depth.fill(-100);
    for (let i = 0; i < count; i++) {
      const px = position.getX(i),
        py = position.getY(i) - 1,
        pz = position.getZ(i);
      u[i] = n / 2 + scale * (px * s - pz * c);
      v[i] = n / 2 + scale * (py * r - (px * c + pz * s) * y);
      w[i] = py * y + (px * c + pz * s) * r;
    }
    for (let a = 0; a < count; a += 3) {
      const b = a + 1,
        d = a + 2;
      const bx = u[b] - u[a],
        by = v[b] - v[a],
        dx = u[d] - u[a],
        dy = v[d] - v[a];
      const det = bx * dy - by * dx;
      if (Math.abs(det) < 0.00001) continue;
      const x0 = Math.ceil(Math.min(u[a], u[b], u[d])),
        x1 = Math.max(u[a], u[b], u[d]);
      const y0 = Math.ceil(Math.min(v[a], v[b], v[d])),
        y1 = Math.max(v[a], v[b], v[d]);
      for (let py = y0; py <= y1; py++)
        for (let px = x0; px <= x1; px++) {
          const f = ((px - u[a]) * dy - (py - v[a]) * dx) / det,
            g = ((py - v[a]) * bx - (px - u[a]) * by) / det;
          if (f < 0 || g < 0 || f + g > 1) continue;
          const k = py * n + px;
          depth[k] = Math.max(depth[k], w[a] + f * (w[b] - w[a]) + g * (w[d] - w[a]));
        }
    }
    for (let i = 0; i < count; i++) {
      const dot = normal.getY(i) * y + (normal.getX(i) * c + normal.getZ(i) * s) * r;
      if (dot <= 0) continue;
      const dist = depth[Math.round(v[i]) * n + Math.round(u[i])] - w[i];
      light[i] += dot;
      if (dist * dot > 0.012) shadow[i] += dot / (1 + dist * dist * 3);
    }
  }
  for (let i = 0; i < count; i++) {
    const value = 1 - (0.76 * shadow[i]) / (light[i] || 1);
    color.setXYZ(i, color.getX(i) * value, color.getY(i) * value, color.getZ(i) * value);
  }
}

export async function writeModel(scene) {
  const out = new Scene(),
    pieces = [];
  const paint = new MeshStandardMaterial({ vertexColors: true, roughness: 0.86 });
  scene.updateMatrixWorld();
  for (const part of scene.children) {
    const parts = [];
    part.traverse((o) => {
      if (!o.isMesh) return;
      const geo = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry;
      geo.applyMatrix4(o.matrixWorld);
      geo.deleteAttribute('uv');
      const count = geo.attributes.position.count;
      const color = new Float32BufferAttribute(new Float32Array(count * 3), 3);
      for (let i = 0; i < count; i++) o.material.color.toArray(color.array, i * 3);
      geo.setAttribute('color', color);
      parts.push(geo);
    });
    const merged = mergeGeometries(parts);
    const mesh = new Mesh(merged, paint);
    mesh.name = part.name;
    pieces.push(merged);
    out.add(mesh);
  }
  const full = mergeGeometries(pieces);
  shade(full);
  let offset = 0;
  for (const geo of pieces) {
    const data = geo.attributes.color.array;
    data.set(full.attributes.color.array.subarray(offset, offset + data.length));
    offset += data.length;
  }
  const result = await new GLTFExporter().parseAsync(out, { binary: true });
  await mkdir('output/melaka', { recursive: true });
  await writeFile('output/melaka/melaka.glb', new Uint8Array(result));
  console.log(full.attributes.position.count / 3, 'triangles');
}
