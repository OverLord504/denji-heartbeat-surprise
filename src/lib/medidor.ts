export type EtapaDenji = "serio" | "sonrisa" | "flor" | "juntos";

/** Qué Denji se muestra según el porcentaje de amor del medidor. */
export function etapaPorPorcentaje(porcentaje: number): EtapaDenji {
  if (porcentaje >= 100) return "juntos";
  if (porcentaje >= 66) return "flor";
  if (porcentaje >= 33) return "sonrisa";
  return "serio";
}
