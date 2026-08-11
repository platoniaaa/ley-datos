import type { NextConfig } from "next";

// MAQUETA para GitHub Pages: el sitio se exporta como HTML estático y se sirve desde
// https://platoniaaa.github.io/ley-datos/, de ahí el basePath. Las páginas se
// prerenderizan en el build contra la base SQLite sembrada por prisma/seed-demo.ts.
// La versión con servidor (Server Actions, Auth.js, Postgres) vive en la rama main.

const BASE_PATH = "/ley-datos";

const nextConfig: NextConfig = {
  output: "export",
  basePath: BASE_PATH,
  trailingSlash: true,
  // Sin servidor no hay optimización de imágenes; con `unoptimized` el src no recibe el
  // basePath automáticamente, así que se expone para prefijarlo a mano (ver Logo.tsx).
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: BASE_PATH },
};

export default nextConfig;
