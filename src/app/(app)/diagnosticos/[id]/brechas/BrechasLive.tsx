"use client";

// MAQUETA: aviso que recalcula las brechas en el navegador con el motor de brechas real,
// aplicando las respuestas que el visitante haya dado en el cuestionario. El listado de
// abajo sigue mostrando las brechas generadas en el build.

import { useEffect, useMemo, useState } from "react";
import { generarBrechas, type RespuestaBrechaInput } from "@/lib/engines/brechas";
import { leerEstado, reiniciarDemo, type EstadoDemo } from "@/lib/demo/store";

export function BrechasLive({
  inputs,
  totalBuild,
}: {
  inputs: RespuestaBrechaInput[];
  totalBuild: number;
}) {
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
    () => inputs.filter((r) => local[r.respuestaId]).length,
    [inputs, local]
  );

  const recalculadas = useMemo(() => {
    const aplicados = inputs.map((r) => {
      const o = local[r.respuestaId];
      return o ? { ...r, valor: o.valor, comentario: o.comentario } : r;
    });
    return generarBrechas(aplicados);
  }, [inputs, local]);

  if (propias === 0) return null;

  const criticas = recalculadas.filter((b) => b.criticidad === "CRITICA").length;
  const delta = recalculadas.length - totalBuild;

  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-brand-200 bg-brand-50 px-5 py-3">
      <p className="text-sm text-brand-900">
        Con {propias === 1 ? "tu" : "tus"} <span className="font-semibold">{propias}</span>{" "}
        {propias === 1 ? "respuesta" : "respuestas"} el motor detecta{" "}
        <span className="font-semibold">{recalculadas.length}</span> brechas ({criticas}{" "}
        críticas){" "}
        <span className="text-brand-700">
          {delta === 0 ? "— igual que el ejemplo" : delta > 0 ? `— ${delta} más que el ejemplo` : `— ${-delta} menos que el ejemplo`}
        </span>
        .
      </p>
      <button
        type="button"
        onClick={reiniciarDemo}
        className="text-xs font-medium text-brand-700 underline hover:text-brand-900"
      >
        Volver a los datos de ejemplo
      </button>
    </div>
  );
}
