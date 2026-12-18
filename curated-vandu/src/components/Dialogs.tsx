import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import {
  type CourierOption,
  type Product,
  WHATSAPP_NUMBER,
  couriers,
  formatIdr,
  isOutsideDialog,
} from '../data/catalog';
import { ProductSlider } from './ProductSlider';
import { QtyInput } from './QtyInput';

let supportsDisplayTransition: boolean | undefined;
function canTransitionDisplay(): boolean {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit(): boolean {
  return Boolean(window.CSS?.supports?.('overlay', 'auto')) && canTransitionDisplay();
}

async function closeTopLayer(dialog: HTMLDialogElement, onDone?: () => void) {
  if (!dialog.open) {
    onDone?.();
    return;
  }
  if (!supportsTopLayerExit()) {
    dialog.setAttribute('data-closing', '');
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((r) => window.setTimeout(r, 400)),
      ]);
    }
    if (!dialog.hasAttribute('data-closing')) return;
    dialog.removeAttribute('data-closing');
  }
  if (dialog.open) dialog.close();
  onDone?.();
}

interface CartItem {
  product: Product;
  qty: number;
  lineTotal: number;
}

interface ProductDetailDialogProps {
  selected: Product | null;
  initialSlide?: number;
  onClose: () => void;
  onAddToCart: (p: Product, qty: number, sourceEl?: Element | null, onLand?: () => void) => void;
  onOpenCart: () => void;
}

