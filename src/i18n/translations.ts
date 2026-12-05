import type { MenuCategoryId } from '../data/menuData';

export type LanguageCode = 'en' | 'gu' | 'hi';

export interface LanguageOption {
  code: LanguageCode;
  shortLabel: string;
  nativeName: string;
  englishName: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'en', shortLabel: 'EN', nativeName: 'English', englishName: 'English' },
  { code: 'gu', shortLabel: 'ગુજ', nativeName: 'ગુજરાતી', englishName: 'Gujarati' },
  { code: 'hi', shortLabel: 'हिं', nativeName: 'हिन्दी', englishName: 'Hindi' },
];

export interface SiteTranslations {
  nav: {
    home: string;
    about: string;
    boxCricket: string;
    cafe: string;
    menu: string;
    gallery: string;
    reviews: string;
    contact: string;
    bookNow: string;
    bookBoxCricket: string;
    callPrefix: string;
    openMenuAria: string;
    closeMenuAria: string;
    languageAria: string;
  };
  hero: {
    locationTag: string;
    hoursTag: string;
    headlineLine1: string;
    headlineHighlight: string;
    subheading: string;
    ctaCricket: string;
    ctaMenu: string;
    statRating: string;
    statReviews: string;
    statAvailability: string;
    statLocation: string;
    sargasan: string;
    googleProfile: string;
  };
  dual: {
    kicker: string;
    heading: string;
    description: string;
    cricketKicker: string;
    cricketTitle: string;
    cricketDesc: string;
    cricketTags: string[];
    cricketCta: string;
    cafeKicker: string;
    cafeTitle: string;
    cafeDesc: string;
    cafeTags: string[];
    cafeCta: string;
  };
  about: {
    kicker: string;
    heading: string;
    para1: string;
    para2: string;
    cafeServicesTitle: string;
    cafeServicesDesc: string;
    alwaysOpenTitle: string;
    gandhinagarTitle: string;
    gandhinagarDesc: string;
  };
  cricket: {
    kicker: string;
    heading: string;
    description: string;
    bannerSub: string;
    bannerTitle: string;
    bannerBadge: string;
    cardTitle: string;
    cardDesc: string;
    hoursLabel: string;
    inquiryLabel: string;
    bookingKicker: string;
    bookingTitle: string;
    bookingSub: string;
    disclaimerTitle: string;
    disclaimerText: string;
    callForSlot: string;
    messageWhatsapp: string;
    openChat: string;
    formNameLabel: string;
    formNamePlaceholder: string;
    formMobileLabel: string;
    formMobilePlaceholder: string;
    formDateLabel: string;
    formPlayersLabel: string;
    formSlotLabel: string;
    formMessageLabel: string;
    formMessagePlaceholder: string;
    submitBtn: string;
    timeSlots: string[];
    errName: string;
    errMobile: string;
    errDate: string;
    errPlayers: string;
    prepTitle: string;
    prepSubtitle: string;
    prepDate: string;
    prepWindow: string;
    prepPlayers: string;
    prepMessage: string;
    sendWhatsapp: string;
    callVenue: string;
    editDetails: string;
  };
  menu: {
    kicker: string;
    heading: string;
    syncBtn: string;
    requestLiveMenu: string;
    allCategories: string;
    itemsUnit: string;
    menuSheetLabel: string;
    pendingPrefix: string;
    pendingSuffix: string;
    addFromSheet: string;
    askCounter: string;
    categories: Record<MenuCategoryId, { label: string; summary: string }>;
    modalTitle: string;
    modalSub: string;
    uploadStep: string;
    uploadLabel: string;
    uploadNote: string;
    addStep: string;
    fieldCategory: string;
    fieldName: string;
    fieldNamePlaceholder: string;
    fieldPrice: string;
    fieldPricePlaceholder: string;
    fieldVariants: string;
    fieldVariantsPlaceholder: string;
    fieldDesc: string;
    fieldDescPlaceholder: string;
    errEmptyName: string;
    errEmptyPrice: string;
    addItemBtn: string;
    loadedItems: string;
    clearAll: string;
    whatsappMenuInquiry: string;
  };
  cafeAndGallery: {
    cafeKicker: string;
    cafeHeading: string;
    cafeDesc: string;
    dineIn: string;
    takeaway: string;
    delivery: string;
    available: string;
    hours24: string;
    galleryKicker: string;
    galleryHeading: string;
    gallerySub: string;
    tabAll: string;
    tabCricket: string;
    tabCafe: string;
    tabFood: string;
    closePreviewAria: string;
    prevImageAria: string;
    nextImageAria: string;
    items: Record<string, { title: string; subtitle: string }>;
  };
  reviews: {
    kicker: string;
    basedOnPrefix: string;
    reviewsWord: string;
    basedOnSuffix: string;
    viewReviewsBtn: string;
    card1Kicker: string;
    card1Title: string;
    card1Desc: string;
    card1Foot: string;
    card2Kicker: string;
    card2Title: string;
    card2Desc: string;
    card2Foot: string;
    exploreTitle: string;
    exploreDesc: string;
    openMapsBtn: string;
  };
  contact: {
    kicker: string;
    heading: string;
    destinationLabel: string;
    categoryValue: string;
    addressLabel: string;
    phoneLabel: string;
    hoursLabel: string;
    hoursListingNote: string;
    instagramLabel: string;
    getDirections: string;
    callNow: string;
    whatsappBtn: string;
    instagramBtn: string;
    mapHeaderText: string;
    openMapsApp: string;
    googleProfile: string;
    footerTagline: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, SiteTranslations> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      boxCricket: 'Box Cricket',
      cafe: 'Cafe',
      menu: 'Menu',
      gallery: 'Gallery',
      reviews: 'Reviews',
      contact: 'Contact',
      bookNow: 'Book Now',
      bookBoxCricket: 'Book Box Cricket',
      callPrefix: 'Call',
      openMenuAria: 'Open navigation menu',
      closeMenuAria: 'Close navigation menu',
      languageAria: 'Select website language',
    },
    hero: {
      locationTag: 'Sargasan, Gandhinagar',
      hoursTag: 'Open 24 Hours',
      headlineLine1: 'PLAY. EAT.',
      headlineHighlight: 'REPEAT.',
      subheading: 'Experience 360° Box Cricket & Great Food at Shivaya.',
      ctaCricket: 'BOOK BOX CRICKET',
      ctaMenu: 'EXPLORE CAFE MENU',
      statRating: 'Google Rating',
      statReviews: 'Google Reviews',
      statAvailability: 'Availability',
      statLocation: 'Location',
      sargasan: 'Sargasan',
      googleProfile: 'Google Profile',
    },
    dual: {
      kicker: 'Two Experiences · One Destination',
      heading: 'Built equally for high-energy cricket and unhurried dining.',
      description:
        'Whether your squad arrives for a midnight box cricket battle or stops by for freshly prepared cafe classics, both experiences anchor Shivaya side by side.',
      cricketKicker: '01. 360° Box Cricket',
      cricketTitle: 'Step Into The Game.',
      cricketDesc:
        'Designed for fast-paced team matches, friendly rivalries, and group cricket sessions under bright floodlights on artificial turf.',
      cricketTags: ['Cricket Ground', 'Artificial Turf', 'Team Matches', 'Friends & Group Activities'],
      cricketCta: 'Explore Box Cricket',
      cafeKicker: '02. Shivaya Cafe',
      cafeTitle: 'Good Food. Great Moments.',
      cafeDesc:
        'Refuel after an intense innings or gather for round-the-clock dining with dine-in, takeaway, and delivery options across our cafe menu.',
      cafeTags: ['Pizza & Burgers', 'Sandwiches & Pasta', 'Maggi & Desi', 'Tea & Snacks'],
      cafeCta: 'Explore Our Menu',
    },
    about: {
      kicker: 'About SHIVAYA',
      heading: 'Where Sports Meet Great Food.',
      para1:
        'SHIVAYA CAFE & 360° BOXCRICKET brings together a 360° Box Cricket ground and a 24-hour cafe in Sargasan, Gandhinagar. Instead of choosing between a match night and a memorable meal, players and diners share one cohesive destination.',
      para2:
        'Whether you step onto the artificial turf for competitive team cricket or drop by for dine-in, takeaway, or delivery from our cafe kitchen, both sides of Shivaya are built to welcome friends, families, and groups at any hour.',
      cafeServicesTitle: 'Cafe Services',
      cafeServicesDesc: 'Dine-in · Takeaway · Delivery',
      alwaysOpenTitle: 'Always Open',
      gandhinagarTitle: 'Gandhinagar',
      gandhinagarDesc: 'Sargasan, 382421',
    },
    cricket: {
      kicker: '360° Box Cricket Experience',
      heading: '360° Floodlit Turf. Built For Uninterrupted Play.',
      description:
        'Open 24 hours in Sargasan, Gandhinagar. Gather your team for daytime sessions or under-the-lights night cricket without clock restrictions.',
      bannerSub: 'Artificial Turf · Enclosed 360° Netting',
      bannerTitle: 'Designed for high-intensity team matches and group sessions.',
      bannerBadge: 'Sargasan 360° Arena',
      cardTitle: '24-Hour Cricket Destination',
      cardDesc:
        'Whether it is an early-morning practice session, evening corporate tournament, or late-night match with friends, Shivaya stays open around the clock.',
      hoursLabel: 'Operating Hours',
      inquiryLabel: 'Direct Inquiry',
      bookingKicker: 'Slot Inquiry Interface',
      bookingTitle: 'Request Your 360° Box Cricket Session',
      bookingSub:
        'Submit your preferred match window below to prepare a booking inquiry for your group.',
      disclaimerTitle: 'Direct Business Confirmation Required',
      disclaimerText:
        'This is a demonstration booking request interface with no live slot availability system connected. Rates and slot confirmation are finalized directly by Shivaya Cafe & 360° Box Cricket via phone or WhatsApp.',
      callForSlot: 'Call for Slot Confirmation',
      messageWhatsapp: 'Message on WhatsApp',
      openChat: 'Open Chat',
      formNameLabel: 'Customer Name',
      formNamePlaceholder: 'Enter your full name',
      formMobileLabel: 'Mobile Number',
      formMobilePlaceholder: '+91 98XXX XXXXX',
      formDateLabel: 'Booking Date',
      formPlayersLabel: 'Number of Players',
      formSlotLabel: 'Preferred Time Slot',
      formMessageLabel: 'Additional Message (Optional)',
      formMessagePlaceholder:
        'Mention group size details, preferred duration, or cafe refreshments inquiry...',
      submitBtn: 'REQUEST CRICKET BOOKING',
      timeSlots: [
        'Early Morning (05:00 AM – 09:00 AM)',
        'Morning (09:00 AM – 12:00 PM)',
        'Afternoon (12:00 PM – 04:00 PM)',
        'Evening (04:00 PM – 08:00 PM)',
        'Prime Night (08:00 PM – 12:00 AM)',
        'Late Night (12:00 AM – 05:00 AM)',
      ],
      errName: 'Please enter your full name.',
      errMobile: 'Please enter a valid 10-digit mobile number.',
      errDate: 'Please select your preferred booking date.',
      errPlayers: 'Please enter a player count between 2 and 40.',
      prepTitle: 'Booking Request Prepared',
      prepSubtitle:
        'Your inquiry details are ready. Send them directly via WhatsApp or call the venue to confirm your slot.',
      prepDate: 'Requested Date',
      prepWindow: 'Preferred Window',
      prepPlayers: 'Number of Players',
      prepMessage: 'Additional Message',
      sendWhatsapp: 'Send Request on WhatsApp',
      callVenue: 'Call Venue',
      editDetails: 'Edit Details',
    },
    menu: {
      kicker: 'Shivaya Cafe Digital Menu',
      heading: 'Nine Curated Categories. Zero Compromises.',
      syncBtn: 'Sync Menu Sheet',
      requestLiveMenu: 'Request Live Menu',
      allCategories: 'All Categories',
      itemsUnit: 'items',
      menuSheetLabel: 'Menu Sheet',
      pendingPrefix: 'Exact item names and prices for',
      pendingSuffix:
        'are preserved exclusively from verified menu sheets and are not estimated here.',
      addFromSheet: '+ Add from menu sheet',
      askCounter: 'Ask Counter',
      categories: {
        'Tea & Snacks': {
          label: 'Tea & Snacks',
          summary: 'Freshly brewed kulhad chai, coffee, and crisp cafe accompaniments.',
        },
        Maggi: {
          label: 'Maggi',
          summary: 'Steaming masala and cafe-style hot Maggi preparations.',
        },
        Sandwich: {
          label: 'Sandwich',
          summary: 'Triple-decker grilled and toasted cafe sandwiches.',
        },
        Burger: {
          label: 'Burger',
          summary: 'Stacked toasted brioche burgers prepared fresh to order.',
        },
        Pasta: {
          label: 'Pasta',
          summary: 'Creamy pink, white, and herb-tossed penne pasta bowls.',
        },
        Pizza: {
          label: 'Pizza',
          summary: 'Freshly stone-baked pizzas for solo or squad dining.',
        },
        Desi: {
          label: 'Desi',
          summary: 'Desi favourites crafted for late-night and post-match cravings.',
        },
        Combos: {
          label: 'Combos',
          summary: 'Curated group and individual meal pairings.',
        },
        Extras: {
          label: 'Extras',
          summary: 'Crispy fries, dips, and cafe add-ons.',
        },
      },
      modalTitle: 'Official Menu Sheet Sync',
      modalSub:
        'Upload original menu images to view them side-by-side and record verified items with exact prices into your modular menu data.',
      uploadStep: '1. Attach Original Menu Sheet Image(s)',
      uploadLabel: 'Select menu sheet JPG/PNG/WebP',
      uploadNote: 'Displayed locally only — original artwork stays untouched',
      addStep: '2. Add Verified Item & Exact Price',
      fieldCategory: 'Category',
      fieldName: 'Exact Item Name',
      fieldNamePlaceholder: 'As written on the menu sheet',
      fieldPrice: 'Price (if single)',
      fieldPricePlaceholder: 'e.g. ₹120',
      fieldVariants: 'Or Variants (optional)',
      fieldVariantsPlaceholder: 'Regular: ₹120, Large: ₹180',
      fieldDesc: 'Description (only if provided on menu)',
      fieldDescPlaceholder: 'Leave blank if none printed',
      errEmptyName: 'Enter the exact item name from the menu sheet.',
      errEmptyPrice: 'Enter an exact price or variant pricing as shown on the menu sheet.',
      addItemBtn: 'Add Verified Menu Item',
      loadedItems: 'Loaded Items',
      clearAll: 'Clear All',
      whatsappMenuInquiry:
        'Hello SHIVAYA CAFE & 360° BOXCRICKET, please share your latest cafe food menu.',
    },
    cafeAndGallery: {
      cafeKicker: 'Shivaya Cafe Experience',
      cafeHeading: 'Terrace Lounge & Indoor Seating. Open 24 Hours.',
      cafeDesc:
        'Unwind under warm pendant lights on the open-air terrace overlooking the turf, or step inside our modern ring-lit lounge. From freshly brewed kulhad tea and coffee to pizza, pasta, Maggi, sandwiches, and burgers, Shivaya serves dine-in, takeaway, and delivery round the clock.',
      dineIn: 'Dine-in',
      takeaway: 'Takeaway',
      delivery: 'Delivery',
      available: 'Available',
      hours24: '24 Hours',
      galleryKicker: 'Venue & Culinary Gallery',
      galleryHeading: 'Every Corner of Shivaya & Kitchen Showcase',
      gallerySub:
        'Real turf, terrace, and indoor cafe photography paired with curated food photography across our menu categories.',
      tabAll: 'All',
      tabCricket: '360° Box Cricket',
      tabCafe: 'Cafe & Lounge',
      tabFood: 'Food Gallery',
      closePreviewAria: 'Close image preview',
      prevImageAria: 'Previous image',
      nextImageAria: 'Next image',
      items: {
        'cricket-night-aerial': {
          title: '360° Circular Floodlit Arena',
          subtitle: 'Real Venue Photo · Sargasan Turf & Rooftop View',
        },
        'cricket-night-gameplay': {
          title: 'Night Match Under Lights',
          subtitle: 'Real Venue Photo · Live Batting & Bowling Action',
        },
        'cricket-day-pitch': {
          title: 'Daytime Artificial Turf',
          subtitle: 'Real Venue Photo · Full Overhead Safety Net',
        },
        'cricket-net-view': {
          title: 'Perimeter Net & Floodlights',
          subtitle: 'Real Venue Photo · Evening Group Sessions',
        },
        'cricket-dual-turf-cafe': {
          title: 'Turf Side Cafe Lounge',
          subtitle: 'Real Venue Photo · Ground & Cafe Together',
        },
        'cricket-day-skyline': {
          title: 'Skyline View From The Crease',
          subtitle: 'Real Venue Photo · Daytime 360° Ground',
        },
        'cafe-terrace-lounge': {
          title: 'Rooftop Terrace Seating',
          subtitle: 'Real Venue Photo · Open-Air Evening Dining',
        },
        'cafe-terrace-angle': {
          title: 'Pergola & Pendant Lights',
          subtitle: 'Real Venue Photo · Warm Night Ambience',
        },
        'cafe-indoor-seating': {
          title: 'Indoor Cafe Lounge',
          subtitle: 'Real Venue Photo · Modern Ring-Lit Interior',
        },
        'cafe-espresso-bar': {
          title: 'Freshly Brewed At Counter',
          subtitle: 'Real Venue Photo · Espresso & Kulhad Bar',
        },
        'cafe-tealogy-brand': {
          title: 'Tealogy Cafe Partner Artwork',
          subtitle: 'Sargasan Tarapur Service Road',
        },
        'venue-hub-signage': {
          title: 'Cricketing Hub Signage',
          subtitle: 'Uploaded Ground Banner Reference',
        },
        'food-artisan-pizza': {
          title: 'Stone-Baked Cheese Pizza',
          subtitle: 'Food Gallery · Melted Mozzarella & Fresh Basil',
        },
        'food-burger-fries': {
          title: 'Crispy Double Burger & Fries',
          subtitle: 'Food Gallery · Brioche Bun & Golden Fries',
        },
        'food-maggi-chai': {
          title: 'Masala Maggi & Kulhad Chai',
          subtitle: 'Food Gallery · Post-Match Favourites',
        },
        'food-pasta-sandwich': {
          title: 'Pink-Sauce Pasta & Club Sandwich',
          subtitle: 'Food Gallery · Creamy Penne & Grilled Toast',
        },
        'food-table-spread': {
          title: 'Full Squad Sharing Platter',
          subtitle: 'Food Gallery · Pizza, Burgers & Sides',
        },
        'food-cafe-feast': {
          title: 'Pasta, Sandwiches & Chai Spread',
          subtitle: 'Food Gallery · All-Day & Late-Night Dining',
        },
      },
    },
    reviews: {
      kicker: 'Verified Google Profile',
      basedOnPrefix: 'Based on',
      reviewsWord: 'Google Reviews',
      basedOnSuffix: 'on our verified Google Maps listing for',
      viewReviewsBtn: 'View Google Reviews',
      card1Kicker: 'Google Maps Profile · Cafe & Cricket Ground',
      card1Title: 'Dual Sports & Dining Rating',
      card1Desc:
        'Rated 4.7 / 5 across 144 public Google reviews from visitors in Sargasan and Gandhinagar.',
      card1Foot: 'Read authentic guest feedback directly on Google Maps.',
      card2Kicker: 'Listed Services · Google Business Profile',
      card2Title: '24-Hour Convenience',
      card2Desc:
        'Verified listing for 360° Box Cricket alongside Dine-in, Takeaway, and Delivery options open 24 hours daily.',
      card2Foot: 'Tarapur Service Road · Sargasan, Gandhinagar',
      exploreTitle: 'Explore All 144 Public Reviews',
      exploreDesc:
        'We never fabricate customer names or testimonials. View verified guest photos and ratings directly on Google Maps.',
      openMapsBtn: 'Open Google Maps',
    },
    contact: {
      kicker: 'Visit & Connect',
      heading: 'Find Shivaya in Sargasan, Gandhinagar.',
      destinationLabel: 'Destination',
      categoryValue: 'Cafe & Cricket Ground',
      addressLabel: 'Address',
      phoneLabel: 'Phone & Inquiries',
      hoursLabel: 'Operating Hours',
      hoursListingNote: 'Open 24 Hours (Google Maps listing)',
      instagramLabel: 'Instagram',
      getDirections: 'Get Directions',
      callNow: 'Call Now',
      whatsappBtn: 'WhatsApp',
      instagramBtn: 'Instagram',
      mapHeaderText: 'Tarapur Service Road · Sargasan, Gandhinagar',
      openMapsApp: 'Open Maps App',
      googleProfile: 'Google Profile',
      footerTagline: 'Cafe & Cricket Ground · Open 24 Hours · Sargasan, Gandhinagar, Gujarat 382421',
    },
  },

  gu: {
    nav: {
      home: 'હોમ',
      about: 'અમારા વિશે',
      boxCricket: 'બોક્સ ક્રિકેટ',
      cafe: 'કાફે',
      menu: 'મેનુ',
      gallery: 'ગેલેરી',
      reviews: 'રિવ્યુઝ',
      contact: 'સંપર્ક',
      bookNow: 'બુક કરો',
      bookBoxCricket: 'બોક્સ ક્રિકેટ બુક કરો',
      callPrefix: 'કૉલ કરો',
      openMenuAria: 'નેવિગેશન મેનુ ખોલો',
      closeMenuAria: 'નેવિગેશન મેનુ બંધ કરો',
      languageAria: 'વેબસાઇટની ભાષા પસંદ કરો',
    },
    hero: {
      locationTag: 'સરગાસણ, ગાંધીનગર',
      hoursTag: '૨૪ કલાક ખુલ્લું',
      headlineLine1: 'રમો. ખાઓ.',
      headlineHighlight: 'ફરી માણો.',
      subheading: 'શિવાયા ખાતે 360° બોક્સ ક્રિકેટ અને સ્વાદિષ્ટ ભોજનનો અનોખો અનુભવ માણો.',
      ctaCricket: 'બોક્સ ક્રિકેટ બુક કરો',
      ctaMenu: 'કાફે મેનુ જુઓ',
      statRating: 'ગૂગલ રેટિંગ',
      statReviews: 'ગૂગલ રિવ્યુઝ',
      statAvailability: 'સમય',
      statLocation: 'સ્થળ',
      sargasan: 'સરગાસણ',
      googleProfile: 'Google પ્રોફાઇલ',
    },
    dual: {
      kicker: 'બે અનુભવ · એક જ સ્થળ',
      heading: 'ઉત્સાહભર્યા ક્રિકેટ અને આરામદાયક ડાઇનિંગ બંને માટે ખાસ ડિઝાઇન કરેલ.',
      description:
        'તમારી ટીમ મોડી રાતની બોક્સ ક્રિકેટ મેચ માટે આવે કે તાજા કાફે નાસ્તા માટે રોકાય, શિવાયા ખાતે બંને અનુભવ એકસાથે મળે છે.',
      cricketKicker: '૦૧. 360° બોક્સ ક્રિકેટ',
      cricketTitle: 'મેદાનમાં ઉતરો.',
      cricketDesc:
        'તેજસ્વી ફ્લડલાઇટ્સ નીચે આર્ટિફિશિયલ ટર્ફ પર ઝડપી ટીમ મેચ, મિત્રો સાથેની હરીફાઈ અને ગ્રુપ ક્રિકેટ સેશન્સ માટે ખાસ તૈયાર.',
      cricketTags: ['ક્રિકેટ ગ્રાઉન્ડ', 'આર્ટિફિશિયલ ટર્ફ', 'ટીમ મેચ', 'મિત્રો અને ગ્રુપ પ્રવૃત્તિઓ'],
      cricketCta: 'બોક્સ ક્રિકેટ જુઓ',
      cafeKicker: '૦૨. શિવાયા કાફે',
      cafeTitle: 'શાનદાર સ્વાદ. યાદગાર ક્ષણો.',
      cafeDesc:
        'રોમાંચક ઇનિંગ્સ પછી તાજગી મેળવો અથવા અમારા કાફે મેનુમાંથી ડાઇન-ઇન, ટેકઅવે અને ડિલિવરી સાથે ચોવીસ કલાક ભોજનનો આનંદ લો.',
      cafeTags: ['પિઝા અને બર્ગર', 'સેન્ડવિચ અને પાસ્તા', 'મેગી અને દેશી', 'ચા અને નાસ્તો'],
      cafeCta: 'અમારું મેનુ જુઓ',
    },
    about: {
      kicker: 'SHIVAYA વિશે',
      heading: 'જ્યાં રમતગમત અને ઉત્તમ સ્વાદનો સંગમ થાય છે.',
      para1:
        'SHIVAYA CAFE & 360° BOXCRICKET સરગાસણ, ગાંધીનગરમાં 360° બોક્સ ક્રિકેટ ગ્રાઉન્ડ અને ૨૪ કલાક ખુલ્લા કાફેને એકસાથે લાવે છે. મેચ અને ભોજન વચ્ચે પસંદગી કરવાને બદલે ખેલાડીઓ અને મહેમાનો એક જ પ્રીમિયમ સ્થળનો આનંદ માણે છે.',
      para2:
        'તમે સ્પર્ધાત્મક ટીમ ક્રિકેટ માટે આર્ટિફિશિયલ ટર્ફ પર ઉતરો કે અમારા કાફે કિચનમાંથી ડાઇન-ઇન, ટેકઅવે અથવા ડિલિવરી માટે આવો, શિવાયા દરેક સમયે મિત્રો, પરિવાર અને ગ્રુપ્સના સ્વાગત માટે તૈયાર છે.',
      cafeServicesTitle: 'કાફે સેવાઓ',
      cafeServicesDesc: 'ડાઇન-ઇન · ટેકઅવે · ડિલિવરી',
      alwaysOpenTitle: 'સતત ખુલ્લું',
      gandhinagarTitle: 'ગાંધીનગર',
      gandhinagarDesc: 'સરગાસણ, ૩૮૨૪૨૧',
    },
    cricket: {
      kicker: '360° બોક્સ ક્રિકેટ અનુભવ',
      heading: '360° ફ્લડલાઇટ ટર્ફ. અવિરત રમત માટે નિર્મિત.',
      description:
        'સરગાસણ, ગાંધીનગરમાં ૨૪ કલાક ખુલ્લું. દિવસના સેશન હોય કે રાત્રિની ફ્લડલાઇટ્સ નીચેની મેચ, સમયની મર્યાદા વિના રમો.',
      bannerSub: 'આર્ટિફિશિયલ ટર્ફ · 360° બંધ નેટિંગ',
      bannerTitle: 'હાઈ-ઇન્ટેન્સિટી ટીમ મેચ અને ગ્રુપ સેશન્સ માટે ખાસ તૈયાર.',
      bannerBadge: 'સરગાસણ 360° એરેના',
      cardTitle: '૨૪ કલાક ક્રિકેટ ડેસ્ટિનેશન',
      cardDesc:
        'વહેલી સવારની પ્રેક્ટિસ હોય, સાંજની કોર્પોરેટ ટુર્નામેન્ટ હોય કે મિત્રો સાથે મોડી રાતની મેચ, શિવાયા ચોવીસ કલાક ખુલ્લું રહે છે.',
      hoursLabel: 'કાર્યકારી સમય',
      inquiryLabel: 'સીધો સંપર્ક',
      bookingKicker: 'સ્લોટ પૂછપરછ ઇન્ટરફેસ',
      bookingTitle: 'તમારા 360° બોક્સ ક્રિકેટ સેશન માટે વિનંતી કરો',
      bookingSub:
        'તમારા ગ્રુપ માટે બુકિંગ પૂછપરછ તૈયાર કરવા નીચે તમારો પસંદગીનો સમય દાખલ કરો.',
      disclaimerTitle: 'વ્યવસાય દ્વારા સીધી પુષ્ટિ જરૂરી',
      disclaimerText:
        'આ એક ડેમોન્સ્ટ્રેશન બુકિંગ વિનંતી ઇન્ટરફેસ છે, જેમાં લાઇવ સ્લોટ ઉપલબ્ધતા સિસ્ટમ જોડાયેલ નથી. દર અને સ્લોટની પુષ્ટિ શિવાયા કાફે અને 360° બોક્સ ક્રિકેટ દ્વારા ફોન અથવા WhatsApp પર સીધી કરવામાં આવશે.',
      callForSlot: 'સ્લોટ પુષ્ટિ માટે કૉલ કરો',
      messageWhatsapp: 'WhatsApp પર મેસેજ કરો',
      openChat: 'ચેટ ખોલો',
      formNameLabel: 'ગ્રાહકનું નામ',
      formNamePlaceholder: 'તમારું પૂરું નામ લખો',
      formMobileLabel: 'મોબાઇલ નંબર',
      formMobilePlaceholder: '+91 98XXX XXXXX',
      formDateLabel: 'બુકિંગ તારીખ',
      formPlayersLabel: 'ખેલાડીઓની સંખ્યા',
      formSlotLabel: 'પસંદગીનો સમય સ્લોટ',
      formMessageLabel: 'વધારાનો સંદેશ (વૈકલ્પિક)',
      formMessagePlaceholder:
        'ગ્રુપની સંખ્યા, સમયગાળો અથવા કાફે નાસ્તાની વિગતો જણાવો...',
      submitBtn: 'ક્રિકેટ બુકિંગ વિનંતી મોકલો',
      timeSlots: [
        'વહેલી સવાર (05:00 AM – 09:00 AM)',
        'સવાર (09:00 AM – 12:00 PM)',
        'બપોર (12:00 PM – 04:00 PM)',
        'સાંજ (04:00 PM – 08:00 PM)',
        'પ્રાઇમ નાઇટ (08:00 PM – 12:00 AM)',
        'મોડી રાત (12:00 AM – 05:00 AM)',
      ],
      errName: 'કૃપા કરીને તમારું પૂરું નામ લખો.',
      errMobile: 'કૃપા કરીને માન્ય ૧૦-અંકનો મોબાઇલ નંબર દાખલ કરો.',
      errDate: 'કૃપા કરીને પસંદગીની બુકિંગ તારીખ પસંદ કરો.',
      errPlayers: 'કૃપા કરીને ૨ થી ૪૦ વચ્ચે ખેલાડીઓની સંખ્યા દાખલ કરો.',
      prepTitle: 'બુકિંગ વિનંતી તૈયાર છે',
      prepSubtitle:
        'તમારી વિગતો તૈયાર છે. સ્લોટ કન્ફર્મ કરવા માટે સીધા WhatsApp પર મોકલો અથવા સ્થળ પર કૉલ કરો.',
      prepDate: 'વિનંતી કરેલ તારીખ',
      prepWindow: 'પસંદગીનો સમય',
      prepPlayers: 'ખેલાડીઓની સંખ્યા',
      prepMessage: 'વધારાનો સંદેશ',
      sendWhatsapp: 'WhatsApp પર વિનંતી મોકલો',
      callVenue: 'સ્થળ પર કૉલ કરો',
      editDetails: 'વિગતો સુધારો',
    },
    menu: {
      kicker: 'શિવાયા કાફે ડિજિટલ મેનુ',
      heading: 'નવ ખાસ કેટેગરી. શ્રેષ્ઠ સ્વાદની ખાતરી.',
      syncBtn: 'મેનુ શીટ સિંક કરો',
      requestLiveMenu: 'લાઇવ મેનુ મંગાવો',
      allCategories: 'બધી કેટેગરી',
      itemsUnit: 'આઇટમ્સ',
      menuSheetLabel: 'મેનુ શીટ',
      pendingPrefix: '',
      pendingSuffix:
        'ની ચોક્કસ વાનગીઓ અને કિંમતો માત્ર સત્તાવાર મેનુ શીટ પરથી જ લેવામાં આવે છે અને અહીં અંદાજિત કરવામાં આવતી નથી.',
      addFromSheet: '+ મેનુ શીટમાંથી ઉમેરો',
      askCounter: 'કાઉન્ટર પર પૂછો',
      categories: {
        'Tea & Snacks': {
          label: 'ચા અને નાસ્તો',
          summary: 'તાજી કુલ્હડ ચા, કોફી અને ક્રિસ્પી કાફે નાસ્તો.',
        },
        Maggi: {
          label: 'મેગી',
          summary: 'ગરમાગરમ મસાલા અને કાફે-સ્ટાઇલ મેગી.',
        },
        Sandwich: {
          label: 'સેન્ડવિચ',
          summary: 'ટ્રિપલ-ડેકર ગ્રિલ્ડ અને ટોસ્ટેડ કાફે સેન્ડવિચ.',
        },
        Burger: {
          label: 'બર્ગર',
          summary: 'તાજા ટોસ્ટેડ બ્રિઓશ બનમાં ક્રિસ્પી બર્ગર.',
        },
        Pasta: {
          label: 'પાસ્તા',
          summary: 'ક્રીમી પિંક, વ્હાઇટ અને હર્બ પેને પાસ્તા બાઉલ્સ.',
        },
        Pizza: {
          label: 'પિઝા',
          summary: 'સોલો કે ગ્રુપ ડાઇનિંગ માટે તાજા સ્ટોન-બેક્ડ પિઝા.',
        },
        Desi: {
          label: 'દેશી',
          summary: 'મોડી રાત અને મેચ પછીની ભૂખ માટે દેશી સ્વાદ.',
        },
        Combos: {
          label: 'કોમ્બોઝ',
          summary: 'ગ્રુપ અને વ્યક્તિગત મીલ પેરિંગ કોમ્બો.',
        },
        Extras: {
          label: 'એક્સ્ટ્રા',
          summary: 'ક્રિસ્પી ફ્રાઈસ, ડિપ્સ અને વધારાના એડ-ઓન્સ.',
        },
      },
      modalTitle: 'સત્તાવાર મેનુ શીટ સિંક',
      modalSub:
        'મૂળ મેનુ ઈમેજ અપલોડ કરીને બાજુમાં જુઓ અને ચોક્કસ કિંમતો સાથેની આઇટમ્સ ડિજિટલ મેનુમાં ઉમેરો.',
      uploadStep: '૧. મૂળ મેનુ શીટ ઈમેજ ઉમેરો',
      uploadLabel: 'મેનુ શીટ JPG/PNG/WebP પસંદ કરો',
      uploadNote: 'માત્ર લોકલ વ્યૂ માટે — મૂળ આર્ટવર્ક યથાવત રહે છે',
      addStep: '૨. ચકાસાયેલ આઇટમ અને ચોક્કસ કિંમત ઉમેરો',
      fieldCategory: 'કેટેગરી',
      fieldName: 'ચોક્કસ આઇટમનું નામ',
      fieldNamePlaceholder: 'મેનુ શીટમાં લખ્યા મુજબ',
      fieldPrice: 'કિંમત (સિંગલ હોય તો)',
      fieldPricePlaceholder: 'દા.ત. ₹120',
      fieldVariants: 'અથવા વેરિઅન્ટ્સ (વૈકલ્પિક)',
      fieldVariantsPlaceholder: 'Regular: ₹120, Large: ₹180',
      fieldDesc: 'વર્ણન (જો મેનુમાં આપેલ હોય તો જ)',
      fieldDescPlaceholder: 'ન હોય તો ખાલી રાખો',
      errEmptyName: 'મેનુ શીટ મુજબ આઇટમનું ચોક્કસ નામ લખો.',
      errEmptyPrice: 'મેનુ શીટ મુજબ ચોક્કસ કિંમત અથવા વેરિઅન્ટ કિંમત દાખલ કરો.',
      addItemBtn: 'ચકાસાયેલ મેનુ આઇટમ ઉમેરો',
      loadedItems: 'ઉમેરેલી આઇટમ્સ',
      clearAll: 'બધું સાફ કરો',
      whatsappMenuInquiry:
        'નમસ્તે SHIVAYA CAFE & 360° BOXCRICKET, કૃપા કરીને તમારું નવું કાફે ફૂડ મેનુ મોકલો.',
    },
    cafeAndGallery: {
      cafeKicker: 'શિવાયા કાફે અનુભવ',
      cafeHeading: 'ટેરેસ લાઉન્જ અને ઇન્ડોર સીટિંગ. ૨૪ કલાક ખુલ્લું.',
      cafeDesc:
        'ટર્ફ તરફ દેખાતા ઓપન-એર ટેરેસ પર વોર્મ પેન્ડન્ટ લાઇટ્સ નીચે આરામ કરો, અથવા અમારા આધુનિક રિંગ-લિટ લાઉન્જમાં બેસો. તાજી કુલ્હડ ચા-કોફીથી લઈને પિઝા, પાસ્તા, મેગી, સેન્ડવિચ અને બર્ગર સુધી શિવાયા ૨૪ કલાક ડાઇન-ઇન, ટેકઅવે અને ડિલિવરી આપે છે.',
      dineIn: 'ડાઇન-ઇન',
      takeaway: 'ટેકઅવે',
      delivery: 'ડિલિવરી',
      available: 'ઉપલબ્ધ',
      hours24: '૨૪ કલાક',
      galleryKicker: 'સ્થળ અને ક્યુલિનરી ગેલેરી',
      galleryHeading: 'શિવાયાના દરેક ખૂણા અને કિચનની ઝલક',
      gallerySub:
        'અસલ ટર્ફ, ટેરેસ અને ઇન્ડોર કાફેની તસવીરો સાથે અમારી મેનુ કેટેગરીની ખાસ ફૂડ ફોટોગ્રાફી.',
      tabAll: 'બધું',
      tabCricket: '360° બોક્સ ક્રિકેટ',
      tabCafe: 'કાફે અને લાઉન્જ',
      tabFood: 'ફૂડ ગેલેરી',
      closePreviewAria: 'ઇમેજ પ્રીવ્યૂ બંધ કરો',
      prevImageAria: 'પાછલી ઇમેજ',
      nextImageAria: 'આગલી ઇમેજ',
      items: {
        'cricket-night-aerial': {
          title: '360° સર્ક્યુલર ફ્લડલાઇટ એરેના',
          subtitle: 'અસલ સ્થળ ફોટો · સરગાસણ ટર્ફ અને રૂફટોપ વ્યૂ',
        },
        'cricket-night-gameplay': {
          title: 'ફ્લડલાઇટ્સ નીચે નાઇટ મેચ',
          subtitle: 'અસલ સ્થળ ફોટો · લાઇવ બેટિંગ અને બોલિંગ',
        },
        'cricket-day-pitch': {
          title: 'દિવસનું આર્ટિફિશિયલ ટર્ફ',
          subtitle: 'અસલ સ્થળ ફોટો · સંપૂર્ણ ઓવરહેડ સેફ્ટી નેટ',
        },
        'cricket-net-view': {
          title: 'પેરિમીટર નેટ અને ફ્લડલાઇટ્સ',
          subtitle: 'અસલ સ્થળ ફોટો · સાંજના ગ્રુપ સેશન્સ',
        },
        'cricket-dual-turf-cafe': {
          title: 'ટર્ફ સાઇડ કાફે લાઉન્જ',
          subtitle: 'અસલ સ્થળ ફોટો · ગ્રાઉન્ડ અને કાફે એકસાથે',
        },
        'cricket-day-skyline': {
          title: 'ક્રીઝ પરથી સ્કાયલાઇન વ્યૂ',
          subtitle: 'અસલ સ્થળ ફોટો · દિવસનું 360° ગ્રાઉન્ડ',
        },
        'cafe-terrace-lounge': {
          title: 'રૂફટોપ ટેરેસ સીટિંગ',
          subtitle: 'અસલ સ્થળ ફોટો · ઓપન-એર ઇવનિંગ ડાઇનિંગ',
        },
        'cafe-terrace-angle': {
          title: 'પર્ગોલા અને પેન્ડન્ટ લાઇટ્સ',
          subtitle: 'અસલ સ્થળ ફોટો · વોર્મ નાઇટ એમ્બિયન્સ',
        },
        'cafe-indoor-seating': {
          title: 'ઇન્ડોર કાફે લાઉન્જ',
          subtitle: 'અસલ સ્થળ ફોટો · આધુનિક રિંગ-લિટ ઇન્ટિરિયર',
        },
        'cafe-espresso-bar': {
          title: 'કાઉન્ટર પર તાજું બ્રૂ',
          subtitle: 'અસલ સ્થળ ફોટો · એસ્પ્રેસો અને કુલ્હડ બાર',
        },
        'cafe-tealogy-brand': {
          title: 'Tealogy કાફે પાર્ટનર આર્ટવર્ક',
          subtitle: 'સરગાસણ તારાપુર સર્વિસ રોડ',
        },
        'venue-hub-signage': {
          title: 'ક્રિકેટિંગ હબ સાઇનેજ',
          subtitle: 'અપલોડ કરેલ ગ્રાઉન્ડ બેનર સંદર્ભ',
        },
        'food-artisan-pizza': {
          title: 'સ્ટોન-બેક્ડ ચીઝ પિઝા',
          subtitle: 'ફૂડ ગેલેરી · મેલ્ટેડ મોઝેરેલા અને તાજા તુલસી',
        },
        'food-burger-fries': {
          title: 'ક્રિસ્પી ડબલ બર્ગર અને ફ્રાઈસ',
          subtitle: 'ફૂડ ગેલેરી · બ્રિઓશ બન અને ગોલ્ડન ફ્રાઈસ',
        },
        'food-maggi-chai': {
          title: 'મસાલા મેગી અને કુલ્હડ ચા',
          subtitle: 'ફૂડ ગેલેરી · મેચ પછીની મનપસંદ પસંદગી',
        },
        'food-pasta-sandwich': {
          title: 'પિંક-સોસ પાસ્તા અને ક્લબ સેન્ડવિચ',
          subtitle: 'ફૂડ ગેલેરી · ક્રીમી પેને અને ગ્રિલ્ડ ટોસ્ટ',
        },
        'food-table-spread': {
          title: 'ફુલ સ્ક્વોડ શેરિંગ પ્લેટર',
          subtitle: 'ફૂડ ગેલેરી · પિઝા, બર્ગર અને સાઇડ્સ',
        },
        'food-cafe-feast': {
          title: 'પાસ્તા, સેન્ડવિચ અને ચા સ્પ્રેડ',
          subtitle: 'ફૂડ ગેલેરી · ઓલ-ડે અને લેટ-નાઇટ ડાઇનિંગ',
        },
      },
    },
    reviews: {
      kicker: 'ચકાસાયેલ ગૂગલ પ્રોફાઇલ',
      basedOnPrefix: 'અમારી ચકાસાયેલ ગૂગલ મેપ્સ લિસ્ટિંગ પર',
      reviewsWord: 'ગૂગલ રિવ્યુઝ',
      basedOnSuffix: 'ના આધારે —',
      viewReviewsBtn: 'ગૂગલ રિવ્યુઝ જુઓ',
      card1Kicker: 'ગૂગલ મેપ્સ પ્રોફાઇલ · કાફે અને ક્રિકેટ ગ્રાઉન્ડ',
      card1Title: 'રમત અને ભોજન બંને માટે શ્રેષ્ઠ રેટિંગ',
      card1Desc:
        'સરગાસણ અને ગાંધીનગરના મુલાકાતીઓના ૧૪૪ જાહેર ગૂગલ રિવ્યુઝમાં 4.7 / 5 રેટિંગ.',
      card1Foot: 'મહેમાનોના અસલ પ્રતિભાવો સીધા ગૂગલ મેપ્સ પર વાંચો.',
      card2Kicker: 'સૂચિબદ્ધ સેવાઓ · ગૂગલ બિઝનેસ પ્રોફાઇલ',
      card2Title: '૨૪ કલાકની સુવિધા',
      card2Desc:
        'દૈનિક ૨૪ કલાક ખુલ્લા 360° બોક્સ ક્રિકેટ સાથે ડાઇન-ઇન, ટેકઅવે અને ડિલિવરી માટે ચકાસાયેલ લિસ્ટિંગ.',
      card2Foot: 'તારાપુર સર્વિસ રોડ · સરગાસણ, ગાંધીનગર',
      exploreTitle: 'તમામ ૧૪૪ જાહેર રિવ્યુઝ જુઓ',
      exploreDesc:
        'અમે ક્યારેય બનાવટી ગ્રાહક નામો કે રિવ્યુઝ ઉમેરતા નથી. અસલ ફોટા અને રેટિંગ્સ સીધા ગૂગલ મેપ્સ પર જુઓ.',
      openMapsBtn: 'ગૂગલ મેપ્સ ખોલો',
    },
    contact: {
      kicker: 'મુલાકાત અને સંપર્ક',
      heading: 'સરગાસણ, ગાંધીનગરમાં શિવાયાની મુલાકાત લો.',
      destinationLabel: 'સ્થળ',
      categoryValue: 'કાફે અને ક્રિકેટ ગ્રાઉન્ડ',
      addressLabel: 'સરનામું',
      phoneLabel: 'ફોન અને પૂછપરછ',
      hoursLabel: 'કાર્યકારી સમય',
      hoursListingNote: '૨૪ કલાક ખુલ્લું (ગૂગલ મેપ્સ લિસ્ટિંગ મુજબ)',
      instagramLabel: 'ઇન્સ્ટાગ્રામ',
      getDirections: 'દિશા મેળવો',
      callNow: 'કૉલ કરો',
      whatsappBtn: 'WhatsApp',
      instagramBtn: 'ઇન્સ્ટાગ્રામ',
      mapHeaderText: 'તારાપુર સર્વિસ રોડ · સરગાસણ, ગાંધીનગર',
      openMapsApp: 'મેપ્સ એપ ખોલો',
      googleProfile: 'Google પ્રોફાઇલ',
      footerTagline: 'કાફે અને ક્રિકેટ ગ્રાઉન્ડ · ૨૪ કલાક ખુલ્લું · સરગાસણ, ગાંધીનગર, ગુજરાત 382421',
    },
  },

  hi: {
    nav: {
      home: 'होम',
      about: 'हमारे बारे में',
      boxCricket: 'बॉक्स क्रिकेट',
      cafe: 'कैफे',
      menu: 'मेनू',
      gallery: 'गैलरी',
      reviews: 'रिव्यूज़',
      contact: 'संपर्क',
      bookNow: 'बुक करें',
      bookBoxCricket: 'बॉक्स क्रिकेट बुक करें',
      callPrefix: 'कॉल करें',
      openMenuAria: 'नेविगेशन मेनू खोलें',
      closeMenuAria: 'नेविगेशन मेनू बंद करें',
      languageAria: 'वेबसाइट की भाषा चुनें',
    },
    hero: {
      locationTag: 'सरगासन, गांधीनगर',
      hoursTag: '24 घंटे खुला',
      headlineLine1: 'खेलें. खाएं.',
      headlineHighlight: 'दोहराएं.',
      subheading: 'शिवाया में 360° बॉक्स क्रिकेट और बेहतरीन स्वाद का शानदार अनुभव लें।',
      ctaCricket: 'बॉक्स क्रिकेट बुक करें',
      ctaMenu: 'कैफे मेनू देखें',
      statRating: 'गूगल रेटिंग',
      statReviews: 'गूगल रिव्यूज़',
      statAvailability: 'उपलब्धता',
      statLocation: 'स्थान',
      sargasan: 'सरगासन',
      googleProfile: 'Google प्रोफ़ाइल',
    },
    dual: {
      kicker: 'दो अनुभव · एक मंज़िल',
      heading: 'ऊर्जावान क्रिकेट और सुकून भरे डाइनिंग दोनों के लिए समान रूप से निर्मित।',
      description:
        'चाहे आपकी टीम देर रात बॉक्स क्रिकेट मैच के लिए आए या ताज़ा कैफे व्यंजनों का आनंद लेने रुके, शिवाया में दोनों अनुभव साथ-साथ मिलते हैं।',
      cricketKicker: '01. 360° बॉक्स क्रिकेट',
      cricketTitle: 'मैदान में उतरें।',
      cricketDesc:
        'तेज़ रफ्तार टीम मैचों, दोस्तों के साथ दोस्ताना मुकाबलों और चमकदार फ्लडलाइट्स के नीचे आर्टिफिशियल टर्फ पर ग्रुप क्रिकेट के लिए तैयार।',
      cricketTags: ['क्रिकेट ग्राउंड', 'आर्टिफिशियल टर्फ', 'टीम मैच', 'दोस्त और ग्रुप एक्टिविटीज़'],
      cricketCta: 'बॉक्स क्रिकेट देखें',
      cafeKicker: '02. शिवाया कैफे',
      cafeTitle: 'बेहतरीन स्वाद. यादगार पल.',
      cafeDesc:
        'रोमांचक पारी के बाद तरोताज़ा हों या हमारे कैफे मेनू से डाइन-इन, टेकअवे और डिलीवरी के साथ 24 घंटे स्वादिष्ट भोजन का आनंद लें।',
      cafeTags: ['पिज़्ज़ा और बर्गर', 'सैंडविच और पास्ता', 'मैगी और देसी', 'चाय और स्नैक्स'],
      cafeCta: 'हमारा मेनू देखें',
    },
    about: {
      kicker: 'SHIVAYA के बारे में',
      heading: 'जहाँ खेल और बेहतरीन स्वाद का संगम होता है।',
      para1:
        'SHIVAYA CAFE & 360° BOXCRICKET सरगासन, गांधीनगर में 360° बॉक्स क्रिकेट ग्राउंड और 24 घंटे खुले कैफे को एक साथ लाता है। मैच और खाने के बीच चुनने के बजाय, खिलाड़ी और मेहमान एक ही प्रीमियम डेस्टिनेशन का आनंद लेते हैं।',
      para2:
        'चाहे आप प्रतिस्पर्धी टीम क्रिकेट के लिए आर्टिफिशियल टर्फ पर उतरें या हमारे कैफे किचन से डाइन-इन, टेकअवे या डिलीवरी के लिए आएं, शिवाया हर समय दोस्तों, परिवारों और ग्रुप्स के स्वागत के लिए तैयार है।',
      cafeServicesTitle: 'कैफे सेवाएं',
      cafeServicesDesc: 'डाइन-इन · टेकअवे · डिलीवरी',
      alwaysOpenTitle: 'हमेशा खुला',
      gandhinagarTitle: 'गांधीनगर',
      gandhinagarDesc: 'सरगासन, 382421',
    },
    cricket: {
      kicker: '360° बॉक्स क्रिकेट अनुभव',
      heading: '360° फ्लडलाइट टर्फ. बिना रुकावट खेल के लिए निर्मित।',
      description:
        'सरगासन, गांधीनगर में 24 घंटे खुला। दिन के सेशन हों या रात की फ्लडलाइट्स के नीचे मैच, बिना समय की पाबंदी के खेलें।',
      bannerSub: 'आर्टिफिशियल टर्फ · 360° बंद नेटिंग',
      bannerTitle: 'हाई-इंटेंसिटी टीम मैचों और ग्रुप सेशन के लिए विशेष रूप से डिज़ाइन किया गया।',
      bannerBadge: 'सरगासन 360° एरीना',
      cardTitle: '24 घंटे का क्रिकेट डेस्टिनेशन',
      cardDesc:
        'सुबह का अभ्यास हो, शाम का कॉर्पोरेट टूर्नामेंट हो या दोस्तों के साथ देर रात का मैच, शिवाया 24 घंटे खुला रहता है।',
      hoursLabel: 'खुलने का समय',
      inquiryLabel: 'सीधा संपर्क',
      bookingKicker: 'स्लॉट पूछताछ इंटरफ़ेस',
      bookingTitle: 'अपने 360° बॉक्स क्रिकेट सेशन का अनुरोध करें',
      bookingSub:
        'अपने ग्रुप के लिए बुकिंग पूछताछ तैयार करने हेतु नीचे अपना पसंदीदा समय चुनें।',
      disclaimerTitle: 'व्यवसाय द्वारा सीधी पुष्टि आवश्यक',
      disclaimerText:
        'यह एक डेमो बुकिंग अनुरोध इंटरफ़ेस है जिससे कोई लाइव स्लॉट उपलब्धता सिस्टम जुड़ा नहीं है। शुल्क और स्लॉट की पुष्टि शिवाया कैफे और 360° बॉक्स क्रिकेट द्वारा फोन या WhatsApp पर सीधे की जाएगी।',
      callForSlot: 'स्लॉट पुष्टि के लिए कॉल करें',
      messageWhatsapp: 'WhatsApp पर संदेश भेजें',
      openChat: 'चैट खोलें',
      formNameLabel: 'ग्राहक का नाम',
      formNamePlaceholder: 'अपना पूरा नाम लिखें',
      formMobileLabel: 'मोबाइल नंबर',
      formMobilePlaceholder: '+91 98XXX XXXXX',
      formDateLabel: 'बुकिंग की तारीख',
      formPlayersLabel: 'खिलाड़ियों की संख्या',
      formSlotLabel: 'पसंदीदा समय स्लॉट',
      formMessageLabel: 'अतिरिक्त संदेश (वैकल्पिक)',
      formMessagePlaceholder:
        'ग्रुप का आकार, अवधि या कैफे रिफ्रेशमेंट से जुड़ी जानकारी लिखें...',
      submitBtn: 'क्रिकेट बुकिंग अनुरोध भेजें',
      timeSlots: [
        'सुबह जल्दी (05:00 AM – 09:00 AM)',
        'सुबह (09:00 AM – 12:00 PM)',
        'दोपहर (12:00 PM – 04:00 PM)',
        'शाम (04:00 PM – 08:00 PM)',
        'प्राइम नाइट (08:00 PM – 12:00 AM)',
        'देर रात (12:00 AM – 05:00 AM)',
      ],
      errName: 'कृपया अपना पूरा नाम दर्ज करें।',
      errMobile: 'कृपया एक मान्य 10-अंकीय मोबाइल नंबर दर्ज करें।',
      errDate: 'कृपया अपनी पसंदीदा बुकिंग तारीख चुनें।',
      errPlayers: 'कृपया 2 से 40 के बीच खिलाड़ियों की संख्या दर्ज करें।',
      prepTitle: 'बुकिंग अनुरोध तैयार है',
      prepSubtitle:
        'आपका विवरण तैयार है। स्लॉट कन्फर्म करने के लिए इसे सीधे WhatsApp पर भेजें या वेन्यू पर कॉल करें।',
      prepDate: 'अनुरोधित तारीख',
      prepWindow: 'पसंदीदा समय',
      prepPlayers: 'खिलाड़ियों की संख्या',
      prepMessage: 'अतिरिक्त संदेश',
      sendWhatsapp: 'WhatsApp पर अनुरोध भेजें',
      callVenue: 'वेन्यू पर कॉल करें',
      editDetails: 'विवरण संपादित करें',
    },
    menu: {
      kicker: 'शिवाया कैफे डिजिटल मेनू',
      heading: 'नौ चुनिंदा श्रेणियाँ. बेहतरीन स्वाद.',
      syncBtn: 'मेनू शीट सिंक करें',
      requestLiveMenu: 'लाइव मेनू मांगें',
      allCategories: 'सभी श्रेणियाँ',
      itemsUnit: 'आइटम',
      menuSheetLabel: 'मेनू शीट',
      pendingPrefix: '',
      pendingSuffix:
        'के सटीक व्यंजन और कीमतें केवल आधिकारिक मेनू शीट से ही ली जाती हैं और यहाँ अनुमानित नहीं की जातीं।',
      addFromSheet: '+ मेनू शीट से जोड़ें',
      askCounter: 'काउंटर पर पूछें',
      categories: {
        'Tea & Snacks': {
          label: 'चाय और स्नैक्स',
          summary: 'ताज़ा कुल्हड़ चाय, कॉफ़ी और कुरकुरे कैफे स्नैक्स।',
        },
        Maggi: {
          label: 'मैगी',
          summary: 'गरमागरम मसाला और कैफे-स्टाइल मैगी व्यंजन।',
        },
        Sandwich: {
          label: 'सैंडविच',
          summary: 'ट्रिपल-डेकर ग्रिल्ड और टोस्टेड कैफे सैंडविच।',
        },
        Burger: {
          label: 'बर्गर',
          summary: 'ताज़े टोस्टेड ब्रियोश बन में क्रिस्पी बर्गर।',
        },
        Pasta: {
          label: 'पास्ता',
          summary: 'क्रीमी पिंक, व्हाइट और हर्ब पेने पास्ता बाउल्स।',
        },
        Pizza: {
          label: 'पिज़्ज़ा',
          summary: 'अकेले या ग्रुप के लिए ताज़ा स्टोन-बेक्ड पिज़्ज़ा।',
        },
        Desi: {
          label: 'देसी',
          summary: 'देर रात और मैच के बाद की भूख के लिए देसी स्वाद।',
        },
        Combos: {
          label: 'कॉम्बो',
          summary: 'ग्रुप और व्यक्तिगत मील पेयरिंग कॉम्बो।',
        },
        Extras: {
          label: 'एक्स्ट्रा',
          summary: 'क्रिस्पी फ्राइज़, डिप्स और अतिरिक्त ऐड-ऑन।',
        },
      },
      modalTitle: 'आधिकारिक मेनू शीट सिंक',
      modalSub:
        'मूल मेनू इमेज अपलोड करके साथ में देखें और सटीक कीमतों वाले व्यंजन डिजिटल मेनू में जोड़ें।',
      uploadStep: '1. मूल मेनू शीट इमेज जोड़ें',
      uploadLabel: 'मेनू शीट JPG/PNG/WebP चुनें',
      uploadNote: 'केवल लोकल देखने के लिए — मूल आर्टवर्क सुरक्षित रहता है',
      addStep: '2. सत्यापित आइटम और सटीक कीमत जोड़ें',
      fieldCategory: 'श्रेणी',
      fieldName: 'सटीक आइटम का नाम',
      fieldNamePlaceholder: 'जैसा मेनू शीट पर लिखा है',
      fieldPrice: 'कीमत (यदि एक ही हो)',
      fieldPricePlaceholder: 'जैसे ₹120',
      fieldVariants: 'या वैरिएंट्स (वैकल्पिक)',
      fieldVariantsPlaceholder: 'Regular: ₹120, Large: ₹180',
      fieldDesc: 'विवरण (केवल यदि मेनू पर लिखा हो)',
      fieldDescPlaceholder: 'न होने पर खाली छोड़ें',
      errEmptyName: 'मेनू शीट के अनुसार आइटम का सटीक नाम दर्ज करें।',
      errEmptyPrice: 'मेनू शीट के अनुसार सटीक कीमत या वैरिएंट कीमत दर्ज करें।',
      addItemBtn: 'सत्यापित मेनू आइटम जोड़ें',
      loadedItems: 'जोड़े गए आइटम',
      clearAll: 'सभी हटाएं',
      whatsappMenuInquiry:
        'नमस्ते SHIVAYA CAFE & 360° BOXCRICKET, कृपया अपना ताज़ा कैफे फूड मेनू साझा करें।',
    },
    cafeAndGallery: {
      cafeKicker: 'शिवाया कैफे अनुभव',
      cafeHeading: 'टेरेस लाउंज और इनडोर सीटिंग. 24 घंटे खुला।',
      cafeDesc:
        'टर्फ की ओर खुलने वाले टेरेस पर गर्म पेंडेंट लाइट्स के नीचे आराम करें, या हमारे आधुनिक रिंग-लिट इनडोर लाउंज में बैठें। ताज़ा कुल्हड़ चाय और कॉफ़ी से लेकर पिज़्ज़ा, पास्ता, मैगी, सैंडविच और बर्गर तक, शिवाया 24 घंटे डाइन-इन, टेकअवे और डिलीवरी प्रदान करता है।',
      dineIn: 'डाइन-इन',
      takeaway: 'टेकअवे',
      delivery: 'डिलीवरी',
      available: 'उपलब्ध',
      hours24: '24 घंटे',
      galleryKicker: 'वेन्यू और क्युलिनरी गैलरी',
      galleryHeading: 'शिवाया के हर कोने और किचन की झलक',
      gallerySub:
        'असली टर्फ, टेरेस और इनडोर कैफे फ़ोटोग्राफ़ी के साथ हमारी मेनू श्रेणियों की चुनिंदा फ़ूड फ़ोटोग्राफ़ी।',
      tabAll: 'सभी',
      tabCricket: '360° बॉक्स क्रिकेट',
      tabCafe: 'कैफे और लाउंज',
      tabFood: 'फ़ूड गैलरी',
      closePreviewAria: 'इमेज प्रीव्यू बंद करें',
      prevImageAria: 'पिछली इमेज',
      nextImageAria: 'अगली इमेज',
      items: {
        'cricket-night-aerial': {
          title: '360° सर्कुलर फ्लडलाइट एरीना',
          subtitle: 'असली वेन्यू फ़ोटो · सरगासन टर्फ और रूफटॉप दृश्य',
        },
        'cricket-night-gameplay': {
          title: 'फ्लडलाइट्स के नीचे नाइट मैच',
          subtitle: 'असली वेन्यू फ़ोटो · लाइव बैटिंग और बॉलिंग',
        },
        'cricket-day-pitch': {
          title: 'दिन का आर्टिफिशियल टर्फ',
          subtitle: 'असली वेन्यू फ़ोटो · पूर्ण ओवरहेड सेफ्टी नेट',
        },
        'cricket-net-view': {
          title: 'पेरिमीटर नेट और फ्लडलाइट्स',
          subtitle: 'असली वेन्यू फ़ोटो · शाम के ग्रुप सेशन',
        },
        'cricket-dual-turf-cafe': {
          title: 'टर्फ साइड कैफे लाउंज',
          subtitle: 'असली वेन्यू फ़ोटो · ग्राउंड और कैफे एक साथ',
        },
        'cricket-day-skyline': {
          title: 'क्रीज़ से स्काईलाइन दृश्य',
          subtitle: 'असली वेन्यू फ़ोटो · दिन का 360° ग्राउंड',
        },
        'cafe-terrace-lounge': {
          title: 'रूफटॉप टेरेस सीटिंग',
          subtitle: 'असली वेन्यू फ़ोटो · ओपन-एयर शाम की डाइनिंग',
        },
        'cafe-terrace-angle': {
          title: 'पर्गोला और पेंडेंट लाइट्स',
          subtitle: 'असली वेन्यू फ़ोटो · गर्म रात्रि वातावरण',
        },
        'cafe-indoor-seating': {
          title: 'इनडोर कैफे लाउंज',
          subtitle: 'असली वेन्यू फ़ोटो · आधुनिक रिंग-लिट इंटीरियर',
        },
        'cafe-espresso-bar': {
          title: 'काउंटर पर ताज़ा ब्रू',
          subtitle: 'असली वेन्यू फ़ोटो · एस्प्रेसो और कुल्हड़ बार',
        },
        'cafe-tealogy-brand': {
          title: 'Tealogy कैफे पार्टनर आर्टवर्क',
          subtitle: 'सरगासन तारापुर सर्विस रोड',
        },
        'venue-hub-signage': {
          title: 'क्रिकेटिंग हब साइनेज',
          subtitle: 'अपलोड किया गया ग्राउंड बैनर संदर्भ',
        },
        'food-artisan-pizza': {
          title: 'स्टोन-बेक्ड चीज़ पिज़्ज़ा',
          subtitle: 'फ़ूड गैलरी · पिघला हुआ मोज़ेरेला और ताज़ा तुलसी',
        },
        'food-burger-fries': {
          title: 'क्रिस्पी डबल बर्गर और फ्राइज़',
          subtitle: 'फ़ूड गैलरी · ब्रियोश बन और गोल्डन फ्राइज़',
        },
        'food-maggi-chai': {
          title: 'मसाला मैगी और कुल्हड़ चाय',
          subtitle: 'फ़ूड गैलरी · मैच के बाद की पसंदीदा पसंद',
        },
        'food-pasta-sandwich': {
          title: 'पिंक-सॉस पास्ता और क्लब सैंडविच',
          subtitle: 'फ़ूड गैलरी · क्रीमी पेने और ग्रिल्ड टोस्ट',
        },
        'food-table-spread': {
          title: 'फुल स्क्वॉड शेयरिंग प्लैटर',
          subtitle: 'फ़ूड गैलरी · पिज़्ज़ा, बर्गर और साइड्स',
        },
        'food-cafe-feast': {
          title: 'पास्ता, सैंडविच और चाय स्प्रेड',
          subtitle: 'फ़ूड गैलरी · ऑल-डे और लेट-नाइट डाइनिंग',
        },
      },
    },
    reviews: {
      kicker: 'सत्यापित गूगल प्रोफ़ाइल',
      basedOnPrefix: 'हमारी सत्यापित गूगल मैप्स लिस्टिंग पर',
      reviewsWord: 'गूगल रिव्यूज़',
      basedOnSuffix: 'के आधार पर —',
      viewReviewsBtn: 'गूगल रिव्यूज़ देखें',
      card1Kicker: 'गूगल मैप्स प्रोफ़ाइल · कैफे और क्रिकेट ग्राउंड',
      card1Title: 'खेल और डाइनिंग के लिए शीर्ष रेटिंग',
      card1Desc:
        'सरगासन और गांधीनगर के आगंतुकों की 144 सार्वजनिक गूगल समीक्षाओं में 4.7 / 5 रेटिंग।',
      card1Foot: 'गूगल मैप्स पर सीधे मेहमानों की वास्तविक प्रतिक्रिया पढ़ें।',
      card2Kicker: 'सूचीबद्ध सेवाएं · गूगल बिज़नेस प्रोफ़ाइल',
      card2Title: '24 घंटे की सुविधा',
      card2Desc:
        'प्रतिदिन 24 घंटे खुले 360° बॉक्स क्रिकेट के साथ डाइन-इन, टेकअवे और डिलीवरी के लिए सत्यापित लिस्टिंग।',
      card2Foot: 'तारापुर सर्विस रोड · सरगासन, गांधीनगर',
      exploreTitle: 'सभी 144 सार्वजनिक रिव्यूज़ देखें',
      exploreDesc:
        'हम कभी भी नकली ग्राहक नाम या रिव्यूज़ नहीं बनाते। सत्यापित फ़ोटो और रेटिंग सीधे गूगल मैप्स पर देखें।',
      openMapsBtn: 'गूगल मैप्स खोलें',
    },
    contact: {
      kicker: 'पधारें और जुड़ें',
      heading: 'सरगासन, गांधीनगर में शिवाया आएं।',
      destinationLabel: 'गंतव्य',
      categoryValue: 'कैफे और क्रिकेट ग्राउंड',
      addressLabel: 'पता',
      phoneLabel: 'फ़ोन और पूछताछ',
      hoursLabel: 'खुलने का समय',
      hoursListingNote: '24 घंटे खुला (गूगल मैप्स लिस्टिंग)',
      instagramLabel: 'इंस्टाग्राम',
      getDirections: 'दिशा-निर्देश पाएं',
      callNow: 'कॉल करें',
      whatsappBtn: 'WhatsApp',
      instagramBtn: 'इंस्टाग्राम',
      mapHeaderText: 'तारापुर सर्विस रोड · सरगासन, गांधीनगर',
      openMapsApp: 'मैप्स ऐप खोलें',
      googleProfile: 'Google प्रोफ़ाइल',
      footerTagline: 'कैफे और क्रिकेट ग्राउंड · 24 घंटे खुला · सरगासन, गांधीनगर, गुजरात 382421',
    },
  },
};
