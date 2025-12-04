"use client";

import React, { useState } from 'react';
import { Notification } from '@/types';
import { useNotifications } from '@/contexts/NotificationContext';

interface NotificationItemProps {
  notification: Notification;
}

const getIconColor = (type: string) => {
  switch (type) {
    case 'flight_booked':
      return 'text-[#FF6F00]';
    case 'flight_cancelled':
      return 'text-[#D32F2F]';
    default:
      return 'text-[#102A43] dark:text-[#FBFBFA]';
  }
};

export const NotificationItem: React.FC<NotificationItemProps> = ({ notification }) => {
  
  const { markAsRead, deleteNotification } = useNotifications();

  const mark = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (!notification.read) markAsRead(notification.id);
  };

  const remove = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    deleteNotification(notification.id);
  };

  const priceLabel = notification.price
    ? new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(notification.price)
    : '';

  return (
    <div
      className={`bg-white dark:bg-[#0f2738] rounded-[14px] p-5 shadow-lg ${notification.read ? 'opacity-90' : 'border-l-4 border-[#FF6F00]'}`}
      onClick={mark}
    >
      <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
        <div style={{ width: 44, height: 44, borderRadius: 10, background: 'var(--theme-5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span className={getIconColor(notification.type)}></span>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontWeight: 700 }}>{notification.title}</div>
              <div className="text-[#556779] dark:text-[#9fb6c7]" style={{ marginTop: 6 }}>
                {notification.origin && notification.destination
                  ? `${notification.origin} → ${notification.destination} • ${priceLabel}`
                  : notification.message}
              </div>
            </div>
            {!notification.read && (
              <div className="inline-block bg-[#FF6F00] text-[#FBFBFA] px-2 py-0.5 rounded-full font-semibold text-sm">New</div>
            )}
          </div>

          <div className="text-[#556779] dark:text-[#9fb6c7]" style={{ marginTop: 8, fontSize: 12 }}>{notification.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>

          <div style={{ marginTop: 10, display: 'flex', gap: 8 }}>
            {!notification.read && (
              <button className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-[#FF6F00] text-[#FBFBFA]" onClick={mark}>
                Mark read
              </button>
            )}
            <button className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-transparent text-[#D32F2F] border border-[rgba(185,28,28,0.12)] hover:bg-[rgba(185,28,28,0.04)]" onClick={remove}>
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export const NotificationList: React.FC = () => {
  const { notifications, unreadCount, markAllAsRead, clearAll } = useNotifications();
  const [showMoreContent, setShowMoreContent] = useState(false);
  const showMoreBtn = notifications.length > 10 && !showMoreContent;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#102A43] dark:text-[#FBFBFA]">Notifications</h2>
          <p className="text-sm text-[#556779] dark:text-[#9fb6c7]">
            {unreadCount} unread out of {notifications.length} total
          </p>
        </div>
        <div className="flex gap-2">
          {unreadCount > 0 && (
            <button onClick={markAllAsRead} className="inline-flex items-center gap-2 px-4 py-2 rounded-[10px] bg-[#102A43] text-[#FBFBFA] hover:brightness-95">
              Mark All as Read
            </button>
          )}
          {notifications.length > 0 && (
            <button onClick={clearAll} className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-transparent text-[#D32F2F] border border-[rgba(185,28,28,0.12)] hover:bg-[rgba(185,28,28,0.04)]">
              Clear All
            </button>
          )}
        </div>
      </div>

      {notifications.length === 0 ? (
        <div className="bg-white dark:bg-[#0f2738] rounded-[14px] p-12 border-dashed text-center text-[#556779] dark:text-[#9fb6c7]">
          <p>No notifications yet.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {(showMoreContent ? notifications : notifications.slice(0, 10)).map(notification => (
            <NotificationItem key={notification.id} notification={notification} />
          ))}

          {showMoreBtn && (
            <div style={{ marginTop: 12, textAlign: 'center' }}>
              <button className="inline-flex items-center gap-2 px-4 py-2 rounded-[10px] bg-[#102A43] text-[#FBFBFA] hover:brightness-95" onClick={() => setShowMoreContent(true)}>
                Show More
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
