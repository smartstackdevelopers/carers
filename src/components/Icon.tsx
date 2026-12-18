import type { SVGProps } from 'react';

const PATHS = {
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  user: <><circle cx="12" cy="8" r="4.25" /><path d="M4.5 21c.9-4 3.8-6.25 7.5-6.25S18.6 17 19.5 21" /></>,
  chevron: <path d="m6 9 6 6 6-6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  plus: <path d="M12 5v14M5 12h14" />,
  attach: <path d="M20 11.5 12.3 19.2a5 5 0 0 1-7.1-7.1l8-8a3.3 3.3 0 0 1 4.7 4.7l-8 8a1.7 1.7 0 0 1-2.4-2.4l7.3-7.3" />,
  pin: <><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" /><circle cx="12" cy="10" r="2.3" /></>,
  pound: <path d="M16.2 7.4A3.6 3.6 0 0 0 9.6 9.2V14c0 2.1-.9 3.8-2.4 5H17M7 13.2h7" />,
  clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>,
  calendar: <><rect x="4" y="5.5" width="16" height="14.5" rx="2" /><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" /></>,
  briefcase: <><rect x="3.5" y="7.5" width="17" height="12" rx="2" /><path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5M3.5 13h17" /></>,
  car: <><path d="M4.5 16.5v-3.2l1.8-4.6a2 2 0 0 1 1.9-1.2h7.6a2 2 0 0 1 1.9 1.2l1.8 4.6v3.2Z" /><path d="M6.5 16.5V19M17.5 16.5V19M4.5 13h15" /></>,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, size = 22, ...rest }: { name: IconName; size?: number } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {PATHS[name]}
    </svg>
  );
}

/** Filled brand icons (social links, WhatsApp). */
export function BrandIcon({ name, size = 32 }: { name: 'Facebook' | 'Instagram' | 'LinkedIn' | 'X' | 'WhatsApp'; size?: number }) {
  const common = { width: size, height: size, viewBox: '0 0 32 32', 'aria-hidden': true, focusable: false } as const;
  switch (name) {
    case 'Facebook':
      return (
        <svg {...common} fill="currentColor">
          <path d="M16 1a15 15 0 0 0-2.34 29.82V20.33H9.85V16h3.81v-3.3c0-3.76 2.24-5.84 5.67-5.84 1.64 0 3.36.29 3.36.29v3.69h-1.9c-1.86 0-2.44 1.16-2.44 2.34V16h4.16l-.67 4.33h-3.5v10.49A15 15 0 0 0 16 1Z" />
        </svg>
      );
    case 'Instagram':
      return (
        <svg {...common}>
          <circle cx="16" cy="16" r="15" fill="currentColor" />
          <rect x="9" y="9" width="14" height="14" rx="4" fill="none" stroke="var(--icon-cut, #2c3e4a)" strokeWidth="1.8" />
          <circle cx="16" cy="16" r="3.3" fill="none" stroke="var(--icon-cut, #2c3e4a)" strokeWidth="1.8" />
          <circle cx="20.3" cy="11.7" r="1" fill="var(--icon-cut, #2c3e4a)" />
        </svg>
      );
    case 'LinkedIn':
      return (
        <svg {...common}>
          <circle cx="16" cy="16" r="15" fill="currentColor" />
          <path
            transform="translate(8.6 8.4) scale(.62)"
            fill="var(--icon-cut, #2c3e4a)"
            d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452z"
          />
        </svg>
      );
    case 'X':
      return (
        <svg {...common}>
          <circle cx="16" cy="16" r="15" fill="currentColor" />
          <path
            transform="translate(9 9) scale(.58)"
            fill="var(--icon-cut, #2c3e4a)"
            d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
          />
        </svg>
      );
    case 'WhatsApp':
      return (
        <svg {...common} fill="currentColor">
          <path d="M16.04 3C8.86 3 3.02 8.83 3.02 16c0 2.3.6 4.53 1.74 6.5L3 29l6.68-1.75A13 13 0 0 0 16.04 29C23.2 29 29 23.17 29 16S23.2 3 16.04 3Zm0 23.8c-2 0-3.95-.54-5.66-1.55l-.4-.24-3.97 1.04 1.06-3.86-.26-.4A10.76 10.76 0 0 1 5.2 16c0-5.96 4.86-10.8 10.84-10.8 5.97 0 10.8 4.84 10.8 10.8 0 5.97-4.84 10.8-10.8 10.8Zm5.93-8.08c-.33-.16-1.93-.95-2.23-1.06-.3-.11-.52-.16-.73.16-.22.33-.84 1.06-1.03 1.27-.19.22-.38.25-.7.08-.33-.16-1.38-.5-2.62-1.62-.97-.86-1.62-1.93-1.81-2.25-.19-.33-.02-.5.14-.67.15-.14.33-.38.49-.57.16-.19.22-.33.33-.54.1-.22.05-.41-.03-.57-.08-.16-.73-1.76-1-2.41-.27-.63-.53-.55-.73-.56h-.62c-.22 0-.57.08-.87.41-.3.33-1.14 1.11-1.14 2.71s1.17 3.15 1.33 3.36c.16.22 2.3 3.5 5.57 4.91.78.34 1.39.54 1.86.69.78.25 1.5.21 2.06.13.63-.1 1.93-.79 2.2-1.55.27-.76.27-1.41.19-1.55-.08-.14-.3-.22-.62-.38Z" />
        </svg>
      );
  }
}
