
import {
  X,
  CheckCircle2,
  Clock,
  Truck,
  Package,
  CalendarDays,
  ShoppingBag,
  XCircle,
} from "lucide-react";

import { ESTADOS_PEDIDO } from "../services/pedidosService";

// =====================================================
// ETAPAS DEL PEDIDO
// =====================================================

const PASOS = [
  {
    estado: ESTADOS_PEDIDO.PENDIENTE,
    label: "Pendiente",
    icon: Clock,
  },
  {
    estado: ESTADOS_PEDIDO.EN_PREPARACION,
    label: "En preparación",
    icon: Package,
  },
  {
    estado: ESTADOS_PEDIDO.ENVIADO,
    label: "Enviado",
    icon: Truck,
  },
  {
    estado: ESTADOS_PEDIDO.ENTREGADO,
    label: "Entregado",
    icon: CheckCircle2,
  },
];

// =====================================================
// COMPONENTE MODAL
// =====================================================

const DetallePedidoModal = ({ pedido, onClose }) => {
  if (!pedido) {
    return null;
  }

  const cancelado = pedido.estado === ESTADOS_PEDIDO.CANCELADO;

  const indiceActual = PASOS.findIndex(
    (paso) => paso.estado === pedido.estado
  );

  // Porcentaje de avance de la línea de seguimiento.
  const progreso = Math.max(
    0,
    Math.min(indiceActual, PASOS.length - 1)
  ) / (PASOS.length - 1) * 100;

  // =====================================================
  // FORMATEAR FECHA
  // =====================================================

  const formatearFecha = (fechaStr) => {
    const fecha = new Date(fechaStr);

    if (isNaN(fecha.getTime())) {
      return "Fecha no disponible";
    }

    return fecha.toLocaleString("es-PE", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // =====================================================
  // RENDERIZADO
  // =====================================================

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#292522]/60 p-3 backdrop-blur-sm sm:p-5"
      onClick={onClose}
    >

      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-detalle-pedido"
        className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-[22px] border border-[#E6DED4] bg-white shadow-2xl sm:rounded-[26px]"
        onClick={(e) => e.stopPropagation()}
      >

        {/* =====================================================
            ENCABEZADO
        ====================================================== */}

        <header className="relative flex items-start justify-between gap-4 overflow-hidden bg-[#702D40] px-5 py-5 text-white sm:px-7 sm:py-6">

          <div className="pointer-events-none absolute -right-16 -top-24 h-52 w-52 rounded-full border border-white/10" />

          <div className="relative z-10 min-w-0">

            <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#D8C5A5]">
              Fashion Store · Detalle de compra
            </p>

            <h2
              id="titulo-detalle-pedido"
              className="font-serif text-2xl font-medium sm:text-3xl"
            >
              Pedido #{String(pedido.id).slice(-8)}
            </h2>

            <p className="mt-2 flex items-center gap-2 text-[10px] text-white/75">
              <CalendarDays size={13} />

              {formatearFecha(pedido.fecha)}
            </p>

          </div>

          <button
            type="button"
            onClick={onClose}
            className="relative z-10 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            aria-label="Cerrar detalle del pedido"
            title="Cerrar"
          >
            <X size={20} />
          </button>

        </header>

        {/* =====================================================
            CONTENIDO
        ====================================================== */}

        <div className="space-y-7 overflow-y-auto p-5 sm:p-7">

          {/* =====================================================
              SEGUIMIENTO DEL PEDIDO
          ====================================================== */}

          <section>

            <div className="mb-6">

              <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#702D40]">
                Estado de tu compra
              </p>

              <h3 className="font-serif text-xl font-medium text-[#292522]">
                Seguimiento del pedido
              </h3>

              <p className="mt-1 text-[10px] text-[#9A9087]">
                Consulta el progreso de tu compra.
              </p>

            </div>

            {cancelado ? (
              <div className="flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-rose-800">
                <XCircle size={20} className="mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-bold">Pedido cancelado</p>
                  <p className="mt-1 text-[11px] leading-5">
                    Este pedido fue cancelado por la tienda y no se enviará.
                    Si tienes dudas, escríbenos desde la página de contacto.
                  </p>
                </div>
              </div>
            ) : (
            <div className="relative px-1 pt-1">

              {/* LÍNEA DE FONDO */}

              <div
                aria-hidden="true"
                className="absolute left-[12.5%] right-[12.5%] top-[22px] h-[2px] rounded-full bg-[#E8E2DA]"
              >

                {/* PROGRESO COMPLETADO */}

                <div
                  className="h-full rounded-full bg-[#702D40] transition-all duration-500"
                  style={{
                    width: `${progreso}%`,
                  }}
                />

              </div>

              {/* ETAPAS */}

              <ol
                aria-label="Etapas del seguimiento del pedido"
                className="relative z-10 grid grid-cols-4"
              >

                {PASOS.map((paso, index) => {
                  const Icono = paso.icon;

                  const completado = index <= indiceActual;
                  const esActual = index === indiceActual;

                  return (
                    <li
                      key={paso.estado}
                      aria-current={esActual ? "step" : undefined}
                      className="flex min-w-0 flex-col items-center text-center"
                    >

                      {/* CÍRCULO */}

                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                          completado
                            ? "border-[#702D40] bg-[#702D40] text-white"
                            : "border-[#E2DCD4] bg-[#F5F1EB] text-[#AAA198]"
                        } ${
                          esActual
                            ? "ring-4 ring-[#702D40]/10"
                            : ""
                        }`}
                      >

                        <Icono
                          size={16}
                          strokeWidth={2}
                        />

                      </div>

                      {/* ETIQUETA */}

                      <p
                        className={`mt-3 max-w-full px-0.5 text-[9px] leading-4 sm:text-[10px] ${
                          esActual
                            ? "font-bold text-[#702D40]"
                            : completado
                            ? "font-semibold text-[#514840]"
                            : "font-medium text-[#A49A90]"
                        }`}
                      >
                        {paso.label}
                      </p>

                      {/* INDICADOR DEL ESTADO ACTUAL */}

                      {esActual ? (
                        <span className="mt-1 text-[7px] font-bold uppercase tracking-[0.08em] text-[#702D40] sm:text-[8px]">
                          Actual
                        </span>
                      ) : (
                        <span className="mt-1 text-[7px] text-transparent sm:text-[8px]">
                          -
                        </span>
                      )}

                    </li>
                  );
                })}

              </ol>

            </div>
            )}

          </section>

          {/* =====================================================
              PRODUCTOS
          ====================================================== */}

          <section>

            <div className="mb-4 flex items-center justify-between gap-3">

              <div>
                <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#702D40]">
                  Tu selección
                </p>

                <h3 className="font-serif text-xl font-medium text-[#292522]">
                  Prendas adquiridas
                </h3>
              </div>

              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#702D40]/10 text-[#702D40]">
                <ShoppingBag size={17} />
              </div>

            </div>

            <div className="overflow-hidden rounded-xl border border-[#E6DED4]">

              {(pedido.items || []).map((item, index) => {
                const precio = Number(item.precioUnitario || 0);

                const subtotal = Number(
                  item.subtotal ||
                    precio * (item.cantidad || 1)
                );

                return (
                  <div
                    key={`${pedido.id}-${index}`}
                    className={`flex items-center justify-between gap-4 p-4 transition-colors hover:bg-[#FBF9F6] ${
                      index < pedido.items.length - 1
                        ? "border-b border-[#EEE8E0]"
                        : ""
                    }`}
                  >

                    <div className="min-w-0">

                      <h4 className="text-xs font-semibold leading-5 text-[#292522] sm:text-sm">
                        {item.nombre}
                      </h4>

                      <p className="mt-1 text-[10px] text-[#827970]">
                        S/ {precio.toFixed(2)} × {item.cantidad} unidad(es)
                      </p>

                    </div>

                    <span className="shrink-0 text-xs font-bold text-[#514840] sm:text-sm">
                      S/ {subtotal.toFixed(2)}
                    </span>

                  </div>
                );
              })}

            </div>

          </section>

          {/* =====================================================
              TOTAL
          ====================================================== */}

          <section className="rounded-2xl border border-[#E6DED4] bg-[#F5F1EB] p-5">

            <div className="flex items-center justify-between gap-4">

              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#827970]">
                  Resumen
                </p>

                <h3 className="mt-1 text-sm font-semibold text-[#514840]">
                  Total del pedido
                </h3>
              </div>

              <p className="font-serif text-2xl font-medium text-[#702D40] sm:text-3xl">
                S/ {Number(pedido.total || 0).toFixed(2)}
              </p>

            </div>

          </section>

        </div>

        {/* =====================================================
            PIE DEL MODAL
        ====================================================== */}

        <footer className="flex justify-end border-t border-[#EEE8E0] bg-[#FCFAF7] p-4 sm:px-7">

          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-10 cursor-pointer items-center justify-center rounded-full bg-[#702D40] px-6 py-2.5 text-[10px] font-bold uppercase tracking-[0.1em] text-white transition-all duration-200 hover:bg-[#592232] hover:shadow-md"
          >
            Cerrar detalle
          </button>

        </footer>

      </section>

    </div>
  );
};

export default DetallePedidoModal;


