import { describe, it, expect } from "vitest";

import {
  ESTADOS_PEDIDO,
  esEstadoFinal,
  esTransicionValida,
  normalizarEstadoPedido,
  obtenerTransicionesPermitidas,
} from "./estadosPedido";

describe("Estados de pedido compartidos", () => {
  it("muestra Cancelado como su propio estado y no como Pendiente", () => {
    expect(normalizarEstadoPedido("Cancelado")).toBe(ESTADOS_PEDIDO.CANCELADO);
    expect(normalizarEstadoPedido("cancelada")).toBe(ESTADOS_PEDIDO.CANCELADO);
  });

  it("convierte los estados antiguos del admin al flujo actual", () => {
    expect(normalizarEstadoPedido("En proceso")).toBe(ESTADOS_PEDIDO.EN_PREPARACION);
    expect(normalizarEstadoPedido("completado")).toBe(ESTADOS_PEDIDO.ENTREGADO);
  });

  it("solo permite avanzar en orden", () => {
    expect(obtenerTransicionesPermitidas("Pendiente")).toEqual([
      ESTADOS_PEDIDO.EN_PREPARACION,
      ESTADOS_PEDIDO.CANCELADO,
    ]);
    expect(esTransicionValida("Pendiente", ESTADOS_PEDIDO.ENVIADO)).toBe(false);
    expect(esTransicionValida("Enviado", ESTADOS_PEDIDO.ENTREGADO)).toBe(true);
    expect(esTransicionValida("Enviado", ESTADOS_PEDIDO.CANCELADO)).toBe(false);
  });

  it("no permite cambiar un pedido entregado o cancelado", () => {
    expect(esEstadoFinal("Entregado")).toBe(true);
    expect(esEstadoFinal("Cancelado")).toBe(true);
    expect(esTransicionValida("Cancelado", ESTADOS_PEDIDO.PENDIENTE)).toBe(false);
    expect(esEstadoFinal("Pendiente")).toBe(false);
  });
});
