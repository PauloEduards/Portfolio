import Link from "next/link";
import type { ReactNode } from "react";

import { EspacoDaImagem, ImagemCapa } from "@/components/conteudo/imagem-capa";
import { Selo } from "@/components/conteudo/selo";
import { ListaDeTags } from "@/components/conteudo/tag-problema";
import {
  dataIso,
  formatarData,
  ROTULO_STATUS_PROJETO,
  type Problema,
  type Projeto,
} from "@/lib/content";

/**
 * Card de projeto, no estilo dos cards do template (classe `project-card`).
 *
 * O card inteiro é clicável (o link do título se estica por cima do card com
 * `after:absolute after:inset-0`), e as tags de problemas ficam por cima
 * (`relative z-10`) para continuarem clicáveis. Assim evitamos um link dentro
 * de outro link, que é HTML inválido.
 */
export function ProjetoCard({
  projeto,
  problemas,
  nivelTitulo = "h3",
}: {
  projeto: Projeto;
  problemas: Problema[];
  nivelTitulo?: "h2" | "h3";
}): ReactNode {
  const Titulo = nivelTitulo;

  return (
    <article className="project-card border-foreground/8 bg-background relative flex h-full flex-col gap-4 rounded-3xl border p-5 sm:p-6">
      {projeto.imagem ? (
        <ImagemCapa
          imagem={projeto.imagem}
          sizes="(min-width: 1024px) 500px, (min-width: 768px) 45vw, 100vw"
          className="aspect-16/10 rounded-2xl"
        />
      ) : (
        <EspacoDaImagem className="aspect-16/10 rounded-2xl" />
      )}
      <header className="flex flex-wrap items-center gap-2">
        <Selo destaque={projeto.status === "concluido"}>
          {ROTULO_STATUS_PROJETO[projeto.status]}
        </Selo>
        <time
          dateTime={dataIso(projeto.data)}
          className="text-foreground/50 text-[12px] tracking-tight"
        >
          {formatarData(projeto.data)}
        </time>
      </header>

      <div className="flex flex-col gap-2">
        <Titulo className="text-foreground text-[20px] leading-[1.2] font-medium tracking-tight sm:text-[22px]">
          <Link
            href={`/projetos/${projeto.slug}`}
            className="focus-ring rounded-md after:absolute after:inset-0 after:rounded-3xl"
          >
            {projeto.titulo}
          </Link>
        </Titulo>
        <p className="text-foreground/65 text-[14px] leading-normal tracking-tight sm:text-[15px]">
          {projeto.resumo}
        </p>
      </div>

      <div className="mt-auto flex flex-col gap-3">
        <ListaDeTags
          problemas={problemas}
          rotulo={`Soluções desenvolvidas em ${projeto.titulo}`}
        />
        {projeto.stack.length > 0 ? (
          <p className="text-foreground/50 text-[12px] tracking-tight">
            {projeto.stack.join(" · ")}
          </p>
        ) : null}
      </div>
    </article>
  );
}
