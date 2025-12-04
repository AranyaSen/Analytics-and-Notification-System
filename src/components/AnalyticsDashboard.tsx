"use client";

import React, { useEffect, useState } from 'react';
import { LineChartComponent, BarChartComponent } from './Charts';

export const AnalyticsDashboard = () => {
  const [ticketsLast12h, setTicketsLast12h] = useState<Array<{ name: string; Tickets: number }>>([]);
  const [revenueLast15Days, setRevenueLast15Days] = useState<Array<{ name: string; Revenue: number }>>([]);

  useEffect(() => {
    fetch('/api/analytics')
      .then(res => res.json())
      .then(json => {
        if (json.success && json.data) {
          setTicketsLast12h(json.data.ticketsLast12h);
          setRevenueLast15Days(json.data.revenueLast15Days);
        }
      })
      .catch(err => console.error('Error fetching analytics:', err));
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h1 style={{ fontSize: 28, fontWeight: 800 }}>Analytics Dashboard</h1>
        <p className="text-[#556779] dark:text-[#9fb6c7]" style={{ marginTop: 6 }}>Real-time insights and performance metrics</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <LineChartComponent
          title="Tickets Sold (Last 12h)"
          data={ticketsLast12h}
          dataKey="Tickets"
          color="var(--theme-1)"
          height={460}
        />
        <BarChartComponent
          title="Revenue (Last 15 Days)"
          data={revenueLast15Days}
          dataKey="Revenue"
          color="var(--theme-2)"
          height={460}
        />
      </div>
    </div>
  );
};
