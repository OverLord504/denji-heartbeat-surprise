export type EtapaDenji = "triste" | "serio" | "feliz" | "enamorado";

export const MIN_AMOR = 1;
export const MAX_AMOR = 100;

/** Qué Denji se muestra según el porcentaje de amor del medidor. */
export function etapaPorPorcentaje(porcentaje: number): EtapaDenji {
  if (porcentaje >= 100) return "enamorado";
  if (porcentaje >= 67) return "feliz";
  if (porcentaje >= 34) return "serio";
  return "triste";
}

/** Convierte el ángulo del dedo sobre el medidor (grados, 180 = izquierda, 0 = derecha) en porcentaje. */
export function porcentajeDesdeAngulo(grados: number, inicio: number, fin: number): number {
  const crudo = ((inicio - grados) / (inicio - fin)) * 100;
  return Math.round(Math.min(MAX_AMOR, Math.max(MIN_AMOR, crudo)));
}
