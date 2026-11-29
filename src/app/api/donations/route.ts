import { NextRequest, NextResponse } from 'next/server';
import { getAllDonations, addDonation } from '@/lib/store';
import { calculateDaysUntilExpiry } from '@/lib/utils';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category') || undefined;
    const urgency = searchParams.get('urgency') || undefined;
    const verifiedOnly = searchParams.get('verifiedOnly') === 'true';
    const search = searchParams.get('search') || undefined;

    const donations = getAllDonations({ category, urgency, verifiedOnly, search });

    return NextResponse.json({
      success: true,
      count: donations.length,
      data: donations,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch donations' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      tabletName,
      genericName,
      dosage,
      category,
      quantityStrips,
      tabletsPerStrip,
      expiryDate,
      batchNumber,
      manufacturer,
      packagingCondition,
      storageCondition,
      donorName,
      donorEmail,
      donorPhone,
      donorCity,
      donorPincode,
      notes,
    } = body;

    // Validation
    if (!tabletName || !genericName || !dosage || !expiryDate || !donorName || !donorEmail || !donorPhone) {
      return NextResponse.json(
        { success: false, error: 'Please provide all mandatory medicine and donor details.' },
        { status: 400 }
      );
    }

    const daysRemaining = calculateDaysUntilExpiry(expiryDate);
    if (daysRemaining <= 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'Expired medicines cannot be accepted for redistribution. Please check safe disposal guidelines.',
        },
        { status: 400 }
      );
    }

    const strips = Number(quantityStrips) || 1;
    const perStrip = Number(tabletsPerStrip) || 10;
    const totalTablets = strips * perStrip;

    const newDonation = addDonation({
      tabletName,
      genericName,
      dosage,
      category: category || 'General Wellness',
      quantityStrips: strips,
      tabletsPerStrip: perStrip,
      totalTablets,
      expiryDate,
      batchNumber: batchNumber || 'BATCH-NA',
      manufacturer: manufacturer || 'Standard Formulation',
      packagingCondition: packagingCondition || 'Intact Blister Strip',
      storageCondition: storageCondition || 'Room Temperature (15-25°C)',
      donorName,
      donorEmail,
      donorPhone,
      donorCity: donorCity || 'Not specified',
      donorPincode: donorPincode || '000000',
      notes: notes || '',
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Tablet donation listed successfully. Pending pharmacist verification.',
        data: newDonation,
      },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to submit donation' },
      { status: 500 }
    );
  }
}
