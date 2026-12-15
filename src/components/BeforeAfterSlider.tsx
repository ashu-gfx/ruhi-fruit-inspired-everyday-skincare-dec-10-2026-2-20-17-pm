import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_BREADCRUMB_IMAGES } from '../data/products';

export default function BeforeAfterSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [sliderPercent, setSliderPercent] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const updatePosition = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setSliderPercent(Math.max(8, Math.min(92, raw)));
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={(e) => {
        setIsDragging(true);
        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
        updatePosition(e.clientX);
      }}
      onPointerMove={(e) => {
        if (!isDragging) return;
        updatePosition(e.clientX);
      }}
      onPointerUp={() => setIsDragging(false)}
      onPointerCancel={() => setIsDragging(false)}
      className="relative h-[460px] sm:h-[520px] w-full overflow-hidden rounded-[24px] select-none touch-none cursor-ew-resize bg-[#d9cbbd]"
      role="slider"
      aria-label="Before and after skin treatment comparison slider"
      aria-valuemin={8}
      aria-valuemax={92}
      aria-valuenow={Math.round(sliderPercent)}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') setSliderPercent((p) => Math.max(8, p - 4));
        if (e.key === 'ArrowRight') setSliderPercent((p) => Math.min(92, p + 4));
      }}
    >
      {/* AFTER LAYER (Full base image: clear, luminous, healthy skin) */}
      <img
        src={HERO_BREADCRUMB_IMAGES.beforeAfterFace}
        alt="After 12 weeks of RUHI skincare routine"
        referrerPolicy="no-referrer"
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover object-top"
      />

      {/* BEFORE LAYER (Clipped to sliderPercent, showing realistic dullness, redness & uneven blemishes) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - sliderPercent}% 0 0)` }}
      >
        <img
          src={HERO_BREADCRUMB_IMAGES.beforeAfterFace}
          alt="Before RUHI skincare routine"
          referrerPolicy="no-referrer"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover object-top"
          style={{ filter: 'contrast(1.09) saturate(0.88) brightness(0.95)' }}
        />
        {/* Subtle dermatological redness / texture overlay confined to cheeks & forehead */}
        <svg
          viewBox="0 0 400 520"
          preserveAspectRatio="xMidYMin slice"
          className="pointer-events-none absolute inset-0 h-full w-full mix-blend-multiply opacity-75"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="redCheekL" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#b55b4e" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#b55b4e" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="redForehead" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#a95a4c" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#a95a4c" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* Left cheek inflammation patches */}
          <ellipse cx="145" cy="255" rx="34" ry="26" fill="url(#redCheekL)" />
          <ellipse cx="255" cy="255" rx="32" ry="24" fill="url(#redCheekL)" />
          <ellipse cx="200" cy="148" rx="45" ry="22" fill="url(#redForehead)" />
          {/* Subtle micro-blemish dots */}
          {[
            [132, 238, 2.3], [148, 248, 2.8], [139, 265, 2.0], [156, 258, 1.9],
            [126, 252, 2.1], [151, 272, 2.2], [163, 244, 1.7],
            [184, 138, 2.0], [202, 146, 2.3], [216, 136, 1.8], [192, 158, 1.9],
            [178, 308, 2.0], [196, 314, 1.8],
          ].map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill="#8b3b30" opacity="0.52" />
          ))}
        </svg>
      </div>

      {/* Top Labels: Before / After */}
      <div className="pointer-events-none absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
        <span className="rounded-md bg-[#faf8f6]/92 px-2.5 py-1 text-[11px] font-medium text-[#3b1e14] shadow-xs">
          Before
        </span>
        <span className="rounded-md bg-[#faf8f6]/92 px-2.5 py-1 text-[11px] font-medium text-[#3b1e14] shadow-xs">
          After
        </span>
      </div>

      {/* Center Vertical Divider & Circular Handle */}
      <div
        className="pointer-events-none absolute top-0 bottom-0 w-[2px] bg-white/90 shadow-[0_0_10px_rgba(0,0,0,0.25)]"
        style={{ left: `${sliderPercent}%`, transform: 'translateX(-50%)' }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#3b1e14] shadow-md">
          <ChevronLeft className="h-3.5 w-3.5 -mr-1" strokeWidth={2.2} />
          <ChevronRight className="h-3.5 w-3.5 -ml-1" strokeWidth={2.2} />
        </div>
      </div>

      {/* Bottom Glass Caption */}
      <div className="pointer-events-none absolute bottom-3 left-3 right-3 rounded-2xl bg-[#3b1e14]/45 backdrop-blur-md px-4 py-3 text-center text-white border border-white/15">
        <p className="text-sm font-medium tracking-[-0.01em]">Real Results, Real customer</p>
        <p className="text-[11px] text-white/80 mt-0.5 tabular-nums">12 Weeks | Acne treatment</p>
      </div>
    </div>
  );
}
