import {
  buildTypstSource,
  compileTypstPdfBytes,
  renderTypstSvgPreview,
  resolveWatermarkSvgForOptions,
  serializePdfOptionsCacheKey,
  type PdfBuildOptions,
  type PdfProgressUpdate,
} from './typst-pdf';

interface PendingTask {
  resolve: (value: { svg?: string; pdfBytes?: Uint8Array }) => void;
  reject: (err: Error) => void;
  onProgress?: (update: PdfProgressUpdate) => void;
}

const svgMemoryCache = new Map<string, string>();
const pdfMemoryCache = new Map<string, Uint8Array>();

let workerInstance: Worker | null = null;
let nextTaskId = 1;
const pendingTasks = new Map<number, PendingTask>();
let warmupTriggered = false;

function getOrCreateWorker(): Worker | null {
  if (typeof Worker === 'undefined') return null;
  if (workerInstance) return workerInstance;
  try {
    const w = new Worker(new URL('./typst.worker.ts', import.meta.url), { type: 'module' });
    w.addEventListener('message', (ev: MessageEvent) => {
      const data = ev.data as {
        id: number;
        type: 'progress' | 'result' | 'error';
        update?: PdfProgressUpdate;
        svg?: string;
        pdfBuffer?: ArrayBuffer;
        message?: string;
      };
      const task = pendingTasks.get(data.id);
      if (!task) return;
      if (data.type === 'progress' && data.update) {
        task.onProgress?.(data.update);
        return;
      }
      pendingTasks.delete(data.id);
      if (data.type === 'error') {
        task.reject(new Error(data.message || 'PDF worker error'));
        return;
      }
      task.resolve({
        svg: data.svg,
        pdfBytes: data.pdfBuffer ? new Uint8Array(data.pdfBuffer) : undefined,
      });
    });
    w.addEventListener('error', (ev) => {
      const err = new Error(ev.message || 'Worker execution failed');
      for (const task of pendingTasks.values()) {
        task.reject(err);
      }
      pendingTasks.clear();
      workerInstance = null;
    });
    workerInstance = w;
    return w;
  } catch {
    return null;
  }
}

function runWorkerTask(
  payload: {
    kind: 'warmup' | 'svg' | 'pdf';
    basePath: string;
    mainContent?: string;
    watermarkSvg?: string;
    needRenderer?: boolean;
  },
  onProgress?: (update: PdfProgressUpdate) => void
): Promise<{ svg?: string; pdfBytes?: Uint8Array }> {
  const w = getOrCreateWorker();
  if (!w) {
    return Promise.reject(new Error('WORKER_UNAVAILABLE'));
  }
  const id = nextTaskId++;
  return new Promise((resolve, reject) => {
    pendingTasks.set(id, { resolve, reject, onProgress });
    w.postMessage({ id, ...payload });
  });
}

export function warmTypstWorker(basePath: string, needRenderer = false): void {
  if (warmupTriggered) return;
  const conn = (navigator as unknown as { connection?: { saveData?: boolean } }).connection;
  if (conn?.saveData) return;
  warmupTriggered = true;
  void runWorkerTask({ kind: 'warmup', basePath, needRenderer }).catch(() => {
    warmupTriggered = false;
  });
}

export async function renderTypstSvgClient(
  opts: PdfBuildOptions,
  basePath = '/',
  onProgress?: (update: PdfProgressUpdate) => void
): Promise<string> {
  const key = serializePdfOptionsCacheKey(opts);
  const cached = svgMemoryCache.get(key);
  if (cached) {
    onProgress?.({ percent: 100, stage: 'Preview ready' });
    return cached;
  }

  const mainContent = buildTypstSource(opts);
  const watermarkSvg = resolveWatermarkSvgForOptions(opts);

  try {
    const res = await runWorkerTask(
      { kind: 'svg', basePath, mainContent, watermarkSvg, needRenderer: true },
      onProgress
    );
    if (!res.svg) throw new Error('Empty SVG result');
    svgMemoryCache.set(key, res.svg);
    return res.svg;
  } catch (err) {
    if ((err as Error).message === 'WORKER_UNAVAILABLE') {
      const svg = await renderTypstSvgPreview(opts, basePath, onProgress);
      svgMemoryCache.set(key, svg);
      return svg;
    }
    throw err;
  }
}

export async function compileTypstPdfClient(
  opts: PdfBuildOptions,
  basePath = '/',
  onProgress?: (update: PdfProgressUpdate) => void
): Promise<Uint8Array> {
  const key = serializePdfOptionsCacheKey(opts);
  const cached = pdfMemoryCache.get(key);
  if (cached) {
    onProgress?.({ percent: 100, stage: 'PDF ready' });
    return cached;
  }

  const mainContent = buildTypstSource(opts);
  const watermarkSvg = resolveWatermarkSvgForOptions(opts);

  try {
    const res = await runWorkerTask(
      { kind: 'pdf', basePath, mainContent, watermarkSvg, needRenderer: false },
      onProgress
    );
    if (!res.pdfBytes) throw new Error('Empty PDF result');
    pdfMemoryCache.set(key, res.pdfBytes);
    return res.pdfBytes;
  } catch (err) {
    if ((err as Error).message === 'WORKER_UNAVAILABLE') {
      const bytes = await compileTypstPdfBytes(opts, basePath, onProgress);
      pdfMemoryCache.set(key, bytes);
      return bytes;
    }
    throw err;
  }
}
