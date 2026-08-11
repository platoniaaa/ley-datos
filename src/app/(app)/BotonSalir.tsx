"use client";

// MAQUETA: no hay sesión real; "cerrar sesión" solo vuelve a la pantalla de acceso.

import { useRouter } from "next/navigation";
import { Icon } from "@/components/Icon";

export function BotonSalir() {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.push("/login")}
      className="mt-1 flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
    >
      <Icon name="logout" className="h-5 w-5" />
      Cerrar sesión
    </button>
  );
}
