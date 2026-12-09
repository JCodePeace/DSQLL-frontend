export interface LabTask {
  /** Stable id used to store progress, e.g. `lab-1:task-3` */
  id: string
  /** Task statement, inline markdown */
  text: string
  /** Reference query; the student's result must match its result */
  solution: string
  /** Whether row order matters (the task asks for sorting) */
  ordered: boolean
}

export interface LabPart {
  title: string
  tasks: LabTask[]
}

export interface Lab {
  id: string
  title: string
  /** Markdown shown above the task list */
  description: string
  /** SQL that creates and fills the lab tables */
  setup: string
  parts: LabPart[]
}
