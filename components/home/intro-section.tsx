import type { ReactNode } from "react";

// Seção 1: apresentação. Texto à esquerda, imagem à direita.
export function IntroSection(): ReactNode {
  return (
    <section className="mx-auto w-full max-w-275 px-6 pt-40 sm:px-10 sm:pt-48">
      <div className="bg-background border-foreground/20 grid gap-6 border p-6 md:grid-cols-2">
        {/* Texto */}
        <div className="flex flex-col justify-center gap-4">
          <div className="bg-foreground/10 w-fit px-3 py-1 text-sm">
            Selo / cargo
          </div>
          <div className="bg-foreground/20 px-3 py-4 text-2xl">Título: nome</div>
          <div className="bg-foreground/10 h-32 px-3 py-2">Texto sobre mim</div>
        </div>

        {/* Imagem */}
        <div className="bg-foreground/20 flex min-h-72 items-center justify-center">
          Imagem
        </div>
      </div>
    </section>
  );
}
