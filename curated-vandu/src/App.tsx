import { useEffect, useMemo, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { Chrome } from './components/Chrome';
import { CartDrawer, ProductDetailDialog } from './components/Dialogs';
import { PreloaderAndCursor } from './components/PreloaderAndCursor';
import { Views } from './components/Views';
import {
  CART_STORAGE_KEY,
  COURIER_STORAGE_KEY,
  type FilterCat,
  type PageId,
  type Product,
  WHATSAPP_NUMBER,
  couriers,
  formatIdr,
  loadStoredCart,
  loadStoredCourierId,
  products,
} from './data/catalog';

export function App() {
  const [page, setPage] = useState<PageId>('landing');
  const [category, setCategory] = useState<FilterCat>('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Product | null>(null);
  const [selectedSlide, setSelectedSlide] = useState(0);
  const [cart, setCart] = useState<Record<string, number>>(loadStoredCart);
  const [courierId, setCourierId] = useState<string>(loadStoredCourierId);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [toastLeaving, setToastLeaving] = useState(false);

  const cartButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota / privacy mode failures
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(COURIER_STORAGE_KEY, courierId);
    } catch {
      // Ignore storage quota / privacy mode failures
    }
  }, [courierId]);

  useEffect(() => {
    if (!toast) return;
    setToastLeaving(false);
    const leaveT = window.setTimeout(() => setToastLeaving(true), 2000);
    const clearT = window.setTimeout(() => {
      setToast(null);
      setToastLeaving(false);
    }, 2220);
    return () => {
      window.clearTimeout(leaveT);
      window.clearTimeout(clearT);
    };
  }, [toast]);

  const productByName = useMemo(
    () => new Map(products.map((p) => [p.name, p])),
    [],
  );

  const cartItems = useMemo(
    () =>
      Object.entries(cart)
        .map(([name, qty]) => {
          const product = productByName.get(name);
          if (!product || qty <= 0) return null;
          return { product, qty, lineTotal: product.price * qty };
        })
        .filter((item): item is { product: Product; qty: number; lineTotal: number } => item !== null),
    [cart, productByName],
  );

  const totalItems = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.qty, 0),
    [cartItems],
  );

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.lineTotal, 0),
    [cartItems],
  );

  const selectedCourier = useMemo(
    () => couriers.find((c) => c.id === courierId) ?? couriers[0],
    [courierId],
  );

  const shippingFee = cartItems.length > 0 ? selectedCourier.fee : 0;
  const grandTotal = subtotal + shippingFee;

  const whatsappCheckoutUrl = useMemo(() => {
    if (cartItems.length === 0) return `https://wa.me/${WHATSAPP_NUMBER}`;
    const lines = cartItems.map(
      (item, idx) =>
        `${idx + 1}. ${item.product.name} × ${item.qty} (@ ${formatIdr(item.product.price)}) = ${formatIdr(item.lineTotal)}`,
    );
    const shippingLabel =
      shippingFee === 0 ? 'Free (Rp 0)' : formatIdr(shippingFee);
    const message = [
      'Halo CURATED, saya mau order gift set:',
      '',
      ...lines,
      '',
      `Subtotal (${totalItems} item): ${formatIdr(subtotal)}`,
      `Kurir: ${selectedCourier.name} (${selectedCourier.eta}) — ${shippingLabel}`,
      `Estimasi Total: ${formatIdr(grandTotal)}`,
    ].join('\n');
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }, [cartItems, totalItems, subtotal, selectedCourier, shippingFee, grandTotal]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (!q) return true;
      return (p.name + ' ' + p.desc + ' ' + p.items.join(' ')).toLowerCase().includes(q);
    });
  }, [category, query]);

  const launchCartArc = (
    product: Product,
    sourceRect: DOMRect | null | undefined,
    qty: number,
    onLand?: () => void,
  ) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targetEl = cartButtonRef.current;

    if (reduced || !sourceRect || !targetEl || typeof HTMLElement.prototype.animate !== 'function') {
      onLand?.();
      return;
    }

    const tRect = targetEl.getBoundingClientRect();
    const startX = sourceRect.left + sourceRect.width / 2;
    const startY = sourceRect.top + sourceRect.height / 2;
    const endX = tRect.left + tRect.width / 2;
    const endY = tRect.top + tRect.height / 2;

    const dx = endX - startX;
    const arcHeight = Math.max(90, Math.min(180, Math.hypot(dx, endY - startY) * 0.28));
    const cpX = startX + dx * 0.45;
    const cpY = Math.max(24, Math.min(startY, endY) - arcHeight);

    const puck = document.createElement('div');
    puck.setAttribute('aria-hidden', 'true');
    puck.style.cssText =
      'position:fixed;left:0;top:0;width:48px;height:48px;margin:-24px 0 0 -24px;border-radius:4px;border:1px solid #101010;background:#101010;box-shadow:0 12px 28px rgba(16,16,16,0.28);pointer-events:none;z-index:9999;will-change:transform,opacity;';

    const thumb = document.createElement('img');
    thumb.src = product.img;
    thumb.alt = '';
    thumb.style.cssText = 'width:100%;height:100%;object-fit:cover;border-radius:3px;display:block;';
    puck.appendChild(thumb);

    const badge = document.createElement('span');
    badge.textContent = `+${qty}`;
    badge.style.cssText =
      'position:absolute;right:-7px;top:-7px;background:#eb5f5f;color:#ffffff;border:1px solid #101010;border-radius:999px;padding:1px 6px;font-size:10px;font-weight:700;line-height:1.3;';
    puck.appendChild(badge);
    document.body.appendChild(puck);

    const steps = 16;
    const frames: Keyframe[] = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const mt = 1 - t;
      const x = mt * mt * startX + 2 * mt * t * cpX + t * t * endX;
      const y = mt * mt * startY + 2 * mt * t * cpY + t * t * endY;
      const scale = Math.max(0.28, 1 - 0.72 * t);
      const opacity = t > 0.85 ? 1 - ((t - 0.85) / 0.15) * 0.75 : 1;
      frames.push({
        transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`,
        opacity,
      });
    }

    const anim = puck.animate(frames, {
      duration: 560,
      easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
      fill: 'forwards',
    });

    anim.finished
      .catch(() => {})
      .finally(() => {
        puck.remove();
        targetEl.animate(
          [
            { transform: 'scale(1)' },
            { transform: 'scale(1.08)', borderColor: '#2c9e42' },
            { transform: 'scale(1)' },
          ],
          { duration: 320, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
        );
        if (onLand) window.setTimeout(onLand, 120);
      });
  };

  const addToCart = (
    product: Product,
    qty = 1,
    sourceEl?: Element | null,
    onLand?: () => void,
  ) => {
    const sourceRect = sourceEl?.getBoundingClientRect() ?? null;
    setCart((prev) => ({
      ...prev,
      [product.name]: (prev[product.name] ?? 0) + qty,
    }));
    setToast(`Added ${qty}× ${product.name}`);
    launchCartArc(product, sourceRect, qty, onLand);
  };

  const setItemQty = (name: string, nextQty: number) => {
    setCart((prev) => {
      if (nextQty <= 0) {
        const { [name]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [name]: nextQty };
    });
  };

  const clearCart = () => setCart({});

  const go = (id: PageId) => {
    setPage(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const pickCategory = (c: FilterCat) => {
    setCategory(c);
    if (page !== 'products') setPage('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearch = (v: string) => {
    setQuery(v);
    if (v && page !== 'products') setPage('products');
  };

  return (
    <>
      <PreloaderAndCursor />

      <Chrome
        page={page}
        onGo={go}
        category={category}
        onPickCategory={pickCategory}
        query={query}
        onSearch={handleSearch}
        menuOpen={menuOpen}
        onOpenMenu={() => setMenuOpen(true)}
        onCloseMenu={() => setMenuOpen(false)}
        totalItems={totalItems}
        grandTotal={grandTotal}
        onOpenCart={() => setCartOpen(true)}
        cartButtonRef={cartButtonRef}
      />

      <Views
        page={page}
        onGo={go}
        category={category}
        onPickCategory={pickCategory}
        query={query}
        onSearch={handleSearch}
        filtered={filtered}
        cart={cart}
        onSelectProduct={(p, slideIdx = 0) => {
          setSelected(p);
          setSelectedSlide(slideIdx);
        }}
        onAddToCart={addToCart}
        onSetItemQty={setItemQty}
        onOpenCart={() => setCartOpen(true)}
        totalItems={totalItems}
      />

      <ProductDetailDialog
        selected={selected}
        initialSlide={selectedSlide}
        onClose={() => setSelected(null)}
        onAddToCart={addToCart}
        onOpenCart={() => setCartOpen(true)}
      />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        totalItems={totalItems}
        subtotal={subtotal}
        selectedCourier={selectedCourier}
        shippingFee={shippingFee}
        grandTotal={grandTotal}
        whatsappCheckoutUrl={whatsappCheckoutUrl}
        onSetCourierId={setCourierId}
        onSetItemQty={setItemQty}
        onAddToCart={(p, q) => addToCart(p, q)}
        onClearCart={clearCart}
        onBrowseProducts={() => go('products')}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`cur-toast ${toastLeaving ? 'is-leaving' : ''}`}
        >
          <span
            style={{
              width: 18,
              height: 18,
              borderRadius: '50%',
              background: 'var(--adb-lime)',
              color: 'var(--adb-white)',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <Check size={12} />
          </span>
          <span>{toast}</span>
        </div>
      )}
    </>
  );
}

export default App;
