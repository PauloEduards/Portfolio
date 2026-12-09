import type { Area, StatusProblema, StatusProjeto } from "./schemas";

/**
 * Como cada valor aparece na tela. Usar `Record<Area, string>` obriga a ter
 * um rótulo para cada área: se você adicionar uma área nova em schemas.ts, o
 * TypeScript acusa aqui até você escrever o rótulo dela.
 */
export const ROTULO_AREA: Record<Area, string> = {
  backend: "Backend",
  frontend: "Frontend",
  infra: "Infra",
};

export const ROTULO_STATUS_PROBLEMA: Record<StatusProblema, string> = {
  resolvido: "Resolvido",
  estudando: "Estudando",
};

export const ROTULO_STATUS_PROJETO: Record<StatusProjeto, string> = {
  concluido: "Concluído",
  "em-andamento": "Em andamento",
  planejado: "Planejado",
};

const formatoData = new Intl.DateTimeFormat("pt-BR", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** Ex.: "dez. de 2026". Usa UTC porque o YAML lê `2026-12-09` como meia-noite UTC. */
export function formatarData(data: Date): string {
  return formatoData.format(data);
}

/** Ex.: "2026-12-09". Formato usado no atributo `dateTime` da tag <time>. */
export function dataIso(data: Date): string {
  return data.toISOString().slice(0, 10);
}
