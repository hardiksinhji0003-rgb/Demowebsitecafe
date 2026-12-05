import { VENUE_IMAGES } from './venueData';

export type MenuCategoryId =
  | 'Tea & Snacks'
  | 'Maggi'
  | 'Sandwich'
  | 'Burger'
  | 'Pasta'
  | 'Pizza'
  | 'Desi'
  | 'Combos'
  | 'Extras';

export interface MenuVariant {
  label: string;
  price: string; // Preserved verbatim from original menu sheets (e.g., "₹120")
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategoryId;
  price?: string; // Exact string from official menu sheet when single-priced
  variants?: MenuVariant[];
  description?: string; // Included only when provided on original menu artwork
}

export interface MenuCategoryMeta {
  id: MenuCategoryId;
  index: string;
  summary: string;
  image: string;
}

export const MENU_CATEGORIES: MenuCategoryMeta[] = [
  {
    id: 'Tea & Snacks',
    index: '01',
    summary: 'Freshly brewed kulhad chai, coffee, and crisp cafe accompaniments.',
    image: VENUE_IMAGES.realCafeEspressoCup,
  },
  {
    id: 'Maggi',
    index: '02',
    summary: 'Steaming masala and cafe-style hot Maggi preparations.',
    image: VENUE_IMAGES.foodMaggiChai,
  },
  {
    id: 'Sandwich',
    index: '03',
    summary: 'Triple-decker grilled and toasted cafe sandwiches.',
    image: VENUE_IMAGES.foodPastaSandwich,
  },
  {
    id: 'Burger',
    index: '04',
    summary: 'Stacked toasted brioche burgers prepared fresh to order.',
    image: VENUE_IMAGES.foodBurgerFries,
  },
  {
    id: 'Pasta',
    index: '05',
    summary: 'Creamy pink, white, and herb-tossed penne pasta bowls.',
    image: VENUE_IMAGES.foodPastaTeaSpread,
  },
  {
    id: 'Pizza',
    index: '06',
    summary: 'Freshly stone-baked pizzas for solo or squad dining.',
    image: VENUE_IMAGES.foodArtisanPizza,
  },
  {
    id: 'Desi',
    index: '07',
    summary: 'Desi favourites crafted for late-night and post-match cravings.',
    image: VENUE_IMAGES.realCafeTerraceOne,
  },
  {
    id: 'Combos',
    index: '08',
    summary: 'Curated group and individual meal pairings.',
    image: VENUE_IMAGES.foodPizzaBurgerSpread,
  },
  {
    id: 'Extras',
    index: '09',
    summary: 'Crispy fries, dips, and cafe add-ons.',
    image: VENUE_IMAGES.realCafeIndoorLounge,
  },
];

/**
 * Editable Menu Source of Truth
 * -----------------------------
 * Add verified items extracted directly from your official Shivaya Cafe menu sheets below.
 * Never invent prices or unverified items. Leave empty until official menu artwork is supplied,
 * or manage items live in the interactive "Sync Menu Sheet" drawer on the website.
 */
export const INITIAL_MENU_ITEMS: MenuItem[] = [];
