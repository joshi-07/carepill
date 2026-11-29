import { TabletDonation, MedicineRequest, ImpactStats } from './types';
import { calculateDaysUntilExpiry, getUrgencyLevel } from './utils';

// Helper to calculate future date string YYYY-MM-DD from today + days
function getFutureDate(daysFromNow: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysFromNow);
  return d.toISOString().split('T')[0];
}

// Initial seed data with authentic medical tablets and near-expiry profiles
let donations: TabletDonation[] = [
  {
    id: 'tab-001',
    tabletName: 'Augmentin 625 Duo',
    genericName: 'Amoxicillin & Potassium Clavulanate (500mg + 125mg)',
    dosage: '625mg',
    category: 'Antibiotics',
    quantityStrips: 4,
    tabletsPerStrip: 10,
    totalTablets: 40,
    expiryDate: getFutureDate(21),
    batchNumber: 'AG784B',
    manufacturer: 'GSK Pharmaceuticals',
    packagingCondition: 'Intact Blister Strip',
    storageCondition: 'Cool & Dry Place',
    donorName: 'Dr. Ramesh Sharma',
    donorEmail: 'ramesh.sharma@medcare.org',
    donorPhone: '+91 98201 11223',
    donorCity: 'Mumbai',
    donorPincode: '400012',
    notes: 'Prescribed post-dental surgery, unused excess strips stored in dry climate cabinet.',
    verified: true,
    verifiedAt: new Date(Date.now() - 3600000 * 24).toISOString(),
    verifiedBy: 'Pharmacist Council ID #PH-9821',
    status: 'available',
    createdAt: new Date(Date.now() - 3600000 * 48).toISOString(),
    daysUntilExpiry: 21,
    urgencyLevel: 'CRITICAL',
  },
  {
    id: 'tab-002',
    tabletName: 'Glycomet-GP 2 Forte',
    genericName: 'Metformin HCl (1000mg) + Glimepiride (2mg)',
    dosage: '1000mg / 2mg',
    category: 'Diabetes Care',
    quantityStrips: 6,
    tabletsPerStrip: 15,
    totalTablets: 90,
    expiryDate: getFutureDate(35),
    batchNumber: 'GLY2024-X9',
    manufacturer: 'USV Private Ltd',
    packagingCondition: 'Full Unopened Box',
    storageCondition: 'Room Temperature (15-25°C)',
    donorName: 'Priya Iyer',
    donorEmail: 'priya.iyer@gmail.com',
    donorPhone: '+91 94440 88219',
    donorCity: 'Chennai',
    donorPincode: '600028',
    notes: 'Doctor adjusted father dosage to lower mg, these strips are sealed and untouched.',
    verified: true,
    verifiedAt: new Date(Date.now() - 3600000 * 12).toISOString(),
    verifiedBy: 'Pharmacist Council ID #PH-4102',
    status: 'available',
    createdAt: new Date(Date.now() - 3600000 * 36).toISOString(),
    daysUntilExpiry: 35,
    urgencyLevel: 'HIGH',
  },
  {
    id: 'tab-003',
    tabletName: 'Telma-H 40',
    genericName: 'Telmisartan (40mg) + Hydrochlorothiazide (12.5mg)',
    dosage: '40mg / 12.5mg',
    category: 'Cardiac & Blood Pressure',
    quantityStrips: 5,
    tabletsPerStrip: 15,
    totalTablets: 75,
    expiryDate: getFutureDate(28),
    batchNumber: 'TH-99411',
    manufacturer: 'Glenmark Pharmaceuticals',
    packagingCondition: 'Intact Blister Strip',
    storageCondition: 'Room Temperature (15-25°C)',
    donorName: 'Anand Kulkarni',
    donorEmail: 'anand.k@outlook.com',
    donorPhone: '+91 98812 34567',
    donorCity: 'Pune',
    donorPincode: '411004',
    notes: 'Urgent redistribution preferred for free senior clinic.',
    verified: true,
    verifiedAt: new Date(Date.now() - 3600000 * 6).toISOString(),
    verifiedBy: 'Pharmacist Council ID #PH-9821',
    status: 'available',
    createdAt: new Date(Date.now() - 3600000 * 18).toISOString(),
    daysUntilExpiry: 28,
    urgencyLevel: 'CRITICAL',
  },
  {
    id: 'tab-004',
    tabletName: 'Pan-D Capsule',
    genericName: 'Pantoprazole (40mg) + Domperidone (30mg SR)',
    dosage: '40mg / 30mg',
    category: 'Gastrointestinal',
    quantityStrips: 8,
    tabletsPerStrip: 15,
    totalTablets: 120,
    expiryDate: getFutureDate(68),
    batchNumber: 'PAND-554',
    manufacturer: 'Alkem Laboratories',
    packagingCondition: 'Full Unopened Box',
    storageCondition: 'Cool & Dry Place',
    donorName: 'Seema Verma',
    donorEmail: 'seema.v@gmail.com',
    donorPhone: '+91 97110 54321',
    donorCity: 'Delhi NCR',
    donorPincode: '110016',
    notes: 'Donated from personal first aid emergency kit replenishment.',
    verified: true,
    verifiedAt: new Date(Date.now() - 3600000 * 30).toISOString(),
    verifiedBy: 'Pharmacist Council ID #PH-6619',
    status: 'available',
    createdAt: new Date(Date.now() - 3600000 * 72).toISOString(),
    daysUntilExpiry: 68,
    urgencyLevel: 'MODERATE',
  },
  {
    id: 'tab-005',
    tabletName: 'Montair-LC',
    genericName: 'Montelukast Sodium (10mg) + Levocetirizine (5mg)',
    dosage: '10mg / 5mg',
    category: 'Respiratory & Asthma',
    quantityStrips: 3,
    tabletsPerStrip: 10,
    totalTablets: 30,
    expiryDate: getFutureDate(18),
    batchNumber: 'MLC-88120',
    manufacturer: 'Cipla Ltd',
    packagingCondition: 'Intact Blister Strip',
    storageCondition: 'Cool & Dry Place',
    donorName: 'Rajeev Nair',
    donorEmail: 'rajeev.nair@technocorp.in',
    donorPhone: '+91 98470 12345',
    donorCity: 'Kochi',
    donorPincode: '682001',
    notes: 'Purchased for seasonal allergy, allergy season passed, 3 full strips sealed.',
    verified: true,
    verifiedAt: new Date(Date.now() - 3600000 * 8).toISOString(),
    verifiedBy: 'Pharmacist Council ID #PH-9821',
    status: 'available',
    createdAt: new Date(Date.now() - 3600000 * 20).toISOString(),
    daysUntilExpiry: 18,
    urgencyLevel: 'CRITICAL',
  },
  {
    id: 'tab-006',
    tabletName: 'Atorva 20',
    genericName: 'Atorvastatin Calcium (20mg)',
    dosage: '20mg',
    category: 'Cardiac & Blood Pressure',
    quantityStrips: 5,
    tabletsPerStrip: 15,
    totalTablets: 75,
    expiryDate: getFutureDate(85),
    batchNumber: 'ATV-0091',
    manufacturer: 'Zydus Cadila',
    packagingCondition: 'Full Unopened Box',
    storageCondition: 'Room Temperature (15-25°C)',
    donorName: 'Vikram Mehta',
    donorEmail: 'vikram.m@gmail.com',
    donorPhone: '+91 99099 87654',
    donorCity: 'Ahmedabad',
    donorPincode: '380015',
    notes: 'Standard cholesterol maintenance tablets, sealed in factory packaging.',
    verified: false,
    status: 'available',
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
    daysUntilExpiry: 85,
    urgencyLevel: 'MODERATE',
  },
  {
    id: 'tab-007',
    tabletName: 'Azithral 500',
    genericName: 'Azithromycin (500mg)',
    dosage: '500mg',
    category: 'Antibiotics',
    quantityStrips: 6,
    tabletsPerStrip: 5,
    totalTablets: 30,
    expiryDate: getFutureDate(48),
    batchNumber: 'AZI-4412',
    manufacturer: 'Alembic Pharmaceuticals',
    packagingCondition: 'Intact Blister Strip',
    storageCondition: 'Cool & Dry Place',
    donorName: 'Dr. Neha Gupta',
    donorEmail: 'dr.neha@cityclinic.org',
    donorPhone: '+91 98102 33445',
    donorCity: 'Bengaluru',
    donorPincode: '560034',
    notes: 'Doctor sample stock allocated for public charity redistribution.',
    verified: true,
    verifiedAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    verifiedBy: 'Pharmacist Council ID #PH-4102',
    status: 'available',
    createdAt: new Date(Date.now() - 3600000 * 10).toISOString(),
    daysUntilExpiry: 48,
    urgencyLevel: 'HIGH',
  },
  {
    id: 'tab-008',
    tabletName: 'Dolo 650',
    genericName: 'Paracetamol (650mg)',
    dosage: '650mg',
    category: 'Pain Relief & Anti-inflammatory',
    quantityStrips: 10,
    tabletsPerStrip: 15,
    totalTablets: 150,
    expiryDate: getFutureDate(130),
    batchNumber: 'DOLO-7729',
    manufacturer: 'Micro Labs Ltd',
    packagingCondition: 'Full Unopened Box',
    storageCondition: 'Room Temperature (15-25°C)',
    donorName: 'Kavita Menon',
    donorEmail: 'kavita.m@gmail.com',
    donorPhone: '+91 97401 22334',
    donorCity: 'Bengaluru',
    donorPincode: '560001',
    notes: 'Donated from family medicine chest clearance.',
    verified: true,
    verifiedAt: new Date(Date.now() - 3600000 * 40).toISOString(),
    verifiedBy: 'Pharmacist Council ID #PH-9821',
    status: 'available',
    createdAt: new Date(Date.now() - 3600000 * 90).toISOString(),
    daysUntilExpiry: 130,
    urgencyLevel: 'NORMAL',
  }
];

