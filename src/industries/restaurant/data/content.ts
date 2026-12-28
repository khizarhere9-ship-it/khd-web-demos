import { FaqItem, GalleryItem, OfferItem, ReviewItem } from '../types';

export const OFFERS: OfferItem[] = [
  {
    id: 'offer-weekend-flame',
    title: 'Weekend Grand Fire Feast',
    code: 'KHFIRE20',
    badge: 'SAVE RS. 950',
    description:
      'Two Obsidian Wagyu Smash burgers, four Gold Rush tenders, large loaded fries, and two Crimson Elixirs built for late-night tables.',
    validUntil: 'Friday - Sunday, after 5:00 PM',
    discountNote: 'Sample demo offer code applied in presentation',
    image: '/assets/food/combo-feast.jpg',
    relatedCategory: 'Combos / Deals',
  },
  {
    id: 'offer-pizza-night',
    title: 'Wood-Fired Duo Night',
    code: 'EMBERPIE',
    badge: '30% OFF 2ND PIE',
    description:
      'Order any 12" or 15" artisan sourdough pizza and enjoy our signature Inferno Pepperoni or Charred Basil Margherita at 30% off.',
    validUntil: 'Monday - Thursday',
    discountNote: 'Available on delivery and pickup',
    image: '/assets/food/pizza-inferno.jpg',
    relatedCategory: 'Pizza',
  },
  {
    id: 'offer-free-delivery',
    title: 'Complimentary Hot Delivery',
    code: 'AUTOKH',
    badge: 'FREE OVER RS. 3,500',
    description:
      'Orders above Rs. 3,500 automatically unlock free delivery within our 12 km zone. No code entry required in the cart.',
    validUntil: 'Daily',
    discountNote: 'Automatically calculated inside cart drawer',
    image: '/assets/food/fried-chicken.jpg',
    relatedCategory: 'Fried Chicken',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Hamza Tariq',
    role: 'Verified Diner',
    rating: 5,
    date: '2 days ago',
    comment:
      'The crust on the Obsidian Wagyu Smash actually shatters before you hit the molten cheddar. One of the cleanest dark-kitchen dining rooms in the city.',
    dishOrdered: 'Obsidian Wagyu Smash',
  },
  {
    id: 'rev-2',
    author: 'Ayesha Malik',
    role: 'Food Critic',
    rating: 5,
    date: '1 week ago',
    comment:
      'Inferno Pepperoni Pie has real 48-hour sourdough structure. The hot chili honey drizzle ties the blistered dough and crisp pepperoni together effortlessly.',
    dishOrdered: 'Inferno Pepperoni Pie',
  },
  {
    id: 'rev-3',
    author: 'Bilal Ahmed',
    role: 'Regular Guest',
    rating: 5,
    date: '2 weeks ago',
    comment:
      'Ordered the Grand Fire Feast for game night. Packaging kept the fries crisp and the Crimson Elixirs balanced the heat from the Nashville wings.',
    dishOrdered: 'k_H Grand Fire Feast',
  },
  {
    id: 'rev-4',
    author: 'Sana Farooq',
    role: 'Verified Diner',
    rating: 4.9,
    date: '3 weeks ago',
    comment:
      'The Crimson Truffle Rigatoni and molten lava cake feel fine-dining level without the stiff atmosphere. Chef Junior helped me pick the spice level in Roman Urdu.',
    dishOrdered: 'Crimson Truffle Rigatoni',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Open-Flame Griddle Theatre',
    category: 'Kitchen',
    caption: '500°F cast-iron sear locking juices inside every smashed Wagyu patty.',
    image: '/assets/gallery/hero-flame.jpg',
  },
  {
    id: 'gal-2',
    title: 'The Dining Room After Dark',
    category: 'Atmosphere',
    caption: 'Matte obsidian steel, warm amber pendants, and intimate crimson leather booths.',
    image: '/assets/gallery/combo-spread.jpg',
  },
  {
    id: 'gal-3',
    title: 'Signature Grand Fire Board',
    category: 'Signature Plates',
    caption: 'Built for sharing — burgers, hot honey tenders, loaded fries, and craft elixirs.',
    image: '/assets/food/combo-feast.jpg',
  },
  {
    id: 'gal-4',
    title: 'Wood-Fired Blister Craft',
    category: 'Signature Plates',
    caption: '48-hour fermented dough fired on volcanic stone at 850°F.',
    image: '/assets/food/pizza-inferno.jpg',
  },
  {
    id: 'gal-5',
    title: 'Golden Crunch & Steam',
    category: 'Signature Plates',
    caption: '24-hour buttermilk brine tossed straight in chili-infused wildflower honey.',
    image: '/assets/food/fried-chicken.jpg',
  },
  {
    id: 'gal-6',
    title: 'Molten Finale',
    category: 'Signature Plates',
    caption: '70% dark chocolate ganache core served warm beside cold vanilla bean gelato.',
    image: '/assets/food/lava-dessert.jpg',
  },
];

