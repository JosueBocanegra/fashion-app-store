
const MAX_SIZE = 5 * 1024 * 1024;

// JSON Server tiene un límite de 100 KB por petición.
// Dejamos un margen para los demás datos del registro.
const MAX_DATA_URL_CHARS = 90 * 1024;

const TIPOS_PERMITIDOS = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

export const convertirImagenOptimizada = (
  archivo,
  opciones = {}
) => {
  const {
    maxWidth = 1600,
    maxHeight = 900,
    quality = 0.82,
  } = opciones;

  return new Promise((resolve, reject) => {
    if (!archivo) {
      reject(new Error("Selecciona una imagen."));
      return;
    }

    if (!TIPOS_PERMITIDOS.includes(archivo.type)) {
      reject(
        new Error("Solo se permiten imágenes JPG, PNG o WEBP.")
      );
      return;
    }

    if (archivo.size > MAX_SIZE) {
      reject(
        new Error("La imagen no debe superar los 5 MB.")
      );
      return;
    }

    const objectUrl = URL.createObjectURL(archivo);
    const imagen = new Image();

    imagen.onload = () => {
      try {
        const anchoOriginal = imagen.naturalWidth;
        const altoOriginal = imagen.naturalHeight;

        // Mantener las proporciones originales.
        const escalaInicial = Math.min(
          1,
          maxWidth / anchoOriginal,
          maxHeight / altoOriginal
        );

        const anchoBase = Math.max(
          1,
          Math.round(anchoOriginal * escalaInicial)
        );

        const altoBase = Math.max(
          1,
          Math.round(altoOriginal * escalaInicial)
        );

        let factorReduccion = 1;

        let calidad = Math.min(
          0.9,
          Math.max(0.5, quality)
        );

        let imagenOptimizada = "";

        // Intentar diferentes niveles de compresión y resolución.
        for (let intento = 0; intento < 24; intento++) {
          const ancho = Math.max(
            1,
            Math.round(anchoBase * factorReduccion)
          );

          const alto = Math.max(
            1,
            Math.round(altoBase * factorReduccion)
          );

          const canvas = document.createElement("canvas");

          canvas.width = ancho;
          canvas.height = alto;

          const contexto = canvas.getContext("2d");

          if (!contexto) {
            throw new Error(
              "No se pudo procesar la imagen."
            );
          }

          contexto.drawImage(
            imagen,
            0,
            0,
            ancho,
            alto
          );

          // Convertir a WebP para reducir el peso.
          imagenOptimizada = canvas.toDataURL(
            "image/webp",
            calidad
          );

          if (!imagenOptimizada.startsWith("data:image/")) {
            throw new Error(
              "No se pudo convertir la imagen."
            );
          }

          // El tamaño se mide sobre la cadena Base64,
          // que es lo que realmente se enviará en JSON.
          if (
            imagenOptimizada.length <= MAX_DATA_URL_CHARS
          ) {
            resolve(imagenOptimizada);
            return;
          }

          // Primero reducir la calidad gradualmente.
          if (calidad > 0.58) {
            calidad = Math.max(
              0.58,
              Number((calidad - 0.06).toFixed(2))
            );
          } else {
            // Si todavía supera el límite, reducir resolución
            // manteniendo las proporciones de la imagen.
            const nuevoFactor = factorReduccion * 0.9;

            const nuevoAncho = Math.round(
              anchoBase * nuevoFactor
            );

            const nuevoAlto = Math.round(
              altoBase * nuevoFactor
            );

            // Evitar reducir la imagen excesivamente.
            if (
              Math.min(nuevoAncho, nuevoAlto) < 240
            ) {
              break;
            }

            factorReduccion = nuevoFactor;

            // Recuperar parte de la calidad al reducir
            // las dimensiones de la imagen.
            calidad = Math.min(
              0.72,
              Math.max(0.58, quality)
            );
          }
        }

        throw new Error(
          "No se pudo reducir suficientemente la imagen. Prueba con una imagen más liviana."
        );
      } catch (error) {
        reject(
          new Error(
            error.message || "No se pudo procesar la imagen."
          )
        );
      } finally {
        URL.revokeObjectURL(objectUrl);
      }
    };

    imagen.onerror = () => {
      URL.revokeObjectURL(objectUrl);

      reject(
        new Error("No se pudo leer el archivo de imagen.")
      );
    };

    imagen.src = objectUrl;
  });
};
