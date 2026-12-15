import { useState } from 'react';
import { X, Plus, Minus, Trash2, CheckCircle2, ShoppingBag } from 'lucide-react';
import { ProductItem } from '../data/products';

export interface CartEntry {
  product: ProductItem;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartEntry[];
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemove: (productId: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClearCart,
}: CartDrawerProps) {
  const [checkedOutOrder, setCheckedOutOrder] = useState<string | null>(null);

  if (!open) return null;

  const subtotal = items.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0);
  const freeShippingThreshold = 50;
  const remaining = Math.max(0, freeShippingThreshold - subtotal);
  const progress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  const handleCheckout = () => {
    const orderNum = `RH-${Math.floor(1000 + Math.random() * 9000)}`;
    setCheckedOutOrder(orderNum);
    onClearCart();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#2b140d]/45 backdrop-blur-xs">
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <aside
        className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#faf8f6] text-[#3b1e14] shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-label="Your Shopping Bag"
      >
        <div className="flex items-center justify-between border-b border-[#3b1e14]/10 px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-4 w-4 text-[#8c4d2e]" />
            <h2 className="text-lg font-semibold">Your Skin Ritual Bag</h2>
          </div>
          <button
            onClick={() => {
              setCheckedOutOrder(null);
              onClose();
            }}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#3b1e14]/15 hover:bg-[#efece8] cursor-pointer"
            aria-label="Close bag"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Free Shipping Meter */}
        {!checkedOutOrder && (
          <div className="bg-[#f5e2d1]/55 px-6 py-3 border-b border-[#3b1e14]/8">
            <p className="text-xs font-medium text-[#3b1e14] tabular-nums">
              {remaining === 0
                ? 'Complimentary express shipping unlocked.'
                : `Add $${remaining.toFixed(2)} more for complimentary shipping.`}
            </p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#3b1e14]/10">
              <div
                className="h-full rounded-full bg-[#8c4d2e] transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {checkedOutOrder ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-8">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#e6efe4] text-[#3b6d27] mb-4">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#8c4d2e] font-semibold">
                Order Confirmed
              </p>
              <h3 className="mt-1 text-2xl font-semibold text-[#3b1e14] tabular-nums">
                Order #{checkedOutOrder}
              </h3>
              <p className="mt-2 max-w-xs text-sm text-[#6e5950] leading-relaxed">
                Thank you for choosing RUHI. Your botanical skincare ritual is being prepared with care.
              </p>
              <button
                onClick={() => {
                  setCheckedOutOrder(null);
                  onClose();
                }}
                className="mt-6 rounded-full bg-[#8c4d2e] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#733c21] cursor-pointer"
              >
                Continue Exploring
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-10">
              <p className="text-base font-medium text-[#3b1e14]">Your bag is currently empty.</p>
              <p className="mt-1.5 text-sm text-[#6e5950] max-w-xs">
                Explore our gentle cleansers, serums, and daily hydration creams to begin your ritual.
              </p>
              <button
                onClick={onClose}
                className="mt-5 rounded-full bg-[#8c4d2e] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#733c21] cursor-pointer"
              >
                Explore Essentials
              </button>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="flex gap-4 rounded-2xl bg-[#efece8]/75 p-3.5 border border-[#3b1e14]/8"
                >
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-white">
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className={`h-full w-full object-cover ${product.imagePosition ?? 'object-center'}`}
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-semibold text-[#3b1e14]">{product.name}</h3>
                        <p className="text-xs text-[#6e5950]">{product.volume}</p>
                      </div>
                      <button
                        onClick={() => onRemove(product.id)}
                        className="text-[#6e5950] hover:text-[#4e150e] cursor-pointer"
                        aria-label={`Remove ${product.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-[#3b1e14]/15 bg-[#faf8f6] px-1 py-0.5">
                        <button
                          onClick={() => onUpdateQty(product.id, -1)}
                          className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-[#efece8] cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold tabular-nums">{quantity}</span>
                        <button
                          onClick={() => onUpdateQty(product.id, 1)}
                          className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-[#efece8] cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold tabular-nums">
                        ${(product.price * quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && !checkedOutOrder && (
          <div className="border-t border-[#3b1e14]/10 bg-[#faf8f6] px-6 py-5 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#6e5950]">Subtotal</span>
              <span className="text-base font-semibold tabular-nums">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-xs text-[#6e5950]">
              <span>Shipping</span>
              <span>{remaining === 0 ? 'Complimentary' : '$5.00'}</span>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full rounded-full bg-[#8c4d2e] py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#733c21] cursor-pointer"
            >
              Complete Order · ${(subtotal + (remaining === 0 ? 0 : 5)).toFixed(2)}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
