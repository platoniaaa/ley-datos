"use client";

// Estado local de la MAQUETA. El sitio de GitHub Pages es estático: no hay servidor ni
// base de datos, así que lo que el visitante responde se guarda en su propio navegador.
// Solo el cuestionario es editable; el resto de las pantallas muestra los datos del build.

const CLAVE = "p360-lpdp-demo-v1";

export type RespuestaLocal = {
  valor: string;
  comentario: string;
  riesgoIdentificado: string;
  actualizado: number;
};

export type EstadoDemo = Record<string, RespuestaLocal>;

const disponible = () => typeof window !== "undefined" && !!window.localStorage;

export function leerEstado(): EstadoDemo {
  if (!disponible()) return {};
  try {
    const raw = window.localStorage.getItem(CLAVE);
    return raw ? (JSON.parse(raw) as EstadoDemo) : {};
  } catch {
    return {};
  }
}

function escribirEstado(estado: EstadoDemo) {
  if (!disponible()) return;
  try {
    window.localStorage.setItem(CLAVE, JSON.stringify(estado));
    // Permite que otras partes de la página (contadores, avisos) reaccionen al cambio.
    window.dispatchEvent(new CustomEvent("demo:cambio"));
  } catch {
    // Cuota llena o almacenamiento bloqueado: la maqueta sigue funcionando sin persistir.
  }
}

export function leerRespuesta(respuestaId: string): RespuestaLocal | null {
  return leerEstado()[respuestaId] ?? null;
}

export function guardarRespuestaLocal(
  respuestaId: string,
  datos: Omit<RespuestaLocal, "actualizado">
) {
  const estado = leerEstado();
  estado[respuestaId] = { ...datos, actualizado: Date.now() };
  escribirEstado(estado);
}

/** Cantidad de respuestas modificadas por el visitante. */
export function totalModificadas(): number {
  return Object.keys(leerEstado()).length;
}

export function reiniciarDemo() {
  if (!disponible()) return;
  window.localStorage.removeItem(CLAVE);
  window.dispatchEvent(new CustomEvent("demo:cambio"));
}

/** Mensaje único para las acciones que requieren servidor y no existen en la maqueta. */
export const AVISO_MAQUETA =
  "Maqueta de demostración: esta acción necesita la plataforma con servidor y base de datos. " +
  "El cuestionario sí es editable y se guarda en este navegador.";
