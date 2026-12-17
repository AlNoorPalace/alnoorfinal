// Five search landing pages for the Parrys hotel (Al Noor Residency, Parrys Corner).
// Each page has its own wording, so they are not copies of one another. Only facts the hotel
// has given us or that its photos show are used; travel times are approximate figures from
// the hotel's own notes, not a live route check.

export interface LandingPhoto {
  src: string;
  alt: string;
}

export interface LandingSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface LandingPage {
  slug: string;
  eyebrow: string;
  h1: string;
  tagline: string;
  intro: string;
  hero: LandingPhoto;
  /** The photos for this page, hero first. */
  photos: LandingPhoto[];
  sections: LandingSection[];
  faqs: { q: string; a: string }[];
  /** Used in the FAQ and intro when the live price is known. */
  keywords: string[];
}

export const PARRYS_ADDRESS = "2nd Floor, 221/222, NSC Bose Road, Parry's Corner, George Town, Chennai, Tamil Nadu 600001";

export const PARRYS_NEARBY: { name: string; detail: string }[] = [
  { name: "Fort St. George Museum", detail: "about 8 min" },
  { name: "Marina Beach", detail: "about 9 min" },
  { name: "Chennai Central railway station", detail: "about 12 min" },
  { name: "Government Museum, Chennai", detail: "about 17 min" },
];

const P = (file: string, alt: string): LandingPhoto => ({ src: `/img/parrys/${file}.webp`, alt });

const PHOTO = {
  workDesk: P("room-double-work-desk", "Al Noor Residency room in Parrys Corner with a double bed, work desk, tea tray and air conditioner"),
  teaTray: P("tea-coffee-tray", "Tea and coffee tray with electric kettle, cups and bottled water on the room desk"),
  reception: P("reception-lounge", "Reception and lounge seating at Al Noor Residency Business Class Hotel"),
  wideRoom: P("room-wide-double-ac", "Wide air-conditioned double room at Al Noor Residency, Parrys Corner"),
  bedFront: P("room-double-bed-front", "Double bed with bedside tables and a telephone"),
  bathroom: P("bathroom-marble-tiles", "Clean attached bathroom with marble-look tiles and a hand shower"),
  tvUnit: P("room-double-tv-unit", "Double room with a television unit and a bedside table"),
  corridor: P("corridor-room-207", "Hotel corridor with key-card door locks and CCTV"),
  entrance: P("hotel-entrance-street", "Street view of the Al Noor Residency rooms board on NSC Bose Road, Parrys Corner"),
  tvDesk: P("room-double-tv-desk", "Double room with a wall-mounted television, desk and curtains"),
  waterHeater: P("bathroom-water-heater", "Attached bathroom with a water heater and shower mixer"),
  doubleSingle: P("room-double-and-single-bed", "Room with a double bed and an extra single bed, wardrobe and air conditioner"),
  extraBed: P("room-double-extra-bed", "Room with a double bed and a second single bed for a third guest"),
};

