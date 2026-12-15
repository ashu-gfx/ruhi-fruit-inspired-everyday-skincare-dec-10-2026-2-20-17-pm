export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  price: number;
  volume: string;
  rating: number;
  reviewsLabel: string;
  concern: 'All' | 'Cleanse' | 'Hydrate' | 'Repair';
  image: string;
  imagePosition?: string;
  keyIngredients: string[];
  ritualStep: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  quote: string;
  avatar: string;
  objectPosition: string;
  routineUsed: string;
}

export const HERO_BREADCRUMB_IMAGES = {
  aboutPortrait: '/src/assets/images/about_cream_portrait_1796891692098.jpg',
  beforeAfterFace: '/src/assets/images/before_after_face_1796891691937.jpg',
  serumMacro: '/src/assets/images/footer_serum_macro_1796891693476.jpg',
};

export const PRODUCTS: ProductItem[] = [
  {
    id: 'three-glow-milk',
    slug: 'cleanser',
    name: 'Three Glow Milk Cleanser',
    subtitle: 'Multitasking barrier cleanser for soft, fresh, naturally radiant skin.',
    description:
      'A gentle multitasking barrier cleanser that washes away impurities while cushioning your skin in silky hydration.',
    price: 24.0,
    volume: '100 mL',
    rating: 5,
    reviewsLabel: '(2.6k)',
    concern: 'Cleanse',
    image: '/assets/aistudio/Image__Three_Suns_Balm_.png_2K_20260915211828_8c18919a.jpeg',
    imagePosition: 'object-center',
    keyIngredients: ['Oat Milk Lipids', 'Ceramide Complex', 'Panthenol B5', 'Glycerin'],
    ritualStep: 'Step 01 · Morning & Evening Cleanse',
  },
  {
    id: 'firming-eye-treatment',
    slug: 'eye-cream',
    name: 'Firming Eye Treatment',
    subtitle: 'Activated gel-crème hydration for a smooth, bright, refreshed look.',
    description:
      'Weightless activated gel-crème powered by DHK-3 bio-actives to deeply hydrate, firm, and brighten delicate skin.',
    price: 28.0,
    volume: '15 mL',
    rating: 5,
    reviewsLabel: '(1.4k)',
    concern: 'Hydrate',
    image: '/assets/aistudio/Create_product_image_using_refer__2K_20260915212547_79b96fd9.jpeg',
    imagePosition: 'object-center',
    keyIngredients: ['DHK-3 Bio-Active', 'Pro-Collagen Ferment', 'Niacinamide', 'Squalane'],
    ritualStep: 'Step 02 · Daily Hydration',
  },
  {
    id: 'active-recovery-broth',
    slug: 'serum',
    name: 'Active Recovery Broth',
    subtitle: 'Concentrated botanical serum for calm, plump, resilient-looking skin.',
    description:
      'Precision serum concentrate with 18% active botanicals that visibly calms redness and restores moisture barrier strength.',
    price: 32.0,
    volume: '50 mL',
    rating: 5,
    reviewsLabel: '(1.8k)',
    concern: 'Repair',
    image: '/assets/aistudio/image_32.png_2K_20260915211804_949ea27e.jpeg',
    imagePosition: 'object-center',
    keyIngredients: ['Centella Asiatica', 'Lotus Extract', 'Tri-Weight Hyaluronic', 'Peptides'],
    ritualStep: 'Step 03 · Overnight Renewal',
  },
  {
    id: 'activated-gel-creme',
    slug: 'gel-creme',
    name: 'Activated Gel-Crème',
    subtitle: 'Rich yet airy cushion moisture for overnight skin recovery.',
    description:
      'Silky whipped gel-crème jar that melts on contact to lock in lasting hydration without heaviness.',
    price: 34.0,
    volume: '15 mL',
    rating: 5,
    reviewsLabel: '(1.1k)',
    concern: 'Hydrate',
    image: '/assets/aistudio/Container__1_.png_2K_20260915211840_ead5536a.jpeg',
    imagePosition: 'object-center',
    keyIngredients: ['DHK-3 Complex', 'Botanical Ceramides', 'Shea Esters', 'Vitamin E'],
    ritualStep: 'Step 03 · Deep Cushion Moisture',
  },
  {
    id: 'barrier-facial-cleanser',
    slug: 'facial-cleanser',
    name: 'Multitasking Facial Cleanser',
    subtitle: '12 bio-fermented actives in a crème-balm texture for glowing skin.',
    description:
      'Cruelty-free, vegan daily cleanser formulated for all skin types to clarify gently while keeping your barrier balanced.',
    price: 26.0,
    volume: '75 mL',
    rating: 5,
    reviewsLabel: '(2.1k)',
    concern: 'Cleanse',
    image: '/assets/aistudio/Replicating_product_image_style_2K_20260915212705_db969a09.jpeg',
    imagePosition: 'object-[50%_38%]',
    keyIngredients: ['12 Bio-Fermented Actives', 'Aloe Leaf Juice', 'Chamomile', 'Glycerin'],
    ritualStep: 'Step 01 · Gentle Daily Wash',
  },
  {
    id: 'firming-eye-jar',
    slug: 'eye-jar',
    name: 'Firming Eye Jar Edition',
    subtitle: 'Minimalist daily treatment for visibly smoother under-eye skin.',
    description:
      'Fragrance-free firming cream crafted for sensitive skin to soften fine lines and boost lasting radiance.',
    price: 30.0,
    volume: '15 mL',
    rating: 5,
    reviewsLabel: '(960)',
    concern: 'Repair',
    image: '/assets/aistudio/image_33.png_2K_20260915211832_a69dde1a.jpeg',
    imagePosition: 'object-[50%_84%]',
    keyIngredients: ['DHK-3 Complex', '4 Ceramide Complex', 'Squalane', 'Allantoin'],
    ritualStep: 'Step 04 · Targeted Eye Care',
  },
  {
    id: 'weightless-sunscreen',
    slug: 'sunscreen',
    name: 'Weightless Sunscreen',
    subtitle: 'Broad spectrum crème-balm protection with zero white cast.',
    description:
      'Breathable everyday mineral-botanical sunscreen that leaves a soft, luminous finish for sensitive skin.',
    price: 29.0,
    volume: '100 mL',
    rating: 5,
    reviewsLabel: '(1.5k)',
    concern: 'Hydrate',
    image: '/assets/aistudio/Create_cleanser_product_image_re__2K_20260915212719_e07e575a.jpeg',
    imagePosition: 'object-center',
    keyIngredients: ['Broad Spectrum Filters', 'Centella', 'Ectoin', 'Vitamin E'],
    ritualStep: 'Step 04 · Morning Protection',
  },
  {
    id: 'recovery-serum-concentrate',
    slug: 'concentrate',
    name: 'Recovery Serum Dropper',
    subtitle: 'Clinically tested hydration boost and visible redness relief.',
    description:
      'Targeted botanical concentrate delivered via precision glass pipette for dewy, balanced skin clarity.',
    price: 36.0,
    volume: '50 mL',
    rating: 5,
    reviewsLabel: '(980)',
    concern: 'Repair',
    image: '/assets/aistudio/Creating_serum_product_image_2K_20260915212238_c99b3527.jpeg',
    imagePosition: 'object-center',
    keyIngredients: ['Active Recovery Broth', 'Panthenol', 'Botanical Lipids', 'Peptides'],
    ritualStep: 'Step 02 · Concentrated Boost',
  },
];

