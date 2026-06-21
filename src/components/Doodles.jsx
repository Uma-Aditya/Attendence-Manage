/**
 * Doodles.jsx
 * 30 hand-drawn SVG doodle components for AttendAura
 *
 * Usage:
 *   import { PaperPlane, GraduationCap, LightBulb, ... } from './Doodles'
 *   <PaperPlane size={60} color="#C9883A" opacity={0.7} />
 *
 * All components accept: size, color, opacity, className, style
 */

import React from "react";

const defaults = {
  color: "#C9883A",
  opacity: 0.7,
  size: 60,
};

/* ─────────────────────────────────────────────
   1. PAPER PLANE
───────────────────────────────────────────── */
export function PaperPlane({ size = defaults.size, color = defaults.color, opacity = defaults.opacity, className = "", style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={{ opacity, ...style }}>
      <path d="M5 30 L55 8 L38 52 L28 34 Z" stroke={color} strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M28 34 L55 8" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M28 34 L32 44" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   2. PAPER PLANE WITH TRAIL
───────────────────────────────────────────── */
export function PaperPlaneTrail({ size = 90, color = defaults.color, opacity = defaults.opacity, className = "", style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 90 90" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={{ opacity, ...style }}>
      <path d="M15 70 Q20 45 40 30 Q58 16 72 10" stroke={color} strokeWidth="1.4" strokeDasharray="4 4" strokeLinecap="round" />
      <path d="M58 8 L82 4 L68 26 L52 18 Z" stroke={color} strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M52 18 L82 4" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
      <path d="M52 18 L56 28" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   3. GRADUATION CAP
───────────────────────────────────────────── */
export function GraduationCap({ size = defaults.size, color = defaults.color, opacity = defaults.opacity, className = "", style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={{ opacity, ...style }}>
      <polygon points="30,12 56,24 30,36 4,24" stroke={color} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M46 30 L46 44 Q30 52 14 44 L14 30" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M56 24 L56 36" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="56" cy="38" r="2.5" stroke={color} strokeWidth="1.4" />
      <path d="M52 36 L56 38" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   4. LIGHT BULB
───────────────────────────────────────────── */
export function LightBulb({ size = defaults.size, color = defaults.color, opacity = defaults.opacity, className = "", style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={{ opacity, ...style }}>
      <path d="M30 8 C18 8 12 17 12 25 C12 32 17 37 22 40 L22 48 L38 48 L38 40 C43 37 48 32 48 25 C48 17 42 8 30 8 Z" stroke={color} strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M23 48 L37 48" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M25 52 L35 52" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M27 56 L33 56" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
      <path d="M26 32 Q28 28 30 30 Q32 32 34 28" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
      <line x1="30" y1="4" x2="30" y2="6" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
      <line x1="10" y1="14" x2="12" y2="16" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
      <line x1="50" y1="14" x2="48" y2="16" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
      <line x1="6" y1="26" x2="9" y2="26" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
      <line x1="54" y1="26" x2="51" y2="26" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   5. ALARM CLOCK
───────────────────────────────────────────── */
export function AlarmClock({ size = defaults.size, color = defaults.color, opacity = defaults.opacity, className = "", style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={{ opacity, ...style }}>
      <circle cx="30" cy="34" r="20" stroke={color} strokeWidth="1.7" />
      <path d="M22 16 Q18 10 12 12" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M38 16 Q42 10 48 12" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <line x1="30" y1="34" x2="30" y2="22" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      <line x1="30" y1="34" x2="38" y2="38" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      <line x1="30" y1="14" x2="30" y2="17" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
      <line x1="30" y1="51" x2="30" y2="54" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
      <line x1="10" y1="34" x2="13" y2="34" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
      <line x1="50" y1="34" x2="47" y2="34" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
      <path d="M25 53 Q27 57 30 56 Q33 57 35 53" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   6. SPARKLE / 4-POINT STAR
───────────────────────────────────────────── */
export function Sparkle({ size = 24, color = defaults.color, opacity = defaults.opacity, className = "", style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={{ opacity, ...style }}>
      <path d="M12 2 L13.5 10.5 L22 12 L13.5 13.5 L12 22 L10.5 13.5 L2 12 L10.5 10.5 Z" stroke={color} strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   7. MULTI SPARKLE CLUSTER
───────────────────────────────────────────── */
export function SparkleCluster({ size = 50, color = defaults.color, opacity = defaults.opacity, className = "", style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={{ opacity, ...style }}>
      <path d="M25 5 L26.5 22 L44 23.5 L26.5 25 L25 42 L23.5 25 L6 23.5 L23.5 22 Z" stroke={color} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M10 8 L10.8 13 L16 13.8 L10.8 14.6 L10 19.5 L9.2 14.6 L4 13.8 L9.2 13 Z" stroke={color} strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M42 32 L42.6 36 L46.5 36.5 L42.6 37 L42 41 L41.4 37 L37.5 36.5 L41.4 36 Z" stroke={color} strokeWidth="1.0" strokeLinejoin="round" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   8. OPEN BOOK
───────────────────────────────────────────── */
export function OpenBook({ size = defaults.size, color = defaults.color, opacity = defaults.opacity, className = "", style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={{ opacity, ...style }}>
      <path d="M30 14 C22 10 8 12 6 14 L6 48 C8 46 22 44 30 48" stroke={color} strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M30 14 C38 10 52 12 54 14 L54 48 C52 46 38 44 30 48" stroke={color} strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M30 14 L30 48" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
      <path d="M14 20 L26 20" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <path d="M14 26 L26 26" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <path d="M14 32 L24 32" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <path d="M34 20 L46 20" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <path d="M34 26 L46 26" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <path d="M34 32 L44 32" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   9. PENCIL
───────────────────────────────────────────── */
export function Pencil({ size = defaults.size, color = defaults.color, opacity = defaults.opacity, className = "", style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={{ opacity, ...style }}>
      <path d="M12 46 L16 32 L42 8 Q48 4 52 8 Q56 12 52 18 L28 44 Z" stroke={color} strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M16 32 L28 44" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
      <path d="M12 46 L10 52 L16 50 Z" stroke={color} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M38 12 L48 22" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   10. TROPHY
───────────────────────────────────────────── */
export function Trophy({ size = defaults.size, color = defaults.color, opacity = defaults.opacity, className = "", style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={{ opacity, ...style }}>
      <path d="M18 10 L18 30 Q18 44 30 44 Q42 44 42 30 L42 10 Z" stroke={color} strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M18 16 Q8 16 8 24 Q8 32 18 32" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M42 16 Q52 16 52 24 Q52 32 42 32" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M30 44 L30 52" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M20 52 L40 52" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M25 22 L28 20 L30 16 L32 20 L36 22 L32 24 L30 28 L28 24 Z" stroke={color} strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   11. BELL
───────────────────────────────────────────── */
export function Bell({ size = defaults.size, color = defaults.color, opacity = defaults.opacity, className = "", style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={{ opacity, ...style }}>
      <path d="M30 8 C18 8 14 18 14 28 L14 40 L46 40 L46 28 C46 18 42 8 30 8 Z" stroke={color} strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M10 40 L50 40" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M24 40 Q24 48 30 48 Q36 48 36 40" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
      <path d="M30 6 L30 9" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="30" cy="5" r="2" stroke={color} strokeWidth="1.3" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   12. CALENDAR
───────────────────────────────────────────── */
export function CalendarDoodle({ size = defaults.size, color = defaults.color, opacity = defaults.opacity, className = "", style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={{ opacity, ...style }}>
      <rect x="8" y="12" width="44" height="40" rx="4" stroke={color} strokeWidth="1.7" />
      <path d="M8 22 L52 22" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
      <path d="M20 8 L20 16" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M40 8 L40 16" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="19" cy="31" r="2" stroke={color} strokeWidth="1.2" />
      <circle cx="30" cy="31" r="2" stroke={color} strokeWidth="1.2" />
      <circle cx="41" cy="31" r="2" stroke={color} strokeWidth="1.2" />
      <circle cx="19" cy="42" r="2" stroke={color} strokeWidth="1.2" />
      <circle cx="30" cy="42" r="2" stroke={color} strokeWidth="1.2" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   13. MAGNIFYING GLASS
───────────────────────────────────────────── */
export function MagnifyingGlass({ size = defaults.size, color = defaults.color, opacity = defaults.opacity, className = "", style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={{ opacity, ...style }}>
      <circle cx="25" cy="25" r="16" stroke={color} strokeWidth="1.7" />
      <path d="M37 37 L52 52" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <path d="M18 20 Q22 16 28 18" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   14. CHECKMARK CIRCLE
───────────────────────────────────────────── */
export function CheckCircle({ size = defaults.size, color = defaults.color, opacity = defaults.opacity, className = "", style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={{ opacity, ...style }}>
      <circle cx="30" cy="30" r="22" stroke={color} strokeWidth="1.7" />
      <path d="M16 30 L25 40 L44 20" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   15. CHART / BAR GRAPH
───────────────────────────────────────────── */
export function BarChart({ size = defaults.size, color = defaults.color, opacity = defaults.opacity, className = "", style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={{ opacity, ...style }}>
      <path d="M8 52 L52 52" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M8 52 L8 8" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      <rect x="14" y="32" width="8" height="20" stroke={color} strokeWidth="1.5" rx="1" />
      <rect x="26" y="20" width="8" height="32" stroke={color} strokeWidth="1.5" rx="1" />
      <rect x="38" y="12" width="8" height="40" stroke={color} strokeWidth="1.5" rx="1" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   16. ARROW UP-RIGHT (TREND)
───────────────────────────────────────────── */
export function TrendArrow({ size = 36, color = defaults.color, opacity = defaults.opacity, className = "", style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={{ opacity, ...style }}>
      <path d="M8 28 L28 8" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M14 8 L28 8 L28 22" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   17. WAVY LINE / DOODLE UNDERLINE
───────────────────────────────────────────── */
export function WavyLine({ width = 80, color = defaults.color, opacity = defaults.opacity, className = "", style = {} }) {
  return (
    <svg width={width} height="14" viewBox={`0 0 ${width} 14`} fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={{ opacity, ...style }}>
      <path d={`M2 7 Q${width * 0.15} 2 ${width * 0.3} 7 Q${width * 0.45} 12 ${width * 0.6} 7 Q${width * 0.75} 2 ${width * 0.9} 7`} stroke={color} strokeWidth="1.5" strokeLinecap="round" fill="none" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   18. PEOPLE / STUDENTS ICON
───────────────────────────────────────────── */
export function PeopleGroup({ size = defaults.size, color = defaults.color, opacity = defaults.opacity, className = "", style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={{ opacity, ...style }}>
      <circle cx="30" cy="18" r="9" stroke={color} strokeWidth="1.6" />
      <path d="M10 52 Q10 38 30 38 Q50 38 50 52" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="10" cy="20" r="6" stroke={color} strokeWidth="1.3" />
      <path d="M2 46 Q2 36 10 36 Q14 36 17 38" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="50" cy="20" r="6" stroke={color} strokeWidth="1.3" />
      <path d="M58 46 Q58 36 50 36 Q46 36 43 38" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   19. CHAT BUBBLE
───────────────────────────────────────────── */
export function ChatBubble({ size = defaults.size, color = defaults.color, opacity = defaults.opacity, className = "", style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={{ opacity, ...style }}>
      <path d="M8 10 Q8 6 12 6 L48 6 Q52 6 52 10 L52 36 Q52 40 48 40 L22 40 L10 52 L14 40 L12 40 Q8 40 8 36 Z" stroke={color} strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M18 20 L42 20" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
      <path d="M18 28 L34 28" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   20. GEAR / SETTINGS
───────────────────────────────────────────── */
export function GearDoodle({ size = defaults.size, color = defaults.color, opacity = defaults.opacity, className = "", style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={{ opacity, ...style }}>
      <circle cx="30" cy="30" r="10" stroke={color} strokeWidth="1.6" />
      <path d="M30 8 L30 14 M30 46 L30 52 M8 30 L14 30 M46 30 L52 30 M14 14 L18 18 M42 42 L46 46 M46 14 L42 18 M18 42 L14 46" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M27 8 L27 6 L33 6 L33 8" stroke={color} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M27 52 L27 54 L33 54 L33 52" stroke={color} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   21. INFINITY / LOOP DOODLE
───────────────────────────────────────────── */
export function InfinityDoodle({ size = 80, color = defaults.color, opacity = defaults.opacity, className = "", style = {} }) {
  return (
    <svg width={size} height={size * 0.5} viewBox="0 0 80 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={{ opacity, ...style }}>
      <path d="M40 20 C40 20 34 6 20 6 C8 6 4 14 4 20 C4 26 8 34 20 34 C34 34 40 20 40 20 C40 20 46 6 60 6 C72 6 76 14 76 20 C76 26 72 34 60 34 C46 34 40 20 40 20 Z" stroke={color} strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   22. CLOUD WITH DOTS (LOADING / THINKING)
───────────────────────────────────────────── */
export function ThinkingCloud({ size = defaults.size, color = defaults.color, opacity = defaults.opacity, className = "", style = {} }) {
  return (
    <svg width={size} height={size * 0.85} viewBox="0 0 60 51" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={{ opacity, ...style }}>
      <path d="M12 38 Q4 38 4 28 Q4 20 12 18 Q12 8 22 8 Q28 4 34 10 Q38 6 44 10 Q52 10 52 20 Q58 22 56 30 Q54 38 46 38 Z" stroke={color} strokeWidth="1.7" strokeLinejoin="round" />
      <circle cx="22" cy="24" r="2.5" stroke={color} strokeWidth="1.3" />
      <circle cx="30" cy="24" r="2.5" stroke={color} strokeWidth="1.3" />
      <circle cx="38" cy="24" r="2.5" stroke={color} strokeWidth="1.3" />
      <path d="M22 38 L20 44" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <path d="M26 38 L26 46" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <path d="M30 38 L32 44" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   23. LIGHTNING BOLT
───────────────────────────────────────────── */
export function Lightning({ size = defaults.size, color = defaults.color, opacity = defaults.opacity, className = "", style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={{ opacity, ...style }}>
      <path d="M36 6 L18 32 L28 32 L22 54 L44 26 L32 26 Z" stroke={color} strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   24. WIFI / SIGNAL WAVES
───────────────────────────────────────────── */
export function SignalWaves({ size = defaults.size, color = defaults.color, opacity = defaults.opacity, className = "", style = {} }) {
  return (
    <svg width={size} height={size * 0.75} viewBox="0 0 60 45" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={{ opacity, ...style }}>
      <path d="M4 20 Q30 -4 56 20" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M12 28 Q30 12 48 28" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M20 36 Q30 26 40 36" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="30" cy="42" r="3" stroke={color} strokeWidth="1.4" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   25. HEART
───────────────────────────────────────────── */
export function HeartDoodle({ size = defaults.size, color = defaults.color, opacity = defaults.opacity, className = "", style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={{ opacity, ...style }}>
      <path d="M30 50 C30 50 6 36 6 20 C6 12 12 8 18 8 C23 8 27 11 30 14 C33 11 37 8 42 8 C48 8 54 12 54 20 C54 36 30 50 30 50 Z" stroke={color} strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   26. CLOCK (SIMPLE WALL CLOCK)
───────────────────────────────────────────── */
export function ClockDoodle({ size = defaults.size, color = defaults.color, opacity = defaults.opacity, className = "", style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={{ opacity, ...style }}>
      <circle cx="30" cy="30" r="22" stroke={color} strokeWidth="1.7" />
      <line x1="30" y1="30" x2="30" y2="14" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
      <line x1="30" y1="30" x2="42" y2="36" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <line x1="30" y1="8" x2="30" y2="11" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
      <line x1="30" y1="49" x2="30" y2="52" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
      <line x1="8" y1="30" x2="11" y2="30" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
      <line x1="49" y1="30" x2="52" y2="30" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="30" cy="30" r="2" stroke={color} strokeWidth="1.3" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   27. DASHED CIRCLE (LOADING / PROGRESS)
───────────────────────────────────────────── */
export function DashedCircle({ size = defaults.size, color = defaults.color, opacity = defaults.opacity, className = "", style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={{ opacity, ...style }}>
      <circle cx="30" cy="30" r="22" stroke={color} strokeWidth="1.6" strokeDasharray="6 5" />
      <circle cx="30" cy="30" r="14" stroke={color} strokeWidth="1.3" strokeDasharray="4 4" />
      <circle cx="30" cy="30" r="3" stroke={color} strokeWidth="1.3" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   28. LEAF / PLANT
───────────────────────────────────────────── */
export function LeafDoodle({ size = defaults.size, color = defaults.color, opacity = defaults.opacity, className = "", style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={{ opacity, ...style }}>
      <path d="M30 52 Q30 52 18 40 Q6 24 20 12 Q32 2 46 14 Q56 28 46 42 Q38 52 30 52 Z" stroke={color} strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M30 52 L30 28" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
      <path d="M30 40 Q22 34 20 26" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <path d="M30 34 Q38 28 40 20" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   29. COMPASS / DIRECTION
───────────────────────────────────────────── */
export function Compass({ size = defaults.size, color = defaults.color, opacity = defaults.opacity, className = "", style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={{ opacity, ...style }}>
      <circle cx="30" cy="30" r="22" stroke={color} strokeWidth="1.7" />
      <path d="M30 10 L30 14 M30 46 L30 50 M10 30 L14 30 M46 30 L50 30" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
      <path d="M30 30 L22 22 L24 36 Z" stroke={color} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M30 30 L38 38 L36 24 Z" stroke={color} strokeWidth="1.4" strokeLinejoin="round" />
      <circle cx="30" cy="30" r="2.5" stroke={color} strokeWidth="1.3" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   30. STAR BURST / SUN DOODLE
───────────────────────────────────────────── */
export function SunBurst({ size = defaults.size, color = defaults.color, opacity = defaults.opacity, className = "", style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={{ opacity, ...style }}>
      <circle cx="30" cy="30" r="12" stroke={color} strokeWidth="1.6" />
      <path d="M30 6 L30 12 M30 48 L30 54 M6 30 L12 30 M48 30 L54 30" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M13 13 L17 17 M43 43 L47 47 M47 13 L43 17 M17 43 L13 47" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M30 4 L31.5 8 L30 6 L28.5 8 Z" stroke={color} strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   DEMO PREVIEW — Remove in production
   Shows all 30 doodles in a grid
───────────────────────────────────────────── */
const ALL_DOODLES = [
  { name: "PaperPlane", Component: PaperPlane },
  { name: "PaperPlaneTrail", Component: PaperPlaneTrail, size: 90 },
  { name: "GraduationCap", Component: GraduationCap },
  { name: "LightBulb", Component: LightBulb },
  { name: "AlarmClock", Component: AlarmClock },
  { name: "Sparkle", Component: Sparkle, size: 40 },
  { name: "SparkleCluster", Component: SparkleCluster },
  { name: "OpenBook", Component: OpenBook },
  { name: "Pencil", Component: Pencil },
  { name: "Trophy", Component: Trophy },
  { name: "Bell", Component: Bell },
  { name: "CalendarDoodle", Component: CalendarDoodle },
  { name: "MagnifyingGlass", Component: MagnifyingGlass },
  { name: "CheckCircle", Component: CheckCircle },
  { name: "BarChart", Component: BarChart },
  { name: "TrendArrow", Component: TrendArrow },
  { name: "WavyLine", Component: WavyLine, width: 80 },
  { name: "PeopleGroup", Component: PeopleGroup },
  { name: "ChatBubble", Component: ChatBubble },
  { name: "GearDoodle", Component: GearDoodle },
  { name: "InfinityDoodle", Component: InfinityDoodle, size: 80 },
  { name: "ThinkingCloud", Component: ThinkingCloud },
  { name: "Lightning", Component: Lightning },
  { name: "SignalWaves", Component: SignalWaves },
  { name: "HeartDoodle", Component: HeartDoodle },
  { name: "ClockDoodle", Component: ClockDoodle },
  { name: "DashedCircle", Component: DashedCircle },
  { name: "LeafDoodle", Component: LeafDoodle },
  { name: "Compass", Component: Compass },
  { name: "SunBurst", Component: SunBurst },
];

export default function DoodleGallery() {
  return (
    <div style={{ background: "#F5F0E8", minHeight: "100vh", padding: "32px", fontFamily: "sans-serif" }}>
      <h1 style={{ color: "#1E2B1A", marginBottom: 8, fontSize: 28 }}>AttendAura Doodle Library</h1>
      <p style={{ color: "#7A6A50", marginBottom: 32, fontSize: 14 }}>
        30 hand-drawn SVG components · Import individually from <code>Doodles.jsx</code>
      </p>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
        gap: 16,
      }}>
        {ALL_DOODLES.map(({ name, Component, size, width }) => (
          <div key={name} style={{
            background: "#fff",
            borderRadius: 12,
            border: "1px solid #E8E0D0",
            padding: "20px 12px 14px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
          }}>
            <Component size={size || 56} width={width} color="#C9883A" opacity={0.85} />
            <span style={{ fontSize: 11, color: "#7A6A50", textAlign: "center", lineHeight: 1.3 }}>{name}</span>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 48, background: "#1E2B1A", borderRadius: 16, padding: 32 }}>
        <h2 style={{ color: "#C9883A", marginBottom: 24, fontSize: 18 }}>On Dark Sidebar</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "center" }}>
          {[PaperPlaneTrail, LightBulb, GraduationCap, Sparkle, SparkleCluster, AlarmClock].map((C, i) => (
            <C key={i} size={52} color="#C9883A" opacity={0.4} />
          ))}
        </div>
      </div>
    </div>
  );
}
