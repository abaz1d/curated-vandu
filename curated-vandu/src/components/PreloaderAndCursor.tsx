import { useEffect, useState } from 'react';

export function PreloaderAndCursor() {
  const [percent, setPercent] = useState(0);
  const [introState, setIntroState] = useState<'run' | 'out' | 'done'>(() => {
    if (
      typeof window !== 'undefined' &&
      (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        navigator.webdriver)
    ) {
      return 'done';
    }
    return 'run';
  });
  const [cursor, setCursor] = useState({
    x: -100,
    y: -100,
    hot: false,
    down: false,
    visible: false,
  });

  useEffect(() => {
    if (introState === 'done') return;

    let rafId = 0;
    let doneTimer = 0;
    const start = performance.now();
    const countDuration = 540;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / countDuration);
      const eased = 1 - Math.pow(1 - t, 3);
      setPercent(Math.round(eased * 100));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setIntroState('out');
        doneTimer = window.setTimeout(() => setIntroState('done'), 560);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      if (doneTimer) window.clearTimeout(doneTimer);
    };
  }, []);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    document.documentElement.classList.add('v5-cur-on');

    const syncModalState = () => {
      const hasOpenDialog = Boolean(document.querySelector('dialog[open]'));
      document.documentElement.toggleAttribute('data-modal-open', hasOpenDialog);
      if (hasOpenDialog) {
        setCursor((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      }
    };

    const observer = new MutationObserver(syncModalState);
    observer.observe(document.body, {
      attributes: true,
      childList: true,
      subtree: true,
      attributeFilter: ['open'],
    });
    syncModalState();

    const onMove = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('dialog[open]')) {
        document.documentElement.setAttribute('data-modal-open', '');
        setCursor((prev) => (prev.visible ? { ...prev, visible: false } : prev));
        return;
      }
      const isHot = Boolean(
        target?.closest('a, button, [role="button"], [role="radio"], [role="tab"], input, label'),
      );
      setCursor((prev) => ({
        ...prev,
        x: e.clientX,
        y: e.clientY,
        hot: isHot,
        visible: true,
      }));
    };
    const onDown = () => setCursor((prev) => ({ ...prev, down: true }));
    const onUp = () => setCursor((prev) => ({ ...prev, down: false }));
    const onLeave = () => setCursor((prev) => ({ ...prev, visible: false }));

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove('v5-cur-on');
      document.documentElement.removeAttribute('data-modal-open');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  const digits = String(percent).padStart(2, '0');

  return (
    <>
      {introState !== 'done' && (
        <div
          className={`adb-intro ${introState === 'out' ? 'is-out' : ''}`}
          aria-hidden="true"
        >
          <div className="adb-ld__panel">
            <div className="adb-ld__mark">
              CURATED<span className="adb-ld__dot">.</span>
            </div>
            <div className="adb-ld__num">
              <span className="adb-ld__val">{digits}</span>
              <span className="adb-ld__pct">%</span>
            </div>
            <div className="adb-ld__bar">
              <div
                className="adb-ld__fill"
                style={{ transform: `scaleX(${percent / 100})` }}
              />
              <div
                className="adb-ld__tip"
                style={{ left: `${percent}%` }}
              />
            </div>
          </div>
        </div>
      )}

      <div
        className={`v5-cur ${cursor.hot ? 'is-hot' : ''} ${cursor.down ? 'is-down' : ''} ${!cursor.visible ? 'is-off' : ''}`}
        aria-hidden="true"
      >
        <div
          className="v5-cur__dot"
          style={{ transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0)` }}
        />
        <div
          className="v5-cur__ring"
          style={{ transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0)` }}
        />
      </div>
    </>
  );
}
