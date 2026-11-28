export interface ClientStat {
  label: string;
  value: string;
}

export interface ClientService {
  title: string;
  description: string;
  icon: string; // Lucide icon name, e.g. "Wrench", "Flame", "Droplets", "ShieldAlert", "Search", "Bath"
}

export interface ClientReview {
  author: string;
  town: string;
  rating: number; // 1 to 5
  text: string;
}

export interface ClientHour {
  days: string;
  time: string;
}

export interface ClientFAQ {
  question: string;
  answer: string;
}

export interface ClientTheme {
  primaryColor: string; // e.g. slate/navy hex or identifier
  accentColor: string;  // crisp blue/sky
}

export interface ClientConfig {
  businessName: string;
  tagline: string;
  description: string; // Crisp 2-3 sentence plain-English summary of identity, specialty, and territory
  tradeCategory: string;
  phoneDisplay: string;
  phoneHref: string;
  smsHref?: string;
  email: string;
  emailHref: string;
  address?: string;
  serviceAreas: string[];
  licenseNumber?: string;
  emergencyBadge: boolean;
  theme: ClientTheme;
  stats: ClientStat[];
  services: ClientService[];
  hours: ClientHour[];
  reviews: ClientReview[];
  faq: ClientFAQ[];
}

export const clientConfig: ClientConfig = {
  businessName: "Waltham Precision Plumbing & Heating",
  tagline: "Trusted Local Masters for Fast Plumbing, Heating & Drain Solutions",
  description: "Waltham Precision Plumbing & Heating is an independent, locally operated team providing master-level residential and commercial trade services across Greater Boston. We specialize in fast emergency leak remediation, high-efficiency boiler and water heater installations, and comprehensive drain cleaning. Backed by guaranteed flat-rate pricing and licensed technicians, we make solving property issues simple and stress-free.",
  tradeCategory: "Licensed Plumbing & Heating Contractors",
  phoneDisplay: "(781) 555-0192",
  phoneHref: "tel:+17815550192",
  smsHref: "sms:+17815550192",
  email: "service@walthamprecisionplumbing.example",
  emailHref: "mailto:service@walthamprecisionplumbing.example",
  address: "142 Prospect Street, Waltham, MA 02453",
  serviceAreas: [
    "Waltham",
    "Newton",
    "Watertown",
    "Belmont",
    "Lexington",
    "Wellesley",
    "Needham",
    "Arlington"
  ],
  licenseNumber: "MA Master Plumber Lic #18492 & Gas Fitter #19204",
  emergencyBadge: true,
  theme: {
    primaryColor: "#0f172a", // slate-900 / navy
    accentColor: "#0284c7"   // sky-600
  },
  stats: [
    { label: "Google Verified Rating", value: "4.9 ★" },
    { label: "Emergency Response", value: "24/7 Available" },
    { label: "Local Trade Experience", value: "18+ Years" },
    { label: "Upfront Fixed Pricing", value: "100% Guaranteed" }
  ],
  services: [
    {
      title: "Emergency Plumbing & Leak Repair",
      description: "Rapid response to burst pipes, ceiling leaks, active water damage, and failing valves before water wrecks your home.",
      icon: "ShieldAlert"
    },
    {
      title: "Water Heaters & Tankless Systems",
      description: "Comprehensive installation, maintenance, and emergency replacements for traditional tank and high-efficiency tankless units.",
      icon: "Flame"
    },
    {
      title: "Drain Cleaning & Hydro-Jetting",
      description: "Complete clearing of stubborn sink, shower, and main sewer line blockages with heavy-duty mechanical snaking and camera inspections.",
      icon: "Droplets"
    },
    {
      title: "Boiler & Heating System Service",
      description: "Annual tune-ups, zone valve repairs, circulator pump replacements, and high-efficiency gas boiler upgrades for Massachusetts winters.",
      icon: "FlameKindling"
    },
    {
      title: "Bathroom & Kitchen Fixtures",
      description: "Professional installation of high-performance toilets, faucets, garbage disposals, deep soaking tubs, and custom shower valves.",
      icon: "Bath"
    },
    {
      title: "Gas Piping & Line Safety Inspections",
      description: "Licensed master gas fitting for stove connections, standby generators, outdoor fire pits, and comprehensive code compliance checks.",
      icon: "Wrench"
    }
  ],
  hours: [
    { days: "Monday - Friday", time: "7:00 AM - 6:00 PM" },
    { days: "Saturday", time: "8:00 AM - 4:00 PM" },
    { days: "Sunday", time: "Emergency On-Call Only" },
    { days: "Emergency Dispatch", time: "24 Hours / 7 Days a Week" }
  ],
  reviews: [
    {
      author: "David M.",
      town: "Waltham",
      rating: 5,
      text: "Our main line backed up on a freezing Saturday evening. Waltham Precision had a master technician at our house in under 45 minutes. Upfront pricing, spotless cleanup, and polite professionals. Saved our basement!"
    },
    {
      author: "Sarah K.",
      town: "Newton",
      rating: 5,
      text: "Replaced our 15-year-old leaking water heater with a high-efficiency Navien tankless system. The crew walked us through every rebate, finished ahead of schedule, and left the utility room cleaner than they found it."
    },
    {
      author: "Robert T.",
      town: "Belmont",
      rating: 5,
      text: "Fair, transparent, and honest tradespeople. They diagnosed a tricky pressure valve issue that two other companies couldn't figure out. Highly recommended for any homeowner in the Greater Boston area."
    }
  ],
  faq: [
    {
      question: "Do you offer genuine 24/7 emergency service?",
      answer: "Yes. When you call our emergency line outside standard business hours, your call is immediately routed to our on-call licensed master technician—not an automated answering service. We dispatch trucks stocked with core emergency parts."
    },
    {
      question: "How does your pricing work? Are there surprise charges?",
      answer: "We strictly practice transparent, upfront flat-rate pricing. Before any wrench touches a pipe, our technician inspects the issue and presents you with a clear, written estimate with exact options. You approve the price before work begins."
    },
    {
      question: "Are your technicians fully licensed, insured, and background-checked?",
      answer: "Every member of our team is fully licensed in Massachusetts, thoroughly background-checked, drug-tested, and covered by comprehensive general liability and workers' compensation insurance."
    },
    {
      question: "Do you offer warranties on your labor and installed parts?",
      answer: "All our standard repairs and installations carry our 1-Year Craftsmanship Guarantee in addition to all full manufacturer equipment warranties on water heaters, boilers, and fixtures."
    }
  ]
};