let requests: MedicineRequest[] = [
  {
    id: 'req-101',
    donationId: 'tab-001',
    tabletName: 'Augmentin 625 Duo',
    dosage: '625mg',
    quantityRequestedStrips: 2,
    recipientType: 'Charitable Free Clinic',
    organizationOrName: 'Seva Health Community Dispensary',
    registrationOrAadhaar: 'REG-NGO-2018-8812',
    contactPerson: 'Dr. B. K. Sen',
    email: 'seva.clinic@charityhealth.in',
    phone: '+91 98200 44556',
    shippingAddress: 'Plot 44, Dharavi Link Road, Matunga East',
    city: 'Mumbai',
    pincode: '400019',
    purpose: 'Urgent treatment for underprivileged patients with lower respiratory infections.',
    prescriptionDetails: 'Registered Medical Practitioner Dr. Sen Reg #MC-77124',
    status: 'approved',
    createdAt: new Date(Date.now() - 3600000 * 16).toISOString(),
  },
  {
    id: 'req-102',
    donationId: 'tab-003',
    tabletName: 'Telma-H 40',
    dosage: '40mg / 12.5mg',
    quantityRequestedStrips: 3,
    recipientType: 'Old Age Care Home',
    organizationOrName: 'Karuna Vriddhashram',
    registrationOrAadhaar: 'TRUST-MH-Pune-401',
    contactPerson: 'Sister Mary Joseph',
    email: 'karuna.vriddhashram@trust.org',
    phone: '+91 98901 23456',
    shippingAddress: 'Near Anandvan, Alandi Road',
    city: 'Pune',
    pincode: '412105',
    purpose: 'Daily hypertension maintenance for 18 elderly residents without pensions.',
    prescriptionDetails: 'Prescribed by visiting geriatric physician Dr. Joshi',
    status: 'dispatched',
    createdAt: new Date(Date.now() - 3600000 * 8).toISOString(),
  }
];

