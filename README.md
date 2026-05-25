# Task Manager Angular

Aplicação web responsiva desenvolvida em Angular para o exercício final **Build a
Responsive Web Application using Angular**. O projeto apresenta um gerenciador de
tarefas com formulário reativo, filtros, atualização dinâmica da interface,
persistência local e organização em componentes reutilizáveis.

## Objetivo do projeto

O objetivo desta aplicação é demonstrar, de forma prática, o uso dos principais
recursos do Angular em uma interface funcional e adaptável a diferentes tamanhos
de tela. A aplicação permite cadastrar, visualizar, filtrar, concluir, reabrir e
remover tarefas, mantendo os dados salvos no navegador por meio do `localStorage`.

## Funcionalidades implementadas

- Cadastro de tarefas com título, descrição, categoria, prioridade e prazo.
- Validação de formulário com campos obrigatórios e mensagens de erro.
- Listagem dinâmica das tarefas cadastradas.
- Marcação de tarefas como concluídas ou pendentes.
- Remoção individual de tarefas.
- Limpeza de tarefas já concluídas.
- Busca por título, descrição ou categoria.
- Filtros por todas, pendentes, concluídas, tarefas de hoje e atrasadas.
- Indicadores de resumo com total, pendentes, tarefas de hoje, atrasadas e
  percentual de progresso.
- Dados iniciais para facilitar a avaliação logo ao abrir o projeto.
- Persistência automática no `localStorage`.
- Layout responsivo para desktop, tablet e celular.

## Tecnologias e conceitos utilizados

- **Angular 21** com componentes standalone.
- **TypeScript** para tipagem e organização da lógica.
- **Reactive Forms** para criação e validação do formulário.
- **Signals** e `computed` para estado reativo e atualização automática da tela.
- **Data binding** por interpolação, property binding e event binding.
- **Diretivas de template** com `@if` e `@for`.
- **Pipes nativos** (`percent`, `date` e `titlecase`).
- **Pipe customizado** (`priorityLabel`) para formatar prioridades.
- **CSS responsivo** com Grid, Flexbox e media queries.
- **Vitest/Angular Test Runner** para testes unitários básicos.

## Estrutura principal

```text
src/
  app/
    components/
      task-form/      Formulário reativo para criação de tarefas
      task-list/      Lista, status, ações e mensagens de estado vazio
    models/
      task.model.ts   Tipos e funções utilitárias de data
    pipes/
      priority-label.pipe.ts
    app.ts            Estado central, filtros, estatísticas e persistência
    app.html          Estrutura da tela principal
    app.css           Layout responsivo da aplicação
```

## Relação com os critérios de avaliação

| Critério                                     | Implementação no projeto                                                                                         |
| -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Interface visual atrativa e fácil de navegar | Layout com área de resumo, formulário e quadro de tarefas organizados em seções claras.                          |
| Responsividade                               | Uso de CSS Grid, Flexbox e media queries para adaptação em diferentes larguras de tela.                          |
| Componentes necessários                      | Separação em `App`, `TaskForm` e `TaskList`, com responsabilidades definidas.                                    |
| Funcionalidades do formulário                | Formulário reativo com validação, mensagens de erro e emissão de tarefa para o componente principal.             |
| Data binding                                 | Uso de interpolação, `[value]`, `[class]`, `[disabled]`, `[style.width.%]` e eventos como `(click)` e `(input)`. |
| Atualização dinâmica                         | Signals e `computed` recalculam filtros, estatísticas e progresso automaticamente.                               |
| Diretivas                                    | Uso de `@if` para estados condicionais e `@for` para renderização de listas.                                     |
| Organização do código                        | Modelos, pipe customizado e componentes separados por responsabilidade.                                          |

## Como executar

Instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm start
```

Acesse no navegador:

```text
http://localhost:4200/
```

## Build

Para gerar a versão de produção:

```bash
npm run build
```

Os arquivos compilados serão gerados em:

```text
dist/task-manager-angular
```

## Testes

Para executar os testes unitários:

```bash
npm test -- --watch=false
```

Os testes verificam a criação da aplicação, a renderização do título principal e
o cadastro de uma tarefa pelo formulário.

## Observações para avaliação

Além deste README, o arquivo [docs/PROJECT_NOTES.md](docs/PROJECT_NOTES.md)
contém anotações técnicas sobre arquitetura, decisões de implementação e pontos
do código relevantes para revisão.
