export const ESTADOS_PEDIDO = {
  PENDIENTE: "Pendiente",
  EN_PREPARACION: "En preparación",
  ENVIADO: "Enviado",
  ENTREGADO: "Entregado",
  CANCELADO: "Cancelado",
};

export const ESTADOS_SEGUIMIENTO = [
  ESTADOS_PEDIDO.PENDIENTE,
  ESTADOS_PEDIDO.EN_PREPARACION,
  ESTADOS_PEDIDO.ENVIADO,
  ESTADOS_PEDIDO.ENTREGADO,
];

const TRANSICIONES = {
  [ESTADOS_PEDIDO.PENDIENTE]: [
    ESTADOS_PEDIDO.EN_PREPARACION,
    ESTADOS_PEDIDO.CANCELADO,
  ],
  [ESTADOS_PEDIDO.EN_PREPARACION]: [
    ESTADOS_PEDIDO.ENVIADO,
    ESTADOS_PEDIDO.CANCELADO,
  ],
  [ESTADOS_PEDIDO.ENVIADO]: [ESTADOS_PEDIDO.ENTREGADO],
  [ESTADOS_PEDIDO.ENTREGADO]: [],
  [ESTADOS_PEDIDO.CANCELADO]: [],
};

export function normalizarEstadoPedido(estado) {
  const valor = String(estado || "").trim().toLowerCase();

  if (valor.includes("cancel") || valor.includes("anul")) {
    return ESTADOS_PEDIDO.CANCELADO;
  }
  if (valor.includes("prep") || valor.includes("proceso")) {
    return ESTADOS_PEDIDO.EN_PREPARACION;
  }
  if (valor.includes("envi")) {
    return ESTADOS_PEDIDO.ENVIADO;
  }
  if (valor.includes("entreg") || valor.includes("complet")) {
    return ESTADOS_PEDIDO.ENTREGADO;
  }
  return ESTADOS_PEDIDO.PENDIENTE;
}

export function obtenerTransicionesPermitidas(estado) {
  return TRANSICIONES[normalizarEstadoPedido(estado)] || [];
}

export function esTransicionValida(estadoActual, nuevoEstado) {
  return obtenerTransicionesPermitidas(estadoActual).includes(nuevoEstado);
}

export function esEstadoFinal(estado) {
  return obtenerTransicionesPermitidas(estado).length === 0;
}
