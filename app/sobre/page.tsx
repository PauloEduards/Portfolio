import { Education } from "@/components/about/education";
import { Experience } from "@/components/about/experience";
import { PolaroidStrip } from "@/components/about/polaroid-strip";
import { Skills } from "@/components/about/skills";
import { Stack } from "@/components/about/stack";
import { ContactCard } from "@/components/contact/contact-card";
import { FadeIn } from "@/components/ui/motion-primitives";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "Sobre",
  description: "Sobre mim, histórico e como entrar em contato.",
  path: "/sobre",
});

export default function SobrePage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <section className="mx-auto w-full max-w-312 pt-40 sm:pt-56">
        <PolaroidStrip />
      </section>

      <section className="mx-auto w-full max-w-160 px-6 pt-20 pb-16 sm:px-10 sm:pt-28 sm:pb-24">
        <FadeIn delay={0.5}>
          <div className="border-foreground/5 bg-foreground/1.5 dark:bg-foreground/3 rounded-4xl border p-8 sm:p-12">
            <h1 className="text-foreground font-serif text-[1.75rem] font-medium tracking-tight sm:text-[2rem]">
              Olá! Eu sou{" "}
              <span className="border-foreground/30 border-b pb-0.5">
                Paulo Eduardo
              </span>
              .
            </h1>
            <div className="text-foreground/75 mt-8 space-y-6 text-[17px] leading-[1.7] tracking-tight sm:text-[18px]">
              <p>
                Sou{" "}
                <strong className="text-foreground font-semibold">
                  desenvolvedor full stack júnior
                </strong>{" "}
                e formado em{" "}
                <strong className="text-foreground font-semibold">
                  Análise e Desenvolvimento de Sistemas
                </strong>
                . Comecei a programar durante a faculdade.
              </p>
              <p>
                Depois de formado, trabalhei em projetos profissionais e
                pessoais: sites para alunos de faculdade, um site para uma
                lancheria com cardápio e recebimento de pedidos, um dispenser de
                absorventes em C++ e um{" "}
                <strong className="text-foreground font-semibold">
                  bebedouro inteligente
                </strong>{" "}
                com app em React Native e ESP32.
              </p>
              <p>
                Hoje estou em busca do{" "}
                <strong className="text-foreground font-semibold">
                  meu primeiro emprego na área
                </strong>
                , remoto ou em Maringá e região. Aqui documento os projetos que
                construo e as soluções que desenvolvi em cada um.
              </p>
            </div>
          </div>
        </FadeIn>
      </section>

      <section className="mx-auto w-full max-w-[40rem] px-6 pb-20 sm:px-10 sm:pb-28">
        <FadeIn delay={0.1}>
          <div className="flex flex-col gap-10">
            <Experience />
            <Education />
            <Skills />
            <Stack />
          </div>
        </FadeIn>
      </section>

      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}
