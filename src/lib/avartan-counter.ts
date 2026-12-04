export interface AvartanState {
  target: number;
  current: number;
}

export function computePhalashrutiState(
  target: number,
  current: number
): 'normal' | 'dimmed' | 'active-final' {
  if (target <= 1) return 'normal';
  return current >= target ? 'active-final' : 'dimmed';
}

export function initAvartanCounter(onBellChime?: () => void): void {
  const container = document.getElementById('avartan-counter');
  const reader = document.getElementById('prayer-reader');
  if (!container || !reader) return;

  const slug = container.dataset.slug || 'default';
  const storageKey = `ab_avartan_${slug}`;

  const defaultTarget = Number(container.dataset.defaultTarget || '1');
  let state: AvartanState = { target: defaultTarget, current: 1 };

  try {
    const raw = localStorage.getItem(storageKey);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AvartanState>;
      if (typeof parsed.target === 'number' && typeof parsed.current === 'number') {
        state = {
          target: Math.max(1, parsed.target),
          current: Math.max(1, Math.min(parsed.current, Math.max(1, parsed.target))),
        };
      }
    }
  } catch {}

  const targetBtns = Array.from(container.querySelectorAll<HTMLButtonElement>('[data-avartan-target]'));
  const progressEl = document.getElementById('avartan-progress-label');
  const nextBtn = document.getElementById('avartan-complete-btn') as HTMLButtonElement | null;
  const resetBtn = document.getElementById('avartan-reset-btn');
  const phalaBanner = document.getElementById('phalashruti-round-banner');
  const phalaCards = Array.from(
    reader.querySelectorAll<HTMLElement>('[data-skip-intermediate="true"]')
  );

  const persist = () => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {}
  };

  const render = () => {
    for (const btn of targetBtns) {
      const t = Number(btn.dataset.avartanTarget);
      const isSelected = t === state.target;
      btn.setAttribute('aria-pressed', String(isSelected));
      btn.dataset.active = String(isSelected);
    }

    const phalaState = computePhalashrutiState(state.target, state.current);
    for (const card of phalaCards) {
      card.dataset.phalashrutiState = phalaState;
    }

    if (phalaBanner) {
      if (state.target === 1) {
        phalaBanner.textContent = 'Single recitation — read full text including Phalashruti.';
      } else if (state.current < state.target) {
        phalaBanner.textContent = `Round ${state.current} of ${state.target}: Phalashruti paused until final round (${state.target}).`;
      } else {
        phalaBanner.textContent = `Final Round (${state.target} of ${state.target}) — Recite Phalashruti now to conclude.`;
      }
    }

    if (progressEl) {
      progressEl.textContent =
        state.target === 1
          ? '1x Single Mode'
          : `Avartan ${String(state.current).padStart(2, '0')} / ${String(state.target).padStart(2, '0')}`;
    }

    if (nextBtn) {
      if (state.target === 1) {
        nextBtn.hidden = true;
      } else {
        nextBtn.hidden = false;
        nextBtn.textContent =
          state.current < state.target
            ? `Complete Avartan (${state.current} → ${state.current + 1})`
            : `All ${state.target} Avartans Complete`;
        nextBtn.disabled = state.current >= state.target;
      }
    }
  };

  for (const btn of targetBtns) {
    btn.addEventListener('click', () => {
      const t = Number(btn.dataset.avartanTarget || '1');
      state = { target: t, current: 1 };
      persist();
      render();
    });
  }

  nextBtn?.addEventListener('click', () => {
    if (state.current < state.target) {
      state.current += 1;
      persist();
      render();
      onBellChime?.();
      if ('vibrate' in navigator) {
        try {
          navigator.vibrate(18);
        } catch {}
      }
      const firstMain = reader.querySelector<HTMLElement>('.segment-card');
      firstMain?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  resetBtn?.addEventListener('click', () => {
    state.current = 1;
    persist();
    render();
  });

  render();
}
