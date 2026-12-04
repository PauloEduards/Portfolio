import type { ReactNode } from "react";

// Seção 3: projetos.
const PROJECTS = ["Projeto 1", "Projeto 2", "Projeto 3", "Projeto 4"];

export function ProjectsSection(): ReactNode {
  return (
    <section className="mx-auto w-full max-w-275 px-6 pt-20 sm:px-10">
      <div className="bg-background border-foreground/20 border p-6">
        <div className="bg-foreground/20 mb-6 w-fit px-3 py-2 text-xl">
          Título da seção
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <div key={index} className="bg-foreground/10 flex flex-col gap-2 p-3">
              <div className="bg-foreground/20 flex h-40 items-center justify-center">
                Imagem
              </div>
              <div className="font-semibold">{project}</div>
              <div className="bg-foreground/10 h-10 px-2 py-1 text-sm">
                Descrição
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
