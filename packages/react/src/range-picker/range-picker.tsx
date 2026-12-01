"use client";

import { Popover } from "@base-ui/react/popover";
import { useRef, useState } from "react";
import { type DateRange, DayPicker, TZDate } from "react-day-picker";
import { Button } from "../button/button.tsx";
import { cx } from "../internal/cx.ts";
import { Icon } from "../internal/icon.tsx";

export interface TimeRange {
  /** "2026-11-24 06:00", in UTC. */
  from: string;
  /** "2026-11-30 14:00", in UTC; after `from`. */
  to: string;
}

export interface RangePreset<Preset extends string> {
  value: Preset;
  /** "Last 24 hours", "Today". */
  label: string;
  /** The days the preset covers, drawn on the calendar while it is the one on screen. */
  range?: TimeRange;
}

export interface RangePickerProps<Preset extends string> {
  /** Names the picker for assistive technology and the popover. */
  label?: string;
  /** Ranges that end now, listed beside the calendar. */
  presets: RangePreset<Preset>[];
  /** The preset on screen, or "custom" when a range picked on the calendar is. */
  value: Preset | "custom";
  onValueChange: (value: Preset) => void;
  /** The range picked on the calendar, drawn on it and named on the button; the calendar opens on its first month. */
  range?: TimeRange;
  /** Called with whole UTC days, from 00:00 of the first to 00:00 after the last. */
  onRangeChange: (range: TimeRange) => void;
  /** The first day that can be picked, "2026-11-16", in UTC: where the data starts. */
  min?: string;
  /** The last day that can be picked, "2026-11-30", in UTC: today. */
  max?: string;
  /** Opens the popover on mount, for a screenshot. */
  defaultOpen?: boolean;
  className?: string;
}

const FORMAT = /^(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2})$/;

/** Reads "2026-11-24 06:00" as UTC, or null when it is not a real minute in that form. */
export function parseUtcMinute(text: string): number | null {
  const match = FORMAT.exec(text.trim());
  if (!match) return null;
  const [, y, mo, d, h, mi] = match.map(Number) as number[];
  const time = Date.UTC(y ?? 0, (mo ?? 1) - 1, d ?? 0, h ?? 0, mi ?? 0);
  const date = new Date(time);
  if (date.getUTCMonth() !== (mo ?? 1) - 1 || date.getUTCDate() !== d || (h ?? 0) > 23) return null;
  return time;
}

const DAY = 86_400_000;
const pad = (n: number) => String(n).padStart(2, "0");
const dayOf = (time: number) => {
  const d = new Date(time);
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
};
const toDate = (time: number) => {
  const d = new Date(time);
  return new TZDate(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), "UTC");
};
const dayStart = (day: string) =>
  Date.UTC(Number(day.slice(0, 4)), Number(day.slice(5, 7)) - 1, Number(day.slice(8, 10)));
const fromDate = (date: Date) => Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());

/** The days a range covers, its end exclusive: 00:00 on the 30th ends on the 29th. */
function daysOf(range: TimeRange | undefined): DateRange | undefined {
  const from = range ? parseUtcMinute(range.from) : null;
  const to = range ? parseUtcMinute(range.to) : null;
  if (from === null || to === null || to <= from) return undefined;
  return { from: toDate(from), to: toDate(to - 1) };
}

const named = (time: number) =>
  new Date(time).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

/** "Tuesday, November 24, 2026", so the name holds the day as it is shown. */
const dayName = (date: Date, modifiers: Record<string, boolean>) =>
  [
    new Date(fromDate(date)).toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    }),
    modifiers.today ? "today" : "",
    modifiers.selected ? "selected" : "",
  ]
    .filter(Boolean)
    .join(", ");

function Chevron({ orientation }: { orientation?: "up" | "down" | "left" | "right" }) {
  return <Icon name={orientation === "left" ? "chevronLeft" : "chevronRight"} />;
}

/** "Nov 16 - Nov 30", or "Nov 16" for one day. */
export function rangeLabel(range: TimeRange): string {
  const days = daysOf(range);
  if (!days?.from || !days.to) return `${range.from} - ${range.to}`;
  const a = named(fromDate(days.from));
  const b = named(fromDate(days.to));
  return a === b ? a : `${a} - ${b}`;
}

