import { useState } from "react";

import {
  Mail,
  User,
  MessageSquare,
  Send,
  MapPin,
  Phone,
  Clock,
  CheckCircle2,
} from "lucide-react";

const Contacto = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    mensaje: "",
  });

  const [errores, setErrores] = useState({});
  const [tocados, setTocados] = useState({});
  const [enviado, setEnviado] = useState(false);

  // =====================================================
  // VALIDACIONES
  // =====================================================

  const validarCampo = (nombreCampo, valor) => {
    switch (nombreCampo) {
      case "nombre":
        if (!valor.trim()) return "El nombre es obligatorio";
        if (valor.trim().length < 3) return "Debe tener al menos 3 caracteres";
        if (valor.trim().length > 50) return "Máximo 50 caracteres";
        if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/.test(valor)) {
          return "Solo se permiten letras";
        }
        return "";

      case "email":
        if (!valor.trim()) return "El correo es obligatorio";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor)) {
          return "Ingrese un correo válido";
        }
        return "";

      case "mensaje":
        if (!valor.trim()) return "El mensaje es obligatorio";
        if (valor.trim().length < 10) {
          return "Debe contener al menos 10 caracteres";
        }
        if (valor.trim().length > 500) return "Máximo 500 caracteres";
        return "";

      default:
        return "";
    }
  };

  const validarFormulario = () => {
    const nuevosErrores = {
      nombre: validarCampo("nombre", formData.nombre),
      email: validarCampo("email", formData.email),
      mensaje: validarCampo("mensaje", formData.mensaje),
    };

    Object.keys(nuevosErrores).forEach((key) => {
      if (!nuevosErrores[key]) {
        delete nuevosErrores[key];
      }
    });

    setErrores(nuevosErrores);

    return Object.keys(nuevosErrores).length === 0;
  };

  // =====================================================
  // MANEJO DE CAMPOS
  // =====================================================

  const handleChange = (e) => {
    const { name, value } = e.target;
    let nuevoValor = value;

    if (name === "nombre") {
      nuevoValor = value.replace(/[^A-Za-zÁÉÍÓÚáéíóúÑñ\s]/g, "");
    }

    setFormData((prev) => ({
      ...prev,
      [name]: nuevoValor,
    }));

    if (tocados[name]) {
      setErrores((prev) => ({
        ...prev,
        [name]: validarCampo(name, nuevoValor),
      }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;

    setTocados((prev) => ({
      ...prev,
      [name]: true,
    }));

    setErrores((prev) => ({
      ...prev,
      [name]: validarCampo(name, value),
    }));
  };

  // =====================================================
  // ENVÍO DEL FORMULARIO
  // =====================================================

  const handleSubmit = (e) => {
    e.preventDefault();

    setTocados({
      nombre: true,
      email: true,
      mensaje: true,
    });

    if (validarFormulario()) {
      console.log("Formulario enviado:", formData);

      setEnviado(true);

      setFormData({
        nombre: "",
        email: "",
        mensaje: "",
      });

      setTocados({});

      setTimeout(() => {
        setEnviado(false);
      }, 5000);
    }
  };

  // =====================================================
  // ESTILOS DE VALIDACIÓN
  // =====================================================

  const obtenerClaseInput = (campo) => {
    if (!tocados[campo]) {
      return "border-[#E6DED4]";
    }

    if (errores[campo]) {
      return "border-rose-400 focus:border-rose-500 focus:ring-rose-500/10";
    }

    return "border-emerald-600 focus:border-emerald-600 focus:ring-emerald-600/10";
  };

  const esBotonDeshabilitado =
    !formData.nombre.trim() ||
    !formData.email.trim() ||
    !formData.mensaje.trim() ||
    Object.values(errores).some((error) => error);

  // =====================================================
  // RENDERIZADO
  // =====================================================

  return (
    <main className="min-h-[70vh] bg-[#F5F1EB] text-[#292522]">

      <div className="mx-auto w-full max-w-[1250px] px-4 py-10 sm:px-6 sm:py-14 lg:px-10 lg:py-16">

        {/* =====================================================
            ENCABEZADO
        ====================================================== */}

        <section className="mb-10 text-center sm:mb-14">

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#D8CFC4] bg-white/70 px-4 py-2">
            <Mail size={14} className="text-[#702D40]" />

            <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#702D40]">
              Estamos aquí para ayudarte
            </span>
          </div>

          <h1 className="font-serif text-4xl font-medium tracking-tight text-[#292522] sm:text-5xl lg:text-6xl">
            Contácta<span className="italic text-[#702D40]">nos</span>
          </h1>

          <div className="mx-auto my-5 h-[2px] w-12 rounded-full bg-[#B7A493]" />

          <p className="mx-auto max-w-xl text-sm leading-7 text-[#827970] sm:text-base">
            ¿Tienes alguna pregunta o necesitas ayuda?
            Escríbenos y estaremos encantados de atenderte.
          </p>

        </section>

        {/* =====================================================
            CONTENIDO PRINCIPAL
        ====================================================== */}

        <section className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[0.85fr_1.5fr] lg:gap-8">

          {/* =====================================================
              COLUMNA IZQUIERDA: INFORMACIÓN
          ====================================================== */}

          <aside className="space-y-5">

            <div className="overflow-hidden rounded-[22px] border border-[#E6DED4] bg-white p-6 shadow-[0_4px_18px_rgba(41,37,34,0.04)] sm:p-7">

              <div className="mb-6">

                <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#702D40]">
                  Hablemos
                </p>

                <h2 className="font-serif text-2xl font-medium text-[#292522]">
                  Información de contacto
                </h2>

                <p className="mt-2 text-xs leading-6 text-[#827970]">
                  Estos son nuestros canales de atención. Puedes
                  utilizarlos para comunicarte con nuestra tienda.
                </p>

              </div>

              <div className="space-y-5">

                {/* CORREO */}

                <div className="flex items-center gap-3">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F5F1EB] text-[#702D40]">
                    <Mail size={18} strokeWidth={1.7} />
                  </div>

                  <div className="min-w-0">
                    <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#9A9087]">
                      Correo electrónico
                    </p>

                    <p className="break-all text-xs font-medium text-[#514840] sm:text-sm">
                      info@fashionstore.com
                    </p>
                  </div>

                </div>

                {/* TELÉFONO */}

                <div className="flex items-center gap-3">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F5F1EB] text-[#702D40]">
                    <Phone size={18} strokeWidth={1.7} />
                  </div>

                  <div>
                    <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#9A9087]">
                      Teléfono
                    </p>

                    <p className="text-xs font-medium text-[#514840] sm:text-sm">
                      +51 999 999 999
                    </p>
                  </div>

                </div>

                {/* DIRECCIÓN */}

                <div className="flex items-center gap-3">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F5F1EB] text-[#702D40]">
                    <MapPin size={18} strokeWidth={1.7} />
                  </div>

                  <div>
                    <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#9A9087]">
                      Dirección
                    </p>

                    <p className="text-xs font-medium leading-5 text-[#514840] sm:text-sm">
                      Av. Principal 123, Chiclayo
                    </p>
                  </div>

                </div>

              </div>

              <div className="mt-7 h-px bg-[#EEE8E0]" />

              <p className="mt-4 text-[10px] leading-5 text-[#9A9087]">
                Fashion Store · Tu estilo, tu esencia.
              </p>

            </div>

            {/* HORARIO DE ATENCIÓN */}

            <div className="relative overflow-hidden rounded-[22px] bg-[#702D40] p-6 text-white sm:p-7">

              <div className="pointer-events-none absolute -right-12 -top-14 h-40 w-40 rounded-full border border-white/10" />

              <div className="relative z-10">

                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-[#D8C5A5]">
                  <Clock size={21} strokeWidth={1.7} />
                </div>

                <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#D8C5A5]">
                  Estamos disponibles
                </p>

                <h3 className="font-serif text-2xl font-medium">
                  Horario de Atención
                </h3>

                <div className="mt-5 space-y-2 border-t border-white/15 pt-4">

                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="text-white/70">
                      Días
                    </span>

                    <span className="font-semibold">
                      Lunes a Viernes
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="text-white/70">
                      Horario
                    </span>

                    <span className="font-semibold">
                      9:00 AM - 6:00 PM
                    </span>
                  </div>

                </div>

              </div>

            </div>

          </aside>

          {/* =====================================================
              COLUMNA DERECHA: FORMULARIO
          ====================================================== */}

          <div className="rounded-[22px] border border-[#E6DED4] bg-white p-5 shadow-[0_4px_18px_rgba(41,37,34,0.04)] sm:p-8 lg:p-9">

            <div className="mb-7">

              <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#702D40]">
                Atención al cliente
              </p>

              <h2 className="font-serif text-2xl font-medium text-[#292522] sm:text-3xl">
                Envíanos un mensaje
              </h2>

              <p className="mt-2 text-xs leading-6 text-[#827970] sm:text-sm">
                Completa los siguientes campos para compartir
                tus dudas, consultas o comentarios con nosotros.
              </p>

            </div>

            {/* MENSAJE DE CONFIRMACIÓN */}

            {enviado && (
              <div
                role="status"
                aria-live="polite"
                className="mb-6 flex items-start gap-3 rounded-xl border border-[#B7A493]/50 bg-[#F5F1EB] px-4 py-3.5"
              >

                <CheckCircle2
                  size={19}
                  className="mt-0.5 shrink-0 text-[#702D40]"
                />

                <div>
                  <p className="text-xs font-bold text-[#292522]">
                    ¡Mensaje enviado correctamente!
                  </p>

                  <p className="mt-1 text-[11px] leading-5 text-[#827970]">
                    Gracias por comunicarte con Fashion Store.
                  </p>
                </div>

              </div>
            )}

            <form onSubmit={handleSubmit}>

              {/* NOMBRE */}

              <div className="mb-5">

                <label
                  htmlFor="contacto-nombre"
                  className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.1em] text-[#514840]"
                >
                  <User size={14} className="mr-1.5 inline text-[#702D40]" />
                  Nombre
                </label>

                <input
                  id="contacto-nombre"
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  maxLength={50}
                  placeholder="Escribe tu nombre"
                  aria-invalid={Boolean(tocados.nombre && errores.nombre)}
                  aria-describedby={
                    tocados.nombre && errores.nombre
                      ? "error-nombre"
                      : undefined
                  }
                  className={`w-full rounded-xl border bg-[#FBF9F6] px-4 py-3 text-xs text-[#292522] outline-none transition-all duration-200 placeholder:text-[#AAA198] focus:ring-2 focus:ring-[#702D40]/10 ${obtenerClaseInput("nombre")}`}
                />

                {tocados.nombre && errores.nombre && (
                  <p
                    id="error-nombre"
                    className="mt-2 text-[11px] text-rose-600"
                  >
                    {errores.nombre}
                  </p>
                )}

              </div>

              {/* CORREO */}

              <div className="mb-5">

                <label
                  htmlFor="contacto-email"
                  className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.1em] text-[#514840]"
                >
                  <Mail size={14} className="mr-1.5 inline text-[#702D40]" />
                  Correo electrónico
                </label>

                <input
                  id="contacto-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="tucorreo@email.com"
                  aria-invalid={Boolean(tocados.email && errores.email)}
                  aria-describedby={
                    tocados.email && errores.email
                      ? "error-email"
                      : undefined
                  }
                  className={`w-full rounded-xl border bg-[#FBF9F6] px-4 py-3 text-xs text-[#292522] outline-none transition-all duration-200 placeholder:text-[#AAA198] focus:ring-2 focus:ring-[#702D40]/10 ${obtenerClaseInput("email")}`}
                />

                {tocados.email && errores.email && (
                  <p
                    id="error-email"
                    className="mt-2 text-[11px] text-rose-600"
                  >
                    {errores.email}
                  </p>
                )}

              </div>

              {/* MENSAJE */}

              <div className="mb-6">

                <label
                  htmlFor="contacto-mensaje"
                  className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.1em] text-[#514840]"
                >
                  <MessageSquare
                    size={14}
                    className="mr-1.5 inline text-[#702D40]"
                  />
                  Mensaje
                </label>

                <textarea
                  id="contacto-mensaje"
                  name="mensaje"
                  rows={5}
                  maxLength={500}
                  value={formData.mensaje}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Cuéntanos cómo podemos ayudarte..."
                  aria-invalid={Boolean(tocados.mensaje && errores.mensaje)}
                  aria-describedby={
                    tocados.mensaje && errores.mensaje
                      ? "error-mensaje"
                      : undefined
                  }
                  className={`w-full resize-none rounded-xl border bg-[#FBF9F6] px-4 py-3 text-xs leading-6 text-[#292522] outline-none transition-all duration-200 placeholder:text-[#AAA198] focus:ring-2 focus:ring-[#702D40]/10 ${obtenerClaseInput("mensaje")}`}
                />

                <div className="mt-2 flex items-start justify-between gap-3">

                  <div>
                    {tocados.mensaje && errores.mensaje && (
                      <p
                        id="error-mensaje"
                        className="text-[11px] text-rose-600"
                      >
                        {errores.mensaje}
                      </p>
                    )}
                  </div>

                  <span className="shrink-0 text-[10px] tabular-nums text-[#9A9087]">
                    {formData.mensaje.length}/500
                  </span>

                </div>

              </div>

              {/* BOTÓN DE ENVÍO */}

              <button
                type="submit"
                disabled={esBotonDeshabilitado}
                className={`flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[10px] font-bold uppercase tracking-[0.12em] shadow-sm transition-all duration-300 ${
                  esBotonDeshabilitado
                    ? "cursor-not-allowed bg-[#E8E2DA] text-[#AAA198]"
                    : "cursor-pointer bg-[#702D40] text-white hover:-translate-y-0.5 hover:bg-[#592232] hover:shadow-md"
                }`}
              >

                <Send size={15} />

                Enviar mensaje

              </button>

              <p className="mt-4 text-center text-[10px] leading-5 text-[#9A9087]">
                Gracias por confiar en Fashion Store.
              </p>

            </form>

          </div>

        </section>

      </div>

    </main>
  );
};

export default Contacto;


