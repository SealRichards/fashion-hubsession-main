export type OurWorldSection = {
  slug: "our-craft" | "press" | "sustainability" | "trade-fairs";
  title: string;
  subtitle: string;
  eyebrow: string;
  image: string;
  lead: string;
  paragraphs: string[];
  highlights: { label: string; value: string }[];
};

const LOCAL_ASSETS_BASE = "/assets/images";

export const OCHAKA_IMAGES = {
  heroSlides: [
    `${LOCAL_ASSETS_BASE}/ankara-hero-1.jpg`,
    `${LOCAL_ASSETS_BASE}/lace-hero-2.jpg`,
    `${LOCAL_ASSETS_BASE}/yoruba-male-3.jpg`,
    `${LOCAL_ASSETS_BASE}/ankara-female-4.jpg`,
  ],
  avatars: [
    `${LOCAL_ASSETS_BASE}/lace-hero-2.jpg`,
    `${LOCAL_ASSETS_BASE}/yoruba-male-3.jpg`,
    `${LOCAL_ASSETS_BASE}/ankara-female-4.jpg`,
  ],
  categories: [
    `${LOCAL_ASSETS_BASE}/asooke-couture-5.jpg`,
    `${LOCAL_ASSETS_BASE}/yoruba-senator-6.jpg`,
    `${LOCAL_ASSETS_BASE}/lace-hero-2.jpg`,
    `${LOCAL_ASSETS_BASE}/ankara-female-4.jpg`,
  ],
  products: [
    `${LOCAL_ASSETS_BASE}/asooke-couture-5.jpg`,
    `${LOCAL_ASSETS_BASE}/yoruba-senator-6.jpg`,
    `${LOCAL_ASSETS_BASE}/ankara-female-4.jpg`,
    `${LOCAL_ASSETS_BASE}/lace-hero-2.jpg`,
    `${LOCAL_ASSETS_BASE}/yoruba-male-3.jpg`,
    `${LOCAL_ASSETS_BASE}/ankara-hero-1.jpg`,
  ],
  editorial: {
    craft: `${LOCAL_ASSETS_BASE}/ankara-hero-1.jpg`,
    press: `${LOCAL_ASSETS_BASE}/lace-hero-2.jpg`,
    sustainability: `${LOCAL_ASSETS_BASE}/yoruba-male-3.jpg`,
    tradeFairs: `${LOCAL_ASSETS_BASE}/asooke-couture-5.jpg`,
    newsletter: `${LOCAL_ASSETS_BASE}/ankara-female-4.jpg`,
    logistics: `${LOCAL_ASSETS_BASE}/logistics-delivery.jpg`,
  },
};

export const BRAND_INFO = {
  name: "Fashion Hubsession",
  tagline: "Style. Elegance. Confidence.",
  statement: "Fashion Hubsession — More Than Fashion, It's a Statement.",
  subStatement: "Where creativity meets craftsmanship, and every detail speaks elegance.",
  owner: "Omodunni Alawale",
  whatsappDisplay: "08021175935",
  whatsappInternational: "2348021175935",
  instagram: "@fashionhubsessionbyomodunni",
  email: "fashionhubsession@gmail.com",
  heroHeadline: "Elevate Your Style. Define Your Elegance.",
  heroSubheadline:
    "Discover beautifully crafted Aso-oke, leather, and velvet pieces, stylish shoes, belts, wallets, purses, and premium fashion accessories designed to make every moment fashionable.",
  aboutUs:
    "Welcome to Fashion Hubsession, where fashion meets creativity and elegance. We are passionate about creating and offering stylish, quality-driven fashion accessories that make every outfit stand out. Our collection features handcrafted premium pieces, leather and velvet finishes, Aso-oke craftsmanship, shoes, belts, wallets, purses and carefully selected fashion essentials.",
  mission:
    "To provide beautiful, high-quality and affordable fashion accessories that inspire confidence, celebrate individuality and make every customer feel stylish and special.",
  vision:
    "To become a recognised fashion brand known for creativity, quality craftsmanship, exceptional customer experience and timeless elegance.",
  promise:
    "At Fashion Hubsession, every product tells a story of style, quality and creativity. We are committed to delivering products that combine beauty, functionality and elegance.",
  whyChoose: [
    "Quality materials and excellent craftsmanship",
    "Unique and stylish designs",
    "Beautiful handcrafted collections",
    "Affordable luxury and value for money",
    "Attention to detail and finishing",
    "Excellent customer service",
    "Fashion accessories for different styles and occasions",
  ],
};

