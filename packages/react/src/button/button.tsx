import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import type * as React from "react";
import { type ClassNameProp, cx, resolveClassName } from "../internal/cx";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonState extends Record<string, unknown> {
  variant: ButtonVariant;
  size: ButtonSize;
  loading: boolean;
  disabled: boolean;
}

export interface ButtonProps extends Omit<React.ComponentPropsWithRef<"button">, "className"> {
  /** Visual weight. One primary action per page. */
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Icon-only button; give it an `aria-label`. */
  iconOnly?: boolean;
  /** Keeps the label and width, disables the button and sets `aria-busy`. */
  loading?: boolean;
  /** Replace the element, for example `render={<a href="/journeys" />}`. */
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

export function Button({
  variant = "secondary",
  size = "md",
  iconOnly = false,
  loading = false,
  disabled = false,
  render,
  className,
  type,
  ...rest
}: ButtonProps) {
  const state: ButtonState = { variant, size, loading, disabled: disabled || loading };
  return useRender({
    render,
    defaultTagName: "button",
    state,
    props: mergeProps<"button">(
      {
        type: render ? undefined : (type ?? "button"),
        disabled: render ? undefined : disabled || loading,
        "aria-disabled": render && (disabled || loading) ? true : undefined,
        "aria-busy": loading || undefined,
        className: cx(
          buttonClassName({ variant, size, iconOnly }),
          resolveClassName(className, state),
        ),
      },
      rest,
    ),
  });
}
