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
    summary: 'Freshly brewed teas and crisp cafe accompaniments.',
    image: VENUE_IMAGES.foodPastaTea,
  },
  {
    id: 'Maggi',
    index: '02',
    summary: 'Classic and cafe-style hot Maggi preparations.',
    image: VENUE_IMAGES.foodPastaTea,
  },
  {
    id: 'Sandwich',
    index: '03',
    summary: 'Grilled and toasted cafe sandwiches.',
    image: VENUE_IMAGES.foodPastaTea,
  },
  {
    id: 'Burger',
    index: '04',
    summary: 'Stacked cafe burgers prepared fresh to order.',
    image: VENUE_IMAGES.foodPizzaBurger,
  },
  {
    id: 'Pasta',
    index: '05',
    summary: 'Creamy and herb-tossed pasta bowls.',
    image: VENUE_IMAGES.foodPastaTea,
  },
  {
    id: 'Pizza',
    index: '06',
    summary: 'Freshly baked pizzas for solo or squad dining.',
    image: VENUE_IMAGES.foodPizzaBurger,
  },
  {
    id: 'Desi',
    index: '07',
    summary: 'Desi favourites crafted for late-night and post-match cravings.',
    image: VENUE_IMAGES.cafeAmbience,
  },
  {
    id: 'Combos',
    index: '08',
    summary: 'Curated group and individual meal pairings.',
    image: VENUE_IMAGES.foodPizzaBurger,
  },
  {
    id: 'Extras',
    index: '09',
    summary: 'Add-ons, dips, and extra sides.',
    image: VENUE_IMAGES.foodPastaTea,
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