export const OUR_WORLD_SECTIONS: OurWorldSection[] = [
  {
    slug: "our-craft",
    title: "Our Craft",
    subtitle: "Hand-loomed Aso-oke, supple calfskin & plush velvet.",
    eyebrow: "Artisan Atelier",
    image: OCHAKA_IMAGES.editorial.craft,
    lead: "Every Fashion Hubsession piece is shaped by skilled Nigerian artisans who honor traditional weaving and modern structured silhouettes.",
    paragraphs: [
      "From hand-loomed Yoruba Aso-oke strips to rich, full-grain leather and plush evening velvet, our materials are selected for tactile depth, durability, and timeless poise.",
      "Each clasp, stitch, and gold-toned hardware detail undergoes multi-stage inspection in our Lagos studio before it is placed inside a Fashion Hubsession dust bag.",
    ],
    highlights: [
      { label: "Heritage Fabric", value: "Hand-loomed Aso-oke" },
      { label: "Finishing", value: "Champagne Gold Hardware" },
      { label: "Studio", value: "Lagos, Nigeria" },
    ],
  },
  {
    slug: "press",
    title: "Press",
    subtitle: "Editorial features, lookbooks & cultural spotlights.",
    eyebrow: "In The Media",
    image: OCHAKA_IMAGES.editorial.press,
    lead: "Celebrated across contemporary African fashion editorials for bridging heritage textiles with everyday luxury.",
    paragraphs: [
      "Fashion Hubsession by Omodunni Alawale has earned recognition among style editors, bridal stylists, and diaspora tastemakers seeking statement pieces with authentic Nigerian roots.",
      "For editorial pulls, celebrity styling, or press kits, reach our studio directly at fashionhubsession@gmail.com or via Instagram @fashionhubsessionbyomodunni.",
    ],
    highlights: [
      { label: "Instagram", value: "@fashionhubsessionbyomodunni" },
      { label: "Press Desk", value: "fashionhubsession@gmail.com" },
      { label: "Signature", value: "Aso-Oke & Velvet" },
    ],
  },
  {
    slug: "sustainability",
    title: "Sustainability",
    subtitle: "Small-batch production & heirloom longevity.",
    eyebrow: "Conscious Craft",
    image: OCHAKA_IMAGES.editorial.sustainability,
    lead: "We produce in curated small batches to eliminate excess waste and empower local Nigerian weavers and leatherworkers.",
    paragraphs: [
      "By sourcing hand-woven Aso-oke directly from artisan families and crafting pieces designed to last for decades, we champion slow, intentional fashion.",
      "Every piece ships with care guidance and a protective cotton dust bag so your investment stays vibrant year after year.",
    ],
    highlights: [
      { label: "Production", value: "Small-Batch Atelier" },
      { label: "Sourcing", value: "Local Artisan Weavers" },
      { label: "Packaging", value: "Reusable Dust Bags" },
    ],
  },
  {
    slug: "trade-fairs",
    title: "Trade Fairs",
    subtitle: "Pop-ups, Lagos fashion showcases & global trunk shows.",
    eyebrow: "Exhibitions",
    image: OCHAKA_IMAGES.editorial.tradeFairs,
    lead: "Experience our handcrafted collections, shoes, belts, wallets, and purses in person at curated African fashion exhibitions.",
    paragraphs: [
      "From Lagos luxury pop-ups to international diaspora trunk shows, our exhibitions let clients feel the texture of our Aso-oke weaves and custom-order bespoke colourways.",
      "Follow @fashionhubsessionbyomodunni or join our VIP Circle newsletter for upcoming showcase dates and private previews.",
    ],
    highlights: [
      { label: "Next Showcase", value: "Lagos Holiday Trunk Show" },
      { label: "Private Styling", value: "WhatsApp 08021175935" },
      { label: "Bespoke Orders", value: "Available On-Site" },
    ],
  },
];

export const CART_UPSELL_ITEMS = [
  {
    id: "upsell-leather-belt",
    productName: "Champagne Buckle Belt",
    subtitle: "Full-grain leather",
    price: 28000,
    image: `${LOCAL_ASSETS_BASE}/product-5.jpg`,
  },
  {
    id: "upsell-card-holder",
    productName: "Omodunni Cardholder",
    subtitle: "Slim Aso-oke & leather",
    price: 18500,
    image: `${LOCAL_ASSETS_BASE}/product-7.jpg`,
  },
];

export const GIFT_CARD_AMOUNTS = [25000, 50000, 100000, 150000, 250000, 500000];

export const CURATED_SHOWCASE_IMAGES = OCHAKA_IMAGES.heroSlides;
