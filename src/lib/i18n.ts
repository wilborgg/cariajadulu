export type Locale = "id" | "en";
export type Copy = string | readonly [indonesian: string, english: string];

export function localize(locale: Locale, text: Copy): string {
  return typeof text === "string" ? text : text[locale === "en" ? 1 : 0];
}
