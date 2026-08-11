// Compila la maqueta una vez por rol y ensambla el sitio que se publica en GitHub Pages:
//
//   dist-demo/index.html          portada con el selector de rol
//   dist-demo/<slug>/...          la plataforma completa vista por ese rol
//
// Cada compilación fija DEMO_ROL (usuario con el que se prerenderizan las pantallas) y su
// propio basePath /ley-datos/<slug>, ver next.config.ts y src/lib/demo/roles.ts.
//
// Uso: DATABASE_URL="file:./demo.db" node scripts/build-demo.mjs

import { execSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RAIZ = process.cwd();
const SALIDA = join(RAIZ, "dist-demo");
const OUT = join(RAIZ, "out");

// Se lee del catálogo compilado a mano para no depender de TypeScript en este script.
const SLUGS = ["p360", "consultor", "empresa", "responsable", "direccion"];

function correr(comando, env = {}) {
  execSync(comando, { stdio: "inherit", env: { ...process.env, ...env } });
}

rmSync(SALIDA, { recursive: true, force: true });
mkdirSync(SALIDA, { recursive: true });

correr("npx prisma generate --schema prisma/schema.demo.prisma");

for (const slug of SLUGS) {
  console.log(`\n── Compilando la vista de ${slug} ──`);
  rmSync(OUT, { recursive: true, force: true });
  correr("npx next build", { DEMO_ROL: slug });

  if (!existsSync(OUT)) {
    throw new Error(`El build de "${slug}" no generó la carpeta out/.`);
  }
  cpSync(OUT, join(SALIDA, slug), { recursive: true });
}

// Portada y recursos comunes en la raíz del sitio.
cpSync(join(RAIZ, "demo", "portada.html"), join(SALIDA, "index.html"));
cpSync(
  join(RAIZ, "public", "logo-procesos360.png"),
  join(SALIDA, "logo-procesos360.png")
);
// Sin esto GitHub Pages pasa el sitio por Jekyll, que ignora las carpetas _next.
writeFileSync(join(SALIDA, ".nojekyll"), "");

rmSync(OUT, { recursive: true, force: true });
console.log(`\nMaqueta ensamblada en dist-demo/ (${SLUGS.length} roles + portada).`);
