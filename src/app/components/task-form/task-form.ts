import { Component, EventEmitter, Output, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { TaskDraft, TaskPriority, addDays } from '../../models/task.model';

@Component({
  selector: 'app-task-form',
  imports: [ReactiveFormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',
})
/**
 * Formulário reativo responsável pela criação de novas tarefas.
 *
 * O componente valida os campos localmente e envia ao componente pai apenas um
 * `TaskDraft` válido, mantendo a separação de responsabilidades.
 */
export class TaskForm {
  @Output() readonly taskCreated = new EventEmitter<TaskDraft>();

  private readonly formBuilder = inject(FormBuilder);

  protected readonly minDate = addDays(0);
  protected readonly priorities: { value: TaskPriority; label: string }[] = [
    { value: 'baixa', label: 'Baixa' },
    { value: 'media', label: 'Media' },
    { value: 'alta', label: 'Alta' },
  ];
  protected readonly categories = ['estudos', 'curso', 'trabalho', 'pessoal'];

  protected readonly taskForm = this.formBuilder.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    description: ['', [Validators.maxLength(140)]],
    category: ['estudos', [Validators.required]],
    priority: ['media' as TaskPriority, [Validators.required]],
    dueDate: [addDays(1), [Validators.required]],
  });

  /**
   * Valida o formulário, emite a nova tarefa e restaura os valores padrão para
   * facilitar o cadastro de tarefas consecutivas.
   */
  protected submitTask(): void {
    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }

    this.taskCreated.emit(this.taskForm.getRawValue());
    this.taskForm.reset({
      title: '',
      description: '',
      category: 'estudos',
      priority: 'media',
      dueDate: addDays(1),
    });
  }
}
