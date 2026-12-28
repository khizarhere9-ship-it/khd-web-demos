import { MenuCategory, MenuItem } from '../types';

export const MENU_CATEGORIES: MenuCategory[] = [
  'Burgers',
  'Pizza',
  'Fried Chicken',
  'Sandwiches / Wraps',
  'Fries / Sides',
  'Pasta',
  'Desserts',
  'Beverages',
  'Combos / Deals',
];

const BURGER_SIZES = [
  { id: 'single', label: 'Single Smash', priceDelta: 0 },
  { id: 'double', label: 'Double Stack', priceDelta: 350 },
  { id: 'triple', label: 'Triple Flame', priceDelta: 650 },
];

const BURGER_ADDONS = [
  { id: 'extra-cheddar', label: 'Aged Cheddar Slice', price: 140 },
  { id: 'beef-bacon', label: 'Smoked Beef Strips', price: 240 },
  { id: 'jalapeno-relish', label: 'Charred Jalapeno Relish', price: 90 },
  { id: 'truffle-aioli', label: 'Black Truffle Aioli', price: 180 },
  { id: 'caramel-onion', label: 'Caramelized Onions', price: 110 },
];

const PIZZA_SIZES = [
  { id: 'personal', label: '9" Personal', priceDelta: 0 },
  { id: 'medium', label: '12" Classic', priceDelta: 550 },
  { id: 'large', label: '15" Feast', priceDelta: 1050 },
];

const PIZZA_ADDONS = [
  { id: 'stuffed-crust', label: 'Mozzarella Stuffed Crust', price: 320 },
  { id: 'chili-honey', label: 'Hot Chili Honey Drizzle', price: 160 },
  { id: 'extra-pepp', label: 'Double Beef Pepperoni', price: 290 },
  { id: 'garlic-dip', label: 'Roasted Garlic Dip', price: 120 },
];

const SIDE_SIZES = [
  { id: 'regular', label: 'Regular', priceDelta: 0 },
  { id: 'large', label: 'Sharing Large', priceDelta: 260 },
];

const DRINK_SIZES = [
  { id: 'regular', label: '350ml Glass', priceDelta: 0 },
  { id: 'large', label: '550ml Tall', priceDelta: 160 },
];

