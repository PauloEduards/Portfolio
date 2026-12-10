import { ImageIcon } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";

import type { Imagem } from "@/lib/content";

/**
 * Imagem de capa de um problema ou projeto.
 *
 * Usa o <Image> do Next com `fill`: a imagem ocupa a caixa e é recortada para
 * caber (`object-cover`). Assim não é preciso saber a largura e a altura do
 * arquivo; quem define o formato é a classe `aspect-*` passada em `className`.
 *
 * Dentro de um card com a classe `project-card`, a imagem dá um leve zoom no
 * hover (classes `project-card__image*` do globals.css).
 */
export function ImagemCapa({
  imagem,
  sizes,
  className,
  prioridade = false,
}: {
  imagem: Imagem;
  /** Largura aproximada em que a imagem aparece, para o Next escolher o tamanho certo. */
  sizes: string;
  className: string;
  /** Use true na imagem principal da página, para ela carregar primeiro. */
  prioridade?: boolean;
}): ReactNode {
  return (
    <div
      className={`project-card__image ring-foreground/5 bg-foreground/5 relative w-full overflow-hidden ring-1 ${className}`}
    >
      <div className="project-card__image-inner">
        <Image
          src={imagem.src}
          alt={imagem.alt}
          fill
          sizes={sizes}
          priority={prioridade}
          className="object-cover"
        />
      </div>
    </div>
  );
}

/**
 * Bloco cinza que marca onde a imagem vai ficar, usado enquanto o item ainda
 * não tem `imagem` no frontmatter. Tem o mesmo formato da imagem real (passe a
 * mesma classe `aspect-*`), então o layout não muda quando a imagem entrar.
 *
 * É só visual: fica escondido de leitores de tela (`aria-hidden`).
 */
export function EspacoDaImagem({
  className,
}: {
  className: string;
}): ReactNode {
  return (
    <div
      aria-hidden="true"
      className={`bg-foreground/6 text-foreground/35 ring-foreground/5 flex w-full flex-col items-center justify-center gap-2 ring-1 ${className}`}
    >
      <ImageIcon className="h-6 w-6" strokeWidth={1.5} />
      <span className="text-[12px] font-medium tracking-tight">
        Imagem em breve
      </span>
    </div>
  );
}
