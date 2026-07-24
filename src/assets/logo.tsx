import type { SVGProps } from "react";

export default function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      {/* Outer shield structure */}
      <path
        d="M24 4L6 12V24C6 34.5 13.5 41.5 24 44C34.5 41.5 42 34.5 42 24V12L24 4Z"
        fill="currentColor"
        fillOpacity="0.08"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {/* Inner academic crest monogram (geometric 'C' & 'A') */}
      <path
        d="M24 12V32"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M17 18C17 18 20.5 15.5 24 15.5C27.5 15.5 31 18 31 18"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M16 26C20 26 24 29 24 32"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M32 26C28 26 24 29 24 32"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Star of excellence */}
      <path
        d="M24 7.5L25.3 10.3L28.3 10.7L26.1 12.8L26.6 15.8L24 14.3L21.4 15.8L21.9 12.8L19.7 10.7L22.7 10.3L24 7.5Z"
        fill="currentColor"
      />
    </svg>
  );
}
