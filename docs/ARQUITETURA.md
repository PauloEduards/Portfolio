# Arquitetura do portfólio

Este documento explica como o site está organizado, como um arquivo `.mdx` vira
uma página e como adicionar conteúdo novo. Foi escrito para quem está
começando: se algum termo for novo, ele é explicado na primeira vez que
aparece.

## A ideia em uma frase

O site mostra **problemas** de desenvolvimento (ex.: idempotência) e os
**projetos** onde cada solução foi aplicada. Todo o conteúdo mora em arquivos
`.mdx` dentro de `content/`. O código só lê esses arquivos e monta as páginas.
Para publicar algo novo, você cria um arquivo; não precisa mexer em código.

> **Nome na tela × nome no código.** Para o visitante, essa parte do site se
> chama **"Soluções"** (nav, títulos e a seção "Soluções desenvolvidas" de cada
> projeto). No código, nas pastas e na URL ela continua se chamando
> `problemas`, porque cada arquivo descreve um problema e a solução dele.

## Mapa de pastas

```
app/                      Rotas do site (cada pasta com page.tsx vira uma URL)
  page.tsx                Home (/)
  problemas/page.tsx      Lista de problemas (/problemas)
  problemas/[slug]/       Página de um problema (/problemas/idempotencia)
  projetos/page.tsx       Lista de projetos (/projetos)
  projetos/[slug]/        Página de um projeto (/projetos/meu-projeto)
  sobre/page.tsx          Página "Sobre" (/sobre)
  sitemap.ts              Gera /sitemap.xml com todas as páginas
  layout.tsx              Moldura comum a todas as páginas (nav, fundo, fontes)

components/
  home/                   Seções da home (intro, projetos, mapa, contato)
  conteudo/               Peças usadas nas páginas de conteúdo (MDX, selo, tags, seção)
  problemas/              Card de problema e espaço da demonstração
  projetos/               Card de projeto
  about/, contact/        Peças da página "Sobre"
  layout/, shaders/, ui/  Nav, fundo animado e utilitários visuais do template

content/
  problemas/<slug>.mdx    Um arquivo por problema
  projetos/<slug>.mdx     Um arquivo por projeto
  _modelos/               Modelos comentados para copiar (o site ignora)

lib/
  content/                Camada de conteúdo: lê, valida e consulta os .mdx
  metadata.ts             Dados do site (nome, e-mail, links) e createMetadata
  config.ts, motion.tsx   Configurações do template

public/
  imagens/problemas/      Imagens de capa dos problemas
  imagens/projetos/       Imagens de capa dos projetos

docs/                     Esta documentação
```

**Slug** é o identificador de um item na URL, em letras minúsculas e com
hífens no lugar de espaços. O arquivo `content/problemas/idempotencia.mdx` tem
slug `idempotencia` e vira a página `/problemas/idempotencia`.

## O caminho de um arquivo .mdx até virar página

Um arquivo `.mdx` tem duas partes:

```mdx
---
slug: idempotencia          ← frontmatter: dados estruturados, em YAML
conceito: Idempotência
area: backend
...
---

## O problema ← corpo: texto em Markdown (MDX)

Uma requisição que muda algo...
```

**MDX** é Markdown com suporte a componentes React. Aqui usamos ele quase como
Markdown puro.

O caminho completo, durante o `npm run build`:

1. **Leitura** (`lib/content/leitor.ts`). A função `lerConteudo` lista os
   `.mdx` de `content/problemas` e `content/projetos` (pulando arquivos que
   começam com `_`) e usa a biblioteca **gray-matter** para separar o
   frontmatter do corpo. Nesse ponto os dados ainda não foram conferidos.

2. **Validação** (`lib/content/repositorio.ts` + `schemas.ts`). Cada
   frontmatter passa pelo **schema Zod** (a "regra" de como os dados devem ser).
   Se faltar um campo, se a área não for `backend`/`frontend`/`embarcados`/`infra`, se o
   resumo passar de 160 caracteres, etc., é lançado um `ErroDeConteudo` com o
   nome do arquivo e do campo. O slug também precisa ser igual ao nome do
   arquivo.

3. **Divisão em seções** (`lib/content/secoes.ts`). O corpo é cortado nos
   títulos `## ...`. Cada título precisa ser um dos nomes de seção conhecidos
   (ex.: `## Como resolvi`). Um título com erro de digitação também derruba o
   build, com a lista de títulos válidos na mensagem.

