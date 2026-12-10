import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

/**
 * Um arquivo .mdx lido do disco, ainda sem validação: o frontmatter (`dados`)
 * pode ter qualquer formato até passar pelo Zod.
 */
export type ArquivoBruto = {
  /** Caminho relativo à raiz do projeto, ex.: "content/problemas/idempotencia.mdx". */
  caminho: string;
  /** Nome do arquivo sem a extensão, ex.: "idempotencia". */
  nome: string;
  dados: Record<string, unknown>;
  corpo: string;
};

export type ConteudoBruto = {
  problemas: ArquivoBruto[];
  projetos: ArquivoBruto[];
};

/** Pasta onde ficam `problemas/` e `projetos/`. */
export const DIRETORIO_CONTEUDO = path.join(process.cwd(), "content");

/**
 * Lê todos os .mdx de uma pasta. Arquivos e pastas que começam com "_"
 * (ex.: rascunhos como `_rascunho.mdx`) são ignorados.
 */
function lerPasta(pasta: string): ArquivoBruto[] {
  if (!fs.existsSync(pasta)) return [];

  return fs
    .readdirSync(pasta, { withFileTypes: true })
    .filter(
      (entrada) =>
        entrada.isFile() &&
        entrada.name.endsWith(".mdx") &&
        !entrada.name.startsWith("_")
    )
    .map((entrada) => {
      const caminhoCompleto = path.join(pasta, entrada.name);
      const { data, content } = matter(
        fs.readFileSync(caminhoCompleto, "utf8")
      );
      return {
        caminho: path
          .relative(process.cwd(), caminhoCompleto)
          .split(path.sep)
          .join("/"),
        nome: path.basename(entrada.name, ".mdx"),
        dados: data,
        corpo: content,
      };
    });
}

/** Diz se uma imagem do frontmatter (ex.: "/imagens/x.jpg") existe em public/. */
export function imagemExisteEmPublic(src: string): boolean {
  return fs.existsSync(path.join(process.cwd(), "public", src));
}

/** Lê `content/problemas` e `content/projetos`. `content/_modelos` fica de fora. */
export function lerConteudo(
  diretorio: string = DIRETORIO_CONTEUDO
): ConteudoBruto {
  return {
    problemas: lerPasta(path.join(diretorio, "problemas")),
    projetos: lerPasta(path.join(diretorio, "projetos")),
  };
}
