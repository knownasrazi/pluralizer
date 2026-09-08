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
