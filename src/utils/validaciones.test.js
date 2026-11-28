import { describe, it, expect } from "vitest";

import {
  existeDuplicado,
  validarDireccion,
  validarDni,
  validarEmail,
  validarEnteroNoNegativo,
  validarNombrePersona,
  validarTelefono,
} from "./validaciones";

describe("Validaciones de formularios", () => {
  it("valida nombres solo con letras", () => {
    expect(validarNombrePersona("María José")).toBe("");
    expect(validarNombrePersona("Juan123")).not.toBe("");
    expect(validarNombrePersona("")).not.toBe("");
    expect(validarNombrePersona("A")).not.toBe("");
  });

  it("valida el formato del correo", () => {
    expect(validarEmail("ana@gmail.com")).toBe("");
    expect(validarEmail("ana@gmail")).not.toBe("");
    expect(validarEmail("")).not.toBe("");
  });

  it("valida DNI de 8 dígitos", () => {
    expect(validarDni("73187014")).toBe("");
    expect(validarDni("7318701")).not.toBe("");
    expect(validarDni("7318701a")).not.toBe("");
    expect(validarDni("")).toBe("");
    expect(validarDni("", { obligatorio: true })).not.toBe("");
  });

  it("valida teléfono peruano de 9 dígitos", () => {
    expect(validarTelefono("982870516")).toBe("");
    expect(validarTelefono("882870516")).not.toBe("");
    expect(validarTelefono("98287051")).not.toBe("");
  });

  it("valida la longitud de la dirección", () => {
    expect(validarDireccion("Av. Lima 123")).toBe("");
    expect(validarDireccion("Av")).not.toBe("");
    expect(validarDireccion("x".repeat(101))).not.toBe("");
  });

  it("exige stock entero y no negativo", () => {
    expect(validarEnteroNoNegativo("10")).toBe("");
    expect(validarEnteroNoNegativo("0")).toBe("");
    expect(validarEnteroNoNegativo("2.5")).not.toBe("");
    expect(validarEnteroNoNegativo("-1")).not.toBe("");
    expect(validarEnteroNoNegativo("")).not.toBe("");
  });

  it("detecta duplicados sin contar el registro que se edita", () => {
    const clientes = [
      { id: "1", email: "ana@gmail.com" },
      { id: "2", email: "luis@gmail.com" },
    ];

    expect(existeDuplicado(clientes, "email", " ANA@gmail.com ")).toBe(true);
    expect(existeDuplicado(clientes, "email", "ana@gmail.com", "1")).toBe(false);
    expect(existeDuplicado(clientes, "email", "")).toBe(false);
  });
});
