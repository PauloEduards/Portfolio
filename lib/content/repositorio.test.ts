/// <reference types="vitest/globals" />
import path from "node:path";

import { ErroDeConteudo } from "./erros";
import { lerConteudo, type ArquivoBruto } from "./leitor";
import { criarRepositorio } from "./repositorio";

// Monta um arquivo "de mentira" para não depender de content/ nos testes.
function problema(
  slug: string,
  extra: Record<string, unknown> = {}
): ArquivoBruto {
  return {
    caminho: `content/problemas/${slug}.mdx`,
    nome: slug,
    dados: {
      slug,
      conceito: `Conceito ${slug}`,
      area: "backend",
      resumo: `Resumo de ${slug}`,
      status: "estudando",
      data: new Date("2026-01-01"),
      ...extra,
    },
    corpo: "## O problema\n\nTexto.",
  };
}

function projeto(
  slug: string,
  problemas: string[],
  extra: Record<string, unknown> = {}
): ArquivoBruto {
  return {
    caminho: `content/projetos/${slug}.mdx`,
    nome: slug,
    dados: {
      slug,
      titulo: `Projeto ${slug}`,
      resumo: `Resumo de ${slug}`,
      problemas,
      stack: ["TypeScript"],
      status: "planejado",
      data: new Date("2026-01-01"),
      ...extra,
    },
    corpo: "",
  };
}

const slugs = (itens: { slug: string }[]): string[] => itens.map((i) => i.slug);

describe("getProblemasPorArea", () => {
  const repo = criarRepositorio({
    problemas: [
      problema("idempotencia", { area: "backend" }),
      problema("cache", { area: "backend" }),
      problema("lazy-loading", { area: "frontend" }),
    ],
    projetos: [],
  });

  it("devolve só os problemas da área pedida", () => {
    expect(slugs(repo.getProblemasPorArea("backend")).sort()).toEqual([
      "cache",
      "idempotencia",
    ]);
    expect(slugs(repo.getProblemasPorArea("frontend"))).toEqual([
      "lazy-loading",
    ]);
  });

  it("devolve lista vazia para área sem problemas", () => {
    expect(repo.getProblemasPorArea("infra")).toEqual([]);
  });
});

describe("relação N:N entre problemas e projetos", () => {
  // api usa idempotencia e cache; app usa só cache.
  const repo = criarRepositorio({
    problemas: [problema("idempotencia"), problema("cache")],
    projetos: [
      projeto("api", ["idempotencia", "cache"]),
      projeto("app", ["cache"]),
    ],
  });

  it("problema → projetos: lista todos os projetos que resolvem o problema", () => {
    expect(slugs(repo.getProjetosQueResolvem("cache")).sort()).toEqual([
      "api",
      "app",
    ]);
    expect(slugs(repo.getProjetosQueResolvem("idempotencia"))).toEqual(["api"]);
  });

  it("projeto → problemas: lista todos os problemas do projeto", () => {
    const api = repo.getProjeto("api");
    const app = repo.getProjeto("app");
    if (!api || !app) throw new Error("projetos de teste não encontrados");

    expect(slugs(repo.getProblemasDoProjeto(api)).sort()).toEqual([
      "cache",
      "idempotencia",
    ]);
    expect(slugs(repo.getProblemasDoProjeto(app))).toEqual(["cache"]);
  });

  it("os dois sentidos concordam entre si", () => {
    for (const p of repo.getProjetos()) {
      for (const prob of repo.getProblemasDoProjeto(p)) {
        expect(slugs(repo.getProjetosQueResolvem(prob.slug))).toContain(p.slug);
      }
    }
  });

  it("problema sem projetos devolve lista vazia", () => {
    const repoSemProjetos = criarRepositorio({
      problemas: [problema("idempotencia")],
      projetos: [],
    });
    expect(repoSemProjetos.getProjetosQueResolvem("idempotencia")).toEqual([]);
  });
});

describe("referência a problema inexistente", () => {
  it("lança erro dizendo o arquivo e o slug errado", () => {
    const criar = (): unknown =>
      criarRepositorio({
        problemas: [problema("idempotencia")],
        projetos: [projeto("api", ["idempotencia", "idempotensia"])],
      });

    expect(criar).toThrow(ErroDeConteudo);
    expect(criar).toThrow(/content\/projetos\/api\.mdx/);
    expect(criar).toThrow(/"idempotensia"/);
  });
});

