import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Minus,
  Package,
  Plus,
  ShoppingCart,
  Tag,
  AlertCircle,
} from "lucide-react";

import { productosService } from "../services/productosService";
import { useCarrito } from "../context/CarritoContext";

// =====================================================
// FUNCIONES AUXILIARES
// =====================================================

const resolverRutaImagen = (imagen, nombre = "Producto") => {
  if (!imagen) {
    return `https://via.placeholder.com/600x650/F5F1EB/827970?text=${encodeURIComponent(nombre)}`;
  }

  if (/^(https?:\/\/|data:|blob:)/i.test(imagen)) {
    return imagen;
  }

  const nombreArchivo = imagen.split("/").pop();

  return `/assets/img/${nombreArchivo}`;
};

const formatearPrecio = (precio) => {
  const valor = Number(precio);

  return Number.isFinite(valor)
    ? `S/${valor.toFixed(2)}`
    : "S/0.00";
};

// =====================================================
// COMPONENTE DETALLE DE PRODUCTO
// =====================================================

const DetalleProducto = () => {
  const { id } = useParams();

  const { carrito, agregarAlCarrito } = useCarrito();

  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(true);

  const [cantidadSeleccionada, setCantidadSeleccionada] =
    useState(1);

  const [agregado, setAgregado] = useState(false);

  // =====================================================
  // CARGAR PRODUCTO
  // =====================================================

  useEffect(() => {
    let componenteActivo = true;

    const cargarProducto = async () => {
      setLoading(true);
      setProducto(null);
      setCantidadSeleccionada(1);
      setAgregado(false);

      try {
        const productos =
          await productosService.obtenerProductos();

        const productoEncontrado = productos.find(
          (item) => String(item.id) === String(id)
        );

        if (componenteActivo) {
          setProducto(productoEncontrado || null);
        }
      } catch (error) {
        console.error(
          "Error al cargar el detalle del producto:",
          error
        );

        if (componenteActivo) {
          setProducto(null);
        }
      } finally {
        if (componenteActivo) {
          setLoading(false);
        }
      }
    };

    cargarProducto();

    return () => {
      componenteActivo = false;
    };
  }, [id]);

  // =====================================================
  // INFORMACIÓN DEL PRODUCTO
  // =====================================================

  const stockRegistrado = Number(producto?.stock ?? 0);

  const stockDisponible = Number.isFinite(stockRegistrado)
    ? Math.max(0, stockRegistrado)
    : 0;

  const productoEnCarrito = carrito.find(
    (item) => String(item.id) === String(id)
  );

  const cantidadEnCarrito = Number(
    productoEnCarrito?.cantidad ?? 0
  );

  const unidadesDisponibles = Math.max(
    0,
    stockDisponible - cantidadEnCarrito
  );

  const sinStock = stockDisponible <= 0;

  const precioOriginal = Number(producto?.precio ?? 0);

  const descuento = Number(producto?.descuento ?? 0);

  const esOferta = Boolean(producto?.oferta);

  const tieneDescuento =
    esOferta && descuento > 0;

  const precioFinal = tieneDescuento
    ? precioOriginal - (precioOriginal * descuento) / 100
    : precioOriginal;

  const categoria = producto?.categoria || "General";

  const nombre = producto?.nombre || "Producto";

  const rutaImagen = resolverRutaImagen(
    producto?.imagen,
    nombre
  );

  // =====================================================
  // AJUSTAR CANTIDAD SEGÚN EL STOCK DISPONIBLE
  // =====================================================

  useEffect(() => {
    setCantidadSeleccionada((actual) => {
      if (unidadesDisponibles <= 0) {
        return 1;
      }

      return Math.min(
        Math.max(1, actual),
        unidadesDisponibles
      );
    });
  }, [unidadesDisponibles]);

  // =====================================================
  // ESTADO VISUAL DEL INVENTARIO
  // =====================================================

  const estadoStock = sinStock
    ? {
        texto: "Producto agotado",
        icono: AlertCircle,
        color: "text-[#923E45]",
        fondo: "bg-[#923E45]/10",
      }
    : stockDisponible <= 5
      ? {
          texto: "Pocas unidades disponibles",
          icono: AlertCircle,
          color: "text-[#906A2E]",
          fondo: "bg-[#A47A3F]/10",
        }
      : {
          texto: "Disponible",
          icono: CheckCircle2,
          color: "text-[#667B69]",
          fondo: "bg-[#667B69]/10",
        };

  const IconoStock = estadoStock.icono;

  // =====================================================
  // MODIFICAR CANTIDAD
  // =====================================================

  const disminuirCantidad = () => {
    setCantidadSeleccionada((actual) =>
      Math.max(1, actual - 1)
    );

    setAgregado(false);
  };

  const aumentarCantidad = () => {
    setCantidadSeleccionada((actual) =>
      Math.min(unidadesDisponibles, actual + 1)
    );

    setAgregado(false);
  };

  // =====================================================
  // AGREGAR AL CARRITO
  // =====================================================

  const handleAgregarCarrito = () => {
    if (!producto || unidadesDisponibles <= 0) {
      return;
    }

    const cantidadParaAgregar = Math.min(
      cantidadSeleccionada,
      unidadesDisponibles
    );

    for (let i = 0; i < cantidadParaAgregar; i++) {
      agregarAlCarrito(producto);
    }

    setAgregado(true);
    setCantidadSeleccionada(1);
  };

  // =====================================================
  // ESTADO DE CARGA
  // =====================================================

  if (loading) {
    return (
      <div className="min-h-[70vh] bg-[#F5F1EB] px-4 py-10">

        <div className="mx-auto max-w-6xl">

          <div className="mb-8 h-4 w-48 animate-pulse rounded bg-[#E5DDD3]" />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">

            <div className="aspect-square animate-pulse rounded-[24px] bg-[#E9E1D7]" />

            <div className="space-y-5 py-4">

              <div className="h-3 w-32 animate-pulse rounded bg-[#E5DDD3]" />

              <div className="h-10 w-3/4 animate-pulse rounded bg-[#E5DDD3]" />

              <div className="h-5 w-1/3 animate-pulse rounded bg-[#E5DDD3]" />

              <div className="mt-8 h-16 w-1/2 animate-pulse rounded bg-[#E5DDD3]" />

              <div className="h-24 animate-pulse rounded-xl bg-[#E5DDD3]" />

              <div className="h-12 animate-pulse rounded-full bg-[#E5DDD3]" />

            </div>

          </div>

        </div>

      </div>
    );
  }

  // =====================================================
  // PRODUCTO NO ENCONTRADO
  // =====================================================

  if (!producto) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#F5F1EB] px-4 py-12">

        <div className="w-full max-w-md rounded-[24px] border border-[#E6DED4] bg-white px-6 py-12 text-center shadow-sm">

          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#702D40]/10 text-[#702D40]">
            <Package size={28} strokeWidth={1.5} />
          </div>

          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#702D40]">
            Fashion Store
          </p>

          <h1 className="font-serif text-2xl font-medium text-[#292522]">
            Producto no encontrado
          </h1>

          <p className="mt-3 text-xs leading-6 text-[#827970]">
            No encontramos el producto solicitado.
            Es posible que ya no esté disponible o que
            el enlace no sea correcto.
          </p>

          <Link
            to="/productos"
            className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-[#702D40] px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#592232]"
          >
            <ArrowLeft size={14} />
            Volver al catálogo
          </Link>

        </div>

      </div>
    );
  }

  // =====================================================
  // VISTA PRINCIPAL
  // =====================================================

  return (
    <div className="min-h-[70vh] bg-[#F5F1EB] text-[#292522]">

      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-10">

        {/* =====================================================
            NAVEGACIÓN
        ====================================================== */}

        <nav
          aria-label="Navegación de producto"
          className="mb-8 flex flex-wrap items-center gap-2 text-[10px] text-[#9A9087]"
        >

          <Link
            to="/"
            className="transition-colors hover:text-[#702D40]"
          >
            Inicio
          </Link>

          <span>/</span>

          <Link
            to="/productos"
            className="transition-colors hover:text-[#702D40]"
          >
            Productos
          </Link>

          <span>/</span>

          <span className="max-w-[180px] truncate font-semibold text-[#702D40]">
            {nombre}
          </span>

        </nav>

        {/* =====================================================
            CONTENIDO DEL PRODUCTO
        ====================================================== */}

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-12">

          {/* =====================================================
              IMAGEN
          ====================================================== */}

          <section className="overflow-hidden rounded-[22px] border border-[#E6DED4] bg-white p-3 shadow-[0_5px_20px_rgba(41,37,34,0.04)] sm:p-5">

            <div className="relative flex aspect-[4/4.5] items-center justify-center overflow-hidden rounded-[16px] bg-[#F3EEE7]">

              <img
                src={rutaImagen}
                alt={nombre}
                draggable="false"
                className="h-full w-full object-contain p-5 transition-transform duration-500 hover:scale-[1.03] sm:p-8"
                onError={(e) => {
                  e.currentTarget.onerror = null;

                  e.currentTarget.src =
                    "https://via.placeholder.com/600x650/F5F1EB/827970?text=Fashion+Store";
                }}
              />

              {esOferta && (
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#702D40] px-4 py-2 text-[9px] font-bold uppercase tracking-[0.1em] text-white shadow-sm">

                  <Tag size={12} />

                  Oferta

                  {descuento > 0 && (
                    <span className="border-l border-white/30 pl-2">
                      -{descuento}%
                    </span>
                  )}

                </span>
              )}

            </div>

            <div className="flex items-center justify-center gap-2 px-2 pb-1 pt-4 text-[10px] text-[#9A9087]">

              <Package size={13} />

              <span>
                Información correspondiente al producto seleccionado
              </span>

            </div>

          </section>

          {/* =====================================================
              INFORMACIÓN Y COMPRA
          ====================================================== */}

          <section className="flex flex-col">

            <div className="mb-4 flex items-center gap-2">

              <span className="h-[2px] w-7 rounded-full bg-[#702D40]" />

              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#702D40]">
                Fashion Store · Detalle
              </p>

            </div>

            {/* CATEGORÍA */}

            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.17em] text-[#9A9087]">
              Colección {categoria}
            </p>

            {/* NOMBRE */}

            <h1 className="font-serif text-3xl font-medium leading-tight tracking-tight text-[#292522] sm:text-4xl lg:text-[42px]">
              {nombre}
            </h1>

            {/* ID DEL PRODUCTO */}

            <p className="mt-3 text-[10px] text-[#A49A90]">
              Código del producto: {producto.id}
            </p>

            {/* =====================================================
                PRECIO
            ====================================================== */}

            <div className="mt-7 border-y border-[#D8CFC4] py-6">

              {tieneDescuento ? (
                <div className="flex flex-wrap items-end gap-x-4 gap-y-2">

                  <div>

                    <p className="mb-1 text-[10px] font-medium uppercase tracking-[0.12em] text-[#9A9087]">
                      Precio de oferta
                    </p>

                    <p className="text-3xl font-bold tracking-tight text-[#702D40] sm:text-4xl">
                      {formatearPrecio(precioFinal)}
                    </p>

                  </div>

                  <div className="pb-1">

                    <p className="text-xs text-[#A49A90] line-through">
                      {formatearPrecio(precioOriginal)}
                    </p>

                    <p className="mt-1 text-[10px] font-semibold text-[#667B69]">
                      Ahorras {formatearPrecio(precioOriginal - precioFinal)}
                    </p>

                  </div>

                </div>
              ) : (
                <div>

                  <p className="mb-1 text-[10px] font-medium uppercase tracking-[0.12em] text-[#9A9087]">
                    Precio
                  </p>

                  <p className="text-3xl font-bold tracking-tight text-[#292522] sm:text-4xl">
                    {formatearPrecio(precioOriginal)}
                  </p>

                </div>
              )}

            </div>

            {/* =====================================================
                DISPONIBILIDAD
            ====================================================== */}

            <div className="mt-6">

              <div className={`inline-flex items-center gap-2 rounded-full px-3 py-2 ${estadoStock.fondo} ${estadoStock.color}`}>

                <IconoStock size={15} />

                <span className="text-[10px] font-semibold">
                  {estadoStock.texto}
                </span>

              </div>

              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-[10px] text-[#827970]">

                <span>
                  Stock registrado: {stockDisponible}
                </span>

                <span>
                  En tu carrito: {cantidadEnCarrito}
                </span>

              </div>

            </div>

            {/* =====================================================
                INFORMACIÓN DEL PRODUCTO
            ====================================================== */}

            <div className="mt-7 rounded-xl border border-[#E6DED4] bg-white/70 p-4 sm:p-5">

              <h2 className="mb-4 text-[10px] font-bold uppercase tracking-[0.14em] text-[#292522]">
                Información del producto
              </h2>

              <div className="grid grid-cols-2 gap-4">

                <div>

                  <p className="text-[9px] font-medium uppercase tracking-[0.1em] text-[#9A9087]">
                    Categoría
                  </p>

                  <p className="mt-1 text-xs font-semibold text-[#514840]">
                    {categoria}
                  </p>

                </div>

                <div>

                  <p className="text-[9px] font-medium uppercase tracking-[0.1em] text-[#9A9087]">
                    Identificador
                  </p>

                  <p className="mt-1 text-xs font-semibold text-[#514840]">
                    #{producto.id}
                  </p>

                </div>

                <div>

                  <p className="text-[9px] font-medium uppercase tracking-[0.1em] text-[#9A9087]">
                    Disponibilidad
                  </p>

                  <p className={`mt-1 text-xs font-semibold ${estadoStock.color}`}>
                    {sinStock ? "Agotado" : "Disponible"}
                  </p>

                </div>

                <div>

                  <p className="text-[9px] font-medium uppercase tracking-[0.1em] text-[#9A9087]">
                    Promoción
                  </p>

                  <p className="mt-1 text-xs font-semibold text-[#514840]">
                    {tieneDescuento ? `${descuento}% de descuento` : "Sin descuento"}
                  </p>

                </div>

              </div>

            </div>

            {/* =====================================================
                SELECTOR DE CANTIDAD
            ====================================================== */}

            <div className="mt-7">

              <div className="mb-3 flex items-center justify-between gap-3">

                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#766C63]">
                  Cantidad
                </p>

                <p className="text-[10px] text-[#9A9087]">
                  {unidadesDisponibles > 0
                    ? `${unidadesDisponibles} unidades disponibles para agregar`
                    : "No hay unidades adicionales disponibles"}
                </p>

              </div>

              <div className="flex h-11 w-fit items-center overflow-hidden rounded-full border border-[#D8CFC4] bg-white">

                <button
                  type="button"
                  onClick={disminuirCantidad}
                  disabled={cantidadSeleccionada <= 1}
                  aria-label="Disminuir cantidad"
                  className="flex h-full w-11 items-center justify-center text-[#766C63] transition-colors hover:bg-[#F5F1EB] hover:text-[#702D40] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <Minus size={15} />
                </button>

                <span className="min-w-10 text-center text-xs font-semibold text-[#292522]">
                  {cantidadSeleccionada}
                </span>

                <button
                  type="button"
                  onClick={aumentarCantidad}
                  disabled={
                    cantidadSeleccionada >= unidadesDisponibles
                  }
                  aria-label="Aumentar cantidad"
                  className="flex h-full w-11 items-center justify-center text-[#766C63] transition-colors hover:bg-[#F5F1EB] hover:text-[#702D40] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <Plus size={15} />
                </button>

              </div>

            </div>

            {/* =====================================================
                BOTÓN AGREGAR AL CARRITO
            ====================================================== */}

            <button
              type="button"
              onClick={handleAgregarCarrito}
              disabled={sinStock || unidadesDisponibles <= 0}
              className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#702D40] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:bg-[#592232] hover:shadow-lg hover:shadow-[#702D40]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#702D40] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-[#D7D0C9] disabled:text-[#827970] disabled:shadow-none"
            >

              <ShoppingCart size={16} />

              {sinStock
                ? "Producto agotado"
                : unidadesDisponibles <= 0
                  ? "Stock completo en tu carrito"
                  : "Agregar al carrito"}

            </button>

            {/* CONFIRMACIÓN */}

            {agregado && (
              <div
                aria-live="polite"
                className="mt-4 flex flex-col gap-3 rounded-xl border border-[#667B69]/20 bg-[#667B69]/5 p-4 sm:flex-row sm:items-center sm:justify-between"
              >

                <div className="flex items-center gap-2 text-[#667B69]">

                  <CheckCircle2 size={17} />

                  <p className="text-[10px] font-semibold">
                    Producto agregado correctamente.
                  </p>

                </div>

                <Link
                  to="/carrito"
                  className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-[#702D40] transition-colors hover:text-[#292522]"
                >
                  Ver carrito
                  <ArrowUpRight size={13} />
                </Link>

              </div>
            )}

            {/* VOLVER AL CATÁLOGO */}

            <Link
              to="/productos"
              className="mt-5 inline-flex items-center justify-center gap-2 py-3 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#827970] transition-colors hover:text-[#702D40]"
            >

              <ArrowLeft size={14} />

              Seguir explorando productos

            </Link>

          </section>

        </div>

      </div>

    </div>
  );
};

export default DetalleProducto;


