
import { jsPDF } from "jspdf";

// =====================================================
// PALETA VISUAL FASHION STORE
// =====================================================

const COLORES = {
  carbon: [41, 37, 34],
  marfil: [245, 241, 235],
  topo: [183, 164, 147],
  vino: [112, 45, 64],
  champan: [216, 197, 165],
  blanco: [255, 255, 255],
  gris: [130, 121, 112],
  grisClaro: [230, 222, 212],
};

// =====================================================
// DATOS DEL CLIENTE Y FECHA
// =====================================================

export const agregarDatosClienteYFecha = (
  doc,
  datosCliente = {},
  fecha = new Date()
) => {
  const fechaObj = fecha instanceof Date ? fecha : new Date(fecha);

  const fechaFormateada = fechaObj.toLocaleDateString("es-PE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  const horaFormateada = fechaObj.toLocaleTimeString("es-PE", {
    hour: "2-digit",
    minute: "2-digit",
  });

  // Encabezado de Fashion Store.
  doc.setFillColor(...COLORES.vino);
  doc.roundedRect(14, 8, 182, 25, 3, 3, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.setTextColor(...COLORES.blanco);
  doc.text("FASHION STORE", 105, 20, {
    align: "center",
  });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...COLORES.champan);
  doc.text("TU ESTILO, TU ESENCIA", 105, 28, {
    align: "center",
  });

  // Fecha y hora de emisión.
  doc.setFontSize(9);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...COLORES.carbon);
  doc.text("Fecha de emisión:", 14, 42);

  doc.setFont("helvetica", "normal");
  doc.text(
    `${fechaFormateada}  ${horaFormateada}`,
    48,
    42
  );

  doc.setDrawColor(...COLORES.champan);
  doc.setLineWidth(0.5);
  doc.line(14, 47, 196, 47);

  // Título de datos del cliente.
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(...COLORES.vino);
  doc.text("DATOS DEL CLIENTE", 14, 55);

  doc.setDrawColor(...COLORES.grisClaro);
  doc.line(14, 58, 196, 58);

  // Fondo de la información del cliente.
  doc.setFillColor(...COLORES.marfil);
  doc.roundedRect(14, 61, 182, 35, 2, 2, "F");

  const nombreCompleto = [
    datosCliente.nombre,
    datosCliente.apellido,
  ]
    .filter(Boolean)
    .join(" ")
    .trim() || "Cliente general";

  doc.setFontSize(9);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...COLORES.carbon);

  // Cliente.
  doc.text("Cliente:", 19, 69);

  doc.setFont("helvetica", "normal");
  doc.text(nombreCompleto, 39, 69);

  // DNI opcional.
  if (datosCliente.dni) {
    doc.setFont("helvetica", "bold");
    doc.text("DNI:", 146, 69);

    doc.setFont("helvetica", "normal");
    doc.text(String(datosCliente.dni), 157, 69);
  }

  // Correo.
  doc.setFont("helvetica", "bold");
  doc.text("Correo:", 19, 76);

  doc.setFont("helvetica", "normal");
  doc.text(
    datosCliente.email || "No registrado",
    39,
    76
  );

  // Teléfono.
  doc.setFont("helvetica", "bold");
  doc.text("Teléfono:", 19, 83);

  doc.setFont("helvetica", "normal");
  doc.text(
    datosCliente.telefono || "No registrado",
    39,
    83
  );

  // Dirección.
  doc.setFont("helvetica", "bold");
  doc.text("Dirección:", 19, 90);

  doc.setFont("helvetica", "normal");
  doc.text(
    datosCliente.direccion || "No registrada",
    39,
    90
  );

  doc.setDrawColor(...COLORES.grisClaro);
  doc.line(14, 101, 196, 101);

  return 106;
};

// =====================================================
// TABLA DE PRODUCTOS
// =====================================================

