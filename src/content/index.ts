import { ru, type Dictionary } from "./ru";
import { en } from "./en";

export type Lang = "ru" | "en";

export const languages: Lang[] = ["ru", "en"];

export const dictionaries: Record<Lang, Dictionary> = { ru, en };

export function getDictionary(lang: Lang): Dictionary {
  return dictionaries[lang];
}

/** Путь к странице на нужном языке (RU — корень сайта, EN — /en). */
export function langPath(lang: Lang): string {
  return lang === "ru" ? "/" : "/en";
}

export type { Dictionary };
