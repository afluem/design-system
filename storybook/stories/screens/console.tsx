import {
  AppShell,
  type CommandItem,
  CommandMenu,
  IconButton,
  Menu,
  type SettingsGroup,
  SettingsShell,
  type ShellView,
  ShortcutsProvider,
  ToastProvider,
} from "@afluem/react";
import { type ReactNode, useMemo, useState } from "react";
import { PATHS } from "../lib.js";

const LUCIDE: Record<string, string> = {
  home: "house",
  chart: "chart-column",
  review: "list-checks",
  chat: "message-square",
  ok: "circle-check",
};

export function Ico({ name, size = 16 }: { name: string; size?: number }) {
  return (
    <svg
      className={`lucide lucide-${LUCIDE[name] ?? name}`}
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

const page = (view: string, label: string, icon: string, key: string, count?: number) => ({
  id: label.toLowerCase().replace(/\s+/g, "-"),
  label,
  href: `#${view}/${label.toLowerCase().replace(/\s+/g, "-")}`,
  key,
  icon: <Ico name={icon} />,
  count,
});

export const VIEWS: ShellView[] = [
  {
    id: "journeys",
    label: "Journeys",
    icon: <Ico name="route" />,
    density: "comfortable",
    pages: [
      page("journeys", "Home", "home", "h"),
      page("journeys", "Review", "review", "r", 3),
      "separator",
      page("journeys", "Agent", "chat", "a"),
      page("journeys", "Journeys", "route", "j"),
      page("journeys", "Templates", "mail", "t"),
      page("journeys", "Contacts", "users", "c"),
    ],
  },
  {
    id: "infrastructure",
    label: "Infrastructure",
    icon: <Ico name="layers" />,
    density: "dense",
    pages: [
      page("infrastructure", "Overview", "activity", "o"),
      page("infrastructure", "Messages", "inbox", "m"),
      page("infrastructure", "Queues", "layers", "q", 214),
      "separator",
      page("infrastructure", "Metrics", "chart", "e"),
      "separator",
      page("infrastructure", "Domains", "globe", "d"),
      page("infrastructure", "IPs and pools", "server", "i"),
      page("infrastructure", "Suppressions", "ban", "u"),
      page("infrastructure", "Webhooks", "zap", "w"),
    ],
  },
];

function Health() {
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
          <span className="af-dot af-dot--warn">Queue</span>
          <span>214 / 3m</span>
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

/** The real shell around one screen: both views, the G keys, the command menu and toasts. */
export function Console({
  view,
  page: current,
  children,
}: {
  view: "journeys" | "infrastructure";
  page: string;
  children: ReactNode;
}) {
  const [commandOpen, setCommandOpen] = useState(false);
  const items: CommandItem[] = useMemo(
    () =>
      VIEWS.flatMap((v) =>
        v.pages.flatMap((p) =>
          p === "separator"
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
          views={VIEWS}
          view={view}
          page={current}
          settingsHref="#settings/members"
          onNavigate={(href) => {
            window.location.hash = href;
          }}
          onOpenCommandMenu={() => setCommandOpen(true)}
          onLogOut={() => {}}
          sidebarFooter={view === "infrastructure" ? <Health /> : undefined}
        >
          {children}
        </AppShell>
        <CommandMenu items={items} open={commandOpen} onOpenChange={setCommandOpen} />
      </ToastProvider>
    </ShortcutsProvider>
  );
}

const setting = (label: string, icon: string) => ({
  id: label.toLowerCase().replace(/\s+/g, "-"),
  label,
  href: `#settings/${label.toLowerCase().replace(/\s+/g, "-")}`,
  icon: <Ico name={icon} />,
});

export const SETTINGS: SettingsGroup[] = [
  {
    label: "Workspace",
    pages: [
      setting("General", "settings"),
      setting("Members", "users"),
      setting("Consent sources", "ok"),
    ],
  },
  {
    label: "Infrastructure",
    pages: [setting("Instance", "server"), setting("Sending limits", "activity")],
  },
  {
    label: "Developers",
    pages: [setting("API keys", "key"), setting("SMTP credentials", "mail")],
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
          backHref="#journeys/home"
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