export const agregarDetalleProductos = (
  doc,
  productos = [],
  startY = 106
) => {
  let y = startY;

  // Encabezado de la sección.
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(...COLORES.vino);
  doc.text("DETALLE DE PRODUCTOS", 14, y);

  y += 5;

  // Función para dibujar el encabezado de la tabla.
  const dibujarEncabezadoTabla = () => {
    doc.setFillColor(234, 226, 216);
    doc.rect(14, y, 182, 8, "F");

    doc.setDrawColor(...COLORES.topo);
    doc.setLineWidth(0.35);
    doc.rect(14, y, 182, 8, "S");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(...COLORES.carbon);

    doc.text("CANT.", 18, y + 5.5);
    doc.text("DESCRIPCIÓN", 36, y + 5.5);

    doc.text("P. UNIT.", 148, y + 5.5, {
      align: "right",
    });

    doc.text("SUBTOTAL", 190, y + 5.5, {
      align: "right",
    });

    y += 8;
  };

  dibujarEncabezadoTabla();

  // Manejo de lista vacía.
  if (!Array.isArray(productos) || productos.length === 0) {
    y += 6;

    doc.setFont("helvetica", "italic");
    doc.setFontSize(9);
    doc.setTextColor(...COLORES.gris);

    doc.text(
      "No se encontraron productos registrados en esta compra.",
      14,
      y
    );

    return y + 6;
  }

  // Filas de productos.
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(...COLORES.carbon);

  productos.forEach((item, index) => {
    // Crear una nueva página si se alcanza el límite.
    if (y > 240) {
      doc.addPage();
      y = 20;

      dibujarEncabezadoTabla();

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(...COLORES.carbon);
    }

    const cantidad = Number(item.cantidad) || 1;

    const precioUnitario = Number(
      item.precioFinal ??
      item.precioUnitario ??
      item.precio ??
      0
    );

    const subtotal = Number(
      item.subtotal ?? cantidad * precioUnitario
    );

    const nombre =
      item.nombre ||
      item.titulo ||
      item.descripcion ||
      `Producto ${index + 1}`;

    // Fondo alternado de las filas.
    if (index % 2 === 1) {
      doc.setFillColor(...COLORES.marfil);
      doc.rect(14, y, 182, 7, "F");
    }

    // Cantidad.
    doc.setTextColor(...COLORES.carbon);
    doc.text(String(cantidad), 22, y + 4.8, {
      align: "center",
    });

    // Descripción.
    const lineasNombre = doc.splitTextToSize(nombre, 100);
    doc.text(lineasNombre[0], 36, y + 4.8);

    // Precio unitario.
    doc.text(
      `S/ ${precioUnitario.toFixed(2)}`,
      148,
      y + 4.8,
      { align: "right" }
    );

    // Subtotal.
    doc.setFont("helvetica", "bold");
    doc.text(
      `S/ ${subtotal.toFixed(2)}`,
      190,
      y + 4.8,
      { align: "right" }
    );

    doc.setFont("helvetica", "normal");

    // Línea divisoria.
    doc.setDrawColor(...COLORES.grisClaro);
    doc.setLineWidth(0.25);
    doc.line(14, y + 7, 196, y + 7);

    y += 7;
  });

  // Cierre de la tabla.
  doc.setDrawColor(...COLORES.topo);
  doc.setLineWidth(0.4);
  doc.line(14, y, 196, y);

  return y + 6;
};

// =====================================================
// TOTAL Y PIE DEL COMPROBANTE
// =====================================================

