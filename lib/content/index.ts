/**
 * Porta de entrada do conteúdo do site. As páginas importam daqui:
 *
 *   import { getProblemas } from "@/lib/content";
 *
 * Estas funções leem os .mdx de content/ e repassam a pergunta para o
 * repositório (veja repositorio.ts), que é onde a lógica de verdade mora.
 *
 * Só funciona no servidor (usa o sistema de arquivos). Por isso só pode ser
 * importado por Server Components, generateStaticParams, sitemap etc.
 */
import type { Area } from "./schemas";
import { imagemExisteEmPublic, lerConteudo } from "./leitor";
import {
  criarRepositorio,
  type Problema,
  type Projeto,
  type Repositorio,
} from "./repositorio";

const OPCOES = { imagemExiste: imagemExisteEmPublic };

let repositorioEmCache: Repositorio | undefined;

/**
 * Em produção (build), lê os arquivos uma vez só e reaproveita. Em
 * desenvolvimento, lê de novo a cada chamada para que uma edição no .mdx
 * apareça ao recarregar a página.
 */
function repositorio(): Repositorio {
  if (process.env.NODE_ENV !== "production") {
    return criarRepositorio(lerConteudo(), OPCOES);
  }
  repositorioEmCache ??= criarRepositorio(lerConteudo(), OPCOES);
  return repositorioEmCache;
}

/** Todos os problemas, do mais recente para o mais antigo. */
export function getProblemas(): Problema[] {
  return repositorio().getProblemas();
}

/** Um problema pelo slug, ou `undefined` se não existir. */
export function getProblema(slug: string): Problema | undefined {
  return repositorio().getProblema(slug);
}

/** Problemas de uma área ("backend", "frontend", "embarcados" ou "infra"). */
export function getProblemasPorArea(area: Area): Problema[] {
  return repositorio().getProblemasPorArea(area);
}

/** Todos os projetos, do mais recente para o mais antigo. */
export function getProjetos(): Projeto[] {
  return repositorio().getProjetos();
}

/** Um projeto pelo slug, ou `undefined` se não existir. */
export function getProjeto(slug: string): Projeto | undefined {
  return repositorio().getProjeto(slug);
}

/** Projetos que listam este problema em `problemas:` (problema → projetos). */
export function getProjetosQueResolvem(slugProblema: string): Projeto[] {
  return repositorio().getProjetosQueResolvem(slugProblema);
}

/** Problemas que um projeto resolve (projeto → problemas). */
export function getProblemasDoProjeto(projeto: Projeto): Problema[] {
  return repositorio().getProblemasDoProjeto(projeto);
}

export { ErroDeConteudo } from "./erros";
export type { Problema, Projeto } from "./repositorio";
export * from "./schemas";
export * from "./secoes";
export * from "./rotulos";
