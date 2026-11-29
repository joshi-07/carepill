import { NextRequest, NextResponse } from 'next/server';
import { updateRequestStatus } from '@/lib/store';

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { status } = body;

    if (!['approved', 'rejected', 'dispatched'].includes(status)) {
      return NextResponse.json(
        { success: false, error: 'Invalid status. Must be approved, rejected, or dispatched.' },
        { status: 400 }
      );
    }

    const updated = updateRequestStatus(id, status);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: 'Request not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: `Request status updated to ${status}`,
      data: updated,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to update request' },
      { status: 500 }
    );
  }
}