export const MENU_ITEMS: MenuItem[] = [
  // BURGERS
  {
    id: 'kh-obsidian-smash',
    name: 'Obsidian Wagyu Smash',
    category: 'Burgers',
    shortDescription: 'Double seared Wagyu patties, molten aged cheddar, house ember sauce on toasted brioche.',
    description:
      'Our signature centerpiece. Prime Wagyu-blend beef smashed hard on a 500°F cast-iron griddle for lacy charred edges, layered with aged sharp cheddar, charred red onions, dill pickles, and k_H smoky ember sauce inside a butter-toasted brioche crown.',
    price: 1450,
    image: '/assets/food/hero-burger.jpg',
    featured: true,
    signature: true,
    available: true,
    prepMinutes: 14,
    spiceLevel: 1,
    calories: 820,
    ingredients: ['Wagyu Beef Blend', 'Aged Cheddar', 'Brioche Bun', 'Caramelized Onion', 'Dill Pickles', 'k_H Ember Sauce'],
    tags: ['Signature', 'Bestseller'],
    sizes: BURGER_SIZES,
    addons: BURGER_ADDONS,
    rating: 4.9,
    reviewCount: 412,
  },
  {
    id: 'kh-red-flame-smash',
    name: 'Red Flame Chili Burger',
    category: 'Burgers',
    shortDescription: 'Flame-kissed beef patty, ghost-pepper glaze, pepper jack cheese, crispy onion shards.',
    description:
      'Built for heat seekers. Hand-smashed beef seared with roasted chili butter, topped with melted pepper jack, pickled red jalapeños, crispy shallots, and our balanced crimson fire glaze.',
    price: 1320,
    image: '/assets/food/hero-burger.jpg',
    featured: true,
    available: true,
    prepMinutes: 13,
    spiceLevel: 3,
    calories: 760,
    ingredients: ['Prime Beef Patty', 'Pepper Jack Cheese', 'Crimson Chili Glaze', 'Crispy Shallots', 'Pickled Jalapeños', 'Brioche Bun'],
    tags: ['Spicy', 'Chef Pick'],
    sizes: BURGER_SIZES,
    addons: BURGER_ADDONS,
    rating: 4.8,
    reviewCount: 289,
  },
  {
    id: 'kh-truffle-smoke',
    name: 'Truffle Smoke House',
    category: 'Burgers',
    shortDescription: 'Smoked provolone, roasted cremini mushrooms, black garlic truffle aioli.',
    description:
      'Earthy and deeply savory. Char-grilled beef crowned with melted provolone, thyme-roasted mushrooms, crisp arugula, and house-whipped black truffle aioli.',
    price: 1580,
    image: '/assets/food/hero-burger.jpg',
    available: true,
    prepMinutes: 15,
    spiceLevel: 0,
    calories: 790,
    ingredients: ['Prime Beef', 'Smoked Provolone', 'Roasted Cremini', 'Black Truffle Aioli', 'Arugula', 'Toasted Brioche'],
    tags: ['Premium'],
    sizes: BURGER_SIZES,
    addons: BURGER_ADDONS,
    rating: 4.9,
    reviewCount: 194,
  },

  // PIZZA
  {
    id: 'kh-inferno-pie',
    name: 'Inferno Pepperoni Pie',
    category: 'Pizza',
    shortDescription: '48-hour fermented dough, blistered wood-fired crust, beef pepperoni cups, chili honey.',
    description:
      'Fired at 850°F on volcanic stone until leopard-spotted and airy. Topped with San Marzano crushed tomatoes, fresh fior di latte mozzarella, curling beef pepperoni cups, wild oregano, and a warm drizzle of hot chili honey.',
    price: 1850,
    image: '/assets/food/pizza-inferno.jpg',
    featured: true,
    signature: true,
    available: true,
    prepMinutes: 16,
    spiceLevel: 2,
    calories: 1080,
    ingredients: ['48-Hr Sourdough Crust', 'San Marzano Tomato', 'Fior di Latte', 'Beef Pepperoni', 'Fresh Basil', 'Chili Honey'],
    tags: ['Signature', 'Wood-Fired'],
    sizes: PIZZA_SIZES,
    addons: PIZZA_ADDONS,
    rating: 4.9,
    reviewCount: 356,
  },
  {
    id: 'kh-charred-margherita',
    name: 'Charred Basil Margherita',
    category: 'Pizza',
    shortDescription: 'Blistered Neapolitan crust, crushed plum tomatoes, buffalo mozzarella, cold-pressed olive oil.',
    description:
      'Minimalist craft where fermentation and fire do the talking. Hand-stretched dough finished with torn fresh basil leaves, flaky sea salt, and aged parmesan.',
    price: 1520,
    image: '/assets/food/pizza-inferno.jpg',
    available: true,
    prepMinutes: 14,
    spiceLevel: 0,
    calories: 890,
    ingredients: ['48-Hr Sourdough Crust', 'San Marzano Tomato', 'Buffalo Mozzarella', 'Fresh Basil', 'Extra Virgin Olive Oil'],
    tags: ['Vegetarian', 'Classic'],
    sizes: PIZZA_SIZES,
    addons: PIZZA_ADDONS,
    rating: 4.7,
    reviewCount: 221,
  },

  // FRIED CHICKEN
  {
    id: 'kh-hot-honey-tenders',
    name: 'Gold Rush Hot Honey Chicken',
    category: 'Fried Chicken',
    shortDescription: 'Buttermilk-brined crispy tenders glazed in chili-infused wildflower honey.',
    description:
      'Brined for 24 hours in spiced buttermilk, double-dredged for an audible shatter crust, and tossed fresh out of the fryer with golden cayenne honey butter and flaky salt.',
    price: 1180,
    image: '/assets/food/fried-chicken.jpg',
    featured: true,
    signature: true,
    available: true,
    prepMinutes: 12,
    spiceLevel: 2,
    calories: 690,
    ingredients: ['Free-Range Chicken', 'Spiced Buttermilk', 'Crispy Dredge', 'Wildflower Chili Honey', 'Pickles'],
    tags: ['Signature', 'Crispy'],
    sizes: [
      { id: '4pc', label: '4 Pieces', priceDelta: 0 },
      { id: '6pc', label: '6 Pieces', priceDelta: 420 },
      { id: '10pc', label: '10 Pieces Bucket', priceDelta: 980 },
    ],
    addons: [
      { id: 'ranch-dip', label: 'Smoked Garlic Ranch', price: 120 },
      { id: 'ember-dip', label: 'k_H Ember Dip', price: 120 },
      { id: 'slaw', label: 'Charred Lime Slaw', price: 180 },
    ],
    rating: 4.9,
    reviewCount: 308,
  },
  {
    id: 'kh-nashville-wings',
    name: 'Nashville Fire Wings',
    category: 'Fried Chicken',
    shortDescription: 'Crisp double-fried wings coated in smoky cayenne oil and cooling herb dip.',
    description:
      'Juicy wings cooked to golden snap and brushed in our aromatic Nashville spice oil balanced with brown sugar, paprika, and roasted garlic.',
    price: 1090,
    image: '/assets/food/fried-chicken.jpg',
    available: true,
    prepMinutes: 13,
    spiceLevel: 3,
    calories: 640,
    ingredients: ['Chicken Wings', 'Cayenne Spice Oil', 'Smoked Paprika', 'Garlic Ranch Dip'],
    tags: ['Spicy'],
    sizes: [
      { id: '6pc', label: '6 Wings', priceDelta: 0 },
      { id: '12pc', label: '12 Wings', priceDelta: 780 },
    ],
    addons: [
      { id: 'blue-cheese', label: 'Creamy Herb Dip', price: 140 },
      { id: 'pickles', label: 'Extra House Pickles', price: 90 },
    ],
    rating: 4.8,
    reviewCount: 175,
  },

  // SANDWICHES / WRAPS
  {
    id: 'kh-chipotle-smash-wrap',
    name: 'Smoky Chipotle Grill Wrap',
    category: 'Sandwiches / Wraps',
    shortDescription: 'Char-grilled chicken, melted cheddar, roasted peppers, smoky chipotle cream.',
    description:
      'Pressed on a scorching flat-top until crisp outside and molten inside. Packed with fire-grilled marinated chicken strips, charred bell peppers, iceberg crunch, and house chipotle cream.',
    price: 940,
    image: '/assets/food/combo-feast.jpg',
    featured: true,
    available: true,
    prepMinutes: 10,
    spiceLevel: 2,
    calories: 610,
    ingredients: ['Flour Tortilla', 'Fire-Grilled Chicken', 'Aged Cheddar', 'Chipotle Cream', 'Roasted Peppers', 'Crisp Lettuce'],
    tags: ['Quick Bite'],
    sizes: [
      { id: 'regular', label: 'Full Wrap', priceDelta: 0 },
      { id: 'meal', label: 'Wrap + Fries + Drink', priceDelta: 490 },
    ],
    addons: [
      { id: 'extra-chicken', label: 'Extra Grilled Chicken', price: 240 },
      { id: 'cheese-pull', label: 'Double Cheddar Melt', price: 140 },
    ],
    rating: 4.7,
    reviewCount: 142,
  },

  // FRIES / SIDES
  {
    id: 'kh-truffle-loaded-fries',
    name: 'Loaded Ember Fries',
    category: 'Fries / Sides',
    shortDescription: 'Double-cooked skin-on fries, molten cheddar sauce, crispy beef bits, jalapeños.',
    description:
      'Hand-cut potatoes cooked twice for glass-like crunch, showered in smoked paprika dust, velvet cheddar queso, seared beef crumbles, charred jalapeños, and fresh chives.',
    price: 780,
    image: '/assets/food/loaded-fries.jpg',
    featured: true,
    available: true,
    prepMinutes: 9,
    spiceLevel: 1,
    calories: 590,
    ingredients: ['Skin-On Potatoes', 'Cheddar Queso', 'Crispy Beef Bits', 'Jalapeños', 'Chives', 'Smoked Paprika'],
    tags: ['Shareable', 'Bestseller'],
    sizes: SIDE_SIZES,
    addons: [
      { id: 'truffle-oil', label: 'White Truffle Drizzle', price: 190 },
      { id: 'chicken-top', label: 'Crispy Chicken Topping', price: 260 },
    ],
    rating: 4.8,
    reviewCount: 264,
  },

  // PASTA
  {
    id: 'kh-spicy-rigatoni',
    name: 'Crimson Truffle Rigatoni',
    category: 'Pasta',
    shortDescription: 'Al dente rigatoni folded in glossy roasted chili-cream sauce and aged parmesan.',
    description:
      'Slow-simmered San Marzano tomato cream infused with toasted Calabrian chili flakes, caramelized shallots, black pepper, and generous Parmigiano-Reggiano.',
    price: 1490,
    image: '/assets/food/creamy-pasta.jpg',
    featured: true,
    signature: true,
    available: true,
    prepMinutes: 15,
    spiceLevel: 2,
    calories: 740,
    ingredients: ['Artisan Rigatoni', 'Tomato Cream Sauce', 'Calabrian Chili', 'Parmigiano-Reggiano', 'Fresh Basil'],
    tags: ['Signature', 'Vegetarian'],
    sizes: [
      { id: 'single', label: 'Solo Bowl', priceDelta: 0 },
      { id: 'share', label: 'Table Share Bowl', priceDelta: 780 },
    ],
    addons: [
      { id: 'grilled-chk', label: 'Flame-Grilled Chicken', price: 320 },
      { id: 'garlic-bread', label: 'Charred Garlic Bread (2 pcs)', price: 240 },
    ],
    rating: 4.9,
    reviewCount: 218,
  },

  // DESSERTS
  {
    id: 'kh-molten-lava',
    name: 'Obsidian Lava Cake',
    category: 'Desserts',
    shortDescription: 'Warm dark chocolate cake with flowing 70% ganache core and vanilla bean gelato.',
    description:
      'Baked to order so the exterior stays delicately crisp while the center pours warm Belgian-style dark chocolate. Finished with a scoop of cold vanilla bean gelato and subtle edible gold dust.',
    price: 890,
    image: '/assets/food/lava-dessert.jpg',
    featured: true,
    available: true,
    prepMinutes: 11,
    spiceLevel: 0,
    calories: 520,
    ingredients: ['70% Dark Chocolate', 'Free-Range Eggs', 'Cultured Butter', 'Vanilla Bean Gelato'],
    tags: ['Sweet Finale'],
    sizes: [
      { id: 'classic', label: 'Single Cake + Gelato', priceDelta: 0 },
      { id: 'double-scoop', label: 'Cake + Double Gelato', priceDelta: 220 },
    ],
    addons: [
      { id: 'espresso-shot', label: 'Warm Espresso Pour', price: 180 },
      { id: 'salted-caramel', label: 'Salted Caramel Drizzle', price: 120 },
    ],
    rating: 4.9,
    reviewCount: 301,
  },

  // BEVERAGES
  {
    id: 'kh-crimson-elixir',
    name: 'Crimson Blood Orange Elixir',
    category: 'Beverages',
    shortDescription: 'Sparkling blood orange, crushed wild berry reduction, charred rosemary smoke.',
    description:
      'Crafted to cut cleanly through rich grilled dishes. Bright citrus pressed fresh over crystal-clear ice, layered with tart ruby berries and aromatic fizz.',
    price: 490,
    image: '/assets/food/lava-dessert.jpg',
    featured: true,
    available: true,
    prepMinutes: 4,
    spiceLevel: 0,
    calories: 140,
    ingredients: ['Blood Orange', 'Wild Berry Reduction', 'Sparkling Water', 'Rosemary Sprig', 'Crystal Ice'],
    tags: ['Refreshing', 'Zero Alcohol'],
    sizes: DRINK_SIZES,
    addons: [
      { id: 'mint-boost', label: 'Crushed Mint Leaves', price: 50 },
      { id: 'extra-berry', label: 'Extra Berry Float', price: 90 },
    ],
    rating: 4.8,
    reviewCount: 163,
  },

  // COMBOS / DEALS
  {
    id: 'kh-grand-feast',
    name: 'k_H Grand Fire Feast',
    category: 'Combos / Deals',
    shortDescription: '2 Obsidian Smash Burgers, 4 Hot Honey Tenders, Loaded Ember Fries & 2 Elixirs.',
    description:
      'Our flagship table bundle engineered for two to share. Built with our highest-rated fire-grilled classics at a special bundle saving of Rs. 950.',
    price: 4250,
    image: '/assets/food/combo-feast.jpg',
    featured: true,
    signature: true,
    available: true,
    prepMinutes: 18,
    spiceLevel: 1,
    calories: 2560,
    ingredients: ['2x Obsidian Wagyu Smash', '4x Hot Honey Tenders', 'Large Loaded Ember Fries', '2x Crimson Elixirs'],
    tags: ['Best Value', 'Bundle'],
    sizes: [
      { id: 'duo', label: 'Duo Feast (For 2)', priceDelta: 0 },
      { id: 'squad', label: 'Squad Feast (For 4)', priceDelta: 3400 },
    ],
    addons: [
      { id: 'add-lava', label: 'Add Obsidian Lava Cake', price: 790 },
      { id: 'add-pasta', label: 'Add Crimson Rigatoni', price: 1290 },
    ],
    rating: 5.0,
    reviewCount: 189,
  },
];

export const getMenuItemById = (id: string): MenuItem | undefined =>
  MENU_ITEMS.find((item) => item.id === id);

export const getSignatureItems = (): MenuItem[] =>
  MENU_ITEMS.filter((item) => item.signature);

export const getFeaturedItems = (): MenuItem[] =>
  MENU_ITEMS.filter((item) => item.featured);
