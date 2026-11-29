# 💊 PharmaRelief — Smart Near-Expiry Tablet & Medicine Redistribution Network

[![Next.js 15](https://img.shields.io/badge/Next.js-15.5-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Vercel Deployment](https://img.shields.io/badge/Deploy-Vercel%20Ready-000000?style=for-the-badge&logo=vercel)](https://vercel.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-emerald?style=for-the-badge)](LICENSE)

> **Eliminating pharmaceutical waste by connecting unexpired, near-expiry tablets with charitable clinics, dispensaries, and patients in need through registered pharmacist audits.**

---

## 🌟 Overview & Evolution from CareCycle

While earlier initiatives like **CareCycle** proved the concept of medicine donation, millions of valid medicines are still discarded simply because they are nearing expiration (1 to 6 months remaining), while charitable dispensaries face severe inventory deficits.

**PharmaRelief** reimagines the paradigm from the ground up:
1. **Urgency-Aware Expiry Engine**: Automatically calculates days-to-expiry and categorizes medicines into *Critical Rescue* (&lt;30 days), *High Priority* (30–60 days), *Moderate* (60–120 days), and *Normal* (&gt;120 days).
2. **Dedicated Critical Rescue Radar**: Real-time triage center for batches expiring within 45 days, pairing them with nearby free clinics and old-age care homes for expedited same-day dispatch.
3. **Pharmacist Operations Portal**: Two-sided verification allowing licensed pharmacists to audit batch numbers, foil integrity, and storage condition before clearing tablets for public matching.
4. **Unified Full-Stack Serverless Architecture**: Built on Next.js 15 App Router, zero-configuration deployment on Vercel with zero cold-start bottlenecks, unified API routes, and instant edge performance.

---

## 🚀 Live Demo & Deployment

| Platform | Deployment Target | Status |
| :--- | :--- | :--- |
| **Vercel** | Edge Network / Serverless | Ready for 1-Click Deployment |

### Deploy on Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

```bash
# Deploy via Vercel CLI in 30 seconds
npm install -g vercel
vercel login
vercel --prod
```

---

## 🔑 Key Features

### 1. Smart Tablet Donation Workflow
- **Precision Formulation Details**: Donors specify brand names, active generic compositions, strengths (e.g., 500mg, 10mg), therapeutic categories, and batch numbers.
- **Dynamic Days-to-Expiry Counter**: As the donor selects an expiration date, the platform visually calculates the days remaining and enforces safety thresholds (rejecting already expired medications).
- **Mandatory Safety Affirmations**: Donors verify that blister foils are intact, medicines have been stored appropriately in cool/dry conditions, and no Schedule X or habit-forming drugs are submitted.

### 2. Recipient Discovery & Marketplace
- **Real-Time Search & Multi-Filter**: Filter available inventory by therapeutic category (Antibiotics, Cardiac, Diabetes, Pain Relief, Gastro, Respiratory, etc.), urgency timeline, or donor city.
- **Accessible Request Modal**: Adheres to modern web accessibility standards (`<dialog>`, focus containment, top-layer backdrop). Supports registered NGOs, charitable clinics, senior care homes, community healthcare workers, and patients with valid prescriptions.

### 3. Critical Rescue Radar (`/urgent`)
- Specialized high-urgency dashboard tracking tablets expiring within 15–45 days.
- Priority routing ensuring zero viable medicine goes to waste in landfills.
- Dedicated logistics helpline for emergency NGO dispatches.

### 4. Pharmacist Operations & Verification Command Center (`/dashboard`)
- **Pending Audit Queue**: Pharmacists review batch numbers, manufacturer credibility, and storage history before issuing a digital verification seal.
- **Distribution Queue**: Review requests from charitable clinics, cross-reference registration IDs, authorize medicine allocations, and track courier dispatches.
- **Inventory Ledger**: Real-time inventory tracking with batch-level controls.

### 5. Safety, Regulatory Compliance & Safe Disposal (`/safety`)
- Strict compliance with WHO Guidelines for Medicine Donations.
- Educational guide on what can be redistributed (sealed blister packs) vs. barred items (opened bottles, syrups, narcotics).
- Comprehensive 3-step environmental safe disposal protocol for medicines that have already expired.

---

## 🛠️ Tech Stack & Architecture

- **Framework**: [Next.js 15.5](https://nextjs.org/) (App Router, Server Components & Route Handlers)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict type safety across models & API endpoints)
- **Styling**: [Tailwind CSS 3.4](https://tailwindcss.com/) with custom medical urgency color tokens
- **Icons**: [Lucide React](https://lucide.dev/)
- **State & Data Store**: In-memory persistent data store with full CRUD operations, pre-seeded with authentic clinical batches and zero external database connection crashes
- **Hosting Target**: [Vercel](https://vercel.com/) (Serverless Functions + Edge Static CDN)

---

## 📁 Repository Structure

```
comunityproject/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── donations/
│   │   │   │   ├── route.ts              # GET / POST tablet donations
│   │   │   │   └── [id]/
│   │   │   │       ├── route.ts          # GET / DELETE individual batch
│   │   │   │       └── verify/
│   │   │   │           └── route.ts      # PATCH verify batch with Pharmacist ID
│   │   │   ├── requests/
│   │   │   │   ├── route.ts              # GET / POST recipient requests
│   │   │   │   └── [id]/
│   │   │   │       └── route.ts          # PATCH update request status
│   │   │   └── stats/
│   │   │       └── route.ts              # GET platform impact metrics
│   │   ├── dashboard/
│   │   │   └── page.tsx                  # Pharmacist Verification Operations
│   │   ├── donate/
│   │   │   └── page.tsx                  # Tablet donation form with expiry engine
│   │   ├── receive/
│   │   │   └── page.tsx                  # Searchable medicine catalog
│   │   ├── safety/
│   │   │   └── page.tsx                  # WHO guidelines & safe disposal guide
│   │   ├── urgent/
│   │   │   └── page.tsx                  # Critical Rescue Radar (<45 days)
│   │   ├── globals.css                   # Global styles, backdrop & dialog CSS
│   │   ├── layout.tsx                    # Root layout with Navbar and Footer
│   │   └── page.tsx                      # Landing page with hero & live stats
│   ├── components/
│   │   ├── Footer.tsx                    # Platform footer & compliance links
│   │   ├── Navbar.tsx                    # Header with live critical ticker
│   │   ├── RequestModal.tsx              # Accessible native modal for requests
│   │   ├── TabletCard.tsx                # Rich medicine card with urgency badge
│   │   └── UrgencyBadge.tsx              # Expiry urgency status component
│   └── lib/
│       ├── store.ts                      # In-memory store pre-seeded with realistic batches
│       ├── types.ts                      # Core TypeScript interfaces
│       └── utils.ts                      # Date math, urgency level & currency formatters
├── public/                               # Static assets
├── next.config.mjs                       # Next.js production configuration
├── tailwind.config.ts                    # Custom Tailwind themes & urgency colors
├── tsconfig.json                         # TypeScript configuration
├── package.json                          # Dependencies & scripts
└── README.md                             # Project documentation
```

---

## 🔌 API Endpoints Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/donations` | List donations. Supports `?category=`, `?urgency=`, `?verifiedOnly=true`, `?search=` |
| `POST` | `/api/donations` | Submit new tablet batch (validates future expiry, strips, donor details) |
| `GET` | `/api/donations/:id` | Get details of a single medicine batch |
| `DELETE` | `/api/donations/:id` | Remove a batch from inventory |
| `PATCH` | `/api/donations/:id/verify` | Pharmacist verifies batch with license number |
| `GET` | `/api/requests` | List all recipient distribution requests |
| `POST` | `/api/requests` | Submit request to claim medicine strips (NGO / Clinic / Patient) |
| `PATCH` | `/api/requests/:id` | Update status (`approved`, `rejected`, `dispatched`) |
| `GET` | `/api/stats` | Live impact metrics (tablets saved, savings in ₹, partner NGOs) |

---

## 💻 Local Development Setup

### Prerequisites
- **Node.js** (v18.0.0 or higher, tested on v24.x)
- **npm** or **pnpm** / **yarn**

### 1. Clone & Install
```bash
git clone https://github.com/sughosh/pharmarelief.git
cd pharmarelief
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production
```bash
npm run build
npm run start
```

---

## 🌍 Social & Environmental Impact

- **Healthcare Affordability**: Reallocates unexpired, high-cost medicines (such as Augmentin, Glycomet, Telmisartan, and Atorvastatin) to senior care homes and free dispensaries.
- **Landfill Diversion**: Prevents toxic pharmaceutical degradation, keeping antimicrobial and hormonal active compounds out of municipal wastewater systems.
- **Zero Financial Barrier**: Medicine redistribution through PharmaRelief is 100% non-commercial and strictly prohibited from resale.

---

## 📄 License & Disclaimer

- **License**: Distributed under the [MIT License](LICENSE).
- **Medical Disclaimer**: PharmaRelief is a logistics and redistribution coordination platform. All donated medicines must be audited by qualified pharmacists and dispensed strictly by authorized medical practitioners in accordance with applicable drug regulations.
