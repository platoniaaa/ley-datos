import type { NextConfig } from "next";
import { rolDemo, RAIZ_MAQUETA } from "./src/lib/demo/roles";

// MAQUETA para GitHub Pages: el sitio se exporta como HTML estático y se sirve desde
// https://platoniaaa.github.io/ley-datos/. Se compila una vez por rol (DEMO_ROL), cada
// uno bajo su propio basePath /ley-datos/<slug>, contra la base SQLite sembrada por
// prisma/seed-demo.ts. La versión con servidor (Server Actions, Auth.js, Postgres) vive
// en la rama main.

const ROL = rolDemo(process.env.DEMO_ROL);
const BASE_PATH = `${RAIZ_MAQUETA}/${ROL.slug}`;

const nextConfig: NextConfig = {
  output: "export",
  basePath: BASE_PATH,
  trailingSlash: true,
  // Sin servidor no hay optimización de imágenes; con `unoptimized` el src no recibe el
  // basePath automáticamente, así que se expone para prefijarlo a mano (ver Logo.tsx).
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_BASE_PATH: BASE_PATH,
    NEXT_PUBLIC_DEMO_ROL: ROL.slug,
  },
};

export default nextConfig;
