import { NextResponse } from 'next/server';

const generateTicketsLast12h = () => {
  const data: Array<{ name: string; Tickets: number }> = [];
  const now = new Date();
  for (let i = 11; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 60 * 60 * 1000);
    const hourLabel = d.getHours().toString().padStart(2, '0') + ':00';
    data.push({ name: hourLabel, Tickets: Math.floor(Math.random() * 180) + 20 });
  }
  return data;
};

const generateRevenueLast15Days = () => {
  const data: Array<{ name: string; Revenue: number }> = [];
  const now = new Date();
  for (let i = 14; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
    const label = d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
    data.push({ name: label, Revenue: Math.floor(Math.random() * (2000000 - 150000 + 1)) + 150000 });
  }
  return data;
};

export async function GET() {
  try {
    const data = {
      ticketsLast12h: generateTicketsLast12h(),
      revenueLast15Days: generateRevenueLast15Days(),
    };

    return NextResponse.json({ success: true, data, timestamp: new Date().toISOString() });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch analytics data' }, { status: 500 });
  }
}
