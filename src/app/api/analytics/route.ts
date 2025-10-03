import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { Opportunity, OpportunityStatus } from '@/types';

export async function GET() {
  try {
    const opportunities: Opportunity[] = await db.opportunities.getAll();

    const byStatus: Record<OpportunityStatus, number> = {
      wishlist: 0,
      applied: 0,
      interviewing: 0,
      offer: 0,
      rejected: 0,
      accepted: 0,
    };

    opportunities.forEach((opp) => {
      byStatus[opp.status]++;
    });

    const totalOpportunities = opportunities.length;
    const totalApplied = byStatus.applied + byStatus.interviewing + byStatus.offer + byStatus.rejected + byStatus.accepted;
    const responseRate = totalApplied > 0 ? ((byStatus.interviewing + byStatus.offer + byStatus.accepted) / totalApplied) * 100 : 0;
    const offerRate = totalApplied > 0 ? ((byStatus.offer + byStatus.accepted) / totalApplied) * 100 : 0;

    return NextResponse.json({
      totalOpportunities,
      byStatus,
      responseRate: Math.round(responseRate),
      offerRate: Math.round(offerRate),
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch analytics' }, { status: 500 });
  }
}
