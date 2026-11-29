import {
  AppShell,
  type CommandItem,
  CommandMenu,
  SettingsShell,
  type ShellView,
  ShortcutsProvider,
  Status,
  ToastProvider,
  useRowNavigation,
} from "@afluem/react";
import { type ReactNode, useMemo, useRef, useState } from "react";

const icon = (d: ReactNode) => (
  <svg
    viewBox="0 0 24 24"
    width="18"
    height="18"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {d}
  </svg>
);

const ICONS = {
  home: icon(
    <path d="M3 10a2 2 0 0 1 .7-1.5l7-6a2 2 0 0 1 2.6 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />,
  ),
  review: icon(<path d="m3 17 2 2 4-4M3 7l2 2 4-4M13 6h8M13 12h8M13 18h8" />),
  chat: icon(<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />),
  route: icon(<path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" />),
  mail: icon(
    <path d="M2 6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2zm20 1-10 6L2 7" />,
  ),
  users: icon(
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8" />,
  ),
  activity: icon(<path d="M22 12h-4l-3 9L9 3l-3 9H2" />),
  inbox: icon(
    <path d="M22 12h-6l-2 3h-4l-2-3H2m3.5-7L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-7z" />,
  ),
  layers: icon(<path d="m12 2 10 5-10 5L2 7zM2 17l10 5 10-5M2 12l10 5 10-5" />),
  globe: icon(
    <path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20" />,
  ),
};

const VIEWS: ShellView[] = [
  {
    id: "journeys",
    label: "Journeys",
    icon: ICONS.route,
    density: "comfortable",
    pages: [
      { id: "home", label: "Home", href: "#journeys/home", key: "h", icon: ICONS.home },
      {
        id: "review",
        label: "Review",
        href: "#journeys/review",
        key: "r",
        icon: ICONS.review,
        count: 3,
      },
      "separator",
      { id: "agent", label: "Agent", href: "#journeys/agent", key: "a", icon: ICONS.chat },
      {
        id: "journeys",
        label: "Journeys",
        href: "#journeys/journeys",
        key: "j",
        icon: ICONS.route,
      },
      {
        id: "templates",
        label: "Templates",
        href: "#journeys/templates",
        key: "t",
        icon: ICONS.mail,
      },
      {
        id: "contacts",
        label: "Contacts",
        href: "#journeys/contacts",
        key: "c",
        icon: ICONS.users,
      },
    ],
  },
  {
    id: "infrastructure",
    label: "Infrastructure",
    icon: ICONS.layers,
    density: "dense",
    pages: [
      {
        id: "overview",
        label: "Overview",
        href: "#infrastructure/overview",
        key: "o",
        icon: ICONS.activity,
      },
      {
        id: "messages",
        label: "Messages",
        href: "#infrastructure/messages",
        key: "m",
        icon: ICONS.inbox,
      },
      {
        id: "queues",
        label: "Queues",
        href: "#infrastructure/queues",
        key: "q",
        icon: ICONS.layers,
        count: 214,
      },
      "separator",
      {
        id: "domains",
        label: "Domains",
        href: "#infrastructure/domains",
        key: "d",
        icon: ICONS.globe,
      },
    ],
  },
];

const ROWS = [
  ["Welcome series", "ok", "Live", "1,037"],
  ["Renewal reminders", "ok", "Live", "214"],
  ["Product updates", "warn", "Paused", "0"],
  ["Win back quiet trials", "unknown", "Draft", "-"],
] as const;

function Content({ title }: { title: string }) {
  const table = useRef<HTMLDivElement>(null);
  useRowNavigation(table);
  return (
    <>
      <div className="af-page-header">
        <div>
          <h2>{title}</h2>
        </div>
      </div>
      <div className="af-table-box" ref={table}>
        <table className="af-table af-table--fixed">
          <thead>
            <tr>
              <th>Journey</th>
              <th style={{ width: 140 }}>Status</th>
              <th className="af-num" style={{ width: 120 }}>
                In it now
              </th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([name, status, word, count]) => (
              <tr key={name}>
                <td>
                  <a className="af-rowlink" href={`#journey/${name}`}>
                    {name}
                  </a>
                </td>
                <td>
                  <Status status={status}>{word}</Status>
                </td>
                <td className="af-num af-mono">{count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function Console() {
  const [where, setWhere] = useState("#journeys/home");
  const [commandOpen, setCommandOpen] = useState(false);
  const [viewId, pageId] = where.slice(1).split("/") as [string, string];
  const allPages = VIEWS.flatMap((v) =>
    v.pages.filter((p) => p !== "separator").map((p) => ({ ...p, view: v })),
  );
  const page = allPages.find((p) => p.href === where);
  const items: CommandItem[] = useMemo(
    () =>
      allPages.map((p) => ({
        id: p.href,
        label: p.label,
        group: p.view.id === viewId ? "Go to" : `Go to, ${p.view.label}`,
        icon: p.icon,
        keys: `g ${p.key}`,
        onSelect: () => setWhere(p.href),
      })),
    [allPages, viewId],
  );
  return (
    <>
      <AppShell
        workspace={{ name: "Acme", initials: "AC" }}
        user={{ name: "Ana Souza", email: "ana@acme.example" }}
        views={VIEWS}
        view={viewId}
        page={pageId}
        settingsHref="#settings/members"
        onNavigate={setWhere}
        renderLink={({ href, children, ...rest }) => (
          <a
            href={href}
            {...rest}
            onClick={(event) => {
              event.preventDefault();
              setWhere(href);
            }}
          >
            {children}
          </a>
        )}
        onOpenCommandMenu={() => setCommandOpen(true)}
        onLogOut={() => {}}
      >
        <Content title={page?.label ?? "Settings"} />
      </AppShell>
      <CommandMenu items={items} open={commandOpen} onOpenChange={setCommandOpen} />
    </>
  );
}

export default {
  title: "React/Shell",
  component: AppShell,
  subcomponents: { SettingsShell, CommandMenu },
  tags: ["autodocs"],
  globals: { layer: "console" },
  parameters: {
    stage: "flush",
    docs: {
      story: { inline: false, iframeHeight: 640 },
      description: {
        component:
          "The frame of the console: a skip link, the sidebar of the current view (a drawer under 1000px), the G key of every page, and the content. `SettingsShell` is the same frame for the settings area. Give either your router's link once, through `renderLink`.",
      },
    },
  },
};

export const Console_ = {
  name: "Console",
  parameters: {
    docs: {
      description: {
        story:
          "Click the canvas, then try G then O (Infrastructure, dense rows), G then H, Cmd or Ctrl K, ?, and J or K on the table.",
      },
    },
  },
  render: () => (
    <ShortcutsProvider>
      <ToastProvider>
        <Console />
      </ToastProvider>
    </ShortcutsProvider>
  ),
};