describe("ordenação", () => {
  it("devolve do mais recente para o mais antigo", () => {
    const repo = criarRepositorio({
      problemas: [
        problema("antigo", { data: new Date("2024-01-01") }),
        problema("novo", { data: new Date("2026-06-01") }),
        problema("meio", { data: "2025-03-15" }),
      ],
      projetos: [],
    });
    expect(slugs(repo.getProblemas())).toEqual(["novo", "meio", "antigo"]);
  });
});

describe("validação do frontmatter", () => {
  it("recusa resumo com mais de 160 caracteres", () => {
    expect(() =>
      criarRepositorio({
        problemas: [problema("longo", { resumo: "a".repeat(161) })],
        projetos: [],
      })
    ).toThrow(/content\/problemas\/longo\.mdx[\s\S]*resumo/);
  });

  it("recusa área fora da lista", () => {
    expect(() =>
      criarRepositorio({
        problemas: [problema("x", { area: "mobile" })],
        projetos: [],
      })
    ).toThrow(/area/);
  });

  it("recusa slug diferente do nome do arquivo", () => {
    const arquivo = { ...problema("cache"), nome: "caching" };
    expect(() =>
      criarRepositorio({ problemas: [arquivo], projetos: [] })
    ).toThrow(/slug "cache" é diferente do nome do arquivo/);
  });

  it("recusa campo desconhecido (pega erro de digitação)", () => {
    expect(() =>
      criarRepositorio({
        problemas: [problema("x", { stauts: "resolvido" })],
        projetos: [],
      })
    ).toThrow(/stauts/);
  });
});

describe("imagem", () => {
  const imagem = { src: "/imagens/projetos/api.jpg", alt: "Tela da API" };

  it("aceita imagem com src e alt e devolve os dois", () => {
    const repo = criarRepositorio(
      {
        problemas: [problema("cache", { imagem })],
        projetos: [projeto("api", ["cache"], { imagem })],
      },
      { imagemExiste: () => true }
    );
    expect(repo.getProblema("cache")?.imagem).toEqual(imagem);
    expect(repo.getProjeto("api")?.imagem).toEqual(imagem);
  });

  it("é opcional", () => {
    const repo = criarRepositorio({
      problemas: [problema("cache")],
      projetos: [],
    });
    expect(repo.getProblema("cache")?.imagem).toBeUndefined();
  });

  it("recusa imagem sem alt", () => {
    expect(() =>
      criarRepositorio({
        problemas: [problema("x", { imagem: { src: "/a.png" } })],
        projetos: [],
      })
    ).toThrow(/imagem\.alt/);
  });

  it.each(["imagens/a.png", "https://site.com/a.png", "/a.pdf", "/../a.png"])(
    "recusa src inválido: %s",
    (src) => {
      expect(() =>
        criarRepositorio({
          problemas: [problema("x", { imagem: { src, alt: "A" } })],
          projetos: [],
        })
      ).toThrow(/imagem\.src/);
    }
  );

  it("lança erro dizendo o arquivo quando a imagem não existe em public/", () => {
    const criar = (): unknown =>
      criarRepositorio(
        {
          problemas: [problema("cache")],
          projetos: [projeto("api", ["cache"], { imagem })],
        },
        { imagemExiste: () => false }
      );
    expect(criar).toThrow(ErroDeConteudo);
    expect(criar).toThrow(
      /content\/projetos\/api\.mdx.*"\/imagens\/projetos\/api\.jpg" não foi encontrada/
    );
  });
});

describe("conteúdo real em content/", () => {
  it("é válido e ignora a pasta _modelos", () => {
    const conteudo = lerConteudo(path.join(process.cwd(), "content"));
    const repo = criarRepositorio(conteudo);

    expect(repo.getProblemas().length).toBeGreaterThan(0);
    // Os arquivos de content/_modelos não podem virar páginas.
    expect(repo.getProblema("nome-do-problema")).toBeUndefined();
    expect(repo.getProblema("idempotencia")).toBeUndefined();
    expect(repo.getProjeto("nome-do-projeto")).toBeUndefined();
  });
});
