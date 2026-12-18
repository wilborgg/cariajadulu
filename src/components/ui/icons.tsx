import type { SVGProps } from "react";

// Ikon Bandingkan: dua HP berdampingan, sesuai style guide redesign.
export function CompareIcon({ size = 18, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...props}>
      <rect x="2" y="4" width="9" height="16" rx="2" />
      <rect x="13" y="4" width="9" height="16" rx="2" />
      <path d="M6.5 16.5h.01" />
      <path d="M17.5 16.5h.01" />
    </svg>
  );
}
