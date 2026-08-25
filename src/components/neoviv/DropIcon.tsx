import { useId } from "react";

/**
 * The neoviv teardrop logomark — the dot over the "i".
 * Never recolor; usable standalone as bullet, divider, or loading motif.
 */
export function DropIcon({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg
      viewBox="0 0 24 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 1C12 1 22 14.5 22 19.5C22 24.19 17.52 27.5 12 27.5C6.48 27.5 2 24.19 2 19.5C2 14.5 12 1 12 1Z"
        fill={`url(#${id})`}
      />
      <defs>
        <linearGradient
          id={id}
          x1="4"
          y1="2"
          x2="20"
          y2="27"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#93E3D3" />
          <stop offset="0.55" stopColor="#14B8A6" />
          <stop offset="1" stopColor="#0D9488" />
        </linearGradient>
      </defs>
    </svg>
  );
}