export const HERO_BESTSELLER = {
  id: 'three-glow-milk-hero',
  productId: 'three-glow-milk',
  badge: 'BESTSELLER',
  name: 'Firming Eye Treatment',
  description:
    'A gentle activated gel-crème that hydrates deeply and leaves your skin feeling fresh, soft, and radiant.',
  price: 39.0,
  volume: '15ml',
};

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'emma',
    name: 'Emma D.',
    quote:
      'RUHI helped me simplify my skincare routine into 3 essential products. My skin feels softer, looks brighter, and has never felt more refreshed.',
    avatar: '/src/assets/images/about_cream_portrait_1796891692098.jpg',
    objectPosition: 'object-center',
    routineUsed: 'Three Glow Milk · Firming Eye Treatment',
  },
  {
    id: 'clara',
    name: 'Clara B.',
    quote:
      'Within four weeks my skin barrier calmed completely. The Active Recovery Broth absorbs like a whisper and leaves my face plump every morning.',
    avatar: '/src/assets/images/before_after_face_1796891691937.jpg',
    objectPosition: 'object-top',
    routineUsed: 'Active Recovery Broth · Activated Gel-Crème',
  },
  {
    id: 'maya',
    name: 'Maya R.',
    quote:
      'Nothing stings or feels heavy anymore. Every morning feels like a quiet two-minute ritual with gentle formulas my sensitive skin actually trusts.',
    avatar: '/src/assets/images/footer_serum_macro_1796891693476.jpg',
    objectPosition: 'object-center',
    routineUsed: 'Complete 3-Step Daily Ritual',
  },
];
