import {
  AppShell,
  type CommandItem,
  CommandMenu,
  PageIcon,
  SettingsShell,
  type ShellView,
  ShortcutsProvider,
  Status,
  ToastProvider,
  useRowNavigation,
} from "@afluem/react";
import { useMemo, useRef, useState } from "react";

const VIEWS: ShellView[] = [
  {
    id: "messaging",
    label: "Messaging",
    icon: <PageIcon name="envelope" />,
    density: "comfortable",
    pages: [
      { group: "Now" },
      {
        id: "home",
        label: "Home",
        href: "#messaging/home",
        key: "h",
        icon: <PageIcon name="house" />,
      },
      {
        id: "review",
        label: "Review",
        href: "#messaging/review",
        key: "r",
        icon: <PageIcon name="rubberStamp" />,
        count: 3,
      },
      { group: "Send" },
      {
        id: "newsletters",
        label: "Newsletters",
        href: "#messaging/newsletters",
        key: "n",
        icon: <PageIcon name="envelope" />,
      },
      {
        id: "journeys",
        label: "Journeys",
        href: "#messaging/journeys",
        key: "j",
        icon: <PageIcon name="loop" />,
      },
      {
        id: "templates",
        label: "Templates",
        href: "#messaging/templates",
        key: "t",
        icon: <PageIcon name="page" />,
      },
      { group: "Audience" },
      {
        id: "contacts",
        label: "Contacts",
        href: "#messaging/contacts",
        key: "c",
        icon: <PageIcon name="people" />,
      },
      {
        id: "topics",
        label: "Topics",
        href: "#messaging/topics",
        key: "p",
        icon: <PageIcon name="signature" />,
      },
    ],
  },
  {
    id: "infrastructure",
    label: "Infrastructure",
    icon: <PageIcon name="queue" />,
    density: "dense",
    pages: [
      { group: "Now" },
      {
        id: "overview",
        label: "Overview",
        href: "#infrastructure/overview",
        key: "o",
        icon: <PageIcon name="sparkline" />,
      },
      {
        id: "messages",
        label: "Messages",
        href: "#infrastructure/messages",
        key: "m",
        icon: <PageIcon name="envelope" />,
      },
      {
        id: "queues",
        label: "Queues",
        href: "#infrastructure/queues",
        key: "q",
        icon: <PageIcon name="queue" />,
        count: 214,
      },
      { group: "Setup" },
      {
        id: "domains",
        label: "Domains",
        href: "#infrastructure/domains",
        key: "d",
        icon: <PageIcon name="at" />,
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
  const [where, setWhere] = useState("#messaging/home");
  const [commandOpen, setCommandOpen] = useState(false);
  const [viewId, pageId] = where.slice(1).split("/") as [string, string];
  const allPages = VIEWS.flatMap((v) =>
    v.pages.flatMap((p) => (p === "separator" || "group" in p ? [] : [{ ...p, view: v }])),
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
          "The frame of the console: a skip link, the sidebar of the current view with its pages in named groups (a drawer under 1000px), the G key of every page, and the content. `SettingsShell` is the same frame for the settings area. Give either your router's link once, through `renderLink`.",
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
