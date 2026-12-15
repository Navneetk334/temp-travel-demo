export type CoverageStatus =
  | "DIRECT_OPERATIONAL"
  | "VERIFIED_PARTNER"
  | "ON_REQUEST"
  | "NOT_SERVED";

export interface LocationFaq {
  question: string;
  answer: string;
}

export interface LocationSeoPage {
  slug: string;
  city: string;
  state: string;
  region: "North India" | "West India" | "South India" | "East & Central India";
  airports: string[];
  businessDistricts: string[];
  nearbyAreas: string[];
  popularPickupDrop: string[];
  intercityRoutes: string[];
  availableVehicleCategories: string[];
  supportedServices: string[];
  approvedServiceCombos: string[];
  coverageStatus: CoverageStatus;
  availabilityNotes: string;
  localContactDetails?: {
    address?: string;
    phone?: string;
    email?: string;
  };
  seoTitle: string;
  metaDescription: string;
  h1: string;
  uniqueContent: string;
  localTransportRequirements: string;
  faqs: LocationFaq[];
  heroImage: string;
  heroImageAlt: string;
  relatedLocationSlugs: string[];
  relatedTourSlugs: string[];
  published: boolean;
  noIndex: boolean;
}

export const COVERAGE_LABELS: Record<CoverageStatus, string> = {
  DIRECT_OPERATIONAL: "Direct Operational Coverage",
  VERIFIED_PARTNER: "Verified Partner Coverage",
  ON_REQUEST: "On-Request Availability",
  NOT_SERVED: "Not Currently Served",
};

/**
 * Safeguard: only locations that are published, indexable, actively served,
 * and have meaningful unique content (>= 80 chars) are eligible for indexing & sitemap.
 */
export function isLocationIndexable(loc: LocationSeoPage): boolean {
  return (
    Boolean(loc.published) &&
    !loc.noIndex &&
    loc.coverageStatus !== "NOT_SERVED" &&
    loc.uniqueContent.trim().length >= 80 &&
    loc.seoTitle.trim().length > 0 &&
    loc.h1.trim().length > 0
  );
}

