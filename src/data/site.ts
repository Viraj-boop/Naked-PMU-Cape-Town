import heroImg from "@/assets/hero.jpg";
import studioImg from "@/assets/studio.jpg";
import founderImg from "@/assets/founder.jpg";
import beforeBrows from "@/assets/before-brows.jpg";
import afterBrows from "@/assets/after-brows.jpg";
import beforeLips from "@/assets/before-lips.jpg";
import afterLips from "@/assets/after-lips.jpg";
import beforeEyes from "@/assets/before-eyes.jpg";
import afterEyes from "@/assets/after-eyes.jpg";
import serviceBrows from "@/assets/service-brows.jpg";
import serviceLips from "@/assets/service-lips.jpg";
import serviceEyeliner from "@/assets/service-eyeliner.jpg";
import servicePlasma from "@/assets/service-plasma.jpg";
import serviceFineline from "@/assets/service-fineline.jpg";
import serviceWaxing from "@/assets/service-waxing.jpg";

export const images = {
  hero: heroImg,
  studio: studioImg,
  founder: founderImg,
  beforeBrows,
  afterBrows,
  beforeLips,
  afterLips,
  beforeEyes,
  afterEyes,
  serviceBrows,
  serviceLips,
  serviceEyeliner,
  servicePlasma,
  serviceFineline,
  serviceWaxing,
};

export interface Service {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  benefits: string[];
  duration: string;
  healing: string;
  image: string;
  category: "Brows" | "Lips" | "Eyes" | "Skin" | "Other";
  price: string;
}

export const services: Service[] = [
  {
    slug: "permanent-brows",
    name: "Permanent Brows",
    tagline: "Microblading & Powder",
    description:
      "Wake up to perfectly shaped brows every day. Our hybrid technique combines hair-stroke microblading with soft powder shading for a natural, fuller look tailored to your face.",
    benefits: ["Effortless daily routine", "Natural hair-stroke effect", "Custom shape & shade"],
    duration: "2.5 – 3 hours",
    healing: "7 – 10 days",
    image: serviceBrows,
    category: "Brows",
    price: "from R3,500",
  },
  {
    slug: "lip-blush",
    name: "Lip Blush",
    tagline: "Soft tint & definition",
    description:
      "A gentle wash of colour that defines your lip line and enhances natural pigment — like a permanent tinted balm. Subtle, fresh, and beautifully feminine.",
    benefits: ["Defined natural shape", "Healthy rosy tint", "Long-lasting colour"],
    duration: "2 – 2.5 hours",
    healing: "5 – 7 days",
    image: serviceLips,
    category: "Lips",
    price: "from R3,200",
  },
  {
    slug: "eyeliner",
    name: "Permanent Eyeliner",
    tagline: "Lash line enhancement",
    description:
      "From a barely-there lash enhancement to a soft winged liner, every detail is custom drawn to flatter your eye shape and open up your gaze.",
    benefits: ["Defined open eyes", "Smudge-free 24/7", "Custom thickness"],
    duration: "1.5 – 2 hours",
    healing: "5 – 7 days",
    image: serviceEyeliner,
    category: "Eyes",
    price: "from R2,800",
  },
  {
    slug: "plasma-fibroblast",
    name: "Plasma Fibroblast",
    tagline: "Non-surgical skin tightening",
    description:
      "An advanced plasma treatment that lifts, tightens and rejuvenates — eyelids, fine lines, scars and more — with no scalpel and minimal downtime.",
    benefits: ["Visible lifting effect", "Non-surgical", "Long-lasting results"],
    duration: "1 – 2 hours",
    healing: "7 – 14 days",
    image: servicePlasma,
    category: "Skin",
    price: "from R2,500",
  },
  {
    slug: "fine-line-tattoos",
    name: "Fine Line Tattoos",
    tagline: "Delicate, feminine designs",
    description:
      "Minimal, elegant fine-line tattoos created with a steady hand and an artist's eye. Perfect for delicate symbols, script and small motifs.",
    benefits: ["Custom design", "Ultra-fine detail", "Timeless aesthetic"],
    duration: "1 – 3 hours",
    healing: "10 – 14 days",
    image: serviceFineline,
    category: "Other",
    price: "from R1,200",
  },
  {
    slug: "waxing",
    name: "Waxing",
    tagline: "Brow & facial waxing",
    description:
      "Precision waxing to maintain your shape between PMU sessions. Hygienic, gentle and quick.",
    benefits: ["Clean, defined finish", "Quick appointment", "Gentle on skin"],
    duration: "15 – 30 min",
    healing: "Same day",
    image: serviceWaxing,
    category: "Other",
    price: "from R150",
  },
];

export const testimonials = [
  {
    name: "Lerato M.",
    quote:
      "I was so nervous, but the result is exactly what I dreamt of. My brows look like mine, just better. I haven't touched a pencil in months.",
    service: "Permanent Brows",
    rating: 5,
  },
  {
    name: "Chloe v.",
    quote:
      "The studio is gorgeous and the experience felt like a luxury treatment. My lip blush healed beautifully — soft and natural.",
    service: "Lip Blush",
    rating: 5,
  },
  {
    name: "Aaliyah R.",
    quote:
      "21 years of experience truly shows. Every detail considered, every question answered. I'd recommend Naked PMU to anyone.",
    service: "Eyeliner",
    rating: 5,
  },
  {
    name: "Sarah K.",
    quote:
      "Genuinely life-changing. I save 20 minutes every morning and feel confident bare-faced for the first time.",
    service: "Permanent Brows",
    rating: 5,
  },
];

export const gallery = [
  { service: "Brows", before: beforeBrows, after: afterBrows },
  { service: "Lips", before: beforeLips, after: afterLips },
  { service: "Eyes", before: beforeEyes, after: afterEyes },
  { service: "Brows", before: beforeBrows, after: serviceBrows },
  { service: "Lips", before: beforeLips, after: serviceLips },
  { service: "Eyes", before: beforeEyes, after: serviceEyeliner },
];

export const faqs = [
  {
    q: "Does permanent makeup hurt?",
    a: "Most clients describe the sensation as mild scratching or pressure. We use a high-quality topical anaesthetic throughout your session to keep you comfortable.",
  },
  {
    q: "How long does it last?",
    a: "Results typically last 1 – 3 years depending on your skin type, lifestyle and aftercare. A colour boost is recommended every 12 – 18 months.",
  },
  {
    q: "What is the healing process like?",
    a: "Healing takes 7 – 14 days. Colour will appear bolder initially and soften by 30–40% as it heals. We provide detailed aftercare instructions and ongoing support.",
  },
  {
    q: "Am I a suitable candidate?",
    a: "Most adults in good general health are suitable. We offer a free consultation to assess your skin, discuss expectations and design a custom plan.",
  },
  {
    q: "Do I need a touch-up?",
    a: "Yes — a perfecting session is included 6 – 8 weeks after your initial appointment to refine shape and colour for the best long-term result.",
  },
  {
    q: "How do I prepare?",
    a: "Avoid caffeine, alcohol and blood-thinning medication for 24 hours prior. Come with clean skin and we'll handle the rest.",
  },
];
