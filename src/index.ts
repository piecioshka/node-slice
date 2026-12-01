/**
 * node-slice - short version of your strings.
 *
 * @example
 * const slice = require('node-slice');
 * slice('the best cookie in the world', 9); // => "the best..."
 */

const ELLIPSIS = "...";

/**
 * Verify condition, and throw an error on failure.
 */
function assert(condition: boolean, message: string): asserts condition {
    if (!condition) {
        throw new Error(message);
    }
}

/**
 * Remove white spaces on the beginning & at the end.
 */
function trim(source: string): string {
    return source.replace(/^\s+|\s+$/g, "");
}

/**
 * Split text into user-perceived characters (grapheme clusters), so emoji,
 * flags and letters with combining marks are never cut in half. Falls back
 * to code points when `Intl.Segmenter` is not available.
 */
function toCharacters(source: string): string[] {
    if (typeof Intl === "object" && typeof Intl.Segmenter === "function") {
        const segmenter = new Intl.Segmenter(undefined, {
            granularity: "grapheme",
        });
        return Array.from(segmenter.segment(source), (s) => s.segment);
    }
    return Array.from(source);
}

/**
 * Shorten the text to at most `length` characters and append "..." when
 * anything was cut. The ellipsis is not counted in `length`. Characters are
 * counted as graphemes. By default the text is cut on the last space; pass
 * `isForce = true` to cut exactly at `length`, also in the middle of a word.
 */
export = function slice(
    source: string,
    length: number,
    isForce = false
): string {
    assert(typeof source === "string", "source is not a string");
    assert(typeof length === "number", "length is not a number");
    assert(length >= 0, "length must be a non-negative number");

    const chars = toCharacters(source);

    // When source fits in the limit, return it
    if (chars.length <= length) {
        return source;
    }

    // Slice source text using second param
    const kept = chars.slice(0, length);
    const text = kept.join("");

    // If we don't cut in the middle of word, add ellipsis
    if (chars[kept.length] === " " || kept[kept.length - 1] === " ") {
        return trim(text) + ELLIPSIS;
    }

    if (!isForce) {
        const lastSpaceIndex = kept.lastIndexOf(" ");

        if (lastSpaceIndex !== -1) {
            return kept.slice(0, lastSpaceIndex).join("") + ELLIPSIS;
        }
    }

    return text + ELLIPSIS;
};
