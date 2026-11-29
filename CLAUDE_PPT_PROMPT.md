# Claude Prompt: Generate a Complete Presentation (PPT) for PharmaRelief

You can copy and paste the entire prompt below directly into **Claude** (Claude 3.5 Sonnet / Claude 3 Opus / Claude 3.7 Sonnet) to generate a complete slide-by-slide presentation deck (content, slide notes, layout instructions, and optional `python-pptx` code).

---

```text
You are an expert pitch deck designer, healthcare technologist, and presentation strategist.

I need you to generate a comprehensive, professional 10-slide PowerPoint presentation (content, slide layout specifications, speaker notes, and an executable python-pptx script) for a full-stack platform called "PharmaRelief: Smart Near-Expiry Tablet & Medicine Redistribution Network".

### Background & Context:
- Problem: Billions in valid, unexpired medicines are thrown into landfills or waste bins annually by households and clinics simply because they are 1-6 months away from expiration. At the same time, charitable dispensaries, rural clinics, and old-age care homes face life-threatening medicine shortages.
- Solution: PharmaRelief is a full-stack digital platform that tracks tablets nearing expiration, calculates real-time urgency (Critical <30d, High 30-60d, Moderate 60-120d), routes batches through licensed pharmacist quality audits, and matches them to verified NGOs and free clinics for priority dispatch.
- Tech Stack: Next.js 15 App Router, TypeScript, Tailwind CSS, Lucide Icons, Serverless Architecture deployed on Vercel.

### What to Provide:
For each of the 10 slides, provide:
1. Slide Title & Subtitle
2. Key Visual / Graphic Concept (e.g. 3-column comparison, urgency meter visual, workflow timeline)
3. Main Bullet Points & Data Highlights (concise, high-impact phrasing)
4. Comprehensive Speaker Notes (script for a 60-90 second spoken presentation of that slide)

### Slide Breakdown:
- Slide 1: Title Slide — "PharmaRelief: Ending Pharmaceutical Waste Through Smart Near-Expiry Medicine Redistribution"
- Slide 2: The Dual Crisis — The Paradox of Medicine Waste vs. Healthcare Shortages (statistics on medicine dumping & affordability gaps)
- Slide 3: The PharmaRelief Solution — An Urgency-Aware Redistribution Network
- Slide 4: Key Platform Features & Workflows — Donor Listing, Recipient Marketplace & Critical Rescue Radar (<45 Days)
- Slide 5: Pharmacological Safety & Quality Assurance — WHO Guidelines, Sealed Blister Verification, and Barred Substances
- Slide 6: Architecture & Technology Stack — Next.js 15 App Router, Serverless Edge API, Reactive Store, Vercel Deployment
- Slide 7: Operations & Verification Command Center — The Pharmacist Audit Portal & Distribution Queue
- Slide 8: Environmental & Economic Impact — Landfill Chemical Diversion, Water Table Protection, and Direct ₹ Healthcare Savings
- Slide 9: Scalability & Future Roadmap — AI Batch Image OCR, IoT Temperature Tracking, and Municipal Pharmacy Integrations
- Slide 10: Conclusion & Call to Action — "Zero Medicine Waste. 100% Care."

At the end, provide a complete, ready-to-run Python script using `python-pptx` with a clean modern color theme (Teal/Emerald #059669, Dark Slate #0f172a, and Accent Coral/Red #ef4444) that generates this entire presentation as a `.pptx` file.
```
