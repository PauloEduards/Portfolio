import Link from "next/link";
import type { ReactNode } from "react";

import { Selo } from "@/components/conteudo/selo";
import { ROTULO_STATUS_PROBLEMA, type Problema } from "@/lib/content";

/** Card de problema usado na lista /problemas. */
export function ProblemaCard({
  problema,
  quantidadeDeProjetos,
}: {
  problema: Problema;
  quantidadeDeProjetos: number;
}): ReactNode {
  return (
    <article className="project-card border-foreground/8 bg-background relative flex h-full flex-col gap-3 rounded-3xl border p-5 sm:p-6">
      <header className="flex items-center justify-between gap-3">
        <h3 className="text-foreground text-[19px] leading-[1.2] font-medium tracking-tight sm:text-[20px]">
          <Link
            href={`/problemas/${problema.slug}`}
            className="focus-ring rounded-md after:absolute after:inset-0 after:rounded-3xl"
          >
            {problema.conceito}
          </Link>
        </h3>
        <Selo destaque={problema.status === "resolvido"}>
          {ROTULO_STATUS_PROBLEMA[problema.status]}
        </Selo>
      </header>
      <p className="text-foreground/65 text-[14px] leading-normal tracking-tight sm:text-[15px]">
        {problema.resumo}
      </p>
      <p className="text-foreground/50 mt-auto text-[12px] tracking-tight">
        {quantidadeDeProjetos === 0
          ? "Ainda não aplicado em projetos"
          : `Aplicado em ${quantidadeDeProjetos} ${
              quantidadeDeProjetos === 1 ? "projeto" : "projetos"
            }`}
      </p>
    </article>
  );
}
