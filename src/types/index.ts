export interface Notification {
  id: string;
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  icon?: string;
  type: 'flight_booked' | 'flight_cancelled';
  origin?: string;
  destination?: string;
  price?: number;
}

export interface AnalyticsData {
  date: string;
  value: number;
  label?: string;
}

export interface ChartData {
  name: string;
  data: AnalyticsData[];
}
