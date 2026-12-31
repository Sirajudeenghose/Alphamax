/**
 * Loads an all-intra MP4 frame by frame with HTTP range requests, at full
 * quality. Every frame stands alone, so a sparse set across the whole clip is
 * fetched first (scrubbing works at once), then the gaps are filled in,
 * nearest to the playhead first.
 */
import { parseMp4, type ParsedMp4 } from "./mp4-parser";

const HEAD_BYTES = 64 * 1024;
const STRIDE = 8;
const PARALLEL = 6;

async function getRange(src: string, start: number, end: number): Promise<Response> {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(src, { headers: { Range: `bytes=${start}-${end - 1}` } });
      if (res.ok) return res;
      throw new Error(`HTTP ${res.status} for ${src}`);
    } catch (e) {
      if (attempt === 3) throw e;
      await new Promise((r) => setTimeout(r, 500 * attempt));
    }
  }
}

const bytes = async (src: string, start: number, end: number) =>
  new Uint8Array(await (await getRange(src, start, end)).arrayBuffer());

export async function loadProgressive(
  src: string,
  /** Frame currently wanted on screen. */
  target: () => number,
  onIndex: (parsed: ParsedMp4) => void,
  onFrames: () => void
): Promise<void> {
  const first = await getRange(src, 0, HEAD_BYTES);
  const head = new Uint8Array(await first.arrayBuffer());
  // A server without range support sends the whole file.
  if (first.status !== 206) {
    onIndex(parseMp4(head.buffer));
    onFrames();
    return;
  }

  // Walk the top-level boxes to the index (moov), wherever it sits.
  let offset = 0;
  let parsed: ParsedMp4 | null = null;
  while (!parsed) {
    const header =
      offset + 16 <= head.length
        ? head.subarray(offset, offset + 16)
        : await bytes(src, offset, offset + 16);
    const size = new DataView(header.buffer, header.byteOffset).getUint32(0);
    const type = String.fromCharCode(...header.subarray(4, 8));
    if (size < 8) throw new Error(`No usable moov box in ${src}`);
    if (type === "moov") {
      const moov =
        offset + size <= head.length
          ? head.slice(offset, offset + size)
          : await bytes(src, offset, offset + size);
      parsed = parseMp4(moov.buffer);
    }
    offset += size;
  }

  const frames = parsed.frameIndex;
  onIndex(parsed);

  /** Fetch frames [from, to), which sit next to each other in the file. */
  const fill = async (from: number, to: number) => {
    const start = frames[from].offset;
    const last = frames[to - 1];
    const block = await bytes(src, start, last.offset + last.size);
    for (let i = from; i < to; i++) {
      const at = frames[i].offset - start;
      frames[i].data = block.slice(at, at + frames[i].size);
    }
    onFrames();
  };

  const pool = async (next: () => [number, number] | undefined) => {
    const run = async () => {
      for (let job = next(); job; job = next()) await fill(...job);
    };
    await Promise.all(Array.from({ length: PARALLEL }, run));
  };

  // Pass 1: every eighth frame, in playback order.
  const sparse: [number, number][] = [];
  for (let i = 0; i < frames.length; i += STRIDE) sparse.push([i, i + 1]);
  await pool(() => sparse.shift());

  // Pass 2: the frames between them, nearest the playhead first.
  const gaps: [number, number][] = [];
  for (let i = 1; i < frames.length; i += STRIDE) {
    const end = Math.min(i + STRIDE - 1, frames.length);
    if (end > i) gaps.push([i, end]);
  }
  await pool(() => {
    if (!gaps.length) return undefined;
    const t = target();
    let best = 0;
    gaps.forEach((g, i) => {
      if (Math.abs(g[0] - t) < Math.abs(gaps[best][0] - t)) best = i;
    });
    return gaps.splice(best, 1)[0];
  });
}
