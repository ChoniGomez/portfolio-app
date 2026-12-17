import { es } from "./es";
import { en } from "./en";
import type { Dictionary, Language } from "./types";

export const dictionaries: Record<Language, Dictionary> = {
  es,
  en,
};

export type { Dictionary, Language };
