import { NextRequest, NextResponse } from 'next/server';
import { getDonationById, deleteDonationById } from '@/lib/store';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const donation = getDonationById(id);
    if (!donation) {
      return NextResponse.json(
        { success: false, error: 'Tablet batch not found' },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: donation });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Error retrieving donation' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const deleted = deleteDonationById(id);
    if (!deleted) {
      return NextResponse.json(
        { success: false, error: 'Tablet batch not found' },
        { status: 404 }
      );
    }
    return NextResponse.json({
      success: true,
      message: 'Donation listing removed successfully',
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Error deleting donation' },
      { status: 500 }
    );
  }
}
