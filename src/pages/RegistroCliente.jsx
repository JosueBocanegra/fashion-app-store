
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  LockKeyhole,
  UserPlus,
  ShoppingBag,
  ArrowRight,
  Sparkles,
} from "lucide-react";

import { registrarCliente } from "../services/authClienteService";
import { validarNombrePersona } from "../utils/validaciones";

function RegistroCliente() {
  const navigate = useNavigate();

  const [formulario, setFormulario] = useState({
    nombre: "",
    apellido: "",
    email: "",
    telefono: "",
    direccion: "",
    password: "",
    confirmarPassword: "",
  });

  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  // =====================================================
  // MANEJO DE CAMPOS
  // =====================================================

  const manejarCambio = (e) => {
    const { name, value } = e.target;

    const nuevoValor =
      name === "telefono"
        ? value.replace(/\D/g, "").slice(0, 9)
        : value;

    setFormulario((prev) => ({
      ...prev,
      [name]: nuevoValor,
    }));

    if (error) {
      setError("");
    }
  };

  // =====================================================
  // REGISTRO DE CLIENTE
  // =====================================================

  const manejarRegistro = async (e) => {
    e.preventDefault();
    setError("");

    const {
      nombre,
      apellido,
      email,
      telefono,
      direccion,
      password,
      confirmarPassword,
    } = formulario;

    if (
      !nombre.trim() ||
      !apellido.trim() ||
      !email.trim() ||
      !password ||
      !confirmarPassword
    ) {
      setError(
        "Nombre, apellido, correo y contraseña son obligatorios."
      );
      return;
    }

    const errorNombre =
      validarNombrePersona(nombre, "El nombre") ||
      validarNombrePersona(apellido, "El apellido");

    if (errorNombre) {
      setError(errorNombre);
      return;
    }

    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailValido.test(email.trim())) {
      setError("Ingresa un correo electrónico válido.");
      return;
    }

    if (telefono.trim() && !/^9\d{8}$/.test(telefono.trim())) {
      setError("El teléfono debe tener 9 dígitos y empezar con 9.");
      return;
    }

    if (direccion.trim() && direccion.trim().length < 5) {
      setError("La dirección debe tener al menos 5 caracteres.");
      return;
    }

    if (direccion.trim().length > 100) {
      setError("La dirección permite un máximo de 100 caracteres.");
      return;
    }

    if (password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.");
      return;
    }

    if (password !== confirmarPassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    try {
      setCargando(true);

      await registrarCliente({
        nombre,
        apellido,
        email,
        telefono,
        direccion,
        password,
      });

      navigate("/login-cliente", {
        state: {
          mensaje:
            "¡Tu cuenta fue creada correctamente! Ahora puedes iniciar sesión.",
        },
      });
    } catch (err) {
      setError(err.message || "Ocurrió un error al registrar la cuenta.");
    } finally {
      setCargando(false);
    }
  };

  // =====================================================
  // ESTILOS DE CAMPOS
  // =====================================================

  const claseInput =
    "w-full rounded-xl border border-[#E6DED4] bg-[#FBF9F6] py-3 pl-10 pr-4 text-xs text-[#292522] outline-none transition-all duration-200 placeholder:text-[#AAA198] focus:border-[#702D40] focus:ring-2 focus:ring-[#702D40]/10";

  const claseLabel =
    "mb-2 block text-[10px] font-semibold uppercase tracking-[0.1em] text-[#514840]";

  // =====================================================
  // RENDERIZADO
  // =====================================================

  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-[#F5F1EB] px-4 py-10 sm:px-6 sm:py-14">

      <section className="grid w-full max-w-6xl overflow-hidden rounded-[26px] border border-[#E6DED4] bg-white shadow-[0_8px_32px_rgba(41,37,34,0.06)] md:grid-cols-[0.85fr_1.15fr]">

        {/* =====================================================
            PANEL VISUAL
        ====================================================== */}

        <div className="relative hidden overflow-hidden bg-[#702D40] p-10 text-white md:flex md:flex-col md:justify-between lg:p-12">

          {/* ELEMENTOS DECORATIVOS */}

          <div className="pointer-events-none absolute -right-24 -top-20 h-80 w-80 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-28 -left-24 h-80 w-80 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute right-8 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-white/[0.035]" />

          <div className="relative z-10">

            {/* MARCA */}

            <div className="mb-12 flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-[#D8C5A5]">
                <ShoppingBag size={24} strokeWidth={1.7} />
              </div>

              <div>
                <p className="font-serif text-xl font-medium tracking-tight">
                  Fashion Store
                </p>

                <p className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.2em] text-white/60">
                  Tu estilo, tu esencia
                </p>
              </div>

            </div>

            {/* MENSAJE */}

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2">

              <Sparkles size={13} className="text-[#D8C5A5]" />

              <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#F5F1EB]">
                Únete a nosotros
              </span>

            </div>

            <h2 className="max-w-sm font-serif text-4xl font-medium leading-tight lg:text-5xl">
              Descubre un mundo de
              <span className="mt-1 block italic text-[#D8C5A5]">
                estilo y moda.
              </span>
            </h2>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/70">
              Crea tu cuenta y disfruta de una experiencia
              de compra pensada para ti. Encuentra prendas
              que reflejen tu personalidad.
            </p>

            {/* DETALLES */}

            <div className="mt-9 space-y-4">

              <div className="flex items-center gap-3 text-xs text-white/80">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-[#D8C5A5]">
                  <UserRound size={15} />
                </div>

                <span>Tu espacio personal en nuestra tienda</span>
              </div>

              <div className="flex items-center gap-3 text-xs text-white/80">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-[#D8C5A5]">
                  <ShoppingBag size={15} />
                </div>

                <span>Compra y consulta tus pedidos</span>
              </div>

            </div>

          </div>

          <div className="relative z-10 mt-10 border-t border-white/15 pt-6">

            <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-white/50">
              Moda · Estilo · Personalidad
            </p>

          </div>

        </div>

        {/* =====================================================
            FORMULARIO DE REGISTRO
        ====================================================== */}

        <div className="flex items-center justify-center p-6 sm:p-9 lg:p-12">

          <div className="w-full max-w-xl">

            {/* ENCABEZADO */}

            <div className="mb-7">

              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#702D40]/10 text-[#702D40] md:hidden">
                <ShoppingBag size={23} />
              </div>

              <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#702D40]">
                Forma parte de Fashion Store
              </p>

              <h1 className="font-serif text-3xl font-medium tracking-tight text-[#292522] sm:text-4xl">
                Crear cuenta
              </h1>

              <p className="mt-3 text-xs leading-6 text-[#827970] sm:text-sm">
                Completa tus datos para registrarte y comenzar
                a disfrutar de nuestra tienda.
              </p>

            </div>

            {/* MENSAJE DE ERROR */}

            {error && (
              <div
                role="alert"
                aria-live="polite"
                className="mb-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3.5 text-xs leading-5 text-rose-700"
              >
                {error}
              </div>
            )}

            {/* FORMULARIO */}

            <form
              onSubmit={manejarRegistro}
              className="space-y-5"
            >

              {/* NOMBRE Y APELLIDO */}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                {/* NOMBRE */}

                <div>

                  <label
                    htmlFor="registro-nombre"
                    className={claseLabel}
                  >
                    Nombre
                  </label>

                  <div className="relative">

                    <UserRound
                      size={16}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A49A90]"
                    />

                    <input
                      id="registro-nombre"
                      type="text"
                      name="nombre"
                      value={formulario.nombre}
                      onChange={manejarCambio}
                      className={claseInput}
                      placeholder="Tu nombre"
                      autoComplete="given-name"
                      required
                    />

                  </div>

                </div>

                {/* APELLIDO */}

                <div>

                  <label
                    htmlFor="registro-apellido"
                    className={claseLabel}
                  >
                    Apellido
                  </label>

                  <div className="relative">

                    <UserRound
                      size={16}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A49A90]"
                    />

                    <input
                      id="registro-apellido"
                      type="text"
                      name="apellido"
                      value={formulario.apellido}
                      onChange={manejarCambio}
                      className={claseInput}
                      placeholder="Tu apellido"
                      autoComplete="family-name"
                      required
                    />

                  </div>

                </div>

              </div>

              {/* CORREO */}

              <div>

                <label
                  htmlFor="registro-email"
                  className={claseLabel}
                >
                  Correo electrónico
                </label>

                <div className="relative">

                  <Mail
                    size={16}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A49A90]"
                  />

                  <input
                    id="registro-email"
                    type="email"
                    name="email"
                    value={formulario.email}
                    onChange={manejarCambio}
                    className={claseInput}
                    placeholder="ejemplo@correo.com"
                    autoComplete="email"
                    required
                  />

                </div>

              </div>

              {/* TELÉFONO Y DIRECCIÓN */}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                {/* TELÉFONO */}

                <div>

                  <label
                    htmlFor="registro-telefono"
                    className={claseLabel}
                  >
                    Teléfono{" "}
                    <span className="font-normal normal-case tracking-normal text-[#9A9087]">
                      (opcional)
                    </span>
                  </label>

                  <div className="relative">

                    <Phone
                      size={16}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A49A90]"
                    />

                    <input
                      id="registro-telefono"
                      type="tel"
                      name="telefono"
                      value={formulario.telefono}
                      onChange={manejarCambio}
                      className={claseInput}
                      placeholder="987654321"
                      autoComplete="tel"
                      maxLength={9}
                    />

                  </div>

                  <p className="mt-2 text-[10px] leading-4 text-[#9A9087]">
                    9 dígitos, empezando con 9.
                  </p>

                </div>

                {/* DIRECCIÓN */}

                <div>

                  <label
                    htmlFor="registro-direccion"
                    className={claseLabel}
                  >
                    Dirección{" "}
                    <span className="font-normal normal-case tracking-normal text-[#9A9087]">
                      (opcional)
                    </span>
                  </label>

                  <div className="relative">

                    <MapPin
                      size={16}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A49A90]"
                    />

                    <input
                      id="registro-direccion"
                      type="text"
                      name="direccion"
                      value={formulario.direccion}
                      onChange={manejarCambio}
                      className={claseInput}
                      placeholder="Tu dirección"
                      autoComplete="street-address"
                      maxLength={100}
                    />

                  </div>

                  <p className="mt-2 text-[10px] leading-4 text-[#9A9087]">
                    Mínimo 5 caracteres si la completas.
                  </p>

                </div>

              </div>

              {/* SEPARADOR */}

              <div className="flex items-center gap-3 pt-1">
                <div className="h-px flex-1 bg-[#EEE8E0]" />

                <span className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#9A9087]">
                  Seguridad de tu cuenta
                </span>

                <div className="h-px flex-1 bg-[#EEE8E0]" />
              </div>

              {/* CONTRASEÑA */}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                <div>

                  <label
                    htmlFor="registro-password"
                    className={claseLabel}
                  >
                    Contraseña
                  </label>

                  <div className="relative">

                    <LockKeyhole
                      size={16}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A49A90]"
                    />

                    <input
                      id="registro-password"
                      type="password"
                      name="password"
                      value={formulario.password}
                      onChange={manejarCambio}
                      className={claseInput}
                      placeholder="Mínimo 6 caracteres"
                      autoComplete="new-password"
                      minLength={6}
                      required
                    />

                  </div>

                  <p className="mt-2 text-[10px] text-[#9A9087]">
                    Al menos 6 caracteres.
                  </p>

                </div>

                {/* CONFIRMAR CONTRASEÑA */}

                <div>

                  <label
                    htmlFor="registro-confirmar-password"
                    className={claseLabel}
                  >
                    Confirmar contraseña
                  </label>

                  <div className="relative">

                    <LockKeyhole
                      size={16}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A49A90]"
                    />

                    <input
                      id="registro-confirmar-password"
                      type="password"
                      name="confirmarPassword"
                      value={formulario.confirmarPassword}
                      onChange={manejarCambio}
                      className={claseInput}
                      placeholder="Repite tu contraseña"
                      autoComplete="new-password"
                      required
                    />

                  </div>

                </div>

              </div>

              {/* BOTÓN DE REGISTRO */}

              <button
                type="submit"
                disabled={cargando}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#702D40] px-6 py-3.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#592232] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#702D40] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
              >

                <UserPlus size={16} />

                {cargando ? "Registrando..." : "Crear cuenta"}

                {!cargando && <ArrowRight size={14} />}

              </button>

            </form>

            {/* ACCESO A INICIAR SESIÓN */}

            <div className="mt-7 border-t border-[#EEE8E0] pt-6 text-center">

              <p className="text-xs text-[#827970]">
                ¿Ya tienes una cuenta?
              </p>

              <Link
                to="/login-cliente"
                className="mt-3 inline-flex cursor-pointer items-center gap-2 text-xs font-bold text-[#702D40] transition-colors hover:text-[#592232] hover:underline focus-visible:outline-none focus-visible:underline"
              >
                Inicia sesión

                <ArrowRight size={14} />
              </Link>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}

export default RegistroCliente;


