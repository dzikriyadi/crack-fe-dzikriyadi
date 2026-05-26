import type { SVGProps } from "react";

type MaterialIconProps = {
  children: string;
  className?: string;
  filled?: boolean;
};

type IconName =
  | "account_circle"
  | "add"
  | "add_circle"
  | "add_photo_alternate"
  | "analytics"
  | "archive"
  | "auto_awesome"
  | "article"
  | "bolt"
  | "calendar_today"
  | "chat_bubble"
  | "check_circle"
  | "chevron_left"
  | "chevron_right"
  | "close"
  | "collections"
  | "confirmation_number"
  | "dashboard"
  | "dataset"
  | "delete"
  | "download"
  | "edit"
  | "edit_square"
  | "event_available"
  | "favorite"
  | "filter_list"
  | "folder_special"
  | "format_bold"
  | "format_italic"
  | "format_list_bulleted"
  | "group"
  | "groups"
  | "handshake"
  | "help"
  | "history_edu"
  | "home"
  | "link"
  | "local_activity"
  | "location_on"
  | "mail"
  | "menu"
  | "menu_book"
  | "more_horiz"
  | "newspaper"
  | "notifications"
  | "payments"
  | "person_add"
  | "print"
  | "receipt_long"
  | "report"
  | "restart_alt"
  | "school"
  | "search"
  | "settings"
  | "share"
  | "schedule"
  | "trending_up"
  | "verified_user"
  | "visibility"
  | "warning"
  | "shopping_cart";

