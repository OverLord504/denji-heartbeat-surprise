import { describe, expect, it } from "vitest";
import { etapaPorPorcentaje, porcentajeDesdeAngulo } from "@/lib/medidor";

describe("etapaPorPorcentaje", () => {
  it("sigue el orden serio → sonrisa → flor → enamorado", () => {
    expect(etapaPorPorcentaje(1)).toBe("serio");
    expect(etapaPorPorcentaje(32)).toBe("serio");
    expect(etapaPorPorcentaje(33)).toBe("sonrisa");
    expect(etapaPorPorcentaje(66)).toBe("flor");
    expect(etapaPorPorcentaje(99)).toBe("flor");
    expect(etapaPorPorcentaje(100)).toBe("enamorado");
  });
});

describe("porcentajeDesdeAngulo", () => {
  it("se mueve del 1% al 100% y no se sale de ahí", () => {
    expect(porcentajeDesdeAngulo(164, 164, 16)).toBe(1);
    expect(porcentajeDesdeAngulo(180, 164, 16)).toBe(1);
    expect(porcentajeDesdeAngulo(90, 164, 16)).toBe(50);
    expect(porcentajeDesdeAngulo(16, 164, 16)).toBe(100);
    expect(porcentajeDesdeAngulo(0, 164, 16)).toBe(100);
  });
});
