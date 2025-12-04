'use client';

import { NotificationProvider } from '@/contexts/NotificationContext';
import { useNotificationSimulator } from '@/hooks/useNotificationSimulator';
import { ReactNode } from 'react';

function DashboardContent({ children }: { children: ReactNode }) {
  useNotificationSimulator(true);
  return <>{children}</>;
}

export function DashboardWrapper({ children }: { children: ReactNode }) {
  return (
    <NotificationProvider>
      <DashboardContent>{children}</DashboardContent>
    </NotificationProvider>
  );
}
