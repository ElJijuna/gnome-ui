import { describe, expect, it } from 'vitest';

import { nextSelectedIndex, resolveSelectedIndex } from './selection';

const WEEKS = [{ week: 'W1' }, { week: 'W2' }, { week: 'W3' }];
const YEARS = [{ year: 1 }, { year: 2 }, { year: 3 }, { year: 4 }];

describe('resolveSelectedIndex', () => {
  it('returns null for null or undefined', () => {
    expect(resolveSelectedIndex(null, WEEKS, 'week')).toBeNull();
    expect(resolveSelectedIndex(undefined, WEEKS, 'week')).toBeNull();
  });

  it('resolves a string x value to its index', () => {
    expect(resolveSelectedIndex('W2', WEEKS, 'week')).toBe(1);
  });

  it('treats a number as an index when no x value matches', () => {
    expect(resolveSelectedIndex(2, WEEKS, 'week')).toBe(2);
  });

  it('prefers an x value match over the index form on numeric axes', () => {
    // 3 is the x value of the third entry, not data[3]
    expect(resolveSelectedIndex(3, YEARS, 'year')).toBe(2);
  });

  it('returns null for unknown values and out-of-range indexes', () => {
    expect(resolveSelectedIndex('W9', WEEKS, 'week')).toBeNull();
    expect(resolveSelectedIndex(5, WEEKS, 'week')).toBeNull();
    expect(resolveSelectedIndex(-1, WEEKS, 'week')).toBeNull();
    expect(resolveSelectedIndex(1.5, WEEKS, 'week')).toBeNull();
  });
});

describe('nextSelectedIndex', () => {
  it('selects the clicked point', () => {
    expect(nextSelectedIndex(null, 2)).toBe(2);
    expect(nextSelectedIndex(0, 2)).toBe(2);
  });

  it('clears the selection when the selected point is clicked again', () => {
    expect(nextSelectedIndex(2, 2)).toBeNull();
  });
});
