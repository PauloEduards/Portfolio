import { ArrowUpRight, Mail } from "lucide-react";
import type { ReactNode } from "react";

import { siteConfig } from "@/lib/metadata";

const CONTATOS = [
  { rotulo: "LinkedIn", href: siteConfig.links.linkedin, externo: true },
  { rotulo: "GitHub", href: siteConfig.links.github, externo: true },
  { rotulo: "E-mail", href: `mailto:${siteConfig.email}`, externo: false },
] as const;

// Seção 4: "Vamos trabalhar juntos" com os contatos principais.
export function ContactSection(): ReactNode {
  return (
    <section
      id="contato"
      aria-labelledby="titulo-contato"
      className="mx-auto w-full max-w-275 px-6 py-20 sm:px-10"
    >
      <div className="border-foreground/8 bg-background flex flex-col items-center gap-5 rounded-4xl border p-8 text-center sm:p-12">
        <h2
          id="titulo-contato"
          className="text-foreground font-serif text-[2.25rem] leading-[1.05] font-medium tracking-tight sm:text-[2.75rem]"
        >
          Vamos trabalhar juntos
        </h2>
        {/* TODO(Paulo): escrever a frase curta de contato (ex.: que tipo de vaga ou conversa você procura). */}
        <p className="text-foreground/65 max-w-[36ch] text-[18px] leading-[1.45] tracking-tight">
          Frase curta
        </p>
        <ul className="mt-2 flex flex-wrap justify-center gap-3">
          {CONTATOS.map((contato) => (
            <li key={contato.rotulo}>
              <a
                href={contato.href}
                {...(contato.externo
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="border-foreground/8 focus-ring group bg-background text-foreground hover:bg-foreground/5 inline-flex items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-medium transition-colors"
              >
                {contato.externo ? null : (
                  <Mail className="h-4 w-4" aria-hidden="true" />
                )}
                {contato.rotulo}
                {contato.externo ? (
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                ) : null}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
