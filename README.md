# Procesos360 LPDP — rama `demo` (maqueta)

> **Esta rama es la maqueta publicada en GitHub Pages:**
> **https://platoniaaa.github.io/ley-datos/**
>
> El código de la plataforma real está en la rama **`main`**. Esta rama existe solo para
> generar el sitio de demostración y **no debe usarse en producción**: no tiene
> autenticación, ni base de datos, ni Server Actions.
>
> | | `main` | `demo` (esta) |
> |---|---|---|
> | Ejecución | servidor Node (Vercel) | HTML estático (GitHub Pages) |
> | Autenticación | Auth.js, 5 roles | ninguna; un sitio compilado por rol |
> | Datos | PostgreSQL/Supabase | SQLite sembrada en el build |
> | Escritura | Server Actions | solo el cuestionario, en `localStorage` |
> | Evidencias | Supabase Storage | metadatos de ejemplo |
> | Asistente | modelo vía API | responde un aviso fijo |
>
> **Un sitio por rol.** Como el HTML es estático, el rol no puede cambiar en caliente: la
> app se compila cinco veces, una por rol, cada una bajo su propio `basePath`. La raíz es
> una portada para elegir, y dentro se cambia de rol desde el menú lateral.
>
> | Ruta | Rol | Ve |
> |---|---|---|
> | `/ley-datos/` | — | portada con las cinco opciones |
> | `/ley-datos/p360/` | Administrador Procesos360 | todo + Empresas + Catálogo |
> | `/ley-datos/consultor/` | Consultor | diagnósticos de todas las empresas |
> | `/ley-datos/empresa/` | Administrador Empresa | solo su empresa + Mi Empresa |
> | `/ley-datos/responsable/` | Responsable de Dominio | solo sus cuestionarios, sin secciones de gestión |
> | `/ley-datos/direccion/` | Alta Dirección | dashboard ejecutivo, sin más navegación |
>
> **Cómo se genera:** `npm run demo:db` crea y siembra `prisma/demo.db` (esquema
> `prisma/schema.demo.prisma` + `prisma/seed.ts` + `prisma/seed-demo.ts`) y
> `npm run demo:sitio` (`scripts/build-demo.mjs`) compila un `next build` por rol
> —con `DEMO_ROL` fijando el usuario y el `basePath`— y ensambla todo en `dist-demo/`
> junto a la portada `demo/portada.html`.
> El workflow `.github/workflows/pages.yml` hace ambos pasos en cada push a `demo`.
>
> Para trabajar en un solo rol: `DEMO_ROL=direccion npm run demo:build`.
>
> **Qué es interactivo:** el cuestionario de los dominios 7 a 10 se puede responder; las
> respuestas quedan en el navegador del visitante y el radar de madurez y el conteo de
> brechas se recalculan en vivo con los mismos motores del servidor. El resto de las
> acciones muestra un aviso de maqueta.

Plataforma SaaS de diagnóstico, cumplimiento y certificación frente a la **Ley N° 21.719** de
Protección de Datos Personales (Chile). Basada en el *Documento Funcional Base* y los 10 dominios
de evaluación.

## Stack

- **Next.js 16** (App Router, TypeScript, Server Components + Server Actions)
- **Prisma 6** + **SQLite** (desarrollo; portable a PostgreSQL en producción)
- **Auth.js / NextAuth v5** (credenciales, sesión JWT, RBAC por rol)
- **Tailwind CSS v4** + componentes propios

## Puesta en marcha

```bash
npm install
npm run db:push      # crea la base SQLite (prisma/dev.db)
npm run db:seed      # carga catálogo, empresa demo y usuarios
npm run dev          # http://localhost:3000
```

Variables en `.env`:

```
DATABASE_URL="file:./dev.db"
AUTH_SECRET="<cadena-aleatoria>"
```

## Usuarios de prueba (contraseña: `Demo1234`)

| Rol | Correo |
|-----|--------|
| Administrador Procesos360 | admin@procesos360.cl |
| Consultor | consultor@procesos360.cl |
| Administrador Empresa | admin@empresademo.cl |
| Responsable de Dominio | responsable@empresademo.cl |
| Alta Dirección | direccion@empresademo.cl |

## Funcionalidad implementada (slice vertical)

- **Autenticación + RBAC**: 5 roles, navegación y acceso a datos segmentados por rol/empresa.
- **Catálogo LPDP**: 10 dominios y 83 preguntas extraídas de los documentos de dominio.
- **Diagnóstico**: lista, detalle con avance por dominio, cuestionario con escala 0-5/N-A/Otro.
  - Reglas: comentario obligatorio para 0/1/2/N-A/Otro.
- **Motor de Madurez**: puntaje por dominio y global, niveles (Crítico→Avanzado), gráfico radar.
- **Motor de Brechas**: generación automática (respuestas 0/1/2, N/A sin justificación, falta de
  evidencia obligatoria) con criticidad.
- **Dashboard por rol** + **Reporte ejecutivo** imprimible (PDF).
- **Empresa**: perfil organizacional y áreas. **Admin**: empresas y catálogo.

## Estructura

```
prisma/schema.prisma   modelo de datos
prisma/seed.ts         carga inicial
src/lib/constants.ts   escala, niveles, reglas de negocio
src/lib/engines/       motores: madurez, brechas
src/lib/data/          capa de acceso a datos (con control de acceso)
src/app/(auth)/login   autenticación
src/app/(app)/         app autenticada (dashboard, diagnósticos, empresa, admin)
```

## Pendiente (siguientes iteraciones)

- Carga real de archivos de evidencia (hoy se modela metadata).
- Motor de riesgos, plan de tratamiento y roadmap (modelados en BD, falta UI).
- Validación consultiva de respuestas/evidencias e índice de preparación para certificación.
- Creación/edición de diagnósticos y empresas desde la UI (hoy vía seed).
- Migración a PostgreSQL para producción.

## Scripts

| Script | Acción |
|--------|--------|
| `npm run dev` | servidor de desarrollo |
| `npm run build` | build de producción |
| `npm run db:push` | sincroniza el esquema con la BD |
| `npm run db:seed` | siembra datos |
| `npm run db:reset` | recrea la BD y resiembra |
| `npm run db:studio` | Prisma Studio |
