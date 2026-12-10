/**
 * Erro lançado quando um arquivo de conteúdo está inválido. A mensagem sempre
 * começa pelo caminho do arquivo, para você saber onde corrigir.
 *
 * Como as páginas leem o conteúdo durante o `npm run build`, esse erro faz o
 * build falhar em vez de publicar um site quebrado.
 */
export class ErroDeConteudo extends Error {
  readonly arquivo: string;

  constructor(arquivo: string, detalhe: string) {
    super(`Erro de conteúdo em ${arquivo}: ${detalhe}`);
    this.name = "ErroDeConteudo";
    this.arquivo = arquivo;
  }
}