export const DEFAULT_LOCATIONS: LocationSeoPage[] = [
  {
    slug: "delhi",
    city: "Delhi",
    state: "Delhi NCR",
    region: "North India",
    airports: ["Indira Gandhi International Airport (IGI) - Terminals 1, 2 & 3"],
    businessDistricts: [
      "Connaught Place (CP)",
      "Okhla Industrial Area",
      "Aerocity Hospitality & Corporate Hub",
      "Nehru Place",
      "Dwarka Sub-City & Yashobhoomi",
    ],
    nearbyAreas: ["Gurugram", "Noida", "Faridabad", "Ghaziabad"],
    popularPickupDrop: [
      "IGI Airport T3 International Arrivals",
      "New Delhi & Hazrat Nizamuddin Railway Stations",
      "South Delhi, Dwarka, Rohini & Vasant Kunj",
    ],
    intercityRoutes: [
      "Delhi to Agra (Yamuna Expressway)",
      "Delhi to Jaipur (NH-48)",
      "Delhi to Chandigarh",
      "Delhi to Haridwar / Rishikesh / Dehradun",
    ],
    availableVehicleCategories: [
      "Compact & Executive Sedans (Dzire, Honda City)",
      "SUVs & MUVs (Ertiga, Innova Crysta, Hycross)",
      "Luxury Fleet (Fortuner, Mercedes, BMW)",
      "Tempo Travellers (13, 17 & 26 Seater)",
    ],
    supportedServices: [
      "corporate-car-rental",
      "corporate-transportation",
      "employee-pickup-drop",
      "airport-pickup-drop",
      "airport-transfers",
      "local-car-rentals",
      "hourly-car-rentals",
      "outstation-car-rentals",
      "one-way-outstation-taxi",
      "round-trip-outstation-taxi",
      "luxury-car-rentals",
      "suv-car-rentals",
      "tempo-traveller-rentals",
    ],
    approvedServiceCombos: [
      "corporate-transportation",
      "airport-transfers",
      "outstation-car-rentals",
    ],
    coverageStatus: "DIRECT_OPERATIONAL",
    availabilityNotes:
      "Headquartered in New Delhi (Qutub Vihar PH-I) with direct 24/7 fleet dispatch across Delhi, IGI Airport, and NCR corridors.",
    localContactDetails: {
      address: "Plot No. 183, Kh No. 16/2, A-Block, Qutub Vihar PH-I, New Delhi - 110071",
      phone: "+91 70117 29639",
      email: "sales@temptravel.co.in",
    },
    seoTitle: "Corporate Cab Service, Airport Transfers & Car Rental in Delhi",
    metaDescription:
      "Book chauffeur-driven corporate car rentals, employee pickup & drop, IGI airport transfers, and outstation cabs in Delhi with TEMP TRAVEL CAR RENTALS PVT LTD.",
    h1: "Corporate Transportation & Chauffeur Car Rentals in Delhi",
    uniqueContent:
      "Operating directly from our New Delhi head office, TEMP TRAVEL CAR RENTALS PVT LTD provides 24/7 chauffeur-driven mobility across Central, South, West, East, and North Delhi. From early-morning IGI Terminal 3 pickups and Aerocity executive transfers to full-day diplomatic or corporate disposals and Golden Triangle outstation departures, our commercial fleet adheres to Delhi NCR emission and permit standards.",
    localTransportRequirements:
      "Delhi operations require commercial yellow-board compliance, NCR interstate tax/MCD entry adherence, and strict terminal lane coordination at IGI T1, T2, and T3.",
    faqs: [
      {
        question: "Where is TEMP TRAVEL located in New Delhi?",
        answer:
          "Our registered head office is at Plot No. 183, Kh No. 16/2, A-Block, Qutub Vihar PH-I, New Delhi - 110071, supporting 24/7 dispatch across Delhi NCR.",
      },
      {
        question: "Do you handle IGI Airport Terminal 3 pickups and drops?",
        answer:
          "Yes, we provide scheduled airport pickups and drops across IGI T1, T2, and T3 with advance chauffeur allocation and optional meet-and-greet paging.",
      },
    ],
    heroImage: "/images/hero-cover.png",
    heroImageAlt: "Corporate car rental and airport transfer fleet in New Delhi",
    relatedLocationSlugs: ["gurugram", "noida", "jaipur"],
    relatedTourSlugs: ["domestic-tour-packages", "customized-travel-packages"],
    published: true,
    noIndex: false,
  },
  {
    slug: "gurugram",
    city: "Gurugram",
    state: "Haryana",
    region: "North India",
    airports: ["Indira Gandhi International Airport (IGI) - 20-35 mins via NH-48"],
    businessDistricts: [
      "DLF Cyber City & Cyber Hub",
      "Udyog Vihar Phases 1-5",
      "Golf Course Road & Golf Course Extension",
      "Sohna Road & Unitech Cyber Park",
      "IMT Manesar",
    ],
    nearbyAreas: ["New Delhi", "Dwarka", "Faridabad", "Manesar"],
    popularPickupDrop: [
      "DLF Phases 1-5 & Sushant Lok",
      "IGI Airport Terminal 3 to Cyber City",
      "MG Road, Huda City Centre & Sohna Road IT Parks",
    ],
    intercityRoutes: [
      "Gurugram to Jaipur (NH-48)",
      "Gurugram to Neemrana / Bhiwadi",
      "Gurugram to Agra & Mathura",
      "Gurugram to Chandigarh",
    ],
    availableVehicleCategories: [
      "Compact & Executive Sedans",
      "SUVs (Ertiga, Innova Crysta, Hycross)",
      "Luxury Fleet (Fortuner, Mercedes, BMW)",
      "Tempo Travellers (13-26 Seater)",
    ],
    supportedServices: [
      "corporate-car-rental",
      "corporate-transportation",
      "employee-pickup-drop",
      "airport-pickup-drop",
      "airport-transfers",
      "local-car-rentals",
      "hourly-car-rentals",
      "outstation-car-rentals",
      "luxury-car-rentals",
      "suv-car-rentals",
    ],
    approvedServiceCombos: [
      "corporate-transportation",
      "employee-pickup-drop",
      "airport-transfers",
    ],
    coverageStatus: "DIRECT_OPERATIONAL",
    availabilityNotes:
      "Direct NCR operational coverage dispatched from our New Delhi NCR operations hub, serving Cyber City, Udyog Vihar, Golf Course Road, and Manesar 24/7.",
    seoTitle: "Corporate Cab Service & Employee Transportation in Gurugram",
    metaDescription:
      "Dedicated corporate car rentals, employee shift pickup & drop, and IGI airport transfers in Gurugram (Cyber City, Udyog Vihar, Golf Course Road).",
    h1: "Corporate Car Rental & Employee Transportation in Gurugram",
    uniqueContent:
      "Gurugram's corporate corridors—spanning DLF Cyber City, Udyog Vihar, Golf Course Road, and IMT Manesar—require punctual multi-shift employee transportation and executive airport connectivity. TEMP TRAVEL CAR RENTALS PVT LTD deploys vetted commercial sedans, SUVs, and Tempo Travellers with Haryana/NCR permits and consolidated monthly GST billing for Gurugram enterprises.",
    localTransportRequirements:
      "Cross-border Delhi–Haryana NCR commercial permits, night-shift employee safety protocols, and rapid NH-48 / Dwarka Expressway airport routing.",
    faqs: [
      {
        question: "Do you provide 24/7 employee pickup and drop in Cyber City and Udyog Vihar?",
        answer:
          "Yes, we manage rotational and night-shift employee rosters across Gurugram, Dwarka, South Delhi, and Noida corridors.",
      },
      {
        question: "How long does an airport transfer take from IGI T3 to Gurugram?",
        answer:
          "Typical travel time between IGI Airport and Cyber City / Golf Course Road is 20 to 40 minutes depending on NH-48 traffic.",
      },
    ],
    heroImage: "/images/services/corporate-transportation.webp",
    heroImageAlt: "Corporate transportation and executive cabs in Gurugram Cyber City",
    relatedLocationSlugs: ["delhi", "noida"],
    relatedTourSlugs: ["domestic-tour-packages", "customized-travel-packages"],
    published: true,
    noIndex: false,
  },
  {
    slug: "noida",
    city: "Noida",
    state: "Uttar Pradesh",
    region: "North India",
    airports: [
      "Indira Gandhi International Airport (IGI) via DND / Noida Expressway",
      "Noida International Airport (Jewar Corridor)",
    ],
    businessDistricts: [
      "Noida Sector 62 & Sector 63 IT Hub",
      "Noida-Greater Noida Expressway (Advant, Sector 125-144)",
      "Film City & Sector 16A / Sector 18",
      "Knowledge Park, Greater Noida",
    ],
    nearbyAreas: ["Delhi", "Greater Noida", "Ghaziabad", "Faridabad"],
    popularPickupDrop: [
      "Noida Sector 62, 18, 137 & Expressway Campuses",
      "IGI Airport T3 to Noida / Greater Noida",
      "Greater Noida Expo Mart & Pari Chowk",
    ],
    intercityRoutes: [
      "Noida to Agra (Yamuna Expressway)",
      "Noida to Mathura / Vrindavan",
      "Noida to Haridwar / Rishikesh / Dehradun",
      "Noida to Lucknow (Agra-Lucknow Expressway)",
    ],
    availableVehicleCategories: [
      "Compact & Executive Sedans",
      "SUVs (Ertiga, Innova Crysta)",
      "Luxury Sedans & SUVs",
      "Tempo Travellers (13-26 Seater)",
    ],
    supportedServices: [
      "corporate-car-rental",
      "corporate-transportation",
      "employee-pickup-drop",
      "airport-pickup-drop",
      "airport-transfers",
      "local-car-rentals",
      "outstation-car-rentals",
      "tempo-traveller-rentals",
    ],
    approvedServiceCombos: [
      "corporate-transportation",
      "employee-pickup-drop",
      "outstation-car-rentals",
    ],
    coverageStatus: "DIRECT_OPERATIONAL",
    availabilityNotes:
      "Direct NCR operational coverage across Noida, Greater Noida, and the Yamuna Expressway corridor, dispatched from our New Delhi NCR operations hub.",
    seoTitle: "Corporate Cab Service, Employee Transit & Car Rental in Noida",
    metaDescription:
      "Reliable corporate transportation, employee pickup & drop, IGI airport cabs, and Yamuna Expressway outstation rentals in Noida & Greater Noida.",
    h1: "Corporate Cabs, Employee Commute & Car Rentals in Noida",
    uniqueContent:
      "Serving IT parks across Noida Sector 62, Sector 63, the Noida-Greater Noida Expressway, and India Expo Mart, TEMP TRAVEL CAR RENTALS PVT LTD delivers structured shift transportation, executive car rentals, and seamless Yamuna Expressway outstation dispatches to Agra and North India circuits.",
    localTransportRequirements:
      "Valid UP/NCR commercial permits for cross-border Delhi–Noida–Gurugram commutes and expressway toll compliance.",
    faqs: [
      {
        question: "Can we book corporate cabs from Noida Sector 62 to IGI Airport?",
        answer:
          "Yes, we provide 24/7 scheduled airport pickups and drops between Noida/Greater Noida and IGI Airport Terminals 1, 2, and 3.",
      },
    ],
    heroImage: "/images/services/employee-commutes.webp",
    heroImageAlt: "Employee transportation and corporate cabs in Noida Sector 62",
    relatedLocationSlugs: ["delhi", "gurugram"],
    relatedTourSlugs: ["domestic-tour-packages", "customized-travel-packages"],
    published: true,
    noIndex: false,
  },
  // --- PENDING BUSINESS APPROVAL (published: false, noIndex: true) ---
  {
    slug: "mumbai",
    city: "Mumbai",
    state: "Maharashtra",
    region: "West India",
    airports: ["Chhatrapati Shivaji Maharaj International Airport (CSMIA) T1 & T2"],
    businessDistricts: ["Bandra-Kurla Complex (BKC)", "Nariman Point", "Andheri East", "Lower Parel", "Goregaon"],
    nearbyAreas: ["Navi Mumbai", "Thane", "Panvel"],
    popularPickupDrop: ["CSMIA Terminal 2", "BKC Corporate Towers", "South Mumbai & Western Suburbs"],
    intercityRoutes: ["Mumbai to Pune (Expressway)", "Mumbai to Lonavala", "Mumbai to Nashik / Shirdi"],
    availableVehicleCategories: ["Executive Sedans", "Innova Crysta / Ertiga", "Luxury Fleet"],
    supportedServices: ["corporate-car-rental", "airport-transfers", "local-car-rentals", "outstation-car-rentals"],
    approvedServiceCombos: ["airport-transfers", "corporate-car-rental"],
    coverageStatus: "VERIFIED_PARTNER",
    availabilityNotes: "Fulfilled through verified Maharashtra commercial fleet partners. Pending business owner sign-off before publishing.",
    seoTitle: "Corporate Cab Service & Airport Transfers in Mumbai",
    metaDescription: "Corporate car rental, CSMIA airport transfers, and outstation cabs in Mumbai fulfilled via verified partner fleet.",
    h1: "Corporate Car Rental & Airport Transfers in Mumbai",
    uniqueContent:
      "Mumbai executive mobility spanning Bandra-Kurla Complex (BKC), Lower Parel, Andheri East, and CSMIA Terminal 2 requires punctual chauffeur dispatch and Maharashtra state commercial permits. Bookings in Mumbai are coordinated centrally through our corporate desk.",
    localTransportRequirements: "Maharashtra state commercial permits, airport terminal staging, and Expressway FASTag compliance.",
    faqs: [
      {
        question: "How are Mumbai bookings coordinated?",
        answer: "All Mumbai bookings are coordinated centrally via our 24/7 desk at +91 70117 29639 with verified partner fleet allocation.",
      },
    ],
    heroImage: "/images/services/airport-transfers.webp",
    heroImageAlt: "Executive airport transfer service in Mumbai",
    relatedLocationSlugs: ["pune", "delhi"],
    relatedTourSlugs: ["domestic-tour-packages"],
    published: false,
    noIndex: true,
  },
  {
    slug: "pune",
    city: "Pune",
    state: "Maharashtra",
    region: "West India",
    airports: ["Pune International Airport (Lohegaon)"],
    businessDistricts: ["Hinjewadi IT Park Phases 1-3", "Magarpatta City", "Kharadi EON IT Park", "Viman Nagar"],
    nearbyAreas: ["Pimpri-Chinchwad", "Talegaon", "Chakan Industrial Belt"],
    popularPickupDrop: ["Pune Airport", "Hinjewadi & Kharadi IT Parks", "Pune Railway Station"],
    intercityRoutes: ["Pune to Mumbai / CSMIA Airport", "Pune to Lonavala", "Pune to Mahabaleshwar"],
    availableVehicleCategories: ["Sedans", "Ertiga / Innova Crysta", "Tempo Travellers"],
    supportedServices: ["corporate-car-rental", "employee-pickup-drop", "airport-transfers", "outstation-car-rentals"],
    approvedServiceCombos: ["corporate-transportation", "outstation-car-rentals"],
    coverageStatus: "VERIFIED_PARTNER",
    availabilityNotes: "Fulfilled through verified Pune partner operators. Pending business owner sign-off before publishing.",
    seoTitle: "Corporate Car Rental & Outstation Cabs in Pune",
    metaDescription: "Chauffeur-driven corporate cabs, Hinjewadi IT commute, and Pune-Mumbai airport transfers.",
    h1: "Corporate Car Rental & Outstation Cabs in Pune",
    uniqueContent:
      "Serving Pune's IT and automotive corridors including Hinjewadi, Kharadi, Magarpatta, and Chakan, as well as intercity Pune–Mumbai Expressway airport transfers, coordinated via our central dispatch desk.",
    localTransportRequirements: "Maharashtra commercial tourist permits and Expressway toll compliance.",
    faqs: [],
    heroImage: "/images/services/outstation-cabs.webp",
    heroImageAlt: "Corporate and outstation car rental in Pune",
    relatedLocationSlugs: ["mumbai"],
    relatedTourSlugs: ["domestic-tour-packages"],
    published: false,
    noIndex: true,
  },
  {
    slug: "bengaluru",
    city: "Bengaluru",
    state: "Karnataka",
    region: "South India",
    airports: ["Kempegowda International Airport (KIA) T1 & T2"],
    businessDistricts: ["Whitefield", "Electronic City", "Outer Ring Road (ORR)", "Manyata Tech Park", "MG Road"],
    nearbyAreas: ["Devanahalli", "Hosur", "Yelahanka"],
    popularPickupDrop: ["KIA Airport T1/T2", "Whitefield & Bellandur Tech Corridors", "Electronic City"],
    intercityRoutes: ["Bengaluru to Mysuru", "Bengaluru to Coorg", "Bengaluru to Ooty"],
    availableVehicleCategories: ["Executive Sedans", "Innova Crysta", "Tempo Travellers"],
    supportedServices: ["corporate-car-rental", "corporate-transportation", "employee-pickup-drop", "airport-transfers"],
    approvedServiceCombos: ["employee-transportation", "airport-transfers"],
    coverageStatus: "VERIFIED_PARTNER",
    availabilityNotes: "Fulfilled via verified Karnataka partner fleet. Pending business owner sign-off before publishing.",
    seoTitle: "Corporate Cab Service & KIA Airport Transfers in Bengaluru",
    metaDescription: "Corporate car rental, employee transport, and Kempegowda Airport transfers in Bengaluru (Whitefield, ORR, Electronic City).",
    h1: "Corporate Transportation & Airport Transfers in Bengaluru",
    uniqueContent:
      "Designed for Bengaluru's tech parks across Whitefield, Outer Ring Road, Electronic City, and Manyata, plus Kempegowda International Airport transfers and South India outstation tours.",
    localTransportRequirements: "Karnataka state commercial permits and KIA airport toll/lane protocols.",
    faqs: [],
    heroImage: "/images/services/corporate-transportation.webp",
    heroImageAlt: "Corporate cab service in Bengaluru",
    relatedLocationSlugs: ["hyderabad", "chennai"],
    relatedTourSlugs: ["domestic-tour-packages"],
    published: false,
    noIndex: true,
  },
  {
    slug: "hyderabad",
    city: "Hyderabad",
    state: "Telangana",
    region: "South India",
    airports: ["Rajiv Gandhi International Airport (RGIA), Shamshabad"],
    businessDistricts: ["HITEC City", "Gachibowli Financial District", "Madhapur", "Banjara Hills"],
    nearbyAreas: ["Secunderabad", "Shamshabad"],
    popularPickupDrop: ["RGIA Airport", "HITEC City & Gachibowli"],
    intercityRoutes: ["Hyderabad to Vijayawada", "Hyderabad to Warangal", "Hyderabad to Srisailam"],
    availableVehicleCategories: ["Sedans", "SUVs (Innova Crysta)", "Tempo Travellers"],
    supportedServices: ["corporate-car-rental", "airport-transfers", "local-car-rentals"],
    approvedServiceCombos: [],
    coverageStatus: "ON_REQUEST",
    availabilityNotes: "Available on advance request for corporate & executive bookings. Pending business approval before publishing.",
    seoTitle: "Corporate Car Rental & Airport Transfers in Hyderabad",
    metaDescription: "On-request corporate car rentals and RGIA airport transfers in Hyderabad (HITEC City & Gachibowli).",
    h1: "Corporate Car Rental & Airport Transfers in Hyderabad",
    uniqueContent:
      "Advance-scheduled corporate car rentals, executive airport pickups at RGIA Shamshabad, and business travel across HITEC City and Gachibowli in Hyderabad.",
    localTransportRequirements: "Telangana commercial permits and Outer Ring Road (ORR) toll compliance.",
    faqs: [],
    heroImage: "/images/services/local-rentals.webp",
    heroImageAlt: "Car rental service in Hyderabad",
    relatedLocationSlugs: ["bengaluru", "chennai"],
    relatedTourSlugs: ["domestic-tour-packages"],
    published: false,
    noIndex: true,
  },
  {
    slug: "chennai",
    city: "Chennai",
    state: "Tamil Nadu",
    region: "South India",
    airports: ["Chennai International Airport (MAA)"],
    businessDistricts: ["OMR IT Corridor (Tidel Park, Siruseri)", "Guindy", "Ambattur", "Sriperumbudur"],
    nearbyAreas: ["Kanchipuram", "Mahabalipuram", "Chengalpattu"],
    popularPickupDrop: ["Chennai Airport", "OMR & Guindy Business Parks"],
    intercityRoutes: ["Chennai to Puducherry", "Chennai to Mahabalipuram", "Chennai to Tirupati"],
    availableVehicleCategories: ["Sedans", "Innova Crysta", "Tempo Travellers"],
    supportedServices: ["corporate-car-rental", "airport-transfers", "outstation-car-rentals"],
    approvedServiceCombos: [],
    coverageStatus: "ON_REQUEST",
    availabilityNotes: "Available on advance request for corporate & tour bookings. Pending business approval before publishing.",
    seoTitle: "Corporate Car Rental & Airport Cabs in Chennai",
    metaDescription: "Advance-booked corporate car rentals and Chennai Airport transfers across OMR, Guindy, and Sriperumbudur.",
    h1: "Corporate Car Rental & Airport Transfers in Chennai",
    uniqueContent:
      "Executive chauffeur car rentals for Chennai's OMR IT corridor, Guindy, and Sriperumbudur industrial belt, plus Chennai International Airport transfers.",
    localTransportRequirements: "Tamil Nadu state commercial permits.",
    faqs: [],
    heroImage: "/images/services/local-rentals.webp",
    heroImageAlt: "Corporate car rental in Chennai",
    relatedLocationSlugs: ["bengaluru", "hyderabad"],
    relatedTourSlugs: ["domestic-tour-packages"],
    published: false,
    noIndex: true,
  },
  {
    slug: "kolkata",
    city: "Kolkata",
    state: "West Bengal",
    region: "East & Central India",
    airports: ["Netaji Subhas Chandra Bose International Airport (CCU)"],
    businessDistricts: ["Salt Lake Sector V", "New Town Rajarhat", "Park Street & Camac Street", "BBD Bagh"],
    nearbyAreas: ["Howrah", "Rajarhat", "Durgapur"],
    popularPickupDrop: ["Kolkata Airport (CCU)", "Salt Lake Sector V & New Town"],
    intercityRoutes: ["Kolkata to Digha", "Kolkata to Shantiniketan", "Kolkata to Siliguri"],
    availableVehicleCategories: ["Sedans", "SUVs", "Tempo Travellers"],
    supportedServices: ["corporate-car-rental", "airport-transfers", "local-car-rentals"],
    approvedServiceCombos: [],
    coverageStatus: "ON_REQUEST",
    availabilityNotes: "Available on advance request for corporate & tour bookings. Pending business approval before publishing.",
    seoTitle: "Corporate Car Rental & Airport Transfers in Kolkata",
    metaDescription: "Pre-booked corporate car rentals and CCU airport transfers in Kolkata (Salt Lake Sector V & New Town).",
    h1: "Corporate Car Rental & Airport Transfers in Kolkata",
    uniqueContent:
      "Pre-scheduled executive car rentals and airport transfers serving Salt Lake Sector V, New Town Rajarhat, and central Kolkata business hubs.",
    localTransportRequirements: "West Bengal commercial permits.",
    faqs: [],
    heroImage: "/images/services/local-rentals.webp",
    heroImageAlt: "Car rental service in Kolkata",
    relatedLocationSlugs: ["delhi"],
    relatedTourSlugs: ["domestic-tour-packages"],
    published: false,
    noIndex: true,
  },
  {
    slug: "jaipur",
    city: "Jaipur",
    state: "Rajasthan",
    region: "North India",
    airports: ["Jaipur International Airport (JAI)"],
    businessDistricts: ["Sitapura Industrial Area", "Malviya Nagar", "MI Road & C-Scheme", "Mahindra World City"],
    nearbyAreas: ["Ajmer", "Pushkar", "Alwar", "Neemrana"],
    popularPickupDrop: ["Jaipur Airport", "Jaipur Junction", "Amer / City Palace Heritage Circuit"],
    intercityRoutes: ["Jaipur to Delhi NCR", "Jaipur to Agra", "Jaipur to Udaipur / Jodhpur"],
    availableVehicleCategories: ["Sedans", "Innova Crysta", "Fortuner", "Tempo Travellers"],
    supportedServices: ["outstation-car-rentals", "airport-transfers", "local-car-rentals", "luxury-car-rentals"],
    approvedServiceCombos: ["outstation-car-rentals"],
    coverageStatus: "VERIFIED_PARTNER",
    availabilityNotes: "Served via Delhi NCR Golden Triangle fleet & verified Rajasthan partners. Pending business approval before publishing.",
    seoTitle: "Chauffeur Car Rental, Airport Cabs & Tour Fleet in Jaipur",
    metaDescription: "Book chauffeur-driven cars, Innova Crysta, and Tempo Travellers in Jaipur for Golden Triangle tours, weddings, and corporate travel.",
    h1: "Chauffeur Car Rental & Tour Fleet in Jaipur",
    uniqueContent:
      "Supporting Golden Triangle itineraries, destination weddings, and corporate visits across Jaipur, Sitapura, and Mahindra World City with sedans, Innova Crysta, and Tempo Travellers.",
    localTransportRequirements: "Rajasthan state tourist permits and heritage-zone traffic timing compliance.",
    faqs: [],
    heroImage: "/images/services/domestic-tours.webp",
    heroImageAlt: "Jaipur tour and chauffeur car rental fleet",
    relatedLocationSlugs: ["delhi", "gurugram"],
    relatedTourSlugs: ["domestic-tour-packages", "customized-travel-packages"],
    published: false,
    noIndex: true,
  },
];
