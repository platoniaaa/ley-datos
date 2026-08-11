"use client";

// MAQUETA: el consentimiento no se registra en base de datos; se conserva la pantalla
// porque forma parte del propio cumplimiento de la Ley N° 21.719 que la plataforma exige.

export type ConsentimientoState = { error?: string; ok?: boolean };

export async function aceptarConsentimientoAction(
  _prev: ConsentimientoState,
  formData: FormData
): Promise<ConsentimientoState> {
  if (formData.get("acepto") !== "on") {
    return { error: "Debes marcar la casilla para otorgar tu consentimiento." };
  }
  return { ok: true };
}
