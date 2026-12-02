import type { ReactNode } from "react";

import { HeroCtas } from "./hero-ctas";
import { FadeIn, ScaleUnblur } from "@/components/ui/motion-primitives";
import { PortraitMorph } from "./portrait-morph";

// TODO(Paulo): trocar as fotos do template (public/josh.webp e public/josh_wave.webp) pelas suas e atualizar os caminhos abaixo. A segunda imagem aparece no hover.
const PORTRAIT_SRC = "/josh.webp";
const PORTRAIT_HOVER_SRC = "/josh_wave.webp";

// TODO(Paulo): revisar o título (h1) e o parágrafo de apresentação abaixo; hoje usam só a descrição genérica do site.
export function Hero(): ReactNode {
  return (
    console.log("Hero rodou"),
    (
      <section className="relative w-full">
        <div className="mx-auto w-full max-w-275 px-6 pt-44 pb-24 sm:px-10 sm:pt-56 sm:pb-32">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-8">
            <FadeIn className="flex flex-col gap-4">
              <p className="text-foreground text-[20px] leading-tight font-medium tracking-tight">
                Olá
                <span aria-hidden="true" className="mx-0.5">
                  👋
                </span>
                , eu sou o Paulo
              </p>

              <h1 className="text-foreground text-[2.75rem] leading-[1.05] font-medium tracking-tight md:text-[2.5rem] lg:text-[3.65rem]">
                <span className="block whitespace-nowrap">Desenvolvedor</span>
                <span className="block whitespace-nowrap">full stack</span>
              </h1>

              <p className="text-foreground/65 max-w-[34ch] text-[22px] leading-[1.4] tracking-tight">
                Aqui documento os projetos que construo e o que aprendo com cada
                um.
              </p>

              <HeroCtas />
            </FadeIn>

            <ScaleUnblur className="flex justify-stretch md:justify-end">
              <div className="border-foreground/8 bg-background relative aspect-square w-full overflow-hidden rounded-4xl border p-1.5 shadow-sm md:max-w-105">
                <div className="relative h-full w-full overflow-hidden rounded-[1.6rem]">
                  <PortraitMorph
                    srcA={PORTRAIT_SRC}
                    srcB={PORTRAIT_HOVER_SRC}
                    alt="Retrato de Paulo Eduardo"
                  />
                </div>
              </div>
            </ScaleUnblur>
          </div>
        </div>
      </section>
    )
  );
}
