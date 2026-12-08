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

```
pnpm install
pnpm start        # ng serve
pnpm build        # ng build
pnpm test         # ng test

```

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

---

## Padrões de Código e Estilo

* Formatação (Prettier): `printWidth: 80`, `semi: true`, `singleQuote: true`. Sempre manter o código formatado conforme o `.prettierrc`.
* Tipagem estrita: Evitar `any` sempre que possível; tipar entradas, saídas, filtros, respostas e genéricos de forma explícita.
* Nomenclatura:
* Componentes terminam com `Component` na classe (ex.: `UserListComponent`) e usam kebab-case nos arquivos (`user-list.component.ts`).
* Constantes de domínio são objetos imutáveis com `as const` (ex.: `USER_CONSTANTS`).
* Utilitários puros ficam em `*.util.ts` (ex.: `isNotBlank` em `@core/utils/string.util.ts`).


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

---

## Performance e Boas Práticas

* Change Detection e reatividade: Evitar trabalho pesado em templates ou getters executados a cada ciclo de verificação; usar reatividade limpa e estruturas de dados imutáveis.
* Lazy loading: Carregar módulos e rotas de funcionalidades sob demanda (`loadComponent` / `loadChildren`) para reduzir o bundle inicial.
* Assets e scripts: Avaliar o impacto de bibliotecas externas e scripts globais no tamanho do bundle (`angular.json`), importando apenas o necessário quando houver alternativa modular.
* Testes: Criar e manter testes unitários (`*.spec.ts`) com Vitest para serviços, utilitários e comportamentos críticos dos componentes.

---

## Diretrizes para Agentes ao Alterar o Código

1. Respeitar o escopo: Alterar apenas os arquivos necessários para a tarefa solicitada, mantendo a consistência com os módulos vizinhos.
2. Não introduzir duplicação: Antes de criar nova lógica HTTP, paginação, rotas ou formatação, verificar se já existe abstração em `@core` ou `@shared`.
3. Preservar convenções do projeto: Usar path aliases, sufixo `Component`, `as const` em constantes, `pnpm` nos comandos e regras do `.prettierrc` (`80` colunas, `;`, aspas simples).
4. Validar alterações: Revisar tipagem TypeScript, imports não utilizados, quebras de contrato com modelos/serviços e impacto nos testes.

---

## Arquivos e Pastas Ignorados

Não leia, modifique ou indexe os seguintes caminhos ao analisar o projeto:

* `node_modules/`
* `.angular/`
* `dist/`
* `pnpm-lock.yaml`
* `public/assets/scss/` (arquivos base de tema de terceiros)
