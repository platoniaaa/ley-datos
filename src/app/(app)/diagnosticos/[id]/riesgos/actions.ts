"use client";

// MAQUETA: los riesgos ya vienen generados en el build por el motor de riesgos.

import { AVISO_MAQUETA } from "@/lib/demo/store";

export type ActionResult = { ok: boolean; count?: number; error?: string };

export async function generarRiesgosAction(_diagnosticoId: string): Promise<ActionResult> {
  return { ok: false, error: AVISO_MAQUETA };
}

export async function editarRiesgoAction(_input: unknown): Promise<ActionResult> {
  return { ok: false, error: AVISO_MAQUETA };
}
