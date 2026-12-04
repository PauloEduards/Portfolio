import type { ReactNode } from "react";

// Seção 4: "Vamos trabalhar juntos" com os contatos principais.
const CONTACTS = ["LinkedIn", "GitHub", "E-mail profissional"];

export function ContactSection(): ReactNode {
  return (
    <section className="mx-auto w-full max-w-275 px-6 py-20 sm:px-10">
      <div className="bg-background border-foreground/20 flex flex-col items-center gap-4 border p-8">
        <div className="bg-foreground/20 px-6 py-3 text-2xl">
          Vamos trabalhar juntos
        </div>
        <div className="bg-foreground/10 px-4 py-2">Frase curta</div>
        <div className="mt-4 flex flex-wrap justify-center gap-4">
          {CONTACTS.map((contact) => (
            <div
              key={contact}
              className="bg-foreground/15 flex h-16 w-44 items-center justify-center"
            >
              {contact}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
