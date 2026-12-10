import type { ReactNode } from "react";

import { FadeIn } from "@/components/ui/motion-primitives";

/** Título grande + descrição no topo das páginas de lista. */
export function CabecalhoPagina({
  titulo,
  descricao,
}: {
  titulo: string;
  descricao: string;
}): ReactNode {
  return (
    <section className="mx-auto w-full max-w-275 px-6 pt-44 pb-14 sm:px-10 sm:pt-56 sm:pb-20">
      <FadeIn className="flex flex-col items-center gap-5 text-center">
        <h1 className="text-foreground font-serif text-[2.75rem] leading-[1.05] font-medium tracking-tight md:text-[3.25rem] lg:text-[3.75rem]">
          {titulo}
        </h1>
        <p className="text-foreground/65 max-w-[38ch] text-[18px] leading-[1.45] tracking-tight sm:text-[20px]">
          {descricao}
        </p>
      </FadeIn>
    </section>
  );
}
