import { useState } from 'react';
import { X, Sparkles, Check } from 'lucide-react';
import { PRODUCTS, ProductItem } from '../data/products';

interface AccountModalProps {
  open: boolean;
  onClose: () => void;
  onAddToCart: (product: ProductItem) => void;
}

const SKIN_GOALS = [
  { id: 'Cleanse', label: 'Gentle Daily Cleansing', slug: 'strawberry' as const },
  { id: 'Hydrate', label: 'Dewy Moisture & Balance', slug: 'aloe' as const },
  { id: 'Repair', label: 'Overnight Barrier Renewal', slug: 'watermelon' as const },
];

export default function AccountModal({ open, onClose, onAddToCart }: AccountModalProps) {
  const [selectedGoal, setSelectedGoal] = useState<'Cleanse' | 'Hydrate' | 'Repair'>('Cleanse');

  if (!open) return null;

  const recommended =
    PRODUCTS.find((p) => p.concern === selectedGoal) ?? PRODUCTS[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2b140d]/50 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Your RUHI Skin Ritual Profile"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-md rounded-[28px] bg-[#faf8f6] p-6 sm:p-8 text-[#3b1e14] shadow-2xl">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#3b1e14]/15 hover:bg-[#efece8] cursor-pointer"
          aria-label="Close skin profile"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#8c4d2e]">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Personal Skin Profile</span>
        </div>
        <h2 className="mt-2 text-2xl font-semibold">
          Find your daily <span className="font-editorial-italic text-[27px]">Ritual</span>
        </h2>
        <p className="mt-1.5 text-sm text-[#6e5950]">
          Select your primary skin focus to tailor your essential RUHI recommendation.
        </p>

        <div className="mt-5 space-y-2">
          {SKIN_GOALS.map((goal) => {
            const active = selectedGoal === goal.id;
            return (
              <button
                key={goal.id}
                onClick={() => setSelectedGoal(goal.id as 'Cleanse' | 'Hydrate' | 'Repair')}
                className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'border-[#8c4d2e] bg-[#f5e2d1]/70 text-[#3b1e14]'
                    : 'border-[#3b1e14]/10 bg-white text-[#6e5950] hover:border-[#3b1e14]/25'
                }`}
              >
                <span>{goal.label}</span>
                {active && <Check className="h-4 w-4 text-[#8c4d2e]" />}
              </button>
            );
          })}
        </div>

        <div className="mt-6 rounded-2xl bg-[#efece8] p-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8c4d2e]">
            Recommended Essential
          </p>
          <div className="mt-1 flex items-baseline justify-between gap-2">
            <p className="text-base font-semibold text-[#3b1e14]">{recommended.name}</p>
            <span className="text-sm font-semibold tabular-nums">${recommended.price.toFixed(2)}</span>
          </div>
          <p className="mt-1 text-xs text-[#6e5950] leading-relaxed">{recommended.subtitle}</p>
          <button
            onClick={() => {
              onAddToCart(recommended);
              onClose();
            }}
            className="mt-4 w-full rounded-full bg-[#8c4d2e] py-2.5 text-xs font-semibold text-white hover:bg-[#733c21] transition-colors cursor-pointer"
          >
            Add Recommended to Bag
          </button>
        </div>
      </div>
    </div>
  );
}
