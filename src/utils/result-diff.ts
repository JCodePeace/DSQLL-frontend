// Finds which rows of a table the mismatch diff refers to. Same rules as the backend comparison.

function rowKey(row: unknown[]): string {
  return JSON.stringify(row)
}

// Puts row values in the target column order; the n-th column of a name maps to the n-th one.
export function toColumnOrder(columns: string[], rows: unknown[][], targetColumns: string[]): unknown[][] {
  const positions = new Map<string, number[]>()
  for (const [index, name] of columns.entries()) {
    positions.set(name, [...(positions.get(name) ?? []), index])
  }
  const order = targetColumns.map((name) => positions.get(name)?.shift() ?? -1)
  return rows.map((row) => order.map((index) => row[index]))
}

// Indexes of the rows that match the marked rows, counted as a multiset (duplicates count).
export function markedRowIndexes(rows: unknown[][], marked: unknown[][]): Set<number> {
  const remaining = new Map<string, number>()
  for (const row of marked) {
    remaining.set(rowKey(row), (remaining.get(rowKey(row)) ?? 0) + 1)
  }

  const indexes = new Set<number>()
  for (const [index, row] of rows.entries()) {
    const count = remaining.get(rowKey(row)) ?? 0
    if (count > 0) {
      remaining.set(rowKey(row), count - 1)
      indexes.add(index)
    }
  }
  return indexes
}
