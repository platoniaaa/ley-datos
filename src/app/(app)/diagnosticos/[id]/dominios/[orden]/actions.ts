"use client";

// MAQUETA: en la versión con servidor esto son Server Actions que escriben en la base de
// datos (ver rama main). Aquí el cuestionario es lo único editable y se guarda en el
// navegador del visitante.

import { guardarRespuestaLocal, AVISO_MAQUETA } from "@/lib/demo/store";
import { VALORES } from "@/lib/constants";

export type RespuestaResult = { ok: boolean; error?: string };

type GuardarInput = {
  respuestaId: string;
  valor: string;
  comentario?: string;
  riesgoIdentificado?: string;
};

export async function guardarRespuesta(input: GuardarInput): Promise<RespuestaResult> {
  if (!input.respuestaId || !(VALORES as readonly string[]).includes(input.valor)) {
    return { ok: false, error: "Datos inválidos." };
  }
  guardarRespuestaLocal(input.respuestaId, {
    valor: input.valor,
    comentario: input.comentario ?? "",
    riesgoIdentificado: input.riesgoIdentificado ?? "",
  });
  return { ok: true };
}

export type Faltante = { orden: number; motivo: string };
export type EnvioResult = { ok: boolean; error?: string; faltantes?: Faltante[] };

export async function enviarDominio(_diagnosticoDominioId: string): Promise<EnvioResult> {
  return { ok: false, error: AVISO_MAQUETA };
}
