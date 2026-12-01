import type { ReactNode, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

/** Simple stroke icons (24×24). Decorative by default (aria-hidden). */
function Icon({ children, ...props }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      width={20}
      height={20}
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

function make(paths: ReactNode) {
  function NamedIcon(props: IconProps) {
    return <Icon {...props}>{paths}</Icon>;
  }
  return NamedIcon;
}

export const ChatIcon = make(
  <>
    <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.8-.9L3 20.5l1.6-4.6A8.4 8.4 0 1 1 21 11.5Z" />
    <path d="M8.5 10.5h7M8.5 13.5h4" />
  </>,
);
export const CalendarIcon = make(
  <>
    <rect x="3" y="4.5" width="18" height="16" rx="2" />
    <path d="M3 9.5h18M8 2.5v4M16 2.5v4" />
  </>,
);
export const MenuIcon = make(<path d="M4 6h16M4 12h16M4 18h16" />);
export const CloseIcon = make(<path d="M6 6l12 12M18 6 6 18" />);
export const MailIcon = make(
  <>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
  </>,
);
export const PhoneIcon = make(
  <path d="M5 3.5h3.5l1.5 4.5-2.2 1.4a11 11 0 0 0 4.8 4.8l1.4-2.2 4.5 1.5V17a2.5 2.5 0 0 1-2.5 2.5A15.5 15.5 0 0 1 2.5 6 2.5 2.5 0 0 1 5 3.5Z" />,
);
export const MapPinIcon = make(
  <>
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </>,
);
export const ArrowRightIcon = make(<path d="M5 12h14M13 6l6 6-6 6" />);
export const CheckIcon = make(<path d="m5 12.5 4.5 4.5L19 7.5" />);
export const ChevronDownIcon = make(<path d="m6 9 6 6 6-6" />);
export const ChevronLeftIcon = make(<path d="m15 6-6 6 6 6" />);
export const ChevronRightIcon = make(<path d="m9 6 6 6-6 6" />);
export const PlayIcon = make(<path d="M7 4.5v15l12-7.5Z" fill="currentColor" />);
export const PauseIcon = make(<path d="M8 5v14M16 5v14" strokeWidth={3} />);
export const ReplayIcon = make(
  <>
    <path d="M3.5 12a8.5 8.5 0 1 0 2.5-6" />
    <path d="M3.5 3.5V8H8" />
  </>,
);

/* Problems */
export const KeyboardIcon = make(
  <>
    <rect x="2.5" y="6" width="19" height="12" rx="2" />
    <path d="M6.5 10h.01M10 10h.01M14 10h.01M17.5 10h.01M7.5 14h9" />
  </>,
);
export const InboxIcon = make(
  <>
    <path d="M3 13.5 5.5 5h13L21 13.5V19H3Z" />
    <path d="M3 13.5h5l1.5 2.5h5l1.5-2.5h5" />
  </>,
);
export const PuzzleIcon = make(
  <path d="M10 3.5a2 2 0 0 1 4 0V6h4v4h-1.5a2 2 0 0 0 0 4H18v5H6v-5h1.5a2 2 0 0 0 0-4H6V6h4Z" />,
);
export const ChartIcon = make(
  <>
    <path d="M4 20V4M4 20h16" />
    <path d="M8 16v-4M12 16V9M16 16v-6" />
  </>,
);

/* Services */
export const WorkflowIcon = make(
  <>
    <rect x="3" y="3.5" width="7" height="6" rx="1.5" />
    <rect x="14" y="14.5" width="7" height="6" rx="1.5" />
    <path d="M6.5 9.5v3a2 2 0 0 0 2 2h5.5" />
  </>,
);
export const DevicesIcon = make(
  <>
    <rect x="2.5" y="4" width="14" height="10" rx="1.5" />
    <path d="M6 18h7" />
    <rect x="16.5" y="9" width="5" height="11" rx="1.2" />
  </>,
);
export const SparklesIcon = make(
  <path d="M12 3.5 13.6 8 18 9.5l-4.4 1.6L12 15.5l-1.6-4.4L6 9.5 10.4 8Zm6.5 10 .8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8Z" />,
);

/* Industries */
export const FactoryIcon = make(
  <>
    <path d="M3 20.5V10l5 3V10l5 3V10l5 3V4h3v16.5Z" />
    <path d="M7 17h2M12 17h2" />
  </>,
);
export const StoreIcon = make(
  <>
    <path d="M4 9.5 5.5 4h13L20 9.5" />
    <path d="M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0" />
    <path d="M5 11.5V20h14v-8.5M10 20v-4.5h4V20" />
  </>,
);
export const BriefcaseIcon = make(
  <>
    <rect x="3" y="7" width="18" height="13" rx="2" />
    <path d="M9 7V5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5v2M3 12.5h18" />
  </>,
);
export const UtensilsIcon = make(
  <>
    <path d="M6 3v7a2 2 0 0 0 4 0V3M8 10v11" />
    <path d="M17.5 21V3c-2 1-3.5 3.5-3.5 7v3h3.5" />
  </>,
);
export const StethoscopeIcon = make(
  <>
    <path d="M5 3.5v5a5 5 0 0 0 10 0v-5" />
    <path d="M10 13.5V16a4.5 4.5 0 0 0 9 0v-2" />
    <circle cx="19" cy="12" r="2" />
  </>,
);

/* Process */
export const SearchIcon = make(
  <>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m20 20-4.2-4.2" />
  </>,
);
export const PenIcon = make(<path d="M15.5 4.5 19.5 8.5 8.5 19.5H4.5v-4Z M13 7l4 4" />);
export const CodeIcon = make(<path d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5M13.5 4.5l-3 15" />);
export const RocketIcon = make(
  <>
    <path d="M14 4.5c3.5-1 5.5 1 5.5 1s2 2 1 5.5L13 18.5 5.5 11Z" />
    <path d="M8.5 13.5 4 15l2 3M10.5 15.5 9 20l-3-2" />
    <circle cx="15" cy="9" r="1.5" />
  </>,
);
export const LifebuoyIcon = make(
  <>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="3.5" />
    <path d="m5.6 5.6 3.9 3.9M14.5 14.5l3.9 3.9M18.4 5.6l-3.9 3.9M9.5 14.5l-3.9 3.9" />
  </>,
);

/* Why us */
export const CogIcon = make(
  <>
    <circle cx="12" cy="12" r="3" />
    <path d="M12 2.5v3M12 18.5v3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M2.5 12h3M18.5 12h3M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1" />
  </>,
);
export const PlugIcon = make(
  <>
    <path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0Z" />
    <path d="M12 17v4" />
  </>,
);
export const ReceiptIcon = make(
  <>
    <path d="M5.5 3h13v18l-2.2-1.5L14 21l-2-1.5L10 21l-2.3-1.5L5.5 21Z" />
    <path d="M9 8h6M9 12h6M9 16h3" />
  </>,
);
export const KeyIcon = make(
  <>
    <circle cx="8" cy="15" r="4.5" />
    <path d="m11.2 11.8 8.3-8.3M16.5 6.5l2.5 2.5M14 9l2 2" />
  </>,
);

/* Workflow nodes */
export const FileTextIcon = make(
  <>
    <path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8Z" />
    <path d="M14 3v5h5M9 13h6M9 17h6" />
  </>,
);
export const BoxIcon = make(
  <>
    <path d="m12 3 8.5 4.5v9L12 21l-8.5-4.5v-9Z" />
    <path d="m3.5 7.5 8.5 4.5 8.5-4.5M12 12v9" />
  </>,
);
export const BellIcon = make(
  <>
    <path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15Z" />
    <path d="M10 20.5a2 2 0 0 0 4 0" />
  </>,
);

export const GlobeIcon = make(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
  </>,
);
export const UsersIcon = make(
  <>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.7a3.5 3.5 0 0 1 0 6.6M18.5 14.5a6.5 6.5 0 0 1 3 5.5" />
  </>,
);
export const TruckIcon = make(
  <>
    <path d="M2.5 6h11v10h-11ZM13.5 9.5h4l3 3.5V16h-7" />
    <circle cx="6.5" cy="17.5" r="1.8" />
    <circle cx="17" cy="17.5" r="1.8" />
  </>,
);

/** Icons that content files can reference by name. */
export const icons = {
  chat: ChatIcon,
  calendar: CalendarIcon,
  mail: MailIcon,
  keyboard: KeyboardIcon,
  inbox: InboxIcon,
  puzzle: PuzzleIcon,
  chart: ChartIcon,
  workflow: WorkflowIcon,
  devices: DevicesIcon,
  sparkles: SparklesIcon,
  factory: FactoryIcon,
  store: StoreIcon,
  briefcase: BriefcaseIcon,
  utensils: UtensilsIcon,
  stethoscope: StethoscopeIcon,
  search: SearchIcon,
  pen: PenIcon,
  code: CodeIcon,
  rocket: RocketIcon,
  lifebuoy: LifebuoyIcon,
  cog: CogIcon,
  plug: PlugIcon,
  receipt: ReceiptIcon,
  key: KeyIcon,
  fileText: FileTextIcon,
  box: BoxIcon,
  bell: BellIcon,
  globe: GlobeIcon,
  users: UsersIcon,
  truck: TruckIcon,
} as const;

export type IconName = keyof typeof icons;

export function NamedIcon({ name, ...props }: IconProps & { name: IconName }) {
  const Component = icons[name];
  return <Component {...props} />;
}
