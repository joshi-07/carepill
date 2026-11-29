import { NextResponse } from 'next/server';
import { getImpactStats } from '@/lib/store';

export async function GET() {
  try {
    const stats = getImpactStats();
    return NextResponse.json({
      success: true,
      data: stats,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch impact stats' },
      { status: 500 }
    );
  }
}
