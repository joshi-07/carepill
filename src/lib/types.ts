export type MedicineCategory = 
  | 'Antibiotics'
  | 'Cardiac & Blood Pressure'
  | 'Diabetes Care'
  | 'Pain Relief & Anti-inflammatory'
  | 'Gastrointestinal'
  | 'Respiratory & Asthma'
  | 'Vitamins & Supplements'
  | 'Neurology'
  | 'Dermatology'
  | 'General Wellness';

export type UrgencyLevel = 'CRITICAL' | 'HIGH' | 'MODERATE' | 'NORMAL';

export type PackagingCondition = 'Full Unopened Box' | 'Intact Blister Strip' | 'Sealed Foil Unit';

export interface TabletDonation {
  id: string;
  tabletName: string;
  genericName: string;
  dosage: string; // e.g. "500mg"
  category: MedicineCategory;
  quantityStrips: number;
  tabletsPerStrip: number;
  totalTablets: number;
  expiryDate: string; // YYYY-MM-DD
  batchNumber: string;
  manufacturer: string;
  packagingCondition: PackagingCondition;
  storageCondition: 'Room Temperature (15-25°C)' | 'Cool & Dry Place' | 'Do Not Expose to Light';
  donorName: string;
  donorEmail: string;
  donorPhone: string;
  donorCity: string;
  donorPincode: string;
  notes?: string;
  verified: boolean;
  verifiedAt?: string;
  verifiedBy?: string;
  status: 'available' | 'reserved' | 'claimed' | 'dispatched';
  createdAt: string;
  daysUntilExpiry: number;
  urgencyLevel: UrgencyLevel;
}

export type RecipientType = 
  | 'Registered NGO' 
  | 'Charitable Free Clinic' 
  | 'Old Age Care Home' 
  | 'Rural Health Worker' 
  | 'Individual Patient (with Rx)';

export interface MedicineRequest {
  id: string;
  donationId: string;
  tabletName: string;
  dosage: string;
  quantityRequestedStrips: number;
  recipientType: RecipientType;
  organizationOrName: string;
  registrationOrAadhaar: string;
  contactPerson: string;
  email: string;
  phone: string;
  shippingAddress: string;
  city: string;
  pincode: string;
  purpose: string;
  prescriptionDetails?: string;
  status: 'pending' | 'approved' | 'rejected' | 'dispatched';
  createdAt: string;
}

export interface ImpactStats {
  totalTabletsDonated: number;
  tabletsSavedFromLandfill: number;
  activeNearExpiryBatches: number;
  fulfilledRequests: number;
  estimatedHealthcareSavingsINR: number;
  participatingNGOs: number;
}
