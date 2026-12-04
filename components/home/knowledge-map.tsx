import type { ReactNode } from "react";

// Seção 2: mapa de conhecimento. Full Stack no topo, Backend e Frontend abaixo,
// e os conceitos de cada área embaixo de cada um.
const BACKEND_CONCEPTS = ["Conceito 1", "Conceito 2", "Conceito 3"];
const FRONTEND_CONCEPTS = ["Conceito 1", "Conceito 2", "Conceito 3"];

export function KnowledgeMap(): ReactNode {
  return (
    <section
      id="mapa"
      className="mx-auto w-full max-w-275 px-6 pt-20 sm:px-10"
    >
      <div className="bg-background border-foreground/20 flex flex-col items-center border p-6">
        {/* Raiz */}
        <div className="bg-foreground/30 px-8 py-3 font-semibold">
          FULL STACK
        </div>
        <div className="bg-foreground/30 h-8 w-px" />

        {/* Ramos */}
        <div className="grid w-full gap-10 md:grid-cols-2">
          <Branch title="BACKEND" concepts={BACKEND_CONCEPTS} />
          <Branch title="FRONTEND" concepts={FRONTEND_CONCEPTS} />
        </div>
      </div>
    </section>
  );
}

function Branch({
  title,
  concepts,
}: {
  title: string;
  concepts: string[];
}): ReactNode {
  return (
    <div className="flex flex-col items-center">
      <div className="bg-foreground/20 px-6 py-2 font-semibold">{title}</div>
      <div className="bg-foreground/30 h-6 w-px" />
      <ul className="flex flex-wrap justify-center gap-3">
        {concepts.map((concept, index) => (
          <li
            key={index}
            className="border-foreground/30 bg-foreground/5 border px-4 py-2 text-sm"
          >
            {concept}
          </li>
        ))}
      </ul>
    </div>
  );
}
