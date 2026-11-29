const fs = require('fs');
const path = require('path');
const pptxgen = require('pptxgenjs');

// List of curated high-quality royalty-free healthcare images from Unsplash
const IMAGES_CONFIG = [
  {
    name: 'slide1_hero.jpg',
    url: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=900&q=80', // medicine pills blister
  },
  {
    name: 'slide2_crisis.jpg',
    url: 'https://images.unsplash.com/photo-1576602976047-174e57a47881?w=900&q=80', // pills / healthcare challenge
  },
  {
    name: 'slide3_solution.jpg',
    url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&q=80', // doctor holding tablet / digital health
  },
  {
    name: 'slide4_workflow.jpg',
    url: 'https://images.unsplash.com/photo-1628771065518-0d82f1938462?w=900&q=80', // medical pills blister packs
  },
  {
    name: 'slide5_urgent.jpg',
    url: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=900&q=80', // medicine bottle & capsules
  },
  {
    name: 'slide6_safety.jpg',
    url: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?w=900&q=80', // pharmacist in laboratory / research
  },
  {
    name: 'slide7_dashboard.jpg',
    url: 'https://images.unsplash.com/photo-1551076805-e1869033e561?w=900&q=80', // doctor looking at screen / operations
  },
  {
    name: 'slide8_environment.jpg',
    url: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=900&q=80', // green environment / sustainability
  },
  {
    name: 'slide9_roadmap.jpg',
    url: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=900&q=80', // medical technology / innovation
  },
  {
    name: 'slide10_conclusion.jpg',
    url: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=900&q=80', // united hands / community support
  },
];

