import Link from "next/link";
import type { ReactNode } from "react";

import type { Problema } from "@/lib/content";

/** Tag clicável que leva à página do problema. */
export function TagProblema({ problema }: { problema: Problema }): ReactNode {
  return (
    <Link
      href={`/problemas/${problema.slug}`}
      className="focus-ring border-foreground/8 bg-background text-foreground/85 hover:border-foreground/20 hover:text-foreground relative z-10 inline-flex items-center rounded-full border px-3 py-1 text-[13px] tracking-tight transition-colors"
    >
      {problema.conceito}
    </Link>
  );
}

/** Lista de tags de problemas. Não renderiza nada se a lista estiver vazia. */
export function ListaDeTags({
  problemas,
  rotulo,
}: {
  problemas: Problema[];
  rotulo: string;
}): ReactNode {
  if (problemas.length === 0) return null;

  return (
    <ul aria-label={rotulo} className="flex flex-wrap gap-2">
      {problemas.map((problema) => (
        <li key={problema.slug}>
          <TagProblema problema={problema} />
        </li>
      ))}
    </ul>
  );
}
