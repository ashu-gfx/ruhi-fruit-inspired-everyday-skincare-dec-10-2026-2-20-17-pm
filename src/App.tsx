import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  ArrowLeft,
  ArrowRight,
  Droplets,
  Leaf,
  Star,
  Sun,
} from 'lucide-react';
import Navbar from './components/Navbar';
import HeroProductVisual from './components/HeroProductVisual';
import BeforeAfterSlider from './components/BeforeAfterSlider';
import CartDrawer, { CartEntry } from './components/CartDrawer';
import ProductDetailModal from './components/ProductDetailModal';
import AccountModal from './components/AccountModal';
import Footer from './components/Footer';
import {
  HERO_BESTSELLER,
  HERO_BREADCRUMB_IMAGES,
  PRODUCTS,
  ProductItem,
  TESTIMONIALS,
} from './data/products';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const carouselTrackRef = useRef<HTMLDivElement>(null);

  const [cart, setCart] = useState<CartEntry[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [detailProduct, setDetailProduct] = useState<ProductItem | null>(null);

  const [carouselOffset, setCarouselOffset] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Smooth scrolling (Lenis) + GSAP ScrollTrigger orchestration
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tickerCb = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCb);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.from('.hero-anim', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((section) => {
        gsap.from(section, {
          y: 34,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 86%',
            once: true,
          },
        });
      });

      gsap.to('.daisy-spin', {
        rotation: 90,
        ease: 'none',
        scrollTrigger: {
          trigger: '.daisy-spin',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
        },
      });
    }, rootRef);

    return () => {
      ctx.revert();
      gsap.ticker.remove(tickerCb);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = (targetId: string) => {
    if (targetId === 'top') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.0 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }
    const el = document.getElementById(targetId);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -72, duration: 1.0 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const addToCart = (product: ProductItem) => {
    setCart((prev) => {
      const existing = prev.find((e) => e.product.id === product.id);
      if (existing) {
        return prev.map((e) =>
          e.product.id === product.id ? { ...e, quantity: e.quantity + 1 } : e,
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const updateCartQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((e) =>
          e.product.id === productId ? { ...e, quantity: e.quantity + delta } : e,
        )
        .filter((e) => e.quantity > 0),
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((e) => e.product.id !== productId));
  };

  const maxCarouselOffset = Math.max(0, PRODUCTS.length - 3);
  const slideCarousel = (direction: -1 | 1) => {
    const next = Math.max(0, Math.min(maxCarouselOffset, carouselOffset + direction));
    setCarouselOffset(next);

    if (carouselTrackRef.current && window.innerWidth >= 768) {
      gsap.to(carouselTrackRef.current, {
        xPercent: -(next * (100 / 3)),
        duration: 0.55,
        ease: 'power3.out',
      });
    } else if (carouselTrackRef.current) {
      carouselTrackRef.current.scrollBy({
        left: direction * 290,
        behavior: 'smooth',
      });
    }
  };

  const currentTestimonial = TESTIMONIALS[testimonialIndex];
  const nextTestimonial = TESTIMONIALS[(testimonialIndex + 1) % TESTIMONIALS.length];

  const cycleTestimonial = (delta: -1 | 1) => {
    setTestimonialIndex((prev) => (prev + delta + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <div id="top" ref={rootRef} className="min-h-screen bg-[#efece8] text-[#3b1e14]">
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        onNavigate={handleNavigate}
      />

      <main className="mx-auto max-w-[1380px] px-3 sm:px-6 lg:px-8">
        {/* ============================================================
            SECTION 1: HERO BANNER
           ============================================================ */}
        <section className="pt-1 pb-12 sm:pb-16">
          <div className="relative overflow-hidden rounded-[22px] sm:rounded-[28px] text-white shadow-sm bg-[#3b1e14]">
            {/* Desktop Full-Bleed Hero Image */}
            <div className="hidden lg:block lg:absolute lg:inset-0">
              <HeroProductVisual variant="desktop" />
            </div>

            {/* Hero Foreground Layout */}
            <div className="relative z-10 flex flex-col lg:min-h-[590px] xl:min-h-[630px] lg:flex-row lg:items-end lg:justify-between p-5 sm:p-8 lg:p-10">
              {/* Left Copy Block */}
              <div className="hero-anim text-center lg:text-left lg:max-w-[360px] lg:self-center lg:mb-10 pt-2 lg:pt-0">
                <h1 className="text-[40px] sm:text-[50px] lg:text-[54px] font-semibold leading-[1.06] tracking-[-0.025em] text-white drop-shadow-xs">
                  A little <span className="font-editorial-italic font-normal text-[46px] sm:text-[56px] lg:text-[60px]">Fruit,</span>
                  <br />a lot of glow.
                </h1>
                <p className="mx-auto lg:mx-0 mt-4 max-w-[310px] text-[13px] sm:text-[14px] leading-relaxed text-white/92">
                  A gentle strawberry cleanser that washes away impurities and leaves your skin
                  feeling fresh, soft, and radiant.
                </p>
                <div className="mt-6 flex items-center justify-center lg:justify-start">
                  <button
                    onClick={() => handleNavigate('ritual')}
                    className="w-full sm:w-auto rounded-full bg-white px-7 py-2.5 text-[12px] sm:text-[13px] font-semibold text-[#3b1e14] shadow-sm transition-transform duration-150 hover:scale-[1.02] hover:bg-[#faf8f6] whitespace-nowrap cursor-pointer"
                  >
                    Explore Products
                  </button>
                </div>
              </div>

              {/* Mobile-only Centered Hero Image */}
              <div className="relative my-4 h-[350px] sm:h-[400px] w-full overflow-hidden rounded-2xl lg:hidden">
                <HeroProductVisual variant="mobile" />
              </div>

              {/* Right Floating Bestseller Card */}
              <div className="hero-anim w-full lg:w-[290px] shrink-0 rounded-[20px] bg-[#f5e2d1] p-5 sm:p-6 text-[#3b1e14] shadow-lg">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6e5950]">
                  {HERO_BESTSELLER.badge}
                </p>
                <h2 className="mt-1.5 text-[24px] sm:text-[26px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#3b1e14]">
                  {HERO_BESTSELLER.name}
                </h2>
                <p className="mt-2.5 text-[11.5px] leading-[1.45] text-[#5e483f]">
                  {HERO_BESTSELLER.description}
                </p>

                <div className="mt-5 flex items-baseline justify-between">
                  <span className="text-[24px] font-semibold tracking-tight tabular-nums text-[#3b1e14]">
                    ${HERO_BESTSELLER.price.toFixed(2)}
                  </span>
                  <span className="text-[12px] font-medium text-[#6e5950]">
                    {HERO_BESTSELLER.volume}
                  </span>
                </div>

                <button
                  onClick={() => addToCart(PRODUCTS[1])}
                  className="mt-3.5 w-full rounded-full bg-[#8c4d2e] py-2.5 text-[12px] font-semibold text-white transition-colors duration-150 hover:bg-[#733c21] cursor-pointer"
                >
                  Shop Now
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 2: ABOUT RUHI
           ============================================================ */}
        <section id="about" className="reveal-section py-10 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 items-start">
            {/* Kicker + Tilted Portrait */}
            <div className="lg:col-span-4 flex flex-col items-center lg:items-start order-2 lg:order-1">
              <p className="hidden lg:block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6e5950] mb-12">
                ABOUT RUHI
              </p>
              <div className="w-[210px] sm:w-[240px] lg:w-[225px] aspect-square overflow-hidden rounded-[22px] bg-[#dfd6cc] shadow-md -rotate-3 transition-transform duration-300 hover:rotate-0">
                <img
                  src={HERO_BREADCRUMB_IMAGES.aboutPortrait}
                  alt="Smiling woman applying gentle RUHI facial cream"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Editorial Copy + 3 Metrics */}
            <div className="lg:col-span-8 order-1 lg:order-2 text-center lg:text-left">
              <p className="lg:hidden text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6e5950] mb-4">
                ABOUT RUHI
              </p>
              <p className="mx-auto lg:mx-0 max-w-[740px] text-[22px] sm:text-[28px] lg:text-[31px] font-normal leading-[1.32] tracking-[-0.015em] text-[#3b1e14]">
                RUHI began with a simple belief: skincare should feel honest, gentle, and
                effortless. We create thoughtfully designed skincare essentials that bring everyday
                care closer to your skin&apos;s natural glow.
              </p>

              {/* 3 Metrics Row */}
              <div className="mt-10 sm:mt-14 grid grid-cols-3 gap-4 sm:gap-8 max-w-[660px] mx-auto lg:mx-0 text-left">
                <div>
                  <p className="font-editorial-italic text-[30px] sm:text-[38px] leading-none text-[#3b1e14] tabular-nums">
                    01+
                  </p>
                  <p className="mt-2 text-[11px] sm:text-[12px] text-[#6e5950]">
                    Signature Collection
                  </p>
                </div>
                <div>
                  <p className="font-editorial-italic text-[30px] sm:text-[38px] leading-none text-[#3b1e14] tabular-nums">
                    100%
                  </p>
                  <p className="mt-2 text-[11px] sm:text-[12px] text-[#6e5950]">
                    Skin-First Philosophy
                  </p>
                </div>
                <div>
                  <p className="font-editorial-italic text-[30px] sm:text-[38px] leading-none text-[#3b1e14]">
                    Daily
                  </p>
                  <p className="mt-2 text-[11px] sm:text-[12px] text-[#6e5950]">
                    Rituals of Care
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 3: YOUR DAILY SKIN RITUAL (PRODUCT CAROUSEL)
           ============================================================ */}
        <section id="ritual" className="reveal-section py-10 sm:py-16">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-8">
            <div className="text-center sm:text-left">
              <h2 className="text-[28px] sm:text-[34px] font-semibold leading-tight tracking-[-0.02em] text-[#3b1e14]">
                Your daily skin{' '}
                <span className="font-editorial-italic font-normal text-[32px] sm:text-[40px]">
                  Ritual
                </span>
              </h2>
              <p className="mx-auto sm:mx-0 mt-1.5 max-w-[400px] text-[12px] sm:text-[13px] leading-relaxed text-[#6e5950]">
                Fresh fruit. Thoughtful care. Naturally radiant skin. Discover the RUHI essentials
                your skin will love.
              </p>
            </div>

            {/* Carousel Controls */}
            <div className="hidden sm:flex items-center gap-2 shrink-0">
              <button
                onClick={() => slideCarousel(-1)}
                disabled={carouselOffset === 0}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#3b1e14]/25 text-[#3b1e14] transition-colors hover:bg-[#3b1e14] hover:text-white disabled:opacity-35 cursor-pointer disabled:cursor-default"
                aria-label="Previous products"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.7} />
              </button>
              <button
                onClick={() => slideCarousel(1)}
                disabled={carouselOffset >= maxCarouselOffset}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#8c4d2e] text-white transition-colors hover:bg-[#733c21] disabled:opacity-45 cursor-pointer disabled:cursor-default"
                aria-label="Next products"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
              </button>
            </div>
          </div>

          {/* Carousel Viewport */}
          <div className="overflow-x-auto md:overflow-hidden pb-2 md:pb-0 -mx-3 px-3 md:mx-0 md:px-0">
            <div
              ref={carouselTrackRef}
              className="flex gap-5 md:gap-0 md:-mx-2.5"
            >
              {PRODUCTS.map((product) => (
                <article
                  key={product.id}
                  className="w-[78vw] max-w-[320px] md:max-w-none md:w-1/3 shrink-0 md:px-2.5 flex flex-col"
                >
                  {/* Card Image Frame */}
                  <div className="group relative aspect-[4/3.6] w-full overflow-hidden rounded-[20px] bg-[#e9e3dc]">
                    <button
                      onClick={() => setDetailProduct(product)}
                      className="h-full w-full block text-left cursor-pointer"
                      aria-label={`View details for ${product.name}`}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className={`h-full w-full object-cover ${product.imagePosition ?? 'object-center'} transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
                      />
                    </button>
                  </div>

                  {/* Product Text Meta */}
                  <div className="mt-4 flex flex-1 flex-col justify-between">
                    <div className="text-center px-2">
                      <button
                        onClick={() => setDetailProduct(product)}
                        className="text-[16px] font-semibold text-[#3b1e14] hover:text-[#8c4d2e] transition-colors cursor-pointer"
                      >
                        {product.name}
                      </button>
                      <p className="mt-1 text-[11.5px] leading-[1.45] text-[#6e5950] line-clamp-2">
                        {product.subtitle}
                      </p>
                    </div>

                    <div className="mt-4">
                      <div className="flex items-center justify-between text-[13px] mb-2.5">
                        <span className="font-semibold tabular-nums text-[#3b1e14]">
                          ${product.price.toFixed(2)}
                        </span>
                        <div className="flex items-center gap-1 text-[11px] text-[#3b1e14]">
                          <div className="flex items-center gap-0.5">
                            {Array.from({ length: product.rating }).map((_, i) => (
                              <Star key={i} className="h-3 w-3 fill-current" />
                            ))}
                          </div>
                          <span className="text-[#6e5950] tabular-nums">
                            {product.reviewsLabel}
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={() => addToCart(product)}
                        className="w-full rounded-full bg-[#8c4d2e] py-2.5 text-[12px] font-semibold text-white transition-colors duration-150 hover:bg-[#733c21] cursor-pointer"
                      >
                        Shop Now
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 4: ELEVATED CARE FOR EVERYDAY SKIN (BENTO CONTAINER)
           ============================================================ */}
        <section id="concerns" className="reveal-section py-8 sm:py-12">
          <div className="rounded-[24px] sm:rounded-[28px] bg-[#faf8f6] p-5 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 items-center">
              {/* Left Copy */}
              <div className="lg:col-span-5 text-center lg:text-left">
                <h2 className="text-[28px] sm:text-[34px] lg:text-[36px] font-semibold leading-[1.14] tracking-[-0.02em] text-[#3b1e14]">
                  Elevated care
                  <br />
                  for <span className="font-editorial-italic font-normal text-[32px] sm:text-[38px] lg:text-[42px]">Everyday</span> skin
                </h2>
                <p className="mx-auto lg:mx-0 mt-4 max-w-[360px] text-[12.5px] sm:text-[13px] leading-[1.6] text-[#6e5950]">
                  Skincare shouldn&apos;t feel complicated. RUHI brings together fruit-inspired
                  cleansers, nourishing creams, and everyday essentials to make your skin ritual feel
                  simple, gentle, and refreshing.
                </p>
                <div className="mt-6">
                  <button
                    onClick={() => handleNavigate('ritual')}
                    className="w-full sm:w-auto rounded-full bg-[#8c4d2e] px-7 py-2.5 text-[12px] font-semibold text-white transition-colors hover:bg-[#733c21] cursor-pointer"
                  >
                    Shop RUHI
                  </button>
                </div>
              </div>

              {/* Right 3x2 (Desktop) / 2x3 (Mobile) Bento Grid */}
              <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-3.5">
                {/* 1: Designed for Real Skin */}
                <div className="order-1 aspect-square rounded-[18px] bg-[#f1ede8] p-4 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#8c4d2e] text-white">
                    <Droplets className="h-4 w-4" strokeWidth={1.7} />
                  </div>
                  <p className="text-center text-[12px] sm:text-[13px] font-medium leading-snug text-[#3b1e14] pb-1">
                    Designed for
                    <br />
                    Real Skin
                  </p>
                </div>

                {/* 2: Radiant Skin Photo */}
                <div className="order-2 aspect-square overflow-hidden rounded-[18px] bg-[#e2d8ce]">
                  <img
                    src={HERO_BREADCRUMB_IMAGES.serumMacro}
                    alt="Warm radiant cheek and brow"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-[72%_32%] scale-110 transition-transform duration-500 hover:scale-120"
                  />
                </div>

                {/* 3 (Desktop) / 4 (Mobile): Visible Results, Simplified */}
                <div className="order-4 sm:order-3 aspect-square rounded-[18px] bg-[#f1ede8] p-4 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#8c4d2e] text-white">
                    <Sun className="h-4 w-4" strokeWidth={1.7} />
                  </div>
                  <p className="text-center text-[12px] sm:text-[13px] font-medium leading-snug text-[#3b1e14] pb-1">
                    Visible Results,
                    <br />
                    Simplified
                  </p>
                </div>

                {/* 4 (Desktop) / 3 (Mobile): Dewy Skin Photo */}
                <div className="order-3 sm:order-4 aspect-square overflow-hidden rounded-[18px] bg-[#e2d8ce]">
                  <img
                    src={HERO_BREADCRUMB_IMAGES.aboutPortrait}
                    alt="Dewy natural freckled complexion"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-[50%_42%] scale-125 transition-transform duration-500 hover:scale-135"
                  />
                </div>

                {/* 5: Science Meets Nature */}
                <div className="order-5 aspect-square rounded-[18px] bg-[#f1ede8] p-4 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#8c4d2e] text-white">
                    <Leaf className="h-4 w-4" strokeWidth={1.7} />
                  </div>
                  <p className="text-center text-[12px] sm:text-[13px] font-medium leading-snug text-[#3b1e14] pb-1">
                    Science Meets
                    <br />
                    Nature
                  </p>
                </div>

                {/* 6: Clear Skin Portrait */}
                <div className="order-6 aspect-square overflow-hidden rounded-[18px] bg-[#e2d8ce]">
                  <img
                    src={HERO_BREADCRUMB_IMAGES.beforeAfterFace}
                    alt="Healthy luminous skin portrait"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-[50%_26%] scale-125 transition-transform duration-500 hover:scale-135"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 5: BEFORE / AFTER + CARE THAT FEELS UNIQUELY YOU
           ============================================================ */}
        <section id="results" className="reveal-section py-8 sm:py-12">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 items-stretch">
            {/* Left Tall Before/After Comparison Card */}
            <div className="lg:col-span-5">
              <BeforeAfterSlider />
            </div>

            {/* Right Stacked Cards */}
            <div className="lg:col-span-7 flex flex-col gap-5">
              {/* Top White Card: Care that feels uniquely you */}
              <div className="flex-1 rounded-[24px] bg-[#faf8f6] px-6 py-10 sm:px-10 flex flex-col items-center justify-center text-center">
                <div className="flex items-center -space-x-3 mb-5">
                  {[
                    { src: HERO_BREADCRUMB_IMAGES.aboutPortrait, alt: 'Dewy freckled cheek' },
                    { src: HERO_BREADCRUMB_IMAGES.serumMacro, alt: 'Golden serum drop on skin' },
                    { src: HERO_BREADCRUMB_IMAGES.beforeAfterFace, alt: 'Smooth luminous complexion' },
                  ].map((thumb, idx) => (
                    <div
                      key={idx}
                      className="h-14 w-14 sm:h-16 sm:w-16 overflow-hidden rounded-full border-[3px] border-[#faf8f6] shadow-xs bg-[#e2d8ce]"
                    >
                      <img
                        src={thumb.src}
                        alt={thumb.alt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ))}
                </div>

                <h3 className="text-[20px] sm:text-[22px] font-semibold tracking-[-0.015em] text-[#3b1e14]">
                  Care that feels uniquely you.
                </h3>
                <p className="mt-1.5 max-w-[340px] text-[12px] sm:text-[12.5px] leading-relaxed text-[#6e5950]">
                  Thoughtfully chosen skincare essentials for your skin&apos;s everyday needs.
                </p>
              </div>

              {/* Bottom Essentials Card with Botanical Daisy */}
              <div className="relative overflow-hidden rounded-[24px] bg-[#f8f5f1] px-6 py-7 sm:px-9 sm:py-8 flex flex-col justify-between min-h-[245px]">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[28px] sm:text-[32px] font-semibold leading-none text-[#3b1e14] tabular-nums">
                      3+
                    </p>
                    <p className="mt-1.5 text-[11.5px] font-medium text-[#6e5950]">
                      Everyday Skincare Essentials
                    </p>

                    <div className="mt-5 flex flex-col items-start gap-2">
                      <span className="rounded-full bg-[#efece8] px-3.5 py-1.5 text-[11px] font-medium text-[#3b1e14]">
                        Fruit-Inspired Care
                      </span>
                      <span className="rounded-full bg-[#efece8] px-3.5 py-1.5 text-[11px] font-medium text-[#3b1e14]">
                        Gentle Daily Rituals
                      </span>
                    </div>
                  </div>

                  {/* Botanical Chamomile / Daisy SVG */}
                  <div className="daisy-spin shrink-0">
                    <svg
                      viewBox="0 0 160 160"
                      className="h-28 w-28 sm:h-36 sm:w-36"
                      aria-hidden="true"
                    >
                      <g transform="translate(80,80)">
                        {Array.from({ length: 14 }).map((_, i) => {
                          const angle = (i * 360) / 14;
                          return (
                            <ellipse
                              key={i}
                              cx="0"
                              cy="-44"
                              rx="13"
                              ry="30"
                              transform={`rotate(${angle})`}
                              fill={i % 2 === 0 ? '#fce69a' : '#f7db7c'}
                            />
                          );
                        })}
                        <circle cx="0" cy="0" r="24" fill="#df9b2e" />
                        <circle cx="0" cy="0" r="19" fill="#e9ad3b" />
                        <circle cx="-5" cy="-5" r="2" fill="#c7801f" />
                        <circle cx="5" cy="-3" r="1.8" fill="#c7801f" />
                        <circle cx="0" cy="6" r="2" fill="#c7801f" />
                        <circle cx="-7" cy="4" r="1.5" fill="#c7801f" />
                        <circle cx="7" cy="5" r="1.6" fill="#c7801f" />
                      </g>
                    </svg>
                  </div>
                </div>

                <p className="mt-5 font-editorial-italic text-[32px] sm:text-[42px] leading-none text-[#3b1e14]/22 select-none">
                  Glow, Naturally
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 6: WHY PEOPLE LOVE RUHI (TESTIMONIALS)
           ============================================================ */}
        <section className="reveal-section py-12 sm:py-16">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-8">
            <h2 className="text-[28px] sm:text-[34px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#3b1e14]">
              Why people{' '}
              <span className="font-editorial-italic font-normal text-[32px] sm:text-[40px]">
                Love
              </span>
              <br />
              RUHI
            </h2>
            <p className="max-w-[340px] text-[12px] leading-relaxed text-[#6e5950]">
              Skincare shouldn&apos;t be complicated. Our focused formulas provide visible results
              while respecting your skin&apos;s natural balance.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 items-center">
            {/* Customer Portrait */}
            <div className="md:col-span-4">
              <div className="aspect-[4/4.2] w-full max-w-[340px] overflow-hidden rounded-[22px] bg-[#dfd6cc] shadow-sm">
                <img
                  key={currentTestimonial.id}
                  src={currentTestimonial.avatar}
                  alt={currentTestimonial.name}
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover ${currentTestimonial.objectPosition} transition-opacity duration-300`}
                />
              </div>
            </div>

            {/* Quote & Controls */}
            <div className="md:col-span-8 flex flex-col justify-between h-full py-2">
              <div className="flex items-center justify-between">
                <span
                  className="font-serif text-[56px] leading-none text-transparent select-none"
                  style={{ WebkitTextStroke: '1px #8c4d2e' }}
                  aria-hidden="true"
                >
                  “”
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => cycleTestimonial(-1)}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#3b1e14]/25 text-[#3b1e14] transition-colors hover:bg-[#3b1e14] hover:text-white cursor-pointer"
                    aria-label="Previous testimonial"
                  >
                    <ArrowLeft className="h-4 w-4" strokeWidth={1.7} />
                  </button>
                  <button
                    onClick={() => cycleTestimonial(1)}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#8c4d2e] text-white transition-colors hover:bg-[#733c21] cursor-pointer"
                    aria-label="Next testimonial"
                  >
                    <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
                  </button>
                </div>
              </div>

              <blockquote className="mt-4 max-w-[600px] text-[18px] sm:text-[22px] leading-[1.42] tracking-[-0.01em] text-[#3b1e14]">
                &ldquo;{currentTestimonial.quote}&rdquo;
              </blockquote>

              <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-[13px] font-medium text-[#6e5950]">
                    - {currentTestimonial.name}
                  </p>
                  <p className="text-[11px] text-[#6e5950]/75 mt-0.5">
                    {currentTestimonial.routineUsed}
                  </p>
                </div>

                {/* Next Slide Preview Chip */}
                <button
                  onClick={() => cycleTestimonial(1)}
                  className="group inline-flex items-center gap-3 self-end rounded-2xl bg-[#faf8f6] p-2 pl-3.5 shadow-xs border border-[#3b1e14]/8 transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
                >
                  <div className="text-left">
                    <p className="text-[10px] text-[#6e5950] flex items-center gap-1">
                      Next Slide <ArrowRight className="h-2.5 w-2.5" />
                    </p>
                    <p className="text-[12px] font-semibold text-[#3b1e14]">
                      {nextTestimonial.name}
                    </p>
                  </div>
                  <div className="h-11 w-14 overflow-hidden rounded-xl bg-[#dfd6cc]">
                    <img
                      src={nextTestimonial.avatar}
                      alt={nextTestimonial.name}
                      referrerPolicy="no-referrer"
                      className={`h-full w-full object-cover ${nextTestimonial.objectPosition}`}
                    />
                  </div>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 7: BOTTOM EDITORIAL BANNER
           ============================================================ */}
        <section className="reveal-section pb-8 sm:pb-12">
          <div className="relative h-[300px] sm:h-[380px] w-full overflow-hidden rounded-[24px] sm:rounded-[28px] bg-[#4a2b1c]">
            <img
              src={HERO_BREADCRUMB_IMAGES.serumMacro}
              alt="Fingertips applying golden botanical serum drop to glowing skin"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2a120b]/70 via-[#2a120b]/35 to-[#2a120b]/25" />

            <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white">
              <h2 className="text-[28px] sm:text-[38px] lg:text-[42px] font-semibold leading-[1.12] tracking-[-0.02em] max-w-md">
                Step into softer skin
                <br />
                with simpler{' '}
                <span className="font-editorial-italic font-normal text-[34px] sm:text-[44px] lg:text-[48px]">
                  Rituals
                </span>
              </h2>
              <button
                onClick={() => handleNavigate('ritual')}
                className="mt-6 rounded-full bg-white px-7 py-2.5 text-[12px] font-semibold text-[#3b1e14] shadow-sm transition-transform duration-150 hover:scale-[1.03] hover:bg-[#faf8f6] cursor-pointer"
              >
                Shop RUHI
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* ============================================================
          SECTION 8: FOOTER
         ============================================================ */}
      <Footer onNavigate={handleNavigate} />

      {/* Modals & Drawers */}
      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateCartQty}
        onRemove={removeFromCart}
        onClearCart={() => setCart([])}
      />

      <ProductDetailModal
        product={detailProduct}
        onClose={() => setDetailProduct(null)}
        onAddToCart={addToCart}
      />

      <AccountModal
        open={accountOpen}
        onClose={() => setAccountOpen(false)}
        onAddToCart={addToCart}
      />
    </div>
  );
}
