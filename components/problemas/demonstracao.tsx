import type { ReactNode } from "react";

/**
 * Espaço reservado para uma demonstração interativa do problema.
 *
 * Quando for criar uma demo:
 * 1. Crie o componente em components/problemas/demos/<slug>.tsx com
 *    "use client" no topo (demo interativa precisa rodar no navegador).
 * 2. Aqui, troque o placeholder pelo componente quando `slug` for o do
 *    problema, por exemplo com um objeto { idempotencia: DemoIdempotencia }.
 *
 * Este arquivo continua sendo um Server Component; só a demo vira client.
 */
export function Demonstracao({ slug }: { slug: string }): ReactNode {
  return (
    <div
      data-demo={slug}
      className="border-foreground/15 text-foreground/50 flex min-h-40 items-center justify-center rounded-2xl border border-dashed p-6 text-center text-[15px] tracking-tight"
    >
      Demonstração interativa em breve.
    </div>
  );
}
