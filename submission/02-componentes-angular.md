# Entrega 2 - Componentes Angular

## Título do projeto

Task Manager Angular - Aplicação Responsiva de Gerenciamento de Tarefas

## Link do projeto no GitHub

https://github.com/Divinha2023/PROJETO_FINAL_COURSERA

## Descrição

Este projeto implementa uma aplicação Angular organizada em componentes
standalone. A lógica foi separada em responsabilidades claras para demonstrar
componentização, formulários reativos, data binding, diretivas, pipes e estado
reativo com signals.

## Componentes implementados

### `App`

Arquivo: `src/app/app.ts`

Responsável por:

- manter a lista central de tarefas;
- controlar filtros e busca;
- calcular estatísticas com `computed`;
- persistir dados com `effect` e `localStorage`;
- receber eventos dos componentes filhos.

### `TaskForm`

Arquivos:

- `src/app/components/task-form/task-form.ts`
- `src/app/components/task-form/task-form.html`
- `src/app/components/task-form/task-form.css`

Responsável por:

- criar o formulário reativo;
- validar título, descrição, categoria, prioridade e prazo;
- emitir uma nova tarefa para o componente principal por meio de `@Output`.

### `TaskList`

Arquivos:

- `src/app/components/task-list/task-list.ts`
- `src/app/components/task-list/task-list.html`
- `src/app/components/task-list/task-list.css`

Responsável por:

- receber tarefas via `@Input`;
- exibir tarefas filtradas;
- emitir eventos de conclusão, reabertura e remoção por meio de `@Output`;
- aplicar pipes para data, categoria e prioridade.

## Outros arquivos Angular importantes

- `src/app/models/task.model.ts`: tipos do domínio e funções utilitárias de
  data.
- `src/app/pipes/priority-label.pipe.ts`: pipe customizado para exibir a
  prioridade de forma amigável.
- `src/app/app.spec.ts`: testes unitários básicos.

## Conceitos Angular demonstrados

- Componentes standalone.
- `@Input` e `@Output`.
- `ReactiveFormsModule`.
- `FormBuilder` e `Validators`.
- Signals, `computed` e `effect`.
- Interpolação, property binding e event binding.
- Diretivas `@if` e `@for`.
- Pipes nativos e pipe customizado.
- Testes unitários com o runner do Angular.

## Comandos de validação

```bash
npm run build
npm test -- --watch=false
```

## Observação para avaliação

O projeto completo está disponível no repositório informado acima. Este arquivo
foi preparado especificamente para o item "Implementar componentes Angular para a
aplicação web" da página de envio.