async function downloadImages(assetsDir) {
  if (!fs.existsSync(assetsDir)) {
    fs.mkdirSync(assetsDir, { recursive: true });
  }

  console.log('Downloading slide visual assets...');
  for (const item of IMAGES_CONFIG) {
    const dest = path.join(assetsDir, item.name);
    if (!fs.existsSync(dest)) {
      try {
        const res = await fetch(item.url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const buf = await res.arrayBuffer();
        fs.writeFileSync(dest, Buffer.from(buf));
        console.log(`✓ Downloaded ${item.name}`);
      } catch (e) {
        console.warn(`Failed to download ${item.name}: ${e.message}`);
      }
    }
  }
}

async function buildPresentation() {
  const assetsDir = path.join(__dirname, 'slides_assets');
  await downloadImages(assetsDir);

  const pptx = new pptxgen();
  pptx.layout = 'LAYOUT_16x9';
  pptx.title = 'CarePill: Smart Near-Expiry Tablet Redistribution Network';
  pptx.author = 'CarePill Project Team';
  pptx.company = 'CarePill Healthcare Network';

  // Palette Constants
  const BG_LIGHT = 'F8FAFC';
  const PRIMARY = '064E3B';      // Deep Emerald
  const EMERALD = '059669';      // Vibrant Green
  const TEAL_ACCENT = '0D9488';  // Teal
  const CORAL = 'EF4444';        // Urgency Coral
  const DARK = '0F172A';         // Slate Dark
  const MUTED = '64748B';        // Slate Grey
  const CARD_BG = 'FFFFFF';
  const BORDER_LIGHT = 'E2E8F0';

  // Helper for Slide Background & Header
  function addSlideHeader(slide, category, title, subtitle) {
    slide.background = { color: BG_LIGHT };

    // Top Category Pill
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.8,
      y: 0.4,
      w: 2.8,
      h: 0.32,
      rectRadius: 0.16,
      fill: { color: 'ECFDF5' },
      line: { color: 'A7F3D0', width: 1 },
    });
    slide.addText(category.toUpperCase(), {
      x: 0.8,
      y: 0.4,
      w: 2.8,
      h: 0.32,
      fontSize: 10,
      bold: true,
      color: EMERALD,
      align: 'center',
      valign: 'middle',
    });

    // Main Title
    slide.addText(title, {
      x: 0.8,
      y: 0.8,
      w: 11.5,
      h: 0.55,
      fontSize: 22,
      bold: true,
      color: DARK,
      fontFace: 'Arial',
    });

    // Subtitle
    if (subtitle) {
      slide.addText(subtitle, {
        x: 0.8,
        y: 1.35,
        w: 11.5,
        h: 0.35,
        fontSize: 12,
        color: MUTED,
        fontFace: 'Arial',
      });
    }

    // Bottom Branding Footer
    slide.addText('CarePill • Smart Near-Expiry Tablet Redistribution Network', {
      x: 0.8,
      y: 7.1,
      w: 8.0,
      h: 0.3,
      fontSize: 9,
      color: MUTED,
    });
  }

  // ==========================================
  // SLIDE 1: Title Slide (Dark Theme / Hero)
  // ==========================================
  {
    const slide = pptx.addSlide();
    slide.background = { color: DARK };

    // Glow accent shape
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.8,
      y: 1.2,
      w: 3.8,
      h: 0.4,
      rectRadius: 0.2,
      fill: { color: '064E3B' },
      line: { color: '10B981', width: 1.5 },
    });
    slide.addText('ZERO MEDICINE WASTE • 100% CARE', {
      x: 0.8,
      y: 1.2,
      w: 3.8,
      h: 0.4,
      fontSize: 11,
      bold: true,
      color: '34D399',
      align: 'center',
      valign: 'middle',
    });

    slide.addText('CarePill', {
      x: 0.8,
      y: 1.8,
      w: 6.8,
      h: 1.1,
      fontSize: 54,
      bold: true,
      color: 'FFFFFF',
      fontFace: 'Arial',
    });

    slide.addText('Smart Near-Expiry Tablet & Medicine Redistribution Network', {
      x: 0.8,
      y: 2.9,
      w: 6.8,
      h: 0.8,
      fontSize: 20,
      color: '94A3B8',
      bold: true,
      fontFace: 'Arial',
    });

    slide.addText(
      'Bridging the critical gap between unexpired household/pharmacy surplus and charitable clinics through licensed pharmacist audits and urgency-aware dispatch.',
      {
        x: 0.8,
        y: 3.8,
        w: 6.5,
        h: 1.2,
        fontSize: 13,
        color: 'CBD5E1',
        lineSpacing: 20,
      }
    );

    // Metadata Tag Cards
    const badges = [
      'Next.js 15 Full-Stack',
      'Pharmacist Audit Hub',
      'Critical Rescue Radar',
      'Vercel Deployed',
    ];
    badges.forEach((b, idx) => {
      slide.addShape(pptx.ShapeType.roundRect, {
        x: 0.8 + idx * 1.6,
        y: 5.2,
        w: 1.5,
        h: 0.4,
        rectRadius: 0.08,
        fill: { color: '1E293B' },
        line: { color: '334155', width: 1 },
      });
      slide.addText(b, {
        x: 0.8 + idx * 1.6,
        y: 5.2,
        w: 1.5,
        h: 0.4,
        fontSize: 9,
        bold: true,
        color: 'E2E8F0',
        align: 'center',
        valign: 'middle',
      });
    });

    // Hero Image on the Right
    const img1 = path.join(assetsDir, 'slide1_hero.jpg');
    if (fs.existsSync(img1)) {
      slide.addImage({
        path: img1,
        x: 7.8,
        y: 1.2,
        w: 4.8,
        h: 5.2,
        rounding: true,
      });
    }

    slide.addNotes(
      'Good morning everyone. Today, I am proud to present CarePill, a smart, full-stack redistribution network created to solve one of the most tragic paradoxes in modern healthcare: the disposal of billions in valid, unexpired medicines while vulnerable clinics face life-threatening shortages. Over the next 10 slides, we will cover the problem, our urgency-driven architecture, clinical safety protocols, and live platform deployment.'
    );
  }

  // ==========================================
  // SLIDE 2: The Healthcare Paradox
  // ==========================================
  {
    const slide = pptx.addSlide();
    addSlideHeader(
      slide,
      'The Healthcare Paradox',
      'The Dual Crisis: Massive Medicine Waste vs. Critical Shortage',
      'Every year, billions in unexpired tablets are incinerated while free clinics run empty.'
    );

    // 3 Stat Cards
    const statCards = [
      {
        num: '$5 Billion+',
        label: 'Annual Usable Medicine Waste',
        desc: 'Unused prescription tablets discarded simply because they are 1-6 months away from expiration date.',
        color: CORAL,
        bg: 'FEF2F2',
        border: 'FECACA',
      },
      {
        num: '2+ Billion',
        label: 'People Lacking Medicine Access',
        desc: 'Underprivileged patients, charitable dispensaries, and old-age homes facing severe daily drug shortages.',
        color: '2563EB',
        bg: 'EFF6FF',
        border: 'BFDBFE',
      },
      {
        num: '100% Preventable',
        label: 'Water & Soil Chemical Pollution',
        desc: 'Flushing or landfilling antibiotics drives antimicrobial resistance (AMR) and poisons local groundwater.',
        color: EMERALD,
        bg: 'ECFDF5',
        border: 'A7F3D0',
      },
    ];

    statCards.forEach((c, idx) => {
      const xPos = 0.8 + idx * 2.5;
      slide.addShape(pptx.ShapeType.roundRect, {
        x: xPos,
        y: 1.8,
        w: 2.35,
        h: 4.8,
        rectRadius: 0.15,
        fill: { color: CARD_BG },
        line: { color: c.border, width: 1.5 },
      });
      slide.addText(c.num, {
        x: xPos + 0.15,
        y: 2.1,
        w: 2.05,
        h: 0.6,
        fontSize: 22,
        bold: true,
        color: c.color,
      });
      slide.addText(c.label, {
        x: xPos + 0.15,
        y: 2.8,
        w: 2.05,
        h: 0.6,
        fontSize: 12,
        bold: true,
        color: DARK,
      });
      slide.addText(c.desc, {
        x: xPos + 0.15,
        y: 3.5,
        w: 2.05,
        h: 2.5,
        fontSize: 11,
        color: MUTED,
        lineSpacing: 18,
      });
    });

    // Right Side Photo
    const img2 = path.join(assetsDir, 'slide2_crisis.jpg');
    if (fs.existsSync(img2)) {
      slide.addImage({
        path: img2,
        x: 8.5,
        y: 1.8,
        w: 4.1,
        h: 4.8,
        rounding: true,
      });
    }

    slide.addNotes(
      'Slide 2 reveals the root crisis. In India and across the globe, families recover from illness and have 2 or 3 sealed blister strips left over. Thinking they cannot use them before the expiry date next quarter, they toss them out. At the same time, community dispensaries only 5 kilometers away cannot afford basic hypertension or antibiotic tablets. CarePill turns this waste stream into a direct healthcare pipeline.'
    );
  }

  // ==========================================
  // SLIDE 3: The CarePill Solution
  // ==========================================
  {
    const slide = pptx.addSlide();
    addSlideHeader(
      slide,
      'The Solution',
      'The CarePill Ecosystem: An Urgency-Aware Redistribution Loop',
      'A continuous 3-stage loop connecting conscious donors, licensed pharmacists, and verified recipients.'
    );

    const steps = [
      {
        step: '01',
        title: 'Smart Donor Listing',
        desc: 'Donors register unexpired blister packs with automated days-to-expiry calculation & mandatory seal confirmations.',
        color: EMERALD,
      },
      {
        step: '02',
        title: 'Pharmacist Quality Audit',
        desc: 'Registered pharmacists inspect batch numbers, manufacturer credibility, packaging seal, and storage condition.',
        color: '0284C7',
      },
      {
        step: '03',
        title: 'Priority Recipient Dispatch',
        desc: 'Direct matching with registered NGOs, free clinics, and verified prescription holders for immediate consumption.',
        color: 'D97706',
      },
    ];

    steps.forEach((s, idx) => {
      const yPos = 1.9 + idx * 1.6;
      slide.addShape(pptx.ShapeType.roundRect, {
        x: 0.8,
        y: yPos,
        w: 6.8,
        h: 1.4,
        rectRadius: 0.12,
        fill: { color: CARD_BG },
        line: { color: BORDER_LIGHT, width: 1 },
      });

      slide.addShape(pptx.ShapeType.roundRect, {
        x: 1.0,
        y: yPos + 0.25,
        w: 0.9,
        h: 0.9,
        rectRadius: 0.1,
        fill: { color: s.color },
      });
      slide.addText(s.step, {
        x: 1.0,
        y: yPos + 0.25,
        w: 0.9,
        h: 0.9,
        fontSize: 18,
        bold: true,
        color: 'FFFFFF',
        align: 'center',
        valign: 'middle',
      });

      slide.addText(s.title, {
        x: 2.1,
        y: yPos + 0.2,
        w: 5.3,
        h: 0.35,
        fontSize: 14,
        bold: true,
        color: DARK,
      });
      slide.addText(s.desc, {
        x: 2.1,
        y: yPos + 0.55,
        w: 5.3,
        h: 0.7,
        fontSize: 11,
        color: MUTED,
        lineSpacing: 16,
      });
    });

    const img3 = path.join(assetsDir, 'slide3_solution.jpg');
    if (fs.existsSync(img3)) {
      slide.addImage({
        path: img3,
        x: 8.0,
        y: 1.9,
        w: 4.6,
        h: 4.6,
        rounding: true,
      });
    }

    slide.addNotes(
      'Slide 3 illustrates the CarePill workflow. First, the donor logs on and lists their excess sealed strips. The platform instantly calculates days-to-expiry. Second, our licensed pharmacist dashboard reviews the batch. Third, verified non-profits and clinics request the exact quantities they need, ensuring rapid, safe, and transparent redistribution.'
    );
  }

  // ==========================================
  // SLIDE 4: Dual-Sided Platform Experience
  // ==========================================
  {
    const slide = pptx.addSlide();
    addSlideHeader(
      slide,
      'Core Capabilities',
      'Dual-Sided Marketplace: Donating & Receiving Made Effortless',
      'Engineered for clarity, speed, and pharmaceutical precision across all devices.'
    );

    // Left Panel: Donor Side
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.8,
      y: 1.9,
      w: 3.5,
      h: 4.8,
      rectRadius: 0.15,
      fill: { color: CARD_BG },
      line: { color: BORDER_LIGHT, width: 1.5 },
    });
    slide.addText('Donor Experience', {
      x: 1.0,
      y: 2.1,
      w: 3.1,
      h: 0.4,
      fontSize: 16,
      bold: true,
      color: EMERALD,
    });
    slide.addText(
      '• Live Expiry Date Math: Automated days-to-expiry calculation.\n• Safety Affirmations: Mandatory confirmation of intact blister seals.\n• Batch & Maker Tagging: Ensures full traceability.\n• Zero Listing Fees: Fast 2-minute submission.',
      {
        x: 1.0,
        y: 2.6,
        w: 3.1,
        h: 3.8,
        fontSize: 11,
        color: DARK,
        lineSpacing: 22,
      }
    );

    // Center Panel: Recipient Side
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 4.6,
      y: 1.9,
      w: 3.5,
      h: 4.8,
      rectRadius: 0.15,
      fill: { color: CARD_BG },
      line: { color: BORDER_LIGHT, width: 1.5 },
    });
    slide.addText('Recipient Experience', {
      x: 4.8,
      y: 2.1,
      w: 3.1,
      h: 0.4,
      fontSize: 16,
      bold: true,
      color: '0284C7',
    });
    slide.addText(
      '• 10 Category Filters: Antibiotics, Cardiac, Diabetes, Gastro, etc.\n• Search by Brand/Generic: Instant lookups.\n• Prescription Verification: Validates doctor prescriptions & NGO IDs.\n• Accessible Modal Dialog: Built to modern web a11y standards.',
      {
        x: 4.8,
        y: 2.6,
        w: 3.1,
        h: 3.8,
        fontSize: 11,
        color: DARK,
        lineSpacing: 22,
      }
    );

    // Right Side Photo
    const img4 = path.join(assetsDir, 'slide4_workflow.jpg');
    if (fs.existsSync(img4)) {
      slide.addImage({
        path: img4,
        x: 8.4,
        y: 1.9,
        w: 4.2,
        h: 4.8,
        rounding: true,
      });
    }

    slide.addNotes(
      'Slide 4 breaks down the interface. Donors have a seamless submission experience with built-in sanity checks—for instance, the platform outright prevents listing expired medicines. On the recipient side, verified charitable dispensaries can filter by therapeutic class and claim batches with complete confidence.'
    );
  }

  // ==========================================
  // SLIDE 5: Critical Rescue Radar
  // ==========================================
  {
    const slide = pptx.addSlide();
    addSlideHeader(
      slide,
      'Emergency Triage',
      'The Critical Rescue Radar: Prioritizing Tablets Expiring <45 Days',
      'Targeted matching ensuring high-urgency batches reach patients before expiration.'
    );

    // Tiers
    const tiers = [
      {
        title: 'CRITICAL RESCUE (<30 Days Remaining)',
        desc: 'Immediate emergency alert. Directly matched to inpatient charitable dispensaries and elderly homes for same-week consumption.',
        color: CORAL,
        badge: 'Priority 1',
      },
      {
        title: 'HIGH PRIORITY (30 to 60 Days Remaining)',
        desc: 'Expedited courier routing. Queued for regional clinical distribution within 48 hours of pharmacist quality clearance.',
        color: 'D97706',
        badge: 'Priority 2',
      },
      {
        title: 'STANDARD SHELF (60+ Days Remaining)',
        desc: 'Open catalog listing for general healthcare non-profits and long-term rural health worker replenishment.',
        color: EMERALD,
        badge: 'Standard',
      },
    ];

    tiers.forEach((t, idx) => {
      const yPos = 1.9 + idx * 1.6;
      slide.addShape(pptx.ShapeType.roundRect, {
        x: 0.8,
        y: yPos,
        w: 6.8,
        h: 1.4,
        rectRadius: 0.12,
        fill: { color: CARD_BG },
        line: { color: t.color, width: 1.5 },
      });
      slide.addText(t.title, {
        x: 1.1,
        y: yPos + 0.2,
        w: 6.2,
        h: 0.35,
        fontSize: 13,
        bold: true,
        color: t.color,
      });
      slide.addText(t.desc, {
        x: 1.1,
        y: yPos + 0.55,
        w: 6.2,
        h: 0.7,
        fontSize: 11,
        color: MUTED,
        lineSpacing: 16,
      });
    });

    const img5 = path.join(assetsDir, 'slide5_urgent.jpg');
    if (fs.existsSync(img5)) {
      slide.addImage({
        path: img5,
        x: 8.0,
        y: 1.9,
        w: 4.6,
        h: 4.6,
        rounding: true,
      });
    }

    slide.addNotes(
      'Slide 5 introduces our flagship innovation: the Critical Rescue Radar. Medicines nearing expiration are not bad medicines; their active pharmacological potency is 100% intact right up to the final day of the printed month. By triaging items expiring within 30 days into an expedited logistics channel, we eliminate disposal without compromising safety.'
    );
  }

  // ==========================================
  // SLIDE 6: Pharmacological Safety & Standards
  // ==========================================
  {
    const slide = pptx.addSlide();
    addSlideHeader(
      slide,
      'Safety & Compliance',
      'WHO Guidelines for Medicine Donations & Pharmacovigilance',
      'Clinical rigor and regulatory safeguards are built into every level of the platform.'
    );

    // Left Box: Accepted
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.8,
      y: 1.9,
      w: 3.5,
      h: 4.8,
      rectRadius: 0.15,
      fill: { color: 'F0FDF4' },
      line: { color: '86EFAC', width: 1.5 },
    });
    slide.addText('✓ ACCEPTED MEDICATIONS', {
      x: 1.0,
      y: 2.1,
      w: 3.1,
      h: 0.4,
      fontSize: 14,
      bold: true,
      color: PRIMARY,
    });
    slide.addText(
      '• Factory-Sealed Blister Strips: Intact foil bubbles with zero puncture or moisture ingress.\n\n• Legible Batch & Expiry: Clear manufacturer embossing.\n\n• Minimum 15 Days Validity: Allows sufficient time for audit and clinical delivery.\n\n• Standard Ambient Storage: Solid oral dosage tablets stored in cool/dry conditions.',
      {
        x: 1.0,
        y: 2.6,
        w: 3.1,
        h: 3.8,
        fontSize: 11,
        color: DARK,
        lineSpacing: 20,
      }
    );

    // Center Box: Barred
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 4.6,
      y: 1.9,
      w: 3.5,
      h: 4.8,
      rectRadius: 0.15,
      fill: { color: 'FEF2F2' },
      line: { color: 'FCA5A5', width: 1.5 },
    });
    slide.addText('✕ STRICTLY PROHIBITED', {
      x: 4.8,
      y: 2.1,
      w: 3.1,
      h: 0.4,
      fontSize: 14,
      bold: true,
      color: CORAL,
    });
    slide.addText(
      '• Expired Drugs: Outright rejected; referred to safe home disposal protocols.\n\n• Opened Bottles & Syrups: Liquid formulations prone to bacterial contamination.\n\n• Controlled Substances: Schedule X, narcotics, and habit-forming drugs strictly barred.\n\n• Cold-Chain Biologicals: Vaccines & insulins requiring continuous refrigeration.',
      {
        x: 4.8,
        y: 2.6,
        w: 3.1,
        h: 3.8,
        fontSize: 11,
        color: DARK,
        lineSpacing: 20,
      }
    );

    const img6 = path.join(assetsDir, 'slide6_safety.jpg');
    if (fs.existsSync(img6)) {
      slide.addImage({
        path: img6,
        x: 8.4,
        y: 1.9,
        w: 4.2,
        h: 4.8,
        rounding: true,
      });
    }

    slide.addNotes(
      'Slide 6 addresses the cornerstone of CarePill: safety and compliance. We model our protocols after World Health Organization Guidelines for Medicine Donations. Only intact, factory-sealed blister packs are permitted. No opened syrups, no expired items, and zero narcotics. Safety is always our primary directive.'
    );
  }

  // ==========================================
  // SLIDE 7: Operations & Pharmacist Command Center
  // ==========================================
  {
    const slide = pptx.addSlide();
    addSlideHeader(
      slide,
      'Operations Portal',
      'The Pharmacist Verification Command Center (/dashboard)',
      'A dedicated audit workstation for registered pharmacists and distribution managers.'
    );

    const modules = [
      {
        title: 'Batch Quality Audit Queue',
        desc: 'Review submitted blister packs, verify manufacturer license numbers against national drug databases, and issue digital clearance stamps.',
      },
      {
        title: 'Recipient Request Management',
        desc: 'Audit clinic registration credentials and doctor prescriptions before approving medicine allocation to prevent diversion.',
      },
      {
        title: 'Real-Time Inventory Ledger',
        desc: 'Live tracking of current stock across 10 therapeutic categories with automated countdown indicators and courier status updates.',
      },
    ];

    modules.forEach((m, idx) => {
      const yPos = 1.9 + idx * 1.6;
      slide.addShape(pptx.ShapeType.roundRect, {
        x: 0.8,
        y: yPos,
        w: 6.8,
        h: 1.4,
        rectRadius: 0.12,
        fill: { color: CARD_BG },
        line: { color: BORDER_LIGHT, width: 1 },
      });
      slide.addText(m.title, {
        x: 1.1,
        y: yPos + 0.2,
        w: 6.2,
        h: 0.35,
        fontSize: 14,
        bold: true,
        color: DARK,
      });
      slide.addText(m.desc, {
        x: 1.1,
        y: yPos + 0.55,
        w: 6.2,
        h: 0.7,
        fontSize: 11,
        color: MUTED,
        lineSpacing: 16,
      });
    });

    const img7 = path.join(assetsDir, 'slide7_dashboard.jpg');
    if (fs.existsSync(img7)) {
      slide.addImage({
        path: img7,
        x: 8.0,
        y: 1.9,
        w: 4.6,
        h: 4.6,
        rounding: true,
      });
    }

    slide.addNotes(
      'Slide 7 highlights our operational dashboard. Certified pharmacists log in to review donations. They verify the batch, ensure packaging integrity, and only then approve the items for recipient allocation. This establishes complete clinical accountability.'
    );
  }

  // ==========================================
  // SLIDE 8: Technology Architecture
  // ==========================================
  {
    const slide = pptx.addSlide();
    addSlideHeader(
      slide,
      'Tech Stack & Architecture',
      'Modern, High-Performance Full-Stack Engineering',
      'Engineered with Next.js 15, TypeScript, Tailwind CSS, and edge deployment on Vercel.'
    );

    const techItems = [
      {
        title: 'Next.js 15 App Router',
        desc: 'Modern React server components, instant client hydration, and serverless API route handlers.',
      },
      {
        title: 'TypeScript & Strict Typing',
        desc: 'End-to-end type safety across medicine models, urgency algorithms, and request validations.',
      },
      {
        title: 'Tailwind CSS & Modern a11y',
        desc: 'Custom medical design tokens with accessible native <dialog> implementation and scroll containment.',
      },
      {
        title: 'Edge Deployment on Vercel',
        desc: 'Zero-config global CDN deployment with automated CI/CD and sub-second page loads.',
      },
    ];

    techItems.forEach((item, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const xPos = 0.8 + col * 3.6;
      const yPos = 1.9 + row * 2.4;

      slide.addShape(pptx.ShapeType.roundRect, {
        x: xPos,
        y: yPos,
        w: 3.4,
        h: 2.2,
        rectRadius: 0.12,
        fill: { color: CARD_BG },
        line: { color: BORDER_LIGHT, width: 1 },
      });

      slide.addText(item.title, {
        x: xPos + 0.2,
        y: yPos + 0.25,
        w: 3.0,
        h: 0.4,
        fontSize: 14,
        bold: true,
        color: PRIMARY,
      });

      slide.addText(item.desc, {
        x: xPos + 0.2,
        y: yPos + 0.7,
        w: 3.0,
        h: 1.3,
        fontSize: 11,
        color: MUTED,
        lineSpacing: 18,
      });
    });

    const img8 = path.join(assetsDir, 'slide8_environment.jpg');
    if (fs.existsSync(img8)) {
      slide.addImage({
        path: img8,
        x: 8.2,
        y: 1.9,
        w: 4.4,
        h: 4.6,
        rounding: true,
      });
    }

    slide.addNotes(
      'Slide 8 outlines the technical foundation. Built using Next.js 15 App Router and TypeScript, CarePill achieves instant load times, unified serverless API routes, and native accessibility. Deployed on Vercel, it scales seamlessly to handle thousands of concurrent medicine transactions.'
    );
  }

  // ==========================================
  // SLIDE 9: Scalability & Future Roadmap
  // ==========================================
  {
    const slide = pptx.addSlide();
    addSlideHeader(
      slide,
      'Future Vision',
      'Strategic Roadmap: Scaling Community Impact to National Scale',
      'From a regional donation network to a nationwide automated pharmaceutical rescue grid.'
    );

    const phases = [
      {
        phase: 'PHASE 1 (Current)',
        title: 'Core Platform & NGO Network',
        desc: 'Live full-stack deployment on Vercel, pharmacist verification portal, and 38+ community health partnerships.',
      },
      {
        phase: 'PHASE 2 (Q2 2027)',
        title: 'AI Blister Scan & Mobile App',
        desc: 'Computer-vision OCR to automatically scan expiry dates and batch numbers directly from phone camera photos.',
      },
      {
        phase: 'PHASE 3 (Q4 2027)',
        title: 'Municipal Pharmacy Kiosks',
        desc: 'Smart IoT drop-boxes in retail pharmacy chains for automated physical intake and cold-chain logging.',
      },
    ];

    phases.forEach((p, idx) => {
      const yPos = 1.9 + idx * 1.6;
      slide.addShape(pptx.ShapeType.roundRect, {
        x: 0.8,
        y: yPos,
        w: 6.8,
        h: 1.4,
        rectRadius: 0.12,
        fill: { color: CARD_BG },
        line: { color: BORDER_LIGHT, width: 1 },
      });

      slide.addText(p.phase, {
        x: 1.1,
        y: yPos + 0.2,
        w: 6.2,
        h: 0.25,
        fontSize: 10,
        bold: true,
        color: EMERALD,
      });
      slide.addText(p.title, {
        x: 1.1,
        y: yPos + 0.45,
        w: 6.2,
        h: 0.35,
        fontSize: 13,
        bold: true,
        color: DARK,
      });
      slide.addText(p.desc, {
        x: 1.1,
        y: yPos + 0.8,
        w: 6.2,
        h: 0.5,
        fontSize: 11,
        color: MUTED,
      });
    });

    const img9 = path.join(assetsDir, 'slide9_roadmap.jpg');
    if (fs.existsSync(img9)) {
      slide.addImage({
        path: img9,
        x: 8.0,
        y: 1.9,
        w: 4.6,
        h: 4.6,
        rounding: true,
      });
    }

    slide.addNotes(
      'Slide 9 looks into our roadmap. In Phase 2, we are introducing on-device AI computer vision so donors simply snap a photo of the blister pack to automatically detect the expiry date and batch code. In Phase 3, we plan physical smart drop-boxes in major pharmacy chains.'
    );
  }

  // ==========================================
  // SLIDE 10: Conclusion & Call to Action
  // ==========================================
  {
    const slide = pptx.addSlide();
    slide.background = { color: DARK };

    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.8,
      y: 1.2,
      w: 3.2,
      h: 0.4,
      rectRadius: 0.2,
      fill: { color: '064E3B' },
      line: { color: '10B981', width: 1.5 },
    });
    slide.addText('JOIN THE MISSION', {
      x: 0.8,
      y: 1.2,
      w: 3.2,
      h: 0.4,
      fontSize: 11,
      bold: true,
      color: '34D399',
      align: 'center',
      valign: 'middle',
    });

    slide.addText('Zero Medicine Waste.\n100% Care.', {
      x: 0.8,
      y: 1.8,
      w: 6.8,
      h: 1.4,
      fontSize: 44,
      bold: true,
      color: 'FFFFFF',
      fontFace: 'Arial',
    });

    slide.addText(
      'Every unexpired tablet sitting forgotten in a cabinet represents health, dignity, and relief for someone in need. Together, we can make healthcare circular, sustainable, and accessible.',
      {
        x: 0.8,
        y: 3.4,
        w: 6.5,
        h: 1.2,
        fontSize: 13,
        color: 'CBD5E1',
        lineSpacing: 22,
      }
    );

    // Call to Action Card
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.8,
      y: 4.8,
      w: 6.5,
      h: 1.8,
      rectRadius: 0.12,
      fill: { color: '1E293B' },
      line: { color: '334155', width: 1.5 },
    });
    slide.addText('Project Repositories & Contact', {
      x: 1.0,
      y: 5.0,
      w: 6.1,
      h: 0.35,
      fontSize: 13,
      bold: true,
      color: '34D399',
    });
    slide.addText(
      '• GitHub: https://github.com/joshi-07/carepill\n• Live Deployment: Vercel Production Network\n• Partnership Inquiries: partner@carepill.org\n• Emergency Clinical Hotline: +91 1800-CARE-RELIEF',
      {
        x: 1.0,
        y: 5.4,
        w: 6.1,
        h: 1.1,
        fontSize: 11,
        color: 'E2E8F0',
        lineSpacing: 20,
      }
    );

    const img10 = path.join(assetsDir, 'slide10_conclusion.jpg');
    if (fs.existsSync(img10)) {
      slide.addImage({
        path: img10,
        x: 7.8,
        y: 1.2,
        w: 4.8,
        h: 5.4,
        rounding: true,
      });
    }

    slide.addNotes(
      'In conclusion, CarePill proves that technology, compassion, and pharmaceutical ethics can unite to solve an urgent global problem. Our full-stack platform is live, tested, and ready for deployment. We invite health practitioners, non-profits, and communities to join us. Thank you.'
    );
  }

  const outputPath = path.join(__dirname, 'CarePill_Pitch_Deck.pptx');
  console.log('Writing PowerPoint presentation to:', outputPath);
  await pptx.writeFile({ fileName: outputPath });
  console.log('✓ Successfully generated CarePill_Pitch_Deck.pptx');
}

buildPresentation().catch((err) => {
  console.error('Error creating presentation:', err);
  process.exit(1);
});
