import type { ReactNode } from "react";

/**
 * Etiqueta pequena para status e área (ex.: "Estudando", "Backend").
 * `destaque` deixa a etiqueta preenchida, para o status chamar mais atenção.
 */
export function Selo({
  children,
  destaque = false,
}: {
  children: ReactNode;
  destaque?: boolean;
}): ReactNode {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[12px] font-medium tracking-tight ${
        destaque
          ? "bg-foreground text-background"
          : "border-foreground/10 text-foreground/70 border"
      }`}
    >
      {children}
    </span>
  );
}
