import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Grid2X2,
  Tag,
  ShoppingBag,
  ShoppingCart,
} from "lucide-react";

import { productosService } from "../services/productosService";
import ProductCard from "../components/ProductCard";
import PublicidadCarrusel from "../components/PublicidadCarrusel";

const categorias = [
  {
    nombre: "Hombre",
    descripcion: "Explora nuestra colección masculina.",
    etiqueta: "Colección masculina",
    imagen: "/assets/img/categoriaHombre.jpg",
    ruta: "/productos?categoria=Hombre",
  },
  {
    nombre: "Mujer",
    descripcion: "Descubre prendas para tu estilo.",
    etiqueta: "Colección femenina",
    imagen: "/assets/img/categoriaMujer.jpg",
    ruta: "/productos?categoria=Mujer",
  },
];

const beneficios = [
  {
    icono: Grid2X2,
    titulo: "Explora por categoría",
    descripcion: "Encuentra fácilmente las prendas que buscas.",
  },
  {
    icono: Tag,
    titulo: "Ofertas especiales",
    descripcion: "Descubre productos con descuentos disponibles.",
  },
  {
    icono: ShoppingCart,
    titulo: "Tu carrito",
    descripcion: "Agrega tus prendas favoritas y prepara tu compra.",
  },
];

const Home = () => {
  const [productosDestacados, setProductosDestacados] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const cargarProductos = async () => {
      try {
        const productos =
          await productosService.obtenerProductosEnOferta();

        setProductosDestacados(productos.slice(0, 4));
      } catch (error) {
        console.error(
          "Error al cargar productos destacados:",
          error
        );
      } finally {
        setLoading(false);
      }
    };

    cargarProductos();
  }, []);

  return (
    <div className="min-h-screen bg-[#F5F1EB] text-[#292522]">

      <div className="mx-auto w-full max-w-[1500px] px-4 pb-12 pt-5 sm:px-6 sm:pt-7 lg:px-10">

        {/* =====================================================
            PUBLICIDAD DINÁMICA
        ====================================================== */}
        <PublicidadCarrusel />

        {/* =====================================================
            PRESENTACIÓN Y PRODUCTOS DESTACADOS
        ====================================================== */}
        <section className="mt-10 grid grid-cols-1 gap-9 lg:grid-cols-[220px_minmax(0,1fr)] xl:gap-12">

          {/* COLUMNA IZQUIERDA */}
          <aside className="flex flex-col">

            <div className="pb-7">
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#702D40]">
                Bienvenido a Fashion Store
              </p>

              <h1 className="font-serif text-4xl font-medium leading-[1.12] tracking-tight text-[#292522] sm:text-[42px]">
                Tu estilo,
                <span className="block italic text-[#702D40]">
                  tu esencia.
                </span>
              </h1>

              <p className="mt-4 text-xs leading-6 text-[#827970]">
                Descubre prendas que combinan comodidad,
                personalidad y estilo. Encuentra nuevas
                opciones para expresar quién eres.
              </p>

              <Link
                to="/about"
                className="group mt-5 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.13em] text-[#702D40] transition-colors hover:text-[#292522]"
              >
                Conócenos

                <ArrowUpRight
                  size={14}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </div>

            {/* NAVEGACIÓN POR CATEGORÍAS */}
            <div className="border-t border-[#D8CFC4] pt-6">

              <div className="mb-5 flex items-center gap-2">
                <Grid2X2 size={15} className="text-[#702D40]" />

                <h2 className="font-serif text-lg text-[#292522]">
                  Compra por categoría
                </h2>
              </div>

              <nav
                aria-label="Categorías de productos"
                className="flex flex-col"
              >
                {categorias.map((categoria) => (
                  <Link
                    key={categoria.nombre}
                    to={categoria.ruta}
                    className="group flex items-center justify-between border-b border-[#E6DED4] py-3 transition-colors hover:text-[#702D40]"
                  >
                    <div>
                      <p className="text-xs font-semibold text-[#514840] transition-colors group-hover:text-[#702D40]">
                        {categoria.nombre}
                      </p>

                      <p className="mt-1 text-[10px] leading-relaxed text-[#9A9087]">
                        {categoria.descripcion}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={15}
                      className="shrink-0 text-[#B7A493] transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#702D40]"
                    />
                  </Link>
                ))}
              </nav>

              <Link
                to="/productos"
                className="group mt-5 inline-flex items-center gap-2 border-b border-[#702D40] pb-1 text-[10px] font-semibold uppercase tracking-[0.13em] text-[#702D40] transition-colors hover:border-[#292522] hover:text-[#292522]"
              >
                Ver todo el catálogo

                <ArrowRight
                  size={13}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>

            <div className="mt-8 hidden border-t border-[#D8CFC4] pt-5 lg:block">
              <div className="flex items-center gap-2 text-[#B7A493]">
                <ShoppingBag size={15} />

                <span className="text-[9px] font-semibold uppercase tracking-[0.16em]">
                  Fashion Store
                </span>
              </div>

              <p className="mt-2 font-serif text-sm italic text-[#827970]">
                Encuentra tu propia manera de vestir.
              </p>
            </div>

          </aside>

          {/* COLUMNA DERECHA: PRODUCTOS */}
          <div className="min-w-0">

            <div className="mb-6 flex flex-col justify-between gap-3 border-b border-[#D8CFC4] pb-5 sm:flex-row sm:items-end">

              <div>
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#702D40]">
                  Selección especial
                </p>

                <h2 className="font-serif text-2xl font-medium tracking-tight text-[#292522] sm:text-[30px]">
                  Productos en oferta
                </h2>

                <p className="mt-2 text-xs leading-relaxed text-[#827970]">
                  Descubre nuestras prendas destacadas.
                </p>
              </div>

              <Link
                to="/productos"
                className="group inline-flex items-center gap-2 self-start text-[10px] font-semibold uppercase tracking-[0.12em] text-[#702D40] transition-colors hover:text-[#292522] sm:self-auto"
              >
                Ver todos

                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

            </div>

            {loading ? (
              <div className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-4">

                {[1, 2, 3, 4].map((item) => (
                  <div
                    key={item}
                    className="overflow-hidden rounded-xl border border-[#E8E0D7] bg-white"
                  >
                    <div className="aspect-[4/4.5] animate-pulse bg-[#EDE7DF]" />

                    <div className="space-y-3 p-4">
                      <div className="h-3 w-3/4 animate-pulse rounded bg-[#EDE7DF]" />
                      <div className="h-3 w-1/2 animate-pulse rounded bg-[#EDE7DF]" />
                      <div className="h-8 animate-pulse rounded-lg bg-[#EDE7DF]" />
                    </div>
                  </div>
                ))}

              </div>
            ) : productosDestacados.length > 0 ? (

              <div className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-4">

                {productosDestacados.map((producto) => (
                  <ProductCard
                    key={producto.id}
                    producto={producto}
                  />
                ))}

              </div>

            ) : (

              <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-[#D8CFC4] bg-white/60 px-5 py-10 text-center">

                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#F5F1EB] text-[#702D40]">
                  <ShoppingBag size={24} />
                </div>

                <h3 className="font-serif text-xl text-[#292522]">
                  Próximamente tendremos ofertas
                </h3>

                <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#827970]">
                  Mientras tanto, puedes explorar nuestro catálogo
                  y conocer las prendas disponibles.
                </p>

                <Link
                  to="/productos"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#702D40] px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#592232]"
                >
                  Explorar productos

                  <ArrowRight size={14} />
                </Link>

              </div>
            )}

          </div>

        </section>

        {/* =====================================================
            CATEGORÍAS VISUALES
            Se conservan las imágenes originales del proyecto.
        ====================================================== */}
        <section className="mt-16" aria-labelledby="colecciones-tienda">

          <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">

            <div>
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#702D40]">
                Explora nuestras colecciones
              </p>

              <h2
                id="colecciones-tienda"
                className="font-serif text-2xl font-medium tracking-tight text-[#292522] sm:text-3xl"
              >
                Encuentra tu estilo
              </h2>

              <p className="mt-2 text-xs leading-relaxed text-[#827970]">
                Explora nuestras colecciones y descubre las prendas
                que tenemos para ti.
              </p>
            </div>

            <Link
              to="/productos"
              className="group inline-flex items-center gap-2 self-start text-[10px] font-semibold uppercase tracking-[0.12em] text-[#702D40] transition-colors hover:text-[#292522] sm:self-auto"
            >
              Ver catálogo completo

              <ArrowRight
                size={14}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            {categorias.map((categoria) => (
              <Link
                key={categoria.nombre}
                to={categoria.ruta}
                className="group relative isolate min-h-[290px] overflow-hidden rounded-2xl bg-[#292522] sm:min-h-[350px] lg:min-h-[390px]"
              >

                <img
                  src={categoria.imagen}
                  alt={`Colección de ropa para ${categoria.nombre}`}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent transition-colors duration-500 group-hover:from-black/85" />

                <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8">

                  <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E4D1B3]">
                    {categoria.etiqueta}
                  </p>

                  <div className="flex items-end justify-between gap-4">

                    <div>
                      <h3 className="font-serif text-3xl font-medium text-white sm:text-4xl">
                        {categoria.nombre}
                      </h3>

                      <p className="mt-2 text-xs text-white/75">
                        {categoria.descripcion}
                      </p>
                    </div>

                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/60 text-white transition-all duration-300 group-hover:border-[#D8C5A5] group-hover:bg-[#D8C5A5] group-hover:text-[#292522]">
                      <ArrowUpRight size={20} />
                    </span>

                  </div>

                </div>

              </Link>
            ))}

          </div>

        </section>

        {/* =====================================================
            FRANJA INFORMATIVA
        ====================================================== */}
        <section className="mt-16 border-y border-[#D8CFC4] py-7">

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-4">

            {beneficios.map((beneficio, index) => {
              const Icono = beneficio.icono;

              return (
                <div
                  key={beneficio.titulo}
                  className={`flex items-center gap-4 ${
                    index > 0
                      ? "sm:border-l sm:border-[#D8CFC4] sm:pl-5 lg:pl-9"
                      : ""
                  }`}
                >

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D8CFC4] text-[#702D40]">
                    <Icono size={18} strokeWidth={1.6} />
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold text-[#39332E]">
                      {beneficio.titulo}
                    </h3>

                    <p className="mt-1 text-[10px] leading-relaxed text-[#827970]">
                      {beneficio.descripcion}
                    </p>
                  </div>

                </div>
              );
            })}

          </div>

        </section>

      </div>
    </div>
  );
};

export default Home;


