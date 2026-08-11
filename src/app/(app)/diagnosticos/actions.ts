"use client";

// MAQUETA: crear y configurar diagnósticos requiere base de datos (ver rama main).

import { AVISO_MAQUETA } from "@/lib/demo/store";
import type { ESTADO_DIAGNOSTICO } from "@/lib/constants";

export type CrearResult = { ok: boolean; id?: string; error?: string };
export type ConfigResult = { ok: boolean; error?: string };

export async function crearDiagnosticoAction(_input: unknown): Promise<CrearResult> {
  return { ok: false, error: AVISO_MAQUETA };
}

export async function configurarDiagnosticoAction(_input: unknown): Promise<ConfigResult> {
  return { ok: false, error: AVISO_MAQUETA };
}

export async function cambiarEstadoAction(
  _diagnosticoId: string,
  _estado: keyof typeof ESTADO_DIAGNOSTICO
): Promise<ConfigResult> {
  return { ok: false, error: AVISO_MAQUETA };
}
