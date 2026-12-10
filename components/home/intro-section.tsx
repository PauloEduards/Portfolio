import type { ReactNode } from "react";

import { DottedPattern } from "@/components/ui/dotted-pattern";
import { siteConfig } from "@/lib/metadata";

// Seção 1: apresentação. Texto à esquerda, imagem à direita.
export function IntroSection(): ReactNode {
  return (
    <section className="mx-auto w-full max-w-275 px-6 pt-40 sm:px-10 sm:pt-48">
      <div className="grid items-center gap-8 md:grid-cols-2">
        {/* Texto */}
        <div className="flex flex-col gap-5">
          <p className="border-foreground/10 text-foreground/70 w-fit rounded-full border px-3 py-1 text-sm tracking-tight">
            Desenvolvedor full stack júnior
          </p>
          <h1 className="text-foreground font-serif text-[2.75rem] leading-[1.05] font-medium tracking-tight lg:text-[3.5rem]">
            {siteConfig.name}
          </h1>
          {/* TODO(Paulo): texto montado a partir das suas respostas; reescreva com as suas palavras se quiser. */}
          <p className="text-foreground/65 max-w-[34ch] text-[20px] leading-[1.45] tracking-tight">
            Comecei a programar na faculdade e, depois de formado, trabalhei em
            projetos profissionais e pessoais. Hoje busco meu primeiro emprego
            na área.
          </p>
        </div>

        {/* Imagem */}
        {/* TODO(Paulo): quando tiver uma foto, coloque o arquivo em public/ e troque o padrão pontilhado por <Image> do next/image. */}
        <div className="border-foreground/8 bg-background relative aspect-square w-full overflow-hidden rounded-4xl border p-1.5 shadow-sm md:max-w-105 md:justify-self-end">
          <DottedPattern className="h-full w-full rounded-[1.6rem]" />
        </div>
      </div>
    </section>
  );
}