/**
 * The range of a page: a button naming it, which opens the presets that end now beside a
 * calendar of UTC days. A preset applies at once; the first and last day picked apply a range.
 */
export function RangePicker<Preset extends string>({
  label = "Range",
  presets,
  value,
  onValueChange,
  range,
  onRangeChange,
  min,
  max,
  defaultOpen = false,
  className,
}: RangePickerProps<Preset>) {
  const [open, setOpen] = useState(defaultOpen);
  const [draft, setDraft] = useState<DateRange | undefined>();
  const chosen = useRef<HTMLButtonElement>(null);
  const current = value === "custom" ? undefined : presets.find((p) => p.value === value);
  const shown = draft ?? daysOf(value === "custom" ? range : current?.range);
  const last = max ? dayStart(max) : undefined;
  const first = min ? dayStart(min) : undefined;
  const buttonLabel = current?.label ?? (range ? rangeLabel(range) : label);

  const pick = (next: DateRange | undefined) => {
    if (!next?.from) {
      setDraft(undefined);
      return;
    }
    if (!draft?.from || !next.to) {
      setDraft({ from: next.from, to: undefined });
      return;
    }
    const a = fromDate(next.from);
    const b = fromDate(next.to);
    setDraft(undefined);
    setOpen(false);
    onRangeChange({
      from: `${dayOf(Math.min(a, b))} 00:00`,
      to: `${dayOf(Math.max(a, b) + DAY)} 00:00`,
    });
  };

  return (
    <Popover.Root
      open={open}
      onOpenChange={(next) => {
        setDraft(undefined);
        setOpen(next);
      }}
    >
      <Popover.Trigger
        render={
          <Button
            className={cx("af-range-picker", className)}
            aria-label={`${label}: ${buttonLabel}`}
          >
            {buttonLabel}
            <Icon name="chevronDown" />
          </Button>
        }
      />
      <Popover.Portal>
        <Popover.Positioner align="end" sideOffset={6} className="af-menu-positioner">
          <Popover.Popup
            className="af-popover af-range-popover"
            aria-label={label}
            initialFocus={value === "custom" ? undefined : chosen}
          >
            <ul className="af-range-presets">
              {presets.map((preset) => (
                <li key={preset.value}>
                  <button
                    ref={preset.value === value ? chosen : undefined}
                    type="button"
                    aria-pressed={preset.value === value}
                    onClick={() => {
                      setOpen(false);
                      if (preset.value !== value) onValueChange(preset.value);
                    }}
                  >
                    {preset.label}
                    {preset.value === value ? <Icon name="check" /> : null}
                  </button>
                </li>
              ))}
            </ul>
            <DayPicker
              mode="range"
              timeZone="UTC"
              selected={shown}
              onSelect={pick}
              resetOnSelect
              weekStartsOn={0}
              defaultMonth={shown?.from ?? (last !== undefined ? toDate(last) : undefined)}
              startMonth={first !== undefined ? toDate(first) : undefined}
              endMonth={last !== undefined ? toDate(last) : undefined}
              disabled={[
                ...(first !== undefined ? [{ before: toDate(first) }] : []),
                ...(last !== undefined ? [{ after: toDate(last) }] : []),
              ]}
              components={{ Chevron }}
              labels={{ labelDayButton: dayName }}
              classNames={{
                root: "af-calendar",
                months: "af-calendar-months",
                month: "af-calendar-month",
                month_caption: "af-calendar-caption",
                caption_label: "af-calendar-title",
                nav: "af-calendar-nav",
                button_previous: "af-calendar-step",
                button_next: "af-calendar-step",
                month_grid: "af-calendar-grid",
                weekdays: "af-calendar-weekdays",
                weekday: "af-calendar-weekday",
                weeks: "af-calendar-weeks",
                week: "af-calendar-week",
                day: "af-calendar-day",
                day_button: "af-calendar-day-button",
                range_start: "af-calendar-day--start",
                range_middle: "af-calendar-day--middle",
                range_end: "af-calendar-day--end",
                selected: "af-calendar-day--selected",
                today: "af-calendar-day--today",
                outside: "af-calendar-day--outside",
                disabled: "af-calendar-day--disabled",
                hidden: "af-calendar-day--hidden",
              }}
            />
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
