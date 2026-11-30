"use client";

import { Popover } from "@base-ui/react/popover";
import { type FormEvent, useState } from "react";
import { Button } from "../button/button.tsx";
import { Field, Input } from "../field/field.tsx";
import { cx } from "../internal/cx.ts";
import { Icon } from "../internal/icon.tsx";

export interface TimeRange {
  /** "2026-11-24 06:00", in UTC. */
  from: string;
  /** "2026-11-30 14:00", in UTC; after `from`. */
  to: string;
}

export interface RangePickerProps<Preset extends string> {
  /** Names the presets for assistive technology. */
  label?: string;
  /** Two to five ranges that end now: 1h, 24h, 7d, 30d. */
  presets: { value: Preset; label: string }[];
  /** The preset on screen, or "custom" when a fixed range is. */
  value: Preset | "custom";
  onValueChange: (value: Preset) => void;
  /** The fixed range on screen, which fills the form when it opens. */
  range?: TimeRange;
  /** Called with a valid range when the form is applied. */
  onRangeChange: (range: TimeRange) => void;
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

const short = (text: string) => text.slice(5);

/**
 * The range of a page: presets that end now, applied at once, and Custom, a form for a
 * fixed range in UTC that names it on its button once applied.
 */
export function RangePicker<Preset extends string>({
  label = "Range",
  presets,
  value,
  onValueChange,
  range,
  onRangeChange,
  className,
}: RangePickerProps<Preset>) {
  const [open, setOpen] = useState(false);
  const [from, setFrom] = useState(range?.from ?? "");
  const [to, setTo] = useState(range?.to ?? "");
  const [errors, setErrors] = useState<{ from?: string; to?: string }>({});

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const start = parseUtcMinute(from);
    const end = parseUtcMinute(to);
    const next: { from?: string; to?: string } = {};
    if (start === null) next.from = "Use YYYY-MM-DD HH:MM.";
    if (end === null) next.to = "Use YYYY-MM-DD HH:MM.";
    else if (start !== null && end <= start) next.to = "Ends before it starts.";
    setErrors(next);
    if (next.from || next.to) return;
    onRangeChange({ from: from.trim(), to: to.trim() });
    setOpen(false);
  };

  const custom = value === "custom" && range;
  return (
    <div className={cx("af-range-picker", className)}>
      <fieldset className="af-segmented">
        <legend className="af-sr">{label}</legend>
        {presets.map((preset) => (
          <button
            key={preset.value}
            type="button"
            aria-pressed={preset.value === value}
            onClick={() => {
              if (preset.value !== value) onValueChange(preset.value);
            }}
          >
            {preset.label}
          </button>
        ))}
      </fieldset>
      <Popover.Root
        open={open}
        onOpenChange={(next) => {
          if (next) {
            setFrom(range?.from ?? "");
            setTo(range?.to ?? "");
            setErrors({});
          }
          setOpen(next);
        }}
      >
        <Popover.Trigger
          render={
            <Button
              aria-pressed={Boolean(custom)}
              className={custom ? "af-button--selected" : undefined}
            >
              <Icon name="calendar" />
              {custom ? `${short(range.from)} to ${short(range.to)}` : "Custom"}
            </Button>
          }
        />
        <Popover.Portal>
          <Popover.Positioner align="end" sideOffset={6} className="af-menu-positioner">
            <Popover.Popup className="af-popover">
              <Popover.Title className="af-popover-title">Range, UTC</Popover.Title>
              <form className="af-popover-body" onSubmit={submit} noValidate>
                <Field label="From" error={errors.from}>
                  <Input
                    mono
                    value={from}
                    placeholder="2026-11-24 06:00"
                    onChange={(event) => setFrom(event.target.value)}
                  />
                </Field>
                <Field label="To" error={errors.to}>
                  <Input
                    mono
                    value={to}
                    placeholder="2026-11-30 14:00"
                    onChange={(event) => setTo(event.target.value)}
                  />
                </Field>
                <Button type="submit" variant="primary">
                  Apply range
                </Button>
              </form>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    </div>
  );
}
