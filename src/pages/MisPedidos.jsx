
import { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";

import {
  PackageCheck,
  ShoppingBag,
  CalendarDays,
  RotateCw,
  AlertCircle,
  Eye,
  ArrowRight,
  Filter,
} from "lucide-react";

import { useAuthCliente } from "../context/AuthClienteContext";
import {
  obtenerPedidosCliente,
  ESTADOS_PEDIDO,
} from "../services/pedidosService";

import DetallePedidoModal from "../components/DetallePedidoModal";

// =====================================================
// CONFIGURACIÓN VISUAL DE LOS ESTADOS
// =====================================================

export const ESTADO_CONFIG = {
  [ESTADOS_PEDIDO.PENDIENTE]: {
    label: "Pendiente",
    bg: "bg-amber-50 text-amber-800 border-amber-200",
    dot: "bg-amber-500",
  },
  [ESTADOS_PEDIDO.EN_PREPARACION]: {
    label: "En preparación",
    bg: "bg-blue-50 text-blue-800 border-blue-200",
    dot: "bg-blue-500",
  },
  [ESTADOS_PEDIDO.ENVIADO]: {
    label: "Enviado",
    bg: "bg-[#702D40]/10 text-[#702D40] border-[#702D40]/20",
    dot: "bg-[#702D40]",
  },
  [ESTADOS_PEDIDO.ENTREGADO]: {
    label: "Entregado",
    bg: "bg-emerald-50 text-emerald-800 border-emerald-200",
    dot: "bg-emerald-500",
  },
  [ESTADOS_PEDIDO.CANCELADO]: {
    label: "Cancelado",
    bg: "bg-rose-50 text-rose-800 border-rose-200",
    dot: "bg-rose-500",
  },
};

// =====================================================
// COMPONENTE PRINCIPAL
// =====================================================

const MisPedidos = () => {
  const { cliente, autenticado } = useAuthCliente();

  const [pedidos, setPedidos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [filtroEstado, setFiltroEstado] = useState("TODOS");
  const [pedidoSeleccionado, setPedidoSeleccionado] = useState(null);

  // =====================================================
  // CARGAR PEDIDOS
  // =====================================================

  const cargarPedidos = async () => {
    if (!cliente?.id) {
      setCargando(false);
      return;
    }

    try {
      setCargando(true);
      setError(null);

      const datos = await obtenerPedidosCliente(cliente.id);

      setPedidos(datos);
    } catch (err) {
      setError(err.message || "Error al cargar pedidos");
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    if (autenticado) {
      cargarPedidos();
    } else {
      setCargando(false);
    }
  }, [autenticado, cliente?.id]);

  // =====================================================
  // FILTRAR PEDIDOS
  // =====================================================

  const pedidosFiltrados = useMemo(() => {
    if (filtroEstado === "TODOS") {
      return pedidos;
    }

    return pedidos.filter(
      (pedido) => pedido.estado === filtroEstado
    );
  }, [pedidos, filtroEstado]);

  // =====================================================
  // FORMATEAR FECHA
  // =====================================================

  const formatearFecha = (fechaStr) => {
    const fecha = new Date(fechaStr);

    if (isNaN(fecha.getTime())) {
      return "Fecha no disponible";
    }

    return fecha.toLocaleDateString("es-PE", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // =====================================================
  // ESTADO: CLIENTE NO AUTENTICADO
  // =====================================================

  if (!autenticado) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-[#F5F1EB] px-4 py-12">

        <section className="w-full max-w-md rounded-[24px] border border-[#E6DED4] bg-white p-8 text-center shadow-[0_5px_24px_rgba(41,37,34,0.045)]">

          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#702D40]/10 text-[#702D40]">
            <PackageCheck size={30} strokeWidth={1.6} />
          </div>

          <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#702D40]">
            Tu cuenta
          </p>

          <h1 className="font-serif text-2xl font-medium text-[#292522] sm:text-3xl">
            Inicia sesión
          </h1>

          <p className="mt-3 text-xs leading-6 text-[#827970] sm:text-sm">
            Para consultar tus compras anteriores y conocer
            el estado actual de cada pedido, debes ingresar
            a tu cuenta.
          </p>

          <Link
            to="/login-cliente"
            className="mt-7 inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#702D40] px-6 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#592232] hover:shadow-md"
          >
            Iniciar sesión

            <ArrowRight size={15} />
          </Link>

        </section>

      </main>
    );
  }

  // =====================================================
  // RENDERIZADO PRINCIPAL
  // =====================================================

  return (
    <main className="min-h-[70vh] bg-[#F5F1EB] text-[#292522]">

      <div className="mx-auto w-full max-w-[1250px] px-4 py-10 sm:px-6 sm:py-14 lg:px-10">

        {/* =====================================================
            ENCABEZADO
        ====================================================== */}

        <section className="mb-8 flex flex-col justify-between gap-5 border-b border-[#D8CFC4] pb-7 sm:flex-row sm:items-end">

          <div>

            <div className="mb-3 flex items-center gap-2">

              <span className="h-[2px] w-7 rounded-full bg-[#702D40]" />

              <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#702D40]">
                Tu cuenta · Compras
              </p>

            </div>

            <h1 className="flex items-center gap-3 font-serif text-3xl font-medium tracking-tight text-[#292522] sm:text-4xl">
              Mis pedidos
            </h1>

            <p className="mt-3 max-w-xl text-xs leading-6 text-[#827970] sm:text-sm">
              Consulta tus compras y revisa el estado actual
              de cada pedido.
            </p>

          </div>

          {/* ACTUALIZAR */}

          <button
            type="button"
            onClick={cargarPedidos}
            disabled={cargando}
            title="Sincronizar pedidos"
            className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 self-start rounded-full border border-[#D8CFC4] bg-white px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#514840] shadow-sm transition-all duration-200 hover:border-[#702D40] hover:bg-[#702D40]/5 hover:text-[#702D40] disabled:cursor-not-allowed disabled:opacity-50 sm:self-auto"
          >

            <RotateCw
              size={15}
              className={cargando ? "animate-spin text-[#702D40]" : ""}
            />

            Actualizar

          </button>

        </section>

        {/* =====================================================
            RESUMEN
        ====================================================== */}

        <section className="mb-7 grid grid-cols-2 gap-3 sm:gap-4">

          <div className="flex items-center gap-3 rounded-2xl border border-[#E6DED4] bg-white p-4 shadow-[0_3px_14px_rgba(41,37,34,0.025)] sm:p-5">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#702D40]/10 text-[#702D40]">
              <ShoppingBag size={19} />
            </div>

            <div className="min-w-0">
              <p className="font-serif text-2xl font-medium text-[#292522]">
                {pedidos.length}
              </p>

              <p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-[#9A9087]">
                Pedidos registrados
              </p>
            </div>

          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-[#E6DED4] bg-white p-4 shadow-[0_3px_14px_rgba(41,37,34,0.025)] sm:p-5">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#B7A493]/20 text-[#702D40]">
              <PackageCheck size={19} />
            </div>

            <div className="min-w-0">
              <p className="font-serif text-2xl font-medium text-[#292522]">
                {
                  pedidos.filter(
                    (pedido) =>
                      pedido.estado === ESTADOS_PEDIDO.ENTREGADO
                  ).length
                }
              </p>

              <p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-[#9A9087]">
                Pedidos entregados
              </p>
            </div>

          </div>

        </section>

        {/* =====================================================
            FILTROS POR ESTADO
        ====================================================== */}

        <section className="mb-7 rounded-2xl border border-[#E6DED4] bg-white p-4 shadow-[0_3px_14px_rgba(41,37,34,0.025)] sm:p-5">

          <div className="mb-4 flex items-center gap-2">

            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#702D40]/10 text-[#702D40]">
              <Filter size={15} />
            </div>

            <div>
              <h2 className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#292522]">
                Filtrar pedidos
              </h2>

              <p className="mt-0.5 text-[10px] text-[#9A9087]">
                Selecciona un estado para organizar tus compras.
              </p>
            </div>

          </div>

          <div className="flex gap-2 overflow-x-auto pb-1">

            {["TODOS", ...Object.values(ESTADOS_PEDIDO)].map((estado) => (
              <button
                key={estado}
                type="button"
                onClick={() => setFiltroEstado(estado)}
                aria-pressed={filtroEstado === estado}
                className={`shrink-0 cursor-pointer rounded-full border px-4 py-2.5 text-[10px] font-semibold transition-all duration-200 ${
                  filtroEstado === estado
                    ? "border-[#702D40] bg-[#702D40] text-white shadow-sm"
                    : "border-[#E6DED4] bg-[#FBF9F6] text-[#766C63] hover:border-[#702D40]/40 hover:bg-[#702D40]/5 hover:text-[#702D40]"
                }`}
              >
                {estado === "TODOS" ? "Todos los pedidos" : estado}
              </button>
            ))}

          </div>

        </section>

        {/* =====================================================
            MENSAJE DE ERROR
        ====================================================== */}

        {error && (
          <div
            role="alert"
            className="mb-6 flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-rose-700"
          >

            <AlertCircle size={19} className="mt-0.5 shrink-0" />

            <p className="text-xs leading-5">
              {error}
            </p>

          </div>
        )}

        {/* =====================================================
            ENCABEZADO DE RESULTADOS
        ====================================================== */}

        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">

          <div>
            <h2 className="font-serif text-xl font-medium text-[#292522] sm:text-2xl">
              {filtroEstado === "TODOS"
                ? "Historial de compras"
                : `Pedidos ${filtroEstado.toLowerCase()}`}
            </h2>

            <p className="mt-1 text-[10px] text-[#9A9087]">
              {cargando
                ? "Consultando tus pedidos..."
                : `${pedidosFiltrados.length} pedido(s) encontrado(s)`}
            </p>
          </div>

          <span className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#A49A90]">
            Fashion Store
          </span>

        </div>

        {/* =====================================================
            CARGANDO
        ====================================================== */}

        {cargando && (
          <div className="space-y-4">

            {[1, 2].map((item) => (
              <div
                key={item}
                className="animate-pulse rounded-2xl border border-[#E6DED4] bg-white p-6"
              >

                <div className="mb-5 h-4 w-1/3 rounded bg-[#EDE7DF]" />

                <div className="mb-3 h-3 w-1/2 rounded bg-[#EDE7DF]" />

                <div className="h-3 w-1/4 rounded bg-[#EDE7DF]" />

              </div>
            ))}

          </div>
        )}

        {/* =====================================================
            ESTADO VACÍO
        ====================================================== */}

        {!cargando && pedidosFiltrados.length === 0 && (
          <section className="flex min-h-[330px] flex-col items-center justify-center rounded-[22px] border border-dashed border-[#D8CFC4] bg-white/70 px-5 py-12 text-center">

            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#702D40]/10 text-[#702D40]">
              <ShoppingBag size={28} strokeWidth={1.5} />
            </div>

            <h3 className="font-serif text-xl font-medium text-[#292522] sm:text-2xl">
              {pedidos.length === 0
                ? "Aún no tienes pedidos registrados"
                : "No hay pedidos con este estado"}
            </h3>

            <p className="mt-2 max-w-sm text-xs leading-6 text-[#827970]">
              {pedidos.length === 0
                ? "Explora nuestra tienda y encuentra prendas que reflejen tu estilo. Cuando realices una compra, aparecerá aquí."
                : "Prueba seleccionando otro estado para consultar tus pedidos."}
            </p>

            {pedidos.length === 0 ? (
              <Link
                to="/productos"
                className="mt-6 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-[#702D40] px-6 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#592232] hover:shadow-md"
              >
                Explorar productos

                <ArrowRight size={14} />
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => setFiltroEstado("TODOS")}
                className="mt-6 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-[#D8CFC4] bg-white px-6 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-[#702D40] transition-all duration-200 hover:border-[#702D40] hover:bg-[#702D40]/5"
              >
                Ver todos los pedidos

                <ArrowRight size={14} />
              </button>
            )}

          </section>
        )}

        {/* =====================================================
            LISTADO DE PEDIDOS
        ====================================================== */}

        {!cargando && pedidosFiltrados.length > 0 && (
          <section className="space-y-4">

            {pedidosFiltrados.map((pedido) => {
              const cfg =
                ESTADO_CONFIG[pedido.estado] ||
                ESTADO_CONFIG[ESTADOS_PEDIDO.PENDIENTE];

              const totalItems = (pedido.items || []).reduce(
                (total, item) =>
                  total + (Number(item.cantidad) || 0),
                0
              );

              return (
                <article
                  key={pedido.id}
                  className="rounded-[20px] border border-[#E6DED4] bg-white p-5 shadow-[0_3px_14px_rgba(41,37,34,0.025)] transition-all duration-300 hover:border-[#D8CFC4] hover:shadow-md sm:p-6"
                >

                  <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

                    {/* INFORMACIÓN DEL PEDIDO */}

                    <div className="min-w-0 flex-1">

                      <div className="mb-3 flex flex-wrap items-center gap-3">

                        <h3 className="font-serif text-xl font-medium text-[#292522]">
                          Pedido #{String(pedido.id).slice(-8)}
                        </h3>

                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[9px] font-bold ${cfg.bg}`}
                        >

                          <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} />

                          {cfg.label}

                        </span>

                      </div>

                      {/* FECHA Y ARTÍCULOS */}

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] text-[#827970]">

                        <span className="flex items-center gap-1.5">
                          <CalendarDays size={13} className="text-[#A49A90]" />
                          {formatearFecha(pedido.fecha)}
                        </span>

                        <span className="hidden text-[#D8CFC4] sm:inline">
                          |
                        </span>

                        <span>
                          {totalItems} prenda(s)
                        </span>

                      </div>

                      {/* RESUMEN DE PRODUCTOS */}

                      <div className="mt-4 border-t border-[#F0EBE5] pt-3">

                        <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#9A9087]">
                          Productos
                        </p>

                        <div className="flex flex-wrap gap-x-2 gap-y-1 text-xs text-[#766C63]">

                          {(pedido.items || []).map((item, index) => (
                            <span key={`${pedido.id}-${index}`}>
                              {item.nombre}

                              <strong className="ml-1 font-semibold text-[#514840]">
                                x{item.cantidad}
                              </strong>

                              {index < (pedido.items || []).length - 1 && (
                                <span className="ml-2 text-[#C8BDB1]">
                                  ·
                                </span>
                              )}
                            </span>
                          ))}

                        </div>

                      </div>

                    </div>

                    {/* TOTAL Y DETALLE */}

                    <div className="flex items-center justify-between gap-4 border-t border-[#F0EBE5] pt-4 md:min-w-[185px] md:flex-col md:items-end md:justify-center md:border-l md:border-t-0 md:pl-6 md:pt-0">

                      <div className="md:text-right">

                        <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#9A9087]">
                          Total del pedido
                        </p>

                        <p className="font-serif text-2xl font-medium text-[#702D40]">
                          S/ {Number(pedido.total || 0).toFixed(2)}
                        </p>

                      </div>

                      <button
                        type="button"
                        onClick={() => setPedidoSeleccionado(pedido)}
                        className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#D8CFC4] bg-[#FBF9F6] px-4 py-2 text-[9px] font-bold uppercase tracking-[0.08em] text-[#702D40] transition-all duration-200 hover:border-[#702D40] hover:bg-[#702D40] hover:text-white"
                      >

                        <Eye size={14} />

                        Ver detalles

                      </button>

                    </div>

                  </div>

                </article>
              );
            })}

          </section>
        )}

      </div>

      {/* =====================================================
          MODAL DE DETALLE
      ====================================================== */}

      {pedidoSeleccionado && (
        <DetallePedidoModal
          pedido={pedidoSeleccionado}
          onClose={() => setPedidoSeleccionado(null)}
        />
      )}

    </main>
  );
};

export default MisPedidos;


