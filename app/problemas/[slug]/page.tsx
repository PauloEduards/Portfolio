import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { ImagemCapa } from "@/components/conteudo/imagem-capa";
import { Selo } from "@/components/conteudo/selo";
import { CorpoDaSecao, Secao } from "@/components/conteudo/secao";
import { Voltar } from "@/components/conteudo/voltar";
import { Demonstracao } from "@/components/problemas/demonstracao";
import { FadeIn } from "@/components/ui/motion-primitives";
import {
  dataIso,
  formatarData,
  getProblema,
  getProblemas,
  getProjetosQueResolvem,
  ROTULO_AREA,
  ROTULO_STATUS_PROBLEMA,
  ROTULO_STATUS_PROJETO,
  SECOES_PROBLEMA,
  type Problema,
  type SecaoProblemaId,
} from "@/lib/content";
import { createMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

// Só existem as páginas geradas no build; qualquer outro slug vira 404.
export const dynamicParams = false;

export function generateStaticParams(): { slug: string }[] {
  return getProblemas().map((problema) => ({ slug: problema.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const problema = getProblema(slug);
  if (!problema) return {};

  return createMetadata({
    title: problema.conceito,
    description: problema.resumo,
    path: `/problemas/${problema.slug}`,
    // A imagem também aparece na prévia ao compartilhar o link.
    ...(problema.imagem && { image: problema.imagem.src }),
  });
}

/** Parte montada pelo site em cada seção (`undefined` = só o texto do .mdx). */
function conteudoGerado(id: SecaoProblemaId, problema: Problema): ReactNode {
  switch (id) {
    case "demonstracao":
      return <Demonstracao slug={problema.slug} />;
    case "onde-apliquei":
      return <OndeApliquei slug={problema.slug} />;
    default:
      return undefined;
  }
}

function OndeApliquei({ slug }: { slug: string }): ReactNode {
  const projetos = getProjetosQueResolvem(slug);
  if (projetos.length === 0) {
    return (
      <p className="text-foreground/60 text-[15px] tracking-tight">
        Ainda não apliquei em nenhum projeto.
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {projetos.map((projeto) => (
        <li key={projeto.slug}>
          <Link
            href={`/projetos/${projeto.slug}`}
            className="focus-ring border-foreground/8 bg-background hover:border-foreground/20 flex flex-col gap-1 rounded-2xl border p-4 transition-colors"
          >
            <span className="text-foreground flex flex-wrap items-center gap-2 font-medium tracking-tight">
              {projeto.titulo}
              <Selo>{ROTULO_STATUS_PROJETO[projeto.status]}</Selo>
            </span>
            <span className="text-foreground/65 text-[14px] tracking-tight">
              {projeto.resumo}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default async function ProblemaPage({
  params,
}: Props): Promise<ReactNode> {
  const { slug } = await params;
  const problema = getProblema(slug);
  if (!problema) notFound();

  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <article className="mx-auto flex w-full max-w-180 flex-col gap-14 px-6 pt-40 pb-24 sm:px-10 sm:pt-48">
        <FadeIn className="flex flex-col gap-5">
          <Voltar href="/problemas">Todas as soluções</Voltar>
          <div className="flex flex-wrap items-center gap-2">
            <Selo>{ROTULO_AREA[problema.area]}</Selo>
            <Selo destaque={problema.status === "resolvido"}>
              {ROTULO_STATUS_PROBLEMA[problema.status]}
            </Selo>
            <time
              dateTime={dataIso(problema.data)}
              className="text-foreground/50 text-[13px] tracking-tight"
            >
              {formatarData(problema.data)}
            </time>
          </div>
          <h1 className="text-foreground font-serif text-[2.5rem] leading-[1.05] font-medium tracking-tight sm:text-[3.25rem]">
            {problema.conceito}
          </h1>
          <p className="text-foreground/65 text-[18px] leading-[1.45] tracking-tight sm:text-[20px]">
            {problema.resumo}
          </p>
        </FadeIn>

        {problema.imagem ? (
          <ImagemCapa
            imagem={problema.imagem}
            sizes="(min-width: 768px) 720px, 100vw"
            className="aspect-video rounded-3xl"
            prioridade
          />
        ) : null}

        {SECOES_PROBLEMA.map((secao) => (
          <Secao key={secao.id} id={secao.id} titulo={secao.titulo}>
            <CorpoDaSecao
              texto={problema.secoes[secao.id]}
              gerado={conteudoGerado(secao.id, problema)}
            />
          </Secao>
        ))}
      </article>
    </main>
  );
}
