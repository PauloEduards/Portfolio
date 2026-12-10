import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { EspacoDaImagem, ImagemCapa } from "@/components/conteudo/imagem-capa";
import { Selo } from "@/components/conteudo/selo";
import { CorpoDaSecao, Secao } from "@/components/conteudo/secao";
import { ListaDeTags } from "@/components/conteudo/tag-problema";
import { Voltar } from "@/components/conteudo/voltar";
import { FadeIn } from "@/components/ui/motion-primitives";
import {
  dataIso,
  formatarData,
  getProblemasDoProjeto,
  getProjeto,
  getProjetos,
  ROTULO_STATUS_PROJETO,
  SECOES_PROJETO,
  type Projeto,
  type SecaoProjetoId,
} from "@/lib/content";
import { createMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

// Só existem as páginas geradas no build; qualquer outro slug vira 404.
export const dynamicParams = false;

export function generateStaticParams(): { slug: string }[] {
  return getProjetos().map((projeto) => ({ slug: projeto.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const projeto = getProjeto(slug);
  if (!projeto) return {};

  return createMetadata({
    title: projeto.titulo,
    description: projeto.resumo,
    path: `/projetos/${projeto.slug}`,
    // A imagem também aparece na prévia ao compartilhar o link.
    ...(projeto.imagem && { image: projeto.imagem.src }),
  });
}

/** Parte montada pelo site em cada seção (`undefined` = só o texto do .mdx). */
function conteudoGerado(id: SecaoProjetoId, projeto: Projeto): ReactNode {
  switch (id) {
    case "resumo":
      // Se o .mdx tiver um texto em "## Resumo", ele substitui o resumo curto
      // do frontmatter (que continua sendo usado nos cards).
      if (projeto.secoes.resumo !== undefined) return undefined;
      return (
        <p className="text-foreground/75 text-[16px] leading-[1.7] tracking-tight sm:text-[17px]">
          {projeto.resumo}
        </p>
      );
    case "solucoes-desenvolvidas":
      return (
        <ListaDeTags
          problemas={getProblemasDoProjeto(projeto)}
          rotulo="Soluções desenvolvidas neste projeto"
        />
      );
    case "stack-e-por-que":
      return projeto.stack.length > 0 ? (
        <ul aria-label="Stack" className="flex flex-wrap gap-2">
          {projeto.stack.map((tecnologia) => (
            <li
              key={tecnologia}
              className="border-foreground/8 bg-foreground/2 dark:bg-foreground/5 text-foreground/85 rounded-full border px-3 py-1 text-[13px] tracking-tight"
            >
              {tecnologia}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-foreground/60 text-[15px] tracking-tight">
          Stack ainda não definida.
        </p>
      );
    case "links":
      return <Links projeto={projeto} />;
    default:
      return undefined;
  }
}

function Links({ projeto }: { projeto: Projeto }): ReactNode {
  const links = [
    { rotulo: "Repositório", href: projeto.repo },
    { rotulo: "Demonstração", href: projeto.demo },
  ].filter(
    (link): link is { rotulo: string; href: string } => link.href !== undefined
  );

  if (links.length === 0) {
    return (
      <p className="text-foreground/60 text-[15px] tracking-tight">
        Ainda não há links públicos.
      </p>
    );
  }

  return (
    <ul className="flex flex-wrap gap-3">
      {links.map((link) => (
        <li key={link.rotulo}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="border-foreground/8 focus-ring group bg-background text-foreground hover:bg-foreground/5 inline-flex items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-medium transition-colors"
          >
            {link.rotulo}
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default async function ProjetoPage({
  params,
}: Props): Promise<ReactNode> {
  const { slug } = await params;
  const projeto = getProjeto(slug);
  if (!projeto) notFound();

  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <article className="mx-auto flex w-full max-w-180 flex-col gap-14 px-6 pt-40 pb-24 sm:px-10 sm:pt-48">
        <FadeIn className="flex flex-col gap-5">
          <Voltar href="/projetos">Todos os projetos</Voltar>
          <div className="flex flex-wrap items-center gap-2">
            <Selo destaque={projeto.status === "concluido"}>
              {ROTULO_STATUS_PROJETO[projeto.status]}
            </Selo>
            <time
              dateTime={dataIso(projeto.data)}
              className="text-foreground/50 text-[13px] tracking-tight"
            >
              {formatarData(projeto.data)}
            </time>
          </div>
          <h1 className="text-foreground font-serif text-[2.5rem] leading-[1.05] font-medium tracking-tight sm:text-[3.25rem]">
            {projeto.titulo}
          </h1>
        </FadeIn>

        {projeto.imagem ? (
          <ImagemCapa
            imagem={projeto.imagem}
            sizes="(min-width: 768px) 720px, 100vw"
            className="aspect-video rounded-3xl"
            prioridade
          />
        ) : (
          <EspacoDaImagem className="aspect-video rounded-3xl" />
        )}

        {SECOES_PROJETO.map((secao) => (
          <Secao key={secao.id} id={secao.id} titulo={secao.titulo}>
            <CorpoDaSecao
              texto={projeto.secoes[secao.id]}
              gerado={conteudoGerado(secao.id, projeto)}
            />
          </Secao>
        ))}
      </article>
    </main>
  );
}
