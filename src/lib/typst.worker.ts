import { compileWithProgress, ensureTypstEngine, renderSvgWithProgress, type TypstLoadProgress } from './typst-assets-cache';

interface WorkerRequest {
  id: number;
  kind: 'warmup' | 'svg' | 'pdf';
  basePath: string;
  mainContent?: string;
  watermarkSvg?: string;
  needRenderer?: boolean;
}

type WorkerResponse =
  | { id: number; type: 'progress'; update: TypstLoadProgress }
  | { id: number; type: 'result'; svg?: string; pdfBuffer?: ArrayBuffer }
  | { id: number; type: 'error'; message: string };

self.addEventListener('message', async (ev: MessageEvent<WorkerRequest>) => {
  const msg = ev.data;
  const emit = (payload: WorkerResponse, transfer?: Transferable[]) => {
    if (transfer && transfer.length > 0) {
      (self as unknown as { postMessage: (d: unknown, t: Transferable[]) => void }).postMessage(payload, transfer);
    } else {
      self.postMessage(payload);
    }
  };

  try {
    if (msg.kind === 'warmup') {
      await ensureTypstEngine(msg.basePath, Boolean(msg.needRenderer), (update) => {
        emit({ id: msg.id, type: 'progress', update });
      });
      emit({ id: msg.id, type: 'result' });
      return;
    }

    if (msg.kind === 'svg') {
      const svg = await renderSvgWithProgress(msg.mainContent || '', msg.watermarkSvg, msg.basePath, (update) => {
        emit({ id: msg.id, type: 'progress', update });
      });
      emit({ id: msg.id, type: 'result', svg });
      return;
    }

    const bytes = await compileWithProgress(msg.mainContent || '', msg.watermarkSvg, msg.basePath, (update) => {
      emit({ id: msg.id, type: 'progress', update });
    });
    const copy = bytes.slice();
    emit({ id: msg.id, type: 'result', pdfBuffer: copy.buffer }, [copy.buffer]);
  } catch (err) {
    emit({
      id: msg.id,
      type: 'error',
      message: err instanceof Error ? err.message : String(err),
    });
  }
});
