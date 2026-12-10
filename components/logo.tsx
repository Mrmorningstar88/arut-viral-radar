import { useId } from "react";

// YOOMP Group mark: a chrome infinity loop.
export function LogoMark({ className = "" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden focusable="false">
      <defs>
        <linearGradient id={`c${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".42" stopColor="#c9ccd4" />
          <stop offset=".5" stopColor="#5b5f69" />
          <stop offset=".62" stopColor="#e9ebf0" />
          <stop offset="1" stopColor="#9aa0ab" />
        </linearGradient>
      </defs>
      <path
        d="M32 32 C 21 16, 6 18, 6 32 C 6 46, 21 48, 32 32 C 43 16, 58 18, 58 32 C 58 46, 43 48, 32 32 Z"
        fill="none"
        stroke={`url(#c${id})`}
        strokeWidth="7.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
