import type { ReactNode } from "react";

/* Line icons used by the sidebar and the Contact page. */
const icon = (paths: ReactNode) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {paths}
  </svg>
);

export const ICONS = {
  mail: icon(
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7.5 9 6 9-6" />
    </>,
  ),
  home: icon(<path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z" />),
  blog: icon(
    <>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5M9 13h6M9 17h4" />
    </>,
  ),
  services: icon(
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 12.5h18" />
    </>,
  ),
  projects: icon(
    <>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.2" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.2" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.2" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.2" />
    </>,
  ),
  stack: icon(
    <>
      <path d="m12 3 9 4.5-9 4.5-9-4.5z" />
      <path d="m3 12 9 4.5 9-4.5M3 16.5 12 21l9-4.5" />
    </>,
  ),
  about: icon(
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" />
    </>,
  ),
  experience: icon(
    <>
      <circle cx="12" cy="9" r="5.5" />
      <path d="m8.5 13.5-1.3 7L12 18l4.8 2.5-1.3-7" />
    </>,
  ),
  download: icon(<path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M5 20h14" />),
  panel: icon(
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M9.5 4v16" />
    </>,
  ),
  theme: icon(
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" />
    </>,
  ),
  github: icon(
    <path d="M9 19.5c-4.5 1.4-4.5-2.3-6.3-2.8M15 22v-3.6a3.1 3.1 0 0 0-.9-2.4c2.9-.3 5.9-1.4 5.9-6.4a5 5 0 0 0-1.4-3.4 4.6 4.6 0 0 0-.1-3.4s-1.1-.3-3.6 1.4a12.3 12.3 0 0 0-6.3 0C6.1 2.5 5 2.8 5 2.8a4.6 4.6 0 0 0-.1 3.4A5 5 0 0 0 3.5 9.6c0 5 3 6.1 5.9 6.4a3.1 3.1 0 0 0-.9 2.4V22" />,
  ),
  linkedin: icon(
    <>
      <path d="M8 10.5V18M12 18v-7.5M12 14c0-2 1.2-3.5 3.2-3.5S18 12 18 14v4" />
      <path d="M8 6.5v.1" strokeWidth="2.4" />
      <rect x="3" y="3" width="18" height="18" rx="3" />
    </>,
  ),
  pin: icon(
    <>
      <path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>,
  ),
};
