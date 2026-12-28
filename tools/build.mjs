import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';
import { buildModels } from './build-models.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SITE = path.join(ROOT, 'site');
const FONTS_OUT = path.join(SITE, 'fonts');
const CSV_PATH = path.join(ROOT, 'people.csv');
const KEYS_PATH = path.join(ROOT, 'keys.json');
const LINKS_PATH = path.join(ROOT, 'links.txt');
const FACE_DATA_PATH = path.join(ROOT, 'src', 'face-data.json');

const BASE_URL = process.env.SITE_URL || 'http://127.0.0.1:4173';

function b64url(buf) {
  return Buffer.from(buf).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

// RFC-4180 compliant CSV parser (handles BOM, quoted cells, doubled quotes, embedded newlines, blank rows)
function parseCSV(text) {
  if (text.charCodeAt(0) === 0xfeff) text = text.slice(1);
  const rows = [];
  let row = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];
    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        row.push(cell);
        cell = '';
      } else if (ch === '\r' && next === '\n') {
        row.push(cell);
        rows.push(row);
        row = [];
        cell = '';
        i++;
      } else if (ch === '\n' || ch === '\r') {
        row.push(cell);
        rows.push(row);
        row = [];
        cell = '';
      } else {
        cell += ch;
      }
    }
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }
  return rows.filter((r) => r.some((c) => c.trim() !== ''));
}

function loadPhotoAsDataUrl(fileName) {
  const clean = (fileName || '').trim();
  if (!clean) return '';
  const candidates = [
    path.join(ROOT, 'inputs', 'photos', clean),
    path.join(ROOT, 'inputs', clean),
    path.join(ROOT, clean),
  ];
  const found = candidates.find((p) => fs.existsSync(p));
  if (!found) {
    throw new Error(`Missing photo file referenced in people.csv: "${clean}"`);
  }
  const ext = path.extname(found).toLowerCase();
  const mime = ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg';
  const data = fs.readFileSync(found);
  return `data:${mime};base64,${data.toString('base64')}`;
}

function encryptAESGCM(obj, keyBuf) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-128-gcm', keyBuf, iv);
  const plain = Buffer.from(JSON.stringify(obj), 'utf8');
  const enc = Buffer.concat([cipher.update(plain), cipher.final()]);
  const tag = cipher.getAuthTag();
  return {
    iv: b64url(iv),
    ct: b64url(Buffer.concat([enc, tag])),
  };
}

function copyFonts() {
  fs.mkdirSync(FONTS_OUT, { recursive: true });
  const wanted = [
    ['fraunces', 'fraunces-latin-400-normal.woff2'],
    ['fraunces', 'fraunces-latin-400-italic.woff2'],
    ['fraunces', 'fraunces-latin-600-italic.woff2'],
    ['manrope', 'manrope-latin-400-normal.woff2'],
    ['manrope', 'manrope-latin-700-normal.woff2'],
    ['im-fell-english', 'im-fell-english-latin-400-normal.woff2'],
    ['im-fell-english', 'im-fell-english-latin-400-italic.woff2'],
    ['caveat', 'caveat-latin-600-normal.woff2'],
  ];
  for (const [pkg, file] of wanted) {
    const src = path.join(ROOT, 'node_modules', '@fontsource', pkg, 'files', file);
    if (!fs.existsSync(src)) throw new Error(`Missing font file: ${src}`);
    fs.copyFileSync(src, path.join(FONTS_OUT, file));
  }
}

async function main() {
  // Check face cutouts exist
  if (!fs.existsSync(FACE_DATA_PATH) || !fs.existsSync(path.join(SITE, 'face.webp'))) {
    throw new Error('Face cut-outs missing. Run "python tools/prep-faces.py" first.');
  }

  // Read people.csv
  if (!fs.existsSync(CSV_PATH)) {
    throw new Error('people.csv not found at project root.');
  }
  const rows = parseCSV(fs.readFileSync(CSV_PATH, 'utf8'));
  if (rows.length < 2) {
    throw new Error('people.csv needs a header row and at least one person.');
  }
  const headers = rows[0].map((h) => h.trim().toLowerCase());
  const col = (name) => headers.indexOf(name);

  // Load existing keys so links remain stable across rebuilds
  let keysStore = {};
  if (fs.existsSync(KEYS_PATH)) {
    keysStore = JSON.parse(fs.readFileSync(KEYS_PATH, 'utf8'));
  }

  const seenNames = new Set();
  const dataOut = {};
  const linksLines = [];

  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    const get = (k) => {
      const idx = col(k);
      return idx >= 0 && idx < r.length ? r[idx].trim() : '';
    };
    const name = get('name');
    if (!name) throw new Error(`Row ${i + 1} in people.csv is missing required "name".`);
    if (seenNames.has(name.toLowerCase())) {
      throw new Error(`Duplicate name "${name}" in people.csv. Names must be unique.`);
    }
    seenNames.add(name.toLowerCase());

    const payload = {
      name,
      relation: get('relation'),
      message: get('message'),
      reply: get('reply'),
      item: get('item'),
      joke: get('joke'),
      photo: loadPhotoAsDataUrl(get('photo')),
    };

    if (!keysStore[name]) {
      keysStore[name] = {
        id: b64url(crypto.randomBytes(6)),
        key: b64url(crypto.randomBytes(16)),
      };
    }
    const { id, key } = keysStore[name];
    const keyBuf = Buffer.from(key.replace(/-/g, '+').replace(/_/g, '/'), 'base64');
    dataOut[id] = encryptAESGCM(payload, keyBuf);
    linksLines.push(`${name}: ${BASE_URL}/#${id}.${key}`);
  }

  fs.mkdirSync(SITE, { recursive: true });
  fs.writeFileSync(KEYS_PATH, JSON.stringify(keysStore, null, 2));
  fs.writeFileSync(LINKS_PATH, linksLines.join('\n') + '\n');
  fs.writeFileSync(path.join(SITE, 'data.json'), JSON.stringify(dataOut));

  // Copy bundled Latin fonts
  copyFonts();

  // Build 3D SDF models
  buildModels();

  // Bundle JS with esbuild
  await esbuild.build({
    entryPoints: [path.join(ROOT, 'src', 'main.js')],
    bundle: true,
    minify: true,
    format: 'esm',
    target: ['es2020'],
    outfile: path.join(SITE, 'app.js'),
  });

  // Stamp cache-busting query string on style.css & app.js inside site/index.html
  const indexPath = path.join(SITE, 'index.html');
  if (fs.existsSync(indexPath)) {
    const v = Date.now().toString(36);
    let html = fs.readFileSync(indexPath, 'utf8');
    html = html.replace(/\.\/style\.css(?:\?v=[^"']+)?/g, `./style.css?v=${v}`);
    html = html.replace(/\.\/app\.js(?:\?v=[^"']+)?/g, `./app.js?v=${v}`);
    fs.writeFileSync(indexPath, html, 'utf8');
  }

  console.log(`Done! Built ${seenNames.size} encrypted link(s). See links.txt (keep private!).`);
}

main().catch((err) => {
  console.error('BUILD FAILED:', err.message);
  process.exit(1);
});
