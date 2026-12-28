// Surface nets SDF-to-mesh builder. Packs all meshes into site/models.bin.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MESH_SPECS } from '../src/sculpt.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_FILE = path.resolve(__dirname, '..', 'site', 'models.bin');

const CUBE_CORNERS = [
  [0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0],
  [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1],
];

const CUBE_EDGES = [
  [0, 1], [2, 3], [4, 5], [6, 7],
  [0, 2], [1, 3], [4, 6], [5, 7],
  [0, 4], [1, 5], [2, 6], [3, 7],
];

function surfaceNets(spec) {
  const { sdf, color, step, min, max } = spec;
  const nx = Math.ceil((max[0] - min[0]) / step) + 1;
  const ny = Math.ceil((max[1] - min[1]) / step) + 1;
  const nz = Math.ceil((max[2] - min[2]) / step) + 1;
  const grid = new Float32Array(nx * ny * nz);
  const idx = (i, j, k) => i + nx * (j + ny * k);

  for (let k = 0; k < nz; k++) {
    const z = min[2] + k * step;
    for (let j = 0; j < ny; j++) {
      const y = min[1] + j * step;
      for (let i = 0; i < nx; i++) {
        const x = min[0] + i * step;
        grid[idx(i, j, k)] = sdf(x, y, z);
      }
    }
  }

  const cellToVert = new Int32Array(nx * ny * nz).fill(-1);
  const positions = [];
  const normals = [];
  const colors = [];
  const indices = [];
  const eps = step * 0.4;

  // Vertex placement: average edge crossings inside every sign-changing cell
  for (let k = 0; k < nz - 1; k++) {
    for (let j = 0; j < ny - 1; j++) {
      for (let i = 0; i < nx - 1; i++) {
        let mask = 0;
        const vals = new Float32Array(8);
        for (let c = 0; c < 8; c++) {
          const [dx, dy, dz] = CUBE_CORNERS[c];
          const v = grid[idx(i + dx, j + dy, k + dz)];
          vals[c] = v;
          if (v < 0) mask |= 1 << c;
        }
        if (mask === 0 || mask === 255) continue;

        let sx = 0, sy = 0, sz = 0, count = 0;
        for (let e = 0; e < 12; e++) {
          const [a, b] = CUBE_EDGES[e];
          const va = vals[a], vb = vals[b];
          if ((va < 0) === (vb < 0)) continue;
          const t = va / (va - vb);
          const ca = CUBE_CORNERS[a], cb = CUBE_CORNERS[b];
          sx += ca[0] + (cb[0] - ca[0]) * t;
          sy += ca[1] + (cb[1] - ca[1]) * t;
          sz += ca[2] + (cb[2] - ca[2]) * t;
          count++;
        }
        const vx = min[0] + (i + sx / count) * step;
        const vy = min[1] + (j + sy / count) * step;
        const vz = min[2] + (k + sz / count) * step;

        // Gradient normal
        const gx = sdf(vx + eps, vy, vz) - sdf(vx - eps, vy, vz);
        const gy = sdf(vx, vy + eps, vz) - sdf(vx, vy - eps, vz);
        const gz = sdf(vx, vy, vz + eps) - sdf(vx, vy, vz - eps);
        const gl = Math.hypot(gx, gy, gz) || 1;
        const nxv = gx / gl, nyv = gy / gl, nzv = gz / gl;

        const col = color(vx, vy, vz);

        cellToVert[idx(i, j, k)] = positions.length / 3;
        positions.push(vx, vy, vz);
        normals.push(nxv, nyv, nzv);
        colors.push(col[0], col[1], col[2]);
      }
    }
  }

  // Emit quads for interior edges crossing the surface (consistent winding from gradient)
  const addQuad = (a, b, c, d, flip) => {
    if (a < 0 || b < 0 || c < 0 || d < 0) return;
    if (!flip) {
      indices.push(a, b, c, a, c, d);
    } else {
      indices.push(a, c, b, a, d, c);
    }
  };

  for (let k = 1; k < nz - 1; k++) {
    for (let j = 1; j < ny - 1; j++) {
      for (let i = 1; i < nx - 1; i++) {
        const v0 = grid[idx(i, j, k)];
        const inside0 = v0 < 0;

        // X edge (i,j,k) -> (i+1,j,k)
        if ((grid[idx(i + 1, j, k)] < 0) !== inside0) {
          addQuad(
            cellToVert[idx(i, j - 1, k - 1)],
            cellToVert[idx(i, j, k - 1)],
            cellToVert[idx(i, j, k)],
            cellToVert[idx(i, j - 1, k)],
            !inside0
          );
        }
        // Y edge (i,j,k) -> (i,j+1,k)
        if ((grid[idx(i, j + 1, k)] < 0) !== inside0) {
          addQuad(
            cellToVert[idx(i - 1, j, k - 1)],
            cellToVert[idx(i - 1, j, k)],
            cellToVert[idx(i, j, k)],
            cellToVert[idx(i, j, k - 1)],
            !inside0
          );
        }
        // Z edge (i,j,k) -> (i,j,k+1)
        if ((grid[idx(i, j, k + 1)] < 0) !== inside0) {
          addQuad(
            cellToVert[idx(i - 1, j - 1, k)],
            cellToVert[idx(i, j - 1, k)],
            cellToVert[idx(i, j, k)],
            cellToVert[idx(i - 1, j, k)],
            !inside0
          );
        }
      }
    }
  }

  return { name: spec.name, positions, normals, colors, indices };
}

