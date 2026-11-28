
import { useState, useEffect, useLayoutEffect } from "react";
import { Link } from "react-router-dom";

import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Download,
  FileText,
  ShoppingBag,
  ShieldCheck,
  LoaderCircle,
  Clock,
  PackageCheck,
  ShoppingCart,
  PencilLine,
} from "lucide-react";

import { useCarrito } from "../context/CarritoContext";
import { useAuthCliente } from "../context/AuthClienteContext";

import { registrarVenta } from "../services/ventasService";
import { descargarBoletaPDF } from "../services/boletaService";

// =====================================================
// CLAVES DE ALMACENAMIENTO
// =====================================================

const CLAVE_STORAGE = "datosCliente";
const CLAVE_COMPRA_FINALIZADA = "compraFinalizada";

// =====================================================
// DATOS INICIALES
// =====================================================

const datosVacios = {
  nombre: "",
  apellido: "",
  email: "",
  telefono: "",
  direccion: "",
};

// =====================================================
// RECUPERAR DATOS DEL FORMULARIO
// =====================================================

const obtenerDatosGuardados = () => {
  try {
    const datos = sessionStorage.getItem(CLAVE_STORAGE);

    return datos ? JSON.parse(datos) : null;
  } catch {
    return null;
  }
};

// =====================================================
// RECUPERAR COMPRA FINALIZADA
// =====================================================

const obtenerCompraFinalizada = () => {
  try {
    const carritoGuardado = JSON.parse(
      localStorage.getItem("carrito") || "[]"
    );

    // Si existe un carrito nuevo, descartar
    // el comprobante de la compra anterior.
    if (
      Array.isArray(carritoGuardado) &&
      carritoGuardado.length > 0
    ) {
      sessionStorage.removeItem(CLAVE_COMPRA_FINALIZADA);
      return null;
    }

    const compra = sessionStorage.getItem(
      CLAVE_COMPRA_FINALIZADA
    );

    return compra ? JSON.parse(compra) : null;
  } catch {
    return null;
  }
};

// =====================================================
// COMPONENTE PRINCIPAL
// =====================================================

