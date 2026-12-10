import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { ProjetoCard } from "@/components/projetos/projeto-card";
import type { Problema, Projeto } from "@/lib/content";

export type ProjetoComProblemas = {
  projeto: Projeto;
  problemas: Problema[];
};

// Seção 2: projetos, cada um com os problemas que resolve como tags.
export function ProjectsSection({
  itens,
}: {
  itens: ProjetoComProblemas[];
}): ReactNode {
  return (
    <section
      id="projetos"
      aria-labelledby="titulo-projetos"
      className="mx-auto w-full max-w-275 px-6 pt-20 sm:px-10"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <h2
          id="titulo-projetos"
          className="text-foreground font-serif text-[2.25rem] leading-[1.05] font-medium tracking-tight sm:text-[2.75rem]"
        >
          Projetos
        </h2>
        <Link
          href="/projetos"
          className="border-foreground/8 focus-ring group bg-background text-foreground hover:bg-foreground/5 inline-flex items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-medium transition-colors"
        >
          Ver todos
          <ArrowRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>

      {itens.length === 0 ? (
        <p className="text-foreground/60">Nenhum projeto publicado ainda.</p>
      ) : (
        <ul className="grid gap-6 md:grid-cols-2 md:gap-7">
          {itens.map(({ projeto, problemas }) => (
            <li key={projeto.slug}>
              <ProjetoCard projeto={projeto} problemas={problemas} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
