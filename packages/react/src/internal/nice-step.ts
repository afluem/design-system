export function niceStep(max: number, units: readonly number[]): number {
  const raw = max / 3 || 1;
  const power = 10 ** Math.floor(Math.log10(raw));
  const unit = units.find((n) => n * power >= raw) ?? 10;
  return unit * power;
}
