import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import {
  Filter,
  X,
  Tag,
  Search,
  AlertTriangle,
  RotateCcw,
  SlidersHorizontal,
  PackageSearch,
} from "lucide-react";

import { productosService } from "../services/productosService";
import ProductCard from "../components/ProductCard";

const Productos = () => {
  // =====================================================
  // PARÁMETROS DE LA URL
  // =====================================================

  const [searchParams] = useSearchParams();

  const categoriaURL = searchParams.get("categoria");

  // =====================================================
  // ESTADOS
  // =====================================================

  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);

  const [filtroCategoria, setFiltroCategoria] = useState(
    categoriaURL || "todos"
  );

  const [filtroOferta, setFiltroOferta] = useState(false);
  const [filtroBajoStock, setFiltroBajoStock] = useState(false);

  const [busqueda, setBusqueda] = useState("");

  // =====================================================
  // SINCRONIZAR CATEGORÍA CON LA URL
  // =====================================================

  useEffect(() => {
    const categoria = searchParams.get("categoria");

    setFiltroCategoria(categoria || "todos");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [searchParams]);

  // =====================================================
  // CARGAR PRODUCTOS
  // =====================================================

  useEffect(() => {
    const cargarProductos = async () => {
      setLoading(true);

      try {
        const data = await productosService.obtenerProductos();

        setProductos(data);
      } catch (error) {
        console.error("Error al cargar productos:", error);
      } finally {
        setLoading(false);
      }
    };

    cargarProductos();
  }, []);

  // =====================================================
  // BÚSQUEDA POR ID
  // =====================================================

  const esBusquedaPorId = busqueda.trim().startsWith("#");

  // =====================================================
  // FILTRAR PRODUCTOS
  // =====================================================

  const productosFiltrados = useMemo(() => {
    const query = busqueda.trim();

    const esPorId = query.startsWith("#");

    const idBuscado = esPorId
      ? query.slice(1).trim().toLowerCase()
      : "";

    return productos.filter((producto) => {
      // -----------------------------------------------
      // BÚSQUEDA
      // -----------------------------------------------

      let coincideBusqueda = true;

      if (query) {
        if (esPorId) {
          coincideBusqueda = idBuscado
            ? String(producto.id).toLowerCase().includes(idBuscado)
            : true;
        } else {
          const termino = query.toLowerCase();

          coincideBusqueda =
            producto.nombre?.toLowerCase().includes(termino) ||
            producto.categoria?.toLowerCase().includes(termino);
        }
      }

      // -----------------------------------------------
      // CATEGORÍA
      // -----------------------------------------------

      const cumpleCategoria =
        filtroCategoria === "todos" ||
        producto.categoria === filtroCategoria;

      // -----------------------------------------------
      // OFERTAS
      // -----------------------------------------------

      const cumpleOferta =
        !filtroOferta || producto.oferta === true;

      // -----------------------------------------------
      // STOCK BAJO
      // -----------------------------------------------

      const cumpleBajoStock =
        !filtroBajoStock || Number(producto.stock) <= 5;

      return (
        coincideBusqueda &&
        cumpleCategoria &&
        cumpleOferta &&
        cumpleBajoStock
      );
    });
  }, [
    productos,
    filtroCategoria,
    filtroOferta,
    filtroBajoStock,
    busqueda,
  ]);

  // =====================================================
  // CONTAR PRODUCTOS POR CATEGORÍA
  // =====================================================

  const getCategoriaCount = (categoria) => {
    if (categoria === "todos") {
      return productos.length;
    }

    return productos.filter(
      (producto) => producto.categoria === categoria
    ).length;
  };

  // =====================================================
  // LIMPIAR FILTROS
  // =====================================================

  const limpiarFiltros = () => {
    setFiltroCategoria("todos");
    setFiltroOferta(false);
    setFiltroBajoStock(false);
    setBusqueda("");
  };

  // =====================================================
  // CANTIDAD DE FILTROS ACTIVOS
  // =====================================================

  const cantidadFiltrosActivos = [
    filtroCategoria !== "todos",
    filtroOferta,
    filtroBajoStock,
    Boolean(busqueda.trim()),
  ].filter(Boolean).length;

  // =====================================================
  // RENDERIZADO
  // =====================================================

  return (
    <div className="min-h-[70vh] bg-[#F5F1EB] text-[#292522]">

      <div className="mx-auto w-full max-w-[1500px] px-4 py-8 sm:px-6 sm:py-10 lg:px-10">

        {/* =====================================================
            ENCABEZADO DEL CATÁLOGO
        ====================================================== */}

        <section className="mb-8 flex flex-col justify-between gap-5 border-b border-[#D8CFC4] pb-7 sm:flex-row sm:items-end">

          <div>

            <div className="mb-3 flex items-center gap-2">

              <span className="h-[2px] w-7 rounded-full bg-[#702D40]" />

              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#702D40]">
                Fashion Store · Colección
              </p>

            </div>

            <h1 className="font-serif text-3xl font-medium tracking-tight text-[#292522] sm:text-4xl lg:text-[42px]">
              Nuestros productos
            </h1>

            <p className="mt-3 max-w-xl text-xs leading-6 text-[#827970] sm:text-sm">
              Explora nuestra colección y encuentra prendas
              que combinen con tu estilo y personalidad.
            </p>

          </div>

          {/* CONTADOR DE RESULTADOS */}

          <div className="flex items-center gap-3 self-start rounded-xl border border-[#E4DBD0] bg-white/70 px-4 py-3 sm:self-auto">

            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#702D40]/10 text-[#702D40]">
              <PackageSearch size={20} strokeWidth={1.7} />
            </div>

            <div>

              <p className="text-xl font-bold leading-none text-[#292522]">
                {productosFiltrados.length}
              </p>

              <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#9A9087]">
                Productos encontrados
              </p>

            </div>

          </div>

        </section>

        {/* =====================================================
            PANEL DE FILTROS
        ====================================================== */}

        <section
          aria-label="Filtros de productos"
          className="mb-8 overflow-hidden rounded-2xl border border-[#E6DED4] bg-white shadow-[0_3px_14px_rgba(41,37,34,0.035)]"
        >

          {/* CABECERA DEL PANEL */}

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EEE8E0] bg-[#FCFAF7] px-4 py-4 sm:px-5">

            <div className="flex items-center gap-2.5">

              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#702D40]/10 text-[#702D40]">
                <SlidersHorizontal size={17} />
              </div>

              <div>

                <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#292522]">
                  Filtra tu búsqueda
                </h2>

                <p className="mt-1 text-[10px] text-[#9A9087]">
                  Encuentra fácilmente lo que necesitas.
                </p>

              </div>

            </div>

            {/* CANTIDAD DE FILTROS ACTIVOS */}

            {cantidadFiltrosActivos > 0 && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#702D40]/10 px-3 py-1.5 text-[9px] font-semibold text-[#702D40]">

                <Filter size={12} />

                {cantidadFiltrosActivos} filtros activos

              </span>
            )}

          </div>

          {/* CONTROLES DE BÚSQUEDA */}

          <div className="p-4 sm:p-5">

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(210px,0.75fr)]">

              {/* CAMPO DE BÚSQUEDA */}

              <div>

                <label
                  htmlFor="buscar-producto"
                  className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#766C63]"
                >
                  Buscar producto
                </label>

                <div className="relative">

                  <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">

                    {esBusquedaPorId ? (
                      <span className="font-mono text-sm font-bold text-[#702D40]">
                        #
                      </span>
                    ) : (
                      <Search
                        size={16}
                        className="text-[#A49A90]"
                      />
                    )}

                  </span>

                  <input
                    id="buscar-producto"
                    type="text"
                    placeholder="Nombre, categoría o ID del producto (ej: #1)"
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                    className={`w-full rounded-xl border bg-[#FBF9F6] py-3 pl-10 pr-10 text-xs text-[#292522] outline-none transition-all duration-200 placeholder:text-[#AAA198] focus:border-[#702D40] focus:ring-2 focus:ring-[#702D40]/10 ${
                      esBusquedaPorId
                        ? "border-[#B7A493] font-mono"
                        : "border-[#E6DED4]"
                    }`}
                  />

                  {busqueda && (
                    <button
                      type="button"
                      onClick={() => setBusqueda("")}
                      className="absolute inset-y-0 right-0 flex items-center pr-3 text-[#A49A90] transition-colors hover:text-[#702D40]"
                      title="Limpiar búsqueda"
                      aria-label="Limpiar búsqueda"
                    >
                      <X size={16} />
                    </button>
                  )}

                </div>

              </div>

              {/* SELECTOR DE CATEGORÍA */}

              <div>

                <label
                  htmlFor="filtro-categoria"
                  className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#766C63]"
                >
                  Categoría
                </label>

                <select
                  id="filtro-categoria"
                  value={filtroCategoria}
                  onChange={(e) => setFiltroCategoria(e.target.value)}
                  className="w-full cursor-pointer rounded-xl border border-[#E6DED4] bg-[#FBF9F6] px-4 py-3 text-xs text-[#514840] outline-none transition-all duration-200 focus:border-[#702D40] focus:ring-2 focus:ring-[#702D40]/10"
                >

                  <option value="todos">
                    Todas las categorías ({getCategoriaCount("todos")})
                  </option>

                  <option value="Hombre">
                    Hombre ({getCategoriaCount("Hombre")})
                  </option>

                  <option value="Mujer">
                    Mujer ({getCategoriaCount("Mujer")})
                  </option>

                </select>

              </div>

            </div>

            {/* FILTROS ADICIONALES */}

            <div className="mt-5 flex flex-col gap-4 border-t border-[#EEE8E0] pt-4 sm:flex-row sm:items-center sm:justify-between">

              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">

                {/* FILTRO DE OFERTAS */}

                <label className="group flex cursor-pointer select-none items-center gap-2.5">

                  <input
                    type="checkbox"
                    checked={filtroOferta}
                    onChange={(e) => setFiltroOferta(e.target.checked)}
                    className="h-4 w-4 cursor-pointer rounded border-[#D8CFC4] accent-[#702D40] focus:ring-[#702D40]/20"
                  />

                  <Tag
                    size={15}
                    className="text-[#702D40]"
                  />

                  <span className="text-xs text-[#766C63] transition-colors group-hover:text-[#292522]">
                    En promoción
                  </span>

                </label>

                {/* FILTRO DE STOCK */}

                <label className="group flex cursor-pointer select-none items-center gap-2.5">

                  <input
                    type="checkbox"
                    checked={filtroBajoStock}
                    onChange={(e) => setFiltroBajoStock(e.target.checked)}
                    className="h-4 w-4 cursor-pointer rounded border-[#D8CFC4] accent-[#702D40] focus:ring-[#702D40]/20"
                  />

                  <AlertTriangle
                    size={15}
                    className="text-[#A47A3F]"
                  />

                  <span className="text-xs text-[#766C63] transition-colors group-hover:text-[#292522]">
                    Stock bajo (≤ 5)
                  </span>

                </label>

              </div>

              {/* LIMPIAR FILTROS */}

              <button
                type="button"
                onClick={limpiarFiltros}
                disabled={cantidadFiltrosActivos === 0}
                className="inline-flex items-center justify-center gap-2 self-start rounded-full border border-[#E6DED4] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#827970] transition-all duration-200 hover:border-[#702D40]/30 hover:bg-[#702D40]/5 hover:text-[#702D40] disabled:cursor-not-allowed disabled:opacity-40 sm:self-auto"
              >

                <RotateCcw size={13} />

                Limpiar filtros

              </button>

            </div>

          </div>

          {/* FILTROS ACTIVOS */}

          {cantidadFiltrosActivos > 0 && (
            <div className="flex flex-wrap items-center gap-2 border-t border-[#EEE8E0] bg-[#FCFAF7] px-4 py-3 sm:px-5">

              <span className="mr-1 text-[9px] font-semibold uppercase tracking-[0.1em] text-[#9A9087]">
                Filtros:
              </span>

              {/* BÚSQUEDA ACTIVA */}

              {busqueda && (
                <button
                  type="button"
                  onClick={() => setBusqueda("")}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D8CFC4] bg-white px-3 py-1.5 text-[9px] font-medium text-[#766C63] transition-colors hover:border-[#702D40]/40 hover:text-[#702D40]"
                >

                  {esBusquedaPorId
                    ? `ID: #${busqueda.slice(1).trim()}`
                    : `Búsqueda: "${busqueda}"`}

                  <X size={11} />

                </button>
              )}

              {/* CATEGORÍA ACTIVA */}

              {filtroCategoria !== "todos" && (
                <button
                  type="button"
                  onClick={() => setFiltroCategoria("todos")}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D8CFC4] bg-white px-3 py-1.5 text-[9px] font-medium text-[#766C63] transition-colors hover:border-[#702D40]/40 hover:text-[#702D40]"
                >

                  {filtroCategoria}

                  <X size={11} />

                </button>
              )}

              {/* OFERTA ACTIVA */}

              {filtroOferta && (
                <button
                  type="button"
                  onClick={() => setFiltroOferta(false)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#702D40]/20 bg-[#702D40]/5 px-3 py-1.5 text-[9px] font-medium text-[#702D40] transition-colors hover:bg-[#702D40]/10"
                >

                  En promoción

                  <X size={11} />

                </button>
              )}

              {/* STOCK ACTIVO */}

              {filtroBajoStock && (
                <button
                  type="button"
                  onClick={() => setFiltroBajoStock(false)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#A47A3F]/20 bg-[#A47A3F]/5 px-3 py-1.5 text-[9px] font-medium text-[#906A2E] transition-colors hover:bg-[#A47A3F]/10"
                >

                  Stock bajo

                  <X size={11} />

                </button>
              )}

            </div>
          )}

        </section>

        {/* =====================================================
            RESULTADOS
        ====================================================== */}

        <section aria-label="Resultados del catálogo">

          {/* ENCABEZADO DE RESULTADOS */}

          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

            <div>

              <h2 className="font-serif text-xl font-medium text-[#292522] sm:text-2xl">
                {filtroCategoria === "todos"
                  ? "Nuestra colección"
                  : `Colección ${filtroCategoria}`}
              </h2>

              <p className="mt-1 text-[10px] text-[#9A9087]">
                {loading
                  ? "Estamos preparando el catálogo..."
                  : `${productosFiltrados.length} de ${productos.length} productos`}
              </p>

            </div>

            <div className="flex items-center gap-2 text-[#A49A90]">

              <Filter size={14} />

              <span className="text-[9px] font-semibold uppercase tracking-[0.12em]">
                Catálogo
              </span>

            </div>

          </div>

          {/* =====================================================
              CARGANDO PRODUCTOS
          ====================================================== */}

          {loading ? (

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">

              {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                <div
                  key={item}
                  className="overflow-hidden rounded-[18px] border border-[#E8E0D7] bg-white"
                >

                  <div className="aspect-[4/4.5] animate-pulse bg-[#EDE7DF]" />

                  <div className="space-y-3 p-3.5 sm:p-4">

                    <div className="h-2.5 w-1/3 animate-pulse rounded bg-[#EDE7DF]" />

                    <div className="h-3 w-3/4 animate-pulse rounded bg-[#EDE7DF]" />

                    <div className="h-5 w-1/2 animate-pulse rounded bg-[#EDE7DF]" />

                    <div className="h-9 w-full animate-pulse rounded-full bg-[#EDE7DF]" />

                  </div>

                </div>
              ))}

            </div>

          ) : (

            <>
              {/* =====================================================
                  SIN RESULTADOS
              ====================================================== */}

              {productosFiltrados.length === 0 ? (

                <div className="flex min-h-[360px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#D8CFC4] bg-white/65 px-5 py-12 text-center">

                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#702D40]/10 text-[#702D40]">

                    <PackageSearch size={28} strokeWidth={1.5} />

                  </div>

                  <h3 className="font-serif text-xl font-medium text-[#292522] sm:text-2xl">
                    No encontramos productos
                  </h3>

                  <p className="mt-2 max-w-sm text-xs leading-6 text-[#827970]">
                    No hay productos que coincidan con tu búsqueda
                    o los filtros seleccionados. Prueba con otros
                    criterios.
                  </p>

                  <button
                    type="button"
                    onClick={limpiarFiltros}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#702D40] px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.1em] text-white transition-all duration-200 hover:bg-[#592232] hover:shadow-md"
                  >

                    <RotateCcw size={14} />

                    Limpiar filtros

                  </button>

                </div>

              ) : (

                /* =====================================================
                   GRID DE PRODUCTOS
                ====================================================== */

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">

                  {productosFiltrados.map((producto) => (
                    <ProductCard
                      key={producto.id}
                      producto={producto}
                    />
                  ))}

                </div>

              )}

            </>

          )}

        </section>

      </div>

    </div>
  );
};

export default Productos;


