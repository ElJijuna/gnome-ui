/**
 * Resolves the `selectedPoint` prop to a data index.
 *
 * A value that matches an entry's x-axis value always wins, so numeric x-axes
 * (years, sequence numbers) select by value. Only when no entry matches is an
 * integer treated as an index into `data`.
 */
export const resolveSelectedIndex = (
  selectedPoint: string | number | null | undefined,
  data: Record<string, unknown>[],
  xAxisKey: string,
): number | null => {
  if (selectedPoint === null || selectedPoint === undefined) {
    return null;
  }

  const byValue = data.findIndex((item) => item[xAxisKey] === selectedPoint);
  if (byValue !== -1) {
    return byValue;
  }

  if (
    typeof selectedPoint === 'number' &&
    Number.isInteger(selectedPoint) &&
    selectedPoint >= 0 &&
    selectedPoint < data.length
  ) {
    return selectedPoint;
  }

  return null;
};

/**
 * Returns the index that should be selected after clicking `clickedIndex`:
 * clicking the already-selected point clears the selection.
 */
export const nextSelectedIndex = (
  currentIndex: number | null,
  clickedIndex: number,
): number | null => (currentIndex === clickedIndex ? null : clickedIndex);
