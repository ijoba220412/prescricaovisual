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
    <path d="M11 13h2" />
    <path d="M10 16h4" />
    <path d="M9 19h6" />
  </svg>
);

export const StomachIcon = ({ size = 48, color = "#10b981", className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 3c-4.5 0-8 3.5-8 8 0 2.5 1.5 5 4 6.5s4 3 4 5" />
    <path d="M12 3c4.5 0 8 3.5 8 8 0 2.5-1.5 5-4 6.5s-4 3-4 5" />
    <path d="M8 11s1.5-1 4-1 4 1 4 1" />
  </svg>
);

export const EyeIcon = ({ size = 48, color = "#f59e0b", className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

export const LungIcon = ({ size = 48, color = "#6366f1", className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M7 10c0-3 2.5-5.5 5.5-5.5S18 7 18 10v4c0 3-2.5 5.5-5.5 5.5S7 17 7 14v-4Z" />
    <path d="M12 4.5V10" />
    <path d="M7 14c-2 0-3-1-3-3s1-3 3-3" />
    <path d="M18 14c2 0 3-1 3-3s-1-3-3-3" />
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

export const BrainIcon = ({ size = 48, color = "#a855f7", className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-2.04Z" />
    <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-2.04Z" />
  </svg>
);

export const BoneIcon = ({ size = 48, color = "#94a3b8", className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M17 10c.7-.7 1.69-1 2.5-1a2.5 2.5 0 1 1 0 5c-.81 0-1.8-.3-2.5-1l-5.6 1c.3.7.6 1.63.6 2.5a2.5 2.5 0 1 1-5 0c0-.87.3-1.8 1-2.5l-1-5.6c-.7.3-1.63.6-2.5.6a2.5 2.5 0 1 1 0-5c.87 0 1.8.3 2.5 1l5.6-1c-.3-.7-.6-1.63-.6-2.5a2.5 2.5 0 1 1 5 0c0 .87-.3 1.8-1 2.5l1 5.6Z" />
  </svg>
);

export const BugIcon = ({ size = 48, color = "#f43f5e", className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m8 2 1.88 1.88" />
    <path d="M14.12 3.88 16 2" />
    <path d="M9 7.13v-1a3.003 3.003 0 1 1 6 0v1" />
    <path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6Z" />
    <path d="M12 20v-9" />
    <path d="M6.53 9C4.6 8.8 3 7.1 3 5" />
    <path d="M6 13H2" />
    <path d="M3 21c0-2.1 1.7-3.9 3.8-4" />
    <path d="M20.97 5c0 2.1-1.6 3.8-3.5 4" />
    <path d="M18 13h4" />
    <path d="M21 21c0-2.1-1.7-3.9-3.8-4" />
  </svg>
);

export const ThermometerIcon = ({ size = 48, color = "#ef4444", className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z" />
  </svg>
);

export const DropletsIcon = ({ size = 48, color = "#06b6d4", className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M7 16.3c2.2 0 4-1.8 4-4 0-3.3-4-8-4-8s-4 4.7-4 8c0 2.2 1.8 4 4 4Z" />
    <path d="M17 16.3c2.2 0 4-1.8 4-4 0-3.3-4-8-4-8s-4 4.7-4 8c0 2.2 1.8 4 4 4Z" />
  </svg>
);

export const EarIcon = ({ size = 48, color = "#f97316", className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0" />
    <path d="M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 0 1-2 2" />
    <path d="M8 15h.01" />
  </svg>
);

export const MuscleIcon = ({ size = 48, color = "#84cc16", className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 10c0-2-2-4-5-4s-5 2-5 4 2 4 5 4 5-2 5-4Z" />
    <path d="M12 10c0 2 2 4 5 4s5-2 5-4-2-4-5-4-5 2-5 4Z" />
    <path d="M12 3v18" />
    <path d="M7 14c0 2 2 3 5 3s5-1 5-3" />
  </svg>
);

export const FireStomachIcon = ({ size = 48, color = "#ef4444", className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 3c-4.5 0-8 3.5-8 8 0 2.5 1.5 5 4 6.5s4 3 4 5" />
    <path d="M12 3c4.5 0 8 3.5 8 8 0 2.5-1.5 5-4 6.5s-4 3-4 5" />
    <path d="M12 7c1 1.5 0 3-1 4.5s.5 3 2 3.5" />
    <path d="M10 9c0 2 1 3 1 5" />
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
