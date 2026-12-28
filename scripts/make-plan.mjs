// One-off generator: builds scripts/site-plan.json (64 concept sites) and verifies balance.
import { writeFileSync } from 'node:fs';

const BODY = [
  'Manrope', 'Inter', 'Work Sans', 'Karla', 'Plus Jakarta Sans', 'Public Sans', 'Rubik', 'Mulish',
  'Nunito Sans', 'Source Sans 3', 'IBM Plex Sans', 'Barlow', 'Heebo', 'Hind', 'Mukta', 'Assistant',
  'Figtree', 'Albert Sans', 'Urbanist', 'Onest', 'Red Hat Text', 'Instrument Sans', 'Schibsted Grotesk',
  'Be Vietnam Pro', 'Gabarito', 'Lexend', 'Readex Pro', 'Noto Sans', 'Open Sans', 'Lato', 'Roboto',
  'Poppins', 'Montserrat', 'Raleway', 'Comfortaa', 'Overpass', 'Exo 2', 'Chivo', 'Kumbh Sans', 'Jost',
  'DM Sans', 'Tajawal', 'Almarai', 'Cairo', 'Vazirmatn',
];

// cat, v, slug, brand, house, hero, cart, label, display, theme, light, dark, hint [, bodyOverride]
const R = [
  ['restaurant', 1, 'tandoor-ember', 'Tandoor & Ember', 'brut', 'poster', 'drawer', 'Bag', 'Rozha One', 'light', ['#F3E7D3', '#22150D', '#C8391B'], ['#1A120D', '#F5E8D6', '#F26B2E'], 'Smoky desi charcoal grill & karahi house in Karachi; loud, fiery, bold street-food energy.'],
  ['restaurant', 2, 'sazon-street', 'Sazón Street', 'zine', 'collage', 'tray', 'Order', 'Pacifico', 'light', ['#FFF3D6', '#1E1A17', '#D92B4B'], ['#17120F', '#FFF1DC', '#FFB627'], 'Mexican street taqueria & cantina; playful, sunny, salsa & lime energy.'],
  ['restaurant', 3, 'mori-ramen', 'Mori Ramen Bar', 'noir', 'immersive', 'dock', 'Dock', 'Bowlby One', 'dark', ['#F4EFE6', '#1A1410', '#B8321C'], ['#0F0E0C', '#F3EADB', '#E0532F'], 'Late-night ramen & izakaya; moody, cinematic, steam-and-neon Tokyo alley feel.'],
  ['restaurant', 4, 'basil-burn', 'Basil & Burn', 'maison', 'slider', 'sheet', 'Basket', 'Bellefair', 'dark', ['#F7F2E7', '#232A1B', '#5F6F2A'], ['#14170F', '#F4F1E4', '#B7C95A'], 'Wood-fired Italian trattoria; slow evenings, olive groves, quiet confidence.'],

  ['clothing', 1, 'loom-linen', 'Loom & Linen', 'botanic', 'split', 'ticket', 'Tote', 'Tenor Sans', 'light', ['#F4EFE6', '#2A2B25', '#5E7A5A'], ['#1B1E19', '#EFEDE3', '#A8C3A0'], 'Slow-fashion natural linen label; calm, tactile, earthy and sustainable.'],
  ['clothing', 2, 'sable-row', 'Sable Row', 'kinetic', 'ticker', 'panel', 'Bag', 'Big Shoulders Display', 'dark', ['#F1F1EE', '#111113', '#F25A22'], ['#0D0D0F', '#F4F4F0', '#FF6A2B'], 'Streetwear drop house; loud, fast, bold graphics, limited weekly drops.'],
  ['clothing', 3, 'mehr-couture', 'Mehr Couture', 'deco', 'arch', 'drawer', 'Tote', 'Cinzel Decorative', 'dark', ['#F7EDE2', '#2A1417', '#9B2335'], ['#1B0F12', '#F6E8D2', '#D8A24A', '#1B0F12'], 'Pakistani bridal & formal couture atelier; royal zardozi, crimson and antique gold.'],
  ['clothing', 4, 'norr-studio', 'Norr Studio', 'swiss', 'type', 'tray', 'Bag', 'Archivo', 'light', ['#EEF0F2', '#10151B', '#2D5BFF'], ['#0F141A', '#EEF1F4', '#7FA1FF'], 'Scandinavian capsule essentials; grid-tight, minimal, cool Nordic blue.'],

  ['jewellery', 1, 'kohinoor-atelier', 'Kohinoor Atelier', 'deco', 'frame', 'dock', 'Bag', 'Cormorant SC', 'dark', ['#F6F0E4', '#12241E', '#1F6B57'], ['#0B1F1A', '#F3E9D2', '#E0B45C', '#10231D'], 'Heritage kundan, polki and royal commissions; emerald velvet and gold leaf.'],
  ['jewellery', 2, 'vera-vow', 'Vera & Vow', 'maison', 'slider', 'sheet', 'Wishlist', 'Cormorant Infant', 'light', ['#FAF6F4', '#221C1F', '#A86473'], ['#171316', '#F5EEF0', '#E7B2BE'], 'Modern bridal diamonds & proposal rings; soft blush, refined and intimate.'],
  ['jewellery', 3, 'lune-argent', 'Lune Argent', 'lumen', 'duo', 'ticket', 'Order', 'Prata', 'light', ['#F1F0F7', '#1D1C2B', '#6C63C9'], ['#12121C', '#ECECF7', '#A79BFF'], 'Silver, pearl & moonstone everyday fine jewellery; iridescent, dreamy, glassy.'],
  ['jewellery', 4, 'ratan-house', 'Ratan House', 'noir', 'arch', 'panel', 'Bag', 'Marcellus SC', 'dark', ['#F5F1E9', '#1B2229', '#B45F1D'], ['#11161B', '#EFE9DF', '#F0A500'], 'Coloured gemstones & bespoke gifting; dark slate showroom with topaz amber glow.'],

  ['salon', 1, 'fade-theory', 'Fade Theory', 'brut', 'poster', 'drawer', 'Bag', 'Fjalla One', 'dark', ['#F3EEE5', '#1A1613', '#A33B2A'], ['#12100E', '#F2EDE4', '#D9A441'], 'Precision barbershop & grooming club; brass, leather, sharp fades, old-school posters.'],
  ['salon', 2, 'bloom-room', 'Bloom Room', 'riviera', 'split', 'tray', 'Book', 'Yeseva One', 'light', ['#FBF1EC', '#33211E', '#D45D6E'], ['#1E1517', '#FBEDE8', '#F28C9A'], 'Floral beauty studio for facials, brows & glow rituals; blush, petals, soft arches.'],
  ['salon', 3, 'nail-alchemy', 'Nail Alchemy', 'lumen', 'collage', 'dock', 'Dock', 'Poiret One', 'light', ['#F6F2F8', '#241C2E', '#A347E0'], ['#15101D', '#F3EDFA', '#D08CFF'], 'Nail art bar & lounge; glossy gel colour, chrome, playful luxury.'],
  ['salon', 4, 'crown-comb', 'Crown & Comb', 'zine', 'slider', 'sheet', 'Basket', 'Caveat', 'light', ['#FDF0DC', '#26160C', '#D2541E'], ['#1C120C', '#FCEEDF', '#F58B4C'], 'Hair studio & hair spa for cuts, colour and treatments; warm peach, friendly and bright.'],

  ['perfume', 1, 'attar-ash', 'Attar & Ash', 'cinema', 'immersive', 'ticket', 'Reserve', 'Amiri', 'dark', ['#F4ECE0', '#1F1611', '#8A4B1F'], ['#120D0B', '#F3E5D2', '#C98A3B', '#120D0B'], 'Oud, attar & smoke; oriental artisanal perfumery, incense and midnight gold.'],
  ['perfume', 2, 'maison-vireo', 'Maison Vireo', 'botanic', 'collage', 'panel', 'Scent Bag', 'EB Garamond', 'light', ['#EEF2E6', '#1F2A1D', '#4E7A3E'], ['#111710', '#EAF0E2', '#A3C77F'], 'Botanical niche fragrance from leaves, fig and vetiver; green, airy, garden-like.'],
  ['perfume', 3, 'sillage-society', 'Sillage Society', 'swiss', 'type', 'drawer', 'Bag', 'Oxanium', 'light', ['#EBE9E4', '#121212', '#3B4EFF'], ['#0F1014', '#F0EFEA', '#9AA6FF'], 'Modern unisex eau de parfum label; bold, graphic, electric blue on stone.'],
  ['perfume', 4, 'zephyr-co', 'Zephyr & Co.', 'riviera', 'duo', 'tray', 'Tote', 'Libre Caslon Display', 'light', ['#F0F7F6', '#14302E', '#E97A2E', '#14302E'], ['#0C1A1C', '#E9F5F2', '#FFB25C'], 'Fresh citrus & sea-salt colognes; sea mist, orange groves, effortless coastal ease.'],

  ['gym', 1, 'pulse-athletic', 'Pulse Athletic Club', 'kinetic', 'ticker', 'dock', 'Dock', 'Squada One', 'light', ['#F4F4EF', '#0F1110', '#FF2E63'], ['#0D0D10', '#F5F5F2', '#FF4D7D'], 'Boutique HIIT & rhythm cycling club; high-energy pink pulse, music-driven.'],
  ['gym', 2, 'kettle-iron', 'Kettle & Iron', 'brut', 'poster', 'sheet', 'Basket', 'Alfa Slab One', 'dark', ['#F2EFE9', '#1A1613', '#C99512'], ['#17140F', '#F2ECE2', '#F2C230'], 'Raw strength & conditioning gym; heavy iron, industrial yellow on charcoal.'],
  ['gym', 3, 'vault-combat', 'Vault Combat Lab', 'tech', 'frame', 'ticket', 'Pass', 'Black Ops One', 'dark', ['#EEF1EF', '#0E1311', '#0B7A4B'], ['#0B0E0D', '#E9EFEA', '#3EF08C'], 'Boxing, Muay Thai & MMA lab; fight-night HUD, acid green telemetry.'],
  ['gym', 4, 'flow-form', 'Flow & Form', 'lumen', 'split', 'panel', 'Kit', 'Quicksand', 'light', ['#F4F0E8', '#27302A', '#E69A73', '#2B1B12'], ['#141915', '#EEF2EA', '#E9B48E'], 'Yoga, Pilates & mobility studio; soft apricot calm, breath and balance.'],

  ['real-estate', 1, 'mera-ghar', 'Mera Ghar Estates', 'swiss', 'split', 'drawer', 'Shortlist', 'Reem Kufi', 'light', ['#F6F3EC', '#132018', '#0E7C66'], ['#0D1512', '#EEF2EC', '#4FC3A1'], 'Trusted homes & plots for Pakistani families; clear, honest, green and grounded.'],
  ['real-estate', 2, 'skyline-keys', 'Skyline & Keys', 'cinema', 'slider', 'tray', 'Saved', 'Abril Fatface', 'dark', ['#F4F1EA', '#101624', '#B8862B', '#F7EFE0'], ['#0B0F17', '#F1ECE2', '#E7B24C'], 'Luxury high-rise & waterfront penthouses; midnight blue, gold skyline, cinematic.'],
  ['real-estate', 3, 'canal-court', 'Canal Court Realty', 'maison', 'arch', 'dock', 'Shortlist', 'Libre Baskerville', 'light', ['#F7EFE3', '#2A1D13', '#8A3B2E'], ['#17110E', '#F4E9DB', '#D98E6A'], 'Lahore canal-belt homes & commercial spaces; sandstone, brick red, old-money calm.'],
  ['real-estate', 4, 'haven-hand', 'Haven & Hand', 'riviera', 'collage', 'sheet', 'Saved', 'Zilla Slab', 'light', ['#EDF1E4', '#20281A', '#D2683C'], ['#141910', '#EEF2E6', '#F0955E'], 'Rentals, home staging & management; friendly sage and terracotta, human touch.'],

  ['architecture', 1, 'khatt-architects', 'Khatt Architects', 'swiss', 'type', 'ticket', 'Brief', 'Bebas Neue', 'light', ['#F1F0EC', '#101010', '#E3352B'], ['#0F0F0F', '#F1F0EC', '#FF5A45'], 'Minimalist residential & cultural architecture; one red line on crisp paper.'],
  ['architecture', 2, 'atelier-mitti', 'Atelier Mitti', 'botanic', 'duo', 'panel', 'Brief', 'Young Serif', 'light', ['#F1E8DB', '#2B1D12', '#9C4A24'], ['#18120D', '#F1E6D6', '#D98B5C'], 'Earth, mud-brick & sustainable design; raw clay, lime plaster, soft organic curves.'],
  ['architecture', 3, 'vista-studio', 'Vista Studio', 'noir', 'immersive', 'drawer', 'Brief', 'Forum', 'dark', ['#F2EFE6', '#161C1A', '#4E7B68'], ['#0F1413', '#EDEBE4', '#D6B36A'], 'Landscape, resort & hospitality design; deep green-slate, sand gold, wide horizons.'],
  ['architecture', 4, 'brick-bone', 'Brick & Bone', 'brut', 'ticker', 'tray', 'Brief', 'Oswald', 'light', ['#E9E7E3', '#151515', '#E4572E'], ['#101011', '#ECEAE6', '#FF6B4A'], 'Adaptive reuse & industrial interiors; raw concrete, exposed brick, loud craft.'],

  ['clinic', 1, 'sehat-dental', 'Sehat Dental Studio', 'lumen', 'split', 'dock', 'Plan', 'Gilda Display', 'light', ['#F0F7FA', '#10242C', '#1FA6C9'], ['#0C171C', '#E9F4F7', '#56D6F2'], 'Gentle modern dentistry; clean icy aqua, calm tech, anxiety-free visits.'],
  ['clinic', 2, 'noor-clinic', 'Noor Women & Child Clinic', 'riviera', 'arch', 'sheet', 'Care List', 'Cardo', 'light', ['#FBF2EC', '#2C1F22', '#8A5CC7'], ['#17121D', '#F6EEF7', '#C9A2F5'], 'Obstetrics, paediatrics & family care for women and children; warm lilac and peach.'],
  ['clinic', 3, 'kinetic-physio', 'Kinetic Physio & Rehab', 'tech', 'slider', 'ticket', 'Booking', 'Rajdhani', 'light', ['#EEF3F6', '#0E1A22', '#00A896'], ['#0C1418', '#E9F1F5', '#33D6C0'], 'Sports physiotherapy & recovery; performance data, movement graphs, athletic teal.'],
  ['clinic', 4, 'derma-lab', 'Derma Lab', 'botanic', 'duo', 'panel', 'Kit', 'Josefin Sans', 'light', ['#F5F2F0', '#221E1F', '#D4557A'], ['#161113', '#F5EDEF', '#F58BA8'], 'Dermatology, lasers & skin science; clinical softness with a rose accent.'],

  ['education', 1, 'iqra-stem', 'Iqra STEM School', 'swiss', 'type', 'drawer', 'Enrol', 'Unbounded', 'light', ['#F4F6F8', '#101828', '#4A3AFF'], ['#0B1020', '#EEF2FA', '#8C86FF'], 'Coding, robotics & science school for curious minds; electric indigo, lab-clean grid.'],
  ['education', 2, 'little-sprouts', 'Little Sprouts Montessori', 'zine', 'collage', 'tray', 'Apply', 'Titan One', 'light', ['#FFF6E5', '#231A0E', '#3FA66A'], ['#14130F', '#FFF4DE', '#7ED9A0'], 'Play-based early years Montessori; butter cream, sprout green, hand-drawn joy.'],
  ['education', 3, 'apex-prep', 'Apex Prep Academy', 'deco', 'arch', 'dock', 'Enrol', 'Cinzel', 'dark', ['#F5F0E6', '#141D31', '#C9973A', '#141D31'], ['#0D1424', '#F2EADB', '#D9A84E'], 'A-Levels & university prep academy; navy blazer, gold crest, academic tradition.'],
  ['education', 4, 'skillforge', 'SkillForge Institute', 'tech', 'ticker', 'sheet', 'Kit', 'JetBrains Mono', 'dark', ['#F3F1ED', '#121517', '#E05A00'], ['#0D1113', '#E9EFEF', '#FF8A00'], 'IT & vocational skills bootcamp; terminal-style, forge orange, career-focused.'],

  ['hotel', 1, 'sarai-heritage', 'Sarai Heritage', 'maison', 'slider', 'ticket', 'Reserve', 'Volkhov', 'light', ['#F5EDE0', '#241A14', '#8E5A2B'], ['#17120F', '#F4E9D8', '#C99A4B'], 'Restored haveli boutique hotel in the old city; carved courtyards, brass and story.'],
  ['hotel', 2, 'casa-palma', 'Casa Palma', 'riviera', 'immersive', 'panel', 'Reserve', 'Gloock', 'light', ['#FBF4E8', '#173A34', '#E8674A'], ['#10201F', '#F6EFE2', '#FF9776'], 'Mediterranean coastal resort; palm shade, coral sunsets, arches and sea breeze.'],
  ['hotel', 3, 'summit-lodge', 'Summit Lodge', 'cinema', 'frame', 'drawer', 'Stay', 'Staatliches', 'dark', ['#F1F3F4', '#101820', '#1E6B9B'], ['#0E1418', '#ECEFEE', '#6FD3F2'], 'Hunza mountain lodge above the clouds; glacier blue, pine fires, wide-screen peaks.'],
  ['hotel', 4, 'mint-mango', 'Mint & Mango Retreat', 'botanic', 'duo', 'tray', 'Book', 'DM Serif Text', 'light', ['#EFF6E9', '#1B2A1E', '#F29E38'], ['#101A13', '#ECF4E8', '#FFB55C'], 'Garden wellness & slow-living stay; mint leaves, ripe mango, morning yoga.'],

  ['travel', 1, 'safar-nomads', 'Safar Nomads', 'kinetic', 'ticker', 'dock', 'Trip Bag', 'Teko', 'dark', ['#F4EFE3', '#16221B', '#E06A1F'], ['#101512', '#F1EFE7', '#FFC43D'], 'Northern Pakistan adventure tours (Hunza, Skardu, Fairy Meadows); mountain roads, kinetic energy.'],
  ['travel', 2, 'postcard-passport', 'Postcard Passport', 'cinema', 'slider', 'sheet', 'Wishlist', 'DM Serif Display', 'light', ['#F8EFE6', '#1D2430', '#2F6BFF'], ['#10141E', '#F1ECE4', '#6FA0FF'], 'Curated international escapes; postcard cream, sky blue, cinematic wide shots.'],
  ['travel', 3, 'caravan-co', 'Caravan & Co.', 'zine', 'collage', 'ticket', 'Ticket', 'Special Elite', 'light', ['#F4EAD8', '#2B1E12', '#C1442E'], ['#16120D', '#F2E8D5', '#E88A6A'], 'Cultural & heritage group journeys; scrapbook zine, stamp red, typewritten notes.'],
  ['travel', 4, 'lighthouse-escapes', 'Lighthouse Escapes', 'noir', 'frame', 'panel', 'Trip', 'Monoton', 'dark', ['#F1F3F2', '#0E1A2B', '#1F5F8B'], ['#0B1320', '#F0EEE6', '#FFC857'], 'Coastal & island getaways; harbour night, lighthouse beam gold, quiet drama.'],

  ['automobile', 1, 'torque-trim', 'Torque & Trim', 'tech', 'split', 'drawer', 'Garage', 'Audiowide', 'light', ['#F2F1EE', '#121417', '#E85D04'], ['#0E1013', '#ECEDEF', '#FF7A2F'], 'Certified pre-owned showroom with 200-point inspection; trustworthy, data-rich, tool-steel.'],
  ['automobile', 2, 'apex-ev', 'Apex EV Gallery', 'lumen', 'type', 'tray', 'Reserve', 'Orbitron', 'light', ['#EEF6F8', '#0C1A22', '#00B8D9'], ['#081218', '#EAF4F6', '#5CE1FF'], 'Electric vehicles & home charging; clean air, cyan light, quiet futuristic lounge.'],
  ['automobile', 3, 'dune-4x4', 'Dune 4x4 Garage', 'brut', 'poster', 'dock', 'Garage', 'Saira Condensed', 'light', ['#F0E6CF', '#2B1E0E', '#C85A17'], ['#17120A', '#F2E7CF', '#F08A2E'], 'Off-road 4x4 sales, mods & desert expeditions; sand, steel, rugged stencil posters.'],
  ['automobile', 4, 'moto-verve', 'Moto Verve', 'kinetic', 'ticker', 'sheet', 'Garage', 'Faster One', 'dark', ['#F3F2EF', '#111113', '#D62828'], ['#0E0D0F', '#F4F1EE', '#F5D90A'], 'Superbikes & performance motorcycles; racing yellow, black leather, track-day adrenaline.'],

  ['events', 1, 'dastarkhwan', 'Dastarkhwan Weddings', 'deco', 'arch', 'ticket', 'Plan', 'Playfair Display', 'dark', ['#F6EFE2', '#2A1418', '#A3243B'], ['#160E10', '#F5E9D6', '#D4A24C'], 'Desi shaadi, mehndi & walima planners; marigolds, gold marquee, regal symmetry.'],
  ['events', 2, 'velvet-vows', 'Velvet Vows', 'maison', 'frame', 'panel', 'Wishlist', 'Parisienne', 'light', ['#F8EFEA', '#2B171C', '#9B1C3A'], ['#1A0F14', '#F7EAE5', '#E27D96'], 'Intimate luxury weddings & proposals; blush ivory, wine velvet, candlelight.'],
  ['events', 3, 'confetti-club', 'Confetti Club', 'zine', 'collage', 'drawer', 'Bag', 'Luckiest Guy', 'light', ['#FFF4DA', '#1E1721', '#E8338F'], ['#171127', '#FFF1DC', '#FFD23F'], 'Birthdays, kids parties & corporate fun days; pop colours, sticker energy, balloons.'],
  ['events', 4, 'stagecraft-live', 'Stagecraft Live', 'cinema', 'immersive', 'tray', 'Pass', 'Zen Dots', 'dark', ['#F2F0F7', '#110F1C', '#6D28D9'], ['#0A0A12', '#EFEDF7', '#A855F7'], 'Concerts, summits & live production; stage violet, laser haze, backstage pass feel.'],

  ['agency', 1, 'studio-kaam', 'Studio Kaam', 'deco', 'poster', 'dock', 'Brief', 'Outfit', 'light', ['#F2EEE7', '#141414', '#FF5A1F'], ['#111111', '#F2EEE7', '#FF7A45'], 'Brand identity & design studio; bold tangerine on paper, geometric craft.'],
  ['agency', 2, 'pixel-quill', 'Pixel Quill Studio', 'tech', 'slider', 'sheet', 'Brief', 'Michroma', 'dark', ['#F0F4F8', '#0B131C', '#0369A1'], ['#0A0F14', '#E6F1F5', '#38BDF8'], 'Web, app & product engineering studio; dark IDE, sky-blue glow, precise systems.'],
  ['agency', 3, 'loud-clear', 'Loud & Clear Media', 'kinetic', 'ticker', 'ticket', 'Brief', 'Russo One', 'light', ['#F5F5F0', '#0F0F0F', '#FFE01B'], ['#0C0C0C', '#F5F5F0', '#FFE01B'], 'Performance marketing & social media agency; electric yellow + black, loud typography.'],
  ['agency', 4, 'north-node', 'North Node Consulting', 'noir', 'split', 'panel', 'Brief', 'Sora', 'light', ['#F4EFEA', '#231A24', '#B45309'], ['#141018', '#F2EDF2', '#E2A45C'], 'Business & growth strategy consulting; calm authority, aubergine ink, copper accent.'],

  ['industrial', 1, 'aahang-heavy', 'Aahang Heavy Industries', 'brut', 'poster', 'drawer', 'RFQ', 'Archivo Black', 'dark', ['#ECE8E1', '#141619', '#B4451C'], ['#0E1012', '#F0EBE1', '#E8703A', '#0E1012'], 'Heavy steel fabrication, CNC machining & plant maintenance works in Lahore; raw foundry grit, furnace orange on soot black.'],
  ['industrial', 2, 'aftab-energy', 'Aftab Energy', 'lumen', 'frame', 'tray', 'Solar Quote', 'Instrument Serif', 'light', ['#F7F1E4', '#16231D', '#A9711A'], ['#0B1A16', '#F4ECDC', '#E8B341', '#0B1A16'], 'Luxury solar design-and-build atelier for homes, farms and estates; warm ivory, deep green, burnished gold at golden hour.', 'Jost'],
  ['industrial', 3, 'arcline-electrical', 'Arcline Electrical', 'tech', 'type', 'ticket', 'Work Order', 'Tomorrow', 'dark', ['#F0F2F0', '#0D1514', '#0B7D74'], ['#07100F', '#E7F1EE', '#43E0C4', '#07100F'], 'Switchgear, 11 kV substations, automation & UPS rooms for zero-downtime industry; HUD teal glow on instrument black.', 'Urbanist'],
  ['industrial', 4, 'bolt-brass', 'Bolt & Brass', 'swiss', 'duo', 'sheet', 'Parts List', 'Epilogue', 'light', ['#F0F0EE', '#14181C', '#9A6A2E'], ['#0E1114', '#ECEDE8', '#D9A45B', '#0E1114'], 'Precision hardware, architectural fittings, tools & workshop storage house; Swiss grid, bone paper, brass brown and steel ink.', 'Manrope'],
];