export const STORY_PILLARS = [
  {
    metric: '500°F',
    label: 'Cast-Iron Sear',
    detail: 'Every Wagyu patty is smashed to order for maximum Maillard caramelization without drying the center.',
  },
  {
    metric: '48 HR',
    label: 'Cold Fermentation',
    detail: 'Our artisan pizza dough matures slowly for airy blisters, digestibility, and deep charred aroma.',
  },
  {
    metric: '24 HR',
    label: 'Buttermilk Brine',
    detail: 'Free-range tenders rest overnight in spiced buttermilk before double-dredging for an audible crunch.',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-delivery',
    question: 'What are the delivery charges and free delivery threshold?',
    answer:
      'Standard delivery is Rs. 250 within a 12 km radius. Orders of Rs. 3,500 or more automatically receive free delivery. Estimated delivery time is 30 to 45 minutes.',
    keywords: ['delivery', 'fee', 'charge', 'free', 'shipping', 'time', 'deliver', 'pahunch'],
  },
  {
    id: 'faq-pickup',
    question: 'Can I place a pickup order?',
    answer:
      'Yes. Select Pickup during checkout to skip delivery fees. Pickup orders are estimated ready in 15 to 20 minutes.',
    keywords: ['pickup', 'takeaway', 'collect', 'self', 'pick'],
  },
  {
    id: 'faq-hours',
    question: 'What are your opening hours?',
    answer:
      'Monday to Thursday: 12:00 PM - 12:30 AM. Friday and Saturday: 1:00 PM - 2:00 AM. Sunday: 12:00 PM - 1:00 AM.',
    keywords: ['hours', 'open', 'close', 'timing', 'time', 'kab', 'khulta', 'band'],
  },
  {
    id: 'faq-payment',
    question: 'Which payment methods are supported?',
    answer:
      'We support Cash on Delivery (demo) and Online Payment via WhatsApp coordination (03252176269). When you select Online Payment, k_H prepares your complete order summary in WhatsApp so you can review and send it. No card or bank credentials are collected on this website.',
    keywords: ['payment', 'pay', 'card', 'cash', 'cod', 'online', 'paisay', 'adaigi', 'whatsapp'],
  },
  {
    id: 'faq-contact',
    question: 'How can I contact k_H directly?',
    answer:
      'You can reach k_H by email at khizarhere9@email.com or call / WhatsApp on 03252176269 (https://wa.me/923252176269).',
    keywords: ['contact', 'phone', 'number', 'email', 'whatsapp', 'call', 'rabta', 'mail'],
  },
  {
    id: 'faq-demo',
    question: 'Is this a real ordering system?',
    answer:
      'No. This website is a complete interactive frontend demonstration for k_H. Sample restaurant details, pricing, and checkout confirmation are simulated locally in your browser.',
    keywords: ['real', 'demo', 'order', 'restaurant', 'fake', 'simulation'],
  },
];
