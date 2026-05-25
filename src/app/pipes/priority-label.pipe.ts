import { Pipe, PipeTransform } from '@angular/core';

import { TaskPriority } from '../models/task.model';

@Pipe({
  name: 'priorityLabel',
})
/**
 * Pipe customizado usado para transformar a prioridade armazenada no modelo em
 * um texto claro para exibição na interface.
 */
export class PriorityLabelPipe implements PipeTransform {
  transform(priority: TaskPriority): string {
    const labels: Record<TaskPriority, string> = {
      baixa: 'Baixa prioridade',
      media: 'Media prioridade',
      alta: 'Alta prioridade',
    };

    return labels[priority];
  }
}
