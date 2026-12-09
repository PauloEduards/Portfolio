import { z } from "zod";

// Mensagens de erro do Zod em português (ex.: "Esperado string, recebido number").
z.config(z.locales.pt());

/**
 * Listas de valores permitidos. Elas viram tipos (`Area`, `StatusProblema`...)
 * e também são usadas para montar a interface, por exemplo para agrupar os
 * problemas por área na ordem definida aqui.
 */
export const AREAS = ["backend", "frontend", "infra"] as const;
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

export const problemaSchema = z.strictObject({
  slug: slugSchema,
  conceito: textoObrigatorio,
  area: z.enum(AREAS),
  resumo: textoObrigatorio.max(160),
  status: z.enum(STATUS_PROBLEMA),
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
  data: dataSchema,
});

// Os tipos saem dos schemas: se o schema mudar, o tipo muda junto.
export type Area = (typeof AREAS)[number];
export type StatusProblema = (typeof STATUS_PROBLEMA)[number];
export type StatusProjeto = (typeof STATUS_PROJETO)[number];
export type FrontmatterProblema = z.infer<typeof problemaSchema>;
export type FrontmatterProjeto = z.infer<typeof projetoSchema>;
