export interface ClientStat {
  label: string;
  value: string;
}

export interface ClientService {
  title: string;
  description: string;
  icon: string;
}

export interface ClientReview {
  author: string;
  town: string;
  rating: number;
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
  primaryColor: string;
  accentColor: string;
}

export interface ClientConfig {
  businessName: string;
  tagline: string;
  description: string;
  tradeCategory: string;
  phoneDisplay: string;
  phoneHref: string;
  smsHref?: string;
  email: string;
  emailHref: string;
  address?: string;
  serviceAreas: string[];
  licenseNumber?: string;
  announcementBadge: boolean;
  theme: ClientTheme;
  stats: ClientStat[];
  services: ClientService[];
  hours: ClientHour[];
  reviews: ClientReview[];
  faq: ClientFAQ[];
}

// Replace these sample values with accurate business details before publishing.
export const clientConfig: ClientConfig = {
  businessName: "[Business Name]",
  tagline: "[A short headline describing your business]",
  description: "[Add a brief introduction to your business, the services you provide, and the customers or areas you serve.]",
  tradeCategory: "[Business Category]",
  phoneDisplay: "[Phone Number]",
  // Replace these fictional example targets with the business's real contact details.
  phoneHref: "tel:+15555550100",
  smsHref: "sms:+15555550100",
  email: "[Email Address]",
  emailHref: "mailto:hello@example.com",
  address: "[Street Address, City, State ZIP]",
  serviceAreas: ["[City or Area]", "[City or Area]", "[City or Area]", "[City or Area]"],
  licenseNumber: "[License, certification, or credential]",
  announcementBadge: false,
  theme: {
    primaryColor: "#0f172a",
    accentColor: "#0284c7"
  },
  stats: [
    { label: "[Customer Rating]", value: "[Rating]" },
    { label: "[Availability]", value: "[Your Hours]" },
    { label: "[Years in Business]", value: "[Years in Business]" },
    { label: "[Key Benefit]", value: "[Your Promise]" }
  ],
  services: [
    { title: "[Service One]", description: "[Describe this service and the value it provides to your customers.]", icon: "Briefcase" },
    { title: "[Service Two]", description: "[Describe this service and the value it provides to your customers.]", icon: "Building" },
    { title: "[Service Three]", description: "[Describe this service and the value it provides to your customers.]", icon: "Sparkles" },
    { title: "[Service Four]", description: "[Describe this service and the value it provides to your customers.]", icon: "CircleHelp" },
    { title: "[Service Five]", description: "[Describe this service and the value it provides to your customers.]", icon: "CheckCircle2" },
    { title: "[Service Six]", description: "[Describe this service and the value it provides to your customers.]", icon: "Search" }
  ],
  hours: [
    { days: "[Days of the week]", time: "[Opening hours]" },
    { days: "[Weekend or additional days]", time: "[Opening hours]" },
    { days: "[Holiday or special hours]", time: "[Availability]" }
  ],
  reviews: [
    { author: "[Customer Name]", town: "[City or Area]", rating: 0, text: "[Add an authentic customer review here, with permission.]" },
    { author: "[Customer Name]", town: "[City or Area]", rating: 0, text: "[Add an authentic customer review here, with permission.]" },
    { author: "[Customer Name]", town: "[City or Area]", rating: 0, text: "[Add an authentic customer review here, with permission.]" }
  ],
  faq: [
    { question: "[What is a common question customers ask?]", answer: "[Add a clear, accurate answer to this question.]" },
    { question: "[What should customers know before booking?]", answer: "[Explain your process, pricing, or next steps.]" },
    { question: "[What areas do you serve?]", answer: "[List the locations or service area you cover.]" },
    { question: "[What guarantees or policies do you offer?]", answer: "[Describe only the policies or guarantees your business actually provides.]" }
  ]
};
