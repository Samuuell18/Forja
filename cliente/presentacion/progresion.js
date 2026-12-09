// T-94: consejo de peso al marcar una serie ("doble progresión"). Capa de PRESENTACIÓN, pero sin
// DOM: una función pura, para poder probarla con node:test (test/progresion.test.js).
//
// La regla: la rutina da un rango de repeticiones (p. ej. 8-12).
//  · Si llegas al MÁXIMO del rango (o lo pasas), el peso se te ha quedado corto: toca subirlo.
//  · Si no llegas al MÍNIMO, el peso es demasiado: toca bajarlo.
//  · Dentro del rango, sigue con el mismo peso hasta llegar arriba.

// "subir" | "bajar" | null (sin consejo: dentro del rango, sin objetivo o sin repeticiones).
export function consejoPeso(repeticiones, objetivo) {
  if (!objetivo || repeticiones === null || repeticiones === undefined) return null;
  const texto = String(repeticiones).trim();
  if (texto === "") return null;
  const reps = Number(texto);
  if (!Number.isFinite(reps)) return null;
  if (reps >= objetivo.max) return "subir";
  if (reps < objetivo.min) return "bajar";
  return null;
}
