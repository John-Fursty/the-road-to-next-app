export const locales = [
  { code: "en", name: "English" },
  { code: "ru", name: "Русский" },
  { code: "by", name: "Беларускі" },
] as const;

export type Locale = (typeof locales)[number]["code"];
