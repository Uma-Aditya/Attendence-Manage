import React from 'react';

interface DoodleProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
  opacity?: number;
  strokeColor?: string;
  strokeWidth?: number;
  className?: string;
}

// Sparkles (Priority 1)
export const SparklesDoodle: React.FC<DoodleProps> = ({
  size = 24,
  opacity = 0.15,
  strokeColor = 'currentColor',
  strokeWidth = 1.2,
  className = '',
  ...props
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={strokeColor}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ opacity }}
    className={`${className}`}
    {...props}
  >
    {/* Large sparkle */}
    <path d="M12 3c.2 2 1.3 3.1 3.3 3.3-2 .2-3.1 1.3-3.3 3.3-.2-2-1.3-3.1-3.3-3.3 2-.2 3.1-1.3 3.3-3.3Z" />
    {/* Small sparkle 1 */}
    <path d="M5 14c.1 1 .7 1.6 1.7 1.7-1 .1-1.6.7-1.7 1.7-.1-1-.7-1.6-1.7-1.7 1-.1 1.6-.7 1.7-1.7Z" />
    {/* Small sparkle 2 */}
    <path d="M19 12c.1 1.2.9 2 2.1 2.1-1.2.1-2 .9-2.1 2.1-.1-1.2-.9-2-2.1-2.1 1.2-.1 2-.9 2.1-2.1Z" />
  </svg>
);

// Paper Plane with trail (Priority 1)
export const PaperPlaneDoodle: React.FC<DoodleProps> = ({
  size = 48,
  opacity = 0.15,
  strokeColor = 'currentColor',
  strokeWidth = 1.1,
  className = '',
  ...props
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    stroke={strokeColor}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ opacity }}
    className={`${className}`}
    {...props}
  >
    {/* Plane body */}
    <path d="M48 14L18 32l11 5 22-19-15 17 3 10 9-11 5-2L48 14z" />
    {/* Trail */}
    <path
      d="M10 50c5-1 12-4 15-10s2-12-3-15-13-1-11 7 8 8 13 4 8-10 11-14"
      strokeDasharray="3 3"
    />
    <circle cx="9" cy="50" r="1.5" fill="none" />
  </svg>
);

// Analytics Growth (Priority 1)
export const AnalyticsGrowthDoodle: React.FC<DoodleProps> = ({
  size = 48,
  opacity = 0.15,
  strokeColor = 'currentColor',
  strokeWidth = 1.2,
  className = '',
  ...props
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={strokeColor}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ opacity }}
    className={`${className}`}
    {...props}
  >
    {/* Growth trend line */}
    <path d="M3 18c2-2 4 1 6-2s2-6 5-4 5-8 7-9" />
    {/* Sketchy bar chart elements in the background */}
    <path d="M5 19v-2M9 19v-5M13 19v-8M17 19v-11M21 19v-14" strokeDasharray="1.5 1.5" />
    {/* Sligth sparkle or arrowhead at target */}
    <path d="M19 3h3v3M22 3l-4 4" />
  </svg>
);

// Checklist (Priority 1)
export const ChecklistDoodle: React.FC<DoodleProps> = ({
  size = 48,
  opacity = 0.15,
  strokeColor = 'currentColor',
  strokeWidth = 1.2,
  className = '',
  ...props
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={strokeColor}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ opacity }}
    className={`${className}`}
    {...props}
  >
    {/* Clipboard Outline (sketchy) */}
    <path d="M8 4h-2a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2v-14a2 2 0 00-2-2h-2" />
    <path d="M10 2a2 2 0 014 0c.5 0 1 .4 1 1v1H9v-1c0-.6.5-1 1-1Z" />
    {/* Sketchy checks and lines */}
    <path d="M7 10l2 2 5-5M7 16l2 2 5-5" />
    <path d="M15 11h3M15 17h3" strokeDasharray="1 1" />
  </svg>
);

