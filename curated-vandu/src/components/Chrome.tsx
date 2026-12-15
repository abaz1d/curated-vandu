import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Search, ShoppingBag, X } from 'lucide-react';
import {
  BRAND_ASSETS,
  type FilterCat,
  type PageId,
  WHATSAPP_NUMBER,
  formatIdr,
  pages,
  products,
} from '../data/catalog';

interface ChromeProps {
  page: PageId;
  onGo: (id: PageId) => void;
  category: FilterCat;
  onPickCategory: (cat: FilterCat) => void;
  query: string;
  onSearch: (val: string) => void;
  menuOpen: boolean;
  onOpenMenu: () => void;
  onCloseMenu: () => void;
  totalItems: number;
  grandTotal: number;
  onOpenCart: () => void;
  cartButtonRef: React.RefObject<HTMLButtonElement | null>;
}

export function Chrome({
  page,
  onGo,
  category,
  onPickCategory,
  query,
  onSearch,
  menuOpen,
  onOpenMenu,
  onCloseMenu,
  totalItems,
  grandTotal,
  onOpenCart,
  cartButtonRef,
}: ChromeProps) {
  const [pastTop, setPastTop] = useState(false);
  const [solidHeader, setSolidHeader] = useState(false);
  const [overDark, setOverDark] = useState(page === 'landing');
  const [nearFooter, setNearFooter] = useState(false);
  const [flipState, setFlipState] = useState<'in' | 'out' | 'gone' | null>(null);
  const [orbPop, setOrbPop] = useState(false);
  const [swipeProgress, setSwipeProgress] = useState(0);
  const [drawerRendered, setDrawerRendered] = useState(menuOpen);
  const [drawerClosing, setDrawerClosing] = useState(false);

  const rowRef = useRef<HTMLUListElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);
  const orbBtnRef = useRef<HTMLButtonElement>(null);
  const orbLabelRef = useRef<HTMLSpanElement>(null);
  const hasMountedRef = useRef(false);
  const prevPastRef = useRef(false);
  const animsRef = useRef<Animation[]>([]);

  useEffect(() => {
    let rafId = 0;
    const measure = () => {
      rafId = 0;
      const y = window.scrollY;
      const heroEl = document.getElementById('cur-hero');
      const heroRect = heroEl?.getBoundingClientRect();

      const nextPast = heroEl
        ? y > 24 && Boolean(heroRect && heroRect.bottom <= window.innerHeight - 120)
        : y > 96;

      setPastTop(nextPast);
      setSolidHeader(y > 16 || page !== 'landing');

      const probeY = 36;
      const darkEls = document.querySelectorAll<HTMLElement>('.adb-ink');
      let dark = false;
      darkEls.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= probeY && r.bottom >= probeY) dark = true;
      });
      setOverDark(dark);

      const footer = document.getElementById('cur-footer');
      if (footer) {
        const rect = footer.getBoundingClientRect();
        setNearFooter(rect.top < window.innerHeight - 60);
      }
    };

    const scheduleMeasure = () => {
      if (!rafId) rafId = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', scheduleMeasure, { passive: true });
    window.addEventListener('resize', scheduleMeasure, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleMeasure);
      window.removeEventListener('resize', scheduleMeasure);
    };
  }, [page]);

  useEffect(() => {
    document.documentElement.toggleAttribute('data-v5-past', pastTop);
  }, [pastTop]);

  useEffect(() => {
    return () => {
      document.documentElement.removeAttribute('data-v5-past');
    };
  }, []);

  // Curved WAAPI FLIP transition between top-right .v5c-mtrig__dot and bottom-center .v5c-orb
  useLayoutEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      prevPastRef.current = pastTop;
      return;
    }
    if (prevPastRef.current === pastTop) return;
    prevPastRef.current = pastTop;

    animsRef.current.forEach((a) => a.cancel());
    animsRef.current = [];

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setFlipState(null);
      return;
    }

    const orb = orbRef.current;
    const btn = orbBtnRef.current;
    const label = orbLabelRef.current;
    const dot = dotRef.current;
    if (!orb || !btn || !label || !dot || nearFooter || menuOpen) {
      setFlipState(null);
      return;
    }

    const orbSize = orb.offsetWidth;
    const dotRect = dot.getBoundingClientRect();
    if (!orbSize || !dotRect.width) {
      setFlipState(null);
      return;
    }

    const cx = orb.offsetLeft + orbSize / 2;
    const cy = orb.offsetTop + orbSize / 2;
    const dx = dotRect.left + dotRect.width / 2 - cx;
    const dy = dotRect.top + dotRect.height / 2 - cy;
    const scaleRatio = dotRect.width / orbSize;
    const dotColor = getComputedStyle(dot).backgroundColor || 'rgb(244, 243, 235)';
    const endTransform = `translate(${dx}px, ${dy}px) scale(${scaleRatio})`;
    const midTransform = `translate(${0.18 * dx}px, ${0.55 * dy}px) scale(${Math.max(scaleRatio, 0.55)})`;
    const easing = 'cubic-bezier(0.16, 1, 0.3, 1)';
    const duration = 640;

    if (pastTop) {
      setFlipState('in');
      const a1 = btn.animate(
        [
          { transform: endTransform, backgroundColor: dotColor, borderColor: dotColor, boxShadow: 'none' },
          { transform: midTransform, offset: 0.55 },
          { transform: 'none' },
        ],
        { duration, easing, fill: 'none' },
      );
      const a2 = label.animate(
        [{ opacity: 0 }, { opacity: 0, offset: 0.5 }, { opacity: 1 }],
        { duration, easing, fill: 'none' },
      );
      animsRef.current = [a1, a2];
      a1.onfinish = () => {
        setFlipState((cur) => (cur === 'in' ? null : cur));
      };
    } else {
      setFlipState('out');
      const a1 = btn.animate(
        [
          { transform: 'none' },
          { transform: midTransform, offset: 0.45 },
          { transform: endTransform, backgroundColor: dotColor, borderColor: dotColor, boxShadow: 'none' },
        ],
        { duration, easing, fill: 'forwards' },
      );
      const a2 = label.animate(
        [{ opacity: 1 }, { opacity: 0, offset: 0.3 }, { opacity: 0 }],
        { duration, easing, fill: 'forwards' },
      );
      animsRef.current = [a1, a2];
      a1.onfinish = () => {
        setFlipState('gone');
        requestAnimationFrame(() => {
          a1.cancel();
          a2.cancel();
          requestAnimationFrame(() => {
            setFlipState((cur) => (cur === 'gone' ? null : cur));
          });
        });
      };
    }
  }, [pastTop, nearFooter, menuOpen]);

  useEffect(() => {
    if (menuOpen) {
      setDrawerRendered(true);
      setDrawerClosing(false);
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onCloseMenu();
      };
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    }

    setSwipeProgress(0);
    if (!drawerRendered) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDrawerRendered(false);
      setDrawerClosing(false);
      return;
    }

    setDrawerClosing(true);
    const t = window.setTimeout(() => {
      setDrawerRendered(false);
      setDrawerClosing(false);
    }, 235);
    return () => window.clearTimeout(t);
  }, [menuOpen, drawerRendered, onCloseMenu]);

  const corporateCount = products.filter((p) => p.category === 'corporate').length;
  const seasonalCount = products.filter((p) => p.category === 'seasonal').length;

  const handleRowScroll = () => {
    const row = rowRef.current;
    if (!row) return;
    const max = row.scrollWidth - row.clientWidth;
    setSwipeProgress(max > 0 ? Math.min(1, Math.max(0, row.scrollLeft / max)) : 0);
  };

  const renderPreviewCard = (id: PageId) => {
    switch (id) {
      case 'landing':
        return (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', height: '100%' }}>
            <img
              src={BRAND_ASSETS.goldEidUrl}
              alt=""
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div style={{ background: '#161616', padding: 10, display: 'grid', gap: 5, alignContent: 'center' }}>
              <span style={{ height: 5, width: '72%', background: 'var(--adb-paper)', borderRadius: 1 }} />
              <span style={{ height: 4, width: '88%', background: 'rgba(244,243,235,0.45)', borderRadius: 1 }} />
              <span style={{ height: 6, width: 6, borderRadius: '50%', background: 'var(--adb-lime)', marginTop: 4 }} />
            </div>
          </div>
        );
      case 'why':
        return (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 5, padding: 8, height: '100%', background: 'var(--adb-paper)' }}>
            <span style={{ background: 'var(--adb-ink)', borderRadius: 2, padding: 6, display: 'grid', alignContent: 'end' }}>
              <i style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--adb-lime)' }} />
            </span>
            <span style={{ background: 'rgba(16,16,16,0.08)', borderRadius: 2 }} />
          </div>
        );
      case 'products':
        return (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 4, padding: 6, height: '100%', background: 'var(--adb-paper)' }}>
            <img src={BRAND_ASSETS.customSetUrl} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 2 }} />
            <img src={BRAND_ASSETS.chocolateBoxesUrl} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 2 }} />
            <img src={BRAND_ASSETS.tumblerChristmasMerahUrl} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 2 }} />
          </div>
        );
      case 'order':
        return (
          <div style={{ height: '100%', background: 'var(--adb-paper)', display: 'flex', alignItems: 'center', padding: '0 14px' }}>
            <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px dotted rgba(16,16,16,0.35)', paddingBottom: 8 }}>
              <i style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--adb-ink)' }} />
              <i style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--adb-ink)' }} />
              <i style={{ width: 12, height: 12, borderRadius: '50%', background: 'var(--adb-lime)', border: '1px solid var(--adb-ink)' }} />
              <i style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--adb-ink)' }} />
            </div>
          </div>
        );
      case 'stories':
        return (
          <div style={{ position: 'relative', height: '100%' }}>
            <img src={BRAND_ASSETS.teaSetUrl} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <span style={{ position: 'absolute', bottom: 8, right: 8, width: 10, height: 10, borderRadius: '50%', background: 'var(--adb-lime)', border: '1px solid var(--adb-ink)' }} />
          </div>
        );
      case 'contact':
        return (
          <div style={{ height: '100%', background: '#161616', display: 'grid', placeItems: 'center', position: 'relative' }}>
            <img src={BRAND_ASSETS.qrUrl} alt="" style={{ width: 46, height: 46, objectFit: 'contain', background: '#fff', padding: 3, borderRadius: 2 }} />
            <span style={{ position: 'absolute', bottom: 8, right: 10, width: 8, height: 8, borderRadius: '50%', background: 'var(--adb-lime)' }} />
          </div>
        );
    }
  };

  return (
    <>
      <header
        className={`v5c-bar ${solidHeader ? 'is-solid' : ''} ${overDark ? 'is-over-dark' : ''}`}
      >
        <button
          type="button"
          className="v5c-logo"
          onClick={() => onGo('landing')}
          aria-label="CURATED — Landing"
        >
          <span>
            CURATED<span className="v5c-logo__dot">.</span>
          </span>
        </button>

        <nav className="v5c-nav" aria-label="Primary pages">
          {pages.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => onGo(p.id)}
              className={`v5c-nav__btn ${page === p.id ? 'is-active' : ''}`}
              aria-current={page === p.id ? 'page' : undefined}
            >
              {p.label}
            </button>
          ))}
        </nav>

        <div className="v5c-actions">
          <button
            ref={cartButtonRef}
            type="button"
            className="v5c-cart-pill"
            onClick={onOpenCart}
            aria-label={`Open shopping cart (${totalItems} items)`}
          >
            <ShoppingBag size={15} />
            <span>Cart</span>
            <span className="v5c-cart-pill__badge">{totalItems}</span>
            {totalItems > 0 && (
              <span className="v5c-cart-total">{formatIdr(grandTotal)}</span>
            )}
          </button>

          <div className="v5c-right">
            <button
              type="button"
              className="v5c-mtrig"
              onClick={onOpenMenu}
              aria-expanded={menuOpen}
              aria-label="Open navigation menu"
              tabIndex={!pastTop && !menuOpen ? 0 : -1}
              aria-hidden={pastTop}
            >
              <span ref={dotRef} className="v5c-mtrig__dot" aria-hidden="true" />
              <span>Menu</span>
            </button>

            <button
              type="button"
              className="v5c-cta"
              tabIndex={pastTop ? 0 : -1}
              aria-hidden={!pastTop}
              onClick={onOpenMenu}
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      <div
        ref={orbRef}
        className={`v5c-orb ${pastTop && !nearFooter && !menuOpen ? 'is-shown' : ''}`}
        data-flip={flipState ?? undefined}
        data-pop={orbPop ? '' : undefined}
      >
        <button
          ref={orbBtnRef}
          type="button"
          className="v5c-orb__btn"
          tabIndex={pastTop && !nearFooter && !menuOpen ? 0 : -1}
          onClick={() => {
            setOrbPop(true);
            window.setTimeout(() => setOrbPop(false), 240);
            onOpenMenu();
          }}
          aria-label="Open main menu"
        >
          <span ref={orbLabelRef}>Menu</span>
        </button>
      </div>

      {drawerRendered && (
        <div
          className={`v5m-overlay ${drawerClosing ? 'is-closing' : ''}`}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          onClick={(e) => {
            if (e.target === e.currentTarget) onCloseMenu();
          }}
        >
          <div className="v5m-panel">
            <div className="v5m-top-tools">
              <label className="v5m-search">
                <Search size={15} />
                <input
                  value={query}
                  onChange={(e) => {
                    onSearch(e.target.value);
                  }}
                  placeholder="Search tumbler, hamper…"
                  aria-label="Search gift sets"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => onSearch('')}
                    aria-label="Clear search"
                    style={{
                      border: 0,
                      background: 'none',
                      color: 'var(--adb-lime)',
                      cursor: 'pointer',
                      padding: 2,
                    }}
                  >
                    <X size={14} />
                  </button>
                )}
              </label>

              <div className="v5m-cats">
                {([
                  { id: 'all' as FilterCat, label: `All · ${products.length}` },
                  { id: 'corporate' as FilterCat, label: `Corporate · ${corporateCount}` },
                  { id: 'seasonal' as FilterCat, label: `Seasonal · ${seasonalCount}` },
                ]).map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className={`v5m-cat-btn ${category === c.id && page === 'products' ? 'is-active' : ''}`}
                    onClick={() => {
                      onPickCategory(c.id);
                      onCloseMenu();
                    }}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <ul ref={rowRef} className="v5m-row" onScroll={handleRowScroll}>
              {pages.map((item, idx) => (
                <li
                  key={item.id}
                  className="v5m-item"
                  style={{ '--i': idx } as React.CSSProperties}
                >
                  <button
                    type="button"
                    className={`v5m-card ${page === item.id ? 'is-active' : ''}`}
                    onClick={() => {
                      onGo(item.id);
                      onCloseMenu();
                    }}
                  >
                    <div className="v5m-t">
                      <span className="v5m-t__left">
                        <span className="v5m-t__dot" aria-hidden="true" />
                        <span>{item.label}</span>
                      </span>
                      <span style={{ fontSize: 12, color: 'var(--adb-stone)' }}>{item.num}</span>
                    </div>
                    <span className="v5m-thumb">{renderPreviewCard(item.id)}</span>
                  </button>
                </li>
              ))}
            </ul>

            <div className="v5m-wisch">
              <span className="v5m-wisch__track" aria-hidden="true">
                <i style={{ transform: `translateX(${swipeProgress * 56}px)` }} />
              </span>
              <span>Swipe for all 6 views →</span>
            </div>

            <div className="v5m-foot">
              <button
                type="button"
                onClick={() => {
                  onCloseMenu();
                  onOpenCart();
                }}
                className="adb-btn adb-btn--lime adb-btn--sm"
              >
                <ShoppingBag size={15} />
                <span>Cart ({totalItems})</span>
              </button>

              <button
                type="button"
                onClick={onCloseMenu}
                style={{
                  width: 'var(--v5c-orb)',
                  height: 'var(--v5c-orb)',
                  borderRadius: '50%',
                  border: 0,
                  background: 'var(--adb-paper)',
                  color: 'var(--adb-ink)',
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Close
              </button>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener"
                style={{
                  padding: '8px 14px',
                  borderRadius: '4px',
                  border: '1px solid rgba(244,243,235,0.24)',
                  color: 'var(--adb-paper)',
                  textDecoration: 'none',
                  fontSize: 13,
                  fontWeight: 500,
                }}
              >
                WhatsApp →
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
