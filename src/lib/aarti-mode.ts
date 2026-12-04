let sharedAudioCtx: AudioContext | null = null;

function getAudioCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!sharedAudioCtx) sharedAudioCtx = new Ctor();
  if (sharedAudioCtx.state === 'suspended') {
    void sharedAudioCtx.resume();
  }
  return sharedAudioCtx;
}

/** Synthesize crisp metallic bronze temple bell (Ghanti) partials */
export function playTempleBell(): void {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const partials = [
    { freq: 880, gain: 0.22, decay: 2.2 },
    { freq: 1768, gain: 0.14, decay: 1.7 },
    { freq: 2635, gain: 0.08, decay: 1.2 },
    { freq: 3520, gain: 0.05, decay: 0.8 },
  ];

  for (const p of partials) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(p.freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(p.gain, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + p.decay + 0.05);
  }
  if ('vibrate' in navigator) {
    try {
      navigator.vibrate(15);
    } catch {}
  }
}

/** Synthesize warm acoustic Shankh (conch) resonance */
export function playShankhCall(): void {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const duration = 2.6;

  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const master = ctx.createGain();

  osc1.type = 'sawtooth';
  osc2.type = 'triangle';
  osc1.frequency.setValueAtTime(220, now);
  osc1.frequency.linearRampToValueAtTime(293.66, now + 0.45);
  osc2.frequency.setValueAtTime(440, now);
  osc2.frequency.linearRampToValueAtTime(587.33, now + 0.45);

  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(580, now);
  filter.Q.setValueAtTime(2.6, now);

  master.gain.setValueAtTime(0.0001, now);
  master.gain.linearRampToValueAtTime(0.18, now + 0.25);
  master.gain.setValueAtTime(0.16, now + 1.8);
  master.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc1.connect(filter);
  osc2.connect(filter);
  filter.connect(master);
  master.connect(ctx.destination);

  osc1.start(now);
  osc2.start(now);
  osc1.stop(now + duration + 0.05);
  osc2.stop(now + duration + 0.05);
}

export function initFloatingDock(): void {
  const playBtn = document.getElementById('dock-scroll-toggle');
  const speedBtn = document.getElementById('dock-speed-btn');
  const bellBtn = document.getElementById('dock-bell-btn');
  const conchBtn = document.getElementById('dock-conch-btn');
  const shareBtn = document.getElementById('dock-share-btn');
  const wakeBadge = document.getElementById('wake-lock-badge');

  let scrolling = false;
  let speed = 1;
  const speeds = [1, 1.5, 2];
  let rafId = 0;
  let lastTs = 0;
  let pixelCarry = 0;
  let wakeSentinel: WakeLockSentinel | null = null;

  const acquireWakeLock = async () => {
    if (!('wakeLock' in navigator)) return;
    try {
      wakeSentinel = await navigator.wakeLock.request('screen');
      if (wakeBadge) wakeBadge.hidden = false;
      wakeSentinel.addEventListener('release', () => {
        if (wakeBadge) wakeBadge.hidden = true;
      });
    } catch {}
  };

  const releaseWakeLock = async () => {
    try {
      await wakeSentinel?.release();
    } catch {}
    wakeSentinel = null;
    if (wakeBadge) wakeBadge.hidden = true;
  };

  const stopScroll = () => {
    scrolling = false;
    cancelAnimationFrame(rafId);
    if (playBtn) {
      playBtn.setAttribute('aria-pressed', 'false');
      playBtn.textContent = 'Auto-Scroll';
    }
    void releaseWakeLock();
  };

  const step = (ts: number) => {
    if (!scrolling) return;
    if (!lastTs) lastTs = ts;
    const dt = (ts - lastTs) / 1000;
    lastTs = ts;
    pixelCarry += dt * 22 * speed;
    if (pixelCarry >= 1) {
      const whole = Math.floor(pixelCarry);
      pixelCarry -= whole;
      window.scrollBy(0, whole);
    }
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
      stopScroll();
      return;
    }
    rafId = requestAnimationFrame(step);
  };

  playBtn?.addEventListener('click', () => {
    if (scrolling) {
      stopScroll();
      return;
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      window.scrollBy({ top: 260, behavior: 'auto' });
      return;
    }
    scrolling = true;
    lastTs = 0;
    pixelCarry = 0;
    playBtn.setAttribute('aria-pressed', 'true');
    playBtn.textContent = 'Pause';
    void acquireWakeLock();
    rafId = requestAnimationFrame(step);
  });

  // Pause gracefully on manual touch/wheel
  window.addEventListener(
    'wheel',
    () => {
      if (scrolling) stopScroll();
    },
    { passive: true }
  );
  window.addEventListener(
    'touchstart',
    () => {
      if (scrolling) stopScroll();
    },
    { passive: true }
  );

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && scrolling) {
      void acquireWakeLock();
    }
  });

  speedBtn?.addEventListener('click', () => {
    const idx = speeds.indexOf(speed);
    speed = speeds[(idx + 1) % speeds.length];
    speedBtn.textContent = `${speed}x`;
  });

  const triggerRipple = (btn: HTMLElement | null) => {
    if (!btn) return;
    btn.classList.remove('is-ringing');
    void btn.offsetWidth;
    btn.classList.add('is-ringing');
  };

  bellBtn?.addEventListener('click', () => {
    triggerRipple(bellBtn);
    playTempleBell();
  });
  conchBtn?.addEventListener('click', () => {
    triggerRipple(conchBtn);
    playShankhCall();
  });

  shareBtn?.addEventListener('click', async () => {
    const url = window.location.href;
    const title = document.title;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {}
    }
    try {
      await navigator.clipboard.writeText(`${title}\n${url}`);
      shareBtn.textContent = 'Copied!';
      setTimeout(() => {
        shareBtn.textContent = 'Share';
      }, 1500);
    } catch {}
  });
}
