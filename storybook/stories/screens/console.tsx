import {
  AppShell,
  type CommandItem,
  CommandMenu,
  IconButton,
  Menu,
  PageIcon,
  type PageIconName,
  type RangePreset,
  type SettingsGroup,
  SettingsShell,
  type ShellView,
  ShortcutsProvider,
  ToastProvider,
} from "@afluem/react";
import { type ReactNode, useMemo, useState } from "react";
import { PATHS } from "../lib.js";

export function Ico({ name, size = 16 }: { name: string; size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: the fixed icon paths of stories/lib.js
      dangerouslySetInnerHTML={{ __html: (PATHS as Record<string, string>)[name] ?? "" }}
    />
  );
}

const page = (view: string, label: string, icon: PageIconName, key: string, count?: number) => ({
  id: label.toLowerCase().replace(/\s+/g, "-"),
  label,
  href: `#${view}/${label.toLowerCase().replace(/\s+/g, "-")}`,
  key,
  icon: <PageIcon name={icon} />,
  count,
});

export const VIEWS: ShellView[] = [
  {
    id: "messaging",
    label: "Messaging",
    icon: <PageIcon name="envelope" />,
    density: "comfortable",
    pages: [
      { group: "Now" },
      page("messaging", "Home", "house", "h"),
      page("messaging", "Review", "rubberStamp", "r", 3),
      { group: "Send" },
      page("messaging", "Newsletters", "envelope", "n"),
      page("messaging", "Journeys", "loop", "j"),
      page("messaging", "Templates", "page", "t"),
      { group: "Audience" },
      page("messaging", "Contacts", "people", "c"),
      page("messaging", "Topics", "signature", "p"),
    ],
  },
  {
    id: "infrastructure",
    label: "Infrastructure",
    icon: <PageIcon name="queue" />,
    density: "dense",
    pages: [
      { group: "Now" },
      page("infrastructure", "Overview", "sparkline", "o"),
      page("infrastructure", "Messages", "envelope", "m"),
      page("infrastructure", "Queues", "queue", "q", 214),
      { group: "Delivery" },
      page("infrastructure", "Metrics", "bars", "e"),
      { group: "Setup" },
      page("infrastructure", "Domains", "at", "d"),
      page("infrastructure", "IPs and pools", "pin", "i"),
      page("infrastructure", "Suppressions", "ban", "u"),
      page("infrastructure", "Webhooks", "hook", "w"),
    ],
  },
];

function Health({ fresh = false }: { fresh?: boolean }) {
  return (
    <div className="af-health af-health--foot">
      <header>
        mail.example.com<span>v0.4.0</span>
      </header>
      <ul>
        <li>
          <span className="af-dot af-dot--ok">SMTP :25</span>
          <span>listening</span>
        </li>
        <li>
          <span className="af-dot af-dot--ok">Submission :587</span>
          <span>listening</span>
        </li>
        <li>
          <span className={fresh ? "af-dot af-dot--ok" : "af-dot af-dot--warn"}>Queue</span>
          <span>{fresh ? "0" : "214 / 3m"}</span>
        </li>
        <li>
          <span className="af-dot af-dot--ok">Disk</span>
          <span>38% used</span>
        </li>
      </ul>
      <span className="af-health-update">
        <Ico name="up" />
        v0.5.0 available
      </span>
    </div>
  );
}

const FRESH: ShellView[] = VIEWS.map((v) => ({
  ...v,
  pages: v.pages.map((p) => (p === "separator" || "group" in p ? p : { ...p, count: undefined })),
}));