4. **Conferência das ligações**. Todo slug listado em `problemas:` de um
   projeto precisa existir em `content/problemas/`. Se não existir, o build
   falha com uma mensagem assim:

   ```
   Erro de conteúdo em content/projetos/meu-projeto.mdx:
   o problema "cache-distribuido" listado em "problemas" não existe em
   content/problemas/. Problemas disponíveis: idempotencia.
   ```

5. **Consulta** (`lib/content/index.ts`). As páginas chamam funções como
   `getProblema("idempotencia")` e recebem os dados já validados e tipados.

6. **Geração das páginas** (`app/problemas/[slug]/page.tsx`).
   `generateStaticParams` diz ao Next quais slugs existem; para cada um, o Next
   roda a página no build e salva o HTML pronto. `generateMetadata` monta o
   título e a descrição da aba/compartilhamento. Se alguém acessar um slug que
   não existe, `notFound()` mostra a página 404.

7. **Renderização do MDX** (`components/conteudo/mdx.tsx`). O texto de cada
   seção passa pelo `MDXRemote` do **next-mdx-remote**, que transforma Markdown
   em HTML com as classes do site.

Como tudo isso roda no build, o visitante recebe só HTML estático: rápido e
sem banco de dados. E se algum arquivo estiver errado, o build falha antes de
publicar um site quebrado.

## As funções de `lib/content`

Todas devolvem listas ordenadas da **mais recente para a mais antiga** (pelo
campo `data`).

| Função                                 | O que faz                                                                           |
| -------------------------------------- | ----------------------------------------------------------------------------------- |
| `getProblemas()`                       | Todos os problemas.                                                                 |
| `getProblema(slug)`                    | Um problema pelo slug, ou `undefined` se não existir.                               |
| `getProblemasPorArea(area)`            | Só os problemas de uma área (`"backend"`, `"frontend"`, `"embarcados"`, `"infra"`). |
| `getProjetos()`                        | Todos os projetos.                                                                  |
| `getProjeto(slug)`                     | Um projeto pelo slug, ou `undefined`.                                               |
| `getProjetosQueResolvem(slugProblema)` | Projetos que listam esse problema (sentido problema → projetos).                    |
| `getProblemasDoProjeto(projeto)`       | Problemas que o projeto resolve (sentido projeto → problemas).                      |

### A relação N:N

Um problema pode aparecer em vários projetos, e um projeto pode resolver vários
problemas. Isso é uma relação **N:N** (muitos para muitos), igual a tags num
blog. A ligação é guardada **só de um lado**: no campo `problemas:` do
projeto. As duas últimas funções da tabela leem essa mesma lista nos dois
sentidos, então nunca há duas informações que podem discordar.

### Por que existem dois arquivos (`index.ts` e `repositorio.ts`)

- `repositorio.ts` tem a função `criarRepositorio(conteudo)`. Ela recebe o
  conteúdo já lido, valida e devolve as consultas. **Não acessa o disco**:
  dada a mesma entrada, devolve sempre a mesma saída (uma função "pura"). Por
  isso os testes conseguem montar conteúdo de mentira e testar tudo sem criar
  arquivos.
- `index.ts` é a porta de entrada das páginas. Ele lê os arquivos de verdade e
  repassa as perguntas ao repositório. Em produção lê uma vez só; em
  desenvolvimento lê de novo a cada chamada, para você ver suas edições ao
  recarregar a página.

## Por que Zod

O frontmatter é texto escrito à mão. O TypeScript só confere o código, não o
conteúdo de um arquivo YAML. Sem validação, um `status: resolvdo` (com erro de
digitação) passaria despercebido e a página mostraria algo errado.

O **Zod** confere os dados **enquanto o programa roda** (no build) e, de bônus,
gera o tipo TypeScript a partir da mesma regra:

```ts
export const problemaSchema = z.strictObject({ slug: ..., area: z.enum(AREAS), ... });
export type FrontmatterProblema = z.infer<typeof problemaSchema>;
```

Assim a regra existe num lugar só. Se você adicionar um campo no schema, o
tipo muda junto e o TypeScript aponta todo lugar que precisa ser ajustado.
`strictObject` também recusa campos desconhecidos, o que pega erros como
`stauts:` no lugar de `status:`.

## Por que Server Components

No Next.js (App Router), todo componente é um **Server Component** por padrão:
ele roda no servidor (aqui, no build) e o navegador recebe só o HTML. Isso é
ideal para este site porque:

- ler arquivos com `fs` só é possível no servidor;
- o MDX é compilado no build, e o navegador não baixa o compilador;
- menos JavaScript enviado = página mais rápida.

