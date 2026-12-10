import { ErroDeConteudo } from "./erros";

/**
 * Cada página de detalhe tem seções fixas, sempre na mesma ordem.
 *
 * No arquivo .mdx, você escreve o texto de cada seção embaixo de um título
 * de nível 2 com o nome exato da seção (ex.: `## Como resolvi`). A página
 * então coloca cada texto no lugar certo.
 *
 * Seções marcadas com `gerada: true` têm uma parte montada automaticamente
 * (ex.: "Onde apliquei" lista os projetos). Nelas o texto em MDX é opcional e
 * aparece antes da parte automática.
 */
export type DefinicaoSecao = {
  readonly id: string;
  readonly titulo: string;
  readonly gerada: boolean;
};

export const SECOES_PROBLEMA = [
  { id: "o-problema", titulo: "O problema", gerada: false },
  { id: "por-que-acontece", titulo: "Por que acontece", gerada: false },
  { id: "o-que-aprendi", titulo: "O que aprendi", gerada: false },
  { id: "como-resolvi", titulo: "Como resolvi", gerada: false },
  { id: "demonstracao", titulo: "Demonstração", gerada: true },
  { id: "onde-apliquei", titulo: "Onde apliquei", gerada: true },
  { id: "o-que-aprendi", titulo: "O que aprendi", gerada: false },
] as const satisfies readonly DefinicaoSecao[];

export const SECOES_PROJETO = [
  { id: "resumo", titulo: "Resumo", gerada: true },
  { id: "solucoes-desenvolvidas", titulo: "Soluções desenvolvidas", gerada: true },
  { id: "stack-e-por-que", titulo: "Stack e por quê", gerada: true },
  { id: "decisoes-tecnicas", titulo: "Decisões técnicas", gerada: false },
  { id: "o-que-deu-errado", titulo: "O que deu errado", gerada: false },
  { id: "como-usei-ia", titulo: "Como usei IA", gerada: false },
  { id: "links", titulo: "Links", gerada: true },
  { id: "proximos-passos", titulo: "Próximos passos", gerada: false },
] as const satisfies readonly DefinicaoSecao[];

export type SecaoProblemaId = (typeof SECOES_PROBLEMA)[number]["id"];
export type SecaoProjetoId = (typeof SECOES_PROJETO)[number]["id"];

/** Texto MDX de cada seção, indexado pelo id. Seções não escritas ficam de fora. */
export type TextosDasSecoes<Id extends string> = Partial<Record<Id, string>>;

const TITULO_H2 = /^##\s+(.+?)\s*#*\s*$/;
const CERCA_DE_CODIGO = /^\s*(```|~~~)/;
const COMENTARIO_MDX = /\{\/\*[\s\S]*?\*\/\}/g;

function normalizar(titulo: string): string {
  return titulo.trim().replace(/\s+/g, " ").toLocaleLowerCase("pt-BR");
}

/**
 * Divide o corpo de um .mdx pelos títulos `## ...` e devolve o texto de cada
 * seção. Lança ErroDeConteudo se aparecer um título desconhecido, um título
 * repetido ou texto antes do primeiro título.
 *
 * Linhas dentro de blocos de código (``` ou ~~~) são ignoradas na busca por
 * títulos, então um `## comentário` dentro de um exemplo de código não quebra
 * nada.
 */
export function dividirEmSecoes<const S extends readonly DefinicaoSecao[]>(
  corpo: string,
  secoes: S,
  arquivo: string
): TextosDasSecoes<S[number]["id"]> {
  type Id = S[number]["id"];
  const porTitulo = new Map<string, Id>(
    secoes.map((secao) => [normalizar(secao.titulo), secao.id])
  );
  const titulosValidos = secoes.map((secao) => `"## ${secao.titulo}"`);

  const textos: TextosDasSecoes<Id> = {};
  const linhasAntesDoPrimeiroTitulo: string[] = [];
  const vistas = new Set<Id>();
  let atual: { id: Id; linhas: string[] } | null = null;
  let dentroDeCodigo = false;

  // Uma seção que só tem comentários (ex.: um TODO) conta como "não escrita",
  // e a página mostra um aviso de "em construção" no lugar.
  const fecharSecaoAtual = (): void => {
    if (!atual) return;
    const texto = atual.linhas.join("\n").trim();
    if (texto.replace(COMENTARIO_MDX, "").trim().length > 0) {
      textos[atual.id] = texto;
    }
  };

  corpo.split(/\r?\n/).forEach((linha, indice) => {
    if (CERCA_DE_CODIGO.test(linha)) dentroDeCodigo = !dentroDeCodigo;

    const titulo = dentroDeCodigo ? null : TITULO_H2.exec(linha)?.[1];
    if (titulo === undefined || titulo === null) {
      (atual?.linhas ?? linhasAntesDoPrimeiroTitulo).push(linha);
      return;
    }

    const id = porTitulo.get(normalizar(titulo));
    if (id === undefined) {
      throw new ErroDeConteudo(
        arquivo,
        `seção desconhecida "## ${titulo}" (linha ${indice + 1} do corpo). Use um destes títulos: ${titulosValidos.join(", ")}.`
      );
    }
    if (vistas.has(id)) {
      throw new ErroDeConteudo(
        arquivo,
        `a seção "## ${titulo}" aparece mais de uma vez.`
      );
    }

    fecharSecaoAtual();
    vistas.add(id);
    atual = { id, linhas: [] };
  });
  fecharSecaoAtual();

  const textoSolto = linhasAntesDoPrimeiroTitulo
    .join("\n")
    .replace(COMENTARIO_MDX, "")
    .trim();
  if (textoSolto.length > 0) {
    throw new ErroDeConteudo(
      arquivo,
      `há texto antes da primeira seção. Coloque todo o texto embaixo de um destes títulos: ${titulosValidos.join(", ")}.`
    );
  }

  return textos;
}
