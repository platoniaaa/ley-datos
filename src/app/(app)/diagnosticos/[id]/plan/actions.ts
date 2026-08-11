"use client";

// MAQUETA: el plan de tratamiento ya viene generado en el build por el motor de plan.

import { AVISO_MAQUETA } from "@/lib/demo/store";

export type ActionResult = { ok: boolean; count?: number; error?: string };

export async function generarPlanAction(_diagnosticoId: string): Promise<ActionResult> {
  return { ok: false, error: AVISO_MAQUETA };
}

export async function actualizarAccionAction(_input: unknown): Promise<ActionResult> {
  return { ok: false, error: AVISO_MAQUETA };
}
