"use client";

// MAQUETA: no hay autenticación. Cualquier credencial entra a la demostración, que se
// muestra siempre con el rol Administrador Procesos360 (el de visibilidad completa).
// La versión con servidor valida contra la base con Auth.js (ver rama main).

export type LoginState = { error?: string; ok?: boolean };

export async function loginAction(
  _prev: LoginState,
  formData: FormData
): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Ingresa correo y contraseña." };
  }
  return { ok: true };
}
