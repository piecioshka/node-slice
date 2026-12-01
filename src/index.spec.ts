'use strict';

import slice from './index';
import { suite, it, expect } from 'vitest';

suite('error handling', function () {
    it('should fail on bad arguments', function () {
        expect(function () {
            // @ts-expect-error
            slice(null, 1, 'd');
        }).toThrow();
        expect(function () {
            // @ts-expect-error
            slice('null', 'bla');
        }).toThrow();
    });

    it('should fail on a negative or NaN limit', function () {
        expect(() => slice('hello', -1)).toThrow();
        expect(() => slice('hello', NaN)).toThrow();
    });
});

suite('good work', function () {
    it('should returns dots', function () {
        expect(slice('ciasteczko', 5, true)).toEqual('ciast...');
        expect(slice('ciasteczko', 5)).toEqual('ciast...');
        expect(slice('ciasteczko', 10)).toEqual('ciasteczko');
        expect(slice('ciasteczko', 11)).toEqual('ciasteczko');
        expect(slice('the best cookie in the world', 9)).toEqual('the best...');
        expect(slice('the best cookie in the world', 10)).toEqual('the best...');
    });
});

suite('limit vs. text length', function () {
    it('should return a shorter text untouched', function () {
        expect(slice('hello world', 12)).toEqual('hello world');
        expect(slice('hello world', Infinity)).toEqual('hello world');
    });

    it('should return a text of exactly the limit untouched', function () {
        expect(slice('hello world', 11)).toEqual('hello world');
        expect(slice('hello', 5)).toEqual('hello');
        expect(slice('', 0)).toEqual('');
    });

    it('should cut a longer text on a word boundary', function () {
        expect(slice('hello world', 10)).toEqual('hello...');
        expect(slice('hello world', 6)).toEqual('hello...');
        expect(slice('hello world', 5)).toEqual('hello...');
    });

    it('should cut in the middle of a word when there is no space', function () {
        expect(slice('hello world', 4)).toEqual('hell...');
        expect(slice('hello world', 10, true)).toEqual('hello worl...');
    });

    it('should never keep more than `length` characters before the ellipsis', function () {
        const source = 'the best cookie in the world';
        for (let length = 0; length < source.length; length++) {
            const result = slice(source, length);
            expect(result.endsWith('...')).toBe(true);
            expect(result.length - 3).toBeLessThanOrEqual(length);
        }
    });
});

suite('small limits', function () {
    it('should keep only the ellipsis for limit 0', function () {
        expect(slice('hello', 0)).toEqual('...');
    });

    it('should keep 1, 2 and 3 characters before the ellipsis', function () {
        expect(slice('hello', 1)).toEqual('h...');
        expect(slice('hello', 2)).toEqual('he...');
        expect(slice('hello', 3)).toEqual('hel...');
        expect(slice('hi', 2)).toEqual('hi');
        expect(slice('hey', 3)).toEqual('hey');
    });
});

suite('unicode', function () {
    it('should not split surrogate pairs', function () {
        expect(slice('👍👍👍', 1)).toEqual('👍...');
        expect(slice('👍👍👍', 2)).toEqual('👍👍...');
        expect(slice('👍👍👍', 3)).toEqual('👍👍👍');
        expect(slice('I 👍 it a lot', 3)).toEqual('I 👍...');
    });

    it('should count user-perceived characters (graphemes)', function () {
        const family = '👨‍👩‍👧';
        expect(slice(family, 1)).toEqual(family);
        expect(slice(`${family} family`, 1)).toEqual(`${family}...`);
        expect(slice('🇵🇱🇬🇧', 1)).toEqual('🇵🇱...');
        // "e" + combining acute accent is a single character
        expect(slice('café au lait', 4)).toEqual('café...');
        expect(slice('café', 4)).toEqual('café');
    });
});
