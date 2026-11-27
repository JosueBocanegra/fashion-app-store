
import { Link } from "react-router-dom";

import {
  Home,
  Search,
  ArrowRight,
  Compass,
} from "lucide-react";

const NotFound = () => {
  return (
    <main className="flex min-h-[65vh] items-center justify-center bg-[#F5F1EB] px-4 py-14 sm:px-6">

      <section className="relative w-full max-w-2xl overflow-hidden rounded-[26px] border border-[#E6DED4] bg-white px-6 py-12 text-center shadow-[0_5px_25px_rgba(41,37,34,0.045)] sm:px-12 sm:py-16">

        {/* ELEMENTOS DECORATIVOS */}

        <div className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full border border-[#D8CFC4]/60" />
        <div className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full border border-[#D8CFC4]/60" />

        <div className="relative z-10">

          {/* ETIQUETA */}

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D8CFC4] bg-[#F5F1EB] px-4 py-2">

            <Compass size={14} className="text-[#702D40]" />

            <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#702D40]">
              Fashion Store
            </span>

          </div>

          {/* CÓDIGO 404 */}

          <div className="relative mx-auto mb-5">

            <h1 className="font-serif text-[100px] font-medium leading-none tracking-[-0.07em] text-[#702D40] sm:text-[140px]">
              404
            </h1>

            <div className="mx-auto mt-3 h-[2px] w-12 rounded-full bg-[#B7A493]" />

          </div>

          {/* MENSAJE */}

          <h2 className="font-serif text-2xl font-medium text-[#292522] sm:text-3xl">
            Página no encontrada
          </h2>

          <p className="mx-auto mt-4 max-w-md text-xs leading-7 text-[#827970] sm:text-sm">
            Lo sentimos, la página que buscas no existe,
            ha sido movida o la dirección que ingresaste
            no es correcta.
          </p>

          {/* ACCIONES */}

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">

            <Link
              to="/"
              className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#702D40] px-7 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#592232] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#702D40] focus-visible:ring-offset-2 sm:w-auto"
            >

              <Home size={16} />

              Volver al inicio

            </Link>

            <Link
              to="/productos"
              className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#D8CFC4] bg-white px-7 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-[#514840] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#702D40] hover:bg-[#F5F1EB] hover:text-[#702D40] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#702D40] focus-visible:ring-offset-2 sm:w-auto"
            >

              <Search size={16} />

              Explorar productos

              <ArrowRight size={14} />

            </Link>

          </div>

          {/* TEXTO INFERIOR */}

          <p className="mt-9 text-[9px] font-medium uppercase tracking-[0.17em] text-[#A49A90]">
            Tu estilo, tu esencia
          </p>

        </div>

      </section>

    </main>
  );
};

export default NotFound;