export function getAllDonations(filter?: {
  category?: string;
  urgency?: string;
  verifiedOnly?: boolean;
  search?: string;
}): TabletDonation[] {
  // Always refresh days until expiry and urgency level dynamically
  donations.forEach(d => {
    d.daysUntilExpiry = calculateDaysUntilExpiry(d.expiryDate);
    d.urgencyLevel = getUrgencyLevel(d.daysUntilExpiry);
  });

  return donations.filter(d => {
    if (filter?.verifiedOnly && !d.verified) return false;
    if (filter?.category && filter.category !== 'All' && d.category !== filter.category) return false;
    if (filter?.urgency && filter.urgency !== 'All' && d.urgencyLevel !== filter.urgency) return false;
    if (filter?.search) {
      const q = filter.search.toLowerCase();
      const match = 
        d.tabletName.toLowerCase().includes(q) ||
        d.genericName.toLowerCase().includes(q) ||
        d.donorCity.toLowerCase().includes(q) ||
        d.batchNumber.toLowerCase().includes(q);
      if (!match) return false;
    }
    return true;
  });
}

export function getDonationById(id: string): TabletDonation | undefined {
  const d = donations.find(item => item.id === id);
  if (d) {
    d.daysUntilExpiry = calculateDaysUntilExpiry(d.expiryDate);
    d.urgencyLevel = getUrgencyLevel(d.daysUntilExpiry);
  }
  return d;
}

