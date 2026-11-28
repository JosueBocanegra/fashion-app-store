
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

import {
  Mail,
  LockKeyhole,
  LogIn,
  ShoppingBag,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

import { useAuthCliente } from "../context/AuthClienteContext";

function LoginCliente() {
  const navigate = useNavigate();
  const location = useLocation();

  const { login } = useAuthCliente();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const mensaje = location.state?.mensaje;

  // =====================================================
  // INICIAR SESIÓN
  // =====================================================

  const manejarInicioSesion = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Ingresa tu correo y contraseña.");
      return;
    }

    try {
      setCargando(true);

      await login(email, password);

      navigate("/", { replace: true });
    } catch (err) {
      setError(err.message || "No se pudo iniciar sesión.");
    } finally {
      setCargando(false);
    }
  };

  // =====================================================
  // RENDERIZADO
  // =====================================================

  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-[#F5F1EB] px-4 py-10 sm:px-6 sm:py-14">

      <section className="grid w-full max-w-5xl overflow-hidden rounded-[26px] border border-[#E6DED4] bg-white shadow-[0_8px_32px_rgba(41,37,34,0.06)] md:grid-cols-[0.9fr_1.1fr]">

        {/* =====================================================
            PANEL VISUAL
        ====================================================== */}

        <div className="relative hidden overflow-hidden bg-[#702D40] p-10 text-white md:flex md:flex-col md:justify-between lg:p-12">

          {/* ELEMENTOS DECORATIVOS */}

          <div className="pointer-events-none absolute -right-24 -top-20 h-80 w-80 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-28 -left-24 h-80 w-80 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute right-10 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-white/[0.035]" />

          <div className="relative z-10">

            <div className="mb-10 flex items-center gap-3">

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

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2">

              <Sparkles size={13} className="text-[#D8C5A5]" />

              <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#F5F1EB]">
                Bienvenido de nuevo
              </span>

            </div>

            <h2 className="max-w-sm font-serif text-4xl font-medium leading-tight lg:text-5xl">
              Tu estilo comienza
              <span className="mt-1 block italic text-[#D8C5A5]">
                aquí.
              </span>
            </h2>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/70">
              Ingresa a tu cuenta y continúa descubriendo
              prendas que reflejen tu personalidad.
            </p>

          </div>

          <div className="relative z-10 border-t border-white/15 pt-6">

            <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-white/50">
              Moda · Estilo · Personalidad
            </p>

          </div>

        </div>

        {/* =====================================================
            FORMULARIO DE ACCESO
        ====================================================== */}

        <div className="flex items-center justify-center p-6 sm:p-10 lg:p-14">

          <div className="w-full max-w-md">

            {/* ENCABEZADO */}

            <div className="mb-8">

              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#702D40]/10 text-[#702D40] md:hidden">
                <ShoppingBag size={23} />
              </div>

              <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#702D40]">
                Tu cuenta
              </p>

              <h1 className="font-serif text-3xl font-medium tracking-tight text-[#292522] sm:text-4xl">
                Iniciar sesión
              </h1>

              <p className="mt-3 text-xs leading-6 text-[#827970] sm:text-sm">
                Ingresa tus datos para acceder a tu cuenta
                de Fashion Store.
              </p>

            </div>

            {/* MENSAJE DE REGISTRO EXITOSO */}

            {mensaje && (
              <div
                role="status"
                aria-live="polite"
                className="mb-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3.5"
              >

                <CheckCircle2
                  size={18}
                  className="mt-0.5 shrink-0 text-emerald-600"
                />

                <p className="text-xs leading-5 text-emerald-800">
                  {mensaje}
                </p>

              </div>
            )}

            {/* MENSAJE DE ERROR */}

            {error && (
              <div
                role="alert"
                className="mb-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3.5 text-xs leading-5 text-rose-700"
              >
                {error}
              </div>
            )}

            {/* FORMULARIO */}

            <form onSubmit={manejarInicioSesion} className="space-y-5">

              {/* CORREO */}

              <div>

                <label
                  htmlFor="login-email"
                  className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.1em] text-[#514840]"
                >
                  Correo electrónico
                </label>

                <div className="relative">

                  <Mail
                    size={17}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#A49A90]"
                  />

                  <input
                    id="login-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    placeholder="ejemplo@correo.com"
                    required
                    className="w-full rounded-xl border border-[#E6DED4] bg-[#FBF9F6] py-3.5 pl-11 pr-4 text-xs text-[#292522] outline-none transition-all duration-200 placeholder:text-[#AAA198] focus:border-[#702D40] focus:ring-2 focus:ring-[#702D40]/10"
                  />

                </div>

              </div>

              {/* CONTRASEÑA */}

              <div>

                <label
                  htmlFor="login-password"
                  className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.1em] text-[#514840]"
                >
                  Contraseña
                </label>

                <div className="relative">

                  <LockKeyhole
                    size={17}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#A49A90]"
                  />

                  <input
                    id="login-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    placeholder="Ingresa tu contraseña"
                    required
                    className="w-full rounded-xl border border-[#E6DED4] bg-[#FBF9F6] py-3.5 pl-11 pr-4 text-xs text-[#292522] outline-none transition-all duration-200 placeholder:text-[#AAA198] focus:border-[#702D40] focus:ring-2 focus:ring-[#702D40]/10"
                  />

                </div>

              </div>

              {/* BOTÓN */}

              <button
                type="submit"
                disabled={cargando}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#702D40] px-6 py-3.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#592232] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#702D40] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
              >

                <LogIn size={16} />

                {cargando ? "Ingresando..." : "Iniciar sesión"}

                {!cargando && <ArrowRight size={14} />}

              </button>

            </form>

            {/* REGISTRO */}

            <div className="mt-8 border-t border-[#EEE8E0] pt-6 text-center">

              <p className="text-xs text-[#827970]">
                ¿Todavía no tienes una cuenta?
              </p>

              <Link
                to="/registro-cliente"
                className="mt-3 inline-flex cursor-pointer items-center gap-2 text-xs font-bold text-[#702D40] transition-colors hover:text-[#592232] hover:underline focus-visible:outline-none focus-visible:underline"
              >
                Regístrate aquí

                <ArrowRight size={14} />
              </Link>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}

export default LoginCliente;


