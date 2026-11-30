import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Contact values left as "TODO…" are placeholders and must never be rendered. */
export function isReady(value: string) {
  return !value.startsWith("TODO");
}
