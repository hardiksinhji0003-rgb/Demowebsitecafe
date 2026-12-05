export const VENUE_INFO = {
  brandName: 'SHIVAYA CAFE & 360° BOXCRICKET',
  shortBrand: 'SHIVAYA',
  category: 'Cafe & Cricket Ground',
  googleRating: '4.7',
  googleRatingMax: '5',
  googleReviewCount: 144,
  address:
    'Tarapur Service Road, Opp. Swagat Holiday Mall Road, Sargasan, Gandhinagar, Gujarat 382421, India.',
  phoneDisplay: '+91 99042 00383',
  phoneHref: 'tel:+919904200383',
  whatsappHref: 'https://wa.me/919904200383',
  hours: 'Open 24 Hours',
  services: ['Dine-in', 'Takeaway', 'Delivery', '360° Box Cricket'] as const,
  googleMapsUrl: 'https://maps.app.goo.gl/ieg6EBLYjjTsMfbK8',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Shivaya+Cafe+%26+360+Box+Cricket,+Tarapur+Service+Road,+Sargasan,+Gandhinagar,+Gujarat+382421&t=&z=15&ie=UTF8&iwloc=&output=embed',
  instagramUrl: 'https://www.instagram.com/shivayacafexbox360/',
  instagramHandle: '@shivayacafexbox360',
};

export const VENUE_IMAGES = {
  heroDestination: '/src/assets/images/hero_shivaya_destination_1796495968950.jpg',
  cricketAction: '/src/assets/images/box_cricket_action_1796495969102.jpg',
  cricketTurfNight: '/src/assets/images/box_cricket_turf_night_1796495969720.jpg',
  cafeAmbience: '/src/assets/images/cafe_dining_ambience_1796495970780.jpg',
  foodPizzaBurger: '/src/assets/images/cafe_pizza_burger_spread_1796495970903.jpg',
  foodPastaTea: '/src/assets/images/cafe_pasta_tea_spread_1796495970648.jpg',
};

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'cricket' | 'cafe';
  image: string;
  aspect: 'wide' | 'standard';
  alt: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'cricket-arena-overview',
    title: '360° Floodlit Turf Arena',
    subtitle: 'Artificial Turf · Perimeter Netting · Overhead Sports Lighting',
    category: 'cricket',
    image: VENUE_IMAGES.cricketTurfNight,
    aspect: 'wide',
    alt: 'Illustrative 360-degree artificial turf box cricket ground illuminated by overhead stadium floodlights at night',
  },
  {
    id: 'cricket-match-action',
    title: 'Evening Match Intensity',
    subtitle: 'Team Matches · Friends & Group Cricket',
    category: 'cricket',
    image: VENUE_IMAGES.cricketAction,
    aspect: 'standard',
    alt: 'Illustrative cricket gameplay inside an enclosed artificial turf box cricket arena under floodlights',
  },
  {
    id: 'dual-destination-view',
    title: 'Turf & Lounge Synergy',
    subtitle: '360° Box Cricket · Cafe Dining Atmosphere',
    category: 'cricket',
    image: VENUE_IMAGES.heroDestination,
    aspect: 'standard',
    alt: 'Illustrative view combining a floodlit box cricket ground alongside a modern dark-steel cafe terrace',
  },
  {
    id: 'cafe-pizza-burger',
    title: 'Artisan Pizza & Burgers',
    subtitle: 'Pizza · Burgers · Golden Sides',
    category: 'cafe',
    image: VENUE_IMAGES.foodPizzaBurger,
    aspect: 'wide',
    alt: 'Illustrative cafe spread featuring wood-fired style cheese pizza, gourmet burger, and seasoned fries on dark slate',
  },
  {
    id: 'cafe-pasta-tea',
    title: 'Pasta, Sandwiches & Chai',
    subtitle: 'Pasta · Grilled Sandwiches · Maggi · Tea & Snacks',
    category: 'cafe',
    image: VENUE_IMAGES.foodPastaTea,
    aspect: 'standard',
    alt: 'Illustrative cafe table spread with creamy penne pasta, toasted club sandwiches, noodles, and spiced tea glasses',
  },
  {
    id: 'cafe-night-lounge',
    title: '24-Hour Dining Lounge',
    subtitle: 'Dine-in · Takeaway · Late-Night Hangout',
    category: 'cafe',
    image: VENUE_IMAGES.cafeAmbience,
    aspect: 'standard',
    alt: 'Illustrative upscale dark-charcoal cafe lounge interior with warm pendant lighting and seating',
  },
];

export const PREFERRED_TIME_WINDOWS = [
  'Early Morning (05:00 AM – 09:00 AM)',
  'Morning (09:00 AM – 12:00 PM)',
  'Afternoon (12:00 PM – 04:00 PM)',
  'Evening (04:00 PM – 08:00 PM)',
  'Prime Night (08:00 PM – 12:00 AM)',
  'Late Night (12:00 AM – 05:00 AM)',
];
