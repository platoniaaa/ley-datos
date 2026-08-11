"use client";

// MAQUETA: la carga de evidencias usa Supabase Storage y URLs firmadas (ver rama main).
// Las evidencias que se ven aquí son de ejemplo, sembradas en el build.

import { AVISO_MAQUETA } from "@/lib/demo/store";
import type { ESTADO_EVIDENCIA } from "@/lib/constants";

export type EvidenciaResult = { ok: boolean; error?: string };

export async function subirEvidenciaAction(_formData: FormData): Promise<EvidenciaResult> {
  return { ok: false, error: AVISO_MAQUETA };
}

export async function validarEvidenciaAction(
  _evidenciaId: string,
  _estado: keyof typeof ESTADO_EVIDENCIA,
  _observaciones?: string
): Promise<EvidenciaResult> {
  return { ok: false, error: AVISO_MAQUETA };
}

export async function descargarEvidenciaAction(
  _evidenciaId: string
): Promise<{ ok: boolean; url?: string; error?: string }> {
  return { ok: false, error: AVISO_MAQUETA };
}

export async function eliminarEvidenciaAction(_evidenciaId: string): Promise<EvidenciaResult> {
  return { ok: false, error: AVISO_MAQUETA };
}
