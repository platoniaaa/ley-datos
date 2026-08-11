// MAQUETA: el sitio estático se compila una vez por rol. Cada compilación fija el usuario
// con el que se prerenderizan todas las pantallas (DEMO_ROL) y su propio basePath, de modo
// que /ley-datos/<slug>/ es la plataforma vista por ese rol, con su menú, su dashboard y
// sus restricciones reales.

// Import relativo a propósito: este módulo también lo carga next.config.ts, donde el
// alias "@/" no está disponible.
import { ROLES, type Role } from "../constants";

export type RolDemo = {
  slug: string;
  email: string;
  role: Role;
  titulo: string;
  resumen: string;
};

export const ROLES_DEMO: RolDemo[] = [
  {
    slug: "p360",
    email: "admin@procesos360.cl",
    role: ROLES.ADMIN_P360,
    titulo: "Administrador Procesos360",
    resumen: "Ve todas las empresas y administra el catálogo de dominios y preguntas.",
  },
  {
    slug: "consultor",
    email: "consultor@procesos360.cl",
    role: ROLES.CONSULTOR,
    titulo: "Consultor",
    resumen: "Conduce los diagnósticos de todas las empresas y valida las respuestas.",
  },
  {
    slug: "empresa",
    email: "admin@empresademo.cl",
    role: ROLES.ADMIN_EMPRESA,
    titulo: "Administrador Empresa",
    resumen: "Ve solo su empresa: diagnóstico, áreas y usuarios de la organización.",
  },
  {
    slug: "responsable",
    email: "responsable@empresademo.cl",
    role: ROLES.RESPONSABLE_DOMINIO,
    titulo: "Responsable de Dominio",
    resumen: "Solo responde el cuestionario de sus dominios; no accede a las secciones de gestión.",
  },
  {
    slug: "direccion",
    email: "direccion@empresademo.cl",
    role: ROLES.ALTA_DIRECCION,
    titulo: "Alta Dirección",
    resumen: "Vista ejecutiva: madurez, brechas críticas y avance del plan.",
  },
];

export const SLUG_POR_DEFECTO = "p360";

export function rolDemo(slug: string | undefined): RolDemo {
  return ROLES_DEMO.find((r) => r.slug === slug) ?? ROLES_DEMO[0];
}

/** Raíz del sitio publicado, común a los cinco roles. */
export const RAIZ_MAQUETA = "/ley-datos";

/** Enlace absoluto a una ruta dentro del sitio de otro rol. */
export function urlDeRol(slug: string, ruta = "/dashboard/"): string {
  return `${RAIZ_MAQUETA}/${slug}${ruta}`;
}
