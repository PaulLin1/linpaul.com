import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const lucide = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export function XIcon(props: IconProps) {
  return (
    <svg {...lucide} {...props}>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

export function EllipsisIcon(props: IconProps) {
  return (
    <svg {...lucide} {...props}>
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
      <circle cx="5" cy="12" r="1" />
    </svg>
  );
}

export function MaximizeIcon(props: IconProps) {
  return (
    <svg {...lucide} {...props}>
      <path d="M15 3h6v6" />
      <path d="m21 3-7 7" />
      <path d="m3 21 7-7" />
      <path d="M9 21H3v-6" />
    </svg>
  );
}

export function GalleryIcon(props: IconProps) {
  return (
    <svg {...lucide} strokeWidth={2.4} {...props}>
      <path d="M7 2h10" />
      <path d="M5 6h14" />
      <rect width="18" height="12" x="3" y="10" rx="2" />
    </svg>
  );
}

export function SendIcon(props: IconProps) {
  return (
    <svg
      width="23"
      height="23"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      aria-hidden
      {...props}
    >
      <path
        d="M9.12247 13.8587C8.9536 13.648 8.74381 13.4736 8.50575 13.3462L3.75664 10.7864C2.28424 9.99277 2.48519 7.82854 4.08911 7.3539C9.09591 5.87227 13.0866 5.01458 18.4717 4.25508C19.9373 4.04838 21.0876 5.47105 20.5697 6.85758C18.7869 11.6301 17.0361 15.3072 14.3747 20.1272C13.5603 21.6021 11.3788 21.3332 10.9251 19.7106L9.48831 14.5723C9.41578 14.3121 9.29133 14.0694 9.12247 13.8587ZM9.12247 13.8587L9.28344 13.6848L14.5725 9.4544"
        strokeWidth="2.09"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ChatIcon(props: IconProps) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      aria-hidden
      {...props}
    >
      <path
        d="M1.24997 9.75003C1.24653 11.0699 1.5549 12.3719 2.14997 13.55C2.85554 14.9618 3.94022 16.1492 5.28252 16.9793C6.62482 17.8094 8.17173 18.2494 9.74997 18.25C11.0698 18.2535 12.3719 17.9451 13.55 17.35L18.25 18.25L17.35 13.55C17.945 12.3719 18.2534 11.0699 18.25 9.75003C18.2494 8.17179 17.8094 6.62488 16.9793 5.28258C16.1491 3.94028 14.9617 2.8556 13.55 2.15003C12.3719 1.55496 11.0698 1.24659 9.74997 1.25003H9.24997C7.16562 1.36502 5.19693 2.24479 3.72083 3.72089C2.24473 5.19699 1.36496 7.16568 1.24997 9.25003V9.75003Z"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
