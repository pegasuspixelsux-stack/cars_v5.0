/** Markets served. URL codes are ISO 3166-1 alpha-2 (lowercase). */
export const COUNTRIES = [
  { code: "uy", name: "Uruguay", flag: "🇺🇾" },
  { code: "ar", name: "Argentina", flag: "🇦🇷" },
] as const;

export type CountryCode = (typeof COUNTRIES)[number]["code"];
export type CountryName = (typeof COUNTRIES)[number]["name"];

export const isCountryName = (v: unknown): v is CountryName => COUNTRIES.some((c) => c.name === v);
export const isCountryCode = (v: unknown): v is CountryCode => COUNTRIES.some((c) => c.code === v);
export const countryByCode = (code: CountryCode) => COUNTRIES.find((c) => c.code === code)!;
export const countryByName = (name: CountryName) => COUNTRIES.find((c) => c.name === name)!;
export const codeOf = (name: CountryName): CountryCode => countryByName(name).code;

/** URL-safe slug: "Mercedes-AMG" → "mercedes-amg", "Huracán EVO" → "huracan-evo". */
export function slugify(s: string) {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const countryPath = (name: CountryName) => `/${codeOf(name)}`;
export const makePath = (name: CountryName, make: string) => `/autos/${codeOf(name)}/${slugify(make)}`;
export const modelPath = (name: CountryName, make: string, model: string) => `${makePath(name, make)}/${slugify(model)}`;
