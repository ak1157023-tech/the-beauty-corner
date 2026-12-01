// Thin line icons that match the editorial look. Decorative by default (aria-hidden).
const PATHS = {
  search: (<><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></>),
  user: (<><circle cx="12" cy="8" r="4" /><path d="M4.5 20.5c1.2-4 4-5.5 7.5-5.5s6.3 1.5 7.5 5.5" /></>),
  heart: <path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z" />,
  bag: (<><path d="M5 8h14l-1 12H6L5 8z" /><path d="M9 8V6.5a3 3 0 0 1 6 0V8" /></>),
  menu: <path d="M4 9h16M4 15h16" />,
  close: <path d="M5 5l14 14M19 5L5 19" />,
  chevron: <path d="M6 9l6 6 6-6" />,
  phone: <path d="M6.5 4h3l1.5 4-2 1.3a10 10 0 0 0 5.7 5.7L16 13l4 1.5v3a2 2 0 0 1-2.2 2A15 15 0 0 1 4.5 6.2 2 2 0 0 1 6.5 4z" />,
  mail: (<><rect x="3.5" y="5.5" width="17" height="13" rx="1.5" /><path d="M4 7l8 6 8-6" /></>),
  whatsapp: (<><path d="M20 11.5A8 8 0 0 1 8.2 18.6L4 20l1.4-4.1A8 8 0 1 1 20 11.5z" /><path d="M9.2 8.8c.3 2.3 2.6 4.6 5 5l1.2-1.2-1.8-1-.8.7a3.6 3.6 0 0 1-1.6-1.6l.7-.8-1-1.8-1.7 1.7z" /></>),
  messenger: (<><path d="M12 4a8 8 0 0 0-8 8c0 2.4 1.1 4.3 2.8 5.6V20l2.7-1.5c.8.3 1.6.4 2.5.4a8 8 0 0 0 0-16z" /><path d="M8 13l3-3.2 2 2 3-2.8" /></>),
  facebook: <path d="M14 8.5h2V5.5h-2.5A3.5 3.5 0 0 0 10 9v2H8v3h2v5.5h3V14h2.3l.4-3H13V9.3c0-.5.3-.8 1-.8z" />,
  instagram: (<><rect x="4" y="4" width="16" height="16" rx="4.5" /><circle cx="12" cy="12" r="3.7" /><circle cx="16.8" cy="7.2" r=".6" fill="currentColor" /></>),
};

export default function Icon({ name, size = 22, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {PATHS[name]}
    </svg>
  );
}
