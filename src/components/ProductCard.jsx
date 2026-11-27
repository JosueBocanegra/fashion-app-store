import { useState } from "react";
import { Link } from "react-router-dom";

import {
  ShoppingCart,
  Tag,
  ZoomIn,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
} from "lucide-react";

import ImageModal from "./ImageModal";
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
    ? `S/${valor.toFixed(2)}`
    : "S/0.00";
};

// =====================================================
// COMPONENTE PRODUCT CARD
// =====================================================

const ProductCard = ({ producto }) => {
  const [modalAbierto, setModalAbierto] = useState(false);

  const { agregarAlCarrito } = useCarrito();

  // =====================================================
  // INFORMACIÓN DEL PRODUCTO
  // =====================================================

  const nombre = producto.nombre || "Producto sin nombre";
  const categoria = producto.categoria || "General";

  const stockDisponible = Number(producto.stock ?? 0);

  const sinStock =
    !Number.isFinite(stockDisponible) || stockDisponible <= 0;

  const stockBajo =
    !sinStock && stockDisponible <= 5;

  const esOferta = Boolean(producto.oferta);
  const descuento = Number(producto.descuento || 0);

  const precioOriginal = Number(producto.precio || 0);

  // Se conserva el cálculo de descuento existente.
  const precioFinal =
    esOferta && producto.descuento
      ? precioOriginal -
        (precioOriginal * descuento) / 100
      : precioOriginal;

  const rutaImagen = resolverRutaImagen(
    producto.imagen,
    nombre
  );

  // =====================================================
  // ESTADO DE INVENTARIO
  // =====================================================

  const obtenerEstadoStock = () => {
    if (sinStock) {
      return {
        texto: "Sin existencias",
        icono: AlertCircle,
        clase: "text-[#923E45]",
        punto: "bg-[#923E45]",
      };
    }

    if (stockBajo) {
      return {
        texto: `Pocas unidades (${stockDisponible})`,
        icono: AlertCircle,
        clase: "text-[#906A2E]",
        punto: "bg-[#B18A4E]",
      };
    }

    return {
      texto: `Stock: ${stockDisponible}`,
      icono: CheckCircle2,
      clase: "text-[#667B69]",
      punto: "bg-[#7A987D]",
    };
  };

  const estadoStock = obtenerEstadoStock();

  // =====================================================
  // AGREGAR AL CARRITO
  // =====================================================

  const handleAgregarCarrito = () => {
    if (sinStock) return;

    agregarAlCarrito(producto);
  };

  return (
    <>
      {/* =====================================================
          TARJETA DEL PRODUCTO
      ====================================================== */}

      <article className="group relative flex h-full flex-col overflow-hidden rounded-[18px] border border-[#E8E0D7] bg-white shadow-[0_3px_12px_rgba(41,37,34,0.035)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D5C7B8] hover:shadow-[0_12px_30px_rgba(41,37,34,0.09)]">

        {/* =====================================================
            IMAGEN DEL PRODUCTO
        ====================================================== */}

        <div className="relative overflow-hidden bg-[#F3EEE7]">

          <button
            type="button"
            onClick={() => setModalAbierto(true)}
            aria-label={`Ampliar imagen de ${nombre}`}
            title="Haz clic para ampliar la imagen"
            className="relative block aspect-[4/4.5] w-full overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#702D40]"
          >

            <img
              src={rutaImagen}
              alt={nombre}
              draggable="false"
              loading="lazy"
              className="h-full w-full object-contain p-4 transition-transform duration-500 ease-out group-hover:scale-105 sm:p-5"
              onError={(e) => {
                e.currentTarget.onerror = null;

                e.currentTarget.src =
                  "https://via.placeholder.com/400x450/F5F1EB/827970?text=Fashion+Store";
              }}
            />

            {/* INDICADOR PARA AMPLIAR */}

            <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#292522]/0 opacity-0 transition-all duration-300 group-hover:bg-[#292522]/[0.08] group-hover:opacity-100">

              <span className="inline-flex translate-y-2 items-center gap-2 rounded-full border border-white/40 bg-[#292522]/75 px-3 py-2 text-[10px] font-medium text-white opacity-0 shadow-lg backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <ZoomIn size={14} />
                Ampliar imagen
              </span>

            </div>

          </button>

          {/* INSIGNIA DE OFERTA */}

          {esOferta && (
            <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[#702D40] px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.1em] text-white shadow-sm">

              <Tag size={11} />

              Oferta

              {descuento > 0 && (
                <span className="ml-0.5 border-l border-white/30 pl-1.5">
                  -{descuento}%
                </span>
              )}

            </span>
          )}

        </div>

        {/* =====================================================
            INFORMACIÓN DEL PRODUCTO
        ====================================================== */}

        <div className="flex flex-1 flex-col p-3.5 sm:p-4">

          {/* CATEGORÍA E INVENTARIO */}

          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">

            <span className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#9A9087]">
              {categoria}
            </span>

            <span
              className={`inline-flex items-center gap-1 text-[9px] font-medium ${estadoStock.clase}`}
              title={estadoStock.texto}
            >

              <span
                className={`h-1.5 w-1.5 shrink-0 rounded-full ${estadoStock.punto}`}
              />

              {sinStock
                ? "Agotado"
                : stockBajo
                  ? "Pocas unidades"
                  : "Disponible"}

            </span>

          </div>

          {/* NOMBRE */}

          <h3
            title={nombre}
            className="min-h-[40px] line-clamp-2 text-sm font-semibold leading-5 text-[#292522] transition-colors group-hover:text-[#702D40] sm:text-[14px]"
          >
            {nombre}
          </h3>

          {/* ACCESO AL DETALLE */}

          <Link
            to={`/productos/${producto.id}`}
            className="mt-2 inline-flex w-fit items-center gap-1 text-[9px] font-semibold uppercase tracking-[0.08em] text-[#702D40] transition-colors hover:text-[#292522]"
            aria-label={`Ver detalles de ${nombre}`}
          >

            Ver detalles

            <ArrowUpRight size={12} />

          </Link>

          {/* CANTIDAD DE STOCK */}

          {!sinStock && (
            <p className="mt-1 text-[10px] text-[#9A9087]">
              {stockBajo
                ? `Quedan ${stockDisponible} unidades`
                : `Stock disponible: ${stockDisponible}`}
            </p>
          )}

          {/* =====================================================
              PRECIO
          ====================================================== */}

          <div className="mt-4 flex min-h-[55px] items-end justify-between gap-2">

            {esOferta ? (
              <div className="min-w-0">

                <p className="text-[10px] text-[#A49A90] line-through">
                  {formatearPrecio(precioOriginal)}
                </p>

                <p className="mt-0.5 text-lg font-bold tracking-tight text-[#702D40] sm:text-xl">
                  {formatearPrecio(precioFinal)}
                </p>

                {descuento > 0 && (
                  <p className="mt-0.5 text-[9px] font-semibold text-[#667B69]">
                    Ahorras {descuento}% en esta prenda
                  </p>
                )}

              </div>
            ) : (
              <div>

                <p className="text-[9px] font-medium uppercase tracking-[0.1em] text-[#9A9087]">
                  Precio
                </p>

                <p className="mt-0.5 text-lg font-bold tracking-tight text-[#292522] sm:text-xl">
                  {formatearPrecio(precioOriginal)}
                </p>

              </div>
            )}

          </div>

          {/* =====================================================
              BOTÓN DE COMPRA
          ====================================================== */}

          <button
            type="button"
            onClick={handleAgregarCarrito}
            disabled={sinStock}
            aria-label={
              sinStock
                ? `${nombre} no tiene existencias`
                : `Agregar ${nombre} al carrito`
            }
            className="mt-4 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-full bg-[#702D40] px-3 py-2.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-white transition-all duration-300 hover:bg-[#592232] hover:shadow-md hover:shadow-[#702D40]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#702D40] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-[#D7D0C9] disabled:text-[#827970] disabled:shadow-none"
          >

            {sinStock ? (
              <>
                <AlertCircle size={14} />
                Sin stock
              </>
            ) : (
              <>
                <ShoppingCart size={14} />
                Agregar
              </>
            )}

          </button>

        </div>

      </article>

      {/* =====================================================
          MODAL DE IMAGEN AMPLIADA
      ====================================================== */}

      <ImageModal
        isOpen={modalAbierto}
        onClose={() => setModalAbierto(false)}
        imagen={rutaImagen}
        nombre={nombre}
        categoria={categoria}
        precio={precioOriginal}
        descuento={descuento}
        oferta={esOferta}
      />

    </>
  );
};

export default ProductCard;


