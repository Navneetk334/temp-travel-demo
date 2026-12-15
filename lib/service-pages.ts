export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceVehicleOption {
  name: string;
  category: string;
  capacity: string;
  idealFor: string;
}

export interface ServiceSeoPage {
  slug: string;
  routePrefix: "/services" | "/tours";
  title: string;
  seoTitle: string;
  metaDescription: string;
  canonicalUrl: string;
  h1: string;
  badge: string;
  subtitle: string;
  heroImage: string;
  heroImageAlt: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  ctaType: "BOOKING" | "CORPORATE" | "TOUR";
  published: boolean;
  noIndex: boolean;
  overview: string;
  suitableFor: string[];
  benefits: string[];
  vehicles: ServiceVehicleOption[];
  bookingProcess: string[];
  coverage: string;
  pricingExplanation: string;
  safetyInfo: string;
  faqs: ServiceFaqItem[];
  relatedSlugs: string[];
}

export const DEFAULT_SERVICE_PAGES: ServiceSeoPage[] = [
  {
    slug: "corporate-car-rental",
    routePrefix: "/services",
    title: "Corporate Car Rental Services",
    seoTitle: "Corporate Car Rental Services in India | Chauffeur-Driven B2B Fleet",
    metaDescription:
      "Dedicated corporate car rental services with vetted chauffeurs, monthly consolidated GST billing, and flexible executive sedans & SUVs for Indian enterprises.",
    canonicalUrl: "https://www.temptravel.co.in/services/corporate-car-rental",
    h1: "Corporate Car Rental Services for Enterprises & Executives",
    badge: "B2B Mobility Solutions",
    subtitle:
      "Chauffeur-driven sedans, SUVs, and executive fleets tailored for leadership travel, client hospitality, and corporate monthly retainers.",
    heroImage: "/images/services/corporate-transportation.webp",
    heroImageAlt: "Executive corporate car rental fleet with chauffeur at business hub",
    primaryKeyword: "corporate car rental India",
    secondaryKeywords: [
      "B2B car rental with driver",
      "monthly corporate cab hire",
      "executive car rental for companies",
    ],
    ctaType: "CORPORATE",
    published: true,
    noIndex: false,
    overview:
      "TEMP TRAVEL CAR RENTALS PVT LTD delivers structured corporate car rental services designed for organizations that require punctual executive mobility, predictable SLAs, and transparent GST-compliant accounting. Whether your company needs on-call spot rentals for visiting leadership or dedicated monthly vehicles with uniformed chauffeurs, our dispatch desk coordinates every trip with real-time oversight.",
    suitableFor: [
      "Corporate admin and procurement teams managing executive travel desks",
      "Visiting CXOs, auditors, board members, and international delegates",
      "Consulting firms, banks, and project teams requiring multi-day vehicles",
      "Enterprises seeking consolidated monthly invoicing with GST input credit",
    ],
    benefits: [
      "Dedicated corporate account coordination and 24/7 dispatch support",
      "Clean, well-maintained commercial vehicles with uniformed chauffeurs",
      "Consolidated monthly billing with trip-wise duty slips and GST invoices",
      "Flexible spot, 8hr/80km, 12hr/120km, and monthly retainer structures",
    ],
    vehicles: [
      { name: "Maruti Dzire / Honda Amaze", category: "Compact Sedan", capacity: "4 Passengers", idealFor: "Daily executive city errands & site visits" },
      { name: "Honda City / Hyundai Verna / Ciaz", category: "Executive Sedan", capacity: "4 Passengers", idealFor: "Senior management & client meetings" },
      { name: "Toyota Innova Crysta / Hycross", category: "Premium SUV", capacity: "6-7 Passengers", idealFor: "Team travel, roadshows & VIP airport transfers" },
      { name: "Mercedes-Benz E-Class / BMW 5 Series", category: "Luxury Sedan", capacity: "3-4 Passengers", idealFor: "Board-level & diplomatic hospitality" },
    ],
    bookingProcess: [
      "Submit your corporate requirement or request a rate card via our Corporate Inquiry form or hotline.",
      "Receive tailored slab tariffs for spot, local, airport, and outstation usage.",
      "Onboard your travel desk with SPOC booking access via phone, email, or portal.",
      "Get instant driver & vehicle details before pickup and consolidated GST invoices monthly.",
    ],
    coverage:
      "Headquartered in New Delhi serving Delhi NCR (Gurugram, Noida, Faridabad) directly, with PAN-India corporate fulfilment across major metros including Mumbai, Pune, and Bangalore.",
    pricingExplanation:
      "Corporate car rental pricing is structured around transparent hourly/km slabs (such as 4hr/40km, 8hr/80km, 12hr/120km), fixed airport transfer rates, or customized monthly retainers based on vehicle class and committed monthly mileage. Request a tailored B2B proposal for volume pricing.",
    safetyInfo:
      "All commercial vehicles operate with valid state permits, commercial insurance, fitness certificates, and police-verified chauffeurs trained in corporate etiquette and defensive driving.",
    faqs: [
      {
        question: "Do you provide GST-compliant invoices for corporate car rentals?",
        answer: "Yes. Every corporate booking and monthly retainer includes itemized duty slips and GST-compliant tax invoices so your finance team can claim eligible input tax credit seamlessly.",
      },
      {
        question: "Can we book both on-demand spot cabs and monthly dedicated cars?",
        answer: "Yes, corporate clients can combine monthly dedicated vehicle deployments with on-call spot bookings for visiting executives or extra team travel.",
      },
      {
        question: "How far in advance are chauffeur and car details shared?",
        answer: "Vehicle registration and chauffeur contact details are shared ahead of the scheduled pickup window so your travel desk and passenger have full visibility.",
      },
    ],
    relatedSlugs: ["corporate-transportation", "employee-pickup-drop", "luxury-car-rentals", "airport-transfers"],
  },
  {
    slug: "corporate-transportation",
    routePrefix: "/services",
    title: "Corporate Employee Transportation",
    seoTitle: "Corporate Employee Transportation Services | Roster & Fleet Management",
    metaDescription:
      "Scalable corporate employee transportation services with route-optimized shift rosters, GPS-enabled commercial fleets, and 24/7 dispatch monitoring.",
    canonicalUrl: "https://www.temptravel.co.in/services/corporate-transportation",
    h1: "Corporate Employee Transportation & Shift Mobility Management",
    badge: "Enterprise Workforce Transit",
    subtitle:
      "End-to-end daily office commute management engineered for IT parks, BPOs, manufacturing hubs, and multi-shift corporate campuses.",
    heroImage: "/images/services/corporate-transportation.webp",
    heroImageAlt: "Corporate employee transportation cabs and fleet management operations",
    primaryKeyword: "corporate transportation services",
    secondaryKeywords: [
      "corporate employee transportation",
      "office cab service for companies",
      "staff transport management India",
    ],
    ctaType: "CORPORATE",
    published: true,
    noIndex: false,
    overview:
      "Managing daily commutes for dozens or hundreds of employees across multi-shift schedules requires disciplined routing, backup fleet readiness, and strict compliance. TEMP TRAVEL CAR RENTALS PVT LTD partners with HR and admin teams to run reliable corporate employee transportation programs that reduce commute delays and simplify vendor governance.",
    suitableFor: [
      "IT/ITES, BPO, and KPO companies operating 24/7 or rotational shifts",
      "Corporate offices in business districts with limited public transit",
      "Manufacturing plants and industrial units requiring scheduled staff shuttles",
      "HR & Admin departments consolidating multiple local cab vendors into one SLA",
    ],
    benefits: [
      "Structured shift roster planning to minimize dead mileage and wait times",
      "Dedicated SPOC coordination and 24/7 command desk escalation",
      "Backup vehicle readiness to handle sudden breakdowns or absenteeism",
      "Transparent trip logs and monthly audit-ready billing reports",
    ],
    vehicles: [
      { name: "Hatchbacks & Compact Sedans", category: "Sedan", capacity: "4 Passengers", idealFor: "Clustered 3-4 employee shift pickups" },
      { name: "Maruti Ertiga / Kia Carens", category: "Subcompact SUV", capacity: "6 Passengers", idealFor: "Medium-density residential route clusters" },
      { name: "Toyota Innova Crysta", category: "Mid-Premium SUV", capacity: "6-7 Passengers", idealFor: "Managerial & cross-NCR commute routes" },
      { name: "13-26 Seater Tempo Travellers", category: "Group Shuttle", capacity: "13-26 Passengers", idealFor: "Fixed-point metro feeder & campus shuttles" },
    ],
    bookingProcess: [
      "Share your employee shift timings, pickup zones, and headcount via Corporate Inquiry.",
      "Our operations team designs optimized route clusters and vehicle mix proposals.",
      "Approve SLA terms, safety protocols, and commercial tariff structure.",
      "Launch daily shift operations with dedicated driver allocation and monthly reporting.",
    ],
    coverage:
      "Active corporate operations centered in Delhi NCR (New Delhi, Gurugram Cyber City, Noida, Faridabad) and coordinated fulfilment across major Indian corporate hubs.",
    pricingExplanation:
      "Employee transportation pricing is customized per route, shift window, monthly kilometer commitment, or per-trip slab depending on fleet mix (sedans, MUVs, or Tempo Travellers). Contact our corporate desk for a custom SLA quote.",
    safetyInfo:
      "All fleet vehicles carry valid commercial registration, insurance, and GPS tracking, paired with background-verified drivers and strict night-shift adherence protocols.",
    faqs: [
      {
        question: "Can you handle 24/7 rotational shifts and weekend rosters?",
        answer: "Yes. Our dispatch desk operates round-the-clock to manage early-morning, late-night, and weekend shift rosters with advance driver allocation.",
      },
      {
        question: "How do you prevent delays if a scheduled cab faces a breakdown?",
        answer: "We maintain standby buffer vehicles on active corporate accounts so a replacement cab can be dispatched promptly if an unforeseen issue occurs.",
      },
      {
        question: "What fleet sizes can be deployed for employee transport?",
        answer: "We deploy sedans for small clusters, 6-7 seater MUVs/SUVs for medium routes, and Tempo Travellers for high-density corridors or metro-station shuttles.",
      },
    ],
    relatedSlugs: ["employee-pickup-drop", "corporate-car-rental", "tempo-traveller-rentals", "airport-transfers"],
  },
  {
    slug: "employee-pickup-drop",
    routePrefix: "/services",
    title: "Employee Pickup and Drop Services",
    seoTitle: "Employee Pickup and Drop Services | Safe Office Cab & Shift Commute",
    metaDescription:
      "Reliable employee pickup and drop cab services for day and night shifts. Police-verified drivers, punctual home-to-office routing, and corporate billing.",
    canonicalUrl: "https://www.temptravel.co.in/services/employee-pickup-drop",
    h1: "Safe & Punctual Employee Pickup and Drop Services",
    badge: "Shift Commute Specialists",
    subtitle:
      "Door-to-door home-to-office and metro-to-campus pickup and drop operations built for employee safety and on-time shift logins.",
    heroImage: "/images/services/employee-commutes.webp",
    heroImageAlt: "Employee pickup and drop cab service for corporate shift commutes",
    primaryKeyword: "employee pickup and drop services",
    secondaryKeywords: [
      "staff pickup and drop cab service",
      "night shift employee cab service",
      "office pickup drop taxi",
    ],
    ctaType: "CORPORATE",
    published: true,
    noIndex: false,
    overview:
      "Late-night and early-morning office commutes demand dependable doorstep pickup and drop coordination. TEMP TRAVEL CAR RENTALS PVT LTD operates structured employee pickup and drop services that ensure staff reach their workplace on schedule and return home safely with verified chauffeurs and live dispatch tracking.",
    suitableFor: [
      "Night-shift support, finance, healthcare, and tech teams",
      "Companies offering doorstep safe-drop benefits for female employees",
      "Offices running fixed-point metro station to campus feeder cabs",
      "Organizations seeking zero-hassle ad-hoc late-stay employee drops",
    ],
    benefits: [
      "Door-to-door pickup & drop routing aligned with shift login/logout windows",
      "Mandatory driver background verification and route discipline",
      "24/7 dispatch helpline for real-time schedule adjustments",
      "Zero reimbursement paperwork for employees with direct company billing",
    ],
    vehicles: [
      { name: "Swift Dzire / Tigor / Amaze", category: "Compact Sedan", capacity: "4 Passengers", idealFor: "1-4 employee doorstep shift drops" },
      { name: "Ertiga / XL6 / Carens", category: "MUV / SUV", capacity: "6 Passengers", idealFor: "Shared neighborhood cluster pickups" },
      { name: "Innova Crysta", category: "Premium SUV", capacity: "6-7 Passengers", idealFor: "Long-distance NCR inter-zone commutes" },
    ],
    bookingProcess: [
      "Send your employee pickup/drop addresses, shift timings, and frequency.",
      "Receive a route-grouped deployment plan and transparent per-trip or monthly quote.",
      "Confirm roster schedules with our corporate dispatch desk.",
      "Track daily pickups and receive verified monthly trip statements.",
    ],
    coverage:
      "Available across Delhi, Gurugram, Noida, Greater Noida, and Faridabad, plus corporate-partnered fulfilment in Mumbai, Pune, and Bangalore.",
    pricingExplanation:
      "Pricing is calculated per route zone, vehicle type, or monthly contract package depending on daily trip count and shift hours.",
    safetyInfo:
      "Chauffeurs undergo license, Aadhaar/PAN, and address verification. Vehicles are inspected regularly for cleanliness, seatbelts, and emergency readiness.",
    faqs: [
      {
        question: "Do you support both doorstep drops and metro-feeder shuttles?",
        answer: "Yes, we run both home-to-office doorstep routes and high-frequency shuttles between major metro stations and corporate parks.",
      },
      {
        question: "Can employees or admins request ad-hoc late-night drops?",
        answer: "Yes. Corporate accounts can schedule ad-hoc late-stay drops with our 24/7 dispatch desk.",
      },
    ],
    relatedSlugs: ["corporate-transportation", "corporate-car-rental", "local-car-rentals"],
  },
  {
    slug: "airport-pickup-drop",
    routePrefix: "/services",
    title: "Airport Pickup and Drop Services",
    seoTitle: "Airport Pickup and Drop Services | Fixed-Fare Terminal Cab Booking",
    metaDescription:
      "Punctual airport pickup and drop cab services with advance driver allocation, flight-delay coordination, and comfortable sedans & SUVs.",
    canonicalUrl: "https://www.temptravel.co.in/services/airport-pickup-drop",
    h1: "Airport Pickup and Drop Services with Timely Terminal Dispatch",
    badge: "On-Time Terminal Pickup",
    subtitle:
      "Stress-free, pre-scheduled airport cab pickups and drops with transparent pricing, luggage-friendly cars, and 24/7 support.",
    heroImage: "/images/services/airport-transfers.webp",
    heroImageAlt: "Airport pickup and drop cab waiting at airport terminal",
    primaryKeyword: "airport pickup and drop service",
    secondaryKeywords: [
      "airport cab booking",
      "IGI airport pickup taxi",
      "early morning airport drop cab",
    ],
    ctaType: "BOOKING",
    published: true,
    noIndex: false,
    overview:
      "Catching an early-morning flight or arriving after a long journey requires a cab you can rely on without last-minute surge pricing or driver cancellations. TEMP TRAVEL CAR RENTALS PVT LTD offers pre-booked airport pickup and drop services with assigned chauffeurs, clear pickup coordination, and spacious vehicles for luggage.",
    suitableFor: [
      "Frequent business flyers needing reliable 4 AM / midnight airport drops",
      "Families and groups travelling with multiple check-in suitcases",
      "Incoming outstation guests requiring coordinated arrival pickups",
      "Corporate travel desks booking airport rides for visiting staff",
    ],
    benefits: [
      "No surge pricing surprises—pre-agreed airport transfer quotes",
      "Spacious boot capacity across sedans, Ertiga, and Innova Crysta",
      "Chauffeur details shared in advance for smooth terminal meet-up",
      "24/7 phone support if your flight schedule shifts",
    ],
    vehicles: [
      { name: "Swift Dzire / Honda City", category: "Sedan", capacity: "4 Passengers + 2 Bags", idealFor: "Solo flyers & couples" },
      { name: "Ertiga / Kia Carens", category: "SUV / MUV", capacity: "5-6 Passengers + 4 Bags", idealFor: "Families with extra luggage" },
      { name: "Toyota Innova Crysta", category: "Premium SUV", capacity: "6-7 Passengers + 5 Bags", idealFor: "Executive & group airport transfers" },
    ],
    bookingProcess: [
      "Select Airport Pickup or Drop in our booking widget or call +91 70117 29639.",
      "Enter flight number, terminal, pickup address, and luggage/passenger count.",
      "Receive booking confirmation and assigned chauffeur contact details.",
      "Meet your driver at the designated terminal lane or doorstep on time.",
    ],
    coverage:
      "Dedicated airport pickup and drop coverage for Indira Gandhi International Airport (IGI T1, T2, T3) across Delhi NCR, plus coordinated transfers in Mumbai (CSMIA), Pune, and Bangalore (KIA).",
    pricingExplanation:
      "Airport pickup and drop fares depend on distance zone, vehicle category, and applicable airport parking/toll charges, communicated clearly before confirmation.",
    safetyInfo:
      "Every airport cab is commercially licensed, sanitized, and operated by a verified driver familiar with terminal arrival and departure lanes.",
    faqs: [
      {
        question: "What if my incoming flight is delayed?",
        answer: "Share your flight number while booking and inform our 24/7 desk of any delay so our dispatch team can adjust your pickup coordination accordingly.",
      },
      {
        question: "Are airport parking and toll charges included?",
        answer: "Applicable airport entry/parking fees and state tolls are transparently specified in your booking quote or billed at actuals on the duty slip.",
      },
    ],
    relatedSlugs: ["airport-transfers", "local-car-rentals", "luxury-car-rentals", "corporate-car-rental"],
  },
  {
    slug: "airport-transfers",
    routePrefix: "/services",
    title: "Airport Transfer and Chauffeur Services",
    seoTitle: "Airport Transfer & Executive Chauffeur Services | Meet & Greet",
    metaDescription:
      "Executive airport transfer and chauffeur services with uniformed drivers, meet-and-greet assistance, and luxury sedans & SUVs for VIPs and corporates.",
    canonicalUrl: "https://www.temptravel.co.in/services/airport-transfers",
    h1: "Executive Airport Transfer & Chauffeur Services",
    badge: "VIP & Corporate Transfers",
    subtitle:
      "White-glove terminal transfers, guest paging, and executive chauffeur-driven cars for business leaders and VIP guests.",
    heroImage: "/images/services/airport-transfers.webp",
    heroImageAlt: "Executive chauffeur-driven airport transfer sedan for corporate guests",
    primaryKeyword: "airport transfer chauffeur service",
    secondaryKeywords: [
      "executive airport transfer India",
      "VIP airport meet and greet cab",
      "corporate airport chauffeur service",
    ],
    ctaType: "BOOKING",
    published: true,
    noIndex: false,
    overview:
      "First impressions matter when welcoming clients, investors, or senior executives at the airport. Our Airport Transfer and Chauffeur Service elevates standard airport transit into a seamless hospitality experience—combining executive sedans, Innova Crysta, and luxury cars with courteous, English-conversant chauffeurs and optional arrival paging.",
    suitableFor: [
      "Corporate hospitality teams hosting international clients and VIPs",
      "Senior executives requiring quiet, comfortable post-flight commutes",
      "Hotels, embassies, and event organizers managing delegate arrivals",
      "Travelers connecting directly from airport terminals to outstation cities",
    ],
    benefits: [
      "Courteous, uniformed chauffeurs trained in executive guest protocol",
      "Optional placard meet-and-greet coordination at arrival gates",
      "Executive & luxury fleet options including Innova Crysta, Fortuner, and Mercedes/BMW",
      "Seamless continuation from airport pickup to hotel, office, or outstation destination",
    ],
    vehicles: [
      { name: "Honda City / Hyundai Verna", category: "Executive Sedan", capacity: "4 Passengers", idealFor: "Business travelers & managers" },
      { name: "Toyota Innova Crysta / Hycross", category: "Mid-Premium SUV", capacity: "6-7 Passengers", idealFor: "Delegations & comfortable highway transfers" },
      { name: "Mercedes E-Class / BMW / Fortuner", category: "Luxury Fleet", capacity: "3-6 Passengers", idealFor: "CXO, VIP & celebrity arrivals" },
    ],
    bookingProcess: [
      "Book online or share guest itinerary and flight details with our corporate desk.",
      "Specify whether placard meet-and-greet or multi-stop drop is required.",
      "Receive pre-trip confirmation with chauffeur name, phone, and car number.",
      "Enjoy smooth terminal pickup and itemized GST invoicing post-trip.",
    ],
    coverage:
      "Serving IGI Airport (New Delhi) and Gurugram/Noida business corridors, with executive airport transfer fulfilment in Mumbai, Pune, and Bangalore.",
    pricingExplanation:
      "Quoted per transfer based on vehicle class (Executive Sedan, Premium SUV, or Luxury) and destination zone, with optional waiting or full-day disposal upgrades.",
    safetyInfo:
      "Drivers are vetted, professionally groomed, and briefed on guest privacy and terminal security rules.",
    faqs: [
      {
        question: "Can you arrange placard meet-and-greet for international arrivals?",
        answer: "Yes, placard paging and arrival gate assistance can be requested at the time of booking for corporate and VIP guests.",
      },
      {
        question: "Can an airport transfer be extended into a full-day city disposal?",
        answer: "Yes, we can seamlessly convert an airport pickup into an 8hr/80km or 12hr/120km chauffeur disposal package if your schedule requires multiple meetings.",
      },
    ],
    relatedSlugs: ["airport-pickup-drop", "luxury-car-rentals", "corporate-car-rental", "hourly-car-rentals"],
  },
  {
    slug: "local-car-rentals",
    routePrefix: "/services",
    title: "Local Car Rental with Driver",
    seoTitle: "Local Car Rental with Driver | City Chauffeur Cab Packages",
    metaDescription:
      "Book local car rental with driver for city meetings, shopping, weddings, and sightseeing. Clean sedans and SUVs with flexible city packages.",
    canonicalUrl: "https://www.temptravel.co.in/services/local-car-rentals",
    h1: "Local Car Rental with Driver for City Travel",
    badge: "Chauffeur-Driven City Travel",
    subtitle:
      "Skip parking hassles and multiple cab bookings—keep one dedicated car and verified driver with you across all your city stops.",
    heroImage: "/images/services/local-rentals.webp",
    heroImageAlt: "Local car rental with professional driver in city business district",
    primaryKeyword: "local car rental with driver",
    secondaryKeywords: [
      "chauffeur driven car rental",
      "city cab rental with driver",
      "local sightseeing car hire",
    ],
    ctaType: "BOOKING",
    published: true,
    noIndex: false,
    overview:
      "When your day involves back-to-back client meetings, family errands, hospital visits, or city sightseeing, waiting for separate point-to-point cabs wastes time. TEMP TRAVEL CAR RENTALS PVT LTD provides reliable local car rentals with experienced drivers who stay at your disposal throughout your trip.",
    suitableFor: [
      "Professionals attending multiple meetings across city business districts",
      "Families planning weddings, shopping, or local sightseeing tours",
      "Tourists wanting a knowledgeable local chauffeur for monument visits",
      "Seniors and guests needing patient, door-to-door assistance",
    ],
    benefits: [
      "One dedicated vehicle and driver for unlimited stops within your package",
      "Air-conditioned, sanitized cabins with ample space for bags",
      "Transparent extra-hour and extra-km tariff structure",
      "Experienced chauffeurs familiar with city traffic and business hubs",
    ],
    vehicles: [
      { name: "Maruti Swift Dzire / Amaze", category: "Compact Sedan", capacity: "4 Passengers", idealFor: "Everyday city errands & solo business travel" },
      { name: "Honda City / Hyundai Verna", category: "Executive Sedan", capacity: "4 Passengers", idealFor: "Corporate meetings & comfortable city rides" },
      { name: "Maruti Ertiga / Innova Crysta", category: "SUV / MUV", capacity: "6-7 Passengers", idealFor: "Family outings & group city sightseeing" },
    ],
    bookingProcess: [
      "Choose 'Local Rental' in our booking widget or call +91 70117 29639.",
      "Select your city, pickup time, preferred car category, and package slab.",
      "Receive instant confirmation and driver details prior to pickup.",
      "Pay easily via Razorpay, UPI, card, or corporate billing.",
    ],
    coverage:
      "Available across Delhi NCR (Delhi, Gurugram, Noida, Faridabad) and major Indian cities including Mumbai, Pune, and Bangalore.",
    pricingExplanation:
      "Local car rentals follow clear garage-to-garage or point-to-point time and distance slabs (4hr/40km, 8hr/80km, 12hr/120km). Extra hours or kilometers beyond the package are billed at pre-disclosed per-hour/per-km rates.",
    safetyInfo:
      "Every local rental includes a verified commercial driver, active insurance, and 24/7 dispatch assistance.",
    faqs: [
      {
        question: "Can I make multiple stops during a local car rental?",
        answer: "Yes, local chauffeur-driven packages are designed for multi-stop city travel within the selected time and kilometer limit.",
      },
      {
        question: "Are tolls and parking included in local packages?",
        answer: "Parking fees, state entry taxes, and tolls are billed at actuals unless specified otherwise in a corporate contract.",
      },
    ],
    relatedSlugs: ["hourly-car-rentals", "suv-car-rentals", "airport-pickup-drop", "luxury-car-rentals"],
  },
  {
    slug: "hourly-car-rentals",
    routePrefix: "/services",
    title: "Hourly and Full-Day Car Rentals",
    seoTitle: "Hourly & Full-Day Car Rentals | 4Hr/40Km, 8Hr/80Km & 12Hr/120Km Cabs",
    metaDescription:
      "Book flexible hourly and full-day car rentals (4hr/40km, 8hr/80km, 12hr/120km) with professional chauffeurs for meetings, events, and city errands.",
    canonicalUrl: "https://www.temptravel.co.in/services/hourly-car-rentals",
    h1: "Hourly & Full-Day Car Rental Packages (4Hr, 8Hr & 12Hr)",
    badge: "Flexible Time & KM Slabs",
    subtitle:
      "Choose half-day, full-day, or extended 12-hour chauffeur disposal packages tailored to your exact itinerary.",
    heroImage: "/images/services/local-rentals.webp",
    heroImageAlt: "Hourly and full-day chauffeur car rental packages",
    primaryKeyword: "hourly car rental with driver",
    secondaryKeywords: [
      "8 hours 80 km cab rental",
      "full day car rental with driver",
      "12 hours 120 km cab package",
    ],
    ctaType: "BOOKING",
    published: true,
    noIndex: false,
    overview:
      "Every schedule is different—sometimes you need a car for a quick 4-hour client visit, and other times you need a full 12-hour event or roadshow vehicle. Our Hourly and Full-Day Car Rental packages give you predictable base slabs with clear, upfront overage rates if your day runs longer.",
    suitableFor: [
      "Half-day corporate visits, embassies, and airport-to-meeting loops",
      "Full-day (8hr/80km) business schedules and city conferences",
      "Extended (12hr/120km) wedding guest logistics and full-day city tours",
      "Production crews, real estate site visits, and diplomatic errands",
    ],
    benefits: [
      "Multiple slab choices: 4Hr/40Km, 8Hr/80Km, and 12Hr/120Km",
      "Digital duty-slip tracking of start/end time and odometer readings",
      "No waiting between stops—your chauffeur stays on standby nearby",
      "Instant upgrade options from Compact Sedan to Innova Crysta or Luxury Sedan",
    ],
    vehicles: [
      { name: "Compact & Executive Sedans", category: "Sedan", capacity: "4 Passengers", idealFor: "4hr & 8hr executive city schedules" },
      { name: "Ertiga / Innova Crysta", category: "SUV / MUV", capacity: "6-7 Passengers", idealFor: "Full-day family or team site visits" },
      { name: "Luxury Sedans & SUVs", category: "Luxury", capacity: "4-7 Passengers", idealFor: "12hr VIP delegations & events" },
    ],
    bookingProcess: [
      "Pick your hourly package (4hr, 8hr, or 12hr) in the booking form.",
      "Choose your vehicle category and enter pickup address & start time.",
      "Review base slab and extra-hour/extra-km rates before confirming.",
      "Track odometer/time transparently on your digital duty slip at trip end.",
    ],
    coverage:
      "Offered across Delhi NCR and major metro hubs including Mumbai, Pune, and Bangalore.",
    pricingExplanation:
      "You pay the base slab rate covering the included hours and kilometers. Additional hours or kilometers beyond the slab are calculated transparently using the vehicle's per-hour and per-km tariff.",
    safetyInfo:
      "All hourly packages are fulfilled with commercial-permit vehicles, verified drivers, and transparent time/km duty logs.",
    faqs: [
      {
        question: "Which hourly package should I choose for a full workday?",
        answer: "The 8 Hours / 80 Km package suits most standard business workdays, while 12 Hours / 120 Km is ideal for multi-zone schedules or full-day sightseeing.",
      },
      {
        question: "What happens if my trip exceeds 8 hours or 80 km?",
        answer: "The trip continues smoothly without interruption, and extra hours or kilometers are billed at the pre-agreed per-hour and per-km rates.",
      },
    ],
    relatedSlugs: ["local-car-rentals", "corporate-car-rental", "suv-car-rentals"],
  },
  {
    slug: "outstation-car-rentals",
    routePrefix: "/services",
    title: "Outstation Car Rental Services",
    seoTitle: "Outstation Car Rental Services | Intercity Chauffeur Cabs Across India",
    metaDescription:
      "Book comfortable outstation car rentals with experienced highway chauffeurs for weekend getaways, business trips, and intercity travel across India.",
    canonicalUrl: "https://www.temptravel.co.in/services/outstation-car-rentals",
    h1: "Outstation Car Rental Services for Intercity Travel",
    badge: "Highway & Intercity Fleet",
    subtitle:
      "Reliable, highway-ready sedans, SUVs, and Tempo Travellers with experienced intercity drivers for stress-free road journeys.",
    heroImage: "/images/services/outstation-cabs.webp",
    heroImageAlt: "Outstation car rental SUV driving on Indian highway",
    primaryKeyword: "outstation car rental",
    secondaryKeywords: [
      "intercity car rental with driver",
      "outstation cab service India",
      "highway car hire with chauffeur",
    ],
    ctaType: "BOOKING",
    published: true,
    noIndex: false,
    overview:
      "Long-distance highway travel demands comfortable seating, dependable mechanical upkeep, and drivers who know expressways, hill roads, and state border permit rules. TEMP TRAVEL CAR RENTALS PVT LTD provides outstation car rental services for both corporate intercity visits and family highway holidays.",
    suitableFor: [
      "Weekend and holiday trips (e.g., Delhi–Jaipur, Delhi–Agra, Mumbai–Pune–Lonavala)",
      "Multi-day hill station itineraries (Shimla, Manali, Nainital, Rishikesh, Coorg)",
      "Corporate outstation factory, plant, and regional office visits",
      "Family pilgrimage and wedding outstation travel",
    ],
    benefits: [
      "Highway-experienced chauffeurs trained for expressway and hill driving",
      "Well-serviced vehicles with AC, clean interiors, and luggage carriers on request",
      "Transparent per-km pricing, driver allowance, and night halt terms",
      "24/7 roadside & dispatch coordination throughout your journey",
    ],
    vehicles: [
      { name: "Swift Dzire / Honda City", category: "Sedan", capacity: "4 Passengers", idealFor: "Economical & executive 2-4 person highway trips" },
      { name: "Ertiga / Innova Crysta / Hycross", category: "SUV / MUV", capacity: "6-7 Passengers", idealFor: "Comfortable family & hill-station outstation travel" },
      { name: "Toyota Fortuner", category: "Luxury SUV", capacity: "6-7 Passengers", idealFor: "Executive highway presence & rugged terrain" },
      { name: "Tempo Traveller (13-26 Seater)", category: "Group Van", capacity: "13-26 Passengers", idealFor: "Large families & corporate offsites" },
    ],
    bookingProcess: [
      "Choose 'Outstation' in our booking widget with origin, destination, and travel dates.",
      "Select one-way or round-trip and pick your preferred sedan, SUV, or Tempo Traveller.",
      "Review transparent km rate, minimum daily km rules (if applicable), and driver allowance.",
      "Receive driver details ahead of departure and enjoy safe intercity travel.",
    ],
    coverage:
      "Originating from Delhi NCR to Rajasthan, Uttarakhand, Himachal Pradesh, Punjab, and Uttar Pradesh, as well as intercity corridors from Mumbai, Pune, and Bangalore.",
    pricingExplanation:
      "Outstation car rentals are priced either as fixed point-to-point one-way fares or per-kilometer round-trip packages (typically with a standard daily minimum km slab plus driver day/night allowance). State taxes, tolls, and parking are clearly itemized.",
    safetyInfo:
      "All outstation vehicles carry valid All-India / state commercial permits, comprehensive insurance, first-aid readiness, and seasoned highway drivers.",
    faqs: [
      {
        question: "How are state taxes and highway tolls handled on outstation trips?",
        answer: "FASTag highway tolls, state border taxes, and parking fees are billed at actuals with receipts or included if specified in an all-inclusive corporate quote.",
      },
      {
        question: "What is driver day allowance and night halt?",
        answer: "For multi-day outstation trips, a standard daily driver allowance covers the chauffeur's meals, and a night halt charge applies if the vehicle is retained overnight outside the home city.",
      },
    ],
    relatedSlugs: ["one-way-outstation-taxi", "round-trip-outstation-taxi", "suv-car-rentals", "tempo-traveller-rentals"],
  },
  {
    slug: "one-way-outstation-taxi",
    routePrefix: "/services",
    title: "One-Way Outstation Taxi",
    seoTitle: "One-Way Outstation Taxi | Pay Single-Side Intercity Cab Fares",
    metaDescription:
      "Book a one-way outstation taxi for intercity drops without paying full round-trip return charges. Clean sedans and SUVs with verified highway drivers.",
    canonicalUrl: "https://www.temptravel.co.in/services/one-way-outstation-taxi",
    h1: "One-Way Outstation Taxi for Point-to-Point Intercity Drops",
    badge: "Single-Side Intercity Drop",
    subtitle:
      "Travelling to another city with no immediate return date? Book a dedicated one-way intercity cab and pay only for your drop journey.",
    heroImage: "/images/services/outstation-cabs.webp",
    heroImageAlt: "One-way outstation taxi for intercity point-to-point drops",
    primaryKeyword: "one way outstation taxi",
    secondaryKeywords: [
      "one way cab booking",
      "intercity one way taxi India",
      "Delhi to Jaipur one way cab",
    ],
    ctaType: "BOOKING",
    published: true,
    noIndex: false,
    overview:
      "When you are relocating, catching a flight from another metro airport, or staying out of town for several days, paying for an empty return cab makes little sense. Our One-Way Outstation Taxi service provides private, point-to-point intercity drops in clean sedans and SUVs.",
    suitableFor: [
      "Travelers heading to another city with open-ended or flight return plans",
      "Intercity airport drops (e.g., Gurugram/Noida/Agra/Jaipur to IGI Airport)",
      "Corporate executives moving between regional offices",
      "Students and families travelling comfortably with luggage",
    ],
    benefits: [
      "Dedicated private cab—never shared with strangers",
      "Single-side drop convenience without retaining the cab for days",
      "Door-to-door pickup and drop across intercity corridors",
      "Instant phone/online confirmation and clear fare breakdown",
    ],
    vehicles: [
      { name: "Swift Dzire / Amaze", category: "Compact Sedan", capacity: "4 Passengers", idealFor: "Budget-friendly solo & couple intercity drops" },
      { name: "Honda City / Verna", category: "Executive Sedan", capacity: "4 Passengers", idealFor: "Comfortable executive intercity transfers" },
      { name: "Ertiga / Innova Crysta", category: "SUV / MUV", capacity: "6-7 Passengers", idealFor: "Family & luggage-heavy one-way drops" },
    ],
    bookingProcess: [
      "Select 'Outstation -> One Way' in the booking widget or call our desk.",
      "Enter pickup city, drop city, date, and preferred vehicle type.",
      "Confirm the single-side quote and receive chauffeur assignment.",
      "Travel directly to your destination address safely.",
    ],
    coverage:
      "Popular one-way corridors include Delhi NCR to Agra, Jaipur, Chandigarh, Dehradun, Haridwar, and Mumbai–Pune–Nashik (subject to route availability).",
    pricingExplanation:
      "One-way outstation fares are quoted as a transparent point-to-point drop price or corridor slab, with toll and state tax terms clarified prior to dispatch.",
    safetyInfo:
      "Private commercial vehicles with verified chauffeurs and 24/7 dispatch monitoring until you reach your drop address.",
    faqs: [
      {
        question: "Is a one-way outstation cab shared with other passengers?",
        answer: "No. Every booking is an exclusive private vehicle reserved solely for you and your companions.",
      },
      {
        question: "Can I add a short en-route stop on a one-way trip?",
        answer: "Short refreshment stops are always fine; if you need an extended detour or sightseeing stop, mention it at booking so we can quote accurately.",
      },
    ],
    relatedSlugs: ["outstation-car-rentals", "round-trip-outstation-taxi", "airport-pickup-drop"],
  },
  {
    slug: "round-trip-outstation-taxi",
    routePrefix: "/services",
    title: "Round-Trip Outstation Taxi",
    seoTitle: "Round-Trip Outstation Taxi | Multi-Day Intercity Cab with Driver",
    metaDescription:
      "Hire a round-trip outstation taxi with a dedicated chauffeur for multi-day holidays, hill stations, and corporate outstation tours.",
    canonicalUrl: "https://www.temptravel.co.in/services/round-trip-outstation-taxi",
    h1: "Round-Trip Outstation Taxi for Multi-Day Journeys",
    badge: "Dedicated Multi-Day Chauffeur",
    subtitle:
      "Keep the same car and trusted driver throughout your outstation itinerary—from departure to local sightseeing and safe return.",
    heroImage: "/images/services/outstation-cabs.webp",
    heroImageAlt: "Round-trip outstation taxi for multi-day intercity family and corporate travel",
    primaryKeyword: "round trip outstation taxi",
    secondaryKeywords: [
      "multi day outstation cab hire",
      "round trip car rental with driver",
      "outstation sightseeing cab",
    ],
    ctaType: "BOOKING",
    published: true,
    noIndex: false,
    overview:
      "Multi-day outstation trips, spiritual circuits, and hill-station vacations are far smoother when your vehicle stays with you the entire time. With TEMP TRAVEL CAR RENTALS PVT LTD's Round-Trip Outstation Taxi service, your chauffeur handles highway driving, local destination sightseeing, and your return journey seamlessly.",
    suitableFor: [
      "2-to-10-day family vacations and multi-city circuits",
      "Corporate outstation audits, dealer meets, and regional roadshows",
      "Hill-station trips where local taxis are expensive or scarce",
      "Pilgrimage tours (Char Dham, Vaishno Devi, Mathura-Vrindavan, Shirdi)",
    ],
    benefits: [
      "Same vehicle and chauffeur throughout your entire multi-day itinerary",
      "Freedom to store luggage safely inside the car during sightseeing",
      "Flexible stopovers and local sightseeing included within total km billing",
      "Clear daily minimum km and driver allowance transparency",
    ],
    vehicles: [
      { name: "Compact & Executive Sedans", category: "Sedan", capacity: "4 Passengers", idealFor: "2-4 person weekend & business round trips" },
      { name: "Toyota Innova Crysta / Hycross", category: "Mid-Premium SUV", capacity: "6-7 Passengers", idealFor: "Long-distance multi-day family comfort" },
      { name: "13-26 Seater Tempo Travellers", category: "Group Van", capacity: "13-26 Passengers", idealFor: "Extended family & office group circuits" },
    ],
    bookingProcess: [
      "Choose 'Outstation -> Round Trip' in the booking widget with departure and return dates.",
      "Share your destination circuit and preferred vehicle category.",
      "Review per-km rate, daily minimum km norm, and driver allowance.",
      "Enjoy uninterrupted multi-day travel with 24/7 support.",
    ],
    coverage:
      "Available across all major North, West, and South India tourist and business circuits from Delhi NCR, Mumbai, Pune, and Bangalore.",
    pricingExplanation:
      "Round-trip outstation rentals are billed on total kilometers travelled (subject to standard daily minimum km per calendar day) plus daily driver allowance, tolls, parking, and state taxes.",
    safetyInfo:
      "Vehicles undergo pre-trip mechanical checks before long multi-day itineraries, and chauffeurs are experienced in highway and mountain driving.",
    faqs: [
      {
        question: "Is local sightseeing at the destination included in a round-trip booking?",
        answer: "Yes. Because the vehicle stays with you for the entire duration, local sightseeing at your destination is covered within your total round-trip kilometer billing.",
      },
      {
        question: "Can we extend our return date mid-trip?",
        answer: "Yes, simply notify our 24/7 dispatch desk in advance so we can extend the driver's schedule and update your duty slip.",
      },
    ],
    relatedSlugs: ["outstation-car-rentals", "one-way-outstation-taxi", "domestic-tour-packages", "tempo-traveller-rentals"],
  },
  {
    slug: "luxury-car-rentals",
    routePrefix: "/services",
    title: "Luxury and Executive Car Rentals",
    seoTitle: "Luxury & Executive Car Rentals with Chauffeur | Mercedes, BMW, Audi",
    metaDescription:
      "Hire luxury and executive chauffeur-driven cars including Mercedes-Benz E-Class, BMW 5 Series, Audi A6, and Toyota Fortuner for VIPs, corporates & weddings.",
    canonicalUrl: "https://www.temptravel.co.in/services/luxury-car-rentals",
    h1: "Luxury & Executive Chauffeur-Driven Car Rentals",
    badge: "VIP & Executive Class",
    subtitle:
      "Arrive in unmistakable comfort and executive style with Mercedes-Benz, BMW, Audi, and Toyota Fortuner vehicles driven by protocol-trained chauffeurs.",
    heroImage: "/images/hero-cover.png",
    heroImageAlt: "Luxury and executive chauffeur-driven car rental fleet",
    primaryKeyword: "luxury car rental with chauffeur",
    secondaryKeywords: [
      "Mercedes E Class rental with driver",
      "BMW executive car hire India",
      "VIP wedding and corporate luxury car rental",
    ],
    ctaType: "BOOKING",
    published: true,
    noIndex: false,
    overview:
      "Certain occasions—board meetings, diplomatic visits, investor roadshows, and high-profile weddings—call for flagship automotive comfort and discreet, impeccably trained chauffeurs. TEMP TRAVEL CAR RENTALS PVT LTD offers luxury and executive car rentals maintained to showroom standards.",
    suitableFor: [
      "CXOs, board directors, visiting dignitaries, and VIP celebrities",
      "High-stakes corporate roadshows, summits, and MICE events",
      "Luxury wedding entries, bridal cars, and VIP family hospitality",
      "Premium airport transfers and red-carpet event arrivals",
    ],
    benefits: [
      "Flagship luxury sedans and SUVs maintained in immaculate condition",
      "Well-groomed, uniformed chauffeurs trained in VIP etiquette & discretion",
      "Flexible 4hr, 8hr, 12hr, airport transfer, and outstation packages",
      "Dedicated coordination desk for multi-car VIP convoy movements",
    ],
    vehicles: [
      { name: "Mercedes-Benz E-Class / S-Class", category: "Luxury Sedan", capacity: "3-4 Passengers", idealFor: "Executive VIPs & luxury weddings" },
      { name: "BMW 5 Series / 7 Series", category: "Ultra Luxury Sedan", capacity: "3-4 Passengers", idealFor: "Board travel & diplomatic hospitality" },
      { name: "Audi A6 / Q7", category: "Luxury Executive", capacity: "4-6 Passengers", idealFor: "Corporate events & VIP transfers" },
      { name: "Toyota Fortuner 4x4", category: "Luxury SUV", capacity: "6-7 Passengers", idealFor: "Commanding highway & VIP convoy travel" },
    ],
    bookingProcess: [
      "Browse our Luxury fleet or submit your preferred model, date, and city.",
      "Receive a custom luxury chauffeur quotation and availability confirmation.",
      "Finalize itinerary timings, dress-code/protocol notes, and payment.",
      "Experience punctual, white-glove chauffeur service.",
    ],
    coverage:
      "Available across Delhi NCR (New Delhi, Gurugram, Noida) and major metropolitan centers subject to model-specific fleet scheduling.",
    pricingExplanation:
      "Luxury car rentals are quoted by model and package duration (4hr/40km, 8hr/80km, airport transfer, or multi-day event/outstation). Advance booking is recommended for specific luxury models.",
    safetyInfo:
      "All luxury vehicles carry comprehensive insurance, verified commercial credentials, and senior chauffeurs with clean driving records.",
    faqs: [
      {
        question: "How early should I book a Mercedes, BMW, or Audi?",
        answer: "We recommend booking luxury models at least 24 to 72 hours in advance—especially during wedding seasons and major corporate summits—to guarantee your preferred model.",
      },
      {
        question: "Do luxury car rentals include a chauffeur?",
        answer: "Yes, all our luxury and executive vehicles are strictly chauffeur-driven for safety, protocol, and convenience.",
      },
    ],
    relatedSlugs: ["suv-car-rentals", "airport-transfers", "corporate-car-rental"],
  },
  {
    slug: "suv-car-rentals",
    routePrefix: "/services",
    title: "SUV and Premium Car Rentals",
    seoTitle: "SUV & Premium Car Rentals | Innova Crysta, Hycross, Ertiga & Fortuner",
    metaDescription:
      "Rent spacious 6-7 seater SUVs and MUVs including Toyota Innova Crysta, Innova Hycross, Ertiga, and Fortuner with professional drivers across India.",
    canonicalUrl: "https://www.temptravel.co.in/services/suv-car-rentals",
    h1: "SUV & Premium 6-7 Seater Car Rentals with Chauffeur",
    badge: "Spacious Comfort Fleet",
    subtitle:
      "Extra legroom, dual-zone AC, and generous luggage space—hire Innova Crysta, Hycross, Ertiga, Carens, or Fortuner for family and executive travel.",
    heroImage: "/images/fleet-suv.png",
    heroImageAlt: "Premium SUV car rental fleet including Innova Crysta and Fortuner",
    primaryKeyword: "SUV car rental with driver",
    secondaryKeywords: [
      "Innova Crysta on rent",
      "7 seater car rental India",
      "Toyota Fortuner rental with chauffeur",
    ],
    ctaType: "BOOKING",
    published: true,
    noIndex: false,
    overview:
      "When 4-seater sedans feel cramped for highway journeys, airport luggage, or team travel, a chauffeur-driven SUV or MUV delivers unmatched comfort. From value-driven 7-seaters like Maruti Ertiga and Kia Carens to India's favorite highway cruiser—the Toyota Innova Crysta—and flagship Toyota Fortuner, we match the right SUV to your trip.",
    suitableFor: [
      "Families of 5-7 travelling with multiple suitcases",
      "Corporate teams attending outstation meetings and site inspections",
      "Mountain and hill-station road trips requiring higher ground clearance",
      "Airport pickups for international guests with heavy baggage",
    ],
    benefits: [
      "Spacious 6-seater (captain seats) and 7-seater cabin configurations",
      "Strong suspension and powerful AC suited for Indian highways & hills",
      "Ample boot space + roof-carrier options for group outstation travel",
      "Available for local hourly slabs, airport transfers, and outstation circuits",
    ],
    vehicles: [
      { name: "Maruti Ertiga / XL6 / Kia Carens", category: "Subcompact SUV / MUV", capacity: "6-7 Passengers", idealFor: "Value-packed family & city group rides" },
      { name: "Toyota Innova Crysta / Hycross", category: "Mid-Premium SUV", capacity: "6-7 Passengers", idealFor: "Long-distance corporate & family comfort" },
      { name: "Toyota Fortuner", category: "Luxury SUV", capacity: "6-7 Passengers", idealFor: "VIP highway presence & terrain capability" },
    ],
    bookingProcess: [
      "Select your trip type (Local, Airport, or Outstation) and choose SUV category.",
      "Specify passenger count, luggage volume, and captain-seat preference if needed.",
      "Confirm transparent tariff and receive assigned vehicle & driver details.",
      "Enjoy comfortable, spacious chauffeur-driven travel.",
    ],
    coverage:
      "Available across Delhi NCR and major metro hubs including Mumbai, Pune, and Bangalore.",
    pricingExplanation:
      "SUV rental rates vary by class (Subcompact MUV like Ertiga vs. Mid-Premium Innova Crysta vs. Luxury Fortuner) and package type (8hr/80km local, airport drop, or per-km outstation).",
    safetyInfo:
      "All SUVs are maintained on strict preventive service schedules with commercial permits, working seatbelts on all rows, and verified drivers.",
    faqs: [
      {
        question: "Can I request a 6-seater Innova Crysta with captain seats?",
        answer: "Yes, you can mention your preference for 6-seater captain seats or 7-seater bench configuration while booking, subject to fleet scheduling.",
      },
      {
        question: "How many suitcases fit in an Innova Crysta or Ertiga?",
        answer: "With 5-6 passengers, an Innova Crysta comfortably accommodates 4-5 medium/large suitcases; for 7 passengers with heavy luggage, a roof carrier can be requested.",
      },
    ],
    relatedSlugs: ["outstation-car-rentals", "luxury-car-rentals", "tempo-traveller-rentals", "airport-pickup-drop"],
  },
  {
    slug: "tempo-traveller-rentals",
    routePrefix: "/services",
    title: "Tempo Traveller and Group Transportation",
    seoTitle: "Tempo Traveller & Group Bus Rentals | 13, 17 & 26 Seater Hire",
    metaDescription:
      "Book 13-seater, 17-seater, and 26-seater Tempo Travellers and luxury buses for corporate offsites, family tours, weddings, and group pilgrimages.",
    canonicalUrl: "https://www.temptravel.co.in/services/tempo-traveller-rentals",
    h1: "Tempo Traveller & Group Transportation Rentals",
    badge: "Group & Offsite Travel",
    subtitle:
      "Travel together in spacious push-back AC Tempo Travellers (13 to 26 seaters) and corporate coaches for offsites, weddings, and family tours.",
    heroImage: "/images/fleet-suv.png",
    heroImageAlt: "Tempo Traveller and group transportation rental for corporate and family tours",
    primaryKeyword: "Tempo Traveller rental",
    secondaryKeywords: [
      "17 seater Tempo Traveller on rent",
      "corporate offsite bus rental",
      "group tour vehicle hire India",
    ],
    ctaType: "BOOKING",
    published: true,
    noIndex: false,
    overview:
      "Splitting a group across three or four separate cars adds cost, coordination headaches, and parking delays. TEMP TRAVEL CAR RENTALS PVT LTD offers clean, air-conditioned Tempo Travellers and group coaches so your entire team, wedding party, or extended family travels together comfortably.",
    suitableFor: [
      "Corporate team offsites, conferences, and factory visits",
      "Extended family holidays and destination wedding guest shuttles",
      "College excursions, sports teams, and spiritual group yatras",
      "Large airport group arrivals with bulky luggage",
    ],
    benefits: [
      "Multiple seating capacities: 13-seater, 17-seater, 20/26-seater & coaches",
      "Push-back reclining seats, high-roof standing comfort & powerful AC",
      "Dedicated luggage bay / rear carrier for group suitcases",
      "Experienced heavy-vehicle commercial drivers familiar with hill & highway routes",
    ],
    vehicles: [
      { name: "13-Seater Executive Tempo Traveller", category: "Group Minibus", capacity: "12-13 Passengers", idealFor: "Small corporate teams & joint families" },
      { name: "17-Seater Luxury Tempo Traveller", category: "Group Minibus", capacity: "16-17 Passengers", idealFor: "Outstation circuits & weekend offsites" },
      { name: "26-Seater / Tourist Bus", category: "Group Coach", capacity: "25-45 Passengers", idealFor: "Large corporate events & wedding guest movements" },
    ],
    bookingProcess: [
      "Share your group size, luggage needs, travel dates, and route plan.",
      "Get a clear Tempo Traveller / bus quote including per-km, daily km, and permit norms.",
      "Confirm booking with advance payment and receive vehicle/driver details.",
      "Board together from your designated pickup point.",
    ],
    coverage:
      "Available from Delhi NCR to Himachal, Uttarakhand, Rajasthan, and Golden Triangle circuits, plus group rentals in Mumbai, Pune, and Bangalore.",
    pricingExplanation:
      "Tempo Traveller rentals are quoted on local full-day slabs (8hr/80km or 12hr/120km) or outstation per-km rates with standard daily minimum km, driver allowance, state taxes, and tolls.",
    safetyInfo:
      "Operated with valid commercial tourist permits, heavy-vehicle licensed drivers, first-aid kits, and regular brake/tyre safety inspections.",
    faqs: [
      {
        question: "Which Tempo Traveller size is best for 12 people with suitcases?",
        answer: "For 12 passengers carrying full outstation suitcases, a 13-seater or 17-seater Tempo Traveller provides comfortable seating without crowding the aisle.",
      },
      {
        question: "Do you provide Tempo Travellers for wedding guest pickups?",
        answer: "Yes, we handle multi-trip wedding venue shuttles, airport/railway group pickups, and baraat family logistics.",
      },
    ],
    relatedSlugs: ["suv-car-rentals", "round-trip-outstation-taxi", "domestic-tour-packages", "corporate-transportation"],
  },
  {
    slug: "domestic-tour-packages",
    routePrefix: "/tours",
    title: "Domestic Tour Packages",
    seoTitle: "Domestic Tour Packages India | Chauffeur-Driven Holiday Itineraries",
    metaDescription:
      "Explore customized domestic tour packages across Rajasthan, Himachal, Uttarakhand, Goa, Kerala, and Golden Triangle with chauffeur-driven cars and hotels.",
    canonicalUrl: "https://www.temptravel.co.in/tours/domestic-tour-packages",
    h1: "Domestic Tour Packages Across India with Chauffeur Transport",
    badge: "Curated India Holidays",
    subtitle:
      "Handcrafted Golden Triangle, Himalayan, coastal, and heritage itineraries paired with reliable private cars and verified hotels.",
    heroImage: "/images/services/domestic-tours.webp",
    heroImageAlt: "Domestic tour packages across India with chauffeur-driven car",
    primaryKeyword: "domestic tour packages India",
    secondaryKeywords: [
      "India holiday packages with car and driver",
      "Golden Triangle tour package",
      "family domestic tour packages",
    ],
    ctaType: "TOUR",
    published: true,
    noIndex: false,
    overview:
      "Discover India at your own pace without rigid group-bus schedules. TEMP TRAVEL CAR RENTALS PVT LTD curates domestic tour packages combining private chauffeur-driven vehicles, thoughtfully selected accommodations, and flexible sightseeing routes across North, West, South, and East India.",
    suitableFor: [
      "Families seeking safe, comfortable road-and-stay holidays",
      "Couples and honeymooners looking for scenic private itineraries",
      "NRIs and inbound visitors touring the Golden Triangle (Delhi–Agra–Jaipur)",
      "Corporate groups planning domestic leisure offsites",
    ],
    benefits: [
      "Private chauffeur-driven sedan, Innova Crysta, or Tempo Traveller throughout",
      "Customizable day-by-day sightseeing without rushing",
      "Single point of contact for both transport and hotel coordination",
      "Transparent package inclusions and exclusions upfront",
    ],
    vehicles: [
      { name: "Executive Sedan", category: "Sedan", capacity: "2-4 Travelers", idealFor: "Couples & small family domestic tours" },
      { name: "Toyota Innova Crysta", category: "Premium SUV", capacity: "4-6 Travelers", idealFor: "Hill stations & Rajasthan heritage circuits" },
      { name: "Tempo Traveller", category: "Group Van", capacity: "10-20 Travelers", idealFor: "Joint families & group holiday tours" },
    ],
    bookingProcess: [
      "Explore our active tour listings or tell us your preferred region, dates, and budget.",
      "Receive a tailored day-wise itinerary with vehicle and stay options.",
      "Refine stops and confirm with transparent booking terms.",
      "Travel stress-free with dedicated trip support from arrival to return.",
    ],
    coverage:
      "Popular domestic circuits include Delhi–Agra–Jaipur, Shimla–Manali, Rishikesh–Mussoorie–Nainital, Udaipur–Jodhpur–Jaisalmer, Goa, Kerala, and Kashmir.",
    pricingExplanation:
      "Package pricing depends on travel season, hotel category, passenger count, and vehicle choice. Browse live tours on /tours or request a tailored quote.",
    safetyInfo:
      "Every tour vehicle is commercially permitted for inter-state tourist travel and driven by experienced highway/hill chauffeurs.",
    faqs: [
      {
        question: "Can I book only the chauffeur-driven car for my own hotel bookings?",
        answer: "Yes! You can either book a complete car + hotel tour package or hire our round-trip outstation car/Tempo Traveller independently.",
      },
      {
        question: "Are monument entry tickets included in domestic tour packages?",
        answer: "Each itinerary clearly lists inclusions and exclusions; monument tickets and personal activities are typically excluded unless requested.",
      },
    ],
    relatedSlugs: ["international-tour-packages", "customized-travel-packages", "round-trip-outstation-taxi"],
  },
  {
    slug: "international-tour-packages",
    routePrefix: "/tours",
    title: "International Tour Packages",
    seoTitle: "International Tour Packages from India | Custom Overseas Holidays",
    metaDescription:
      "Plan seamless international tour packages from India including airport transfers, curated itineraries, stays, and group corporate offsites.",
    canonicalUrl: "https://www.temptravel.co.in/tours/international-tour-packages",
    h1: "International Tour Packages & Overseas Travel Planning",
    badge: "Global Leisure & MICE",
    subtitle:
      "End-to-end overseas holiday planning, Indian airport transfers, curated hotel stays, and guided sightseeing for families and corporate groups.",
    heroImage: "/images/services/international-tours.webp",
    heroImageAlt: "International tour packages and global holiday travel from India",
    primaryKeyword: "international tour packages from India",
    secondaryKeywords: [
      "customized international holiday packages",
      "corporate offsite international tours",
      "family overseas tour planner India",
    ],
    ctaType: "TOUR",
    published: true,
    noIndex: false,
    overview:
      "Planning an overseas trip involves coordinating flights, Indian home-to-airport transfers, international ground logistics, hotels, and sightseeing smoothly. TEMP TRAVEL CAR RENTALS PVT LTD helps families, couples, and corporate teams design stress-free international tour packages with transparent inclusions.",
    suitableFor: [
      "Families planning hassle-free international vacations",
      "Honeymooners seeking curated resort & sightseeing stays",
      "Corporate organizations hosting annual international offsites & incentive trips",
      "Group travelers wanting coordinated Indian airport drops and overseas transfers",
    ],
    benefits: [
      "Seamless home-to-Indian-airport chauffeur transfers included in planning",
      "Curated itineraries tailored to your pace, dietary needs, and interests",
      "Clear breakdown of flights, stays, transfers, and visa guidance",
      "Dedicated travel desk assistance before and during travel",
    ],
    vehicles: [
      { name: "IGI / Metro Airport Chauffeur Sedan", category: "India Airport Drop", capacity: "1-4 Travelers", idealFor: "Smooth departure & arrival transfers in India" },
      { name: "Innova Crysta (Heavy Luggage)", category: "India Airport SUV", capacity: "4-6 Travelers", idealFor: "Families with international check-in bags" },
      { name: "Destination Private Coaches / Vans", category: "Overseas Transfers", capacity: "Custom Group", idealFor: "Sightseeing & airport transfers abroad" },
    ],
    bookingProcess: [
      "Share your destination interest, travel month, passport readiness, and group size.",
      "Review a custom day-by-day international itinerary and cost estimate.",
      "Confirm inclusions, hotel tiers, and booking schedule.",
      "Enjoy coordinated Indian airport pickup/drop and overseas ground support.",
    ],
    coverage:
      "Popular international destinations include UAE (Dubai/Abu Dhabi), Thailand, Singapore, Malaysia, Bali, Vietnam, Maldives, and European circuits.",
    pricingExplanation:
      "International package quotes depend on airfare seasonality, hotel star category, group size, and activity inclusions. Contact our tour desk for a current quote.",
    safetyInfo:
      "We partner with vetted ground operators and provide clear cancellation/refund terms prior to booking confirmation.",
    faqs: [
      {
        question: "Do your international packages include Indian airport pickup and drop?",
        answer: "Yes, we can bundle doorstep chauffeur pickup and drop to your Indian departure airport so your trip starts and ends smoothly.",
      },
      {
        question: "Can you customize corporate incentive trips abroad?",
        answer: "Yes, we design MICE and corporate offsite itineraries with group hotel blocks, conference venues, and airport transfers.",
      },
    ],
    relatedSlugs: ["domestic-tour-packages", "customized-travel-packages", "airport-transfers"],
  },
  {
    slug: "customized-travel-packages",
    routePrefix: "/tours",
    title: "Customized Travel Packages",
    seoTitle: "Customized Travel Packages India | Tailor-Made Trips & MICE Mobility",
    metaDescription:
      "Design 100% customized travel packages in India with bespoke multi-city routes, preferred vehicle classes, flexible pace, and dedicated travel desk support.",
    canonicalUrl: "https://www.temptravel.co.in/tours/customized-travel-packages",
    h1: "Customized Travel Packages & Tailor-Made Mobility",
    badge: "Bespoke Itineraries",
    subtitle:
      "Every traveler is unique—build your own multi-city route, vehicle mix, hotel standard, and sightseeing pace with our travel specialists.",
    heroImage: "/images/services/customized-travel.webp",
    heroImageAlt: "Customized travel packages and tailor-made multi-city road trips",
    primaryKeyword: "customized travel packages India",
    secondaryKeywords: [
      "tailor made India tour with driver",
      "custom MICE event transportation",
      "bespoke family holiday planner",
    ],
    ctaType: "TOUR",
    published: true,
    noIndex: false,
    overview:
      "Off-the-shelf itineraries rarely fit multi-generational families, corporate leadership delegations, or niche special-interest travelers. Our Customized Travel Packages team builds your journey from scratch—combining exact pickup timings, preferred car or Tempo Traveller models, curated stays, and flexible sightseeing.",
    suitableFor: [
      "Multi-generational families needing relaxed pacing and accessible vehicles",
      "MICE event planners coordinating multi-vehicle airport & venue logistics",
      "Photography, heritage, wellness, and culinary special-interest groups",
      "Corporate delegations combining business meetings with weekend leisure",
    ],
    benefits: [
      "100% flexible route, duration, and daily start/end timings",
      "Mix-and-match fleet options (Luxury Sedans, Innova Crysta, Tempo Travellers)",
      "Dedicated itinerary coordinator from planning through trip completion",
      "Transparent, itemized costing with zero hidden itinerary padding",
    ],
    vehicles: [
      { name: "Executive & Luxury Sedans", category: "Sedan / Luxury", capacity: "2-4 Travelers", idealFor: "Couples & bespoke VIP itineraries" },
      { name: "Innova Crysta / Fortuner", category: "Premium SUV", capacity: "4-7 Travelers", idealFor: "Custom multi-city family road trips" },
      { name: "Tempo Travellers & Multi-Car Convoys", category: "Group Fleet", capacity: "10-50+ Travelers", idealFor: "MICE events, weddings & custom offsites" },
    ],
    bookingProcess: [
      "Tell us your dream destinations, group profile, dates, and travel style.",
      "Collaborate with our travel desk on a custom draft itinerary and fleet plan.",
      "Approve transparent pricing and lock in vehicles and stays.",
      "Travel seamlessly with live support whenever plans evolve.",
    ],
    coverage:
      "Available for custom itineraries starting from Delhi NCR, Mumbai, Pune, Bangalore, and across Pan-India tourist corridors.",
    pricingExplanation:
      "Custom packages are quoted transparently based on your finalized route, vehicle selection, accommodation tier, and special requests.",
    safetyInfo:
      "Every custom itinerary is backed by vetted commercial transport, verified drivers, and 24/7 dispatch assistance.",
    faqs: [
      {
        question: "Can I combine corporate meetings and leisure sightseeing in one custom package?",
        answer: "Yes, we frequently design bleisure itineraries where executives attend weekday business meetings and transition seamlessly into weekend sightseeing.",
      },
      {
        question: "How quickly can I get a customized itinerary proposal?",
        answer: "Submit your inquiry via our Contact or Tour Desk and our team will prepare a tailored route and fleet proposal promptly.",
      },
    ],
    relatedSlugs: ["domestic-tour-packages", "international-tour-packages", "luxury-car-rentals", "tempo-traveller-rentals"],
  },
];