export const LANDING_PAGES: LandingPage[] = [
  {
    slug: "business-class-hotels-in-parrys-corner-chennai",
    eyebrow: "Parrys Corner, Chennai",
    h1: "Business class hotel in Parrys Corner, Chennai",
    tagline: "A work-ready room in the middle of Chennai's trading district.",
    intro:
      "Al Noor Residency Business Class Hotel is on the second floor at 221/222, NSC Bose Road, in the commercial heart of George Town. If your day is meetings, markets or a train from Chennai Central, you can be at your desk in the room and out of the door within minutes.",
    hero: PHOTO.workDesk,
    photos: [PHOTO.workDesk, PHOTO.teaTray, PHOTO.reception],
    keywords: ["business class hotel parrys corner", "business stay in chennai", "hotel in parrys corner"],
    sections: [
      {
        heading: "Set up for a working stay",
        paragraphs: [
          "Every room has a proper desk with a mirror, a chair and power sockets within reach, so a laptop and phone can charge while you work. The air conditioner keeps the room cool through the busy season and a television is mounted on the wall for the evenings.",
        ],
        bullets: [
          "Work desk with chair and power sockets",
          "Tea and coffee tray with an electric kettle and bottled water",
          "Air-conditioned rooms with a wardrobe",
          "Attached bathroom with hot water",
        ],
      },
      {
        heading: "Calm and secure",
        paragraphs: [
          "Rooms open with key cards, and the corridors are covered by CCTV. At reception there is lounge seating, which is handy when a colleague or client calls in before you head out.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is there a work desk in the rooms?",
        a: "Yes. The rooms have a desk with a chair and nearby power sockets, plus a tea and coffee tray with an electric kettle.",
      },
      {
        q: "Where is the hotel exactly?",
        a: `${PARRYS_ADDRESS}. The rooms are on the second floor, above the shops on NSC Bose Road.`,
      },
      {
        q: "How do I pay?",
        a: "Book online and pay at the hotel when you arrive. You can cancel online with your booking reference until your stay begins.",
      },
    ],
  },
  {
    slug: "budget-hotels-in-parrys-corner-chennai",
    eyebrow: "Parrys Corner, Chennai",
    h1: "Budget hotel in Parrys Corner, Chennai",
    tagline: "A clean, comfortable room without paying for extras you won't use.",
    intro:
      "You don't need a big-hotel bill to sleep well in Chennai. Al Noor Residency in Parrys Corner keeps it simple: a clean room, a comfortable double bed, air conditioning and hot water, in a location that works for the railway station, the markets and the city's sights.",
    hero: PHOTO.wideRoom,
    photos: [PHOTO.wideRoom, PHOTO.bathroom],
    keywords: ["budget hotel parrys corner", "cheap hotel parrys chennai", "budget stay chennai central"],
    sections: [
      {
        heading: "What your room includes",
        bullets: [
          "Air-conditioned room with a double bed and fresh linen",
          "Television, a telephone and a wardrobe",
          "Tea and coffee tray with an electric kettle, and bottled water",
          "Attached bathroom with hot water and towels",
        ],
      },
      {
        heading: "Pay at the hotel, change your mind for free",
        paragraphs: [
          "There is nothing to pay online. Reserve your room, and pay when you arrive. If your plans change, you can cancel online with your booking reference any time until your stay begins.",
        ],
      },
      {
        heading: "Easy to get around from here",
        paragraphs: [
          "Parrys Corner is one of Chennai's busiest crossroads, so buses, autos and the metro are close by. Chennai Central railway station is about 12 minutes away, and Marina Beach about 9 minutes (approximate times; traffic varies).",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a room cost?",
        a: "Rates depend on the room and the dates. The live price for your dates is shown when you choose your dates on the hotel page, and you pay at the hotel.",
      },
      {
        q: "What is included in the room?",
        a: "Air conditioning, a television, a wardrobe, a tea and coffee tray with bottled water, and an attached bathroom with hot water.",
      },
      {
        q: "Can I cancel my booking?",
        a: "Yes. Use your booking reference and phone number on the Manage booking page to cancel any time before your stay begins.",
      },
    ],
  },
  {
    slug: "budget-friendly-hotels-near-madras-high-court-chennai",
    eyebrow: "George Town, Chennai",
    h1: "Budget-friendly hotel near Madras High Court, Chennai",
    tagline: "Stay close to the courts, and close to everything else in George Town.",
    intro:
      "Coming to Chennai for a hearing, a filing or to support a case? Al Noor Residency is in George Town, on NSC Bose Road in Parrys Corner, in the same part of the city as the Madras High Court. You can rest properly the night before and not worry about the morning traffic across the city.",
    hero: PHOTO.tvUnit,
    photos: [PHOTO.tvUnit, PHOTO.corridor, PHOTO.entrance],
    keywords: ["hotels near madras high court", "budget friendly hotels high court chennai", "stay near high court"],
    sections: [
      {
        heading: "How to find us",
        paragraphs: [
          "The hotel's rooms are on the second floor at 221/222, NSC Bose Road, above the shops. From the street, look up for the tall black \"ROOMS\" board with the Al Noor Residency name, and the banner listing the room types. If you cannot find it, call the hotel and the team will guide you.",
        ],
      },
      {
        heading: "A quiet room after a long day",
        paragraphs: [
          "Rooms are air-conditioned and have a double bed, a television and a wardrobe, with an attached bathroom and hot water. Doors open with key cards and the corridors have CCTV, so you can leave your things and your papers with some peace of mind.",
        ],
      },
      {
        heading: "Planning around the court",
        paragraphs: [
          "Book your room, pay at the hotel, and cancel online until your stay begins if the hearing is postponed. For anything unusual, call the hotel on the number at the top of this page and the team will help.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is the hotel close to the Madras High Court?",
        a: "Yes. It is in George Town, on NSC Bose Road in Parrys Corner, in the same area of Chennai as the High Court. Please check the exact route in Google Maps for your day.",
      },
      {
        q: "What if my hearing is postponed?",
        a: "You can cancel online with your booking reference and phone number at any time before your stay begins.",
      },
      {
        q: "Where do I enter the hotel?",
        a: "Look for the \"ROOMS\" board with the Al Noor Residency name on NSC Bose Road. The rooms are on the second floor. If you cannot find it, call the hotel and the team will guide you.",
      },
    ],
  },
  {
    slug: "couple-friendly-hotels-in-egmore",
    eyebrow: "Near Egmore, Chennai",
    h1: "Couple-friendly hotel near Egmore, Chennai",
    tagline: "A private double room, a short drive from Egmore.",
    intro:
      "Visiting Chennai together? Al Noor Residency in Parrys Corner is a short drive from Egmore and has comfortable double rooms with their own bathroom, a key-card lock on the door and a bed that is made fresh for your arrival.",
    hero: PHOTO.tvDesk,
    photos: [PHOTO.tvDesk, PHOTO.bedFront, PHOTO.waterHeater],
    keywords: ["couple friendly hotels egmore", "hotels near egmore chennai", "couple stay chennai"],
    sections: [
      {
        heading: "Your own space",
        bullets: [
          "Double bed with bedside tables and a telephone",
          "Air conditioning, a wall-mounted television and curtains for privacy",
          "Attached bathroom with a water heater and shower",
          "Key-card door lock, with CCTV in the corridors",
        ],
      },
      {
        heading: "Easy to reach from Egmore and the station",
        paragraphs: [
          "Chennai Central railway station is about 12 minutes from the hotel and Marina Beach about 9 minutes (approximate times; traffic varies). The Government Museum is about 17 minutes away, and the Fort St. George Museum about 8 minutes.",
        ],
      },
      {
        heading: "Booking",
        paragraphs: [
          "Choose your dates on the hotel page, reserve, and pay when you arrive. Hotels in India ask every guest for a valid photo ID at check-in, so please carry one each. Call the hotel if you have any questions before you travel.",
        ],
      },
    ],
    faqs: [
      {
        q: "How far is the hotel from Egmore?",
        a: "It is a short drive across central Chennai. Check your exact route and timing in Google Maps, as traffic changes through the day.",
      },
      {
        q: "What should we bring at check-in?",
        a: "A valid photo ID for every guest. If you have a question about check-in, call the hotel before you travel.",
      },
      {
        q: "Is the room private?",
        a: "Yes. Each room has its own attached bathroom and a key-card lock on the door.",
      },
    ],
  },
  {
    slug: "hotels-in-mannady-chennai",
    eyebrow: "Mannady & George Town, Chennai",
    h1: "Hotels in Mannady, Chennai",
    tagline: "Stay next to Mannady's wholesale streets, and sleep well.",
    intro:
      "Mannady is the old wholesale quarter of George Town, full of traders, shops and early mornings. Al Noor Residency is on NSC Bose Road in Parrys Corner, in the same neighbourhood, so you can finish at the market and be back in your room in a few minutes.",
    hero: PHOTO.doubleSingle,
    photos: [PHOTO.doubleSingle, PHOTO.extraBed],
    keywords: ["hotels in mannady", "hotel rooms in mannady chennai", "stay near mannady"],
    sections: [
      {
        heading: "Rooms for you and your colleague or family",
        paragraphs: [
          "Some rooms have a double bed with an extra single bed, so a third person can share without paying for a second room. Rooms are air-conditioned with a wardrobe, a desk and an attached bathroom with hot water.",
        ],
      },
      {
        heading: "Built around a trader's day",
        paragraphs: [
          "Bring your purchase lists, spread them out on the desk, and have a hot tea from the tray in your room. There is lounge seating at reception while you wait for a supplier or a ride.",
        ],
      },
      {
        heading: "Beyond the market",
        paragraphs: [
          "When the day is done, Marina Beach is about 9 minutes away, the Fort St. George Museum about 8 minutes, and Chennai Central railway station about 12 minutes (approximate times; traffic varies).",
        ],
      },
    ],
    faqs: [
      {
        q: "Is the hotel in Mannady?",
        a: "It is on NSC Bose Road in Parrys Corner, in George Town, in the same neighbourhood as Mannady and a few minutes from it. Check the exact route in Google Maps.",
      },
      {
        q: "Can three people share a room?",
        a: "Some rooms have a double bed and an extra single bed. Call the hotel to confirm which room suits your group.",
      },
      {
        q: "Do I pay online?",
        a: "No. You reserve online and pay at the hotel when you arrive.",
      },
    ],
  },
  // ---- Second set of five pages ("Al Noor path page" document)
  {
    slug: "hotels-near-high-court",
    eyebrow: "Near the High Court, Chennai",
    h1: "Hotels near High Court, Chennai",
    tagline: "A comfortable room close to the Madras High Court and the High Court metro.",
    intro:
      "Al Noor Residency is on NSC Bose Road in Parrys Corner, close to the Madras High Court and the High Court metro station. Whether you are in Chennai for a hearing, a meeting or a short visit, you can rest in an air-conditioned room and keep the next day's travel short.",
    hero: PHOTO.extraBed,
    photos: [PHOTO.extraBed, PHOTO.entrance, PHOTO.corridor],
    keywords: ["hotels near high court", "hotels near high court metro station"],
    sections: [
      {
        heading: "Easy to get to, easy to leave",
        paragraphs: [
          "The hotel is a short ride from the High Court metro station and from Chennai Central railway station, about 12 minutes by the hotel's estimate (approximate; traffic varies). Parrys Corner's buses and autos are close by too.",
        ],
        bullets: [
          "Close to the Madras High Court and the High Court metro station",
          "Staff on hand at any hour for late arrivals and early departures",
          "Air-conditioned rooms with an attached bathroom and hot water",
          "Tea and coffee tray with an electric kettle in the room",
        ],
      },
      {
        heading: "Rooms for one, two or three",
        paragraphs: [
          "Choose a double room, or a room with a double bed and an extra single bed if you are travelling with a colleague or family member. Rooms have a wardrobe, a television and a work desk.",
        ],
      },
      {
        heading: "How to find us",
        paragraphs: [
          "Our rooms are on the second floor at 221/222, NSC Bose Road, above the shops. Look up from the street for the tall black \"ROOMS\" board with the Al Noor Residency name. If you cannot find it, call or WhatsApp us and the team will guide you.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is the hotel near the High Court metro station?",
        a: "Yes. Al Noor Residency is in Parrys Corner, close to the High Court metro station and the Madras High Court. Check your exact route in Google Maps, as walking and travel times vary.",
      },
      {
        q: "Can I check in late or leave early?",
        a: "The team is available at all hours. Tell us your arrival or departure time when you book, or message us on WhatsApp, so we can plan for you.",
      },
      {
        q: "How do I pay?",
        a: "Reserve online and pay at the hotel on arrival. You can cancel online with your booking reference until your stay begins.",
      },
    ],
  },
  {
    slug: "affordable-3-star-hotels-in-chennai",
    eyebrow: "Parrys Corner, Chennai",
    h1: "Comfortable, affordable hotel in Chennai",
    tagline: "Clean rooms and a central location, without a big-hotel bill.",
    intro:
      "Al Noor Residency Business Class Hotel in Parrys Corner offers clean, comfortable rooms at budget-friendly rates, close to Chennai's business centres, metro and railway station. It suits families, business travellers and anyone who wants a central base.",
    hero: PHOTO.reception,
    photos: [PHOTO.reception, PHOTO.doubleSingle, PHOTO.teaTray],
    keywords: ["affordable hotels in chennai", "business class hotel parrys"],
    sections: [
      {
        heading: "What you get",
        bullets: [
          "Reception and lounge seating, with staff on hand",
          "Clean air-conditioned rooms with a wardrobe and television",
          "Attached bathroom with hot water and towels",
          "Tea and coffee tray with bottled water in the room",
        ],
      },
      {
        heading: "Made for families and for work",
        paragraphs: [
          "Some rooms have a double bed with an extra single bed, so three people can share. A desk and chair in the room make it easy to answer emails or go through papers before a meeting.",
        ],
      },
      {
        heading: "Central, with easy connections",
        paragraphs: [
          "Parrys Corner connects easily to the High Court metro and to Chennai Central railway station, about 12 minutes away, and the city's business areas (approximate; traffic varies).",
        ],
      },
    ],
    faqs: [
      {
        q: "What kind of hotel is Al Noor Residency?",
        a: "It is a business class hotel in Parrys Corner with air-conditioned rooms, attached bathrooms and reception staff. Call or WhatsApp us if you would like to know more before booking.",
      },
      {
        q: "Is it suitable for families?",
        a: "Yes. Some rooms have a double bed and an extra single bed. Call the hotel to confirm which room suits your group.",
      },
      {
        q: "Can I cancel?",
        a: "Yes. You can cancel online with your booking reference and phone number any time before your stay begins.",
      },
    ],
  },
  {
    slug: "pet-friendly-stay-in-chennai",
    eyebrow: "Parrys Corner, Chennai",
    h1: "Pet friendly stay in Chennai",
    tagline: "Travelling with your pet? Let us know first, and we will plan your stay.",
    intro:
      "If your pet is travelling with you, Al Noor Residency in Parrys Corner is a central base with parking, easy access to the city, and Marina Beach about 9 minutes away (approximate; traffic varies). Tell us about your pet before you book, so that we can confirm the arrangements for your stay.",
    hero: PHOTO.bedFront,
    photos: [PHOTO.bedFront, PHOTO.tvUnit, PHOTO.bathroom],
    keywords: ["pet friendly stay in chennai", "dog friendly hotels in chennai"],
    sections: [
      {
        heading: "Before you book",
        paragraphs: [
          "Please call or WhatsApp us before you reserve. Tell us what kind of pet you have and how many nights you plan to stay, and we will confirm what is possible and answer your questions about rooms and rules.",
        ],
      },
      {
        heading: "A comfortable base",
        bullets: [
          "Air-conditioned rooms with an attached bathroom",
          "Room service and Wi-Fi",
          "Parking facilities for your car",
          "Marina Beach about 9 minutes away, and Chennai Central railway station about 12 minutes (approximate)",
        ],
      },
      {
        heading: "Easy booking",
        paragraphs: [
          "Choose your dates on the hotel page and pay at the hotel on arrival. If your plans change, you can cancel online until your stay begins.",
        ],
      },
    ],
    faqs: [
      {
        q: "Are pets allowed?",
        a: "Please call or WhatsApp the hotel before you book. The team will confirm the arrangements for your pet and anything you need to know for your stay.",
      },
      {
        q: "Is there parking?",
        a: "Yes, the hotel has parking facilities. Ask the team when you book, so they can confirm a space for your visit.",
      },
      {
        q: "How far is Marina Beach?",
        a: "About 9 minutes, by the hotel's estimate. Traffic varies, so check your route in Google Maps.",
      },
    ],
  },
  {
    slug: "couple-friendly-hotels-near-chennai-central",
    eyebrow: "Near Chennai Central, Chennai",
    h1: "Couple friendly hotels near Chennai Central",
    tagline: "A private double room, a short ride from Chennai Central.",
    intro:
      "Al Noor Residency in Parrys Corner has private, clean air-conditioned double rooms about 12 minutes from Chennai Central railway station (approximate; traffic varies). Rooms open with key cards, so your stay stays private, and check-in is easy with a valid local ID.",
    hero: PHOTO.wideRoom,
    photos: [PHOTO.wideRoom, PHOTO.waterHeater, PHOTO.workDesk],
    keywords: ["couple friendly hotels near chennai central", "hotels for couples near chennai central"],
    sections: [
      {
        heading: "Private and comfortable",
        bullets: [
          "Clean air-conditioned double rooms",
          "Key-card door locks, with CCTV in the corridors",
          "Attached bathroom with a water heater",
          "Television, tea and coffee tray, and a wardrobe in the room",
        ],
      },
      {
        heading: "Check-in",
        paragraphs: [
          "Check-in is quick with a valid local ID. Please carry a valid photo ID each, as hotels in India ask every guest for one. If you have a question about check-in, call or WhatsApp us before you travel.",
        ],
      },
      {
        heading: "Close to the station",
        paragraphs: [
          "From Parrys Corner, Chennai Central railway station is about 12 minutes away, and Marina Beach about 9 minutes (approximate; traffic varies). The High Court metro station is nearby.",
        ],
      },
    ],
    faqs: [
      {
        q: "How far is the hotel from Chennai Central?",
        a: "About 12 minutes by the hotel's estimate. Traffic changes through the day, so check your route in Google Maps.",
      },
      {
        q: "What ID do we need at check-in?",
        a: "A valid photo ID for every guest. Check-in is easy with a local ID. Call or WhatsApp the hotel if you have questions before you travel.",
      },
      {
        q: "Are the rooms private?",
        a: "Yes. Each room has its own attached bathroom and a key-card door lock, and the corridors have CCTV.",
      },
    ],
  },
  {
    slug: "best-budget-hotels-in-george-town-chennai",
    eyebrow: "George Town, Chennai",
    h1: "Best budget hotels in George Town, Chennai",
    tagline: "A clean room in the middle of George Town, close to Parrys Corner.",
    intro:
      "Al Noor Residency is in the heart of George Town, on NSC Bose Road in Parrys Corner, close to Burma Bazaar and the High Court metro. If you are in the area for shopping, trade or work, you can end the day in a clean, comfortable, air-conditioned room at an affordable rate.",
    hero: PHOTO.doubleSingle,
    photos: [PHOTO.doubleSingle, PHOTO.entrance, PHOTO.extraBed],
    keywords: ["hotels near george town chennai", "budget hotels in george town chennai"],
    sections: [
      {
        heading: "In the middle of George Town",
        paragraphs: [
          "Parrys Corner is one of Chennai's busiest crossroads, with Burma Bazaar, the wholesale markets and the railway station all close by. The High Court metro station is nearby too.",
        ],
      },
      {
        heading: "Simple, clean and affordable",
        bullets: [
          "Clean air-conditioned rooms with a double bed",
          "Rooms with an extra single bed for a third guest",
          "Attached bathroom with hot water",
          "Tea and coffee tray, wardrobe, television and desk",
        ],
      },
      {
        heading: "Getting here",
        paragraphs: [
          "Our rooms are on the second floor at 221/222, NSC Bose Road, above the shops. Look for the tall black \"ROOMS\" board with the Al Noor Residency name. Chennai Central is about 12 minutes away (approximate; traffic varies).",
        ],
      },
    ],
    faqs: [
      {
        q: "Is the hotel in George Town?",
        a: "Yes. Al Noor Residency is on NSC Bose Road in Parrys Corner, in George Town, close to Burma Bazaar. Check your exact route in Google Maps.",
      },
      {
        q: "Can three people share a room?",
        a: "Some rooms have a double bed and an extra single bed. Call or WhatsApp the hotel to confirm which room suits your group.",
      },
      {
        q: "Do I pay online?",
        a: "No. You reserve online and pay at the hotel when you arrive. You can cancel online until your stay begins.",
      },
    ],
  },
];

export const findLanding = (slug: string) => LANDING_PAGES.find((p) => p.slug === slug);
