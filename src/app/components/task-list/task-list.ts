import { DatePipe, TitleCasePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

import { Task, isSameDay, normalizeDate } from '../../models/task.model';
import { PriorityLabelPipe } from '../../pipes/priority-label.pipe';

@Component({
  selector: 'app-task-list',
  imports: [DatePipe, PriorityLabelPipe, TitleCasePipe],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
/**
 * Componente de apresentação da lista de tarefas.
 *
 * Recebe dados por `@Input` e comunica ações do usuário ao componente pai por
 * `@Output`, evitando que a lista altere diretamente o estado global.
 */
export class TaskList {
  @Input({ required: true }) tasks: Task[] = [];
  @Output() readonly taskCompletedChange = new EventEmitter<string>();
  @Output() readonly taskRemoved = new EventEmitter<string>();

  protected markComplete(taskId: string): void {
    this.taskCompletedChange.emit(taskId);
  }

  protected remove(taskId: string): void {
    this.taskRemoved.emit(taskId);
  }

  protected toDate(value: string): Date {
    return normalizeDate(value);
  }

  protected isDueToday(task: Task): boolean {
    return isSameDay(normalizeDate(task.dueDate), new Date());
  }

  protected isOverdue(task: Task): boolean {
    const today = normalizeDate(new Date().toISOString());
    return !task.completed && normalizeDate(task.dueDate).getTime() < today.getTime();
  }
}
