export interface TypstLoadProgress {
  percent: number;
  stage: string;
  detail?: string;
}

const TYPST_CACHE_NAME = 'typst-assets-v1';

const ESTIMATED_WIRE_BYTES: Record<string, number> = {
  'typst_ts_web_compiler_bg.wasm': 10_900_000,
  'typst_ts_renderer_bg.wasm': 420_000,
  'NotoSerifDevanagari-Regular.ttf': 150_000,
  'NotoSerifDevanagari-Bold.ttf': 155_000,
  'NotoSansDevanagari-Regular.ttf': 130_000,
  'NotoSans-Regular.ttf': 270_000,
};

function estimateBytes(url: string): number {
  for (const [name, size] of Object.entries(ESTIMATED_WIRE_BYTES)) {
    if (url.endsWith(name)) return size;
  }
  return 250_000;
}

function formatMb(bytes: number): string {
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

async function fetchAssetWithProgress(
  url: string,
  mimeType: string,
  cache: Cache | null,
  onChunk: (loaded: number, total: number) => void
): Promise<Uint8Array> {
  if (cache) {
    try {
      const hit = await cache.match(url);
      if (hit) {
        const buf = new Uint8Array(await hit.arrayBuffer());
        onChunk(buf.byteLength, buf.byteLength);
        return buf;
      }
    } catch {
      // CacheStorage can fail in private contexts; continue to network fetch
    }
  }

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed to fetch PDF asset: ${url}`);
  }

  const headerLen = Number(res.headers.get('Content-Length') || '0');
  const totalEst = headerLen > 0 ? headerLen : estimateBytes(url);

  if (!res.body) {
    const buf = new Uint8Array(await res.arrayBuffer());
    onChunk(buf.byteLength, buf.byteLength);
    if (cache) {
      await cache.put(url, new Response(buf.slice(), { headers: { 'Content-Type': mimeType } })).catch(() => undefined);
    }
    return buf;
  }

  const reader = res.body.getReader();
  const chunks: Uint8Array[] = [];
  let loaded = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (value) {
      chunks.push(value);
      loaded += value.byteLength;
      onChunk(loaded, Math.max(loaded, totalEst));
    }
  }

  const out = new Uint8Array(loaded);
  let offset = 0;
  for (const chunk of chunks) {
    out.set(chunk, offset);
    offset += chunk.byteLength;
  }

  if (cache) {
    await cache.put(url, new Response(out.slice(), { headers: { 'Content-Type': mimeType } })).catch(() => undefined);
  }
  onChunk(loaded, loaded);
  return out;
}

type TypstSingleton = typeof import('@myriaddreamin/typst.ts')['$typst'];

let initCompilerPromise: Promise<TypstSingleton> | null = null;
let fontLoadPromise: Promise<Uint8Array[]> | null = null;
let rendererBytesPromise: Promise<Uint8Array> | null = null;
let resolvedRendererBytes: Uint8Array | null = null;

const PROD_COMPILER_WASM_URL = 'https://assets.mantrapdf.in/typst_ts_web_compiler_bg.wasm';

function resolveCompilerWasmUrl(normalizedBase: string): string {
  const host = typeof self !== 'undefined' && self.location ? self.location.hostname : '';
  if (!host || host === 'localhost' || host === '127.0.0.1' || host === '::1') {
    return `${normalizedBase}pdf-assets/typst_ts_web_compiler_bg.wasm`;
  }
  return PROD_COMPILER_WASM_URL;
}

export async function ensureTypstEngine(
  basePath: string,
  needRenderer: boolean,
  onProgress?: (update: TypstLoadProgress) => void
): Promise<TypstSingleton> {
  const normalizedBase = basePath.endsWith('/') ? basePath : `${basePath}/`;
  const compilerWasmUrl = resolveCompilerWasmUrl(normalizedBase);
  const rendererWasmUrl = `${normalizedBase}pdf-assets/typst_ts_renderer_bg.wasm`;
  const fontUrls = [
    `${normalizedBase}pdf-assets/NotoSerifDevanagari-Regular.ttf`,
    `${normalizedBase}pdf-assets/NotoSerifDevanagari-Bold.ttf`,
    `${normalizedBase}pdf-assets/NotoSansDevanagari-Regular.ttf`,
    `${normalizedBase}pdf-assets/NotoSans-Regular.ttf`,
  ];

  const trackedUrls = [compilerWasmUrl, ...fontUrls, ...(needRenderer ? [rendererWasmUrl] : [])];
  const progressMap = new Map<string, { loaded: number; total: number }>();
  for (const u of trackedUrls) {
    progressMap.set(u, { loaded: 0, total: estimateBytes(u) });
  }

  const emitFetchProgress = () => {
    if (!onProgress) return;
    let sumLoaded = 0;
    let sumTotal = 0;
    for (const v of progressMap.values()) {
      sumLoaded += v.loaded;
      sumTotal += v.total;
    }
    const ratio = sumTotal > 0 ? Math.min(1, sumLoaded / sumTotal) : 0;
    const pct = Math.round(5 + ratio * 75);
    onProgress({
      percent: pct,
      stage: 'Loading PDF engine & Devanagari fonts…',
      detail: `${formatMb(sumLoaded)} / ${formatMb(sumTotal)}`,
    });
  };

  if (initCompilerPromise) {
    if (needRenderer && !rendererBytesPromise) {
      const cache = typeof caches !== 'undefined' ? await caches.open(TYPST_CACHE_NAME).catch(() => null) : null;
      rendererBytesPromise = fetchAssetWithProgress(rendererWasmUrl, 'application/wasm', cache, () => undefined).then((b) => {
        resolvedRendererBytes = b;
        return b;
      });
    }
    onProgress?.({ percent: 82, stage: 'Preparing layout…' });
    return initCompilerPromise;
  }

  initCompilerPromise = (async () => {
    const cache = typeof caches !== 'undefined' ? await caches.open(TYPST_CACHE_NAME).catch(() => null) : null;

    if (!fontLoadPromise) {
      fontLoadPromise = Promise.all(
        fontUrls.map((url) =>
          fetchAssetWithProgress(url, 'font/ttf', cache, (loaded, total) => {
            progressMap.set(url, { loaded, total });
            emitFetchProgress();
          })
        )
      );
    }

    const compilerFetch = fetchAssetWithProgress(
      compilerWasmUrl,
      'application/wasm',
      cache,
      (loaded, total) => {
        progressMap.set(compilerWasmUrl, { loaded, total });
        emitFetchProgress();
      }
    );

    if (needRenderer && !rendererBytesPromise) {
      rendererBytesPromise = fetchAssetWithProgress(
        rendererWasmUrl,
        'application/wasm',
        cache,
        (loaded, total) => {
          progressMap.set(rendererWasmUrl, { loaded, total });
          emitFetchProgress();
        }
      ).then((b) => {
        resolvedRendererBytes = b;
        return b;
      });
    }

    const [{ $typst, TypstSnippet }, fontBuffers, compilerBytes] = await Promise.all([
      import('@myriaddreamin/typst.ts/dist/esm/contrib/snippet.mjs'),
      fontLoadPromise,
      compilerFetch,
    ]);

    if (needRenderer && rendererBytesPromise) {
      await rendererBytesPromise;
    }

    $typst.setCompilerInitOptions({
      getModule: () => ({ module_or_path: compilerBytes }),
    });
    $typst.setRendererInitOptions({
      getModule: () => {
        if (resolvedRendererBytes) {
          return { module_or_path: resolvedRendererBytes };
        }
        if (!rendererBytesPromise) {
          rendererBytesPromise = (async () => {
            const lazyCache =
              typeof caches !== 'undefined' ? await caches.open(TYPST_CACHE_NAME).catch(() => null) : null;
            const b = await fetchAssetWithProgress(
              rendererWasmUrl,
              'application/wasm',
              lazyCache,
              () => undefined
            );
            resolvedRendererBytes = b;
            return b;
          })();
        }
        return rendererBytesPromise;
      },
    });
    $typst.use(TypstSnippet.disableDefaultFontAssets(), TypstSnippet.preloadFonts(fontBuffers));
    return $typst;
  })();

  try {
    return await initCompilerPromise;
  } catch (err) {
    initCompilerPromise = null;
    fontLoadPromise = null;
    rendererBytesPromise = null;
    resolvedRendererBytes = null;
    throw err;
  }
}

export async function renderSvgWithProgress(
  mainContent: string,
  watermarkSvg: string | undefined,
  basePath: string,
  onProgress?: (update: TypstLoadProgress) => void
): Promise<string> {
  const $typst = await ensureTypstEngine(basePath, true, onProgress);
  onProgress?.({ percent: 88, stage: 'Typesetting A4 preview…' });
  if (watermarkSvg) {
    await $typst.mapShadow('/sacred-watermark.svg', new TextEncoder().encode(watermarkSvg));
  }
  const svg = await $typst.svg({ mainContent });
  onProgress?.({ percent: 100, stage: 'Preview ready' });
  return svg;
}

export async function compileWithProgress(
  mainContent: string,
  watermarkSvg: string | undefined,
  basePath: string,
  onProgress?: (update: TypstLoadProgress) => void
): Promise<Uint8Array> {
  const $typst = await ensureTypstEngine(basePath, false, onProgress);
  onProgress?.({ percent: 88, stage: 'Building crisp printable PDF…' });
  if (watermarkSvg) {
    await $typst.mapShadow('/sacred-watermark.svg', new TextEncoder().encode(watermarkSvg));
  }
  const bytes = await $typst.pdf({ mainContent });
  if (!bytes) throw new Error('Typst failed to generate PDF bytes.');
  onProgress?.({ percent: 100, stage: 'PDF ready' });
  return bytes;
}