export function ProductDetailDialog({
  selected,
  initialSlide = 0,
  onClose,
  onAddToCart,
  onOpenCart,
}: ProductDetailDialogProps) {
  const [renderedProduct, setRenderedProduct] = useState<Product | null>(selected);
  const [detailQty, setDetailQty] = useState(1);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selected) {
      dialog.removeAttribute('data-closing');
      setRenderedProduct(selected);
      setDetailQty(1);
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      void closeTopLayer(dialog, () => setRenderedProduct(null));
    } else {
      setRenderedProduct(null);
    }
  }, [selected]);

  const activeProduct = selected ?? renderedProduct;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={activeProduct ? 'detail-modal-title' : undefined}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClose={() => {
        setRenderedProduct(null);
        onClose();
      }}
      onClick={(e) => {
        if (isOutsideDialog(e, e.currentTarget)) onClose();
      }}
      className="cur-dialog"
    >
      {activeProduct && (
        <div style={{ position: 'relative' }}>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            style={{
              position: 'absolute',
              right: 14,
              top: 14,
              zIndex: 10,
              width: 38,
              height: 38,
              display: 'grid',
              placeItems: 'center',
              borderRadius: 'var(--adb-radius)',
              border: '1px solid var(--adb-line-strong)',
              background: 'var(--adb-white)',
              color: 'var(--adb-ink)',
              cursor: 'pointer',
            }}
          >
            <X size={18} />
          </button>

          <ProductSlider
            imgs={activeProduct.imgs}
            alt={activeProduct.name}
            aspect="16 / 9"
            badgeText={activeProduct.category.toUpperCase()}
            badgeTone={activeProduct.category}
            initialIndex={initialSlide}
            showThumbs
            imgRef={imgRef}
          />

          <div style={{ padding: 'clamp(20px, 3vw, 32px)' }}>
            <h1
              id="detail-modal-title"
              style={{
                margin: 0,
                fontSize: 'clamp(22px, 3vw, 30px)',
                fontWeight: 700,
                lineHeight: 1.15,
                overflowWrap: 'anywhere',
              }}
            >
              {activeProduct.name}
            </h1>
            <p
              style={{
                margin: '10px 0 0',
                fontSize: 22,
                fontWeight: 700,
                color: 'var(--joy-cobalt)',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {formatIdr(activeProduct.price)}
            </p>
            <p style={{ margin: '12px 0 0', fontSize: 15.5, color: 'var(--adb-graphite)', lineHeight: 1.55 }}>
              {activeProduct.desc}
            </p>

            <div style={{ marginTop: 22, paddingTop: 18, borderTop: '1px solid var(--adb-line)' }}>
              <div style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: '0.16em', color: 'var(--adb-graphite)' }}>
                WHAT’S INSIDE
              </div>
              <div style={{ marginTop: 12, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {activeProduct.items.map((it) => (
                  <span
                    key={it}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      padding: '6px 11px',
                      borderRadius: 'var(--adb-radius)',
                      border: '1px solid var(--adb-line)',
                      background: 'var(--joy-cobalt-soft)',
                      fontSize: 13.5,
                      fontWeight: 500,
                    }}
                  >
                    <Check size={14} style={{ color: 'var(--joy-cobalt)' }} />
                    <span>{it}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Inline Product Customization Alert */}
            <div className="cur-custom-alert cur-custom-alert--compact" role="note" aria-label="Customization available">
              <div className="cur-custom-alert__lead">
                <span className="cur-custom-alert__icon" aria-hidden="true" style={{ width: 30, height: 30 }}>
                  <Sparkles size={15} />
                </span>
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 700 }}>This gift set is customizable</div>
                  <p style={{ margin: '2px 0 0', fontSize: 12.5, color: 'var(--adb-graphite)', lineHeight: 1.45 }}>
                    Add your company logo, custom palette, greeting card, or adjust items inside. Confirm custom specs via WhatsApp.
                  </p>
                </div>
              </div>
            </div>

            <div
              style={{
                marginTop: 18,
                padding: 16,
                borderRadius: 'var(--adb-radius)',
                border: '1px solid var(--adb-line)',
                background: 'var(--adb-paper)',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <div className="cur-stepper">
                <button
                  type="button"
                  onClick={() => setDetailQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >
                  <Minus size={14} />
                </button>
                <QtyInput
                  value={detailQty}
                  min={1}
                  ariaLabel={`Quantity for ${activeProduct.name}`}
                  onCommit={setDetailQty}
                />
                <button
                  type="button"
                  onClick={() => setDetailQty((q) => q + 1)}
                  aria-label="Increase quantity"
                >
                  <Plus size={14} />
                </button>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  const src = imgRef.current ?? e.currentTarget;
                  onAddToCart(activeProduct, detailQty, src, onOpenCart);
                  onClose();
                }}
                className="adb-btn adb-btn--primary"
                style={{
                  flex: '1 1 220px',
                  fontVariantNumeric: 'tabular-nums',
                  backgroundColor: 'var(--joy-cobalt)',
                  color: 'var(--adb-white)',
                  cursor: 'pointer',
                }}
              >
                <span>Add to Cart · {formatIdr(activeProduct.price * detailQty)}</span>
              </button>
            </div>

            <div style={{ marginTop: 14, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  `Halo CURATED, saya mau tanya & customisasi ${activeProduct.name}`,
                )}`}
                target="_blank"
                rel="noopener"
                className="adb-btn adb-btn--secondary"
                style={{ flex: '1 1 220px' }}
              >
                <span>Ask / Customize on WhatsApp</span>
                <span className="adb-btn__arrow" aria-hidden="true">→</span>
              </a>
              <button type="button" onClick={onClose} className="adb-btn adb-btn--secondary">
                Back to Products
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  totalItems: number;
  subtotal: number;
  selectedCourier: CourierOption;
  shippingFee: number;
  grandTotal: number;
  whatsappCheckoutUrl: string;
  onSetCourierId: (id: string) => void;
  onSetItemQty: (name: string, nextQty: number) => void;
  onAddToCart: (p: Product, qty: number) => void;
  onClearCart: () => void;
  onBrowseProducts: () => void;
}

export function CartDrawer({
  open,
  onClose,
  cartItems,
  totalItems,
  subtotal,
  selectedCourier,
  shippingFee,
  grandTotal,
  whatsappCheckoutUrl,
  onSetCourierId,
  onSetItemQty,
  onAddToCart,
  onClearCart,
  onBrowseProducts,
}: CartDrawerProps) {
  const drawerRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;
    if (open) {
      dialog.removeAttribute('data-closing');
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      void closeTopLayer(dialog);
    }
  }, [open]);

  return (
    <dialog
      ref={drawerRef}
      aria-labelledby="cart-drawer-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClose={onClose}
      onClick={(e) => {
        if (isOutsideDialog(e, e.currentTarget)) onClose();
      }}
      className="cur-drawer"
    >
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            padding: '18px 20px',
            borderBottom: '1px solid var(--adb-line)',
            background: 'var(--adb-white)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span
              style={{
                width: 38,
                height: 38,
                display: 'grid',
                placeItems: 'center',
                borderRadius: 'var(--adb-radius)',
                background: 'var(--joy-cobalt)',
                color: 'var(--joy-sun)',
              }}
            >
              <ShoppingBag size={18} />
            </span>
            <div>
              <h1 id="cart-drawer-title" style={{ margin: 0, fontSize: 18, fontWeight: 700, lineHeight: 1.2 }}>
                Your Gift Cart
              </h1>
              <p style={{ margin: '2px 0 0', fontSize: 12.5, color: 'var(--adb-graphite)', fontVariantNumeric: 'tabular-nums' }}>
                {totalItems} {totalItems === 1 ? 'item' : 'items'} selected
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {cartItems.length > 0 && (
              <button
                type="button"
                onClick={onClearCart}
                className="adb-btn adb-btn--secondary adb-btn--sm"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close cart"
              style={{
                width: 38,
                height: 38,
                display: 'grid',
                placeItems: 'center',
                borderRadius: 'var(--adb-radius)',
                border: '1px solid var(--adb-line-strong)',
                background: 'var(--adb-white)',
                color: 'var(--adb-ink)',
                cursor: 'pointer',
              }}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', padding: 20, display: 'grid', gap: 22, alignContent: 'start', minWidth: 0 }}>
          {cartItems.length === 0 ? (
            <div
              style={{
                padding: 32,
                borderRadius: 'var(--adb-radius)',
                border: '1px dashed var(--adb-line-strong)',
                background: 'var(--adb-white)',
                textAlign: 'center',
              }}
            >
              <p style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>Your cart is empty.</p>
              <p style={{ margin: '8px 0 0', fontSize: 14, color: 'var(--adb-graphite)' }}>
                Pick corporate or seasonal gift sets to estimate your total &amp; shipping.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseProducts();
                }}
                className="adb-btn adb-btn--primary"
                style={{ marginTop: 20, backgroundColor: 'var(--joy-cobalt)', color: 'var(--adb-white)' }}
              >
                <span>Browse Gift Sets</span>
                <ArrowRight size={15} />
              </button>
            </div>
          ) : (
            <>
              <div style={{ display: 'grid', gap: 12 }}>
                {cartItems.map(({ product, qty, lineTotal }) => (
                  <div
                    key={product.name}
                    style={{
                      display: 'flex',
                      gap: 12,
                      padding: 12,
                      borderRadius: 'var(--adb-radius)',
                      border: '1px solid var(--adb-line)',
                      background: 'var(--adb-white)',
                      transition: 'border-color 200ms ease, box-shadow 200ms ease',
                    }}
                  >
                    <img
                      src={product.img}
                      alt={product.name}
                      style={{
                        width: 76,
                        height: 76,
                        borderRadius: 'var(--adb-radius)',
                        objectFit: 'cover',
                        flex: 'none',
                      }}
                    />
                    <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'flex-start' }}>
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.3, overflowWrap: 'anywhere' }}>
                            {product.name}
                          </div>
                          <div style={{ marginTop: 2, fontSize: 12.5, color: 'var(--adb-graphite)', fontVariantNumeric: 'tabular-nums' }}>
                            {formatIdr(product.price)} / set
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onSetItemQty(product.name, 0)}
                          aria-label={`Remove ${product.name} from cart`}
                          style={{
                            width: 30,
                            height: 30,
                            display: 'grid',
                            placeItems: 'center',
                            borderRadius: 'var(--adb-radius)',
                            border: '1px solid var(--adb-line)',
                            background: 'var(--joy-coral-soft)',
                            color: 'var(--joy-coral)',
                            cursor: 'pointer',
                            flex: 'none',
                          }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>

                      <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                        <div className="cur-stepper" style={{ minHeight: 34 }}>
                          <button
                            type="button"
                            onClick={() => onSetItemQty(product.name, qty - 1)}
                            aria-label={`Decrease quantity of ${product.name}`}
                            style={{ width: 24, height: 24 }}
                          >
                            <Minus size={12} />
                          </button>
                          <QtyInput
                            value={qty}
                            min={0}
                            ariaLabel={`Cart quantity for ${product.name}`}
                            onCommit={(next) => onSetItemQty(product.name, next)}
                          />
                          <button
                            type="button"
                            onClick={() => onAddToCart(product, 1)}
                            aria-label={`Increase quantity of ${product.name}`}
                            style={{ width: 24, height: 24 }}
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                        <div style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--joy-cobalt)', fontVariantNumeric: 'tabular-nums' }}>
                          {formatIdr(lineTotal)}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    marginBottom: 10,
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: '0.14em',
                    color: 'var(--joy-cobalt)',
                  }}
                >
                  <Truck size={15} />
                  <span>SELECT COURIER</span>
                </div>

                <div style={{ display: 'grid', gap: 8 }} role="radiogroup" aria-label="Courier selection">
                  {couriers.map((c) => {
                    const active = c.id === selectedCourier.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => onSetCourierId(c.id)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 12,
                          width: '100%',
                          padding: 14,
                          borderRadius: 'var(--adb-radius)',
                          border: active ? '1px solid var(--joy-cobalt)' : '1px solid var(--adb-line)',
                          background: active ? 'var(--joy-cobalt)' : 'var(--adb-white)',
                          color: active ? 'var(--adb-white)' : 'var(--adb-ink)',
                          textAlign: 'left',
                          cursor: 'pointer',
                          transition: 'background-color 220ms cubic-bezier(0.16, 1, 0.3, 1), border-color 220ms ease, color 220ms ease',
                        }}
                      >
                        <div style={{ minWidth: 0 }}>
                          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
                            <span
                              style={{
                                width: 8,
                                height: 8,
                                borderRadius: '50%',
                                background: active ? 'var(--joy-sun)' : 'transparent',
                                border: active ? '1px solid var(--joy-sun)' : '1px solid var(--adb-line-strong)',
                                transition: 'background-color 200ms ease, border-color 200ms ease',
                              }}
                            />
                            <span style={{ fontSize: 14, fontWeight: 700 }}>{c.name}</span>
                            <span
                              style={{
                                padding: '2px 7px',
                                borderRadius: 'var(--adb-radius)',
                                border: active
                                  ? '1px solid rgba(255,255,255,0.3)'
                                  : '1px solid var(--adb-line)',
                                fontSize: 11,
                                fontWeight: 600,
                                color: active ? 'rgba(255,255,255,0.9)' : 'var(--adb-graphite)',
                              }}
                            >
                              {c.eta}
                            </span>
                          </div>
                          <div
                            style={{
                              marginTop: 4,
                              paddingLeft: 16,
                              fontSize: 12.5,
                              color: active ? 'rgba(255,255,255,0.82)' : 'var(--adb-graphite)',
                            }}
                          >
                            {c.note}
                          </div>
                        </div>

                        <span style={{ fontSize: 14, fontWeight: 700, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}>
                          {c.fee === 0 ? 'Free' : formatIdr(c.fee)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>

        <div
          style={{
            padding: '18px 20px',
            borderTop: '1px solid var(--adb-line)',
            background: 'var(--adb-white)',
          }}
        >
          <div style={{ display: 'grid', gap: 8, fontSize: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--adb-graphite)' }}>
              <span>Subtotal ({totalItems} {totalItems === 1 ? 'item' : 'items'})</span>
              <span style={{ fontWeight: 600, color: 'var(--adb-ink)', fontVariantNumeric: 'tabular-nums' }}>
                {formatIdr(subtotal)}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--adb-graphite)' }}>
              <span>Shipping ({selectedCourier.name})</span>
              <span style={{ fontWeight: 600, color: 'var(--adb-ink)', fontVariantNumeric: 'tabular-nums' }}>
                {cartItems.length === 0 ? formatIdr(0) : shippingFee === 0 ? 'Free (Rp 0)' : formatIdr(shippingFee)}
              </span>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                justifyContent: 'space-between',
                paddingTop: 10,
                borderTop: '1px solid var(--adb-line)',
              }}
            >
              <span style={{ fontSize: 15, fontWeight: 700 }}>Estimated Total</span>
              <span style={{ fontSize: 22, fontWeight: 700, color: 'var(--joy-cobalt)', fontVariantNumeric: 'tabular-nums' }}>
                {formatIdr(grandTotal)}
              </span>
            </div>
          </div>

          <p style={{ margin: '8px 0 0', fontSize: 11.5, color: 'var(--adb-graphite)' }}>
            *Placeholder estimate; custom branding &amp; final quote confirmed on WhatsApp.
          </p>

          {cartItems.length > 0 ? (
            <a
              href={whatsappCheckoutUrl}
              target="_blank"
              rel="noopener"
              className="adb-btn adb-btn--primary"
              style={{
                width: '100%',
                marginTop: 14,
                backgroundColor: 'var(--joy-cobalt)',
                color: 'var(--adb-white)',
              }}
            >
              <span>Checkout via WhatsApp</span>
              <span className="adb-btn__arrow" aria-hidden="true">→</span>
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="adb-btn adb-btn--secondary"
              style={{ width: '100%', marginTop: 14, opacity: 0.45, cursor: 'not-allowed' }}
            >
              Add items to checkout
            </button>
          )}
        </div>
      </div>
    </dialog>
  );
}
