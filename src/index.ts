/**
 * pluralizer — English singular ↔ plural conversion.
 * Zero dependencies. Works in Node, Bun and the browser.
 */

export interface PluralizerOptions {
  /** Override or extend the built-in irregular map. */
  irregular?: Record<string, string>;
  /** Words treated as uncountable (same singular/plural). */
  uncountable?: string[];
}

const DEFAULT_IRREGULAR: Record<string, string> = {
  child: "children",
  person: "people",
  man: "men",
  woman: "women",
  category: "categories",
  // These endings are ambiguous in reverse (e.g. leaves vs. moves).
  calf: "calves",
  half: "halves",
  knife: "knives",
  leaf: "leaves",
  life: "lives",
  loaf: "loaves",
  self: "selves",
  shelf: "shelves",
  thief: "thieves",
  wife: "wives",
  wolf: "wolves",
  echo: "echoes",
  hero: "heroes",
  potato: "potatoes",
  tomato: "tomatoes",
  bus: "buses",
  gas: "gases",
  status: "statuses",
  cookie: "cookies",
  movie: "movies",
  pie: "pies",
  tie: "ties",
};

const UNCOUNTABLE = new Set(["fish", "deer", "sheep", "species", "series", "aircraft", "moose", "rice", "money"]);

const SINGULAR_SUFFIXES: Array<[RegExp, string]> = [
  [/(ss|sh|ch|x|z)es$/i, "$1"],
  [/([^aeiou])ies$/i, "$1y"],
  [/s$/i, ""],
];

const PLURAL_SUFFIXES: Array<[RegExp, string]> = [
  [/(s|sh|ch|x|z)$/i, "$1es"],
  [/([^aeiou])y$/i, "$1ies"],
  [/is$/i, "es"],
  [/us$/i, "i"],
];

export class Pluralizer {
  private irregular: Map<string, string>;
  private irregularPlural: Map<string, string>;
  private uncountable: Set<string>;

  constructor(options: PluralizerOptions = {}) {
    this.irregular = new Map(Object.entries({ ...DEFAULT_IRREGULAR, ...options.irregular }));
    this.irregularPlural = new Map([...this.irregular.entries()].map(([s, p]) => [p.toLowerCase(), s.toLowerCase()]));
    this.uncountable = new Set([...UNCOUNTABLE, ...(options.uncountable ?? [])].map((w) => w.toLowerCase()));
  }

  pluralize(word: string): string {
    const lower = word.toLowerCase();
    if (this.uncountable.has(lower)) return word;

    const irr = this.irregular.get(lower);
    if (irr) return this.matchCase(word, irr);

    for (const [re, repl] of PLURAL_SUFFIXES) {
      if (re.test(word)) return this.matchCase(word, word.replace(re, repl).toLowerCase());
    }
    return this.matchCase(word, word.toLowerCase() + "s");
  }

  singularize(word: string): string {
    const lower = word.toLowerCase();
    if (this.uncountable.has(lower)) return word;

    const irr = this.irregularPlural.get(lower);
    if (irr) return this.matchCase(word, irr);

    for (const [re, repl] of SINGULAR_SUFFIXES) {
      if (re.test(word)) return word.replace(re, word === word.toUpperCase() ? repl.toUpperCase() : repl);
    }
    return word;
  }

  private matchCase(original: string, replacement: string): string {
    if (original === original.toUpperCase()) return replacement.toUpperCase();
    if (original[0] === original[0]?.toUpperCase()) {
      return replacement.charAt(0).toUpperCase() + replacement.slice(1);
    }
    return replacement;
  }
}

export const pluralizer = new Pluralizer();
export const pluralize = (word: string, options?: PluralizerOptions) => new Pluralizer(options).pluralize(word);
export const singularize = (word: string, options?: PluralizerOptions) => new Pluralizer(options).singularize(word);
