export type TaskPriority = 'baixa' | 'media' | 'alta';

export type TaskFilter = 'all' | 'open' | 'completed' | 'today' | 'overdue';

export interface TaskDraft {
  title: string;
  description: string;
  category: string;
  priority: TaskPriority;
  dueDate: string;
}

export interface Task extends TaskDraft {
  id: string;
  completed: boolean;
  createdAt: string;
}

/**
 * Normaliza datas para meia-noite no horário local.
 * Isso evita comparações incorretas causadas por fuso horário em campos
 * `<input type="date">`, que retornam valores no formato YYYY-MM-DD.
 */
export function normalizeDate(value: string): Date {
  const [year, month, day] = value.slice(0, 10).split('-').map(Number);

  if (year && month && day) {
    return new Date(year, month - 1, day);
  }

  const fallbackDate = new Date(value);
  fallbackDate.setHours(0, 0, 0, 0);
  return fallbackDate;
}

/** Compara duas datas considerando apenas ano, mês e dia. */
export function isSameDay(first: Date, second: Date): boolean {
  return (
    first.getFullYear() === second.getFullYear() &&
    first.getMonth() === second.getMonth() &&
    first.getDate() === second.getDate()
  );
}

/** Retorna uma data futura ou passada no formato aceito por input date. */
export function addDays(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}
