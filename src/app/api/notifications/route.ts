import { NextResponse } from 'next/server';
import { Notification } from '@/types';

const sampleAirports = ['DEL', 'BOM', 'BLR', 'MAA', 'HYD', 'CCU', 'AMD', 'GOI', 'COK', 'LKO'];

const randAirport = () => sampleAirports[Math.floor(Math.random() * sampleAirports.length)];

const randPrice = () => Math.floor(Math.random() * (20000 - 7000 + 1)) + 7000;

const generateMockNotifications = (): Notification[] => {
  const items: Notification[] = [];
  for (let i = 0; i < 6; i++) {
    const origin = randAirport();
    let destination = randAirport();
    while (destination === origin) destination = randAirport();
    const p = randPrice();
    items.push({
      id: `flight-${i}`,
      title: 'Flight Booked',
      message: `Booked ${origin} → ${destination} · ₹${p}`,
      timestamp: new Date(Date.now() - i * 3600_000),
      read: i % 3 === 0,
      type: 'flight_booked',
      origin,
      destination,
      price: p,
    });
  }
  return items;
};

const mockNotifications: Notification[] = generateMockNotifications();

export async function GET() {
  try {
    return NextResponse.json({ success: true, data: mockNotifications, timestamp: new Date().toISOString() });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch notifications' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const origin = payload.origin || randAirport();
    let destination = payload.destination || randAirport();
    while (destination === origin) destination = randAirport();
    const price = payload.price || randPrice();

    const newNotification: Notification = {
      id: `flight-${Date.now()}`,
      title: 'Flight Booked',
      message: `Booked ${origin} → ${destination} · ₹${price}`,
      timestamp: new Date(),
      read: false,
      type: 'flight_booked',
      origin,
      destination,
      price,
    };

    mockNotifications.unshift(newNotification);

    return NextResponse.json({ success: true, data: newNotification }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to create notification' }, { status: 400 });
  }
}
