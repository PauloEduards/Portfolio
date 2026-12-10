import { z } from "zod";

// Mensagens de erro do Zod em português (ex.: "Esperado string, recebido number").
z.config(z.locales.pt());

/**
 * Listas de valores permitidos. Elas viram tipos (`Area`, `StatusProblema`...)
 * e também são usadas para montar a interface, por exemplo para agrupar os
 * problemas por área na ordem definida aqui.
 */
export const AREAS = ["backend", "frontend", "embarcados", "infra"] as const;
export const STATUS_PROBLEMA = ["resolvido", "estudando"] as const;
export const STATUS_PROJETO = [
  "concluido",
  "em-andamento",
  "planejado",
] as const;

/** Slug em kebab-case: letras minúsculas, números e hífens (ex.: "idempotencia"). */
const slugSchema = z
  .string()
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    'use apenas letras minúsculas, números e hífens (ex.: "cache-de-sessao")'
  );

/**
 * Aceita `data: 2026-12-09` (o YAML já entrega um Date) ou `data: "2026-12-09"`
 * (string) e sempre devolve um Date.
 */
const dataSchema = z.coerce.date();

const textoObrigatorio = z.string().trim().min(1);

/**
 * Imagem opcional de um problema ou projeto. O arquivo fica em public/ e o
 * `src` é o caminho a partir de public/, começando com "/".
 * Ex.: public/imagens/projetos/bebedouro.jpg → src: /imagens/projetos/bebedouro.jpg
 *
 * `alt` descreve a imagem para quem usa leitor de tela (e aparece se a imagem
 * não carregar). É obrigatório.
 */
export const imagemSchema = z.strictObject({
  src: z.string().regex(
    // Começa com "/" (não "//"), não tem ".." (não pode sair de public/)
    // e termina numa extensão de imagem.
    /^\/(?!\/)(?!.*\.\.)[^?#\s]+\.(?:png|jpe?g|webp|avif|gif|svg)$/i,
    'use um caminho de arquivo dentro de public/, começando com "/" e terminando em .png, .jpg, .jpeg, .webp, .avif, .gif ou .svg (ex.: "/imagens/projetos/meu-projeto.jpg")'
  ),
  alt: textoObrigatorio,
});

export const problemaSchema = z.strictObject({
  slug: slugSchema,
  conceito: textoObrigatorio,
  area: z.enum(AREAS),
  resumo: textoObrigatorio.max(160),
  status: z.enum(STATUS_PROBLEMA),
  imagem: imagemSchema.optional(),
  data: dataSchema,
});

export const projetoSchema = z.strictObject({
  slug: slugSchema,
  titulo: textoObrigatorio,
  resumo: textoObrigatorio,
  problemas: z.array(slugSchema).min(1),
  // Pode ser uma lista vazia ([]) enquanto o projeto está só planejado.
  stack: z.array(textoObrigatorio),
  status: z.enum(STATUS_PROJETO),
  repo: z.url().optional(),
  demo: z.url().optional(),
  imagem: imagemSchema.optional(),
  data: dataSchema,
});

// Os tipos saem dos schemas: se o schema mudar, o tipo muda junto.
export type Area = (typeof AREAS)[number];
export type StatusProblema = (typeof STATUS_PROBLEMA)[number];
export type StatusProjeto = (typeof STATUS_PROJETO)[number];
export type Imagem = z.infer<typeof imagemSchema>;
export type FrontmatterProblema = z.infer<typeof problemaSchema>;
export type FrontmatterProjeto = z.infer<typeof projetoSchema>;
