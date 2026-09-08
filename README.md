<div align="center">

# pluralizer

**English singular and plural conversion.**

![npm version](https://img.shields.io/npm/v/@knownasrazi/pluralizer?style=flat-square&logo=npm&label=npm&color=6366f1)
![npm downloads](https://img.shields.io/npm/dm/@knownasrazi/pluralizer?style=flat-square&logo=npm&label=downloads&color=8b5cf6)
![bundle size](https://img.shields.io/bundlephobia/minzip/@knownasrazi/pluralizer?style=flat-square&label=minzip&color=f472b6)
![license](https://img.shields.io/github/license/knownasrazi/pluralizer?style=flat-square&color=22d3ee)
[![CI](https://img.shields.io/github/actions/workflow/status/knownasrazi/pluralizer/ci.yml?style=flat-square&label=CI)](https://github.com/knownasrazi/pluralizer/actions)

Zero dependencies - ~2 KB gzipped - TypeScript - Node + Bun + browser

</div>

---

## Install

```bash
bun add @knownasrazi/pluralizer
npm install @knownasrazi/pluralizer
```

## Usage

```ts
import { pluralize, singularize, Pluralizer } from "@knownasrazi/pluralizer";

pluralize("cat"); // "cats"
pluralize("child"); // "children"
singularize("children"); // "child"
singularize("boxes"); // "box"

pluralize("Cat"); // "Cats"
pluralize("fish"); // "fish"  (uncountable, unchanged)

const p = new Pluralizer({ irregular: { goose: "geese" } });
p.pluralize("goose"); // "geese"
```

## API

| Export | Signature |
| --- | --- |
| `pluralize(word, opts?)` | `(string, PluralizerOptions?) => string` |
| `singularize(word, opts?)` | `(string, PluralizerOptions?) => string` |
| `pluralizer` | singleton `Pluralizer` instance |
| `Pluralizer` | `new Pluralizer(opts?)` with `pluralize()` / `singularize()` |

`PluralizerOptions`: `{ irregular?: Record<string,string>, uncountable?: string[] }`.

## Development

```bash
git clone https://github.com/knownasrazi/pluralizer.git
cd pluralizer
bun install
bun test
bun run build
bun run lint
```

## License

[MIT](./LICENSE) + [Razi](https://github.com/knownasrazi)

---

<div align="center">

**pluralizer** - words that agree.

</div>
