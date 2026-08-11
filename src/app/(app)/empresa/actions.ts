"use client";

// MAQUETA: el perfil de la empresa, sus áreas y usuarios se muestran en solo lectura.

import { AVISO_MAQUETA } from "@/lib/demo/store";

export type Result = { ok: boolean; error?: string };

export async function actualizarEmpresaAction(_input: unknown): Promise<Result> {
  return { ok: false, error: AVISO_MAQUETA };
}

export async function guardarAreaAction(_input: unknown): Promise<Result> {
  return { ok: false, error: AVISO_MAQUETA };
}

export async function eliminarAreaAction(_areaId: string): Promise<Result> {
  return { ok: false, error: AVISO_MAQUETA };
}

export async function guardarUsuarioAction(_input: unknown): Promise<Result> {
  return { ok: false, error: AVISO_MAQUETA };
}