// Lightbulb (Priority 1)
export const LightbulbDoodle: React.FC<DoodleProps> = ({
  size = 48,
  opacity = 0.15,
  strokeColor = 'currentColor',
  strokeWidth = 1.2,
  className = '',
  ...props
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={strokeColor}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ opacity }}
    className={`${className}`}
    {...props}
  >
    {/* Bulb shell with hand-style texture */}
    <path d="M9 18h6M10 21h4" />
    <path d="M15 18a6 6 0 10-6 0c0 1.5.5 2.5 1.5 3.5h3c1-1 1.5-2 1.5-3.5Z" />
    {/* Filament details */}
    <path d="M12 9v5M10 11.5l4-1.5" />
    {/* Radial rays (excitement/inspiration) */}
    <path d="M12 2v1m-7 3l.7.7M3 11h1M5 16l.7-.7M19 11h1M18.3 6l-.7.7M18.3 16l.7.7" />
  </svg>
);

// Graduation Cap (Priority 2)
export const GraduationCapDoodle: React.FC<DoodleProps> = ({
  size = 48,
  opacity = 0.15,
  strokeColor = 'currentColor',
  strokeWidth = 1.2,
  className = '',
  ...props
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={strokeColor}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ opacity }}
    className={`${className}`}
    {...props}
  >
    {/* Diamond top */}
    <path d="M12 3L2 8l10 5 10-5-10-5Z" />
    {/* Cap body */}
    <path d="M6 11.5v4.5c0 2 2.5 3 6 3s6-1 6-3v-4.5" />
    {/* Tassel */}
    <path d="M21.5 8.5v6M21.5 14.5l-1 2 1 1.5 1-1.5z" />
  </svg>
);

// Books Stack (Priority 2)
export const BooksStackDoodle: React.FC<DoodleProps> = ({
  size = 48,
  opacity = 0.15,
  strokeColor = 'currentColor',
  strokeWidth = 1.2,
  className = '',
  ...props
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={strokeColor}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ opacity }}
    className={`${className}`}
    {...props}
  >
    {/* Top book */}
    <path d="M4 6h14a1 1 0 011 1v3H4V6Z" />
    <path d="M4 10c0 .5.5 1 1 1h14" />
    {/* Middle book */}
    <path d="M5 11h13v4H5v-4Z" />
    <path d="M5 15c0 .5.5 1 1 1h13" />
    {/* Bottom book */}
    <path d="M3 16h16v4H3v-4Z" />
    <path d="M3 20c0 .5.5 1 1 1h16" />
    {/* Sketchy lines representing pages/ribbon */}
    <path d="M16 6v14" strokeDasharray="1.5 1.5" />
  </svg>
);

// Open Book (Priority 2)
export const OpenBookDoodle: React.FC<DoodleProps> = ({
  size = 48,
  opacity = 0.15,
  strokeColor = 'currentColor',
  strokeWidth = 1.2,
  className = '',
  ...props
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={strokeColor}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ opacity }}
    className={`${className}`}
    {...props}
  >
    <path d="M12 20a6 6 0 01-6-6V4a6 6 0 016 3M12 20a6 6 0 006-6V4a6 6 0 00-6 3" />
    <path d="M12 7v13" />
    {/* Page indicator or ribbons */}
    <path d="M4 16h6M14 16h6M4 11h6M14 11h6" strokeDasharray="1 1" />
  </svg>
);

// Campus Building (Priority 2)
export const CampusBuildingDoodle: React.FC<DoodleProps> = ({
  size = 48,
  opacity = 0.15,
  strokeColor = 'currentColor',
  strokeWidth = 1.1,
  className = '',
  ...props
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    stroke={strokeColor}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ opacity }}
    className={`${className}`}
    {...props}
  >
    {/* Academic Greek Pillar Facade */}
    <path d="M4 26h24M5 26V14h22v12" />
    <path d="M3 14l13-7 13 7" />
    <circle cx="16" cy="11" r="1.5" />
    {/* Pillars */}
    <path d="M8 14v12M13 14v12M19 14v12M24 14v12" />
    {/* Steps */}
    <path d="M2 28h28M1 30h30" />
  </svg>
);

