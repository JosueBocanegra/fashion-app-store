
import { useEffect } from "react";
import { Link } from "react-router-dom";

import {
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  ArrowLeft,
  ArrowRight,
  Tag,
  PackageCheck,
  ShoppingCart,
} from "lucide-react";

import { useCarrito } from "../context/CarritoContext";

// =====================================================
// FUNCIONES AUXILIARES
// =====================================================

const resolverRutaImagen = (imagen, nombre = "Producto") => {
  if (!imagen) {
    return `https://via.placeholder.com/400x450/F5F1EB/827970?text=${encodeURIComponent(nombre)}`;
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
    ? `S/ ${valor.toFixed(2)}`
    : "S/ 0.00";
};

// =====================================================
// COMPONENTE PRINCIPAL
// =====================================================

const Carrito = () => {
  const {
    carrito,
    eliminarDelCarrito,
    cambiarCantidad,
    vaciarCarrito,
    totalCarrito,
    sincronizarCarrito,
    avisoCarrito,
    limpiarAvisoCarrito,
  } = useCarrito();

  useEffect(() => {
    sincronizarCarrito();
  }, [sincronizarCarrito]);

  // =====================================================
  // CANTIDAD TOTAL DE ARTÍCULOS
  // =====================================================

  const cantidadArticulos = carrito.reduce(
    (total, producto) =>
      total + Number(producto.cantidad || 0),
    0
  );

  // =====================================================
  // CARRITO VACÍO
  // =====================================================

  if (carrito.length === 0) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-[#F5F1EB] px-4 py-12">

        <section className="w-full max-w-md rounded-[24px] border border-[#E6DED4] bg-white p-8 text-center shadow-[0_5px_24px_rgba(41,37,34,0.045)] sm:p-10">

          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#702D40]/10 text-[#702D40]">
            <ShoppingBag size={36} strokeWidth={1.5} />
          </div>

          <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#702D40]">
            Fashion Store
          </p>

          <h1 className="font-serif text-2xl font-medium text-[#292522] sm:text-3xl">
            Tu carrito está vacío
          </h1>

          <p className="mt-3 text-xs leading-6 text-[#827970] sm:text-sm">
            Todavía no has agregado productos.
            Explora nuestra colección y encuentra
            prendas que reflejen tu estilo.
          </p>

          <Link
            to="/productos"
            className="mt-7 inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#702D40] px-6 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#592232] hover:shadow-md"
          >
            <ArrowLeft size={15} />

            Explorar productos
          </Link>

        </section>

      </main>
    );
  }

  // =====================================================
  // RENDERIZADO DEL CARRITO
  // =====================================================

  return (
    <main className="min-h-[70vh] bg-[#F5F1EB] text-[#292522]">

      <div className="mx-auto w-full max-w-[1300px] px-4 py-10 sm:px-6 sm:py-14 lg:px-10">

        {avisoCarrito && (
          <div
            role="status"
            className="mb-6 flex items-start justify-between gap-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800"
          >
            <span>{avisoCarrito}</span>
            <button
              type="button"
              onClick={limpiarAvisoCarrito}
              className="shrink-0 font-semibold uppercase tracking-[0.08em] hover:underline"
            >
              Entendido
            </button>
          </div>
        )}

        {/* =====================================================
            ENCABEZADO
        ====================================================== */}

        <section className="mb-8 flex flex-col justify-between gap-5 border-b border-[#D8CFC4] pb-7 sm:flex-row sm:items-end">

          <div>

            <div className="mb-3 flex items-center gap-2">

              <span className="h-[2px] w-7 rounded-full bg-[#702D40]" />

              <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#702D40]">
                Tu selección · Fashion Store
              </p>

            </div>

            <h1 className="font-serif text-3xl font-medium tracking-tight text-[#292522] sm:text-4xl">
              Mi carrito
            </h1>

            <p className="mt-3 text-xs leading-6 text-[#827970] sm:text-sm">
              Revisa tus productos y prepara tu próxima compra.
            </p>

          </div>

          {/* VACIAR CARRITO */}

          <button
            type="button"
            onClick={vaciarCarrito}
            className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 self-start rounded-full border border-[#E7D3D0] bg-white px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[0.08em] text-[#923E45] transition-all duration-200 hover:border-[#923E45] hover:bg-[#F9EEEE] sm:self-auto"
          >
            <Trash2 size={14} />

            Vaciar carrito
          </button>

        </section>

        {/* =====================================================
            CONTENIDO PRINCIPAL
        ====================================================== */}

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_350px] lg:gap-8">

          {/* =====================================================
              LISTADO DE PRODUCTOS
          ====================================================== */}

          <section>

            <div className="mb-4 flex items-center justify-between gap-3">

              <h2 className="font-serif text-xl font-medium text-[#292522] sm:text-2xl">
                Productos seleccionados
              </h2>

              <span className="rounded-full border border-[#D8CFC4] bg-white px-3 py-1.5 text-[9px] font-semibold text-[#766C63]">
                {carrito.length} producto(s)
              </span>

            </div>

            <div className="space-y-4">

              {carrito.map((producto) => {

                const nombre = producto.nombre || "Producto";
                const categoria = producto.categoria || "General";

                const precioFinal = Number(producto.precioFinal || 0);
                const precioOriginal = Number(producto.precio || 0);

                const cantidad = Number(producto.cantidad || 1);
                const stockDisponible = Number(producto.stock ?? 0);

                const sinStock =
                  !Number.isFinite(stockDisponible) ||
                  stockDisponible <= 0;

                const rutaImagen = resolverRutaImagen(
                  producto.imagen,
                  nombre
                );

                const subtotal = precioFinal * cantidad;

                return (
                  <article
                    key={producto.id}
                    className="overflow-hidden rounded-[20px] border border-[#E6DED4] bg-white p-4 shadow-[0_3px_14px_rgba(41,37,34,0.025)] transition-all duration-300 hover:border-[#D8CFC4] hover:shadow-md sm:p-5"
                  >

                    <div className="flex flex-col gap-4 sm:flex-row sm:gap-5">

                      {/* IMAGEN */}

                      <div className="relative h-40 w-full shrink-0 overflow-hidden rounded-xl bg-[#F3EEE7] sm:h-36 sm:w-32">

                        <img
                          src={rutaImagen}
                          alt={nombre}
                          draggable="false"
                          loading="lazy"
                          className="h-full w-full object-contain p-4"
                          onError={(e) => {
                            e.currentTarget.onerror = null;

                            e.currentTarget.src =
                              "https://via.placeholder.com/400x450/F5F1EB/827970?text=Fashion+Store";
                          }}
                        />

                        {producto.oferta && (
                          <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-[#702D40] px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.08em] text-white shadow-sm">
                            <Tag size={10} />
                            Oferta
                          </span>
                        )}

                      </div>

                      {/* INFORMACIÓN DEL PRODUCTO */}

                      <div className="flex min-w-0 flex-1 flex-col">

                        {/* NOMBRE Y ELIMINAR */}

                        <div className="flex items-start justify-between gap-3">

                          <div className="min-w-0">

                            <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.15em] text-[#9A9087]">
                              {categoria}
                            </p>

                            <h3
                              title={nombre}
                              className="line-clamp-2 text-sm font-semibold leading-5 text-[#292522] sm:text-base"
                            >
                              {nombre}
                            </h3>

                            <div className="mt-2 flex items-center gap-1.5">

                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  sinStock
                                    ? "bg-[#923E45]"
                                    : "bg-[#7A987D]"
                                }`}
                              />

                              <span
                                className={`text-[9px] font-medium ${
                                  sinStock
                                    ? "text-[#923E45]"
                                    : "text-[#667B69]"
                                }`}
                              >
                                {sinStock ? "No disponible" : "Disponible"}
                              </span>

                            </div>

                          </div>

                          <button
                            type="button"
                            onClick={() => eliminarDelCarrito(producto.id)}
                            title="Eliminar producto"
                            aria-label={`Eliminar ${nombre} del carrito`}
                            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#A49A90] transition-colors hover:bg-[#F9EEEE] hover:text-[#923E45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#923E45]"
                          >
                            <Trash2 size={17} />
                          </button>

                        </div>

                        {/* PRECIO, CANTIDAD Y SUBTOTAL */}

                        <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-t border-[#F0EBE5] pt-4">

                          {/* PRECIO UNITARIO */}

                          <div>

                            <p className="mb-1 text-[9px] font-medium uppercase tracking-[0.1em] text-[#9A9087]">
                              Precio unitario
                            </p>

                            {producto.oferta ? (
                              <div>

                                <p className="text-[10px] text-[#A49A90] line-through">
                                  {formatearPrecio(precioOriginal)}
                                </p>

                                <p className="text-lg font-bold text-[#702D40]">
                                  {formatearPrecio(precioFinal)}
                                </p>

                              </div>
                            ) : (
                              <p className="text-lg font-bold text-[#292522]">
                                {formatearPrecio(precioFinal)}
                              </p>
                            )}

                          </div>

                          {/* CANTIDAD */}

                          <div>

                            <p className="mb-2 text-[9px] font-medium uppercase tracking-[0.1em] text-[#9A9087]">
                              Cantidad
                            </p>

                            <div className="flex h-9 items-center overflow-hidden rounded-full border border-[#E6DED4] bg-[#FBF9F6]">

                              <button
                                type="button"
                                onClick={() =>
                                  cambiarCantidad(
                                    producto.id,
                                    cantidad - 1
                                  )
                                }
                                disabled={cantidad <= 1}
                                aria-label={`Reducir cantidad de ${nombre}`}
                                className="flex h-full w-9 cursor-pointer items-center justify-center text-[#766C63] transition-colors hover:bg-[#702D40]/10 hover:text-[#702D40] disabled:cursor-not-allowed disabled:opacity-35"
                              >
                                <Minus size={13} />
                              </button>

                              <span className="min-w-8 text-center text-xs font-bold tabular-nums text-[#292522]">
                                {cantidad}
                              </span>

                              <button
                                type="button"
                                onClick={() =>
                                  cambiarCantidad(
                                    producto.id,
                                    cantidad + 1
                                  )
                                }
                                disabled={
                                  cantidad >= stockDisponible
                                }
                                aria-label={`Aumentar cantidad de ${nombre}`}
                                className="flex h-full w-9 cursor-pointer items-center justify-center text-[#766C63] transition-colors hover:bg-[#702D40]/10 hover:text-[#702D40] disabled:cursor-not-allowed disabled:opacity-35"
                              >
                                <Plus size={13} />
                              </button>

                            </div>

                          </div>

                          {/* SUBTOTAL */}

                          <div className="ml-auto text-right">

                            <p className="mb-1 text-[9px] font-medium uppercase tracking-[0.1em] text-[#9A9087]">
                              Subtotal
                            </p>

                            <p className="text-lg font-bold text-[#702D40]">
                              {formatearPrecio(subtotal)}
                            </p>

                          </div>

                        </div>

                      </div>

                    </div>

                  </article>
                );
              })}

            </div>

            {/* SEGUIR COMPRANDO */}

            <Link
              to="/productos"
              className="mt-6 inline-flex cursor-pointer items-center gap-2 text-[10px] font-bold uppercase tracking-[0.1em] text-[#702D40] transition-colors hover:text-[#292522]"
            >
              <ArrowLeft size={15} />

              Seguir comprando
            </Link>

          </section>

          {/* =====================================================
              RESUMEN DE COMPRA
          ====================================================== */}

          <aside className="lg:sticky lg:top-28">

            <div className="overflow-hidden rounded-[22px] border border-[#E6DED4] bg-white shadow-[0_4px_18px_rgba(41,37,34,0.04)]">

              {/* CABECERA */}

              <div className="border-b border-[#EEE8E0] bg-[#FCFAF7] p-5 sm:p-6">

                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#702D40]/10 text-[#702D40]">
                    <ShoppingCart size={19} />
                  </div>

                  <div>
                    <h2 className="font-serif text-xl font-medium text-[#292522]">
                      Resumen de compra
                    </h2>

                    <p className="mt-0.5 text-[9px] text-[#9A9087]">
                      Revisa el total de tu pedido.
                    </p>
                  </div>

                </div>

              </div>

              {/* DETALLE */}

              <div className="p-5 sm:p-6">

                <div className="space-y-4">

                  <div className="flex items-center justify-between gap-3">

                    <span className="text-xs text-[#827970]">
                      Productos
                    </span>

                    <span className="text-xs font-semibold text-[#514840]">
                      {carrito.length}
                    </span>

                  </div>

                  <div className="flex items-center justify-between gap-3">

                    <span className="text-xs text-[#827970]">
                      Cantidad de artículos
                    </span>

                    <span className="text-xs font-semibold text-[#514840]">
                      {cantidadArticulos}
                    </span>

                  </div>

                  <div className="flex items-center justify-between gap-3">

                    <span className="text-xs text-[#827970]">
                      Subtotal
                    </span>

                    <span className="text-xs font-semibold text-[#514840]">
                      {formatearPrecio(totalCarrito)}
                    </span>

                  </div>

                </div>

                {/* TOTAL */}

                <div className="my-6 border-t border-dashed border-[#D8CFC4] pt-5">

                  <div className="flex items-center justify-between gap-3">

                    <span className="text-sm font-bold text-[#292522]">
                      Total
                    </span>

                    <span className="font-serif text-2xl font-medium text-[#702D40] sm:text-3xl">
                      {formatearPrecio(totalCarrito)}
                    </span>

                  </div>

                  <p className="mt-2 text-right text-[9px] text-[#9A9087]">
                    Importe total de tus productos.
                  </p>

                </div>

                {/* CONTINUAR COMPRA */}

                <Link
                  to="/datos-cliente"
                  className="flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#702D40] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#592232] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#702D40] focus-visible:ring-offset-2"
                >
                  Continuar compra

                  <ArrowRight size={15} />
                </Link>

                {/* INFORMACIÓN */}

                <div className="mt-5 flex items-start gap-2 rounded-xl bg-[#F5F1EB] p-3">

                  <PackageCheck
                    size={16}
                    className="mt-0.5 shrink-0 text-[#702D40]"
                  />

                  <p className="text-[10px] leading-5 text-[#827970]">
                    Revisa tus productos y cantidades antes
                    de continuar con tus datos de compra.
                  </p>

                </div>

              </div>

            </div>

          </aside>

        </div>

      </div>

    </main>
  );
};

export default Carrito;


