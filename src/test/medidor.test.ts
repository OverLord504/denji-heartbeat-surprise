import { describe, expect, it } from "vitest";
import { etapaPorPorcentaje } from "@/lib/medidor";

describe("etapaPorPorcentaje", () => {
  it("sigue el orden serio → sonrisa → flor → juntos", () => {
    expect(etapaPorPorcentaje(0)).toBe("serio");
    expect(etapaPorPorcentaje(32)).toBe("serio");
    expect(etapaPorPorcentaje(33)).toBe("sonrisa");
    expect(etapaPorPorcentaje(66)).toBe("flor");
    expect(etapaPorPorcentaje(99)).toBe("flor");
    expect(etapaPorPorcentaje(100)).toBe("juntos");
  });
});
