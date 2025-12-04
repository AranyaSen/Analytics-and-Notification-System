import { useEffect } from 'react';
import { useNotifications } from '@/contexts/NotificationContext';
import { Notification } from '@/types';

const airports = ['DEL', 'BOM', 'BLR', 'MAA', 'HYD', 'CCU', 'AMD', 'GOI', 'COK', 'LKO'];

const randomAirport = () => airports[Math.floor(Math.random() * airports.length)];

const randomPrice = () => Math.floor(Math.random() * (20000 - 7000 + 1)) + 7000;

export const useNotificationSimulator = (enabled: boolean = true) => {
  const { addNotification } = useNotifications();

  useEffect(() => {
    if (!enabled) return;

    const interval = setInterval(() => {
      const origin = randomAirport();
      let destination = randomAirport();
      while (destination === origin) destination = randomAirport();

      const price = randomPrice();

      const notification: Notification = {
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

      addNotification(notification);
    }, 30000);

    return () => clearInterval(interval);
  }, [enabled, addNotification]);
};
