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
  googleProfileUrl: 'https://share.google/zgQL8kuX9n53qUYao',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Shivaya+Cafe+%26+360+Box+Cricket,+Tarapur+Service+Road,+Sargasan,+Gandhinagar,+Gujarat+382421&t=&z=15&ie=UTF8&iwloc=&output=embed',
  instagramUrl: 'https://www.instagram.com/shivayacafexbox360/',
  instagramHandle: '@shivayacafexbox360',
};

export const VENUE_IMAGES = {
  // Official Brand Logo (Uploaded)
  brandLogo: '/assets/aistudio/image_ddfbb8c9.png',

  // Real Venue Photography (Uploaded)
  realCricketNightAerial: '/assets/aistudio/image_def71f1f.png',
  realDualTurfAndCafe: '/assets/aistudio/image_822dd735.png',
  realCricketNightMatch: '/assets/aistudio/image_cf1c4b84.png',
  realCricketNetLights: '/assets/aistudio/image_9e8069b4.png',
  realCricketDayWide: '/assets/aistudio/image_43ea6fc5.png',
  realCricketDaySideways: '/assets/aistudio/image_2fd049da.png',
  realCafeTerraceOne: '/assets/aistudio/image_b2f58553.png',
  realCafeTerraceTwo: '/assets/aistudio/image_24dae53b.png',
  realCafeEspressoCup: '/assets/aistudio/image_16924c21.png',
  realCafeIndoorLounge: '/assets/aistudio/image_1767e8e2.png',
  realTealogyPoster: '/assets/aistudio/image_49acab7c.png',
  realHubBanner: '/assets/aistudio/Screenshot_2026-12-06_003505_ccfd99f6.png',

  // Food Photography (Culinary Spreads)
  foodArtisanPizza: '/src/assets/images/food_artisan_pizza_1796499796101.jpg',
  foodBurgerFries: '/src/assets/images/food_gourmet_burger_fries_1796499796046.jpg',
  foodMaggiChai: '/src/assets/images/food_masala_maggi_chai_1796499797056.jpg',
  foodPastaSandwich: '/src/assets/images/food_pasta_club_sandwich_1796499797432.jpg',
  foodPizzaBurgerSpread: '/src/assets/images/cafe_pizza_burger_spread_1796495970903.jpg',
  foodPastaTeaSpread: '/src/assets/images/cafe_pasta_tea_spread_1796495970648.jpg',
};

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'cricket' | 'cafe' | 'food';
  image: string;
  aspect: 'wide' | 'standard';
  fit?: 'cover' | 'contain';
  rotatedCcw?: boolean;
  alt: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  // 360° Box Cricket Venue Photos
  {
    id: 'cricket-night-aerial',
    title: '360° Circular Floodlit Arena',
    subtitle: 'Real Venue Photo · Sargasan Turf & Rooftop View',
    category: 'cricket',
    image: VENUE_IMAGES.realCricketNightAerial,
    aspect: 'wide',
    alt: 'Real night-time elevated view of the circular green 360-degree box cricket arena with yellow pillars and floodlights',
  },
  {
    id: 'cricket-night-gameplay',
    title: 'Night Match Under Lights',
    subtitle: 'Real Venue Photo · Live Batting & Bowling Action',
    category: 'cricket',
    image: VENUE_IMAGES.realCricketNightMatch,
    aspect: 'standard',
    alt: 'Real night match photo on the green artificial turf and red pitch strip under bright LED stadium floodlights',
  },
  {
    id: 'cricket-day-pitch',
    title: 'Daytime Artificial Turf',
    subtitle: 'Real Venue Photo · Full Overhead Safety Net',
    category: 'cricket',
    image: VENUE_IMAGES.realCricketDayWide,
    aspect: 'standard',
    alt: 'Real daytime photograph of the green artificial turf cricket ground and red center pitch inside the enclosed net',
  },
  {
    id: 'cricket-net-view',
    title: 'Perimeter Net & Floodlights',
    subtitle: 'Real Venue Photo · Evening Group Sessions',
    category: 'cricket',
    image: VENUE_IMAGES.realCricketNetLights,
    aspect: 'standard',
    alt: 'Real evening photograph looking through the perimeter cricket net onto players under stadium floodlights',
  },
  {
    id: 'cricket-dual-turf-cafe',
    title: 'Turf Side Cafe Lounge',
    subtitle: 'Real Venue Photo · Ground & Cafe Together',
    category: 'cricket',
    image: VENUE_IMAGES.realDualTurfAndCafe,
    aspect: 'wide',
    alt: 'Real daytime ground-level photo showing the cricket turf and yellow stumps alongside the black-and-yellow cafe lounge',
  },
  {
    id: 'cricket-day-skyline',
    title: 'Skyline View From The Crease',
    subtitle: 'Real Venue Photo · Daytime 360° Ground',
    category: 'cricket',
    image: VENUE_IMAGES.realCricketDaySideways,
    aspect: 'standard',
    rotatedCcw: true,
    alt: 'Real daytime photograph of players on the green turf enclosed by yellow frame posts and high netting',
  },

  // Cafe Lounge & Brand Showcase Photos
  {
    id: 'cafe-terrace-lounge',
    title: 'Rooftop Terrace Seating',
    subtitle: 'Real Venue Photo · Open-Air Evening Dining',
    category: 'cafe',
    image: VENUE_IMAGES.realCafeTerraceTwo,
    aspect: 'wide',
    alt: 'Real evening photograph of the rooftop cafe terrace with warm pendant lamps, wooden tables, and woven yellow chairs',
  },
  {
    id: 'cafe-terrace-angle',
    title: 'Pergola & Pendant Lights',
    subtitle: 'Real Venue Photo · Warm Night Ambience',
    category: 'cafe',
    image: VENUE_IMAGES.realCafeTerraceOne,
    aspect: 'standard',
    alt: 'Real photograph of the open-air terrace cafe seating illuminated by warm pendant lights beneath a timber-toned pergola',
  },
  {
    id: 'cafe-indoor-seating',
    title: 'Indoor Cafe Lounge',
    subtitle: 'Real Venue Photo · Modern Ring-Lit Interior',
    category: 'cafe',
    image: VENUE_IMAGES.realCafeIndoorLounge,
    aspect: 'standard',
    alt: 'Real indoor cafe seating area featuring yellow chairs, modern ring chandeliers, and a Tealogy cup in foreground',
  },
  {
    id: 'cafe-espresso-bar',
    title: 'Freshly Brewed At Counter',
    subtitle: 'Real Venue Photo · Espresso & Kulhad Bar',
    category: 'cafe',
    image: VENUE_IMAGES.realCafeEspressoCup,
    aspect: 'standard',
    alt: 'Real photograph of a freshly brewed hot beverage cup held in front of the cafe espresso machine',
  },
  {
    id: 'cafe-tealogy-brand',
    title: 'Tealogy Cafe Partner Artwork',
    subtitle: 'Sargasan Tarapur Service Road',
    category: 'cafe',
    image: VENUE_IMAGES.realTealogyPoster,
    aspect: 'standard',
    fit: 'contain',
    alt: 'Tealogy Yaar Mera Kulhad branding artwork showing Survey No. 428/10, Sargasan Tarapur Service Road, Gandhinagar',
  },
  {
    id: 'venue-hub-signage',
    title: 'Cricketing Hub Signage',
    subtitle: 'Uploaded Ground Banner Reference',
    category: 'cricket',
    image: VENUE_IMAGES.realHubBanner,
    aspect: 'standard',
    fit: 'contain',
    alt: 'Uploaded cricketing hub signage banner for box cricket and pickleball reference',
  },

  // Food Photography Gallery
  {
    id: 'food-artisan-pizza',
    title: 'Stone-Baked Cheese Pizza',
    subtitle: 'Food Gallery · Melted Mozzarella & Fresh Basil',
    category: 'food',
    image: VENUE_IMAGES.foodArtisanPizza,
    aspect: 'wide',
    alt: 'Freshly baked stone-crust cheese and vegetable pizza served on dark slate',
  },
  {
    id: 'food-burger-fries',
    title: 'Crispy Double Burger & Fries',
    subtitle: 'Food Gallery · Brioche Bun & Golden Fries',
    category: 'food',
    image: VENUE_IMAGES.foodBurgerFries,
    aspect: 'standard',
    alt: 'Double-layered crispy burger with cheddar cheese alongside seasoned golden fries',
  },
  {
    id: 'food-maggi-chai',
    title: 'Masala Maggi & Kulhad Chai',
    subtitle: 'Food Gallery · Post-Match Favourites',
    category: 'food',
    image: VENUE_IMAGES.foodMaggiChai,
    aspect: 'standard',
    alt: 'Steaming masala Maggi bowl paired with hot frothy kulhad masala chai',
  },
  {
    id: 'food-pasta-sandwich',
    title: 'Pink-Sauce Pasta & Club Sandwich',
    subtitle: 'Food Gallery · Creamy Penne & Grilled Toast',
    category: 'food',
    image: VENUE_IMAGES.foodPastaSandwich,
    aspect: 'standard',
    alt: 'Creamy pink-sauce penne pasta beside a triple-decker grilled cheese club sandwich',
  },
  {
    id: 'food-table-spread',
    title: 'Full Squad Sharing Platter',
    subtitle: 'Food Gallery · Pizza, Burgers & Sides',
    category: 'food',
    image: VENUE_IMAGES.foodPizzaBurgerSpread,
    aspect: 'standard',
    alt: 'Cafe table spread featuring cheese pizza, stacked burger, and golden fries',
  },
  {
    id: 'food-cafe-feast',
    title: 'Pasta, Sandwiches & Chai Spread',
    subtitle: 'Food Gallery · All-Day & Late-Night Dining',
    category: 'food',
    image: VENUE_IMAGES.foodPastaTeaSpread,
    aspect: 'wide',
    alt: 'Overhead cafe food spread of creamy pasta, toasted sandwiches, spiced noodles, and two glasses of chai',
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
