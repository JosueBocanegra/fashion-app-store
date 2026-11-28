import {
  ESTADOS_PEDIDO,
  esTransicionValida,
  normalizarEstadoPedido,
} from "../../constants/estadosPedido";

const API_URL = "http://localhost:3001/ventas";
const API_PRODUCTOS = "http://localhost:3001/productos";

const jsonHeaders = {
  "Content-Type": "application/json",
};

async function obtenerVentaPorId(id) {
  const res = await fetch(`${API_URL}/${encodeURIComponent(String(id))}`);
  if (!res.ok) throw new Error("No se encontró la venta");
  return res.json();
}

async function ajustarStockProducto(productoId, diferencia) {
  const url = `${API_PRODUCTOS}/${encodeURIComponent(String(productoId))}`;
  const res = await fetch(url);

  if (res.status === 404) return null;
  if (!res.ok) throw new Error("No se pudo consultar el producto");

  const producto = await res.json();
  const stockAnterior = Number(producto.stock) || 0;

  const patch = await fetch(url, {
    method: "PATCH",
    headers: jsonHeaders,
    body: JSON.stringify({ stock: stockAnterior + diferencia }),
  });

  if (!patch.ok) throw new Error("No se pudo actualizar el stock");

  return { productoId: String(productoId), stockAnterior };
}

async function devolverStockVenta(venta) {
  const cantidades = new Map();

  (venta.items || []).forEach((item) => {
    const id = String(item.productoId);
    cantidades.set(id, (cantidades.get(id) || 0) + Number(item.cantidad || 0));
  });

  const ajustados = [];

  try {
    for (const [productoId, cantidad] of cantidades) {
      if (cantidad <= 0) continue;
      const ajuste = await ajustarStockProducto(productoId, cantidad);
      if (ajuste) ajustados.push(ajuste);
    }
  } catch (error) {
    for (const ajuste of ajustados.reverse()) {
      await fetch(`${API_PRODUCTOS}/${ajuste.productoId}`, {
        method: "PATCH",
        headers: jsonHeaders,
        body: JSON.stringify({ stock: ajuste.stockAnterior }),
      }).catch(() => {});
    }
    throw error;
  }

  return ajustados;
}

export const ventasService = {
  async obtenerVentas() {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Error al obtener ventas");
    return res.json();
  },

  async actualizarEstadoVenta(id, nuevoEstado) {
    const res = await fetch(`${API_URL}/${encodeURIComponent(String(id))}`, {
      method: "PATCH",
      headers: jsonHeaders,
      body: JSON.stringify({ estado: nuevoEstado }),
    });
    if (!res.ok) throw new Error("Error al actualizar el estado de la venta");
    return res.json();
  },

  async cambiarEstadoVenta(id, nuevoEstado) {
    const venta = await obtenerVentaPorId(id);
    const estadoActual = normalizarEstadoPedido(venta.estado);

    if (!esTransicionValida(estadoActual, nuevoEstado)) {
      throw new Error(
        `No se puede pasar de "${estadoActual}" a "${nuevoEstado}".`
      );
    }

    let ajustes = [];

    if (nuevoEstado === ESTADOS_PEDIDO.CANCELADO) {
      ajustes = await devolverStockVenta(venta);
    }

    try {
      return await this.actualizarEstadoVenta(id, nuevoEstado);
    } catch (error) {
      for (const ajuste of ajustes.reverse()) {
        await fetch(`${API_PRODUCTOS}/${ajuste.productoId}`, {
          method: "PATCH",
          headers: jsonHeaders,
          body: JSON.stringify({ stock: ajuste.stockAnterior }),
        }).catch(() => {});
      }
      throw error;
    }
  },
};