Um componente só precisa de `"use client"` quando tem **interatividade no
navegador**: estado (`useState`), efeitos (`useEffect`), eventos de clique,
animações. As peças novas criadas para o conteúdo são todas Server Components.
Os componentes client que existem vieram do template: a nav (troca de tema e
animação da pílula), `FadeIn` (animação de entrada), o botão de copiar e-mail e
as peças animadas da página "Sobre". Uma futura demo interativa em
`/problemas/[slug]` também precisará de `"use client"` (veja
`components/problemas/demonstracao.tsx`).

## Imagens

Problemas e projetos podem ter uma imagem de capa (opcional). Ela aparece no
card, no topo da página e na prévia quando alguém compartilha o link.

1. Salve o arquivo em `public/imagens/projetos/` (ou `public/imagens/problemas/`).
   Formatos aceitos: `.png`, `.jpg`, `.jpeg`, `.webp`, `.avif`, `.gif`, `.svg`.
2. No frontmatter, coloque o caminho **a partir de `public/`** e uma descrição:

   ```yaml
   imagem:
     src: /imagens/projetos/bebedouro-inteligente.jpg
     alt: Bebedouro montado na bancada, com um copo embaixo da saída de água.
   ```

O `alt` é o texto que leitores de tela falam no lugar da imagem, então ele
descreve o que aparece nela (não repita só o título). Ele é obrigatório.

A imagem é recortada para caber no formato do card (16:10) e da página (16:9),
então prefira imagens na horizontal. Se o arquivo não existir em `public/`, o
build falha dizendo qual `.mdx` aponta para qual caminho.

O componente que desenha a imagem é `components/conteudo/imagem-capa.tsx`. Ele
usa o `<Image>` do Next, que gera versões menores da imagem para cada tamanho de
tela automaticamente.

## Passo a passo: adicionar um problema novo

1. Copie `content/_modelos/problema.mdx` para
   `content/problemas/<slug>.mdx`. Ex.: `content/problemas/race-condition.mdx`.
2. No frontmatter, preencha:
   - `slug`: igual ao nome do arquivo (`race-condition`);
   - `conceito`: nome que aparece no site (`Race condition`);
   - `area`: `backend`, `frontend`, `embarcados` ou `infra`;
   - `resumo`: uma frase de até 160 caracteres;
   - `status`: `estudando` ou `resolvido`;
   - `data`: `AAAA-MM-DD`;
   - `imagem` (opcional): veja "Imagens" abaixo.
3. Escreva o texto embaixo de cada título: `## O problema`,
   `## Por que acontece`, `## Como resolvi`, `## O que aprendi`. Seção sem texto
   aparece como "Em construção."
4. Rode `npm run dev` e abra `http://localhost:3000/problemas/<slug>`.
5. Rode `npm test` e `npm run build` para conferir que está tudo válido.

O problema aparece sozinho na lista `/problemas`, no mapa da home e no
`sitemap.xml`.

## Passo a passo: adicionar um projeto novo

1. Copie `content/_modelos/projeto.mdx` para `content/projetos/<slug>.mdx`.
2. No frontmatter, preencha `slug`, `titulo`, `resumo`, `status`
   (`concluido`, `em-andamento` ou `planejado`), `data` e:
   - `problemas`: lista de slugs que **já existem** em `content/problemas/`;
   - `stack`: lista de tecnologias (pode ser `[]` enquanto está planejado);
   - `repo` e `demo`: opcionais, URLs completas. Apague a linha se não tiver;
   - `imagem` (opcional): veja "Imagens" abaixo.
3. Escreva as seções: `## Stack e por quê`, `## Decisões técnicas`,
   `## O que deu errado`, `## Como usei IA`, `## Próximos passos`.
4. Rode `npm run dev` e abra `http://localhost:3000/projetos/<slug>`.
5. Rode `npm test` e `npm run build`.

O projeto aparece na lista `/projetos`, na home, no `sitemap.xml` e na seção
"Onde apliquei" de cada problema listado.

## Comandos

| Comando             | O que faz                                        |
| ------------------- | ------------------------------------------------ |
| `npm run dev`       | Servidor local em http://localhost:3000          |
| `npm run format`    | Formata o código com Prettier                    |
| `npm run lint`      | Procura problemas no código com ESLint           |
| `npm run typecheck` | Confere os tipos com TypeScript                  |
| `npm test`          | Roda os testes da camada de conteúdo (Vitest)    |
| `npm run build`     | Gera o site de produção e valida todo o conteúdo |