export const agregarTotalCompra = (
  doc,
  productos = [],
  totalManual = null,
  startY = 120
) => {
  let y = startY;

  // Añadir página si queda poco espacio.
  if (y > 235) {
    doc.addPage();
    y = 20;
  }

  // Calcular el total.
  const totalCalculado = Array.isArray(productos)
    ? productos.reduce((acumulado, item) => {
        const cantidad = Number(item.cantidad) || 1;

        const precio = Number(
          item.precioFinal ??
          item.precioUnitario ??
          item.precio ??
          0
        );

        const subtotal = Number(
          item.subtotal ?? cantidad * precio
        );

        return acumulado + subtotal;
      }, 0)
    : 0;

  const totalFinal =
    totalManual !== null && !isNaN(Number(totalManual))
      ? Number(totalManual)
      : totalCalculado;

  const inicioX = 116;
  const anchoBloque = 80;
  const altoBloque = 24;

  // Bloque de total con identidad visual vino.
  doc.setFillColor(...COLORES.vino);
  doc.roundedRect(
    inicioX,
    y,
    anchoBloque,
    altoBloque,
    2.5,
    2.5,
    "F"
  );

  doc.setDrawColor(...COLORES.champan);
  doc.setLineWidth(0.5);
  doc.roundedRect(
    inicioX,
    y,
    anchoBloque,
    altoBloque,
    2.5,
    2.5,
    "S"
  );

  // Cantidad de artículos.
  const cantidadArticulos = Array.isArray(productos)
    ? productos.reduce(
        (acc, item) =>
          acc + (Number(item.cantidad) || 1),
        0
      )
    : 0;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(...COLORES.blanco);

  doc.text(
    `Artículos (${cantidadArticulos}):`,
    inicioX + 6,
    y + 8
  );

  doc.text(
    `S/ ${totalFinal.toFixed(2)}`,
    inicioX + anchoBloque - 6,
    y + 8,
    { align: "right" }
  );

  // Separador.
  doc.setDrawColor(...COLORES.champan);
  doc.line(
    inicioX + 6,
    y + 11,
    inicioX + anchoBloque - 6,
    y + 11
  );

  // Total destacado.
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(...COLORES.champan);

  doc.text("TOTAL:", inicioX + 6, y + 19);

  doc.text(
    `S/ ${totalFinal.toFixed(2)}`,
    inicioX + anchoBloque - 6,
    y + 19,
    { align: "right" }
  );

  y += altoBloque + 18;

  // Mensajes de pie.
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(...COLORES.vino);

  doc.text(
    "¡Gracias por tu compra en Fashion Store!",
    105,
    y,
    { align: "center" }
  );

  doc.setFont("helvetica", "italic");
  doc.setFontSize(8);
  doc.setTextColor(...COLORES.gris);

  doc.text(
    "Para cualquier cambio o consulta conserva esta boleta.",
    105,
    y + 5,
    { align: "center" }
  );

  return y + 10;
};

// =====================================================
// GENERAR BOLETA COMPLETA
// =====================================================

export const generarBoletaPDF = (
  datosCliente = {},
  productos = [],
  opcionesOTotal = null,
  fecha = new Date()
) => {
  let items = productos;
  let fechaEmision = fecha;
  let totalManual = null;

  // Compatibilidad cuando la fecha se pasa
  // directamente como segundo argumento.
  if (
    !Array.isArray(productos) &&
    (productos instanceof Date || typeof productos === "string")
  ) {
    fechaEmision = productos;
    items = [];
  }

  // Compatibilidad con total numérico o configuración.
  if (typeof opcionesOTotal === "number") {
    totalManual = opcionesOTotal;
  } else if (
    opcionesOTotal instanceof Date ||
    typeof opcionesOTotal === "string"
  ) {
    fechaEmision = opcionesOTotal;
  } else if (
    opcionesOTotal &&
    typeof opcionesOTotal === "object"
  ) {
    if (opcionesOTotal.total !== undefined) {
      totalManual = opcionesOTotal.total;
    }

    if (opcionesOTotal.fecha) {
      fechaEmision = opcionesOTotal.fecha;
    }
  }

  const doc = new jsPDF();

  doc.setProperties({
    title: "Boleta de compra - Fashion Store",
    subject: "Comprobante de compra",
    author: "Fashion Store",
  });

  const yDespuesCliente = agregarDatosClienteYFecha(
    doc,
    datosCliente,
    fechaEmision
  );

  const yDespuesProductos = agregarDetalleProductos(
    doc,
    items,
    yDespuesCliente
  );

  agregarTotalCompra(
    doc,
    items,
    totalManual,
    yDespuesProductos
  );

  return doc;
};

// =====================================================
// DESCARGAR BOLETA
// =====================================================

export const descargarBoletaPDF = (
  datosCliente = {},
  productos = [],
  opcionesOTotal = null,
  nombreArchivo = "boleta-compra.pdf"
) => {
  const doc = generarBoletaPDF(
    datosCliente,
    productos,
    opcionesOTotal
  );

  doc.save(nombreArchivo);

  return doc;
};

// =====================================================
// SERVICIO
// =====================================================

export const boletaService = {
  generarBoletaPDF,
  descargarBoletaPDF,
  agregarDatosClienteYFecha,
  agregarDetalleProductos,
  agregarTotalCompra,
};

export default boletaService;