export function addDonation(data: Omit<TabletDonation, 'id' | 'createdAt' | 'daysUntilExpiry' | 'urgencyLevel' | 'verified' | 'status'>): TabletDonation {
  const daysUntilExpiry = calculateDaysUntilExpiry(data.expiryDate);
  const urgencyLevel = getUrgencyLevel(daysUntilExpiry);
  
  const newDonation: TabletDonation = {
    ...data,
    id: `tab-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 6)}`,
    verified: false,
    status: 'available',
    createdAt: new Date().toISOString(),
    daysUntilExpiry,
    urgencyLevel,
  };

  donations.unshift(newDonation);
  return newDonation;
}

export function verifyDonationById(id: string, verifiedBy: string = 'Registered Pharmacist Verifier'): TabletDonation | null {
  const d = donations.find(item => item.id === id);
  if (!d) return null;
  d.verified = true;
  d.verifiedAt = new Date().toISOString();
  d.verifiedBy = verifiedBy;
  return d;
}

export function deleteDonationById(id: string): boolean {
  const initialLength = donations.length;
  donations = donations.filter(item => item.id !== id);
  return donations.length < initialLength;
}

export function getAllRequests(): MedicineRequest[] {
  return requests;
}

export function addRequest(reqData: Omit<MedicineRequest, 'id' | 'status' | 'createdAt'>): MedicineRequest {
  const newRequest: MedicineRequest = {
    ...reqData,
    id: `req-${Date.now().toString(36)}`,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };

  requests.unshift(newRequest);
  return newRequest;
}

export function updateRequestStatus(id: string, status: 'approved' | 'rejected' | 'dispatched'): MedicineRequest | null {
  const r = requests.find(item => item.id === id);
  if (!r) return null;
  r.status = status;
  return r;
}

export function getImpactStats(): ImpactStats {
  const totalTablets = donations.reduce((sum, d) => sum + (d.totalTablets || 0), 0);
  const urgentCount = donations.filter(d => calculateDaysUntilExpiry(d.expiryDate) <= 45).length;
  const fulfilled = requests.filter(r => r.status === 'approved' || r.status === 'dispatched').length;

  return {
    totalTabletsDonated: totalTablets + 840, // includes previously archived historical runs
    tabletsSavedFromLandfill: Math.round((totalTablets + 840) * 0.94),
    activeNearExpiryBatches: donations.length,
    fulfilledRequests: fulfilled + 142,
    estimatedHealthcareSavingsINR: (totalTablets + 840) * 28, // avg INR 28 per tablet value
    participatingNGOs: 38,
  };
}
