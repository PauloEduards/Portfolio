import type { MDXComponents } from "mdx/types";
import { MDXRemote } from "next-mdx-remote/rsc";
import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

/**
 * Como cada elemento do Markdown vira HTML com as classes do site.
 * O Tailwind não estiliza texto "solto" por padrão, então definimos aqui.
 */
const componentes: MDXComponents = {
  h3: (props: ComponentPropsWithoutRef<"h3">) => (
    <h3
      className="text-foreground pt-3 text-[18px] font-semibold tracking-tight sm:text-[19px]"
      {...props}
    />
  ),
  h4: (props: ComponentPropsWithoutRef<"h4">) => (
    <h4
      className="text-foreground text-[16px] font-semibold tracking-tight"
      {...props}
    />
  ),
  p: (props: ComponentPropsWithoutRef<"p">) => <p {...props} />,
  strong: (props: ComponentPropsWithoutRef<"strong">) => (
    <strong className="text-foreground font-semibold" {...props} />
  ),
  ul: (props: ComponentPropsWithoutRef<"ul">) => (
    <ul className="list-disc space-y-2 pl-6" {...props} />
  ),
  ol: (props: ComponentPropsWithoutRef<"ol">) => (
    <ol className="list-decimal space-y-2 pl-6" {...props} />
  ),
  li: (props: ComponentPropsWithoutRef<"li">) => (
    <li className="[&>ol]:mt-2 [&>ul]:mt-2" {...props} />
  ),
  a: ({ href = "", children }: ComponentPropsWithoutRef<"a">) => {
    const classe =
      "text-foreground focus-ring underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground";
    // Links internos (começam com "/" ou "#") usam o <Link> do Next, que
    // navega sem recarregar a página. Os externos abrem em outra aba.
    if (href.startsWith("/") || href.startsWith("#")) {
      return (
        <Link href={href} className={classe}>
          {children}
        </Link>
      );
    }
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classe}
      >
        {children}
      </a>
    );
  },
  blockquote: (props: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote
      className="border-foreground/15 text-foreground/65 border-l-2 pl-4 italic"
      {...props}
    />
  ),
  code: (props: ComponentPropsWithoutRef<"code">) => (
    <code
      className="bg-foreground/5 rounded-md px-1.5 py-0.5 font-mono text-[0.88em]"
      {...props}
    />
  ),
  pre: (props: ComponentPropsWithoutRef<"pre">) => (
    <pre
      className="border-foreground/8 bg-foreground/2 dark:bg-foreground/4 text-foreground/85 overflow-x-auto rounded-2xl border p-4 font-mono text-[13.5px] leading-relaxed [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-[1em]"
      {...props}
    />
  ),
  hr: () => <hr className="border-foreground/8" />,
};

/**
 * Renderiza um trecho de MDX no servidor. O MDX é compilado durante o build e
 * o navegador recebe só HTML pronto, sem JavaScript extra.
 */
export function ConteudoMdx({ fonte }: { fonte: string }): ReactNode {
  return (
    <div className="text-foreground/75 space-y-5 text-[16px] leading-[1.7] tracking-tight sm:text-[17px]">
      <MDXRemote source={fonte} components={componentes} />
    </div>
  );
}
