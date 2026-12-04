import type { Venture } from "@/lib/content";

export function ArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden>
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

export function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

export function CheckIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} aria-hidden>
      <path d="m5 12 5 5 9-10" />
    </svg>
  );
}

const socialPaths: Record<string, React.ReactNode> = {
  YouTube: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .6 12a31 31 0 0 0 .4 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-4.8 31 31 0 0 0-.4-4.8zM9.7 15V9l5.8 3z" />
    </svg>
  ),
  Spotify: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.6 14.4a.8.8 0 0 1-1.1.3c-3-1.8-6.7-2.2-11.1-1.2a.8.8 0 1 1-.3-1.5c4.8-1.1 8.9-.6 12.2 1.4.4.2.5.7.3 1zm1.2-2.7a1 1 0 0 1-1.3.3c-3.4-2.1-8.6-2.7-12.6-1.5a1 1 0 1 1-.6-1.9c4.6-1.4 10.3-.7 14.2 1.7.4.3.6.9.3 1.4zm.1-2.8C14 8.6 7.7 8.4 4.2 9.4a1.2 1.2 0 0 1-.7-2.3C7.6 5.9 14.5 6.2 19 8.8a1.2 1.2 0 0 1-1.2 2.1z" />
    </svg>
  ),
  Instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  ),
  LinkedIn: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4v11H3zm7 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6v5.4h-4v-4.8c0-1.2 0-2.6-1.6-2.6s-1.9 1.2-1.9 2.5v4.9h-4z" />
    </svg>
  ),
  Facebook: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M14 8.5V6.8c0-.8.5-1 1-1h2.4V2h-3.3C10.5 2 10 4.6 10 6.3v2.2H7.6v3.8H10V22h4v-9.7h3l.4-3.8z" />
    </svg>
  ),
};

export function SocialIcon({ label }: { label: string }) {
  return <>{socialPaths[label] ?? null}</>;
}

/** The flat illustration at the top of each venture card. */
export function VentureMark({ mark }: { mark: Venture["mark"] }) {
  if (mark === "podcast") {
    return (
      <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <rect width="320" height="180" fill="#f4f4f5" />
        <g fill="#0b0b0c">
          <rect x="140" y="38" width="40" height="70" rx="20" />
          <path d="M122 92a38 38 0 0 0 76 0" fill="none" stroke="#0b0b0c" strokeWidth="6" strokeLinecap="round" />
          <rect x="157" y="130" width="6" height="18" />
          <rect x="138" y="146" width="44" height="6" rx="3" />
        </g>
        <g fill="#c4c4c8">
          <rect x="40" y="80" width="6" height="20" rx="3" />
          <rect x="54" y="66" width="6" height="48" rx="3" />
          <rect x="68" y="74" width="6" height="32" rx="3" />
          <rect x="82" y="58" width="6" height="64" rx="3" />
          <rect x="96" y="72" width="6" height="36" rx="3" />
          <rect x="218" y="72" width="6" height="36" rx="3" />
          <rect x="232" y="58" width="6" height="64" rx="3" />
          <rect x="246" y="74" width="6" height="32" rx="3" />
          <rect x="260" y="66" width="6" height="48" rx="3" />
          <rect x="274" y="80" width="6" height="20" rx="3" />
        </g>
      </svg>
    );
  }

  if (mark === "growth") {
    return (
      <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <rect width="320" height="180" fill="#f4f4f5" />
        <path d="M40 140 L100 118 L150 124 L200 92 L250 70 L284 40 V150 H40Z" fill="#0b0b0c" opacity=".07" />
        <path
          d="M40 140 L100 118 L150 124 L200 92 L250 70 L284 40"
          fill="none"
          stroke="#0b0b0c"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M262 40h22v22" fill="none" stroke="#0b0b0c" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <g fill="#c4c4c8">
          <circle cx="100" cy="118" r="6" />
          <circle cx="150" cy="124" r="6" />
          <circle cx="200" cy="92" r="6" />
          <circle cx="250" cy="70" r="6" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="320" height="180" fill="#f4f4f5" />
      <g stroke="#c4c4c8" strokeWidth="3">
        <line x1="160" y1="90" x2="90" y2="50" />
        <line x1="160" y1="90" x2="90" y2="130" />
        <line x1="160" y1="90" x2="230" y2="50" />
        <line x1="160" y1="90" x2="230" y2="130" />
        <line x1="90" y1="50" x2="90" y2="130" />
        <line x1="230" y1="50" x2="230" y2="130" />
      </g>
      <g fill="#fff" stroke="#0b0b0c" strokeWidth="4">
        <circle cx="90" cy="50" r="12" />
        <circle cx="90" cy="130" r="12" />
        <circle cx="230" cy="50" r="12" />
        <circle cx="230" cy="130" r="12" />
      </g>
      <rect x="132" y="62" width="56" height="56" rx="16" fill="#0b0b0c" />
      <text
        x="160"
        y="99"
        textAnchor="middle"
        fontFamily="Space Grotesk, sans-serif"
        fontWeight="700"
        fontSize="22"
        fill="#fff"
      >
        AI
      </text>
    </svg>
  );
}
