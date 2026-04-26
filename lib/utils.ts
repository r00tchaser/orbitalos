/**
 * Склейка className. Без внешних пакетов: clsx/tailwind-merge — в следующих итерациях при необходимости.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
