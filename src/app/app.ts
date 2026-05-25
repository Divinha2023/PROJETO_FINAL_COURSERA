import { Component, computed, effect, signal } from '@angular/core';
import { PercentPipe } from '@angular/common';

import { TaskForm } from './components/task-form/task-form';
import { TaskList } from './components/task-list/task-list';
import {
  Task,
  TaskDraft,
  TaskFilter,
  addDays,
  isSameDay,
  normalizeDate,
} from './models/task.model';

@Component({
  selector: 'app-root',
  imports: [PercentPipe, TaskForm, TaskList],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
/**
 * Componente principal da aplicação.
 *
 * Responsável por manter o estado das tarefas, aplicar filtros, calcular
 * estatísticas e persistir os dados no navegador.
 */
export class App {
  private readonly storageKey = 'task-manager-angular.tasks';

  protected readonly filters: { value: TaskFilter; label: string }[] = [
    { value: 'all', label: 'Todas' },
    { value: 'open', label: 'Pendentes' },
    { value: 'completed', label: 'Concluidas' },
    { value: 'today', label: 'Hoje' },
    { value: 'overdue', label: 'Atrasadas' },
  ];

  protected readonly activeFilter = signal<TaskFilter>('all');
  protected readonly searchTerm = signal('');
  protected readonly tasks = signal<Task[]>(this.loadTasks());

  /**
   * Estatísticas derivadas da lista de tarefas.
   * O `computed` recalcula automaticamente sempre que `tasks` muda.
   */
  protected readonly stats = computed(() => {
    const tasks = this.tasks();
    const total = tasks.length;
    const completed = tasks.filter((task) => task.completed).length;
    const dueToday = tasks.filter((task) => this.isDueToday(task)).length;
    const overdue = tasks.filter((task) => this.isOverdue(task)).length;

    return {
      total,
      completed,
      open: total - completed,
      dueToday,
      overdue,
      progress: total === 0 ? 0 : completed / total,
    };
  });

  /**
   * Lista final exibida na tela, combinando filtro ativo, busca textual e
   * ordenação por status/prazo.
   */
  protected readonly filteredTasks = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const filter = this.activeFilter();

    return this.tasks()
      .filter((task) => this.matchesFilter(task, filter))
      .filter((task) => {
        if (!term) {
          return true;
        }

        return `${task.title} ${task.description} ${task.category}`.toLowerCase().includes(term);
      })
      .sort((a, b) => {
        if (a.completed !== b.completed) {
          return a.completed ? 1 : -1;
        }

        return normalizeDate(a.dueDate).getTime() - normalizeDate(b.dueDate).getTime();
      });
  });

  constructor() {
    // Persiste toda alteração de tarefas no armazenamento local do navegador.
    effect(() => {
      this.saveTasks(this.tasks());
    });
  }

  /**
   * Recebe o rascunho emitido pelo formulário e transforma em uma tarefa
   * completa, com identificador, status inicial e data de criação.
   */
  protected addTask(draft: TaskDraft): void {
    const task: Task = {
      ...draft,
      id: crypto.randomUUID(),
      completed: false,
      createdAt: new Date().toISOString(),
    };

    this.tasks.update((tasks) => [task, ...tasks]);
    this.activeFilter.set('all');
    this.searchTerm.set('');
  }

  protected toggleTask(taskId: string): void {
    this.tasks.update((tasks) =>
      tasks.map((task) => (task.id === taskId ? { ...task, completed: !task.completed } : task)),
    );
  }

  protected removeTask(taskId: string): void {
    this.tasks.update((tasks) => tasks.filter((task) => task.id !== taskId));
  }

  protected clearCompleted(): void {
    this.tasks.update((tasks) => tasks.filter((task) => !task.completed));
  }

  protected setFilter(filter: TaskFilter): void {
    this.activeFilter.set(filter);
  }

  protected updateSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchTerm.set(input.value);
  }

  protected countForFilter(filter: TaskFilter): number {
    return this.tasks().filter((task) => this.matchesFilter(task, filter)).length;
  }

  private matchesFilter(task: Task, filter: TaskFilter): boolean {
    switch (filter) {
      case 'open':
        return !task.completed;
      case 'completed':
        return task.completed;
      case 'today':
        return this.isDueToday(task);
      case 'overdue':
        return this.isOverdue(task);
      default:
        return true;
    }
  }

  private isDueToday(task: Task): boolean {
    return isSameDay(normalizeDate(task.dueDate), new Date());
  }

  private isOverdue(task: Task): boolean {
    const today = normalizeDate(new Date().toISOString());
    return !task.completed && normalizeDate(task.dueDate).getTime() < today.getTime();
  }

  private loadTasks(): Task[] {
    if (!this.canUseStorage()) {
      return this.createStarterTasks();
    }

    const storedTasks = localStorage.getItem(this.storageKey);

    if (!storedTasks) {
      return this.createStarterTasks();
    }

    try {
      return JSON.parse(storedTasks) as Task[];
    } catch {
      return this.createStarterTasks();
    }
  }

  private saveTasks(tasks: Task[]): void {
    if (this.canUseStorage()) {
      localStorage.setItem(this.storageKey, JSON.stringify(tasks));
    }
  }

  private canUseStorage(): boolean {
    return typeof localStorage !== 'undefined';
  }

  private createStarterTasks(): Task[] {
    const now = new Date().toISOString();

    return [
      {
        id: 'starter-1',
        title: 'Revisar componentes Angular',
        description: 'Separar formulario, lista e resumo em partes reutilizaveis.',
        category: 'estudos',
        priority: 'alta',
        dueDate: addDays(0),
        completed: false,
        createdAt: now,
      },
      {
        id: 'starter-2',
        title: 'Enviar projeto final',
        description: 'Conferir build, responsividade e criterios da rubrica.',
        category: 'curso',
        priority: 'media',
        dueDate: addDays(2),
        completed: false,
        createdAt: now,
      },
      {
        id: 'starter-3',
        title: 'Testar filtros da lista',
        description: 'Confirmar busca, status e datas antes da entrega.',
        category: 'qualidade',
        priority: 'baixa',
        dueDate: addDays(-1),
        completed: true,
        createdAt: now,
      },
    ];
  }
}
