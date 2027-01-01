# AGENTS.md — base-web

## Visão Geral do Projeto

O base-web é a base frontend em Angular 22 e TypeScript 6, estruturada para manter consistência arquitetural, reaproveitamento de código, alta componentização e boa performance. O gerenciamento de pacotes utiliza `pnpm`, os estilos utilizam SCSS e Tailwind CSS, e os testes unitários rodam com Vitest via Angular CLI.

---

## Stack e Comandos Principais

* Framework / Linguagem: Angular 22 (`standalone` por padrão), TypeScript 6, RxJS
* Estilos: SCSS, Tailwind CSS (`@frostui/tailwindcss`, `preline`), `public/assets/scss`
* Testes: Vitest (`@angular/build:unit-test`)
* Gerenciador de pacotes: `pnpm` (utilizar sempre `pnpm` em vez de `npm` ou `yarn`)

Comandos padrão:

pnpm install pnpm start # ng serve pnpm build # ng build pnpm test # ng test


---

## Estrutura de Pastas e Path Aliases

Utilize sempre os aliases configurados no `tsconfig.json` em vez de caminhos relativos longos (`../../../`):

* `@app/*` -> `./src/app/*`
* `@core/*` -> `./src/app/core/*` (serviços base, modelos compartilhados como `Page<T>`, utilitários como `isNotBlank`, constantes globais, factory de rotas CRUD)
* `@shared/*` -> `./src/app/shared/*` (componentes, diretivas e pipes visuais reutilizáveis entre módulos)
* `@modules/*` -> `./src/app/modules/*` (módulos de domínio/negócio, ex.: `setting/company`, `setting/profile`, `setting/user`)
* `@layouts/*` -> `./src/app/layouts/*` (estruturas de layout da aplicação)

### Convenção Dentro de Cada Módulo de Domínio

Cada módulo em `@modules/<contexto>/<entidade>` deve seguir uma organização previsível:

* `<entidade>.routes.ts`: define as rotas usando `createCrudRoutes` quando aplicável
* `constants/<entidade>.constants.ts`: constantes estáticas do domínio (`as const`, sem decoradores Angular)
* `models/`: contratos de dados (`*.request.ts`, `*.response.ts`, `*.filter.ts`, `*-list.response.ts`)
* `services/`: serviços do domínio estendendo `BaseService` / `BaseReadService` quando aplicável (`*.service.ts`, `*.service.spec.ts`)
* `<entidade>-list/`, `<entidade>-filter/`, `<entidade>-form/`: componentes standalone divididos por responsabilidade

### Convenção Dentro de `@core` e `@layouts`

* `models/*.model.ts`: contratos, tipos e interfaces (ex.: `@core/models/theme.model.ts`, `@layouts/components/topbar/models/topbar.model.ts`).
* `constants/*.constants.ts`: constantes imutáveis com `as const`, chaves de storage, seletores, nomes de atributos/parâmetros, breakpoints, dados simulados e configurações padrão (ex.: `@core/constants/theme.constants.ts`, `@layouts/components/topbar/constants/topbar.constants.ts`).
* `services/*.service.ts`: serviços focados em estado, regras de negócio e chamadas HTTP, sem acumular interfaces/tipos ou literais mágicos que pertençam a `models/` ou `constants/`.
* `utils/*.util.ts`: funções puras e reutilizáveis.
* `*.component.ts`: focados apenas em apresentação, interação de UI e orquestração de estado local/serviços, sem declarar tipos, mocks ou constantes inline.

---

## Padrões de Código e Estilo

* Formatação (Prettier): `printWidth: 80`, `semi: true`, `singleQuote: true`. Sempre manter o código formatado conforme o `.prettierrc`.
* Tipagem estrita: Evitar `any` sempre que possível; tipar entradas, saídas, filtros, respostas e genéricos de forma explícita.
* Nomenclatura:
  * Componentes terminam com `Component` na classe (ex.: `UserListComponent`) e usam kebab-case nos arquivos (`user-list.component.ts`).
  * Constantes de domínio são objetos imutáveis com `as const` (ex.: `USER_CONSTANTS`).
  * Utilitários puros ficam em `*.util.ts` (ex.: `isNotBlank` em `@core/utils/string.util.ts`).