/** The real shell around one screen: both views, the G keys, the command menu and toasts. */
export function Console({
  view,
  page: current,
  fresh = false,
  children,
}: {
  view: "messaging" | "infrastructure";
  page: string;
  /** A new instance: no counts in the sidebar and an empty queue. */
  fresh?: boolean;
  children: ReactNode;
}) {
  const [commandOpen, setCommandOpen] = useState(false);
  const items: CommandItem[] = useMemo(
    () =>
      VIEWS.flatMap((v) =>
        v.pages.flatMap((p) =>
          p === "separator" || "group" in p
            ? []
            : [
                {
                  id: p.href,
                  label: p.label,
                  group: v.id === view ? "Go to" : `Go to, ${v.label}`,
                  icon: p.icon,
                  keys: `g ${p.key}`,
                  onSelect: () => {
                    window.location.hash = p.href;
                  },
                },
              ],
        ),
      ),
    [view],
  );
  return (
    <ShortcutsProvider>
      <ToastProvider>
        <AppShell
          workspace={{ name: "Acme", initials: "AC" }}
          user={{ name: "Ana Souza", email: "ana@acme.example" }}
          views={fresh ? FRESH : VIEWS}
          view={view}
          page={current}
          settingsHref="#settings/members"
          onNavigate={(href) => {
            window.location.hash = href;
          }}
          onOpenCommandMenu={() => setCommandOpen(true)}
          onLogOut={() => {}}
          sidebarFooter={view === "infrastructure" ? <Health fresh={fresh} /> : undefined}
        >
          {children}
        </AppShell>
        <CommandMenu items={items} open={commandOpen} onOpenChange={setCommandOpen} />
      </ToastProvider>
    </ShortcutsProvider>
  );
}

const setting = (label: string, icon: PageIconName) => ({
  id: label.toLowerCase().replace(/\s+/g, "-"),
  label,
  href: `#settings/${label.toLowerCase().replace(/\s+/g, "-")}`,
  icon: <PageIcon name={icon} />,
});

export const SETTINGS: SettingsGroup[] = [
  {
    label: "Workspace",
    pages: [
      setting("General", "cog"),
      setting("Brand", "page"),
      setting("Members", "people"),
      setting("Consent sources", "signature"),
    ],
  },
  {
    label: "Infrastructure",
    pages: [
      setting("Instance", "flag"),
      setting("Sending limits", "gauge"),
      setting("Providers", "hook"),
    ],
  },
  {
    label: "Developers",
    pages: [
      setting("Agents", "bubble"),
      setting("API keys", "key"),
      setting("SMTP credentials", "lock"),
    ],
  },
];

/** The settings area around one of its pages, with shortcuts and toasts working. */
export function Settings({ page: current, children }: { page: string; children: ReactNode }) {
  return (
    <ShortcutsProvider>
      <ToastProvider>
        <SettingsShell
          workspace={{ name: "Acme" }}
          groups={SETTINGS}
          page={current}
          backHref="#messaging/home"
          onNavigate={(href) => {
            window.location.hash = href;
          }}
        >
          {children}
        </SettingsShell>
      </ToastProvider>
    </ShortcutsProvider>
  );
}

/** The actions of one row, behind a button named for the row. */
export function RowMenu({ name, children }: { name: string; children: ReactNode }) {
  return (
    <Menu.Root>
      <Menu.Trigger
        render={
          <IconButton label={`More actions for ${name}`}>
            <Ico name="more" />
          </IconButton>
        }
      />
      <Menu.Popup>{children}</Menu.Popup>
    </Menu.Root>
  );
}

/** The presets of the range picker in the stories, on the screens' day: 2026-11-30, 14:32 UTC. */
export const RANGE_PRESETS: RangePreset<"1h" | "24h" | "7d" | "14d">[] = [
  { value: "1h", label: "Last hour", range: { from: "2026-11-30 13:00", to: "2026-11-30 14:32" } },
  {
    value: "24h",
    label: "Last 24 hours",
    range: { from: "2026-11-29 14:00", to: "2026-11-30 14:32" },
  },
  {
    value: "7d",
    label: "Last 7 days",
    range: { from: "2026-11-24 00:00", to: "2026-11-30 14:32" },
  },
  {
    value: "14d",
    label: "Last 14 days",
    range: { from: "2026-11-17 00:00", to: "2026-11-30 14:32" },
  },
];
