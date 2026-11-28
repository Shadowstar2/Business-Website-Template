# High-Converting Local Service Business Website Template

A clean, modern, high-converting static website template tailored for local trade and service businesses (plumbers, electricians, HVAC technicians, roofers, landscapers, cleaners, and contractors). Built with **React 18**, **TypeScript**, **Vite**, **Tailwind CSS**, and **lucide-react**.

---

## ⚡ Zero-Friction Architecture

**All business-specific content is isolated in a single strongly-typed file:**
👉 [`src/config/client.ts`](file:///C:/Yang/Business%20Website%20Template/src/config/client.ts)

There are **zero hardcoded business names, phone numbers, addresses, service lists, or hours** anywhere in the React components. To white-label or re-deploy this site for a new client:
1. Open `src/config/client.ts`.
2. Update the `clientConfig` object with the client's information.
3. Run `npm run build` — the static output in `dist/` is instantly ready for Cloudflare Pages, Vercel, Netlify, or any static hosting.

---

## 📱 Mobile-First Multi-Channel Direct Contact

- **Hero Action Group**: Prominently features the business overview `description`, followed by an immediate 3-channel contact group:
  - 📞 **Call** (`clientConfig.phoneHref` — `tel:`)
  - 💬 **Text** (`clientConfig.smsHref` — `sms:`, shown when provided)
  - ✉️ **Email** (`clientConfig.emailHref` — `mailto:`)
- **Mobile Sticky Bottom Bar (`md:hidden`)**: Fixed 1-thumb contact bar with large touch targets (`min-h-[48px]`) providing one-tap **Call**, **Text**, and **Email** access without covering page content (`pb-20` body buffer).
- **Direct Contact Section (`#contact`)**: High-contrast contact hub with Call / Text / Email buttons, operating hours note, and service region tags.
- **Sticky Top Navbar**: Business monogram badge, anchor navigation (`#services`, `#reviews`, `#areas-hours`, `#faq`, `#contact`), and quick call / contact CTAs.
- **Services Grid**: 3-column responsive grid reading directly from `clientConfig.services` with crisp Lucide icons and hover states.
- **Service Areas & Business Hours Split Section**:
  - Interactive towns/cities served pills.
  - Formatted hours table + state licensing & insurance verification badge.
- **Customer Reviews Section**: 3-column testimonial cards with 5-star ratings, author name, town, and verified customer tags.
- **Interactive FAQ Accordion**: Expandable Q&A accordion addressing common customer concerns.
- **Clean Footer**: Structured contact details, trade licensing, dynamic copyright year, and service zone tags.

---

## 🛠️ Quickstart

### Development
```bash
npm install
npm run dev
```

### Production Build
```bash
npm run build
```
The optimized static build will be placed in `dist/`.

---

## ⚙️ Configuration Schema (`src/config/client.ts`)

```typescript
export interface ClientConfig {
  businessName: string;
  tagline: string;
  description: string; // Crisp 2-3 sentence summary of identity, specialty, and territory
  tradeCategory: string;
  phoneDisplay: string;
  phoneHref: string;   // e.g. "tel:+17815550192"
  smsHref?: string;    // e.g. "sms:+17815550192"
  email: string;
  emailHref: string;   // e.g. "mailto:service@example.com"
  address?: string;
  serviceAreas: string[];
  licenseNumber?: string;
  emergencyBadge: boolean;
  theme: {
    primaryColor: string;
    accentColor: string;
  };
  stats: Array<{ label: string; value: string }>;
  services: Array<{ title: string; description: string; icon: string }>;
  hours: Array<{ days: string; time: string }>;
  reviews: Array<{ author: string; town: string; rating: number; text: string }>;
  faq: Array<{ question: string; answer: string }>;
}
```
