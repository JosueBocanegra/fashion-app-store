import { describe, it, expect, beforeEach, vi } from "vitest";

import { ventasService } from "./ventasService";

const respuesta = (data, ok = true) => ({
  ok,
  json: async () => data,
});

describe("Servicio de pedidos del panel administrativo", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });

  it("guarda el nuevo estado con PATCH en la venta indicada", async () => {
    fetch.mockResolvedValueOnce(respuesta({ id: "5", estado: "Enviado" }));

    const venta = await ventasService.actualizarEstadoVenta("5", "Enviado");

    expect(venta.estado).toBe("Enviado");
    expect(fetch).toHaveBeenCalledTimes(1);

    const [url, opciones] = fetch.mock.calls[0];

    expect(url).toBe("http://localhost:3001/ventas/5");
    expect(opciones.method).toBe("PATCH");
    expect(JSON.parse(opciones.body)).toEqual({ estado: "Enviado" });
  });

  it("muestra un error si el servidor no guarda el cambio", async () => {
    fetch.mockResolvedValueOnce(respuesta({}, false));

    await expect(
      ventasService.actualizarEstadoVenta("5", "Entregado")
    ).rejects.toThrow("Error al actualizar el estado de la venta");
  });

  it("consulta todas las ventas para el panel", async () => {
    fetch.mockResolvedValueOnce(respuesta([{ id: "1" }, { id: "2" }]));

    const ventas = await ventasService.obtenerVentas();

    expect(ventas).toHaveLength(2);
    expect(fetch.mock.calls[0][0]).toBe("http://localhost:3001/ventas");
  });

  it("al cancelar devuelve el stock y luego cambia el estado", async () => {
    fetch
      .mockResolvedValueOnce(
        respuesta({
          id: "7",
          estado: "Pendiente",
          items: [
            { productoId: "1", cantidad: 2 },
            { productoId: "1", cantidad: 1 },
          ],
        })
      )
      .mockResolvedValueOnce(respuesta({ id: "1", stock: 4 }))
      .mockResolvedValueOnce(respuesta({ id: "1", stock: 7 }))
      .mockResolvedValueOnce(respuesta({ id: "7", estado: "Cancelado" }));

    const venta = await ventasService.cambiarEstadoVenta("7", "Cancelado");

    expect(venta.estado).toBe("Cancelado");
    expect(JSON.parse(fetch.mock.calls[2][1].body)).toEqual({ stock: 7 });
    expect(JSON.parse(fetch.mock.calls[3][1].body)).toEqual({
      estado: "Cancelado",
    });
  });

  it("no devuelve stock dos veces si la venta ya estaba cancelada", async () => {
    fetch.mockResolvedValueOnce(
      respuesta({
        id: "7",
        estado: "Cancelado",
        items: [{ productoId: "1", cantidad: 2 }],
      })
    );

    await expect(
      ventasService.cambiarEstadoVenta("7", "Cancelado")
    ).rejects.toThrow("No se puede pasar");

    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it("rechaza saltarse estados", async () => {
    fetch.mockResolvedValueOnce(
      respuesta({ id: "8", estado: "Pendiente", items: [] })
    );

    await expect(
      ventasService.cambiarEstadoVenta("8", "Entregado")
    ).rejects.toThrow("No se puede pasar");
  });

  it("restaura el stock si falla el cambio de estado", async () => {
    fetch
      .mockResolvedValueOnce(
        respuesta({
          id: "9",
          estado: "En preparación",
          items: [{ productoId: "2", cantidad: 3 }],
        })
      )
      .mockResolvedValueOnce(respuesta({ id: "2", stock: 5 }))
      .mockResolvedValueOnce(respuesta({ id: "2", stock: 8 }))
      .mockResolvedValueOnce(respuesta({}, false))
      .mockResolvedValueOnce(respuesta({ id: "2", stock: 5 }));

    await expect(
      ventasService.cambiarEstadoVenta("9", "Cancelado")
    ).rejects.toThrow("Error al actualizar el estado de la venta");

    expect(JSON.parse(fetch.mock.calls[4][1].body)).toEqual({ stock: 5 });
  });
});
