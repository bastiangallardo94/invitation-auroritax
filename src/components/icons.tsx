import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function EnvelopeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <rect x="2.4" y="4.8" width="19.2" height="14.4" rx="3.8" fill="currentColor" />
      <path
        d="M4.4 8.2 12 13.3l7.6-5.1"
        fill="none"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PinIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="M12 2.4c-4.4 0-7.7 3.2-7.7 7.5 0 5.2 6.4 10.9 6.9 11.4.4.4 1.1.4 1.5 0 .6-.5 7-6.2 7-11.4 0-4.3-3.3-7.5-7.7-7.5Z"
        fill="currentColor"
      />
      <circle cx="12" cy="9.8" r="2.9" fill="#fff" />
    </svg>
  );
}

export function ChatIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="M12 2.3c-5.4 0-9.7 4.3-9.7 9.6 0 1.8.5 3.5 1.4 5L2.3 21.8l5-1.5c1.4.8 3 1.2 4.7 1.2 5.4 0 9.7-4.3 9.7-9.6S17.4 2.3 12 2.3Z"
        fill="currentColor"
      />
      <path
        d="M8.9 7.5c-.4 0-.7.2-1 .6-.7.9-.5 2.2.2 3.6.8 1.6 2.1 3 3.7 3.7 1.2.5 2.4.5 3.1-.2.3-.3.4-.8.4-1.2 0-.2-.1-.4-.3-.5l-1.5-.7c-.3-.1-.6 0-.8.2l-.4.4c-.9-.4-1.7-1.2-2.1-2.1l.4-.4c.2-.2.3-.5.2-.8l-.7-1.5c-.1-.2-.3-.3-.5-.3h-.7Z"
        fill="#fff"
      />
    </svg>
  );
}

export function FlowerIcon(props: IconProps) {
  return (
    <svg viewBox="-100 -100 200 200" aria-hidden="true" {...props}>
      <g fill="currentColor">
        <ellipse cx="0" cy="-52" rx="27" ry="46" />
        <ellipse cx="0" cy="-52" rx="27" ry="46" transform="rotate(60)" />
        <ellipse cx="0" cy="-52" rx="27" ry="46" transform="rotate(120)" />
        <ellipse cx="0" cy="-52" rx="27" ry="46" transform="rotate(180)" />
        <ellipse cx="0" cy="-52" rx="27" ry="46" transform="rotate(240)" />
        <ellipse cx="0" cy="-52" rx="27" ry="46" transform="rotate(300)" />
      </g>
      <circle r="31" fill="#FFD23F" />
      <circle cx="-9" cy="-10" r="10" fill="#fff" opacity=".45" />
    </svg>
  );
}

export function SparkleIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="M12 1.2c.8 5.9 4.9 10 10.8 10.8C16.9 12.8 12.8 16.9 12 22.8 11.2 16.9 7.1 12.8 1.2 12 7.1 11.2 11.2 7.1 12 1.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function PlayIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="M8 5.4v13.2c0 .9 1 1.4 1.7.9l9.7-6.6c.7-.5.7-1.4 0-1.9L9.7 4.5C9 4 8 4.5 8 5.4Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function SoundIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4 9.5h3l4-3.4v11.8l-4-3.4H4a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1Z"
        fill="currentColor"
      />
      <path
        d="M15 9c1 1 1 5 0 6M18 6.5c2.5 2.6 2.5 8.4 0 11"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M6 6l12 12M18 6 6 18"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ArrowDoodle(props: IconProps) {
  return (
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" {...props}>
      <path
        d="M86 10C52 12 27 34 18 80"
        stroke="currentColor"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="m2 58 16 24 22-16"
        stroke="currentColor"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