function hexLum(hex) {
  let h = hex.replace('#', '');
  const n = parseInt(h, 16);
  const rgb = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}

const sites = R.map((r, i) => {
  const [category, variant, slug, brand, house, hero, cartStyle, cartLabel, display, theme, light, dark, hint] = r;
  return {
    i,
    category,
    variant,
    slug,
    brand,
    house,
    hero,
    cartStyle,
    cartLabel,
    display,
    body: r[13] ?? BODY[(i * 7 + 5) % BODY.length],
    defaultTheme: theme,
    light,
    dark,
    hint,
  };
});

// ── validation ────────────────────────────────────────────────
const errs = [];
const count = (arr) => arr.reduce((m, x) => ((m[x] = (m[x] || 0) + 1), m), {});
const uniq = (arr) => new Set(arr).size === arr.length;
if (sites.length !== 64) errs.push(`expected 64 sites, got ${sites.length}`);
if (!uniq(sites.map((s) => s.slug))) errs.push('duplicate slugs');
if (!uniq(sites.map((s) => s.brand))) errs.push('duplicate brands');
if (!uniq(sites.map((s) => `${s.display}|${s.body}`))) errs.push('duplicate font pairs');
if (!uniq(sites.map((s) => s.display))) errs.push('duplicate display fonts');
const hc = count(sites.map((s) => s.house));
let sixHouses = 0;
for (const [k, v] of Object.entries(hc)) {
  if (v !== 5 && v !== 6) errs.push(`house ${k} = ${v}`);
  if (v === 6) sixHouses++;
}
if (sixHouses !== 4) errs.push(`expected exactly 4 houses at 6 uses, got ${sixHouses}`);
const hrc = count(sites.map((s) => s.hero));
console.log('heroes', hrc);
const cc = count(sites.map((s) => s.cartStyle));
console.log('carts', cc);
let elevenCarts = 0;
for (const [k, v] of Object.entries(cc)) {
  if (v !== 10 && v !== 11) errs.push(`cart ${k} = ${v}`);
  if (v === 11) elevenCarts++;
}
if (elevenCarts !== 4) errs.push(`expected exactly 4 cart styles at 11 uses, got ${elevenCarts}`);
const combo = sites.map((s) => `${s.house}|${s.hero}`);
if (!uniq(combo)) {
  // report duplicates but don't fail
  const c = count(combo);
  console.log('repeated house|hero combos:', Object.entries(c).filter(([, v]) => v > 1));
}
const cc2 = count(sites.map((s) => s.category));
for (const [k, v] of Object.entries(cc2)) if (v !== 4) errs.push(`category ${k} = ${v}`);
const themeC = count(sites.map((s) => s.defaultTheme));
console.log('themes', themeC);
const allHex = sites.flatMap((s) => [s.light[0], s.dark[0]]);
console.log('unique bg hexes', new Set(allHex).size, 'of', allHex.length);
for (const s of sites) {
  for (const p of [s.light, s.dark]) {
    const [bg, ink, acc] = p;
    if (Math.abs(hexLum(bg) - hexLum(ink)) < 0.25) errs.push(`${s.slug} low bg/ink contrast ${bg}/${ink}`);
  }
}
const ddup = Object.entries(count(sites.map((s) => s.display))).filter(([, v]) => v > 1);
if (ddup.length) console.log('duplicate displays:', ddup);
if (errs.length) {
  console.error('ERRORS:\n' + errs.join('\n'));
  process.exit(1);
}
console.log('bodies', Object.keys(count(sites.map((s) => s.body))).length, 'unique');
writeFileSync(new URL('./site-plan.json', import.meta.url), JSON.stringify(sites, null, 1));
console.log('wrote scripts/site-plan.json');
for (const s of sites) console.log(String(s.i).padStart(2), s.category.padEnd(12), 'v' + s.variant, s.slug.padEnd(18), s.house.padEnd(8), s.hero.padEnd(9), (s.cartStyle + ':' + s.cartLabel).padEnd(16), s.display.padEnd(22), '|', s.body);
