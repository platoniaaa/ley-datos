"use client";

// MAQUETA: el sitio es estático (GitHub Pages), así que la raíz redirige en el navegador.
// La versión con servidor usa redirect() de Next (ver rama main).

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/login");
  }, [router]);

  return null;
}
