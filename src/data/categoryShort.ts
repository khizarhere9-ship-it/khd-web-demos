/** Compact category labels shared by the showroom switcher, homepage showcase and marquee. */
export const CATEGORY_SHORT: Record<string, string> = {
  restaurant: 'Restaurant',
  clothing: 'Clothing',
  jewellery: 'Jewellery',
  salon: 'Salon',
  perfume: 'Perfume',
  gym: 'Gym',
  'real-estate': 'Real Estate',
  architecture: 'Architecture',
  clinic: 'Clinic',
  education: 'Education',
  hotel: 'Hotel',
  travel: 'Travel',
  automobile: 'Automobile',
  events: 'Events',
  agency: 'Agency',
  industrial: 'Industrial',
};

export const categoryShort = (id: string, fallback?: string): string =>
  CATEGORY_SHORT[id] ?? fallback ?? id;
