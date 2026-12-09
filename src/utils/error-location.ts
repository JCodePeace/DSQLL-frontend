export interface ErrorLocation {
  line: number
  column: number
}

// PostgreSQL positions are 1-based character offsets into the query.
export function toErrorLocation(query: string, position: number): ErrorLocation {
  const before = query.slice(0, Math.max(position - 1, 0)).split('\n')
  return { line: before.length, column: (before[before.length - 1]?.length ?? 0) + 1 }
}