* Separação estrita de responsabilidades por arquivo (`model`, `constants`, `service`, `component`):
  * **Models (`models/`):** tipos, interfaces e contratos de dados.
  * **Constants (`constants/`):** valores fixos, configurações padrão, chaves de `localStorage`, atributos `data-*`, breakpoints, seletores, mensagens e mocks (`as const`). Não extrair nomes nativos de APIs do navegador/Angular (como `'div'`, `'click'`, `'root'`).
  * **Services (`services/`):** estado compartilhado, regras de negócio, integração com APIs e efeitos colaterais (DOM/storage).
  * **Components (`*.component.ts`):** apenas estado de UI, bindings de template e delegação de ações para serviços.
* Métodos coesos e nomes descritivos:
  * Manter métodos e funções curtos e com responsabilidade única, evitando métodos grandes que acumulam múltiplas tarefas.
  * Quebrar lógicas extensas ou etapas distintas em métodos auxiliares privados bem nomeados, deixando o fluxo principal fácil de ler.
  * Usar nomes claros e autoexplicativos que indiquem exatamente a ação executada (ex.: `applyConfig`, `closeMobileSidenav`, `buildHttpParams`).
* Reaproveitamento e zero duplicação:
  * Reaproveitar `BaseReadService` / `BaseService` para operações HTTP comuns e montagem de `HttpParams`.
  * Reaproveitar `createCrudRoutes` para rotas CRUD padronizadas (`''`, `'novo'`, `':id/editar'`, `':id'`).
  * Extrair lógicas repetidas de filtro, paginação ou validação para funções/métodos auxiliares em `@core`.

---

## Componentização e Arquitetura Angular 22

* Componentes Standalone: Todos os componentes devem ser standalone, declarando explicitamente apenas o que utilizam em `imports`.
* Separação de responsabilidades:
  * Separar filtros (`*-filter`), listagens (`*-list`) e formulários (`*-form`) em componentes focados, evitando componentes monolíticos.
  * Extrair elementos visuais repetitivos (tabelas, badges, ações, campos de formulário, estados vazios) para `@shared`.
* Injeção de dependências: Preferir `inject()` nos serviços e componentes em vez de injeção excessiva via construtor, repassando dependências necessárias à classe base via `super(...)` quando houver herança.
* Comunicação e estado: Manter o estado local nos componentes o mais simples e previsível possível, evitando subscrições manuais desnecessárias e vazamentos de memória.

### Quando e Onde Criar Componentes

* **Quando criar um novo componente:**
  * Quando um bloco visual/interativo se repete em 2 ou mais telas/módulos.
  * Quando um template ou componente começa a acumular múltiplas responsabilidades distintas (ex.: filtro, tabela, modal, cabeçalho de seção), dificultando a leitura e manutenção.
* **Onde criar:**
  * `@shared/components/`: componentes visuais reutilizáveis entre múltiplos módulos, sem acoplamento a regras de negócio específicas (ex.: tabelas, badges, botões de ação, campos de formulário, estados vazios, modais genéricos).
  * `@layouts/components/`: componentes estruturais da casca global da aplicação (ex.: `topbar`, `sidenav`, `footer`).
  * `@modules/<contexto>/<entidade>/`: componentes específicos daquele domínio (`<entidade>-list`, `<entidade>-filter`, `<entidade>-form` ou subcomponentes usados apenas naquela funcionalidade).

### Utilitários do Sistema (`@core/utils`)

* **Quando criar:** sempre que houver lógica pura, sem estado e sem dependência de APIs do Angular/DI (ex.: manipulação de strings, datas, números, máscaras, formatação, validações reutilizáveis).
* **Como organizar:** agrupar por assunto em `@core/utils/<assunto>.util.ts` (ex.: `string.util.ts`, `date.util.ts`) com funções nomeadas e exportadas diretamente (`export function ...`), acompanhadas de testes unitários (`*.util.spec.ts`).
* **Como usar:** antes de escrever validações ou formatações inline (como checar string vazia/em branco), verificar se já existe utilitário em `@core/utils` e importar via path alias (ex.: `import { isNotBlank } from '@core/utils/string.util';`). Não colocar lógica de negócio ou chamadas HTTP em `utils/`.

---

## Performance e Boas Práticas