// Students Group (Priority 2)
export const StudentsDoodle: React.FC<DoodleProps> = ({
  size = 48,
  opacity = 0.15,
  strokeColor = 'currentColor',
  strokeWidth = 1.2,
  className = '',
  ...props
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={strokeColor}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ opacity }}
    className={`${className}`}
    {...props}
  >
    {/* Center student */}
    <circle cx="12" cy="7" r="3" />
    <path d="M7 17a5 5 0 0110 0" />
    {/* Left student */}
    <circle cx="5" cy="9" r="2.2" />
    <path d="M2 17.5a4 4 0 016-1" />
    {/* Right student */}
    <circle cx="19" cy="9" r="2.2" />
    <path d="M16 16.5a4 4 0 016 1" />
  </svg>
);

// Clock (Priority 3)
export const ClockDoodle: React.FC<DoodleProps> = ({
  size = 24,
  opacity = 0.15,
  strokeColor = 'currentColor',
  strokeWidth = 1.2,
  className = '',
  ...props
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={strokeColor}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ opacity }}
    className={`${className}`}
    {...props}
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M12 6v6l4.5 2.5" />
    {/* Little notches to look hand drawn */}
    <path d="M12 3v1M12 20v1M3 12h1M20 12h1" strokeWidth={strokeWidth - 0.2} />
  </svg>
);

// Calendar (Priority 3)
export const CalendarDoodle: React.FC<DoodleProps> = ({
  size = 24,
  opacity = 0.15,
  strokeColor = 'currentColor',
  strokeWidth = 1.2,
  className = '',
  ...props
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={strokeColor}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ opacity }}
    className={`${className}`}
    {...props}
  >
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <path d="M16 2v4M8 2v4M3 10h18" />
    <circle cx="7" cy="14" r="0.8" />
    <circle cx="12" cy="14" r="0.8" />
    <circle cx="17" cy="14" r="0.8" />
    <circle cx="7" cy="18" r="0.8" />
    <circle cx="12" cy="18" r="0.8" />
    <circle cx="17" cy="18" r="0.8" />
  </svg>
);

// Bell Notification (Priority 3)
export const BellDoodle: React.FC<DoodleProps> = ({
  size = 24,
  opacity = 0.15,
  strokeColor = 'currentColor',
  strokeWidth = 1.2,
  className = '',
  ...props
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={strokeColor}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ opacity }}
    className={`${className}`}
    {...props}
  >
    <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" />
    {/* Vibrations rays */}
    <path d="M4.5 5.5a9 9 0 0115 0" strokeWidth={strokeWidth - 0.2} strokeDasharray="1.5 1.5" />
  </svg>
);

// Document (Priority 3)
export const DocumentDoodle: React.FC<DoodleProps> = ({
  size = 24,
  opacity = 0.15,
  strokeColor = 'currentColor',
  strokeWidth = 1.2,
  className = '',
  ...props
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={strokeColor}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ opacity }}
    className={`${className}`}
    {...props}
  >
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
    <path d="M14 2v6h6" />
    <path d="M8 13h8M8 17h8" strokeDasharray="2 1" />
  </svg>
);

// Folder (Priority 3)
export const FolderDoodle: React.FC<DoodleProps> = ({
  size = 24,
  opacity = 0.15,
  strokeColor = 'currentColor',
  strokeWidth = 1.2,
  className = '',
  ...props
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={strokeColor}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ opacity }}
    className={`${className}`}
    {...props}
  >
    <path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z" />
  </svg>
);

// Goal Target
export const GoalTargetDoodle: React.FC<DoodleProps> = ({
  size = 24,
  opacity = 0.15,
  strokeColor = 'currentColor',
  strokeWidth = 1.2,
  className = '',
  ...props
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={strokeColor}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ opacity }}
    className={`${className}`}
    {...props}
  >
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
    <path d="M12 2V1M12 22v-1M2 12H1M22 12h-1M19 5l-2.5 2.5" />
    <path d="M17.5 10.5l4-5M21.5 5.5h-2M21.5 5.5v2" />
  </svg>
);

// Dotted Background Grid Texture
export const DottedGridDoodle: React.FC<DoodleProps> = ({
  size = 200,
  opacity = 0.1,
  strokeColor = 'currentColor',
  className = '',
  ...props
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    style={{ opacity }}
    className={`${className}`}
    {...props}
  >
    <pattern id="dottedGridPattern" width="10" height="10" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="0.8" fill={strokeColor} />
    </pattern>
    <rect width="100" height="100" fill="url(#dottedGridPattern)" />
  </svg>
);
