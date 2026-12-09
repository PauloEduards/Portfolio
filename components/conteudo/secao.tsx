import type { ReactNode } from "react";

import { ConteudoMdx } from "./mdx";

/** Uma seção de página de detalhe: título + conteúdo. */
export function Secao({
  id,
  titulo,
  children,
}: {
  id: string;
  titulo: string;
  children: ReactNode;
}): ReactNode {
  return (
    <section aria-labelledby={id} className="flex scroll-mt-28 flex-col gap-5">
      <h2
        id={id}
        className="text-foreground font-serif text-[1.5rem] font-medium tracking-tight sm:text-[1.75rem]"
      >
        {titulo}
      </h2>
      {children}
    </section>
  );
}

/** Aviso mostrado quando uma seção ainda não foi escrita no .mdx. */
export function EmConstrucao(): ReactNode {
  return (
    <p className="text-foreground/50 text-[15px] tracking-tight italic">
      Em construção.
    </p>
  );
}

/**
 * Conteúdo padrão de uma seção:
 * - o texto escrito no .mdx (se houver);
 * - a parte montada pelo site (`gerado`), se a seção tiver uma;
 * - "Em construção." se não houver nenhum dos dois.
 */
export function CorpoDaSecao({
  texto,
  gerado,
}: {
  texto: string | undefined;
  gerado?: ReactNode;
}): ReactNode {
  if (texto === undefined && gerado === undefined) return <EmConstrucao />;

  return (
    <>
      {texto !== undefined ? <ConteudoMdx fonte={texto} /> : null}
      {gerado}
    </>
  );
}
