import { NextRequest, NextResponse } from 'next/server';
import { verifyDonationById } from '@/lib/store';

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json().catch(() => ({}));
    const verifiedBy = body.verifiedBy || 'Registered Pharmacist Board #PH-VERIFIED';

    const updated = verifyDonationById(id, verifiedBy);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: 'Donation not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Tablet batch successfully verified and cleared for recipient dispatch.',
      data: updated,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Verification failed' },
      { status: 500 }
    );
  }
}
