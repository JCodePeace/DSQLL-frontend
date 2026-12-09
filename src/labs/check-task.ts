import type { PGlite, Results } from '@electric-sql/pglite'
import type { LabTask } from './types'

export type TaskCheckResult =
  | { passed: true }
  | { passed: false, reason: string }

type ResultSet = Results<Record<string, unknown>>

/**
 * Runs the student's query and the task's reference solution against `db`
 * and compares the results. Both run inside a rolled-back transaction,
 * so checking never changes the data.
 */
export async function checkTask(db: PGlite, task: LabTask, query: string): Promise<TaskCheckResult> {
  const expected = await runIsolated(db, task.solution)
  if (!expected) {
    throw new Error(`Solution of task ${task.id} returns no rows`)
  }

  let actual: ResultSet | undefined
  try {
    actual = await runIsolated(db, query)
  } catch (e) {
    return { passed: false, reason: e instanceof Error ? e.message : String(e) }
  }

  if (!actual) {
    return { passed: false, reason: 'The query does not return any data. Did you write a SELECT?' }
  }

  const expectedColumns = expected.fields.map(f => f.name)
  const actualColumns = actual.fields.map(f => f.name)
  if ([...expectedColumns].sort().join() !== [...actualColumns].sort().join()) {
    return {
      passed: false,
      reason: `Expected columns: ${expectedColumns.join(', ')}. Got: ${actualColumns.join(', ')}.`
    }
  }

  if (expected.rows.length !== actual.rows.length) {
    return {
      passed: false,
      reason: `Expected ${expected.rows.length} rows, got ${actual.rows.length}.`
    }
  }

  // Serialize rows in the expected column order so column order in SELECT does not matter
  const serialize = (rows: Record<string, unknown>[]) =>
    rows.map(row => JSON.stringify(expectedColumns.map(c => row[c])))
  const expectedRows = serialize(expected.rows)
  const actualRows = serialize(actual.rows)

  if (!task.ordered) {
    expectedRows.sort()
    actualRows.sort()
  }

  if (expectedRows.some((row, i) => row !== actualRows[i])) {
    return {
      passed: false,
      reason: task.ordered && [...expectedRows].sort().join() === [...actualRows].sort().join()
        ? 'The rows are correct, but the order is wrong.'
        : 'The rows do not match the expected result.'
    }
  }

  return { passed: true }
}

/** Returns the last statement's result set that has columns, like the editor does */
async function runIsolated(db: PGlite, query: string): Promise<ResultSet | undefined> {
  return db.transaction(async (tx) => {
    const results = await tx.exec(query)
    await tx.rollback()
    return results.filter(r => r.fields.length > 0).pop()
  })
}
