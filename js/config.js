/**
 * ============================================================================
 * MAKKAR PG — CENTRAL BUSINESS CONFIGURATION
 * ============================================================================
 * Updated with authentic Makkar PG room & washroom photographs + Interactive
 * 3D Virtual Tour hotspots. Edit this file anytime to update phone numbers,
 * WhatsApp, address, room tariffs, availability, dining menu, or social links.
 * ============================================================================
 */

window.MAKKAR_CONFIG = {
  brand: {
    name: "Makkar PG",
    tagline: "Comfortable Living. A Place to Call Home.",
    locationShort: "Chandigarh – Mohali",
    regionFull: "Chandigarh – Mohali, Punjab, India",
    announcements: [
      "Comfortable Living in Chandigarh & Mohali.",
      "Explore Our New Interactive 3D Room Tour — Walk Inside Before You Visit.",
      "Admissions Open — Enquire Today for Current Room Availability."
    ]
  },

  contact: {
    phoneDisplay: "+91 98XXX XXXXX",
    phoneHref: "tel:+919800000000",
    whatsappNumber: "919800000000",
    email: "enquiry@makkarpg.com",
    address: "Sector / Phase [Update Exact House & Sector No.], Chandigarh – Mohali, Punjab",
    googleMapsLink: "https://maps.google.com/?q=Chandigarh+Mohali+Punjab",
    googleMapsEmbedUrl: "https://www.google.com/maps?q=Chandigarh,Punjab&output=embed",
    googleReviewsUrl: ""
  },

  hero: {
    availabilityBadge: "Admissions Open — Enquire for Availability",
    mainImage: {
      src: "assets/images/rooms/sage-twin-study.jpg",
      alt: "Makkar PG Sage Twin-Sharing Bedroom with study desk, marble floors, and warm lighting"
    },
    secondaryImage: {
      src: "assets/images/rooms/sage-twin-wardrobe.jpg",
      alt: "Makkar PG full-height built-in wooden wardrobe with mirror and twin beds"
    }
  },

  /**
   * INTERACTIVE 3D VIRTUAL TOUR SCENES (Powered by actual Makkar PG photos)
   */
  tour3d: {
    scenes: [
      {
        id: "study-view",
        shortTitle: "Sage Twin · Study",
        title: "Sage Twin Suite — Study & Window View",
        subtitle: "Drag to pan in 3D, zoom in, or click hotspots to walk through the room.",
        badge: "Twin Sharing",
        image: "assets/images/rooms/sage-twin-study.jpg",
        hotspots: [
          {
            type: "walk",
            x: 82,
            y: 36,
            label: "Turn to Wardrobe & Mirror",
            targetSceneId: "wardrobe-view"
          },
          {
            type: "info",
            x: 86,
            y: 63,
            label: "Study Desk & Lamp",
            detail: "Dedicated wooden study table with ergonomic mesh chair and warm desk lamp for late-night study or remote work."
          },
          {
            type: "walk",
            x: 42,
            y: 66,
            label: "Bedside & Curtains View",
            targetSceneId: "nightstand-view"
          },
          {
            type: "info",
            x: 24,
            y: 44,
            label: "Full-Length Drapes & Daylight",
            detail: "Layered sheer and blackout curtains let in soft natural daylight while ensuring restful sleep."
          }
        ]
      },
      {
        id: "wardrobe-view",
        shortTitle: "Sage Twin · Wardrobe",
        title: "Sage Twin Suite — Full-Height Wardrobe & Mirror",
        subtitle: "Spacious built-in wooden storage with dedicated drawers and full-length dressing mirror.",
        badge: "Storage View",
        image: "assets/images/rooms/sage-twin-wardrobe.jpg",
        hotspots: [
          {
            type: "info",
            x: 74,
            y: 48,
            label: "Built-In Wardrobe & Mirror",
            detail: "Floor-to-ceiling wooden almirah with upper loft cabinets, lockable doors, bottom drawers, and integrated full-length mirror."
          },
          {
            type: "walk",
            x: 26,
            y: 52,
            label: "Back to Study & Window View",
            targetSceneId: "study-view"
          },
          {
            type: "walk",
            x: 56,
            y: 78,
            label: "Step into Modern Washroom",
            targetSceneId: "washroom-view"
          }
        ]
      },
      {
        id: "nightstand-view",
        shortTitle: "Sage Twin · Beds",
        title: "Sage Twin Suite — Twin Beds & Nightstand",
        subtitle: "Marble flooring with woven jute rug, warm bedside lamp, and ceiling fan.",
        badge: "Twin Sharing",
        image: "assets/images/rooms/sage-twin-nightstand.jpg",
        hotspots: [
          {
            type: "info",
            x: 48,
            y: 62,
            label: "Shared Nightstand & Lamp",
            detail: "Convenient wooden bedside table with drawer storage and warm ambient table lamp between both beds."
          },
          {
            type: "walk",
            x: 78,
            y: 62,
            label: "Explore Chandelier Suite",
            targetSceneId: "chandelier-view"
          },
          {
            type: "walk",
            x: 24,
            y: 68,
            label: "Turn to Study Corner",
            targetSceneId: "study-view"
          }
        ]
      },
      {
        id: "chandelier-view",
        shortTitle: "Chandelier Suite",
        title: "Warm Modern Shared Suite",
        subtitle: "Spacious shared bedroom with chandelier lighting, ceiling fan, and tall double-door wardrobe.",
        badge: "Shared Room",
        image: "assets/images/rooms/shared-chandelier-room.jpg",
        hotspots: [
          {
            type: "info",
            x: 16,
            y: 44,
            label: "Tall Double-Door Almirah",
            detail: "Spacious lockable double-door wardrobe with luggage top space for comfortable long-term stays."
          },
          {
            type: "info",
            x: 63,
            y: 16,
            label: "Chandelier & Ceiling Fan",
            detail: "Warm multi-lamp chandelier paired with a modern ceiling fan and soft wall sconces."
          },
          {
            type: "walk",
            x: 84,
            y: 66,
            label: "Inspect Modern Washroom",
            targetSceneId: "washroom-view"
          },
          {
            type: "walk",
            x: 46,
            y: 78,
            label: "Return to Sage Twin Suite",
            targetSceneId: "study-view"
          }
        ]
      },
      {
        id: "washroom-view",
        shortTitle: "Modern Washroom",
        title: "Warm, Tidy Attached Washroom",
        subtitle: "Clean marble-floored washroom with electric geyser, shower, pedestal basin, and vanity mirror.",
        badge: "Washroom",
        image: "assets/images/facilities/modern-bathroom.jpg",
        hotspots: [
          {
            type: "info",
            x: 56,
            y: 28,
            label: "Electric Geyser & Shower",
            detail: "Wall-mounted water heater (geyser) and overhead shower for comfortable hot-water mornings year-round."
          },
          {
            type: "info",
            x: 72,
            y: 62,
            label: "Pedestal Basin & Vanity Light",
            detail: "Clean porcelain washbasin with illuminated vanity mirror and towel ring."
          },
          {
            type: "walk",
            x: 24,
            y: 56,
            label: "Return to Sage Twin Suite",
            targetSceneId: "study-view"
          }
        ]
      }
    ]
  },

  /**
   * ROOM CATEGORIES (Featuring real Makkar PG photographs)
   */
  rooms: [
    {
      id: "double",
      category: "Double Sharing — Sage Suite",
      filterKey: "double",
      occupancy: "2 Residents · Twin-Sharing Room",
      priceLabel: "₹ [Monthly Tariff on Enquiry]",
      availabilityLabel: "Availability: Enquire Today",
      description:
        "Bright marble-floored twin room featuring two dark-wood beds, a dedicated study desk with lamp, full-height wooden wardrobe with mirror, and layered drapes.",
      facilities: [
        "Two Comfortable Beds",
        "Full-Height Wardrobe & Mirror",
        "Dedicated Study Desk & Chair",
        "High-Speed Wi-Fi",
        "Attached Modern Washroom",
        "RO Drinking Water"
      ],
      images: [
        "assets/images/rooms/sage-twin-study.jpg",
        "assets/images/rooms/sage-twin-wardrobe.jpg",
        "assets/images/rooms/sage-twin-nightstand.jpg"
      ]
    },
    {
      id: "shared-suite",
      category: "Spacious Shared Suite",
      filterKey: "triple",
      occupancy: "2–3 Residents · Shared Suite",
      priceLabel: "₹ [Monthly Tariff on Enquiry]",
      availabilityLabel: "Availability: Enquire Today",
      description:
        "Generously proportioned shared accommodation with warm chandelier and sconce lighting, marble floors, tall lockable almirah, and fresh ventilation.",
      facilities: [
        "Spacious Bed Layout",
        "Tall Lockable Almirah",
        "Chandelier & Ceiling Fan",
        "High-Speed Wi-Fi",
        "Geyser-Equipped Washroom",
        "Meals Option (Configurable)"
      ],
      images: [
        "assets/images/rooms/shared-chandelier-room.jpg",
        "assets/images/facilities/modern-bathroom.jpg"
      ]
    },
    {
      id: "single",
      category: "Single Occupancy",
      filterKey: "single",
      occupancy: "1 Resident · Private Room",
      priceLabel: "₹ [Monthly Tariff on Enquiry]",
      availabilityLabel: "Availability: Enquire Today",
      description:
        "Private, quiet accommodation tailored for working professionals and students who prefer personal study space, full storage, and calm residential living.",
      facilities: [
        "Private Room Setup",
        "Study Desk & Warm Lamp",
        "Wardrobe & Mirror",
        "High-Speed Wi-Fi",
        "RO Drinking Water",
        "Clean Washroom"
      ],
      images: [
        "assets/images/rooms/sage-twin-wardrobe.jpg",
        "assets/images/rooms/sage-twin-study.jpg"
      ]
    },
    {
      id: "other",
      category: "Other Available Accommodation",
      filterKey: "other",
      occupancy: "Flexible / Custom Room Options",
      priceLabel: "₹ [Custom Tariff on Enquiry]",
      availabilityLabel: "Subject to Current Vacancy",
      description:
        "Additional room configurations or short-notice stays may be available depending on current occupancy. Connect with management for tailored options.",
      facilities: [
        "Flexible Occupancy",
        "High-Speed Wi-Fi",
        "RO Drinking Water",
        "Geyser & Modern Washroom",
        "Common Area Access",
        "Visit Before Booking"
      ],
      images: [
        "assets/images/rooms/sage-twin-nightstand.jpg",
        "assets/images/facilities/modern-bathroom.jpg"
      ]
    }
  ],

  /**
   * FOOD & WEEKLY MENU (Configurable)
   */
  food: {
    mealNote:
      "Freshly prepared home-style meals in a clean dining space. Exact meal inclusions, timings, and vegetarian/custom dietary plans are confirmed during enquiry.",
    weeklyMenu: {
      Monday: {
        Breakfast: "Stuffed Aloo / Gobhi Paratha, Curd & Tea (Configurable)",
        Lunch: "Dal Tadka, Seasonal Sabzi, Steamed Rice & Phulka",
        Dinner: "Rajma Masala, Jeera Rice, Roti & Fresh Salad"
      },
      Tuesday: {
        Breakfast: "Poha / Besan Chilla with Mint Chutney & Tea",
        Lunch: "Chana Masala, Aloo Jeera, Rice & Roti",
        Dinner: "Mix Veg, Yellow Dal, Phulka & Pickle"
      },
      Wednesday: {
        Breakfast: "Aloo Puri / Sandwich & Hot Beverage",
        Lunch: "Kadhi Pakora, Steamed Rice & Roti",
        Dinner: "Paneer / Seasonal Curry, Dal, Roti & Salad"
      },
      Thursday: {
        Breakfast: "Plain Paratha / Upma, Curd & Tea",
        Lunch: "Black Dal, Aloo Gobi, Rice & Phulka",
        Dinner: "Chole, Jeera Rice, Roti & Onion Salad"
      },
      Friday: {
        Breakfast: "Paneer / Mix Veg Paratha & Tea",
        Lunch: "Dal Fry, Seasonal Greens, Rice & Roti",
        Dinner: "Matar Paneer / Veg Pulao, Raita & Phulka"
      },
      Saturday: {
        Breakfast: "Idli / Poha or Toast & Tea",
        Lunch: "Khichdi / Dal Tadka, Aloo Chokha & Curd",
        Dinner: "Special Seasonal Thali (Configurable)"
      },
      Sunday: {
        Breakfast: "Chole Bhature / Masala Dosa (Weekend Special)",
        Lunch: "Light Home-Style Dal, Rice & Salad",
        Dinner: "Comfort North Indian Dinner & Sweet Dish"
      }
    }
  },

  /**
   * FACILITIES — Confirmed Core Essentials vs. Room/Plan Specific
   */
  facilities: {
    confirmed: [
      { icon: "bi-wifi", title: "High-Speed Wi-Fi", desc: "Reliable wireless connectivity for remote work, classes, and streaming." },
      { icon: "bi-droplet-half", title: "RO Purified Drinking Water", desc: "Clean, filtered drinking water accessible on the premises." },
      { icon: "bi-water", title: "Regular Water & Geyser", desc: "Consistent water supply with electric geysers in washrooms." },
      { icon: "bi-stars", title: "Clean Modern Washrooms", desc: "Marble-floored, well-maintained washrooms with vanity mirrors." },
      { icon: "bi-house-heart", title: "Comfortable Beds", desc: "Supportive wooden beds with clean, airy room layouts." },
      { icon: "bi-archive", title: "Full-Height Wardrobes", desc: "Spacious built-in wooden wardrobes and almirahs with mirror." },
      { icon: "bi-laptop", title: "Study Desk & Lighting", desc: "Dedicated study tables with ergonomic seating and warm lamps." },
      { icon: "bi-cup-hot", title: "Food & Dining Space", desc: "Hygienic kitchen and clean dining area for daily meals." }
    ],
    optional: [
      { icon: "bi-basket", title: "Laundry Service", status: "Available / Configurable", desc: "Washing machine access or laundry support — confirm plan details." },
      { icon: "bi-lightning-charge", title: "Power Backup", status: "Subject to Plan", desc: "Backup support details confirmed during property walkthrough." },
      { icon: "bi-p-circle", title: "Two-Wheeler / Car Parking", status: "Subject to Availability", desc: "Designated parking slots checked upon enquiry." },
      { icon: "bi-shield-check", title: "Security & House Support", status: "Confirmed on Visit", desc: "Entry protocols and management support explained directly during tour." }
    ]
  },

  /**
   * PHOTO GALLERY (Real Makkar PG Photos Featured First)
   */
  gallery: [
    {
      src: "assets/images/rooms/sage-twin-study.jpg",
      category: "rooms",
      label: "Rooms",
      caption: "Sage Twin Suite — Study desk, twin beds, marble flooring & layered curtains"
    },
    {
      src: "assets/images/rooms/sage-twin-wardrobe.jpg",
      category: "rooms",
      label: "Rooms",
      caption: "Sage Twin Suite — Full-height built-in wooden wardrobe with full-length mirror"
    },
    {
      src: "assets/images/rooms/sage-twin-nightstand.jpg",
      category: "rooms",
      label: "Rooms",
      caption: "Sage Twin Suite — Shared bedside nightstand, warm lamp & jute rug"
    },
    {
      src: "assets/images/rooms/shared-chandelier-room.jpg",
      category: "rooms",
      label: "Rooms",
      caption: "Warm Shared Suite — Chandelier lighting, tall almirah & spacious beds"
    },
    {
      src: "assets/images/facilities/modern-bathroom.jpg",
      category: "facilities",
      label: "Facilities",
      caption: "Modern Washroom — Electric geyser, shower, marble floor & vanity mirror"
    },
    {
      src: "https://images.unsplash.com/photo-1567337710282-00832b415979?w=1000&q=80",
      category: "food",
      label: "Food (Sample)",
      caption: "Home-style Indian meal (replace with kitchen photo)"
    },
    {
      src: "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=1200&q=80",
      category: "dining",
      label: "Dining (Sample)",
      caption: "Clean dining area (replace with actual dining photo)"
    },
    {
      src: "https://images.unsplash.com/photo-1721932423849-e9033192b190?w=1400&q=80",
      category: "common",
      label: "Common Areas (Sample)",
      caption: "Shared lounge (replace with actual common area photo)"
    },
    {
      src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1400&q=80",
      category: "exterior",
      label: "Exterior (Sample)",
      caption: "Property exterior (replace with actual building photo)"
    }
  ],

  neighbourhood: [
    {
      title: "Colleges & Universities",
      detail: "Convenient access to major Chandigarh & Mohali educational campuses (exact distance shared with property address)."
    },
    {
      title: "Offices & IT / Business Hubs",
      detail: "Well positioned for professionals commuting to Mohali IT Park, Sector business centres, and Chandigarh commercial hubs."
    },
    {
      title: "Daily Markets & Essentials",
      detail: "Easy reach to neighbourhood grocery stores, pharmacies, banks, and sector markets."
    },
    {
      title: "Cafes, Restaurants & Transit",
      detail: "Connected to main sector roads, local eateries, auto/cab stands, and inter-city bus routes."
    }
  ],

  testimonials: [
    {
      attribute: "Cleanliness & Hygiene",
      quote: "Verified resident feedback on daily housekeeping, dining hygiene, and room upkeep will appear here once connected to Google Reviews.",
      author: "Verified Resident Review Slot",
      role: "Configurable via js/config.js"
    },
    {
      attribute: "Food & Comfort",
      quote: "Authentic resident experiences regarding home-style meals, Wi-Fi reliability, and peaceful living are published here from verified stays.",
      author: "Verified Resident Review Slot",
      role: "Configurable via js/config.js"
    },
    {
      attribute: "Management & Location",
      quote: "Honest reviews from students and working professionals in Chandigarh–Mohali can be linked directly to your Google Business Profile.",
      author: "Verified Resident Review Slot",
      role: "Configurable via js/config.js"
    }
  ],

  social: {
    instagram: { url: "https://instagram.com/", handle: "@makkarpg (Configure URL)" },
    youtube: { url: "https://youtube.com/", handle: "Makkar PG Channel (Configure URL)" },
    facebook: { url: "https://facebook.com/", handle: "Makkar PG Page (Configure URL)" },
    threads: { url: "https://threads.net/", handle: "@makkarpg (Configure URL)" },
    twitter: { url: "https://x.com/", handle: "@makkarpg (Configure URL)" }
  },

  faqs: [
    {
      q: "Where is Makkar PG located?",
      a: "Makkar PG serves students and working professionals in the Chandigarh – Mohali region, Punjab. Contact management via WhatsApp or phone for the exact house number, sector/phase landmark, and Google Maps pin."
    },
    {
      q: "What room-sharing options are available?",
      a: "We offer Single Occupancy, Double Sharing, Triple Sharing, and additional flexible room options subject to current vacancy."
    },
    {
      q: "What are the monthly charges?",
      a: "Monthly tariff depends on the chosen room category (Single, Double, or Triple sharing) and meal/amenity plan. Please reach out via the enquiry form or WhatsApp for current transparent pricing."
    },
    {
      q: "Are meals included?",
      a: "Freshly prepared meals (breakfast, lunch, and dinner) are available in our clean dining space. Exact meal inclusions and dietary options are confirmed at the time of booking."
    },
    {
      q: "Is Wi-Fi available?",
      a: "Yes, high-speed Wi-Fi is provided for residents to support remote work, online classes, and daily browsing."
    },
    {
      q: "Is RO drinking water available?",
      a: "Yes, RO purified drinking water is available on the premises alongside regular water supply."
    },
    {
      q: "What facilities are provided?",
      a: "Core essentials include comfortable beds, full-height wardrobes with mirror, study desks, modern geyser-equipped washrooms, RO water, high-speed Wi-Fi, common areas, and dining facilities."
    },
    {
      q: "Can I visit the property before booking?",
      a: "Yes, you can explore our 3D Virtual Tour online right now and schedule an in-person walkthrough before confirming."
    },
    {
      q: "What is the booking process?",
      a: "Send an enquiry via our website or WhatsApp with your preferred room type and move-in date, schedule a visit, and complete verification and booking formalities directly with management."
    },
    {
      q: "How can I contact the management?",
      a: "You can reach Makkar PG management directly via the WhatsApp enquiry button, click-to-call phone number, email, or the contact form on this website."
    }
  ]
};
