import { describe, expect, it } from "vitest";

import { ErroDeConteudo } from "./erros";
import { dividirEmSecoes, SECOES_PROBLEMA } from "./secoes";

const ARQUIVO = "content/problemas/teste.mdx";

describe("dividirEmSecoes", () => {
  it("separa o texto de cada seção pelo título ##", () => {
    const corpo = [
      "## O problema",
      "Texto do problema.",
      "",
      "## Como resolvi",
      "### Detalhe",
      "Texto da solução.",
    ].join("\n");

    expect(dividirEmSecoes(corpo, SECOES_PROBLEMA, ARQUIVO)).toEqual({
      "o-problema": "Texto do problema.",
      "como-resolvi": "### Detalhe\nTexto da solução.",
    });
  });

  it("ignora maiúsculas e espaços extras no título", () => {
    const secoes = dividirEmSecoes(
      "##   o  PROBLEMA  \nTexto.",
      SECOES_PROBLEMA,
      ARQUIVO
    );
    expect(secoes["o-problema"]).toBe("Texto.");
  });

  it("não confunde ## dentro de bloco de código com título", () => {
    const corpo = [
      "## Como resolvi",
      "```bash",
      "## isto é um comentário de shell",
      "```",
    ].join("\n");

    expect(
      dividirEmSecoes(corpo, SECOES_PROBLEMA, ARQUIVO)["como-resolvi"]
    ).toContain("## isto é um comentário de shell");
  });

  it("trata seção só com comentário como não escrita", () => {
    const corpo = "## O que aprendi\n\n{/* TODO: escrever */}\n";
    expect(dividirEmSecoes(corpo, SECOES_PROBLEMA, ARQUIVO)).toEqual({});
  });

  it("lança erro para título desconhecido, com o arquivo na mensagem", () => {
    const dividir = (): unknown =>
      dividirEmSecoes("## Como resolvei\nTexto.", SECOES_PROBLEMA, ARQUIVO);
    expect(dividir).toThrow(ErroDeConteudo);
    expect(dividir).toThrow(/teste\.mdx.*"## Como resolvei"/);
  });

  it("lança erro para seção repetida", () => {
    expect(() =>
      dividirEmSecoes(
        "## O problema\nA\n## O problema\nB",
        SECOES_PROBLEMA,
        ARQUIVO
      )
    ).toThrow(/mais de uma vez/);
  });

  it("lança erro para texto antes do primeiro título", () => {
    expect(() =>
      dividirEmSecoes(
        "Texto solto.\n## O problema\nA",
        SECOES_PROBLEMA,
        ARQUIVO
      )
    ).toThrow(/antes da primeira seção/);
  });
});
