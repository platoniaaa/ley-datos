"use client";

// MAQUETA: cada rol es un sitio estático distinto bajo /ley-datos/<slug>/. Cambiar de rol
// es una navegación completa a la otra copia, por eso no se usa el router de Next.

import { ROLES_DEMO, SLUG_POR_DEFECTO, urlDeRol } from "@/lib/demo/roles";

export function SelectorRol() {
  const actual = process.env.NEXT_PUBLIC_DEMO_ROL ?? SLUG_POR_DEFECTO;

  return (
    <div className="mt-2 rounded-lg border border-slate-200 bg-slate-50 p-2.5">
      <label
        htmlFor="selector-rol"
        className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-slate-400"
      >
        Ver la plataforma como
      </label>
      <select
        id="selector-rol"
        value={actual}
        onChange={(e) => {
          window.location.href = urlDeRol(e.target.value);
        }}
        className="w-full rounded-md border border-slate-300 bg-white px-2 py-1.5 text-xs text-slate-700 focus:border-brand-600 focus:outline-none"
      >
        {ROLES_DEMO.map((r) => (
          <option key={r.slug} value={r.slug}>
            {r.titulo}
          </option>
        ))}
      </select>
    </div>
  );
}
