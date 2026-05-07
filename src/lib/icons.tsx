import React from 'react';

export const PillIcon = ({ size = 24, color = "currentColor", className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" />
    <path d="m8.5 8.5 7 7" />
  </svg>
);

export const CapsuleIcon = ({ size = 24, color = "currentColor", className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="2" y="2" width="20" height="20" rx="10" />
    <line x1="12" y1="2" x2="12" y2="22" />
  </svg>
);

export const SyrupIcon = ({ size = 24, color = "currentColor", className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M7 21h10" />
    <path d="M12 21V7" />
    <path d="M5 7h14" />
    <path d="M9 7V3h6v4" />
    <rect x="8" y="10" width="8" height="11" rx="2" />
    <path d="M8 14h8" />
    <path d="M8 18h8" />
  </svg>
);

export const DropperIcon = ({ size = 24, color = "currentColor", className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m10 2 1.5 1.5" />
    <path d="m12.5 4.5 1.5 1.5" />
    <path d="M15 7.5L3 19.5" />
    <path d="M2 22l1-1" />
    <path d="m17 2 4.5 4.5a2.12 2.12 0 1 1-3 3L14 5a2.12 2.12 0 1 1 3-3Z" />
  </svg>
);

export const HeartVesselIcon = ({ size = 48, color = "#ef4444", className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    <path d="M12 11h6" />
    <path d="M15 8l3 3-3 3" />
  </svg>
);

export const HeadsetPainIcon = ({ size = 48, color = "#3b82f6", className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Z" />
    <path d="M8 9h8" />
    <path d="M9 13a3 3 0 0 0 6 0" />
    <path d="M12 6v2" />
    <path d="M12 18v2" />
    <path d="M18 12h2" />
    <path d="M4 12h2" />
    <path d="m5.5 5.5 1.5 1.5" />
    <path d="m17.5 17.5 1.5 1.5" />
    <path d="m17.5 5.5-1.5 1.5" />
    <path d="m5.5 17.5 1.5 1.5" />
  </svg>
);
