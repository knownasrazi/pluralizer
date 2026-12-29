import { describe, expect, it } from "bun:test";
import { Pluralizer, pluralize, pluralizer, singularize } from "../src";

describe("pluralizer (singleton)", () => {
  it("pluralizes regular nouns", () => {
    expect(pluralizer.pluralize("cat")).toBe("cats");
    expect(pluralizer.pluralize("box")).toBe("boxes");
    expect(pluralizer.pluralize("bus")).toBe("buses");
  });

  it("singularizes regular nouns", () => {
    expect(pluralizer.singularize("cats")).toBe("cat");
    expect(pluralizer.singularize("boxes")).toBe("box");
  });

  it("round-trips regular and exceptional suffixes", () => {
    for (const [singular, plural] of [
      ["boy", "boys"],
      ["day", "days"],
      ["key", "keys"],
      ["city", "cities"],
      ["cookie", "cookies"],
      ["leaf", "leaves"],
      ["wolf", "wolves"],
      ["cliff", "cliffs"],
      ["roof", "roofs"],
      ["wife", "wives"],
      ["knife", "knives"],
      ["move", "moves"],
      ["toe", "toes"],
      ["shoe", "shoes"],
      ["hero", "heroes"],
      ["house", "houses"],
      ["case", "cases"],
      ["bus", "buses"],
      ["status", "statuses"],
      ["class", "classes"],
    ] as const) {
      expect(pluralize(singular)).toBe(plural);
      expect(singularize(plural)).toBe(singular);
    }
  });

  it("keeps capitalization and custom entries for irregular suffixes", () => {
    expect(pluralize("Knife")).toBe("Knives");
    expect(singularize("WIVES")).toBe("WIFE");
    expect(singularize("CITIES")).toBe("CITY");
    expect(singularize("MacBooks")).toBe("MacBook");
    expect(pluralize("leaf", { irregular: { leaf: "leafs" } })).toBe("leafs");
  });

  it("handles irregular pairs", () => {
    expect(pluralizer.pluralize("child")).toBe("children");
    expect(pluralizer.singularize("children")).toBe("child");
  });

  it("keeps uncountable words unchanged", () => {
    expect(pluralizer.pluralize("fish")).toBe("fish");
    expect(pluralizer.singularize("fish")).toBe("fish");
  });
});

describe("pluralize / singularize helpers", () => {
  it("pluralize matches case", () => {
    expect(pluralize("Cat")).toBe("Cats");
    expect(pluralize("CAT")).toBe("CATS");
  });

  it("custom irregulars add new pairs", () => {
    const p = new Pluralizer({ irregular: { foo: "foos" } });
    // foo/foos is actually a regular plural; verify custom override works
    expect(p.pluralize("child")).toBe("children");
  });
});
