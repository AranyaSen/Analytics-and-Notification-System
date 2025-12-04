'use client';

import React from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

interface ChartProps {
  title: string;
  data: Array<{
    name: string;
    [key: string]: string | number;
  }>;
  dataKey: string;
  color?: string;
  height?: number;
}

export const LineChartComponent: React.FC<ChartProps> = ({
  title,
  data,
  dataKey,
  color = 'var(--theme-2)',
  height = 300,
}) => {
  return (
    <div className="bg-white dark:bg-[#0f2738] rounded-[14px] p-5 shadow-lg">
      <h3 style={{ marginBottom: 12, fontSize: 16, fontWeight: 600 }}>{title}</h3>
      <ResponsiveContainer width="100%" height={height}>
        <LineChart data={data}>
          <defs>
            <linearGradient id="lineGradient" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="var(--theme-3)" stopOpacity={0.9} />
              <stop offset="100%" stopColor="var(--theme-3)" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(16,26,26,0.04)" />
          <XAxis dataKey="name" stroke="var(--muted)" tick={{ fill: 'var(--muted)', fontSize: 12 }} interval={0} />
          <YAxis stroke="var(--muted)" tick={{ fill: 'var(--muted)' }} />
          <Tooltip
            contentStyle={{
              backgroundColor: 'var(--card)',
              border: '1px solid rgba(16,26,26,0.06)',
              borderRadius: '0.5rem',
              color: 'var(--text)'
            }}
            itemStyle={{ color: 'var(--text)' }}
            labelStyle={{ color: 'var(--muted)' }}
            formatter={(value: any) => [String(value), 'Tickets']}
          />
          <Legend wrapperStyle={{ color: 'var(--muted)' }} />
          <Line
            type="monotone"
            dataKey={dataKey}
            stroke={"purple"}
            dot={{ fill: color, r: 4 }}
            activeDot={{ r: 6 }}
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#lineGradient)"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export const BarChartComponent: React.FC<ChartProps> = ({
  title,
  data,
  dataKey,
  color = 'var(--theme-1)',
  height = 300,
}) => {
  return (
    <div className="bg-white dark:bg-[#0f2738] rounded-[14px] p-5 shadow-lg">
      <h3 style={{ marginBottom: 12, fontSize: 16, fontWeight: 600 }}>{title}</h3>
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={data}>
          <defs>
            <linearGradient id="barGradient" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="var(--theme-2)" stopOpacity={0.9} />
              <stop offset="100%" stopColor="var(--theme-2)" stopOpacity={0.3} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(16,26,26,0.04)" />
          <XAxis dataKey="name" stroke="var(--muted)" tick={{ fill: 'var(--muted)', fontSize: 12 }} interval={0} />
          <YAxis stroke="var(--muted)" tick={{ fill: 'var(--muted)' }} tickFormatter={(value: any) => `₹${(Number(value)/1000).toFixed(0)}K`} domain={[10000, 15000]} />
          <Tooltip
            contentStyle={{
              backgroundColor: 'var(--card)',
              border: '1px solid rgba(16,26,26,0.06)',
              borderRadius: '0.5rem',
              color: 'var(--text)'
            }}
            itemStyle={{ color: 'var(--text)' }}
            labelStyle={{ color: 'var(--muted)' }}
            formatter={(value: any) => [
              new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Number(value)),
              'Revenue'
            ]}
          />
          <Legend wrapperStyle={{ color: 'var(--muted)' }} />
          <Bar dataKey={dataKey} fill="url(#barGradient)" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
