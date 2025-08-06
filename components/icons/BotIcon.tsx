
import React from 'react';

const BotIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="12" cy="12" r="1" />
    <path d="M20.2 20.2c-1-3-4.1-5.2-7.2-5.2s-6.2 2.2-7.2 5.2" />
    <path d="M15.4 3.8A9 9 0 0 0 8.6 3.8" />
    <path d="M3.8 15.4A9 9 0 0 0 3.8 8.6" />
    <path d="M20.2 8.6A9 9 0 0 1 20.2 15.4" />
  </svg>
);

export default BotIcon;
