import fs from 'node:fs/promises';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import sharp from 'sharp';

const execFileAsync = promisify(execFile);
const ROOT = path.resolve(import.meta.dir, '..');
const MANIFEST_PATH = path.join(ROOT, 'scripts', 'image-manifest.json');
const OUT_DIR = path.join(ROOT, 'public', 'images');
const DIM_PATH = path.join(ROOT, 'src', 'data', 'image-dimensions.json');
const TMP_DIR = path.join(ROOT, '.tmp-img-dl');
const CONCURRENCY = 8;

async function fetchWithRetry(url, retries = 3) {
  let lastErr;
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; akamerlander-astro-sync/1.0)' },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`);
      return Buffer.from(await res.arrayBuffer());
    } catch (err) {
      lastErr = err;
      await new Promise((r) => setTimeout(r, 600 * (i + 1)));
    }
  }
  throw lastErr;
}

async function convertWithFfmpeg(inputBuf, outPath, maxWidth, quality, id) {
  await fs.mkdir(TMP_DIR, { recursive: true });
  const tmpIn = path.join(TMP_DIR, `${id}.src`);
  await fs.writeFile(tmpIn, inputBuf);
  try {
    await execFileAsync('ffmpeg', [
      '-y',
      '-loglevel',
      'error',
      '-i',
      tmpIn,
      '-vf',
      `scale='min(${maxWidth},iw)':-2`,
      '-c:v',
      'libwebp',
      '-quality',
      String(quality),
      outPath,
    ]);
    const meta = await sharp(outPath).metadata();
    return { width: meta.width ?? 0, height: meta.height ?? 0 };
  } finally {
    await fs.rm(tmpIn, { force: true });
  }
}

async function processItem(item, dims) {
  const outPath = path.join(OUT_DIR, `${item.id}.webp`);
  const maxWidth = item.kind === 'topo' ? 1800 : 1400;
  const quality = item.kind === 'topo' ? 85 : 80;

  try {
    const stat = await fs.stat(outPath);
    if (stat.size > 0 && dims[item.id]?.width && dims[item.id]?.height) {
      return { id: item.id, status: 'cached', bytes: stat.size };
    }
  } catch {
    // not downloaded yet
  }

  const buf = await fetchWithRetry(item.url);

  try {
    const info = await sharp(buf)
      .rotate()
      .resize({ width: maxWidth, withoutEnlargement: true })
      .webp({ quality, effort: 4 })
      .toFile(outPath);
    dims[item.id] = { width: info.width, height: info.height };
    return { id: item.id, status: 'ok', bytes: info.size };
  } catch {
    const info = await convertWithFfmpeg(buf, outPath, maxWidth, quality, item.id);
    const stat = await fs.stat(outPath);
    dims[item.id] = { width: info.width, height: info.height };
    return { id: item.id, status: 'ffmpeg', bytes: stat.size };
  }
}

async function main() {
  const manifest = JSON.parse(await fs.readFile(MANIFEST_PATH, 'utf8'));
  await fs.mkdir(OUT_DIR, { recursive: true });
  await fs.mkdir(path.dirname(DIM_PATH), { recursive: true });

  let dims = {};
  try {
    dims = JSON.parse(await fs.readFile(DIM_PATH, 'utf8'));
  } catch {
    dims = {};
  }

  let idx = 0;
  let totalBytes = 0;
  let ok = 0;
  let cached = 0;
  let fallback = 0;
  const failed = [];

  async function worker() {
    while (idx < manifest.length) {
      const i = idx++;
      const item = manifest[i];
      try {
        const res = await processItem(item, dims);
        totalBytes += res.bytes;
        if (res.status === 'cached') cached++;
        else if (res.status === 'ffmpeg') fallback++;
        else ok++;
        if ((ok + cached + fallback) % 25 === 0) {
          console.log(`Progress: ${ok + cached + fallback}/${manifest.length} done...`);
        }
      } catch (err) {
        failed.push({ id: item.id, url: item.url, error: String(err) });
        console.error(`FAIL [${item.id}]: ${err}`);
      }
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));
  await fs.rm(TMP_DIR, { recursive: true, force: true });

  const sortedDims = Object.fromEntries(
    Object.keys(dims)
      .sort()
      .map((k) => [k, dims[k]]),
  );
  await fs.writeFile(DIM_PATH, JSON.stringify(sortedDims, null, 2) + '\n', 'utf8');

  console.log(
    `Done! ok=${ok} cached=${cached} ffmpeg=${fallback} failed=${failed.length} total=${(totalBytes / (1024 * 1024)).toFixed(2)} MB`,
  );
  if (failed.length > 0) {
    console.error('Failed items:', failed);
    process.exitCode = 1;
  }
}

main();