* Change Detection e reatividade: Evitar trabalho pesado em templates ou getters executados a cada ciclo de verificação; usar reatividade limpa e estruturas de dados imutáveis.
* Lazy loading: Carregar módulos e rotas de funcionalidades sob demanda (`loadComponent` / `loadChildren`) para reduzir o bundle inicial.
* Assets e scripts: Avaliar o impacto de bibliotecas externas e scripts globais no tamanho do bundle (`angular.json`), importando apenas o necessário quando houver alternativa modular.
* Testes: Criar e manter testes unitários (`*.spec.ts`) com Vitest para serviços, utilitários e comportamentos críticos dos componentes.

---

## Diretrizes para Agentes ao Alterar o Código

1. Respeitar o escopo: Alterar apenas os arquivos necessários para a tarefa solicitada, mantendo a consistência com os módulos vizinhos.
2. Não introduzir duplicação: Antes de criar nova lógica HTTP, paginação, rotas, formatação ou elementos de UI (`input`, `select`, `label`, `button`, `table`), verificar se já existe abstração em `@core` ou componente em `@shared/components/` e reutilizá-lo obrigatoriamente.
3. Preservar convenções do projeto: Usar path aliases, sufixo `Component`, `as const` em constantes, `pnpm` nos comandos e regras do `.prettierrc` (`80` colunas, `;`, aspas simples).
4. Validar alterações: Revisar tipagem TypeScript, imports não utilizados, quebras de contrato com modelos/serviços e impacto nos testes.
5. Garantir compatibilidade Light/Dark: Toda alteração de template/estilo deve incluir classes `dark:*` equivalentes, preservando contraste e consistência visual nos dois temas.

---

## Arquivos e Pastas Ignorados

Não leia, modifique ou indexe os seguintes caminhos ao analisar o projeto:

* `node_modules/`
* `.angular/`
* `dist/`
* `pnpm-lock.yaml`
* `public/assets/scss/` (arquivos base de tema de terceiros)

### Uso Obrigatório de Componentes Compartilhados (`@shared`)

Antes de escrever elementos HTML nativos (`<input>`, `<select>`, `<textarea>`, `<label>`, `<button>`, `<table>`), **verificar sempre se já existe componente em `@shared/components/`** e reutilizá-lo:

* **Formulários e filtros (`*-form`, `*-filter`):** utilizar obrigatoriamente os componentes de `@shared/components/form/` (`app-form-input`, `app-form-select`, `app-form-checkbox`, `app-form-radio`, `app-form-switch`, `app-form-textarea`) em vez de `<label>` + `<input>`/`<select>`/`<textarea>` puros. Caso falte algum tipo de campo reutilizável, criá-lo primeiro em `@shared/components/form/` implementando `ControlValueAccessor`.
* **Botões e ações:** utilizar `app-button` (`@shared/components/button`) e `app-dropdown-button` (`@shared/components/dropdown-button`) em vez de estilizar `<button>` manualmente em telas de domínio.
* **Listagens (`*-list`):** utilizar os componentes de `@shared/components/table/` (`app-data-table`, `app-table-search`, `app-table-active-filters`, `app-table-pagination`).
* **Exceção:** elementos nativos são permitidos **dentro** dos próprios componentes de `@shared` quando encapsulam controles internos com layout específico (ex.: o input com ícone do `TableSearchComponent` ou o select compacto inline do `TablePaginationComponent`).

### Suporte Obrigatório a Tema Claro e Escuro (Light / Dark Mode)

Todo componente, tela ou elemento visual criado ou alterado deve funcionar corretamente nos **modos claro e escuro** do sistema:

* **Sempre parear classes Tailwind com `dark:*`** para fundos (`bg-*` / `dark:bg-*`), textos (`text-*` / `dark:text-*`), bordas (`border-*` / `dark:border-*`), divisores (`divide-*` / `dark:divide-*`) e estados de interação (`hover:*` / `dark:hover:*`).
* **Evitar cores fixas que quebrem o contraste no modo escuro** (ex.: nunca usar `text-gray-800` ou `bg-white` sem seu equivalente `dark:text-gray-200` / `dark:bg-gray-800`).
* **Validar legibilidade** de labels, placeholders, ícones, badges, dropdowns, tabelas e mensagens de erro nos dois temas.
