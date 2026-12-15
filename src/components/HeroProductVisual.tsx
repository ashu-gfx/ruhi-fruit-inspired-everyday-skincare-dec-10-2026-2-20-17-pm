import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const HERO_IMAGE_PATH =
  '/assets/aistudio/Generating_product_image_reference_2K_20260915212458_90ded8fa.jpeg';

interface HeroProductVisualProps {
  variant?: 'desktop' | 'mobile';
}

export default function HeroProductVisual({ variant = 'desktop' }: HeroProductVisualProps) {
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !imgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRef.current,
        { scale: 1.07 },
        {
          scale: 1.01,
          duration: 1.4,
          ease: 'power3.out',
        },
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#4a281d]">
      <img
        ref={imgRef}
        src={HERO_IMAGE_PATH}
        alt="Woman applying RUHI glowing skincare cream during golden hour"
        referrerPolicy="no-referrer"
        className={`h-full w-full object-cover ${
          variant === 'mobile' ? 'object-[50%_20%]' : 'object-[50%_24%]'
        }`}
      />

      {/* Measured contrast scrims for white editorial typography */}
      {variant === 'desktop' ? (
        <>
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(38, 16, 10, 0.72) 0%, rgba(38, 16, 10, 0.34) 38%, rgba(38, 16, 10, 0.08) 65%, rgba(38, 16, 10, 0.25) 100%)',
            }}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(38, 16, 10, 0.2) 0%, rgba(38, 16, 10, 0) 45%, rgba(38, 16, 10, 0.38) 100%)',
            }}
          />
        </>
      ) : (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(38, 16, 10, 0.18) 0%, rgba(38, 16, 10, 0) 45%, rgba(38, 16, 10, 0.25) 100%)',
          }}
        />
      )}
    </div>
  );
}
