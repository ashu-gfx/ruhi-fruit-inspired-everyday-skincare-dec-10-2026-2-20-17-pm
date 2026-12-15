import { X, Star, Check } from 'lucide-react';
import { ProductItem } from '../data/products';

interface ProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onAddToCart: (product: ProductItem) => void;
}

export default function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2b140d]/50 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-3xl overflow-hidden rounded-[28px] bg-[#faf8f6] text-[#3b1e14] shadow-2xl grid grid-cols-1 md:grid-cols-2">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#3b1e14] border border-[#3b1e14]/10 hover:bg-white cursor-pointer"
          aria-label="Close product details"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left Image */}
        <div className="relative min-h-[280px] md:min-h-[420px] bg-[#efece8]">
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            className={`h-full w-full object-cover ${product.imagePosition ?? 'object-center'}`}
          />
        </div>

        {/* Right Purchase Module */}
        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8c4d2e]">
              {product.ritualStep}
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold text-[#3b1e14]">{product.name}</h2>

            <div className="mt-2 flex items-center gap-2 text-xs text-[#6e5950]">
              <div className="flex items-center gap-0.5 text-[#3b1e14]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <span className="tabular-nums">{product.reviewsLabel}</span>
              <span>·</span>
              <span>{product.volume}</span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#6e5950]">{product.description}</p>

            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#3b1e14]/70 mb-2">
                Key Botanical Actives
              </p>
              <ul className="space-y-1.5">
                {product.keyIngredients.map((ing) => (
                  <li key={ing} className="flex items-center gap-2 text-xs text-[#3b1e14]">
                    <Check className="h-3.5 w-3.5 text-[#8c4d2e]" />
                    <span>{ing}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-[#3b1e14]/10 flex items-center justify-between gap-4">
            <div>
              <p className="text-[11px] text-[#6e5950]">Price</p>
              <p className="text-2xl font-semibold tabular-nums">${product.price.toFixed(2)}</p>
            </div>
            <button
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
              className="flex-1 rounded-full bg-[#8c4d2e] py-3 px-6 text-sm font-semibold text-white transition-colors hover:bg-[#733c21] cursor-pointer"
            >
              Add to Bag
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
