import { NextRequest, NextResponse } from 'next/server';
import { getAllRequests, addRequest, getDonationById } from '@/lib/store';

export async function GET() {
  try {
    const requests = getAllRequests();
    return NextResponse.json({
      success: true,
      count: requests.length,
      data: requests,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch requests' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      donationId,
      quantityRequestedStrips,
      recipientType,
      organizationOrName,
      registrationOrAadhaar,
      contactPerson,
      email,
      phone,
      shippingAddress,
      city,
      pincode,
      purpose,
      prescriptionDetails,
    } = body;

    if (!donationId || !recipientType || !organizationOrName || !email || !phone || !shippingAddress || !city) {
      return NextResponse.json(
        { success: false, error: 'Please provide all required recipient and delivery information.' },
        { status: 400 }
      );
    }

    const donation = getDonationById(donationId);
    if (!donation) {
      return NextResponse.json(
        { success: false, error: 'Requested medicine batch no longer exists' },
        { status: 404 }
      );
    }

    const newRequest = addRequest({
      donationId,
      tabletName: donation.tabletName,
      dosage: donation.dosage,
      quantityRequestedStrips: Number(quantityRequestedStrips) || 1,
      recipientType,
      organizationOrName,
      registrationOrAadhaar: registrationOrAadhaar || 'NA',
      contactPerson: contactPerson || organizationOrName,
      email,
      phone,
      shippingAddress,
      city,
      pincode: pincode || '000000',
      purpose: purpose || 'Urgent medical aid',
      prescriptionDetails: prescriptionDetails || 'Verified Medical Prescription',
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Request submitted successfully. The distribution hub will coordinate dispatch.',
        data: newRequest,
      },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to submit request' },
      { status: 500 }
    );
  }
}
