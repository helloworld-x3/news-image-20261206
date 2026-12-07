// news-image-20261206 — Weekly News card for Sunday, December 6, 2026.
//
// Lead: former U.S. Army Maj. Nidal Hasan, convicted of killing 13 people in the
// 2009 Fort Hood shooting, was executed by firing squad at Fort Hood on Saturday,
// December 5, 2026 — the first U.S. military execution in 65 years (since 1961)
// and the first by firing squad since World War II.
//
// This program copies the card image (entry.png, next to this file) to the output
// directory. Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Before copying, it runs a pre-flight check on entry.png: the file must exist,
// must be a PNG or JPEG (checked by its magic bytes), its pixel size must parse
// from the PNG IHDR or the JPEG frame header, and it must be at most 1 MiB and
// at most 1024 by 1024 pixels. Any failure is reported on stderr and the program
// exits with code 1 without copying anything.

import { copyFileSync, existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const MAX_BYTES = 1_048_576; // 1 MiB
const MAX_WIDTH = 1024;
const MAX_HEIGHT = 1024;

const entryPath = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// ---- pre-flight check -------------------------------------------------------

if (!existsSync(entryPath)) {
  console.error('pre-flight: entry.png is missing next to main.ts');
  process.exit(1);
}

const bytes = readFileSync(entryPath);

if (bytes.length > MAX_BYTES) {
  console.error(`pre-flight: entry.png is ${bytes.length.toLocaleString('en-US')} bytes (max ${MAX_BYTES.toLocaleString('en-US')})`);
  process.exit(1);
}

const size = imageSize(bytes);
if (size === null) {
  console.error('pre-flight: entry.png is neither a PNG nor a JPEG whose size can be read from its first bytes');
  process.exit(1);
}
if (size.width > MAX_WIDTH || size.height > MAX_HEIGHT) {
  console.error(`pre-flight: entry.png is ${size.width}x${size.height} pixels (max ${MAX_WIDTH}x${MAX_HEIGHT})`);
  process.exit(1);
}
if (size.width < 1 || size.height < 1) {
  console.error(`pre-flight: entry.png has an invalid size of ${size.width}x${size.height} pixels`);
  process.exit(1);
}

console.log(`pre-flight: entry.png OK (${bytes.length.toLocaleString('en-US')} bytes, ${size.width}x${size.height} pixels)`);

// ---- copy -------------------------------------------------------------------

// Copy, then verify the copy byte-for-byte in size: a short or failed write
// must not pass silently as a good entry.
copyFileSync(entryPath, join(outDir, 'entry.png'));
const copiedBytes = statSync(join(outDir, 'entry.png')).size;
if (copiedBytes !== bytes.length) {
  console.error(`copy check: out/entry.png is ${copiedBytes.toLocaleString('en-US')} bytes, expected ${bytes.length.toLocaleString('en-US')}`);
  process.exit(1);
}
console.log(`copied entry.png to ${join(outDir, 'entry.png')} (${copiedBytes.toLocaleString('en-US')} bytes, verified)`);

/** Width and height from a PNG's IHDR chunk or a JPEG's frame header, or null. */
function imageSize(b: Buffer): { width: number; height: number } | null {
  const u16 = (at: number): number => (b[at]! << 8) | b[at + 1]!;
  const u32 = (at: number): number => ((b[at]! << 24) | (b[at + 1]! << 16) | (b[at + 2]! << 8) | b[at + 3]!) >>> 0;

  // PNG: 8-byte signature, then the IHDR chunk at offset 12.
  const pngSig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (b.length >= 24 && pngSig.every((v, i) => b[i] === v) && b.toString('ascii', 12, 16) === 'IHDR') {
    return { width: u32(16), height: u32(20) };
  }

  // JPEG: SOI marker, then walk the segments to the first frame header (SOF).
  if (b.length < 3 || b[0] !== 0xff || b[1] !== 0xd8 || b[2] !== 0xff) return null;
  let at = 2;
  while (at + 9 <= b.length && b[at] === 0xff) {
    const marker = b[at + 1]!;
    if (marker === 0xff) {
      at += 1;
    } else if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) {
      at += 2;
    } else if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { width: u16(at + 7), height: u16(at + 5) };
    } else if (marker === 0xd9 || marker === 0xda) {
      return null;
    } else {
      at += 2 + u16(at + 2);
    }
  }
  return null;
}
