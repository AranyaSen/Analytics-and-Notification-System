'use client';

import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({ children, className = '', onClick }) => {
  return (
    <div className={`bg-white dark:bg-[#0f2738] rounded-[14px] p-5 shadow-lg transition-all duration-180 ${className}`} onClick={onClick}>
      {children}
    </div>
  );
};

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className = '' }) => {
  return (
    <div className={`rounded-[14px] p-5 shadow-lg ${className}`} style={{ background: 'linear-gradient(180deg, #102A43, #FF6F00)', color: '#FBFBFA' }}>
      {children}
    </div>
  );
};
