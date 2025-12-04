'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Notification } from '@/types';

const getUnreadCount = (notifications: Notification[]): number => {
  return notifications.filter(n => !n.read).length;
};

const getStorageKey = (): string => 'notifications_data';
const getUnreadCountKey = (): string => 'unread_count';

interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  addNotification: (notification: Notification) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  deleteNotification: (id: string) => void;
  clearAll: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(getStorageKey());
      if (stored) {
        const parsed = JSON.parse(stored);
        const withDates = parsed.map((n: any) => ({ ...n, timestamp: new Date(n.timestamp) }));
        setNotifications(withDates);
        setUnreadCount(getUnreadCount(withDates));
        return;
      }
    } catch (err) {
      console.error('notifications failed loading', err);
    }

    fetch('/api/notifications')
      .then(res => res.json())
      .then(json => {
        if (json.success && json.data) {
          const withDates = json.data.map((n: any) => ({ ...n, timestamp: new Date(n.timestamp) }));
          setNotifications(withDates);
          setUnreadCount(getUnreadCount(withDates));
        }
      })
      .catch(err => console.error('fetch failed', err));
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(getStorageKey(), JSON.stringify(notifications));
      localStorage.setItem(getUnreadCountKey(), String(unreadCount));
    } catch (err) {
      console.error('notifications failed', err);
    }
  }, [notifications, unreadCount]);

  function markAsRead(id: string) {
    setNotifications(prev => {
      const updated = prev.map(n => (n.id === id ? { ...n, read: true } : n));
      setUnreadCount(getUnreadCount(updated));
      return updated;
    });
  }

  function markAllAsRead() {
    setNotifications(prev => {
      const updated = prev.map(n => ({ ...n, read: true }));
      setUnreadCount(0);
      return updated;
    });
  }

  function deleteNotification(id: string) {
    setNotifications(prev => {
      const updated = prev.filter(n => n.id !== id);
      setUnreadCount(getUnreadCount(updated));
      return updated;
    });
  }

  function addNotification(notification: Notification) {
    setNotifications(prev => {
      const updated = [notification, ...prev];
      setUnreadCount(getUnreadCount(updated));
      return updated;
    });
  }

  function clearAll() {
    setNotifications([]);
    setUnreadCount(0);
  }

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        addNotification,
        markAsRead,
        markAllAsRead,
        deleteNotification,
        clearAll,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('');
  }
  return context;
};
