import type { Locale } from "@/lib/site";
import type { Dict } from "./en";

/** The path of every single text in the dictionaries, like "home.process.0.title". */
type Leaves<T> = T extends string
  ? never
  : T extends readonly (infer Item)[]
    ? Item extends string
      ? `${number}`
      : `${number}.${Leaves<Item>}`
    : {
        [Key in keyof T & string]: T[Key] extends string ? Key : `${Key}.${Leaves<T[Key]>}`;
      }[keyof T & string];
export type TextKey = Leaves<Dict>;

/** Questions are a list of their own in the admin panel, and this word names the other language. */
const FIXED = /^(faq\.items\.|nav\.language$)/;

/** Every text with its path, for the admin panel's list of fields. */
export function flatten(node: unknown, path = ""): [string, string][] {
  if (typeof node === "string") return FIXED.test(path) ? [] : [[path, node]];
  return Object.entries(node as object).flatMap(([key, value]) =>
    flatten(value, path ? `${path}.${key}` : key),
  );
}

/** The dictionary with the texts that were changed in the admin panel. */
export function withContent(dict: Dict, locale: Locale, content: Record<string, string>): Dict {
  const walk = (node: unknown, path: string): unknown => {
    if (typeof node === "string") return content[path] ?? node;
    if (Array.isArray(node)) return node.map((value, index) => walk(value, `${path}.${index}`));
    return Object.fromEntries(
      Object.entries(node as object).map(([key, value]) => [key, walk(value, `${path}.${key}`)]),
    );
  };
  return walk(dict, locale) as Dict;
}
