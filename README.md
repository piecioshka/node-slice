# node-slice

[![node version](https://img.shields.io/node/v/node-slice.svg)](https://www.npmjs.com/package/node-slice)
[![npm version](https://badge.fury.io/js/node-slice.svg)](https://badge.fury.io/js/node-slice)
[![downloads count](https://img.shields.io/npm/dt/node-slice.svg)](https://www.npmjs.com/package/node-slice)
[![size](https://packagephobia.com/badge?p=node-slice)](https://packagephobia.com/result?p=node-slice)
[![license](https://img.shields.io/npm/l/node-slice.svg)](https://piecioshka.mit-license.org)
[![github-ci](https://github.com/piecioshka/node-slice/actions/workflows/ci.yml/badge.svg)](https://github.com/piecioshka/node-slice/actions/workflows/ci.yml)

🔨 Short version of your strings!

## Usage

Installation:

```bash
npm install node-slice
```

```javascript
// CommonJS
const slice = require('node-slice');

// or ES Modules
import slice from 'node-slice';

slice('the best cookie in the world', 9); // => "the best..."
```

## API

### `slice(source, length, isForce = false)`

- `source` (`string`) - text to shorten.
- `length` (`number`) - maximum number of characters kept from `source`. Must be `>= 0`, otherwise an error is thrown.
- `isForce` (`boolean`, default `false`) - when `true`, cut exactly at `length`, also in the middle of a word.

Rules:

- When `source` has `length` characters or fewer, it is returned unchanged (no ellipsis).
- Otherwise at most `length` characters are kept and `...` is appended. The ellipsis is **not** counted in `length`, so the result is at most `length + 3` characters long.
- By default the text is cut on the last space within the limit, so words are not split. Without a space, the word is cut.
- A small `length` works the same way: `0` gives `"..."`, `1` gives `"h..."` for `"hello"`.
- Characters are counted as graphemes (what a reader sees as one character, via `Intl.Segmenter`), so emoji, flags and letters with combining marks are never cut in half. Without `Intl.Segmenter` the count falls back to Unicode code points.

```javascript
slice('hello world', 11); // => "hello world"
slice('hello world', 10); // => "hello..."
slice('hello world', 10, true); // => "hello worl..."
slice('hello', 0); // => "..."
slice('👍👍👍', 1); // => "👍..."
```

## License

[The MIT License](https://piecioshka.mit-license.org) @ 2026
