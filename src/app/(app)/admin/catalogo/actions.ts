"use client";

// MAQUETA: el catálogo de dominios y preguntas se muestra en solo lectura.

import { AVISO_MAQUETA } from "@/lib/demo/store";

export type Result = { ok: boolean; error?: string };

export async function actualizarDominioAction(_input: unknown): Promise<Result> {
  return { ok: false, error: AVISO_MAQUETA };
}

export async function guardarPreguntaAction(_input: unknown): Promise<Result> {
  return { ok: false, error: AVISO_MAQUETA };
}

export async function eliminarPreguntaAction(_preguntaId: string): Promise<Result> {
  return { ok: false, error: AVISO_MAQUETA };
}
