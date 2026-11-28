import { Link } from "react-router-dom";
import {
  ShoppingBag,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="mt-auto border-t border-[#D8CFC4] bg-[#EAE2D8] text-[#292522]">

      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6 lg:px-8 lg:py-14">

        {/* =====================================================
            CONTENIDO PRINCIPAL
        ====================================================== */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_1fr] lg:gap-16">

          {/* =====================================================
              COLUMNA 1: MARCA
          ====================================================== */}
          <div>

            <div className="mb-5 flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#702D40] text-[#F5F1EB] shadow-sm">
                <ShoppingBag size={21} strokeWidth={1.8} />
              </div>

              <div className="flex flex-col">

                <div className="flex items-center gap-1 text-xl font-bold tracking-tight">
                  <span className="text-[#292522]">
                    Fashion
                  </span>

                  <span className="text-[#702D40]">
                    Store
                  </span>
                </div>

                <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-[#827970]">
                  Tu estilo, tu esencia
                </span>

              </div>

            </div>

            <p className="max-w-sm text-sm leading-7 text-[#766C63]">
              Tu tienda de moda favorita con los mejores productos
              y las últimas tendencias. Encuentra prendas que
              reflejen tu estilo y personalidad.
            </p>

            <div className="mt-5 h-[2px] w-12 rounded-full bg-[#702D40]" />

          </div>

          {/* =====================================================
              COLUMNA 2: ENLACES RÁPIDOS
          ====================================================== */}
          <div>

            <h4 className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-[#292522]">
              Explora nuestra tienda
            </h4>

            <div className="mb-5 h-px w-9 bg-[#B7A493]" />

            <ul className="space-y-3 text-sm">

              <li>
                <Link
                  to="/"
                  className="inline-flex items-center text-[#766C63] transition-colors duration-200 hover:text-[#702D40] focus-visible:outline-none focus-visible:text-[#702D40]"
                >
                  Inicio
                </Link>
              </li>

              <li>
                <Link
                  to="/about"
                  className="inline-flex items-center text-[#766C63] transition-colors duration-200 hover:text-[#702D40] focus-visible:outline-none focus-visible:text-[#702D40]"
                >
                  Nosotros
                </Link>
              </li>

              <li>
                <Link
                  to="/productos"
                  className="inline-flex items-center text-[#766C63] transition-colors duration-200 hover:text-[#702D40] focus-visible:outline-none focus-visible:text-[#702D40]"
                >
                  Productos
                </Link>
              </li>

              <li>
                <Link
                  to="/contacto"
                  className="inline-flex items-center text-[#766C63] transition-colors duration-200 hover:text-[#702D40] focus-visible:outline-none focus-visible:text-[#702D40]"
                >
                  Contacto
                </Link>
              </li>

            </ul>

          </div>

          {/* =====================================================
              COLUMNA 3: CONTACTO
          ====================================================== */}
          <div>

            <h4 className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-[#292522]">
              Información de contacto
            </h4>

            <div className="mb-5 h-px w-9 bg-[#B7A493]" />

            <ul className="space-y-4 text-sm">

              <li className="flex items-center gap-3">

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/60 text-[#702D40]">
                  <Mail size={16} />
                </div>

                <span className="text-[#766C63]">
                  info@fashionstore.com
                </span>

              </li>

              <li className="flex items-center gap-3">

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/60 text-[#702D40]">
                  <Phone size={16} />
                </div>

                <span className="text-[#766C63]">
                  +51 999 999 999
                </span>

              </li>

              <li className="flex items-center gap-3">

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/60 text-[#702D40]">
                  <MapPin size={16} />
                </div>

                <span className="text-[#766C63]">
                  Av. Principal 123, Chiclayo
                </span>

              </li>

            </ul>

          </div>

        </div>

        {/* =====================================================
            BARRA INFERIOR
        ====================================================== */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#D8CFC4] pt-6 text-center sm:flex-row sm:text-left">

          <p className="text-xs text-[#827970]">
            © 2026 Fashion Store. Todos los derechos reservados.
          </p>

          <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-[#9A9087]">
            Moda · Estilo · Personalidad
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;


