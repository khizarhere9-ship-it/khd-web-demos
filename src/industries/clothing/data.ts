export interface ClothingCollection {
  id: string;
  slug: string;
  name: string;
  season: string;
  description: string;
  tone: string;
}

export interface ClothingProduct {
  id: string;
  slug: string;
  name: string;
  category: 'Women' | 'Men' | 'Kids' | 'Seasonal';
  collectionSlug: string;
  price: number;
  description: string;
  fabric: string;
  sizes: string[];
  colors: string[];
  isNew?: boolean;
  bestSeller?: boolean;
  tone: string;
  accent: string;
  alt: string;
}

export const CLOTHING_COLLECTIONS: ClothingCollection[] = [
  {
    id: 'col-monolith',
    slug: 'autumn-tailoring',
    name: 'Autumn Tailoring',
    season: 'AW / Demo',
    description: 'Architectural wool overcoats, double-breasted blazers, and fluid trousers cut for crisp Karachi evenings.',
    tone: '#262320',
  },
  {
    id: 'col-linen',
    slug: 'coastal-linen',
    name: 'Coastal Linen',
    season: 'Resort / Demo',
    description: 'Breathable unbleached Belgian-weave linen shirts, kurtas, and relaxed separates engineered for warm climates.',
    tone: '#8A6F5A',
  },
  {
    id: 'col-atelier-kids',
    slug: 'junior-atelier',
    name: 'Junior Atelier',
    season: 'Core / Demo',
    description: 'Soft organic cotton sets and minimalist occasionwear tailored for ease of movement.',
    tone: '#4A433C',
  },
  {
    id: 'col-evening',
    slug: 'nocturne-edit',
    name: 'Nocturne Edit',
    season: 'Evening / Demo',
    description: 'Deep charcoal silk, structured satin silhouettes, and tonal evening layering with understated restraint.',
    tone: '#181615',
  },
];

