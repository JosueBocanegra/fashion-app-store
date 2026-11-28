const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const REGEX_NOMBRE = /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü\s'-]+$/;
const REGEX_DNI = /^\d{8}$/;
const REGEX_TELEFONO = /^9\d{8}$/;

export const normalizarTexto = (valor) =>
  String(valor ?? "")
    .trim()
    .replace(/\s+/g, " ")
    .toLowerCase();

export function validarNombrePersona(valor, campo = "El nombre") {
  const texto = String(valor ?? "").trim();

  if (!texto) return `${campo} es obligatorio.`;
  if (texto.length < 2) return `${campo} debe tener al menos 2 letras.`;
  if (texto.length > 50) return `${campo} permite un máximo de 50 caracteres.`;
  if (!REGEX_NOMBRE.test(texto)) return `${campo} solo puede contener letras.`;

  return "";
}

export function validarEmail(valor) {
  const texto = String(valor ?? "").trim();

  if (!texto) return "El correo es obligatorio.";
  if (texto.length > 100) return "El correo es demasiado largo.";
  if (!REGEX_EMAIL.test(texto)) return "Ingresa un correo electrónico válido.";

  return "";
}

export function validarDni(valor, { obligatorio = false } = {}) {
  const texto = String(valor ?? "").trim();

  if (!texto) return obligatorio ? "El DNI es obligatorio." : "";
  if (!REGEX_DNI.test(texto)) return "El DNI debe tener exactamente 8 dígitos.";

  return "";
}

export function validarTelefono(valor, { obligatorio = false } = {}) {
  const texto = String(valor ?? "").trim();

  if (!texto) return obligatorio ? "El teléfono es obligatorio." : "";
  if (!REGEX_TELEFONO.test(texto)) {
    return "El teléfono debe tener 9 dígitos y empezar con 9.";
  }

  return "";
}

export function validarDireccion(valor, { obligatorio = false } = {}) {
  const texto = String(valor ?? "").trim();

  if (!texto) return obligatorio ? "La dirección es obligatoria." : "";
  if (texto.length < 5) return "La dirección debe tener al menos 5 caracteres.";
  if (texto.length > 100) return "La dirección permite un máximo de 100 caracteres.";

  return "";
}

export function validarEnteroNoNegativo(valor, campo = "El valor") {
  if (valor === "" || valor === null || valor === undefined) {
    return `${campo} es obligatorio.`;
  }

  const numero = Number(valor);

  if (!Number.isInteger(numero)) return `${campo} debe ser un número entero.`;
  if (numero < 0) return `${campo} no puede ser negativo.`;

  return "";
}

export function existeDuplicado(lista, campo, valor, idExcluido = null) {
  const buscado = normalizarTexto(valor);

  if (!buscado) return false;

  return (Array.isArray(lista) ? lista : []).some(
    (item) =>
      String(item.id) !== String(idExcluido) &&
      normalizarTexto(item[campo]) === buscado
  );
}