const DatosCliente = () => {
  const {
    cliente,
    actualizarDatosContacto,
  } = useAuthCliente();

  const {
    carrito,
    vaciarCarrito,
    totalCarrito,
  } = useCarrito();

  const esClienteAutenticado = Boolean(cliente?.id);

  // =====================================================
  // ESTADOS
  // =====================================================

  const [formData, setFormData] = useState(() => ({
    ...datosVacios,
    ...(cliente || {}),
  }));

  const [errores, setErrores] = useState({});
  const [tocados, setTocados] = useState({});
  const [datosConfirmados, setDatosConfirmados] = useState(false);

  const [guardando, setGuardando] = useState(false);
  const [errorCompra, setErrorCompra] = useState("");

  const [compraFinalizada, setCompraFinalizada] = useState(
    obtenerCompraFinalizada
  );

  // Al confirmar los datos del cliente invitado,
  // regresar al inicio para mostrar el resumen de compra.
  useLayoutEffect(() => {
    if (
      !esClienteAutenticado &&
      datosConfirmados &&
      !compraFinalizada
    ) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  }, [
    datosConfirmados,
    esClienteAutenticado,
    compraFinalizada,
  ]);

  // =====================================================
  // CARGAR DATOS DEL CLIENTE
  // =====================================================

  useEffect(() => {
    if (esClienteAutenticado) {
      sessionStorage.removeItem(CLAVE_STORAGE);

      setFormData({
        ...datosVacios,
        ...cliente,
      });

      setDatosConfirmados(true);
      return;
    }

    const datosGuardados = obtenerDatosGuardados();

    if (datosGuardados) {
      setFormData({
        ...datosVacios,
        ...datosGuardados,
      });

      setDatosConfirmados(true);
    } else {
      setDatosConfirmados(false);
    }
  }, [cliente]);

  // =====================================================
  // VALIDACIONES
  // =====================================================

  const validarCampo = (nombreCampo, valor) => {
    const valorActual = valor || "";

    switch (nombreCampo) {
      case "nombre":
      case "apellido": {
        const etiqueta =
          nombreCampo === "nombre" ? "El nombre" : "El apellido";

        if (!valorActual.trim()) {
          return `${etiqueta} es obligatorio`;
        }

        if (valorActual.trim().length < 2) {
          return "Debe tener al menos 2 caracteres";
        }

        if (valorActual.trim().length > 50) {
          return "Máximo 50 caracteres";
        }

        if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/.test(valorActual)) {
          return "Solo se permiten letras";
        }

        return "";
      }

      case "email":
        if (!valorActual.trim()) {
          return "El correo es obligatorio";
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valorActual)) {
          return "Ingresa un correo electrónico válido";
        }

        return "";

      case "telefono":
        if (!valorActual.trim()) {
          return "";
        }

        if (!/^9\d{8}$/.test(valorActual)) {
          return "Debe tener 9 dígitos y empezar con 9";
        }

        return "";

      case "direccion":
        if (!valorActual.trim()) {
          return "";
        }

        if (valorActual.trim().length < 5) {
          return "Debe tener al menos 5 caracteres";
        }

        if (valorActual.trim().length > 100) {
          return "Máximo 100 caracteres";
        }

        return "";

      default:
        return "";
    }
  };

  const validarFormulario = () => {
    const nuevosErrores = {};

    Object.keys(datosVacios).forEach((campo) => {
      const error = validarCampo(campo, formData[campo]);

      if (error) {
        nuevosErrores[campo] = error;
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

    // Nombre y apellido: únicamente letras.
    if (name === "nombre" || name === "apellido") {
      nuevoValor = value.replace(
        /[^A-Za-zÁÉÍÓÚáéíóúÑñ\s]/g,
        ""
      );
    }

    // Teléfono: únicamente números.
    if (name === "telefono") {
      nuevoValor = value.replace(/\D/g, "");
    }

    setFormData((prev) => ({
      ...prev,
      [name]: nuevoValor,
    }));

    // Si modifica un dato, deberá volver a confirmarlo.
    setDatosConfirmados(false);
    setErrorCompra("");

    sessionStorage.removeItem(CLAVE_STORAGE);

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
  // CONFIRMAR DATOS DEL CLIENTE INVITADO
  // =====================================================

  const handleConfirmarDatos = (e) => {
    e.preventDefault();

    setTocados({
      nombre: true,
      apellido: true,
      email: true,
      telefono: true,
      direccion: true,
    });

    if (!validarFormulario()) {
      return;
    }

    const datosLimpios = {
      nombre: formData.nombre.trim(),
      apellido: formData.apellido.trim(),
      email: formData.email.trim(),
      telefono: formData.telefono.trim(),
      direccion: formData.direccion.trim(),
    };

    sessionStorage.setItem(
      CLAVE_STORAGE,
      JSON.stringify(datosLimpios)
    );

    setFormData(datosLimpios);
    setDatosConfirmados(true);
    setErrorCompra("");
  };

  // =====================================================
  // LIMPIAR FORMULARIO
  // =====================================================

  const limpiarFormulario = () => {
    sessionStorage.removeItem(CLAVE_STORAGE);

    setFormData(datosVacios);
    setErrores({});
    setTocados({});
    setDatosConfirmados(false);
    setErrorCompra("");
  };

  // =====================================================
  // REGISTRAR COMPRA
  // =====================================================

  const handleConfirmarCompra = async () => {
    if (guardando || compraFinalizada) {
      return;
    }

    if (!carrito.length) {
      setErrorCompra("No hay productos en el carrito.");
      return;
    }

    // Validar los datos opcionales del cliente autenticado.
    if (esClienteAutenticado) {
      const erroresContacto = {
        telefono: validarCampo("telefono", formData.telefono),
        direccion: validarCampo("direccion", formData.direccion),
      };

      setTocados((prev) => ({
        ...prev,
        telefono: true,
        direccion: true,
      }));

      setErrores((prev) => ({
        ...prev,
        ...erroresContacto,
      }));

      if (Object.values(erroresContacto).some(Boolean)) {
        setErrorCompra(
          "Revisa los datos de contacto antes de continuar."
        );
        return;
      }
    }

    if (!esClienteAutenticado && !datosConfirmados) {
      setErrorCompra(
        "Primero debes confirmar tus datos personales."
      );
      return;
    }

    setGuardando(true);
    setErrorCompra("");

    // Datos del cliente que aparecerán en el comprobante.
    const datosClienteCompra = esClienteAutenticado
      ? {
          nombre: cliente.nombre || "",
          apellido: cliente.apellido || "",
          email: cliente.email || "",
          telefono: formData.telefono.trim(),
          direccion: formData.direccion.trim(),
        }
      : { ...formData };

    try {
      // Actualizar los datos de contacto de la cuenta
      // cuando el cliente haya realizado cambios.
      let clienteParaVenta = esClienteAutenticado ? cliente : null;

      if (esClienteAutenticado) {
        const contactoAnterior = {
          telefono: cliente.telefono || "",
          direccion: cliente.direccion || "",
        };

        const contactoNuevo = {
          telefono: datosClienteCompra.telefono,
          direccion: datosClienteCompra.direccion,
        };

        const contactoModificado =
          contactoAnterior.telefono !== contactoNuevo.telefono ||
          contactoAnterior.direccion !== contactoNuevo.direccion;

        if (contactoModificado) {
          clienteParaVenta = await actualizarDatosContacto(
            contactoNuevo
          );
        }
      }

      // Registrar la venta en JSON Server.
      const venta = await registrarVenta({
        cliente: clienteParaVenta,
        datosCliente: datosClienteCompra,
        carrito: [...carrito],
      });

      // Verificar que el servidor haya devuelto una venta registrada.
      if (!venta?.id) {
        throw new Error(
          "El servidor no confirmó el registro de la compra."
        );
      }

      // Preparar los productos para el comprobante PDF.
      const productosBoleta = (
        venta.items?.length ? venta.items : carrito
      ).map((item) => ({
        id: item.productoId ?? item.id,
        nombre: item.nombre,
        cantidad: Number(item.cantidad),
        precioFinal: Number(
          item.precioUnitario ?? item.precioFinal ?? item.precio
        ),
        subtotal: Number(
          item.subtotal ??
            item.cantidad *
              (item.precioUnitario ?? item.precioFinal ?? item.precio)
        ),
      }));

      // Guardar los datos de la compra confirmada.
      const compra = {
        venta,
        datosCliente: datosClienteCompra,
        productos: productosBoleta,
      };

      sessionStorage.setItem(
        CLAVE_COMPRA_FINALIZADA,
        JSON.stringify(compra)
      );

      setCompraFinalizada(compra);

      // Limpiar los datos temporales del formulario.
      sessionStorage.removeItem(CLAVE_STORAGE);

      // Vaciar el carrito únicamente después del registro exitoso.
      vaciarCarrito();

    } catch (error) {
      setErrorCompra(
        error.message || "Ocurrió un error al procesar la compra."
      );
    } finally {
      setGuardando(false);
    }
  };

  // =====================================================
  // DESCARGAR COMPROBANTE PDF
  // =====================================================

  const handleDescargarBoleta = () => {
    if (!compraFinalizada?.venta) {
      return;
    }

    const { venta, datosCliente, productos } = compraFinalizada;

    descargarBoletaPDF(
      datosCliente,
      productos,
      {
        total: venta.total,
        fecha: venta.fecha,
      },
      `boleta-compra-${venta.id}.pdf`
    );
  };

  // =====================================================
  // ESTILOS DE CAMPOS
  // =====================================================

  const obtenerClaseInput = (campo) => {
    const claseBase =
      "border bg-[#FBF9F6] text-[#292522] placeholder:text-[#AAA198] focus:outline-none focus:ring-2 transition-all duration-200";

    if (!tocados[campo]) {
      return `${claseBase} border-[#E6DED4] focus:border-[#702D40] focus:ring-[#702D40]/10`;
    }

    if (errores[campo]) {
      return `${claseBase} border-rose-400 focus:border-rose-500 focus:ring-rose-500/10`;
    }

    return `${claseBase} border-emerald-500 focus:border-emerald-600 focus:ring-emerald-500/10`;
  };

  const claseLabel =
    "mb-2 block text-[10px] font-semibold uppercase tracking-[0.1em] text-[#514840]";

  const claseInput =
    "w-full rounded-xl py-3 pl-10 pr-4 text-xs";

  // =====================================================
  // DATOS CALCULADOS
  // =====================================================

  const hayCamposVacios = [
    "nombre",
    "apellido",
    "email",
  ].some((campo) => !formData[campo].trim());

  const esBotonDeshabilitado =
    hayCamposVacios ||
    Object.values(errores).some(Boolean);

  const cantidadArticulos = carrito.reduce(
    (total, item) =>
      total + Number(item.cantidad || 0),
    0
  );

  const campos = [
    {
      name: "nombre",
      label: "Nombre",
      icono: UserRound,
      tipo: "text",
      placeholder: "Tu nombre",
      max: 50,
    },
    {
      name: "apellido",
      label: "Apellido",
      icono: UserRound,
      tipo: "text",
      placeholder: "Tu apellido",
      max: 50,
    },
    {
      name: "email",
      label: "Correo electrónico",
      icono: Mail,
      tipo: "email",
      placeholder: "usuario@dominio.com",
      max: 80,
    },
    {
      name: "telefono",
      label: "Teléfono",
      icono: Phone,
      tipo: "tel",
      placeholder: "987654321",
      max: 9,
    },
    {
      name: "direccion",
      label: "Dirección",
      icono: MapPin,
      tipo: "text",
      placeholder: "Tu dirección",
      max: 100,
    },
  ];

  // =====================================================
  // CARRITO VACÍO
  // =====================================================

  if (!carrito.length && !compraFinalizada) {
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
            Agrega productos a tu carrito para comenzar
            el proceso de compra.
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
  // COMPRA FINALIZADA
  // =====================================================

  if (compraFinalizada) {
    const { venta, datosCliente, productos } = compraFinalizada;

    return (
      <main className="min-h-[70vh] bg-[#F5F1EB] px-4 py-10 text-[#292522] sm:px-6 sm:py-14">

        <div className="mx-auto max-w-3xl">

          {/* ENCABEZADO */}

          <section className="mb-8 text-center">

            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
              <CheckCircle2 size={34} strokeWidth={1.6} />
            </div>

            <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#702D40]">
              Fashion Store · Compra completada
            </p>

            <h1 className="font-serif text-3xl font-medium tracking-tight text-[#292522] sm:text-4xl">
              ¡Gracias por tu compra!
            </h1>

            <p className="mx-auto mt-3 max-w-xl text-xs leading-6 text-[#827970] sm:text-sm">
              Tu pedido ha sido registrado correctamente.
              Puedes consultar los detalles y descargar
              tu comprobante de compra.
            </p>

          </section>

          {/* RESUMEN DE LA COMPRA */}

          <section className="overflow-hidden rounded-[22px] border border-[#E6DED4] bg-white shadow-[0_5px_24px_rgba(41,37,34,0.045)]">

            <div className="border-b border-[#EEE8E0] bg-[#FCFAF7] p-5 sm:p-7">

              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                <div>

                  <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#702D40]">
                    Confirmación de compra
                  </p>

                  <h2 className="font-serif text-2xl font-medium text-[#292522]">
                    Pedido #{venta.id}
                  </h2>

                  <p className="mt-2 text-[10px] text-[#827970]">
                    {new Date(venta.fecha).toLocaleString("es-PE")}
                  </p>

                </div>

                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-2 text-[9px] font-bold uppercase tracking-[0.08em] text-amber-800">

                  <Clock size={13} />

                  {venta.estado || "Pendiente"}

                </span>

              </div>

            </div>

            <div className="space-y-7 p-5 sm:p-7">

              {/* DATOS DEL CLIENTE */}

              <section>

                <div className="mb-4 flex items-center gap-3">

                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#702D40]/10 text-[#702D40]">
                    <UserRound size={17} />
                  </div>

                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#9A9087]">
                      Información personal
                    </p>

                    <h3 className="font-serif text-lg font-medium text-[#292522]">
                      Datos del cliente
                    </h3>
                  </div>

                </div>

                <div className="grid gap-4 rounded-xl border border-[#E6DED4] bg-[#FBF9F6] p-4 sm:grid-cols-2 sm:p-5">

                  <div>
                    <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.1em] text-[#9A9087]">
                      Nombre completo
                    </p>

                    <p className="break-words text-xs font-semibold text-[#514840]">
                      {datosCliente.nombre} {datosCliente.apellido}
                    </p>
                  </div>

                  <div>
                    <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.1em] text-[#9A9087]">
                      Correo electrónico
                    </p>

                    <p className="break-all text-xs font-semibold text-[#514840]">
                      {datosCliente.email}
                    </p>
                  </div>

                  <div>
                    <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.1em] text-[#9A9087]">
                      Teléfono
                    </p>

                    <p className="text-xs font-semibold text-[#514840]">
                      {datosCliente.telefono || "No proporcionado"}
                    </p>
                  </div>

                  <div>
                    <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.1em] text-[#9A9087]">
                      Dirección
                    </p>

                    <p className="break-words text-xs font-semibold text-[#514840]">
                      {datosCliente.direccion || "No proporcionada"}
                    </p>
                  </div>

                </div>

              </section>

              {/* PRODUCTOS ADQUIRIDOS */}

              <section>

                <div className="mb-4 flex items-center gap-3">

                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#702D40]/10 text-[#702D40]">
                    <ShoppingBag size={17} />
                  </div>

                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#9A9087]">
                      Tu selección
                    </p>

                    <h3 className="font-serif text-lg font-medium text-[#292522]">
                      Productos adquiridos
                    </h3>
                  </div>

                </div>

                <div className="overflow-hidden rounded-xl border border-[#E6DED4]">

                  {productos.map((item, index) => (
                    <div
                      key={`${item.id}-${index}`}
                      className={`flex items-center justify-between gap-4 p-4 ${
                        index < productos.length - 1
                          ? "border-b border-[#EEE8E0]"
                          : ""
                      }`}
                    >

                      <div className="min-w-0">

                        <p className="text-xs font-semibold leading-5 text-[#292522]">
                          {item.nombre}
                        </p>

                        <p className="mt-1 text-[10px] text-[#827970]">
                          {item.cantidad} × S/{" "}
                          {Number(item.precioFinal).toFixed(2)}
                        </p>

                      </div>

                      <p className="shrink-0 text-xs font-bold text-[#514840]">
                        S/ {Number(item.subtotal).toFixed(2)}
                      </p>

                    </div>
                  ))}

                </div>

              </section>

              {/* TOTAL */}

              <section className="rounded-2xl border border-[#E6DED4] bg-[#F5F1EB] p-5">

                <div className="flex items-center justify-between gap-4">

                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#827970]">
                      Resumen
                    </p>

                    <p className="mt-1 text-sm font-semibold text-[#514840]">
                      Total de la compra
                    </p>
                  </div>

                  <p className="font-serif text-2xl font-medium text-[#702D40] sm:text-3xl">
                    S/ {Number(venta.total).toFixed(2)}
                  </p>

                </div>

              </section>

              {/* DESCARGA DEL COMPROBANTE */}

              <button
                type="button"
                onClick={handleDescargarBoleta}
                className="flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#702D40] px-6 py-3.5 text-[10px] font-bold uppercase tracking-[0.1em] text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#592232] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#702D40] focus-visible:ring-offset-2"
              >

                <Download size={16} />

                Descargar comprobante PDF

              </button>

              <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">

                <Link
                  to="/productos"
                  className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#D8CFC4] bg-white px-5 py-3 text-[10px] font-bold uppercase tracking-[0.08em] text-[#514840] transition-all hover:border-[#702D40] hover:bg-[#F5F1EB] hover:text-[#702D40] sm:w-auto"
                >
                  <ShoppingBag size={14} />

                  Seguir comprando
                </Link>

              </div>

            </div>

          </section>

        </div>

      </main>
    );
  }

  // =====================================================
  // PROCESO DE COMPRA
  // =====================================================

  return (
    <main className="min-h-[70vh] bg-[#F5F1EB] text-[#292522]">

      <div className="mx-auto w-full max-w-[1250px] px-4 py-10 sm:px-6 sm:py-14 lg:px-10">

        {/* =====================================================
            ENCABEZADO
        ====================================================== */}

        <section className="mb-8 border-b border-[#D8CFC4] pb-7">

          <div className="mb-3 flex items-center gap-2">

            <span className="h-[2px] w-7 rounded-full bg-[#702D40]" />

            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#702D40]">
              Fashion Store · Finalizar compra
            </p>

          </div>

          <h1 className="font-serif text-3xl font-medium tracking-tight text-[#292522] sm:text-4xl">
            Datos del cliente
          </h1>

          <p className="mt-3 max-w-xl text-xs leading-6 text-[#827970] sm:text-sm">
            Completa o verifica tu información y revisa
            los productos antes de confirmar tu pedido.
          </p>

          {/* PROGRESO DE COMPRA */}

          <div className="mt-7 grid max-w-xl grid-cols-3 gap-2">

            <div className="flex items-center gap-2">

              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#702D40] text-white">
                <CheckCircle2 size={14} />
              </div>

              <span className="text-[9px] font-semibold text-[#702D40] sm:text-[10px]">
                Carrito
              </span>

            </div>

            <div className="flex items-center gap-2">

              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#702D40] text-white ring-4 ring-[#702D40]/10">
                <UserRound size={14} />
              </div>

              <span className="text-[9px] font-bold text-[#702D40] sm:text-[10px]">
                Tus datos
              </span>

            </div>

            <div className="flex items-center gap-2">

              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#D8CFC4] bg-white text-[#A49A90]">
                <PackageCheck size={14} />
              </div>

              <span className="text-[9px] font-medium text-[#9A9087] sm:text-[10px]">
                Confirmación
              </span>

            </div>

          </div>

        </section>

        {/* =====================================================
            CONTENIDO PRINCIPAL
        ====================================================== */}

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_370px] lg:gap-8">

          {/* =====================================================
              COLUMNA IZQUIERDA
          ====================================================== */}

          <div className="space-y-6">

            {/* =====================================================
                DATOS DEL CLIENTE
            ====================================================== */}

            <section className="overflow-hidden rounded-[22px] border border-[#E6DED4] bg-white shadow-[0_4px_18px_rgba(41,37,34,0.04)]">

              <div className="border-b border-[#EEE8E0] bg-[#FCFAF7] p-5 sm:p-6">

                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#702D40]/10 text-[#702D40]">
                    {esClienteAutenticado ? (
                      <ShieldCheck size={19} />
                    ) : (
                      <UserRound size={19} />
                    )}
                  </div>

                  <div>

                    <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#702D40]">
                      Información personal
                    </p>

                    <h2 className="font-serif text-xl font-medium text-[#292522]">
                      {esClienteAutenticado
                        ? "Datos de tu cuenta"
                        : "¿Quién realiza la compra?"}
                    </h2>

                  </div>

                </div>

              </div>

              <div className="p-5 sm:p-7">

                {/* =====================================
                    CLIENTE AUTENTICADO
                ====================================== */}

                {esClienteAutenticado ? (
                  <div>

                    <div className="mb-6 rounded-xl border border-[#E6DED4] bg-[#FBF9F6] p-4 sm:p-5">

                      <div className="mb-4 flex items-center gap-2">

                        <CheckCircle2
                          size={17}
                          className="text-[#702D40]"
                        />

                        <p className="text-xs font-bold text-[#514840]">
                          Compra con tu cuenta
                        </p>

                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">

                        <div>
                          <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.1em] text-[#9A9087]">
                            Cliente
                          </p>

                          <p className="text-xs font-semibold text-[#514840]">
                            {cliente.nombre} {cliente.apellido}
                          </p>
                        </div>

                        <div>
                          <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.1em] text-[#9A9087]">
                            Correo electrónico
                          </p>

                          <p className="break-all text-xs font-semibold text-[#514840]">
                            {cliente.email}
                          </p>
                        </div>

                      </div>

                    </div>

                    <div className="mb-5">

                      <h3 className="font-serif text-lg font-medium text-[#292522]">
                        Datos de contacto
                      </h3>

                      <p className="mt-1 text-[10px] leading-5 text-[#827970]">
                        Puedes completar o actualizar tu teléfono
                        y dirección. Los cambios se guardarán
                        en tu cuenta.
                      </p>

                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">

                      {/* TELÉFONO */}

                      <div>

                        <label
                          htmlFor="telefono-cliente"
                          className={claseLabel}
                        >
                          <Phone
                            size={13}
                            className="mr-1.5 inline text-[#702D40]"
                          />

                          Teléfono

                          <span className="ml-1 font-normal normal-case tracking-normal text-[#9A9087]">
                            (opcional)
                          </span>
                        </label>

                        <input
                          id="telefono-cliente"
                          type="tel"
                          name="telefono"
                          value={formData.telefono || ""}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          maxLength={9}
                          placeholder="987654321"
                          autoComplete="tel"
                          className={`${claseInput} ${obtenerClaseInput("telefono")}`}
                        />

                        {tocados.telefono && errores.telefono && (
                          <p className="mt-2 text-[10px] text-rose-600">
                            {errores.telefono}
                          </p>
                        )}

                      </div>

                      {/* DIRECCIÓN */}

                      <div>

                        <label
                          htmlFor="direccion-cliente"
                          className={claseLabel}
                        >
                          <MapPin
                            size={13}
                            className="mr-1.5 inline text-[#702D40]"
                          />

                          Dirección

                          <span className="ml-1 font-normal normal-case tracking-normal text-[#9A9087]">
                            (opcional)
                          </span>
                        </label>

                        <input
                          id="direccion-cliente"
                          type="text"
                          name="direccion"
                          value={formData.direccion || ""}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          maxLength={100}
                          placeholder="Tu dirección"
                          autoComplete="street-address"
                          className={`${claseInput} ${obtenerClaseInput("direccion")}`}
                        />

                        {tocados.direccion && errores.direccion && (
                          <p className="mt-2 text-[10px] text-rose-600">
                            {errores.direccion}
                          </p>
                        )}

                      </div>

                    </div>

                  </div>
                ) : (
                  <>
                    {/* =====================================
                        CLIENTE INVITADO: FORMULARIO
                    ====================================== */}

                    {!datosConfirmados && (
                      <form
                        onSubmit={handleConfirmarDatos}
                        noValidate
                      >

                        <div className="mb-5">

                          <p className="text-xs leading-6 text-[#827970]">
                            Completa tus datos para registrar
                            correctamente tu pedido. No necesitas
                            crear una cuenta para comprar.
                          </p>

                        </div>

                        <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">

                          {campos.map((campo) => {
                            const Icono = campo.icono;

                            const esOpcional = [
                              "telefono",
                              "direccion",
                            ].includes(campo.name);

                            return (
                              <div
                                key={campo.name}
                                className={
                                  campo.name === "email" ||
                                  campo.name === "direccion"
                                    ? "sm:col-span-2"
                                    : ""
                                }
                              >

                                <label
                                  htmlFor={`cliente-${campo.name}`}
                                  className={claseLabel}
                                >

                                  <Icono
                                    size={13}
                                    className="mr-1.5 inline text-[#702D40]"
                                  />

                                  {campo.label}

                                  {esOpcional ? (
                                    <span className="ml-1 font-normal normal-case tracking-normal text-[#9A9087]">
                                      (opcional)
                                    </span>
                                  ) : (
                                    <span className="ml-1 text-rose-500">
                                      *
                                    </span>
                                  )}

                                </label>

                                <input
                                  id={`cliente-${campo.name}`}
                                  type={campo.tipo}
                                  name={campo.name}
                                  value={formData[campo.name] || ""}
                                  onChange={handleChange}
                                  onBlur={handleBlur}
                                  maxLength={campo.max}
                                  placeholder={campo.placeholder}
                                  autoComplete={
                                    campo.name === "nombre"
                                      ? "given-name"
                                      : campo.name === "apellido"
                                      ? "family-name"
                                      : campo.name === "email"
                                      ? "email"
                                      : campo.name === "telefono"
                                      ? "tel"
                                      : "street-address"
                                  }
                                  className={`${claseInput} ${obtenerClaseInput(campo.name)}`}
                                />

                                {tocados[campo.name] &&
                                  errores[campo.name] && (
                                    <p className="mt-2 text-[10px] text-rose-600">
                                      {errores[campo.name]}
                                    </p>
                                  )}

                              </div>
                            );
                          })}

                        </div>

                        <div className="mt-5 rounded-xl bg-[#F5F1EB] p-4">

                          <p className="text-[10px] leading-5 text-[#766C63]">
                            <span className="font-bold text-[#702D40]">
                              *
                            </span>{" "}
                            Nombre, apellido y correo electrónico
                            son obligatorios. El teléfono y la dirección
                            son opcionales.
                          </p>

                        </div>

                        <div className="mt-6 flex flex-col gap-3 sm:flex-row">

                          <button
                            type="button"
                            onClick={limpiarFormulario}
                            className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full border border-[#D8CFC4] bg-white px-5 py-3 text-[10px] font-bold uppercase tracking-[0.08em] text-[#766C63] transition-all hover:border-[#702D40] hover:bg-[#F5F1EB] hover:text-[#702D40] sm:w-1/3"
                          >
                            Limpiar
                          </button>

                          <button
                            type="submit"
                            disabled={esBotonDeshabilitado}
                            className={`inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full px-5 py-3 text-[10px] font-bold uppercase tracking-[0.1em] transition-all duration-300 ${
                              esBotonDeshabilitado
                                ? "cursor-not-allowed bg-[#E8E2DA] text-[#AAA198]"
                                : "cursor-pointer bg-[#702D40] text-white shadow-sm hover:-translate-y-0.5 hover:bg-[#592232] hover:shadow-md"
                            }`}
                          >

                            Confirmar datos

                            <ArrowRight size={15} />

                          </button>

                        </div>

                      </form>
                    )}

                    {/* =====================================
                        CLIENTE INVITADO: DATOS CONFIRMADOS
                    ====================================== */}

                    {datosConfirmados && (
                      <div>

                        <div className="mb-5 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4">

                          <CheckCircle2
                            size={20}
                            className="shrink-0 text-emerald-700"
                          />

                          <div>
                            <p className="text-xs font-bold text-emerald-800">
                              Datos confirmados correctamente
                            </p>

                            <p className="mt-1 text-[10px] leading-5 text-emerald-700">
                              Puedes revisar la información antes
                              de finalizar tu compra.
                            </p>
                          </div>

                        </div>

                        <div className="grid gap-4 rounded-xl border border-[#E6DED4] bg-[#FBF9F6] p-4 sm:grid-cols-2 sm:p-5">

                          <div>
                            <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.1em] text-[#9A9087]">
                              Nombre completo
                            </p>

                            <p className="text-xs font-semibold text-[#514840]">
                              {formData.nombre} {formData.apellido}
                            </p>
                          </div>

                          <div>
                            <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.1em] text-[#9A9087]">
                              Correo electrónico
                            </p>

                            <p className="break-all text-xs font-semibold text-[#514840]">
                              {formData.email}
                            </p>
                          </div>

                          <div>
                            <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.1em] text-[#9A9087]">
                              Teléfono
                            </p>

                            <p className="text-xs font-semibold text-[#514840]">
                              {formData.telefono || "No proporcionado"}
                            </p>
                          </div>

                          <div>
                            <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.1em] text-[#9A9087]">
                              Dirección
                            </p>

                            <p className="break-words text-xs font-semibold text-[#514840]">
                              {formData.direccion || "No proporcionada"}
                            </p>
                          </div>

                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            setDatosConfirmados(false);
                            setErrorCompra("");
                          }}
                          className="mt-5 inline-flex cursor-pointer items-center gap-2 text-[10px] font-bold uppercase tracking-[0.08em] text-[#702D40] transition-colors hover:text-[#292522]"
                        >

                          <PencilLine size={14} />

                          Modificar mis datos

                        </button>

                      </div>
                    )}

                  </>
                )}

              </div>

            </section>

            {/* =====================================================
                ACCESO PARA CLIENTES REGISTRADOS
            ====================================================== */}

            {!esClienteAutenticado && !datosConfirmados && (
              <section className="rounded-2xl border border-[#E6DED4] bg-white p-5 sm:p-6">

                <div className="flex items-start gap-3">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#B7A493]/20 text-[#702D40]">
                    <ShieldCheck size={19} />
                  </div>

                  <div className="min-w-0">

                    <h3 className="text-xs font-bold text-[#292522]">
                      ¿Ya tienes una cuenta?
                    </h3>

                    <p className="mt-1 text-[10px] leading-5 text-[#827970]">
                      Inicia sesión para utilizar tus datos guardados
                      y consultar tus pedidos anteriores.
                    </p>

                    <Link
                      to="/login-cliente"
                      className="mt-3 inline-flex cursor-pointer items-center gap-2 text-[10px] font-bold uppercase tracking-[0.08em] text-[#702D40] transition-colors hover:text-[#292522]"
                    >
                      Iniciar sesión

                      <ArrowRight size={13} />
                    </Link>

                  </div>

                </div>

              </section>
            )}

          </div>

          {/* =====================================================
              COLUMNA DERECHA: RESUMEN DEL PEDIDO
          ====================================================== */}

          <aside className="lg:sticky lg:top-28">

            <section className="overflow-hidden rounded-[22px] border border-[#E6DED4] bg-white shadow-[0_4px_18px_rgba(41,37,34,0.04)]">

              {/* CABECERA */}

              <div className="border-b border-[#EEE8E0] bg-[#FCFAF7] p-5 sm:p-6">

                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#702D40]/10 text-[#702D40]">
                    <ShoppingCart size={19} />
                  </div>

                  <div>

                    <h2 className="font-serif text-xl font-medium text-[#292522]">
                      Resumen del pedido
                    </h2>

                    <p className="mt-0.5 text-[9px] text-[#9A9087]">
                      Revisa los productos seleccionados.
                    </p>

                  </div>

                </div>

              </div>

              {/* PRODUCTOS */}

              <div className="p-5 sm:p-6">

                <div className="mb-4 flex items-center justify-between gap-3">

                  <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#827970]">
                    Productos seleccionados
                  </p>

                  <span className="rounded-full bg-[#702D40]/10 px-3 py-1.5 text-[9px] font-bold text-[#702D40]">
                    {cantidadArticulos} artículo(s)
                  </span>

                </div>

                <div className="max-h-[340px] space-y-4 overflow-y-auto pr-1">

                  {carrito.map((item) => {

                    const precio = Number(
                      item.precioFinal ?? item.precio
                    );

                    const cantidad = Number(item.cantidad);

                    const subtotal = precio * cantidad;

                    return (
                      <div
                        key={item.id}
                        className="flex items-start justify-between gap-3"
                      >

                        <div className="min-w-0">

                          <p className="text-xs font-semibold leading-5 text-[#292522]">
                            {item.nombre}
                          </p>

                          <p className="mt-1 text-[10px] text-[#827970]">
                            {cantidad} × S/ {precio.toFixed(2)}
                          </p>

                        </div>

                        <p className="shrink-0 text-xs font-bold text-[#514840]">
                          S/ {subtotal.toFixed(2)}
                        </p>

                      </div>
                    );
                  })}

                </div>

                {/* RESUMEN DEL TOTAL */}

                <div className="my-5 border-t border-dashed border-[#D8CFC4] pt-5">

                  <div className="flex items-center justify-between gap-3">

                    <span className="text-xs text-[#827970]">
                      Cantidad de artículos
                    </span>

                    <span className="text-xs font-semibold text-[#514840]">
                      {cantidadArticulos}
                    </span>

                  </div>

                  <div className="mt-3 flex items-center justify-between gap-3">

                    <span className="text-xs text-[#827970]">
                      Subtotal
                    </span>

                    <span className="text-xs font-semibold text-[#514840]">
                      S/ {Number(totalCarrito).toFixed(2)}
                    </span>

                  </div>

                </div>

                <div className="rounded-xl bg-[#F5F1EB] p-4">

                  <div className="flex items-center justify-between gap-3">

                    <span className="text-sm font-bold text-[#292522]">
                      Total a pagar
                    </span>

                    <span className="font-serif text-2xl font-medium text-[#702D40]">
                      S/ {Number(totalCarrito).toFixed(2)}
                    </span>

                  </div>

                  <p className="mt-2 text-right text-[9px] text-[#9A9087]">
                    Importe total de tus productos.
                  </p>

                </div>

                {/* =====================================================
                    ERROR DE COMPRA
                ====================================================== */}

                {errorCompra && (
                  <div
                    role="alert"
                    className="mt-5 rounded-xl border border-rose-200 bg-rose-50 p-4"
                  >

                    <p className="text-[11px] leading-5 text-rose-700">
                      {errorCompra}
                    </p>

                    {errorCompra.includes("Inicia sesión") && (
                      <Link
                        to="/login-cliente"
                        className="mt-2 inline-flex cursor-pointer items-center gap-1 text-[10px] font-bold text-rose-800 underline"
                      >
                        Iniciar sesión

                        <ArrowRight size={12} />
                      </Link>
                    )}

                  </div>
                )}

                {/* =====================================================
                    CONFIRMAR COMPRA
                ====================================================== */}

                {(esClienteAutenticado || datosConfirmados) ? (
                  <div className="mt-5">

                    <button
                      type="button"
                      onClick={handleConfirmarCompra}
                      disabled={guardando || !carrito.length}
                      className={`flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-3.5 text-[10px] font-bold uppercase tracking-[0.1em] shadow-sm transition-all duration-300 ${
                        guardando || !carrito.length
                          ? "cursor-not-allowed bg-[#E8E2DA] text-[#AAA198]"
                          : "bg-[#702D40] text-white hover:-translate-y-0.5 hover:bg-[#592232] hover:shadow-md"
                      }`}
                    >

                      {guardando ? (
                        <>
                          <LoaderCircle
                            size={16}
                            className="animate-spin"
                          />

                          Registrando compra...
                        </>
                      ) : (
                        <>
                          <CheckCircle2 size={16} />

                          Confirmar compra
                        </>
                      )}

                    </button>

                    <div className="mt-4 flex items-start gap-2">

                      <ShieldCheck
                        size={15}
                        className="mt-0.5 shrink-0 text-[#702D40]"
                      />

                      <p className="text-[9px] leading-5 text-[#827970]">
                        Al confirmar, se registrará tu pedido
                        con estado Pendiente y se actualizará
                        el inventario correspondiente.
                      </p>

                    </div>

                  </div>
                ) : (
                  <div className="mt-5 rounded-xl border border-[#E6DED4] bg-[#FBF9F6] p-4">

                    <p className="text-center text-[10px] leading-5 text-[#827970]">
                      Completa y confirma tus datos personales
                      para habilitar la confirmación de compra.
                    </p>

                  </div>
                )}

              </div>

            </section>

            {/* VOLVER AL CARRITO */}

            <Link
              to="/carrito"
              className="mt-5 inline-flex cursor-pointer items-center gap-2 text-[10px] font-bold uppercase tracking-[0.08em] text-[#702D40] transition-colors hover:text-[#292522]"
            >

              <ArrowLeft size={14} />

              Volver al carrito

            </Link>

          </aside>

        </div>

      </div>

    </main>
  );
};

export default DatosCliente;