export const CLOTHING_PRODUCTS: ClothingProduct[] = [
  { id: 'cl-01', slug: 'noir-wool-overcoat', name: 'Noir Double-Breasted Overcoat', category: 'Women', collectionSlug: 'autumn-tailoring', price: 28500, description: 'Full-length tailored overcoat with horn buttons and sharp peak lapels.', fabric: '80% Wool, 20% Cashmere', sizes: ['XS', 'S', 'M', 'L'], colors: ['Obsidian', 'Espresso'], isNew: true, bestSeller: true, tone: '#1D1B1A', accent: '#8A6F5A', alt: 'Noir Double-Breasted Overcoat editorial garment placeholder' },
  { id: 'cl-02', slug: 'ivory-silk-column-shirt', name: 'Ivory Silk Column Shirt', category: 'Women', collectionSlug: 'nocturne-edit', price: 14200, description: 'Relaxed drape button-down with concealed placket and French seams.', fabric: '100% Mulberry Silk', sizes: ['XS', 'S', 'M', 'L'], colors: ['Ivory', 'Champagne'], isNew: true, tone: '#E8E2D6', accent: '#8A6F5A', alt: 'Ivory Silk Column Shirt garment card' },
  { id: 'cl-03', slug: 'taupe-wide-pleat-trouser', name: 'Taupe Wide Pleat Trouser', category: 'Women', collectionSlug: 'autumn-tailoring', price: 11800, description: 'High-waisted double-pleated trouser falling cleanly over ankle boots.', fabric: 'Structured Gabardine', sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: ['Warm Taupe', 'Charcoal'], bestSeller: true, tone: '#7E6B5C', accent: '#111111', alt: 'Taupe Wide Pleat Trouser garment card' },
  { id: 'cl-04', slug: 'satin-bias-midi-dress', name: 'Satin Bias Midi Dress', category: 'Women', collectionSlug: 'nocturne-edit', price: 22400, description: 'Fluid bias-cut silhouette finished with narrow straps and matte sheen.', fabric: 'Heavyweight Satin', sizes: ['XS', 'S', 'M', 'L'], colors: ['Obsidian', 'Bronze'], isNew: true, tone: '#221E1C', accent: '#C9A45C', alt: 'Satin Bias Midi Dress garment card' },
  { id: 'cl-05', slug: 'raw-linen-wrap-tunic', name: 'Raw Linen Wrap Tunic', category: 'Women', collectionSlug: 'coastal-linen', price: 9600, description: 'Asymmetric side-tie tunic crafted for effortless daytime layering.', fabric: '100% Washed Linen', sizes: ['S', 'M', 'L', 'XL'], colors: ['Sand', 'Ivory'], tone: '#CFC4B2', accent: '#8A6F5A', alt: 'Raw Linen Wrap Tunic garment card' },
  { id: 'cl-06', slug: 'cropped-boucle-jacket', name: 'Cropped Bouclé Jacket', category: 'Women', collectionSlug: 'autumn-tailoring', price: 19500, description: 'Boxy cropped neckline with textured weave and satin interior lining.', fabric: 'Cotton-Wool Bouclé', sizes: ['XS', 'S', 'M', 'L'], colors: ['Stone', 'Black'], bestSeller: true, tone: '#B6ACA0', accent: '#111111', alt: 'Cropped Bouclé Jacket garment card' },
  { id: 'cl-07', slug: 'pleated-column-skirt', name: 'Pleated Column Skirt', category: 'Women', collectionSlug: 'nocturne-edit', price: 12900, description: 'Sharp vertical micro-pleats with invisible waist zip closure.', fabric: 'Crepe Georgette', sizes: ['XS', 'S', 'M', 'L'], colors: ['Ink Black', 'Cocoa'], tone: '#2A2522', accent: '#8A6F5A', alt: 'Pleated Column Skirt garment card' },
  { id: 'cl-08', slug: 'cashmere-blend-cardigan', name: 'Cashmere Blend Rib Cardigan', category: 'Women', collectionSlug: 'autumn-tailoring', price: 15800, description: 'Mid-weight ribbed knit with elongated cuffs and tonal matte buttons.', fabric: 'Cashmere / Merino', sizes: ['S', 'M', 'L'], colors: ['Oatmeal', 'Charcoal'], isNew: true, tone: '#D2C8B8', accent: '#3E3630', alt: 'Cashmere Blend Rib Cardigan garment card' },
  { id: 'cl-09', slug: 'structured-linen-blazer', name: 'Structured Linen Blazer', category: 'Men', collectionSlug: 'coastal-linen', price: 21500, description: 'Unlined single-breasted jacket tailored for natural shoulder drape.', fabric: 'Irish Linen Blend', sizes: ['S', 'M', 'L', 'XL'], colors: ['Stone', 'Charcoal'], bestSeller: true, tone: '#A59786', accent: '#111111', alt: 'Structured Linen Blazer garment card' },
  { id: 'cl-10', slug: 'obsidian-band-collar-shirt', name: 'Obsidian Band-Collar Shirt', category: 'Men', collectionSlug: 'nocturne-edit', price: 7900, description: 'Crisp minimalist mandarin collar tailored with mother-of-pearl buttons.', fabric: 'Egyptian Cotton', sizes: ['S', 'M', 'L', 'XL'], colors: ['Black', 'Ivory'], isNew: true, bestSeller: true, tone: '#171717', accent: '#8A6F5A', alt: 'Obsidian Band-Collar Shirt garment card' },
  { id: 'cl-11', slug: 'merino-mock-neck-knit', name: 'Merino Mock-Neck Knit', category: 'Men', collectionSlug: 'autumn-tailoring', price: 12400, description: 'Fine-gauge knitted pullover engineered to sit cleanly under suiting.', fabric: '100% Merino Wool', sizes: ['S', 'M', 'L', 'XL'], colors: ['Espresso', 'Slate'], tone: '#3B3028', accent: '#C6B7A4', alt: 'Merino Mock-Neck Knit garment card' },
  { id: 'cl-12', slug: 'tailored-relaxed-chino', name: 'Tailored Relaxed Chino', category: 'Men', collectionSlug: 'coastal-linen', price: 8800, description: 'Slightly tapered straight leg with crisp center press and side adjusters.', fabric: 'Brushed Cotton Twill', sizes: ['30', '32', '34', '36'], colors: ['Khaki', 'Black'], tone: '#8C7A68', accent: '#111111', alt: 'Tailored Relaxed Chino garment card' },
  { id: 'cl-13', slug: 'atelier-charcoal-suit', name: 'Atelier Charcoal Two-Piece Suit', category: 'Men', collectionSlug: 'autumn-tailoring', price: 46000, description: 'Half-canvas modern suit jacket paired with pleated straight trousers.', fabric: 'Super 120s Wool', sizes: ['S', 'M', 'L', 'XL'], colors: ['Charcoal', 'Midnight'], bestSeller: true, tone: '#242426', accent: '#8A6F5A', alt: 'Atelier Charcoal Two-Piece Suit garment card' },
  { id: 'cl-14', slug: 'ivory-kurta-trouser-set', name: 'Ivory Handloom Kurta Set', category: 'Men', collectionSlug: 'coastal-linen', price: 13500, description: 'Breathable contemporary kurta with minimalist placket and tailored shalwar.', fabric: 'Handloom Cotton-Linen', sizes: ['S', 'M', 'L', 'XL'], colors: ['Ivory', 'Sandstone'], isNew: true, tone: '#EAE3D5', accent: '#8A6F5A', alt: 'Ivory Handloom Kurta Set garment card' },
  { id: 'cl-15', slug: 'suede-field-overshirt', name: 'Faux-Suede Field Overshirt', category: 'Men', collectionSlug: 'autumn-tailoring', price: 16900, description: 'Utility-inspired silhouette softened with matte suede-touch fabric.', fabric: 'Matte Micro-Suede', sizes: ['S', 'M', 'L', 'XL'], colors: ['Walnut', 'Black'], tone: '#5C4332', accent: '#E4DCD0', alt: 'Faux-Suede Field Overshirt garment card' },
  { id: 'cl-16', slug: 'midnight-tuxedo-shirt', name: 'Midnight Pleat Evening Shirt', category: 'Men', collectionSlug: 'nocturne-edit', price: 10200, description: 'Refined evening shirt with concealed placket and French cuff detailing.', fabric: 'Crisp Cotton Poplin', sizes: ['S', 'M', 'L', 'XL'], colors: ['Black', 'White'], tone: '#141414', accent: '#C6A875', alt: 'Midnight Pleat Evening Shirt garment card' },
  { id: 'cl-17', slug: 'junior-linen-co-ord', name: 'Junior Linen Co-Ord Set', category: 'Kids', collectionSlug: 'junior-atelier', price: 5400, description: 'Two-piece relaxed shirt and drawstring trouser tailored for young wearers.', fabric: 'Organic Cotton-Linen', sizes: ['4-5Y', '6-7Y', '8-9Y', '10-11Y'], colors: ['Oatmeal', 'Sage'], isNew: true, tone: '#CFC6B6', accent: '#4A433C', alt: 'Junior Linen Co-Ord Set garment card' },
  { id: 'cl-18', slug: 'junior-knit-cardigan', name: 'Junior Soft Knit Cardigan', category: 'Kids', collectionSlug: 'junior-atelier', price: 4800, description: 'Gentle breathable cotton knit finished with smooth wooden buttons.', fabric: '100% Organic Cotton', sizes: ['4-5Y', '6-7Y', '8-9Y'], colors: ['Warm Grey', 'Cream'], tone: '#9E968C', accent: '#111111', alt: 'Junior Soft Knit Cardigan garment card' },
  { id: 'cl-19', slug: 'junior-cotton-kurta', name: 'Junior Occasion Kurta', category: 'Kids', collectionSlug: 'junior-atelier', price: 4950, description: 'Festive minimalist kurta stitched with soft seams for all-day comfort.', fabric: 'Cambric Cotton', sizes: ['4-5Y', '6-7Y', '8-9Y', '10-11Y'], colors: ['Ivory', 'Charcoal'], bestSeller: true, tone: '#E2DBCE', accent: '#8A6F5A', alt: 'Junior Occasion Kurta garment card' },
  { id: 'cl-20', slug: 'junior-pleated-dress', name: 'Junior Pleated Poplin Dress', category: 'Kids', collectionSlug: 'junior-atelier', price: 5600, description: 'Crisp cotton dress with soft back-button closure and airy skirt.', fabric: 'Cotton Poplin', sizes: ['4-5Y', '6-7Y', '8-9Y'], colors: ['Clay', 'Ivory'], tone: '#A98470', accent: '#F4F1EA', alt: 'Junior Pleated Poplin Dress garment card' },
  { id: 'cl-21', slug: 'monolith-trench-coat', name: 'Monolith Belted Trench Coat', category: 'Seasonal', collectionSlug: 'autumn-tailoring', price: 32000, description: 'Water-repellent storm-flap trench with tonal belt and horn buckles.', fabric: 'Cotton Gabardine', sizes: ['S', 'M', 'L', 'XL'], colors: ['Stone', 'Obsidian'], isNew: true, bestSeller: true, tone: '#9A8C7A', accent: '#111111', alt: 'Monolith Belted Trench Coat garment card' },
  { id: 'cl-22', slug: 'sculpted-wool-scarf', name: 'Sculpted Cashmere Wrap Scarf', category: 'Seasonal', collectionSlug: 'nocturne-edit', price: 8900, description: 'Generously proportioned fringe scarf woven for soft architectural drape.', fabric: 'Wool / Cashmere', sizes: ['One Size'], colors: ['Charcoal', 'Camel'], tone: '#584F47', accent: '#E5DDD0', alt: 'Sculpted Cashmere Wrap Scarf garment card' },
  { id: 'cl-23', slug: 'atelier-silk-kaftan', name: 'Atelier Embroidered Kaftan', category: 'Seasonal', collectionSlug: 'nocturne-edit', price: 24800, description: 'Evening floor-skimming kaftan featuring subtle tonal threadwork.', fabric: 'Matte Raw Silk', sizes: ['XS/S', 'M/L', 'XL'], colors: ['Obsidian', 'Deep Plum'], isNew: true, tone: '#221C1D', accent: '#8A6F5A', alt: 'Atelier Embroidered Kaftan garment card' },
  { id: 'cl-24', slug: 'linen-travel-shawl', name: 'Coastal Linen Travel Shawl', category: 'Seasonal', collectionSlug: 'coastal-linen', price: 6200, description: 'Lightweight woven shawl crafted for summer evenings and air travel.', fabric: 'Washed Linen', sizes: ['One Size'], colors: ['Sand', 'Ink'], tone: '#C7BA9F', accent: '#332E29', alt: 'Coastal Linen Travel Shawl garment card' },
];

export const LOOKBOOK_HOTSPOTS = [
  { id: 'hs-1', slug: 'noir-wool-overcoat', label: '01 · Overcoat', x: '28%', y: '34%' },
  { id: 'hs-2', slug: 'ivory-silk-column-shirt', label: '02 · Silk Shirt', x: '52%', y: '48%' },
  { id: 'hs-3', slug: 'taupe-wide-pleat-trouser', label: '03 · Pleat Trouser', x: '44%', y: '74%' },
];
