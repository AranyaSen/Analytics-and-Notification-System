'use client';

import { AnalyticsDashboard } from '@/components/AnalyticsDashboard';
import { NotificationList } from '@/components/NotificationList';
import { NotificationBell } from '@/components/NotificationBell';
import { useState } from 'react';

const Home = () => {
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <div className="min-h-screen page-bg">
      <header className="header">
        <div className="flex w-full items-center justify-between px-3 py-3 sm:px-4 lg:px-6">
          <div className="flex items-center gap-3">
            <div></div>
            <h1 className="text-2xl font-bold text-[#102A43] dark:text-[#FBFBFA]">Dashboard</h1>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => setShowNotifications(!showNotifications)} className="inline-flex items-center gap-2 px-4 py-2 rounded-[10px] bg-[#102A43] text-[#FBFBFA] hover:brightness-95">
              {showNotifications ? 'Dashboard' : 'Notifications'}
            </button>
            <NotificationBell />
          </div>
        </div>
      </header>

      <main className="w-full px-2 py-6 sm:px-4 lg:px-6">
        {showNotifications ? (
          <div className="bg-white dark:bg-[#0f2738] rounded-[14px] p-5 shadow-lg">
            <NotificationList />
          </div>
        ) : (
          <AnalyticsDashboard />
        )}
      </main>
    </div>
  );
};

export default Home