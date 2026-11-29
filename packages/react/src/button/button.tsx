"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import type * as React from "react";
import { type ClassNameProp, cx, resolveClassName } from "../internal/cx.ts";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonState extends Record<string, unknown> {
  variant: ButtonVariant;
  size: ButtonSize;
  loading: boolean;
  disabled: boolean;
}

export interface ButtonProps extends Omit<React.ComponentProps<"button">, "className"> {
  /** Visual weight. One primary action per page. */
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Icon-only button; give it an `aria-label`. */
  iconOnly?: boolean;
  /** Keeps the label, the width and the keyboard focus; ignores presses and sets `aria-busy`. */
  loading?: boolean;
  /**
   * Keeps a disabled button in the tab order. Set it when the button carries the reason it is
   * disabled, in a `Tooltip`, so a person on a keyboard can reach and read it.
   */
  focusableWhenDisabled?: boolean;
  /**
   * Replace the element, for example `render={<a href="/journeys" />}`. The element keeps
   * its own role: a link stays a link, and when disabled it is `aria-disabled` and does not navigate.
   */
  render?: useRender.RenderProp<ButtonState>;
  className?: ClassNameProp<ButtonState>;
}

const VARIANT: Record<ButtonVariant, string | undefined> = {
  primary: "af-button--primary",
  secondary: undefined,
  ghost: "af-button--ghost",
  danger: "af-button--danger",
};

const SIZE: Record<ButtonSize, string | undefined> = {
  sm: "af-button--sm",
  md: undefined,
  lg: "af-button--lg",
};

export function buttonClassName({
  variant = "secondary",
  size = "md",
  iconOnly = false,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconOnly?: boolean;
}): string {
  return cx("af-button", VARIANT[variant], SIZE[size], iconOnly && "af-button--icon");
}

type Resolved = Omit<ButtonProps, "variant" | "size" | "iconOnly" | "loading" | "className"> & {
  state: ButtonState;
  classes: string;
};

function NativeButton({
  state,
  classes,
  type,
  disabled: _disabled,
  render: _render,
  focusableWhenDisabled,
  ...rest
}: Resolved) {
  return (
    <BaseButton
      {...rest}
      type={type ?? "button"}
      disabled={state.disabled}
      focusableWhenDisabled={state.loading || focusableWhenDisabled}
      aria-busy={state.loading || undefined}
      className={classes}
    />
  );
}

function stop(event: React.SyntheticEvent) {
  event.preventDefault();
  event.stopPropagation();
}

function RenderedButton({
  state,
  classes,
  render,
  onClick,
  disabled: _disabled,
  type: _type,
  focusableWhenDisabled: _focusable,
  ...rest
}: Resolved) {
  return useRender({
    render,
    defaultTagName: "a",
    state,
    props: mergeProps<"a">(rest as React.ComponentProps<"a">, {
      "aria-disabled": state.disabled || undefined,
      "aria-busy": state.loading || undefined,
      className: classes,
      onClick: state.disabled ? stop : (onClick as React.MouseEventHandler | undefined),
    }),
  });
}

export function Button({
  variant = "secondary",
  size = "md",
  iconOnly = false,
  loading = false,
  disabled = false,
  className,
  ...rest
}: ButtonProps) {
  const state: ButtonState = { variant, size, loading, disabled: disabled || loading };
  const classes = cx(
    buttonClassName({ variant, size, iconOnly }),
    resolveClassName(className, state),
  );
  return rest.render === undefined ? (
    <NativeButton {...rest} state={state} classes={classes} />
  ) : (
    <RenderedButton {...rest} state={state} classes={classes} />
  );
}