function encodeMesh(m) {
  const vc = m.positions.length / 3;
  const ic = m.indices.length;

  const posBuf = Buffer.alloc(vc * 3 * 2);
  const normBuf = Buffer.alloc(vc * 3);
  const colBuf = Buffer.alloc(vc * 3);
  const idxBuf = Buffer.alloc(ic * 4);

  for (let i = 0; i < vc * 3; i++) {
    const q = Math.max(-32767, Math.min(32767, Math.round(m.positions[i] * 20000)));
    posBuf.writeInt16LE(q, i * 2);
    const n = Math.max(-127, Math.min(127, Math.round(m.normals[i] * 127)));
    normBuf.writeInt8(n, i);
    const c = Math.max(0, Math.min(255, Math.round(m.colors[i] * 255)));
    colBuf.writeUInt8(c, i);
  }

  let prev = 0;
  for (let i = 0; i < ic; i++) {
    const cur = m.indices[i];
    idxBuf.writeInt32LE(cur - prev, i * 4);
    prev = cur;
  }

  return {
    meta: {
      name: m.name,
      vertices: vc,
      indices: ic,
      posBytes: posBuf.length,
      normBytes: normBuf.length,
      colBytes: colBuf.length,
      idxBytes: idxBuf.length,
    },
    blob: Buffer.concat([posBuf, normBuf, colBuf, idxBuf]),
  };
}

export function buildModels() {
  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  const encoded = [];
  let totalVerts = 0;
  let totalTris = 0;
  for (const spec of MESH_SPECS) {
    const m = surfaceNets(spec);
    const e = encodeMesh(m);
    encoded.push(e);
    totalVerts += e.meta.vertices;
    totalTris += e.meta.indices / 3;
    console.log(`  mesh ${m.name}: ${e.meta.vertices} verts, ${e.meta.indices / 3} tris`);
  }
  const headerJson = Buffer.from(JSON.stringify({ meshes: encoded.map((e) => e.meta) }), 'utf8');
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32LE(headerJson.length, 0);
  const full = Buffer.concat([lenBuf, headerJson, ...encoded.map((e) => e.blob)]);
  fs.writeFileSync(OUT_FILE, full);
  console.log(`Built ${path.basename(OUT_FILE)}: ${totalVerts} verts, ${totalTris} tris, ${(full.length / 1024).toFixed(1)} KB`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  buildModels();
}
