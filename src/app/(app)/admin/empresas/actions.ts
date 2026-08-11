"use client";

// MAQUETA: la administración de empresas se muestra en solo lectura.

import { AVISO_MAQUETA } from "@/lib/demo/store";

export type Result = { ok: boolean; id?: string; error?: string };

export async function crearEmpresaAction(_input: unknown): Promise<Result> {
  return { ok: false, error: AVISO_MAQUETA };
}

export async function toggleEmpresaActivaAction(_empresaId: string): Promise<Result> {
  return { ok: false, error: AVISO_MAQUETA };
}
