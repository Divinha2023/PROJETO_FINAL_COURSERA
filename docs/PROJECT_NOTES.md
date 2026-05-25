# Anotações Técnicas do Projeto

Este documento reúne observações de implementação para facilitar a avaliação do
projeto por professores e revisores.

## Visão geral

O projeto foi desenvolvido como uma aplicação Angular responsiva de gerenciamento
de tarefas. A tela inicial já apresenta dados de exemplo para que os avaliadores
consigam visualizar rapidamente os filtros, indicadores e estados da interface
sem precisar cadastrar itens manualmente.

## Arquitetura

A aplicação foi organizada em componentes standalone, mantendo responsabilidades
separadas:

- `App`: coordena o estado central, controla filtros, busca, estatísticas e
  persistência dos dados.
- `TaskForm`: contém o formulário reativo, as validações e a emissão do evento
  de criação de tarefa.
- `TaskList`: renderiza a lista de tarefas e emite eventos de conclusão,
  reabertura e remoção.
- `task.model.ts`: concentra tipos, contratos de dados e utilitários de data.
- `priority-label.pipe.ts`: demonstra a criação de um pipe customizado para
  transformar valores internos em textos amigáveis para o usuário.

## Decisões de implementação

- **Signals e `computed`** foram usados para manter estatísticas e filtros
  sincronizados com o estado da lista de tarefas.
- **Reactive Forms** foi escolhido para demonstrar validação, controle de estado
  do formulário e emissão segura de dados tipados.
- **`localStorage`** foi usado para persistência simples no navegador, sem
  necessidade de backend.
- **Dados iniciais** foram incluídos para demonstrar tarefas pendentes,
  concluídas e com prazo no dia atual.
- **CSS responsivo** foi separado por componente para manter a manutenção mais
  simples e respeitar o encapsulamento visual do Angular.

## Fluxo de dados

1. O usuário preenche o formulário em `TaskForm`.
2. Ao submeter, o componente valida os campos e emite `taskCreated`.
3. O componente `App` recebe o rascunho da tarefa, cria um identificador único e
   atualiza o signal `tasks`.
4. Os `computed` recalculam automaticamente estatísticas e lista filtrada.
5. Um `effect` salva a lista atualizada no `localStorage`.
6. `TaskList` recebe a lista final por `@Input` e emite eventos quando o usuário
   conclui, reabre ou remove uma tarefa.

## Recursos Angular demonstrados

- Componentes standalone.
- Inputs e outputs entre componentes.
- Formulários reativos.
- Signals, `computed` e `effect`.
- Interpolação e property binding.
- Event binding.
- Renderização condicional com `@if`.
- Renderização de listas com `@for`.
- Pipes nativos e pipe customizado.

## Pontos de responsividade

- Desktop: formulário e lista aparecem lado a lado, favorecendo produtividade.
- Tablet: as seções se reorganizam mantendo leitura e espaçamento adequados.
- Celular: os blocos passam a ocupar uma coluna, controles se expandem e botões
  ficam mais fáceis de tocar.

## Validação recomendada

Comandos sugeridos para conferência:

```bash
npm run build
npm test -- --watch=false
```

Também é recomendado abrir a aplicação em `http://localhost:4200/` e testar:

- cadastro de uma nova tarefa;
- busca por texto;
- filtros de status;
- conclusão e reabertura;
- remoção de tarefa;
- atualização do resumo de progresso.
