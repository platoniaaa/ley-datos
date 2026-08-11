"use client";

// MAQUETA: el radar y la tabla por dominio se recalculan en el navegador con el motor de
// madurez (código idéntico al del servidor) aplicando las respuestas que el visitante
// haya dado en el cuestionario. Sin respuestas propias muestra exactamente lo del build.

import { useEffect, useMemo, useState } from "react";
import { calcularMadurez, type DominioInput } from "@/lib/engines/madurez";
import { leerEstado, reiniciarDemo, type EstadoDemo } from "@/lib/demo/store";
import { NIVEL_MADUREZ } from "@/lib/constants";
import { fmt } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui";
import { NivelBadge } from "@/components/badges";
import { RadarChart } from "@/components/RadarChart";

export function MadurezLive({ dominios }: { dominios: DominioInput[] }) {
  const [local, setLocal] = useState<EstadoDemo>({});

  useEffect(() => {
    const sincronizar = () => setLocal(leerEstado());
    sincronizar();
    window.addEventListener("demo:cambio", sincronizar);
    window.addEventListener("storage", sincronizar);
    return () => {
      window.removeEventListener("demo:cambio", sincronizar);
      window.removeEventListener("storage", sincronizar);
    };
  }, []);

  const propias = useMemo(
    () =>
      dominios.reduce(
        (n, d) => n + d.respuestas.filter((r) => local[r.preguntaId]).length,
        0
      ),
    [dominios, local]
  );

  const madurez = useMemo(() => {
    const aplicados: DominioInput[] = dominios.map((d) => ({
      ...d,
      respuestas: d.respuestas.map((r) =>
        local[r.preguntaId] ? { ...r, valor: local[r.preguntaId].valor } : r
      ),
    }));
    return calcularMadurez(aplicados);
  }, [dominios, local]);

  const radarData = madurez.dominios.map((d) => ({ label: d.nombre, value: d.promedio }));

  return (
    <>
      {propias > 0 && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-brand-200 bg-brand-50 px-5 py-3">
          <p className="text-sm text-brand-900">
            Recalculado con <span className="font-semibold">{propias}</span>{" "}
            {propias === 1 ? "respuesta tuya" : "respuestas tuyas"} del cuestionario.
          </p>
          <button
            type="button"
            onClick={reiniciarDemo}
            className="text-xs font-medium text-brand-700 underline hover:text-brand-900"
          >
            Volver a los datos de ejemplo
          </button>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Gráfico radar de madurez</CardTitle>
          </CardHeader>
          <CardContent>
            <RadarChart data={radarData} />
            <div className="mt-4 flex items-center justify-center gap-3">
              <span className="text-sm text-slate-500">Madurez global:</span>
              <span
                className="text-2xl font-bold"
                style={{
                  color: madurez.nivelGlobal
                    ? NIVEL_MADUREZ[madurez.nivelGlobal].color
                    : "#94a3b8",
                }}
              >
                {fmt(madurez.global)}
              </span>
              <NivelBadge nivel={madurez.nivelGlobal} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Resultado por dominio</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <table className="w-full text-sm">
              <tbody className="divide-y divide-slate-100">
                {madurez.dominios.map((d) => (
                  <tr key={d.dominioId}>
                    <td className="px-5 py-2.5 text-slate-700">
                      <span className="mr-2 text-xs text-slate-400">D{d.orden}</span>
                      {d.nombre}
                    </td>
                    <td className="px-3 py-2.5 text-right font-semibold text-slate-800">
                      {fmt(d.promedio)}
                    </td>
                    <td className="px-5 py-2.5 text-right">
                      <NivelBadge nivel={d.nivel} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
