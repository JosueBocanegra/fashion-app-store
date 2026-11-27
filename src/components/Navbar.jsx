import { useEffect, useState } from "react";
import {
  Menu,
  X,
  ShoppingCart,
  UserRound,
  UserPlus,
  LogIn,
  LogOut,
  PackageCheck,
  ArrowUpRight,
} from "lucide-react";

import { NavLink, Link, useNavigate } from "react-router-dom";

import { useCarrito } from "../context/CarritoContext";
import { useAuthCliente } from "../context/AuthClienteContext";

import {
  publicidadService,
  obtenerImagenLogoActivo,
} from "../services/publicidadService";

const enlacesNavegacion = [
  {
    nombre: "Inicio",
    ruta: "/",
  },
  {
    nombre: "Nosotros",
    ruta: "/about",
  },
  {
    nombre: "Productos",
    ruta: "/productos",
  },
  {
    nombre: "Contacto",
    ruta: "/contacto",
  },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [logoTienda, setLogoTienda] = useState("");

  const { cantidadProductos } = useCarrito();
  const { cliente, autenticado, logout } = useAuthCliente();

  const navigate = useNavigate();

  // =====================================================
  // CARGAR LOGOTIPO DINÁMICO
  // =====================================================
  useEffect(() => {
    let componenteActivo = true;

    const cargarLogo = async () => {
      try {
        const configuracion =
          await publicidadService.obtenerConfiguracionTienda();

        if (componenteActivo) {
          setLogoTienda(
            obtenerImagenLogoActivo(configuracion)
          );
        }
      } catch (error) {
        console.error(
          "No se pudo cargar el logo de la tienda:",
          error
        );
      }
    };

    const actualizarLogo = (event) => {
      setLogoTienda(event.detail?.logo || "");
    };

    cargarLogo();

    window.addEventListener(
      "logo-tienda-actualizado",
      actualizarLogo
    );

    return () => {
      componenteActivo = false;

      window.removeEventListener(
        "logo-tienda-actualizado",
        actualizarLogo
      );
    };
  }, []);

  // =====================================================
  // CERRAR SESIÓN
  // =====================================================
  const manejarCerrarSesion = () => {
    logout();
    setIsOpen(false);
    navigate("/");
  };

  // =====================================================
  // CERRAR MENÚ MÓVIL
  // =====================================================
  const cerrarMenu = () => {
    setIsOpen(false);
  };

  // =====================================================
  // ENLACES DE NAVEGACIÓN
  // =====================================================
  const renderEnlaces = (movil = false) => (
    enlacesNavegacion.map((enlace) => (
      <NavLink
        key={enlace.ruta}
        to={enlace.ruta}
        end={enlace.ruta === "/"}
        onClick={movil ? cerrarMenu : undefined}
        className={({ isActive }) => {
          if (movil) {
            return `
              flex items-center justify-between
              rounded-lg px-4 py-3
              text-xs font-semibold
              transition-colors duration-200
              ${
                isActive
                  ? "bg-[#F5F1EB] text-[#702D40]"
                  : "text-[#514840] hover:bg-[#F5F1EB] hover:text-[#702D40]"
              }
            `;
          }

          return `
            relative inline-flex items-center
            py-7 text-[10px] font-semibold
            uppercase tracking-[0.12em]
            transition-colors duration-200
            after:absolute after:bottom-0 after:left-0
            after:h-[2px] after:w-full
            after:origin-left after:bg-[#702D40]
            after:transition-transform after:duration-300
            ${
              isActive
                ? "text-[#702D40] after:scale-x-100"
                : "text-[#514840] after:scale-x-0 hover:text-[#702D40] hover:after:scale-x-100"
            }
          `;
        }}
      >
        <span>{enlace.nombre}</span>

        {movil && (
          <ArrowUpRight
            size={14}
            className="text-[#B7A493]"
          />
        )}
      </NavLink>
    ))
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E5DDD3] bg-[#F5F1EB]/95 backdrop-blur-md">

      {/* =====================================================
          NAVEGACIÓN PRINCIPAL
      ====================================================== */}
      <nav
        aria-label="Navegación principal"
        className="mx-auto max-w-[1500px] px-4 sm:px-6 lg:px-10"
      >

        <div className="flex h-[72px] items-center justify-between gap-4 lg:h-[82px]">

          {/* =====================================================
              LOGOTIPO
          ====================================================== */}
          <Link
            to="/"
            onClick={cerrarMenu}
            aria-label="Fashion Store - Inicio"
            className="flex min-w-0 shrink-0 items-center"
          >

            {logoTienda ? (
              <img
                src={logoTienda}
                alt="Fashion Store"
                className="max-h-11 max-w-[155px] object-contain sm:max-w-[190px]"
                onError={() => setLogoTienda("")}
              />
            ) : (
              <span className="font-serif text-[23px] font-medium tracking-[-0.045em] text-[#292522] sm:text-[27px]">
                Fashion
                <span className="ml-1 italic text-[#702D40]">
                  Store
                </span>
              </span>
            )}

          </Link>

          {/* =====================================================
              MENÚ DE ESCRITORIO
          ====================================================== */}
          <div className="hidden h-full items-center justify-center gap-7 lg:flex xl:gap-10">
            {renderEnlaces()}
          </div>

          {/* =====================================================
              ACCIONES DEL USUARIO
          ====================================================== */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">

            {/* Carrito */}
            <Link
              to="/carrito"
              aria-label={`Carrito de compras, ${cantidadProductos} productos`}
              title="Mi carrito"
              className="group relative flex h-10 w-10 items-center justify-center rounded-full text-[#39332E] transition-colors hover:bg-[#EAE2D8] hover:text-[#702D40]"
            >
              <ShoppingCart
                size={20}
                strokeWidth={1.6}
              />

              {cantidadProductos > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex min-h-[18px] min-w-[18px] items-center justify-center rounded-full border-2 border-[#F5F1EB] bg-[#702D40] px-1 text-[9px] font-bold text-white">
                  {cantidadProductos > 99
                    ? "99+"
                    : cantidadProductos}
                </span>
              )}
            </Link>

            <span className="hidden h-6 w-px bg-[#D8CFC4] sm:block" />

            {/* Cuenta de cliente */}
            {autenticado ? (
              <div className="hidden items-center gap-3 sm:flex">

                <div className="hidden text-right xl:block">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#9A9087]">
                    Bienvenido
                  </p>

                  <p className="mt-0.5 max-w-[120px] truncate text-xs font-semibold text-[#292522]">
                    {cliente?.nombre || "Cliente"}
                  </p>
                </div>

                <Link
                  to="/mis-pedidos"
                  title="Consultar mis pedidos"
                  className="flex h-10 items-center gap-2 rounded-full border border-[#D8CFC4] px-3 text-[10px] font-semibold text-[#514840] transition-colors hover:border-[#702D40] hover:bg-white hover:text-[#702D40]"
                >
                  <PackageCheck size={17} />

                  <span className="hidden xl:inline">
                    Mis pedidos
                  </span>
                </Link>

                <button
                  type="button"
                  onClick={manejarCerrarSesion}
                  title="Cerrar sesión"
                  aria-label="Cerrar sesión"
                  className="flex h-10 w-10 items-center justify-center rounded-full text-[#827970] transition-colors hover:bg-[#F0E2E2] hover:text-[#923E45]"
                >
                  <LogOut size={18} />
                </button>

              </div>
            ) : (
              <div className="hidden items-center gap-2 sm:flex">

                <Link
                  to="/login-cliente"
                  title="Iniciar sesión"
                  className="inline-flex h-10 items-center gap-2 rounded-full px-3 text-[10px] font-semibold text-[#514840] transition-colors hover:bg-[#EAE2D8] hover:text-[#702D40]"
                >
                  <UserRound size={18} strokeWidth={1.6} />

                  <span className="hidden xl:inline">
                    Iniciar sesión
                  </span>
                </Link>

                <Link
                  to="/registro-cliente"
                  className="hidden h-10 items-center gap-2 rounded-full bg-[#702D40] px-4 text-[10px] font-semibold uppercase tracking-[0.08em] text-white transition-all hover:bg-[#592232] xl:inline-flex"
                >
                  Registrarse
                </Link>

              </div>
            )}

            {/* Botón de menú móvil */}
            <button
              type="button"
              onClick={() => setIsOpen((actual) => !actual)}
              aria-label={
                isOpen
                  ? "Cerrar menú de navegación"
                  : "Abrir menú de navegación"
              }
              aria-expanded={isOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full text-[#292522] transition-colors hover:bg-[#EAE2D8] lg:hidden"
            >
              {isOpen ? (
                <X size={21} strokeWidth={1.7} />
              ) : (
                <Menu size={21} strokeWidth={1.7} />
              )}
            </button>

          </div>

        </div>

        {/* =====================================================
            MENÚ MÓVIL
        ====================================================== */}
        {isOpen && (
          <div className="border-t border-[#E5DDD3] pb-5 pt-4 lg:hidden">

            <div className="flex flex-col gap-1">
              {renderEnlaces(true)}
            </div>

            {/* Accesos al cliente */}
            <div className="mt-4 border-t border-[#E5DDD3] pt-4">

              {autenticado ? (
                <div className="space-y-2">

                  <div className="mb-3 px-4">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#9A9087]">
                      Sesión iniciada
                    </p>

                    <p className="mt-1 text-sm font-semibold text-[#292522]">
                      Hola, {cliente?.nombre || "Cliente"}
                    </p>
                  </div>

                  <Link
                    to="/carrito"
                    onClick={cerrarMenu}
                    className="flex items-center gap-3 rounded-lg px-4 py-3 text-xs font-medium text-[#514840] transition-colors hover:bg-[#F5F1EB] hover:text-[#702D40]"
                  >
                    <ShoppingCart size={17} />
                    Mi carrito

                    {cantidadProductos > 0 && (
                      <span className="ml-auto rounded-full bg-[#702D40] px-2 py-0.5 text-[9px] font-bold text-white">
                        {cantidadProductos}
                      </span>
                    )}
                  </Link>

                  <Link
                    to="/mis-pedidos"
                    onClick={cerrarMenu}
                    className="flex items-center gap-3 rounded-lg px-4 py-3 text-xs font-medium text-[#514840] transition-colors hover:bg-[#F5F1EB] hover:text-[#702D40]"
                  >
                    <PackageCheck size={17} />
                    Mis pedidos
                  </Link>

                  <button
                    type="button"
                    onClick={manejarCerrarSesion}
                    className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-xs font-medium text-[#923E45] transition-colors hover:bg-[#F0E2E2]"
                  >
                    <LogOut size={17} />
                    Cerrar sesión
                  </button>

                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">

                  <Link
                    to="/login-cliente"
                    onClick={cerrarMenu}
                    className="flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#D8CFC4] px-3 text-[10px] font-semibold text-[#514840] transition-colors hover:border-[#702D40] hover:text-[#702D40]"
                  >
                    <LogIn size={15} />
                    Iniciar sesión
                  </Link>

                  <Link
                    to="/registro-cliente"
                    onClick={cerrarMenu}
                    className="flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#702D40] px-3 text-[10px] font-semibold text-white transition-colors hover:bg-[#592232]"
                  >
                    <UserPlus size={15} />
                    Registrarse
                  </Link>

                </div>
              )}

            </div>

          </div>
        )}

      </nav>
    </header>
  );
};

export default Navbar;


