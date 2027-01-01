import type { LanguageCode } from '../types/devotional';

const SCALES = [0.875, 1, 1.15, 1.3, 1.45];

export function initGlobalControls(): void {
  const root = document.documentElement;

  const themeBtn = document.getElementById('theme-toggle');
  const syncThemeBtn = () => {
    const isSandhya = root.dataset.theme === 'sandhya';
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', String(isSandhya));
      themeBtn.textContent = isSandhya ? 'Day' : 'Night';
      themeBtn.setAttribute(
        'aria-label',
        isSandhya ? 'Switch to Prabhat light reading mode' : 'Switch to Sandhya low-light mode'
      );
    }
  };
  syncThemeBtn();
  themeBtn?.addEventListener('click', () => {
    const next = root.dataset.theme === 'sandhya' ? 'prabhat' : 'sandhya';
    if (next === 'sandhya') root.dataset.theme = 'sandhya';
    else delete root.dataset.theme;
    try {
      localStorage.setItem('ab_theme', next);
    } catch {}
    syncThemeBtn();
  });

  const decBtn = document.getElementById('font-dec');
  const incBtn = document.getElementById('font-inc');
  const setScale = (scale: number) => {
    const clamped = Math.max(SCALES[0], Math.min(SCALES[SCALES.length - 1], scale));
    root.style.setProperty('--reader-scale', String(clamped));
    try {
      localStorage.setItem('ab_scale', String(clamped));
    } catch {}
  };
  decBtn?.addEventListener('click', () => {
    const cur = parseFloat(root.style.getPropertyValue('--reader-scale') || '1');
    const prev = [...SCALES].reverse().find((s) => s < cur - 0.01) ?? SCALES[0];
    setScale(prev);
  });
  incBtn?.addEventListener('click', () => {
    const cur = parseFloat(root.style.getPropertyValue('--reader-scale') || '1');
    const next = SCALES.find((s) => s > cur + 0.01) ?? SCALES[SCALES.length - 1];
    setScale(next);
  });

  const scriptBtn = document.getElementById('script-face-toggle');
  const syncScriptBtn = () => {
    const isSans = root.dataset.scriptFace === 'sans';
    if (scriptBtn) {
      scriptBtn.setAttribute('aria-pressed', String(isSans));
      scriptBtn.textContent = isSans ? 'Serif' : 'Sans';
    }
  };
  syncScriptBtn();
  scriptBtn?.addEventListener('click', () => {
    const next = root.dataset.scriptFace === 'sans' ? 'serif' : 'sans';
    root.dataset.scriptFace = next;
    try {
      localStorage.setItem('ab_script_face', next);
    } catch {}
    syncScriptBtn();
  });
}

export function initReaderControls(): void {
  const reader = document.getElementById('prayer-reader');
  if (!reader) return;

  const readerH1 = document.getElementById('reader-h1');
  let titleMap: Partial<Record<LanguageCode, string>> | null = null;
  if (readerH1?.dataset.titles) {
    try {
      titleMap = JSON.parse(readerH1.dataset.titles) as Partial<Record<LanguageCode, string>>;
    } catch {}
  }

  const langButtons = Array.from(reader.querySelectorAll<HTMLButtonElement>('[data-set-lang]'));
  const applyLang = (lang: LanguageCode, updateHeading = false) => {
    reader.dataset.activeLang = lang;
    for (const btn of langButtons) {
      const active = btn.dataset.setLang === lang;
      btn.setAttribute('aria-pressed', String(active));
      btn.dataset.active = String(active);
    }
    for (const node of reader.querySelectorAll<HTMLElement>('.verse-lang')) {
      const isMatch = node.dataset.lang === lang;
      node.setAttribute('aria-hidden', String(!isMatch));
    }
    if (updateHeading && readerH1 && titleMap?.[lang]) {
      readerH1.textContent = titleMap[lang]!;
      readerH1.lang = lang === 'hinglish' ? 'hi-Latn' : lang;
      const isDeva = lang === 'hi' || lang === 'mr';
      readerH1.classList.toggle('deva-title', isDeva);
      readerH1.style.fontFamily = isDeva ? '' : 'var(--font-sans)';
      readerH1.style.letterSpacing = isDeva ? '' : '-0.02em';
      readerH1.style.fontWeight = isDeva ? '' : '400';
    }
    try {
      localStorage.setItem('ab_lang', lang);
    } catch {}
  };

  const initialLang = (reader.dataset.defaultLang as LanguageCode) || 'hi';
  applyLang(initialLang, false);

  for (const btn of langButtons) {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.setLang as LanguageCode;
      if (lang) applyLang(lang, true);
    });
  }

  const meaningBtn = document.getElementById('toggle-meaning');
  meaningBtn?.addEventListener('click', () => {
    const next = meaningBtn.getAttribute('aria-pressed') !== 'true';
    meaningBtn.setAttribute('aria-pressed', String(next));
    for (const box of reader.querySelectorAll<HTMLElement>('.bhavarth-box')) {
      box.hidden = !next;
    }
  });

  const samasaBtn = document.getElementById('toggle-samasa');
  samasaBtn?.addEventListener('click', () => {
    const next = samasaBtn.getAttribute('aria-pressed') !== 'true';
    samasaBtn.setAttribute('aria-pressed', String(next));
    for (const box of reader.querySelectorAll<HTMLElement>('.samasa-box')) {
      box.hidden = !next;
    }
  });

  // Glossary popover
  const popover = document.getElementById('glossary-popover');
  const popTerm = document.getElementById('glossary-pop-term');
  const popMeaning = document.getElementById('glossary-pop-meaning');
  const popClose = document.getElementById('glossary-pop-close');

  const closePopover = () => {
    if (popover) popover.hidden = true;
  };

  for (const termBtn of reader.querySelectorAll<HTMLButtonElement>('.glossary-term')) {
    termBtn.addEventListener('click', () => {
      if (!popover || !popTerm || !popMeaning) return;
      popTerm.textContent = termBtn.dataset.term || termBtn.textContent || '';
      popMeaning.textContent = termBtn.dataset.meaning || '';
      popover.hidden = false;
    });
  }

  popClose?.addEventListener('click', closePopover);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closePopover();
  });
}
