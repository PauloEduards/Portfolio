import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

/** Link "voltar" no topo das páginas de detalhe. */
export function Voltar({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}): ReactNode {
  return (
    <Link
      href={href}
      className="focus-ring group text-foreground/60 hover:text-foreground inline-flex w-fit items-center gap-1.5 rounded-md text-sm font-medium tracking-tight transition-colors"
    >
      <ArrowLeft
        className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5"
        aria-hidden="true"
      />
      {children}
    </Link>
  );
}
