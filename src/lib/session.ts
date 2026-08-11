import "server-only";
import { cache } from "react";
import { prisma } from "@/lib/db";
import { ROLES_P360, type Role } from "@/lib/constants";
import { rolDemo } from "@/lib/demo/roles";

// MAQUETA: el sitio se genera estático para GitHub Pages, por lo que no hay autenticación
// ni sesión real. Cada compilación fija un rol (DEMO_ROL) y prerenderiza todas las
// pantallas con ese usuario, de modo que hay un sitio por rol. La versión con servidor
// usa Auth.js (ver rama main).

const EMAIL_DEMO = rolDemo(process.env.DEMO_ROL).email;

export type SesionDemo = {
  user: { id: string; name: string; email: string; role: Role; empresaId: string | null };
};

export const getCurrentUser = cache(async () =>
  prisma.user.findFirst({ where: { email: EMAIL_DEMO }, include: { empresa: true } })
);

export const getSession = cache(async (): Promise<SesionDemo | null> => {
  const u = await getCurrentUser();
  if (!u) return null;
  return {
    user: {
      id: u.id,
      name: u.nombre,
      email: u.email,
      role: u.role as Role,
      empresaId: u.empresaId,
    },
  };
});

export async function requireSession(): Promise<SesionDemo> {
  const session = await getSession();
  if (!session) throw new Error("Maqueta sin datos: ejecuta el seed antes de compilar.");
  return session;
}

/** En la maqueta no hay cambio de rol: se devuelve la sesión demo sin restringir. */
export async function requireRole(_roles: Role[]) {
  return requireSession();
}

/** Guard de las secciones de gestión; en la maqueta el rol demo accede a todas. */
export async function requireAccesoSecciones(_diagnosticoId: string) {
  return requireSession();
}

/** ¿El usuario pertenece al staff de Procesos360 (ve todas las empresas)? */
export function esStaffP360(role: Role): boolean {
  return ROLES_P360.includes(role);
}

/**
 * Filtro de empresa para queries de diagnósticos: staff P360 ve todo;
 * el resto sólo su empresa.
 */
export function empresaScope(session: { user: { role: Role; empresaId: string | null } }) {
  if (esStaffP360(session.user.role)) return {};
  return { empresaId: session.user.empresaId ?? "__none__" };
}
