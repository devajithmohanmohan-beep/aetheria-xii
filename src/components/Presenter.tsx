import React from 'react';

/** One presenter identity (Aria) used in every lesson stage and the video library. */
export const PresenterAvatar: React.FC<{ size?: number }> = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="presenter-avatar">
    <defs>
      <radialGradient id="ariaFace" cx="42%" cy="34%" r="72%">
        <stop offset="0%" stopColor="#fff4ea" />
        <stop offset="70%" stopColor="#ffdcc4" />
        <stop offset="100%" stopColor="#f2b898" />
      </radialGradient>
      <linearGradient id="ariaHair" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#3a2b4f" />
        <stop offset="100%" stopColor="#141027" />
      </linearGradient>
    </defs>
    <circle cx="32" cy="32" r="31" fill="rgba(8,12,22,0.9)" stroke="currentColor" strokeOpacity="0.35" />
    <path d="M13 34 Q11 12 32 11 Q53 12 51 34 Q55 47 48 54 Q46 40 42 37 L22 37 Q18 40 16 54 Q9 47 13 34 Z" fill="url(#ariaHair)" />
    <ellipse cx="32" cy="34" rx="16" ry="16" fill="url(#ariaFace)" />
    <path d="M16 31 Q20 18 32 18 Q45 18 48 32 Q42 25 35 26 Q32 22 28 28 Q22 25 16 31 Z" fill="url(#ariaHair)" />
    <circle cx="46" cy="21" r="2.6" fill="var(--hub-accent, #38bdf8)" />
    <ellipse cx="26" cy="35" rx="2.4" ry="3" fill="#0b1220" />
    <ellipse cx="38" cy="35" rx="2.4" ry="3" fill="#0b1220" />
    <circle cx="26.9" cy="34" r="0.9" fill="#fff" />
    <circle cx="38.9" cy="34" r="0.9" fill="#fff" />
    <path d="M28 42 Q32 45 36 42" fill="none" stroke="#8a3345" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export const PresenterBadge: React.FC<{ size?: number; label?: string }> = ({ size = 26, label = 'Aria' }) => (
  <span className="presenter-badge" title="One presenter for every lesson">
    <PresenterAvatar size={size} />
    <span className="presenter-badge-text">
      <strong>{label}</strong>
      <em>Presenter</em>
    </span>
  </span>
);
