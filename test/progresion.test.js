// T-94: consejo de subir o bajar peso según el rango de repeticiones. Función pura del cliente.
import { test } from "node:test";
import assert from "node:assert/strict";
import { consejoPeso } from "../cliente/presentacion/progresion.js";

const RANGO = { min: 8, max: 12 };

test("consejoPeso: llegar al máximo del rango (o pasarlo) es subir peso", () => {
  assert.equal(consejoPeso(12, RANGO), "subir");
  assert.equal(consejoPeso(14, RANGO), "subir");
  assert.equal(consejoPeso("12", RANGO), "subir"); // el campo del formulario es texto
});

test("consejoPeso: no llegar al mínimo es bajar peso", () => {
  assert.equal(consejoPeso(7, RANGO), "bajar");
  assert.equal(consejoPeso(0, RANGO), "bajar");
});

test("consejoPeso: dentro del rango no hay consejo (mismo peso)", () => {
  assert.equal(consejoPeso(8, RANGO), null); // el mínimo justo vale
  assert.equal(consejoPeso(11, RANGO), null);
});

test("consejoPeso: repeticiones fijas (10 = { min: 10, max: 10 })", () => {
  assert.equal(consejoPeso(10, { min: 10, max: 10 }), "subir");
  assert.equal(consejoPeso(9, { min: 10, max: 10 }), "bajar");
});

test("consejoPeso: sin objetivo (entreno libre) o sin repeticiones, nada", () => {
  assert.equal(consejoPeso(10, null), null);
  assert.equal(consejoPeso(10, undefined), null);
  assert.equal(consejoPeso("", RANGO), null);
  assert.equal(consejoPeso(null, RANGO), null);
  assert.equal(consejoPeso("abc", RANGO), null);
});
