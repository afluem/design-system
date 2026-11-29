export type ClassValue = string | false | null | undefined;

export function cx(...values: ClassValue[]): string {
  return values.filter(Boolean).join(" ");
}

export type ClassNameProp<State> = string | ((state: State) => string | undefined) | undefined;

export function resolveClassName<State>(
  className: ClassNameProp<State>,
  state: State,
): string | undefined {
  return typeof className === "function" ? className(state) : className;
}
