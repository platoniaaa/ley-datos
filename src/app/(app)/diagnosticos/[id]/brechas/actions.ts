"use client";

// MAQUETA: las brechas ya vienen generadas en el build por el motor de brechas
// (prisma/seed-demo.ts). Regenerarlas requiere base de datos.

import { AVISO_MAQUETA } from "@/lib/demo/store";

export type GenerarBrechasResult = { ok: boolean; count?: number; error?: string };

export async function generarBrechasAction(
  _diagnosticoId: string
): Promise<GenerarBrechasResult> {
  return { ok: false, error: AVISO_MAQUETA };
}
