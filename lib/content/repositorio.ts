import type { z } from "zod";

import { ErroDeConteudo } from "./erros";
import type { ArquivoBruto, ConteudoBruto } from "./leitor";
import {
  problemaSchema,
  projetoSchema,
  type Area,
  type FrontmatterProblema,
  type FrontmatterProjeto,
} from "./schemas";
import {
  dividirEmSecoes,
  SECOES_PROBLEMA,
  SECOES_PROJETO,
  type SecaoProblemaId,
  type SecaoProjetoId,
  type TextosDasSecoes,
} from "./secoes";

/** Um problema pronto para a página: frontmatter validado + texto de cada seção. */
export type Problema = FrontmatterProblema & {
  arquivo: string;
  secoes: TextosDasSecoes<SecaoProblemaId>;
};

/** Um projeto pronto para a página: frontmatter validado + texto de cada seção. */
export type Projeto = FrontmatterProjeto & {
  arquivo: string;
  secoes: TextosDasSecoes<SecaoProjetoId>;
};

/** As consultas que as páginas usam. Veja `criarRepositorio`. */
export type Repositorio = {
  getProblemas: () => Problema[];
  getProblema: (slug: string) => Problema | undefined;
  getProblemasPorArea: (area: Area) => Problema[];
  getProjetos: () => Projeto[];
  getProjeto: (slug: string) => Projeto | undefined;
  getProjetosQueResolvem: (slugProblema: string) => Projeto[];
  getProblemasDoProjeto: (projeto: Projeto) => Problema[];
};

/**
 * Valida o frontmatter com o schema. Se algo estiver errado, junta todos os
 * problemas encontrados numa mensagem só, com o nome de cada campo.
 */
function validarFrontmatter<T>(schema: z.ZodType<T>, arquivo: ArquivoBruto): T {
  const resultado = schema.safeParse(arquivo.dados);
  if (!resultado.success) {
    const detalhes = resultado.error.issues
      .map((issue) => {
        const campo = issue.path.join(".") || "(frontmatter)";
        return `\n  - ${campo}: ${issue.message}`;
      })
      .join("");
    throw new ErroDeConteudo(
      arquivo.caminho,
      `frontmatter inválido${detalhes}`
    );
  }

  return resultado.data;
}

/** O slug do frontmatter precisa ser igual ao nome do arquivo. */
function conferirSlug(slug: string, arquivo: ArquivoBruto): void {
  if (slug !== arquivo.nome) {
    throw new ErroDeConteudo(
      arquivo.caminho,
      `o slug "${slug}" é diferente do nome do arquivo. Renomeie o arquivo para "${slug}.mdx" ou mude o slug para "${arquivo.nome}".`
    );
  }
}

/** Mais recente primeiro; em caso de empate, ordem alfabética do slug. */
function maisRecentePrimeiro<T extends { data: Date; slug: string }>(
  a: T,
  b: T
): number {
  return (
    b.data.getTime() - a.data.getTime() || a.slug.localeCompare(b.slug, "pt-BR")
  );
}

function montarProblema(arquivo: ArquivoBruto): Problema {
  const frontmatter = validarFrontmatter(problemaSchema, arquivo);
  conferirSlug(frontmatter.slug, arquivo);
  return {
    ...frontmatter,
    arquivo: arquivo.caminho,
    secoes: dividirEmSecoes(arquivo.corpo, SECOES_PROBLEMA, arquivo.caminho),
  };
}

function montarProjeto(arquivo: ArquivoBruto): Projeto {
  const frontmatter = validarFrontmatter(projetoSchema, arquivo);
  conferirSlug(frontmatter.slug, arquivo);
  return {
    ...frontmatter,
    arquivo: arquivo.caminho,
    secoes: dividirEmSecoes(arquivo.corpo, SECOES_PROJETO, arquivo.caminho),
  };
}

/**
 * Todo slug listado em `problemas:` de um projeto precisa existir em
 * content/problemas. Senão, lança um erro dizendo o arquivo e o slug errado.
 */
function conferirReferencias(
  projetos: Projeto[],
  problemasPorSlug: ReadonlyMap<string, Problema>
): void {
  const disponiveis = [...problemasPorSlug.keys()].sort().join(", ");

  for (const projeto of projetos) {
    for (const slug of projeto.problemas) {
      if (!problemasPorSlug.has(slug)) {
        throw new ErroDeConteudo(
          projeto.arquivo,
          `o problema "${slug}" listado em "problemas" não existe em content/problemas/. Problemas disponíveis: ${disponiveis || "(nenhum)"}.`
        );
      }
    }
  }
}

export type OpcoesRepositorio = {
  /**
   * Diz se o arquivo de uma imagem existe. Vem de fora (em index.ts ele olha
   * a pasta public/) para que o repositório não precise acessar o disco.
   * Se não for passado, a existência das imagens não é conferida.
   */
  imagemExiste?: (src: string) => boolean;
};

/** Toda imagem citada no frontmatter precisa existir em public/. */
function conferirImagens(
  itens: Array<Problema | Projeto>,
  imagemExiste: (src: string) => boolean
): void {
  for (const item of itens) {
    if (item.imagem && !imagemExiste(item.imagem.src)) {
      throw new ErroDeConteudo(
        item.arquivo,
        `a imagem "${item.imagem.src}" não foi encontrada. Salve o arquivo em public${item.imagem.src} ou corrija o caminho em "imagem.src".`
      );
    }
  }
}

/**
 * Recebe o conteúdo bruto (lido do disco ou montado num teste), valida tudo
 * e devolve as funções de consulta.
 *
 * Não acessa o disco: dado o mesmo conteúdo, devolve sempre as mesmas
 * respostas. É isso que permite testar as consultas sem criar arquivos.
 */
export function criarRepositorio(
  conteudo: ConteudoBruto,
  opcoes: OpcoesRepositorio = {}
): Repositorio {
  const problemas = conteudo.problemas
    .map(montarProblema)
    .sort(maisRecentePrimeiro);
  const projetos = conteudo.projetos
    .map(montarProjeto)
    .sort(maisRecentePrimeiro);

  const problemasPorSlug = new Map(problemas.map((p) => [p.slug, p]));
  const projetosPorSlug = new Map(projetos.map((p) => [p.slug, p]));

  conferirReferencias(projetos, problemasPorSlug);
  if (opcoes.imagemExiste) {
    conferirImagens([...problemas, ...projetos], opcoes.imagemExiste);
  }

  // As funções devolvem arrays novos para que quem chama não altere os dados
  // guardados aqui por acidente (ex.: chamando .sort() no resultado).
  return {
    getProblemas: () => [...problemas],
    getProblema: (slug) => problemasPorSlug.get(slug),
    getProblemasPorArea: (area) => problemas.filter((p) => p.area === area),
    getProjetos: () => [...projetos],
    getProjeto: (slug) => projetosPorSlug.get(slug),
    getProjetosQueResolvem: (slugProblema) =>
      projetos.filter((p) => p.problemas.includes(slugProblema)),
    getProblemasDoProjeto: (projeto) =>
      problemas.filter((p) => projeto.problemas.includes(p.slug)),
  };
}
