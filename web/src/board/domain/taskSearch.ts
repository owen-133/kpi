import type { BoardTask } from './BoardTask.ts';

// Checklist text is stored in the description.
export function matchesQuery(task: BoardTask, query: string | null | undefined): boolean {
  const normalized = (query ?? '').trim().toLowerCase();
  if (normalized === '') return true;

  const fields = [task.title, task.requester, task.department, task.description, task.assignee]
    .map((field) => (field ?? '').toLowerCase());
  return normalized.split(/\s+/).every((word) => fields.some((field) => field.includes(word)));
}
