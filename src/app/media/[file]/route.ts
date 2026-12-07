/**
 * Serves /public/videos/<file>.mp4 with HTTP Range support (206 Partial Content).
 *
 * Why: on Cloudflare Workers the static-asset layer ignores the Range header and always sends the whole
 * file with 200. Chrome copes, but Safari (iPhone, iPad, Mac) will not play a video unless the server
 * answers range requests, so the videos "don't open" there. See src/lib/video.ts.
 *
 * On Cloudflare the file is read through the ASSETS binding (OpenNext puts the request's env on a global);
 * under `next dev` / `next start` it is fetched from this same server's /videos path. The ASSETS binding
 * returns no Content-Length, so file sizes come from sizes.json (written by scripts/video-sizes.mjs on build).
 */
import type { NextRequest } from "next/server";
import sizes from "./sizes.json";

const NAME = /^[a-z0-9-]+\.mp4$/;
/** Longest piece sent for an open-ended range ("bytes=N-"); the browser asks again for the rest. */
const MAX_CHUNK = 4 * 1024 * 1024;

type Fetcher = { fetch(input: URL, init?: RequestInit): Promise<Response> };
type CloudflareContext = { env?: { ASSETS?: Fetcher } };

/** The whole file. The Range header is not passed on (Cloudflare ignores it, Next's own server errors on bad ranges). */
function loadFile(req: NextRequest, file: string) {
  const url = new URL(`/videos/${file}`, req.url);
  const cf = (globalThis as unknown as Record<symbol, CloudflareContext | undefined>)[Symbol.for("__cloudflare-context__")];
  return cf?.env?.ASSETS ? cf.env.ASSETS.fetch(url) : fetch(url);
}

/** Drops a body we won't send, without waiting for it. */
function drop(body: ReadableStream | null) {
  body?.cancel().catch(() => {});
}

function baseHeaders(upstream: Response) {
  const h = new Headers({
    "Content-Type": "video/mp4",
    "Accept-Ranges": "bytes",
    "Cache-Control": "public, max-age=86400",
  });
  const etag = upstream.headers.get("etag");
  if (etag) h.set("ETag", etag);
  return h;
}

/** Parses a single "bytes=start-end" range against the file size. null = no usable range, "bad" = unsatisfiable. */
function parseRange(header: string | null, size: number): { start: number; end: number } | null | "bad" {
  const m = header?.match(/^bytes=(\d*)-(\d*)$/);
  if (!m || (m[1] === "" && m[2] === "")) return null;
  let start: number;
  let end: number;
  if (m[1] === "") {
    // suffix range: the last N bytes
    const n = Number(m[2]);
    if (n === 0) return "bad";
    start = Math.max(0, size - n);
    end = size - 1;
  } else {
    start = Number(m[1]);
    end = m[2] === "" ? Math.min(size - 1, start + MAX_CHUNK - 1) : Math.min(Number(m[2]), size - 1);
  }
  if (start >= size || start > end) return "bad";
  return { start, end };
}

/** Passes through bytes [start, start + length) of a stream. */
function sliceStream(body: ReadableStream<Uint8Array>, start: number, length: number) {
  const reader = body.getReader();
  let pos = 0;
  let left = length;
  return new ReadableStream<Uint8Array>({
    async pull(ctrl) {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) return ctrl.close();
        const chunkStart = pos;
        pos += value.length;
        if (pos <= start) continue; // still before the range
        const from = Math.max(0, start - chunkStart);
        const piece = value.subarray(from, Math.min(value.length, from + left));
        left -= piece.length;
        ctrl.enqueue(piece);
        if (left <= 0) {
          ctrl.close();
          reader.cancel().catch(() => {});
        }
        return;
      }
    },
    cancel(reason) {
      return reader.cancel(reason);
    },
  });
}

/** On Workers a streamed body needs a FixedLengthStream to keep its Content-Length. */
function withLength(stream: ReadableStream<Uint8Array>, length: number) {
  const FLS = (globalThis as unknown as { FixedLengthStream?: new (n: number) => TransformStream<Uint8Array, Uint8Array> }).FixedLengthStream;
  if (!FLS) return stream;
  const fixed = new FLS(length);
  stream.pipeTo(fixed.writable).catch(() => {});
  return fixed.readable;
}

async function serve(req: NextRequest, file: string, head: boolean) {
  if (!NAME.test(file)) return new Response("Not found", { status: 404 });
  const known = (sizes as Record<string, number>)[file];
  const upstream = await loadFile(req, file);
  if (!upstream.ok || !upstream.body) {
    drop(upstream.body);
    return new Response("Not found", { status: 404 });
  }
  const h = baseHeaders(upstream);

  // Size: from the build-time list, else the response header, else (a file added without rebuilding) by reading it.
  let size = known ?? Number(upstream.headers.get("content-length") || NaN);
  let body: ReadableStream<Uint8Array> | null = upstream.body;
  let buffer: ArrayBuffer | null = null;
  if (!Number.isFinite(size) || size <= 0) {
    buffer = await upstream.arrayBuffer();
    size = buffer.byteLength;
    body = null;
  }

  const r = parseRange(req.headers.get("range"), size);
  if (r === "bad" || head) drop(body);

  if (r === "bad") {
    h.set("Content-Range", `bytes */${size}`);
    return new Response(null, { status: 416, headers: h });
  }
  if (!r) {
    // no range asked: the whole file
    h.set("Content-Length", String(size));
    if (head) return new Response(null, { status: 200, headers: h });
    const whole = buffer ?? withLength(body!, size);
    return new Response(whole, { status: 200, headers: h });
  }

  const length = r.end - r.start + 1;
  h.set("Content-Range", `bytes ${r.start}-${r.end}/${size}`);
  h.set("Content-Length", String(length));
  if (head) return new Response(null, { status: 206, headers: h });
  const part = buffer ? buffer.slice(r.start, r.end + 1) : withLength(sliceStream(body!, r.start, length), length);
  return new Response(part, { status: 206, headers: h });
}

export async function GET(req: NextRequest, ctx: RouteContext<"/media/[file]">) {
  return serve(req, (await ctx.params).file, false);
}

export async function HEAD(req: NextRequest, ctx: RouteContext<"/media/[file]">) {
  return serve(req, (await ctx.params).file, true);
}