const iconPaths: Record<IconName, React.ReactNode> = {
  account_circle: (
    <>
      <path d="M12 12.25a3.25 3.25 0 1 0 0-6.5 3.25 3.25 0 0 0 0 6.5Z" />
      <path d="M5.9 19.1a7.7 7.7 0 0 1 12.2 0" />
      <path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </>
  ),
  add: (
    <>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </>
  ),
  add_circle: (
    <>
      <path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      <path d="M12 8v8" />
      <path d="M8 12h8" />
    </>
  ),
  add_photo_alternate: (
    <>
      <path d="M4 5h13v14H4V5Z" />
      <path d="M17 9h3v10h-3" />
      <path d="m6.5 16 3.2-3.5 2.3 2.3 1.5-1.8 2.5 3" />
      <path d="M8.5 9.5h.01" />
      <path d="M19 4v5" />
      <path d="M16.5 6.5h5" />
    </>
  ),
  analytics: (
    <>
      <path d="M4 19V5" />
      <path d="M4 19h16" />
      <path d="M8 16v-5" />
      <path d="M12 16V8" />
      <path d="M16 16v-9" />
    </>
  ),
  archive: (
    <>
      <path d="M4 7h16v14H4V7Z" />
      <path d="M3 3h18v4H3V3Z" />
      <path d="M9 12h6" />
    </>
  ),
  auto_awesome: (
    <>
      <path d="m12 3 1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3Z" />
      <path d="m19 14 .8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14Z" />
      <path d="m5 14 .8 2.2L8 17l-2.2.8L5 20l-.8-2.2L2 17l2.2-.8L5 14Z" />
    </>
  ),
  article: (
    <>
      <path d="M6 3h8l4 4v14H6V3Z" />
      <path d="M14 3v5h4" />
      <path d="M8.5 11h7" />
      <path d="M8.5 15h7" />
      <path d="M8.5 18h4" />
    </>
  ),
  bolt: <path d="m13 2-8 12h6l-1 8 9-13h-6l1-7Z" />,
  calendar_today: (
    <>
      <path d="M7 3v3" />
      <path d="M17 3v3" />
      <path d="M4 8h16" />
      <path d="M5 5h14v16H5V5Z" />
      <path d="M8 12h2" />
      <path d="M12 12h2" />
      <path d="M16 12h2" />
      <path d="M8 16h2" />
      <path d="M12 16h2" />
    </>
  ),
  chat_bubble: (
    <>
      <path d="M5 5h14v10H8l-4 4V6a1 1 0 0 1 1-1Z" />
      <path d="M8 9h8" />
      <path d="M8 12h5" />
    </>
  ),
  check_circle: (
    <>
      <path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      <path d="m8 12 2.5 2.5L16 9" />
    </>
  ),
  chevron_left: <path d="m15 18-6-6 6-6" />,
  chevron_right: <path d="m9 18 6-6-6-6" />,
  close: (
    <>
      <path d="m6 6 12 12" />
      <path d="M18 6 6 18" />
    </>
  ),
  collections: (
    <>
      <path d="M4 7h14v12H4V7Z" />
      <path d="M7 4h13v12" />
      <path d="m7 16 3.5-4 3 3 1.5-2 3 3" />
      <path d="M9 10.5h.01" />
    </>
  ),
  confirmation_number: (
    <>
      <path d="M4 7h16v4a2 2 0 0 0 0 4v4H4v-4a2 2 0 0 0 0-4V7Z" />
      <path d="M9 9v6" />
      <path d="M15 9v6" />
    </>
  ),
  dashboard: (
    <>
      <path d="M4 4h7v7H4V4Z" />
      <path d="M13 4h7v4h-7V4Z" />
      <path d="M13 10h7v10h-7V10Z" />
      <path d="M4 13h7v7H4v-7Z" />
    </>
  ),
  dataset: (
    <>
      <path d="M4 5h16v14H4V5Z" />
      <path d="M4 10h16" />
      <path d="M9 5v14" />
      <path d="M15 5v14" />
    </>
  ),
  delete: (
    <>
      <path d="M6 7h12" />
      <path d="M10 7V5.5A1.5 1.5 0 0 1 11.5 4h1A1.5 1.5 0 0 1 14 5.5V7" />
      <path d="M17 7l-.7 11.2A2 2 0 0 1 14.3 20H9.7a2 2 0 0 1-2-1.8L7 7" />
      <path d="M10 11v5" />
      <path d="M14 11v5" />
    </>
  ),
  download: (
    <>
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 21h14" />
    </>
  ),
  edit: (
    <>
      <path d="M4 20h4l11-11-4-4L4 16v4Z" />
      <path d="m13 7 4 4" />
    </>
  ),
  edit_square: (
    <>
      <path d="M4 5h10" />
      <path d="M4 5v15h15V10" />
      <path d="m13 15 6-6-3-3-6 6v3h3Z" />
    </>
  ),
  event_available: (
    <>
      <path d="M7 3v3" />
      <path d="M17 3v3" />
      <path d="M5 5h14v16H5V5Z" />
      <path d="M5 9h14" />
      <path d="m8 15 2 2 5-5" />
    </>
  ),
  favorite: (
    <path d="M12 20s-7-4.4-9-9a4.7 4.7 0 0 1 8-5 4.7 4.7 0 0 1 8 5c-2 4.6-9 9-9 9Z" />
  ),
  filter_list: (
    <>
      <path d="M4 7h16" />
      <path d="M7 12h10" />
      <path d="M10 17h4" />
    </>
  ),
  folder_special: (
    <>
      <path d="M3 6h7l2 2h9v11H3V6Z" />
      <path d="m15.5 11 .75 1.55 1.7.25-1.23 1.2.3 1.7-1.52-.8-1.52.8.3-1.7-1.23-1.2 1.7-.25.75-1.55Z" />
    </>
  ),
  format_bold: (
    <>
      <path d="M8 5h5a3 3 0 0 1 0 6H8V5Z" />
      <path d="M8 11h6a4 4 0 0 1 0 8H8v-8Z" />
    </>
  ),
  format_italic: (
    <>
      <path d="M10 5h8" />
      <path d="M6 19h8" />
      <path d="m14 5-4 14" />
    </>
  ),
  format_list_bulleted: (
    <>
      <path d="M8 6h13" />
      <path d="M8 12h13" />
      <path d="M8 18h13" />
      <path d="M3 6h.01" />
      <path d="M3 12h.01" />
      <path d="M3 18h.01" />
    </>
  ),
  group: (
    <>
      <path d="M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
      <path d="M17 10a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
      <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
      <path d="M14.5 15.5A4.5 4.5 0 0 1 21 19" />
    </>
  ),
  groups: (
    <>
      <path d="M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
      <path d="M15.5 10a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
      <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
      <path d="M13.5 15a4.5 4.5 0 0 1 7 4" />
    </>
  ),
  handshake: (
    <>
      <path d="m7 12 3-3 4 4 1.5-1.5" />
      <path d="m14 9 3 3 2-2" />
      <path d="M4 12 2.5 10.5 6 7l2 2" />
      <path d="M20 12.5 21.5 11 18 7.5l-2 2" />
      <path d="m9 15 2 2a2 2 0 0 0 2.8 0l3.2-3.2" />
    </>
  ),
  help: (
    <>
      <path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      <path d="M9.5 9a2.7 2.7 0 1 1 4.4 2.1c-1 .7-1.9 1.2-1.9 2.9" />
      <path d="M12 17h.01" />
    </>
  ),
  history_edu: (
    <>
      <path d="M4 19c4-4 7-7 16-14" />
      <path d="M14 5h6v6" />
      <path d="M4 19h8" />
    </>
  ),
  home: (
    <>
      <path d="m3 10 9-7 9 7" />
      <path d="M5 9.5V21h5v-6h4v6h5V9.5" />
    </>
  ),
  link: (
    <>
      <path d="M10 13a5 5 0 0 0 7.1.1l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1" />
      <path d="M14 11a5 5 0 0 0-7.1-.1l-2 2A5 5 0 0 0 12 20l1.1-1.1" />
    </>
  ),
  local_activity: (
    <>
      <path d="M4 7h16v4a2 2 0 0 0 0 4v4H4v-4a2 2 0 0 0 0-4V7Z" />
      <path d="m12 9 1 2 2.2.3-1.6 1.6.4 2.1-2-1-2 1 .4-2.1-1.6-1.6L11 11l1-2Z" />
    </>
  ),
  location_on: (
    <>
      <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
      <path d="M12 10.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
    </>
  ),
  mail: (
    <>
      <path d="M4 6h16v12H4V6Z" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </>
  ),
  menu_book: (
    <>
      <path d="M4 5.5C6.5 4.4 9 4.4 12 6v14c-3-1.6-5.5-1.6-8-.5v-14Z" />
      <path d="M20 5.5c-2.5-1.1-5-1.1-8 .5v14c3-1.6 5.5-1.6 8-.5v-14Z" />
      <path d="M12 6v14" />
    </>
  ),
  more_horiz: (
    <>
      <path d="M5 12h.01" />
      <path d="M12 12h.01" />
      <path d="M19 12h.01" />
    </>
  ),
  newspaper: (
    <>
      <path d="M4 5h14v14H4V5Z" />
      <path d="M18 8h2v11a2 2 0 0 1-2 2H6" />
      <path d="M7 9h8" />
      <path d="M7 13h8" />
      <path d="M7 17h5" />
    </>
  ),
  notifications: (
    <>
      <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z" />
      <path d="M10 21a2 2 0 0 0 4 0" />
    </>
  ),
  payments: (
    <>
      <path d="M3 7h18v10H3V7Z" />
      <path d="M7 11h3" />
      <path d="M16.5 13.5h.01" />
    </>
  ),
  person_add: (
    <>
      <path d="M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
      <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
      <path d="M18 8v6" />
      <path d="M15 11h6" />
    </>
  ),
  print: (
    <>
      <path d="M7 8V4h10v4" />
      <path d="M7 17H5a2 2 0 0 1-2-2v-4h18v4a2 2 0 0 1-2 2h-2" />
      <path d="M7 14h10v7H7v-7Z" />
    </>
  ),
  receipt_long: (
    <>
      <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" />
      <path d="M9 8h6" />
      <path d="M9 12h6" />
      <path d="M9 16h4" />
    </>
  ),
  report: (
    <>
      <path d="M8 3h8l5 5v8l-5 5H8l-5-5V8l5-5Z" />
      <path d="M12 7v6" />
      <path d="M12 17h.01" />
    </>
  ),
  restart_alt: (
    <>
      <path d="M4 12a8 8 0 1 0 2.3-5.7" />
      <path d="M4 4v6h6" />
    </>
  ),
  school: (
    <>
      <path d="m2 9 10-5 10 5-10 5L2 9Z" />
      <path d="M6 11.5V16c3.5 2.2 8.5 2.2 12 0v-4.5" />
      <path d="M22 9v6" />
    </>
  ),
  search: (
    <>
      <path d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z" />
      <path d="m16 16 5 5" />
    </>
  ),
  settings: (
    <>
      <path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" />
      <path d="m19 13 .9 2-2 3.4-2.2-.3a8 8 0 0 1-1.7 1l-.9 2.1H9l-.9-2.1a8 8 0 0 1-1.7-1l-2.2.3-2-3.4.9-2a8 8 0 0 1 0-2l-.9-2 2-3.4 2.2.3a8 8 0 0 1 1.7-1L9 2.8h4l.9 2.1a8 8 0 0 1 1.7 1l2.2-.3 2 3.4-.9 2a8 8 0 0 1 0 2Z" />
    </>
  ),
  share: (
    <>
      <path d="M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
      <path d="M6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
      <path d="M18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
      <path d="m8.6 13.5 6.8 4" />
      <path d="m15.4 6.5-6.8 4" />
    </>
  ),
  schedule: (
    <>
      <path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  trending_up: (
    <>
      <path d="m3 17 6-6 4 4 7-8" />
      <path d="M14 7h6v6" />
    </>
  ),
  verified_user: (
    <>
      <path d="M12 3 5 6v5c0 5 3.4 8.7 7 10 3.6-1.3 7-5 7-10V6l-7-3Z" />
      <path d="m8.5 12 2.2 2.2 4.8-5" />
    </>
  ),
  visibility: (
    <>
      <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" />
      <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
    </>
  ),
  warning: (
    <>
      <path d="m12 3 10 18H2L12 3Z" />
      <path d="M12 9v5" />
      <path d="M12 17h.01" />
    </>
  ),
  shopping_cart: (
    <>
      <path d="M3 4h2l2.4 11h10.8L21 7H6" />
      <path d="M9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" />
      <path d="M18 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" />
    </>
  ),
};

export function MaterialIcon({
  children,
  className = "",
  filled = false,
}: MaterialIconProps) {
  const svgProps: SVGProps<SVGSVGElement> = filled
    ? { fill: "currentColor", strokeWidth: 0 }
    : { fill: "none", strokeWidth: 2 };

  return (
    <svg
      aria-hidden="true"
      className={`material-symbols-outlined ${className}`}
      focusable="false"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...svgProps}
    >
      {iconPaths[children as IconName] ?? iconPaths.home}
    </svg>
  );
}
