import React from "react";

export default function Logo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="flame" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="hsl(14 90% 55%)" />
          <stop offset="100%" stopColor="hsl(24 95% 55%)" />
        </linearGradient>
      </defs>
      <path
        d="M32 4c4 10-6 14-6 22 0 5 4 8 9 8 7 0 13-6 13-14 0-7-5-12-8-14 1 7-5 9-8 12-2-4 0-9 0-14z"
        fill="url(#flame)"
      />
      <path
        d="M20 38c-2 3-3 6-3 9 0 8 7 15 15 15s15-7 15-15c0-6-4-10-8-13 1 5-3 9-7 9-6 0-10-4-12-5z"
        fill="hsl(24 90% 55%)"
        opacity="0.8"
      />
    </svg>
  );
}
