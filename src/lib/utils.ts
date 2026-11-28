import { siteConfig } from "@/content/site";

export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

/** True for content values that still need the owner's input. */
export const isTodo = (value?: string | null) => !value || value.trim().startsWith("TODO");

/**
 * Returns the value if it is real content. TODO values are returned only when
 * placeholders are visible (development), otherwise undefined so the UI hides them.
 */
export function content(value?: string | null) {
  if (!value) return undefined;
  if (isTodo(value)) return siteConfig.showPlaceholders ? value : undefined;
  return value;
}

/** Isometric projection used by the BIM illustrations. */
export const COS30 = Math.cos(Math.PI / 6);
export function iso(x: number, y: number, z: number, scale = 1, ox = 0, oy = 0): [number, number] {
  return [ox + (x - y) * COS30 * scale, oy + (x + y) * 0.5 * scale - z * scale];
}
export const pts = (list: [number, number][]) =>
  list.map(([a, b], i) => `${i ? "L" : "M"}${a.toFixed(1)} ${b.toFixed(1)}`).join(" ");
